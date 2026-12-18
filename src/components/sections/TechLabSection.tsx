"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Network } from "lucide-react";
import {
  ProficiencyLevel,
  TECH_CATEGORIES,
  TECH_NODES,
  TechNode,
} from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useObservatoryTheme } from "@/components/ui/ThemeProvider";

const PROFICIENCY_STYLE: Record<
  ProficiencyLevel,
  { badge: string; dot: string }
> = {
  "Working Knowledge": {
    badge: "border-cyan-500/35 bg-cyan-500/10 text-cyan-300",
    dot: "bg-cyan-400",
  },
  Familiar: {
    badge: "border-blue-500/35 bg-blue-500/10 text-blue-300",
    dot: "bg-blue-400",
  },
  "Currently Learning": {
    badge: "border-violet-500/35 bg-violet-500/10 text-violet-300",
    dot: "bg-violet-400",
  },
};

export function TechLabSection() {
  const { reducedMotion } = useObservatoryTheme();
  const [selectedCategory, setSelectedCategory] = useState<
    "ALL" | TechNode["category"]
  >("ALL");
  const [activeNodeId, setActiveNodeId] = useState<string>("python");

  const activeNode =
    TECH_NODES.find((n) => n.id === activeNodeId) ?? TECH_NODES[0];

  const visibleNodes = useMemo(() => {
    if (selectedCategory === "ALL") return TECH_NODES;
    return TECH_NODES.filter((n) => n.category === selectedCategory);
  }, [selectedCategory]);

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ from: TechNode; to: TechNode; highlighted: boolean }> =
      [];

    for (const node of TECH_NODES) {
      for (const targetId of node.connectedTo) {
        const key = [node.id, targetId].sort().join("--");
        if (seen.has(key)) continue;
        seen.add(key);
        const target = TECH_NODES.find((n) => n.id === targetId);
        if (!target) continue;
        const highlighted =
          node.id === activeNode.id || target.id === activeNode.id;
        list.push({ from: node, to: target, highlighted });
      }
    }
    return list;
  }, [activeNode.id]);

  return (
    <section
      id="technology"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="02 — TECHNOLOGY"
          eyebrow="INTERACTIVE TECHNOLOGY ECOSYSTEM"
          headline="The Engineering & Intelligence Stack."
          description="An interconnected system of capabilities across Artificial Intelligence, Software Engineering, DevOps & Infrastructure, and Data Science — labeled transparently by current hands-on depth."
        />

        {/* Category Filter Bar + Honest Proficiency Legend */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("ALL")}
              className={`rounded-xl border px-3.5 py-2 font-mono text-[11px] tracking-wider transition ${
                selectedCategory === "ALL"
                  ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)] text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              ALL SYSTEMS ({TECH_NODES.length})
            </button>
            {TECH_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl border px-3.5 py-2 font-mono text-[11px] tracking-wider transition ${
                  selectedCategory === cat
                    ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)] text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            {(Object.keys(PROFICIENCY_STYLE) as ProficiencyLevel[]).map(
              (level) => (
                <div key={level} className="flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${PROFICIENCY_STYLE[level].dot}`}
                  />
                  <span className="text-[var(--text-secondary)]">{level}</span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Interactive Node Topology + Node Inspector */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Graph Constellation (Desktop/Tablet) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="hidden rounded-2xl glass-panel p-5 md:block lg:col-span-8"
          >
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
              <span className="flex items-center gap-2">
                <Network size={14} className="text-[var(--accent-secondary)]" />
                ECOSYSTEM TOPOLOGY · CLICK ANY NODE TO INSPECT CONNECTIONS
              </span>
              <span>{visibleNodes.length} ACTIVE NODES</span>
            </div>

            <div className="relative h-[430px] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-universe)]/80 bg-lab-grid">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {edges.map(({ from, to, highlighted }) => {
                  const dimmed =
                    selectedCategory !== "ALL" &&
                    from.category !== selectedCategory &&
                    to.category !== selectedCategory;

                  return (
                    <line
                      key={`${from.id}-${to.id}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={
                        highlighted ? "var(--accent-secondary)" : "#64748b"
                      }
                      strokeWidth={highlighted ? 0.45 : 0.2}
                      strokeOpacity={dimmed ? 0.08 : highlighted ? 0.85 : 0.26}
                      strokeDasharray={highlighted ? "none" : "1.2 1.2"}
                    />
                  );
                })}
              </svg>

              {TECH_NODES.map((node) => {
                const isSelected = node.id === activeNode.id;
                const isNeighbor = activeNode.connectedTo.includes(node.id);
                const matchesFilter =
                  selectedCategory === "ALL" ||
                  node.category === selectedCategory;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition ${
                      !matchesFilter
                        ? "pointer-events-none opacity-20"
                        : isSelected
                          ? "z-20 scale-105 border-[var(--accent-secondary)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_0_20px_var(--accent-glow)]"
                          : isNeighbor
                            ? "z-10 border-[var(--accent-primary)]/60 bg-[var(--bg-surface)]/95 text-[var(--text-primary)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span
                      className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full ${
                        PROFICIENCY_STYLE[node.proficiency].dot
                      }`}
                    />
                    {node.name}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Inspector Panel */}
          <div className="rounded-2xl glass-panel p-6 lg:col-span-4">
            <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
              <span className="flex items-center gap-2">
                <Cpu size={14} className="text-[var(--accent-secondary)]" />
                NODE INSPECTOR
              </span>
              <span>TELEMETRY</span>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 p-5">
              <div className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                {activeNode.category}
              </div>
              <h3 className="mt-1.5 text-xl font-semibold text-[var(--text-primary)]">
                {activeNode.name}
              </h3>

              <div className="mt-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                    PROFICIENCY_STYLE[activeNode.proficiency].badge
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      PROFICIENCY_STYLE[activeNode.proficiency].dot
                    }`}
                  />
                  {activeNode.proficiency}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeNode.summary}
              </p>

              <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                <div className="mb-2 font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                  CONNECTED TECHNOLOGIES
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeNode.connectedTo.map((targetId) => {
                    const target = TECH_NODES.find((n) => n.id === targetId);
                    if (!target) return null;
                    return (
                      <button
                        key={target.id}
                        type="button"
                        onClick={() => setActiveNodeId(target.id)}
                        className="rounded-md border border-[var(--border-hairline)] px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--accent-secondary)] hover:text-[var(--text-primary)]"
                      >
                        {target.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="mt-4 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
              Proficiency labels reflect honest current depth without inflated
              percentages or invented experience claims.
            </p>
          </div>
        </div>

        {/* Structured Category Matrix (accessible on all devices & mobile) */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {TECH_CATEGORIES.filter(
            (cat) => selectedCategory === "ALL" || selectedCategory === cat
          ).map((category) => {
            const items = TECH_NODES.filter((n) => n.category === category);
            return (
              <div
                key={category}
                className="rounded-2xl glass-panel glass-panel-hover p-5"
              >
                <div className="mb-4 border-b border-[var(--border-hairline)] pb-3 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-secondary)]">
                  {category}
                </div>
                <div className="space-y-2.5">
                  {items.map((node) => {
                    const isSelected = node.id === activeNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveNodeId(node.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition ${
                          isSelected
                            ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)]"
                            : "border-transparent bg-white/[0.02] hover:border-[var(--border-hairline)]"
                        }`}
                      >
                        <span className="text-xs font-medium text-[var(--text-primary)]">
                          {node.name}
                        </span>
                        <span
                          className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                            PROFICIENCY_STYLE[node.proficiency].badge
                          }`}
                        >
                          {node.proficiency}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
