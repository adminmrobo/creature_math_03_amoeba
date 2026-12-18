# -*- coding: utf-8 -*-
"""AI가 만든 코드 검사기 — 장 페이지의 프롬프트로 AI가 만든 코드를 실행해, 출력 숫자가 기준값과 맞는지 확인합니다.

사용법:
    python check_ai.py ch05 ai_split.py

- AI 코드를 따로 만든 빈 폴더에서 실행하고(최대 120초), 화면에 찍힌 숫자를 모읍니다.
- 기준값(이 저장소의 python/ch0N_*.py가 낸 값)이 출력에 있는지 허용 오차 안에서 찾습니다.
- '흔한 실수 신호'에 해당하는 숫자가 보이면 따로 알려 줍니다.
- 결과는 판정을 돕는 참고입니다. 출력 형식이 다르면 숫자를 못 찾을 수 있으니, 이상하면 출력을 직접 읽어 보세요.
"""
import os, re, shutil, subprocess, sys, tempfile

# 장별 기준값: (설명, 값, 허용 오차)
EXPECT = {
    "ch01": [("거리 2 → 값", 0.0625, 0.0005), ("거리 0.8 → 값", 2.441, 0.002), ("두 덩어리 한가운데 값", 1.366, 0.002), ("네제곱: 위족 끝 ÷ 골짜기", 1.77, 0.02)],
    "ch02": [("1번째 가운데 1.5의 값", 0.198, 0.002), ("2번째 가운데 0.75의 값", 3.160, 0.002), ("3번째 가운데 1.125의 값", 0.624, 0.002), ("10번 뒤 범위 폭", 0.00293, 0.00002)],
    "ch03": [("x=3.25 매끄러운 값", 0.2938, 0.0005), ("x=3.25 직선 값", 0.35, 0.0005), ("x=3.5 값", 0.5, 0.0005)],
    "ch04": [("오른쪽 냄새", 0.37175, 0.00002), ("왼쪽 냄새", 0.34870, 0.00002), ("기울기", 0.1152, 0.0002)],
    "ch05": [("d=2.2 한가운데 값", 1.366, 0.002), ("d=2.6 한가운데 값", 0.700, 0.002), ("끊어지는 거리 배수", 2.378, 0.002)],
    "ch06": [("딸 반지름", 0.7937, 0.0005), ("겉넓이 합 배수", 1.260, 0.002), ("나이 6초 반지름", 0.909, 0.002)],
    "ch07": [("36초 뒤 수", 8, 0), ("64마리까지 나뉘는 횟수", 6, 0), ("64마리까지 걸리는 시간", 72, 0), ("log₂1000", 9.97, 0.01)],
}
# 흔한 실수 신호: (설명, 판정 함수(숫자 목록) → 참이면 경고)
FLAGS = {
    "ch01": [("끝 ÷ 골짜기가 1.22로만 나옴 → 네제곱 대신 제곱을 썼을 수 있음", lambda xs: any(abs(x - 1.22) < 0.01 for x in xs) and not any(abs(x - 1.77) < 0.02 for x in xs))],
    "ch02": [("범위 폭이 0.3 (3 ÷ 10)으로 나옴 → 반씩이 아니라 10등분으로 계산했을 수 있음", lambda xs: any(abs(x - 0.3) < 1e-9 for x in xs))],
    "ch03": [("x=3.25 값이 0.35뿐 → 3t² − 2t³ 대신 직선으로 이었을 수 있음", lambda xs: any(abs(x - 0.35) < 1e-4 for x in xs) and not any(abs(x - 0.2938) < 5e-4 for x in xs))],
    "ch04": [("기울기가 −0.1152 → 오른쪽 − 왼쪽 순서를 뒤집었을 수 있음 (먹이 반대로 감)", lambda xs: any(abs(x + 0.1152) < 2e-4 for x in xs))],
    "ch05": [("끊어지는 거리가 2.828 → (r/d)⁴ 대신 (r/d)² 로 계산했을 수 있음", lambda xs: any(abs(x - 2.828) < 0.002 for x in xs))],
    "ch06": [("딸 반지름이 0.5 → 반지름을 반으로 나눴을 수 있음 (부피가 1/4로 줄어듦)", lambda xs: any(abs(x - 0.5) < 1e-9 for x in xs) and not any(abs(x - 0.7937) < 5e-4 for x in xs))],
    "ch07": [("36초 뒤 수가 6 또는 4 → 두 배가 아니라 더하기로 계산했을 수 있음", lambda xs: (6 in xs or 4 in xs) and 8 not in xs)],
}

def numbers(text):
    return [float(m) for m in re.findall(r"-?\d+(?:\.\d+)?", text.replace(",", ""))]

def main():
    if len(sys.argv) != 3 or sys.argv[1] not in EXPECT:
        print(__doc__); print("장 이름:", ", ".join(EXPECT)); sys.exit(1)
    ch, code = sys.argv[1], os.path.abspath(sys.argv[2])
    d = tempfile.mkdtemp(); shutil.copy(code, d)
    try:
        r = subprocess.run([sys.executable, os.path.basename(code)], cwd=d, capture_output=True, text=True, timeout=120)
    except subprocess.TimeoutExpired:
        print("✗ 120초 안에 끝나지 않았습니다. 그래프 창(plt.show)을 띄우는 코드라면 닫거나 저장만 하게 바꿔 보세요."); sys.exit(2)
    out = r.stdout
    print("── AI 코드 출력 ──────────────"); print(out.strip() or "(출력 없음)")
    if r.returncode:
        print("── 오류 ──"); print(r.stderr.strip()[-800:])
    xs = numbers(out)
    print("── 기준값 대조 ──────────────")
    ok = 0
    for label, val, tol in EXPECT[ch]:
        hit = any(abs(x - val) <= tol + 1e-12 for x in xs)
        ok += hit
        print(f"{'✓' if hit else '✗'} {label}: 기준 {val}" + ("" if hit else "  ← 출력에서 찾지 못함"))
    for label, f in FLAGS.get(ch, []):
        if f(xs): print("⚠", label)
    print(f"── {ok}/{len(EXPECT[ch])} 일치 ──")
    print("숫자가 다르면 장 페이지의 'AI 판단 코너'에서 무엇을 빼먹었는지 찾아보세요.")

if __name__ == "__main__":
    main()
