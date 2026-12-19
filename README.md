# creature_math_03_amoeba · 아메바 수학 연구실

> 숫자와 한글 자모로 만든 아메바가 위족을 뻗고, 먹이 냄새를 따라 기어가고, 둘로 갈라집니다. 코드 한 줄마다 어떤 수학이 들어 있는지 값을 직접 바꿔 보며 확인하는 연구실 콘텐츠입니다.

글 · 안상선 ((주)M-Robo 대표) · Ahn Sangsun

생물 수학 시리즈 3편 · 1편 [해파리](https://github.com/adminmrobo/creature_math_01_jellyfish)

![연구실 식구 표지](img/cover_amoeba.webp)

## 들어 있는 것

| 파일 | 하는 일 |
|---|---|
| `index.html` | 첫 화면 — 표지, 3줄 소개, 목차, 영상 모음, 지식 색인 |
| `playground.html` | 3D 놀이터 — 마우스로 돌려 보고, 위족·꿈틀거림·냄새·분열 값을 바꿔 보기. 1·8·40마리, 수 그래프(로그 눈금) |
| `js/amoeba-core.js` | 아메바 엔진 — 계산만 담당 (그리기와 분리되어 해설 페이지·영상이 같은 식을 씀) |
| `js/amoeba-render.js` | Three.js로 점마다 글자를 찍고, 막 테두리 빛과 빛 번짐을 입힘 |
| `js/vendor/three/` | Three.js r187 (MIT) — 인터넷 연결 없이도 열리도록 함께 넣음 |

막은 숫자 0~9, 세포질은 자음, 핵은 모음으로 되어 있습니다. 가까이 가 보면 보입니다.

![가까이 보기](img/preview_zoom.webp)

## 아메바 속 수학 (해설 페이지의 7개 장)

| 장 | 엔진 속 이름 | 하는 일 | 수학 |
|---|---|---|---|
| 1 | `field2D`, `lobeR` | 덩어리마다 (r ÷ d)⁴를 더해 1보다 크면 안쪽 | 거리장(메타볼), 거듭제곱 |
| 2 | `findEdge`, `iters` | 선마다 범위를 반으로 13번 나눠 값 1인 테두리를 찾음 | 이분법 |
| 3 | `noise1`, `wiggle` | 정수 자리 난수 사이를 3t² − 2t³로 이어 위족이 부드럽게 꿈틀 | 매끄러운 노이즈 |
| 4 | `smell`, `smellGrad`, `sense` | 양옆 0.1씩 냄새를 비교해 진해지는 쪽으로 기어감 | 기울기(중앙 차분) |
| 5 | `splitGap`, `midValue` | 한가운데 값 2(2r ÷ d)⁴가 1 아래로 → d = ⁴√32·r ≈ 2.378r에서 허리가 끊어짐 | 문턱, 거듭제곱근 |
| 6 | `daughterR`, `radiusAt` | 딸 세포 반지름 = R ÷ ∛2 ≈ 0.794R, 자라며 다시 커짐 | 부피와 세제곱근 |
| 7 | `population`, `cycle`, `cap` | 12초마다 두 배, 64마리 한도 | 지수 성장, 로그 |

## 직접 열어 보기

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

주소 뒤에 `?n=40`을 붙이면 40마리 접시로 시작합니다. `?wiggle=1.2`, `?sense=1`처럼 값을 미리 정할 수도 있습니다.

## 구성

1. ✅ 엔진 + 3D 놀이터 (`playground.html`)
2. ✅ 해설 7개 장 (`ch01.html` ~ `ch07.html`) — 상황 대화, 조수 수식, 다이어그램, 실험 애니메이션, 일상·한계, 파이썬 코드(`python/`), 코드를 만드는 프롬프트와 AI 판단 코너, 확인 질문 3개, 15초 쇼츠
3. ✅ 실전 연습장 (`practice/`) — 배양 접시 관리실 · 그래픽 스튜디오 · 탐색 로봇 실험실, 미션 9개
4. ✅ 영상
   - `video/amoeba_build.mp4` — 40초 세로, 코드 한 줄마다 완성되는 아메바 (`video/render.html`)
   - `video/shorts/short_ch1~7.mp4` — 장별 15초 쇼츠 (`video/short.html?ch=N`)
   - `video/ng_fruitfly.mp4` — 초파리의 NG 모음 30초 (`video/short.html?ng=1`): 제곱으로 바꾸기, 직선으로 잇기, 반지름 반으로, 문턱 착각
   - `video/cinematic_16x9.mp4` — 가로 30초 시네마틱, 아메바 40마리 접시 (`video/cinematic.html`)
   - `video/en/` — 위 영상 10편의 영어판 (영상 페이지 주소에 `&lang=en` / `?lang=en`)
5. ✅ 수업 자료
   - `worksheet/ch01~07.html` — 인쇄용 활동지(질문 3개, 실험 기록표, AI 결과 확인표, 교사용 답)
   - `python/notebooks/*.ipynb` — Colab에서 설치 없이 실행 (장 페이지 ⑥의 링크)
   - `python/check_ai.py` — 프롬프트로 AI가 만든 코드를 실행해 기준값과 대조: `python check_ai.py ch05 ai.py`
6. ✅ 지식 색인·꾸러미 `data/ontology.json`(서지 포함), 페이지 빌드 `python3 build/build.py`

## 그림

`img/`의 표지와 장면 그림 4장은 GPT 이미지 생성으로 만들었습니다(요청 목록 `img/jobs/gpt_jobs_r1.jsonl`, 아메바 봇 설정 시트 `img/refs/ref_amoebabot_sheet.png`). 연구실 공통 수위 기준을 따랐습니다.

![아메바 봇이 접시 위에서 1, 2, 4, 8마리로 늘어나는 장면](img/scene_04_doubling_trays.webp)

## 참고

- Blinn, J. F. (1982). A Generalization of Algebraic Surface Drawing. *ACM Transactions on Graphics*. — 거리장(메타볼)
- Perlin, K. (1985). An Image Synthesizer. *SIGGRAPH*. — 매끄러운 노이즈
- Lorensen, W. E., & Cline, H. E. (1987). Marching Cubes. *SIGGRAPH*. — 등치선 찾기
- three.js — https://threejs.org (MIT)
