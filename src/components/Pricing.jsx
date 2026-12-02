import { Section, Reveal, FIG, FigLabel, BORDER } from "./ui";

/* the two plans */
const PLANS = [
  { name: "Ingyenes", price: "0 Ft", items: ["Minden test, síkidom, függvény és fizikai animáció", "Napi 10 kérdés Cubitól, napi 3 mérés és 3 feladatfotó", "A tanulási ösvény összes leckéje"] },
  { name: "Cubimera Pro", price: "1290 Ft", per: "/ hónap", pro: true, items: ["Korlátlan AI-tanár és feladatfotó", "Korlátlan LiDAR-mérés és 3D szkennelés", "Érettségi kihívások korlátlanul, részletes megoldással", "Tanári mód az órai kivetítéshez"] },
];

// cell borders: two plans side by side on desktop, stacked on tablets
function cellBorders(first) {
  return `p-[22px] border-ink border-b-0 ${first ? "border-r-[1.5px] tab:border-r-0 tab:border-b-[1.5px]" : "border-r-0"}`;
}

export default function Pricing() {
  return (
    <Section id="ar">
      <Reveal className={`grid grid-cols-2 tab:grid-cols-1 ${BORDER} bg-card ${FIG}`}>
        <FigLabel>RAJZLAP · SZÖVEGMEZŐ</FigLabel>
        {PLANS.map((p, i) => (
          <div key={p.name} className={`${cellBorders(i === 0)} ${p.pro ? "[background:repeating-linear-gradient(135deg,rgba(10,108,255,.07)_0_2px,transparent_2px_10px),var(--color-card)] shadow-[inset_0_0_0_3px_var(--color-blue)]" : ""}`}>
            <h3 className="mt-0 mx-0 mb-[6px] text-[24px]">{p.name}</h3>
            <div className="text-[56px] font-extrabold tracking-[-.04em] leading-none mb-[14px]">
              {p.price}{p.per && <> <small className="font-mono text-[15px] font-normal tracking-normal">{p.per}</small></>}
            </div>
            <ul className="m-0 p-0 list-none grid gap-[7px]">
              {p.items.map(it => (
                <li key={it} className="pl-[22px] relative">
                  <span className={`absolute left-0 font-mono font-semibold ${p.pro ? "text-orange" : "text-blue"}`}>+</span>{it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
