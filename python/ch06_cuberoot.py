# 6장 세제곱근 — 부피(∝ r³)를 반으로 나누면 반지름은 1/∛2 = 0.794배
# 실행: python ch06_cuberoot.py  →  ch06_cuberoot.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False

k = 2 ** (-1 / 3)
print(f"딸 반지름 = 1 ÷ ∛2 = {k:.4f}")
print(f"확인: 딸 부피 {k**3:.4f} × 2 = {2*k**3:.4f} (원래 부피 1)")
print(f"겉넓이: 딸 둘 합 = 2 × {k:.3f}² = {2*k*k:.3f}배 → 겉면이 {100*(2*k*k-1):.0f}% 늘어남")
print(f"반지름을 반(0.5)으로 하면 부피는 0.5³ × 2 = {2*0.5**3:.2f} → 3/4이 사라짐")
for age in (0, 6, 12):
    print(f"자라는 중: 나이 {age}초 (한 주기 12초) → 반지름 = ∛(0.5 + 0.5 × {age}/12) = {(0.5 + 0.5 * age / 12) ** (1/3):.3f}")

gens = np.arange(0, 7)
fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
a1.plot(gens, k ** gens, "o-", color="#2f7fb8", label="radius of one cell")
a1.plot(gens, (k ** gens) ** 3, "s-", color="#e0952f", label="volume of one cell")
a1.plot(gens, 2 ** gens * (k ** gens) ** 2, "^-", color="#e2577f", label="total surface of all cells")
a1.set_xlabel("splits without growing"); a1.legend(fontsize=8); a1.set_title("Halving the volume, not the radius")
t = np.linspace(0, 12, 200)
a2.plot(t, (0.5 + 0.5 * t / 12) ** (1 / 3), color="#2f7fb8", label="radius")
a2.plot(t, 0.5 + 0.5 * t / 12, color="#e0952f", ls="--", label="volume")
a2.set_xlabel("age (s), one cycle = 12 s"); a2.legend(fontsize=8); a2.set_title("Growing back between splits")
plt.tight_layout(); plt.savefig("ch06_cuberoot.png")
