import { useEffect, useRef, useState } from "react";

/* class strings shared by several components */
export const WRAP = "max-w-[1200px] mx-auto px-[24px] phone:px-[16px]";
export const BORDER = "border-[1.5px] border-ink";
export const MONO = "font-mono";

// drafting-sheet corner marks + the small figure label above a panel
export const FIG = "relative before:content-[''] before:absolute before:w-[14px] before:h-[14px] before:pointer-events-none before:-top-[9px] before:-left-[9px] before:border-t-[1.5px] before:border-l-[1.5px] before:border-ink after:content-[''] after:absolute after:w-[14px] after:h-[14px] after:pointer-events-none after:-bottom-[9px] after:-right-[9px] after:border-b-[1.5px] after:border-r-[1.5px] after:border-ink";
export const FigLabel = ({ children }) => (
  <span className="absolute -top-[26px] right-0 font-mono text-[11px] tracking-[.06em] text-ink-2">{children}</span>
);

/* buttons */
const BTN_BASE = "inline-flex items-center gap-[10px] font-mono font-semibold uppercase tracking-[0.04em] border-[1.5px] border-ink no-underline cursor-pointer transition-[translate,box-shadow] duration-150 ease-[ease] focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-[5px]";
const BTN_SOLID = "bg-ink text-paper hover:-translate-x-[2px] hover:-translate-y-[2px]";
const BTN_SIZE = {
  normal: "text-[14px] py-[14px] px-[20px] shadow-[4px_4px_0_var(--color-blue)] hover:shadow-[6px_6px_0_var(--color-blue)]",
  big: "text-[17px] py-[20px] px-[28px] shadow-[4px_4px_0_var(--color-blue)] hover:shadow-[6px_6px_0_var(--color-blue)]",
  small: "text-[12px] py-[9px] px-[14px] shadow-[3px_3px_0_var(--color-blue)] phone:inline-flex phone:py-[8px] phone:px-[10px] phone:text-[11px]",
};
export function Btn({ ghost = false, size = "normal", className = "", ...rest }) {
  const look = ghost
    ? "text-[14px] py-[14px] px-[20px] bg-transparent text-ink hover:bg-ink hover:text-paper"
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
    <section id={id} className="py-[74px] tab:py-[64px] border-b-[1.5px] border-ink">
      <div className={WRAP}>{children}</div>
    </section>
  );
}
export function SecHead({ num, label, title, wide = false, children }) {
  return (
    <Reveal className={`grid gap-[32px] mb-[44px] items-start tab:grid-cols-1 tab:gap-[14px] ${wide ? "grid-cols-1" : "grid-cols-[220px_1fr]"}`}>
      <div className={`font-mono text-[13px] uppercase tracking-[0.06em] pt-[12px] border-t-[1.5px] border-ink ${wide ? "max-w-[220px]" : ""}`}>
        <b className="text-[34px] block tracking-[-0.02em] font-sans font-extrabold">{num}</b>{label}
      </div>
      <div>
        <h2 className={`tracking-[-0.035em] mt-0 mx-0 mb-[16px] font-extrabold ${wide ? "text-[length:clamp(64px,10vw,156px)] leading-[.86]" : "text-[length:clamp(36px,5vw,66px)] leading-[0.96]"}`}>{title}</h2>
        <p className="text-[20px] text-ink-2 max-w-[680px] m-0">{children}</p>
      </div>
    </Reveal>
  );
}
// the serif italic part of a heading
export const Em = ({ children }) => <em className="font-serif font-normal tracking-[-0.02em]">{children}</em>;

/* labels in the corners of a drawing */
const CORNER_POS = { tl: "top-[10px] left-[12px]", tr: "top-[10px] right-[12px] text-right", bl: "bottom-[10px] left-[12px]", br: "bottom-[10px] right-[12px] text-right" };
export const CORNER = "absolute font-mono text-[11px] text-muted tracking-[0.04em] pointer-events-none [&_b]:text-ink [&_b]:font-semibold";
export const Corner = ({ at, className = "", children, ...rest }) => (
  <div className={`${CORNER} ${CORNER_POS[at]} ${className}`} {...rest}>{children}</div>
);
export const CropMarks = () => (
  <>
    <span className="absolute w-[14px] h-[14px] -top-[8px] -left-[8px] border-t-[1.5px] border-l-[1.5px] border-ink" />
    <span className="absolute w-[14px] h-[14px] -top-[8px] -right-[8px] border-t-[1.5px] border-r-[1.5px] border-ink" />
    <span className="absolute w-[14px] h-[14px] -bottom-[8px] -left-[8px] border-b-[1.5px] border-l-[1.5px] border-ink" />
    <span className="absolute w-[14px] h-[14px] -bottom-[8px] -right-[8px] border-b-[1.5px] border-r-[1.5px] border-ink" />
  </>
);

/* slider with a square (rotated) thumb */
export const RANGE = "appearance-none w-full h-[2px] bg-ink outline-none focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-[5px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:h-[18px] [&::-webkit-slider-thumb]:bg-paper [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-ink [&::-webkit-slider-thumb]:rounded-none [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:[transform:rotate(45deg)] [&::-moz-range-thumb]:w-[16px] [&::-moz-range-thumb]:h-[16px] [&::-moz-range-thumb]:bg-paper [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-ink [&::-moz-range-thumb]:rounded-none [&::-moz-range-thumb]:cursor-pointer";

// one parameter row: symbol · slider · value
export function Ctrl({ symbol, title, value, out, onChange, small = false, ...input }) {
  return (
    <div className={`grid items-center gap-[10px] ${small ? "grid-cols-[34px_1fr_82px]" : "grid-cols-[26px_1fr_74px]"}`}>
      <label title={title} className={`font-serif italic ${small ? "text-[19px]" : "text-[22px]"}`}>{symbol}</label>
      <input type="range" className={RANGE} value={value} onChange={e => onChange(+e.target.value)} {...input} />
      <output className="font-mono text-[14px] text-right">{out}</output>
    </div>
  );
}

/* the green "checked" seal */
export const Seal = ({ className = "w-[36px] h-[36px]" }) => (
  <span className={`flex-none rounded-full bg-green text-white grid place-items-center font-bold ${className}`}>✓</span>
);
