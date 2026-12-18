// 3장 실험: 매끄러운 노이즈 — 위족 넷이 노이즈를 읽어 늘었다 줄었다
import { panel, loop, C, label } from '../chapter.js';
import { noise1, smooth } from '../amoeba-core.js';
import { frame, heat, contour } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'speed', label: '꿈틀대는 빠르기', min: 0, max: 2, step: 0.05, value: 0.6 },
    { key: 'reach', label: '뻗는 길이', min: 0, max: 2, step: 0.05, value: 1.35 },
  ], toggles: [{ key: 'lin', label: '직선으로 잇기 (꺾임 있음)', value: false }] });
  const g = p.g, F = frame(690, 215, 58), COL = [C.cyan, C.amber, C.green, C.lilac];
  let x = 0;
  const nz = (v, seed, lin) => { if (!lin) return noise1(v, seed); const i = Math.floor(v), t = v - i, a = noise1(i, seed), b = noise1(i + 1, seed); return a + (b - a) * t; };
  p.st.onReset = () => { x = 0; };
  loop(p, dt => { x += dt * p.val.speed * 1.5; }, () => {
    const lin = p.val.lin, R = p.val.reach;
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    // 왼쪽: 노이즈 그래프 4줄 (지난 6칸)
    const gx = 24, gw = 405, x0 = x - 6;
    for (let k = 0; k < 4; k++) {
      const gy = 70 + k * 88, gh = 62;
      g.strokeStyle = C.grid; g.strokeRect(gx, gy - gh, gw, gh);
      for (let i = Math.ceil(x0); i <= x; i++) { const px = gx + (i - x0) / 6 * gw, v = noise1(i, 50 + k); g.fillStyle = C.coral; g.beginPath(); g.arc(px, gy - gh * v, 3.5, 0, 7); g.fill(); }
      g.strokeStyle = COL[k]; g.lineWidth = 2; g.beginPath();
      for (let i = 0; i <= 240; i++) { const v = x0 + 6 * i / 240, y = gy - gh * nz(v, 50 + k, lin); i ? g.lineTo(gx + gw * i / 240, y) : g.moveTo(gx + gw * i / 240, y); }
      g.stroke(); g.lineWidth = 1;
      label(g, `위족 ${k + 1}`, gx + gw + 8, gy - gh / 2 + 5, COL[k], 12);
    }
    label(g, '분홍 점 = 정수 자리의 난수, 선 = 그 사이 잇기 (오른쪽 끝이 지금)', gx, 410, C.sub, 12);
    // 오른쪽: 아메바
    const B = [{ x: 0, y: 0, r: 1 }], ends = [];
    for (let k = 0; k < 4; k++) {
      const ang = k * Math.PI / 2 + 0.6 * (noise1(x * 0.4, 7 + k) - 0.5), ext = R * (0.12 + 0.88 * Math.pow(nz(x, 50 + k, lin), 1.2));
      for (let j = 0; j < 3; j++) { const e = 0.5 + ext * (0.4 + 0.36 * j); B.push({ x: e * Math.cos(ang), y: e * Math.sin(ang), r: 0.48 * (1 - 0.14 * j) }); }
      ends.push([ang, ext]);
    }
    heat(g, F, B, 500, 0, 380, 420, 4, 6, [38, 110, 92]); contour(g, F, B, 500, 0, 380, 420);
    ends.forEach(([a, e], k) => { const d = 0.5 + e * 1.12; g.fillStyle = COL[k]; g.beginPath(); g.arc(F.X(d * Math.cos(a)), F.Y(d * Math.sin(a)), 5, 0, 7); g.fill(); });
    g.fillStyle = C.amber; g.beginPath(); g.arc(F.X(0), F.Y(0), 9, 0, 7); g.fill();
    const t = x - Math.floor(x);
    p.read.textContent = `x = ${x.toFixed(2)} → 정수 사이 t = ${t.toFixed(2)},  ${lin ? `직선 잇기 s = t = ${t.toFixed(3)}` : `s(t) = 3t² − 2t³ = ${smooth(t).toFixed(3)}`}\n`
      + `위족 길이: ${ends.map(([, e], k) => `${k + 1}번 ${e.toFixed(2)}`).join(' · ')}`;
  });
}
