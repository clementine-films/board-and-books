"""The Grove icon: binder with CF label + clementine wedge tab with seeds and a green leaf."""
import math
BG = "#141414"; CREAM = "#f3e9d7"; OR = "#bd5103"
RIND = "#d9650f"; PITH = "#f6dcb4"; FLESH = "#f28a1e"; FLESH2 = "#f7a23a"; SEED = "#fff4dc"
LEAF = "#5b8a3a"; LEAFV = "#2f5420"


def pol(cx, cy, r, d):
    a = math.radians(d); return cx + r * math.cos(a), cy + r * math.sin(a)


def wedge(cx, cy, R, n=5):
    """Half slice opening to the right (flat cut edge vertical at cx)."""
    o = [f'<path d="M{cx},{cy-R} A{R},{R} 0 0 1 {cx},{cy+R} Z" fill="{RIND}"/>']
    Ri = R * .86
    o.append(f'<path d="M{cx},{cy-Ri} A{Ri},{Ri} 0 0 1 {cx},{cy+Ri} Z" fill="{PITH}"/>')
    r0, r1 = R * .14, Ri - R * .07
    for i in range(n):
        a0 = -86 + i * 172 / n + 3.4; a1 = -86 + (i + 1) * 172 / n - 3.4
        p0 = pol(cx, cy, r0, a0); p1 = pol(cx, cy, r1, a0); p2 = pol(cx, cy, r1, a1); p3 = pol(cx, cy, r0, a1)
        fill = FLESH if i % 2 == 0 else FLESH2
        o.append(f'<path d="M{p0[0]:.1f},{p0[1]:.1f} L{p1[0]:.1f},{p1[1]:.1f} A{r1:.1f},{r1:.1f} 0 0 1 {p2[0]:.1f},{p2[1]:.1f} L{p3[0]:.1f},{p3[1]:.1f} Z" fill="{fill}"/>')
        if i in (1, 3):
            m = pol(cx, cy, (r0 + r1) * .52, (a0 + a1) / 2)
            o.append(f'<ellipse cx="{m[0]:.1f}" cy="{m[1]:.1f}" rx="{R*.085:.1f}" ry="{R*.05:.1f}" transform="rotate({(a0+a1)/2:.0f} {m[0]:.1f} {m[1]:.1f})" fill="{SEED}"/>')
    return "".join(o)


def leaf(x, y, L, rot):
    return (f'<g transform="translate({x},{y}) rotate({rot})">'
            f'<path d="M0,0 C {L*.25},{-L*.42} {L*.8},{-L*.4} {L},0 C {L*.8},{L*.4} {L*.25},{L*.42} 0,0 Z" fill="{LEAF}"/>'
            f'<path d="M{L*.06},0 L{L*.86},0" stroke="{LEAFV}" stroke-width="{L*.06:.1f}" stroke-linecap="round"/></g>')


def symbol():
    o = []
    # back pages
    o.append(f'<rect x="120" y="48" width="208" height="304" rx="12" fill="{BG}" stroke="{CREAM}" stroke-width="13"/>')
    # wedge tab between pages, plus leaf
    o.append(leaf(328, 104, 74, -32))
    o.append(wedge(326, 176, 74))
    # cover
    o.append(f'<rect x="80" y="34" width="242" height="324" rx="14" fill="{BG}" stroke="{CREAM}" stroke-width="15"/>')
    o.append(f'<rect x="80" y="34" width="20" height="324" rx="10" fill="{CREAM}"/>')
    for y in (98, 196, 294):
        o.append(f'<rect x="87" y="{y-10}" width="40" height="20" rx="10" fill="{OR}" stroke="{BG}" stroke-width="6"/>')
    # label with CF
    o.append(f'<rect x="130" y="128" width="170" height="118" rx="10" fill="{CREAM}"/>')
    o.append(f'<text x="207.2" y="216" text-anchor="middle" font-family="EBG" font-weight="700" font-style="italic" font-size="90" fill="{OR}">CF</text>')
    return "".join(o)


BOX = (7, 27, 400, 365)  # symmetric around the binder centre (x 203.5) so the binder sits in the middle  # symbol bounds incl. leaf/wedge


def place(size, cx, cy):
    x0, y0, x1, y1 = BOX; sc = size / max(x1 - x0, y1 - y0)
    return f'translate({cx - sc*(x0+x1)/2:.1f},{cy - sc*(y0+y1)/2:.1f}) scale({sc:.3f})'


def tile(size):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">'
            f'<rect width="512" height="512" fill="{BG}"/><g transform="{place(size, 256, 256)}">{symbol()}</g></svg>')


T = {"app": tile(430), "web": tile(476), "mask": tile(300)}
h = ['<html><head><style>@font-face{font-family:EBG;src:url(eb-garamond-latin-700-italic.woff2);font-weight:700;font-style:italic}body{margin:0}div{width:512px;height:512px;display:inline-block}</style></head><body>']
for k, v in T.items():
    h.append(f'<div id="g_{k}">{v}</div>'); open(f"grove_{k}.svg", "w").write(v)
h.append('</body></html>')
open("final.html", "w").write("".join(h))
