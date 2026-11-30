import { IPhone, ResultScreen } from "./Phone";
import { useLang } from "../lib/i18n";
import { Reveal } from "../lib/reveal";
import { SignupForm } from "./Signup";

export function Hero() {
  const { t } = useLang();
  return (
    <section className="blueprint relative overflow-hidden" aria-labelledby="hero-cim">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 md:grid-cols-12 md:gap-6 md:pt-20 md:pb-24">
        <div className="md:col-span-7">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent-ink uppercase dark:text-glow">
              {t.hero.eyebrow}
            </p>
          </Reveal>
          <Reveal>
            <h1
              id="hero-cim"
              className="mt-4 max-w-[12ch] text-[44px] leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl md:text-[76px]"
            >
              {t.hero.title}
            </h1>
          </Reveal>
          <Reveal>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink/75 md:text-lg dark:text-bone/75">
              {t.hero.sub}
            </p>
          </Reveal>
          <Reveal>
            <div className="mt-7">
              <SignupForm compact />
            </div>
          </Reveal>
          <Reveal>
            <p className="mt-4 font-mono text-[13px] text-muted dark:text-ash">
              {t.hero.micro}
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <Reveal className="mx-auto max-w-[300px] md:ml-auto md:max-w-[320px]">
            <figure>
              <IPhone>
                <ResultScreen />
              </IPhone>
              <figcaption className="mt-4 border-l-2 border-accent pl-3 font-mono text-[13px] leading-relaxed text-muted dark:border-glow dark:text-ash">
                {t.hero.fig1}
                <br />
                {t.hero.figAnswer}{" "}
                <strong className="text-accent-ink dark:text-glow">{t.hero.figValue}</strong>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
