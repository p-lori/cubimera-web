import { useCallback, useEffect, useRef, useState } from "react";
import { WAVE_TILE, WAVE_STEP, beginFlip, endFlip } from "./lib/canvas2d";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Lab from "./components/Lab";
import Physics from "./components/Physics";
import Lidar from "./components/Lidar";
import Learn from "./components/Learn";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";

const DARK_BG = "#050506", LIGHT_BG = "#eae8e2";
const bgOf = t => (t === "light" ? LIGHT_BG : DARK_BG);

function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("cubimera-theme", t); } catch { /* privát mód */ }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = bgOf(t);
}

function startTheme() {
  try { return localStorage.getItem("cubimera-theme") === "light" ? "light" : "dark"; }
  catch { return "dark"; }
}

/* átforduló négyzetrács a tartalom MÖGÖTT: semmit sem takar el,
   a szöveg végig látszik, és a téma-cserével együtt váltja a színét */
function FlipOverlay({ cfg, onDone }) {
  useEffect(() => {
    const id = setTimeout(onDone, (cfg.cols + cfg.rows) * 24 + 560);
    return () => clearTimeout(id);
  }, [cfg, onDone]);
  const cells = [];
  for (let r = 0; r < cfg.rows; r++) for (let c = 0; c < cfg.cols; c++)
    cells.push(
      <div key={`${c}-${r}`} className="fliptile">
        <div className="fliptile-inner" style={{ animationDelay: `${(c + r) * 24}ms` }}>
          <div className="fliptile-face" style={{ backgroundColor: bgOf(cfg.from) }} />
          <div className="fliptile-face fliptile-back" style={{ backgroundColor: bgOf(cfg.to) }} />
        </div>
      </div>
    );
  return (
    <div data-flip aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: -1, display: "grid", gridTemplateColumns: `repeat(${cfg.cols}, 1fr)`, gridTemplateRows: `repeat(${cfg.rows}, 1fr)`, pointerEvents: "none", backgroundColor: bgOf(cfg.from) }}>
      {cells}
    </div>
  );
}

export default function App() {
  const topRef = useRef(null);   // the hero needs the sticky bar's height
  const [theme, setTheme] = useState(startTheme);
  const [flip, setFlip] = useState(null);
  const busyRef = useRef(false);   // az animáció alatt nem lehet újra nyomni
  useEffect(() => { applyTheme(startTheme()); }, []);
  const toggle = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const next = theme === "dark" ? "light" : "dark";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setTheme(next); applyTheme(next); busyRef.current = false; return; }
    const cols = Math.max(1, Math.ceil(window.innerWidth / WAVE_TILE));
    const rows = Math.max(1, Math.ceil(window.innerHeight / WAVE_TILE));
    const maxWave = (cols + rows) * WAVE_STEP;
    /* minden elem annyi késleltetést kap, amennyi idő alatt a hullámfront
       odaér a közepéhez – így pont akkor vált színt, amikor a kockák ott járnak */
    const nodes = Array.from(document.getElementById("root").querySelectorAll("*")).filter(el => !el.closest("[data-flip]"));
    nodes.forEach(el => {
      const r = el.getBoundingClientRect();
      const d = (Math.floor((r.left + r.width / 2) / WAVE_TILE) + Math.floor((r.top + r.height / 2) / WAVE_TILE)) * WAVE_STEP;
      el.style.transitionDelay = `${Math.max(0, Math.min(maxWave, d))}ms`;
    });
    setFlip({ from: theme, to: next, cols, rows });
    document.documentElement.classList.add("flipping");
    beginFlip(theme, next, performance.now());
    setTheme(next); applyTheme(next);
    setTimeout(() => {
      document.documentElement.classList.remove("flipping");
      nodes.forEach(el => { el.style.transitionDelay = ""; });
      endFlip(); setFlip(null); busyRef.current = false;
    }, maxWave + 650);
  }, [theme]);
  return (
    <>
      <Header ref={topRef} theme={theme} onToggle={toggle} disabled={flip !== null} />
      <Hero topRef={topRef} />
      <main>
        <Problem />
        <Lab />
        <Physics />
        <Lidar />
        <Learn />
        <Pricing />
      </main>
      <Footer />
      {flip && <FlipOverlay cfg={flip} onDone={() => setFlip(null)} />}
    </>
  );
}
