"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useObservatoryTheme } from "./ThemeProvider";

function subscribeFinePointer(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

export function CustomCursor() {
  const { customCursor, reducedMotion } = useObservatoryTheme();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );
  const enabled = finePointer && customCursor && !reducedMotion;

  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest(
          'a, button, [role="button"], input, textarea, select, [data-interactive="true"]'
        )
      );
      setInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed -left-4 -top-4 h-8 w-8 rounded-full border transition-[width,height,margin,border-color,background-color] duration-200 ${
          interactive
            ? "-left-5 -top-5 h-10 w-10 border-[var(--accent-secondary)] bg-[var(--accent-glow)]"
            : "border-[var(--border-strong)] bg-transparent"
        }`}
      />
      <div
        ref={dotRef}
        className={`fixed -left-1 -top-1 h-2 w-2 rounded-full transition-transform duration-75 ${
          interactive
            ? "scale-125 bg-[var(--accent-secondary)]"
            : "bg-[var(--text-primary)]"
        }`}
      />
    </div>
  );
}
