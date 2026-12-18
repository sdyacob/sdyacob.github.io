"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Compass, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useObservatoryTheme } from "@/components/ui/ThemeProvider";

const HeroUniverseCanvas = dynamic(
  () =>
    import("@/components/three/HeroUniverseCanvas").then(
      (mod) => mod.HeroUniverseCanvas
    ),
  { ssr: false }
);

export function HeroSection() {
  const { reducedMotion } = useObservatoryTheme();
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= SITE_CONFIG.terminalSequence.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 420);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const displayedLines = reducedMotion
    ? SITE_CONFIG.terminalSequence.length
    : visibleLines;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Volumetric ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[var(--accent-primary)]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-[var(--accent-tertiary)]/12 blur-[130px]"
      />

      <HeroUniverseCanvas />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] glass-panel px-4 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)] shadow-[0_0_10px_var(--accent-secondary)]" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                INNOVATION UNIVERSE · EMERGING BUILDER
              </span>
            </motion.div>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-metallic text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
            >
              DENIS YACOB
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-4 bg-gradient-to-r from-[var(--accent-secondary)] via-[var(--accent-primary)] to-[var(--accent-tertiary)] bg-clip-text font-mono text-base font-semibold tracking-[0.16em] text-transparent sm:text-xl"
            >
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </motion.p>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {SITE_CONFIG.supportingTagline}
            </motion.p>

            {/* Animated Terminal Introduction */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 max-w-xl rounded-2xl glass-panel p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                  <Terminal size={13} className="text-[var(--accent-secondary)]" />
                  <span>innovation-engine.session</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
                </div>
              </div>
              <div className="space-y-1.5 font-mono text-xs sm:text-[13px]">
                {SITE_CONFIG.terminalSequence
                  .slice(0, displayedLines)
                  .map((line, i) => {
                    const isLast =
                      i === SITE_CONFIG.terminalSequence.length - 1;
                    return (
                      <div key={line} className="flex items-start gap-2">
                        <span className="select-none text-[var(--accent-secondary)]">
                          &gt;
                        </span>
                        <span
                          className={
                            isLast
                              ? "font-medium text-[var(--accent-secondary)]"
                              : "text-[var(--text-secondary)]"
                          }
                        >
                          {line}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo("about")}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:brightness-110"
              >
                <Compass size={16} />
                <span>Enter My Universe</span>
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] glass-panel px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-secondary)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight size={15} className="text-[var(--accent-secondary)]" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 font-mono text-xs tracking-wider text-[var(--text-secondary)] uppercase transition hover:text-[var(--text-primary)]"
              >
                Connect With Me
              </button>
            </motion.div>
          </div>

          {/* Right side subtle telemetry overlay card below/beside 3D sphere */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-4 w-full max-w-sm rounded-2xl glass-panel p-5 lg:mt-64"
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                <span>CORE DIRECTIVE</span>
                <span className="text-[var(--accent-secondary)]">ACTIVE</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                &ldquo;{SITE_CONFIG.corePhilosophy}&rdquo;
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-[10px]">
                <div>
                  <div className="text-[var(--text-muted)]">DOMAIN</div>
                  <div className="mt-0.5 text-[var(--text-primary)]">
                    AI &amp; Systems
                  </div>
                </div>
                <div>
                  <div className="text-[var(--text-muted)]">ARCHIVE</div>
                  <div className="mt-0.5 text-[var(--text-primary)]">
                    5 Projects
                  </div>
                </div>
                <div>
                  <div className="text-[var(--text-muted)]">MINDSET</div>
                  <div className="mt-0.5 text-[var(--accent-secondary)]">
                    Builder
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
