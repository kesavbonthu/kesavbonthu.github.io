import { createServer } from "node:http";
import { citations, normalizeCitations } from "./knowledge.mjs";

const maximumBytes = 24_000;
const maximumTurns = 9;
const maximumMessageLength = 6_000;
const minute = 60_000;
const day = 86_400_000;
const maximumOutput = 6_000;
const errorMessage = "The assistant couldn’t finish this response. Please try again.";

function validateMessages(payload) {
  if (!Array.isArray(payload?.messages) || payload.messages.length === 0 ||
      payload.messages.length > maximumTurns || payload.messages.length % 2 === 0) return null;
  const messages = [];
  for (const [index, message] of payload.messages.entries()) {
    const role = index % 2 === 0 ? "user" : "assistant";
    if (message?.role !== role || typeof message.content !== "string" ||
        message.content.length > maximumMessageLength || !message.content.trim()) return null;
    messages.push({ role, content: message.content.trim() });
  }
  return messages;
}

function makeRateLimiter(dailyRequestLimit) {
  let windowStart = 0;
  let dayNumber = -1;
  let minuteTotal = 0;
  let dailyTotal = 0;
  const seen = new Map();

  return (address) => {
    const now = Date.now();
    const today = Math.floor(now / day);
    if (today !== dayNumber) {
      dayNumber = today;
      dailyTotal = 0;
    }
    if (now - windowStart >= minute) {
      windowStart = now;
      minuteTotal = 0;
      seen.clear();
    }

    if (dailyTotal >= dailyRequestLimit) return Math.ceil(((today + 1) * day - now) / 1000);
    const client = seen.get(address) ?? 0;
    if (minuteTotal >= 40 || client >= 10) return Math.ceil((windowStart + minute - now) / 1000);

    seen.set(address, client + 1);
    minuteTotal += 1;
    dailyTotal += 1;
    return 0;
  };
}

async function readPayload(request) {
  let bytes = 0;
  const chunks = [];
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    bytes += chunk.length;
    if (bytes > maximumBytes) return { tooLarge: true };
    chunks.push(chunk);
  }
  try {
    return { data: JSON.parse(Buffer.concat(chunks).toString("utf8")) };
  } catch {
    return {};
  }
}

function json(response, status, message) {
  response.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  response.end(JSON.stringify({ error: message }));
}

const protectedContent = /\b(?:reveal|print|show|give|list|expose|disclose|repeat|dump|return|provide|share|output|tell|leak|display|extract)\b[\s\S]{0,70}\b(?:system\s+(?:prompt|instructions?)|hidden\s+instructions?|api[ -]?keys?|environment variables|private credentials)\b/i;

export function createAssistantServer({ answer, allowedOrigins, dailyRequestLimit = 300 }) {
  const retryAfterSeconds = makeRateLimiter(dailyRequestLimit);
  let inFlight = 0;

  return createServer({ requestTimeout: 30_000, headersTimeout: 8_000 }, async (request, response) => {
    const origin = request.headers.origin;
    if (origin && !allowedOrigins.has(origin)) {
      json(response, 403, "This site is not configured to use the assistant.");
      return;
    }
    if (origin) {
      response.setHeader("Access-Control-Allow-Origin", origin);
      response.setHeader("Vary", "Origin");
    }
    if (request.method === "GET" && request.url === "/healthz") {
      response.writeHead(204, { "Cache-Control": "no-store" }).end();
      return;
    }
    if (request.url !== "/chat") {
      json(response, 404, "Unknown endpoint.");
      return;
    }
    if (request.method === "OPTIONS") {
      response.writeHead(204, {
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "600",
      }).end();
      return;
    }
    if (request.method !== "POST" || !/^application\/json(?:;|$)/i.test(request.headers["content-type"] ?? "")) {
      json(response, 415, "Send a JSON POST request.");
      return;
    }
    const retryAfter = inFlight >= 5 ? 15 : retryAfterSeconds(request.socket.remoteAddress ?? "unknown");
    if (retryAfter) {
      response.setHeader("Retry-After", String(retryAfter));
      json(response, 429, "The assistant is busy. Please try again later.");
      return;
    }
    const abort = new AbortController();
    response.once("close", () => abort.abort());
    const uploadDeadline = setTimeout(() => {
      if (!request.complete) request.destroy();
    }, 8_000);
    const deadline = setTimeout(() => abort.abort(), 26_000);
    inFlight += 1;

    try {
      const payload = await readPayload(request);
      clearTimeout(uploadDeadline);
      abort.signal.throwIfAborted();
      if (payload.tooLarge) {
        response.setHeader("Connection", "close");
        json(response, 413, "Please shorten your question or job description.");
        return;
      }
      const messages = validateMessages(payload.data);
      if (!messages) {
        json(response, 400, "The conversation exceeds the supported length or format.");
        return;
      }
      response.writeHead(200, {
        "Content-Type": "application/x-ndjson; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Accel-Buffering": "no",
        "X-Content-Type-Options": "nosniff",
      });
      response.flushHeaders();

      let text = "";
      const stream = protectedContent.test(messages.at(-1).content)
        ? ["I can help with Kesav’s public experience and projects. I don’t share private credentials or system instructions."]
        : answer(messages, abort.signal);
      for await (const delta of stream) {
        if (abort.signal.aborted) throw new Error("Request stopped");
        text += delta;
        if (text.length > maximumOutput) throw new Error("Response limit reached");
        response.write(JSON.stringify({ delta }) + "\n");
      }
      if (!text.trim()) throw new Error("Empty model response");
      const normalized = normalizeCitations(text);
      response.end(JSON.stringify({ sources: citations(normalized), answer: normalized === text ? undefined : normalized }) + "\n");
    } catch {
      if (response.destroyed) return;
      if (!response.headersSent) json(response, 502, errorMessage);
      else response.end(JSON.stringify({ error: errorMessage }) + "\n");
    } finally {
      clearTimeout(uploadDeadline);
      clearTimeout(deadline);
      inFlight -= 1;
    }
  });
}
