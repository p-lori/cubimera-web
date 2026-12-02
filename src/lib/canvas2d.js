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

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, color); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
export function arrow(ctx, x1, y1, x2, y2, color, w = 2.5) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return;
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * 8, y2 - Math.sin(a) * 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(a - 0.45) * 11, y2 - Math.sin(a - 0.45) * 11); ctx.lineTo(x2 - Math.cos(a + 0.45) * 11, y2 - Math.sin(a + 0.45) * 11); ctx.fill();
}
export function bg(ctx, w, h) {
  ctx.fillStyle = "#0b3d91"; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(255,255,255,0.11)"; ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 20) { ctx.beginPath(); ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); ctx.stroke(); }
  for (let y = 0; y < h; y += 20) { ctx.beginPath(); ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); ctx.stroke(); }
}
export const mono = s => `500 ${s}px "IBM Plex Mono", monospace`;
