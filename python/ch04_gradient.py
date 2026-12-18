# 4장 기울기 — 먹이 냄새가 진해지는 쪽을 양옆 두 번 재서 알아내고, 그쪽으로 조금씩 기어가기
# 실행: python ch04_gradient.py  →  ch04_gradient.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False

S = 3.0
def smell(x, z, foods):
    return sum(1 / (1 + ((x - fx) ** 2 + (z - fz) ** 2) / S ** 2) for fx, fz in foods)
def grad(x, z, foods, h=0.1):
    return np.array([(smell(x + h, z, foods) - smell(x - h, z, foods)) / (2 * h),
                     (smell(x, z + h, foods) - smell(x, z - h, foods)) / (2 * h)])

food = [(4, 0)]
r, l = smell(0.1, 0, food), smell(-0.1, 0, food)
print(f"오른쪽(0.1, 0) 냄새 {r:.5f}, 왼쪽(-0.1, 0) 냄새 {l:.5f} → 기울기 = ({r:.5f} − {l:.5f}) ÷ 0.2 = {(r-l)/0.2:.4f}")
print(f"위아래로 재면 {grad(0, 0, food)[1]:.4f} → 오른쪽(먹이 쪽)으로 가면 됨")

foods = [(4, 0), (-3, 5)]
def walk(sense, seed=1, steps=600, dt=1/30, speed=0.35):
    rng = np.random.default_rng(seed)
    p, head, path = np.array([0.0, -4.0]), rng.random() * 2 * np.pi, []
    for _ in range(steps):
        g = grad(*p, foods)
        want = np.arctan2(g[1], g[0])
        dh = np.arctan2(np.sin(want - head), np.cos(want - head))
        head += dh * min(1, sense * 1.2 * dt) + rng.normal(0, 0.5) * np.sqrt(dt)   # 냄새 쪽으로 + 무작위
        p = p + speed * np.array([np.cos(head), np.sin(head)]) * dt
        path.append(p.copy())
    return np.array(path)
for s in (0.0, 0.6, 1.0):
    P = walk(s)
    d = min(np.hypot(P[-1, 0] - fx, P[-1, 1] - fz) for fx, fz in foods)
    print(f"냄새 따르기 {s}: 20초 뒤 가장 가까운 먹이까지 {d:.2f}")

xs = np.linspace(-7, 7, 200); X, Z = np.meshgrid(xs, xs)
fig, ax = plt.subplots(figsize=(6, 5.2), dpi=110)
ax.imshow(smell(X, Z, foods), extent=(-7, 7, -7, 7), origin="lower", cmap="magma")
gx, gz = np.meshgrid(np.linspace(-6, 6, 13), np.linspace(-6, 6, 13))
G = np.array([[grad(a, b, foods) for a, b in zip(ra, rb)] for ra, rb in zip(gx, gz)])
ax.quiver(gx, gz, G[..., 0], G[..., 1], color="white", alpha=.6)
for s, col in ((0.0, "#9fb3c8"), (0.6, "#7fd3ff"), (1.0, "#7be0a8")):
    P = walk(s, steps=900); ax.plot(P[:, 0], P[:, 1], color=col, lw=2, label=f"sense = {s}")
ax.plot(*zip(*foods), "o", color="#ff7a9c", ms=10); ax.legend(loc="lower left", fontsize=8)
ax.set_title("Smell field, its gradient (arrows) and three walks")
plt.tight_layout(); plt.savefig("ch04_gradient.png")
