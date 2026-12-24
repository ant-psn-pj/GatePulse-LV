'use strict';

const fs = require('fs');
const path = require('path');
const { GATES } = require('../data/gates');

const BASE_URL = 'https://new.chunithm-net.com';
const SECRET_FILE = path.join(__dirname, '..', 'secret.json');
const UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';

// Exact release dates (JST) from wikiwiki.jp/chunithmwiki/Linked VERSE
const GATE_RELEASE_MS = {
  origin: Date.parse('2025-07-16T00:00:00+09:00'),
  air: Date.parse('2025-08-07T00:00:00+09:00'),
  star: Date.parse('2025-09-04T00:00:00+09:00'),
  amazon: Date.parse('2025-10-02T00:00:00+09:00'),
  crystal: Date.parse('2025-11-06T00:00:00+09:00'),
  paradise: Date.parse('2025-11-27T00:00:00+09:00'),
  new: Date.parse('2025-12-11T00:00:00+09:00'),
  sun: Date.parse('2026-02-05T00:00:00+09:00'),
  luminous: Date.parse('2026-03-19T00:00:00+09:00'),
  verse: Date.parse('2026-04-23T07:00:00+09:00'),
  xverse: Date.parse('2026-04-23T07:00:00+09:00'),
  reverse: Date.parse('2026-04-23T07:00:00+09:00'),
  universe: Date.parse('2026-04-23T07:00:00+09:00'),
};

// Eligible solo songs per composer for Gate 6 (PARADISE)
const PARADISE_COMPOSER_SONGS = {
  paradise_c1: [
    'マツケンサンバⅡ',
    'キュアリアス光吉古牌　－祭－',
    '「四季」より「冬」',
    'Burning Hearts ～炎のANGEL～',
    '怒槌',
  ],
  paradise_c2: [
    '幻想即興曲',
    '混沌を越えし我らが神聖なる 調律主を讃えよ',
  ],
  paradise_c3: ['Candyland Symphony', 'Rebellion'],
  paradise_c4: ['≠彡"/了→'],
  paradise_c5: ['月の光', '封焔の135秒'],
};

function decodeHtml(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)));
}

function normalizeTitle(str) {
  return decodeHtml(str)
    .normalize('NFKC')
    .replace(/[\s\u3000]+/g, '')
    .replace(/[♥♡]/g, '♡')
    .replace(/[‐‑‒–—―ー−-]/g, '-')
    .replace(/[〜～~]/g, '~')
    .toLowerCase();
}

function loadSecret() {
  if (!fs.existsSync(SECRET_FILE)) {
    return null;
  }
  const raw = fs.readFileSync(SECRET_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  return {
    segaId: String(parsed.segaId || '').trim(),
    password: String(parsed.password || ''),
    aimeIdx: Number.isInteger(parsed.aimeIdx) ? parsed.aimeIdx : 0,
  };
}

class CookieClient {
  constructor() {
    this.cookies = new Map();
  }

  _updateCookies(res) {
    const list = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
    for (const raw of list) {
      const first = raw.split(';')[0];
      const eq = first.indexOf('=');
      if (eq > 0) {
        const k = first.slice(0, eq).trim();
        const v = first.slice(eq + 1).trim();
        if (v === '' || v === 'deleted') this.cookies.delete(k);
        else this.cookies.set(k, v);
      }
    }
  }

  _cookieHeader() {
    return Array.from(this.cookies.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
  }

  async request(url, options = {}, maxRedirects = 8) {
    let currentUrl = url.startsWith('http') ? url : `${BASE_URL}${url}`;
    let method = options.method || 'GET';
    let body = options.body;
    let contentType = options.contentType;

    for (let i = 0; i <= maxRedirects; i++) {
      const headers = {
        'User-Agent': UA,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'ja,zh-CN;q=0.9,en;q=0.8',
        Referer: `${BASE_URL}/`,
      };
      const cookieStr = this._cookieHeader();
      if (cookieStr) headers.Cookie = cookieStr;
      if (contentType) headers['Content-Type'] = contentType;

      const res = await fetch(currentUrl, {
        method,
        headers,
        body,
        redirect: 'manual',
      });
      this._updateCookies(res);

      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get('location');
        if (!loc) break;
        currentUrl = new URL(loc, currentUrl).toString();
        method = 'GET';
        body = undefined;
        contentType = undefined;
        continue;
      }

      const text = await res.text();
      return { status: res.status, url: currentUrl, text };
    }
    throw new Error('Too many redirects from CHUNITHM-NET');
  }
}

function extractHiddenInput(html, name) {
  const re = new RegExp(
    `<input[^>]*name=["']${name}["'][^>]*value=["']([^"']*)["']|<input[^>]*value=["']([^"']*)["'][^>]*name=["']${name}["']`,
    'i'
  );
  const m = html.match(re);
  return m ? decodeHtml(m[1] ?? m[2] ?? '') : null;
}

function parsePlaylog(html) {
  const entries = [];
  // Each playlog item lives in a .frame02.w400 block
  const blocks = html.split(/<div[^>]*class=["'][^"']*frame02[^"']*w400[^"']*["'][^>]*>/i).slice(1);

  for (const block of blocks) {
    const dateMatch = block.match(/(\d{4})\/(\d{2})\/(\d{2})\s+(\d{2}):(\d{2})/);
    const titleMatch = block.match(/class=["'][^"']*play_musicdata_title[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
    if (!titleMatch) continue;

    const title = decodeHtml(titleMatch[1].replace(/<[^>]+>/g, '').trim());
    let timestampMs = null;
    if (dateMatch) {
      const [, y, mo, d, h, mi] = dateMatch;
      timestampMs = Date.parse(`${y}-${mo}-${d}T${h}:${mi}:00+09:00`);
    }

    const isWorldsEnd = /worldsend|icon_worldsend|musiclevel_worldsend/i.test(block);
    const isCleared =
      /icon_clear\.png|icon_fullcombo\.png|icon_alljustice\.png|icon_fullchain/i.test(block);

    entries.push({
      title,
      normTitle: normalizeTitle(title),
      timestampMs,
      isWorldsEnd,
      isCleared,
    });
  }
  return entries;
}

function buildLookupTables() {
  const originMap = new Map();
  const originGate = GATES.find((g) => g.id === 'origin');
  for (const c of originGate.conditions) {
    originMap.set(normalizeTitle(c.label), c.id);
  }

  const paradiseMap = new Map();
  for (const [condId, titles] of Object.entries(PARADISE_COMPOSER_SONGS)) {
    for (const t of titles) {
      paradiseMap.set(normalizeTitle(t), condId);
    }
  }

  const bossMap = new Map();
  for (const g of GATES) {
    bossMap.set(normalizeTitle(g.bossSong.title), g.id);
  }

  return { originMap, paradiseMap, bossMap };
}

async function syncChunithmNet(currentProgress) {
  const secret = loadSecret();
  if (!secret || !secret.segaId || !secret.password) {
    throw new Error('未配置 secret.json 中的 segaId / password，请先填写账号密码');
  }

  const client = new CookieClient();

  // 1. Fetch login page
  const loginPage = await client.request('/');
  if (/メンテナンス|maintenance/i.test(loginPage.text)) {
    throw new Error('CHUNITHM-NET 当前处于维护中（通常为 JST 04:00-07:00）');
  }
  const token = extractHiddenInput(loginPage.text, 'token');
  if (!token) {
    throw new Error('未在 CHUNITHM-NET 登录页找到 token，页面结构可能变更或被拦截');
  }

  // 2. Submit SEGA ID credentials
  const form = new URLSearchParams({
    segaId: secret.segaId,
    password: secret.password,
    save_cookie: 'save_cookie',
    token,
  });
  const submitRes = await client.request('/chuni-mobile/html/mobile/submit/', {
    method: 'POST',
    body: form.toString(),
    contentType: 'application/x-www-form-urlencoded',
  });

  if (submitRes.url.includes('/mobile/error/') || /IDまたはパスワードが間違っています/i.test(submitRes.text)) {
    throw new Error('CHUNITHM-NET 登录失败：SEGA ID 或密码错误');
  }

  // 3. Select Aime card if on aimeList
  if (submitRes.url.includes('aimeList')) {
    const aimeToken = extractHiddenInput(submitRes.text, 'token') || token;
    const aimeForm = new URLSearchParams({
      idx: String(secret.aimeIdx),
      token: aimeToken,
    });
    const aimeRes = await client.request('/chuni-mobile/html/mobile/aimeList/submit/', {
      method: 'POST',
      body: aimeForm.toString(),
      contentType: 'application/x-www-form-urlencoded',
    });
    if (aimeRes.url.includes('aimeList') || aimeRes.url.includes('/error/')) {
      throw new Error(`Aime 卡选择失败（aimeIdx=${secret.aimeIdx}）`);
    }
  }

  const addedConditions = [];
  const addedGates = [];

  // 4. Fetch Play Log (recent 50 plays with timestamps)
  const playlogRes = await client.request('/chuni-mobile/html/mobile/record/playlog/');
  const entries = parsePlaylog(playlogRes.text);
  const { originMap, paradiseMap, bossMap } = buildLookupTables();

  // Additive-only helpers: never overwrite existing 'manual' or previous 'auto' marks
  const markConditionAuto = (condId) => {
    if (!currentProgress.conditions[condId]) {
      currentProgress.conditions[condId] = 'auto';
      addedConditions.push(condId);
    }
  };
  const markGateAuto = (gateId) => {
    if (!currentProgress.gatesCleared[gateId]) {
      currentProgress.gatesCleared[gateId] = 'auto';
      addedGates.push(gateId);
    }
  };

  for (const item of entries) {
    if (item.isWorldsEnd) continue;

    // ORIGIN 30 songs (valid after 2025/07/16 JST)
    const originCondId = originMap.get(item.normTitle);
    if (
      originCondId &&
      (!item.timestampMs || item.timestampMs >= GATE_RELEASE_MS.origin)
    ) {
      markConditionAuto(originCondId);
    }

    // PARADISE 5 composers (valid after 2025/11/27 JST)
    const paradiseCondId = paradiseMap.get(item.normTitle);
    if (
      paradiseCondId &&
      (!item.timestampMs || item.timestampMs >= GATE_RELEASE_MS.paradise)
    ) {
      markConditionAuto(paradiseCondId);
    }

    // Boss song clear -> Gate Clear
    const gateId = bossMap.get(item.normTitle);
    if (
      gateId &&
      item.isCleared &&
      (!item.timestampMs || item.timestampMs >= GATE_RELEASE_MS[gateId])
    ) {
      markGateAuto(gateId);
    }
  }

  // 5. Fetch Home to check Class Band (AIR)
  try {
    const homeRes = await client.request('/chuni-mobile/html/mobile/home/');
    // Class band image in CHUNITHM-NET home (e.g. classemblem_base_01~06 / classemblem_medal)
    const hasBand = /classemblem_base_0[1-6]|classemblem_medal_0[1-6]/i.test(homeRes.text);
    if (hasBand) {
      markConditionAuto('air_c1');
    }
  } catch {
    // Non-fatal
  }

  // 6. Fetch Trophy list to check STAR silver title 「ポートレイトマフィア」
  try {
    const trophyRes = await client.request('/chuni-mobile/html/mobile/collection/trophy/');
    if (trophyRes.text.includes('ポートレイトマフィア')) {
      markConditionAuto('star_c1');
    }
  } catch {
    // Non-fatal
  }

  return {
    ok: true,
    syncedAt: new Date().toISOString(),
    playlogCount: entries.length,
    addedConditions: [...new Set(addedConditions)],
    addedGates: [...new Set(addedGates)],
  };
}

// Allow running standalone via `npm run sync`
if (require.main === module) {
  (async () => {
    const progressPath = path.join(__dirname, '..', 'data', 'progress.json');
    const prog = fs.existsSync(progressPath)
      ? JSON.parse(fs.readFileSync(progressPath, 'utf8'))
      : { version: 1, conditions: {}, gatesCleared: {}, notes: {} };
    const result = await syncChunithmNet(prog);
    prog.updatedAt = new Date().toISOString();
    fs.mkdirSync(path.dirname(progressPath), { recursive: true });
    fs.writeFileSync(`${progressPath}.tmp`, JSON.stringify(prog, null, 2), 'utf8');
    fs.renameSync(`${progressPath}.tmp`, progressPath);
    console.log('CHUNITHM-NET 同步完成:', JSON.stringify(result, null, 2));
  })().catch((err) => {
    console.error('同步失败:', err.message);
    process.exit(1);
  });
}

module.exports = { syncChunithmNet, loadSecret, SECRET_FILE };
