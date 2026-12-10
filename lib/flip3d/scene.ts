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
import { HOME_CHAPTERS, type HouseState, type Shot } from './script';

export type { HouseState, Shot };


export interface FlipSceneHandle {
  /** 0..1 through the walk. */
  setProgress(p: number): void;
  /** Mouse drag, in -1..1 of the view, to look around. */
  setLook(x: number, y: number): void;
  resize(): void;
  /** Where the floating card should sit, in CSS pixels. */
  anchor(): { x: number; y: number; visible: boolean };
  /** Pause drawing while the walk is off screen; resume when it comes back. */
  setActive(active: boolean): void;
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
  const glow = (c: THREE.ColorRepresentation, k = 1.4) => {
    const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
    m.color.multiplyScalar(k);
    return m;
  };
  const add = (g: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    g.add(m);
    return m;
  };
  const part = () => {
    const g = new THREE.Group();
    root.add(g);
    return g;
  };
  const windowsAt: Array<[number, number]> = [[-3.4, 1.7], [3.4, 1.7], [-3.4, 4.7], [0, 4.7], [3.4, 4.7]];

  // walls
  const walls = { old: part(), primer: part(), paint: part() };
  add(walls.old, box(W, H, D), std('#6c645b'), 0, H / 2, 0);
  add(walls.primer, box(W, H, D), std('#cfc7b8'), 0, H / 2, 0);
  add(walls.paint, box(W, H, D), std('#e9e2d3'), 0, H / 2, 0);
  for (const [wx, wy] of windowsAt) add(walls.paint, box(1.9, 0.14, 0.18), std('#ffffff'), wx, wy - 0.95, D / 2 + 0.1);

  // roof
  const roof = { old: part(), tarp: part(), new: part() };
  add(roof.old, gable(W + 0.6, D + 0.8, 3), std('#3a322e'), 0, H, 0, 0, 0, 0.03);
  add(roof.old, box(1.6, 0.1, 1.4), std('#1a1614'), 2.5, H + 1.6, 1.2, 0.6); // a missing patch
  add(roof.tarp, gable(W + 0.6, D + 0.8, 3), std('#5a5550'), 0, H, 0);
  add(roof.tarp, new THREE.PlaneGeometry(W * 0.55, 2.6), std('#4f7ea8'), W / 4, H + 1.4, 2.05, -0.58);
  add(roof.new, gable(W + 0.8, D + 1, 3.2), std('#23272e'), 0, H, 0);

  // windows and door
  const windows = { boarded: part(), work: part(), new: part(), lit: part() };
  for (const [wx, wy] of windowsAt) {
    add(windows.boarded, box(1.6, 1.7, 0.1), glow('#141820', 1), wx, wy, D / 2 + 0.05);
    add(windows.boarded, box(2.0, 0.22, 0.08), std('#8a6a45'), wx, wy, D / 2 + 0.14, 0, 0, 0.75);
    add(windows.boarded, box(2.0, 0.22, 0.08), std('#7a5c3c'), wx, wy, D / 2 + 0.18, 0, 0, -0.75);
    add(windows.work, box(1.6, 1.7, 0.1), glow('#eaf2ff', 1.5), wx, wy, D / 2 + 0.05);
    add(windows.new, box(1.6, 1.7, 0.1), glow('#2b3a4c', 1), wx, wy, D / 2 + 0.05);
    add(windows.new, box(0.08, 1.7, 0.14), std('#ffffff'), wx, wy, D / 2 + 0.1);
    add(windows.lit, box(1.6, 1.7, 0.1), glow('#ffc56e', 1.45), wx, wy, D / 2 + 0.05);
    add(windows.lit, box(0.08, 1.7, 0.14), std('#ffffff'), wx, wy, D / 2 + 0.1);
  }
  add(windows.boarded, box(1.2, 2.3, 0.1), std('#6d5233'), 0, 1.15, D / 2 + 0.06);
  add(windows.work, box(1.2, 2.3, 0.1), glow('#eaf2ff', 1.2), 0, 1.15, D / 2 + 0.06);
  add(windows.new, box(1.2, 2.3, 0.1), std('#1f3b4d'), 0, 1.15, D / 2 + 0.06);
  add(windows.lit, box(1.2, 2.3, 0.1), std('#1f3b4d'), 0, 1.15, D / 2 + 0.06);

  // porch
  const porch = { old: part(), gone: part(), new: part() };
  add(porch.old, box(W * 0.6, 0.45, 2.2), std('#4a413a'), 0, 0.22, D / 2 + 1.1, 0, 0, -0.04);
  add(porch.old, box(0.2, 2.4, 0.2), std('#5b5048'), -W * 0.27, 1.4, D / 2 + 2, 0, 0, 0.12);
  add(porch.gone, box(W * 0.6, 0.1, 2.2), std('#5c5147'), 0, 0.05, D / 2 + 1.1);
  add(porch.new, box(W * 0.6, 0.45, 2.2), std('#8c7a69'), 0, 0.22, D / 2 + 1.1);
  for (const x of [-W * 0.27, W * 0.27]) add(porch.new, box(0.25, 2.6, 0.25), std('#ffffff'), x, 1.7, D / 2 + 2);
  add(porch.new, box(W * 0.62, 0.2, 2.5), std('#23272e'), 0, 3.05, D / 2 + 1.1);

  // yard
  const yard = { weeds: part(), dirt: part(), lawn: part() };
  const weeds = rng(7);
  add(yard.weeds, new THREE.PlaneGeometry(W + 6, 9), std('#3c4a2c'), 0, 0.03, D / 2 + 5.5, -Math.PI / 2);
  for (let i = 0; i < 28; i++) add(yard.weeds, new THREE.IcosahedronGeometry(0.35 + weeds() * 0.6, 0), std(i % 2 ? '#3d4a2a' : '#4f5a30'), -W / 2 + weeds() * W, 0.25, D / 2 + 2 + weeds() * 6);
  add(yard.weeds, new THREE.CylinderGeometry(0.2, 0.3, 4, 5), std('#3a2c24'), W / 2 + 1, 2, D / 2 + 6);
  add(yard.weeds, new THREE.CylinderGeometry(0.06, 0.1, 2, 4), std('#3a2c24'), W / 2 + 1.6, 3.6, D / 2 + 6, 0, 0, -0.7);
  add(yard.dirt, new THREE.PlaneGeometry(W + 6, 9), std('#5a4636'), 0, 0.03, D / 2 + 5.5, -Math.PI / 2);
  add(yard.lawn, new THREE.PlaneGeometry(W + 6, 9), std('#3e6b3c'), 0, 0.04, D / 2 + 5.5, -Math.PI / 2);
  const sh = rng(11);
  for (let i = 0; i < 10; i++) add(yard.lawn, new THREE.IcosahedronGeometry(0.55 + sh() * 0.3, 0), std('#2f5a34'), -W / 2 + 0.6 + (i * (W - 1.2)) / 9, 0.45, D / 2 + 0.9);
  add(yard.lawn, box(1.4, 0.06, 7), std('#a39b90'), 0, 0.07, D / 2 + 5.6);

  // scaffolding
  const scaffold = part();
  const pipe = std('#c99a2e');
  for (let i = 0; i <= 5; i++) add(scaffold, new THREE.CylinderGeometry(0.07, 0.07, H + 1.5, 5), pipe, -W / 2 + (i * W) / 5, (H + 1.5) / 2, D / 2 + 1.3);
  for (const y of [1.5, 3.2, 4.9, 6.6]) {
    add(scaffold, new THREE.CylinderGeometry(0.06, 0.06, W, 5), pipe, 0, y, D / 2 + 1.3, 0, 0, Math.PI / 2);
    add(scaffold, box(W, 0.08, 1.1), std('#8b6a3e'), 0, y - 0.06, D / 2 + 1.0);
  }

  // dumpster
  const dumpster = part();
  add(dumpster, box(2.6, 1.6, 5.2), std('#2f6040'), 0, 0.8, 0);
  const deb = rng(3);
  for (let i = 0; i < 9; i++) add(dumpster, box(0.4 + deb() * 1.2, 0.2 + deb() * 0.4, 0.3 + deb() * 0.6), std(['#8b6a3e', '#a9a39a', '#5c534b'][i % 3]), -0.8 + deb() * 1.6, 1.7 + deb() * 0.3, -2 + deb() * 4, deb(), deb(), deb());
  dumpster.position.set(W / 2 + 2.5, 0, D / 2 + 5);

  // porch lamp
  const lamp = part();
  const lampSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  lampSprite.scale.set(3, 3, 1);
  lampSprite.position.set(1.1, 2.6, D / 2 + 0.4);
  lamp.add(lampSprite);

  // yard signs
  const makeSign = (lines: string[], bg: string, fg: string) => {
    const g = part();
    add(g, box(0.12, 2.2, 0.12), std('#e8e2d6'), 0, 1.1, 0);
    add(g, new THREE.PlaneGeometry(2.5, 1.25), new THREE.MeshBasicMaterial({ map: textTexture(lines, bg, fg) }), 0, 1.7, 0.08);
    g.position.set(-W / 2 + 1.5, 0, D / 2 + 7.5);
    return g;
  };
  const signs = {
    contract: makeSign(['UNDER', 'CONTRACT'], '#c8392b', '#ffffff'),
    rehab: makeSign(['REHAB IN', 'PROGRESS'], '#e2a92f', '#141414'),
    listed: makeSign(['FOR', 'SALE'], '#1f3b4d', '#ffffff'),
    sold: makeSign(['SOLD'], '#d9a531', '#141414'),
    rent: makeSign(['FOR', 'RENT'], '#1f3b4d', '#ffffff'),
    rented: makeSign(['RENTED'], '#2f6b4a', '#ffffff'),
  };

  // ---- rental walk: move-in day and life on the porch
  /** A low-poly person: legs, body, head. Returns the group and its arms for carrying. */
  const person = (parent: THREE.Object3D, shirt: string, skin: string, x: number, z: number, seated = false) => {
    const g = new THREE.Group();
    if (seated) {
      add(g, box(0.5, 0.22, 0.75), std('#2c3440'), 0, 0.62, 0.2);
      add(g, box(0.45, 0.6, 0.22), std('#2c3440'), 0, 0.3, 0.55);
    } else {
      add(g, box(0.22, 0.85, 0.22), std('#2c3440'), -0.14, 0.43, 0);
      add(g, box(0.22, 0.85, 0.22), std('#2c3440'), 0.14, 0.43, 0);
    }
    add(g, box(0.6, 0.85, 0.36), std(shirt), 0, seated ? 1.05 : 1.28, 0);
    add(g, new THREE.IcosahedronGeometry(0.24, 1), std(skin), 0, seated ? 1.75 : 1.98, 0);
    g.position.set(x, 0, z);
    parent.add(g);
    return g;
  };

  // moving truck at the curb, parallel to the street
  const truck = part();
  add(truck, box(6.2, 3, 2.5), std('#f1eee8'), 0, 2.1, 0);
  add(truck, box(6.22, 0.35, 2.52), std('#d9a531'), 0, 1.25, 0);
  add(truck, box(2, 2.1, 2.4), std('#3b4b5e'), -4.1, 1.6, 0);
  add(truck, box(0.1, 0.8, 2.0), glow('#9fc3e6', 1.1), -5.12, 2.1, 0);
  for (const wx of [-4, -1.6, 2]) for (const wz of [-1.25, 1.25]) add(truck, new THREE.CylinderGeometry(0.45, 0.45, 0.3, 10), std('#1b1d22'), wx, 0.45, wz, Math.PI / 2);
  add(truck, box(0.1, 2.4, 2.2), std('#9a948a'), 3.12, 2.0, 0); // open rear
  add(truck, box(1.4, 0.08, 2.2), std('#7d776e'), 3.8, 0.55, 0, 0, 0, -0.35); // ramp
  truck.position.set(3.5, 0, D / 2 + 11.5);

  // boxes on the lawn and porch
  const boxes = part();
  const bx = rng(19);
  const cardboard = ['#b98b55', '#a57a48', '#c49a63'];
  for (let i = 0; i < 9; i++) {
    const s = 0.55 + bx() * 0.35;
    add(boxes, box(s, s * 0.8, s), std(cardboard[i % 3]), -2.8 + bx() * 1.6 + (i > 5 ? 4.5 : 0), (s * 0.8) / 2 + (i % 4 === 3 ? s * 0.8 : 0), D / 2 + 3 + bx() * 3, 0, bx() * 0.6, 0);
  }
  for (let i = 0; i < 3; i++) add(boxes, box(0.6, 0.5, 0.6), std(cardboard[i]), 2.2 + i * 0.7, 0.7, D / 2 + 1.2);

  // two people carrying boxes from the truck to the door
  const movers = part();
  const carriers = [
    { g: person(movers, '#4f7ea8', '#c99a78', -0.5, D / 2 + 8), phase: 0 },
    { g: person(movers, '#c8543b', '#8a5a3c', 0.5, D / 2 + 4), phase: 0.5 },
  ];
  for (const c of carriers) add(c.g, box(0.7, 0.55, 0.55), std('#b98b55'), 0, 1.45, 0.42);

  // life on the porch: two chairs, two people, a table, string lights, a planter
  const porchLife = part();
  for (const [x, shirt, skin] of [[-2.3, '#2f6b4a', '#e0b996'], [2.3, '#d9a531', '#6b4630']] as const) {
    add(porchLife, box(0.95, 0.12, 0.9), std('#f4efe6'), x, 0.95, D / 2 + 1.0);
    add(porchLife, box(0.95, 0.9, 0.12), std('#f4efe6'), x, 1.4, D / 2 + 0.6);
    const p = person(porchLife, shirt, skin, x, D / 2 + 0.75, true);
    p.position.y = 0.45;
  }
  add(porchLife, new THREE.CylinderGeometry(0.4, 0.4, 0.08, 12), std('#5b4636'), 0.9, 1.15, D / 2 + 1.1);
  add(porchLife, new THREE.CylinderGeometry(0.06, 0.06, 0.7, 6), std('#5b4636'), 0.9, 0.8, D / 2 + 1.1);
  add(porchLife, new THREE.CylinderGeometry(0.35, 0.28, 0.6, 8), std('#6b4f3a'), -W * 0.25, 0.75, D / 2 + 2.0);
  add(porchLife, new THREE.IcosahedronGeometry(0.5, 0), std('#3f7a45'), -W * 0.25, 1.35, D / 2 + 2.0);
  for (let i = 0; i < 9; i++) {
    const bulb = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ffd08a', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    const t = i / 8;
    bulb.scale.set(0.9, 0.9, 1);
    bulb.position.set(-W * 0.29 + t * W * 0.58, 2.85 - Math.sin(t * Math.PI) * 0.35, D / 2 + 2.25);
    porchLife.add(bulb);
  }
  let clock = 0;

  // the gold outline that marks the flip, like a highlighted listing
  const outline = new THREE.LineSegments(
    new THREE.EdgesGeometry(box(W + 0.3, H + 0.3, D + 0.3)),
    new THREE.LineBasicMaterial({ color: '#f0c25a', transparent: true, opacity: 0 }),
  );
  outline.position.y = H / 2;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(9, 9.6, 48),
    new THREE.MeshBasicMaterial({ color: '#f0c25a', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, 0.06, D / 2 + 2);
  root.add(outline, ring);

  /** Every part, with when it should show. */
  const parts: Array<{ g: THREE.Group; on: (s: HouseState) => boolean; k: number }> = [
    ...(['old', 'primer', 'paint'] as const).map((v) => ({ g: walls[v], on: (s: HouseState) => s.walls === v, k: v === 'old' ? 1 : 0 })),
    ...(['old', 'tarp', 'new'] as const).map((v) => ({ g: roof[v], on: (s: HouseState) => s.roof === v, k: v === 'old' ? 1 : 0 })),
    ...(['boarded', 'work', 'new', 'lit'] as const).map((v) => ({ g: windows[v], on: (s: HouseState) => s.windows === v, k: v === 'boarded' ? 1 : 0 })),
    ...(['old', 'gone', 'new'] as const).map((v) => ({ g: porch[v], on: (s: HouseState) => s.porch === v, k: v === 'old' ? 1 : 0 })),
    ...(['weeds', 'dirt', 'lawn'] as const).map((v) => ({ g: yard[v], on: (s: HouseState) => s.yard === v, k: v === 'weeds' ? 1 : 0 })),
    { g: scaffold, on: (s: HouseState) => s.scaffold, k: 0 },
    { g: dumpster, on: (s: HouseState) => s.dumpster, k: 0 },
    { g: lamp, on: (s: HouseState) => s.lamp, k: 0 },
    ...(['contract', 'rehab', 'listed', 'sold', 'rent', 'rented'] as const).map((v) => ({ g: signs[v], on: (s: HouseState) => s.sign === v, k: 0 })),
    { g: truck, on: (s: HouseState) => !!s.truck, k: 0 },
    { g: boxes, on: (s: HouseState) => !!s.boxes, k: 0 },
    { g: movers, on: (s: HouseState) => !!s.movers, k: 0 },
    { g: porchLife, on: (s: HouseState) => !!s.porchLife, k: 0 },
  ];
  for (const p of parts) p.g.visible = p.k > 0.02;

  /** Ease every part toward the state: new work rises into place, old work sinks away. */
  function update(state: HouseState, dt: number) {
    for (const p of parts) {
      p.k += ((p.on(state) ? 1 : 0) - p.k) * Math.min(1, dt * 6);
      p.g.visible = p.k > 0.02;
      p.g.scale.set(1, 0.6 + p.k * 0.4, 1);
      p.g.position.y = (1 - p.k) * -1.5;
    }
    // the movers walk boxes from the truck to the front door and back
    if (movers.visible) {
      clock += dt;
      for (const c of carriers) {
        const t = (clock * 0.16 + c.phase) % 1;
        const there = t < 0.5; // carrying in, then walking back
        const u = there ? t * 2 : (t - 0.5) * 2;
        const zFar = D / 2 + 10;
        const zNear = D / 2 + 2.6;
        c.g.position.z = there ? zFar + (zNear - zFar) * u : zNear + (zFar - zNear) * u;
        c.g.rotation.y = there ? Math.PI : 0;
        c.g.position.y = Math.abs(Math.sin(clock * 7 + c.phase * 3)) * 0.08;
        (c.g.children[c.g.children.length - 1] as THREE.Object3D).visible = there;
      }
    }
  }

  return { root, update, outline, ring, height: H };
}

// ---------------------------------------------------------------- camera path

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------- scene

export interface FlipSceneOptions {
  lowPower?: boolean;
  /** One camera shot per chapter. */
  shots?: Shot[];
  /** How the house looks at each chapter. */
  house?: HouseState[];
}

export function createFlipScene(canvas: HTMLCanvasElement, opts: FlipSceneOptions = {}): FlipSceneHandle {
  const SHOTS = opts.shots ?? HOME_CHAPTERS.map((c) => c.shot);
  const HOUSE = opts.house ?? HOME_CHAPTERS.map((c) => c.house);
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
  let active = true;
  let last = performance.now();
  let highlight = 0;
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

    // the house changes part by part as the chapters go by
    const c = progress * (SHOTS.length - 1);
    const state = HOUSE[Math.min(HOUSE.length - 1, Math.round(c))];
    flip.update(state, dt);
    // the gold outline marks the flip while it's the subject
    highlight += ((state.highlight ? 1 : 0) - highlight) * Math.min(1, dt * 3);
    const pulse = 0.55 + Math.sin(now * 0.003) * 0.25;
    (flip.outline.material as THREE.LineBasicMaterial).opacity = highlight * pulse;
    (flip.ring.material as THREE.MeshBasicMaterial).opacity = highlight * 0.6 * pulse;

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
      composer?.dispose();
      renderer.dispose();
    },
  };
}
