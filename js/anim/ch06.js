// 6장 실험: 세제곱근 — 몸의 양을 반씩 나누면 반지름은 0.794배
import { panel, loop, C, label } from '../chapter.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'k', label: '나눈 횟수 (자라지 않고)', min: 0, max: 6, step: 1, value: 1, dp: 0 },
  ], toggles: [{ key: 'half', label: '반지름을 반으로 나누기 (틀린 방법)', value: false }] });
  const g = p.g;
  loop(p, () => {}, () => {
    const k = p.val.k, half = p.val.half, f = half ? 0.5 : Math.pow(2, -1 / 3), n = 2 ** k, r = Math.pow(f, k);
    const vol = n * r ** 3, surf = n * r * r;
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    // 왼쪽: 세포들 (처음 반지름 1 = 110px)
    const S = 110, cols = Math.ceil(Math.sqrt(n)), cell = Math.max(2 * r * S + 6, 20), ox = 300 - cols * cell / 2, oy = 210 - Math.ceil(n / cols) * cell / 2;
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.setLineDash([4, 6]); g.beginPath(); g.arc(300, 210, S, 0, 7); g.stroke(); g.setLineDash([]);
    for (let i = 0; i < n; i++) {
      const cx = ox + (i % cols + 0.5) * cell, cy = oy + (Math.floor(i / cols) + 0.5) * cell;
      g.fillStyle = half ? 'rgba(255,122,156,.35)' : 'rgba(123,224,168,.35)'; g.strokeStyle = half ? C.coral : C.green; g.lineWidth = 2;
      g.beginPath(); g.arc(cx, cy, Math.max(1.5, r * S), 0, 7); g.fill(); g.stroke(); g.lineWidth = 1;
      g.fillStyle = C.amber; g.beginPath(); g.arc(cx, cy, Math.max(1, r * S * 0.22), 0, 7); g.fill();
    }
    label(g, '점선 = 처음 아메바 (반지름 1)', 20, 404, C.sub, 12);
    // 오른쪽: 막대
    const bx = 620, bw = 60, base = 360, H = 260;
    const bar = (x, v, col, name, vmax = 2) => { const h = Math.min(1, v / vmax) * H; g.fillStyle = col; g.fillRect(x, base - h, bw, h); label(g, v.toFixed(3), x + bw / 2, base - h - 8, C.text, 13, 'center'); label(g, name, x + bw / 2, base + 20, C.sub, 12, 'center'); };
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.setLineDash([4, 5]); g.beginPath(); g.moveTo(bx - 10, base - H / 2); g.lineTo(bx + 2 * bw + 50, base - H / 2); g.stroke(); g.setLineDash([]);
    label(g, '1', bx - 24, base - H / 2 + 4, C.sub, 12);
    bar(bx, vol, half ? C.coral : C.green, '전체 몸의 양');
    bar(bx + bw + 40, Math.min(surf, 2), C.cyan, '전체 막 넓이');
    if (surf > 2) label(g, `(${surf.toFixed(2)})`, bx + 1.5 * bw + 40, base - H - 24, C.cyan, 12, 'center');
    p.read.textContent = `${k}번 나눔 → ${n}마리, 하나의 반지름 ${f.toFixed(3)}^${k} = ${r.toFixed(3)}\n`
      + `전체 몸의 양 = ${n} × ${r.toFixed(3)}³ = ${vol.toFixed(3)}${half ? '  ← 나눌 때마다 1/4로 줄어듦' : '  ← 늘 1'} · 전체 막 넓이 = ${surf.toFixed(3)}배`;
  });
}
