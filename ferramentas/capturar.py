"""Fotografa os sites do portfolio (computador e celular) e grava em img/projetos/.
uso: python capturar.py            todos
     python capturar.py ximiteraa  so um
Usa o Edge instalado no Windows, sem janela. Precisa de: pillow. Tira avisos de cookies e botoes flutuantes da foto."""
import base64, io, json, os, shutil, socket, struct, subprocess, sys, tempfile, time, urllib.request
from PIL import Image

PROJETOS = {'es': 'https://www.eschmitzassessoria.com.br', 'assadao': 'https://assadaosanti.com.br/', 'ximiteraa': 'https://ximiteraamotors.com.br/'}
EDGE = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
SAIDA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'img', 'projetos')
LIMPA = """(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=350){scrollTo(0,y);await new Promise(r=>setTimeout(r,260))}scrollTo(0,0);
document.querySelectorAll('body *').forEach(e=>{const c=getComputedStyle(e);if(c.position!=='fixed'&&c.position!=='sticky')return;
if(/cookie/i.test(e.textContent)||e.getBoundingClientRect().top>200)e.remove();else e.style.cssText+=';position:absolute!important;left:0!important;right:0!important;width:100%!important'});await new Promise(r=>setTimeout(r,500))})()"""


class Edge:
    def __init__(self):
        self.perfil = tempfile.mkdtemp()
        with socket.socket() as t: t.bind(('127.0.0.1', 0)); porta = t.getsockname()[1]
        self.p = subprocess.Popen([EDGE, '--headless=new', '--remote-debugging-port=%d' % porta, '--user-data-dir=' + self.perfil, '--no-first-run', '--hide-scrollbars', 'about:blank'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(60):
            try: aba = [t for t in json.load(urllib.request.urlopen('http://127.0.0.1:%d/json' % porta)) if t['type'] == 'page'][0]; break
            except Exception: time.sleep(.25)
        self.s = socket.create_connection(('127.0.0.1', porta))
        cam = aba['webSocketDebuggerUrl'].split(str(porta), 1)[1]
        self.s.sendall(('GET %s HTTP/1.1\r\nHost: 127.0.0.1:%d\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: %s\r\nSec-WebSocket-Version: 13\r\n\r\n' % (cam, porta, base64.b64encode(os.urandom(16)).decode())).encode())
        self.f = self.s.makefile('rb'); self.n = 0
        while self.f.readline().strip(): pass

    def ler(self):
        out = b''
        while True:
            a, b = self.f.read(2); t = b & 127
            if t == 126: t = struct.unpack('>H', self.f.read(2))[0]
            elif t == 127: t = struct.unpack('>Q', self.f.read(8))[0]
            out += self.f.read(t)
            if a & 128: return json.loads(out)

    def cmd(self, m, **p):
        self.n += 1; d = json.dumps({'id': self.n, 'method': m, 'params': p}).encode(); k = os.urandom(4)
        cab = bytes([129]) + (bytes([128 | len(d)]) if len(d) < 126 else bytes([254]) + struct.pack('>H', len(d)))
        self.s.sendall(cab + k + bytes(c ^ k[i % 4] for i, c in enumerate(d)))
        while True:
            r = self.ler()
            if r.get('id') == self.n: return r.get('result', r)

    def fechar(self):
        try: self.cmd('Browser.close')
        except Exception: pass
        try: self.p.wait(8)
        except Exception: self.p.kill()
        shutil.rmtree(self.perfil, ignore_errors=True)


def foto(url, w, h, escala, celular, maximo):
    e = Edge()
    try:
        e.cmd('Page.enable')
        e.cmd('Emulation.setDeviceMetricsOverride', width=w, height=h, deviceScaleFactor=escala, mobile=celular)
        e.cmd('Page.navigate', url=url); time.sleep(5)
        e.cmd('Runtime.evaluate', expression=LIMPA, awaitPromise=True)
        alt = e.cmd('Runtime.evaluate', expression='document.documentElement.scrollHeight', returnByValue=True)['result']['value']
        r = e.cmd('Page.captureScreenshot', format='png', captureBeyondViewport=True, clip=dict(x=0, y=0, width=w, height=min(alt, maximo), scale=1))
        return Image.open(io.BytesIO(base64.b64decode(r['data']))).convert('RGB')
    finally: e.fechar()


if __name__ == '__main__':
    os.makedirs(SAIDA, exist_ok=True)
    for n in sys.argv[1:] or PROJETOS:
        foto(PROJETOS[n], 1440, 900, 1, False, 3300).save(os.path.join(SAIDA, n + '.webp'), quality=80, method=6)
        m = foto(PROJETOS[n], 390, 800, 2, True, 2600)
        m.resize((640, round(m.height * 640 / m.width)), Image.LANCZOS).save(os.path.join(SAIDA, n + '-m.webp'), quality=78, method=6)
        print('ok', n)
