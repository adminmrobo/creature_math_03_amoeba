// 장 실험 공통: 거리장 지도와 값 1인 테두리(마칭 스퀘어)를 캔버스에 그리기
import { field2D } from '../amoeba-core.js';
import { C } from '../chapter.js';

// 화면 좌표 (px) ↔ 수학 좌표: 가운데 (cx, cy), 1 = S 픽셀
export function frame(cx, cy, S) { return { X: x => cx + x * S, Y: y => cy - y * S, ix: px => (px - cx) / S, iy: py => (cy - py) / S, S }; }

// 값의 지도: 칸마다 색, 1을 넘으면 안쪽 색
export function heat(g, fr, blobs, x0, y0, w, h, n = 4, cell = 6, inside = [40, 120, 105], outside = [11, 29, 43]) {
  for (let py = y0; py < y0 + h; py += cell) for (let px = x0; px < x0 + w; px += cell) {
    const f = field2D(fr.ix(px + cell / 2), fr.iy(py + cell / 2), blobs, n);
    const k = Math.min(1, Math.log10(f + 1e-6) / 1.5 + 1);                // 0.03 → 0, 1 → 1
    const c = f > 1 ? inside : outside.map((o, i) => o + (inside[i] * 0.55 - o) * Math.max(0, k));
    g.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`; g.fillRect(px, py, cell, cell);
  }
}

// 값 1인 테두리: 칸 네 귀퉁이 값으로 선분을 정하고, 변 위 자리는 직선 비율로 어림 (마칭 스퀘어)
export function contour(g, fr, blobs, x0, y0, w, h, n = 4, cell = 6, col = C.white, lw = 2) {
  const cols = Math.ceil(w / cell) + 1, rows = Math.ceil(h / cell) + 1, V = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) V[j * cols + i] = field2D(fr.ix(x0 + i * cell), fr.iy(y0 + j * cell), blobs, n) - 1;
  g.strokeStyle = col; g.lineWidth = lw; g.beginPath();
  const lerp = (a, b) => a / (a - b);
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
    const a = V[j * cols + i], b = V[j * cols + i + 1], c = V[(j + 1) * cols + i + 1], d = V[(j + 1) * cols + i];
    const x = x0 + i * cell, y = y0 + j * cell, pts = [];
    if ((a > 0) !== (b > 0)) pts.push([x + cell * lerp(a, b), y]);
    if ((b > 0) !== (c > 0)) pts.push([x + cell, y + cell * lerp(b, c)]);
    if ((d > 0) !== (c > 0)) pts.push([x + cell * lerp(d, c), y + cell]);
    if ((a > 0) !== (d > 0)) pts.push([x, y + cell * lerp(a, d)]);
    if (pts.length >= 2) { g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[1][0], pts[1][1]); }
    if (pts.length === 4) { g.moveTo(pts[2][0], pts[2][1]); g.lineTo(pts[3][0], pts[3][1]); }
  }
  g.stroke(); g.lineWidth = 1;
}

// 끌 수 있는 점들
export function draggable(cv, W, H, pts, fr, onMove) {
  let hold = -1;
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  cv.style.touchAction = 'none';
  cv.addEventListener('pointerdown', e => {
    const [px, py] = pos(e); let best = 1e9;
    pts.forEach((p, i) => { const d = Math.hypot(fr.X(p.x) - px, fr.Y(p.y) - py); if (d < best && d < 40) { best = d; hold = i; } });
    if (hold < 0 && onMove) onMove(-1, fr.ix(px), fr.iy(py));
    if (hold >= 0) cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', e => { if (hold < 0) return; const [px, py] = pos(e); pts[hold].x = fr.ix(px); pts[hold].y = fr.iy(py); onMove && onMove(hold, pts[hold].x, pts[hold].y); });
  cv.addEventListener('pointerup', () => { hold = -1; });
}
