import { lazy, Suspense, useState } from "react";
import { Eyebrow } from "./Nav";
import { SOLIDS, fmt, type SolidId } from "../lib/solids";
import { useLang, type Lang } from "../lib/i18n";
import { Reveal, useInViewOnce } from "../lib/reveal";

/* three.js csak akkor töltődik, ha a Labor a közelbe ér */
const SolidViewer = lazy(() => import("./SolidViewer"));

function ViewerFallback() {
  return (
    <div className="grid h-64 w-full place-items-center md:h-72">
      <div className="h-24 w-24 rounded-md border border-line dark:border-white/15" />
    </div>
  );
}

export function Lab() {
  const { ref, inView } = useInViewOnce();
  const { t, lang } = useLang();
  const [id, setId] = useState<SolidId>("cylinder");
  const solid = SOLIDS.find((s) => s.id === id)!;
  const [vals, setVals] = useState<number[]>(solid.params.map((p) => p.def));

  const pick = (s: SolidId) => {
    setId(s);
    setVals(SOLIDS.find((x) => x.id === s)!.params.map((p) => p.def));
  };

  const V = solid.volume(vals);
  const A = solid.surface(vals);

  return (
    <section id="labor" aria-labelledby="labor-cim" className="scroll-mt-20 border-t border-line dark:border-white/15">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Eyebrow index="02" label={t.lab.eyebrow} tag={t.lab.tag} />
        <Reveal>
          <h2
            id="labor-cim"
            className="max-w-[16ch] text-3xl font-bold tracking-tight text-balance md:text-5xl md:leading-[1.05]"
          >
            {t.lab.titleA}
            <br />
            {t.lab.titleB}
          </h2>
        </Reveal>
        <Reveal>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-ink/75 md:text-lg dark:text-bone/75">
            {t.lab.intro}
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-10 overflow-hidden rounded-md border border-line bg-white dark:border-white/15 dark:bg-[#0d0d0c]">
            <div className="flex flex-wrap gap-2 border-b border-line p-4 dark:border-white/15" role="tablist" aria-label={t.a11y.solidsTabs}>
              {SOLIDS.map((s) => (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={s.id === id}
                  onClick={() => pick(s.id)}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                    s.id === id
                      ? "bg-ink text-paper dark:bg-bone dark:text-black"
                      : "border border-line text-ink/65 hover:border-accent hover:text-accent-ink dark:border-white/15 dark:text-bone/65 dark:hover:border-glow dark:hover:text-glow"
                  }`}
                >
                  {t.lab.names[s.id]}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2">
              <div ref={ref} className="relative border-b border-line md:border-r md:border-b-0 dark:border-white/15">
                {inView ? (
                  <Suspense fallback={<ViewerFallback />}>
                    <SolidViewer id={id} vals={vals} />
                  </Suspense>
                ) : (
                  <ViewerFallback />
                )}
                <div className="flex gap-8 px-6 pb-6">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase dark:text-ash">
                      {t.lab.volume}
                    </p>
                    <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums">
                      {fmt(V, lang as Lang)}{" "}
                      <span className="text-sm font-medium text-muted dark:text-ash">cm³</span>
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase dark:text-ash">
                      {t.lab.surface}
                    </p>
                    <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums">
                      {fmt(A, lang as Lang)}{" "}
                      <span className="text-sm font-medium text-muted dark:text-ash">cm²</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 p-6 md:p-8">
                <p className="text-lg font-bold tracking-tight">
                  {t.lab.names[id]}{" "}
                  <span className="font-normal text-muted dark:text-ash">· {t.lab.cm}</span>
                </p>
                {solid.params.map((p, i) => (
                  <div key={p.key}>
                    <div className="mb-2 flex items-center justify-between text-[15px]">
                      <label htmlFor={`lab-${p.key}`} className="text-ink/75 dark:text-bone/75">
                        {t.lab.params[p.key as keyof typeof t.lab.params]}
                      </label>
                      <span className="font-mono font-semibold text-accent-ink tabular-nums dark:text-glow">
                        {vals[i].toFixed(1)}
                      </span>
                    </div>
                    <input
                      id={`lab-${p.key}`}
                      type="range"
                      min={p.min}
                      max={p.max}
                      step={0.1}
                      value={vals[i]}
                      onChange={(e) => {
                        const next = [...vals];
                        next[i] = parseFloat(e.target.value);
                        setVals(next);
                      }}
                      className="w-full"
                    />
                  </div>
                ))}
                <p className="rounded-md border border-line bg-paper p-4 font-mono text-xs leading-relaxed text-muted dark:border-white/15 dark:bg-black dark:text-ash">
                  {t.lab.formula.replace("{V}", fmt(V, lang as Lang)).replace("{A}", fmt(A, lang as Lang))}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
