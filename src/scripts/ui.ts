/**
 * Comportamiento común a todas las páginas:
 * cabecera fija al hacer scroll, menú a pantalla completa, acordeones del pie,
 * boletín, aviso de cookies y formularios con acuse.
 */
import { enlazarAcciones, registrarPeticion, swal } from './avisos';

/* Cabecera inteligente:
 *  - arriba del todo, transparente sobre la imagen;
 *  - al bajar se fija en blanco y se esconde para dejar ver el contenido;
 *  - en cuanto se sube un poco, vuelve a aparecer deslizándose. */
function cabecera() {
  const cab = document.querySelector<HTMLElement>('[data-cab]');
  if (!cab) return;
  const limite = () => (window.innerWidth > 900 ? 260 : 160);
  let ultimo = window.scrollY, pendiente = false;

  const actualizar = () => {
    pendiente = false;
    const y = window.scrollY, delta = y - ultimo;
    const fija = cab.classList.contains('cab--fija');
    const menuAbierto = document.documentElement.style.overflow === 'hidden';

    if (!fija && y > limite()) {
      // Entra en modo fijo ya escondida (sin animar la salida) si estamos bajando
      cab.classList.add('cab--sin-trans', 'cab--fija');
      cab.classList.toggle('cab--oculta', delta > 0);
      void cab.offsetHeight;
      cab.classList.remove('cab--sin-trans');
    } else if (fija && y <= 4) {
      cab.classList.remove('cab--fija', 'cab--oculta');
    } else if (fija && !menuAbierto && Math.abs(delta) > 6) {
      cab.classList.toggle('cab--oculta', delta > 0 && y > limite());
    }
    if (Math.abs(delta) > 6) ultimo = y;
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); } }, { passive: true });
  // Al usar el teclado dentro de la cabecera, que no se esconda
  cab.addEventListener('focusin', () => cab.classList.remove('cab--oculta'));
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
      if (!email.checkValidity()) return swal.fire({ icon: 'warning', title: 'Revisa tu correo', text: 'Escribe una dirección de correo válida.' });
      if (!priv.checked) return swal.fire({ icon: 'warning', title: 'Falta un paso', text: 'Para suscribirte tienes que aceptar la política de privacidad.' });
      swal.fire({ icon: 'success', title: '¡Ya estás dentro!', html: 'Te enviaremos un correo para confirmar la suscripción.<p style="margin-top:12px;font-size:13px">Versión de trabajo: el alta real se activará con el gestor de contenidos.</p>' });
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
