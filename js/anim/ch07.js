// 7장 실험: 두 배씩 — 실제로 나뉘는 점들과 보통/로그 눈금 그래프
import { panel, loop, C, label } from '../chapter.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'T', label: '두 배가 되는 시간 T (초)', min: 4, max: 20, step: 1, value: 12, dp: 0 },
    { key: 'cap', label: '접시 한도', min: 8, max: 128, step: 8, value: 64, dp: 0 },
  ], toggles: [{ key: 'log', label: '로그 눈금 (1, 2, 4, 8… 같은 간격)', value: false }] });
  const g = p.g;
  let cells, hist, seed;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const reset = () => { seed = 42; cells = [{ x: 0, y: 0, age: 0, s: -1 }]; hist = [[0, 1]]; p.st.t = 0; };
  reset(); p.st.onReset = reset;
  loop(p, dt => {
    const T = p.val.T, out = [];
    for (const c of cells) {
      if (c.s >= 0) { c.s += dt;   // 갈라지는 1초도 T 안에 포함
        if (c.s >= 1) { const a = rnd() * 6.283; out.push({ x: c.x + Math.cos(a) * 0.5, y: c.y + Math.sin(a) * 0.5, age: 0, s: -1 }, { x: c.x - Math.cos(a) * 0.5, y: c.y - Math.sin(a) * 0.5, age: 0, s: -1 }); continue; } }
      else { c.age += dt * (0.925 + 0.15 * rnd()); if (c.age >= T - 1 && cells.length < p.val.cap) c.s = 0; }
      out.push(c);
    }
    cells = out;
    // 서로 밀어내며 퍼지기
    for (let i = 0; i < cells.length; i++) for (let j = i + 1; j < cells.length; j++) { const a = cells[i], b = cells[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-3; if (d < 1) { const m = (1 - d) * 0.1; a.x -= dx / d * m; a.y -= dy / d * m; b.x += dx / d * m; b.y += dy / d * m; } }
    for (const c of cells) { c.x *= 0.999; c.y *= 0.999; }
    if (p.st.t - hist[hist.length - 1][0] > 0.2) hist.push([p.st.t, cells.length]);
  }, () => {
    const T = p.val.T, cap = p.val.cap, log = p.val.log;
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    // 왼쪽: 접시
    const S = 150 / Math.max(3, Math.sqrt(cap) * 0.6);
    g.strokeStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.arc(210, 210, 190, 0, 7); g.stroke();
    for (const c of cells) {
      const r = S * 0.45 * Math.cbrt(0.5 + 0.5 * Math.min(1, c.age / T));
      g.fillStyle = 'rgba(123,224,168,.45)'; g.strokeStyle = C.green;
      if (c.s >= 0) { const o = c.s * r * 0.9; for (const s of [-1, 1]) { g.beginPath(); g.arc(210 + c.x * S + s * o, 210 + c.y * S, r * 0.85, 0, 7); g.fill(); g.stroke(); } }
      else { g.beginPath(); g.arc(210 + c.x * S, 210 + c.y * S, r, 0, 7); g.fill(); g.stroke(); }
    }
    // 오른쪽: 그래프
    const gx = 450, gy = 370, gw = 400, gh = 320, tmax = Math.max(T * 7, p.st.t + 4), nmax = cap * 1.15;
    const Y = n => gy - (log ? Math.log2(Math.max(1, n)) / Math.log2(nmax) : n / nmax) * gh, X = t => gx + t / tmax * gw;
    g.strokeStyle = C.grid; g.strokeRect(gx, gy - gh, gw, gh);
    for (let k = 1; k <= nmax; k *= 2) { g.strokeStyle = 'rgba(255,255,255,.06)'; g.beginPath(); g.moveTo(gx, Y(k)); g.lineTo(gx + gw, Y(k)); g.stroke(); if (log || k >= 16) label(g, String(k), gx - 6, Y(k) + 4, C.sub, 11, 'right'); }
    g.strokeStyle = C.amber; g.setLineDash([5, 5]); g.beginPath();
    for (let i = 0; i <= 200; i++) { const t = tmax * i / 200, n = Math.min(cap, 2 ** (t / T)); i ? g.lineTo(X(t), Y(n)) : g.moveTo(X(t), Y(n)); }
    g.stroke(); g.setLineDash([]);
    g.strokeStyle = C.cyan; g.lineWidth = 2; g.beginPath(); hist.forEach(([t, n], i) => i ? g.lineTo(X(t), Y(n)) : g.moveTo(X(t), Y(n))); g.stroke(); g.lineWidth = 1;
    label(g, `파랑 = 접시 속 실제 수, 주황 점선 = 2^(t/${T}) (한도 ${cap})`, gx, gy - gh - 12, C.text, 12);
    label(g, '시간 →', gx + gw, gy + 18, C.sub, 12, 'right');
    const n = cells.length, theory = 2 ** (p.st.t / T);
    p.read.textContent = `${p.st.t.toFixed(1)}초: 실제 ${n}마리 · 2^(${p.st.t.toFixed(1)} ÷ ${T}) = ${theory < 1e4 ? theory.toFixed(1) : '…'}\n`
      + `한도 ${cap}마리까지 log₂${cap} = ${Math.log2(cap).toFixed(2)}번 → ${(Math.log2(cap) * T).toFixed(0)}초`;
  });
}
