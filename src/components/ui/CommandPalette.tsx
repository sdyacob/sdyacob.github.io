"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, Compass, Cpu, FlaskConical, FolderGit2, Search, X } from "lucide-react";
import { NAV_DESTINATIONS } from "@/config/site";
import { PROJECTS, RESEARCH_TRACKS } from "@/data/portfolio";
import { useObservatoryTheme } from "./ThemeProvider";

interface PaletteItem {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  targetId: string;
}

export function CommandPalette() {
  const { commandOpen, setCommandOpen, reducedMotion, toggleTheme } =
    useObservatoryTheme();
  const [query, setQuery] = useState("");

  const closePalette = useCallback(() => {
    setQuery("");
    setCommandOpen(false);
  }, [setCommandOpen]);

  useEffect(() => {
    if (!commandOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePalette();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commandOpen, closePalette]);

  const items = useMemo<PaletteItem[]>(() => {
    const destItems = NAV_DESTINATIONS.map((d) => ({
      id: `nav-${d.id}`,
      group: "Destinations",
      title: `${d.code} — ${d.label}`,
      subtitle: d.subtitle,
      targetId: d.id,
    }));
    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: "Engineering Archive",
      title: `${p.code}: ${p.title}`,
      subtitle: p.initiative,
      targetId: "projects",
    }));
    const researchItems = RESEARCH_TRACKS.map((r) => ({
      id: `res-${r.id}`,
      group: "Research Tracks",
      title: `${r.code} — ${r.title}`,
      subtitle: r.domain,
      targetId: "research",
    }));
    return [...destItems, ...projectItems, ...researchItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!commandOpen) return null;

  const navigate = (targetId: string) => {
    closePalette();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Universe Command Palette"
      className="fixed inset-0 z-[85] flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-md"
      onClick={closePalette}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl glass-panel shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
          <Search size={16} className="text-[var(--accent-secondary)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a destination, project, or research track..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command palette"
            className="rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X size={15} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-[var(--text-muted)]">
              No matching coordinates found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.targetId)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-[var(--accent-glow)]"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[var(--accent-secondary)]">
                    {item.group === "Destinations" ? (
                      <Compass size={15} />
                    ) : item.group === "Engineering Archive" ? (
                      <FolderGit2 size={15} />
                    ) : (
                      <FlaskConical size={15} />
                    )}
                  </span>
                  <div>
                    <div className="text-xs font-medium text-[var(--text-primary)]">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {item.group} · {item.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight size={14} className="text-[var(--text-muted)]" />
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] px-4 py-2.5 font-mono text-[10px] text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <Cpu size={12} />
            <span>INNOVATION OS TELEMETRY</span>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded border border-[var(--border-hairline)] px-2 py-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Toggle Obsidian / Cryo
          </button>
        </div>
      </div>
    </div>
  );
}
