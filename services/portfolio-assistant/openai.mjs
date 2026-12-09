import { instructions } from "./knowledge.mjs";

export const offTopicMessage = "I can help with questions about Kesav’s experience, projects, skills, or fit for a role. Please ask me something about his profile.";

export function openAIProvider({ key, model, fetchImpl = fetch }) {
  return async function* answer(messages, signal) {
    const response = await fetchImpl("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        instructions,
        input: messages.map((message) => message.role === "assistant" ? {
          ...message,
          content: message.content === offTopicMessage ? "OFF_TOPIC" : `PROFILE\n${message.content}`,
        } : message),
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
    let scopeLine = "";
    let profileAnswer = false;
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
          if (event.type === "response.output_text.delta" && typeof event.delta === "string") {
            if (profileAnswer) {
              yield event.delta;
              continue;
            }
            scopeLine = (scopeLine + event.delta).trimStart();
            const separator = scopeLine.indexOf("\n");
            const marker = (separator < 0 ? scopeLine : scopeLine.slice(0, separator)).trim();
            if (marker === "OFF_TOPIC") {
              yield offTopicMessage;
              return;
            }
            if (separator < 0 && "PROFILE".startsWith(marker)) continue;
            if (separator < 0 && "OFF_TOPIC".startsWith(marker)) continue;
            if (separator < 0 || marker !== "PROFILE") throw new Error("Model scope was missing or invalid");
            profileAnswer = true;
            const initialAnswer = scopeLine.slice(separator + 1);
            if (initialAnswer) yield initialAnswer;
          }
          if (event.type === "response.completed") completed = true;
          if (event.type === "error" || event.type === "response.failed" || event.type === "response.incomplete") {
            throw new Error("Model stream failed");
          }
        }
      }
      if (!completed || !profileAnswer) throw new Error("Model stream ended early");
    } finally {
      await reader.cancel().catch(() => {});
    }
  };
}
