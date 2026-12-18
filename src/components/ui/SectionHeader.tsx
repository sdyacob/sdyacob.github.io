"use client";

import { motion } from "framer-motion";
import { useObservatoryTheme } from "./ThemeProvider";

interface SectionHeaderProps {
  code: string;
  eyebrow: string;
  headline: string;
  description?: string;
}

export function SectionHeader({
  code,
  eyebrow,
  headline,
  description,
}: SectionHeaderProps) {
  const { reducedMotion } = useObservatoryTheme();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-12 max-w-3xl"
    >
      <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-3.5 py-1.5">
        <span className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
          {code}
        </span>
        <span className="h-3 w-px bg-[var(--border-strong)]" />
        <span className="font-mono text-[11px] tracking-[0.18em] text-[var(--text-secondary)] uppercase">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-metallic text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
        {headline}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
