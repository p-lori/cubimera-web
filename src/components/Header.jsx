import { forwardRef } from "react";
import { Btn, WRAP } from "./ui";

const NAV = [["#testlabor", "Testlabor"], ["#fizika", "Fizika"], ["#meres", "Mérés"], ["#tanulas", "Tanulás"], ["#ar", "Ár"]];

export const Logo = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="w-[30px] h-[30px]">
    <path d="M16 3 28 10v12L16 29 4 22V10Z" fill="none" stroke="#f3f6ff" strokeWidth="2" strokeLinejoin="round" />
    <path d="M4 10l12 7 12-7M16 17v12" fill="none" stroke="#f3f6ff" strokeWidth="2" strokeLinejoin="round" />
    <path d="M16 3v14M4 22l12-5 12 5" fill="none" stroke="#8f959e" strokeWidth="1.2" strokeDasharray="2 2" />
  </svg>
);

const Sun = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 13A8 8 0 1 1 11 4a6.5 6.5 0 0 0 9 9z" />
  </svg>
);

/* sötét pirulán ül, ezért inline színekkel (a világos mód felülírásai nem érik el) */
const ThemeToggle = ({ theme, onToggle, disabled }) => (
  <button
    onClick={onToggle}
    disabled={disabled}
    aria-label={theme === "dark" ? "Világos mód bekapcsolása" : "Sötét mód bekapcsolása"}
    title={theme === "dark" ? "Világos mód" : "Sötét mód"}
    style={{ border: "1px solid rgba(255,255,255,.25)", background: "rgba(255,255,255,.08)" }}
    className="w-[38px] h-[38px] flex-none grid place-items-center rounded-full text-white cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-default disabled:hover:scale-100"
  >
    <span key={theme} className="flip-icon">{theme === "dark" ? <Moon /> : <Sun />}</span>
  </button>
);

const Header = forwardRef(function Header({ theme, onToggle, disabled }, ref) {
  return (
    <header ref={ref} className="fixed top-0 inset-x-0 z-50">
      <div className={`${WRAP} flex items-center justify-between h-[72px]`}>
        <div className="flex items-center justify-between gap-[16px] flex-1 bg-black/70 backdrop-blur-xl border border-white/10 rounded-full pl-[18px] pr-[10px] py-[8px] shadow-[0_18px_50px_-16px_rgba(0,0,0,0.8)]">
          <a className="flex items-center gap-[10px] font-extrabold text-[20px] tracking-[-0.02em] no-underline text-white" href="#">
            <Logo />
            Cubimera
          </a>
          <nav className="flex gap-[4px] tab:hidden">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="no-underline text-[14px] font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-full px-[14px] py-[8px] transition-colors">{label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-[8px]">
            <ThemeToggle theme={theme} onToggle={onToggle} disabled={disabled} />
            <Btn size="small" href="#letoltes">Kipróbálom</Btn>
          </div>
        </div>
      </div>
    </header>
  );
});
export default Header;
