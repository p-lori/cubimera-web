import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { useLang, type Lang } from "../lib/i18n";
import { useTheme } from "../lib/theme";

const logo = `${import.meta.env.BASE_URL}logo.png`;

function LangToggle() {
  const { lang, setLang } = useLang();
  const btn = (l: Lang, label: string) => (
    <button
      key={l}
      type="button"
      onClick={() => setLang(l)}
      aria-pressed={lang === l}
      aria-label={l === "hu" ? "Magyar nyelv" : "English language"}
      className={`rounded px-2 py-1 font-mono text-xs font-semibold transition-colors duration-150 ${
        lang === l
          ? "bg-ink text-paper dark:bg-bone dark:text-black"
          : "text-ink/55 hover:text-ink dark:text-bone/55 dark:hover:text-bone"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label="Nyelv / Language"
      className="flex items-center gap-0.5 rounded-md border border-line p-0.5 dark:border-white/15"
    >
      {btn("hu", "HU")}
      {btn("en", "EN")}
    </div>
  );
}

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { t } = useLang();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={(e) => toggle({ x: e.clientX, y: e.clientY })}
      aria-label={dark ? t.a11y.lightMode : t.a11y.darkMode}
      title={dark ? t.a11y.lightMode : t.a11y.darkMode}
      className="grid h-9 w-9 place-items-center rounded-md border border-line text-ink/70 transition-colors duration-150 hover:border-accent hover:text-accent-ink dark:border-white/15 dark:text-bone/70 dark:hover:border-glow dark:hover:text-glow"
    >
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

/* Linkenkénti fix hely mindkét nyelven a leghosszabb felirathoz méretezve —
   így a nyelvváltás nem mozgatja a sort. */
const LINK_WIDTHS = ["15ch", "6ch", "8ch", "10ch", "9ch", "5ch"];

export function Nav() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper dark:border-white/15 dark:bg-black">
      <nav
        aria-label={t.a11y.mainNav}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label={t.a11y.home}>
          <img src={logo} alt="" width="28" height="28" className="h-7 w-7 rounded-md" />
          <span className="text-[17px] font-bold tracking-tight">Cubimera</span>
        </a>

        <ul className="hidden items-center gap-4 lg:flex">
          {t.nav.links.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                style={{ minWidth: LINK_WIDTHS[i] ?? "8ch" }}
                className="block text-center text-[15px] text-ink/70 underline-offset-4 transition-colors duration-150 hover:text-ink hover:underline dark:text-bone/70 dark:hover:text-bone"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2.5 lg:flex">
          <LangToggle />
          <ThemeToggle />
          <a
            href="#feliratkozas"
            style={{ minWidth: "10.5rem" }}
            className="rounded-md bg-accent px-4 py-2.5 text-center text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-accent-ink dark:bg-glow dark:text-black dark:hover:bg-[#8cecfb]"
          >
            {t.nav.cta}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            className="grid h-9 w-9 place-items-center rounded-md border border-line text-xl leading-none dark:border-white/15"
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </nav>

      {open && (
        <nav aria-label={t.a11y.mobileNav} className="border-t border-line lg:hidden dark:border-white/15">
          <ul className="mx-auto max-w-6xl px-5 py-2">
            {t.nav.links.map((l) => (
              <li key={l.href} className="border-b border-line/60 last:border-0 dark:border-white/10">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[16px]"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <a
                href="#feliratkozas"
                onClick={() => setOpen(false)}
                className="block rounded-md bg-accent px-4 py-3 text-center text-[15px] font-semibold text-white dark:bg-glow dark:text-black"
              >
                {t.nav.cta}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Eyebrow({ index, label, tag }: { index: string; label: string; tag: string }) {
  return (
    <div className="mb-5 flex items-center gap-4">
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent-ink uppercase dark:text-glow">
        {index} — {label}
      </p>
      <span aria-hidden="true" className="h-px flex-1 bg-line dark:bg-white/15" />
      <span className="font-mono text-[11px] tracking-widest text-muted dark:text-ash">{tag}</span>
    </div>
  );
}
