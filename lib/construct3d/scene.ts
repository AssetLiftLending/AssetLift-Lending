/**
 * "Watch the build": one concept house going up on an empty lot at dusk, from
 * bare land to staked plans, foundation, framing, dried-in and finished, as
 * the page scrolls. The house comes from the anonymized concept geometry in
 * ./geometry; the street around it is generic.
 *
 * Plain three.js, loaded only in the browser and only when the section nears
 * the screen. Static parts are merged into a few vertex-coloured meshes so it
 * runs on phones, and it stops drawing whenever the section is off screen.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { EXTERIOR_WALLS, FOOTPRINT, INTERIOR_WALLS, OPENINGS, WALL_HEIGHT, type Opening, type Rect } from './geometry';
import type { BuildShot, BuildStage } from './script';

export interface BuildSceneHandle {
  /** 0..1 through the walk. */
  setProgress(p: number): void;
  /** Mouse drag, in -1..1 of the view, to look around. */
  setLook(x: number, y: number): void;
  resize(): void;
  /** Pause drawing while the section is off screen; resume when it comes back. */
  setActive(active: boolean): void;
  dispose(): void;
}

export interface BuildSceneOptions {
  lowPower?: boolean;
  shots: BuildShot[];
  stages: BuildStage[];
}

// ---------------------------------------------------------------- helpers

/** Feet to scene units (metres). */
const S = 0.3048;
const HW = (FOOTPRINT.width / 2) * S;
const HD = (FOOTPRINT.depth / 2) * S;
/** Plan feet to world x and z: the plan's y = 0 side faces the street (+z). */
const wx = (x: number) => x * S - HW;
const wz = (y: number) => HD - y * S;
const SLAB = 0.3;
const RISE_FT = 7.5;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const E = new THREE.Euler();
const Q = new THREE.Quaternion();
function at(x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) {
  E.set(rx, ry, rz);
  Q.setFromEuler(E);
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), Q, new THREE.Vector3(1, 1, 1));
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

function box(w: number, h: number, d: number) {
  return new THREE.BoxGeometry(w, h, d);
}

/** A box spanning plan feet x0..x1, y0..y1 and heights h0..h1 (feet above the slab). */
function planBox(x0: number, y0: number, x1: number, y1: number, h0: number, h1: number, color: THREE.ColorRepresentation) {
  const w = Math.max(0.02, (x1 - x0) * S);
  const d = Math.max(0.02, (y1 - y0) * S);
  const h = Math.max(0.02, (h1 - h0) * S);
  return paint(box(w, h, d), color, at(wx((x0 + x1) / 2), SLAB + ((h0 + h1) / 2) * S, wz((y0 + y1) / 2)));
}

function merge(parts: THREE.BufferGeometry[]) {
  const g = mergeGeometries(parts, false);
  if (!g) throw new Error('merge failed');
  g.computeVertexNormals();
  return g;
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

// ---------------------------------------------------------------- the concept house

interface Wall {
  rect: Rect;
  ori: 'h' | 'v';
  line: number;
  a0: number;
  a1: number;
  openings: Opening[];
}

function wallsOf(rects: Rect[], withOpenings: boolean): Wall[] {
  return rects.map((rect) => {
    const [x0, y0, x1, y1] = rect;
    const ori = x1 - x0 >= y1 - y0 ? 'h' : 'v';
    const line = ori === 'h' ? (y0 + y1) / 2 : (x0 + x1) / 2;
    const a0 = ori === 'h' ? x0 : y0;
    const a1 = ori === 'h' ? x1 : y1;
    const openings = withOpenings
      ? OPENINGS.filter((o) => o.ori === ori && Math.abs(o.line - line) < 0.5 && o.from >= a0 - 0.01 && o.to <= a1 + 0.01).sort((p, q) => p.from - q.from)
      : [];
    return { rect, ori, line, a0, a1, openings };
  });
}

/** A plan box along a wall, from a to b along it, at heights h0..h1. */
function along(w: Wall, a: number, b: number, h0: number, h1: number, color: THREE.ColorRepresentation, inset = 0) {
  const [x0, y0, x1, y1] = w.rect;
  return w.ori === 'h' ? planBox(a, y0 + inset, b, y1 - inset, h0, h1, color) : planBox(x0 + inset, a, x1 - inset, b, h0, h1, color);
}

const EXTERIOR = wallsOf(EXTERIOR_WALLS, true);
const INTERIOR = wallsOf(INTERIOR_WALLS, false);

function buildHouse(glowTex: THREE.Texture) {
  const root = new THREE.Group();
  const std = () => new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.9 });
  const group = () => {
    const g = new THREE.Group();
    root.add(g);
    return g;
  };
  const mesh = (g: THREE.Group, parts: THREE.BufferGeometry[], mat: THREE.Material) => {
    if (parts.length) g.add(new THREE.Mesh(merge(parts), mat));
  };

  // -- bare land: weeds on the lot
  const weeds = group();
  const wr = rng(5);
  const weedParts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 46; i++) {
    weedParts.push(paint(new THREE.IcosahedronGeometry(0.18 + wr() * 0.32, 0), i % 2 ? '#3d4a2a' : '#4f5a30', at(-7 + wr() * 14, 0.12, -9 + wr() * 19, wr() * 3)));
  }
  mesh(weeds, weedParts, std());

  // -- plans staked out: gold lines tracing every wall on the ground, and corner stakes
  const plans = group();
  const linePts: number[] = [];
  const outline = (r: Rect, y: number) => {
    const [x0, y0, x1, y1] = r;
    const c = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    for (let i = 0; i < 4; i++) {
      const [ax, ay] = c[i];
      const [bx, by] = c[(i + 1) % 4];
      linePts.push(wx(ax), y, wz(ay), wx(bx), y, wz(by));
    }
  };
  for (const r of [...EXTERIOR_WALLS, ...INTERIOR_WALLS]) outline(r, 0.06);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePts, 3));
  const planLines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: '#f0c25a', transparent: true, opacity: 0.95 }));
  plans.add(planLines);
  const stakeParts: THREE.BufferGeometry[] = [];
  for (const [x, y] of [[-1, -1], [FOOTPRINT.width + 1, -1], [FOOTPRINT.width + 1, FOOTPRINT.depth + 1], [-1, FOOTPRINT.depth + 1]]) {
    stakeParts.push(paint(box(0.06, 0.7, 0.06), '#c9a46a', at(wx(x), 0.35, wz(y))));
    stakeParts.push(paint(box(0.08, 0.08, 0.08), '#e2553f', at(wx(x), 0.72, wz(y))));
  }
  mesh(plans, stakeParts, std());

  // -- foundation: the slab
  const foundation = group();
  mesh(foundation, [paint(box(FOOTPRINT.width * S + 0.2, SLAB, FOOTPRINT.depth * S + 0.2), '#a7a39c', at(0, SLAB / 2, 0))], std());

  // -- framing: plates, studs at 16 in. on centre, headers and sills around the openings, and roof trusses
  const framing = group();
  const wood = '#c79a5e';
  const woodDark = '#a97f4a';
  const frameParts: THREE.BufferGeometry[] = [];
  const STUD = 0.125;
  const OC = 16 / 12;
  for (const w of [...EXTERIOR, ...INTERIOR]) {
    frameParts.push(along(w, w.a0, w.a1, 0, 0.125, woodDark, 0.05));
    frameParts.push(along(w, w.a0, w.a1, WALL_HEIGHT - 0.25, WALL_HEIGHT, woodDark, 0.05));
    const inOpening = (a: number) => w.openings.some((o) => a + STUD > o.from && a < o.to);
    for (let a = w.a0; a <= w.a1 - STUD + 0.001; a += OC) {
      if (!inOpening(a)) frameParts.push(along(w, a, a + STUD, 0.125, WALL_HEIGHT - 0.25, wood, 0.05));
    }
    frameParts.push(along(w, w.a1 - STUD, w.a1, 0.125, WALL_HEIGHT - 0.25, wood, 0.05));
    for (const o of w.openings) {
      frameParts.push(along(w, o.from - STUD, o.from, 0.125, WALL_HEIGHT - 0.25, wood, 0.05));
      frameParts.push(along(w, o.to, o.to + STUD, 0.125, WALL_HEIGHT - 0.25, wood, 0.05));
      frameParts.push(along(w, o.from, o.to, o.head, o.head + 0.75, woodDark, 0.05));
      if (o.sill > 0) frameParts.push(along(w, o.from, o.to, o.sill - 0.125, o.sill, woodDark, 0.05));
    }
  }
  // trusses every 2 ft, ridge running front to back
  const slope = Math.atan2(RISE_FT, FOOTPRINT.width / 2);
  const chord = (FOOTPRINT.width / 2 + 1) / Math.cos(slope);
  for (let y = 0.1; y <= FOOTPRINT.depth - 0.1; y += 2) {
    const z = wz(y);
    const top = SLAB + WALL_HEIGHT * S;
    frameParts.push(paint(box(FOOTPRINT.width * S, 0.09, 0.05), woodDark, at(0, top + 0.045, z)));
    for (const side of [-1, 1]) {
      frameParts.push(paint(box(chord * S, 0.12, 0.05), wood, at(side * (FOOTPRINT.width / 4) * S, top + (RISE_FT / 2) * S, z, 0, 0, -side * slope)));
    }
    frameParts.push(paint(box(0.05, RISE_FT * S, 0.05), wood, at(0, top + (RISE_FT / 2) * S, z)));
  }
  mesh(framing, frameParts, std());

  // -- walls with openings: house wrap when dried in, siding and trim when finished
  const wallParts = (color: string, trim: string | null) => {
    const parts: THREE.BufferGeometry[] = [];
    for (const w of EXTERIOR) {
      let a = w.a0;
      for (const o of w.openings) {
        if (o.from > a) parts.push(along(w, a, o.from, 0, WALL_HEIGHT, color));
        if (o.sill > 0) parts.push(along(w, o.from, o.to, 0, o.sill, color));
        parts.push(along(w, o.from, o.to, o.head, WALL_HEIGHT, color));
        if (trim) {
          parts.push(along(w, o.from - 0.25, o.to + 0.25, o.head, o.head + 0.33, trim, -0.06));
          if (o.sill > 0) parts.push(along(w, o.from - 0.2, o.to + 0.2, o.sill - 0.2, o.sill, trim, -0.08));
        }
        a = o.to;
      }
      if (a < w.a1) parts.push(along(w, a, w.a1, 0, WALL_HEIGHT, color));
    }
    // gable ends, front and back
    const tri = new THREE.Shape();
    tri.moveTo(-HW, 0);
    tri.lineTo(HW, 0);
    tri.lineTo(0, RISE_FT * S);
    tri.lineTo(-HW, 0);
    for (const y of [0.25, FOOTPRINT.depth - 0.25]) {
      const g = new THREE.ExtrudeGeometry(tri, { depth: 0.15, bevelEnabled: false });
      g.translate(0, 0, -0.075);
      parts.push(paint(g, color, at(0, SLAB + WALL_HEIGHT * S, wz(y))));
    }
    // interior walls stay in, full height, so the shell reads solid through the openings
    for (const w of INTERIOR) parts.push(along(w, w.a0, w.a1, 0, WALL_HEIGHT, '#d8d2c6'));
    return parts;
  };
  const wrapped = group();
  mesh(wrapped, wallParts('#dfe3e6', null), std());
  const finished = group();
  mesh(finished, wallParts('#d9c9ad', '#f3efe7'), std());

  // -- roof: underlayment when dried in, shingles when finished
  const roofParts = (color: string) => {
    const parts: THREE.BufferGeometry[] = [];
    const len = (FOOTPRINT.depth + 2) * S;
    const top = SLAB + WALL_HEIGHT * S;
    for (const side of [-1, 1]) {
      const g = box(chord * S, 0.14, len);
      parts.push(paint(g, color, at(side * (FOOTPRINT.width / 4) * S, top + (RISE_FT / 2) * S + 0.12, 0, 0, 0, -side * slope)));
    }
    parts.push(paint(box(0.3, 0.12, len), color, at(0, top + RISE_FT * S + 0.12, 0)));
    return parts;
  };
  const roofWrap = group();
  mesh(roofWrap, roofParts('#3c3f46'), std());
  const roofDone = group();
  mesh(roofDone, roofParts('#2a2d33'), std());

  // -- glass: dark while dried in, lit warm when finished
  const glass = (lit: boolean) => {
    const parts: THREE.BufferGeometry[] = [];
    for (const w of EXTERIOR) {
      for (const o of w.openings) {
        const color = o.kind === 'door' ? (lit ? '#3a2a20' : '#2b2f36') : lit ? '#ffc56e' : '#1c2230';
        parts.push(along(w, o.from + 0.05, o.to - 0.05, o.sill + 0.05, o.head - 0.05, color, 0.15));
      }
    }
    return parts;
  };
  const windowsDark = group();
  mesh(windowsDark, glass(false), new THREE.MeshBasicMaterial({ vertexColors: true }));
  const windowsLit = group();
  const litGlass = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  litGlass.color.setScalar(1.35);
  mesh(windowsLit, glass(true), litGlass);

  // -- finished yard: lawn, walk, shrubs and a porch light
  const yard = group();
  const yr = rng(9);
  const yardParts: THREE.BufferGeometry[] = [
    paint(box(16, 0.04, 19.5), '#3e6b3c', at(0, 0.02, 0.8)),
    paint(box(1.3, 0.06, 4.6), '#a39b90', at(wx(12), 0.05, HD + 2.4)),
  ];
  for (let i = 0; i < 9; i++) {
    const x = -HW + 0.5 + (i * (HW * 2 - 1)) / 8;
    if (Math.abs(x - wx(12)) < 1.2) continue;
    yardParts.push(paint(new THREE.IcosahedronGeometry(0.45 + yr() * 0.2, 0), '#2f5a34', at(x, 0.4, HD + 0.7, yr() * 3)));
  }
  mesh(yard, yardParts, std());
  const lamp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  lamp.scale.set(2.2, 2.2, 1);
  lamp.position.set(wx(14.3), SLAB + 2.2, HD + 0.35);
  yard.add(lamp);

  // -- site work while building: a dumpster and a stack of lumber
  const site = group();
  const dr = rng(3);
  const siteParts: THREE.BufferGeometry[] = [paint(box(2.2, 1.4, 4.4), '#2f6040', at(7.2, 0.7, 3.5))];
  for (let i = 0; i < 7; i++) siteParts.push(paint(box(0.3 + dr() * 1, 0.2 + dr() * 0.3, 0.3 + dr() * 0.5), ['#8b6a3e', '#a9a39a', '#5c534b'][i % 3], at(6.6 + dr() * 1.2, 1.45 + dr() * 0.2, 2 + dr() * 3, dr(), dr())));
  for (let i = 0; i < 6; i++) siteParts.push(paint(box(0.9, 0.14, 3.6), i % 2 ? wood : woodDark, at(-7.1, 0.12 + i * 0.15, 5.5)));
  mesh(site, siteParts, std());

  // the gold ring that marks the lot
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(10.5, 11, 64),
    new THREE.MeshBasicMaterial({ color: '#f0c25a', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.05;
  root.add(ring);

  /** Every part, with the stages it shows in. Structure rises out of the ground; finishes fade over the last. */
  const parts: Array<{ g: THREE.Group; on: (s: BuildStage) => boolean; k: number; rise: boolean }> = [
    { g: weeds, on: (s) => s === 0, k: 1, rise: false },
    { g: plans, on: (s) => s === 1, k: 0, rise: false },
    { g: foundation, on: (s) => s >= 2, k: 0, rise: true },
    { g: framing, on: (s) => s === 3, k: 0, rise: true },
    { g: wrapped, on: (s) => s === 4, k: 0, rise: true },
    { g: finished, on: (s) => s === 5, k: 0, rise: false },
    { g: roofWrap, on: (s) => s === 4, k: 0, rise: false },
    { g: roofDone, on: (s) => s === 5, k: 0, rise: false },
    { g: windowsDark, on: (s) => s === 4, k: 0, rise: false },
    { g: windowsLit, on: (s) => s === 5, k: 0, rise: false },
    { g: yard, on: (s) => s === 5, k: 0, rise: false },
    { g: site, on: (s) => s >= 2 && s <= 4, k: 0, rise: false },
  ];
  for (const p of parts) p.g.visible = p.k > 0.02;

  function update(stage: BuildStage, dt: number) {
    for (const p of parts) {
      p.k += ((p.on(stage) ? 1 : 0) - p.k) * Math.min(1, dt * 5);
      p.g.visible = p.k > 0.02;
      if (p.rise) p.g.scale.set(1, Math.max(0.02, p.k), 1);
      else {
        p.g.scale.set(1, 0.7 + p.k * 0.3, 1);
        p.g.position.y = (1 - p.k) * 1.2;
      }
    }
  }

  return { root, update, ring };
}

// ---------------------------------------------------------------- the street around it

function addNeighbour(parts: { solid: THREE.BufferGeometry[]; lit: THREE.BufferGeometry[] }, x: number, z: number, facing: 1 | -1, r: () => number) {
  const walls = ['#c9a98a', '#9b6f5c', '#7f9497', '#d8c3a2', '#8a7f9a', '#b39468'];
  const w = 8 + r() * 2;
  const d = 9 + r() * 2;
  const h = r() < 0.5 ? 5.8 : 3.2;
  const ry = facing === 1 ? 0 : Math.PI;
  const base = at(x, 0, z, ry);
  const T = (g: THREE.BufferGeometry, c: THREE.ColorRepresentation, lx: number, ly: number, lz: number) => paint(g, c, base.clone().multiply(at(lx, ly, lz)));
  parts.solid.push(T(box(w, h, d), walls[Math.floor(r() * walls.length)], 0, h / 2, 0));
  const tri = new THREE.Shape();
  tri.moveTo(-w / 2 - 0.4, 0);
  tri.lineTo(w / 2 + 0.4, 0);
  tri.lineTo(0, 2.2);
  tri.lineTo(-w / 2 - 0.4, 0);
  const roof = new THREE.ExtrudeGeometry(tri, { depth: d + 0.6, bevelEnabled: false });
  roof.translate(0, 0, -(d + 0.6) / 2);
  parts.solid.push(T(roof, '#33363a', 0, h, 0));
  for (let f = 0; f < (h > 4 ? 2 : 1); f++) {
    for (const lx of [-w / 2 + 1.6, w / 2 - 1.6]) {
      const lit = r() < 0.65;
      (lit ? parts.lit : parts.solid).push(T(box(1.2, 1.4, 0.08), lit ? '#ffc56e' : '#1c2230', lx, 1.6 + f * 2.8, d / 2 + 0.05));
    }
  }
  parts.solid.push(T(box(1, 2.1, 0.1), '#3b2c26', 0, 1.05, d / 2 + 0.03));
}

function addTree(parts: THREE.BufferGeometry[], x: number, z: number, r: () => number, s = 1) {
  const h = (2.2 + r() * 1.4) * s;
  parts.push(paint(new THREE.CylinderGeometry(0.16 * s, 0.24 * s, h, 5), '#3a2c24', at(x, h / 2, z)));
  const rad = (1.6 + r() * 1.1) * s;
  parts.push(paint(new THREE.IcosahedronGeometry(rad, 0), ['#2f4a35', '#28402f', '#36563b'][Math.floor(r() * 3)], at(x, h + rad * 0.6, z, r() * 3)));
}

// ---------------------------------------------------------------- scene

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

export function createBuildScene(canvas: HTMLCanvasElement, opts: BuildSceneOptions): BuildSceneHandle {
  const SHOTS = opts.shots;
  const STAGES = opts.stages;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !opts.lowPower, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.lowPower ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(new THREE.Color('#2a2140'), 45, 190);
  const camera = new THREE.PerspectiveCamera(48, 1, 0.2, 600);

  // Dusk sky: deep indigo overhead to an amber horizon, as on the home page.
  scene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(400, 32, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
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
    ),
  );

  scene.add(new THREE.HemisphereLight('#a79be0', '#2a1f2a', 1.6));
  scene.add(new THREE.AmbientLight('#ffd3a8', 0.35));
  const moon = new THREE.DirectionalLight('#c4ccff', 1.1);
  moon.position.set(-40, 70, 30);
  scene.add(moon);
  const sunset = new THREE.DirectionalLight('#ff9a5a', 1.4);
  sunset.position.set(60, 14, -150);
  scene.add(sunset);

  const r = rng(21);
  const solid: THREE.BufferGeometry[] = [];
  const lit: THREE.BufferGeometry[] = [];
  const glows: THREE.Vector3[] = [];

  // ground, the lot, the street in front and the sidewalk
  solid.push(paint(new THREE.PlaneGeometry(600, 600), '#1d2a22', at(0, -0.02, 0, 0, -Math.PI / 2)));
  solid.push(paint(box(17, 0.03, 20.5), '#5a4636', at(0, 0, 0.8)));
  solid.push(paint(box(200, 0.05, 9), '#24262b', at(0, 0, 17)));
  solid.push(paint(box(200, 0.2, 2.4), '#5d5a57', at(0, 0.1, 12)));
  solid.push(paint(box(200, 0.2, 2.4), '#5d5a57', at(0, 0.1, 22)));
  lit.push(paint(box(200, 0.02, 0.14), '#d8a93a', at(0, 0.04, 17)));

  // neighbours on both sides and across the street, a back row, trees and street lights
  for (const x of [-30, -16.5, 16.5, 30, 44, -44]) addNeighbour({ solid, lit }, x + r() * 1.5, -1 + r() * 2, 1, r);
  for (const x of [-38, -24, -10, 4, 18, 32]) addNeighbour({ solid, lit }, x + r() * 2, 30 + r() * 2, -1, r);
  for (const x of [-26, -6, 14, 34]) addNeighbour({ solid, lit }, x, -26, 1, r);
  for (let i = 0; i < 12; i++) {
    const x = -60 + i * 11 + r() * 3;
    if (Math.abs(x) > 14) addTree(solid, x, 10.2, r); // keep the camera's view of the lot clear
  }
  for (let i = 0; i < (opts.lowPower ? 70 : 140); i++) {
    const a = r() * Math.PI * 2;
    const d = 70 + r() * 90;
    addTree(solid, Math.cos(a) * d, Math.sin(a) * d, r, 2 + r() * 1.5);
  }
  for (const x of [-40, -20, 20, 40]) {
    solid.push(paint(new THREE.CylinderGeometry(0.1, 0.14, 6, 6), '#2b2f36', at(x, 3, 12.8)));
    solid.push(paint(box(0.12, 0.12, 1.6), '#2b2f36', at(x, 6, 13.6)));
    lit.push(paint(box(0.35, 0.18, 0.6), '#ffe2a8', at(x, 5.92, 14.3)));
    glows.push(new THREE.Vector3(x, 5.8, 14.3));
  }

  scene.add(new THREE.Mesh(merge(solid), new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95 })));
  const litMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  litMat.color.setScalar(1.35);
  scene.add(new THREE.Mesh(merge(lit), litMat));
  solid.length = lit.length = 0;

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

  const house = buildHouse(glowTex);
  scene.add(house.root);

  // ---------------------------------------------------------------- state
  let progress = 0;
  let target = 0;
  const look = new THREE.Vector2();
  const lookTarget = new THREE.Vector2();
  let raf = 0;
  let active = true;
  let last = performance.now();
  const tmpPos = new THREE.Vector3();
  const tmpLook = new THREE.Vector3();
  const posCurve = new THREE.CatmullRomCurve3(SHOTS.map((s) => new THREE.Vector3(...s.pos)), false, 'centripetal');
  const lookCurve = new THREE.CatmullRomCurve3(SHOTS.map((s) => new THREE.Vector3(...s.look)), false, 'centripetal');

  function placeCamera(p: number) {
    const n = SHOTS.length - 1;
    const c = p * n;
    const i = Math.min(n - 1, Math.floor(c));
    const u = (i + smooth(Math.min(1, c - i))) / n;
    posCurve.getPoint(u, tmpPos);
    lookCurve.getPoint(u, tmpLook);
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
    placeCamera(progress);
    const c = progress * (SHOTS.length - 1);
    house.update(STAGES[Math.min(STAGES.length - 1, Math.round(c))], dt);
    (house.ring.material as THREE.MeshBasicMaterial).opacity = 0.35 + Math.sin(now * 0.003) * 0.15;
    if (composer) composer.render();
    else renderer.render(scene, camera);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    renderer.setSize(w, h, false);
    composer?.setSize(w, h);
    bloom?.resolution.set(w, h);
    camera.aspect = w / h;
    // On phones the story card covers the lower half, so lift the house into the top half,
    // widening the lens to keep the same framing.
    camera.fov = w < 700 ? 82 : 48;
    if (w < 700) camera.setViewOffset(w, h * 1.4, 0, h * 0.4, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }

  // Bloom makes the windows and street lights glow (skipped on phones).
  let composer: EffectComposer | null = null;
  let bloom: UnrealBloomPass | null = null;
  if (!opts.lowPower) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.7, 0.55, 0.82);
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
    setActive(on) {
      if (on === active) return;
      active = on;
      if (on) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else {
        cancelAnimationFrame(raf);
      }
    },
    dispose() {
      cancelAnimationFrame(raf);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose?.();
      });
      glowTex.dispose();
      composer?.dispose();
      renderer.dispose();
    },
  };
}
