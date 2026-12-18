# 5장 분열 문턱 — 두 덩어리 사이 한가운데 값 = 2 × (2r/d)⁴. 1 아래로 내려가면 허리가 끊긴다.
# 실행: python ch05_split.py  →  ch05_split.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False

def mid(r, d): return 2 * (2 * r / d) ** 4
r = 1.0
for d in (2.2, 2.6):
    v = mid(r, d)
    print(f"r = 1, 거리 d = {d}: 한가운데 값 = 2 × (2/{d})^4 = {v:.3f} → {'붙어 있음' if v > 1 else '끊어짐'}")
gap = 32 ** 0.25 * r
print(f"끊어지는 거리 d = (32)^(1/4) × r = {gap:.3f} × r")
rd = 1 / 2 ** (1 / 3)
print(f"딸 반지름 0.794이면 문턱 = {32 ** 0.25 * rd:.3f}")
# 엔진: 거리 = smooth(u) × 3.3 × 딸 반지름. 문턱을 넘는 u와 시각(갈라지는 시간 3초)
from math import isclose
lo, hi = 0.0, 1.0
for _ in range(40):
    u = (lo + hi) / 2; s = u * u * (3 - 2 * u)
    if s * 3.3 < 32 ** 0.25: lo = u
    else: hi = u
print(f"엔진에서 허리가 끊기는 때: 갈라지기 시작 후 {u*3:.2f}초 (3초 중)")

ds = np.linspace(1.4, 3.4, 300)
fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
a1.plot(ds, mid(r, ds), color="#2f7fb8"); a1.axhline(1, color="#e0952f", ls="--"); a1.axvline(gap, color="#e2577f", ls=":")
a1.set_ylim(0, 6); a1.set_xlabel("distance between the two halves d (r = 1)"); a1.set_title(f"Value at the midpoint; breaks at d = {gap:.3f}")
xs = np.linspace(-3, 3, 400); ys = np.linspace(-1.6, 1.6, 220); X, Y = np.meshgrid(xs, ys)
for d, col in ((2.0, "#2e9d6a"), (2.3, "#2f7fb8"), (2.45, "#e0952f"), (2.8, "#e2577f")):
    F = (r * r / ((X - d / 2) ** 2 + Y ** 2 + 1e-12)) ** 2 + (r * r / ((X + d / 2) ** 2 + Y ** 2 + 1e-12)) ** 2
    cs = a2.contour(X, Y, F, levels=[1], colors=col)
    a2.plot([], [], color=col, label=f"d = {d}")
a2.set_aspect("equal"); a2.legend(fontsize=8, loc="upper right"); a2.set_title("Outline as the halves move apart")
plt.tight_layout(); plt.savefig("ch05_split.png")
