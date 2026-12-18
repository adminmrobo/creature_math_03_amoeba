# 1장 거리장 — 덩어리마다 (r ÷ 거리)⁴ 을 더해서, 값이 1인 곳을 몸의 경계로 삼는다
# 실행: python ch01_field.py  →  ch01_field.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False   # 그래프 글자는 영어 (한글 글꼴이 없어도 깨지지 않게)

def field(x, y, blobs, n=4):
    """blobs: [(가로, 세로, 반지름)]  n: 거리의 몇 제곱으로 줄어드나"""
    f = 0.0
    for bx, by, r in blobs:
        d2 = (x - bx) ** 2 + (y - by) ** 2 + 1e-12
        f = f + (r * r / d2) ** (n / 2)
    return f

one = [(0, 0, 1.0)]
for d in (0.8, 1.0, 2.0):
    print(f"덩어리 하나(r=1), 거리 {d} → 값 {field(d, 0, one):.4f}", "(안)" if field(d, 0, one) > 1 else "(경계)" if abs(field(d, 0, one) - 1) < 1e-9 else "(밖)")
two = [(-1.1, 0, 1.0), (1.1, 0, 1.0)]
print(f"덩어리 둘(r=1, 2.2만큼 떨어짐) 한가운데 값 = 2 × (1/1.1)^4 = {field(0, 0, two):.3f} → 1보다 커서 붙어 있음")

# 몸(r=1) + 위족 4개(덩어리 3개씩, 엔진과 같은 배치): 위족 끝과 위족 사이(골짜기)의 경계 반지름
body_lobes = [(0, 0, 1.0)]
for a in (0, 90, 180, 270):
    for j in range(3):
        e = 0.5 + 1.0 * (0.4 + 0.36 * j)
        body_lobes.append((e * np.cos(np.radians(a)), e * np.sin(np.radians(a)), 0.48 * (1 - 0.14 * j)))
def edge(angle, n):
    lo, hi = 0.0, 5.0
    for _ in range(40):
        m = (lo + hi) / 2
        if field(m * np.cos(angle), m * np.sin(angle), body_lobes, n) > 1: lo = m
        else: hi = m
    return lo
for n in (2, 4):
    tip, valley = edge(0, n), edge(np.pi / 4, n)
    print(f"{n}제곱: 위족 끝 {tip:.3f}, 골짜기 {valley:.3f} → 끝 ÷ 골짜기 = {tip / valley:.2f}")

xs = np.linspace(-2.8, 2.8, 360); ys = np.linspace(-2.8, 2.8, 360)
X, Y = np.meshgrid(xs, ys)
fig, axs = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
for ax, n in zip(axs, (2, 4)):
    F = field(X, Y, body_lobes, n)
    ax.imshow(np.log10(F), extent=(xs[0], xs[-1], ys[0], ys[-1]), origin="lower", cmap="viridis", vmin=-1.5, vmax=1)
    ax.contour(X, Y, F, levels=[1], colors="white", linewidths=2)
    ax.set_title(f"Body + 4 lobes, power n = {n}  (white = value 1)"); ax.set_aspect("equal")
plt.tight_layout(); plt.savefig("ch01_field.png")
