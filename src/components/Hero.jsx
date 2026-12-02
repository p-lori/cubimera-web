import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { prism, pyramid, rect, foldFaces, cylPatches, conePatches, spherePatches, patchGeometry, ease3 } from "../lib/geometry";
import { makeScene, dispose, buildPoly, drawMat, dimMat, edgeMat, REDUCED } from "../lib/scene";
import { Btn, WRAP, Corner, CropMarks } from "./ui";
import Strip from "./Strip";

/* the solids the hero can show (the strip below picks one) */
const HERO = {
  kocka:     { title: "KOCKA", dims: <>a = <b>5 cm</b><br />V = <b>125 cm³</b></>, dim: "a = 5 cm", make: () => ({ faces: prism(rect(5, 5), 5) }) },
  teglatest: { title: "TÉGLATEST", dims: <>a·b·c = <b>7·4·3 cm</b><br />V = <b>84 cm³</b></>, dim: "a = 7 cm", make: () => ({ faces: prism(rect(7, 4), 3) }) },
  gula:      { title: "NÉGYZET ALAPÚ GÚLA", dims: <>a = <b>6 cm</b>, m = <b>6 cm</b><br />V = <b>72 cm³</b></>, dim: "a = 6 cm", make: () => ({ faces: pyramid(rect(6, 6), 6) }) },
  henger:    { title: "HENGER", dims: <>r = <b>2,5 cm</b>, m = <b>6 cm</b><br />V = <b>117,81 cm³</b></>, dim: null, make: () => ({ patches: cylPatches(2.5, 6) }) },
  kup:       { title: "KÚP", dims: <>r = <b>3 cm</b>, m = <b>6 cm</b><br />V = <b>56,55 cm³</b></>, dim: null, make: () => ({ patches: conePatches(3, 6) }) },
  gomb:      { title: "GÖMB", dims: <>r = <b>3,5 cm</b><br />V = <b>179,59 cm³</b></>, dim: null, make: () => ({ patches: spherePatches(3.5) }) },
};
const PIN = 300;   // px of scrolling during which the first screen stays put and the net folds

export default function Hero({ topRef }) {
  const [kind, setKindState] = useState("kocka");
  const [pin, setPin] = useState({ on: false, top: 62 });
  const canvasRef = useRef(null), stageRef = useRef(null), pinInRef = useRef(null), foldRef = useRef(null), dimRef = useRef(null);
  const pickRef = useRef(() => {});

  useEffect(() => {
    const S = makeScene(canvasRef.current, { autoRotate: true });
    S.camera.position.set(17, 13, 19); S.controls.target.set(0, 2.2, 0);
    S.controls.enableZoom = false;
    const stage = stageRef.current, pinIn = pinInRef.current, topBar = topRef.current, label = foldRef.current, dl = dimRef.current;
    let kind = "kocka", model = null, t = 0, lastBuilt = -1, dimPoint = null, lastLabel = "";
    let mode = "scroll", pending = null;   // scroll | open | close | hold
    let pinned = false;

    function layoutPin() {
      // freeze the first screen (hero + strip) while the net folds; if the stage would not fit, pin a bit lower so it stays whole
      const th = topBar.offsetHeight, hr = pinIn.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      const off = sr.top - hr.top, T = Math.min(th, innerHeight - 10 - off - sr.height);
      pinned = T + off >= th + 6;
      setPin({ on: pinned, top: T });
    }
    // scroll range [a, b] over which the net folds: pinned → the 300 px pin; otherwise while the stage is fully in view
    function foldRange() {
      if (pinned) return [0, PIN];
      // starts with the very first scroll; done while the whole stage is still on screen
      const sr = stage.getBoundingClientRect(), top = sr.top + scrollY, th = topBar.offsetHeight;
      const lo = top + sr.height - innerHeight + 12, hi = top - th - 8;   // whole stage visible for scrollY in [lo, hi]
      const b = hi >= lo ? Math.min(Math.max(lo, 240), hi) : Math.max(hi, 150);
      return [0, Math.max(b, 60)];
    }
    function scrollT() {
      const [a, b] = foldRange();
      return Math.max(0, Math.min(1, (scrollY - a) / (b - a)));
    }

    function rebuild() {
      dispose(S.root);
      let pts3 = [], polyList = null, g = null;
      if (model.faces) {
        polyList = foldFaces(model.faces, t);
        pts3 = polyList.flat();
      } else {
        g = patchGeometry(model.patches, t);
        for (let k = 0; k < g.pos.length; k += 3) pts3.push(new THREE.Vector3(g.pos[k], g.pos[k + 1], g.pos[k + 2]));
      }
      let cx = 0, cz = 0;
      const lo = new THREE.Vector3(Infinity, Infinity, Infinity), hi = lo.clone().multiplyScalar(-1);
      pts3.forEach(v => { cx += v.x; cz += v.z; lo.min(v); hi.max(v); });
      cx /= pts3.length; cz /= pts3.length;
      const maxY = hi.y;
      const off = new THREE.Vector3(-cx, 0, -cz);
      const k = model.kNet + (model.kSolid - model.kNet) * ease3(t);
      S.root.scale.setScalar(k);
      dimPoint = null;
      if (model.faces) {
        buildPoly(S.root, polyList.map(p => p.map(v => v.clone().add(off))), drawMat);
        if (t > 0.995 && HERO[kind].dim) {
          // orange dimension line along the first side edge
          const p0 = polyList[1][0].clone().add(off), p1 = polyList[1][1].clone().add(off);
          const mid = p0.clone().add(p1).multiplyScalar(0.5);
          const outDir = new THREE.Vector3(mid.x, 0, mid.z).normalize().multiplyScalar(1.1);
          const q0 = p0.clone().add(outDir), q1 = p1.clone().add(outDir), along = p1.clone().sub(p0).normalize().multiplyScalar(0.35);
          const pts = [p0, q0.clone().add(outDir.clone().multiplyScalar(0.25)), p1, q1.clone().add(outDir.clone().multiplyScalar(0.25)), q0, q1,
                       q0.clone().sub(along), q0.clone().add(along), q1.clone().sub(along), q1.clone().add(along)];
          S.root.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), dimMat));
          dimPoint = q0.clone().add(q1).multiplyScalar(0.5);
        }
      } else {
        const shift = arr => arr.map((v, i) => v + (i % 3 === 0 ? off.x : i % 3 === 2 ? off.z : 0));
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(shift(g.pos), 3));
        geo.setIndex(g.idx);
        S.root.add(new THREE.Mesh(geo, drawMat));
        const eg = new THREE.BufferGeometry();
        eg.setAttribute("position", new THREE.Float32BufferAttribute(shift(g.edges), 3));
        S.root.add(new THREE.LineSegments(eg, edgeMat));
      }
      S.controls.target.set(0, maxY * k * 0.5, 0);
      lastBuilt = t;
    }

    function setKind(k) {
      kind = k; model = HERO[k].make();
      // scale: the flat net fills the stage, the closed solid is a bit smaller; blended while folding
      const span = tt => {
        let pts = [];
        if (model.faces) pts = foldFaces(model.faces, tt).flat();
        else { const g = patchGeometry(model.patches, tt); for (let i = 0; i < g.pos.length; i += 3) pts.push(new THREE.Vector3(g.pos[i], g.pos[i + 1], g.pos[i + 2])); }
        const lo = new THREE.Vector3(Infinity, Infinity, Infinity), hi = lo.clone().multiplyScalar(-1); pts.forEach(v => { lo.min(v); hi.max(v); });
        return Math.max(hi.x - lo.x, hi.z - lo.z, (hi.y - lo.y) * 1.25, 1e-3);
      };
      model.kNet = 12 / span(0); model.kSolid = 7 / span(1);
      setKindState(k);
      lastBuilt = -1;
    }

    // strip click: the current solid opens into its net, then the new one folds up from its own net
    pickRef.current = next => {
      if (!HERO[next] || (next === kind && mode !== "open")) return;
      pending = next; mode = "open";
      const sr = stage.getBoundingClientRect();
      if (sr.top < topBar.offsetHeight - 2 || sr.bottom > innerHeight + 2) scrollTo({ top: foldRange()[1], behavior: REDUCED ? "auto" : "smooth" });
      S.controls.autoRotate = !REDUCED;
    };
    const onScroll = () => { if (mode === "hold") mode = "scroll"; };

    layoutPin();
    addEventListener("resize", layoutPin);
    addEventListener("scroll", onScroll, { passive: true });
    setKind("kocka");

    let raf;
    (function loop() {
      raf = requestAnimationFrame(loop);
      if (!S.visible) return;
      let target;
      if (mode === "open") { target = 0; if (t < 0.01) { setKind(pending); t = 0; mode = "close"; } }
      else if (mode === "close") { target = 1; if (t > 0.99) mode = "hold"; }
      else if (mode === "hold") target = 1;
      else target = scrollT();
      t += (target - t) * (mode === "scroll" ? 0.2 : 0.085);
      if (Math.abs(target - t) < 0.002 || REDUCED) t = target;
      if (t !== lastBuilt) rebuild();
      S.render();
      dl.style.opacity = dimPoint ? 1 : 0;
      if (dimPoint) {
        const e = dimPoint.clone().applyMatrix4(S.root.matrixWorld).project(S.camera), cv = S.renderer.domElement;
        dl.style.left = `${(e.x + 1) / 2 * cv.clientWidth}px`; dl.style.top = `${(1 - e.y) / 2 * cv.clientHeight}px`;
      }
      const txt = `KITERÍTÉS · <b>${Math.round((1 - t) * 100)} %</b>`;
      if (txt !== lastLabel) { label.innerHTML = txt; lastLabel = txt; }
    })();

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", layoutPin);
      removeEventListener("scroll", onScroll);
      S.destroy();
    };
  }, [topRef]);

  const H = HERO[kind];
  return (
    <div>
      <div ref={pinInRef} className={pin.on ? "sticky z-[2]" : ""} style={pin.on ? { top: pin.top } : undefined}>
        <div className="relative pt-[54px] pb-[40px] border-b-[1.5px] border-ink">
          <div className={`${WRAP} grid grid-cols-[1.05fr_1fr] gap-[32px] items-center tab:grid-cols-1`}>
            <div>
              <div className="font-mono text-[13px] tracking-[0.06em] uppercase text-ink-2 flex gap-[14px] flex-wrap [&>span]:border-[1.5px] [&>span]:border-ink [&>span]:px-[8px] [&>span]:py-[3px] [&>span]:bg-card">
                <span>iPhone-app</span><span>LiDAR</span><span>Magyar érettségi</span>
              </div>
              <h1 className="text-[length:clamp(52px,8.4vw,124px)] phone:text-[length:clamp(64px,18vw,124px)] leading-[0.88] tracking-[-0.045em] font-extrabold mt-[22px] mx-0 mb-[18px]">
                A tér,<br />amit{" "}
                <span className="relative whitespace-nowrap after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-[0.06em] after:h-[0.12em] after:bg-orange after:-z-1">végre</span>
                <br /><span className="[-webkit-text-stroke:2px_var(--color-ink)] text-transparent">látsz.</span>
              </h1>
              <p className="text-[21px] phone:text-[18px] max-w-[540px] text-ink-2 mt-0 mx-0 mb-[28px] [&_b]:text-ink">
                A tankönyvben a gúla egy lapos rajz. A Cubimerában <b>megfogod, megforgatod és kihajtogatod</b>. LiDAR-os iPhone Pro-val valódi tárgyakat is lemérhetsz, és egy <b>saját matematikai motor</b> számol ki minden számot, amit az app kiír.
              </p>
              <div className="flex gap-[14px] flex-wrap items-center">
                <Btn href="#testlabor">Forgass meg egy testet ↓</Btn>
                <Btn ghost href="#letoltes">Tesztelő leszek</Btn>
              </div>
              <div className="font-mono text-[12px] text-muted mt-[16px]">Görgess lefelé: a hálóból összeáll a test. Lent másik testet is választhatsz.</div>
            </div>
            <div ref={stageRef} className="relative aspect-square w-full border-[1.5px] border-ink bg-card cursor-grab desk:max-w-[max(380px,calc(100vh-140px))] desk:justify-self-end desk:self-start tab:order-first tab:max-w-[520px] tab:mx-auto">
              <CropMarks />
              <canvas ref={canvasRef} className="block w-full h-full cursor-grab active:cursor-grabbing" role="img" aria-label="Forgatható test, amely görgetésre a hálójából összeáll" />
              <Corner at="tl">ÁBRA 00 · <b>{H.title}</b></Corner>
              <Corner at="tr">{H.dims}</Corner>
              <Corner at="bl" ref={foldRef} dangerouslySetInnerHTML={{ __html: "KITERÍTÉS · <b>0 %</b>" }} />
              <Corner at="br">húzd ↻</Corner>
              <div ref={dimRef} className="absolute font-mono text-[13px] font-semibold text-orange bg-paper border-[1.5px] border-ink px-[7px] py-[2px] pointer-events-none -translate-x-1/2 -translate-y-1/2 whitespace-nowrap transition-opacity duration-[80ms] ease-[ease]">{H.dim || ""}</div>
            </div>
          </div>
        </div>
        <Strip selected={kind} onPick={k => pickRef.current(k)} />
      </div>
      <div style={{ height: pin.on ? PIN : 0 }} />
    </div>
  );
}
