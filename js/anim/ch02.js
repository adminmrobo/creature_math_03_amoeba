// 2장 실험: 이분법 — 중심에서 쏜 선마다 범위를 반씩 좁혀 테두리 찾기
import { panel, loop, C, label } from '../chapter.js';
import { field2D } from '../amoeba-core.js';
import { frame, contour } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'it', label: '선마다 반으로 나누는 횟수', min: 1, max: 14, step: 1, value: 4, dp: 0 },
    { key: 'rays', label: '선의 수', min: 8, max: 180, step: 1, value: 48, dp: 0 },
    { key: 'pick', label: '짚어 볼 선 (각도)', min: 0, max: 359, step: 1, value: 20, dp: 0, fmt: v => v + '°' },
  ], toggles: [{ key: 'truth', label: '진짜 테두리(값 1인 선) 겹쳐 보기', value: true }] });
  const g = p.g, F = frame(250, 210, 78);
  const blobs = t => [{ x: 0, y: 0, r: 1 }, { x: 1.45 + 0.15 * Math.sin(t), y: 0.3, r: 0.45 }, { x: -0.9, y: -1.2 + 0.1 * Math.cos(t * 0.7), r: 0.4 }];
  const bis = (B, ang, it, log) => { let lo = 0, hi = 3; for (let i = 0; i < it; i++) { const m = (lo + hi) / 2, v = field2D(m * Math.cos(ang), m * Math.sin(ang), B); log && log.push([lo, hi, m, v]); if (v > 1) lo = m; else hi = m; } return [lo, hi]; };
  loop(p, () => {}, () => {
    const B = blobs(p.st.t * 0.6), it = p.val.it, N = p.val.rays, ang = p.val.pick * Math.PI / 180;
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    if (p.val.truth) contour(g, F, B, 0, 0, 500, 420, 4, 5, 'rgba(127,211,255,.35)', 6);
    g.strokeStyle = 'rgba(255,255,255,.08)';
    const edge = [];
    for (let k = 0; k < N; k++) {
      const a = 2 * Math.PI * k / N, [lo, hi] = bis(B, a, it), m = (lo + hi) / 2;
      g.beginPath(); g.moveTo(F.X(0), F.Y(0)); g.lineTo(F.X(3 * Math.cos(a)), F.Y(3 * Math.sin(a))); g.stroke();
      edge.push([F.X(m * Math.cos(a)), F.Y(m * Math.sin(a))]);
    }
    g.strokeStyle = C.cyan; g.lineWidth = 2; g.beginPath(); edge.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.stroke(); g.lineWidth = 1;
    for (const q of edge) { g.fillStyle = C.white; g.fillRect(q[0] - 2, q[1] - 2, 4, 4); }
    // 짚은 선
    const log = []; bis(B, ang, it, log);
    g.strokeStyle = C.amber; g.lineWidth = 2; g.beginPath(); g.moveTo(F.X(0), F.Y(0)); g.lineTo(F.X(3 * Math.cos(ang)), F.Y(3 * Math.sin(ang))); g.stroke(); g.lineWidth = 1;
    // 오른쪽: 막대가 반씩
    const bx = 540, bw = 320, top = 46, rowH = Math.min(24, 330 / it);
    label(g, '짚은 선 위의 남은 범위 (0 ~ 3)', bx, 28, C.text, 13);
    log.forEach(([lo, hi, m, v], i) => {
      const y = top + i * rowH;
      g.fillStyle = 'rgba(255,122,156,.75)'; g.fillRect(bx + lo / 3 * bw, y, Math.max(2, (hi - lo) / 3 * bw), rowH * 0.6);
      g.fillStyle = v > 1 ? C.green : C.coral; g.beginPath(); g.arc(bx + m / 3 * bw, y + rowH * 0.3, 3.5, 0, 7); g.fill();
    });
    const [lo, hi] = bis(B, ang, it), m = (lo + hi) / 2;
    g.fillStyle = C.amber; g.beginPath(); g.arc(F.X(m * Math.cos(ang)), F.Y(m * Math.sin(ang)), 6, 0, 7); g.fill();
    label(g, '초록 점 = 안쪽(값 > 1), 분홍 점 = 바깥', bx, 404, C.sub, 12);
    p.read.textContent = `짚은 선: ${it}번 나눈 뒤 범위 [${lo.toFixed(4)}, ${hi.toFixed(4)}] → 폭 ${(hi - lo).toFixed(4)} (= 3 ÷ 2^${it})\n`
      + `값 계산 ${N} × ${it} = ${(N * it).toLocaleString()}번으로 테두리 점 ${N}개`;
  });
}
