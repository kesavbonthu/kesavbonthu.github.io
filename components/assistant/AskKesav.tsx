"use client";

import { ArrowDownRight, ArrowUpRight, Minus, Square, X } from "lucide-react";
import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { assetPath } from "@/lib/asset-path";
import styles from "./AskKesav.module.css";

const examples = [
  "What products has Kesav launched?",
  "Tell me about his AI experience.",
  "How technical is Kesav as a Product Manager?",
  "What are his biggest professional achievements?",
  "Is Kesav a good fit for my team?",
  "Compare his experience against a job description.",
];
const maxQuestion = 6000;
const productionHost = "kesavbonthu.github.io";
const productionEndpoint = "https://ask-kesav-ai-backend.vercel.app/chat";
const OpenAssistant = createContext<(() => void) | null>(null);
type Source = { title: string; href: string };
type Turn = { question: string; answer: string; sources: Source[]; status: "working" | "done" | "error" | "stopped" };

function isLocal(hostname: string) {
  return hostname === "localhost" || hostname === "127.0.0.1";
}

function configuredEndpoint(local = false) {
  const configured = process.env.NEXT_PUBLIC_ASSISTANT_URL?.trim();
  if (!configured) return local ? "http://127.0.0.1:8787/chat" : null;

  try {
    const url = new URL(configured);
    const secure = url.protocol === "https:" || (local && url.protocol === "http:" && isLocal(url.hostname));
    if (!secure || url.username || url.password || url.search || url.hash) return null;
    return url.href.replace(/\/$/, "");
  } catch {
    return null;
  }
}

function subscribeEndpoint() {
  return () => {};
}

function browserEndpoint() {
  const { hostname } = window.location;
  return configuredEndpoint(isLocal(hostname)) ?? (hostname === productionHost ? productionEndpoint : null);
}

function publicEndpoint() {
  return configuredEndpoint();
}

function AssistantAvatar() {
  return <Image className={styles.avatar} src={assetPath("/kesav-assistant-avatar.webp")}
    width={40} height={40} alt="" />;
}

export function AskKesavCommand() {
  const open = useContext(OpenAssistant);
  if (!open) return null;

  return <button className={styles.command} type="button" onClick={open} aria-haspopup="dialog">
    <AssistantAvatar /> $ ask_kesav_ai <ArrowUpRight size={14} aria-hidden="true" />
  </button>;
}

function plainText(text: string) {
  return text.replace(/\s*\[source:[a-z0-9-]*\]?/g, "").replace(/\s*\[(?:s|so|sou|sour|sourc|source)$/, "");
}

function validSource(value: unknown): value is Source {
  if (!value || typeof value !== "object" || !("title" in value) || !("href" in value)) return false;
  return typeof value.title === "string" && typeof value.href === "string" &&
    /^\/(?:#[a-z-]+|projects\/[a-z0-9-]+\/|Kesav-Bonthu-Resume\.pdf)$/.test(value.href);
}

export default function AskKesav({ children }: { children: ReactNode }) {
  const url = useSyncExternalStore(subscribeEndpoint, browserEndpoint, publicEndpoint);
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const history = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const request = useRef<AbortController | null>(null);

  useEffect(() => {
    const node = dialog.current;
    if (open && node && !node.open) {
      node.showModal();
      input.current?.focus();
    }
    if (!open && node?.open) node.close();
  }, [open]);

  useEffect(() => {
    const node = history.current;
    if (open && node) node.scrollTop = node.scrollHeight;
  }, [open, turns]);

  useEffect(() => () => request.current?.abort(), []);

  async function ask(question: string, previous = turns) {
    const clean = question.trim();
    if (!clean || !url || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setDraft("");
    const next: Turn = { question: clean, answer: "", sources: [], status: "working" };
    setTurns([...previous, next]);

    function update(changes: Partial<Turn>) {
      if (request.current === controller) {
        Object.assign(next, changes);
        setTurns([...previous, { ...next }]);
      }
    }

    try {
      const messages = previous.filter((turn) => turn.status === "done").slice(-4)
        .flatMap(({ question, answer }) => [
          { role: "user", content: question.slice(0, 1400) },
          { role: "assistant", content: plainText(answer).slice(0, 1400) },
        ]);
      messages.push({ role: "user", content: clean });
      while (new TextEncoder().encode(JSON.stringify({ messages })).length > 24_000 && messages.length > 1) {
        messages.splice(0, 2);
      }
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages }),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(32_000)]),
      });
      if (!response.ok || !response.body) {
        throw new Error(response.status === 429 ? "The assistant is busy. Please try again later." : "The assistant couldn’t respond. Please try again.");
      }
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "";
      let completed = false;
      try {
        for (;;) {
          const chunk = await reader.read();
          if (chunk.done) break;
          buffer += chunk.value;
          let boundary = buffer.indexOf("\n");
          while (boundary >= 0) {
            const event = JSON.parse(buffer.slice(0, boundary));
            buffer = buffer.slice(boundary + 1);
            boundary = buffer.indexOf("\n");
            if (typeof event.delta === "string") update({ answer: next.answer + event.delta });
            if (Array.isArray(event.sources)) {
              completed = true;
              update({
                answer: typeof event.answer === "string" ? event.answer : next.answer,
                sources: event.sources.filter(validSource).slice(0, 4),
                status: "done",
              });
            }
            if (typeof event.error === "string") throw new Error("The assistant couldn’t finish this response. Please try again.");
          }
        }
      } finally {
        await reader.cancel().catch(() => {});
      }
      if (!completed) throw new Error("The response was interrupted. Please try again.");
    } catch (error) {
      update(controller.signal.aborted ? { status: "stopped" } : {
        answer: error instanceof Error && /^(The assistant|The response)/.test(error.message)
          ? error.message : "The assistant couldn’t respond. Please try again.",
        status: "error",
      });
    } finally {
      if (request.current === controller) request.current = null;
    }
  }

  function clear() {
    request.current?.abort();
    request.current = null;
    setTurns([]);
    setDraft("");
    input.current?.focus();
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void ask(draft);
  }

  const busy = turns.at(-1)?.status === "working";
  const last = turns.at(-1);
  const minimize = () => setOpen(false);
  function openAssistant() {
    setHasOpened(true);
    setOpen(true);
  }

  function close() {
    request.current?.abort();
    setOpen(false);
  }

  return (
    <OpenAssistant.Provider value={url ? openAssistant : null}>
      {children}
      {url && <>
        <button className={styles.trigger} onClick={openAssistant} type="button" aria-haspopup="dialog">
          <AssistantAvatar /> Ask Kesav AI
          {!hasOpened && <span className={styles.cue} aria-hidden="true">Ask about my work</span>}
        </button>
        <dialog ref={dialog} className={styles.dialog} aria-labelledby="ask-kesav-title"
          data-lenis-prevent onCancel={close}>
          <header className={styles.header}>
            <div className={styles.identity}>
              <AssistantAvatar />
              <div>
                <h2 id="ask-kesav-title">Ask Kesav AI</h2>
                <p>AI-powered portfolio assistant</p>
              </div>
            </div>
            <div className={styles.controls}>
              <button type="button" onClick={clear} disabled={!turns.length && !draft}>Clear</button>
              <button type="button" onClick={minimize} aria-label="Minimize assistant"><Minus size={18} /></button>
              <button type="button" onClick={close} aria-label="Close assistant"><X size={18} /></button>
            </div>
          </header>
          <div ref={history} className={styles.history} aria-label="Conversation">
            {turns.length === 0 && <ul className={styles.suggestions} aria-label="Suggested questions">
              {examples.map((question, index) => <li key={question}>
                <button type="button" onClick={() => {
                  if (index === examples.length - 1) {
                    setDraft("Compare Kesav’s experience against this job description:\n\n");
                    input.current?.focus();
                  } else void ask(question);
                }}>{question}<ArrowDownRight size={15} aria-hidden="true" /></button>
              </li>)}
            </ul>}
            {turns.map(({ question, answer, status, sources }, index) => (
              <article className={styles.turn} key={index}>
                <p className={styles.label}>You</p>
                <p className={styles.message}>{question}</p>
                <p className={styles.label}>Ask Kesav AI</p>
                <p className={styles.message}>{plainText(answer) || (status === "working" ? "Thinking…" : "Response stopped.")}</p>
                {status === "stopped" && answer && <p className={styles.note}>Response stopped.</p>}
                {sources.length > 0 && <ul className={styles.sources} aria-label="Supporting portfolio sources">
                  {sources.map(({ title, href }) => (
                    <li key={href}><a href={assetPath(href)} onClick={minimize}>{title}<ArrowUpRight size={13} aria-hidden="true" /></a></li>
                  ))}
                </ul>}
              </article>
            ))}
            {!busy && (last?.status === "stopped" || last?.status === "error") && (
              <button className={styles.retry} type="button" onClick={() => void ask(last.question, turns.slice(0, -1))}>Retry response</button>
            )}
            <span className="sr-only" role="status">{busy ? "Generating response" : last?.status === "done" ? "Response ready" : ""}</span>
          </div>
          <form onSubmit={submit} className={styles.composer}>
            <label htmlFor="ask-kesav-input" className="sr-only">Ask a portfolio question</label>
            <textarea ref={input} id="ask-kesav-input" value={draft} onChange={(event) => setDraft(event.target.value)}
              maxLength={maxQuestion} rows={2} placeholder="Ask about Kesav’s work…" />
            <div className={styles.formEnd}>
              <span>Questions are combined with relevant info from my profile before the AI generates an answer</span>
              {busy ? <button type="button" onClick={() => request.current?.abort()}><Square size={12} aria-hidden="true" /> Stop</button>
                : <button type="submit" disabled={!draft.trim()}>Send <ArrowUpRight size={15} aria-hidden="true" /></button>}
            </div>
          </form>
        </dialog>
      </>}
    </OpenAssistant.Provider>
  );
}
