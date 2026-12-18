"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Compass, Cpu, Layers, Quote } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { TIMELINE_STAGES } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useObservatoryTheme } from "@/components/ui/ThemeProvider";

export function AboutSection() {
  const { reducedMotion } = useObservatoryTheme();
  const [activeStageId, setActiveStageId] = useState(TIMELINE_STAGES[0].id);

  const activeStage =
    TIMELINE_STAGES.find((s) => s.id === activeStageId) ?? TIMELINE_STAGES[0];

  const journeyPillars = [
    {
      icon: BookOpen,
      title: "AI & Data Science Education",
      text: "Grounded in statistical thinking, data analysis, predictive modeling, and machine learning fundamentals.",
    },
    {
      icon: Cpu,
      title: "Practical AI & Software Engineering",
      text: "Applying Python, backend prototypes, APIs, and SQL to translate conceptual models into working systems.",
    },
    {
      icon: Layers,
      title: "Infrastructure & Cloud Exploration",
      text: "Actively building fluency across Linux, Git, Docker, Jenkins CI/CD, AWS, and Kubernetes.",
    },
    {
      icon: Compass,
      title: "Entrepreneurial Mindset",
      text: "Studying how technology creates real business value, automates bottlenecks, and solves grounded human problems.",
    },
  ];

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="01 — ABOUT"
          eyebrow="THE HUMAN BEHIND THE TECHNOLOGY"
          headline={SITE_CONFIG.aboutHeadline}
          description={SITE_CONFIG.positioning}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Editorial Story & Philosophy */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-6"
          >
            <div className="rounded-2xl glass-panel p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[var(--accent-secondary)] uppercase">
                <Quote size={14} />
                <span>PERSONAL PHILOSOPHY</span>
              </div>
              <blockquote className="text-lg leading-relaxed font-medium text-[var(--text-primary)] sm:text-xl">
                &ldquo;{SITE_CONFIG.personalPhilosophyQuote}&rdquo;
              </blockquote>
              <p className="mt-5 border-t border-[var(--border-hairline)] pt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <strong className="font-semibold text-[var(--text-primary)]">
                  Personal Mission:
                </strong>{" "}
                {SITE_CONFIG.personalMission}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {journeyPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl glass-panel glass-panel-hover p-5"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--accent-glow)] text-[var(--accent-secondary)]">
                      <Icon size={17} />
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Interactive Timeline */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-2xl glass-panel p-6 sm:p-8 lg:col-span-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="font-mono text-[11px] tracking-[0.18em] text-[var(--accent-secondary)] uppercase">
                  DEVELOPMENT TIMELINE
                </div>
                <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
                  Ongoing Learning &amp; Engineering Trajectory
                </h3>
              </div>
              <span className="rounded-full border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-muted)]">
                5 PHASES
              </span>
            </div>

            {/* Phase Selector Track */}
            <div className="space-y-2.5" role="tablist" aria-label="Journey timeline">
              {TIMELINE_STAGES.map((stage, idx) => {
                const isSelected = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStageId(stage.id)}
                    className={`group flex w-full items-center gap-4 rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)]/40 hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                        isSelected
                          ? "bg-[var(--accent-secondary)] text-slate-950"
                          : "border border-[var(--border-hairline)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                      }`}
                    >
                      0{idx + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-medium text-[var(--text-primary)]">
                          {stage.title}
                        </span>
                        <span className="hidden shrink-0 font-mono text-[10px] text-[var(--text-muted)] sm:inline">
                          {stage.domain}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Phase Inspection Panel */}
            <div
              role="tabpanel"
              className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 p-5"
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[var(--accent-secondary)]">
                  {activeStage.phase}
                </span>
                <span className="text-[var(--text-muted)]">
                  {activeStage.domain}
                </span>
              </div>
              <h4 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                {activeStage.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeStage.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeStage.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border border-[var(--border-hairline)] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
