/**
 * Comportamiento común a todas las páginas:
 * cabecera fija al hacer scroll, menú a pantalla completa, acordeones del pie,
 * boletín, aviso de cookies y formularios con acuse.
 */
import { enlazarAcciones, registrarPeticion, swal } from './avisos';

/* Cabecera fija:
 *  - arriba del todo, transparente sobre la imagen;
 *  - al pasar el límite se fija en blanco entrando deslizada desde arriba
 *    y se queda siempre visible (sticky); al volver arriba recupera su sitio. */
function cabecera() {
  const cab = document.querySelector<HTMLElement>('[data-cab]');
  if (!cab) return;
  const limite = () => (window.innerWidth > 900 ? 260 : 160);
  let pendiente = false;
  let saliendo = false;
  const actualizar = () => {
    pendiente = false;
    if (saliendo) return;
    const y = window.scrollY;
    const fija = cab.classList.contains('cab--fija');
    if (!fija && y > limite()) {
      // Se fija escondida sin transición y entra deslizándose
      cab.classList.add('cab--sin-trans', 'cab--fija', 'cab--oculta');
      void cab.offsetHeight;
      cab.classList.remove('cab--sin-trans');
      requestAnimationFrame(() => cab.classList.remove('cab--oculta'));
    } else if (fija && y <= 4) {
      // Salida suave: la barra blanca se desliza hacia arriba y, al terminar,
      // vuelve la cabecera transparente del hero con un fundido (nada de salto)
      saliendo = true;
      cab.classList.add('cab--oculta');
      setTimeout(() => {
        cab.classList.add('cab--sin-trans');
        cab.classList.remove('cab--fija', 'cab--oculta');
        void cab.offsetHeight;
        cab.classList.remove('cab--sin-trans');
        cab.classList.add('cab--aparece');
        setTimeout(() => cab.classList.remove('cab--aparece'), 450);
        saliendo = false;
      }, 420);
    }
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); } }, { passive: true });
  actualizar();
}

/* Menú: diálogo con Esc, foco atrapado y bloqueo de scroll */
function menu() {
  const m = document.getElementById('menu');
  const abrir = document.querySelector<HTMLButtonElement>('[data-menu-abrir]');
  if (!m || !abrir) return;
  const focables = () => [...m.querySelectorAll<HTMLElement>('a, button')];
  const cerrar = () => {
    m.hidden = true;
    document.documentElement.style.overflow = '';
    abrir.setAttribute('aria-expanded', 'false');
    abrir.focus();
  };
  abrir.addEventListener('click', () => {
    m.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    abrir.setAttribute('aria-expanded', 'true');
    focables()[1]?.focus();
  });
  m.querySelector('[data-menu-cerrar]')?.addEventListener('click', cerrar);
  m.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrar();
    if (e.key !== 'Tab') return;
    const f = focables(), primero = f[0], ultimo = f[f.length - 1];
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  });
  m.querySelectorAll('a[href*="#"]').forEach((a) => a.addEventListener('click', cerrar));
}

/* Pie: en móvil las columnas empiezan cerradas (acordeón) */
function acordeonesPie() {
  if (!matchMedia('(max-width: 900px)').matches) return;
  document.querySelectorAll<HTMLDetailsElement>('.pie__col').forEach((d) => (d.open = false));
}

/* Boletín */
function boletin() {
  document.querySelectorAll<HTMLFormElement>('[data-boletin]').forEach((f) =>
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if ((f.elements.namedItem('web') as HTMLInputElement)?.value) return;
      const email = f.elements.namedItem('email') as HTMLInputElement;
      const priv = f.elements.namedItem('privacidad') as HTMLInputElement;
      const en = document.documentElement.lang === 'en';
      if (!email.checkValidity()) return swal.fire({ icon: 'warning', title: en ? 'Check your email' : 'Revisa tu correo', text: en ? 'Enter a valid email address.' : 'Escribe una dirección de correo válida.' });
      if (!priv.checked) return swal.fire({ icon: 'warning', title: en ? 'One more step' : 'Falta un paso', text: en ? 'To subscribe you need to accept the privacy policy.' : 'Para suscribirte tienes que aceptar la política de privacidad.' });
      swal.fire({ icon: 'success', title: en ? 'You’re in!' : '¡Ya estás dentro!', html: en ? 'We will send you an email to confirm your subscription.<p style="margin-top:12px;font-size:13px">Working version: real sign-up will be enabled with the CMS.</p>' : 'Te enviaremos un correo para confirmar la suscripción.<p style="margin-top:12px;font-size:13px">Versión de trabajo: el alta real se activará con el gestor de contenidos.</p>' });
      f.reset();
    }),
  );
}

/* Formularios completos (contacto, puerto base): validación accesible + acuse */
function formularios() {
  document.querySelectorAll<HTMLFormElement>('form[data-peticion]').forEach((f) => {
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      if ((f.elements.namedItem('web') as HTMLInputElement)?.value) return; // antispam
      let primero: HTMLElement | null = null;
      f.querySelectorAll<HTMLInputElement>('[required]').forEach((c) => {
        const ok = c.type === 'checkbox' ? c.checked : c.checkValidity() && c.value.trim() !== '';
        c.setAttribute('aria-invalid', ok ? 'false' : 'true');
        const err = document.getElementById(c.id + '-error');
        if (err) err.hidden = ok;
        if (!ok && !primero) primero = c;
      });
      if (primero) { (primero as HTMLElement).focus(); return; }
      const dato = (n: string) => ((f.elements.namedItem(n) as HTMLInputElement)?.value || '').trim();
      await registrarPeticion({ tipo: dato('motivo') || f.dataset.peticion || 'otras', nombre: dato('nombre') });
      f.reset();
    });
  });
}

/* Aviso de cookies: solo guardamos la elección (técnica). */
function cookies() {
  const KEY = 'puerto-consentimiento';
  const caja = document.getElementById('cookies');
  if (!caja) return;
  let guardado: string | null = null;
  try { guardado = localStorage.getItem(KEY); } catch { /* */ }
  if (!guardado) caja.hidden = false;
  caja.querySelectorAll<HTMLButtonElement>('[data-cookies]').forEach((b) =>
    b.addEventListener('click', () => {
      try { localStorage.setItem(KEY, JSON.stringify({ eleccion: b.dataset.cookies, fecha: new Date().toISOString() })); } catch { /* */ }
      caja.hidden = true;
    }),
  );
  document.querySelectorAll('[data-cookies-abrir]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); caja.hidden = false; }));
}

export function iniciarUI() {
  cabecera();
  menu();
  acordeonesPie();
  boletin();
  formularios();
  cookies();
  enlazarAcciones();
}
