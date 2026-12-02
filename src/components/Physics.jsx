import { useEffect, useRef, useState } from "react";
import { fmt } from "../lib/solids";
import { setupCanvas, watchVisible, glow, arrow, bg, mono, isLightAt, xfade } from "../lib/canvas2d";
import { Section, SecHead, Reveal, BORDER, Ctrl } from "./ui";

/* keeps the latest slider values readable from inside an animation loop */
function useLive(values) {
  const ref = useRef(values);
  ref.current = values;
  return ref;
}

/* runs a canvas animation while the canvas is (nearly) on screen */
function useCanvasLoop(canvasRef, setup) {
  useEffect(() => {
    const c = canvasRef.current, { ctx, stop } = setupCanvas(c), vis = watchVisible(c);
    const { frame, cleanup } = setup(c, ctx);
    let last = performance.now(), raf;
    (function loop(now) {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (vis.on) frame(dt);
      raf = requestAnimationFrame(loop);
    })(last);
    return () => { cancelAnimationFrame(raf); stop(); vis.stop(); cleanup?.(); };
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps
}

const CANVAS = "w-full aspect-[4/3.4] block bg-bp cursor-grab";
const Result = ({ r }) => <span ref={r} className="font-mono not-italic">—</span>;

function Sim({ title, kind, canvas, formula, children }) {
  return (
    <div className="flex flex-col [&+&]:border-l-[1.5px] [&+&]:border-ink tab:[&+&]:border-l-0 tab:[&+&]:border-t-[1.5px]">
      {canvas}
      <div className="pt-[16px] px-[18px] pb-[20px] grid gap-[12px]">
        <h3 className="m-0 text-[22px] tracking-[-0.02em] flex justify-between items-baseline">
          {title} <small className="font-mono text-[11px] text-muted font-normal uppercase">{kind}</small>
        </h3>
        <div className="font-serif italic text-[19px]">{formula}</div>
        {children}
      </div>
    </div>
  );
}

/* projectile motion */
function Projectile() {
  const ref = useRef(null), dRef = useRef(null);
  const [v0, setV0] = useState(20), [deg, setDeg] = useState(45);
  const live = useLive({ v0, deg });
  useCanvasLoop(ref, (c, ctx) => {
    let t = 0, key = "";
    const g = 9.81;
    return { frame(dt) {
      const v0 = live.current.v0, al = live.current.deg * Math.PI / 180, k = `${v0}|${al}`; if (k !== key) { key = k; t = 0; }
      const vx = v0 * Math.cos(al), vy = v0 * Math.sin(al), T = 2 * vy / g, R = vx * T, H = vy * vy / (2 * g);
      dRef.current.textContent = `${fmt(R)} m`;
      t += dt; if (t > T + 1.4) t = 0;
      xfade(c, dt, isLightAt(c), li => {
      const w = c.clientWidth, h = c.clientHeight; bg(ctx, w, h, li);
      const gy = h - 34, ox = 30;
      const ppm = Math.min((w - 60) / (30 * 30 / g), (gy - 50) / (30 * 30 / (2 * g)));
      const P = (x, y) => [ox + x * ppm, gy - y * ppm];
      ctx.fillStyle = li ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.14)"; ctx.fillRect(0, gy, w, h - gy); ctx.strokeStyle = li ? "#1a1a1c" : "#fff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      ctx.setLineDash([4, 5]); ctx.strokeStyle = li ? "rgba(0,0,0,.3)" : "rgba(255,255,255,.35)"; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let i = 0; i <= 60; i++) { const tt = T * i / 60; const [x, y] = P(vx * tt, vy * tt - g * tt * tt / 2); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke(); ctx.setLineDash([]);
      const [ax, ay] = P(R / 2, H);
      ctx.fillStyle = li ? "#8a6400" : "#ffd60a"; ctx.font = mono(12); ctx.textAlign = "center"; ctx.fillText(`H = ${fmt(H)} m`, ax, ay - 12);
      ctx.fillStyle = li ? "#141417" : "#ffffff"; ctx.fillText(`d = ${fmt(R)} m`, P(R, 0)[0] - 30, gy + 22);
      const tt = Math.min(t, T); const [bx, by] = P(vx * tt, vy * tt - g * tt * tt / 2);
      ctx.fillStyle = "rgba(255,90,31,.5)"; for (let i = 0; i < 24; i++) { const q = tt * i / 24; const [x, y] = P(vx * q, vy * q - g * q * q / 2); ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill(); }
      if (t < T) { const vyt = vy - g * tt; arrow(ctx, bx, by, bx + vx * 2.2, by, "#34d399", 2); arrow(ctx, bx, by, bx, by - vyt * 2.2, "#f472b6", 2); }
      glow(ctx, bx, by, 7, "rgba(255,90,31,.9)");
      ctx.save(); ctx.translate(ox, gy); ctx.rotate(-al); ctx.fillStyle = "#c9c5b8"; ctx.fillRect(-4, -6, 34, 12); ctx.restore();
      ctx.textAlign = "left"; ctx.fillStyle = li ? "rgba(0,0,0,.7)" : "rgba(255,255,255,.75)"; ctx.font = mono(11); ctx.fillText(`t = ${fmt(Math.min(t, T))} s`, 14, 22);
      });
    } };
  });
  return (
    <Sim title="Ferde hajítás" kind="Kinematika"
      canvas={<canvas ref={ref} width="600" height="510" className={`${CANVAS} touch-pan-y`} role="img" aria-label="Ferde hajítás animációja" />}
      formula={<>d = v₀²·sin 2α / g = <Result r={dRef} /></>}>
      <Ctrl small square symbol="v₀" aria-label="Kezdősebesség" min="5" max="30" step="0.5" value={v0} onChange={setV0} out={`${fmt(v0, 1)} m/s`} />
      <Ctrl small square symbol="α" aria-label="Hajítási szög" min="10" max="80" step="1" value={deg} onChange={setDeg} out={`${deg}°`} />
    </Sim>
  );
}

/* pendulum (RK4, draggable) */
function Pendulum() {
  const ref = useRef(null), tRef = useRef(null);
  const [len, setLen] = useState(1.4), [grav, setGrav] = useState(9.81);
  const live = useLive({ len, grav });
  useCanvasLoop(ref, (c, ctx) => {
    let th = 0.6, om = 0, drag = false;
    const geo = () => { const w = c.clientWidth, h = c.clientHeight; const piv = [w / 2, 26]; const ppm = (h - 70) / 2.6; return { piv, Lp: live.current.len * ppm, w, h }; };
    const posFrom = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const move = e => { const [x, y] = posFrom(e), { piv } = geo(); th = Math.max(-1.45, Math.min(1.45, Math.atan2(x - piv[0], y - piv[1]))); om = 0; };
    const down = e => {
      const [x, y] = posFrom(e), { piv, Lp } = geo(), bx = piv[0] + Lp * Math.sin(th), by = piv[1] + Lp * Math.cos(th);
      if (Math.hypot(x - bx, y - by) > 48) return;   // only grab the bob
      drag = true; c.style.touchAction = "none"; c.setPointerCapture(e.pointerId); move(e);
    };
    const over = e => drag && move(e);
    const release = () => { drag = false; om = 0; c.style.touchAction = "pan-y"; };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", over);
    c.addEventListener("pointerup", release); c.addEventListener("pointercancel", release);
    return {
      frame(dt) {
        const L = live.current.len, g = live.current.grav;
        tRef.current.textContent = `${fmt(2 * Math.PI * Math.sqrt(L / g))} s`;
        if (!drag) { const acc = x => -g / L * Math.sin(x); for (let k = 0; k < 8; k++) { const h = dt / 8; const k1v = acc(th), k1x = om, k2v = acc(th + k1x * h / 2), k2x = om + k1v * h / 2, k3v = acc(th + k2x * h / 2), k3x = om + k2v * h / 2, k4v = acc(th + k3x * h), k4x = om + k3v * h; th += h / 6 * (k1x + 2 * k2x + 2 * k3x + k4x); om += h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v); } }
        xfade(c, dt, isLightAt(c), li => {
        const { piv, Lp, w, h } = geo(); bg(ctx, w, h, li);
        ctx.fillStyle = "#8d8a80"; ctx.fillRect(piv[0] - 60, piv[1] - 10, 120, 7);
        const bx = piv[0] + Lp * Math.sin(th), by = piv[1] + Lp * Math.cos(th);
        ctx.setLineDash([3, 4]); ctx.strokeStyle = li ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.2)"; ctx.beginPath(); ctx.moveTo(piv[0], piv[1]); ctx.lineTo(piv[0], piv[1] + Lp + 12); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = li ? "#232326" : "#e8e6df"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(...piv); ctx.lineTo(bx, by); ctx.stroke();
        ctx.strokeStyle = li ? "#8a6400" : "#ffd60a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(piv[0], piv[1], 34, Math.PI / 2, Math.PI / 2 - th, th > 0); ctx.stroke();
        ctx.fillStyle = li ? "#8a6400" : "#ffd60a"; ctx.font = mono(11); ctx.textAlign = "center"; ctx.fillText(`${Math.round(th * 180 / Math.PI)}°`, piv[0] + 50 * Math.sin(th / 2), piv[1] + 54);
        glow(ctx, bx, by, 13, li ? "rgba(255,90,31,.85)" : "rgba(255,255,255,.9)");
        // energy bars
        const Ep = g * L * (1 - Math.cos(th)), Ek = 0.5 * (om * L) ** 2, E = Math.max(Ep + Ek, 1e-6), bh = h - 80;
        [["Eₕ", Ep, "#ff5a1f"], ["Eₘ", Ek, "#34d399"]].forEach(([n, v, col], i) => {
          const x = w - 64 + i * 28; ctx.fillStyle = li ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.08)"; ctx.fillRect(x, h - 28 - bh, 18, bh);
          ctx.fillStyle = col; ctx.fillRect(x, h - 28 - bh * v / E, 18, bh * v / E);
          ctx.fillStyle = col; ctx.font = mono(11); ctx.textAlign = "center"; ctx.fillText(n, x + 9, h - 12);
        });
        ctx.textAlign = "left"; ctx.fillStyle = li ? "rgba(0,0,0,.55)" : "rgba(255,255,255,.5)"; ctx.font = mono(11); ctx.fillText("húzd el a golyót", 14, h - 12);
        });
      },
      cleanup() {
        c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", over);
        c.removeEventListener("pointerup", release); c.removeEventListener("pointercancel", release);
      },
    };
  });
  return (
    <Sim title="Matematikai inga" kind="Rezgések"
      canvas={<canvas ref={ref} width="600" height="510" className={`${CANVAS} touch-none`} role="img" aria-label="Matematikai inga animációja, a golyó húzható" />}
      formula={<>T ≈ 2π·√(l / g) = <Result r={tRef} /></>}>
      <Ctrl small square symbol="l" aria-label="Fonalhossz" min="0.3" max="2.5" step="0.05" value={len} onChange={setLen} out={`${fmt(len, 2)} m`} />
      <Ctrl small square symbol="g" aria-label="Nehézségi gyorsulás" min="1.6" max="25" step="0.01" value={grav} onChange={setGrav} out={`${fmt(grav, 2)} m/s²`} />
      <div className="font-mono text-[12px] text-muted">A képlet kis kitérésre igaz. A szimuláció a pontos mozgást számolja, nagy kitérésnél látszik a különbség.</div>
    </Sim>
  );
}

/* converging lens (draggable object) */
function Lens() {
  const ref = useRef(null), kRef = useRef(null);
  const [f, setF] = useState(3), [dist, setDist] = useState(7);
  const live = useLive({ f, dist });
  useCanvasLoop(ref, (c, ctx) => {
    let drag = false, phase = 0;
    const scale = () => (c.clientWidth * 0.5 - 14) / 13;
    const down = e => {
      const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, ox = c.clientWidth / 2 - live.current.dist * scale();
      const axisY = c.clientHeight * 0.56, topY = axisY - 2 * scale();
      if (Math.abs(x - ox) > 36 || y < topY - 30 || y > axisY + 30) return;   // grab only the object arrow
      drag = true; c.setPointerCapture(e.pointerId); mv(e);
    };
    const mv = e => { const r = c.getBoundingClientRect(); const v = (c.clientWidth / 2 - (e.clientX - r.left)) / scale(); setDist(+Math.max(0.6, Math.min(12, v)).toFixed(1)); };
    const over = e => drag && mv(e);
    const up = () => { drag = false; };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", over);
    c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    return {
      frame(dt) {
        phase += dt;
        const f = live.current.f, t = live.current.dist, h0 = 2, w = c.clientWidth, h = c.clientHeight, s = scale(), O = [w / 2, h * 0.56];
        const P = (x, y) => [O[0] + x * s, O[1] - y * s];
        xfade(c, dt, isLightAt(c), li => {
        bg(ctx, w, h, li);
        ctx.strokeStyle = li ? "rgba(0,0,0,.3)" : "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, O[1]); ctx.lineTo(w, O[1]); ctx.stroke();
        const lh = h * 0.4; ctx.fillStyle = li ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.10)"; ctx.strokeStyle = li ? "rgba(0,0,0,.7)" : "rgba(255,255,255,.75)";
        ctx.beginPath(); ctx.moveTo(O[0], O[1] - lh); ctx.quadraticCurveTo(O[0] + 20, O[1], O[0], O[1] + lh); ctx.quadraticCurveTo(O[0] - 20, O[1], O[0], O[1] - lh); ctx.fill(); ctx.stroke();
        const den = 1 / f - 1 / t, k = Math.abs(den) < 1e-6 ? null : 1 / den;
        kRef.current.textContent = k === null ? "a kép a végtelenben van" : `${fmt(k)} cm`;
        [[-f, "F"], [f, "F′"], [-2 * f, "2F"], [2 * f, "2F′"]].forEach(([x, n]) => { const [px, py] = P(x, 0); if (px < 0 || px > w) return; ctx.fillStyle = li ? "#8a6400" : "#ffd60a"; ctx.beginPath(); ctx.arc(px, py, 3.5, 0, 7); ctx.fill(); ctx.font = mono(10); ctx.textAlign = "center"; ctx.globalAlpha = (Math.abs(-t - x) < 0.35 * f || (k && Math.abs(k - x) < 0.35 * f)) ? 0.25 : 1; ctx.fillText(n, px, py + 18); ctx.globalAlpha = 1; });
        const tip = P(-t, h0); arrow(ctx, ...P(-t, 0), ...tip, "#34d399", 4);
        const far = w / s;
        const rays = [[tip, P(0, h0), P(far, h0 - h0 / f * far)], [tip, P(far, h0 - h0 / t * (far + t))]];
        if (t > f + 0.05) { const yl = h0 - h0 / (t - f) * t; rays.push([tip, P(0, yl), P(far, yl)]); }
        const cols = ["#ff5a1f", "#f472b6", "#34d399"];
        rays.forEach((r, i) => {
          ctx.strokeStyle = cols[i]; ctx.globalAlpha = 0.85; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(...r[0]); r.slice(1).forEach(p => ctx.lineTo(...p)); ctx.stroke(); ctx.globalAlpha = 1;
          const segs = r.slice(1).map((p, j) => Math.hypot(p[0] - r[j][0], p[1] - r[j][1])), tot = segs.reduce((a, b) => a + b, 0);
          for (let q = 0; q < 3; q++) { let d = ((phase * 110 + q * tot / 3) % tot); for (let j = 0; j < segs.length; j++) { if (d <= segs[j]) { const a = r[j], b = r[j + 1]; ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * d / segs[j], a[1] + (b[1] - a[1]) * d / segs[j], 2.6, 0, 7); ctx.fill(); break; } d -= segs[j]; } }
        });
        if (k !== null) {
          const H = -h0 * k / t, ib = P(k, 0), it = P(k, H);
          if (k > 0) arrow(ctx, ...ib, ...it, "#c084fc", 4);
          else { ctx.globalAlpha = 0.6; ctx.setLineDash([4, 4]); rays.forEach(r => { ctx.strokeStyle = li ? "rgba(0,0,0,.35)" : "rgba(255,255,255,.4)"; ctx.beginPath(); ctx.moveTo(...r[r.length - 2]); ctx.lineTo(...it); ctx.stroke(); }); ctx.setLineDash([]); arrow(ctx, ...ib, ...it, "#c084fc", 3); ctx.globalAlpha = 1; }
          const N = Math.abs(k / t);
          ctx.fillStyle = li ? "rgba(0,0,0,.75)" : "rgba(255,255,255,.8)"; ctx.font = mono(11); ctx.textAlign = "left";
          ctx.fillText((k > 0 ? "valódi, fordított, " : "látszólagos, egyenes, ") + (N > 1.01 ? "nagyított" : N < 0.99 ? "kicsinyített" : "azonos") + ` · N = ${fmt(N)}`, 12, 22);
        }
        ctx.fillStyle = li ? "rgba(0,0,0,.55)" : "rgba(255,255,255,.5)"; ctx.font = mono(11); ctx.textAlign = "left"; ctx.fillText("húzd a zöld nyilat", 12, h - 12);
        });
      },
      cleanup() {
        c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", over);
        c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", up);
      },
    };
  });
  return (
    <Sim title="Gyűjtőlencse" kind="Optika"
      canvas={<canvas ref={ref} width="600" height="510" className={`${CANVAS} touch-pan-y`} role="img" aria-label="Gyűjtőlencse sugármenete, a tárgy húzható" />}
      formula={<>1/f = 1/t + 1/k → k = <Result r={kRef} /></>}>
      <Ctrl small square symbol="f" aria-label="Fókusztávolság" min="1" max="5" step="0.1" value={f} onChange={setF} out={`${fmt(f, 1)} cm`} />
      <Ctrl small square symbol="t" aria-label="Tárgytávolság" min="0.6" max="12" step="0.1" value={dist} onChange={setDist} out={`${fmt(dist, 1)} cm`} />
    </Sim>
  );
}

/* 03: three live physics laws */
export default function Physics() {
  return (
    <Section id="fizika">
      <SecHead wide num="03" label="Fizika" title={"Egy állókép nem mozog. Ezek igen."}>
        Az appban tizenkét törvény fut élőben, a 7–11. osztály anyagából. Itt három közülük, állítható paraméterekkel. Az ingát és a lencse előtti tárgyat egérrel vagy ujjal húzhatod.
      </SecHead>
      <Reveal className={`grid grid-cols-3 tab:grid-cols-1 gap-0 ${BORDER} bg-card tab:[&>*]:min-w-0`}>
        <Projectile />
        <Pendulum />
        <Lens />
      </Reveal>
    </Section>
  );
}
