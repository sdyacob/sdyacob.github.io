"use client";

import { useCallback, useEffect, useState } from "react";
import { SITE_CONFIG } from "@/config/site";
import { useObservatoryTheme } from "./ThemeProvider";

export function BootSequence() {
  const { reducedMotion } = useObservatoryTheme();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem("dy_universe_booted", "1");
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setTimeout(() => {
      try {
        const seen = sessionStorage.getItem("dy_universe_booted");
        if (seen !== "1") {
          setOpen(true);
        }
      } catch {
        // Ignore storage failures
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKey);

    const start = performance.now();
    const duration = 1450;
    let raf = 0;

    const frame = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      setLineIndex(
        Math.min(
          SITE_CONFIG.terminalSequence.length - 1,
          Math.floor((pct / 100) * SITE_CONFIG.terminalSequence.length)
        )
      );
      if (elapsed < duration) {
        raf = requestAnimationFrame(frame);
      } else {
        setTimeout(dismiss, 220);
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Innovation Engine Initialization"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#03050a]/95 px-6 backdrop-blur-xl"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-800/80 bg-[#070b14]/90 p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between border-b border-slate-800/70 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <span className="font-mono text-xs tracking-[0.2em] text-slate-300 uppercase">
              DENIS YACOB {"//"} INNOVATION OS
            </span>
          </div>
          <button
            type="button"
            onClick={dismiss}
            className="rounded-md border border-slate-700/80 px-2.5 py-1 font-mono text-[11px] tracking-wider text-slate-300 transition hover:border-cyan-400/60 hover:text-white"
          >
            SKIP INTRO [ESC]
          </button>
        </div>

        <div className="space-y-1.5 font-mono text-xs text-slate-300">
          {SITE_CONFIG.terminalSequence
            .slice(0, lineIndex + 1)
            .map((line, idx) => (
              <div key={line} className="flex items-center gap-2">
                <span className="text-cyan-400">&gt;</span>
                <span
                  className={
                    idx === SITE_CONFIG.terminalSequence.length - 1
                      ? "text-cyan-300"
                      : "text-slate-300"
                  }
                >
                  {line}
                </span>
              </div>
            ))}
        </div>

        <div className="mt-6">
          <div className="mb-1.5 flex justify-between font-mono text-[11px] text-slate-400">
            <span>SYSTEM TELEMETRY</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
