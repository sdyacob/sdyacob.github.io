import { NAV_DESTINATIONS, SITE_CONFIG } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/40 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="font-mono text-[11px] tracking-[0.2em] text-[var(--accent-secondary)] uppercase">
              {SITE_CONFIG.name} {"//"} INNOVATION UNIVERSE
            </div>
            <p className="mt-3 text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
              &ldquo;{SITE_CONFIG.finalBrandStatement}&rdquo;
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              {SITE_CONFIG.corePhilosophy}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {NAV_DESTINATIONS.map((dest) => (
              <a
                key={dest.id}
                href={`#${dest.id}`}
                className="font-mono text-[11px] text-[var(--text-secondary)] transition hover:text-[var(--accent-secondary)]"
              >
                {dest.code} {dest.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 font-mono text-[11px] text-[var(--text-muted)]">
          <span>
            DENIS YACOB · AI, SOFTWARE ENGINEERING, INFRASTRUCTURE &amp;
            ENTREPRENEURSHIP
          </span>
          <span>NEXT.JS · TYPESCRIPT · THREE.JS · TAILWIND CSS</span>
        </div>
      </div>
    </footer>
  );
}
