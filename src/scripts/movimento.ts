// Movimento da página inicial: scroll suave, cenas fixadas, contadores, parallax e vídeos.
// Tudo respeita "reduzir movimento": sem fixação, sem rolagem suave, conteúdo completo e parado.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
// No celular, a barra de endereço muda a altura da tela ao rolar; ignorar evita saltos nas cenas fixadas.
ScrollTrigger.config({ ignoreMobileResize: true });

const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ---------- Rolagem suave ---------- */
let lenis: Lenis | null = null;
if (!reduzido) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const topo = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--topo')) * 16 || 68;
$$<HTMLAnchorElement>('a[href*="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const url = new URL(a.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    const alvo = document.getElementById(url.hash.slice(1));
    if (!alvo) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(alvo, { offset: alvo.classList.contains('negocio') ? -topo() - 16 : 0 });
    else alvo.scrollIntoView();
    history.replaceState(null, '', url.hash);
  });
});

/* ---------- Vídeos de fundo: tocam só quando visíveis ---------- */
const videos = $$<HTMLVideoElement>('video[data-fundo]');
if (reduzido) {
  videos.forEach((v) => { v.removeAttribute('autoplay'); v.pause(); });
} else {
  const io = new IntersectionObserver((itens) => {
    itens.forEach(({ target, isIntersecting }) => {
      const v = target as HTMLVideoElement;
      if (isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); }
      else v.pause();
    });
  }, { rootMargin: '200px 0px' });
  videos.forEach((v) => io.observe(v));
}

/* ---------- Contadores ---------- */
const fmt = new Intl.NumberFormat('pt-BR');
$$('[data-contar]').forEach((el) => {
  const fim = Number(el.dataset.contar);
  if (!Number.isFinite(fim)) return;
  if (reduzido) { el.textContent = fmt.format(fim); return; }
  const obj = { n: 0 };
  el.textContent = '0';
  gsap.to(obj, {
    n: fim, duration: 1.8, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    onUpdate: () => { el.textContent = fmt.format(Math.round(obj.n)); },
  });
});

/* ---------- Menu: marca a seção atual ---------- */
$$<HTMLAnchorElement>('.menu a[data-secao]').forEach((a) => {
  const secao = document.getElementById(a.dataset.secao!);
  if (!secao) return;
  ScrollTrigger.create({
    trigger: secao, start: 'top 50%', end: 'bottom 50%',
    onToggle: (s) => a.classList.toggle('ativo', s.isActive),
  });
});

if (!reduzido) {
  /* ---------- Topo ---------- */
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.heroi-titulo .linha', { yPercent: 30, opacity: 0, duration: 1, stagger: 0.25 })
    .from('.heroi-texto, .heroi-acoes', { y: 24, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=0.6')
    .from('.heroi .contadores > div', { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.4');

  // parallax em todos os vídeos de fundo
  $$('.fundo').forEach((f) => {
    const v = $('video', f);
    if (!v) return;
    gsap.fromTo(v, { yPercent: -6 }, {
      yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: f.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  // o conteúdo do topo sobe um pouco mais devagar que a página ao sair (sem apagar o texto)
  gsap.fromTo('.heroi-conteudo', { y: 0 }, {
    y: () => -innerHeight * 0.12, ease: 'none', immediateRender: false,
    scrollTrigger: { trigger: '.heroi', start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
  });
  // aplicações: a faixa de fotos também corre com a rolagem
  gsap.fromTo('.aplic-trilho', { x: 0 }, {
    x: () => -innerWidth * 0.25, ease: 'none',
    scrollTrigger: { trigger: '.aplicacoes', start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
  });
  // frase sobre a folha: entra em escala
  gsap.from('.faixa-frase', {
    scale: 0.85, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '.faixa', start: 'top 85%', end: 'center 55%', scrub: true },
  });
  // faixa de imagem: aproxima devagar
  gsap.fromTo('.faixa video', { scale: 1.18 }, {
    scale: 1, ease: 'none',
    scrollTrigger: { trigger: '.faixa', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  /* ---------- Revelações ---------- */
  gsap.from('.porta', {
    y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.portas', start: 'top 85%', once: true },
  });
  $$('.revelar-titulo').forEach((t) => {
    gsap.from(t, { clipPath: 'inset(0 0 100% 0)', y: 30, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: t, start: 'top 85%', once: true } });
  });
  ScrollTrigger.batch('.revelar', {
    start: 'top 88%', once: true,
    onEnter: (els) => gsap.from(els, { y: 30, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }),
  });

  /* Parceiros: as faixas entram deslizando e respondem à rolagem, em sentidos opostos */
  $$('.faixa-parceiros').forEach((f, n) => {
    const desloca = $('.faixa-desloca', f)!;
    const sentido = f.dataset.sentido === 'direita' ? 1 : -1;
    gsap.from(f, { opacity: 0, x: -sentido * 80, duration: 1, delay: n * 0.12, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 90%', once: true } });
    gsap.fromTo(desloca, { x: -sentido * 120 }, { x: sentido * 120, ease: 'none', scrollTrigger: { trigger: '.parceiros', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Cenas fixadas (só telas largas, sem reduzir movimento) ---------- */
const mm = gsap.matchMedia();
const historia = $('.historia')!;
const producao = $('.producao')!;
const etapas = $$('.etapa', producao);
const fotos = $$('.etapa-foto', producao);
const marcarEtapa = (i: number) => {
  etapas.forEach((e, k) => e.classList.toggle('atual', k === i));
  fotos.forEach((f, k) => f.classList.toggle('atual', k === i));
};
const aneis = $$<SVGPathElement>('.tronco [data-ano]', producao);
const anoTxt = $('.tronco-ano span', producao)!;

function mostrarAno(ano: number) {
  aneis.forEach((p) => { p.style.opacity = Number(p.dataset.ano) <= ano ? '1' : '0'; });
  anoTxt.textContent = String(ano);
}

mm.add(
  { todos: 'all', largo: '(min-width: 900px)', reduzido: '(prefers-reduced-motion: reduce)' },
  (ctx) => {
    const { largo, reduzido: red } = ctx.conditions as { largo: boolean; reduzido: boolean };
    if (red) {
      historia.classList.add('sem-pin');
      producao.classList.remove('pin-ativo');
      mostrarAno(18);
      return () => historia.classList.remove('sem-pin');
    }

    // História: linha do tempo horizontal enquanto se rola na vertical
    const faixa = $('.historia-faixa', historia)!;
    const distancia = () => faixa.scrollWidth - innerWidth + innerWidth * (largo ? 0.08 : 0.06);
    const trilho = gsap.to(faixa, {
      x: () => -distancia(), ease: 'none',
      scrollTrigger: {
        trigger: historia, start: 'top top', end: () => `+=${distancia()}`,
        pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
        // No celular, ao soltar o dedo a linha para alinhada em um marco
        snap: largo ? undefined : {
          snapTo: (v: number) => {
            const marcos = $$('.marco', historia);
            const inicio = marcos[0].offsetLeft;
            const pontos = marcos.map((m) => Math.min(1, (m.offsetLeft - inicio) / distancia()));
            return pontos.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
          },
          duration: { min: 0.2, max: 0.5 }, delay: 0.08, ease: 'power2.out',
        },
      },
    });
    gsap.fromTo('.historia-linha span', { scaleX: 0 }, {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: historia, start: 'top top', end: () => `+=${distancia()}`, scrub: 0.6 },
    });
    $$('.marco', historia).forEach((m) => {
      gsap.from(m, { opacity: 0.15, y: 30, ease: 'none', scrollTrigger: { trigger: m, containerAnimation: trilho, start: 'left 90%', end: 'left 60%', scrub: true } });
    });

    // Produção: o tronco ganha um anel por ano e as etapas avançam
    producao.classList.add('pin-ativo');
    mostrarAno(1);
    marcarEtapa(0);
    gsap.set('.tronco-camada', { scale: 0.7, rotate: -8 });
    gsap.timeline({
      scrollTrigger: {
        trigger: '.producao-pin', start: 'top top', end: largo ? '+=220%' : '+=260%', pin: true, scrub: 0.5,
        onUpdate: (s) => {
          const ano = Math.max(1, Math.min(18, Math.ceil(s.progress * 18)));
          mostrarAno(ano);
          marcarEtapa(Math.min(etapas.length - 1, Math.floor(s.progress * etapas.length)));
        },
      },
    }).to('.tronco-camada', { scale: 1, rotate: 0, ease: 'none' });

    return () => {
      producao.classList.remove('pin-ativo');
      etapas.forEach((e) => e.classList.remove('atual'));
      marcarEtapa(fotos.length - 1);
      mostrarAno(18);
    };
  },
);

/* ---------- Mapa: produtores, depois consumidores, depois fluxos ---------- */
const mapa = $<SVGSVGElement>('.mapa');
if (mapa && !reduzido) {
  mapa.dataset.fase = '0';
  ScrollTrigger.create({
    trigger: '.mercado-mapa', start: 'top 75%', end: 'bottom 40%',
    onUpdate: (s) => { mapa.dataset.fase = s.progress > 0.66 ? '3' : s.progress > 0.33 ? '2' : '1'; },
    onLeave: () => { mapa.dataset.fase = '3'; },
  });
}

addEventListener('load', () => ScrollTrigger.refresh());
