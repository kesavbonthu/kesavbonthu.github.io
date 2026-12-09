"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties, FocusEvent, PointerEvent } from "react";

const stages = [
  { title: "Explore", group: "Strategy", statement: "Understand before solving.", detail: "Customer research, market intelligence, competitive analysis, workflow discovery, customer interviews, and opportunity identification." },
  { title: "Envision", group: "Strategy", statement: "Turn opportunities into strategic direction.", detail: "Product vision, business strategy, value proposition, problem definition, product positioning, and success metrics." },
  { title: "Prioritize", group: "Strategy", statement: "Focus on what creates the most value.", detail: "Roadmapping, ROI assessment, technical feasibility, resource allocation, risk management, stakeholder alignment, and trade-offs." },
  { title: "Design", group: "Execution", statement: "Translate strategy into meaningful solutions.", detail: "Product requirements, UX design, systems thinking, technical architecture, prototyping, and AI solution design." },
  { title: "Execute", group: "Execution", statement: "Transform ideas into reality.", detail: "Cross-functional leadership, engineering collaboration, agile delivery, dependency management, execution planning, and release management." },
  { title: "Validate", group: "Execution", statement: "Replace assumptions with evidence.", detail: "Experimentation, usability testing, product analytics, quality assurance, AI evaluations, guardrails, security, and compliance." },
  { title: "Scale", group: "Growth", statement: "Amplify measurable impact.", detail: "Go-to-market strategy, adoption, change management, operational efficiency, scalability, reliability, and growth." },
  { title: "Evolve", group: "Growth", statement: "Continuously challenge and improve.", detail: "Customer feedback, performance monitoring, continuous discovery, optimization, retrospectives, and product iteration." },
];

const dimensions = [
  { title: "Customer", group: "Strategy", x: 243, y: 255, labelX: 224, labelY: 238, detail: "Customer empathy, desirability, experience, and problem-solving." },
  { title: "Business", group: "Execution", x: 317, y: 255, labelX: 336, labelY: 238, detail: "Strategy, commercial viability, growth, and measurable outcomes." },
  { title: "Technology", group: "Growth", x: 280, y: 320, labelX: 280, labelY: 346, detail: "Feasibility, innovation, architecture, AI, and scalability." },
];

const value = {
  title: "Value",
  detail: "Creating meaningful, scalable, and sustainable outcomes at the intersection of customer needs, business objectives, and technological possibilities.",
};

const canvas = 560;
const center = canvas / 2;
const orbitRadius = 173;
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function prefersReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function point(index: number, radius = orbitRadius) {
  const angle = (index / stages.length - .25) * 2 * Math.PI;
  return {
    x: Math.round((center + Math.cos(angle) * radius) * 100) / 100,
    y: Math.round((center + Math.sin(angle) * radius) * 100) / 100,
  };
}

function segment(index: number) {
  const start = point(index - .5);
  const end = point(index + .5);
  return `M ${start.x} ${start.y} A ${orbitRadius} ${orbitRadius} 0 0 1 ${end.x} ${end.y}`;
}

function position(x: number, y: number): CSSProperties {
  return { left: `${x / canvas * 100}%`, top: `${y / canvas * 100}%` };
}

const controls = [
  ...stages.map(({ title, group }, index) => {
    const { x, y } = point(index, 218);
    return {
      title,
      group,
      className: "value-stage-control",
      style: { ...position(x, y), animationDelay: `${index * 32}ms` },
    };
  }),
  ...dimensions.map(({ title, group, labelX, labelY }) => ({
    title, group, className: "value-dimension-control", style: position(labelX, labelY),
  })),
  { title: value.title, group: undefined, className: "value-center-control", style: position(center, center) },
];

const panels: {
  title: string;
  detail: string;
  group?: string;
  statement?: string;
}[] = [
  { title: "Creating Value. Continuously.", detail: "Where customer needs, business strategy, and technology converge." },
  ...stages,
  ...dimensions,
  value,
];

function TypedText({ text, delay, pace }: { text: string; delay: number; pace: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now() + delay;
    function tick(now: number) {
      const length = Math.min(text.length, Math.max(0, Math.floor((now - start) / pace)));
      setCount(length);
      if (length < text.length) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [delay, pace, text.length]);

  return (
    <>
      <span className="value-type-source">{text}</span>
      <span className="value-type-overlay" aria-hidden="true" data-typing={count > 0 && count < text.length}>
        {text.slice(0, count)}
      </span>
    </>
  );
}

export default function ApproachLoop() {
  const diagram = useRef<HTMLDivElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const panelId = useId();
  const [revealed, setRevealed] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [autoIndex, setAutoIndex] = useState(-1);
  const reducedMotion = useSyncExternalStore(subscribeToReducedMotion, prefersReducedMotion, () => false);
  const inspection = hovered ?? focused ?? selected;
  const active = inspection ?? (reducedMotion ? null : stages[autoIndex]?.title ?? null);
  const activeStage = stages.findIndex(({ title }) => title === active);
  const activePoint = point(activeStage);

  function reset() {
    clearTimeout(leaveTimer.current);
    setHovered(null);
    setFocused(null);
    setSelected(null);
  }

  useEffect(() => {
    const current = diagram.current;
    if (!current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= .22);
      if (entry.isIntersecting) setRevealed(true);
    }, { threshold: .22 });
    observer.observe(current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function dismiss(event: globalThis.PointerEvent) {
      if (event.target instanceof Node && !diagram.current?.contains(event.target)) reset();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") reset();
    }
    window.addEventListener("pointerdown", dismiss);
    window.addEventListener("keydown", escape);
    return () => {
      clearTimeout(leaveTimer.current);
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion || inspection !== null) return;

    let timer: number | undefined;
    function schedule() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      timer = window.setTimeout(
        () => setAutoIndex((index) => (index + 1) % stages.length),
        autoIndex < 0 ? 1400 : 3900,
      );
    }

    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [autoIndex, inView, inspection, reducedMotion]);

  function resumeFrom(title: string) {
    const index = stages.findIndex((stage) => stage.title === title);
    if (index >= 0) setAutoIndex(index);
  }

  function hover(title: string, event: PointerEvent) {
    if (event.pointerType === "touch") return;
    clearTimeout(leaveTimer.current);
    setHovered(title);
    if (!selected) resumeFrom(title);
  }

  function leave(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => setHovered(null), 90);
  }

  function select(title: string) {
    clearTimeout(leaveTimer.current);
    setHovered(null);
    setFocused(null);
    resumeFrom(title);
    setSelected((current) => current === title ? null : title);
  }

  function focus(title: string, event: FocusEvent<HTMLButtonElement>) {
    if (event.currentTarget.matches(":focus-visible")) {
      setHovered(null);
      setFocused(title);
      if (!selected) resumeFrom(title);
    }
  }

  return (
    <div className="value-engine">
      <div ref={diagram} className="value-orbit" data-revealed={revealed} data-in-view={inView} data-engaged={active !== null}>
        <svg viewBox={`0 0 ${canvas} ${canvas}`} className="value-orbit-graphic" aria-hidden="true">
          <circle className="value-orbit-track" cx={center} cy={center} r={orbitRadius} pathLength="1" />
          {stages.map(({ title, group }, index) => {
            const { x, y } = point(index);
            return (
              <g key={title} className="value-orbit-stage" data-group={group} data-active={active === title}>
                <path className="value-orbit-segment" d={segment(index)} />
                <path
                  className="value-orbit-hit"
                  d={segment(index)}
                  onPointerEnter={(event) => hover(title, event)}
                  onPointerLeave={leave}
                  onClick={() => select(title)}
                />
                <circle className="value-stage-halo" cx={x} cy={y} r="13" />
                <circle className="value-stage-node" cx={x} cy={y} r="5" />
              </g>
            );
          })}
          {activeStage >= 0 && (
            <path
              key={active}
              className="value-inward"
              data-group={stages[activeStage].group}
              d={`M ${activePoint.x} ${activePoint.y} L ${center} ${center}`}
              pathLength="1"
            />
          )}
          <circle className="value-outward" data-active={active === value.title} cx={center} cy={center} r={orbitRadius} />
          <g className="value-venn">
            {dimensions.map(({ title, group, x, y }) => (
              <circle
                key={title}
                className="value-dimension-circle"
                data-group={group}
                data-active={active === title || active === value.title}
                cx={x} cy={y} r="65"
                onPointerEnter={(event) => hover(title, event)}
                onPointerLeave={leave}
                onClick={() => select(title)}
              />
            ))}
            <circle className="value-core" data-active={active !== null} cx={center} cy={center} r="23" />
          </g>
        </svg>

        {controls.map(({ title, group, className, style }) => (
          <button
            key={title}
            type="button"
            className={className}
            data-group={group}
            data-active={active === title}
            aria-pressed={selected === title}
            aria-controls={panelId}
            style={style}
            onPointerEnter={(event) => hover(title, event)}
            onPointerLeave={leave}
            onFocus={(event) => focus(title, event)}
            onBlur={() => setFocused(null)}
            onClick={() => select(title)}
          >
            {className === "value-stage-control" ? <span className="value-stage-title">{title}</span> : title}
          </button>
        ))}
      </div>

      <div id={panelId} className="value-engine-panel" aria-live={inspection ? "polite" : "off"} aria-atomic="true">
        {panels.map((panel) => {
          const current = panel.title === (active ?? panels[0].title);
          const typing = current && inView && !reducedMotion;
          const statementStart = panel.title.length * 14;
          const detailStart = statementStart + (panel.statement?.length ?? 0) * 10;
          return (
            <div
              key={panel.title}
              className="value-engine-info"
              data-active={current}
              data-group={panel.group}
              aria-hidden={!current}
            >
              {panel.group && (
                <p className="value-info-meta value-type-field">{typing ? <TypedText text={panel.group} delay={0} pace={14} /> : panel.group}</p>
              )}
              <h3 className="value-type-field">{typing ? <TypedText text={panel.title} delay={0} pace={14} /> : panel.title}</h3>
              {panel.statement && (
                <p className="value-info-statement value-type-field">
                  {typing ? <TypedText text={panel.statement} delay={statementStart} pace={10} /> : panel.statement}
                </p>
              )}
              <p className="value-info-detail value-type-field">
                {typing ? <TypedText text={panel.detail} delay={detailStart} pace={7} /> : panel.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
