# -*- coding: utf-8 -*-
"""아메바 봇 설계도 설정(공통 틀 build/blueprint.py가 읽음). 부품 k번 = k장."""
import math
from blueprint import INK, LINE, AMB, COR, LIL, GRN, CYN, BG, arrow, dim, rep

CONF = dict(
    creature="아메바 봇", code="AB-03", view="평면도", scale="1 : 6 (놀이용 값)", date="2026-12-21",
    designer="moa", reviewer="doctor", helper="bot",
    note="모아가 위에서 내려다보고 그린 평면도입니다. 숫자는 놀이터와 같은 값입니다. 부품 번호를 누르면 아래 원리 카드로, 카드를 누르면 그 장으로 갑니다.",
    parts=[
        ("거리장 테두리", "f = Σ (r ÷ d)⁴,  f = 1이 테두리", "공간 모든 곳에 값 하나를 매김", "field", (300, 250)),
        ("테두리 찾기", "m = (안쪽 + 바깥) ÷ 2", "반씩 좁혀 f = 1인 자리를 찾음", "bisect", (520, 388)),
        ("위족 4개", "s(t) = 3t² − 2t³", "난수 사이를 부드럽게 이어 늘고 줆", "noise", (572, 203)),
        ("냄새 따라가기", "기울기 ≈ (C(x+0.1) − C(x−0.1)) ÷ 0.2", "냄새가 더 진한 쪽을 계산", "gradient", (640, 165)),
        ("분열 허리", "d = ⁴√32 × r ≈ 2.378r", "허리 값이 1 아래면 둘로 끊어짐", "split", (300, 478)),
        ("딸 반지름", "r딸 = r ÷ ∛2 ≈ 0.794r", "부피가 반이면 반지름은 0.794배", "cuberoot", (365, 520)),
        ("두 배씩 늘기", "N = N₀ × 2^(t ÷ 12)", "12초마다 두 배, 몇 번은 log₂", "double", (560, 500)),
    ],
)

def blob(cx, cy, R, bumps, phase=0.0, n=48):
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        r = R * (1 + sum(h * max(0, math.cos(a - b)) ** 6 for b, h in bumps) + .04 * math.sin(3 * a + phase))
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + " Z"

def drawing():
    cx, cy, R = 430, 300, 105
    b1 = [(-.6, .75), (.9, .45), (2.6, .6), (4.2, .35)]
    b2 = [(-.6, .4), (.9, .7), (2.6, .3), (4.2, .6)]
    body = (f'<path d="{blob(cx, cy, R, b1)}" fill="rgba(159,224,255,.10)" stroke="{INK}" stroke-width="2.4">'
            f'<animate attributeName="d" values="{blob(cx, cy, R, b1)};{blob(cx, cy, R, b2, 1.5)};{blob(cx, cy, R, b1)}" {rep("5s")}/></path>')
    iso = "".join(f'<path d="{blob(cx, cy, R * k, b1)}" fill="none" stroke="{CYN}" stroke-width="1.2" stroke-dasharray="4 5" opacity="{o}"/>' for k, o in ((1.35, .5), (1.7, .3)))
    core = (f'<circle cx="{cx - 10}" cy="{cy + 8}" r="26" fill="none" stroke="{LIL}" stroke-width="2"/><circle cx="{cx - 10}" cy="{cy + 8}" r="9" fill="{LIL}" opacity=".7"/>'
            + "".join(f'<circle cx="{cx + 30 * math.cos(a):.0f}" cy="{cy + 30 * math.sin(a) - 20:.0f}" r="3" fill="{CYN}"/>' for a in (0.3, 1.6, 2.8, 4.1, 5.2)))
    food = "".join(f'<circle cx="672" cy="150" r="{r}" fill="{AMB}" opacity="{o}"/>' for r, o in ((60, .08), (38, .14), (20, .3))) + f'<circle cx="672" cy="150" r="8" fill="{AMB}"/>'
    grad = f'<g>{arrow(560, 222, 628, 178, GRN, 2.6)}<animateTransform attributeName="transform" type="translate" values="0 0;8 -5;0 0" {rep("1.6s")}/></g>'
    # 이분법: 안(●)·밖(○) 사이 좁히기
    bis = (f'<line x1="484" y1="352" x2="556" y2="424" stroke="{AMB}" stroke-width="2"/><circle cx="484" cy="352" r="4" fill="{AMB}"/><circle cx="556" cy="424" r="4" fill="{BG}" stroke="{AMB}" stroke-width="2"/>'
           f'<circle r="3" fill="#fff"><animate attributeName="cx" values="520;502;511;515;520" {rep("3s")}/><animate attributeName="cy" values="388;370;379;383;388" {rep("3s")}/></circle>')
    # 분열 도해: 허리가 가늘어지다 끊어지는 두 아메바
    split = (f'<g filter="url(#bpGoo)" fill="rgba(159,224,255,.6)"><circle cy="500" r="30"><animate attributeName="cx" values="318;292;318" {rep("4s")}/></circle>'
             f'<circle cy="500" r="30"><animate attributeName="cx" values="342;368;342" {rep("4s")}/></circle></g>'
             f'<line x1="330" y1="462" x2="330" y2="538" stroke="{AMB}" stroke-dasharray="3 3"/>')
    # 두 배씩: 1 → 2 → 4 → 8
    dbl = ""
    for lvl, n in enumerate((1, 2, 4, 8)):
        for i in range(n):
            x = 470 + lvl * 40; y = 495 + (i - (n - 1) / 2) * (12 if n == 8 else 18)
            dbl += f'<circle cx="{x}" cy="{y:.0f}" r="{7 - lvl * 1.2:.1f}" fill="{CYN if lvl < 3 else AMB}" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;{lvl * .2:.2f};{lvl * .2 + .05:.2f};.92;1" {rep("5s")}/></circle>'
    dbl += f'<text x="530" y="556" font-size="13" fill="{LINE}" text-anchor="middle">12초마다 × 2</text>'
    dims = dim(cx + 18, cy - 50, cx + R, cy - 50, "r = 1", 1, 13) + dim(262, 470, 262, 530, "d = 2.378r", -1, 12)
    return iso + body + core + food + grad + bis + split + dbl + dims
