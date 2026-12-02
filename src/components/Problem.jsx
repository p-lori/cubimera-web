import { useEffect, useRef, useState } from "react";
import { Section, SecHead, FIG, FigLabel, BORDER, Seal, useReveal, revealClass } from "./ui";

const TAG = "font-mono text-[12px] uppercase tracking-[0.06em] inline-block px-[8px] py-[3px] border-[1.5px] border-current mb-[18px]";
const WORK = "font-serif italic text-[23px] leading-[1.65]";

/* 01: a chatbot's wrong line that the reader has to catch */
export default function Problem() {
  const [revealRef, shown] = useReveal();
  const boxRef = useRef(null);
  const [caught, setCaught] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    let timer;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { timer = setTimeout(() => setCaught(true), 6000); io.disconnect(); } }), { threshold: 0.6 });
    io.observe(boxRef.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);

  const catchIt = () => setCaught(true);
  const after = `transition-opacity duration-[.4s] ease-[ease] ${caught ? "opacity-100" : "opacity-0 phone:hidden"}`;

  return (
    <Section id="miert">
      <SecHead num="01" label="A probléma" title={"A chatbot magabiztos. Néha rossz is."}>
        Ha még nem érted az anyagot, nem veszed észre, amikor az AI rossz képletet használ. A Cubimerában az AI csak magyaráz, a számokat egy külön matematikai motor számolja. Ha hiányzik egy adat, a motor megmondja, melyik.
      </SecHead>
      <div
        ref={el => { revealRef.current = el; boxRef.current = el; }}
        className={`grid grid-cols-2 tab:grid-cols-1 gap-0 ${BORDER} bg-card ${revealClass(shown)} ${FIG}`}
      >
        <FigLabel>ÁBRA 01 · HIBAKERESÉS</FigLabel>
        <div className="p-[30px] relative min-h-[260px] phone:min-h-0">
          <span className={`${TAG} text-orange`}>Ilyet egy chatbot is elkövethet</span>
          <div className={WORK}>
            <span className="block">Négyzet alapú gúla, a = 6 cm, m = 8 cm.</span>
            <span
              className={`block ${caught
                ? "cursor-default line-through decoration-orange decoration-[2.5px] text-muted"
                : "cursor-pointer [border-bottom:2px_dashed_var(--color-orange)] hover:bg-[rgba(194,61,12,.08)]"}`}
              role="button" tabIndex={0} aria-label="Hibás sor: kattints rá, ha észrevetted"
              onClick={catchIt}
              onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); catchIt(); } }}
            >V = a² · m = 36 · 8 = 288 cm³</span>
            <span className={`font-mono not-italic text-[13px] text-orange block mt-[6px] transition-opacity duration-[.4s] ease-[ease] ${caught ? "opacity-100" : "opacity-0"}`}>↳ lemaradt a /3, háromszor akkora lett a térfogat.</span>
            {!caught && <div className="font-mono text-[12px] text-orange mt-[10px]">Kattints a hibás sorra. Észrevetted?</div>}
          </div>
        </div>
        <div className="p-[30px] relative min-h-[260px] phone:min-h-0 border-l-[1.5px] border-ink tab:border-l-0 tab:border-t-[1.5px]">
          <span className={`${TAG} text-green`}>Cubimera</span>
          <div
            aria-hidden="true"
            className={`absolute top-[70px] right-[30px] bottom-[30px] left-[30px] border-[1.5px] border-dashed border-grid-strong grid place-items-center font-mono text-[54px] text-muted transition-opacity duration-300 ease-[ease] pointer-events-none phone:static phone:h-[90px] phone:mt-[4px] ${caught ? "opacity-0 phone:hidden" : ""}`}
          >?</div>
          <div className={`${WORK} ${after}`}>
            <span className="block">V = T · m / 3 = 6² · 8 / 3</span>
            <span className="block">V = 96 cm³</span>
          </div>
          <div className={`mt-[18px] flex gap-[12px] items-center [border-top:1.5px_dashed_var(--color-grid-strong)] pt-[16px] font-mono text-[13px] ${after}`}>
            <Seal /><span>A Cubimera-motor számolta ki, képletből. Az AI csak a magyarázatot írja.</span>
          </div>
          <div
            className={`inline-grid place-items-center border-[3px] border-green text-green rounded-full font-mono font-semibold text-center absolute right-[22px] top-[18px] leading-[1.25] w-[104px] h-[104px] text-[11px] [transition:scale_.35s_cubic-bezier(.2,1.6,.4,1),opacity_.2s] rotate-[-12deg] phone:static phone:mt-[14px] ${caught ? "scale-100 opacity-90 phone:grid" : "scale-[1.6] opacity-0 phone:hidden"}`}
          >CUBIMERA<br />MOTOR<br />✓ 96 cm³</div>
        </div>
      </div>
    </Section>
  );
}
