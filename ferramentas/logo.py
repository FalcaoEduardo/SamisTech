"""Vetoriza o logo (originais/simbolo.png e originais/logo.jpg) e grava logo.js: pecas do simbolo e nome, em SVG.
Precisa de: numpy, opencv-python-headless."""
import json, os, re
import cv2
import numpy as np

A = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(A)


def tracos(m, esc, minimo, ox=0, eps=1.1):
    """mascara ampliada -> caminho SVG"""
    m = (cv2.GaussianBlur(m, (0, 0), 2.2) > 127).astype(np.uint8)
    cs, _ = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    d = ''
    for c in cs:
        if cv2.contourArea(c) < minimo: continue
        q = cv2.approxPolyDP(c, eps, True)[:, 0].astype(float) / esc
        d += 'M' + 'L'.join('%.1f %.1f' % (x + ox, y) for x, y in q) + 'Z'
    return d


def simbolo():
    a = cv2.imread(os.path.join(A, 'originais', 'simbolo.png'), cv2.IMREAD_UNCHANGED)
    E = 6
    g = cv2.resize(a, None, fx=E, fy=E, interpolation=cv2.INTER_CUBIC).astype(float)
    b, v, r, al = [g[..., i] for i in range(4)]
    lum = (b + v + r) / 3
    pecas = []
    for nome, m in (('azul', (b - r > 70) & (al > 128)), ('cinza', (b - r <= 70) & (al > 128))):
        m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((9, 9), np.uint8))
        n, rot, st, _ = cv2.connectedComponentsWithStats(m)
        for k in range(1, n):
            if st[k, 4] < 20000: continue
            z = cv2.morphologyEx((rot == k).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8)) > 0
            lim = (np.percentile(lum[z], 8) + np.percentile(lum[z], 92)) / 2   # separa a dobra escura da parte clara
            s = cv2.medianBlur(((lum < lim) & z).astype(np.uint8) * 255, 31)
            ys, xs = np.nonzero(z)
            pecas.append(dict(cor=nome, d=tracos(z.astype(np.uint8) * 255, E, 3000), sombra=tracos(s, E, 30000), c=[round(xs.mean() / E), round(ys.mean() / E)]))
    # na peca cinza de cima a dobra quase nao tem contraste: usa a dobra da peca oposta, girada 180 graus
    cima, baixo = sorted((q for q in pecas if q['cor'] == 'cinza'), key=lambda q: q['c'][1])
    sx, sy = cima['c'][0] + baixo['c'][0], cima['c'][1] + baixo['c'][1]
    cima['sombra'] = re.sub(r'([\d.]+) ([\d.]+)', lambda m: '%.1f %.1f' % (sx - float(m[1]), sy - float(m[2])), baixo['sombra'])
    return dict(w=a.shape[1], h=a.shape[0], pecas=pecas)


def nome():
    l = cv2.imread(os.path.join(A, 'originais', 'logo.jpg'), 0)
    E, X, Y = 5, 360, 212   # o nome comeca em X; abaixo de Y fica o slogan
    t = cv2.resize(l, None, fx=E, fy=E, interpolation=cv2.INTER_CUBIC)[:, X * E:]
    m = (t < 130).astype(np.uint8) * 255
    m[Y * E:] = 0
    ys, xs = np.nonzero(m)
    return dict(d=tracos(m, E, 60, X), x=round(xs.min() / E + X, 1), y=round(ys.min() / E, 1), w=round((xs.max() - xs.min()) / E, 1), h=round((ys.max() - ys.min()) / E, 1))


if __name__ == '__main__':
    o = dict(simbolo=simbolo(), nome=nome())
    with open(os.path.join(RAIZ, 'logo.js'), 'w', encoding='utf-8') as f:
        f.write('/* gerado por ferramentas/logo.py */\nwindow.ST_LOGO=' + json.dumps(o, separators=(',', ':')) + ';\n')
    print([(p['cor'], p['c'], len(p['d']), len(p['sombra'])) for p in o['simbolo']['pecas']], {k: v for k, v in o['nome'].items() if k != 'd'}, len(o['nome']['d']))
