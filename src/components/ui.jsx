import { useEffect, useRef, useState } from "react";

/* class strings shared by several components – "éjszakai labor" kiadás:
   vékony üvegkeretek, lekerekített kártyák, gradiens akcentusok */

/* a .border-ink színt a global CSS halványítja – itt már vékony keret jár */
export const WRAP = "max-w-[1200px] mx-auto px-[24px] phone:px-[16px]";
export const BORDER = "border border-white/10 rounded-[28px]";
export const MONO = "font-mono";

// kártya-fejléc: lebegő üveg-pill, gradiens pöttyel – a régi sarokjelek helyett
export const FIG = "";
export const FigLabel = ({ children }) => (
  <span className="absolute -top-[15px] left-[24px] z-10 inline-flex items-center gap-[8px] font-mono text-[11px] tracking-[0.08em] uppercase text-white/85 bg-black/90 backdrop-blur-md border border-white/15 rounded-full pl-[10px] pr-[14px] py-[6px] shadow-lg shadow-black/40">
    <span className="w-[8px] h-[8px] rounded-full bg-[#ff6b2c]" aria-hidden="true" />
    {children}
  </span>
);

/* buttons: gradiens primary, üveg ghost */
const BTN_BASE = "inline-flex items-center gap-[10px] font-sans font-semibold tracking-[-0.01em] rounded-full no-underline cursor-pointer transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[4px] hover:-translate-y-[2px] active:translate-y-0";
const BTN_SOLID = "text-black bg-[#f2f5fa] shadow-[0_10px_28px_-12px_rgba(0,0,0,0.9)] hover:bg-white";
const BTN_SIZE = {
  normal: "text-[15px] py-[14px] px-[24px]",
  big: "text-[17px] py-[18px] px-[32px]",
  small: "text-[13px] py-[9px] px-[18px]",
};
export function Btn({ ghost = false, size = "normal", className = "", ...rest }) {
  const look = ghost
    ? "text-[15px] py-[14px] px-[20px] bg-white/[0.06] text-ink border border-white/15 backdrop-blur-md hover:bg-white/[0.12]"
    : `${BTN_SOLID} ${BTN_SIZE[size]}`;
  return <a className={`${BTN_BASE} ${look} ${className}`} {...rest} />;
}

/* fades a block in the first time it scrolls into view */
export function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown];
}
export const revealClass = shown =>
  `transition-[opacity,translate] duration-700 ease-[ease] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-none ${shown ? "opacity-100 translate-none" : "opacity-0 translate-y-[18px]"}`;

export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const [ref, shown] = useReveal();
  return <Tag ref={ref} className={`${revealClass(shown)} ${className}`} {...rest}>{children}</Tag>;
}

/* numbered section with its heading block */
export function Section({ id, children }) {
  return (
    <section id={id} className="py-[84px] tab:py-[64px] border-b border-white/10">
      <div className={WRAP}>{children}</div>
    </section>
  );
}
export function SecHead({ num, label, title, wide = false, children }) {
  return (
    <Reveal className={`grid gap-[32px] mb-[48px] items-start tab:grid-cols-1 tab:gap-[14px] ${wide ? "grid-cols-1" : "grid-cols-[220px_1fr]"}`}>
      <div className={`pt-[6px] ${wide ? "max-w-[220px]" : ""}`}>
        <span className="inline-flex items-center gap-[10px] font-mono text-[13px] tracking-[0.08em] uppercase text-ink-2 bg-white/[0.06] border border-white/15 rounded-full px-[14px] py-[7px] backdrop-blur-md">
          <b className="font-sans font-extrabold text-[15px] tracking-normal text-[#ff6b2c]">{num}</b>
          {label}
        </span>
      </div>
      <div>
        <h2 className={`tracking-[-0.035em] mt-0 mx-0 mb-[16px] font-extrabold text-ink ${wide ? "text-[length:clamp(64px,10vw,156px)] leading-[.86]" : "text-[length:clamp(36px,5vw,66px)] leading-[0.96]"}`}>{title}</h2>
        <p className="text-[20px] text-ink-2 max-w-[680px] m-0">{children}</p>
      </div>
    </Reveal>
  );
}
// vaskos sans kiemelés a címekben (nem serif, hogy ne hajazzon a Claude-betűre)
export const Em = ({ children }) => (
  <em className="font-sans font-extrabold italic tracking-[-0.03em] text-[#ff8a4d]">{children}</em>
);

/* lebegő üvegcímkék a 3D-nézetek sarkában */
const CORNER_POS = { tl: "top-[12px] left-[12px]", tr: "top-[12px] right-[12px] text-right", bl: "bottom-[12px] left-[12px]", br: "bottom-[12px] right-[12px] text-right" };
export const CORNER = "absolute z-10 font-mono text-[11px] tracking-[0.05em] px-[10px] py-[5px] rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white/85 pointer-events-none [&_b]:text-white [&_b]:font-semibold";
export const Corner = ({ at, className = "", children, ...rest }) => (
  <div className={`${CORNER} ${CORNER_POS[at]} ${className}`} {...rest}>{children}</div>
);
export const CropMarks = () => null;

/* slider: vékony sáv, világító kör-fogantyúval */
export const RANGE = "appearance-none w-full h-[6px] rounded-full bg-white/15 outline-none cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[5px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-[20px] [&::-webkit-slider-thumb]:h-[20px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-none [&::-webkit-slider-thumb]:shadow-[0_0_0_5px_rgba(255,255,255,0.16),0_2px_10px_rgba(0,0,0,0.6)] [&::-webkit-slider-thumb]:cursor-grab [&::-moz-range-thumb]:w-[20px] [&::-moz-range-thumb]:h-[20px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:shadow-[0_0_0_5px_rgba(255,255,255,0.16)] [&::-moz-range-thumb]:cursor-grab";

// one parameter row: symbol · slider · value (square: szögletes dobozok a csúszka mellett)
export function Ctrl({ symbol, title, value, out, onChange, small = false, square = false, ...input }) {
  const box = square ? "rounded-none" : "rounded-full";
  return (
    <div className={`grid items-center gap-[12px] ${small ? "grid-cols-[40px_1fr_86px]" : "grid-cols-[32px_1fr_78px]"}`}>
      <label title={title} className={`font-serif italic text-center text-[20px] text-ink bg-white/[0.06] border border-white/10 ${box} w-[40px] h-[40px] grid place-items-center`}>{symbol}</label>
      <input type="range" className={RANGE} value={value} onChange={e => onChange(+e.target.value)} {...input} />
      <output className={`font-mono text-[13px] text-right text-ink bg-white/[0.06] border border-white/10 ${box} px-[10px] py-[5px]`}>{out}</output>
    </div>
  );
}

/* the green "checked" seal */
export const Seal = ({ className = "w-[36px] h-[36px]" }) => (
  <span className={`flex-none rounded-full bg-[#34d399] text-[#04120c] grid place-items-center font-bold ${className}`}>✓</span>
);
