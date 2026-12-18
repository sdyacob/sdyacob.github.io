"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Cpu,
  Fingerprint,
  GitCommit,
  Play,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useObservatoryTheme } from "@/components/ui/ThemeProvider";

type LabTab = "neural" | "devops" | "fingerprint" | "particles";

function sigmoid(x: number) {
  return 1 / (1 + Math.exp(-x));
}

export function ExperimentsSection() {
  const { reducedMotion } = useObservatoryTheme();
  const [activeTab, setActiveTab] = useState<LabTab>("neural");

  return (
    <section
      id="experiments"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="06 — EXPERIMENTS"
          eyebrow="EXPERIMENTAL PLAYGROUND"
          headline="Interactive Systems & Mini-Laboratories."
          description="Functional client-side sandboxes exploring neural activations, DevOps CI/CD pipelines, perceptual hash fingerprinting, and real-time particle kinematics."
        />

        {/* Experiment Switcher */}
        <div className="mb-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              id: "neural" as LabTab,
              code: "EXP-01",
              title: "Neural Forward-Pass",
              icon: Cpu,
            },
            {
              id: "devops" as LabTab,
              code: "EXP-02",
              title: "DevOps CI/CD Pipeline",
              icon: GitCommit,
            },
            {
              id: "fingerprint" as LabTab,
              code: "EXP-03",
              title: "Perceptual Hash Lab",
              icon: Fingerprint,
            },
            {
              id: "particles" as LabTab,
              code: "EXP-04",
              title: "Particle Gravity Field",
              icon: Sparkles,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${
                  active
                    ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)] text-[var(--text-primary)]"
                    : "glass-panel text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <Icon size={16} className="shrink-0 text-[var(--accent-secondary)]" />
                <div>
                  <div className="font-mono text-[10px] text-[var(--accent-secondary)]">
                    {tab.code}
                  </div>
                  <div className="text-xs font-semibold">{tab.title}</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl glass-panel p-6 sm:p-8">
          {activeTab === "neural" && <NeuralSandbox />}
          {activeTab === "devops" && <DevOpsPipelineSandbox />}
          {activeTab === "fingerprint" && <PerceptualHashSandbox />}
          {activeTab === "particles" && (
            <ParticleFieldSandbox reducedMotion={reducedMotion} />
          )}
        </div>
      </div>
    </section>
  );
}

function NeuralSandbox() {
  const [inputs, setInputs] = useState<[number, number, number]>([
    0.72, 0.45, 0.85,
  ]);
  const [seed, setSeed] = useState(1);

  const network = useMemo(() => {
    const pseudo = (idx: number) =>
      Math.sin(seed * 12.9898 + idx * 78.233) * 1.4;

    const w1 = Array.from({ length: 4 }, (_, h) =>
      inputs.map((_, i) => Number(pseudo(h * 3 + i + 1).toFixed(2)))
    );
    const hidden = w1.map((weights, h) => {
      const sum =
        weights.reduce((acc, w, i) => acc + w * inputs[i], 0) +
        pseudo(h + 40) * 0.25;
      return sigmoid(sum);
    });

    const w2 = Array.from({ length: 2 }, (_, o) =>
      hidden.map((_, h) => Number(pseudo(o * 4 + h + 20).toFixed(2)))
    );
    const outputs = w2.map((weights) => {
      const sum = weights.reduce((acc, w, h) => acc + w * hidden[h], 0);
      return sigmoid(sum);
    });

    const total = outputs[0] + outputs[1] || 1;
    const probs = [outputs[0] / total, outputs[1] / total];

    return { w1, hidden, w2, outputs, probs };
  }, [inputs, seed]);

  const inputLabels = ["Signal Strength", "Context Purity", "Pattern Match"];

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
              LIVE MULTI-LAYER PERCEPTRON
            </div>
            <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
              3 → 4 → 2 Forward Propagation
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-secondary)] hover:text-[var(--text-primary)]"
          >
            <RefreshCw size={12} />
            Resample Weights
          </button>
        </div>

        <div className="space-y-4">
          {inputs.map((val, idx) => (
            <label key={inputLabels[idx]} className="block">
              <div className="mb-1.5 flex justify-between font-mono text-xs">
                <span className="text-[var(--text-secondary)]">
                  X{idx + 1}: {inputLabels[idx]}
                </span>
                <span className="text-[var(--accent-secondary)]">
                  {val.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={val}
                onChange={(e) => {
                  const next: [number, number, number] = [...inputs] as [
                    number,
                    number,
                    number,
                  ];
                  next[idx] = parseFloat(e.target.value);
                  setInputs(next);
                }}
                className="w-full accent-cyan-400"
              />
            </label>
          ))}
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 p-4">
          <div className="mb-2 font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
            NORMALIZED OUTPUT CLASSIFICATION
          </div>
          <div className="space-y-2">
            {["Class A · Authentic Signal", "Class B · Anomaly Detected"].map(
              (label, i) => (
                <div key={label}>
                  <div className="mb-1 flex justify-between font-mono text-xs">
                    <span className="text-[var(--text-secondary)]">
                      {label}
                    </span>
                    <span className="text-[var(--text-primary)]">
                      {(network.probs[i] * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all ${
                        i === 0 ? "bg-cyan-400" : "bg-violet-400"
                      }`}
                      style={{ width: `${network.probs[i] * 100}%` }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Neural Topology SVG */}
      <div className="lg:col-span-7">
        <div className="h-full min-h-[290px] rounded-xl border border-[var(--border-hairline)] bg-[#040711] p-4">
          <svg
            viewBox="0 0 500 280"
            className="h-full w-full"
            aria-label="Live Neural Network Activation Graph"
          >
            {/* Input -> Hidden edges */}
            {inputs.map((inVal, i) =>
              network.hidden.map((_, h) => {
                const weight = network.w1[h][i];
                const positive = weight >= 0;
                return (
                  <line
                    key={`ih-${i}-${h}`}
                    x1={80}
                    y1={65 + i * 75}
                    x2={250}
                    y2={42 + h * 65}
                    stroke={positive ? "#22d3ee" : "#8b5cf6"}
                    strokeOpacity={Math.min(0.85, Math.abs(weight) * inVal + 0.12)}
                    strokeWidth={Math.max(0.6, Math.abs(weight) * 1.8)}
                  />
                );
              })
            )}

            {/* Hidden -> Output edges */}
            {network.hidden.map((hVal, h) =>
              network.outputs.map((_, o) => {
                const weight = network.w2[o][h];
                return (
                  <line
                    key={`ho-${h}-${o}`}
                    x1={250}
                    y1={42 + h * 65}
                    x2={420}
                    y2={95 + o * 90}
                    stroke={weight >= 0 ? "#3b82f6" : "#f43f5e"}
                    strokeOpacity={Math.min(0.85, Math.abs(weight) * hVal + 0.15)}
                    strokeWidth={Math.max(0.7, Math.abs(weight) * 2)}
                  />
                );
              })
            )}

            {/* Input Nodes */}
            {inputs.map((val, i) => (
              <g key={`in-${i}`}>
                <circle
                  cx={80}
                  cy={65 + i * 75}
                  r={18}
                  fill="#0b1224"
                  stroke="#38bdf8"
                  strokeWidth={1.6}
                />
                <text
                  x={80}
                  y={69 + i * 75}
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {val.toFixed(2)}
                </text>
              </g>
            ))}

            {/* Hidden Nodes */}
            {network.hidden.map((val, h) => (
              <g key={`hid-${h}`}>
                <circle
                  cx={250}
                  cy={42 + h * 65}
                  r={17}
                  fill={`rgba(34, 211, 238, ${0.15 + val * 0.55})`}
                  stroke="#22d3ee"
                  strokeWidth={1.5}
                />
                <text
                  x={250}
                  y={46 + h * 65}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {val.toFixed(2)}
                </text>
              </g>
            ))}

            {/* Output Nodes */}
            {network.probs.map((val, o) => (
              <g key={`out-${o}`}>
                <circle
                  cx={420}
                  cy={95 + o * 90}
                  r={22}
                  fill={`rgba(139, 92, 246, ${0.18 + val * 0.6})`}
                  stroke={o === 0 ? "#22d3ee" : "#8b5cf6"}
                  strokeWidth={1.8}
                />
                <text
                  x={420}
                  y={99 + o * 90}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {(val * 100).toFixed(0)}%
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

interface PipelineStage {
  id: string;
  name: string;
  tool: string;
  status: "idle" | "running" | "passed" | "failed";
}

function DevOpsPipelineSandbox() {
  const initialStages: PipelineStage[] = [
    { id: "git", name: "Source Checkout", tool: "Git & GitHub", status: "idle" },
    { id: "test", name: "Automated Checks", tool: "Python / Pytest", status: "idle" },
    { id: "docker", name: "Container Build", tool: "Docker", status: "idle" },
    { id: "jenkins", name: "CI Quality Gate", tool: "Jenkins", status: "idle" },
    { id: "deploy", name: "Cluster Rollout", tool: "AWS / Kubernetes", status: "idle" },
  ];

  const [stages, setStages] = useState<PipelineStage[]>(initialStages);
  const [injectFault, setInjectFault] = useState(false);
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "[system] Pipeline initialized. Ready to trigger build.",
  ]);

  const runPipeline = async () => {
    if (running) return;
    setRunning(true);
    setStages(initialStages);
    setLogs(["[git] Triggering commit pipeline on branch main..."]);

    for (let i = 0; i < initialStages.length; i++) {
      setStages((prev) =>
        prev.map((s, idx) => (idx === i ? { ...s, status: "running" } : s))
      );
      await new Promise((r) => setTimeout(r, 380));

      if (injectFault && i === 2) {
        setStages((prev) =>
          prev.map((s, idx) => (idx === i ? { ...s, status: "failed" } : s))
        );
        setLogs((prev) => [
          ...prev,
          `[${initialStages[i].tool}] ERROR: Fault injection triggered during ${initialStages[i].name}. Rollout halted cleanly.`,
        ]);
        setRunning(false);
        return;
      }

      setStages((prev) =>
        prev.map((s, idx) => (idx === i ? { ...s, status: "passed" } : s))
      );
      setLogs((prev) => [
        ...prev,
        `[${initialStages[i].tool}] ${initialStages[i].name} verified.`,
      ]);
    }

    setLogs((prev) => [
      ...prev,
      "[k8s] All stages verified. Deployment healthy.",
    ]);
    setRunning(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
            INTERACTIVE INFRASTRUCTURE SIMULATION
          </div>
          <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
            CI/CD &amp; Kubernetes Delivery Pipeline
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setInjectFault((f) => !f)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs transition ${
              injectFault
                ? "border-rose-500/60 bg-rose-500/15 text-rose-300"
                : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
            }`}
          >
            <ShieldAlert size={13} />
            Fault Injection: {injectFault ? "ON" : "OFF"}
          </button>

          <button
            type="button"
            onClick={runPipeline}
            disabled={running}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
          >
            <Play size={13} />
            {running ? "Executing..." : "Run Pipeline"}
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-5">
        {stages.map((stage) => {
          const badge =
            stage.status === "passed"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              : stage.status === "failed"
                ? "border-rose-500/50 bg-rose-500/15 text-rose-300"
                : stage.status === "running"
                  ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 text-[var(--text-secondary)]";
          return (
            <div key={stage.id} className={`rounded-xl border p-4 ${badge}`}>
              <div className="font-mono text-[10px] uppercase opacity-80">
                {stage.tool}
              </div>
              <div className="mt-1 text-xs font-semibold">{stage.name}</div>
              <div className="mt-3 font-mono text-[10px] uppercase">
                STATUS: {stage.status}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-[var(--border-hairline)] bg-[#040711] p-4 font-mono text-xs text-slate-300">
        <div className="mb-2 flex items-center gap-2 text-[10px] tracking-wider text-slate-500 uppercase">
          <Activity size={12} className="text-cyan-400" />
          PIPELINE EXECUTION LOG
        </div>
        <div className="space-y-1">
          {logs.map((line, i) => (
            <div key={`${line}-${i}`}>{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PerceptualHashSandbox() {
  const [variant, setVariant] = useState<"authentic" | "compressed" | "tampered">(
    "compressed"
  );
  const [noise, setNoise] = useState(12);

  const { referenceBits, candidateBits, refHex, candHex, hamming } =
    useMemo(() => {
      const ref: number[] = [];
      const cand: number[] = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const baseVal = Math.sin(r * 0.7 + c * 0.5) > 0 ? 1 : 0;
          ref.push(baseVal);

          let perturbed = baseVal;
          const idx = r * 8 + c;
          if (variant === "compressed") {
            if ((idx * 17 + noise) % 31 < Math.floor(noise / 10)) {
              perturbed = 1 - baseVal;
            }
          } else if (variant === "tampered") {
            if (r >= 3 && r <= 6 && c >= 2 && c <= 6) {
              perturbed = 1 - baseVal;
            } else if ((idx * 13 + noise) % 23 < Math.floor(noise / 8)) {
              perturbed = 1 - baseVal;
            }
          } else {
            if (noise > 35 && idx % 29 === 0) {
              perturbed = 1 - baseVal;
            }
          }
          cand.push(perturbed);
        }
      }

      const toHex = (bits: number[]) => {
        let out = "";
        for (let i = 0; i < bits.length; i += 4) {
          const nibble =
            (bits[i] << 3) |
            (bits[i + 1] << 2) |
            (bits[i + 2] << 1) |
            bits[i + 3];
          out += nibble.toString(16);
        }
        return out.toUpperCase();
      };

      const dist = ref.reduce(
        (sum, b, i) => sum + (b !== cand[i] ? 1 : 0),
        0
      );

      return {
        referenceBits: ref,
        candidateBits: cand,
        refHex: toHex(ref),
        candHex: toHex(cand),
        hamming: dist,
      };
    }, [variant, noise]);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-5">
        <div>
          <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
            INSPIRED BY PROJECT 03 · DEEPFAKE TRACKING SYSTEM
          </div>
          <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
            64-Bit Perceptual Hash &amp; Hamming Distance
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            Simulates how a Fingerprint Module converts visual regions into
            compact 64-bit hashes and how the Hash Matching Module measures bit
            divergence under compression or tampering.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["authentic", "compressed", "tampered"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setVariant(mode)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs capitalize transition ${
                variant === mode
                  ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)] text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <label className="block">
          <div className="mb-1.5 flex justify-between font-mono text-xs">
            <span className="text-[var(--text-secondary)]">
              Distortion / Noise Level
            </span>
            <span className="text-[var(--accent-secondary)]">{noise}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={60}
            value={noise}
            onChange={(e) => setNoise(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400"
          />
        </label>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 p-4 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">REF HASH:</span>
            <span className="text-slate-200">{refHex}</span>
          </div>
          <div className="mt-1.5 flex justify-between">
            <span className="text-[var(--text-muted)]">CAND HASH:</span>
            <span className="text-cyan-300">{candHex}</span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
            <span className="text-[var(--text-secondary)]">
              HAMMING DISTANCE: {hamming} / 64 bits
            </span>
            <span
              className={
                hamming <= 8
                  ? "text-emerald-400"
                  : hamming <= 18
                    ? "text-amber-300"
                    : "text-rose-400"
              }
            >
              {hamming <= 8
                ? "EXACT / NEAR MATCH"
                : hamming <= 18
                  ? "MODIFIED COPY"
                  : "DIVERGENT ASSET"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
        {[
          { title: "Reference Fingerprint (8×8)", bits: referenceBits, diff: false },
          { title: "Candidate Signature (Diff Highlighted)", bits: candidateBits, diff: true },
        ].map((panel) => (
          <div
            key={panel.title}
            className="rounded-xl border border-[var(--border-hairline)] bg-[#040711] p-4"
          >
            <div className="mb-3 font-mono text-[11px] text-slate-300">
              {panel.title}
            </div>
            <div className="grid grid-cols-8 gap-1.5">
              {panel.bits.map((bit, idx) => {
                const changed = panel.diff && bit !== referenceBits[idx];
                return (
                  <div
                    key={idx}
                    className={`aspect-square rounded-sm transition ${
                      changed
                        ? "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]"
                        : bit === 1
                          ? "bg-cyan-400/80"
                          : "bg-slate-800/80"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ParticleFieldSandbox({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<"attract" | "orbit">("attract");
  const [speed, setSpeed] = useState(1.2);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 60 : 120;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
    }));

    let pointer = { x: canvas.clientWidth / 2, y: canvas.clientHeight / 2 };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    canvas.addEventListener("pointermove", onMove);
    window.addEventListener("resize", resize);

    let raf = 0;
    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.fillStyle = "rgba(4, 7, 17, 0.28)";
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 220) {
            if (mode === "attract") {
              p.vx += (dx / dist) * 0.08 * speed;
              p.vy += (dy / dist) * 0.08 * speed;
            } else {
              p.vx += (-dy / dist) * 0.1 * speed;
              p.vy += (dx / dist) * 0.1 * speed;
            }
          }
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.x += p.vx * speed;
          p.y += p.vy * speed;

          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }

        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        raf = requestAnimationFrame(render);
      }
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [mode, speed, reducedMotion]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent-secondary)] uppercase">
            REAL-TIME POINTER KINEMATICS
          </div>
          <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
            Interactive Particle Field Sandbox
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {(["attract", "orbit"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs uppercase ${
                mode === m
                  ? "border-[var(--accent-secondary)] bg-[var(--accent-glow)] text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)]"
              }`}
            >
              {m}
            </button>
          ))}
          <label className="flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
            Speed
            <input
              type="range"
              min={0.4}
              max={2.4}
              step={0.1}
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-24 accent-cyan-400"
            />
          </label>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="h-72 w-full rounded-xl border border-[var(--border-hairline)] bg-[#040711]"
      />
      <p className="font-mono text-[11px] text-[var(--text-muted)]">
        Move your cursor or finger across the field to modulate particle
        trajectories. Automatically scales particle density for mobile hardware.
      </p>
    </div>
  );
}
