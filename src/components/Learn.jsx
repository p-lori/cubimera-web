import { Section, SecHead, Reveal, BORDER, Seal } from "./ui";

const UNITS = [
  { n: "✓", done: true, t: "Hasábok", s: "kocka · téglatest · szabályos hasáb" },
  { n: "2", t: "Gúla és kúp", s: "alkotó · oldallap magassága · térfogat" },
  { n: "3", t: "Csonkagúla, csonkakúp", s: "két alaplap, egy képlet" },
  { n: "4", t: "Hidrosztatika", s: "nyomás · Arkhimédész törvénye" },
];

const BOX = `${BORDER} bg-card p-[26px] relative`;
const BoxTitle = ({ children }) => <h3 className="text-[28px] tracking-[-0.025em] mt-0 mx-0 mb-[8px]">{children}</h3>;
const BoxText = ({ children }) => <p className="text-ink-2 mt-0 mx-0 mb-[18px]">{children}</p>;
const MSG = "py-[12px] px-[14px] border-[1.5px] border-ink max-w-[88%]";
const Eq = ({ children }) => <span className="font-serif italic text-[19px] block my-[4px] mx-0">{children}</span>;

/* 05: the learning path and Cubi, the AI teacher */
export default function Learn() {
  return (
    <Section id="tanulas">
      <SecHead num="05" label="Tanulás" title={"Napi tíz perc. Az érettségin ez lesz a különbség."}>
        Rövid leckék az érettségi témaköreiből, minden alkalommal új adatokkal. A megoldást behelyettesítve és ábrával kapod. Ha elakadsz, Cubi elmagyarázza.
      </SecHead>
      <div className="grid grid-cols-2 tab:grid-cols-1 gap-[28px]">
        <Reveal className={BOX}>
          <BoxTitle>Az ösvény</BoxTitle>
          <BoxText>24 egység, 72 lecke. Minden egység végén egy érettségi kihívás, többlépéses feladattal.</BoxText>
          <div className="grid gap-[10px]">
            {UNITS.map(u => (
              <div key={u.t} className={`grid grid-cols-[44px_1fr_auto] gap-[12px] items-center py-[10px] px-[12px] ${BORDER} bg-paper`}>
                <span className={`w-[44px] h-[44px] grid place-items-center font-mono font-semibold border-[1.5px] ${u.done ? "bg-blue text-white border-blue" : "text-ink border-ink"}`}>{u.n}</span>
                <div>
                  <div className="font-semibold">{u.t}</div>
                  <div className="font-mono text-[11px] text-muted uppercase">{u.s}</div>
                </div>
                <span className="font-mono text-[11px] border-[1.5px] border-ink py-[2px] px-[6px]">KÖZÉP</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className={BOX}>
          <BoxTitle>Cubi, az AI-tanár</BoxTitle>
          <BoxText>Tegezve, lépésről lépésre magyaráz. A számokat nem ő találja ki, hanem a motortól kéri el.</BoxText>
          <div className="grid gap-[12px] text-[16px]">
            <div className={`${MSG} justify-self-end bg-ink text-paper`}>Egy henger térfogata 1 liter, magassága 20 cm. Mekkora a sugara?</div>
            <div className={`${MSG} bg-paper`}>
              <span className="font-mono text-[11px] uppercase text-muted block mb-[4px]">Cubi</span>
              Előbb váltsunk: 1{" "}l = 1000{" "}cm³. Utána fejezzük ki r-t a térfogatból:
              <Eq>V = r²·π·m → r = √(V / (π·m))</Eq>
              <Eq>r = √(1000 / (π·20)) ≈ 3,99 cm</Eq>
              Megmutatom 3D-ben is, forgasd meg nyugodtan.
            </div>
            <div className="flex gap-[10px] items-center border-[1.5px] border-green text-green py-[10px] px-[12px] font-mono text-[13px] bg-[rgba(19,138,74,0.06)]">
              <Seal className="w-[28px] h-[28px] text-[14px]" />Ellenőrizve a Cubimera-motorral · r = 3,9894 cm
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
