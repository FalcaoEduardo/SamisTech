"""Trata as fotos de originais/ e grava as versoes do site em img/.  uso: python preparar.py
Precisa de: numpy, pillow, opencv-python-headless."""
import os
import cv2
import numpy as np
from PIL import Image

A = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(os.path.dirname(A), 'img')


def ler(n): return Image.open(os.path.join(A, 'originais', n)).convert('RGB')


def salvar(im, n, w, q=80):
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(os.path.join(SITE, n), quality=q, method=6); print(n, im.size, os.path.getsize(os.path.join(SITE, n)) // 1024, 'KB')


def noite():
    """tira o ruido da camera, escurece o fundo e leva o preto do roxo para o azul"""
    im = ler('noite.jpg'); im = im.resize((2600, round(im.height * 2600 / im.width)), Image.LANCZOS)
    a = cv2.fastNlMeansDenoisingColored(cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2BGR), None, 7, 12, 5, 15)
    a = cv2.cvtColor(a, cv2.COLOR_BGR2RGB).astype(np.float32) / 255
    lum = a @ np.array([.299, .587, .114], np.float32)
    k = np.clip((lum - .07) / .16, 0, 1)[..., None]                       # 0 = fundo, 1 = luz
    fundo = np.array([.020, .036, .062], np.float32) + lum[..., None] * np.array([.20, .34, .52], np.float32)
    luz = np.clip((a - .05) * 1.18, 0, 1)
    out = fundo * (1 - k) + luz * k
    out += np.random.default_rng(1).normal(0, .006, lum.shape)[..., None]
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))


def main():
    n = noite(); salvar(n, 'noite.webp', 2600, 78); salvar(n.crop((300, 0, 1700, n.height)), 'noite-m.webp', 1300, 74)
    c = ler('cidade.jpg'); salvar(c, 'cidade.webp', 2400, 74); w, h = c.size
    salvar(c.crop((int(w * .28), 0, int(w * .80), h)), 'cidade-m.webp', 1000, 70)
    s = ler('sol.jpg'); w, h = s.size
    s = s.crop((0, int(h * .13), w, h)); salvar(s, 'sol.webp', 2600, 82)   # corta o pedaco da estacao no alto
    salvar(s.crop((int(w * .10), 0, int(w * .62), s.height)), 'sol-m.webp', 1200, 78)
    for k in ('flores', 'flores1', 'flores2', 'flores3'):
        salvar(ler(k + '.jpg'), k + '.webp', 960 if k == 'flores' else 420, 80)


main()
