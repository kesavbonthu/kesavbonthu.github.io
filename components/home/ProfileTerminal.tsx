"use client";

import { useEffect, useRef, useState } from "react";
import { AskKesavCommand } from "@/components/assistant/AskKesav";
import styles from "./ProfileTerminal.module.css";

const lines = [
  "> initializing profile...",
  "domains: Enterprise Platforms · Financial Services · Healthcare AI",
  "work: Agentic AI · Developer Experience · Analytics Platforms · Workflow Automation",
  "product: 0 → 1 Products · Platform Strategy · Cross-functional Leadership · Business Strategy",
];

const lineEnds = lines.map((line, index) =>
  lines.slice(0, index).reduce((length, previous) => length + previous.length, line.length),
);
const totalCharacters = lineEnds[lineEnds.length - 1];
const revealMs = 280;

export default function ProfileTerminal() {
  const terminal = useRef<HTMLDivElement>(null);
  const [written, setWritten] = useState<number | null>(null);

  useEffect(() => {
    const element = terminal.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    let timer: number | undefined;
    let count = 0;

    function showStatic() {
      observer?.disconnect();
      window.clearTimeout(timer);
      setWritten(totalCharacters);
    }

    function typeNext() {
      count += 1;
      setWritten(count);
      if (count === totalCharacters) return;

      const delay = count === lineEnds[0] ? 320 : lineEnds.includes(count) ? 125 : count < lineEnds[0] ? 30 : 13;
      timer = window.setTimeout(typeNext, delay);
    }

    function start() {
      observer?.disconnect();
      setWritten(0);
      timer = window.setTimeout(typeNext, revealMs);
    }

    function handleMotionChange(event: MediaQueryListEvent) {
      if (event.matches) showStatic();
    }

    if (!reducedMotion.matches) {
      if (typeof IntersectionObserver === "undefined") {
        start();
      } else {
        observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) start();
        }, { threshold: 0.25 });
        observer.observe(element);
      }
    }

    reducedMotion.addEventListener("change", handleMotionChange);
    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  const visibleCharacters = written ?? totalCharacters;
  const currentLine = lineEnds.findIndex((end) => end >= visibleCharacters);

  return (
    <div
      ref={terminal}
      className={styles.terminal}
      data-phase={written === null ? "waiting" : written === totalCharacters ? "complete" : "typing"}
      role="group"
      aria-label="Profile terminal"
    >
      {lines.map((line, index) => {
        const start = lineEnds[index - 1] ?? 0;
        const visible = Math.max(0, Math.min(line.length, visibleCharacters - start));
        const labelLength = index === 0 ? 0 : line.indexOf(":") + 1;
        const lastLine = index === lines.length - 1;
        // Keep the complete text in the document so line wrapping stays stable while typing.
        return (
          <p className={styles.line} key={line}>
            {labelLength > 0 && <span className={styles.label}>{line.slice(0, Math.min(labelLength, visible))}</span>}
            {line.slice(labelLength, visible)}
            {(index === currentLine || (lastLine && visibleCharacters === totalCharacters)) &&
              <span className={styles.cursor} aria-hidden="true" />}
            <span className={styles.pending}>{line.slice(visible)}</span>
          </p>
        );
      })}
      <div className={styles.commandLine}>
        <AskKesavCommand />
      </div>
    </div>
  );
}
