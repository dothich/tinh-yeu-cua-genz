import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  AI_CHAT_RESPONSE_SCHEMA,
  ALLOWED_MODELS,
  ALLOWED_THREAD_IDS,
  DEFAULT_GEMINI_MODEL,
  buildCharacterSystemInstruction,
  buildConversationInput,
  getLockedNodeReason,
  sanitizeAiResponse,
} from './shared/aiChatEngine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const HOST = '127.0.0.1';
const BASE_PORT = 5179;

// Đọc .env cục bộ (nếu có) mà không lộ khóa ra ngoài
function loadDotEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (key && !process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadDotEnv();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
};

if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  console.error('[LOI] Chua tim thay thu muc dist/. Hay chay "npm run build" truoc!');
  process.exit(1);
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(data));
}

function readJsonBody(req, maxBytes = 32_768) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function callGeminiLocal(keys, model, systemInstruction, promptInput) {
  let lastError = null;
  for (let i = 0; i < keys.length; i++) {
    try {
      const ai = new GoogleGenAI({ apiKey: keys[i] });
      const interaction = await ai.interactions.create({
        model,
        system_instruction: systemInstruction,
        input: promptInput,
        store: false,
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: AI_CHAT_RESPONSE_SCHEMA,
        },
      });
      return interaction.output_text ?? '';
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError ?? new Error('Gemini API request failed');
}

const server = http.createServer(async (req, res) => {
  const reqUrl = (req.url || '/').split('?')[0];

  // Health check cho Gemini AI proxy local
  if (req.method === 'GET' && reqUrl === '/api/health') {
    const keys = [process.env.GEMINI_API_KEY, process.env.GEMINI_API_KEY_BACKUP].filter(Boolean);
    return sendJson(res, 200, {
      ok: true,
      service: 'tinh-yeu-cua-genz-local',
      hasServerKey: keys.length > 0,
      keySlots: keys.length,
      defaultModel: DEFAULT_GEMINI_MODEL,
    });
  }

  // Endpoint chat tự do với Gemini AI (chạy local đọc .env hoặc key người chơi truyền qua header)
  if (req.method === 'POST' && reqUrl === '/api/chat') {
    try {
      const payload = await readJsonBody(req);
      const threadId = String(payload.threadId || '');
      const userMessage = String(payload.userMessage || '').trim();
      if (!ALLOWED_THREAD_IDS.has(threadId)) {
        return sendJson(res, 400, { ok: false, error: 'Cuộc trò chuyện không hỗ trợ AI.' });
      }
      if (!userMessage || userMessage.length > 500) {
        return sendJson(res, 400, { ok: false, error: 'Tin nhắn phải từ 1 đến 500 ký tự.' });
      }

      const lockedReason = getLockedNodeReason(payload.gameState?.currentNodeId);
      if (lockedReason) {
        return sendJson(res, 403, { ok: false, error: lockedReason });
      }

      const headerKey = String(req.headers['x-user-gemini-key'] || '').trim();
      const keys = headerKey
        ? [headerKey]
        : [process.env.GEMINI_API_KEY, process.env.GEMINI_API_KEY_BACKUP].filter(Boolean);

      if (keys.length === 0) {
        return sendJson(res, 503, {
          ok: false,
          error: 'Chưa cấu hình GEMINI_API_KEY trong file .env hoặc mục Cài đặt AI.',
        });
      }

      const reqModel = String(payload.model || DEFAULT_GEMINI_MODEL);
      const model = ALLOWED_MODELS.has(reqModel) ? reqModel : DEFAULT_GEMINI_MODEL;
      const systemInstruction = buildCharacterSystemInstruction(threadId, payload.gameState);
      const promptInput = buildConversationInput(payload.history, userMessage);

      const rawText = await callGeminiLocal(keys, model, systemInstruction, promptInput);
      const result = sanitizeAiResponse(rawText, threadId);
      return sendJson(res, 200, { ok: true, model, data: result });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === 'PAYLOAD_TOO_LARGE') {
        return sendJson(res, 413, { ok: false, error: 'Nội dung gửi lên quá lớn.' });
      }
      if (msg === 'INVALID_JSON') {
        return sendJson(res, 400, { ok: false, error: 'JSON không hợp lệ.' });
      }
      const status = msg.includes('429') || msg.toLowerCase().includes('quota') ? 429 : 502;
      return sendJson(res, status, {
        ok: false,
        error:
          status === 429
            ? 'Gemini AI đang tạm hết hạn mức lượt gọi, thử lại sau ít phút.'
            : 'Không thể kết nối Gemini AI lúc này.',
      });
    }
  }

  let filePath = path.join(DIST_DIR, reqUrl === '/' ? 'index.html' : decodeURIComponent(reqUrl));

  // Bảo vệ path traversal
  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream(filePath).pipe(res);
});

function startServer(port) {
  server.once('error', (err) => {
    if (err && err.code === 'EADDRINUSE' && port < BASE_PORT + 20) {
      startServer(port + 1);
    } else {
      console.error('[LOI KHOI DONG SERVER]:', err);
      process.exit(1);
    }
  });

  server.listen(port, HOST, () => {
    const url = `http://${HOST}:${port}/`;
    const keyCount = [process.env.GEMINI_API_KEY, process.env.GEMINI_API_KEY_BACKUP].filter(Boolean).length;
    console.log('============================================================');
    console.log('  TINH YEU CUA GENZ - TAP 1: TIN HIEU MAT TICH');
    console.log(`  Server da san sang tai: ${url}`);
    console.log(`  Gemini AI Proxy Local: ${keyCount > 0 ? `SAN SANG (${keyCount} API key)` : 'Chua co .env'}`);
    console.log('============================================================');

    if (process.argv.includes('--open')) {
      exec(`start "" "${url}"`);
    }
  });
}

startServer(BASE_PORT);
