import type { Lang } from "../i18n";
import type { ContactInput } from "./validation";

export type SendResult = "ok" | "rate" | "error";

export interface ContactPayload extends ContactInput {
  lang: Lang;
  /** Honeypot field; empty for real visitors. */
  website: string;
}

/**
 * POST the message to /contact.php. Any problem (network, timeout, PHP error,
 * an HTML page from the host instead of JSON) becomes "error", so the form can
 * show a message and the Telegram fallback instead of failing silently.
 */
export async function sendContact(payload: ContactPayload, timeoutMs = 10_000): Promise<SendResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch("/contact.php", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
      credentials: "same-origin",
    });
    if (res.status === 429) return "rate";
    const body: unknown = await res.json().catch(() => null);
    return res.ok && typeof body === "object" && body !== null && (body as { ok?: unknown }).ok === true ? "ok" : "error";
  } catch {
    return "error";
  } finally {
    clearTimeout(timer);
  }
}
