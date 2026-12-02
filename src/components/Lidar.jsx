import { useEffect, useRef } from "react";
import { setupCanvas, watchVisible, mono, isLightAt, xfade } from "../lib/canvas2d";
import { Section, SecHead, Reveal } from "./ui";

const STEPS = [
  "A LiDAR 256 × 192-es mélységképeiből térbeli pontfelhő lesz.",
  "Megkeresi az asztal síkját, és leválasztja róla a tárgyat.",
  "Levenberg–Marquardt-illesztés hengerre, kúpra, téglatestre, gömbre. A legkisebb hibájú nyer.",
  "Szabálytalan tárgyaknál (hajszárító, bögre) körbejárod, és teljes 3D modell készül belőle.",
];
const READOUT = [["6,5 cm", "átmérő"], ["20,6 cm", "magasság"], ["±1 cm", "pontosság valódi mérésnél"]];

/* simulated LiDAR point cloud of a 0.5 l bottle with the fitted cylinder */
function PointCloud() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, { ctx, stop } = setupCanvas(c), vis = watchVisible(c);
    const pts = [];
    const r = 3.25, H = 20.5, body = 15;
    for (let i = 0; i < 2600; i++) {
      const hh = Math.random() * H, rad = hh < body ? r : r - (r - 1.3) * Math.min(1, (hh - body) / 3.5);
      const a = Math.random() * Math.PI * 2, n = (Math.random() - 0.5) * 0.12;
      pts.push([(rad + n) * Math.cos(a), hh, (rad + n) * Math.sin(a)]);
    }
    for (let i = 0; i < 260; i++) { const rr = Math.random() * 1.3, a = Math.random() * 7; pts.push([rr * Math.cos(a), H, rr * Math.sin(a)]); }
    let yaw = 0, last = performance.now(), sweep = 0, raf;
    (function loop(now) {
      const dt = Math.min((now - last) / 1000, 0.05); last = now; yaw += dt * 0.45; sweep = (sweep + dt * 0.35) % 1.4;
      if (vis.on) {
        const w = c.clientWidth, h = c.clientHeight;
        xfade(c, dt, isLightAt(c), li => {
        ctx.fillStyle = li ? "#eae8e2" : "#000000"; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = li ? "rgba(0,0,0,0.10)" : "rgba(255,255,255,0.08)"; for (let x = 0; x < w; x += 24) { ctx.beginPath(); ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); ctx.stroke(); } for (let y = 0; y < h; y += 24) { ctx.beginPath(); ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); ctx.stroke(); }
        const s = Math.min(w, h) / 30, cx = w / 2, cy = h * 0.86, el = 0.32;
        const pr = ([x, y, z]) => { const X = x * Math.cos(yaw) - z * Math.sin(yaw), Z = x * Math.sin(yaw) + z * Math.cos(yaw); return [cx + X * s, cy - (y * Math.cos(el) - Z * Math.sin(el)) * s, Z]; };
        // table grid
        ctx.strokeStyle = li ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.07)";
        for (let g = -10; g <= 10; g += 2) { let a = pr([g, 0, -10]), b = pr([g, 0, 10]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); a = pr([-10, 0, g]); b = pr([10, 0, g]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
        const scanY = sweep * H;
        for (const p of pts) {
          const [x, y, z] = pr(p), lit = p[1] < scanY;
          ctx.fillStyle = li ? (lit ? (z > 0 ? "rgba(150,102,0,.95)" : "rgba(150,102,0,.4)") : "rgba(0,0,0,.16)") : (lit ? (z > 0 ? "rgba(255,214,10,.95)" : "rgba(255,214,10,.35)") : "rgba(255,255,255,.12)");
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
        // fitted cylinder wireframe (r = 3.25, m = 20.6)
        ctx.strokeStyle = li ? "rgba(20,20,23,.85)" : "rgba(255,255,255,.85)"; ctx.lineWidth = 1.2;
        for (const yy of [0, 20.6]) { ctx.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2, q = pr([3.25 * Math.cos(a), yy, 3.25 * Math.sin(a)]); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
        for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, p1 = pr([3.25 * Math.cos(a), 0, 3.25 * Math.sin(a)]), p2 = pr([3.25 * Math.cos(a), 20.6, 3.25 * Math.sin(a)]); ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); ctx.globalAlpha = 1; }
        // scan plane
        const sp = [pr([-6, scanY, -6]), pr([6, scanY, -6]), pr([6, scanY, 6]), pr([-6, scanY, 6])];
        if (sweep < 1) { ctx.fillStyle = "rgba(255,90,31,.08)"; ctx.strokeStyle = "rgba(255,90,31,.5)"; ctx.beginPath(); sp.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fill(); ctx.stroke(); }
        ctx.fillStyle = li ? "rgba(0,0,0,.65)" : "rgba(255,255,255,.6)"; ctx.font = mono(11); ctx.textAlign = "left";
        ctx.fillText(`${pts.length} pont · 12 képkocka · henger illesztve`, 14, 22);
        });
      }
      raf = requestAnimationFrame(loop);
    })(last);
    return () => { cancelAnimationFrame(raf); stop(); vis.stop(); };
  }, []);
  return <canvas ref={ref} className="w-full h-full min-h-[460px] phone:min-h-[300px] block cursor-grab" role="img" aria-label="Palack LiDAR-pontfelhője illesztett hengerrel" />;
}

/* 04: measuring with the phone's LiDAR */
export default function Lidar() {
  return (
    <Section id="meres">
      <SecHead num="04" label="Mérés" title={"Mérőszalag helyett: a telefonod."}>
        LiDAR-os iPhone Pro-val működik. Tedd a palackot az asztalra, és célozz rá. A szenzor 12 mélységképéből pontfelhő lesz, erre a Cubimera hengert, kúpot, téglatestet vagy gömböt illeszt. Ha ismert termékről van szó, a gyári méretekkel is összeveti.
      </SecHead>
      <Reveal className={`grid grid-cols-2 tab:grid-cols-[minmax(0,1fr)] tab:[&>*]:min-w-0 border-[1.5px] border-ink bg-bp text-ink`}>
        <PointCloud />
        <div className="p-[34px] border-l-[1.5px] sep-strong flex flex-col gap-[18px] bg-bp tab:border-l-0 tab:border-t-[1.5px] tab:border-t-ink">
          <ol className="list-none m-0 p-0 grid gap-[14px]">
            {STEPS.map((s, i) => (
              <li key={i} className="grid grid-cols-[36px_1fr] gap-[10px] text-[17px] text-ink">
                <span className="font-mono text-[13px] text-orange pt-[3px]">0{i + 1}</span>{s}
              </li>
            ))}
          </ol>
          <div className="grid grid-cols-3 border-[1.5px] sep-soft">
            {READOUT.map(([v, k], i) => (
              <div key={k} className={`p-[14px] font-mono ${i ? "border-l-[1.5px] sep-soft" : ""}`}>
                <b className="block text-[26px] text-ink font-sans tracking-[-0.02em]">{v}</b>
                <span className="text-[11px] text-muted uppercase">{k}</span>
              </div>
            ))}
          </div>
          <p className="font-mono text-[12px] text-muted m-0">A bal oldali pontfelhő egy 0,5 literes palack szimulált LiDAR-szkennelése (ezért ilyen tiszta), ugyanazzal az illesztéssel, mint az appban. A nyak miatt a térfogatot forgástest-integrállal számolja.</p>
        </div>
      </Reveal>
    </Section>
  );
}
