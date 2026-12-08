"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const motionQuery = "(prefers-reduced-motion: no-preference)";

export function ScrollScene({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div id={id} className="scroll-scene">
      <div className="scroll-sheet">{children}</div>
    </div>
  );
}

export default function CinematicStack({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = root.current;
    if (!stack) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(motionQuery, () => {
      const scenes = Array.from(stack.querySelectorAll<HTMLElement>(":scope > .scroll-scene"));
      const sheets = scenes.map((scene) => scene.firstElementChild as HTMLElement);
      const header = document.querySelector<HTMLElement>(".nav-inner");
      const footer = stack.closest("main")?.nextElementSibling as HTMLElement | null;
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      const lenis = finePointer ? new Lenis({
        autoRaf: true,
        lerp: 0.14,
        syncTouch: false,
      }) : null;
      lenis?.on("scroll", ScrollTrigger.update);
      let headerHeight = 0;
      let refreshFrame = 0;

      function measure() {
        headerHeight = header?.offsetHeight ?? 0;
        stack?.style.setProperty("--scroll-header", `${headerHeight}px`);
        let remainingHeight = footer?.offsetHeight ?? 0;
        for (let index = sheets.length - 1; index >= 0; index--) {
          const height = sheets[index].offsetHeight;
          sheets[index].style.setProperty("--sheet-height", `${height}px`);
          scenes[index].style.setProperty("--scroll-room", `${remainingHeight}px`);
          remainingHeight += height;
        }
      }

      measure();
      stack.dataset.cinematic = "ready";

      sheets.forEach((sheet, index) => {
        const incoming = sheets[index + 1] ?? footer;
        const boundary = scenes[index + 1] ?? footer;
        if (!boundary) return;

        const transition = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: boundary,
            start: () => boundary === footer ? "top bottom" : `top ${Math.max(headerHeight + 1, Math.min(window.innerHeight, headerHeight + sheet.offsetHeight))}px`,
            end: () => boundary === footer ? `clamp(top ${headerHeight}px)` : `top ${headerHeight}px`,
            scrub: true,
          },
        });

        transition.fromTo(sheet, {
          "--sheet-dim": 1,
          "--sheet-scale": 1,
          "--sheet-drift": "0px",
        }, {
          "--sheet-dim": finePointer ? 0.74 : 0.83,
          "--sheet-scale": finePointer ? 0.975 : 0.99,
          "--sheet-drift": finePointer ? "-20px" : "-9px",
        }, 0);

        if (incoming) {
          transition.fromTo(incoming, {
            "--sheet-entry": finePointer ? "22px" : "10px",
            "--sheet-seam": 0,
          }, {
            "--sheet-entry": "0px",
            "--sheet-seam": 0.8,
          }, 0);
        }
      });

      const observer = new ResizeObserver(() => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          measure();
          ScrollTrigger.refresh();
        });
      });
      sheets.forEach((sheet) => observer.observe(sheet));
      if (header) observer.observe(header);
      if (footer) observer.observe(footer);

      function revealKeyboardFocus(event: FocusEvent) {
        const target = event.target;
        if (!(target instanceof HTMLElement) || !target.matches(":focus-visible")) return;
        const scene = target.closest<HTMLElement>(".scroll-scene");
        const sheet = scene?.firstElementChild;
        if (!scene || !(sheet instanceof HTMLElement)) return;

        const rect = target.getBoundingClientRect();
        const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
        if (hit && sheet.contains(hit) && rect.top >= headerHeight) return;

        const sceneTop = window.scrollY + scene.getBoundingClientRect().top;
        const offset = rect.top - sheet.getBoundingClientRect().top;
        const pinTop = Math.min(headerHeight, window.innerHeight - sheet.offsetHeight);
        // Keep the following sheet below the focused control, even when this sheet is pinned.
        const beforeOverlap = sheet.offsetHeight - pinTop - offset - rect.height - 12;
        const top = sceneTop + Math.min(offset - headerHeight - 20, beforeOverlap);
        if (lenis) lenis.scrollTo(top, { immediate: true });
        else window.scrollTo({ top, behavior: "instant" });
      }

      stack.addEventListener("focusin", revealKeyboardFocus);

      return () => {
        stack.removeEventListener("focusin", revealKeyboardFocus);
        observer.disconnect();
        cancelAnimationFrame(refreshFrame);
        lenis?.destroy();
        delete stack.dataset.cinematic;
        stack.style.removeProperty("--scroll-header");
        sheets.forEach((sheet) => sheet.style.removeProperty("--sheet-height"));
        scenes.forEach((scene) => scene.style.removeProperty("--scroll-room"));
      };
    });

    return () => media.revert();
  }, []);

  return <div ref={root} className="cinematic-stack">{children}</div>;
}
