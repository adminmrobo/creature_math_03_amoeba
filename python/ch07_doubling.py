# 7장 두 배씩 — N = N0 × 2^(t/T). 몇 번 나뉘어야 하나는 log₂ 로 거꾸로 푼다.
# 실행: python ch07_doubling.py  →  ch07_doubling.png
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams["axes.unicode_minus"] = False

T = 12.0
for t in (12, 36, 60):
    print(f"t = {t}초: 2^({t}/12) = {2 ** (t / T):.0f}마리")
n = np.log2(64)
print(f"64마리가 되려면 log₂64 = {n:.0f}번 → {n*T:.0f}초")
print(f"1,000마리: log₂1000 = {np.log2(1000):.2f}번 → {np.log2(1000)*T:.0f}초")

# 엔진처럼: 처음 하나, 나뉘면 딸 둘의 나이는 0. 먹이를 먹으면 조금 빨리 자람 → 차츰 어긋남
def sim(cap=64, seconds=90, dt=1/30, split=3.0, seed=4):
    rng = np.random.default_rng(seed)
    ages, splitting, out = [T * 0.0], [None], []
    for i in range(int(seconds / dt)):
        new_a, new_s = [], []
        for a, s in zip(ages, splitting):
            if s is not None:
                s += dt / split
                if s >= 1: new_a += [0.0, 0.0]; new_s += [None, None]; continue
                new_a.append(a); new_s.append(s); continue
            a += dt * (1 + 0.15 * rng.random())                       # 먹이 운 따라 조금씩 다름
            if a >= T and len(ages) < cap: s = 0.0
            new_a.append(a); new_s.append(s)
        ages, splitting = new_a, new_s
        out.append(len(ages))
    return np.arange(len(out)) * dt, np.array(out)
t, N = sim()
print(f"시뮬레이션: 45초 {N[int(45*30)]}마리, 90초 {N[-1]}마리 (접시 한도 64)")

fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 4), dpi=110)
tt = np.linspace(0, 90, 300)
for ax, log in ((a1, False), (a2, True)):
    ax.plot(tt, np.minimum(64, 2 ** (tt / T)), color="#e0952f", ls="--", label="2^(t/T), stopped at 64")
    ax.step(t, N, color="#2f7fb8", where="post", label="simulation")
    if log: ax.set_yscale("log", base=2)
    ax.set_xlabel("time (s)"); ax.legend(fontsize=8)
a1.set_title("Count: slow, then suddenly fast"); a2.set_title("Same, log scale: a straight line")
plt.tight_layout(); plt.savefig("ch07_doubling.png")
