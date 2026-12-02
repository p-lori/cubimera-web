import { useEffect, useRef, useState } from "react";
import { WRAP } from "./ui";

/* hand-drawn solids under the hero; the dashed blue lines are the hidden edges */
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
    <div ref={ref} className="border-b-[1.5px] border-ink bg-card" aria-label="Válassz testet a fenti ábrához">
      <div className={`${WRAP} grid grid-cols-6 narrow:grid-cols-3`}>
        {SOLIDS.map((s, i) => {
          const sel = s.k === selected;
          const edges = [
            i === 5 ? "border-r-[1.5px]" : "",
            i === 2 ? "narrow:border-r-[1.5px]" : "",
            i >= 3 ? "narrow:border-t-[1.5px]" : "",
          ].join(" ");
          return (
            <button
              key={s.k}
              onClick={() => onPick(s.k)}
              className={`group m-0 text-inherit [font:inherit] [text-align:inherit] [letter-spacing:inherit] cursor-pointer grid justify-items-center gap-[2px] pt-[18px] px-[6px] pb-[16px] border-0 border-l-[1.5px] border-ink ${edges} outline-none focus-visible:outline-2 focus-visible:outline-blue focus-visible:-outline-offset-4 ${sel ? "bg-[rgba(10,108,255,.07)] shadow-[inset_0_-3px_0_var(--color-blue)]" : "bg-transparent hover:bg-paper-2"}`}
            >
              <svg viewBox="0 0 100 90" className="w-[92px] h-[82px] overflow-visible">
                <path d={s.hid} className={`${PATH} stroke-blue stroke-[1.4] [stroke-dasharray:4_4] transition-opacity duration-[.4s] delay-[.9s] ease-[ease] ${drawn ? "opacity-100" : "opacity-0"}`} />
                <path
                  d={s.d}
                  pathLength="100"
                  className={`${PATH} [stroke-dasharray:100] [stroke-dashoffset:100] motion-reduce:[stroke-dashoffset:0] motion-reduce:animate-none ${sel ? "stroke-blue" : "stroke-ink group-hover:stroke-blue"} ${drawn ? "animate-pen" : ""}`}
                  style={drawn ? { animationDelay: `${i * 0.12}s` } : undefined}
                />
              </svg>
              <b className={`text-[15px] tracking-[-.01em] ${sel ? "text-blue" : ""}`}>{s.name}</b>
              <i className="font-serif text-[16px] text-ink-2">{s.f}</i>
            </button>
          );
        })}
      </div>
    </div>
  );
}
