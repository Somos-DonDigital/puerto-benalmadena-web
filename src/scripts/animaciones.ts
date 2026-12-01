/**
 * Animaciones con GSAP + ScrollTrigger y desplazamiento suave con Lenis.
 * Se declaran en el HTML con atributos:
 *  data-a="hero-img"   imagen del hero (zoom de entrada + parallax)
 *  data-a="linea"      líneas del título (suben desde su máscara .ln)
 *  data-a="aparece"    aparición escalonada al cargar
 *  data-r              aparece al entrar en pantalla (los hermanos, escalonados)
 *  data-a="recorte"    sección que se abre con clip-path al hacer scroll
 *  data-a="cinta"      marquesina infinita (data-dir="-1" para invertir)
 *  data-cuenta="1145"  contador animado
 *  data-a="anillo"     anillo del emblema del pie (gira) y data-a="velas"
 *  data-a="foto"       la foto se descubre con una cortina y un leve zoom al entrar
 *
 * Sin parpadeos: Base.astro pone la clase .anim en <html> antes de pintar y el
 * CSS deja los elementos en su estado inicial; aquí se animan hasta el final.
 * Si este script no llega a ejecutarse, la clase se retira sola a los 4 s.
 * Se respeta prefers-reduced-motion: sin animaciones, todo visible.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** Curvas comunes: todas las animaciones comparten las mismas para que se sientan de una pieza. */
const SALIDA = 'expo.out';
const ENTRADA_SALIDA = 'expo.inOut';

/** Altura de la cabecera fija + aire, para que los anclas no queden tapados. */
const desfase = () => -((document.querySelector('[data-cab]') as HTMLElement | null)?.offsetHeight ?? 76) - 24;

export function iniciarAnimaciones() {
  const html = document.documentElement;
  (window as unknown as { __anim?: boolean }).__anim = true;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { html.classList.remove('anim'); return; }

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: SALIDA });
  const $ = (s: string, raiz: ParentNode = document) => [...raiz.querySelectorAll<HTMLElement>(s)];

  /* ── Desplazamiento suave ─────────────────────────────────────────── */
  const lenis = new Lenis({
    lerp: 0.085,               // inercia suave pero con respuesta inmediata
    wheelMultiplier: 1,
    smoothWheel: true,         // en táctil se mantiene el scroll nativo del sistema
    anchors: false,            // los anclas los gestionamos abajo (con desfase de cabecera)
    // Listas con scroll propio (p. ej. las del plano): se desplazan ellas y, al llegar
    // al final, sigue la página sin tirones. El mapa ya no corta la rueda.
    allowNestedScroll: true,
    prevent: (n: HTMLElement) => !!n.closest?.('.swal2-container, [data-lenis-prevent], .menu'),
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { lenis?: Lenis }).lenis = lenis;

  const irA = (destino: HTMLElement, inmediato = false) =>
    lenis.scrollTo(destino, { offset: desfase(), duration: inmediato ? 0 : 1.4, immediate: inmediato, easing: (x) => 1 - Math.pow(1 - x, 4) });

  // Enlaces internos (#ancla o /misma-pagina/#ancla)
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a || e.defaultPrevented || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash || url.hash === '#') return;
    const destino = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!destino) return;
    e.preventDefault();
    history.pushState(null, '', url.hash);
    irA(destino);
  });
  // Llegar a una página con #ancla: colocar bien una vez cargada (fuentes e imágenes ya medidas)
  if (location.hash) {
    const destino = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (destino) addEventListener('load', () => requestAnimationFrame(() => irA(destino, true)), { once: true });
  }

  // Bloqueos de scroll: menú a pantalla completa (overflow en <html>) y modales (SweetAlert)
  const revisarBloqueo = () => {
    const bloqueado = html.style.overflow === 'hidden' || document.body.classList.contains('swal2-shown');
    if (bloqueado) lenis.stop(); else lenis.start();
  };
  new MutationObserver(revisarBloqueo).observe(html, { attributes: true, attributeFilter: ['style'] });
  new MutationObserver(revisarBloqueo).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  /* ── Entrada del hero ─────────────────────────────────────────────── */
  const heroImg = $('[data-a="hero-img"]');
  if (heroImg.length) {
    gsap.fromTo(heroImg, { scale: 1.16 }, { scale: 1, duration: 2.4 });
    gsap.to(heroImg, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: heroImg[0].parentElement, start: 'top top', end: 'bottom top', scrub: true } });
  }
  gsap.to($('[data-a="linea"]'), { y: 0, duration: 1.3, stagger: 0.12, delay: 0.1 });
  gsap.to($('[data-a="aparece"]'), { y: 0, opacity: 1, duration: 1.2, stagger: 0.09, delay: 0.45 });

  /* ── Apariciones al hacer scroll ──────────────────────────────────── */
  // Por lotes: lo que entra a la vez aparece escalonado, de izquierda a derecha
  ScrollTrigger.batch('[data-r]', {
    start: 'top 92%',
    once: true,
    onEnter: (lote) => gsap.to(lote, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, overwrite: true }),
  });

  // Fotos que se descubren con cortina
  $('[data-a="foto"]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    tl.to(el, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.3, ease: ENTRADA_SALIDA });
    if (img) tl.fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.8 }, 0);
  });

  // Secciones que se abren con clip-path, ligadas al scroll
  $('[data-a="recorte"]').forEach((el) =>
    gsap.fromTo(el, { clipPath: 'inset(8% 5% 8% 5% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 20%', scrub: 0.6 } }),
  );

  /* ── Contadores ───────────────────────────────────────────────────── */
  $('[data-cuenta]').forEach((el) => {
    const n = Number(el.dataset.cuenta), o = { v: 0 };
    el.textContent = '0';
    gsap.to(o, { v: n, duration: 2.4, ease: 'power3.out', onUpdate: () => (el.textContent = miles(o.v)), scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });

  /* ── Marquesinas: solo se mueven mientras se ven ──────────────────── */
  $('[data-a="cinta"]').forEach((el) => {
    const dir = Number(el.dataset.dir || 1);
    const dur = Number(el.dataset.dur || 34);
    const tw = gsap.fromTo(el, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, duration: dur, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? tw.play() : tw.pause()) });
  });

  /* ── Emblema del pie ──────────────────────────────────────────────── */
  // El anillo gira por CSS (.pie__emblema [data-a="anillo"]), siempre
  if (document.querySelector('[data-a="marca"]')) {
    gsap.from('[data-a="velas"] path', { scaleY: 0, transformOrigin: '50% 100%', duration: 1.4, stagger: 0.1, scrollTrigger: { trigger: '[data-a="marca"]', start: 'top 85%', once: true } });
  }

  /* ── Pie por debajo del contenido: sube más despacio que la página ── */
  const pie = document.querySelector<HTMLElement>('.pie');
  if (pie) gsap.fromTo(pie, { yPercent: -22 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: pie, start: 'top bottom', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });

  /* ── Medidas siempre al día ───────────────────────────────────────── */
  // Las imágenes diferidas y las fuentes cambian la altura de la página:
  // se recalculan los puntos de disparo cuando terminan de cargar.
  let pendiente = 0;
  const recalcular = () => { cancelAnimationFrame(pendiente); pendiente = requestAnimationFrame(() => ScrollTrigger.refresh()); };
  addEventListener('load', recalcular, { once: true });
  document.fonts?.ready.then(recalcular);
  $('img[loading="lazy"]').forEach((img) => { if (!(img as HTMLImageElement).complete) img.addEventListener('load', recalcular, { once: true }); });
  new ResizeObserver(recalcular).observe(document.body);

  html.classList.add('anim-lista');
}
