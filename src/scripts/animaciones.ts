/**
 * Animaciones con GSAP + ScrollTrigger. Se declaran en el HTML con atributos:
 *  data-a="hero-img"   imagen del hero (zoom de entrada + parallax)
 *  data-a="linea"      líneas del título (suben desde su máscara .ln)
 *  data-a="aparece"    aparición escalonada al cargar
 *  data-r              aparece al entrar en pantalla
 *  data-a="recorte"    sección que se abre con clip-path al hacer scroll
 *  data-a="cinta"      marquesina infinita (data-dir="-1" para invertir)
 *  data-cuenta="1145"  contador animado
 *  data-a="anillo"     anillo del emblema del pie (gira) y data-a="velas"
 * Se respeta prefers-reduced-motion: sin animaciones, todo visible.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export function iniciarAnimaciones() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const $ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];

  // Entrada del hero
  const heroImg = $('[data-a="hero-img"]');
  if (heroImg.length) {
    gsap.from(heroImg, { scale: 1.14, duration: 2.6, ease: 'power3.out' });
    gsap.to(heroImg, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: heroImg[0].parentElement, start: 'top top', end: 'bottom top', scrub: true } });
  }
  gsap.from($('[data-a="linea"]'), { yPercent: 110, duration: 1.2, stagger: 0.14, ease: 'power4.out', delay: 0.15 });
  gsap.from($('[data-a="aparece"]'), { y: 26, opacity: 0, duration: 1, stagger: 0.1, delay: 0.5, ease: 'power3.out' });

  // Marquesinas infinitas: el contenido va duplicado, se desplaza la mitad
  $('[data-a="cinta"]').forEach((el) => {
    const dir = Number(el.dataset.dir || 1);
    const dur = Number(el.dataset.dur || 34);
    gsap.fromTo(el, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, duration: dur, ease: 'none', repeat: -1 });
  });

  // Contadores
  $('[data-cuenta]').forEach((el) => {
    const n = Number(el.dataset.cuenta), o = { v: 0 };
    gsap.to(o, { v: n, duration: 2.2, ease: 'power3.out', onUpdate: () => (el.textContent = miles(o.v)), scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });

  // Apariciones al hacer scroll
  $('[data-r]').forEach((el) =>
    gsap.from(el, { y: 56, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }),
  );

  // Secciones que se abren con clip-path
  $('[data-a="recorte"]').forEach((el) =>
    gsap.fromTo(el, { clipPath: 'inset(8% 5% 8% 5% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 20%', scrub: true } }),
  );

  // Emblema del pie
  gsap.to('[data-a="anillo"]', { rotation: 360, svgOrigin: '200 200', duration: 38, ease: 'none', repeat: -1 });
  gsap.from('[data-a="velas"] path', { scaleY: 0, transformOrigin: '50% 100%', duration: 1.2, stagger: 0.1, ease: 'power4.out', scrollTrigger: { trigger: '[data-a="marca"]', start: 'top 85%', once: true } });
}
