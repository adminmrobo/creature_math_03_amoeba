# 3장 매끄러운 노이즈 — 정수 자리마다 난수, 그 사이는 3t² − 2t³ 로 부드럽게 잇기
# 실행: python ch03_noise.py  →  ch03_noise.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False

def smooth(t): return t * t * (3 - 2 * t)
def noise(x, values):
    i = np.floor(x).astype(int); t = x - i
    a, b = values[i % len(values)], values[(i + 1) % len(values)]
    return a + (b - a) * smooth(t)
def linear(x, values):
    i = np.floor(x).astype(int); t = x - i
    a, b = values[i % len(values)], values[(i + 1) % len(values)]
    return a + (b - a) * t

# 숫자로 한 번: 3에서 0.2, 4에서 0.8
v = np.zeros(8); v[3], v[4] = 0.2, 0.8
for x in (3.25, 3.5):
    print(f"x = {x}: 매끄럽게 {float(noise(np.array(x), v)):.4f}  /  직선으로 {float(linear(np.array(x), v)):.4f}")
print(f"3t² − 2t³ 의 기울기 6t − 6t²: t=0 → {6*0-6*0:.0f}, t=0.5 → {6*.5-6*.25:.1f}, t=1 → {6-6:.0f}  (양 끝에서 0이라 꺾이지 않음)")

rng = np.random.default_rng(3)
vals = rng.random(32)
x = np.linspace(0, 12, 1200)
fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
a1.plot(x, linear(x, vals), color="#c9d3dd", label="straight lines (kinks)")
a1.plot(x, noise(x, vals), color="#2f7fb8", lw=2, label="smoothstep 3t^2 - 2t^3")
a1.plot(np.arange(13), vals[:13], "o", color="#e2577f", ms=4, label="random value at each integer")
a1.set_title("Value noise"); a1.set_xlabel("time x speed"); a1.legend(fontsize=8)
# 위족 네 개의 길이가 시간에 따라: 같은 함수, 다른 씨앗
for k, col in enumerate(("#2f7fb8", "#e0952f", "#2e9d6a", "#8a6fd1")):
    vk = np.random.default_rng(10 + k).random(32)
    a2.plot(x, 1.35 * (0.12 + 0.88 * noise(x * 0.35 * 3, vk) ** 1.2), color=col, label=f"lobe {k+1}")
a2.set_title("Lobe reach over time (4 lobes, 4 seeds)"); a2.set_xlabel("seconds x 3"); a2.legend(fontsize=8)
plt.tight_layout(); plt.savefig("ch03_noise.png")
