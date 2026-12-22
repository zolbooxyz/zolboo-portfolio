import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { N, PER, rng, type Formation, type V3 } from "./formations";

export type Shot = {
  make: () => Formation;
  cam?: V3; // camera position (default: straight on)
  look?: V3;
  pivot?: V3; // what the shape turns around
  spin?: number; // rad/s, continuous
  sway?: number; // rad, gentle back-and-forth when not spinning
  core?: V3; // where flowing particles travel to
};

const FOV = 40;
const DUR = 2.3; // seconds for a full rearrangement
const STAG = 0.55; // share of the move used for staggering

const VERT = /* glsl */ `
attribute vec3 aFrom; attribute vec3 cFrom; attribute vec3 cTo;
attribute vec2 aSize; attribute vec3 aRnd; attribute float aFlow;
uniform float uT, uTime, uAngle, uPx, uCalm;
uniform vec3 uPivot, uCore;
varying vec3 vCol;
void main() {
  float e = clamp(uT * (1. + ${STAG}) - aRnd.x * ${STAG}, 0., 1.);
  e = e < .5 ? 4. * e * e * e : 1. - pow(-2. * e + 2., 3.) / 2.;
  vec3 to = position - uPivot;
  float s = sin(uAngle), c = cos(uAngle);
  to = vec3(c * to.x + s * to.z, to.y, -s * to.x + c * to.z) + uPivot;
  float fade = 1.;
  if (aFlow > 0.) {
    float k = fract(aRnd.y + uTime * .11);
    // scatter at the far end must not depend on the phase (aRnd.y) alone, or the stream tears
    vec3 end = mix(to, uCore + (fract(aRnd.zxy * vec3(91.7, 57.3, 73.1)) - .5) * 1.1, aFlow);
    vec3 way = mix(to, end, k);
    way.y += sin(k * 3.1416) * (to.y - uCore.y) * .22;
    way.yz += sin(k * 9. + uTime + aRnd.z * 6.28) * .12;
    to = way;
    fade = aFlow < 1. ? 1. - k : smoothstep(0., .08, k);
  }
  vec3 p = mix(aFrom, to, e);
  // the cloud boils while it rearranges, then settles
  float boil = sin(e * 3.1416) * uCalm;
  vec3 q = p * .35 + uTime * .25 + aRnd * 2.;
  p += boil * 1.5 * vec3(sin(q.y * 2.1 + q.z), sin(q.z * 1.9 + q.x), cos(q.x * 2.3 + q.y));
  p += uCalm * .025 * vec3(sin(uTime * .9 + aRnd.x * 40.), cos(uTime * .8 + aRnd.y * 40.), sin(uTime * .7 + aRnd.z * 40.));
  vCol = mix(cFrom, cTo, e) * fade * (1. + boil * .5);
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.4, mix(aSize.x, aSize.y, e) * uPx / -mv.z);
}`;
const FRAG = /* glsl */ `
varying vec3 vCol;
void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  if (d > 1.) discard;
  gl_FragColor = vec4(vCol, pow(1. - d, 1.4));
}`;

const ease = (e: number) => (e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2);

export class Engine {
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private bloom: UnrealBloomPass;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(FOV, 16 / 9, 0.1, 200);
  private geo = new THREE.BufferGeometry();
  private mat: THREE.ShaderMaterial;
  private dust: THREE.Points;
  private rnd = new Float32Array(N * 3);
  private flow: Float32Array = new Float32Array(N);
  private shot: Shot | null = null;
  private cache = new Map<Shot, Formation>();
  private start = 0; // when the current shot began, in film time
  private time = 0;
  private last = 0;
  private raf = 0;
  private camPos = new THREE.Vector3(0, 0, 34);
  private camLook = new THREE.Vector3();
  private mouse = new THREE.Vector2();
  private w = 1;
  private h = 1;
  private slow = 0;
  onFrame: (() => void) | null = null;

  // throws if the machine has no WebGL; the caller falls back to slides
  constructor(canvas: HTMLCanvasElement, private still: boolean) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 1);
    const r = rng(42);
    for (let i = 0; i < N; i++) {
      const bead = Math.floor(i / PER);
      // delay is mostly shared within a bead so people travel as units
      this.rnd.set([((bead * 61) % 100) / 100 * 0.8 + r() * 0.2, r(), r()], i * 3);
    }
    const attr = (name: string, n: number, data?: Float32Array) =>
      this.geo.setAttribute(name, new THREE.BufferAttribute(data ?? new Float32Array(N * n), n));
    const far = new Float32Array(N * 3).map(() => (r() - 0.5) * 70);
    attr("position", 3, far.slice());
    attr("aFrom", 3, far);
    attr("cFrom", 3);
    attr("cTo", 3);
    attr("aSize", 2, new Float32Array(N * 2).fill(1));
    attr("aRnd", 3, this.rnd);
    attr("aFlow", 1);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uT: { value: 0 }, uTime: { value: 0 }, uAngle: { value: 0 }, uPx: { value: 1 }, uCalm: { value: still ? 0 : 1 },
        uPivot: { value: new THREE.Vector3() }, uCore: { value: new THREE.Vector3() },
      },
    });
    const cloud = new THREE.Points(this.geo, this.mat);
    cloud.frustumCulled = false;
    this.scene.add(cloud);

    // distant dust gives the camera moves depth
    const dg = new THREE.BufferGeometry();
    dg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(1400 * 3).map((_, i) => (r() - 0.5) * (i % 3 === 2 ? 70 : 90) - (i % 3 === 2 ? 22 : 0)), 3));
    this.dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0x4a5678, size: 0.07, transparent: true, opacity: 0.55, depthWrite: false }));
    this.scene.add(this.dust);

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.42, 0.5, 0.15);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.resize();
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  resize() {
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(this.w, this.h, false);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(this.w, this.h);
    // the 16:9 frame always fits, matching the text stage
    const a = this.w / this.h;
    this.camera.aspect = a;
    const t = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    this.camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(a < 16 / 9 ? (t * (16 / 9)) / a : t));
    this.camera.updateProjectionMatrix();
    const stageH = Math.min(this.h, (this.w * 9) / 16);
    this.mat.uniforms.uPx.value = stageH * dpr * 0.135;
  }

  point(x: number, y: number) {
    this.mouse.set((x / this.w) * 2 - 1, (y / this.h) * 2 - 1);
  }

  private get t() {
    return this.still ? 1 : Math.min(1, (this.time - this.start) / DUR);
  }

  private angle() {
    const s = this.shot;
    if (!s || this.still) return 0;
    const dt = this.time - this.start;
    return s.spin ? s.spin * dt : (s.sway ?? 0.07) * Math.sin(dt * 0.45);
  }

  show(shot: Shot) {
    if (shot === this.shot) return;
    this.freeze();
    let f = this.cache.get(shot);
    if (!f) this.cache.set(shot, (f = shot.make()));
    const g = this.geo.attributes;
    (g.position.array as Float32Array).set(f.pos);
    (g.cTo.array as Float32Array).set(f.col);
    (g.aFlow.array as Float32Array).set(f.flow);
    const size = g.aSize.array as Float32Array;
    for (let i = 0; i < N; i++) size[i * 2 + 1] = f.size[i];
    this.flow = f.flow;
    for (const k of ["position", "aFrom", "cFrom", "cTo", "aSize", "aFlow"]) g[k].needsUpdate = true;
    this.shot = shot;
    this.start = this.time;
    this.mat.uniforms.uPivot.value.set(...(shot.pivot ?? [0, 0, 0]));
    this.mat.uniforms.uCore.value.set(...(shot.core ?? [0, 0, 0]));
    this.mat.uniforms.uT.value = 0;
  }

  // bake where every particle is right now into the "from" buffers, so the next
  // move can start from anywhere, even halfway through the previous one
  private freeze() {
    const g = this.geo.attributes;
    const from = g.aFrom.array as Float32Array;
    const to = g.position.array as Float32Array;
    const cf = g.cFrom.array as Float32Array;
    const ct = g.cTo.array as Float32Array;
    const sz = g.aSize.array as Float32Array;
    const u = this.mat.uniforms;
    const pv = u.uPivot.value as THREE.Vector3;
    const core = u.uCore.value as THREE.Vector3;
    const a = this.angle();
    const s = Math.sin(a), c = Math.cos(a);
    const t = this.t;
    for (let i = 0; i < N; i++) {
      const j = i * 3;
      const e = ease(Math.min(1, Math.max(0, t * (1 + STAG) - this.rnd[j] * STAG)));
      const dx = to[j] - pv.x, dz = to[j + 2] - pv.z;
      let x = c * dx + s * dz + pv.x, y = to[j + 1], z = -s * dx + c * dz + pv.z;
      if (this.flow[i] > 0) {
        const k = ((this.rnd[j + 1] + this.time * 0.11) % 1) * this.flow[i];
        const y0 = y;
        x += (core.x - x) * k;
        y += (core.y - y) * k + Math.sin(k * Math.PI) * (y0 - core.y) * 0.22;
        z += (core.z - z) * k;
      }
      from[j] += (x - from[j]) * e;
      from[j + 1] += (y - from[j + 1]) * e;
      from[j + 2] += (z - from[j + 2]) * e;
      for (let n = 0; n < 3; n++) cf[j + n] += (ct[j + n] - cf[j + n]) * e;
      sz[i * 2] += (sz[i * 2 + 1] - sz[i * 2]) * e;
    }
  }

  private v = new THREE.Vector3();
  // world point (in the shot's own space) → window pixels
  project(p: V3): [number, number] {
    const a = this.angle();
    const s = Math.sin(a), c = Math.cos(a);
    const pv = this.mat.uniforms.uPivot.value as THREE.Vector3;
    const dx = p[0] - pv.x, dz = p[2] - pv.z;
    this.v.set(c * dx + s * dz + pv.x, p[1], -s * dx + c * dz + pv.z).project(this.camera);
    return [((this.v.x + 1) / 2) * this.w, ((1 - this.v.y) / 2) * this.h];
  }

  private tick = (now: number) => {
    this.raf = requestAnimationFrame(this.tick);
    const raw = (now - this.last) / 1000;
    this.last = now;
    const dt = Math.min(0.05, raw);
    this.time += dt;
    // a weak projector laptop loses the bloom before it loses smoothness
    if (this.bloom.enabled && raw > 1 / 32 && raw < 0.3) {
      if (++this.slow > 90) this.bloom.enabled = false;
    } else if (this.slow > 0) this.slow -= 0.5;

    const u = this.mat.uniforms;
    u.uTime.value = this.time;
    u.uT.value = this.t;
    u.uAngle.value = this.angle();

    const cam = this.shot?.cam ?? [0, 0, 20];
    const look = this.shot?.look ?? [0, 0, 0];
    const k = this.still ? 1 : 1 - Math.exp(-dt * 2.1);
    this.camPos.lerp(this.v.set(...cam), k);
    this.camLook.lerp(this.v.set(...look), k);
    this.camera.position.copy(this.camPos);
    if (!this.still) {
      this.camera.position.x += this.mouse.x * 0.5 + Math.sin(this.time * 0.21) * 0.18;
      this.camera.position.y += -this.mouse.y * 0.35 + Math.cos(this.time * 0.17) * 0.12;
      this.camera.position.z -= Math.sin(this.t * Math.PI) * 1.6; // push in on every cut
    }
    this.camera.lookAt(this.camLook);
    this.camera.updateMatrixWorld();
    this.dust.rotation.y = this.time * 0.006;
    this.composer.render(dt);
    this.onFrame?.();
  };

  dispose() {
    cancelAnimationFrame(this.raf);
    this.geo.dispose();
    this.mat.dispose();
    this.dust.geometry.dispose();
    (this.dust.material as THREE.Material).dispose();
    this.bloom.dispose();
    this.composer.dispose();
    this.renderer.dispose();
  }
}
