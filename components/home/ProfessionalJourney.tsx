"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./ProfessionalJourney.module.css";

const milestones = [
  {
    title: "B.Tech — IIT Madras",
    organization: "IIT Madras",
    role: "B.Tech",
    period: "2014–2018",
  },
  {
    title: "Citi — Software Engineer, Markets Technology",
    organization: "Citi",
    role: "Software Engineer",
    period: "Aug 2018 – Aug 2020",
  },
  {
    title: "Citi — Technical Product Manager, Markets Technology",
    organization: "Citi",
    role: "Technical Product Manager",
    period: "Aug 2020 – Jul 2024",
  },
  {
    title: "MBA — UW Foster",
    organization: "UW Foster",
    role: "MBA",
    period: "2024–2026",
  },
  {
    title: "AI Product Manager Intern — EndoMD Health",
    organization: "EndoMD Health",
    role: "AI Product Manager Intern",
    period: "Jun–Aug 2025",
  },
  {
    title: "Product Manager — UW (Present)",
    organization: "UW",
    role: "Product Manager · Present",
    period: "",
  },
];

const width = 960;
const height = 420;
const trail = "M 76 314 C 345 314 615 84 884 84";

function trailPoint(t: number) {
  const u = 1 - t;
  return {
    x: 76 * u ** 3 + 3 * 345 * u ** 2 * t + 3 * 615 * u * t ** 2 + 884 * t ** 3,
    y: 314 - 230 * t ** 2 * (3 - 2 * t),
  };
}

const points = milestones.map((_, index) => trailPoint(index / (milestones.length - 1)));

function distanceAtX(path: SVGPathElement, x: number, length: number) {
  if (x === points[0].x) return 0;
  if (x === points[points.length - 1].x) return length;
  let start = 0;
  let end = length;
  for (let step = 0; step < 18; step++) {
    const middle = (start + end) / 2;
    if (path.getPointAtLength(middle).x < x) start = middle;
    else end = middle;
  }
  return (start + end) / 2;
}

export default function ProfessionalJourney() {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const [manual, setManual] = useState(false);
  const [focused, setFocused] = useState<number | null>(null);
  const active = focused ?? selected;
  const map = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const progress = useRef<SVGPathElement>(null);
  const hiker = useRef<SVGGElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const distance = useRef(0);

  useEffect(() => {
    const element = map.current;
    if (!element || manual) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const last = milestones.length - 1;
    let inView = false;
    let index = 0;
    let timer: number | undefined;

    const schedule = () => {
      window.clearTimeout(timer);
      if (!inView || document.hidden || motion.matches || index >= last) return;

      const delay = index === 0 ? 250 : 1000;
      timer = window.setTimeout(() => {
        index += 1;
        setSelected(index);
        schedule();
      }, delay);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.35;
      schedule();
    }, { threshold: 0.35 });
    observer.observe(element);
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [manual]);

  useEffect(() => {
    const line = path.current;
    const lit = progress.current;
    const figure = hiker.current;
    if (!line || !lit || !figure) return;

    const length = line.getTotalLength();
    const target = distanceAtX(line, points[active].x, length);
    const origin = distance.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let start: number | undefined;

    const render = (at: number) => {
      distance.current = at;
      const { x, y } = line.getPointAtLength(at);
      lit.setAttribute("stroke-dasharray", `${at} ${length + 1}`);
      figure.setAttribute("transform", `translate(${x} ${y - 13})`);
    };

    const animate = (now: number) => {
      start ??= now;
      const fraction = Math.min((now - start) / 690, 1);
      render(origin + (target - origin) * (fraction ** 2 * (3 - 2 * fraction)));
      if (fraction < 1) frame = requestAnimationFrame(animate);
    };

    const reduceMotion = () => {
      if (!motion.matches) return;
      cancelAnimationFrame(frame);
      render(target);
    };

    if (motion.matches || origin === target) render(target);
    else frame = requestAnimationFrame(animate);
    motion.addEventListener("change", reduceMotion);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", reduceMotion);
    };
  }, [active]);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = milestones.length - 1;
    const destinations: Partial<Record<string, number>> = {
      ArrowLeft: Math.max(0, index - 1),
      ArrowUp: Math.max(0, index - 1),
      ArrowRight: Math.min(last, index + 1),
      ArrowDown: Math.min(last, index + 1),
      Home: 0,
      End: last,
    };
    const next = destinations[event.key];

    if (next === undefined) return;
    event.preventDefault();
    buttons.current[next]?.focus();
  }

  function stateAt(index: number) {
    if (index === active) return "active";
    return index < active ? "complete" : "future";
  }

  return (
    <div className={styles.journey}>
      <div ref={map} className={styles.map}>
        <svg className={styles.terrain} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-hill`} x2="0" y2="1">
              <stop stopColor="#a8c2ac" stopOpacity=".12" />
              <stop offset="1" stopColor="#a8c2ac" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${trail} L 960 78 V 420 H 0 V 314 Z`} fill={`url(#${id}-hill)`} />
          <g className={styles.contours}>
            {[24, 48, 72, 96].map((offset) => <path key={offset} d={trail} transform={`translate(0 ${offset})`} />)}
          </g>
          <path ref={path} d={trail} className={styles.track} />
          <path ref={progress} d={trail} className={styles.progress} strokeDasharray="0 2000" />
          {points.map(({ x, y }, index) => (
            <g key={milestones[index].title} transform={`translate(${x} ${y})`} className={styles.marker} data-state={stateAt(index)}>
              <circle className={styles.halo} r="13" />
              <circle className={styles.dot} r="7" />
              <path className={styles.check} d="m -3 0 2 2 4 -4" />
            </g>
          ))}
          <g ref={hiker} transform="translate(76 301)">
            <g className={styles.hiker}>
              <circle cx="2" cy="-26" r="3.2" />
              <path d="m -1 -19 4 -2 4 6 5 -1 M 3 -21 0 -11 -5 -2 h -4 M 0 -11 6 -7 8 0 h 4 M 13 -18 12 1" />
              <path className={styles.backpack} d="m 0 -20 -4 -1 -3 9 5 1" />
            </g>
          </g>
        </svg>
        <div className={styles.milestones} role="group" aria-label="Career milestones">
          {milestones.map(({ title, organization, role, period }, index) => (
            <button
              key={title}
              type="button"
              ref={(node) => { buttons.current[index] = node; }}
              className={styles.milestone}
              style={{ left: `${points[index].x / width * 100}%`, top: `${points[index].y / height * 100}%` }}
              data-state={stateAt(index)}
              aria-label={`${index + 1}. ${title}${period ? `, ${period}` : ""}`}
              aria-pressed={selected === index}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) {
                  setManual(true);
                  setFocused(index);
                }
              }}
              onBlur={() => setFocused(null)}
              onClick={() => {
                setManual(true);
                setSelected(index);
              }}
              onKeyDown={(event) => moveFocus(event, index)}
            >
              <span className={styles.organization}>{organization}</span>
              <span className={styles.role}>{role}</span>
              {period && <span className={styles.role}>{period}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
