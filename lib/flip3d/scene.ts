/**
 * "Walk the flip": a low-poly neighborhood at dusk, flown through as the page
 * scrolls. One house on the block is the flip: boarded up when it goes under
 * contract, wrapped in scaffolding during the rehab, lit and sold at the end.
 *
 * Plain three.js, loaded only in the browser. Everything static is merged into
 * a handful of meshes (vertex colours, flat shading) so it runs on phones.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export type FlipStage = 'distressed' | 'rehab' | 'finished';

export interface FlipSceneHandle {
  /** 0..1 through the walk. */
  setProgress(p: number): void;
  /** Mouse drag, in -1..1 of the view, to look around. */
  setLook(x: number, y: number): void;
  resize(): void;
  /** Where the floating card should sit, in CSS pixels. */
  anchor(): { x: number; y: number; visible: boolean };
  dispose(): void;
}

// ---------------------------------------------------------------- helpers

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Paint a geometry one colour (as a vertex colour) and move it into place. */
function paint(g: THREE.BufferGeometry, color: THREE.ColorRepresentation, m?: THREE.Matrix4) {
  const geo = g.index ? g.toNonIndexed() : g;
  if (m) geo.applyMatrix4(m);
  const c = new THREE.Color(color);
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  geo.deleteAttribute('uv');
  return geo;
}

const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const E = new THREE.Euler();
function at(x: number, y: number, z: number, ry = 0, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) {
  E.set(rx, ry, rz);
  Q.setFromEuler(E);
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), Q, new THREE.Vector3(sx, sy, sz));
}

function box(w: number, h: number, d: number) {
  return new THREE.BoxGeometry(w, h, d);
}

/** A gable roof (triangular prism) along X, sitting on y=0. */
function gable(w: number, d: number, h: number) {
  const s = new THREE.Shape();
  s.moveTo(-d / 2, 0);
  s.lineTo(d / 2, 0);
  s.lineTo(0, h);
  s.lineTo(-d / 2, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false });
  g.translate(0, 0, -w / 2);
  g.rotateY(Math.PI / 2);
  return g;
}

function merged(parts: THREE.BufferGeometry[]) {
  const g = mergeGeometries(parts, false);
  if (!g) throw new Error('merge failed');
  g.computeVertexNormals();
  return g;
}

function textTexture(lines: string[], bg: string, fg: string, w = 512, h = 256) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d')!;
  x.fillStyle = bg;
  x.fillRect(0, 0, w, h);
  x.fillStyle = fg;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const size = lines.length > 1 ? 64 : 96;
  x.font = `800 ${size}px Manrope, Arial, sans-serif`;
  lines.forEach((l, i) => x.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.1));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,220,160,1)');
  g.addColorStop(0.25, 'rgba(255,190,110,0.55)');
  g.addColorStop(1, 'rgba(255,170,80,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------------------------------------------------------------- palette

const WALLS = ['#c9a98a', '#9b6f5c', '#b8826a', '#7f9497', '#d8c3a2', '#8a7f9a', '#b39468', '#c2a58f', '#a0705a', '#d0b8a8', '#6f8a78', '#b45f4c'];
const ROOFS = ['#3b3230', '#2e2a2c', '#4a3a34', '#33363a', '#40302b'];
const TRIM = '#e8e0d2';
const LIT = ['#ffc56e', '#ffb757', '#ffd798', '#ffcf86', '#ffe2b0'];
const DARK_WIN = '#1c2230';
const TREE = ['#2f4a35', '#28402f', '#36563b', '#3b5a3a'];

// ---------------------------------------------------------------- world

const FLIP = new THREE.Vector3(15, 0, -64); // the flip house's front-yard centre
const HOUSE_SPACING = 15;

interface Buckets {
  solid: THREE.BufferGeometry[];
  lit: THREE.BufferGeometry[];
  unlit: THREE.BufferGeometry[];
}

/** A neighbourhood house facing the street (front faces -x on the right side, +x on the left). */
function addHouse(b: Buckets, x: number, z: number, side: 1 | -1, r: () => number) {
  const w = 8 + r() * 3; // along street
  const d = 7 + r() * 3; // depth
  const floors = r() < 0.55 ? 2 : 1;
  const h = floors * 3.1;
  const wall = WALLS[Math.floor(r() * WALLS.length)];
  const roof = ROOFS[Math.floor(r() * ROOFS.length)];
  const ry = side === 1 ? -Math.PI / 2 : Math.PI / 2; // front faces the street
  const base = at(x, 0, z, ry);
  const T = (lx: number, ly: number, lz: number, g: THREE.BufferGeometry, color: THREE.ColorRepresentation) =>
    paint(g, color, base.clone().multiply(at(lx, ly, lz)));

  b.solid.push(T(0, h / 2, 0, box(w, h, d), wall));
  b.solid.push(T(0, h, 0, gable(w + 0.6, d + 0.8, 2 + r() * 1.4), roof));
  // porch and steps
  b.solid.push(T(0, 0.25, d / 2 + 1, box(w * 0.55, 0.5, 2), '#5d534c'));
  b.solid.push(T(0, 0.1, d / 2 + 2.3, box(1.6, 0.2, 0.8), '#776c63'));
  // door
  b.solid.push(T(0, 1.1, d / 2 + 0.02, box(1, 2.1, 0.1), '#3b2c26'));
  // windows on the front, sometimes lit
  for (let f = 0; f < floors; f++) {
    for (const wx of [-w / 2 + 1.7, w / 2 - 1.7]) {
      const lit = r() < 0.62;
      const g = paint(box(1.3, 1.5, 0.08), lit ? LIT[Math.floor(r() * LIT.length)] : DARK_WIN, base.clone().multiply(at(wx, 1.6 + f * 3.1, d / 2 + 0.05)));
      (lit ? b.lit : b.unlit).push(g);
      b.solid.push(T(wx, 0.8 + f * 3.1, d / 2 + 0.1, box(1.5, 0.12, 0.15), TRIM));
    }
  }
  // side windows
  for (let f = 0; f < floors; f++) {
    const lit = r() < 0.4;
    (lit ? b.lit : b.unlit).push(
      paint(box(0.08, 1.4, 1.2), lit ? LIT[0] : DARK_WIN, base.clone().multiply(at(w / 2 + 0.05, 1.6 + f * 3.1, 0))),
    );
  }
  // front path and lawn edge
  b.solid.push(T(0, 0.03, d / 2 + 4.6, box(1.4, 0.06, 3.8), '#6b6560'));
}

function addTree(b: Buckets, x: number, z: number, r: () => number, s = 1) {
  const h = (2.4 + r() * 1.6) * s;
  b.solid.push(paint(new THREE.CylinderGeometry(0.18 * s, 0.26 * s, h, 5), '#3a2c24', at(x, h / 2, z)));
  const c = TREE[Math.floor(r() * TREE.length)];
  const rad = (1.9 + r() * 1.2) * s;
  b.solid.push(paint(new THREE.IcosahedronGeometry(rad, 0), c, at(x, h + rad * 0.6, z, r() * 3, 1, 0.9 + r() * 0.3, 1)));
  if (r() < 0.6) b.solid.push(paint(new THREE.IcosahedronGeometry(rad * 0.7, 0), c, at(x + rad * 0.5, h + rad * 1.1, z - rad * 0.3, r() * 3)));
}

function addCar(b: Buckets, x: number, z: number, ry: number, r: () => number) {
  const col = ['#7c8794', '#2d3440', '#8a2f2f', '#c9c3b8', '#3b4b5e', '#1f2a24'][Math.floor(r() * 6)];
  const base = at(x, 0, z, ry);
  b.solid.push(paint(box(1.9, 0.75, 4.2), col, base.clone().multiply(at(0, 0.65, 0))));
  b.solid.push(paint(box(1.7, 0.65, 2.2), col, base.clone().multiply(at(0, 1.3, -0.2))));
  b.unlit.push(paint(box(1.72, 0.5, 2.0), '#2a3442', base.clone().multiply(at(0, 1.32, -0.2))));
  for (const wx of [-0.8, 0.8]) for (const wz of [-1.4, 1.4]) b.solid.push(paint(new THREE.CylinderGeometry(0.36, 0.36, 0.3, 8), '#111111', base.clone().multiply(at(wx, 0.36, wz, 0, 1, 1, 1, 0, Math.PI / 2))));
}

function addStreetLight(b: Buckets, glows: THREE.Vector3[], x: number, z: number, side: 1 | -1) {
  b.solid.push(paint(new THREE.CylinderGeometry(0.1, 0.14, 6, 6), '#2b2f36', at(x, 3, z)));
  b.solid.push(paint(box(1.6, 0.12, 0.12), '#2b2f36', at(x - side * 0.8, 6, z)));
  b.lit.push(paint(box(0.6, 0.18, 0.35), '#ffe2a8', at(x - side * 1.5, 5.92, z)));
  glows.push(new THREE.Vector3(x - side * 1.5, 5.8, z));
}

// ---------------------------------------------------------------- the flip house

function buildFlipHouse(glowTex: THREE.Texture) {
  const W = 11;
  const D = 9;
  const H = 6.2;
  const root = new THREE.Group();
  root.position.set(FLIP.x + 9, 0, FLIP.z);
  root.rotation.y = -Math.PI / 2; // faces the street (-x)

  const std = (c: THREE.ColorRepresentation) => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.9 });
  const basic = (c: THREE.ColorRepresentation) => {
    const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
    m.color.multiplyScalar(1.4);
    return m;
  };
  const add = (g: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    g.add(m);
    return m;
  };
  const windowsAt: Array<[number, number]> = [[-3.4, 1.7], [3.4, 1.7], [-3.4, 4.7], [0, 4.7], [3.4, 4.7]];

  // ---- distressed: weathered, boarded up, overgrown, a sign out front
  const distressed = new THREE.Group();
  add(distressed, box(W, H, D), std('#6c645b'), 0, H / 2, 0);
  add(distressed, gable(W + 0.6, D + 0.8, 3), std('#3a322e'), 0, H, 0, 0, 0, 0.03);
  add(distressed, box(W * 0.6, 0.45, 2.2), std('#4a413a'), 0, 0.22, D / 2 + 1.1, 0, 0, -0.04);
  for (const [wx, wy] of windowsAt) {
    add(distressed, box(1.6, 1.7, 0.1), basic('#141820'), wx, wy, D / 2 + 0.05);
    add(distressed, box(2.0, 0.22, 0.08), std('#8a6a45'), wx, wy, D / 2 + 0.14, 0, 0, 0.75);
    add(distressed, box(2.0, 0.22, 0.08), std('#7a5c3c'), wx, wy, D / 2 + 0.18, 0, 0, -0.75);
  }
  add(distressed, box(1.2, 2.3, 0.1), std('#6d5233'), 0, 1.15, D / 2 + 0.06);
  const weeds = rng(7);
  for (let i = 0; i < 26; i++) add(distressed, new THREE.IcosahedronGeometry(0.35 + weeds() * 0.6, 0), std(i % 2 ? '#3d4a2a' : '#4f5a30'), -W / 2 + weeds() * W, 0.25, D / 2 + 2 + weeds() * 6);
  const sign1 = new THREE.Group();
  add(sign1, box(0.12, 2.2, 0.12), std('#d8d2c6'), 0, 1.1, 0);
  add(sign1, new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: textTexture(['UNDER', 'CONTRACT'], '#c8392b', '#ffffff') }), 0, 1.7, 0.08);
  sign1.position.set(-W / 2 + 1.5, 0, D / 2 + 7.5);
  distressed.add(sign1);

  // ---- rehab: primer walls, scaffolding, dumpster, bright work lights
  const rehab = new THREE.Group();
  add(rehab, box(W, H, D), std('#cfc7b8'), 0, H / 2, 0);
  add(rehab, gable(W + 0.6, D + 0.8, 3), std('#5a5550'), 0, H, 0);
  add(rehab, new THREE.PlaneGeometry(W * 0.5, 2.4), std('#8aa0a8'), W / 4, H - 0.2, 0, -0.55, 0, 0); // tarp on the roof
  for (const [wx, wy] of windowsAt) add(rehab, box(1.6, 1.7, 0.1), basic('#eaf2ff'), wx, wy, D / 2 + 0.05);
  const pipe = std('#c99a2e');
  for (let i = 0; i <= 5; i++) add(rehab, new THREE.CylinderGeometry(0.07, 0.07, H + 1.5, 5), pipe, -W / 2 + (i * W) / 5, (H + 1.5) / 2, D / 2 + 1.3);
  for (const y of [1.5, 3.2, 4.9, 6.6]) {
    add(rehab, new THREE.CylinderGeometry(0.06, 0.06, W, 5), pipe, 0, y, D / 2 + 1.3, 0, 0, Math.PI / 2);
    add(rehab, box(W, 0.08, 1.1), std('#8b6a3e'), 0, y - 0.06, D / 2 + 1.0);
  }
  const dumpster = new THREE.Group();
  add(dumpster, box(2.6, 1.6, 5.2), std('#2f6040'), 0, 0.8, 0);
  const deb = rng(3);
  for (let i = 0; i < 9; i++) add(dumpster, box(0.4 + deb() * 1.2, 0.2 + deb() * 0.4, 0.3 + deb() * 0.6), std(['#8b6a3e', '#a9a39a', '#5c534b'][i % 3]), -0.8 + deb() * 1.6, 1.7 + deb() * 0.3, -2 + deb() * 4, deb(), deb(), deb());
  dumpster.position.set(W / 2 + 2.5, 0, D / 2 + 5);
  rehab.add(dumpster);
  const sign2 = new THREE.Group();
  add(sign2, box(0.12, 2.2, 0.12), std('#d8d2c6'), 0, 1.1, 0);
  add(sign2, new THREE.PlaneGeometry(2.6, 1.3), new THREE.MeshBasicMaterial({ map: textTexture(['REHAB IN', 'PROGRESS'], '#e2a92f', '#141414') }), 0, 1.7, 0.08);
  sign2.position.set(-W / 2 + 1.5, 0, D / 2 + 7.5);
  rehab.add(sign2);

  // ---- finished: fresh paint, new roof, every light on, landscaped, SOLD
  const finished = new THREE.Group();
  add(finished, box(W, H, D), std('#e9e2d3'), 0, H / 2, 0);
  add(finished, gable(W + 0.8, D + 1, 3.2), std('#23272e'), 0, H, 0);
  add(finished, box(W * 0.6, 0.45, 2.2), std('#8c7a69'), 0, 0.22, D / 2 + 1.1);
  for (const x of [-W * 0.27, W * 0.27]) add(finished, box(0.25, 2.6, 0.25), std('#ffffff'), x, 1.7, D / 2 + 2);
  add(finished, box(W * 0.62, 0.2, 2.5), std('#23272e'), 0, 3.05, D / 2 + 1.1);
  for (const [wx, wy] of windowsAt) {
    add(finished, box(1.6, 1.7, 0.1), basic('#ffc56e'), wx, wy, D / 2 + 0.05);
    add(finished, box(1.9, 0.14, 0.18), std('#ffffff'), wx, wy - 0.95, D / 2 + 0.1);
  }
  add(finished, box(1.2, 2.3, 0.1), std('#1f3b4d'), 0, 1.15, D / 2 + 0.06);
  const lamp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  lamp.scale.set(3, 3, 1);
  lamp.position.set(1.1, 2.6, D / 2 + 0.4);
  finished.add(lamp);
  add(finished, new THREE.PlaneGeometry(W + 6, 9), std('#3e6b3c'), 0, 0.04, D / 2 + 5.5, -Math.PI / 2);
  const sh = rng(11);
  for (let i = 0; i < 10; i++) add(finished, new THREE.IcosahedronGeometry(0.55 + sh() * 0.3, 0), std('#2f5a34'), -W / 2 + 0.6 + (i * (W - 1.2)) / 9, 0.45, D / 2 + 0.9);
  const sign3 = new THREE.Group();
  add(sign3, box(0.12, 2.2, 0.12), std('#ffffff'), 0, 1.1, 0);
  add(sign3, new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: textTexture(['SOLD'], '#d9a531', '#141414') }), 0, 1.7, 0.08);
  sign3.position.set(-W / 2 + 1.5, 0, D / 2 + 7.5);
  finished.add(sign3);

  // ---- the gold outline that marks the flip, like a highlighted listing
  const outline = new THREE.LineSegments(
    new THREE.EdgesGeometry(box(W + 0.3, H + 0.3, D + 0.3)),
    new THREE.LineBasicMaterial({ color: '#f0c25a', transparent: true, opacity: 0.0 }),
  );
  outline.position.y = H / 2;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(9, 9.6, 48),
    new THREE.MeshBasicMaterial({ color: '#f0c25a', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, 0.06, D / 2 + 2);
  root.add(distressed, rehab, finished, outline, ring);

  return { root, stages: { distressed, rehab, finished }, outline, ring, height: H };
}

// ---------------------------------------------------------------- camera path

/** One shot per chapter: where the camera is and what it looks at. */
const SHOTS: Array<{ pos: [number, number, number]; look: [number, number, number] }> = [
  { pos: [26, 24, 52], look: [-4, 2, -90] }, // arrival: above the street, looking into the sunset
  { pos: [-2, 4.2, 30], look: [4, 3, -40] }, // the street
  { pos: [-4, 3.6, -48], look: [22, 3.5, -66] }, // the house, under contract
  { pos: [-7, 9, -78], look: [22, 3, -63] }, // the close: around the corner
  { pos: [3, 5, -54], look: [23, 4, -64] }, // the rehab
  { pos: [1, 4.2, -80], look: [22, 4, -62] }, // the draws: three-quarter view of the scaffold
  { pos: [-2, 3.4, -50], look: [22, 3.4, -66] }, // the sale
  { pos: [44, 40, -6], look: [10, 0, -70] }, // the picture: rise back up
];

export const CHAPTER_COUNT = SHOTS.length;

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

export function stageAt(p: number): FlipStage {
  const c = p * (SHOTS.length - 1);
  if (c < 3.55) return 'distressed';
  if (c < 5.55) return 'rehab';
  return 'finished';
}

// ---------------------------------------------------------------- scene

export function createFlipScene(canvas: HTMLCanvasElement, opts: { lowPower?: boolean } = {}): FlipSceneHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !opts.lowPower, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.lowPower ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const fogColor = new THREE.Color('#2a2140');
  scene.fog = new THREE.Fog(fogColor, 70, 300);
  const camera = new THREE.PerspectiveCamera(48, 1, 0.5, 900);

  // Dusk sky: deep indigo overhead to an amber horizon.
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(600, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {},
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `varying vec3 vP;
        void main(){
          float h = vP.y;
          vec3 top = vec3(0.07,0.06,0.16);
          vec3 mid = vec3(0.26,0.17,0.36);
          vec3 low = vec3(0.93,0.55,0.33);
          vec3 c = mix(low, mid, smoothstep(-0.02, 0.18, h));
          c = mix(c, top, smoothstep(0.18, 0.6, h));
          gl_FragColor = vec4(c, 1.0);
        }`,
    }),
  );
  scene.add(sky);

  scene.add(new THREE.HemisphereLight('#a79be0', '#2a1f2a', 1.6));
  scene.add(new THREE.AmbientLight('#ffd3a8', 0.35));
  const moon = new THREE.DirectionalLight('#c4ccff', 1.1);
  moon.position.set(-60, 90, 40);
  scene.add(moon);
  const sunset = new THREE.DirectionalLight('#ff9a5a', 1.4);
  sunset.position.set(80, 18, -200);
  scene.add(sunset);

  const r = rng(42);
  const b: Buckets = { solid: [], lit: [], unlit: [] };
  const glows: THREE.Vector3[] = [];

  // ground, road, sidewalks, markings
  b.solid.push(paint(new THREE.PlaneGeometry(900, 900), '#1d2a22', at(0, -0.02, -100, 0, 1, 1, 1, -Math.PI / 2)));
  b.solid.push(paint(box(10, 0.05, 420), '#24262b', at(0, 0, -100)));
  b.solid.push(paint(box(420, 0.05, 10), '#24262b', at(0, 0.002, -96)));
  for (const s of [-1, 1]) {
    b.solid.push(paint(box(3, 0.22, 420), '#5d5a57', at(s * 6.5, 0.1, -100)));
    b.lit.push(paint(box(0.14, 0.02, 420), '#d8a93a', at(s * 0.16, 0.04, -100)));
  }
  for (let z = 100; z > -300; z -= 9) b.unlit.push(paint(box(0.18, 0.02, 3.5), '#8a8780', at(4.6, 0.04, z)));
  for (let i = -4; i <= 4; i++) b.unlit.push(paint(box(0.9, 0.03, 3.2), '#cfccc4', at(i * 1.1, 0.045, -88.5)));

  // the street of houses (both sides), with a second row behind
  for (let z = 70; z > -280; z -= HOUSE_SPACING) {
    for (const side of [1, -1] as const) {
      if (side === 1 && Math.abs(z - FLIP.z) < HOUSE_SPACING / 2) continue; // the flip's lot
      if (Math.abs(z + 96) < 9) continue; // the cross street
      addHouse(b, side * (20 + r() * 1.5), z + r() * 2, side, r);
      if (!opts.lowPower || r() < 0.5) addHouse(b, side * (42 + r() * 3), z + 6 + r() * 3, side, r);
      const nearFlip = side === 1 && Math.abs(z + 6 - FLIP.z) < 20; // keep the view of the flip clear
      if (r() < 0.75 && !nearFlip) addTree(b, side * 9.6, z + 6, r);
      if (r() < 0.6) addTree(b, side * (31 + r() * 3), z + r() * 8, r, 1.25);
      if (r() < 0.22) addCar(b, side * 3.6, z + 3, side === 1 ? 0 : Math.PI, r);
    }
    if (Math.abs(z - 4 - FLIP.z) > 12) addStreetLight(b, glows, 8.2, z - 4, 1);
    addStreetLight(b, glows, -8.2, z + 3, -1);
  }
  // tree line on the horizon
  for (let i = 0; i < (opts.lowPower ? 90 : 180); i++) {
    const a = r() * Math.PI * 2;
    const d = 120 + r() * 160;
    addTree(b, Math.cos(a) * d, -100 + Math.sin(a) * d, r, 2 + r() * 1.5);
  }

  const solid = new THREE.Mesh(merged(b.solid), new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95 }));
  const litMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  litMat.color.setScalar(1.35);
  const lit = new THREE.Mesh(merged(b.lit), litMat);
  const unlit = new THREE.Mesh(merged(b.unlit), new THREE.MeshBasicMaterial({ vertexColors: true }));
  scene.add(solid, lit, unlit);
  b.solid.length = b.lit.length = b.unlit.length = 0;

  // street-light glow
  const glowTex = glowTexture();
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.9 });
  const poolMat = new THREE.MeshBasicMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.35 });
  const poolGeo = new THREE.PlaneGeometry(9, 9);
  for (const g of glows) {
    const s = new THREE.Sprite(glowMat);
    s.position.copy(g);
    s.scale.set(4, 4, 1);
    scene.add(s);
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(g.x, 0.06, g.z);
    scene.add(pool);
  }

  // two cars that actually drive
  const movers: Array<{ mesh: THREE.Group; speed: number; lane: number }> = [];
  for (const [lane, speed, col] of [[2.4, -9, '#c9c3b8'], [-2.4, 7, '#3b4b5e']] as const) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(box(1.9, 0.75, 4.2), new THREE.MeshStandardMaterial({ color: col, flatShading: true }));
    body.position.y = 0.65;
    const cab = new THREE.Mesh(box(1.7, 0.65, 2.2), new THREE.MeshStandardMaterial({ color: col, flatShading: true }));
    cab.position.set(0, 1.3, 0.2);
    const head = new THREE.Mesh(box(1.6, 0.25, 0.1), new THREE.MeshBasicMaterial({ color: '#fff3d0' }));
    head.position.set(0, 0.7, speed < 0 ? -2.12 : 2.12);
    const tail = new THREE.Mesh(box(1.6, 0.22, 0.1), new THREE.MeshBasicMaterial({ color: '#ff3b30' }));
    tail.position.set(0, 0.7, speed < 0 ? 2.12 : -2.12);
    g.add(body, cab, head, tail);
    g.position.set(lane, 0, r() * -200);
    scene.add(g);
    movers.push({ mesh: g, speed, lane });
  }

  const flip = buildFlipHouse(glowTex);
  scene.add(flip.root);

  // ---------------------------------------------------------------- state
  let progress = 0;
  let target = 0;
  const look = new THREE.Vector2();
  const lookTarget = new THREE.Vector2();
  let w = 1;
  let h = 1;
  let raf = 0;
  let last = performance.now();
  let stage: FlipStage = 'distressed';
  const stageScale = { distressed: 1, rehab: 0, finished: 0 } as Record<FlipStage, number>;
  const tmpPos = new THREE.Vector3();
  const tmpLook = new THREE.Vector3();
  const anchorWorld = new THREE.Vector3();
  const anchorScreen = { x: 0, y: 0, visible: false };

  const posCurve = new THREE.CatmullRomCurve3(SHOTS.map((s) => new THREE.Vector3(...s.pos)), false, 'centripetal');
  const lookCurve = new THREE.CatmullRomCurve3(SHOTS.map((s) => new THREE.Vector3(...s.look)), false, 'centripetal');

  function placeCamera(p: number, t: number) {
    const n = SHOTS.length - 1;
    // Ease within each chapter so the camera settles on each shot.
    const c = p * n;
    const i = Math.min(n - 1, Math.floor(c));
    const f = smooth(Math.min(1, c - i));
    const u = (i + f) / n;
    posCurve.getPoint(u, tmpPos);
    lookCurve.getPoint(u, tmpLook);
    // Arrival drifts slowly so the opening frame is alive.
    if (p < 0.08) {
      const a = t * 0.00005;
      tmpPos.x += Math.sin(a * 3) * 6;
      tmpPos.z += Math.cos(a * 3) * 4;
    }
    camera.position.copy(tmpPos);
    camera.lookAt(tmpLook);
    camera.rotateY(-look.x * 0.35);
    camera.rotateX(look.y * 0.18);
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    progress += (target - progress) * Math.min(1, dt * 4.5);
    look.lerp(lookTarget, Math.min(1, dt * 5));
    placeCamera(progress, now);

    // house stages grow in and out
    const want = stageAt(progress);
    if (want !== stage) stage = want;
    for (const k of ['distressed', 'rehab', 'finished'] as FlipStage[]) {
      stageScale[k] += ((k === stage ? 1 : 0) - stageScale[k]) * Math.min(1, dt * 6);
      const g = flip.stages[k];
      g.visible = stageScale[k] > 0.02;
      g.scale.setScalar(0.92 + stageScale[k] * 0.08);
      g.position.y = (1 - stageScale[k]) * -2;
    }
    // highlight the flip once we're on the street
    const c = progress * (SHOTS.length - 1);
    const hi = Math.min(1, Math.max(0, c - 1.2)) * (c < 6.6 ? 1 : Math.max(0, 7 - c) * 2.5);
    const pulse = 0.55 + Math.sin(now * 0.003) * 0.25;
    (flip.outline.material as THREE.LineBasicMaterial).opacity = hi * pulse;
    (flip.ring.material as THREE.MeshBasicMaterial).opacity = hi * 0.6 * pulse;

    for (const m of movers) {
      m.mesh.position.z += m.speed * dt;
      if (m.mesh.position.z < -280) m.mesh.position.z = 90;
      if (m.mesh.position.z > 90) m.mesh.position.z = -280;
    }

    // the floating card's anchor: above the flip's porch roof
    flip.root.localToWorld(anchorWorld.set(-2, flip.height + 2.5, 3));
    const v = anchorWorld.clone().project(camera);
    anchorScreen.visible = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
    anchorScreen.x = (v.x * 0.5 + 0.5) * w;
    anchorScreen.y = (-v.y * 0.5 + 0.5) * h;

    if (composer) composer.render();
    else renderer.render(scene, camera);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    renderer.setSize(w, h, false);
    composer?.setSize(w, h);
    bloom?.resolution.set(w, h);
    camera.aspect = w / h;
    camera.fov = w < 700 ? 62 : 48;
    camera.updateProjectionMatrix();
  }

  // Bloom makes the windows and street lights glow (skipped on phones).
  let composer: EffectComposer | null = null;
  let bloom: UnrealBloomPass | null = null;
  if (!opts.lowPower) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.75, 0.55, 0.82);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }

  resize();
  raf = requestAnimationFrame(frame);

  return {
    setProgress(p) {
      target = Math.min(1, Math.max(0, p));
    },
    setLook(x, y) {
      lookTarget.set(x, y);
    },
    resize,
    anchor: () => anchorScreen,
    dispose() {
      cancelAnimationFrame(raf);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose?.();
      });
      composer?.dispose();
      renderer.dispose();
    },
  };
}
