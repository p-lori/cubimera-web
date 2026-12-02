import { useEffect, useRef, useState } from "react";
import { WRAP } from "./ui";

/* kézzel rajzolt testek a hero alatt; a szaggatott kék vonalak a takart élek */
const SOLIDS = [
  { k: "kocka", name: "Kocka", f: "V = a³", hid: "M30 75 L45 63 L45 28 M45 63 L75 63", d: "M30 40 L60 40 L60 75 L30 75 Z M30 40 L45 28 L75 28 L60 40 M60 75 L75 63 L75 28" },
  { k: "teglatest", name: "Téglatest", f: "V = a·b·c", hid: "M14 70 L30 58 L30 34 M30 58 L84 58", d: "M14 46 L68 46 L68 70 L14 70 Z M14 46 L30 34 L84 34 L68 46 M68 70 L84 58 L84 34" },
  { k: "gula", name: "Gúla", f: "V = T·m / 3", hid: "M20 75 L40 60 L80 60 M40 60 L50 16", d: "M20 75 L60 75 L80 60 M20 75 L50 16 L60 75 M50 16 L80 60" },
  { k: "henger", name: "Henger", f: "V = r²π·m", hid: "M28 72 A22 7 0 0 1 72 72", d: "M28 22 A22 7 0 0 0 72 22 A22 7 0 0 0 28 22 Z M28 22 L28 72 M72 22 L72 72 M28 72 A22 7 0 0 0 72 72" },
  { k: "kup", name: "Kúp", f: "V = r²π·m / 3", hid: "M28 74 A22 7 0 0 1 72 74", d: "M28 74 L50 14 L72 74 M28 74 A22 7 0 0 0 72 74" },
  { k: "gomb", name: "Gömb", f: "V = 4r³π / 3", hid: "M22 46 A28 8 0 0 1 78 46", d: "M50 18 A28 28 0 1 0 50.01 18 Z M22 46 A28 8 0 0 0 78 46" },
];

const PATH = "fill-none stroke-2 [stroke-linejoin:round] [stroke-linecap:round]";

export default function Strip({ selected, onPick }) {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);   // pen animation runs once, when the strip comes into view
  useEffect(() => {
    if (!("IntersectionObserver" in window)) { setDrawn(true); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setDrawn(true); io.disconnect(); } }), { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="border-b border-white/10" aria-label="Válassz testet a fenti ábrához">
      <div className={`${WRAP} flex gap-[12px] overflow-x-auto py-[20px] narrow:grid narrow:grid-cols-3 narrow:overflow-visible`}>
        {SOLIDS.map((s, i) => {
          const sel = s.k === selected;
          return (
            <button
              key={s.k}
              onClick={() => onPick(s.k)}
              aria-pressed={sel}
              className={`group m-0 shrink-0 narrow:shrink text-inherit [font:inherit] cursor-pointer flex-1 grid justify-items-center gap-[2px] rounded-[20px] px-[10px] pt-[16px] pb-[14px] border outline-none transition-all duration-200 hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-white ${sel
                ? "strip-sel border-transparent bg-[#ececee] shadow-[0_18px_44px_-18px_rgba(0,0,0,0.9)]"
                : "border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/20"}`}
            >
              <svg viewBox="0 0 100 90" className="w-[84px] h-[74px] overflow-visible">
                <path d={s.hid} className={`${PATH} stroke-[#8f959e] stroke-[1.4] [stroke-dasharray:4_4] transition-opacity duration-[.4s] delay-[.9s] ease-[ease] ${drawn ? "opacity-80" : "opacity-0"}`} />
                <path
                  d={s.d}
                  pathLength="100"
                  className={`${PATH} [stroke-dasharray:100] [stroke-dashoffset:100] motion-reduce:[stroke-dashoffset:0] motion-reduce:animate-none ${sel ? "stroke-black" : "stroke-ink/85 group-hover:stroke-ink"} ${drawn ? "animate-pen" : ""}`}
                  style={drawn ? { animationDelay: `${i * 0.12}s` } : undefined}
                />
              </svg>
              <b className={`text-[15px] tracking-[-0.01em] ${sel ? "text-black" : "text-ink"}`}>{s.name}</b>
              <i className={`font-serif text-[15px] not-italic ${sel ? "text-black/60" : "text-muted"}`}>{s.f}</i>
            </button>
          );
        })}
      </div>
    </div>
  );
}
