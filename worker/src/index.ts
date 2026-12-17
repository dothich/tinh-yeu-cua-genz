import {
  AI_CHAT_RESPONSE_SCHEMA,
  ALLOWED_MODELS,
  ALLOWED_THREAD_IDS,
  DEFAULT_GEMINI_MODEL,
  buildCharacterSystemInstruction,
  buildConversationInput,
  getLockedNodeReason,
  sanitizeAiResponse,
} from '../../shared/aiChatEngine.mjs';

interface WorkerEnv {
  GEMINI_API_KEY?: string;
  GEMINI_API_KEY_BACKUP?: string;
  ALLOWED_ORIGINS?: string;
  DEFAULT_MODEL?: string;
}

interface ChatRequestPayload {
  threadId?: string;
  userMessage?: string;
  model?: string;
  history?: Array<{ senderId: string; text: string }>;
  gameState?: {
    currentNodeId?: string;
    flags?: string[];
    pinnedClueIds?: string[];
    exposure?: number;
    trust?: Record<string, number>;
  };
}

interface GeminiInteractionResponse {
  output_text?: string;
  steps?: Array<{
    type?: string;
    content?: Array<{ type?: string; text?: string }>;
  }>;
  error?: { message?: string; code?: number };
}

// Rate limit nhẹ theo IP trong phạm vi isolate (35 lượt / 5 phút) chống spam
const RATE_WINDOW_MS = 5 * 60 * 1000;
const RATE_MAX_REQUESTS = 35;
const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function getCorsHeaders(request: Request, env: WorkerEnv): Record<string, string> {
  const origin = request.headers.get('Origin') || '';
  const allowedList = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const allowOrigin =
    origin &&
    (allowedList.includes(origin) ||
      origin.startsWith('http://127.0.0.1:') ||
      origin.startsWith('http://localhost:'))
      ? origin
      : allowedList[0] || '*';

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-User-Gemini-Key',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  corsHeaders: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders,
    },
  });
}

function extractInteractionText(json: GeminiInteractionResponse): string {
  if (typeof json.output_text === 'string' && json.output_text.trim()) {
    return json.output_text;
  }
  if (Array.isArray(json.steps)) {
    for (let i = json.steps.length - 1; i >= 0; i--) {
      const step = json.steps[i];
      if (step?.type === 'model_output' && Array.isArray(step.content)) {
        const text = step.content
          .filter((part) => part?.type === 'text' && typeof part.text === 'string')
          .map((part) => part.text as string)
          .join('');
        if (text.trim()) return text;
      }
    }
    // Fallback lấy bất kỳ content text nào từ bước cuối
    for (let i = json.steps.length - 1; i >= 0; i--) {
      const step = json.steps[i];
      if (Array.isArray(step?.content)) {
        const text = step.content
          .filter((part) => typeof part?.text === 'string')
          .map((part) => part.text as string)
          .join('');
        if (text.trim()) return text;
      }
    }
  }
  return '';
}

async function callGeminiRestWithKeys(
  keys: string[],
  model: string,
  systemInstruction: string,
  promptInput: string
): Promise<string> {
  let lastErrorStatus = 502;
  let lastErrorMessage = 'All Gemini API keys failed';

  for (let i = 0; i < keys.length; i++) {
    try {
      const res = await fetch('https://generativelanguage.googleapis.com/v1/interactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': keys[i],
          'Api-Revision': '2026-05-20',
        },
        body: JSON.stringify({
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
        }),
      });

      const data = (await res.json()) as GeminiInteractionResponse;
      if (!res.ok) {
        lastErrorStatus = res.status;
        lastErrorMessage = data?.error?.message || `HTTP ${res.status}`;
        console.error(
          JSON.stringify({
            event: 'gemini_key_attempt_failed',
            keySlot: i + 1,
            status: res.status,
            model,
            error: lastErrorMessage.slice(0, 180),
          })
        );
        continue;
      }

      const text = extractInteractionText(data);
      if (text) return text;

      lastErrorMessage = 'Empty model output';
    } catch (err) {
      lastErrorMessage = err instanceof Error ? err.message : String(err);
      console.error(
        JSON.stringify({
          event: 'gemini_fetch_exception',
          keySlot: i + 1,
          model,
          error: lastErrorMessage.slice(0, 180),
        })
      );
    }
  }

  const err = new Error(lastErrorMessage) as Error & { status?: number };
  err.status = lastErrorStatus;
  throw err;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const cors = getCorsHeaders(request, env);
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    if (
      request.method === 'GET' &&
      (url.pathname === '/' || url.pathname === '/health' || url.pathname === '/api/health')
    ) {
      const keyCount = [env.GEMINI_API_KEY, env.GEMINI_API_KEY_BACKUP].filter(Boolean).length;
      return jsonResponse(
        {
          ok: true,
          service: 'tinh-yeu-cua-genz-ai',
          hasServerKey: keyCount > 0,
          keySlots: keyCount,
          defaultModel: env.DEFAULT_MODEL || DEFAULT_GEMINI_MODEL,
        },
        200,
        cors
      );
    }

    if (request.method !== 'POST' || (url.pathname !== '/api/chat' && url.pathname !== '/chat')) {
      return jsonResponse({ ok: false, error: 'Endpoint không tồn tại.' }, 404, cors);
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (!checkRateLimit(clientIp)) {
      console.log(JSON.stringify({ event: 'rate_limited', ip: clientIp }));
      return jsonResponse(
        { ok: false, error: 'Bạn đang nhắn quá nhanh, chờ vài chục giây rồi thử lại nhé.' },
        429,
        cors
      );
    }

    const contentLength = Number(request.headers.get('Content-Length') || '0');
    if (contentLength > 32_768) {
      return jsonResponse({ ok: false, error: 'Nội dung gửi lên quá lớn.' }, 413, cors);
    }

    let payload: ChatRequestPayload;
    try {
      payload = (await request.json()) as ChatRequestPayload;
    } catch {
      return jsonResponse({ ok: false, error: 'Dữ liệu JSON không hợp lệ.' }, 400, cors);
    }

    const threadId = String(payload.threadId || '');
    const userMessage = String(payload.userMessage || '').trim();
    if (!ALLOWED_THREAD_IDS.has(threadId)) {
      return jsonResponse({ ok: false, error: 'Cuộc trò chuyện không hỗ trợ AI.' }, 400, cors);
    }
    if (!userMessage || userMessage.length > 500) {
      return jsonResponse({ ok: false, error: 'Tin nhắn phải từ 1 đến 500 ký tự.' }, 400, cors);
    }

    const lockedReason = getLockedNodeReason(payload.gameState?.currentNodeId);
    if (lockedReason) {
      return jsonResponse({ ok: false, error: lockedReason }, 403, cors);
    }

    const userHeaderKey = request.headers.get('X-User-Gemini-Key')?.trim();
    const candidateKeys = userHeaderKey
      ? [userHeaderKey]
      : [env.GEMINI_API_KEY, env.GEMINI_API_KEY_BACKUP]
          .map((k) => (typeof k === 'string' ? k.trim() : ''))
          .filter(Boolean);

    if (candidateKeys.length === 0) {
      return jsonResponse(
        {
          ok: false,
          error: 'Chưa cấu hình GEMINI_API_KEY trên Worker Proxy hoặc trong phần Cài đặt AI.',
        },
        503,
        cors
      );
    }

    const requestedModel = String(payload.model || env.DEFAULT_MODEL || DEFAULT_GEMINI_MODEL);
    const model = ALLOWED_MODELS.has(requestedModel) ? requestedModel : DEFAULT_GEMINI_MODEL;

    const systemInstruction = buildCharacterSystemInstruction(threadId, payload.gameState);
    const promptInput = buildConversationInput(payload.history, userMessage);

    try {
      const rawText = await callGeminiRestWithKeys(
        candidateKeys,
        model,
        systemInstruction,
        promptInput
      );
      const result = sanitizeAiResponse(rawText, threadId);

      console.log(
        JSON.stringify({
          event: 'ai_chat_ok',
          threadId,
          model,
          triggeredAction: result.triggeredAction,
          exposureDelta: result.exposureDelta,
        })
      );

      return jsonResponse({ ok: true, model, data: result }, 200, cors);
    } catch (err) {
      const errObj = err as Error & { status?: number };
      const msg = errObj?.message || String(err);
      console.error(JSON.stringify({ event: 'ai_chat_error', threadId, model, error: msg }));
      const status =
        errObj?.status === 429 || msg.includes('429') || msg.toLowerCase().includes('quota')
          ? 429
          : 502;
      return jsonResponse(
        {
          ok: false,
          error:
            status === 429
              ? 'Gemini AI đang tạm hết hạn mức lượt gọi miễn phí, thử lại sau ít phút hoặc dùng các lựa chọn có sẵn.'
              : 'Không thể kết nối Gemini AI lúc này. Bạn vẫn có thể tiếp tục bằng các lựa chọn có sẵn.',
        },
        status,
        cors
      );
    }
  },
} satisfies ExportedHandler<WorkerEnv>;
