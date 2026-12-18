"use client";

import { useEffect, useState } from "react";
import {
  Command,
  Menu,
  Moon,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { NAV_DESTINATIONS, SITE_CONFIG } from "@/config/site";
import { AccentSpectrum, useObservatoryTheme } from "./ThemeProvider";

export function UniverseNav() {
  const {
    theme,
    toggleTheme,
    accent,
    setAccent,
    reducedMotion,
    setReducedMotion,
    customCursor,
    setCustomCursor,
    setCommandOpen,
  } = useObservatoryTheme();

  const [activeId, setActiveId] = useState<string>("hero");
  const [controlsOpen, setControlsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const ids = ["hero", ...NAV_DESTINATIONS.map((d) => d.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollPct(Math.min(100, Math.max(0, Math.round(pct))));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const currentDest = NAV_DESTINATIONS.find((d) => d.id === activeId);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl glass-panel px-3.5 py-2.5 shadow-lg">
          {/* Brand identity / Telemetry */}
          <button
            type="button"
            onClick={() => jumpTo("hero")}
            className="group flex items-center gap-3 text-left"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono text-xs font-semibold tracking-wider text-[var(--accent-secondary)] transition group-hover:border-[var(--accent-secondary)]">
              {SITE_CONFIG.monogram}
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold tracking-[0.18em] text-[var(--text-primary)] uppercase">
                  {SITE_CONFIG.name}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </div>
              <div className="font-mono text-[10px] tracking-wider text-[var(--text-muted)]">
                {currentDest
                  ? `${currentDest.code} // ${currentDest.label}`
                  : "00 // UNIVERSE CORE"}{" "}
                · {scrollPct}%
              </div>
            </div>
          </button>

          {/* Desktop OS Destinations */}
          <nav
            aria-label="Innovation Universe Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_DESTINATIONS.map((dest) => {
              const isActive = activeId === dest.id;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => jumpTo(dest.id)}
                  className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] tracking-wider transition ${
                    isActive
                      ? "bg-[var(--accent-glow)] text-[var(--text-primary)] ring-1 ring-[var(--accent-secondary)]/50"
                      : "text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="mr-1 text-[var(--accent-secondary)]">
                    {dest.code}
                  </span>
                  {dest.label}
                </button>
              );
            })}
          </nav>

          {/* Right HUD Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open Command Palette"
              className="flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Command size={13} />
              <span className="hidden sm:inline">NAV</span>
              <kbd className="rounded bg-slate-800/70 px-1 py-0.5 text-[10px] text-slate-300">
                ⌘K
              </kbd>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setControlsOpen((prev) => !prev)}
                aria-expanded={controlsOpen}
                aria-label="Observatory Theme and Performance Controls"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <SlidersHorizontal size={14} />
              </button>

              {controlsOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl glass-panel p-4 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                      OBSERVATORY CONTROLS
                    </span>
                    <button
                      type="button"
                      onClick={() => setControlsOpen(false)}
                      aria-label="Close controls"
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      <X size={13} />
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--text-secondary)]">
                        Surface Mode
                      </span>
                      <button
                        type="button"
                        onClick={toggleTheme}
                        className="flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                      >
                        {theme === "obsidian" ? (
                          <>
                            <Moon size={12} /> Obsidian
                          </>
                        ) : (
                          <>
                            <Sun size={12} /> Cryo Light
                          </>
                        )}
                      </button>
                    </div>

                    <div>
                      <span className="mb-1.5 block text-[var(--text-secondary)]">
                        Telemetry Accent
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(["electric", "cyan", "violet"] as AccentSpectrum[]).map(
                          (item) => (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setAccent(item)}
                              className={`rounded-md border px-2 py-1 font-mono text-[10px] uppercase transition ${
                                accent === item
                                  ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)] text-[var(--text-primary)]"
                                  : "border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                              }`}
                            >
                              {item}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[var(--text-secondary)]">
                        Reduced Motion
                      </span>
                      <button
                        type="button"
                        onClick={() => setReducedMotion(!reducedMotion)}
                        className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
                          reducedMotion
                            ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)] text-[var(--text-primary)]"
                            : "border-[var(--border-hairline)] text-[var(--text-muted)]"
                        }`}
                      >
                        {reducedMotion ? "ON" : "OFF"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[var(--text-secondary)]">
                        Reticle Cursor
                      </span>
                      <button
                        type="button"
                        onClick={() => setCustomCursor(!customCursor)}
                        className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
                          customCursor
                            ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)] text-[var(--text-primary)]"
                            : "border-[var(--border-hairline)] text-[var(--text-muted)]"
                        }`}
                      >
                        {customCursor ? "ON" : "OFF"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 text-[var(--text-primary)] lg:hidden"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile OS Drawer */}
        {mobileOpen && (
          <div className="mx-auto mt-2 max-w-7xl rounded-2xl glass-panel p-3 shadow-2xl lg:hidden">
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {NAV_DESTINATIONS.map((dest) => {
                const isActive = activeId === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => jumpTo(dest.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition ${
                      isActive
                        ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)] text-[var(--text-primary)]"
                        : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div>
                      <div className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                        <span className="mr-2 text-[var(--accent-secondary)]">
                          {dest.code}
                        </span>
                        {dest.label}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {dest.subtitle}
                      </div>
                    </div>
                    <Sparkles size={13} className="text-[var(--accent-secondary)]" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
