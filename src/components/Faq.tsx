import { Eyebrow } from "./Nav";
import { useLang } from "../lib/i18n";
import { Reveal } from "../lib/reveal";

export function Faq() {
  const { t } = useLang();
  return (
    <section id="gyik" aria-labelledby="gyik-cim" className="scroll-mt-20 border-t border-line dark:border-white/15">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Eyebrow index="06" label={t.faq.eyebrow} tag={t.faq.tag} />
        <Reveal>
          <h2
            id="gyik-cim"
            className="max-w-[16ch] text-3xl font-bold tracking-tight text-balance md:text-5xl md:leading-[1.05]"
          >
            {t.faq.title}
          </h2>
        </Reveal>

        <Reveal>
          <div className="mt-10 max-w-3xl">
            {t.faq.items.map((item) => (
              <details key={item.q} className="faq group">
                <summary className="flex items-center justify-between gap-6 py-5">
                  <h3 className="text-[17px] font-semibold tracking-tight md:text-lg">
                    {item.q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-md border border-line text-lg leading-none dark:border-white/15"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 text-[16px] leading-relaxed text-ink/75 dark:text-bone/75">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
