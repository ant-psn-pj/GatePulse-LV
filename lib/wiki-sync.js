'use strict';

const fs = require('fs');
const path = require('path');

const WIKI_URL = 'https://wikiwiki.jp/chunithmwiki/Linked%20VERSE';
const ALLOWED_ORIGIN = 'https://wikiwiki.jp';
const MAX_HTML_BYTES = 2 * 1024 * 1024; // 2 MB cap against oversized payloads
const FETCH_TIMEOUT_MS = 10000;
const CACHE_FILE = path.join(__dirname, '..', 'data', 'wiki-cache.json');
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

const KNOWN_GATE_IDS = new Set([
  'origin',
  'air',
  'star',
  'amazon',
  'crystal',
  'paradise',
  'new',
  'sun',
  'luminous',
  'verse',
  'xverse',
  'reverse',
  'universe',
]);

function stripTags(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function loadWikiCache() {
  try {
    if (!fs.existsSync(CACHE_FILE)) return null;
    const parsed = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      checkedAt: typeof parsed.checkedAt === 'string' ? parsed.checkedAt : null,
      relaxedGates:
        parsed.relaxedGates && typeof parsed.relaxedGates === 'object'
          ? parsed.relaxedGates
          : {},
      newGates: Array.isArray(parsed.newGates) ? parsed.newGates : [],
    };
  } catch {
    return null;
  }
}

function saveWikiCache(cache) {
  fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
  const tmp = `${CACHE_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(cache, null, 2), 'utf8');
  fs.renameSync(tmp, CACHE_FILE);
}

function parseWikiHtml(html) {
  // Isolate the "登場ゲート" section
  const gateSectionStart = html.search(/name=["']unlock_gate["']|id=["']unlock_gate["']/i);
  const sectionHtml = gateSectionStart >= 0 ? html.slice(gateSectionStart) : html;

  // Stop at the next h2 after unlock_gate
  const nextH2 = sectionHtml.search(/<h2\b/i);
  const scoped = nextH2 > 0 ? sectionHtml.slice(0, nextH2) : sectionHtml;

  // Split by h3 headings
  const h3Regex = /<h3[^>]*>([\s\S]*?)<\/h3>/gi;
  const headings = [];
  let match;
  while ((match = h3Regex.exec(scoped)) !== null) {
    headings.push({
      index: match.index,
      endIndex: h3Regex.lastIndex,
      raw: match[1],
      text: stripTags(match[1]),
    });
  }

  const relaxedGates = {};
  const newGates = [];

  for (let i = 0; i < headings.length; i++) {
    const h = headings[i];
    const nextStart = i + 1 < headings.length ? headings[i + 1].index : scoped.length;
    const chunk = scoped.slice(h.endIndex, nextStart);

    // Detect gate id from anchor (unlock_origin) or heading text (Linked GATE ORIGIN)
    const anchorMatch = h.raw.match(/name=["']unlock_([a-z0-9_-]+)["']/i);
    const titleMatch = h.text.match(/Linked\s+GATE\s+([A-Za-z0-9_-]+)/i);
    const gateId = (anchorMatch ? anchorMatch[1] : titleMatch ? titleMatch[1] : '').toLowerCase();

    if (!gateId) continue;

    if (!KNOWN_GATE_IDS.has(gateId)) {
      if (newGates.length < 10) {
        const safeTitle = h.text.replace(/[\u0000-\u001F\u007F]/g, '').slice(0, 60);
        newGates.push({ id: gateId.slice(0, 32), title: safeTitle });
      }
      continue;
    }

    const plain = stripTags(chunk);
    const relaxMatch = plain.match(
      /(20[2-3]\d\/\d{1,2}\/\d{1,2})より、?\s*無条件でゲートが出現するようになった/
    );
    if (relaxMatch) {
      relaxedGates[gateId] = relaxMatch[1];
    } else if (/無条件でゲートが出現/.test(plain)) {
      relaxedGates[gateId] = '';
    }
  }

  return {
    checkedAt: new Date().toISOString(),
    relaxedGates,
    newGates,
  };
}

async function fetchWikiUpdate() {
  const res = await fetch(WIKI_URL, {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    headers: {
      'User-Agent': UA,
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': 'ja,en;q=0.8',
    },
  });
  if (!res.ok) {
    throw new Error(`Wiki 请求失败: HTTP ${res.status}`);
  }
  if (!res.url.startsWith(ALLOWED_ORIGIN)) {
    throw new Error('Wiki 重定向到非预期域名，已拒绝解析');
  }
  const contentLength = Number(res.headers.get('content-length') || 0);
  if (contentLength > MAX_HTML_BYTES) {
    throw new Error('Wiki 响应体积超出安全上限，已拒绝解析');
  }
  const html = await res.text();
  if (Buffer.byteLength(html, 'utf8') > MAX_HTML_BYTES) {
    throw new Error('Wiki 响应体积超出安全上限，已拒绝解析');
  }
  if (!html.includes('unlock_origin')) {
    throw new Error('Wiki 页面结构异常，未找到 Gate 区块');
  }
  const cache = parseWikiHtml(html);
  saveWikiCache(cache);
  return cache;
}

function getEffectiveGates(baseGates, wikiCache) {
  if (!wikiCache || !wikiCache.relaxedGates) return baseGates;

  return baseGates.map((gate) => {
    const relaxedDate = wikiCache.relaxedGates[gate.id];
    if (relaxedDate === undefined || gate.spawnCondition.relaxed) {
      return gate;
    }
    const origText = gate.spawnCondition.text;
    const dateZh = relaxedDate ? `（${relaxedDate} 起缓和）` : '（已缓和）';
    const dateTw = relaxedDate ? `（${relaxedDate} 起緩和）` : '（已緩和）';
    const dateJa = relaxedDate ? `（${relaxedDate}より緩和）` : '（緩和済み）';
    const dateEn = relaxedDate ? ` (relaxed since ${relaxedDate})` : ' (relaxed)';
    return {
      ...gate,
      spawnCondition: {
        relaxed: true,
        relaxedDate: relaxedDate || '',
        original: origText,
        text: `已无条件出现${dateZh}`,
        textTw: `已無條件出現${dateTw}`,
        textJa: `無条件で出現${dateJa}`,
        textEn: `Spawns unconditionally${dateEn}`,
      },
      conditions: gate.conditions.filter((c) => c.type !== 'spawn'),
    };
  });
}

if (require.main === module) {
  fetchWikiUpdate()
    .then((cache) => {
      console.log('Wiki 检查完成:', JSON.stringify(cache, null, 2));
    })
    .catch((err) => {
      console.error('Wiki 检查失败:', err.message);
      process.exit(1);
    });
}

module.exports = {
  WIKI_URL,
  loadWikiCache,
  fetchWikiUpdate,
  getEffectiveGates,
};
