import { Eyebrow } from "./Nav";
import { IPhone, PhotoScreen, ResultScreen, ScanScreen } from "./Phone";
import { useLang } from "../lib/i18n";
import { Reveal } from "../lib/reveal";

export function HowItWorks() {
  const { t } = useLang();
  const screens = [<PhotoScreen />, <ScanScreen />, <ResultScreen />];
  return (
    <section id="hogyan" aria-labelledby="hogyan-cim" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Eyebrow index="01" label={t.how.eyebrow} tag={t.how.tag} />
        <Reveal>
          <h2
            id="hogyan-cim"
            className="max-w-[16ch] text-3xl font-bold tracking-tight text-balance md:text-5xl md:leading-[1.05]"
          >
            {t.how.title}
          </h2>
        </Reveal>

        <ol className="mt-12 space-y-14 md:mt-16 md:space-y-20">
          {t.how.steps.map((s, i) => (
            <li key={s.title}>
              <Reveal>
                <div className="grid items-center gap-8 md:grid-cols-12">
                  <div
                    className={
                      i % 2 === 1
                        ? "md:order-2 md:col-span-5 md:col-start-8"
                        : "md:col-span-5 md:col-start-1"
                    }
                  >
                    <p aria-hidden="true" className="font-mono text-sm font-semibold text-accent-ink dark:text-glow">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight md:text-[28px]">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-[42ch] text-[16px] leading-relaxed text-ink/75 dark:text-bone/75">
                      {s.text}
                    </p>
                  </div>
                  <div
                    className={
                      i % 2 === 1
                        ? "md:col-span-4 md:col-start-2"
                        : "md:col-span-4 md:col-start-8"
                    }
                  >
                    <div className="mx-auto max-w-[240px] md:max-w-[250px]">
                      <IPhone>{screens[i]}</IPhone>
                      <p className="mt-3 font-mono text-xs text-muted dark:text-ash">{s.alt}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
