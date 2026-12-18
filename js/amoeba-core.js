// amoeba-core.js — 아메바 엔진 (계산만 하고 그리지는 않는다)
// creature_math_03_amoeba · 글 안상선 ((주)M-Robo)
//
// 이 파일 하나에 아메바를 움직이는 수학이 모두 들어 있다.
//   1장 거리장        : field()        — 덩어리마다 (r ÷ 거리)⁴ 을 더해 몸의 안과 밖을 정함
//   2장 이분법        : findEdge()     — 값이 정확히 1이 되는 경계를 반씩 좁혀 찾음
//   3장 매끄러운 노이즈 : noise1()       — 위족(혹)이 제멋대로지만 부드럽게 뻗고 들어감
//   4장 기울기        : smell(), Cell.step() — 먹이 냄새가 더 진한 쪽으로 기어감
//   5장 분열 문턱     : splitGap()     — 두 덩어리가 ⁴√32 × r ≈ 2.38r 보다 멀어지면 허리가 끊어짐
//   6장 세제곱근      : daughterR()    — 부피를 반씩 나누면 반지름은 1/∛2 = 0.794배
//   7장 지수 성장     : population()   — 한 주기마다 두 배: N = N0 × 2^(t/T)

export const DEFAULTS = {
  r: 1.0,            // 다 자란 아메바 반지름
  flat: 0.6,         // 납작한 정도 (높이 ÷ 너비)
  detail: 1.0,       // 표면 글자 밀도
  lobes: 4,          // 위족(혹) 수
  lobeR: 0.48,       // 위족 덩어리 반지름 (몸 반지름의 몇 배)
  reach: 1.35,       // 위족이 뻗는 최대 거리 (몸 반지름의 몇 배)
  wiggle: 0.35,      // 노이즈가 흐르는 빠르기 — 올리면 위족이 바쁘게 움직임
  speed: 0.35,       // 기어가는 빠르기 (1초에 몸 반지름의 몇 배)
  sense: 0.6,        // 먹이 냄새를 따르는 정도 0(무시) ~ 1(곧장)
  cycle: 12,         // 태어나서 다시 나뉠 때까지 걸리는 시간(초) = 두 배가 되는 시간
  splitTime: 3,      // 갈라지는 데 걸리는 시간(초)
  autoSplit: 1,      // 1이면 때가 되면 저절로 나뉨
  iters: 13,         // 2장: 선마다 반으로 나누는 횟수
  cap: 64,           // 접시에 들어갈 수 있는 최대 수
  fresnel: 2.2, film: 0.6, glow: 0.5,
};

export const CBRT2 = Math.cbrt(2);                 // 1.2599…
const FPS = 30;

// 글자 모양 번호 (그리기 쪽 글자판과 같은 순서)
// 0~9: 숫자(세포막), 10~23: 자음 ㄱ~ㅎ(세포질), 24~31: 모음 ㅏ~ㅠ(핵)
export const GLYPHS = '0123456789ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠ';
export const KIND = { MEMBRANE: 0, CYTO: 1, NUCLEUS: 2, FOOD: 3, DISH: 4 };

export function rng(seed) {                        // 같은 씨앗이면 늘 같은 난수 (영상 재현용)
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(a, b = 0, c = 0) {                   // 정수 세 개 → 0 이상 1 미만의 수 (늘 같은 값)
  let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x632be5ab, 0xc2b2ae35) ^ Math.imul(c + 0x27d4eb2f, 0x165667b1);
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

// ── 1장. 거리장: 덩어리마다 (r ÷ 거리)⁴ 을 더한다 ──────────────────────
// 값이 1보다 크면 몸 안, 1보다 작으면 몸 밖, 정확히 1이면 경계(세포막).
// 덩어리 하나면 경계는 중심에서 정확히 r만큼 떨어진 원(구)이 된다.
// 제곱(n = 2)으로 하면 영향이 너무 멀리 퍼져 위족이 몸에 묻혀 버린다 → 네제곱(n = 4)을 쓴다.
export const POWER = 4;
export function field2D(x, y, blobs, n = POWER) {
  let f = 0;
  for (const b of blobs) { const dx = x - b.x, dy = y - b.y; f += (b.w ?? 1) * Math.pow((b.r * b.r) / (dx * dx + dy * dy + 1e-9), n / 2); }
  return f;
}
export function field(px, py, pz, blobs, flat) {
  let f = 0;
  const k = 1 / (flat * flat);
  for (let i = 0; i < blobs.length; i++) {
    const b = blobs[i], dx = px - b.c[0], dy = py - b.c[1], dz = pz - b.c[2];
    const q = b.r2 / (dx * dx + dy * dy * k + dz * dz + 1e-9);
    f += q * q;                                        // (r/d)⁴
  }
  return f;
}

// ── 2장. 이분법: f(안쪽) > 1 > f(바깥쪽) 이면 그 사이 어딘가에 경계가 있다 ──
// 가운데를 재서 1보다 크면 안쪽 끝을, 작으면 바깥쪽 끝을 그 자리로 옮긴다. 한 번에 범위가 반.
export function findEdge(f, lo, hi, iters = 14) {
  for (let i = 0; i < iters; i++) {
    const mid = 0.5 * (lo + hi);
    if (f(mid) > 1) lo = mid; else hi = mid;
  }
  return 0.5 * (lo + hi);
}

// ── 3장. 매끄러운 노이즈: 정수 자리마다 난수, 그 사이는 부드럽게 잇기 ─────
export const smooth = t => t * t * (3 - 2 * t);    // 0→0, 1→1, 양 끝에서 기울기 0
export function noise1(x, seed = 0) {
  const i = Math.floor(x), t = x - i;
  const a = hash(i, seed), b = hash(i + 1, seed);
  return a + (b - a) * smooth(t);
}

// ── 4장. 먹이 냄새와 기울기 ──────────────────────────────────────────
// 냄새 C = Σ 1 / (1 + 거리² ÷ s²). 양옆을 조금씩 재서 빼면(차분) 어느 쪽이 더 진한지 안다.
export const SMELL_S = 3;
export function smell(x, z, foods, s = SMELL_S) {
  let c = 0;
  for (const f of foods) { const dx = x - f.x, dz = z - f.z; c += 1 / (1 + (dx * dx + dz * dz) / (s * s)); }
  return c;
}
export function smellGrad(x, z, foods, h = 0.1) {
  return [(smell(x + h, z, foods) - smell(x - h, z, foods)) / (2 * h),
          (smell(x, z + h, foods) - smell(x, z - h, foods)) / (2 * h)];
}

// ── 5장. 분열 문턱: 반지름 r 두 덩어리, 거리 d 일 때 한가운데 값 = 2 × (r ÷ (d/2))⁴ = 32r⁴/d⁴
// 이 값이 1 아래로 내려가는 순간 허리가 끊긴다 → d⁴ = 32r⁴ → d = ⁴√32 × r ≈ 2.378r
export const splitGap = r => Math.pow(32, 0.25) * r;
export const midValue = (r, d) => 2 * Math.pow(2 * r / d, 4);

// ── 6장. 세제곱근: 부피(∝ r³)를 반으로 나누면 반지름은 1/∛2 배 ────────────
export const daughterR = R => R / CBRT2;
export const radiusAt = (Rmax, age, cycle) => Rmax * Math.cbrt(0.5 + 0.5 * Math.min(1, age / cycle));   // 부피가 반 → 온전히 고르게 자람

// ── 7장. 지수 성장 ────────────────────────────────────────────────────
export const population = (t, N0 = 1, T = 12) => N0 * Math.pow(2, t / T);

// 피보나치 나선: 공 위에 점 M개를 고르게 흩기 (표면 글자 자리)
const FIB = new Map();
function fib(M) {
  if (FIB.has(M)) return FIB.get(M);
  const a = new Float32Array(M * 3), g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < M; i++) {
    const y = 1 - 2 * (i + 0.5) / M, r = Math.sqrt(1 - y * y), th = g * i;
    a[i * 3] = r * Math.cos(th); a[i * 3 + 1] = y; a[i * 3 + 2] = r * Math.sin(th);
  }
  FIB.set(M, a); return a;
}

const PAL = [[0.55, 1.00, 0.80], [0.60, 0.92, 1.00], [0.75, 1.00, 0.62], [0.62, 0.85, 1.00]];

export class Cell {
  constructor(dish, opt = {}) {
    this.d = dish; this.p = dish.p;
    this.id = opt.id ?? dish.nextId++;
    this.seed = opt.seed ?? (this.id * 7919 + 13);
    this.pos = (opt.pos || [0, 0, 0]).slice();
    this.heading = opt.heading ?? hash(this.seed, 3) * Math.PI * 2;
    this.age = opt.age ?? 0;
    this.split = null;                // 갈라지는 중이면 { u, axis }
    this.tint = PAL[this.id % PAL.length];
    this.t = hash(this.seed, 9) * 100;
    this.blobs = [];
  }
  get R() { return radiusAt(this.p.r, this.age, this.p.cycle); }
  // 지금 이 아메바를 이루는 덩어리들 (몸 + 위족, 갈라지는 중이면 몸 대신 딸 둘)
  makeBlobs() {
    const p = this.p, R = this.R, y = R * p.flat * 0.5, B = [];
    const a = this.split ? smooth(Math.min(1, this.split.u / 0.25)) : 0;
    const lobeW = 1 - a;
    if (a < 1) B.push({ c: [this.pos[0], y, this.pos[2]], r2: R * R * (1 - a), part: 0 });
    if (this.split) {
      const rd = daughterR(R), d = smooth(this.split.u) * 3.3 * rd, ax = this.split.axis;
      for (const s of [-1, 1]) B.push({ c: [this.pos[0] + Math.cos(ax) * s * d / 2, y, this.pos[2] + Math.sin(ax) * s * d / 2], r2: rd * rd * a, part: s < 0 ? 1 : 2 });
      this.gap = d; this.rd = rd;
    }
    if (lobeW > 0.02) {
      const K = p.lobes, rl = p.lobeR * R;
      for (let k = 0; k < K; k++) {
        const ang = this.lobeAng[k], ext = this.lobeExt[k] * lobeW;
        for (let j = 0; j < 3; j++) {                                    // 위족 하나 = 덩어리 세 개를 한 줄로 (손가락 모양)
          const e = R * (0.5 + ext * (0.4 + 0.36 * j)), rj = rl * (1 - 0.14 * j);
          B.push({ c: [this.pos[0] + Math.cos(ang) * e, y, this.pos[2] + Math.sin(ang) * e], r2: rj * rj * lobeW, part: 3 + k * 3 + j });
        }
      }
    }
    this.blobs = B;
    return B;
  }
  // 3장·4장: 위족 뻗기와 기어가기
  step(dt) {
    const p = this.p, R = this.R, K = p.lobes;
    this.t += dt;
    // 먹이 냄새의 기울기 → 가고 싶은 방향
    const g = smellGrad(this.pos[0], this.pos[2], this.d.foods);
    const gl = Math.hypot(g[0], g[1]);
    if (gl > 1e-6) {
      const want = Math.atan2(g[1], g[0]);
      let dh = want - this.heading; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      this.heading += dh * Math.min(1, p.sense * 1.2 * dt);
    }
    this.heading += (noise1(this.t * 0.2, this.seed + 77) - 0.5) * 0.9 * dt;   // 무작위로 조금씩 방향이 바뀜
    this.lobeAng = []; this.lobeExt = [];
    let vx = 0, vz = 0;
    for (let k = 0; k < K; k++) {
      const ang = this.heading + 2 * Math.PI * k / K + 0.9 * (noise1(this.t * p.wiggle * 0.7, this.seed + k) - 0.5);
      const toward = Math.max(0, Math.cos(ang - this.heading));            // 가고 싶은 쪽 위족일수록 길게
      let ext = p.reach * (0.12 + 0.88 * Math.pow(noise1(this.t * p.wiggle + k * 3.1, this.seed + 50 + k), 1.2));
      ext *= 0.55 + 0.9 * p.sense * toward;
      ext = Math.min(ext, 1.25 * p.reach);
      this.lobeAng.push(ang); this.lobeExt.push(ext);
      vx += Math.cos(ang) * ext; vz += Math.sin(ang) * ext;                 // 몸은 뻗은 위족 쪽으로 흘러감
    }
    const still = this.split ? 0 : 1;
    const k = p.speed * R * still / (K * Math.max(p.reach, 0.05) * 0.6);   // reach가 0이어도 0으로 나누지 않게
    this.pos[0] += vx * k * dt; this.pos[2] += vz * k * dt;
    // 접시 가장자리에서 되돌아오기
    const rr = Math.hypot(this.pos[0], this.pos[2]), lim = this.d.radius - R * 1.2;
    if (rr > lim) { this.pos[0] *= lim / rr; this.pos[2] *= lim / rr; this.heading = Math.atan2(-this.pos[2], -this.pos[0]); }
    // 먹이 먹기: 가까우면 먹고 조금 더 빨리 자람
    for (const f of this.d.foods) if (Math.hypot(f.x - this.pos[0], f.z - this.pos[2]) < R * 0.9) { f.eaten = true; this.age += 0.15 * p.cycle; }
    // 자라기와 나뉘기
    if (this.split) { this.split.u += dt / p.splitTime; }
    else {
      this.age += dt;
      if (p.autoSplit && this.age >= p.cycle && this.d.cells.length < p.cap) this.split = { u: 0, axis: this.heading + Math.PI / 2 };
      if (this.age > p.cycle) this.age = p.cycle;
    }
    this.makeBlobs();
  }
}

export class Dish {
  constructor(params = {}, opt = {}) {
    this.p = Object.assign({}, DEFAULTS, params);
    this.seed = opt.seed ?? 7;
    this.start = opt.count ?? 1;
    this.radius = opt.radius ?? (this.start > 8 ? 17 : this.start > 1 ? 11 : 9);
    this.foodCount = opt.food ?? 3;
    this.time = 0;
    this.cap = opt.capacity ?? 160000;
    this.position = new Float32Array(this.cap * 3);
    this.normal = new Float32Array(this.cap * 3);
    this.color = new Float32Array(this.cap * 3);
    this.size = new Float32Array(this.cap);
    this.glyph = new Float32Array(this.cap);
    this.kind = new Float32Array(this.cap);
    this.count = 0;
    this.show = { membrane: 1, cyto: 1, nucleus: 1, food: 1, dish: 1 };
    this.rebuild();
  }
  rebuild() {
    const R = rng(this.seed);
    this.radius = this.start > 8 ? 17 : this.start > 1 ? 11 : 9;
    this.nextId = 0; this.time = 0; this.births = 0;
    this.cells = [];
    for (let i = 0; i < this.start; i++) {
      const a = R() * 6.283, rr = i ? 2 + R() * (this.radius - 4) : 0;
      this.cells.push(new Cell(this, { pos: [Math.cos(a) * rr, 0, Math.sin(a) * rr], age: i ? R() * this.p.cycle : 0 }));
    }
    this.foods = [];
    for (let i = 0; i < this.foodCount; i++) this.addFood(R);
    this.rand = R;
    for (const c of this.cells) c.step(0);
    this.write();
  }
  addFood(R = this.rand) {
    const a = R() * 6.283, rr = 2.5 + R() * (this.radius - 4);
    this.foods.push({ x: Math.cos(a) * rr, z: Math.sin(a) * rr, id: this.nextId++ });
  }
  step(dt) {
    this.time += dt;
    for (const c of this.cells) c.step(dt);
    // 서로 겹치지 않게 살짝 밀어내기
    const cs = this.cells;
    for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) {
      const a = cs[i], b = cs[j], dx = b.pos[0] - a.pos[0], dz = b.pos[2] - a.pos[2], d = Math.hypot(dx, dz) || 1e-6;
      const want = (a.R + b.R) * 1.15;
      if (d < want && !(a.split || b.split)) { const m = (want - d) * 0.5 * Math.min(1, 3 * dt), ux = dx / d, uz = dz / d; a.pos[0] -= ux * m; a.pos[2] -= uz * m; b.pos[0] += ux * m; b.pos[2] += uz * m; }
    }
    // 갈라지기가 끝난 아메바는 딸 둘로 바꾼다
    const out = [];
    for (const c of this.cells) {
      if (c.split && c.split.u >= 1) {
        const [b1, b2] = c.blobs.filter(b => b.part === 1 || b.part === 2);
        for (const b of [b1, b2]) {
          const n = new Cell(this, { pos: [b.c[0], 0, b.c[2]], age: 0, heading: Math.atan2(b.c[2] - c.pos[2], b.c[0] - c.pos[0]) });
          n.step(0); out.push(n);
        }
        this.births++;
      } else out.push(c);
    }
    this.cells = out;
    if (this.foods.some(f => f.eaten)) { this.foods = this.foods.filter(f => !f.eaten); while (this.foods.length < this.foodCount) this.addFood(); }
    this.write();
  }
  get main() { return this.cells[0]; }
  // 점을 버퍼에 쓰기 — 2장 이분법이 여기서 점마다 쓰인다
  write() {
    const p = this.p, fl = p.flat, n = this.cells.length;
    const det = p.detail * Math.min(1, Math.sqrt(12 / n));
    let o = 0;
    const P = this.position, N = this.normal, C = this.color, S = this.size, G = this.glyph, K = this.kind, cap = this.cap;
    const put = (x, y, z, nx, ny, nz, col, sz, gl, kd, br = 1) => {
      if (o >= cap) return;
      P[o * 3] = x; P[o * 3 + 1] = y; P[o * 3 + 2] = z; N[o * 3] = nx; N[o * 3 + 1] = ny; N[o * 3 + 2] = nz;
      C[o * 3] = col[0] * br; C[o * 3 + 1] = col[1] * br; C[o * 3 + 2] = col[2] * br; S[o] = sz; G[o] = gl; K[o] = kd; o++;
    };
    for (const c of this.cells) {
      const B = c.blobs, R = c.R;
      // 세포막: 덩어리 중심에서 바깥으로 쏜 선마다 경계(값 = 1)를 이분법으로 찾음
      if (this.show.membrane) for (let bi = 0; bi < B.length; bi++) {
        const b = B[bi], r = Math.sqrt(b.r2);
        if (r < 0.05) continue;
        const M = Math.max(24, Math.round(2600 * det * b.r2));
        const D = fib(M);
        for (let i = 0; i < M; i++) {
          const dx = D[i * 3], dy = D[i * 3 + 1] * fl, dz = D[i * 3 + 2];
          if (dy < -0.25 * fl) continue;                               // 바닥에 닿은 아랫면은 건너뜀
          const at = t => field(b.c[0] + dx * t, b.c[1] + dy * t, b.c[2] + dz * t, B, fl);
          const hi = 4 * R;
          if (at(hi) > 1) continue;
          const t = findEdge(at, 0, hi, p.iters);
          const x = b.c[0] + dx * t, y = b.c[1] + dy * t, z = b.c[2] + dz * t;
          if (y < 0.01) continue;
          // 이 자리를 가장 세게 만드는 덩어리가 나일 때만 찍음 (겹쳐 찍지 않게)
          let best = -1, bv = -1, gx = 0, gy = 0, gz = 0;
          for (let j = 0; j < B.length; j++) {
            const q = B[j], ex = x - q.c[0], ey = y - q.c[1], ez = z - q.c[2], d2 = ex * ex + ey * ey / (fl * fl) + ez * ez + 1e-9;
            const v = q.r2 / d2; if (v > bv) { bv = v; best = j; }
            const w = 4 * v * v / d2; gx += w * ex; gy += w * ey / (fl * fl); gz += w * ez;   // 경계의 바깥 방향 = 값이 줄어드는 쪽
          }
          if (best !== bi) continue;
          const gl = Math.hypot(gx, gy, gz) || 1;
          const h = hash(c.id, b.part, i);
          put(x, y, z, gx / gl, gy / gl, gz / gl, c.tint, 1, Math.floor(h * 10), KIND.MEMBRANE);
        }
      }
      // 세포질: 안쪽에서 천천히 도는 자음 (값이 1.25보다 큰 곳만)
      if (this.show.cyto) {
        const Nc = Math.max(20, Math.round(320 * det * R * R));
        const sp = c.split ? smooth(Math.min(1, c.split.u / 0.25)) : 0;
        for (let i = 0; i < Nc; i++) {
          const h1 = hash(c.id, 101, i), h2 = hash(c.id, 102, i), h3 = hash(c.id, 103, i);
          const rr = Math.cbrt(h1) * 0.95, th = h2 * 6.283 + c.t * 0.25 * (1.1 - rr), yy = (h3 - 0.5) * 0.8;
          let cx = c.pos[0], cz = c.pos[2], sc = R;
          if (c.split && sp > 0) { const side = i % 2 ? 1 : 2, bb = B.find(q => q.part === side); if (bb) { cx += (bb.c[0] - cx) * sp; cz += (bb.c[2] - cz) * sp; sc = R + (c.rd - R) * sp; } }
          const x = cx + Math.cos(th) * rr * sc, z = cz + Math.sin(th) * rr * sc, y = R * fl * 0.5 + yy * sc * fl;
          if (field(x, y, z, B, fl) < 1.25 || y < 0.02) continue;
          put(x, y, z, 0, 1, 0, [0.70, 1.00, 0.70], 0.8, 10 + Math.floor(hash(c.id, 104, i) * 14), KIND.CYTO);
        }
      }
      // 핵: 호박색 모음 공. 갈라질 때 핵도 둘로 나뉜다
      if (this.show.nucleus) {
        const Nn = Math.max(30, Math.round(110 * det));
        const D = fib(Nn), rn = 0.2 * R;
        const parts = c.split ? B.filter(q => q.part === 1 || q.part === 2) : [{ c: [c.pos[0], R * fl * 0.5, c.pos[2]] }];
        const sp = c.split ? Math.min(1, c.split.u / 0.5) : 1;
        for (const q of parts) {
          const cx = c.pos[0] + (q.c[0] - c.pos[0]) * sp, cz = c.pos[2] + (q.c[2] - c.pos[2]) * sp, rq = c.split ? rn / (1 + 0.26 * sp) : rn;
          for (let i = 0; i < Nn; i++) {
            const nx = D[i * 3], ny = D[i * 3 + 1], nz = D[i * 3 + 2];
            put(cx + nx * rq, R * fl * 0.5 + ny * rq * 0.85, cz + nz * rq, nx, ny, nz, [1.0, 0.72, 0.30], 0.9, 24 + Math.floor(hash(c.id, 201, i) * 8), KIND.NUCLEUS);
          }
        }
      }
    }
    // 먹이: 작은 빛 알갱이
    if (this.show.food) for (const f of this.foods) {
      const D = fib(40), pulse = 1 + 0.15 * Math.sin(this.time * 3 + f.id);
      for (let i = 0; i < 40; i++) put(f.x + D[i * 3] * 0.16 * pulse, 0.16 + D[i * 3 + 1] * 0.16 * pulse, f.z + D[i * 3 + 2] * 0.16 * pulse, D[i * 3], D[i * 3 + 1], D[i * 3 + 2], [1.0, 0.55, 0.75], 0.6, 17, KIND.FOOD);
    }
    // 접시 테두리
    if (this.show.dish) for (let i = 0; i < 360; i++) {
      const a = i / 360 * 6.283;
      put(Math.cos(a) * this.radius, 0.02, Math.sin(a) * this.radius, 0, 1, 0, [0.45, 0.65, 0.75], 0.7, i % 10, KIND.DISH);
    }
    this.count = o;
  }
}
