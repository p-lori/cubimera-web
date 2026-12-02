import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const COARSE = matchMedia("(pointer: coarse)").matches;
export const dispose = g => { g.traverse(o => { o.geometry?.dispose(); }); g.clear(); };
export const INK = 0x111111, BLUE = 0x0a6cff, ORANGE = 0xff5a1f;

/* ============ a reusable folding-solid scene ============ */
export function makeScene(canvas, { orbit = true, autoRotate = true, grid = true } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  camera.position.set(14, 11, 16);
  scene.add(new THREE.AmbientLight(0xffffff, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-6, 12, 8); scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 0.8); fill.position.set(8, 4, -6); scene.add(fill);
  if (grid) {
    const g = new THREE.GridHelper(40, 40, 0xc9c5b8, 0xdedad0); g.position.y = -0.01; scene.add(g);
  }
  const root = new THREE.Group(); scene.add(root);
  let controls = null;
  const stopRotate = () => { controls.autoRotate = false; };
  if (orbit) {
    controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true; controls.enablePan = false; controls.minDistance = 8; controls.maxDistance = 45;
    controls.autoRotate = autoRotate && !REDUCED; controls.autoRotateSpeed = 1.1;
    if (COARSE) canvas.style.touchAction = "pan-y";   // let the page scroll on phones
    controls.target.set(0, 3, 0);
    canvas.addEventListener("pointerdown", stopRotate);
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();
  let onScreen = true;
  const io = new IntersectionObserver(es => es.forEach(e => onScreen = e.isIntersecting), { rootMargin: "120px" });
  io.observe(canvas);
  return {
    renderer, scene, camera, root, controls,
    get visible() { return onScreen && !document.hidden; },
    render() { controls?.update(); renderer.render(scene, camera); },
    destroy() {
      ro.disconnect(); io.disconnect();
      if (controls) { canvas.removeEventListener("pointerdown", stopRotate); controls.dispose(); }
      dispose(root); renderer.dispose();
    },
  };
}

export const drawMat = new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false });
export const labMat = new THREE.MeshLambertMaterial({ color: BLUE, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false });
export const dimMat = new THREE.LineBasicMaterial({ color: 0xc23d0c });
export const faceMat = new THREE.MeshStandardMaterial({ color: BLUE, roughness: 0.55, metalness: 0.0, transparent: true, opacity: 0.82, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
export const edgeMat = new THREE.LineBasicMaterial({ color: INK });

export function buildPoly(group, polys, mat = faceMat) {
  const pos = [], edges = [];
  for (const poly of polys) {
    for (let i = 1; i < poly.length - 1; i++) pos.push(...poly[0].toArray(), ...poly[i].toArray(), ...poly[i + 1].toArray());
    for (let i = 0; i < poly.length; i++) edges.push(...poly[i].toArray(), ...poly[(i + 1) % poly.length].toArray());
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  group.add(new THREE.Mesh(g, mat));
  const eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.Float32BufferAttribute(edges, 3));
  group.add(new THREE.LineSegments(eg, edgeMat));
}
