export type AiTriggeredAction =
  | 'none'
  | 'trigger_huy_wipe_trap'
  | 'huy_send_alibi'
  | 'solve_nhan_confession'
  | 'solve_huy_clock'
  | 'unlock_cctv'
  | 'solve_cctv_plate'
  | 'u443_finish_intro'
  | 'cuong_block_player';

export interface AiChatReply {
  senderId: 'unknown443' | 'trung' | 'nhan' | 'huy' | 'bopbop' | 'phuongem' | 'cuong';
  text: string;
}

export interface AiSanitizedResponse {
  replies: AiChatReply[];
  exposureDelta: number;
  trustDelta: number;
  suspicionDelta: number;
  triggeredAction: AiTriggeredAction;
  systemWarning: string;
}

export interface AiGameStateContext {
  currentNodeId?: string;
  flags?: string[];
  pinnedClueIds?: string[];
  exposure?: number;
  trust?: Record<string, number>;
}

export const ALLOWED_MODELS: Set<string>;
export const DEFAULT_GEMINI_MODEL: string;
export const ALLOWED_THREAD_IDS: Set<string>;
export const TRIGGERED_ACTIONS: AiTriggeredAction[];
export const LOCKED_CHAT_NODES: Record<string, string>;
export const AI_CHAT_RESPONSE_SCHEMA: Record<string, unknown>;

export function getLockedNodeReason(currentNodeId?: string): string | null;

export function buildCharacterSystemInstruction(
  threadId: string,
  gameState?: AiGameStateContext
): string;

export function buildConversationInput(
  history: Array<{ senderId: string; text: string }> | undefined,
  userMessage: string
): string;

export function sanitizeAiResponse(rawJsonText: string, threadId: string): AiSanitizedResponse;
