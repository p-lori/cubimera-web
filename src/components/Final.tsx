import { Eyebrow } from "./Nav";
import { useLang } from "../lib/i18n";
import { Reveal } from "../lib/reveal";
import { CONTACT_EMAIL, SignupForm } from "./Signup";

export function Final() {
  const { t } = useLang();
  return (
    <>
      <section
        id="feliratkozas"
        aria-labelledby="feliratkozas-cim"
        className="scroll-mt-20 border-t border-line dark:border-white/15"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <Eyebrow index="07" label={t.final.eyebrow} tag={t.final.tag} />
          <Reveal>
            <h2
              id="feliratkozas-cim"
              className="max-w-[16ch] text-3xl font-bold tracking-tight text-balance md:text-5xl md:leading-[1.05]"
            >
              {t.final.title}
            </h2>
          </Reveal>
          <Reveal>
            <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-ink/75 md:text-lg dark:text-bone/75">
              {t.final.text}
            </p>
          </Reveal>
          <Reveal>
            <div className="mt-7">
              <SignupForm />
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-line dark:border-white/15">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-[14px] md:grid-cols-3 md:items-start">
          <p className="font-bold tracking-tight">Cubimera © 2026</p>
          <p className="leading-relaxed text-muted dark:text-ash">
            {t.final.privacy}
          </p>
          <p className="md:text-right">
            {t.final.contact}{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-accent-ink underline underline-offset-4 hover:no-underline dark:text-glow"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
