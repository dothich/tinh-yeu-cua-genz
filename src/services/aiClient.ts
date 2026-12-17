import {
  AI_CHAT_RESPONSE_SCHEMA,
  ALLOWED_THREAD_IDS,
  buildCharacterSystemInstruction,
  buildConversationInput,
  sanitizeAiResponse,
  type AiGameStateContext,
  type AiSanitizedResponse,
} from '../../shared/aiChatEngine.mjs';

export type GeminiModelId = 'gemini-3.5-flash-lite' | 'gemini-4-hydrogen';

export interface AiSettings {
  enabled: boolean;
  model: GeminiModelId;
  customProxyUrl: string;
  customApiKey: string;
}

const AI_SETTINGS_KEY = 'tinh_yeu_cua_genz_ai_settings_v1';

// Trỏ về Cloudflare Worker Proxy bảo mật (chứa Secret GEMINI_API_KEY phía server, không lộ key ở frontend)
export const PRODUCTION_WORKER_URL: string =
  (import.meta.env.VITE_AI_PROXY_URL as string | undefined)?.trim() ||
  'https://tinh-yeu-cua-genz-ai.phong-xac-suat-online.workers.dev';

export function isLocalHost(): boolean {
  if (typeof window === 'undefined') return false;
  const h = window.location.hostname;
  return h === '127.0.0.1' || h === 'localhost';
}

export function loadAiSettings(): AiSettings {
  const defaults: AiSettings = {
    enabled: true,
    model: 'gemini-3.5-flash-lite',
    customProxyUrl: '',
    customApiKey: '',
  };
  try {
    const raw = localStorage.getItem(AI_SETTINGS_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<AiSettings>;
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : defaults.enabled,
      model:
        parsed.model === 'gemini-4-hydrogen' || parsed.model === 'gemini-3.5-flash-lite'
          ? parsed.model
          : defaults.model,
      customProxyUrl: typeof parsed.customProxyUrl === 'string' ? parsed.customProxyUrl : '',
      customApiKey: typeof parsed.customApiKey === 'string' ? parsed.customApiKey : '',
    };
  } catch {
    return defaults;
  }
}

export function saveAiSettings(settings: AiSettings): void {
  try {
    localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}

export function isThreadAiSupported(threadId: string): boolean {
  return ALLOWED_THREAD_IDS.has(threadId);
}

/**
 * Xác định endpoint proxy hiệu lực:
 * 1. URL tùy chỉnh người dùng nhập trong Cài đặt AI
 * 2. Local server (/api/chat) nếu đang chạy ở 127.0.0.1 / localhost
 * 3. Cloudflare Worker Proxy production nếu đã cấu hình
 */
export function resolveProxyBaseUrl(settings: AiSettings): string | null {
  const custom = settings.customProxyUrl.trim().replace(/\/+$/, '');
  if (custom) return custom;
  if (isLocalHost()) return '';
  if (PRODUCTION_WORKER_URL) return PRODUCTION_WORKER_URL.replace(/\/+$/, '');
  return null;
}

export interface AiChatCallResult {
  ok: boolean;
  data?: AiSanitizedResponse;
  model?: string;
  error?: string;
}

/**
 * Gọi trực tiếp REST Interactions API của Gemini nếu người chơi nhập key cá nhân mà không dùng proxy.
 */
async function callGeminiDirectBrowser(
  apiKey: string,
  model: GeminiModelId,
  threadId: string,
  userMessage: string,
  history: Array<{ senderId: string; text: string }>,
  gameState: AiGameStateContext
): Promise<AiChatCallResult> {
  const systemInstruction = buildCharacterSystemInstruction(threadId, gameState);
  const promptInput = buildConversationInput(history, userMessage);

  const res = await fetch('https://generativelanguage.googleapis.com/v1/interactions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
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

  if (!res.ok) {
    return {
      ok: false,
      error:
        res.status === 429
          ? 'API key cá nhân tạm chạm hạn mức lượt gọi, thử lại sau ít phút.'
          : `Lỗi Gemini API (${res.status}). Kiểm tra lại API Key trong Cài đặt AI.`,
    };
  }

  const json = (await res.json()) as {
    output_text?: string;
    outputs?: Array<{ type?: string; text?: string }>;
    steps?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>;
  };

  let rawText = json.output_text || '';
  if (!rawText && Array.isArray(json.steps)) {
    for (let i = json.steps.length - 1; i >= 0; i--) {
      const step = json.steps[i];
      if (step.type === 'model_output' && Array.isArray(step.content)) {
        const textParts = step.content.filter((p) => p.type === 'text' && p.text).map((p) => p.text);
        if (textParts.length > 0) {
          rawText = textParts.join('');
          break;
        }
      }
    }
  }
  if (!rawText && Array.isArray(json.outputs)) {
    rawText = json.outputs.map((o) => o.text || '').join('');
  }

  return {
    ok: true,
    model,
    data: sanitizeAiResponse(rawText, threadId),
  };
}

/**
 * Gửi tin nhắn tự do của Lai Bâng tới Gemini AI (qua Proxy bảo mật hoặc Key cá nhân).
 */
export async function sendFreeformAiChat(params: {
  settings: AiSettings;
  threadId: string;
  userMessage: string;
  history: Array<{ senderId: string; text: string }>;
  gameState: AiGameStateContext;
}): Promise<AiChatCallResult> {
  const { settings, threadId, userMessage, history, gameState } = params;
  const proxyBase = resolveProxyBaseUrl(settings);
  const customKey = settings.customApiKey.trim();

  // Nếu đang chạy static web chưa gắn Worker URL nhưng người chơi có key riêng -> gọi thẳng Gemini REST
  if (proxyBase === null) {
    if (customKey) {
      try {
        return await callGeminiDirectBrowser(
          customKey,
          settings.model,
          threadId,
          userMessage,
          history,
          gameState
        );
      } catch {
        return {
          ok: false,
          error: 'Không thể kết nối tới Gemini API. Kiểm tra kết nối mạng hoặc API Key.',
        };
      }
    }
    return {
      ok: false,
      error: 'Chưa cấu hình máy chủ AI Proxy. Mở nút "Gemini AI" trên góc trên để nhập API Key miễn phí.',
    };
  }

  const endpoint = `${proxyBase}/api/chat`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (customKey) {
    headers['X-User-Gemini-Key'] = customKey;
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        threadId,
        userMessage,
        model: settings.model,
        history: history.slice(-14),
        gameState,
      }),
    });

    const json = (await res.json()) as AiChatCallResult;
    if (!res.ok || !json.ok || !json.data) {
      return {
        ok: false,
        error: json.error || `Máy chủ AI phản hồi lỗi (${res.status}).`,
      };
    }
    return json;
  } catch {
    return {
      ok: false,
      error: 'Mất kết nối máy chủ Gemini AI. Bạn vẫn có thể tiếp tục chơi bằng các lựa chọn có sẵn.',
    };
  }
}

export async function checkAiConnection(
  settings: AiSettings
): Promise<{ ok: boolean; label: string }> {
  const proxyBase = resolveProxyBaseUrl(settings);
  if (proxyBase === null) {
    if (settings.customApiKey.trim()) {
      return { ok: true, label: 'Đang dùng API Key cá nhân trực tiếp' };
    }
    return { ok: false, label: 'Chưa kết nối Proxy và chưa nhập API Key' };
  }

  try {
    const res = await fetch(`${proxyBase}/api/health`);
    if (!res.ok) {
      return { ok: false, label: `Proxy phản hồi HTTP ${res.status}` };
    }
    const json = (await res.json()) as {
      ok?: boolean;
      service?: string;
      hasServerKey?: boolean;
      keySlots?: number;
    };
    if (json.ok && (json.hasServerKey || settings.customApiKey.trim())) {
      const mode = json.service?.includes('local') ? 'Local Proxy' : 'Cloudflare Worker Proxy';
      return {
        ok: true,
        label: `Đã kết nối ${mode} (${json.keySlots ?? 1} khóa dự phòng)`,
      };
    }
    return { ok: false, label: 'Proxy đang chạy nhưng chưa nạp GEMINI_API_KEY' };
  } catch {
    return { ok: false, label: 'Không gọi được tới máy chủ Proxy AI' };
  }
}
