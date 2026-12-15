import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://eyucfvxxeyrrsxrolygf.supabase.co";
const SUPABASE_KEY = "sb_publishable_AitP064lAFLbjwHutycIgg_7wAoBZzT";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

export type ConfessionAnswer = "yes" | "think_about_it";

export interface SubmitResponseResult {
  ok: boolean;
  error?: string;
}

function getSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  const key = "celin_confession_session_id";
  let existing = window.sessionStorage.getItem(key);
  if (!existing) {
    existing =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    window.sessionStorage.setItem(key, existing);
  }
  return existing;
}

export async function submitConfessionResponse(
  answer: ConfessionAnswer,
  buttonLabel: string,
  note?: string
): Promise<SubmitResponseResult> {
  try {
    const viewport =
      typeof window !== "undefined"
        ? `${window.innerWidth}x${window.innerHeight}`
        : "unknown";
    const userAgent =
      typeof navigator !== "undefined" ? navigator.userAgent : "unknown";

    const { error } = await supabase.from("celin_confession_responses").insert({
      recipient: "Celin",
      sender: "Vinzee",
      answer,
      button_label: buttonLabel,
      note: note?.trim() || null,
      user_agent: userAgent,
      viewport,
      session_id: getSessionId(),
    });

    if (error) {
      return { ok: false, error: error.message };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
