import { openAIProvider } from "./openai.mjs";
import { createAssistantServer } from "./server.mjs";

const key = process.env.OPENAI_API_KEY?.trim();
if (!key) {
  console.error("Set OPENAI_API_KEY in .env.local or in the backend environment.");
  process.exit(1);
}

const allowedOrigins = new Set(
  (process.env.ASSISTANT_ALLOWED_ORIGINS ??
    "http://localhost:3000,http://127.0.0.1:3000,http://127.0.0.1:4182")
    .split(",").map((origin) => origin.trim()).filter(Boolean),
);
const host = process.env.ASSISTANT_HOST || "127.0.0.1";
const port = Number(process.env.PORT || process.env.ASSISTANT_PORT || 8787);
const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

const dailyRequestLimit = Number(process.env.ASSISTANT_DAILY_REQUEST_LIMIT || 300);
if (!Number.isSafeInteger(dailyRequestLimit) || dailyRequestLimit < 1) {
  console.error("Set ASSISTANT_DAILY_REQUEST_LIMIT to a positive whole number.");
  process.exit(1);
}

createAssistantServer({ answer: openAIProvider({ key, model }), allowedOrigins, dailyRequestLimit })
  .listen(port, host, () => process.stdout.write(`Portfolio assistant listening on http://${host}:${port}\n`));
