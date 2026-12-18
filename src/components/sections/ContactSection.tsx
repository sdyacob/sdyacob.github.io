"use client";

import { FormEvent, useState } from "react";
import {
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  GitBranch,
  Mail,
  MessageSquare,
  Newspaper,
  Send,
  Share2,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Technical Collaboration");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [gmailComposeUrl, setGmailComposeUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const baseGmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE_CONFIG.links.email
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete your name, email, and message before continuing.");
      return;
    }

    const formatted = [
      `To: Denis Yacob (${SITE_CONFIG.links.email})`,
      `From: ${name.trim()} (${email.trim()})`,
      `Topic: ${topic}`,
      `---`,
      message.trim(),
    ].join("\n");

    setPreparedBrief(formatted);

    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(formatted);
    const url = `${baseGmailUrl}&su=${subject}&body=${body}`;
    setGmailComposeUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyBrief = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.links.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const primaryChannels = [
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/denis-yacob-s",
      icon: Share2,
      href: SITE_CONFIG.links.linkedin,
    },
    {
      label: "GitHub",
      handle: "github.com/sdyacob",
      icon: GitBranch,
      href: SITE_CONFIG.links.github,
    },
  ];

  const socialChannels = [
    {
      label: "X",
      handle: "@YacobMr1",
      icon: Share2,
      href: SITE_CONFIG.links.x,
    },
    {
      label: "Medium",
      handle: "@denisyacob",
      icon: BookOpen,
      href: SITE_CONFIG.links.medium,
    },
    {
      label: "Substack",
      handle: "@denisyacob",
      icon: Newspaper,
      href: SITE_CONFIG.links.substack,
    },
    {
      label: "Discord",
      handle: "User Profile",
      icon: MessageSquare,
      href: SITE_CONFIG.links.discord,
    },
  ];

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="07 — CONTACT"
          eyebrow="THE NEXT CONNECTION"
          headline={SITE_CONFIG.contactHeadline}
          description={SITE_CONFIG.contactSupporting}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            {/* Primary Email Card with Copy */}
            <div className="rounded-2xl glass-panel p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--accent-glow)] text-[var(--accent-secondary)]">
                    <Mail size={17} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                      Email
                    </div>
                    <a
                      href={baseGmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 block truncate text-sm font-medium text-[var(--accent-secondary)] hover:underline"
                    >
                      {SITE_CONFIG.links.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--accent-secondary)] hover:text-[var(--text-primary)]"
                >
                  {emailCopied ? <Check size={12} /> : <Copy size={12} />}
                  {emailCopied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            {/* LinkedIn & GitHub */}
            {primaryChannels.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block rounded-2xl glass-panel glass-panel-hover p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--accent-glow)] text-[var(--accent-secondary)]">
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                          {item.label}
                        </div>
                        <div className="mt-0.5 truncate text-sm font-medium text-[var(--accent-secondary)] group-hover:underline">
                          {item.handle}
                        </div>
                      </div>
                    </div>
                    <ExternalLink
                      size={14}
                      className="shrink-0 text-[var(--text-muted)] transition group-hover:text-[var(--accent-secondary)]"
                    />
                  </div>
                </a>
              );
            })}

            {/* Additional Social Channels */}
            <div className="rounded-2xl glass-panel p-5">
              <div className="mb-3 font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                WRITING &amp; SOCIAL NETWORKS
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {socialChannels.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <a
                      key={ch.label}
                      href={ch.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 px-3 py-2.5 transition hover:border-[var(--accent-secondary)]"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <Icon
                          size={14}
                          className="shrink-0 text-[var(--accent-secondary)]"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[var(--text-primary)]">
                            {ch.label}
                          </div>
                          <div className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                            {ch.handle}
                          </div>
                        </div>
                      </div>
                      <ExternalLink
                        size={11}
                        className="shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-secondary)]"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form Console */}
          <div className="rounded-2xl glass-panel p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
              <span className="font-mono text-xs tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
                MESSAGE COMPOSER
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                DIRECT TO {SITE_CONFIG.links.email.toUpperCase()}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block font-mono text-[11px] text-[var(--text-secondary)]">
                    YOUR NAME
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-secondary)]"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block font-mono text-[11px] text-[var(--text-secondary)]">
                    YOUR EMAIL
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-secondary)]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] text-[var(--text-secondary)]">
                  CONVERSATION FOCUS
                </span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-secondary)]"
                >
                  <option>Technical Collaboration</option>
                  <option>AI &amp; Data Science Project</option>
                  <option>Entrepreneurship &amp; Product Idea</option>
                  <option>Internship / Entry Opportunity</option>
                  <option>Research Discussion</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] text-[var(--text-secondary)]">
                  MESSAGE
                </span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share the challenge, idea, or question you would like to explore together..."
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-secondary)]"
                />
              </label>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 font-mono text-xs text-rose-300"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  <Send size={15} />
                  Compose in Gmail
                </button>
              </div>
            </form>

            {preparedBrief && (
              <div className="mt-6 rounded-xl border border-cyan-500/35 bg-[var(--bg-surface)] p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-cyan-300">
                    BRIEF PREPARED (GMAIL COMPOSE OPENED)
                  </span>
                  <div className="flex items-center gap-2">
                    {gmailComposeUrl && (
                      <a
                        href={gmailComposeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200 hover:border-cyan-400"
                      >
                        Open Gmail
                        <ExternalLink size={11} />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={copyBrief}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] hover:border-[var(--accent-secondary)]"
                    >
                      {copied ? <Check size={12} /> : <Copy size={12} />}
                      {copied ? "Copied" : "Copy Brief"}
                    </button>
                  </div>
                </div>
                <pre className="whitespace-pre-wrap font-mono text-xs text-[var(--text-secondary)]">
                  {preparedBrief}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
