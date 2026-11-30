import { useState } from "react";
import { Eyebrow } from "./Nav";
import { useLang } from "../lib/i18n";
import { Reveal } from "../lib/reveal";

/* Az app valódi ellenőrzési logikája: nincs mérés → hiányos;
   15% feletti eltérés → ellentmondó; különben egyértelmű. */
type Status = "under" | "unique" | "contradictory";

function statusOf(h: number, m: number | null): { s: Status; dev: number } {
  if (m === null) return { s: "under", dev: 0 };
  const dev = (Math.abs(h - m) / Math.max(m, 0.1)) * 100;
  if (dev > 15) return { s: "contradictory", dev };
  return { s: "unique", dev };
}

export function Proof() {
  const { t } = useLang();
  const [h, setH] = useState(5);
  const [m, setM] = useState<number | null>(5.4);
  const { s, dev } = statusOf(h, m);

  const pill =
    s === "unique"
      ? { text: t.proof.pillUnique, cls: "border-accent bg-accent/10 text-accent-ink dark:border-glow dark:bg-glow/10 dark:text-glow" }
      : s === "under"
        ? { text: t.proof.pillUnder, cls: "border-ink/25 text-muted dark:border-white/25 dark:text-ash" }
        : { text: t.proof.pillBad, cls: "border-ink bg-ink text-paper dark:border-bone dark:bg-bone dark:text-black" };

  const note = s === "unique" ? t.proof.noteUnique : s === "under" ? t.proof.noteUnder : t.proof.noteBad;

  return (
    <section id="bizonyitek" aria-labelledby="bizonyitek-cim" className="scroll-mt-20 border-t border-line dark:border-white/15">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Eyebrow index="04" label={t.proof.eyebrow} tag={t.proof.tag} />
        <Reveal>
          <h2
            id="bizonyitek-cim"
            className="max-w-[18ch] text-3xl font-bold tracking-tight text-balance md:text-5xl md:leading-[1.05]"
          >
            {t.proof.title}
          </h2>
        </Reveal>
        <Reveal>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-ink/75 md:text-lg dark:text-bone/75">
            {t.proof.intro}
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-10 grid gap-8 rounded-md border border-line bg-white p-6 md:grid-cols-12 md:gap-10 md:p-10 dark:border-white/15 dark:bg-[#0d0d0c]">
            <div className="space-y-6 md:col-span-6">
              <div>
                <div className="mb-2 flex items-baseline justify-between">
                  <label htmlFor="proof-h" className="text-[15px] font-medium">
                    {t.proof.hLabel}
                  </label>
                  <span className="font-mono text-[15px] font-semibold tabular-nums">
                    {h.toFixed(1)} cm
                  </span>
                </div>
                <input
                  id="proof-h"
                  type="range"
                  min={1}
                  max={20}
                  step={0.1}
                  value={h}
                  onChange={(e) => setH(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <div className="mb-2 flex items-baseline justify-between">
                  <label htmlFor="proof-m" className="text-[15px] font-medium">
                    {t.proof.mLabel}
                  </label>
                  <span className="font-mono text-[15px] font-semibold tabular-nums">
                    {m === null ? "–" : `${m.toFixed(1)} cm`}
                  </span>
                </div>
                <input
                  id="proof-m"
                  type="range"
                  min={0}
                  max={20}
                  step={0.1}
                  value={m ?? 0}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setM(v <= 0 ? null : v);
                  }}
                  className="w-full"
                />
                <p className="mt-2 font-mono text-xs text-muted dark:text-ash">
                  {t.proof.noMeasure}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setM(null)}
                  className="rounded-md border border-line px-3 py-2 font-mono text-xs transition-colors duration-150 hover:border-accent hover:text-accent-ink dark:border-white/15 dark:hover:border-glow dark:hover:text-glow"
                >
                  {t.proof.clearBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setM(h * 1.32)}
                  className="rounded-md border border-line px-3 py-2 font-mono text-xs transition-colors duration-150 hover:border-accent hover:text-accent-ink dark:border-white/15 dark:hover:border-glow dark:hover:text-glow"
                >
                  {t.proof.badBtn}
                </button>
              </div>
            </div>

            <div className="md:col-span-6 md:border-l md:border-line md:pl-10 dark:md:border-white/15">
              <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase dark:text-ash">
                {t.proof.devLabel}
              </p>
              <p className="mt-1 text-5xl font-bold tracking-tight tabular-nums md:text-6xl">
                {m === null ? "–" : `${dev.toFixed(1)}%`}
              </p>
              <p className={`mt-4 inline-block rounded-md border px-3 py-2 font-mono text-[13px] font-semibold ${pill.cls}`}>
                {pill.text}
              </p>
              <p className="mt-4 max-w-[38ch] text-[15px] leading-relaxed text-ink/75 dark:text-bone/75">
                {note}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
