import { forwardRef } from "react";
import { Btn, WRAP } from "./ui";

const NAV = [["#testlabor", "Testlabor"], ["#fizika", "Fizika"], ["#meres", "Mérés"], ["#tanulas", "Tanulás"], ["#ar", "Ár"]];

export const Logo = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="w-[30px] h-[30px]">
    <path d="M16 3 28 10v12L16 29 4 22V10Z" fill="none" stroke="#111" strokeWidth="2" strokeLinejoin="round" />
    <path d="M4 10l12 7 12-7M16 17v12" fill="none" stroke="#111" strokeWidth="2" strokeLinejoin="round" />
    <path d="M16 3v14M4 22l12-5 12 5" fill="none" stroke="#0a6cff" strokeWidth="1.2" strokeDasharray="2 2" />
  </svg>
);

const Header = forwardRef(function Header(_, ref) {
  return (
    <header ref={ref} className="sticky top-0 z-50 bg-[rgba(242,240,233,0.86)] backdrop-blur-[10px] border-b-[1.5px] border-ink">
      <div className={`${WRAP} flex items-center justify-between h-[58px]`}>
        <a className="flex items-center gap-[10px] font-extrabold text-[22px] tracking-[-0.02em] no-underline" href="#">
          <Logo />
          Cubimera
        </a>
        <nav className="flex gap-[26px] font-mono text-[13px] uppercase tracking-[0.04em] tab:hidden">
          {NAV.map(([href, label]) => <a key={href} href={href} className="no-underline hover:text-blue">{label}</a>)}
        </nav>
        <Btn size="small" href="#letoltes">Kipróbálom</Btn>
      </div>
    </header>
  );
});
export default Header;
