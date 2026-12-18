// 1장 실험: 거리장 — 덩어리를 끌면 값 1인 테두리가 따라온다. 제곱/네제곱 비교
import { panel, loop, C, label } from '../chapter.js';
import { field2D } from '../amoeba-core.js';
import { frame, heat, contour, draggable } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'r', label: '덩어리 크기 r', min: 0.3, max: 1.4, step: 0.01, value: 1 },
    { key: 'lobe', label: '위족 덩어리 크기 (오른쪽 그림)', min: 0.2, max: 0.8, step: 0.01, value: 0.48 },
  ], toggles: [{ key: 'sq', label: '제곱으로 바꾸기 (AI가 자주 하는 실수)', value: false }] });
  const g = p.g, L = frame(220, 210, 62), Rf = frame(660, 210, 62);
  const pts = [{ x: -1.1, y: 0 }, { x: 1.1, y: 0 }];
  draggable(p.cv, 880, 420, pts, L);
  loop(p, () => {}, () => {
    const n = p.val.sq ? 2 : 4, r = p.val.r, rl = p.val.lobe;
    const A = pts.map(q => ({ x: q.x, y: q.y, r }));
    const B = [{ x: 0, y: 0, r: 1 }];
    for (const a of [0, 90, 180, 270]) for (let j = 0; j < 3; j++) { const e = 0.5 + (0.4 + 0.36 * j); B.push({ x: e * Math.cos(a * Math.PI / 180), y: e * Math.sin(a * Math.PI / 180), r: rl * (1 - 0.14 * j) }); }
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    heat(g, L, A, 0, 0, 440, 420, n); contour(g, L, A, 0, 0, 440, 420, n);
    heat(g, Rf, B, 440, 0, 440, 420, n); contour(g, Rf, B, 440, 0, 440, 420, n);
    g.fillStyle = '#0b1d2b'; g.fillRect(438, 0, 4, 420);
    for (const q of pts) { g.fillStyle = C.amber; g.beginPath(); g.arc(L.X(q.x), L.Y(q.y), 8, 0, 7); g.fill(); }
    const mx = (pts[0].x + pts[1].x) / 2, my = (pts[0].y + pts[1].y) / 2, fm = field2D(mx, my, A, n);
    g.fillStyle = fm > 1 ? C.coral : C.sub; g.beginPath(); g.arc(L.X(mx), L.Y(my), 5, 0, 7); g.fill();
    label(g, '덩어리 둘 — 주황 점을 끌어 보세요', 14, 24, C.text, 14);
    label(g, '몸 + 위족 4개(덩어리 3개씩)', 456, 24, C.text, 14);
    // 위족 끝 ÷ 골짜기
    const edge = ang => { let lo = 0, hi = 5; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (field2D(m * Math.cos(ang), m * Math.sin(ang), B, n) > 1) lo = m; else hi = m; } return lo; };
    const tip = edge(0), val = edge(Math.PI / 4);
    label(g, `끝 ${tip.toFixed(2)} ÷ 골짜기 ${val.toFixed(2)} = ${(tip / val).toFixed(2)}`, 456, 404, C.amber, 13);
    const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    p.read.textContent = `${n === 4 ? '네제곱' : '제곱'} (r ÷ d)${n === 4 ? '⁴' : '²'} · 두 덩어리 거리 ${d.toFixed(2)} → 한가운데 값 ${fm.toFixed(3)} (${fm > 1 ? '1보다 커서 붙어 있음' : '1보다 작아 떨어져 있음'})\n`
      + `오른쪽: 위족 끝 ÷ 골짜기 = ${(tip / val).toFixed(2)}  ${n === 4 ? '(혹이 또렷함)' : '(혹이 몸에 묻힘)'}`;
  });
}
