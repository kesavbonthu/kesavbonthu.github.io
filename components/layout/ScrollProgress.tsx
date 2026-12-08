"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const indicator = useRef<HTMLSpanElement>(null);
  const percentage = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bar = indicator.current;
    const label = percentage.current;
    const page = document.scrollingElement;
    if (!bar || !label || !page) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = page.scrollHeight - page.clientHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, page.scrollTop / distance)) : 0;
      bar.style.transform = `scaleX(${progress})`;
      const text = `${Math.round(progress * 100)}%`;
      if (label.textContent !== text) label.textContent = text;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className="page-progress-shell" aria-hidden="true">
      <div className="page-progress">
        <span className="page-progress-fill" ref={indicator} />
        <span className="page-progress-value" ref={percentage}>0%</span>
      </div>
    </div>
  );
}
