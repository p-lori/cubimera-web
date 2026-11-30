import { Eyebrow } from "./Nav";
import { useLang } from "../lib/i18n";
import { Reveal } from "../lib/reveal";

export function Audience() {
  const { t } = useLang();
  return (
    <section id="kinek" aria-labelledby="kinek-cim" className="scroll-mt-20 border-t border-line dark:border-white/15">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Eyebrow index="05" label={t.audience.eyebrow} tag={t.audience.tag} />
        <Reveal>
          <h2
            id="kinek-cim"
            className="max-w-[16ch] text-3xl font-bold tracking-tight text-balance md:text-5xl md:leading-[1.05]"
          >
            {t.audience.title}
          </h2>
        </Reveal>

        <ol className="mt-10">
          {t.audience.cases.map((c, i) => (
            <li key={c.title} className="border-t border-line last:border-b dark:border-white/15">
              <Reveal>
                <div className="grid gap-1 py-6 md:grid-cols-12 md:gap-6 md:py-7">
                  <p aria-hidden="true" className="font-mono text-sm font-semibold text-accent-ink md:col-span-2 dark:text-glow">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-xl font-bold tracking-tight md:col-span-4 md:text-2xl">
                    {c.title}
                  </h3>
                  <p className="max-w-[48ch] text-[16px] leading-relaxed text-ink/75 md:col-span-6 dark:text-bone/75">
                    {c.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
