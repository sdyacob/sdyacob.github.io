"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ExternalLink,
  FlaskConical,
  GitBranch,
  Layers,
  ShieldAlert,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ProjectItem } from "@/data/portfolio";
import { ProjectCover } from "./ProjectCover";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onJumpToExperiment: () => void;
  onJumpToContact: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onJumpToExperiment,
  onJumpToContact,
}: ProjectModalProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  const activeModuleId =
    selectedModuleId &&
    project.architectureModules?.some((m) => m.id === selectedModuleId)
      ? selectedModuleId
      : (project.architectureModules?.[0]?.id ?? null);

  const selectedModule = project.architectureModules?.find(
    (m) => m.id === activeModuleId
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Engineering Dossier`}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl glass-panel shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project dossier"
          className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#050811]/90 text-slate-200 transition hover:border-cyan-400"
        >
          <X size={16} />
        </button>

        <ProjectCover project={project} inModal />

        <div className="space-y-7 p-6 sm:p-8">
          <div>
            <div className="font-mono text-[11px] tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
              {project.category}
            </div>
            <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.tagline}
            </p>
          </div>

          {/* Problem & Technical Approach */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 p-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-wider text-[var(--accent-secondary)] uppercase">
                <ShieldAlert size={13} />
                PROBLEM STATEMENT
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.problemStatement}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 p-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-wider text-[var(--accent-secondary)] uppercase">
                <Layers size={13} />
                TECHNICAL APPROACH
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.technicalApproach}
              </p>
            </div>
          </div>

          {/* Architecture Section */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 p-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-wider text-[var(--accent-secondary)] uppercase">
                SYSTEM ARCHITECTURE &amp; SCOPE
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                {project.architectureModules
                  ? "5 VERIFIED FLASK MODULES"
                  : "HONEST SCOPE DISCLOSURE"}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              {project.architectureNote}
            </p>

            {project.architectureModules && (
              <div className="mt-4 space-y-4">
                <div className="grid gap-2.5 sm:grid-cols-5">
                  {project.architectureModules.map((mod) => {
                    const active = mod.id === selectedModule?.id;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setSelectedModuleId(mod.id)}
                        className={`rounded-lg border p-3 text-left transition ${
                          active
                            ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)]"
                            : "border-[var(--border-hairline)] bg-white/[0.02] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                          {mod.name}
                        </div>
                      </button>
                    );
                  })}
                </div>
                {selectedModule && (
                  <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-universe)]/70 p-3.5 text-xs text-[var(--text-secondary)]">
                    <span className="font-mono font-semibold text-[var(--accent-secondary)]">
                      {selectedModule.name}:
                    </span>{" "}
                    {selectedModule.role}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Stack & Key Features */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <div className="mb-3 font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                TECHNOLOGY STACK
              </div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                KEY FEATURES
              </div>
              <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                {project.keyFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Development Journey */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 p-4">
            <div className="mb-1.5 font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
              DEVELOPMENT JOURNEY
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.developmentJourney}
            </p>
          </div>

          {/* Repository & Demonstration Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-secondary)]"
                >
                  <GitBranch size={14} />
                  GitHub Repository
                  <ExternalLink size={12} />
                </a>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={SITE_CONFIG.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2 font-mono text-xs text-[var(--text-primary)] transition hover:border-[var(--accent-secondary)]"
                  >
                    <GitBranch size={14} />
                    Browse GitHub (@sdyacob)
                    <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToContact();
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    Request Repo Walkthrough
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToExperiment();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
              >
                <FlaskConical size={14} />
                Open Related Interactive Lab
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
