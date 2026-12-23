/* SamisTech · monta a página a partir de content.js e liga as animações.
   Regra da casa: cada elemento recebe um movimento só (ou GSAP, ou CSS), para nada pular. */
(function () {
  var C = window.ST, L = window.ST_LOGO, raiz = document.documentElement;
  var STATIC = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ANIM = !STATIC && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  raiz.classList.add(ANIM ? 'anim' : 'static');

  function attr(s) { return String(s == null ? '' : s).replace(/"/g, '&quot;'); }
  function ext(u) { return /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''; }
  function botao(b, cls) { return '<a class="btn ' + (cls || '') + '" href="' + attr(b[1]) + '"' + ext(b[1]) + '>' + b[0] + '</a>'; }
  function foto(base, alt, extra) { return '<picture><source media="(max-width:819px),(max-aspect-ratio:1/1)" srcset="img/' + base + '-m.webp"><img src="img/' + base + '.webp" alt="' + attr(alt) + '"' + (extra || '') + '></picture>'; }
  function simbolo(cls) {
    return '<svg class="simb ' + (cls || '') + '" viewBox="0 0 ' + L.simbolo.w + ' ' + L.simbolo.h + '" aria-hidden="true">' + L.simbolo.pecas.map(function (p) {
      return '<g class="peca ' + p.cor + '" data-c="' + p.c.join() + '"><path fill-rule="evenodd" d="' + p.d + '"/><path class="dobra" d="' + p.sombra + '"/></g>'; }).join('') + '</svg>';
  }
  function logo(cls) {
    var n = L.nome;
    return '<span class="logo ' + (cls || '') + '">' + simbolo() + '<svg class="nome" viewBox="' + [n.x, n.y, n.w, n.h].join(' ') + '" role="img" aria-label="SamisTech"><path fill-rule="evenodd" d="' + n.d + '"/></svg></span>';
  }
  var IC_ZAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.500 14.400c-.3-.15-1.760-.87-2.030-.97-.27-.1-.47-.15-.67.150-.2.300-.77.970-.94 1.170-.17.200-.35.220-.64.070-.3-.15-1.260-.46-2.390-1.480-.88-.79-1.480-1.760-1.650-2.060-.17-.3-.02-.46.130-.61.130-.13.300-.35.450-.52.150-.17.200-.3.300-.5.100-.2.050-.37-.03-.52-.07-.15-.67-1.610-.92-2.210-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.070-.79.370-.27.300-1.040 1.020-1.040 2.480s1.070 2.880 1.210 3.070c.15.200 2.100 3.200 5.080 4.490.71.310 1.260.490 1.690.630.71.230 1.360.190 1.870.120.570-.09 1.760-.72 2.010-1.410.25-.7.250-1.290.170-1.410-.07-.12-.27-.2-.57-.35zM12 2a10 10 0 00-8.600 15L2 22l5.200-1.400A10 10 0 1012 2z" fill-rule="evenodd"/></svg>';

  function nav() {
    return '<header class="nav"><a class="nav-logo" href="#topo" aria-label="SamisTech, início">' + logo() + '</a><nav aria-label="Principal">' + C.menu.map(function (k) { return '<a href="' + k[1] + '">' + k[0] + '</a>'; }).join('') + '</nav>' + botao(C.menuBotao, 'peq') + '</header>';
  }

  /* ---------- 1. jornada: da órbita ao celular ---------- */
  function jornada() {
    var c = C.capa, k = C.caminho;
    return '<section class="jornada" id="topo"><div class="ceu" aria-hidden="true"><div class="cam noite">' + foto('noite', '', ' fetchpriority="high"') + '</div>' +
      '<div class="cam luzes">' + c.buscas.map(function (b, i) {
        return '<span class="busca' + (i ? '' : ' alvo') + (b.m ? '' : ' so-d') + '" style="--x:' + b.d[0] + ';--y:' + b.d[1] + ';--mx:' + (b.m || b.d)[0] + ';--my:' + (b.m || b.d)[1] + '"><i></i><b>' + b.t + '</b></span>'; }).join('') + '</div>' +
      '<div class="cam cidade"><div class="cid-in">' + foto('cidade', '') + '</div></div><div class="veu"></div></div>' +
      '<div class="capa"><div class="capa-txt"><h1>' + c.titulo + '</h1><p>' + c.texto + '</p><div class="acoes">' + botao(c.botoes[0]) + botao(c.botoes[1], 'vazado') + '</div></div></div>' +
      '<div class="meio"><p class="frase">' + c.meio + '</p><p class="legenda">' + c.legenda + '</p></div>' +
      '<div class="caminho passos" data-n="4" data-p="0"><div class="cm-pin"><ol class="cm-txt">' + k.passos.map(function (p) { return '<li class="passo"><h2>' + p[0] + '</h2><p>' + p[1] + '</p></li>'; }).join('') + '</ol>' + fone(k) + '</div></div></section>';
  }
  function fone(k) {
    return '<figure class="fone-cx"><div class="fone" aria-hidden="true"><div class="tela">' +
      '<div class="t t0"><p class="hora">20:14</p><div class="campo"><svg viewBox="0 0 20 20"><circle cx="8.500" cy="8.500" r="5.500"/><path d="M13 13l5 5"/></svg><span class="digita" data-t="' + attr(k.busca) + '">' + k.busca + '</span><i class="cursor"></i></div><div class="teclado">' + ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map(function (l) { return '<p>' + l.split('').map(function (x) { return '<b>' + x + '</b>'; }).join('') + '</p>'; }).join('') + '</div></div>' +
      '<div class="t t1"><div class="campo"><svg viewBox="0 0 20 20"><circle cx="8.500" cy="8.500" r="5.500"/><path d="M13 13l5 5"/></svg><span>' + k.busca + '</span></div><div class="res eleito"><small>' + k.resultado[0] + '</small><strong>' + k.resultado[1] + '</strong><span>' + k.resultado[2] + '</span></div><div class="res vago"><i></i><i></i><i></i></div><div class="res vago"><i></i><i></i><i></i></div></div>' +
      '<div class="t t2"><img src="' + k.foto + '" alt=""><span class="zapmini">' + IC_ZAP + '</span></div>' +
      '<div class="t t3"><p class="conv-topo"><span>' + IC_ZAP + '</span>Sua empresa</p><div class="conv">' + k.conversa.map(function (m, i) { return '<p class="bal b' + i + '">' + m + '</p>'; }).join('') + '</div><p class="conv-pe">Mensagem</p></div>' +
      '</div></div><figcaption>' + k.nota + '</figcaption></figure>';
  }

  /* ---------- 2. projetos ---------- */
  function projetos() {
    var s = C.projetos;
    return '<section class="projetos" id="projetos"><div class="wrap pj-topo"><h2 class="display">' + s.titulo + '</h2><p class="lead">' + s.texto + '</p></div><div class="pj-pilha">' + s.itens.map(function (p) {
      return '<article class="pj" style="--f:' + p.fundo + ';--c:' + p.cor + '"><div class="pj-in"><div class="pj-txt"><h3>' + p.nome + '</h3><p>' + p.texto + '</p><a class="btn contorno" href="' + p.url + '" target="_blank" rel="noopener">' + s.botao + '</a></div>' +
        '<div class="pj-telas"><div class="nave"><p class="barra"><i></i><i></i><i></i><span>' + p.dom + '</span></p><div class="janela"><img src="img/projetos/' + p.id + '.webp" alt="Página inicial do site ' + attr(p.nome) + '" loading="lazy" width="1440" height="3300"></div></div>' +
        '<div class="cel"><div class="janela"><img src="img/projetos/' + p.id + '-m.webp" alt="" loading="lazy" width="640" height="4267"></div></div></div></div></article>'; }).join('') + '</div></section>';
  }

  /* ---------- 3. o site se montando ---------- */
  function montagem() {
    var s = C.montagem, e = s.exemplo;
    return '<section class="montagem passos" id="como-fazemos" data-n="4" data-p="' + (ANIM ? 0 : 3) + '"><div class="mt-pin"><div class="mt-txt"><h2 class="display">' + s.titulo + '</h2><ol>' + s.passos.map(function (p) { return '<li class="passo"><h3>' + p[0] + '</h3><p>' + p[1] + '</p></li>'; }).join('') + '</ol></div>' +
      '<div class="obra" aria-hidden="true"><p class="barra"><i></i><i></i><i></i><span class="ob-dom"><svg viewBox="0 0 12 14"><path d="M3 6V4a3 3 0 016 0v2M1.500 6h9v7h-9z"/></svg>' + e.dominio + '</span><b class="ob-selo">' + e.selo + '</b></p><div class="ob-pag">' +
      '<div class="ob-notas">' + e.notas.map(function (n) { return '<p>' + n + '</p>'; }).join('') + '</div>' +
      '<div class="ob-site"><div class="ob-nav"><b class="cx">' + e.marca + '</b><span>' + e.menu.map(function (m) { return '<i class="cx">' + m + '</i>'; }).join('') + '</span></div><div class="ob-hero"><div><h4 class="cx">' + e.titulo + '</h4><p class="cx">' + e.texto + '</p><b class="cx ob-btn">' + e.botao + '</b></div><div class="cx ob-foto"><img src="' + e.foto + '" alt="" loading="lazy"></div></div>' +
      '<div class="ob-itens">' + e.itens.map(function (i) { return '<div><span class="cx"><img src="' + i[1] + '" alt="" loading="lazy"></span><b class="cx">' + i[0] + '</b></div>'; }).join('') + '</div></div><span class="ob-zap">' + IC_ZAP + '</span></div></div></div></section>';
  }

  /* ---------- 4. planos, dúvidas e contato ---------- */
  function desenho(n) { var h = ''; for (var i = 0; i < n; i++) h += '<i style="--i:' + i + '"><b></b><b></b><b></b></i>'; return '<div class="folhas n' + n + '" aria-hidden="true">' + h + '</div>'; }
  function planos() {
    var s = C.planos;
    return '<section class="planos" id="planos"><div class="wrap"><h2 class="display" data-rv>' + s.titulo + '</h2><ul class="pl-lista">' + s.itens.map(function (p) {
      return '<li class="pl' + (p.selo ? ' hl' : '') + '" data-rv>' + desenho(p.desenho) + '<div class="pl-txt">' + (p.selo ? '<span class="selo">' + p.selo + '</span>' : '') + '<h3>' + p.nome + '</h3><p>' + p.texto + '</p>' + botao(p.botao, p.selo ? 'claro' : 'escuro') + '</div></li>'; }).join('') + '</ul>' +
      '<div class="incluso" data-rv><h3>' + s.inclusoTitulo + '</h3><ul>' + s.incluso.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div><p class="pl-nota" data-rv>' + s.nota + '</p></div></section>';
  }
  function faq() {
    var s = C.faq;
    return '<section class="duvidas" id="duvidas"><div class="wrap dv"><h2 class="display" data-rv>' + s.titulo + '</h2><div>' + s.itens.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div></div></section>';
  }
  function contato() {
    var s = C.contato, r = C.rodape;
    return '<section class="fim" id="contato"><div class="fim-pin"><div class="sol" aria-hidden="true">' + foto('sol', '', ' loading="lazy"') + '</div>' + simbolo('grande') +
      '<div class="fim-txt"><h2>' + s.titulo + '</h2><p class="chama">' + s.chamada + '</p>' + botao([IC_ZAP + s.botao[0], s.botao[1]], 'enorme') + '<a class="insta" href="' + s.insta[1] + '" target="_blank" rel="noopener">' + s.insta[0] + '</a></div>' +
      '<footer>' + logo('claro') + '<p>' + r.texto + '</p><small>' + r.creditos + '</small></footer></div></section>';
  }

  document.getElementById('app').innerHTML = nav() + '<main>' + jornada() + projetos() + montagem() + planos() + faq() + '</main>' + contato() +
    '<a class="zap" href="' + attr(C.zap) + '" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">' + IC_ZAP + '</a>';

  if (C.pixel && C.pixel.dominios.indexOf(location.hostname) >= 0) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', C.pixel.id); fbq('track', 'PageView');
  }
  if (!ANIM) return;

  /* ---------- animação ---------- */
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  var ESTREITO = window.matchMedia('(max-width:819px),(max-aspect-ratio:1/1)').matches, lenis = null;
  function $(s, p) { return (p || document).querySelector(s); }
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: .085, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { duration: 1.6 }); });
    });
  }
  window.XM_DEBUG = { lenis: lenis };

  ScrollTrigger.create({ start: 80, end: 9999999, toggleClass: { targets: '.nav', className: 'cheia' } });
  ScrollTrigger.create({ trigger: '.meio', start: 'top 80%', endTrigger: '#contato', end: 'top 40%', toggleClass: { targets: '.zap', className: 'on' } });

  /* as quatro peças do logo voam até se encaixar */
  function pecas(svg, dist) {
    return gsap.utils.toArray(svg.querySelectorAll('.peca')).map(function (g) {
      var c = g.getAttribute('data-c').split(','), x = c[0] - L.simbolo.w / 2, y = c[1] - L.simbolo.h / 2, n = Math.hypot(x, y) || 1;
      return { el: g, de: { x: x / n * dist, y: y / n * dist, rotation: x > 0 ? 70 : -70, opacity: 0, svgOrigin: c.join(' ') } };
    });
  }

  /* abertura: nasce pausada e larga quando a foto está pronta */
  if (window.pageYOffset < window.innerHeight * .4) {
    var ab = gsap.timeline({ paused: true });
    pecas($('.nav .simb'), 520).forEach(function (p, i) { ab.from(p.el, Object.assign({ duration: 1.1, ease: 'power3.out' }, p.de), .08 * i); });
    ab.from('.nav .nome', { opacity: 0, duration: .6 }, .7)
      .from('.capa-txt > *', { y: 34, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: .1 }, .25)
      .from('.busca', { autoAlpha: 0, scale: .6, duration: .55, ease: 'back.out(1.8)', stagger: .28 }, .9);
    var img0 = $('.noite img');
    Promise.race([img0.decode ? img0.decode().catch(function () {}) : Promise.resolve(), new Promise(function (ok) { setTimeout(ok, 1500); })]).then(function () { requestAnimationFrame(function () { ab.play(); }); });
  }

  /* mergulho: a câmera desce até a luz escolhida, a cidade aparece e o véu escurece para o celular */
  var b0 = C.capa.buscas[0], alvo = ESTREITO ? b0.m : b0.d, org = alvo[0] * 100 + '% ' + alvo[1] * 100 + '%';
  gsap.set('.noite, .luzes', { transformOrigin: org });
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.jornada', start: 'top top', endTrigger: '.caminho', end: 'top top', scrub: .3, invalidateOnRefresh: true } })
    .to('.noite', { scale: 4.2, duration: 1, ease: 'power2.in' }, 0)
    .to('.luzes', { scale: 1.5, autoAlpha: 0, duration: .34, ease: 'power1.in' }, .04)
    .fromTo('.cidade', { scale: .6 }, { scale: 1.25, duration: .75, ease: 'power1.out' }, .25)
    .fromTo('.cidade', { autoAlpha: 0 }, { autoAlpha: 1, duration: .22 }, .42)
    .to('.noite', { autoAlpha: 0, duration: .16 }, .58)
    .to('.veu', { opacity: .74, duration: .24 }, .76);
  gsap.to('.cid-in', { scale: 1.5, ease: 'none', scrollTrigger: { trigger: '.caminho', start: 'top bottom', end: 'bottom bottom', scrub: .3 } });

  /* seções em passos: a rolagem escolhe o passo e o CSS faz a troca */
  function passos(sec, aoMover) {
    var n = +sec.getAttribute('data-n'), li = sec.querySelectorAll('.passo'), ult = -1;
    function ir(p) {
      var q = Math.min(n - 1, Math.floor(p * n));
      if (q !== ult) { ult = q; sec.setAttribute('data-p', q); li.forEach(function (l, i) { l.classList.toggle('on', i === q); l.classList.toggle('foi', i < q); }); }
      if (aoMover) aoMover(q, p * n - q);
    }
    ir(0); ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: function (s) { ir(s.progress); }, onRefresh: function (s) { ir(s.progress); } });
  }
  var dig = $('.digita'), txt = dig.getAttribute('data-t'), site = $('.t2 img'), tela = $('.tela'), levar = gsap.quickTo(site, 'y', { duration: .4, ease: 'power2.out' });
  passos($('.caminho'), function (q, f) {
    if (q === 0) dig.textContent = txt.slice(0, Math.round(Math.min(1, Math.max(0, f - .12) / .6) * txt.length));
    levar(q < 2 ? 0 : -(site.offsetHeight - tela.offsetHeight) * .52 * (q > 2 ? 1 : f));
  });
  passos($('.montagem'));
  gsap.from('.fone', { yPercent: 60, rotation: 7, ease: 'none', scrollTrigger: { trigger: '.caminho', start: 'top bottom', end: 'top top', scrub: .3 } });

  /* projetos: cada site rola dentro da janela enquanto o cartão está na tela; o anterior recua */
  gsap.utils.toArray('.pj').forEach(function (a, i, todos) {
    a.querySelectorAll('.janela img').forEach(function (im, k) {
      gsap.fromTo(im, { y: 0 }, { y: function () { return -(im.offsetHeight - im.parentNode.offsetHeight) * (k ? .5 : .62); }, ease: 'none', scrollTrigger: { trigger: a, start: 'top 30%', end: '+=170%', scrub: .5, invalidateOnRefresh: true } });
    });
    if (!ESTREITO) gsap.from(a.querySelector('.cel'), { yPercent: 40, ease: 'none', scrollTrigger: { trigger: a, start: 'top 80%', end: 'top top', scrub: .5 } });
    if (todos[i + 1]) gsap.to(a.querySelector('.pj-in'), { scale: .9, opacity: .35, ease: 'none', scrollTrigger: { trigger: todos[i + 1], start: 'top bottom', end: 'top top', scrub: true } });
  });

  gsap.from('.folhas i', { x: 0, rotation: 0, duration: 1, ease: 'power3.out', stagger: .05, scrollTrigger: { trigger: '.pl-lista', start: 'top 70%', once: true } });
  gsap.utils.toArray('[data-rv]').forEach(function (el) {
    gsap.from(el, { y: ESTREITO ? 18 : 44, opacity: 0, duration: ESTREITO ? .4 : .9, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });

  /* final: o sol nasce e o logo se encaixa */
  var fim = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.fim', start: 'top 70%', end: 'bottom bottom', scrub: .4 } });
  fim.fromTo('.sol', { yPercent: 16, scale: 1.2, opacity: .2 }, { yPercent: 0, scale: 1, opacity: 1, duration: 1 }, 0);
  pecas($('.simb.grande'), 460).forEach(function (p, i) { fim.from(p.el, Object.assign({ duration: .6, ease: 'power2.out' }, p.de), .2 + .06 * i); });

  document.querySelectorAll('details').forEach(function (d) { d.addEventListener('toggle', function () { ScrollTrigger.refresh(); }); });
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
})();
