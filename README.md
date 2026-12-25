**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# creature_math_03_amoeba · 아메바 수학 연구실

> 숫자와 한글 자모로 만든 아메바가 위족을 뻗고, 먹이 냄새를 따라 기어가고, 둘로 갈라집니다. 코드 한 줄마다 어떤 수학이 들어 있는지 값을 직접 바꿔 보며 확인하는 연구실 콘텐츠입니다.

글 · 안상선 ((주)M-Robo 대표) · Ahn Sangsun

생물 수학 시리즈 3편 · 1편 [해파리](https://github.com/adminmrobo/creature_math_01_jellyfish)

![연구실 식구 표지](img/cover_amoeba.webp)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/creature_math_03_amoeba/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/creature_math_03_amoeba/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/creature_math_03_amoeba/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/creature_math_03_amoeba/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/creature_math_03_amoeba/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/creature_math_03_amoeba/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/creature_math_03_amoeba/index.vi.html) |
<!-- /i18n:langtable -->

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

---

<a id="en"></a>

# creature_math_03_amoeba · Amoeba Math Lab

> An amoeba made of numbers and Hangul Jamo extends pseudopods, crawls following the food smell, and splits in two. This is a lab piece where you change the values yourself to see what math is inside each line of code.

Text · Ahn Sangsun (M-Robo Inc. CEO)

Biomath series Part 3 · Part 1 [Jellyfish](https://github.com/adminmrobo/creature_math_01_jellyfish)

![Lab crew cover](img/cover_amoeba.webp)

## Languages

This series is available in the Korean original and six translated versions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on your first visit to the Korean page, if your browser language is supported, it moves you to that language version. If you open a translated address, it opens as is.
- Adding `?lang=en` to the end of the address opens that language right away.
- Language files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Languages | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/creature_math_03_amoeba/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/creature_math_03_amoeba/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/creature_math_03_amoeba/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/creature_math_03_amoeba/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/creature_math_03_amoeba/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/creature_math_03_amoeba/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/creature_math_03_amoeba/index.vi.html) |
<!-- /i18n:langtable -->

## What's inside

| Files | What it does |
|---|---|
| `index.html` | Front page — cover, three-line intro, table of contents, video collection, knowledge index |
| `playground.html` | 3D playground — rotate with the mouse and change pseudopod, wiggle, smell, and split values. 1, 8, 40 amoebas; number graph (log scale) |
| `js/amoeba-core.js` | Amoeba engine — computation only (separated from drawing so explanation pages and videos use the same formulas) |
| `js/amoeba-render.js` | Three.js draws letters at each point, with membrane edge light and glow |
| `js/vendor/three/` | Three.js r187 (MIT) — bundled so it opens without an internet connection |

The membrane is digits 0–9, the cytoplasm is consonants, and the nucleus is vowels. Look closely and you'll see them.

![Close-up view](img/preview_zoom.webp)

## The math inside the amoeba (seven chapters on the explanation pages)

| Ch. | Name inside the engine | What it does | Math |
|---|---|---|---|
| 1 | `field2D`, `lobeR` | Add (r ÷ d)⁴ for each blob; greater than 1 means inside | Distance field (metaball), powers |
| 2 | `findEdge`, `iters` | Halve each line's range 13 times to find the value-1 edge | Bisection |
| 3 | `noise1`, `wiggle` | Connect random values at integer positions with 3t² − 2t³ so the pseudopods wiggle smoothly | Smooth noise |
| 4 | `smell`, `smellGrad`, `sense` | Compare the smell 0.1 to each side and crawl toward the stronger side | Gradient (central difference) |
| 5 | `splitGap`, `midValue` | Midpoint value 2(2r ÷ d)⁴ drops below 1 → the waist snaps at d = ⁴√32·r ≈ 2.378r | Threshold, roots |
| 6 | `daughterR`, `radiusAt` | Daughter cell radius = R ÷ ∛2 ≈ 0.794R; it grows again as it matures | Volume and cube roots |
| 7 | `population`, `cycle`, `cap` | Doubling every 12 seconds, capped at 64 amoebas | Exponential growth, logarithms |

## Open it yourself

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Add `?n=40` to the address to start with a 40-amoeba dish. You can also preset values with `?wiggle=1.2` or `?sense=1`.

## Contents

1. ✅ Engine + 3D playground (`playground.html`)
2. ✅ Seven explanation chapters (`ch01.html` ~ `ch07.html`) — situation dialogues, assistant formulas, diagrams, experiment animations, everyday life and limits, Python code (`python/`), prompts for writing code and an AI judgment corner, three check questions, 15-second shorts
3. ✅ Practice room (`practice/`) — petri dish control room · graphic studio · exploration robot lab, 9 missions
4. ✅ Videos
   - `video/amoeba_build.mp4` — 40-second vertical video, the amoeba completed one line of code at a time (`video/render.html`)
   - `video/shorts/short_ch1~7.mp4` — 15-second shorts per chapter (`video/short.html?ch=N`)
   - `video/ng_fruitfly.mp4` — 30-second fruit fly NG collection (`video/short.html?ng=1`): squaring, connecting with straight lines, halving the radius, threshold confusion
   - `video/cinematic_16x9.mp4` — 30-second horizontal cinematic, dish of 40 amoebas (`video/cinematic.html`)
   - `video/en/` — English versions of the 10 videos above (add `&lang=en` / `?lang=en` to the video page address)
5. ✅ Classroom materials
   - `worksheet/ch01~07.html` — printable worksheets (three questions, experiment log, AI result check, teacher answer key)
   - `python/notebooks/*.ipynb` — runs in Colab without installing anything (links on the chapter page's ⑥)
   - `python/check_ai.py` — runs code an AI wrote from the prompt and checks it against reference values: `python check_ai.py ch05 ai.py`
6. ✅ Knowledge index and bundle `data/ontology.json` (including bibliography), page build `python3 build/build.py`

## Figure

The cover and four scene images in `img/` were made with GPT image generation (request list `img/jobs/gpt_jobs_r1.jsonl`, amoeba bot settings sheet `img/refs/ref_amoebabot_sheet.png`). We followed the lab's common quality standards.

![Amoeba bots multiplying 1, 2, 4, 8 on the dish](img/scene_04_doubling_trays.webp)

## References

- Blinn, J. F. (1982). A Generalization of Algebraic Surface Drawing. *ACM Transactions on Graphics*. — distance field (metaball)
- Perlin, K. (1985). An Image Synthesizer. *SIGGRAPH*. — smooth noise
- Lorensen, W. E., & Cline, H. E. (1987). Marching Cubes. *SIGGRAPH*. — finding the isosurface
- three.js — https://threejs.org (MIT)

---

<a id="zh"></a>

# creature_math_03_amoeba · 变形虫数学实验室

> 由数字和韩文字母组成的变形虫，伸出伪足，沿着食物的气味爬行，然后分裂成两个。这是一个实验室内容，逐行修改数值，确认每行代码背后包含哪些数学。

文：安相善（M-Robo 公司 CEO） · Ahn Sangsun

生物数学系列第3篇 · 第1篇 [水母](https://github.com/adminmrobo/creature_math_01_jellyfish)

![实验室成员封面](img/cover_amoeba.webp)

## 语言

本系列提供韩文原版与 6 种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言为受支持的语言，会切换到该语言版本。若直接打开译文地址，则保持原样。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/creature_math_03_amoeba/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/creature_math_03_amoeba/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/creature_math_03_amoeba/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/creature_math_03_amoeba/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/creature_math_03_amoeba/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/creature_math_03_amoeba/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/creature_math_03_amoeba/index.vi.html) |
<!-- /i18n:langtable -->

## 包含的内容

| 文件 | 作用 |
|---|---|
| `index.html` | 首页 — 封面、3 行简介、目录、视频合集、知识索引 |
| `playground.html` | 3D 游乐场 — 用鼠标旋转，改变伪足、扭动、气味、分裂数值。1·8·40 只，数量图（对数刻度） |
| `js/amoeba-core.js` | 变形虫引擎 — 仅负责计算（与绘图分离，讲解页与视频使用同一公式） |
| `js/amoeba-render.js` | 用 Three.js 在每个点上绘制字符，并添加膜边界光与光晕 |
| `js/vendor/three/` | Three.js r187（MIT）— 已打包，无需网络即可打开 |

膜由数字 0~9 组成，细胞质为辅音，细胞核为元音。靠近观察即可看见。

![近距离观察](img/preview_zoom.webp)

## 变形虫中的数学（讲解页的 7 章）

| 章 | 引擎中的名称 | 作用 | 数学 |
|---|---|---|---|
| 1 | `field2D`, `lobeR` | 每个团块求 (r ÷ d)⁴ 之和，大于 1 即为内部 | 距离场（元球）、幂运算 |
| 2 | `findEdge`, `iters` | 对每条线把范围对半分 13 次，找到值为 1 的边界 | 二分法 |
| 3 | `noise1`, `wiggle` | 在整数处的随机数之间用 3t² − 2t³ 连接，使伪足平滑扭动 | 平滑噪声 |
| 4 | `smell`, `smellGrad`, `sense` | 左右各 0.1 比较气味，朝变浓的方向爬行 | 梯度（中心差分） |
| 5 | `splitGap`, `midValue` | 中点值 2(2r ÷ d)⁴ 降到 1 以下 → d = ⁴√32·r ≈ 2.378r 时腰部断开 | 阈值、幂根 |
| 6 | `daughterR`, `radiusAt` | 子代细胞半径 = R ÷ ∛2 ≈ 0.794R，生长后再次变大 | 体积与立方根 |
| 7 | `population`, `cycle`, `cap` | 每 12 秒翻倍，上限 64 只 | 指数增长、对数 |

## 直接打开

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

在地址后加上 `?n=40` 即可从 40 只的培养皿开始。也可以用 `?wiggle=1.2`、`?sense=1` 预先设定数值。

## 构成

1. ✅ 引擎 + 3D 游乐场（`playground.html`）
2. ✅ 7 个讲解章节（`ch01.html` ~ `ch07.html`）— 情景对话、助手公式、示意图、实验动画、日常与局限、Python 代码（`python/`）、生成代码的提示词与 AI 判断专区、3 个确认问题、15 秒短视频
3. ✅ 实战练习场（`practice/`）— 培养皿管理室 · 图形工作室 · 探索机器人实验室，共 9 个任务
4. ✅ 视频
   - `video/amoeba_build.mp4` — 40 秒竖版，每行代码完成一个变形虫（`video/render.html`）
   - `video/shorts/short_ch1~7.mp4` — 各章 15 秒短视频（`video/short.html?ch=N`）
   - `video/ng_fruitfly.mp4` — 果蝇的 NG 合集 30 秒（`video/short.html?ng=1`）：改用平方、直线相连、半径减半、阈值误会
   - `video/cinematic_16x9.mp4` — 横版 30 秒电影级画面，40 只变形虫培养皿（`video/cinematic.html`）
   - `video/en/` — 以上 10 个视频的英文版（视频页地址加 `&lang=en` / `?lang=en`）
5. ✅ 教学材料
   - `worksheet/ch01~07.html` — 可打印活动页（3 个问题、实验记录表、AI 结果核对表、教师参考答案）
   - `python/notebooks/*.ipynb` — 在 Colab 中无需安装即可运行（章节页 ⑥ 的链接）
   - `python/check_ai.py` — 运行 AI 根据提示词生成的代码并与基准值比对：`python check_ai.py ch05 ai.py`
6. ✅ 知识索引与数据包 `data/ontology.json`（含文献信息），页面构建命令 `python3 build/build.py`

## 图

`img/` 中的封面与 4 张场景图由 GPT 图像生成制作（请求清单 `img/jobs/gpt_jobs_r1.jsonl`，变形虫机器人设定图 `img/refs/ref_amoebabot_sheet.png`）。遵循实验室统一的内容分级标准。

![变形虫机器人在培养皿上增加到 1、2、4、8 只的场景](img/scene_04_doubling_trays.webp)

## 参考文献

- Blinn, J. F. (1982). A Generalization of Algebraic Surface Drawing. *ACM Transactions on Graphics*. — 距离场（元球）
- Perlin, K. (1985). An Image Synthesizer. *SIGGRAPH*. — 平滑噪声
- Lorensen, W. E., & Cline, H. E. (1987). Marching Cubes. *SIGGRAPH*. — 等值面查找
- three.js — https://threejs.org (MIT)

---

<a id="ja"></a>

# creature_math_03_amoeba · アメーバ数学研究室

> 数字と韓国語の字母で作ったアメーバが、偽足を伸ばし、餌のにおいをたどって這い、二つに分かれます。コード一行ごとにどんな数学が入っているかを、値を直接変えて確かめる研究室コンテンツです。

文 · アン・サンソン（(株)M-Robo 代表） · Ahn Sangsun

生物数学シリーズ3編 · 1編 [クラゲ](https://github.com/adminmrobo/creature_math_01_jellyfish)

![研究室の仲間の表紙](img/cover_amoeba.webp)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて来たとき、ブラウザの言語が対応言語ならその言語版に移ります。翻訳版のアドレスから来た場合はそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_03_amoeba/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_03_amoeba/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_03_amoeba/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_03_amoeba/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_03_amoeba/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_03_amoeba/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/creature_math_03_amoeba/index.vi.html) |
<!-- /i18n:langtable -->

## 含まれているもの

| ファイル | 役割 |
|---|---|
| `index.html` | 最初の画面 — 表紙、3行紹介、目次、映像集、知識索引 |
| `playground.html` | 3Dプレイグラウンド — マウスで回し、偽足・うごめき・におい・分裂の値を変えてみる。1・8・40匹、数のグラフ（対数目盛り） |
| `js/amoeba-core.js` | アメーバエンジン — 計算だけを担当（描画と分離されているので、解説ページと映像が同じ式を使う） |
| `js/amoeba-render.js` | Three.jsで点ごとに文字を描き、膜の縁の光と光のにじみを入れる |
| `js/vendor/three/` | Three.js r187（MIT）— インターネット接続がなくても開けるように同梱 |

膜は数字0〜9、細胞質は子音、核は母音でできています。近づいて見ると分かります。

![近くで見る](img/preview_zoom.webp)

## アメーバの中の数学（解説ページの7つの章）

| 章 | エンジン内の名前 | 役割 | 数学 |
|---|---|---|---|
| 1 | `field2D`, `lobeR` | 塊ごとに(r ÷ d)⁴を足して、1より大きければ内側 | 距離場（メタボール）、累乗 |
| 2 | `findEdge`, `iters` | 線ごとに範囲を半分に13回割って、値1の輪郭を見つける | 二分法 |
| 3 | `noise1`, `wiggle` | 整数の場所の乱数の間を3t² − 2t³でつなぎ、偽足がなめらかにうごめく | なめらかなノイズ |
| 4 | `smell`, `smellGrad`, `sense` | 左右0.1ずつにおいを比べ、濃くなる方向へ這う | 勾配（中央差分） |
| 5 | `splitGap`, `midValue` | 中央の値2(2r ÷ d)⁴が1より下に → d = ⁴√32·r ≈ 2.378rでくびれが切れる | しきい値、累乗根 |
| 6 | `daughterR`, `radiusAt` | 娘細胞の半径 = R ÷ ∛2 ≈ 0.794R、成長してまた大きくなる | 体積と立方根 |
| 7 | `population`, `cycle`, `cap` | 12秒ごとに二倍、64匹の上限 | 指数成長、対数 |

## 直接開いてみる

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

アドレスの後ろに `?n=40` を付けると40匹の皿で始まります。`?wiggle=1.2`、`?sense=1` のように値を前もって決めることもできます。

## 構成

1. ✅ エンジン + 3Dプレイグラウンド（`playground.html`）
2. ✅ 解説7章（`ch01.html`〜`ch07.html`）— 状況の会話、助手の数式、図、実験アニメーション、日常と限界、Pythonコード（`python/`）、コードを作るプロンプトとAI判断コーナー、確認の質問3つ、15秒ショート
3. ✅ 実戦練習場（`practice/`）— 培養皿管理室・グラフィックスタジオ・探索ロボット実験室、ミッション9つ
4. ✅ 映像
   - `video/amoeba_build.mp4` — 40秒縦型、コード一行ごとに完成するアメーバ（`video/render.html`）
   - `video/shorts/short_ch1~7.mp4` — 章別15秒ショート（`video/short.html?ch=N`）
   - `video/ng_fruitfly.mp4` — ショウジョウバエのNG集30秒（`video/short.html?ng=1`）：二乗にする、直線で結ぶ、半径を半分に、しきいの勘違い
   - `video/cinematic_16x9.mp4` — 横型30秒シネマティック、アメーバ40匹の皿（`video/cinematic.html`）
   - `video/en/` — 上の映像10本の英語版（映像ページのアドレスに `&lang=en` / `?lang=en`）
5. ✅ 授業資料
   - `worksheet/ch01~07.html` — 印刷用の活動紙(確認問題3つ、実験記録表、AI結果確認表、教師用の答え)
   - `python/notebooks/*.ipynb` — インストールなしでColabで実行（章ページ⑥のリンク）
   - `python/check_ai.py` — プロンプトでAIが作ったコードを実行し、基準値と照合：`python check_ai.py ch05 ai.py`
6. ✅ 知識索引・パッケージ `data/ontology.json`（書誌を含む）、ページビルド `python3 build/build.py`

## 図

`img/`の表紙と場面の絵4枚はGPT画像生成で作成しました（依頼リスト `img/jobs/gpt_jobs_r1.jsonl`、アメーバボット設定シート `img/refs/ref_amoebabot_sheet.png`）。研究室共通の品質基準に従いました。

![アメーバボットが皿の上で1、2、4、8匹に増える場面](img/scene_04_doubling_trays.webp)

## 参考

- Blinn, J. F. (1982). A Generalization of Algebraic Surface Drawing. *ACM Transactions on Graphics*. — 距離場（メタボール）
- Perlin, K. (1985). An Image Synthesizer. *SIGGRAPH*. — なめらかなノイズ
- Lorensen, W. E., & Cline, H. E. (1987). Marching Cubes. *SIGGRAPH*. — 等値面の探索
- three.js — https://threejs.org (MIT)

---

<a id="uz"></a>

# creature_math_03_amoeba · Amyobalar matematika laboratoriyasi

> Raqam va harflardan yasalgan amyoba yolg‘on oyoqlarini yozadi, hid izidan ergashadi va ikkiga bo‘linadi. Har bir kod qatorida qanday matematika borligini qiymatlarni o‘zgartirib tekshirish imkonini beruvchi laboratoriya materiali.

Muallif: Ahn Sangsun ((主)M-Robo rahbari) · Ahn Sangsun

Biologik matematika seriyasi 3-qism · 1-qism [Medusa](https://github.com/adminmrobo/creature_math_01_jellyfish)

![Laboratoriya a’zolari muqova rasmi](img/cover_amoeba.webp)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi variantda ko‘rish mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlash oynasi yoki pastki o‘ng burchakdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi marta kirganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, shu tildagi variantga o‘tadi. Tarjima manzili orqali kirilsa, o‘sha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda to‘g‘ridan-to‘g‘ri ochiladi.
- Til fayllari `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | To‘g‘ridan-to‘g‘ri ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/creature_math_03_amoeba/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/creature_math_03_amoeba/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/creature_math_03_amoeba/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/creature_math_03_amoeba/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/creature_math_03_amoeba/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/creature_math_03_amoeba/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/creature_math_03_amoeba/index.vi.html) |
<!-- /i18n:langtable -->

## Nималар бор

| Fayllar | Nima qiladi |
|---|---|
| `index.html` | Bosh sahifa — muqova, 3 qatorli tanishtiruv, mundarija, video to‘plami, bilimlar indeksi |
| `playground.html` | 3D o‘yin maydoni — sichqoncha bilan aylantiring, yolg‘on oyoqlar, qimirlash, hid va bo‘linish qiymatlarini o‘zgartiring. 1·8·40 amyoba, son grafigi (logarifmik shkala) |
| `js/amoeba-core.js` | Amyoba dvigateli — faqat hisoblash (chizishdan ajratilgan, izoh sahifasi va videolar bir xil formulani ishlatadi) |
| `js/amoeba-render.js` | Three.js bilan har bir nuqtaga harf chiqariladi, parda chegarasiga yorug‘lik va nur tarqalishi beriladi |
| `js/vendor/three/` | Three.js r187 (MIT) — internetsiz ham ochilishi uchun birga joylashtirilgan |

Parda raqamlar 0~9, sitoplazma undoshlar, yadro unlilar bilan yozilgan. Yaqinroq qarasangiz ko‘rinadi.

![Yaqindan ko‘rish](img/preview_zoom.webp)

## Amyoba ichidagi matematika (izoh sahifasidagi 7 bo‘lim)

| Bo‘lim | Dvigateldagi nomi | Nima qiladi | Matematika |
|---|---|---|---|
| 1 | `field2D`, `lobeR` | Har bir bo‘lak uchun (r ÷ d)⁴ qo‘shiladi, 1 dan katta bo‘lsa ichkarida | Masofa maydoni (metaball), darajaga ko‘tarish |
| 2 | `findEdge`, `iters` | Har chiziqda oraliq 13 marta yarmiga bo‘linib, qiymati 1 bo‘lgan chegara topiladi | Ikkiga bo‘lish |
| 3 | `noise1`, `wiggle` | Butun sonlar orasidagi tasodifiy sonlar 3t² − 2t³ bilan bog‘lanadi, yolg‘on oyoqlar silliq qimirlaydi | Silliq shovqin |
| 4 | `smell`, `smellGrad`, `sense` | Ikki yondan 0.1 masofada hid solishtiriladi, kuchayadigan tomonga suriladi | Gradiyent (markaziy farq) |
| 5 | `splitGap`, `midValue` | O‘rtadagi qiymat 2(2r ÷ d)⁴ 1 dan pastga tushganda → d = ⁴√32·r ≈ 2.378r da bel uziladi | Chegara, kub ildiz |
| 6 | `daughterR`, `radiusAt` | Qiz hujayra radiusi = R ÷ ∛2 ≈ 0.794R, o‘sib yana kattalashadi | Hajm va kub ildiz |
| 7 | `population`, `cycle`, `cap` | Har 12 soniyada ikki barobar, 64 ta chegarasi | Eksponensial o‘sish, logarifm |

## O‘zingiz ochib ko‘ring

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Manzil oxiriga `?n=40` qo‘shsangiz, 40 ta amyoba likopcha bilan boshlanadi. `?wiggle=1.2`, `?sense=1` kabi qiymatlarni oldindan belgilash ham mumkin.

## Tarkibi

1. ✅ Dvigatel + 3D o‘yin maydoni (`playground.html`)
2. ✅ 7 ta izoh bo‘limi (`ch01.html` ~ `ch07.html`) — vaziyat suhbati, formula, diagrammalar, tajriba animatsiyalari, kundalik hayot va cheklovlar, Python kodi (`python/`), kodni yaratish so‘rovi va AI hukm bo‘limi, 3 ta tekshiruv savoli, 15 soniyalik shorts
3. ✅ Amaliy mashq xonasi (`practice/`) — idish boshqaruvi · grafik studiya · qidiruv robot laboratoriyasi, 9 ta topshiriq
4. ✅ Videolar
   - `video/amoeba_build.mp4` — 40 soniya vertikal, har bir kod qatori bilan yasalgan amyoba (`video/render.html`)
   - `video/shorts/short_ch1~7.mp4` — bo‘limlar bo‘yicha 15 soniyalik shorts (`video/short.html?ch=N`)
   - `video/ng_fruitfly.mp4` — meva pashshasining NG to‘plami 30 soniya (`video/short.html?ng=1`): kvadratga o‘tkazish, to‘g‘ri chiziq bilan bog‘lash, radiusni yarmiga, chegara adashuvi
   - `video/cinematic_16x9.mp4` — gorizontal 30 soniyalik sinematik, 40 amyobali likopcha (`video/cinematic.html`)
   - `video/en/` — yuqoridagi 10 ta videoning ingliz tilidagi varianti (video sahifa manziliga `&lang=en` / `?lang=en`)
5. ✅ Dars materiallari
   - `worksheet/ch01~07.html` — chop etiladigan ish varaqlari (3 ta savol, tajriba yozuvi jadvali, AI natijasini tekshirish jadvali, o‘qituvchi uchun javob)
   - `python/notebooks/*.ipynb` — Colabda o‘rnatmasdan ishga tushadi (bo‘lim sahifasidagi ⑥ havola)
   - `python/check_ai.py` — so‘rov bilan AI yaratgan kodni ishga tushirib, mezon qiymatlar bilan solishtiradi: `python check_ai.py ch05 ai.py`
6. ✅ Bilimlar indeksi va to‘plam `data/ontology.json` (bibliografiya bilan), sahifa qurish `python3 build/build.py`

## Rasm

`img/` dagi muqova va 4 ta sahna rasmi GPT tasvir yaratish orqali tayyorlangan (so‘rovlar ro‘yxati `img/jobs/gpt_jobs_r1.jsonl`, amyoba bot sozlamalari varag‘i `img/refs/ref_amoebabot_sheet.png`). Laboratoriyaning umumiy yoshga mos mezoni qo‘llangan.

![Amyoba bot idishda 1, 2, 4, 8 tagacha ko‘payadigan sahna](img/scene_04_doubling_trays.webp)

## Manbalar

- Blinn, J. F. (1982). A Generalization of Algebraic Surface Drawing. *ACM Transactions on Graphics*. — masofa maydoni (metaball)
- Perlin, K. (1985). An Image Synthesizer. *SIGGRAPH*. — silliq shovqin
- Lorensen, W. E., & Cline, H. E. (1987). Marching Cubes. *SIGGRAPH*. — izosirt nuqtalarni topish
- three.js — https://threejs.org (MIT)

---

<a id="ru"></a>

# creature_math_03_amoeba · Лаборатория математики амёб

> Амёба из цифр и хангыль-джамо выбрасывает псевдоподии, ползёт за запахом пищи и делится. Это лабораторный материал, в котором вы сами меняете значения и смотрите, какая математика стоит за каждой строкой кода.

Текст · Ан Сансун (генеральный директор M-Robo) · Ahn Sangsun

Серия биоматематики, часть 3 · часть 1 [Медуза](https://github.com/adminmrobo/creature_math_01_jellyfish)

![Обложка лаборатории](img/cover_amoeba.webp)

## Языки

Эта серия доступна в корейском оригинале и в 6 переводах.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматически: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли переводную ссылку, она откроется как есть.
- Чтобы открыть сразу на нужном языке, добавьте `?lang=en` к адресу.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Языки | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/creature_math_03_amoeba/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/creature_math_03_amoeba/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/creature_math_03_amoeba/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/creature_math_03_amoeba/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/creature_math_03_amoeba/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/creature_math_03_amoeba/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/creature_math_03_amoeba/index.vi.html) |
<!-- /i18n:langtable -->

## Что внутри

| Файлы | Назначение |
|---|---|
| `index.html` | Первый экран — обложка, три строки введения, оглавление, подборка видео, указатель знаний |
| `playground.html` | 3D-песочница — вращайте мышью, меняйте псевдоподии, дрожь, запах и деление. 1, 8 или 40 амёб, график роста (логарифмическая шкала) |
| `js/amoeba-core.js` | Движок амёбы — только вычисления (отделён от рисования, поэтому страницы разбора и видео используют одни и те же формулы) |
| `js/amoeba-render.js` | Three.js рисует точки символами, на мембране — свечение и подсветка |
| `js/vendor/three/` | Three.js r187 (MIT) — включён, чтобы работать без интернета |

Мембрана состоит из цифр 0–9, цитоплазма — из согласных, ядро — из гласных. Подойдите ближе и увидите.

![Вблизи](img/preview_zoom.webp)

## Математика внутри амёбы (7 глав разбора)

| Глава | Название в движке | Назначение | Математика |
|---|---|---|---|
| 1 | `field2D`, `lobeR` | Сумма (r ÷ d)⁴ по сгусткам: больше 1 — внутри | Поле расстояний (метабол), степени |
| 2 | `findEdge`, `iters` | На каждом луче диапазон 13 раз делится пополам, чтобы найти границу со значением 1 | Бисекция |
| 3 | `noise1`, `wiggle` | Между целыми точками случайные значения соединяются по 3t² − 2t³ — псевдоподии движутся плавно | Гладкий шум |
| 4 | `smell`, `smellGrad`, `sense` | Сравниваются запахи на расстоянии 0.1 слева и справа, и амёба ползёт туда, где сильнее | Градиент (центральная разность) |
| 5 | `splitGap`, `midValue` | Значение в середине 2(2r ÷ d)⁴ ниже 1 → перетяжка рвётся при d = ⁴√32·r ≈ 2.378r | Порог, корень степени |
| 6 | `daughterR`, `radiusAt` | Радиус дочерней клетки = R ÷ ∛2 ≈ 0.794R, затем растёт снова | Объём и кубический корень |
| 7 | `population`, `cycle`, `cap` | Удвоение каждые 12 с, предел 64 амёбы | Экспоненциальный рост, логарифм |

## Открыть самому

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Добавьте `?n=40` к адресу, чтобы начать с блюда на 40 амёб. Можно заранее задать значения: `?wiggle=1.2`, `?sense=1`.

## Состав

1. ✅ Движок + 3D-песочница (`playground.html`)
2. ✅ 7 глав разбора (`ch01.html` ~ `ch07.html`) — диалоги, формулы ассистента, схемы, анимации опытов, быт и ограничения, код Python (`python/`), промпты для генерации кода и раздел проверки ИИ, по 3 вопроса на проверку, шорты по 15 секунд
3. ✅ Практикум (`practice/`) — лаборатория чашек Петри · графическая студия · лаборатория поисковых роботов, 9 заданий
4. ✅ Видео
   - `video/amoeba_build.mp4` — 40 секунд вертикально, амёба собирается строка за строкой (`video/render.html`)
   - `video/shorts/short_ch1~7.mp4` — короткие ролики по главам, 15 секунд (`video/short.html?ch=N`)
   - `video/ng_fruitfly.mp4` — сборник NG дрозофилы, 30 секунд (`video/short.html?ng=1`): замена на квадрат, соединение прямыми, радиус пополам, ошибка с порогом
   - `video/cinematic_16x9.mp4` — горизонтальный кинематографический ролик 30 секунд, блюдо с 40 амёбами (`video/cinematic.html`)
   - `video/en/` — английские версии 10 видео выше (в адресе видео добавьте `&lang=en` / `?lang=en`)
5. ✅ Учебные материалы
   - `worksheet/ch01~07.html` — рабочие листы для печати (3 вопроса, журнал опытов, таблица проверки результата ИИ, ответы для учителя)
   - `python/notebooks/*.ipynb` — запускаются в Colab без установки (ссылки на странице главы, пункт ⑥)
   - `python/check_ai.py` — запускает код, написанный ИИ по промпту, и сверяет с эталонными значениями: `python check_ai.py ch05 ai.py`
6. ✅ Указатель знаний и пакет `data/ontology.json` (с библиографией), сборка страниц `python3 build/build.py`

## Рисунок

Обложка и 4 сцены в `img/` созданы генерацией GPT Image (список запросов `img/jobs/gpt_jobs_r1.jsonl`, лист персонажа-амёбы `img/refs/ref_amoebabot_sheet.png`). Соблюдён общий стандарт лаборатории.

![Бот-амёба на блюде, на котором число растёт 1, 2, 4, 8](img/scene_04_doubling_trays.webp)

## Литература

- Blinn, J. F. (1982). A Generalization of Algebraic Surface Drawing. *ACM Transactions on Graphics*. — поле расстояний (метабол)
- Perlin, K. (1985). An Image Synthesizer. *SIGGRAPH*. — гладкий шум
- Lorensen, W. E., & Cline, H. E. (1987). Marching Cubes. *SIGGRAPH*. — поиск изоповерхностей
- three.js — https://threejs.org (MIT)

---

<a id="vi"></a>

# creature_math_03_amoeba · Phòng thí nghiệm toán amip

> Một con amip tạo từ chữ số và chữ cái Hangul duỗi chân giả, bò theo mùi mồi và tách đôi. Đây là nội dung phòng thí nghiệm để bạn thử thay đổi giá trị và xem mỗi dòng mã chứa toán gì.

Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · Ahn Sangsun

Loạt toán sinh học tập 3 · Tập 1 [Sứa](https://github.com/adminmrobo/creature_math_01_jellyfish)

![Bìa phòng thí nghiệm](img/cover_amoeba.webp)

## Ngôn ngữ

Loạt này có bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trong trình duyệt.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_03_amoeba/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_03_amoeba/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_03_amoeba/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_03_amoeba/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_03_amoeba/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_03_amoeba/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/creature_math_03_amoeba/index.vi.html) |
<!-- /i18n:langtable -->

## Có gì trong đây

| Tệp | Chức năng |
|---|---|
| `index.html` | Trang đầu — bìa, giới thiệu 3 dòng, mục lục, bộ sưu tập video, chỉ mục tri thức |
| `playground.html` | Sân chơi 3D — xoay bằng chuột, thử giá trị chân giả·nhúc nhích·mùi·phân chia. 1·8·40 con, đồ thị số (thang logarit) |
| `js/amoeba-core.js` | Động cơ amip — chỉ tính toán (tách khỏi phần vẽ, để trang giải thích và video dùng chung công thức) |
| `js/amoeba-render.js` | Dùng Three.js để in từng chữ theo điểm, thêm ánh sáng viền màng và quầng sáng |
| `js/vendor/three/` | Three.js r187 (MIT) — đi kèm để mở được cả khi không có internet |

Màng gồm chữ số 0–9, tế bào chất là phụ âm, nhân là nguyên âm. Lại gần sẽ thấy.

![Xem gần](img/preview_zoom.webp)

## Toán trong amip (7 chương của trang giải thích)

| Chương | Tên trong động cơ | Chức năng | Toán |
|---|---|---|---|
| 1 | `field2D`, `lobeR` | Cộng (r ÷ d)⁴ của mỗi cụm, lớn hơn 1 là bên trong | Trường khoảng cách (metaball), lũy thừa |
| 2 | `findEdge`, `iters` | Chia khoảng mỗi đường đôi 13 lần để tìm biên có giá trị 1 | Chia đôi |
| 3 | `noise1`, `wiggle` | Nối số ngẫu nhiên tại số nguyên bằng 3t² − 2t³ để chân giả nhúc nhích mượt | Nhiễu mượt |
| 4 | `smell`, `smellGrad`, `sense` | So sánh mùi hai bên cách 0.1 và bò về phía đậm hơn | Độ dốc (sai phân trung tâm) |
| 5 | `splitGap`, `midValue` | Giá trị giữa 2(2r ÷ d)⁴ xuống dưới 1 → eo đứt tại d = ⁴√32·r ≈ 2.378r | Ngưỡng, căn bậc |
| 6 | `daughterR`, `radiusAt` | Bán kính tế bào con = R ÷ ∛2 ≈ 0.794R, lớn lên rồi lại lớn | Thể tích và căn bậc ba |
| 7 | `population`, `cycle`, `cap` | Nhân đôi mỗi 12 giây, giới hạn 64 con | Tăng trưởng mũ, logarit |

## Tự mở xem

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 또는 /playground.html
```

Thêm `?n=40` vào địa chỉ để bắt đầu với đĩa 40 con. Có thể đặt trước giá trị như `?wiggle=1.2`, `?sense=1`.

## Thành phần

1. ✅ Động cơ + sân chơi 3D (`playground.html`)
2. ✅ 7 chương giải thích (`ch01.html` ~ `ch07.html`) — hội thoại tình huống, công thức của trợ lý, sơ đồ, hoạt hình thí nghiệm, đời sống·giới hạn, mã Python (`python/`), lời nhắc tạo mã và mục phán đoán AI, 3 câu hỏi kiểm tra, shorts 15 giây
3. ✅ Phòng luyện tập (`practice/`) — phòng quản lý đĩa nuôi cấy · studio đồ họa · phòng thí nghiệm robot thăm dò, 9 nhiệm vụ
4. ✅ Video
   - `video/amoeba_build.mp4` — 40 giây dọc, amip hoàn thiện theo từng dòng mã (`video/render.html`)
   - `video/shorts/short_ch1~7.mp4` — shorts 15 giây theo chương (`video/short.html?ch=N`)
   - `video/ng_fruitfly.mp4` — tổng hợp NG của ruồi giấm 30 giây (`video/short.html?ng=1`): đổi thành bình phương, nối thẳng, chia đôi bán kính, nhầm ngưỡng
   - `video/cinematic_16x9.mp4` — điện ảnh ngang 30 giây, đĩa 40 amip (`video/cinematic.html`)
   - `video/en/` — bản tiếng Anh của 10 video trên (thêm `&lang=en` / `?lang=en` vào địa chỉ trang video)
5. ✅ Tài liệu lớp học
   - `worksheet/ch01~07.html` — phiếu hoạt động in được (3 câu hỏi, bảng ghi thí nghiệm, bảng kiểm tra kết quả AI, đáp án cho giáo viên)
   - `python/notebooks/*.ipynb` — chạy trên Colab không cần cài đặt (liên kết ở mục ⑥ trang chương)
   - `python/check_ai.py` — chạy mã AI tạo ra từ lời nhắc và đối chiếu với giá trị chuẩn: `python check_ai.py ch05 ai.py`
6. ✅ Chỉ mục tri thức·gói `data/ontology.json` (có thư mục tham khảo), build trang `python3 build/build.py`

## Hình

Bìa và 4 hình cảnh trong `img/` được tạo bằng GPT image generation (danh sách yêu cầu `img/jobs/gpt_jobs_r1.jsonl`, bảng thiết lập bot amip `img/refs/ref_amoebabot_sheet.png`). Tuân theo tiêu chuẩn mức độ chung của phòng thí nghiệm.

![Cảnh bot amip nhân lên thành 1, 2, 4, 8 con trên đĩa](img/scene_04_doubling_trays.webp)

## Tham khảo

- Blinn, J. F. (1982). A Generalization of Algebraic Surface Drawing. *ACM Transactions on Graphics*. — trường khoảng cách (metaball)
- Perlin, K. (1985). An Image Synthesizer. *SIGGRAPH*. — nhiễu mượt
- Lorensen, W. E., & Cline, H. E. (1987). Marching Cubes. *SIGGRAPH*. — tìm đường đẳng trị
- three.js — https://threejs.org (MIT)
