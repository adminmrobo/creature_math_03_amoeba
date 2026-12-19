# 첫 화면 목차 카드: 장마다 미니 인포그래픽 + 그 장을 이끄는 조수 얼굴
from html import escape as E
from chapters import CAST, CHAPTERS

GUIDE = {1: "sia", 2: "haru", 3: "moa", 4: "moa", 5: "haru", 6: "moa", 7: "sia"}   # 장 대화에서 박사와 묻고 답하는 조수
G, GD, A, C, B, S = "#7bd389", "#2f8f63", "#f2a541", "#e2577f", "#2f7fb8", "#5b6878"


def t(x, y, s, size=12, col=GD, anchor="middle", w="700"):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{col}" text-anchor="{anchor}" font-weight="{w}">{s}</text>'


def arrow(i, col):
    return f'<defs><marker id="ar{i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10z" fill="{col}"/></marker></defs>'


def art(n):
    if n == 1:   # 거리장: 두 덩어리가 등고선처럼 녹아 붙음
        return (f'<g fill="none" stroke="{GD}" stroke-width="1" opacity=".35"><ellipse cx="120" cy="54" rx="86" ry="40"/><ellipse cx="120" cy="54" rx="70" ry="31"/></g>'
                f'<path d="M64 54c0-22 30-26 42-12 6 6 22 6 28 0 12-14 42-10 42 12s-30 26-42 12c-6-6-22-6-28 0-12 14-42 10-42-12z" fill="{G}" stroke="{GD}" stroke-width="2"/>'
                f'<circle cx="88" cy="54" r="4" fill="{A}"/><circle cx="152" cy="54" r="4" fill="{A}"/>'
                + t(120, 110, "Σ (r ÷ d)⁴ &gt; 1 이면 안쪽"))
    if n == 2:   # 이분법: 범위를 반씩 좁힘
        target = 50 + 170 * 0.66
        bars = ""
        for k in range(5):
            w = 170 / 2 ** k
            x = min(max(target - w * 0.5, 50), 220 - w)
            bars += f'<rect x="{x:.1f}" y="{14 + k * 17}" width="{w:.1f}" height="10" rx="4" fill="{B}" opacity="{1 - k * 0.14:.2f}"/>'
        return (bars + f'<line x1="{target:.1f}" y1="8" x2="{target:.1f}" y2="96" stroke="{C}" stroke-width="2" stroke-dasharray="3 3"/>'
                + t(120, 112, "반, 또 반 … 13번이면 폭 0.0004", col=B))
    if n == 3:   # 노이즈: 꺾인 선 대 매끄러운 곡선
        pts = [(20, 70), (60, 34), (100, 78), (140, 40), (180, 66), (220, 30)]
        return (f'<polyline points="{" ".join(f"{x},{y}" for x, y in pts)}" fill="none" stroke="{S}" stroke-width="1.5" stroke-dasharray="4 3" opacity=".6"/>'
                f'<path d="M20 70C40 70 40 34 60 34S80 78 100 78 120 40 140 40 160 66 180 66 200 30 220 30" fill="none" stroke="{GD}" stroke-width="3"/>'
                + "".join(f'<circle cx="{x}" cy="{y}" r="4" fill="{C}"/>' for x, y in pts)
                + t(120, 110, "난수 사이를 3t² − 2t³ 로 잇기"))
    if n == 4:   # 기울기: 냄새 고리와 화살표
        return ("".join(f'<circle cx="184" cy="50" r="{r}" fill="{C}" opacity="{o}"/>' for r, o in [(46, .07), (33, .1), (20, .16), (7, .9)])
                + f'<path d="M40 70c10-6 24-10 38-8 8 1 14-6 22-4 10 3 8 14-2 16-16 3-34 4-48 2-10-1-14-4-10-6z" fill="{G}" stroke="{GD}" stroke-width="2"/>'
                + arrow(4, A) + f'<line x1="104" y1="66" x2="160" y2="54" stroke="{A}" stroke-width="3" marker-end="url(#ar4)"/>'
                + t(120, 110, "냄새가 진해지는 쪽 = 기울기"))
    if n == 5:   # 분열 문턱: 땅콩 모양, 가는 허리
        return (f'<path d="M48 50c0-26 38-30 56-12 6 6 26 6 32 0 18-18 56-14 56 12s-38 30-56 12c-6-6-26-6-32 0-18 18-56 14-56-12z" fill="{G}" stroke="{GD}" stroke-width="2"/>'
                f'<circle cx="80" cy="50" r="7" fill="{A}"/><circle cx="160" cy="50" r="7" fill="{A}"/>'
                f'<g stroke="{C}" stroke-width="2"><line x1="80" y1="88" x2="160" y2="88"/><line x1="80" y1="83" x2="80" y2="93"/><line x1="160" y1="83" x2="160" y2="93"/></g>'
                + t(120, 84, "d", 11, C) + t(120, 112, "d = 2.378 r 이 되면 툭!", col=C))
    if n == 6:   # 세제곱근: 하나에서 둘로 (반지름 0.794배)
        return (f'<circle cx="54" cy="52" r="34" fill="{G}" stroke="{GD}" stroke-width="2"/><circle cx="54" cy="52" r="6" fill="{A}"/>'
                + arrow(6, S) + f'<line x1="96" y1="52" x2="126" y2="52" stroke="{S}" stroke-width="2" marker-end="url(#ar6)"/>'
                f'<circle cx="160" cy="34" r="27" fill="{G}" stroke="{GD}" stroke-width="2"/><circle cx="200" cy="70" r="27" fill="{G}" stroke="{GD}" stroke-width="2"/>'
                f'<circle cx="160" cy="34" r="5" fill="{A}"/><circle cx="200" cy="70" r="5" fill="{A}"/>'
                + t(54, 104, "반지름 1", 11, S, w="400") + t(158, 112, "부피 ½ → 반지름 0.794배"))
    if n == 7:   # 지수 성장: 1, 2, 4, 8
        bars = "".join(f'<rect x="{34 + i * 46}" y="{92 - h}" width="30" height="{h}" rx="4" fill="{G}" stroke="{GD}" stroke-width="1.5"/>' + t(49 + i * 46, 87 - h, v, 11)
                       for i, (v, h) in enumerate([("1", 8), ("2", 16), ("4", 32), ("8", 64)]))
        return bars + f'<path d="M49 84 Q160 82 187 22" fill="none" stroke="{A}" stroke-width="2" stroke-dasharray="4 3"/>' + t(120, 111, "2^(t ÷ T): 64마리까지 6번")


def cards():
    out = []
    for c in CHAPTERS:
        q, _, concept = c["title"].partition(" — ")
        g = GUIDE[c["num"]]
        faces = "".join(f'<img src="{CAST[k][1]}" alt="{CAST[k][0]}" title="{CAST[k][0]}" width="26" height="26">' for k in ("doctor", g, "bot", "fly"))
        out.append(
            f'<a class="toc-card" href="{c["slug"]}.html">'
            f'<div class="art"><svg viewBox="0 0 240 120" role="img" aria-label="{E(concept)} 미리보기 그림">{art(c["num"])}</svg><span class="no">{c["num"]}</span></div>'
            f'<div class="body"><div class="q">{E(q)}</div><div class="concept">{E(concept)}</div>'
            f'<div class="who"><img class="guide" src="{CAST[g][1]}" alt="" width="40" height="40"><span><b>{CAST[g][0]}</b>와 함께</span><span class="faces">{faces}</span></div></div></a>')
    return "\n    ".join(out)
