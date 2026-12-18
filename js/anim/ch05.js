// 5장 실험: 분열 문턱 — 두 덩어리를 떼면 한가운데 값이 1 아래로 내려가는 순간 끊어진다
import { panel, loop, C, label } from '../chapter.js';
import { field2D } from '../amoeba-core.js';
import { frame, heat, contour } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'd', label: '두 덩어리 사이 거리 d (▶이면 저절로)', min: 1.2, max: 3.4, step: 0.01, value: 2.2 },
    { key: 'r', label: '덩어리 반지름 r', min: 0.6, max: 1.2, step: 0.001, value: 1, dp: 3 },
  ], toggles: [{ key: 'sq', label: '제곱으로 바꾸기 (문턱이 달라짐)', value: false }] });
  const g = p.g, F = frame(230, 210, 62);
  p.st.running = false; p.cv.parentElement.parentElement.querySelector('.bar .btn').textContent = '▶ 움직이기';
  const inp = root.querySelector('input[type=range]');
  loop(p, () => {}, () => {
    const n = p.val.sq ? 2 : 4, r = p.val.r;
    let d = p.val.d;
    if (p.st.running) { d = 1.4 + 1.8 * (0.5 - 0.5 * Math.cos(p.st.t * 0.6)); inp.value = d; inp.dispatchEvent(new Event('input')); }
    const B = [{ x: -d / 2, y: 0, r }, { x: d / 2, y: 0, r }];
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    heat(g, F, B, 0, 0, 470, 420, n); contour(g, F, B, 0, 0, 470, 420, n, 5);
    const mid = field2D(0, 0, B, n), gap = Math.pow(n === 4 ? 32 : 8, 1 / n) * r;
    for (const b of B) { g.fillStyle = C.amber; g.beginPath(); g.arc(F.X(b.x), F.Y(0), 6, 0, 7); g.fill(); }
    g.fillStyle = mid > 1 ? C.amber : C.coral; g.beginPath(); g.arc(F.X(0), F.Y(0), 6, 0, 7); g.fill();
    label(g, `한가운데 값 ${mid.toFixed(3)}`, F.X(0), F.Y(0) - 70, mid > 1 ? C.amber : C.coral, 15, 'center');
    // 오른쪽: 거리에 따른 한가운데 값
    const gx = 520, gy = 360, gw = 330, gh = 300, dm = 3.4, vm = 4;
    g.strokeStyle = C.grid; g.strokeRect(gx, gy - gh, gw, gh);
    const Yv = v => gy - Math.min(vm, v) / vm * gh, Xd = x => gx + (x - 1.2) / (dm - 1.2) * gw;
    g.strokeStyle = 'rgba(242,177,85,.6)'; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(gx, Yv(1)); g.lineTo(gx + gw, Yv(1)); g.stroke(); g.setLineDash([]);
    g.strokeStyle = 'rgba(255,122,156,.6)'; g.beginPath(); g.moveTo(Xd(gap), gy - gh); g.lineTo(Xd(gap), gy); g.stroke();
    g.strokeStyle = C.cyan; g.lineWidth = 2; g.beginPath();
    for (let i = 0; i <= 200; i++) { const x = 1.2 + (dm - 1.2) * i / 200, v = 2 * Math.pow(2 * r / x, n); i ? g.lineTo(Xd(x), Yv(v)) : g.moveTo(Xd(x), Yv(v)); }
    g.stroke(); g.lineWidth = 1;
    g.fillStyle = C.white; g.beginPath(); g.arc(Xd(d), Yv(mid), 6, 0, 7); g.fill();
    label(g, '한가운데 값 (세로) ↔ 거리 d (가로)', gx, gy - gh - 12, C.text, 13);
    label(g, '1', gx - 14, Yv(1) + 4, C.amber, 12);
    label(g, `끊어지는 거리 ${gap.toFixed(3)}`, Xd(gap) + 6, gy - gh + 18, C.coral, 12);
    p.read.textContent = `한가운데 값 = 2 × (${r.toFixed(3)} ÷ ${(d / 2).toFixed(3)})${n === 4 ? '⁴' : '²'} = ${mid.toFixed(3)} → ${mid > 1 ? '아직 붙어 있음' : '끊어짐'}\n`
      + `끊어지는 거리 = ${n === 4 ? '⁴√32' : '√8'} × r = ${gap.toFixed(3)}${n === 2 ? '  (1장의 네제곱과 다름!)' : ''}`;
  });
}
