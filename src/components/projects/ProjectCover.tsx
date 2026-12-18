import { ProjectItem } from "@/data/portfolio";

export function ProjectCover({
  project,
  inModal = false,
}: {
  project: ProjectItem;
  inModal?: boolean;
}) {
  const accentHex =
    project.accent === "violet"
      ? "#8b5cf6"
      : project.accent === "cyan"
        ? "#22d3ee"
        : "#3b82f6";

  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[#040711]">
      <svg
        viewBox="0 0 400 180"
        className="h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`glow-${project.id}`} cx="75%" cy="30%" r="65%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.32" />
            <stop offset="100%" stopColor="#040711" stopOpacity="0" />
          </radialGradient>
          <pattern
            id={`grid-${project.id}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(148,163,184,0.08)"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>

        <rect width="400" height="180" fill="#040711" />
        <rect width="400" height="180" fill={`url(#grid-${project.id})`} />
        <rect width="400" height="180" fill={`url(#glow-${project.id})`} />

        {project.id === "sign-language-converter" && (
          <g stroke={accentHex} fill="none" strokeWidth="1.2" opacity="0.8">
            <circle cx="290" cy="90" r="46" strokeOpacity="0.35" strokeDasharray="4 4" />
            <circle cx="290" cy="90" r="24" strokeOpacity="0.65" />
            <path d="M248 90 L332 90 M290 48 L290 132" strokeOpacity="0.3" />
            <polyline points="260,110 278,82 296,95 316,66" strokeWidth="1.8" />
            <circle cx="278" cy="82" r="3" fill={accentHex} />
            <circle cx="296" cy="95" r="3" fill="#e2e8f0" />
            <circle cx="316" cy="66" r="3" fill={accentHex} />
          </g>
        )}

        {project.id === "ai-fake-media-detection" && (
          <g stroke={accentHex} fill="none" strokeWidth="1.2" opacity="0.85">
            <rect x="235" y="42" width="110" height="96" rx="8" strokeOpacity="0.4" />
            <line x1="235" y1="88" x2="345" y2="88" stroke="#22d3ee" strokeWidth="1.6" />
            <path d="M250 56 L264 56 L264 42 M330 42 L330 56 L345 56" strokeOpacity="0.7" />
            <circle cx="290" cy="90" r="22" strokeDasharray="3 3" />
            <circle cx="290" cy="90" r="6" fill={accentHex} fillOpacity="0.6" />
          </g>
        )}

        {project.id === "deepfake-tracking-system" && (
          <g stroke={accentHex} fill="none" strokeWidth="1.2" opacity="0.85">
            <circle cx="245" cy="62" r="10" />
            <circle cx="245" cy="118" r="10" />
            <circle cx="298" cy="90" r="13" />
            <circle cx="348" cy="90" r="10" />
            <line x1="255" y1="66" x2="286" y2="84" />
            <line x1="255" y1="114" x2="286" y2="96" />
            <line x1="311" y1="90" x2="338" y2="90" stroke="#22d3ee" />
            <circle cx="298" cy="90" r="4" fill={accentHex} />
          </g>
        )}

        {project.id === "privacy-threat-auditing-gpt" && (
          <g stroke={accentHex} fill="none" strokeWidth="1.2" opacity="0.85">
            <polygon points="290,34 338,54 338,94 290,136 242,94 242,54" strokeOpacity="0.55" />
            <polygon points="290,48 322,62 322,90 290,118 258,90 258,62" strokeOpacity="0.85" />
            <circle cx="290" cy="82" r="8" fill={accentHex} fillOpacity="0.45" />
          </g>
        )}

        {project.id === "prompt-engineering" && (
          <g stroke={accentHex} fill="none" strokeWidth="1.2" opacity="0.85">
            <rect x="228" y="44" width="132" height="22" rx="5" strokeOpacity="0.5" />
            <rect x="242" y="78" width="118" height="22" rx="5" strokeOpacity="0.75" />
            <rect x="256" y="112" width="104" height="22" rx="5" stroke="#22d3ee" />
            <circle cx="238" cy="55" r="2.5" fill={accentHex} />
            <circle cx="252" cy="89" r="2.5" fill={accentHex} />
            <circle cx="266" cy="123" r="2.5" fill="#22d3ee" />
          </g>
        )}
      </svg>

      <div
        className={`absolute top-3.5 left-4 flex items-center justify-between ${
          inModal ? "right-16" : "right-4"
        }`}
      >
        <span className="rounded-md border border-slate-700/80 bg-[#050811]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-slate-200">
          {project.code}
        </span>
        <span className="rounded-full border border-cyan-500/30 bg-[#050811]/85 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
          {project.status}
        </span>
      </div>

      <div className="absolute inset-x-4 bottom-3">
        <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
          {project.initiative}
        </div>
      </div>
    </div>
  );
}
