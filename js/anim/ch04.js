// 4장 실험: 기울기 — 먹이 냄새가 진해지는 쪽으로 기어가기
import { panel, loop, C, label } from '../chapter.js';
import { smell, smellGrad, noise1 } from '../amoeba-core.js';
import { frame, contour } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'sense', label: '냄새 따르기', min: 0, max: 1, step: 0.05, value: 0.6 },
    { key: 'speed', label: '기어가는 빠르기', min: 0.1, max: 1.5, step: 0.05, value: 0.6 },
  ], toggles: [{ key: 'arrows', label: '기울기 화살표 보기', value: true }] });
  const g = p.g, F = frame(440, 210, 34);
  let foods, a, trail, eaten;
  const reset = () => { foods = [{ x: 8, z: 1 }, { x: -7, z: 3.5 }]; a = { x: 0, z: -4.5, h: 1.2, t: 0 }; trail = []; eaten = 0; };
  reset(); p.st.onReset = reset;
  p.cv.style.touchAction = 'none';
  p.cv.addEventListener('pointerdown', e => {
    const r = p.cv.getBoundingClientRect(), x = F.ix((e.clientX - r.left) * 880 / r.width), z = F.iy((e.clientY - r.top) * 420 / r.height);
    let k = 0, best = 1e9; foods.forEach((f, i) => { const d = Math.hypot(f.x - x, f.z - z); if (d < best) { best = d; k = i; } });
    foods[k] = { x, z };
  });
  // 냄새 지도는 먹이가 바뀔 때만 다시 그림
  const map = document.createElement('canvas'); map.width = 880; map.height = 420; const mg = map.getContext('2d'); let key = '';
  loop(p, dt => {
    a.t += dt;
    const gr = smellGrad(a.x, a.z, foods);
    if (Math.hypot(...gr) > 1e-6) { let dh = Math.atan2(gr[1], gr[0]) - a.h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); a.h += dh * Math.min(1, p.val.sense * 1.2 * dt); }
    a.h += (noise1(a.t * 0.5, 3) - 0.5) * 2.2 * dt;
    a.x += Math.cos(a.h) * p.val.speed * dt; a.z += Math.sin(a.h) * p.val.speed * dt;
    a.x = Math.max(-12.5, Math.min(12.5, a.x)); a.z = Math.max(-5.8, Math.min(5.8, a.z));
    trail.push([a.x, a.z]); if (trail.length > 900) trail.shift();
    foods.forEach((f, i) => { if (Math.hypot(f.x - a.x, f.z - a.z) < 0.7) { eaten++; const s = Math.sin(eaten * 12.9898) * 43758.5; foods[i] = { x: -11 + 22 * (s - Math.floor(s)), z: -5 + 10 * ((s * 7) % 1 + 1) % 1 }; } });
  }, () => {
    const k = JSON.stringify(foods);
    if (k !== key) {
      key = k;
      for (let py = 0; py < 420; py += 6) for (let px = 0; px < 880; px += 6) {
        const c = smell(F.ix(px + 3), F.iy(py + 3), foods), v = Math.min(1, c);
        mg.fillStyle = `rgb(${11 + 140 * v | 0},${29 + 40 * v | 0},${43 + 70 * v | 0})`; mg.fillRect(px, py, 6, 6);
      }
    }
    g.drawImage(map, 0, 0);
    if (p.val.arrows) {
      g.strokeStyle = 'rgba(255,255,255,.45)';
      for (let gx = -12; gx <= 12; gx += 2) for (let gz = -5; gz <= 5; gz += 2) {
        const gr = smellGrad(gx, gz, foods), L = Math.hypot(...gr) || 1, s = Math.min(1, L * 6) * 0.8;
        const x1 = F.X(gx), y1 = F.Y(gz), x2 = F.X(gx + gr[0] / L * s), y2 = F.Y(gz + gr[1] / L * s);
        g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(x2 - 1.5, y2 - 1.5, 3, 3);
      }
    }
    g.strokeStyle = 'rgba(123,224,168,.55)'; g.beginPath(); trail.forEach((q, i) => i ? g.lineTo(F.X(q[0]), F.Y(q[1])) : g.moveTo(F.X(q[0]), F.Y(q[1]))); g.stroke();
    for (const f of foods) { g.fillStyle = C.coral; g.beginPath(); g.arc(F.X(f.x), F.Y(f.z), 9, 0, 7); g.fill(); }
    // 아메바 (몸 + 가고 싶은 쪽 위족)
    const B = [{ x: a.x, y: a.z, r: 0.8 }];
    for (let q = 0; q < 4; q++) { const ang = a.h + q * Math.PI / 2, ext = 0.3 + 0.9 * Math.max(0, Math.cos(q * Math.PI / 2)) * (0.4 + 0.6 * p.val.sense) + 0.3 * noise1(a.t + q * 3, 9 + q);
      for (let j = 0; j < 2; j++) { const e = 0.5 + ext * (0.5 + 0.5 * j); B.push({ x: a.x + e * Math.cos(ang), y: a.z + e * Math.sin(ang), r: 0.4 }); } }
    contour(g, F, B, Math.max(0, F.X(a.x) - 90), Math.max(0, F.Y(a.z) - 90), 180, 180, 4, 4, C.green, 2.5);
    const gr = smellGrad(a.x, a.z, foods);
    g.strokeStyle = C.amber; g.lineWidth = 3; g.beginPath(); g.moveTo(F.X(a.x), F.Y(a.z)); g.lineTo(F.X(a.x + gr[0] * 12), F.Y(a.z + gr[1] * 12)); g.stroke(); g.lineWidth = 1;
    label(g, '캔버스를 누르면 가까운 먹이가 그 자리로 옮겨집니다', 12, 410, C.text, 12);
    p.read.textContent = `지금 자리 (${a.x.toFixed(1)}, ${a.z.toFixed(1)})  냄새 ${smell(a.x, a.z, foods).toFixed(3)}  기울기 (${gr[0].toFixed(4)}, ${gr[1].toFixed(4)})\n`
      + `냄새 따르기 ${p.val.sense.toFixed(2)} · 먹은 먹이 ${eaten}개`;
  });
}
