import { Btn, Em, WRAP } from "./ui";

export default function Footer() {
  return (
    <footer id="letoltes" className="pt-[70px] pb-[40px]">
      <div className={WRAP}>
        <div className="grid grid-cols-[1.3fr_1fr] tab:grid-cols-1 gap-[28px] items-end">
          <h2 className="text-[length:clamp(44px,7vw,96px)] leading-[0.96] tracking-[-0.035em] mt-0 mx-0 mb-[16px] font-extrabold">Legyél az első<br /><Em>tesztelők</Em> között.</h2>
          <div>
            <p style={{ color: "var(--color-ink-2)", fontSize: 19, margin: "0 0 20px" }}>A Cubimera most zárt tesztben fut (TestFlight). Tanár vagy diák vagy, és kipróbálnád az iskolában? Írj, és küldünk meghívót.</p>
            <Btn size="big" href="mailto:lorika.palotai08@gmail.com?subject=Cubimera%20tesztel%C5%91">Meghívót kérek →</Btn>
          </div>
        </div>
        <div className="mt-[56px] pt-[18px] border-t-[1.5px] border-ink flex justify-between gap-[20px] flex-wrap font-mono text-[12px] text-ink-2">
          <span>© 2026 Cubimera · cubimera.hu</span>
          <span>Készítette: Palotai Lóránt · Siófoki SZC Mathiász János Technikum, Gimnázium és Kollégium, Balatonboglár</span>
        </div>
      </div>
    </footer>
  );
}
