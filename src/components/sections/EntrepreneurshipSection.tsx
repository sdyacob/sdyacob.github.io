"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Lightbulb, Rocket } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  ENTREPRENEURSHIP_DOMAINS,
  IDEA_TO_REALITY_STAGES,
  STARTUP_CONCEPTS,
} from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useObservatoryTheme } from "@/components/ui/ThemeProvider";

export function EntrepreneurshipSection() {
  const { reducedMotion } = useObservatoryTheme();
  const [activeConceptId, setActiveConceptId] = useState(
    STARTUP_CONCEPTS[0].id
  );
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const activeConcept =
    STARTUP_CONCEPTS.find((c) => c.id === activeConceptId) ??
    STARTUP_CONCEPTS[0];

  const conceptDimensions = [
    { label: "Problem Discovery", value: activeConcept.problemDiscovery },
    { label: "Product Thinking", value: activeConcept.productThinking },
    { label: "Business Model Exploration", value: activeConcept.businessModel },
    { label: "MVP Development", value: activeConcept.mvpScope },
    { label: "Scalability", value: activeConcept.scalability },
    { label: "Technology Strategy", value: activeConcept.techStrategy },
  ];

  return (
    <section
      id="entrepreneurship"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="05 — ENTREPRENEURSHIP"
          eyebrow="THE BUILDER'S MINDSET"
          headline={SITE_CONFIG.entrepreneurshipHeadline}
          description="Exploring how technical systems evolve into meaningful ventures — presented transparently as ongoing entrepreneurial exploration and conceptual product thinking, not established companies."
        />

        {/* Editorial Interests Grid */}
        <div className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ENTREPRENEURSHIP_DOMAINS.map((domain, idx) => (
            <motion.div
              key={domain.title}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="rounded-2xl glass-panel glass-panel-hover p-5"
            >
              <div className="mb-3 font-mono text-[10px] tracking-[0.18em] text-[var(--accent-secondary)]">
                AREA 0{idx + 1}
              </div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                {domain.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {domain.summary}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Idea Laboratory */}
        <div className="rounded-2xl glass-panel p-6 sm:p-8">
          <div className="mb-6 flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[var(--accent-secondary)] uppercase">
                <Lightbulb size={14} />
                <span>INTERACTIVE IDEA LABORATORY</span>
              </div>
              <h3 className="mt-1.5 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                Conceptual Startup Hypotheses
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {STARTUP_CONCEPTS.map((concept) => {
                const selected = concept.id === activeConcept.id;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => setActiveConceptId(concept.id)}
                    className={`rounded-xl border px-3.5 py-2 font-mono text-xs transition ${
                      selected
                        ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)] text-[var(--text-primary)]"
                        : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    {concept.code}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono text-[11px] text-[var(--text-muted)]">
                {activeConcept.sector}
              </div>
              <h4 className="mt-1 text-xl font-semibold text-[var(--text-primary)]">
                {activeConcept.title}
              </h4>
            </div>
            <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-mono text-[10px] tracking-wider text-amber-300">
              {activeConcept.stageLabel}
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {conceptDimensions.map((dim) => (
              <div
                key={dim.label}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 p-4"
              >
                <div className="mb-1.5 font-mono text-[10px] tracking-[0.15em] text-[var(--accent-secondary)] uppercase">
                  {dim.label}
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {dim.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Section: FROM IDEA TO REALITY */}
        <div className="mt-10 rounded-2xl glass-panel p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[var(--accent-secondary)] uppercase">
                <Rocket size={14} />
                <span>CONCEPTUAL EXECUTION PIPELINE</span>
              </div>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                FROM IDEA TO REALITY
              </h3>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <Compass size={13} />
              <span>SELECT A STAGE</span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {IDEA_TO_REALITY_STAGES.map((stage, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)]/60 hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[var(--accent-secondary)]">
                      {stage.step}
                    </span>
                    {idx < IDEA_TO_REALITY_STAGES.length - 1 && (
                      <ArrowRight
                        size={12}
                        className="hidden text-[var(--text-muted)] lg:block"
                      />
                    )}
                  </div>
                  <div className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
                    {stage.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 p-4 text-sm text-[var(--text-secondary)]">
            <span className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
              STAGE {IDEA_TO_REALITY_STAGES[activeStageIdx].step} —{" "}
              {IDEA_TO_REALITY_STAGES[activeStageIdx].title.toUpperCase()}:
            </span>{" "}
            {IDEA_TO_REALITY_STAGES[activeStageIdx].description}
          </div>
        </div>
      </div>
    </section>
  );
}
