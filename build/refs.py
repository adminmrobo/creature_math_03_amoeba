# 참고 학습: 연구실(adminmrobo.github.io · ahnboat.xyz)의 다른 글 중 이 편의 장과 이어지는 것
# 고른 근거: ahnboat_lab_cover_status의 ontology.json 개념 검색(2026-12-19 기준) + 본문 확인
from html import escape as E

GH = "https://adminmrobo.github.io/"
REFS = [
    # (장 번호들, 제목, 주소, 이어지는 이유)
    ((1, 2), "∇ 특별편 · 렌더링 — 빛, 연기, 그림을 만드는 화살표", GH + "vector_calculus_lab/05_rendering.html",
     "표면까지의 거리 지도에 기울기를 쓰면 표면 방향(법선)이 나옵니다. 아메바 막의 빛도 같은 계산입니다."),
    ((1, 4), "∇ 네 형제 — 언덕·샘·소용돌이·주변과의 차이", GH + "vector_calculus_lab/01_differential.html",
     "등고선과 그래디언트를 그림으로 봅니다. 1장의 값 1인 선, 4장의 냄새 화살표와 같은 그림입니다."),
    ((2,), "재귀적 자기개선 2편 — 반씩 나눠서 되돌리기", GH + "Recursive-Self-Improvement/part2/index.html",
     "원인을 찾을 때 절반씩 되돌리면 최악 log₂(개수)번. 2장 이분법을 다른 현장에서 씁니다."),
    ((3,), "그리기 연구실 07 · 보간과 베리에이션 시트", GH + "drawing_lab_07/04_interp.html",
     "섞은 값 = A + t × (B − A). 3장에서 '직선으로 잇기'가 바로 이 식입니다."),
    ((3,), "동작 라이브러리 — 곡선 보간으로 이음매 잇기", GH + "motion_ai_series_lab/ai_series_02/6-1_motion_library.html",
     "애니메이션 이음매에서 속도가 끊기지 않게 곡선으로 잇습니다. 3t² − 2t³과 같은 생각입니다."),
    ((4,), "수리 도감 12장 · 편미분과 그래디언트", GH + "math_basic_for_ai_dictionary/12_gradient.html",
     "여러 방향의 기울기를 모은 화살표. 4장 냄새 기울기의 수학을 차근차근 다룹니다."),
    ((4,), "좌표축 위의 그릇 ① 수학 편 — 기울기·굽음·휨으로 읽는 3D 오차 지도", GH + "optimization_3d_map/1_math_map.html",
     "아메바는 냄새가 진해지는 쪽으로, AI 학습은 오차가 줄어드는 쪽으로 걷습니다. 방향만 반대입니다."),
    ((5,), "신경망은 틀리면서 배운다 2편 · 활성화 함수", GH + "deep_learning_00_neural_net_learns/2_activation.html",
     "값이 문턱을 넘으면 켜지는 계단 함수. 5장의 '한가운데 값이 1 아래로'와 같은 문턱 생각입니다."),
    ((7,), "그래프 이론 부록 · 트리는 왜 말안장을 좋아할까", GH + "graph_theory_lab/appendix_curvature.html",
     "둘씩 갈라지면 n단계에 2ⁿ개. 7장의 두 배씩 늘어나는 접시와 같은 나무입니다."),
    ((7,), "핀테크 데이터 연구실 · 실제로 해보는 분석 #01", GH + "fintech_data_analysis/hands_on_01.html",
     "주가를 로그 눈금으로 그리면 '몇 배'가 같은 간격. 7장 수 그래프의 로그 눈금과 같습니다."),
]
SERIES = [
    ("01 해파리", GH + "creature_math_01_jellyfish/", "구면좌표·내적·감쇠·베를레 적분"),
    ("02 슬라임", GH + "creature_math_02_slime/", "말랑한 몸의 수학"),
    ("04 바이러스", GH + "creature_math_04_virus/", "가상의 바이러스 봇과 확산 모형"),
]
HUB = ("ahnboat.xyz · AHNBOAT LAB", "https://ahnboat.xyz/", "연구실 콘텐츠 전체 목록(분야별 랙)과 대표 시리즈")

# ahnboat.xyz 연구실 서가 주소: ahnboat_lab_cover_status의 catalog.json(랙 번호)과 routes.json(영어 이름표)로 만듦
AX = "https://ahnboat.xyz/#/lab-server/"
SHELF = {
    "vector_calculus_lab": ("수학 · 미분과 적분", AX + "rack05/mathematics/calculus"),
    "Recursive-Self-Improvement": ("LLM 이해 · 재귀적 자기개선", AX + "rack04/llm-basics/recursive-self-improvement"),
    "drawing_lab_07": ("캐릭터 디자인 · AI로 그리는 캐릭터", AX + "rack03/character-design/ai-principles"),
    "motion_ai_series_lab": ("보고 알아보기 · 모션 AI", AX + "rack03/vision/motion-ai"),
    "math_basic_for_ai_dictionary": ("수학 · 인공지능 수학", AX + "rack05/mathematics/math-for-ai"),
    "optimization_3d_map": ("최적화 방법 · 수학 응용", AX + "rack05/optimization-methods/applied-math"),
    "deep_learning_00_neural_net_learns": ("딥러닝 모델 · 딥러닝 A to Z", AX + "rack02/deep-learning-models/deep-learning-a-to-z"),
    "graph_theory_lab": ("수학 · 그래프 이론", AX + "rack05/mathematics/graph-theory"),
    "fintech_data_analysis": ("보험·핀테크 · 데이터 분석", AX + "rack06/insurtech-fintech/data-analysis"),
}
def shelf(u):
    return SHELF[u[len(GH):].split("/")[0]]


def index_section():
    cards = "".join(
        f'<div class="ref"><span class="chs">{" · ".join(f"{n}장" for n in chs)}</span><a href="{u}"><b>{E(t)}</b></a><span>{E(why)}</span>'
        f'<a class="shelf" href="{shelf(u)[1]}">ahnboat.xyz 서가: {E(shelf(u)[0])} →</a></div>'
        for chs, t, u, why in REFS)
    series = " · ".join(f'<a href="{u}">{E(n)}</a> <span class="sub">({E(d)})</span>' for n, u, d in SERIES)
    return f'''<section id="refs" style="margin-top:36px">
    <h2>참고 학습 — 연구실의 다른 글과 이어 읽기</h2>
    <p class="toc-lead">이 편의 장과 같은 수학을 다른 현장에서 쓰는 글입니다. 장 번호를 보고 골라 읽으세요.</p>
    <div class="refs">{cards}</div>
    <p style="font-size:14px;margin-top:12px"><b>생물 수학 시리즈</b>: {series}</p>
    <p style="font-size:14px;margin-top:4px"><b>전체 목록</b>: <a href="{HUB[1]}">{E(HUB[0])}</a> <span class="sub">— {E(HUB[2])}</span></p>
  </section>'''


def chapter_block(num):
    rs = [(t, u, why) for chs, t, u, why in REFS if num in chs]
    items = "".join(f'<li><a href="{u}">{E(t)}</a> — {E(why)} <span class="kicker">(<a href="{shelf(u)[1]}">ahnboat.xyz 서가: {E(shelf(u)[0])}</a>)</span></li>' for t, u, why in rs)
    more = f'<li><a href="index.html#refs">이 편 전체의 참고 학습 목록</a> · <a href="{HUB[1]}">ahnboat.xyz 연구실 전체 목록</a></li>'
    return f'<section class="step" id="refs"><h2>더 읽기 — 연구실의 다른 글</h2><ul class="refs-ch">{items}{more}</ul></section>'
