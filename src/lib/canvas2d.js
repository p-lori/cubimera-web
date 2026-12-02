/* helpers shared by the 2D physics and LiDAR canvases */
export function setupCanvas(c) {
  const ctx = c.getContext("2d");
  const fit = () => { const r = c.getBoundingClientRect(); c.width = r.width * devicePixelRatio; c.height = r.height * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); };
  const ro = new ResizeObserver(fit); ro.observe(c); fit();
  return { ctx, stop: () => ro.disconnect() };
}

// is the canvas (almost) on screen?
export function watchVisible(el) {
  let on = false;
  const io = new IntersectionObserver(es => es.forEach(e => { on = e.isIntersecting; }), { rootMargin: "100px" });
  io.observe(el);
  return { get on() { return on; }, stop: () => io.disconnect() };
}

// requestAnimationFrame loop with a stop handle
export function animate(step) {
  let id = requestAnimationFrame(function loop(now) { step(now); id = requestAnimationFrame(loop); });
  return () => cancelAnimationFrame(id);
}

/* világos módban a vásznak is világosak */
export const isLight = () => typeof document !== "undefined" && document.documentElement.dataset.theme === "light";

/* hullám-szinkron: téma-váltáskor a flip-kockák hullámfrontja söpör végig,
   a vásznak akkor váltanak, amikor a front odaér a közepükhöz */
export const WAVE_TILE = 72, WAVE_STEP = 24;
let flipInfo = null;
export function beginFlip(from, to, t0) { flipInfo = { from, to, t0 }; }
export function endFlip() { flipInfo = null; }
export function isLightAt(el) {
  const light = typeof document !== "undefined" && document.documentElement.dataset.theme === "light";
  if (!flipInfo || !el || typeof el.getBoundingClientRect !== "function") return light;
  const r = el.getBoundingClientRect();
  const d = (Math.floor((r.left + r.width / 2) / WAVE_TILE) + Math.floor((r.top + r.height / 2) / WAVE_TILE)) * WAVE_STEP;
  return (performance.now() - flipInfo.t0) >= d ? flipInfo.to === "light" : flipInfo.from === "light";
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, color); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, 7); ctx.fill();
  ctx.fillStyle = isLight() ? "#151517" : "#fff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
export function arrow(ctx, x1, y1, x2, y2, color, w = 2.5) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return;
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * 8, y2 - Math.sin(a) * 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(a - 0.45) * 11, y2 - Math.sin(a - 0.45) * 11); ctx.lineTo(x2 - Math.cos(a + 0.45) * 11, y2 - Math.sin(a + 0.45) * 11); ctx.fill();
}
/* sima téma-átmenet a 2D-vásznakra: amikor a hullám odaér a vászonhoz,
   a kép nem vág át egyből, hanem ~0.45 s alatt áttűnik az új témába */
export function xfade(c, dt, targetLi, draw) {
  let st = c._xfade;
  if (!st || (st.shown === targetLi && st.a <= 0)) { c._xfade = { shown: targetLi, a: 0 }; draw(targetLi); return; }
  if (st.shown !== targetLi) {
    st.a = Math.min(1, st.a + Math.max(dt, 0) / 0.45);
    draw(st.shown);
    const ctx = c.getContext("2d");
    ctx.save(); ctx.globalAlpha = st.a; draw(targetLi); ctx.restore();
    if (st.a >= 1) { st.shown = targetLi; st.a = 0; }
    return;
  }
  st.a = 0; draw(targetLi);
}

export function bg(ctx, w, h, li = isLight()) {
  ctx.fillStyle = li ? "#eae8e2" : "#000000"; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = li ? "rgba(0,0,0,0.10)" : "rgba(255,255,255,0.11)"; ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 20) { ctx.beginPath(); ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); ctx.stroke(); }
  for (let y = 0; y < h; y += 20) { ctx.beginPath(); ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); ctx.stroke(); }
}
export const mono = s => `500 ${s}px "IBM Plex Mono", monospace`;
