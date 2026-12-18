"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useObservatoryTheme } from "@/components/ui/ThemeProvider";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ProjectModal } from "@/components/projects/ProjectModal";

export function ProjectsSection() {
  const { reducedMotion } = useObservatoryTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="03 — PROJECTS"
          eyebrow="THE ENGINEERING ARCHIVE"
          headline="Applied Prototypes & Research Builds."
          description="Five hands-on engineering projects across accessibility AI, media forensics, Flask backend prototyping, GPT privacy auditing, and structured prompt engineering — documented honestly without fabricated metrics."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={`group flex flex-col overflow-hidden rounded-2xl glass-panel glass-panel-hover ${
                idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <ProjectCover project={project} />

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-2 font-mono text-[10px] tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
                  {project.category}
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.tagline}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-hairline)] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 3 && (
                    <span className="rounded-md border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                      +{project.stack.length - 3}
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <FolderGit2 size={13} />
                    Engineering Dossier
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-secondary)] transition group-hover:translate-x-0.5"
                  >
                    INSPECT
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onJumpToExperiment={() => jumpTo("experiments")}
        onJumpToContact={() => jumpTo("contact")}
      />
    </section>
  );
}
