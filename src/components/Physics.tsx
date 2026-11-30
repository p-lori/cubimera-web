import { useEffect, useRef, useState } from "react";
import { useLang, fill, type Strings } from "../lib/i18n";
import { useTheme } from "../lib/theme";
import { Reveal } from "../lib/reveal";

const G = 9.81;
const CYAN = "#0e7490";
const CYAN_D = "#22d3ee";
const INK = "#1a1917";
const BONE = "#f5f4f0";
const FONT = "Inter, -apple-system, system-ui, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

function useLoop(running: boolean, onFrame: (dt: number) => void) {
  const ref = useRef(onFrame);
  ref.current = onFrame;
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      ref.current((now - last) / 1000);
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);
}

function Slider({
  id,
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-[15px]">
        <label htmlFor={id} className="text-ink/75 dark:text-bone/75">
          {label}
        </label>
        <span className="font-mono font-semibold text-accent-ink tabular-nums dark:text-glow">
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full"
      />
    </div>
  );
}

function Readout({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-md border border-line px-4 py-3 dark:border-white/15">
      <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase dark:text-ash">
        {label}
      </p>
      <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums">
        {value} <span className="text-sm font-medium text-muted dark:text-ash">{unit}</span>
      </p>
    </div>
  );
}

function Controls({
  t,
  running,
  onToggle,
  onReset,
  children,
}: {
  t: Strings["physics"];
  running: boolean;
  onToggle: () => void;
  onReset: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-5">
      {children}
      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={onToggle}
          className="flex flex-1 items-center justify-center rounded-md bg-accent py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-accent-ink dark:bg-glow dark:text-black dark:hover:bg-[#8cecfb]"
        >
          {running ? t.pause : t.start}
        </button>
        <button
          type="button"
          onClick={onReset}
          aria-label="restart"
          className="grid w-12 place-items-center rounded-md border border-line text-ink/70 transition-colors duration-150 hover:border-accent hover:text-accent-ink dark:border-white/15 dark:text-bone/70 dark:hover:border-glow dark:hover:text-glow"
        >
          ↻
        </button>
      </div>
    </div>
  );
}

function Formula({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="rounded-md border border-line bg-paper p-4 text-xs leading-relaxed text-muted dark:border-white/15 dark:bg-black dark:text-ash"
      style={{ fontFamily: MONO }}
    >
      {children}
    </p>
  );
}

function Grid({ id, dark }: { id: string; dark: boolean }) {
  const faint = dark ? "rgba(255,255,255,0.07)" : "rgba(26,25,23,0.07)";
  return (
    <>
      <defs>
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke={faint} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="600" height="340" fill={`url(#${id})`} />
    </>
  );
}

function Projectile({ t, dark }: { t: Strings["physics"]; dark: boolean }) {
  const [v0, setV0] = useState(18);
  const [angle, setAngle] = useState(45);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(true);

  const rad = (angle * Math.PI) / 180;
  const T = (2 * v0 * Math.sin(rad)) / G;
  const R = (v0 * v0 * Math.sin(2 * rad)) / G;
  const H = Math.pow(v0 * Math.sin(rad), 2) / (2 * G);

  useLoop(running && time < T, (dt) => setTime((p) => Math.min(T, p + dt)));

  const reset = (nv = v0, na = angle) => {
    setV0(nv);
    setAngle(na);
    setTime(0);
    setRunning(true);
  };

  const ground = 310;
  const scale = Math.min(560 / Math.max(R, 1), 250 / Math.max(H, 1));
  const px = (x: number) => 20 + x * scale;
  const py = (y: number) => ground - y * scale;
  const bx = v0 * Math.cos(rad) * time;
  const by = Math.max(0, v0 * Math.sin(rad) * time - 0.5 * G * time * time);
  const speed = Math.hypot(v0 * Math.cos(rad), v0 * Math.sin(rad) - G * time);
  const edge = dark ? CYAN_D : CYAN;
  const ink = dark ? BONE : INK;

  let d = "";
  for (let i = 0; i <= 60; i++) {
    const tt = (T * i) / 60;
    const x = v0 * Math.cos(rad) * tt;
    const y = Math.max(0, v0 * Math.sin(rad) * tt - 0.5 * G * tt * tt);
    d += `${i === 0 ? "M" : "L"}${px(x).toFixed(1)},${py(y).toFixed(1)} `;
  }

  return (
    <div className="grid md:grid-cols-2">
      <div className="relative border-b border-line md:border-r md:border-b-0 dark:border-white/15">
        <svg viewBox="0 0 600 340" className="h-[300px] w-full md:h-[360px]" role="img" aria-label="projectile">
          <Grid id="ph-grid" dark={dark} />
          <line x1="0" y1={ground} x2="600" y2={ground} stroke={ink} strokeOpacity="0.35" strokeWidth="2" />
          <path d={d} fill="none" stroke={edge} strokeWidth="2" strokeDasharray="7 6" />
          <line x1={px(0)} y1={ground + 8} x2={px(R)} y2={ground + 8} stroke={edge} strokeWidth="1" />
          <text x={(px(0) + px(R)) / 2} y={ground + 24} textAnchor="middle" fill={edge} fontSize="12" fontFamily={MONO}>
            R = {R.toFixed(1)} m
          </text>
          <line
            x1={px(0)} y1={ground}
            x2={px(0) + 34 * Math.cos(rad)} y2={ground - 34 * Math.sin(rad)}
            stroke={edge} strokeWidth="2.5"
          />
          <circle cx={px(bx)} cy={py(by)} r="8" fill={edge} stroke={dark ? "#000" : "#fff"} strokeWidth="2.5" />
        </svg>
      </div>
      <div className="space-y-5 p-6 md:p-8">
        <Controls t={t} running={running && time < T} onToggle={() => (time >= T ? (setTime(0), setRunning(true)) : setRunning(!running))} onReset={() => reset()}>
          <Slider id="ph-v0" label={t.v0} value={v0} display={`${v0.toFixed(0)} m/s`} min={5} max={30} step={1} onChange={(v) => reset(v, angle)} />
          <Slider id="ph-a" label={t.angle} value={angle} display={`${angle.toFixed(0)}°`} min={15} max={75} step={1} onChange={(a) => reset(v0, a)} />
        </Controls>
        <div className="grid grid-cols-2 gap-3">
          <Readout label={t.time} value={time.toFixed(2)} unit="s" />
          <Readout label={t.speed} value={speed.toFixed(1)} unit="m/s" />
          <Readout label={t.distance} value={bx.toFixed(1)} unit="m" />
          <Readout label={t.heightNow} value={by.toFixed(1)} unit="m" />
        </div>
        <Formula>
          {fill(t.formulaFlight, { R: R.toFixed(1) })}<br />
          {fill(t.formulaFlightT, { T: T.toFixed(2) })}
        </Formula>
      </div>
    </div>
  );
}

function Pendulum({ t, dark }: { t: Strings["physics"]; dark: boolean }) {
  const [len, setLen] = useState(1);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(true);

  const omega = Math.sqrt(G / len);
  const T = (2 * Math.PI) / omega;
  const A = (24 * Math.PI) / 180;

  useLoop(running, (dt) => setTime((p) => p + dt));

  const theta = A * Math.cos(omega * time);
  const pxLen = len * 118;
  const ox = 300;
  const oy = 46;
  const bx = ox + pxLen * Math.sin(theta);
  const by = oy + pxLen * Math.cos(theta);
  const edge = dark ? CYAN_D : CYAN;
  const ink = dark ? BONE : INK;

  return (
    <div className="grid md:grid-cols-2">
      <div className="relative border-b border-line md:border-r md:border-b-0 dark:border-white/15">
        <svg viewBox="0 0 600 340" className="h-[300px] w-full md:h-[360px]" role="img" aria-label="pendulum">
          <Grid id="ph-grid2" dark={dark} />
          <rect x={ox - 46} y={oy - 26} width="92" height="12" rx="3" fill={ink} fillOpacity="0.25" />
          <path
            d={`M ${ox + pxLen * Math.sin(-A)} ${oy + pxLen * Math.cos(A)} A ${pxLen} ${pxLen} 0 0 1 ${ox + pxLen * Math.sin(A)} ${oy + pxLen * Math.cos(A)}`}
            fill="none"
            stroke={ink}
            strokeOpacity="0.25"
            strokeDasharray="4 5"
          />
          <line x1={ox} y1={oy} x2={bx} y2={by} stroke={ink} strokeOpacity="0.6" strokeWidth="2" />
          <circle cx={bx} cy={by} r="13" fill={edge} stroke={dark ? "#000" : "#fff"} strokeWidth="3" />
          <text x={ox} y={oy + pxLen + 30} textAnchor="middle" fill={ink} fillOpacity="0.5" fontSize="12" fontFamily={MONO}>
            l = {len.toFixed(2)} m
          </text>
        </svg>
      </div>
      <div className="space-y-5 p-6 md:p-8">
        <Controls
          t={t}
          running={running}
          onToggle={() => setRunning(!running)}
          onReset={() => {
            setTime(0);
            setRunning(true);
          }}
        >
          <Slider
            id="ph-l"
            label={t.len}
            value={len}
            display={`${len.toFixed(2)} m`}
            min={0.3}
            max={2}
            step={0.05}
            onChange={(v) => {
              setLen(v);
              setTime(0);
              setRunning(true);
            }}
          />
        </Controls>
        <div className="grid grid-cols-2 gap-3">
          <Readout label={t.period} value={T.toFixed(2)} unit="s" />
          <Readout label={t.deflection} value={((theta * 180) / Math.PI).toFixed(1)} unit="°" />
          <Readout label={t.elapsed} value={time.toFixed(1)} unit="s" />
          <Readout label={t.swings} value={Math.floor(time / T).toFixed(0)} unit={t.swingsUnit} />
        </div>
        <Formula>
          {fill(t.formulaPendulum, { T: T.toFixed(2) })}<br />
          {t.formulaPendulumNote}
        </Formula>
      </div>
    </div>
  );
}

function FreeFall({ t, dark }: { t: Strings["physics"]; dark: boolean }) {
  const [h, setH] = useState(20);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(true);

  const tFall = Math.sqrt((2 * h) / G);
  const vHit = G * tFall;

  useLoop(running && time < tFall, (dt) => setTime((p) => Math.min(tFall, p + dt)));

  const reset = (nh = h) => {
    setH(nh);
    setTime(0);
    setRunning(true);
  };

  const top = 36;
  const pxH = 236;
  const y = h - 0.5 * G * time * time;
  const by = top + (1 - Math.max(0, y) / h) * pxH;
  const ground = top + pxH + 14;
  const v = G * Math.min(time, tFall);
  const landed = time >= tFall;
  const edge = dark ? CYAN_D : CYAN;
  const ink = dark ? BONE : INK;

  return (
    <div className="grid md:grid-cols-2">
      <div className="relative border-b border-line md:border-r md:border-b-0 dark:border-white/15">
        <svg viewBox="0 0 600 340" className="h-[300px] w-full md:h-[360px]" role="img" aria-label="free fall">
          <Grid id="ph-grid3" dark={dark} />
          <line x1="120" y1={ground} x2="480" y2={ground} stroke={ink} strokeOpacity="0.35" strokeWidth="2" />
          <line x1="252" y1={top} x2="252" y2={top + pxH} stroke={edge} strokeWidth="1" />
          <text x="244" y={top + pxH / 2} textAnchor="end" fill={edge} fontSize="12" fontFamily={MONO}>
            h = {h.toFixed(0)} m
          </text>
          {!landed && time > 0.05 && (
            <line x1="300" y1={by} x2="300" y2={Math.min(by + v * 4, ground - 4)} stroke={edge} strokeWidth="2.5" />
          )}
          <circle cx="300" cy={Math.min(by, ground - 10)} r="11" fill={edge} stroke={dark ? "#000" : "#fff"} strokeWidth="3" />
          {landed && (
            <text x="300" y={ground + 26} textAnchor="middle" fill={edge} fontSize="13" fontWeight="700" fontFamily={FONT}>
              {fill(t.landed, { v: vHit.toFixed(1) })}
            </text>
          )}
        </svg>
      </div>
      <div className="space-y-5 p-6 md:p-8">
        <Controls
          t={t}
          running={running && !landed}
          onToggle={() => (landed ? reset() : setRunning(!running))}
          onReset={() => reset()}
        >
          <Slider id="ph-h" label={t.height} value={h} display={`${h.toFixed(0)} m`} min={2} max={60} step={1} onChange={(v) => reset(v)} />
        </Controls>
        <div className="grid grid-cols-2 gap-3">
          <Readout label={t.elapsed} value={time.toFixed(2)} unit="s" />
          <Readout label={t.instant} value={v.toFixed(1)} unit="m/s" />
          <Readout label={t.fallTime} value={tFall.toFixed(2)} unit="s" />
          <Readout label={t.impact} value={vHit.toFixed(1)} unit="m/s" />
        </div>
        <Formula>
          {fill(t.formulaFall, { T: tFall.toFixed(2) })}<br />
          {t.formulaFallNote}
        </Formula>
      </div>
    </div>
  );
}

const TABS = [
  { id: "hajitas", label: "Hajítás" },
  { id: "inga", label: "Inga" },
  { id: "zuhanas", label: "Szabadesés" },
] as const;

type Tab = (typeof TABS)[number]["id"];

export function Physics() {
  const [tab, setTab] = useState<Tab>("hajitas");
  const { t, lang } = useLang();
  const { theme } = useTheme();
  const dark = theme === "dark";
  const tabs = lang === "hu" ? TABS.map((x) => x.label) : t.physics.tabs;
  const ids: Tab[] = ["hajitas", "inga", "zuhanas"];

  return (
    <section id="fizika" aria-labelledby="fizika-cim" className="scroll-mt-20 border-t border-line dark:border-white/15">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Reveal>
          <div className="mb-5 flex items-center gap-4">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent-ink uppercase dark:text-glow">
              03 — {t.physics.eyebrow}
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-line dark:bg-white/15" />
            <span className="font-mono text-[11px] tracking-widest text-muted dark:text-ash">{t.physics.tag}</span>
          </div>
        </Reveal>
        <Reveal>
          <h2
            id="fizika-cim"
            className="max-w-[16ch] text-3xl font-bold tracking-tight text-balance md:text-5xl md:leading-[1.05]"
          >
            {t.physics.titleA}
            <br />
            <span className="text-ink/40 dark:text-bone/40">{t.physics.titleB}</span>
          </h2>
        </Reveal>
        <Reveal>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-ink/75 md:text-lg dark:text-bone/75">
            {t.physics.intro}
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-10 overflow-hidden rounded-md border border-line bg-white dark:border-white/15 dark:bg-[#0d0d0c]">
            <div className="flex flex-wrap justify-center gap-2 border-b border-line p-4 dark:border-white/15" role="tablist" aria-label={t.a11y.physicsTabs}>
              {ids.map((id, i) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                    tab === id
                      ? "bg-ink text-paper dark:bg-bone dark:text-black"
                      : "border border-line text-ink/65 hover:border-accent hover:text-accent-ink dark:border-white/15 dark:text-bone/65 dark:hover:border-glow dark:hover:text-glow"
                  }`}
                >
                  {tabs[i]}
                </button>
              ))}
            </div>
            {tab === "hajitas" && <Projectile t={t.physics} dark={dark} />}
            {tab === "inga" && <Pendulum t={t.physics} dark={dark} />}
            {tab === "zuhanas" && <FreeFall t={t.physics} dark={dark} />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
