"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookMarked, FileText, HelpCircle } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { PROJECTS, RESEARCH_TRACKS } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useObservatoryTheme } from "@/components/ui/ThemeProvider";

export function ResearchSection() {
  const { reducedMotion } = useObservatoryTheme();
  const [activeTrackId, setActiveTrackId] = useState(RESEARCH_TRACKS[0].id);

  const activeTrack =
    RESEARCH_TRACKS.find((r) => r.id === activeTrackId) ?? RESEARCH_TRACKS[0];

  const linkedProjects = PROJECTS.filter((p) =>
    activeTrack.linkedProjectIds.includes(p.id)
  );

  return (
    <section
      id="research"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="04 — RESEARCH"
          eyebrow="RESEARCH & EXPLORATION"
          headline={SITE_CONFIG.researchHeadline}
          description="Active areas of technical inquiry and reading across AI security, media integrity, cloud-native systems, and human-computer interaction. External paper links are included only when verified."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Paper-Inspired Index */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {RESEARCH_TRACKS.map((track, idx) => {
              const selected = track.id === activeTrack.id;
              return (
                <motion.button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrackId(track.id)}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  className={`group rounded-2xl border p-5 text-left transition ${
                    selected
                      ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)]"
                      : "glass-panel glass-panel-hover"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)]">
                    <span className="text-[var(--accent-secondary)]">
                      {track.code}
                    </span>
                    <span>MONOGRAPH TRACK</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                    {track.title}
                  </h3>
                  <div className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {track.domain}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Monograph Reader Panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl glass-panel p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
                  <FileText size={14} />
                  <span>INQUIRY BRIEF · {activeTrack.code}</span>
                </div>
                <span className="rounded-md border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                  EXPLORATION
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                {activeTrack.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                {activeTrack.domain}
              </p>

              <div className="mt-5">
                <div className="mb-1.5 font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                  ABSTRACT
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeTrack.abstract}
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 p-4">
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] tracking-wider text-[var(--accent-secondary)] uppercase">
                  <HelpCircle size={13} />
                  <span>OPEN QUESTIONS</span>
                </div>
                <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {activeTrack.openQuestions.map((q) => (
                    <li key={q} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                  <BookMarked size={12} />
                  <span>CONNECTED WORK IN ARCHIVE</span>
                </div>
                {linkedProjects.length > 0 ? (
                  <div className="space-y-2">
                    {linkedProjects.map((proj) => (
                      <a
                        key={proj.id}
                        href="#projects"
                        className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-white/[0.02] px-3 py-2 text-xs text-[var(--text-primary)] transition hover:border-[var(--accent-secondary)]"
                      >
                        <span>
                          <span className="mr-2 font-mono text-[var(--accent-secondary)]">
                            {proj.code}
                          </span>
                          {proj.title}
                        </span>
                        <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Ongoing reading and foundational study — future prototypes
                    will be archived here once built.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
