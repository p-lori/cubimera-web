import * as THREE from "three";

/* ============ net geometry (same hinge algorithm as the app) ============ */
export function regularPolygon(n, a) {
  const R = a / (2 * Math.sin(Math.PI / n)), out = [];
  for (let k = 0; k < n; k++) { const t = -Math.PI / 2 - Math.PI / n + 2 * Math.PI * k / n; out.push([R * Math.cos(t), R * Math.sin(t)]); }
  return out;
}
export const rect = (a, b) => [[-a / 2, -b / 2], [a / 2, -b / 2], [a / 2, b / 2], [-a / 2, b / 2]];
const sub2 = (p, q) => [p[0] - q[0], p[1] - q[1]], add2 = (p, q) => [p[0] + q[0], p[1] + q[1]], mul2 = (p, s) => [p[0] * s, p[1] * s];
const len2 = p => Math.hypot(p[0], p[1]), norm2 = p => mul2(p, 1 / len2(p)), dot2 = (p, q) => p[0] * q[0] + p[1] * q[1];

export function prism(base, h) {
  const n = base.length, faces = [{ poly: base, parent: -1, role: "base" }];
  const interior = i => { const p = base[(i - 1 + n) % n], c = base[i], q = base[(i + 1) % n]; const u = norm2(sub2(p, c)), v = norm2(sub2(q, c)); return Math.acos(Math.max(-1, Math.min(1, dot2(u, v)))); };
  const e0a = base[0], e0b = base[1], dir = norm2(sub2(e0b, e0a)), out = [dir[1], -dir[0]];
  const rectAt = (x0, L) => { const p0 = add2(e0a, mul2(dir, x0)), p1 = add2(e0a, mul2(dir, x0 + L)); return [p0, p1, add2(p1, mul2(out, h)), add2(p0, mul2(out, h))]; };
  const lens = base.map((_, i) => len2(sub2(base[(i + 1) % n], base[i])));
  faces.push({ poly: rectAt(0, lens[0]), parent: 0, hinge: [e0a, e0b], angle: Math.PI / 2 });
  const right = Math.floor(n / 2);
  let x = lens[0], parent = 1;
  for (let k = 1; k <= Math.max(1, right) && k < n; k++) { const r = rectAt(x, lens[k]); faces.push({ poly: r, parent, hinge: [r[0], r[3]], angle: Math.PI - interior(k) }); parent = faces.length - 1; x += lens[k]; }
  x = 0; parent = 1;
  for (let k = n - 1; k > right; k--) { const r = rectAt(x - lens[k], lens[k]); faces.push({ poly: r, parent, hinge: [r[1], r[2]], angle: Math.PI - interior((k + 1) % n) }); parent = faces.length - 1; x -= lens[k]; }
  const top = base.map(p => { const d = sub2(p, e0a); const along = dot2(d, dir), perp = dot2(d, out); return add2(add2(e0a, mul2(dir, along)), mul2(out, h - perp)); });
  faces.push({ poly: top, parent: 1, hinge: [add2(e0a, mul2(out, h)), add2(e0b, mul2(out, h))], angle: Math.PI / 2, role: "top" });
  return faces;
}
export function pyramid(base, h) {
  const n = base.length, faces = [{ poly: base, parent: -1, role: "base" }];
  const c = base.reduce((s, p) => add2(s, p), [0, 0]).map(v => v / n);
  for (let i = 0; i < n; i++) {
    const a = base[i], b = base[(i + 1) % n], mid = mul2(add2(a, b), 0.5), dir = norm2(sub2(b, a)), out = [dir[1], -dir[0]];
    const rho = Math.abs(dot2(sub2(mid, c), out)), slant = Math.hypot(h, rho);
    faces.push({ poly: [a, b, add2(mid, mul2(out, slant))], parent: 0, hinge: [a, b], angle: Math.PI - Math.atan2(h, rho) });
  }
  return faces;
}
export function foldFaces(faces, t) {
  const mats = faces.map(() => new THREE.Matrix4());
  const depth = faces.map(() => 0);
  faces.forEach((f, i) => { if (f.parent >= 0) depth[i] = depth[f.parent] + 1; });
  const maxD = Math.max(1, ...depth);
  return faces.map((f, i) => {
    if (f.parent >= 0) {
      const [h0, h1] = f.hinge;
      const axis = new THREE.Vector3(h1[0] - h0[0], h1[1] - h0[1], 0).normalize();
      const piv = new THREE.Vector3(h0[0], h0[1], 0);
      const cen = f.poly.reduce((s, p) => add2(s, p), [0, 0]).map(v => v / f.poly.length);
      const test = new THREE.Vector3(cen[0], cen[1], 0).sub(piv).applyAxisAngle(axis, 0.1);
      const sign = test.z >= 0 ? 1 : -1;
      const start = maxD > 1 ? (depth[i] - 1) / maxD * 0.55 : 0;
      let local = Math.min(1, Math.max(0, (t - start) / (1 - start)));
      local = local * local * (3 - 2 * local);
      const m = new THREE.Matrix4().makeTranslation(piv.x, piv.y, 0)
        .multiply(new THREE.Matrix4().makeRotationAxis(axis, sign * f.angle * local))
        .multiply(new THREE.Matrix4().makeTranslation(-piv.x, -piv.y, 0));
      mats[i] = mats[f.parent].clone().multiply(m);
    }
    // net coords (x,y,z-up) → three (x, z, -y)
    return f.poly.map(p => { const v = new THREE.Vector3(p[0], p[1], 0).applyMatrix4(mats[i]); return new THREE.Vector3(v.x, v.z, -v.y); });
  });
}

/* ============ round solids for the hero: patches that morph from net (t = 0) to solid (t = 1) ============ */
export function cylPatches(r, h) {
  const L = 2 * Math.PI * r;
  const strip = (uu, v, t) => {
    const s = (uu - 0.5) * L, rho = r / Math.max(t, 1e-4), ang = s / rho;
    const cx = rho * Math.sin(ang), cy = -r + rho - rho * Math.cos(ang), nx = Math.sin(ang), ny = -Math.cos(ang), psi = Math.PI / 2 * t;
    return [cx + v * h * Math.cos(psi) * nx, cy + v * h * Math.cos(psi) * ny, v * h * Math.sin(psi)];
  };
  return [
    { nu: 48, nv: 1, pos: (u, v) => { const a = 2 * Math.PI * u; return [v * r * Math.cos(a), v * r * Math.sin(a), 0]; }, edges: [0, 0, 0, 1] },
    { nu: 64, nv: 4, pos: strip, edges: [1, 1, 0, 0] },
    { nu: 48, nv: 1, pos: (u, v, t) => {
        const p = strip(0.5, 1, t), psi = Math.PI / 2 * t, fy = -Math.cos(2 * psi), fz = Math.sin(2 * psi), a = 2 * Math.PI * u;
        const X = v * r * Math.cos(a), Y = v * r * Math.sin(a);
        return [p[0] + X, p[1] + fy * (r + Y), p[2] + fz * (r + Y)];
      }, edges: [0, 0, 0, 1] },
  ];
}
export const ease3 = t => t * t * (3 - 2 * t);
export function conePatches(r, h) {
  const s = Math.hypot(r, h), al = 2 * Math.PI * r / s, A = [0, -r - s];
  return [
    { nu: 48, nv: 1, pos: (u, v) => { const a = 2 * Math.PI * u; return [v * r * Math.cos(a), v * r * Math.sin(a), 0]; }, edges: [0, 0, 0, 1] },
    { nu: 64, nv: 6, pos: (u, v, t) => {
        const fa = u * al - al / 2, d = v * s, e = ease3(t);
        const fl = [A[0] + d * Math.sin(fa), A[1] + d * Math.cos(fa), 0];
        const phi = -Math.PI / 2 + fa * 2 * Math.PI / al;
        const fo = [r * Math.cos(phi) * v, r * Math.sin(phi) * v, h * (1 - v)];
        return [fl[0] * (1 - e) + fo[0] * e, fl[1] * (1 - e) + fo[1] * e, fo[2] * e + Math.sin(Math.PI * t) * 0.25 * h * v];
      }, edges: [1, 1, 0, 0] },
  ];
}
export function spherePatches(r) {
  const G = 12, w = 2 * Math.PI * r / G;
  return Array.from({ length: G }, (_, g) => ({ nu: 3, nv: 18, edges: [1, 1, 0, 0], pos: (u, v, t) => {
    const lat = (v - 0.5) * Math.PI, lon = 2 * Math.PI * g / G + (u - 0.5) * 2 * Math.PI / G, e = ease3(t);
    const fo = [r * Math.cos(lat) * Math.cos(lon), r * Math.cos(lat) * Math.sin(lon), r + r * Math.sin(lat)];
    const fl = [(g - G / 2 + 0.5) * w + (u - 0.5) * w * Math.cos(lat), (v - 0.5) * Math.PI * r, 0];
    return fl.map((x, i) => x * (1 - e) + fo[i] * e);
  } }));
}
// net coords (x, y, z-up) → three.js (x, z, -y)
export const toThree = p => new THREE.Vector3(p[0], p[2], -p[1]);
export function patchGeometry(patches, t) {
  const pos = [], idx = [], edges = [];
  for (const P of patches) {
    const base = pos.length / 3, grid = [];
    for (let i = 0; i <= P.nu; i++) { const col = []; for (let j = 0; j <= P.nv; j++) { const v = toThree(P.pos(i / P.nu, j / P.nv, t)); pos.push(v.x, v.y, v.z); col.push(v); } grid.push(col); }
    const W = P.nv + 1;
    for (let i = 0; i < P.nu; i++) for (let j = 0; j < P.nv; j++) { const a = base + i * W + j, b = base + (i + 1) * W + j; idx.push(a, b, b + 1, a, b + 1, a + 1); }
    const line = pts => { for (let k = 0; k < pts.length - 1; k++) if (pts[k].distanceTo(pts[k + 1]) > 1e-5) edges.push(...pts[k].toArray(), ...pts[k + 1].toArray()); };
    if (P.edges[0]) line(grid[0]);
    if (P.edges[1]) line(grid[P.nu]);
    if (P.edges[2]) line(grid.map(c => c[0]));
    if (P.edges[3]) line(grid.map(c => c[P.nv]));
  }
  return { pos, idx, edges };
}
