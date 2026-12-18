# 2장 이분법 — 중심에서 쏜 선 위에서 값이 정확히 1인 자리를 반씩 좁혀 찾기
# 실행: python ch02_bisect.py  →  ch02_bisect.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False

def f(t, r=1.0):               # 덩어리 하나(r=1), 중심에서 t만큼 떨어진 곳의 값
    return (r / t) ** 4

lo, hi = 0.0, 3.0
rows = []
for k in range(1, 11):
    mid = (lo + hi) / 2
    v = f(mid)
    rows.append((k, lo, hi, mid, v))
    if v > 1: lo = mid          # 아직 안쪽 → 안쪽 끝을 옮김
    else: hi = mid              # 이미 바깥 → 바깥쪽 끝을 옮김
for k, a, b, m, v in rows[:4]:
    print(f"{k}번째: 범위 [{a:.4f}, {b:.4f}]  가운데 {m:.4f} → 값 {v:.3f} → {'안쪽' if v > 1 else '바깥'}")
print(f"10번 뒤 범위 폭 = 3 ÷ 2^10 = {hi - lo:.5f},  찾은 경계 = {(lo + hi) / 2:.4f}")

# 선 한 줄 대신 둘레 전체: 몸 + 위족 둘
blobs = [(0, 0, 1.0), (1.5, 0.3, 0.45), (-0.9, -1.2, 0.4)]
def F(x, y):
    return sum((r * r / ((x - bx) ** 2 + (y - by) ** 2 + 1e-12)) ** 2 for bx, by, r in blobs)
edge = []
for a in np.linspace(0, 2 * np.pi, 180, endpoint=False):
    lo, hi = 0.0, 4.0
    for _ in range(14):
        m = (lo + hi) / 2
        if F(m * np.cos(a), m * np.sin(a)) > 1: lo = m
        else: hi = m
    edge.append(((lo + hi) / 2 * np.cos(a), (lo + hi) / 2 * np.sin(a)))
edge = np.array(edge)
print(f"둘레 180방향 × 14번 = 값 계산 {180*14:,}번으로 경계 점 180개")

fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
ts = np.linspace(0.3, 3, 300)
a1.plot(ts, f(ts), color="#2f7fb8"); a1.axhline(1, color="#e0952f", ls="--"); a1.set_ylim(0, 4)
for k, a, b, m, v in rows[:5]:
    a1.plot([a, b], [3.6 - 0.3 * k] * 2, color="#e2577f", lw=3); a1.plot(m, 3.6 - 0.3 * k, "ko", ms=3)
a1.set_title("Bisection: the bracket halves every step"); a1.set_xlabel("distance from the center t"); a1.set_ylabel("field value")
xs = np.linspace(-2.2, 2.6, 300); X, Y = np.meshgrid(xs, xs)
a2.contour(X, Y, F(X, Y), levels=[1], colors="#2f7fb8")
a2.plot(edge[:, 0], edge[:, 1], ".", color="#e2577f", ms=4); a2.set_aspect("equal")
for e in edge[::12]: a2.plot([0, e[0]], [0, e[1]], color="#c9d3dd", lw=.6)
a2.set_title("180 rays, 14 halvings each = the outline")
plt.tight_layout(); plt.savefig("ch02_bisect.png")
