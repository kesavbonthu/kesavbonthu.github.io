import { instructions } from "./knowledge.mjs";

export function openAIProvider({ key, model, fetchImpl = fetch }) {
  return async function* answer(messages, signal) {
    const response = await fetchImpl("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        instructions,
        input: messages,
        stream: true,
        store: false,
        max_output_tokens: 600,
      }),
      signal,
    });
    if (!response.ok || !response.body) throw new Error("Model request failed");

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let completed = false;
    try {
      for (;;) {
        const chunk = await reader.read();
        if (chunk.done) break;
        buffer += decoder.decode(chunk.value, { stream: true });
        let end = buffer.indexOf("\n");
        while (end >= 0) {
          const line = buffer.slice(0, end).trim();
          buffer = buffer.slice(end + 1);
          end = buffer.indexOf("\n");
          if (!line.startsWith("data:") || line === "data: [DONE]") continue;

          const event = JSON.parse(line.slice(5));
          if (event.type === "response.output_text.delta" && typeof event.delta === "string") yield event.delta;
          if (event.type === "response.completed") completed = true;
          if (event.type === "error" || event.type === "response.failed" || event.type === "response.incomplete") {
            throw new Error("Model stream failed");
          }
        }
      }
      if (!completed) throw new Error("Model stream ended early");
    } finally {
      await reader.cancel().catch(() => {});
    }
  };
}
