'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { GATES } = require('./data/gates');
const { syncChunithmNet, loadSecret } = require('./lib/chuni-sync');
const { loadWikiCache, fetchWikiUpdate, getEffectiveGates } = require('./lib/wiki-sync');

const WIKI_AUTO_CHECK = process.env.WIKI_AUTO_CHECK !== '0';
const WIKI_CHECK_INTERVAL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number(process.env.PORT) || 3456;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const PROGRESS_FILE = path.join(DATA_DIR, 'progress.json');

const VALID_GATE_IDS = new Set(GATES.map((g) => g.id));
const VALID_CONDITION_IDS = new Set(
  GATES.flatMap((g) => g.conditions.map((c) => c.id))
);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

function createEmptyProgress() {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    conditions: {},
    gatesCleared: {},
    notes: {},
  };
}

function normalizeMark(val) {
  if (val === 'auto' || val === 'manual') return val;
  if (val === true) return 'manual';
  return null;
}

function sanitizeProgress(input) {
  const base = createEmptyProgress();
  if (!input || typeof input !== 'object') return base;

  if (input.conditions && typeof input.conditions === 'object') {
    for (const [k, v] of Object.entries(input.conditions)) {
      const mark = normalizeMark(v);
      if (VALID_CONDITION_IDS.has(k) && mark) {
        base.conditions[k] = mark;
      }
    }
  }
  if (input.gatesCleared && typeof input.gatesCleared === 'object') {
    for (const [k, v] of Object.entries(input.gatesCleared)) {
      const mark = normalizeMark(v);
      if (VALID_GATE_IDS.has(k) && mark) {
        base.gatesCleared[k] = mark;
      }
    }
  }
  if (input.notes && typeof input.notes === 'object') {
    for (const [k, v] of Object.entries(input.notes)) {
      if (VALID_GATE_IDS.has(k) && typeof v === 'string' && v.trim()) {
        base.notes[k] = v.slice(0, 500);
      }
    }
  }
  if (typeof input.updatedAt === 'string') {
    base.updatedAt = input.updatedAt;
  }
  return base;
}

function loadProgress() {
  try {
    if (!fs.existsSync(PROGRESS_FILE)) {
      return createEmptyProgress();
    }
    const raw = fs.readFileSync(PROGRESS_FILE, 'utf8');
    return sanitizeProgress(JSON.parse(raw));
  } catch (err) {
    console.error('Failed to load progress.json, using empty state:', err.message);
    return createEmptyProgress();
  }
}

let progress = loadProgress();
let wikiCache = loadWikiCache();

const wikiState = {
  checking: false,
  lastError: null,
};

function getCurrentGates() {
  return getEffectiveGates(GATES, wikiCache);
}

function getWikiMeta() {
  return {
    checking: wikiState.checking,
    checkedAt: wikiCache ? wikiCache.checkedAt : null,
    relaxedCount: wikiCache && wikiCache.relaxedGates ? Object.keys(wikiCache.relaxedGates).length : 0,
    newGates: wikiCache && Array.isArray(wikiCache.newGates) ? wikiCache.newGates : [],
    lastError: wikiState.lastError,
  };
}

async function runWikiRefresh() {
  if (wikiState.checking) {
    throw new Error('正在检查 Wiki 更新，请稍候');
  }
  wikiState.checking = true;
  wikiState.lastError = null;
  try {
    wikiCache = await fetchWikiUpdate();
    broadcastState();
    return wikiCache;
  } catch (err) {
    wikiState.lastError = err.message || 'Wiki 检查失败';
    throw err;
  } finally {
    wikiState.checking = false;
  }
}

function maybeAutoCheckWiki() {
  if (!WIKI_AUTO_CHECK || wikiState.checking) return;
  const lastMs = wikiCache && wikiCache.checkedAt ? Date.parse(wikiCache.checkedAt) : 0;
  if (!lastMs || Date.now() - lastMs >= WIKI_CHECK_INTERVAL_MS) {
    runWikiRefresh()
      .then((c) => {
        console.log(
          `[WikiCheck] 已更新缓存 (relaxed=${Object.keys(c.relaxedGates).length}, newGates=${c.newGates.length})`
        );
      })
      .catch((err) => {
        console.warn('[WikiCheck] 自动检查跳过:', err.message);
      });
  }
}

const syncInfo = {
  running: false,
  lastSyncAt: null,
  lastError: null,
  lastResult: null,
};

function getSyncMeta() {
  let configured = false;
  try {
    const s = loadSecret();
    if (s && s.segaId && s.password) {
      configured = true;
    }
  } catch {
    // ignore malformed secret file
  }
  return {
    configured,
    ...syncInfo,
  };
}

function saveProgress() {
  progress.updatedAt = new Date().toISOString();
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpFile = `${PROGRESS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(progress, null, 2), 'utf8');
  fs.renameSync(tmpFile, PROGRESS_FILE);
}

function computeStats() {
  const gates = getCurrentGates();
  let totalConditions = 0;
  let doneConditions = 0;
  let readyGates = 0;
  let clearedGates = 0;

  for (const gate of gates) {
    const total = gate.conditions.length;
    const done = gate.conditions.filter((c) => progress.conditions[c.id]).length;
    totalConditions += total;
    doneConditions += done;
    if (done === total) readyGates += 1;
    if (progress.gatesCleared[gate.id]) clearedGates += 1;
  }

  return {
    totalGates: gates.length,
    clearedGates,
    readyGates,
    totalConditions,
    doneConditions,
  };
}

// SSE real-time push clients
const sseClients = new Set();

function broadcastState() {
  if (sseClients.size === 0) return;
  const payload = JSON.stringify({
    gates: getCurrentGates(),
    progress,
    stats: computeStats(),
    sync: getSyncMeta(),
    wiki: getWikiMeta(),
  });
  const msg = `event: state\ndata: ${payload}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(msg);
    } catch {
      sseClients.delete(res);
    }
  }
}

setInterval(() => {
  for (const res of sseClients) {
    try {
      res.write(': ping\n\n');
    } catch {
      sseClients.delete(res);
    }
  }
}, 25000).unref();

async function runChuniSync() {
  if (syncInfo.running) {
    throw new Error('正在同步中，请稍候');
  }
  syncInfo.running = true;
  syncInfo.lastError = null;
  broadcastState();

  try {
    const result = await syncChunithmNet(progress);
    if (result.addedConditions.length > 0 || result.addedGates.length > 0) {
      saveProgress();
    }
    syncInfo.lastSyncAt = result.syncedAt;
    syncInfo.lastResult = result;
    syncInfo.lastError = null;
    return result;
  } catch (err) {
    syncInfo.lastError = err.message || '同步失败';
    throw err;
  } finally {
    syncInfo.running = false;
    broadcastState();
  }
}

// Background auto-sync scheduler (checks secret.json every minute)
// Manual sync only (triggered via UI button or POST /api/sync)

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function serveStatic(req, res, pathname) {
  let reqPath = pathname === '/' ? '/index.html' : pathname;
  reqPath = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const fullPath = path.join(PUBLIC_DIR, reqPath);

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(fullPath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not Found');
    }
    const ext = path.extname(fullPath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(fullPath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const { pathname } = url;

  try {
    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, updatedAt: progress.updatedAt });
    }

    if (req.method === 'GET' && pathname === '/api/events') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      });
      res.write('retry: 3000\n\n');
      sseClients.add(res);
      req.on('close', () => {
        sseClients.delete(res);
      });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/state') {
      return sendJson(res, 200, {
        gates: getCurrentGates(),
        progress,
        stats: computeStats(),
        sync: getSyncMeta(),
        wiki: getWikiMeta(),
      });
    }

    if (req.method === 'POST' && pathname === '/api/wiki/refresh') {
      try {
        const result = await runWikiRefresh();
        return sendJson(res, 200, {
          result,
          gates: getCurrentGates(),
          stats: computeStats(),
          wiki: getWikiMeta(),
        });
      } catch (err) {
        return sendJson(res, 400, {
          error: err.message || 'Wiki 检查失败',
          wiki: getWikiMeta(),
        });
      }
    }

    if (req.method === 'POST' && pathname === '/api/sync') {
      try {
        const result = await runChuniSync();
        return sendJson(res, 200, {
          result,
          progress,
          stats: computeStats(),
          sync: getSyncMeta(),
        });
      } catch (err) {
        return sendJson(res, 400, {
          error: err.message || '同步失败',
          sync: getSyncMeta(),
        });
      }
    }

    if (req.method === 'PUT' && pathname === '/api/progress') {
      const body = await readJsonBody(req);
      progress = sanitizeProgress({
        ...body,
        notes: body.notes ?? progress.notes,
      });
      saveProgress();
      broadcastState();
      return sendJson(res, 200, { progress, stats: computeStats() });
    }

    if (req.method === 'PATCH' && pathname === '/api/progress') {
      const body = await readJsonBody(req);

      if (typeof body.conditionId === 'string') {
        if (!VALID_CONDITION_IDS.has(body.conditionId)) {
          return sendJson(res, 400, { error: 'Unknown conditionId' });
        }
        if (body.done) {
          progress.conditions[body.conditionId] = 'manual';
        } else {
          delete progress.conditions[body.conditionId];
        }
      }

      if (Array.isArray(body.conditionIds)) {
        for (const cid of body.conditionIds) {
          if (typeof cid === 'string' && VALID_CONDITION_IDS.has(cid)) {
            if (body.done) {
              if (!progress.conditions[cid]) {
                progress.conditions[cid] = 'manual';
              }
            } else {
              delete progress.conditions[cid];
            }
          }
        }
      }

      if (typeof body.gateId === 'string' && typeof body.cleared === 'boolean') {
        if (!VALID_GATE_IDS.has(body.gateId)) {
          return sendJson(res, 400, { error: 'Unknown gateId' });
        }
        if (body.cleared) {
          progress.gatesCleared[body.gateId] = 'manual';
        } else {
          delete progress.gatesCleared[body.gateId];
        }
      }

      if (typeof body.gateId === 'string' && typeof body.note === 'string') {
        if (!VALID_GATE_IDS.has(body.gateId)) {
          return sendJson(res, 400, { error: 'Unknown gateId' });
        }
        const trimmed = body.note.trim();
        if (trimmed) {
          progress.notes[body.gateId] = trimmed.slice(0, 500);
        } else {
          delete progress.notes[body.gateId];
        }
      }

      saveProgress();
      broadcastState();
      return sendJson(res, 200, { progress, stats: computeStats() });
    }

    if (req.method === 'POST' && pathname === '/api/import') {
      const body = await readJsonBody(req);
      progress = sanitizeProgress(body);
      saveProgress();
      broadcastState();
      return sendJson(res, 200, { progress, stats: computeStats() });
    }

    if (req.method === 'POST' && pathname === '/api/reset') {
      const body = await readJsonBody(req);
      if (typeof body.gateId === 'string' && VALID_GATE_IDS.has(body.gateId)) {
        const gate = GATES.find((g) => g.id === body.gateId);
        for (const c of gate.conditions) {
          delete progress.conditions[c.id];
        }
        delete progress.gatesCleared[body.gateId];
        delete progress.notes[body.gateId];
      } else {
        progress = createEmptyProgress();
      }
      saveProgress();
      broadcastState();
      return sendJson(res, 200, { progress, stats: computeStats() });
    }

    if (req.method === 'GET' || req.method === 'HEAD') {
      return serveStatic(req, res, pathname);
    }

    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
  } catch (err) {
    console.error('Request error:', err);
    sendJson(res, 400, { error: err.message || 'Bad Request' });
  }
});

function getAccessUrls(port) {
  const ifaces = os.networkInterfaces();
  const tailscale = [];
  const lan = [];

  for (const [name, addrs] of Object.entries(ifaces)) {
    for (const addr of addrs || []) {
      if (addr.family !== 'IPv4' || addr.internal) continue;
      const parts = addr.address.split('.').map(Number);
      if (parts[0] === 100 && parts[1] >= 64 && parts[1] <= 127) {
        tailscale.push({ name, url: `http://${addr.address}:${port}` });
      } else {
        lan.push({ name, url: `http://${addr.address}:${port}` });
      }
    }
  }
  return { tailscale, lan };
}

server.listen(PORT, HOST, () => {
  const { tailscale, lan } = getAccessUrls(PORT);
  console.log(`\nGatePulse LV 已启动`);
  console.log(`  本机访问:      http://localhost:${PORT}`);
  for (const item of tailscale) {
    console.log(`  Tailscale访问: ${item.url} (${item.name})`);
  }
  for (const item of lan) {
    console.log(`  局域网访问:    ${item.url} (${item.name})`);
  }
  console.log(`  数据文件:      ${PROGRESS_FILE}\n`);
  // Pure local Node.js weekly Wiki check (disable with WIKI_AUTO_CHECK=0)
  setTimeout(maybeAutoCheckWiki, 3000).unref();
  setInterval(maybeAutoCheckWiki, 24 * 60 * 60 * 1000).unref();
});
