"""Genera las ilustraciones 3D (SVG) de los juegos en public/game-art/.

Uso: python3 scripts/gen-game-art.py
Cada escena usa degradados de volumen, reflejos, sombras y brillos para dar
apariencia 3D sin imágenes externas.
"""
import os

W, H = 400, 300
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'game-art')


def svg(body, defs=''):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs>
<filter id="blur8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="blur3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="10"/></filter>
<radialGradient id="vignette" cx="50%" cy="45%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.55"/></radialGradient>
{defs}
</defs>
{body}
<rect width="{W}" height="{H}" fill="url(#vignette)"/>
</svg>
'''


def background(c_center, c_edge, extra=''):
    return (f'<radialGradient id="bg" cx="50%" cy="38%" r="80%">'
            f'<stop offset="0%" stop-color="{c_center}"/><stop offset="100%" stop-color="{c_edge}"/></radialGradient>'
            f'<rect width="{W}" height="{H}" fill="url(#bg)"/>{extra}')


def grad_sphere(gid, hi, mid, lo):
    return (f'<radialGradient id="{gid}" cx="32%" cy="28%" r="78%">'
            f'<stop offset="0%" stop-color="{hi}"/><stop offset="45%" stop-color="{mid}"/>'
            f'<stop offset="100%" stop-color="{lo}"/></radialGradient>')


def grad_lin(gid, top, mid, bottom, vertical=True):
    x2, y2 = ('0', '1') if vertical else ('1', '0')
    return (f'<linearGradient id="{gid}" x1="0" y1="0" x2="{x2}" y2="{y2}">'
            f'<stop offset="0%" stop-color="{top}"/><stop offset="50%" stop-color="{mid}"/>'
            f'<stop offset="100%" stop-color="{bottom}"/></linearGradient>')


def sphere(cx, cy, r, gid, shadow=True):
    s = (f'<ellipse cx="{cx + r * 0.2}" cy="{cy + r * 0.95}" rx="{r * 0.9}" ry="{r * 0.28}" '
         f'fill="#000" opacity="0.45" filter="url(#blur3)"/>') if shadow else ''
    return (s + f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#{gid})"/>'
            f'<ellipse cx="{cx - r * 0.32}" cy="{cy - r * 0.42}" rx="{r * 0.26}" ry="{r * 0.15}" '
            f'fill="#fff" opacity="0.85" transform="rotate(-25 {cx - r * 0.32} {cy - r * 0.42})"/>')


def rounded_block(x, y, w, h, r, face, side, depth=8):
    """Bloque con cara frontal y cara lateral inferior: sensación de volumen."""
    return (f'<rect x="{x}" y="{y + depth}" width="{w}" height="{h}" rx="{r}" fill="{side}"/>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{face}"/>'
            f'<rect x="{x + 3}" y="{y + 3}" width="{w - 6}" height="{h * 0.38}" rx="{r}" fill="#fff" opacity="0.12"/>')


def coin(cx, cy, r, gid, thick=10):
    rx, ry = r, r * 0.34
    edge = (f'<ellipse cx="{cx}" cy="{cy + thick}" rx="{rx}" ry="{ry}" fill="#8a5a0a"/>'
            f'<rect x="{cx - rx}" y="{cy}" width="{rx * 2}" height="{thick}" fill="#b07a12"/>'
            f'<ellipse cx="{cx}" cy="{cy + thick}" rx="{rx}" ry="{ry}" fill="#b07a12"/>')
    face = (f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="url(#{gid})"/>'
            f'<ellipse cx="{cx}" cy="{cy}" rx="{rx * 0.78}" ry="{ry * 0.78}" fill="none" stroke="#fff3b0" stroke-opacity="0.7" stroke-width="1.5"/>')
    return edge + face


def die(x, y, s, face_grad, pips, pip_color='#1b1b2f'):
    """Dado 3D isométrico simplificado: cara frontal, lateral y superior."""
    d = s * 0.22
    out = (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="{s * 0.18}" fill="url(#{face_grad})"/>'
           f'<path d="M{x + s * 0.18} {y + 3} L{x + s - 3} {y + 3} L{x + s - 3} {y + s * 0.3} Q{x + s * 0.5} {y + s * 0.18} {x + s * 0.18} {y + 3} Z" fill="#fff" opacity="0.18"/>'
           f'<rect x="{x + 1}" y="{y + 1}" width="{s - 2}" height="{s - 2}" rx="{s * 0.18}" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="1.5"/>')
    for (px, py) in pips:
        cx = x + s * px
        cy = y + s * py
        pr = s * 0.085
        out += (f'<circle cx="{cx + 1.5}" cy="{cy + 2}" r="{pr}" fill="#000" opacity="0.35"/>'
                f'<circle cx="{cx}" cy="{cy}" r="{pr}" fill="{pip_color}"/>'
                f'<circle cx="{cx - pr * 0.3}" cy="{cy - pr * 0.35}" r="{pr * 0.35}" fill="#fff" opacity="0.7"/>')
    return out


PIPS = {
    1: [(0.5, 0.5)],
    2: [(0.28, 0.28), (0.72, 0.72)],
    3: [(0.28, 0.28), (0.5, 0.5), (0.72, 0.72)],
    4: [(0.28, 0.28), (0.72, 0.28), (0.28, 0.72), (0.72, 0.72)],
    5: [(0.28, 0.28), (0.72, 0.28), (0.5, 0.5), (0.28, 0.72), (0.72, 0.72)],
    6: [(0.28, 0.25), (0.72, 0.25), (0.28, 0.5), (0.72, 0.5), (0.28, 0.75), (0.72, 0.75)],
}


def light_floor(y=235):
    return (f'<ellipse cx="200" cy="{y}" rx="170" ry="30" fill="#000" opacity="0.5" filter="url(#blur8)"/>')


# ---------- Garra Gold: máquina de garra con cristal, peluches y garra metálica ----------
def garra():
    defs = (grad_lin('cab', '#2b3f9e', '#18235e', '#0c1238') +
            grad_lin('gold', '#fff1b8', '#e0a52a', '#8a5a0a') +
            grad_sphere('plushA', '#ffd0e6', '#ff6fae', '#8c1b58') +
            grad_sphere('plushB', '#c9f4ff', '#38bdf8', '#0b4d78') +
            grad_sphere('plushC', '#dfffd0', '#4ade80', '#166534') +
            grad_lin('glass', '#ffffff', '#c7d7ff', '#ffffff') +
            f'<linearGradient id="glassFx" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity="0.35"/><stop offset="40%" stop-color="#fff" stop-opacity="0.02"/><stop offset="100%" stop-color="#fff" stop-opacity="0.18"/></linearGradient>')
    body = background('#1d2a6e', '#060a1f', spot := '<circle cx="200" cy="120" r="150" fill="#ffd166" opacity="0.10" filter="url(#glow)"/>')
    body += light_floor(262)
    # cuerpo de la máquina
    body += rounded_block(70, 30, 260, 230, 26, 'url(#cab)', '#070c24', 12)
    body += f'<rect x="70" y="30" width="260" height="230" rx="26" fill="none" stroke="url(#gold)" stroke-width="5"/>'
    # cristal
    body += f'<rect x="96" y="56" width="208" height="150" rx="16" fill="#04081a" stroke="#7dd3fc" stroke-width="3"/>'
    body += f'<rect x="96" y="56" width="208" height="150" rx="16" fill="url(#glassFx)"/>'
    # peluches dentro del cristal
    body += sphere(134, 178, 22, 'plushA') + sphere(176, 186, 20, 'plushB') + sphere(222, 180, 22, 'plushC') + sphere(262, 190, 17, 'plushA', False)
    # brazo y garra
    body += '<rect x="196" y="22" width="8" height="60" rx="4" fill="#cbd5e1"/>'
    body += '<path d="M180 80 L220 80 L228 106 L172 106 Z" fill="url(#gold)"/>'
    body += '<path d="M174 106 Q162 136 186 150 M226 106 Q238 136 214 150 M200 106 L200 150" stroke="url(#gold)" stroke-width="7" fill="none" stroke-linecap="round"/>'
    # panel inferior con bandejas
    body += rounded_block(100, 218, 200, 26, 8, 'url(#gold)', '#7a4e08', 4)
    body += '<circle cx="132" cy="232" r="8" fill="#ff5470"/><circle cx="200" cy="232" r="8" fill="#38bdf8"/><circle cx="268" cy="232" r="8" fill="#4ade80"/>'
    # luces laterales
    body += '<circle cx="82" cy="110" r="5" fill="#ffd166"/><circle cx="82" cy="140" r="5" fill="#ff5470"/><circle cx="82" cy="170" r="5" fill="#38bdf8"/>'
    body += '<circle cx="318" cy="110" r="5" fill="#ffd166"/><circle cx="318" cy="140" r="5" fill="#ff5470"/><circle cx="318" cy="170" r="5" fill="#38bdf8"/>'
    # destellos
    body += '<path d="M344 40 L348 52 L360 56 L348 60 L344 72 L340 60 L328 56 L340 52 Z" fill="#fff" opacity="0.9"/>'
    body += '<path d="M56 96 L58 102 L64 104 L58 106 L56 112 L54 106 L48 104 L54 102 Z" fill="#fff" opacity="0.8"/>'
    return svg(body, defs)


# ---------- Bingo: bolas 3D con números sobre cartón ----------
def bingo():
    defs = (grad_sphere('ballR', '#ffb3b3', '#e11d48', '#7f1034') +
            grad_sphere('ballB', '#bfe6ff', '#2563eb', '#1e2f7a') +
            grad_sphere('ballG', '#d3ffd6', '#16a34a', '#0b4d22') +
            grad_sphere('ballY', '#fff6c2', '#facc15', '#a16207') +
            grad_lin('card', '#fffaf0', '#f3e7cf', '#d9c59b') +
            grad_lin('cardSide', '#8a5a0a', '#6b4306', '#4a2d04'))
    body = background('#1b2a66', '#060a1f', '<circle cx="200" cy="130" r="150" fill="#60a5fa" opacity="0.12" filter="url(#glow)"/>')
    body += light_floor(262)
    # cartón de bingo
    body += rounded_block(60, 40, 170, 200, 14, 'url(#card)', '#b8a06a', 10)
    for r in range(4):
        for c in range(4):
            x = 78 + c * 37
            y = 58 + r * 40
            fill = '#ffd166' if (r + c) % 3 == 0 else '#fff'
            body += f'<rect x="{x}" y="{y}" width="32" height="32" rx="6" fill="{fill}" stroke="#c9a94a" stroke-width="1.5"/>'
            body += f'<text x="{x + 16}" y="{y + 21}" font-family="Arial Black,Arial" font-size="14" font-weight="900" text-anchor="middle" fill="#7c2d12">{(r * 4 + c) * 4 % 75 + 1}</text>'
    # bolas en la esquina derecha
    body += sphere(300, 110, 40, 'ballR') + sphere(262, 190, 30, 'ballB') + sphere(335, 205, 34, 'ballG') + sphere(322, 92, 24, 'ballY', False)
    for (x, y, n) in [(300, 110, '7'), (262, 190, '31'), (335, 205, '48')]:
        body += f'<text x="{x}" y="{y + 8}" font-family="Arial Black,Arial" font-size="{22 if len(n) == 1 else 18}" font-weight="900" text-anchor="middle" fill="#fff" stroke="#000" stroke-opacity="0.25" stroke-width="1">{n}</text>'
    body += '<path d="M360 36 L364 48 L376 52 L364 56 L360 68 L356 56 L344 52 L356 48 Z" fill="#fff" opacity="0.9"/>'
    return svg(body, defs)


# ---------- Cofres del tesoro: cofre 3D con monedas ----------
def chest():
    defs = (grad_lin('wood', '#a0662b', '#7a4619', '#4a2a0c') +
            grad_lin('lidGold', '#ffe89e', '#e0a52a', '#8a5a0a') +
            grad_lin('gold', '#fff1b8', '#e0a52a', '#8a5a0a') +
            grad_sphere('gemR', '#ffc2cd', '#e11d48', '#7f1034') +
            grad_sphere('gemB', '#d6f1ff', '#0ea5e9', '#075985'))
    body = background('#3a2a10', '#0b0802', '<circle cx="200" cy="120" r="140" fill="#ffd166" opacity="0.16" filter="url(#glow)"/>')
    body += light_floor(258)
    # monedas al fondo
    body += coin(120, 218, 22, 'gold') + coin(282, 224, 22, 'gold') + coin(200, 236, 24, 'gold')
    # cuerpo del cofre
    body += rounded_block(90, 150, 220, 100, 12, 'url(#wood)', '#2e1a06', 14)
    body += '<rect x="90" y="150" width="220" height="100" rx="12" fill="none" stroke="url(#gold)" stroke-width="5"/>'
    for x in (120, 280):
        body += f'<rect x="{x - 6}" y="150" width="12" height="100" fill="url(#gold)"/>'
    # tapa abierta
    body += '<path d="M90 150 Q90 90 200 84 Q310 90 310 150 Z" fill="url(#wood)" stroke="url(#gold)" stroke-width="5"/>'
    body += '<path d="M104 140 Q110 100 200 96 Q290 100 296 140 Z" fill="#fff" opacity="0.07"/>'
    # interior dorado con monedas
    body += '<rect x="104" y="136" width="192" height="22" fill="#1f1205"/>'
    body += '<ellipse cx="200" cy="140" rx="92" ry="12" fill="url(#gold)"/>'
    for i, (x, y) in enumerate([(160, 136), (200, 132), (240, 136), (180, 128), (222, 126)]):
        body += f'<ellipse cx="{x}" cy="{y}" rx="13" ry="5" fill="#ffd166" stroke="#8a5a0a" stroke-width="1"/>'
    # cerradura y gemas
    body += rounded_block(186, 176, 28, 30, 6, 'url(#gold)', '#7a4e08', 4)
    body += '<circle cx="200" cy="190" r="5" fill="#2e1a06"/>'
    body += sphere(128, 198, 8, 'gemR', False) + sphere(272, 198, 8, 'gemB', False)
    # destellos
    body += '<path d="M336 80 L340 92 L352 96 L340 100 L336 112 L332 100 L320 96 L332 92 Z" fill="#fff" opacity="0.9"/>'
    body += '<path d="M64 120 L66 126 L72 128 L66 130 L64 136 L62 130 L56 128 L62 126 Z" fill="#fff" opacity="0.8"/>'
    return svg(body, defs)


# ---------- Cara o Cruz: moneda 3D girando ----------
def coinflip():
    defs = (grad_lin('gold', '#fff1b8', '#e0a52a', '#8a5a0a') +
            '<radialGradient id="coinFace" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#fff7cf"/><stop offset="55%" stop-color="#f5c451"/><stop offset="100%" stop-color="#b07a12"/></radialGradient>')
    body = background('#1a2a6a', '#050818', '<circle cx="200" cy="140" r="150" fill="#fbbf24" opacity="0.16" filter="url(#glow)"/>')
    body += light_floor(258)
    # moneda grande en perspectiva con canto
    body += '<ellipse cx="200" cy="162" rx="92" ry="60" fill="#8a5a0a"/>'
    body += '<ellipse cx="200" cy="150" rx="92" ry="60" fill="#b07a12"/>'
    body += '<ellipse cx="200" cy="140" rx="92" ry="60" fill="url(#coinFace)" stroke="#8a5a0a" stroke-width="4"/>'
    body += '<ellipse cx="200" cy="140" rx="74" ry="48" fill="none" stroke="#b07a12" stroke-width="3" stroke-dasharray="4 5"/>'
    body += '<text x="200" y="158" font-family="Arial Black,Arial" font-size="54" font-weight="900" text-anchor="middle" fill="#8a5a0a" opacity="0.55">S/</text>'
    body += '<text x="200" y="154" font-family="Arial Black,Arial" font-size="54" font-weight="900" text-anchor="middle" fill="#fff6c2">S/</text>'
    # moneda pequeña de cruz
    body += coin(70, 226, 18, 'gold', 7)
    body += '<path d="M330 90 L334 102 L346 106 L334 110 L330 122 L326 110 L314 106 L326 102 Z" fill="#fff" opacity="0.9"/>'
    body += '<path d="M74 84 L76 90 L82 92 L76 94 L74 100 L72 94 L66 92 L72 90 Z" fill="#fff" opacity="0.8"/>'
    return svg(body, defs)


# ---------- Dados: tres dados 3D ----------
def dados():
    defs = (grad_lin('ivory', '#ffffff', '#f1ead8', '#cfc2a0') +
            grad_lin('ruby', '#ff6b7f', '#d4143a', '#7f0c22') +
            grad_lin('emerald', '#86efac', '#16a34a', '#0b4d22'))
    body = background('#132a5a', '#050818', '<circle cx="200" cy="130" r="150" fill="#60a5fa" opacity="0.13" filter="url(#glow)"/>')
    body += light_floor(262)
    # dado izquierdo rojo
    body += die(60, 150, 84, 'ruby', PIPS[5], '#fff1f2')
    # dado central marfil
    body += die(158, 96, 96, 'ivory', PIPS[6])
    # dado derecho esmeralda
    body += die(268, 170, 76, 'emerald', PIPS[3], '#f0fdf4')
    body += '<path d="M338 60 L342 72 L354 76 L342 80 L338 92 L334 80 L322 76 L334 72 Z" fill="#fff" opacity="0.9"/>'
    return svg(body, defs)


# ---------- Pesca dorada: estanque con peces y boya ----------
def fishing():
    defs = (grad_lin('water', '#38bdf8', '#0369a1', '#082f49') +
            grad_lin('fish', '#fff1b8', '#f59e0b', '#9a3412') +
            '<radialGradient id="ripple" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.6"/><stop offset="100%" stop-color="#e0f2fe" stop-opacity="0"/></radialGradient>')
    body = background('#0b3a60', '#02101f', '')
    body += f'<rect x="0" y="150" width="{W}" height="150" fill="url(#water)" opacity="0.9"/>'
    body += '<path d="M0 150 Q100 136 200 150 T400 150" fill="none" stroke="#e0f2fe" stroke-opacity="0.5" stroke-width="2"/>'
    # cañas y línea
    body += '<path d="M40 60 L220 150" stroke="#8a5a0a" stroke-width="5" stroke-linecap="round"/>'
    body += '<path d="M220 150 Q240 200 250 214" stroke="#e2e8f0" stroke-width="1.5" fill="none" opacity="0.8"/>'
    # boya
    body += '<ellipse cx="252" cy="222" rx="14" ry="6" fill="#000" opacity="0.4" filter="url(#blur3)"/>'
    body += '<ellipse cx="250" cy="216" rx="10" ry="14" fill="#ef4444"/><ellipse cx="250" cy="226" rx="10" ry="6" fill="#fff"/>'
    body += '<ellipse cx="250" cy="216" rx="10" ry="14" fill="none" stroke="#fff" stroke-opacity="0.3"/>'
    # ondas
    body += '<ellipse cx="252" cy="228" rx="34" ry="10" fill="url(#ripple)"/>'
    # pez dorado 3D
    body += '<g transform="translate(300 180) rotate(-12)">'
    body += '<ellipse cx="0" cy="0" rx="46" ry="26" fill="url(#fish)"/>'
    body += '<path d="M-40 0 L-70 -22 L-64 0 L-70 22 Z" fill="#f59e0b"/>'
    body += '<path d="M-2 -24 Q10 -44 26 -24 Z" fill="#fbbf24"/>'
    body += '<ellipse cx="18" cy="-6" rx="7" ry="7" fill="#fff"/><circle cx="20" cy="-6" r="3.5" fill="#0f172a"/>'
    body += '<path d="M-6 -8 Q0 4 -6 12" stroke="#9a3412" stroke-opacity="0.5" stroke-width="2" fill="none"/>'
    body += '<path d="M8 -10 Q14 0 8 10" stroke="#9a3412" stroke-opacity="0.5" stroke-width="2" fill="none"/>'
    body += '</g>'
    # pez pequeño de fondo
    body += '<g transform="translate(120 230) rotate(8) scale(0.6)" opacity="0.6"><ellipse cx="0" cy="0" rx="40" ry="22" fill="#38bdf8"/><path d="M-36 0 L-60 -18 L-56 0 L-60 18 Z" fill="#0ea5e9"/></g>'
    body += '<path d="M326 70 L330 82 L342 86 L330 90 L326 102 L322 90 L310 86 L322 82 Z" fill="#fff" opacity="0.9"/>'
    return svg(body, defs)


# ---------- Rueda de la fortuna: ruleta 3D en perspectiva ----------
def rueda():
    import math
    defs = (grad_lin('rim', '#ffe89e', '#d49a1e', '#7a4e08') +
            '<radialGradient id="hub" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#fff7cf"/><stop offset="100%" stop-color="#a06a10"/></radialGradient>')
    colors = ['#ef4444', '#111827', '#f59e0b', '#111827', '#10b981', '#111827', '#8b5cf6', '#111827']
    body = background('#2a1d5e', '#070418', '<circle cx="200" cy="130" r="150" fill="#fbbf24" opacity="0.14" filter="url(#glow)"/>')
    body += f'<ellipse cx="200" cy="208" rx="130" ry="30" fill="#000" opacity="0.5" filter="url(#blur8)"/>'
    # aro en perspectiva
    body += '<ellipse cx="200" cy="150" rx="128" ry="92" fill="#8a5a0a"/>'
    body += '<ellipse cx="200" cy="144" rx="128" ry="92" fill="url(#rim)"/>'
    # sectores
    n = len(colors)
    cx, cy, rx, ry = 200, 144, 112, 78
    for i, col in enumerate(colors):
        a0 = 2 * math.pi * i / n - math.pi / 2
        a1 = 2 * math.pi * (i + 1) / n - math.pi / 2
        x0, y0 = cx + rx * math.cos(a0), cy + ry * math.sin(a0)
        x1, y1 = cx + rx * math.cos(a1), cy + ry * math.sin(a1)
        body += f'<path d="M{cx} {cy} L{x0:.1f} {y0:.1f} A{rx} {ry} 0 0 1 {x1:.1f} {y1:.1f} Z" fill="{col}" stroke="#fde68a" stroke-width="2"/>'
        mx = cx + rx * 0.62 * math.cos((a0 + a1) / 2)
        my = cy + ry * 0.62 * math.sin((a0 + a1) / 2)
        body += f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="5" fill="#fde68a"/>'
    # brillo de la rueda
    body += f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="none" stroke="#fff" stroke-opacity="0.25" stroke-width="3"/>'
    body += f'<ellipse cx="{cx - 30}" cy="{cy - 34}" rx="50" ry="22" fill="#fff" opacity="0.12" transform="rotate(-18 {cx - 30} {cy - 34})"/>'
    # eje central
    body += f'<ellipse cx="{cx}" cy="{cy}" rx="22" ry="15" fill="url(#hub)"/>'
    # puntero
    body += '<path d="M200 36 L214 62 L186 62 Z" fill="#ffd166" stroke="#7a4e08" stroke-width="2"/>'
    body += '<path d="M344 80 L348 92 L360 96 L348 100 L344 112 L340 100 L328 96 L340 92 Z" fill="#fff" opacity="0.9"/>'
    return svg(body, defs)


# ---------- Rasca y Gana: tarjeta con lámina plateada ----------
def scratch():
    defs = (grad_lin('foil', '#f8fafc', '#94a3b8', '#e2e8f0') +
            grad_lin('card', '#4c1d95', '#2e1065', '#1e0a44') +
            grad_lin('gold', '#fff1b8', '#e0a52a', '#8a5a0a') +
            '<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity="0"/><stop offset="50%" stop-color="#fff" stop-opacity="0.55"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></linearGradient>')
    body = background('#2e1065', '#07031a', '<circle cx="200" cy="140" r="150" fill="#a855f7" opacity="0.14" filter="url(#glow)"/>')
    body += light_floor(262)
    # tarjeta en perspectiva ligera
    body += '<g transform="translate(200 150) rotate(-6) translate(-130 -92)">'
    body += rounded_block(0, 0, 260, 184, 16, 'url(#card)', '#120428', 10)
    body += '<rect x="0" y="0" width="260" height="184" rx="16" fill="none" stroke="url(#gold)" stroke-width="4"/>'
    body += '<text x="130" y="44" font-family="Arial Black,Arial" font-size="26" font-weight="900" text-anchor="middle" fill="#ffd166">RASCA Y GANA</text>'
    body += '<rect x="26" y="66" width="208" height="92" rx="12" fill="url(#foil)"/>'
    body += '<rect x="26" y="66" width="208" height="92" rx="12" fill="url(#sheen)"/>'
    body += '<text x="130" y="120" font-family="Arial Black,Arial" font-size="20" font-weight="900" text-anchor="middle" fill="#64748b" opacity="0.8">RASPA AQUÍ</text>'
    body += '</g>'
    # moneda y gema
    body += coin(330, 230, 20, 'gold', 8)
    body += '<path d="M64 60 L68 72 L80 76 L68 80 L64 92 L60 80 L48 76 L60 72 Z" fill="#fff" opacity="0.9"/>'
    return svg(body, defs)


# ---------- Tragamonedas: máquina 3D con rodillos ----------
def slots():
    defs = (grad_lin('cab', '#7c1d6b', '#4a0f40', '#240620') +
            grad_lin('gold', '#fff1b8', '#e0a52a', '#8a5a0a') +
            grad_lin('reel', '#ffffff', '#f1f5f9', '#cbd5e1') +
            grad_sphere('cherry', '#ffc2cd', '#e11d48', '#7f1034') +
            grad_sphere('bell', '#fff6c2', '#facc15', '#a16207') +
            grad_sphere('seven', '#d6f1ff', '#0ea5e9', '#075985'))
    body = background('#4a0f40', '#0b0108', '<circle cx="200" cy="120" r="150" fill="#f472b6" opacity="0.16" filter="url(#glow)"/>')
    body += light_floor(262)
    body += rounded_block(80, 30, 240, 230, 26, 'url(#cab)', '#140210', 12)
    body += '<rect x="80" y="30" width="240" height="230" rx="26" fill="none" stroke="url(#gold)" stroke-width="5"/>'
    # letrero
    body += '<rect x="120" y="44" width="160" height="34" rx="10" fill="#1f0414" stroke="#fde68a" stroke-width="2"/>'
    body += '<text x="200" y="68" font-family="Arial Black,Arial" font-size="20" font-weight="900" text-anchor="middle" fill="#ffd166">JACKPOT</text>'
    # ventana de rodillos
    body += '<rect x="104" y="92" width="192" height="104" rx="12" fill="#1a0313" stroke="url(#gold)" stroke-width="4"/>'
    for i, x in enumerate([116, 170, 224]):
        body += f'<rect x="{x}" y="102" width="46" height="84" rx="8" fill="url(#reel)"/>'
    body += sphere(139, 144, 17, 'cherry', False) + sphere(193, 144, 17, 'bell', False) + sphere(247, 144, 17, 'seven', False)
    body += '<text x="193" y="152" font-family="Arial Black,Arial" font-size="13" font-weight="900" text-anchor="middle" fill="#0c4a6e">BAR</text>'
    # palanca
    body += '<rect x="318" y="100" width="10" height="110" rx="5" fill="#cbd5e1"/>'
    body += sphere(323, 96, 16, 'seven')
    # bandeja de monedas
    body += rounded_block(110, 218, 180, 26, 8, 'url(#gold)', '#7a4e08', 4)
    body += '<path d="M344 40 L348 52 L360 56 L348 60 L344 72 L340 60 L328 56 L340 52 Z" fill="#fff" opacity="0.9"/>'
    return svg(body, defs)


SCENES = {
    'garra': garra,
    'bingo': bingo,
    'chest': chest,
    'coinflip': coinflip,
    'dados': dados,
    'fishing': fishing,
    'rueda': rueda,
    'scratch': scratch,
    'slots': slots,
}

# ---------- Íconos 3D de símbolos (premios, frutas, peces) para las partidas ----------
ICON_DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'game-art', 'icons')


def icon_svg(body, defs=''):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
<defs>
<filter id="ish" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
{defs}
</defs>
<ellipse cx="48" cy="88" rx="26" ry="5" fill="#000" opacity="0.18" filter="url(#ish)"/>
{body}
</svg>
"""


def icon_coin_defs():
    return ('<radialGradient id="coinFace" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#fff7cf"/>'
            '<stop offset="55%" stop-color="#f5c451"/><stop offset="100%" stop-color="#b07a12"/></radialGradient>'
            + grad_lin('gold', '#fff1b8', '#e0a52a', '#8a5a0a'))


ICONS = {
    'cherry': (
        grad_sphere('r', '#ffd0d8', '#e11d48', '#7f1034'),
        sphere(34, 66, 15, 'r', False) + sphere(64, 62, 15, 'r', False)
        + '<path d="M34 51 Q40 24 58 14 M64 47 Q62 30 58 14" stroke="#166534" stroke-width="4" fill="none" stroke-linecap="round"/>'
        + '<path d="M58 14 Q74 8 80 20 Q66 26 58 14 Z" fill="#22c55e"/>'),
    'orange': (
        grad_sphere('o', '#ffe0b0', '#f97316', '#9a3412'),
        sphere(48, 54, 32, 'o', False) + '<path d="M48 24 Q52 14 62 16 Q56 24 48 24 Z" fill="#22c55e"/>'),
    'watermelon': (
        '',
        '<path d="M10 40 A38 38 0 0 0 86 40 Z" fill="#15803d"/>'
        '<path d="M16 42 A32 32 0 0 0 80 42 Z" fill="#ef4444"/>'
        + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="2" ry="3.5" fill="#1f2937"/>' for x, y in [(30, 50), (44, 56), (58, 52), (50, 46), (36, 40), (64, 42)])),
    'bell': (
        grad_lin('bell', '#fff6c2', '#facc15', '#a16207'),
        '<path d="M48 14 C32 14 26 28 26 44 L22 60 L74 60 L70 44 C70 28 64 14 48 14 Z" fill="url(#bell)" stroke="#7a4e08" stroke-width="2"/>'
        '<rect x="18" y="58" width="60" height="9" rx="4" fill="#a16207"/>'
        '<circle cx="48" cy="74" r="6" fill="url(#bell)" stroke="#7a4e08" stroke-width="1.5"/>'
        '<path d="M36 30 Q38 22 46 20" stroke="#fff" stroke-opacity="0.7" stroke-width="3" fill="none" stroke-linecap="round"/>'),
    'star': (
        grad_lin('st', '#fff6c2', '#facc15', '#b45309'),
        '<polygon points="48,10 58,36 86,38 64,56 72,84 48,68 24,84 32,56 10,38 38,36" fill="url(#st)" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>'
        '<path d="M48 20 L52 34 L40 34 Z" fill="#fff" opacity="0.5"/>'),
    'seven': (
        grad_lin('sv', '#ff8aa0', '#e11d48', '#7f1034'),
        '<polygon points="20,18 76,18 76,30 50,82 36,82 60,32 22,32" fill="url(#sv)" stroke="#fde68a" stroke-width="3" stroke-linejoin="round"/>'
        '<path d="M26 22 L72 22 L72 26 L26 26 Z" fill="#fff" opacity="0.35"/>'),
    'gem': (
        grad_lin('gm', '#e0f2fe', '#38bdf8', '#075985'),
        '<polygon points="48,14 80,38 48,84 16,38" fill="url(#gm)" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>'
        '<polygon points="16,38 80,38 48,84" fill="#0284c7" opacity="0.35"/>'
        '<polygon points="48,14 32,38 48,84 64,38" fill="#fff" opacity="0.12"/>'
        '<polygon points="48,14 80,38 16,38" fill="#fff" opacity="0.3"/>'),
    'coin': (
        icon_coin_defs(),
        coin(48, 34, 34, 'coinFace', 10)),
    'coinstack': (
        icon_coin_defs(),
        coin(48, 60, 34, 'gold', 6) + coin(48, 48, 34, 'gold', 6) + coin(48, 36, 34, 'coinFace', 6)),
    'crown': (
        grad_lin('cr', '#fff1b8', '#e0a52a', '#8a5a0a'),
        '<path d="M14 70 L14 32 L34 50 L48 22 L62 50 L82 32 L82 70 Z" fill="url(#cr)" stroke="#7a4e08" stroke-width="2" stroke-linejoin="round"/>'
        '<rect x="14" y="66" width="68" height="10" rx="3" fill="#b07a12"/>'
        '<circle cx="48" cy="50" r="5" fill="#ef4444"/><circle cx="24" cy="46" r="3.5" fill="#38bdf8"/><circle cx="72" cy="46" r="3.5" fill="#22c55e"/>'),
    'dragon': (
        grad_lin('dg', '#d9f99d', '#16a34a', '#14532d') + grad_sphere('dbg', '#fff1b8', '#f59e0b', '#7c2d12'),
        sphere(48, 48, 42, 'dbg', False)
        + '<path d="M18 74 C6 52 34 44 44 56 S 80 66 72 44 S 46 22 60 16" stroke="#052e16" stroke-width="15" fill="none" stroke-linecap="round"/>'
        + '<path d="M18 74 C6 52 34 44 44 56 S 80 66 72 44 S 46 22 60 16" stroke="url(#dg)" stroke-width="10" fill="none" stroke-linecap="round"/>'
        + '<path d="M18 74 C6 52 34 44 44 56 S 80 66 72 44 S 46 22 60 16" stroke="#fde68a" stroke-opacity="0.35" stroke-width="2" fill="none" stroke-dasharray="3 6" stroke-linecap="round" transform="translate(-1 -2)"/>'
        + '<ellipse cx="62" cy="16" rx="11" ry="8" fill="url(#dg)" stroke="#052e16" stroke-width="2"/>'
        + '<path d="M56 10 L52 2 M64 9 L66 1" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>'
        + '<circle cx="66" cy="14" r="2.6" fill="#fef08a"/><circle cx="66.6" cy="14" r="1.2" fill="#1f0a02"/>'
        + '<path d="M62 22 L58 27" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/>'),
    'clover': (
        grad_sphere('cl', '#d9ffe0', '#22c55e', '#14532d'),
        sphere(36, 36, 14, 'cl', False) + sphere(60, 36, 14, 'cl', False) + sphere(36, 60, 14, 'cl', False) + sphere(60, 60, 14, 'cl', False)
        + '<path d="M48 64 Q46 80 40 88" stroke="#14532d" stroke-width="4" fill="none" stroke-linecap="round"/>'),
    'teddy': (
        grad_sphere('bear', '#f6c38a', '#b45309', '#5b2c06'),
        '<circle cx="26" cy="28" r="11" fill="url(#bear)"/><circle cx="70" cy="28" r="11" fill="url(#bear)"/>'
        + sphere(48, 50, 28, 'bear', False)
        + '<ellipse cx="48" cy="62" rx="13" ry="10" fill="#fde7c2"/>'
        + '<circle cx="38" cy="44" r="3.5" fill="#1f1305"/><circle cx="58" cy="44" r="3.5" fill="#1f1305"/>'
        + '<ellipse cx="48" cy="56" rx="4.5" ry="3.5" fill="#1f1305"/>'),
    'capsule': (
        grad_lin('cap1', '#a5f3fc', '#06b6d4', '#155e75') + grad_lin('cap2', '#ffffff', '#e2e8f0', '#94a3b8'),
        '<g transform="rotate(-32 48 48)">'
        '<rect x="12" y="36" width="36" height="24" rx="12" fill="url(#cap1)"/>'
        '<rect x="48" y="36" width="36" height="24" rx="12" fill="url(#cap2)"/>'
        '<rect x="46" y="36" width="4" height="24" fill="#94a3b8"/>'
        '<rect x="16" y="39" width="26" height="6" rx="3" fill="#fff" opacity="0.4"/>'
        '</g>'),
    'fish': (
        grad_lin('fb', '#e0f2fe', '#60a5fa', '#1e3a8a'),
        '<path d="M14 48 L2 34 L4 62 Z" fill="#3b82f6"/>'
        '<ellipse cx="50" cy="48" rx="36" ry="22" fill="url(#fb)"/>'
        '<path d="M40 28 Q50 16 60 28 Z" fill="#60a5fa"/>'
        '<circle cx="68" cy="44" r="5" fill="#fff"/><circle cx="69" cy="44" r="2.5" fill="#0f172a"/>'),
    'shark': (
        grad_lin('sh', '#cbd5e1', '#64748b', '#334155'),
        '<path d="M10 52 L-2 40 L4 58 Z" fill="#475569" transform="translate(12 0)"/>'
        '<ellipse cx="48" cy="54" rx="38" ry="16" fill="url(#sh)"/>'
        '<path d="M40 40 L52 22 L58 42 Z" fill="#475569"/>'
        '<path d="M14 54 L26 64 L30 52 Z" fill="#64748b"/>'
        '<circle cx="72" cy="50" r="4" fill="#fff"/><circle cx="73" cy="50" r="2" fill="#0f172a"/>'),
    'goldfish': (
        grad_lin('gf', '#fff6c2', '#facc15', '#b45309'),
        '<path d="M14 48 L0 30 L2 66 Z" fill="#f59e0b"/>'
        '<ellipse cx="50" cy="48" rx="34" ry="24" fill="url(#gf)"/>'
        '<path d="M40 24 Q50 10 62 24 Z" fill="#fbbf24"/>'
        '<path d="M34 50 Q40 60 34 70" stroke="#b45309" stroke-opacity="0.6" stroke-width="2" fill="none"/>'
        '<circle cx="70" cy="44" r="5" fill="#fff"/><circle cx="71" cy="44" r="2.5" fill="#0f172a"/>'),
    'treasure': (
        grad_lin('tw', '#a0662b', '#7a4619', '#4a2a0c') + grad_lin('tg', '#fff1b8', '#e0a52a', '#8a5a0a'),
        '<rect x="14" y="44" width="68" height="40" rx="6" fill="url(#tw)" stroke="url(#tg)" stroke-width="3"/>'
        '<path d="M14 44 Q14 22 48 22 Q82 22 82 44 Z" fill="url(#tw)" stroke="url(#tg)" stroke-width="3"/>'
        '<rect x="42" y="50" width="12" height="16" rx="3" fill="url(#tg)"/>'
        '<rect x="22" y="46" width="5" height="34" fill="url(#tg)"/><rect x="69" y="46" width="5" height="34" fill="url(#tg)"/>'),
    'wave': (
        grad_lin('wv', '#67e8f9', '#0ea5e9', '#075985'),
        '<path d="M6 56 Q20 38 34 56 T62 56 T90 56 L90 90 L6 90 Z" fill="url(#wv)"/>'
        '<path d="M6 56 Q20 38 34 56 T62 56 T90 56" stroke="#e0f2fe" stroke-width="3" fill="none" stroke-opacity="0.8"/>'),
}


def write_icons():
    os.makedirs(ICON_DIR, exist_ok=True)
    for name, (defs, body) in ICONS.items():
        path = os.path.join(ICON_DIR, f'{name}.svg')
        with open(path, 'w', encoding='utf-8') as f:
            f.write(icon_svg(body, defs))
        print('icono', path, os.path.getsize(path))


if __name__ == '__main__':
    write_icons()
    os.makedirs(OUT, exist_ok=True)
    for name, fn in SCENES.items():
        path = os.path.join(OUT, f'{name}.svg')
        with open(path, 'w', encoding='utf-8') as f:
            f.write(fn())
        print('escrito', path, os.path.getsize(path), 'bytes')
