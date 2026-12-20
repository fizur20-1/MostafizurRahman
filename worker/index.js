// Cloudflare Worker: holds the Groq key(s) so they never reach the browser.
import { CHATBOT_SYSTEM_PROMPT } from "../src/lib/userProfile.js";

// Tried in order: if one is rate-limited, busy or removed, the next is used.
const MODELS = [
  "openai/gpt-oss-120b",
  "qwen/qwen3.8-27b",
  "openai/gpt-oss-20b",
  "allam-2-7b",
];

const MAX_HISTORY = 8;
const MAX_CHARS = 1000;
const ATTEMPT_MS = 8000;
const TOTAL_MS = 25000;

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((o) => o.trim());
    if (!allowed.includes(origin)) return new Response("Forbidden", { status: 403 });

    const cors = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      Vary: "Origin",
    };
    const json = (body, status = 200) => Response.json(body, { status, headers: cors });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

    if (env.CHAT_LIMIT) {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const { success } = await env.CHAT_LIMIT.limit({ key: ip });
      if (!success) return json({ error: "Too many requests" }, 429);
    }

    const body = await request.json().catch(() => null);
    const history = (Array.isArray(body?.messages) ? body.messages : [])
      .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string")
      .slice(-MAX_HISTORY)
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
    if (history.at(-1)?.role !== "user") return json({ error: "Bad request" }, 400);

    const keys = (env.GROQ_API_KEYS || "").split(",").map((k) => k.trim()).filter(Boolean);
    const messages = [{ role: "system", content: CHATBOT_SYSTEM_PROMPT }, ...history];
    const deadline = Date.now() + TOTAL_MS;

    for (const model of MODELS) {
      for (const [keyIndex, key] of keys.entries()) {
        const timeLeft = deadline - Date.now();
        if (timeLeft <= 0) return json({ error: "Upstream timed out" }, 503);
        try {
          const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
            body: JSON.stringify({ model, messages, temperature: 0.3, max_tokens: 800 }),
            signal: AbortSignal.timeout(Math.min(ATTEMPT_MS, timeLeft)),
          });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const data = await response.json();
          const reply = data?.choices?.[0]?.message?.content?.trim();
          if (!reply) throw new Error("Empty response");
          return json({ reply });
        } catch (error) {
          console.warn(`${model} with key #${keyIndex + 1} failed: ${error.message}`);
        }
      }
    }
    return json({ error: "All models unavailable" }, 503);
  },
};
