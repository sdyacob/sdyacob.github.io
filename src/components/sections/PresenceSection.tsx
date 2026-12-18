"use client";

import {
  BookOpen,
  Code2,
  ExternalLink,
  GitBranch,
  Globe,
  MessageSquare,
  Newspaper,
  Share2,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function PresenceSection() {
  const channels = [
    {
      name: "GitHub",
      handle: "@sdyacob",
      role: "Code, Prototypes & Open-Source Exploration",
      icon: GitBranch,
      href: SITE_CONFIG.links.github,
      detail:
        "Experiments, prototypes, and technical repositories across AI, Python, and systems.",
    },
    {
      name: "LinkedIn",
      handle: "in/denis-yacob-s",
      role: "Professional Network & Updates",
      icon: Share2,
      href: SITE_CONFIG.links.linkedin,
      detail:
        "Connect around AI & Data Science, software engineering, and emerging venture ideas.",
    },
    {
      name: "Medium",
      handle: "@denisyacob",
      role: "Technical Writing",
      icon: BookOpen,
      href: SITE_CONFIG.links.medium,
      detail:
        "Essays and engineering notes on AI, software building, and emerging technology.",
    },
    {
      name: "Substack",
      handle: "@denisyacob",
      role: "Long-Form Dispatches",
      icon: Newspaper,
      href: SITE_CONFIG.links.substack,
      detail:
        "Reflections on technology exploration, innovation, and entrepreneurial thinking.",
    },
    {
      name: "X",
      handle: "@YacobMr1",
      role: "Real-Time Ideas & Tech Signal",
      icon: Code2,
      href: SITE_CONFIG.links.x,
      detail:
        "Following breakthroughs in AI, developer tools, startups, and engineering.",
    },
    {
      name: "Discord",
      handle: "Direct Community Profile",
      role: "Builder & Developer Communities",
      icon: MessageSquare,
      href: SITE_CONFIG.links.discord,
      detail:
        "Available for technical discussions, hackathons, and collaborative projects.",
    },
  ];

  return (
    <section
      id="presence"
      className="relative border-t border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="DIGITAL PRESENCE"
          eyebrow="CONNECTED IDENTITY"
          headline="Across Platforms & Open Exploration."
          description="Verified channels across code, technical writing, research dispatches, and community spaces."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((ch) => {
            const Icon = ch.icon;
            return (
              <a
                key={ch.name}
                href={ch.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl glass-panel glass-panel-hover p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--accent-glow)] text-[var(--accent-secondary)]">
                      <Icon size={16} />
                    </div>
                    <Globe
                      size={13}
                      className="text-[var(--text-muted)] transition group-hover:text-[var(--accent-secondary)]"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {ch.name}
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {ch.handle}
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-[var(--accent-secondary)]">
                    {ch.role}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {ch.detail}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent-secondary)] group-hover:underline">
                    OPEN PROFILE <ExternalLink size={12} />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
