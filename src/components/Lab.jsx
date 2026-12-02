import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { foldFaces } from "../lib/geometry";
import { SOLIDS, fmt } from "../lib/solids";
import { makeScene, dispose, buildPoly, labMat, edgeMat, ORANGE } from "../lib/scene";
import { Section, SecHead, Em, Reveal, BORDER, Corner, Ctrl, RANGE } from "./ui";

const dashMat = new THREE.LineDashedMaterial({ color: ORANGE, dashSize: 0.35, gapSize: 0.22, depthTest: false, transparent: true });
const defaults = k => Object.fromEntries(SOLIDS[k].params.map(([id, , def]) => [id, def]));

const CHIP = "font-sans font-semibold text-[13px] py-[8px] px-[14px] rounded-full border cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[2px] transition-colors";
const chipLook = on => on ? "bg-[#ff6b2c] text-[#201002] border-transparent" : "text-ink border-white/20 bg-white/[0.07] hover:bg-white/[0.13]";

/* the 3D view: rebuilt whenever the solid, its sizes, the fold or the helper lines change */
function buildSolid(S, kind, params, fold, showHelp) {
  const s = SOLIDS[kind];
  dispose(S.root);
  const size = Math.max(...Object.values(params)) * (s.round ? 2 : 1);
  const k = 7 / Math.max(size, 1);   // normalise to ~7 world units
  S.root.scale.setScalar(k);
  if (s.round) {
    let g;
    if (kind === "henger") { g = new THREE.CylinderGeometry(params.r, params.r, params.m, 64, 1); g.translate(0, params.m / 2, 0); }
    else if (kind === "kup") { g = new THREE.ConeGeometry(params.r, params.m, 64, 1); g.translate(0, params.m / 2, 0); }
    else { g = new THREE.SphereGeometry(params.r, 48, 32); g.translate(0, params.r, 0); }
    S.root.add(new THREE.Mesh(g, labMat));
    S.root.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), edgeMat));
    if (kind !== "gomb") {
      const ring = (y, r) => { const pts = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2; pts.push(new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a))); } S.root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), edgeMat)); };
      ring(0, params.r); if (kind === "henger") ring(params.m, params.r);
    } else {
      const pts = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * Math.PI * 2; pts.push(new THREE.Vector3(params.r * Math.cos(a), params.r, params.r * Math.sin(a))); }
      S.root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), edgeMat));
    }
  } else {
    const polys = foldFaces(s.faces(params), fold);
    // centre the flat net
    let cx = 0, cz = 0, n = 0; polys.flat().forEach(v => { cx += v.x; cz += v.z; n++; });
    const off = new THREE.Vector3(-(cx / n) * (1 - fold), 0, -(cz / n) * (1 - fold));
    buildPoly(S.root, polys.map(p => p.map(v => v.clone().add(off))), labMat);
  }
  if (showHelp && fold > 0.98) {
    for (const [, a, b] of s.help(params)) {
      const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a), new THREE.Vector3(...b)]);
      const l = new THREE.Line(g, dashMat); l.computeLineDistances(); l.renderOrder = 5; S.root.add(l);
    }
  }
  S.controls.target.set(0, (s.round && kind === "gomb" ? params.r : (params.m ?? params.c ?? params.a ?? 3)) * k * 0.45 * fold, 0);
}

/* the 2D net in the corner */
function netShapes(kind, params) {
  const s = SOLIDS[kind];
  let shapes = [];
  if (!s.round) shapes = s.faces(params).map(f => f.poly);
  else if (kind === "henger") {
    const L = 2 * Math.PI * params.r, h = params.m, r = params.r, circ = (cx, cy) => Array.from({ length: 40 }, (_, i) => [cx + r * Math.cos(i / 40 * 2 * Math.PI), cy + r * Math.sin(i / 40 * 2 * Math.PI)]);
    shapes = [circ(0, 0), [[-L / 2, -r], [L / 2, -r], [L / 2, -r - h], [-L / 2, -r - h]], circ(0, -2 * r - h)];
  } else if (kind === "kup") {
    const r = params.r, a = Math.hypot(r, params.m), al = 2 * Math.PI * r / a, A = [0, -r - a];
    const sector = [A]; for (let i = 0; i <= 40; i++) { const t = i / 40 * al - al / 2; sector.push([A[0] + a * Math.sin(t), A[1] + a * Math.cos(t)]); }
    shapes = [Array.from({ length: 40 }, (_, i) => [r * Math.cos(i / 40 * 2 * Math.PI), r * Math.sin(i / 40 * 2 * Math.PI)]), sector];
  } else {
    const r = params.r, w = 2 * Math.PI * r / 8;
    for (let g = 0; g < 8; g++) { const cx = (g - 3.5) * w, L = [], R = []; for (let i = 0; i <= 16; i++) { const lat = (i / 16 - 0.5) * Math.PI; L.push([cx - w / 2 * Math.cos(lat), lat * r]); R.push([cx + w / 2 * Math.cos(lat), lat * r]); } shapes.push(L.concat(R.reverse())); }
  }
  const pts = shapes.flat(); const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const sc = Math.min(180 / (maxX - minX), 130 / (maxY - minY));
  const tx = x => 10 + (x - minX) * sc + (180 - (maxX - minX) * sc) / 2, ty = y => 22 + (maxY - y) * sc + (130 - (maxY - minY) * sc) / 2 - 6;
  return shapes.map(sh => sh.map(p => `${tx(p[0]).toFixed(1)},${ty(p[1]).toFixed(1)}`).join(" "));
}

/* 02: pick a solid, change its sizes, unfold it */
export default function Lab() {
  const canvasRef = useRef(null), sceneRef = useRef(null);
  const [kind, setKind] = useState("teglatest");
  const [params, setParams] = useState(() => defaults("teglatest"));
  const [unfold, setUnfold] = useState(0);   // slider: 0 = closed, 1 = flat net
  const [showFormula, setShowFormula] = useState(true);
  const [showSub, setShowSub] = useState(false);
  const [showHelp, setShowHelp] = useState(true);
  const solid = SOLIDS[kind], fold = 1 - unfold;

  useEffect(() => {
    const S = makeScene(canvasRef.current, { autoRotate: true });
    sceneRef.current = S;
    let raf;
    (function loop() { raf = requestAnimationFrame(loop); if (S.visible) S.render(); })();
    return () => { cancelAnimationFrame(raf); S.destroy(); sceneRef.current = null; };
  }, []);
  useEffect(() => { buildSolid(sceneRef.current, kind, params, fold, showHelp); }, [kind, params, fold, showHelp]);

  const select = k => {
    setKind(k); setParams(defaults(k)); setUnfold(0);
    sceneRef.current.controls.autoRotate = true;
  };
  const net = useMemo(() => netShapes(kind, params), [kind, params]);

  return (
    <Section id="testlabor">
      <SecHead num="02" label="Testlabor" title={<>Válassz testet. <Em>Csavarj rajta egyet.</Em></>}>
        Ez ugyanaz a motor, ami az appban fut. Húzd a testet, állítsd az éleket, és nézd, hogyan változik a térfogat. A kiterítés csúszkával hálóvá nyitod szét.
      </SecHead>
      <Reveal className={`grid grid-cols-[1.35fr_1fr] tab:grid-cols-[minmax(0,1fr)] ${BORDER} bg-card`}>
        <div className="relative min-h-[520px] border-r-[1.5px] border-ink cursor-grab tab:min-w-0 tab:border-r-0 tab:border-b-[1.5px] tab:min-h-[400px]">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-grab" role="img" aria-label="Forgatható, kiteríthető test a kiválasztott méretekkel" />
          <Corner at="tl">ÁBRA 02 · <b>{solid.name.toUpperCase()}</b></Corner>
          <Corner at="tr">húzd ↻ · görgess ±</Corner>
          <div className={`absolute right-[12px] bottom-[12px] w-[190px] h-[150px] phone:w-[140px] phone:h-[110px] bg-black/60 backdrop-blur-sm ${BORDER}`}>
            <span className="absolute top-[4px] left-[7px] font-mono text-[10px] text-muted uppercase">Háló</span>
            <svg viewBox="0 0 200 160" className="w-full h-full">
              {net.map((points, i) => (
                <polygon key={i} points={points} fill={i === 0 ? "rgba(91,140,255,.4)" : "rgba(91,140,255,.18)"} stroke="rgba(255,255,255,.9)" strokeWidth="1.2" strokeLinejoin="round" />
              ))}
            </svg>
          </div>
        </div>
        <div className="p-[22px] flex flex-col gap-[18px] tab:min-w-0">
          <div className="flex flex-wrap gap-[6px]">
            {Object.entries(SOLIDS).map(([k, s]) => (
              <button key={k} className={`${CHIP} ${chipLook(k === kind)}`} onClick={() => select(k)}>{s.name}</button>
            ))}
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            {solid.params.map(([id, nm, , lo, hi]) => (
              <Ctrl key={kind + id} symbol={id} title={nm} min={lo} max={hi} step="0.1" value={params[id]} out={`${fmt(params[id], 1)} cm`}
                onChange={v => setParams(p => ({ ...p, [id]: v }))} />
            ))}
          </div>
          <div className="flex gap-[10px] items-center font-mono text-[12px] uppercase tab:flex-wrap" style={{ opacity: solid.round ? 0.35 : 1 }}>
            <span>Összerakva</span>
            <input aria-label="Kiterítés mértéke" type="range" min="0" max="1" step="0.001" className={`${RANGE} flex-1`} value={unfold} disabled={!!solid.round}
              onChange={e => { setUnfold(+e.target.value); sceneRef.current.controls.autoRotate = false; }} />
            <span>Kiterítve</span>
          </div>
          <div className="flex gap-[8px] phone:flex-wrap">
            {[
              ["Képletek", showFormula, () => { setShowFormula(!showFormula); if (showFormula) setShowSub(false); }],
              ["Behelyettesítés", showSub, () => { setShowSub(!showSub); setShowFormula(showFormula || !showSub); }],
              ["Segédvonalak", showHelp, () => setShowHelp(!showHelp)],
            ].map(([label, on, toggle]) => (
              <button key={label} className={`${CHIP} ${chipLook(on)} flex-1 text-center phone:flex-[1_1_auto] phone:min-w-0`} aria-pressed={on} onClick={toggle}>{label}</button>
            ))}
          </div>
          <div className="border-t-[1.5px] border-ink pt-[14px] grid gap-[10px]">
            {solid.q(params).map(([name, f, sb, v, u]) => (
              <div key={name} className="grid grid-cols-[1fr_auto] gap-x-[12px] gap-y-[4px] items-baseline">
                <span className="font-mono text-[12px] text-muted uppercase tracking-[0.04em]">{name}</span>
                <span className="font-mono text-[17px] font-semibold text-right">{fmt(v)} {u}</span>
                {showFormula && (
                  <span className="col-span-full font-serif italic text-[19px] text-ink-2">
                    {f}{showSub && <><br /><span className="text-blue">{sb} = {fmt(v)} {u}</span></>}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-between font-mono text-[11px] text-muted py-[10px] px-[14px] border-t-[1.5px] border-ink col-span-full bg-paper-2">
          <span>three.js · saját hálógenerátor · csuklós hajtogatás</span><span>ugyanaz a geometria, mint az appban</span>
        </div>
      </Reveal>
    </Section>
  );
}
