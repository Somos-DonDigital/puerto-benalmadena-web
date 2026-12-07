/**
 * Ventanas modales (SweetAlert2) con la identidad del puerto.
 *
 * Los formularios todavía no tienen servidor: en la versión de trabajo
 * generan el acuse con número de referencia y lo guardan en el navegador
 * para poder «consultar la petición». Al conectar el CMS, `registrarPeticion`
 * pasa a hacer un POST al endpoint de peticiones (ver README, «Formularios»).
 */
import Swal from 'sweetalert2';
import { TIPOS_PETICION as TIPOS_ES, TIPOS_EN } from '../data/peticiones';
import { plantillaCamara, montarCamara } from './camara';
import { site } from '../data/site';

/** Idioma de la página (las páginas /en/ llevan lang="en"). */
const EN = typeof document !== 'undefined' && document.documentElement.lang === 'en';
const TIPOS_PETICION = EN ? TIPOS_EN : TIPOS_ES;
const L = EN ? {
  ok: 'OK', cancel: 'Cancel', cerrar: 'Close', recibida: 'Request received',
  gracias: (n: string, t: string, d: string, r: string) => `Thank you, ${n}. Your <b>${t.toLowerCase()}</b> request has been sent to <b>${d}</b>.<br>Keep your reference number:<br><span class="swal-ref">${r}</span><p style="margin-top:16px;font-size:13px">Working version: real sending will be enabled when the CMS is connected.</p>`,
  abrir: 'Open a request', tipo: 'Type of request', selecciona: 'Select an option', nombre: 'Full name', email: 'Email', msg: 'Message', adj: 'Attachments (optional)', adjAyuda: 'PDF, JPG or PNG. Maximum 10 MB in total.',
  acepto: (b: string) => `I have read and accept the <a href="${b}politica-de-privacidad/" target="_blank">privacy policy</a> (in Spanish).`, enviar: 'Send request',
  faltan: { tipo: 'the type of request', nombre: 'your name', email: 'a valid email', msg: 'the message', priv: 'to accept the privacy policy', adj: 'attachments under 10 MB' }, falta: 'Missing: ',
  consultar: 'Check my request', ref: 'Reference number', consultarBtn: 'Check', refMal: 'Enter the reference exactly as it appears in your acknowledgement.',
  tramite: 'In progress', recibidaEl: (f: string) => `Received on ${f}.`, noEncontrada: 'Not found', noHay: (r: string, tel: string) => `There is no request with reference <b>${r}</b> on this device. If you need help, call us on <a href="tel:+34952577022"><b>${tel}</b></a>.`,
  reservaT: 'Visitor berth booking', reservaH: (tel: string) => `Benalmádena Marina will offer a fully digital and accessible visitor berth booking system.<br><br><b>Coming soon.</b> In the meantime, request it by phone on <a href="tel:+34952577022"><b>${tel}</b></a> or open a request.`,
  camT: 'Live cameras', mapT: 'Wind &amp; waves map', camH: (b: string) => `<img src="${b}img/portada/panoramica-noria.jpg" alt="Fallback image of the marina basin" style="width:100%;border-radius:18px;margin-bottom:16px">The live signal will be delivered through an intermediate streaming service, over HTTPS, with this fallback image if the camera is unavailable.<p style="margin-top:12px;font-size:13px">The framing and resolution do not allow people or number plates to be identified. <a href="${b}en/live-camera/"><b>More information</b></a></p>`,
  compartir: 'Share', copiar: 'Copy link', copiado: 'Link copied', locale: 'en-GB',
} : {
  ok: 'Entendido', cancel: 'Cancelar', cerrar: 'Cerrar', recibida: 'Petición recibida',
  gracias: (n: string, t: string, d: string, r: string) => `Gracias, ${n}. Tu petición de <b>${t.toLowerCase()}</b> se ha enviado a <b>${d}</b>.<br>Guarda tu número de referencia:<br><span class="swal-ref">${r}</span><p style="margin-top:16px;font-size:13px">Versión de trabajo: el envío real se activará al conectar el gestor de contenidos.</p>`,
  abrir: 'Abrir una petición', tipo: 'Tipo de petición', selecciona: 'Selecciona una opción', nombre: 'Nombre y apellidos', email: 'Correo electrónico', msg: 'Mensaje', adj: 'Adjuntos (opcional)', adjAyuda: 'PDF, JPG o PNG. Máximo 10 MB en total.',
  acepto: (b: string) => `He leído y acepto la <a href="${b}politica-de-privacidad/" target="_blank">política de privacidad</a>.`, enviar: 'Enviar petición',
  faltan: { tipo: 'el tipo de petición', nombre: 'tu nombre', email: 'un correo válido', msg: 'el mensaje', priv: 'aceptar la política de privacidad', adj: 'adjuntos de menos de 10 MB' }, falta: 'Falta ',
  consultar: 'Consultar mi petición', ref: 'Número de referencia', consultarBtn: 'Consultar', refMal: 'Escribe la referencia tal y como aparece en tu acuse.',
  tramite: 'En tramitación', recibidaEl: (f: string) => `Recibida el ${f}.`, noEncontrada: 'No la encontramos', noHay: (r: string, tel: string) => `No hay ninguna petición con la referencia <b>${r}</b> en este dispositivo. Si necesitas ayuda, llámanos al <a href="tel:+34952577022"><b>${tel}</b></a>.`,
  reservaT: 'Reserva de amarres de tránsito', reservaH: (tel: string) => `El Puerto de Benalmádena pone a tu disposición un sistema de reservas de amarres de tránsito totalmente digital y accesible.<br><br><b>Próximamente.</b> Mientras tanto, solicítalo por teléfono al <a href="tel:+34952577022"><b>${tel}</b></a> o abre una petición.`,
  camT: 'Cámaras en directo', mapT: 'Mapa de viento y olas', camH: (b: string) => `<img src="${b}img/portada/panoramica-noria.jpg" alt="Imagen de respaldo de la dársena" style="width:100%;border-radius:18px;margin-bottom:16px">La señal en directo se servirá a través de un servicio de streaming intermedio, con HTTPS y esta imagen de respaldo si la cámara no está disponible.<p style="margin-top:12px;font-size:13px">El encuadre y la resolución no permiten identificar personas ni matrículas. <a href="${b}camara/"><b>Más información</b></a></p>`,
  compartir: 'Compartir', copiar: 'Copiar enlace', copiado: 'Enlace copiado', locale: 'es-ES',
};
/** Textos de interfaz de los modales, para otros scripts (boletín). */
export const TXT_EN = EN;

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const TEL = '952 577 022';

export const swal = Swal.mixin({
  confirmButtonText: L.ok,
  cancelButtonText: L.cancel,
  showCloseButton: true,
  closeButtonAriaLabel: L.cerrar,
  buttonsStyling: true,
});

export { TIPOS_PETICION };

/** Referencia legible: PDB-AAAA-XXXXXX. */
export function nuevaReferencia(): string {
  const azar = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `PDB-${new Date().getFullYear()}-${azar}`;
}

interface Peticion { ref: string; tipo: string; fecha: string; nombre: string }

function guardar(p: Peticion) {
  try {
    const todas = JSON.parse(localStorage.getItem('puerto-peticiones') || '[]');
    todas.push(p);
    localStorage.setItem('puerto-peticiones', JSON.stringify(todas));
  } catch { /* almacenamiento no disponible: no es imprescindible */ }
}

/** Registra la petición y muestra el acuse con la referencia. */
export async function registrarPeticion(datos: { tipo: string; nombre: string }) {
  const ref = nuevaReferencia();
  const tipo = TIPOS_PETICION[datos.tipo] ?? TIPOS_PETICION.otras;
  guardar({ ref, tipo: datos.tipo, nombre: datos.nombre, fecha: new Date().toISOString() });
  await swal.fire({
    icon: 'success',
    title: L.recibida,
    html: L.gracias(escapar(datos.nombre), tipo.texto, tipo.departamento, ref),
  });
  return ref;
}

/** Modal «Abrir una petición» (portada y contacto). */
export async function abrirPeticion(tipo?: string) {
  const opciones = Object.entries(TIPOS_PETICION).map(([v, t]) => `<option value="${v}"${v === tipo ? ' selected' : ''}>${t.texto}</option>`).join('');
  const r = await swal.fire({
    title: L.abrir,
    html: `
      <form id="f-pet" class="form form-pet" novalidate>
        <div class="campo form-pet__tipo"><label for="p-tipo">${L.tipo} <span class="req">*</span></label><select id="p-tipo" required><option value="">${L.selecciona}</option>${opciones}</select></div>
        <div class="campo form-pet__nombre"><label for="p-nombre">${L.nombre} <span class="req">*</span></label><input id="p-nombre" autocomplete="name" required></div>
        <div class="campo form-pet__email"><label for="p-email">${L.email} <span class="req">*</span></label><input id="p-email" type="email" autocomplete="email" required></div>
        <div class="campo form-pet__msg"><label for="p-msg">${L.msg} <span class="req">*</span></label><textarea id="p-msg" required></textarea></div>
        <div class="campo form-pet__adj"><label for="p-adj">${L.adj}</label><input id="p-adj" type="file" multiple accept=".pdf,.jpg,.jpeg,.png"><span class="campo__ayuda">${L.adjAyuda}</span></div>
        <label class="check form-pet__priv"><input id="p-priv" type="checkbox" required><span>${L.acepto(BASE)}</span></label>
        <input class="trampa" id="p-web" tabindex="-1" autocomplete="off" aria-hidden="true">
      </form>`,
    showCancelButton: true,
    confirmButtonText: L.enviar,
    focusConfirm: false,
    width: 'min(1040px, 94vw)',
    customClass: { popup: 'swal-form' },
    preConfirm: () => {
      const v = (id: string) => (document.getElementById(id) as HTMLInputElement);
      if ((v('p-web').value || '').trim()) return false; // antispam
      const faltan: string[] = [];
      if (!v('p-tipo').value) faltan.push(L.faltan.tipo);
      if (!v('p-nombre').value.trim()) faltan.push(L.faltan.nombre);
      if (!/^\S+@\S+\.\S+$/.test(v('p-email').value)) faltan.push(L.faltan.email);
      if (!v('p-msg').value.trim()) faltan.push(L.faltan.msg);
      if (!v('p-priv').checked) faltan.push(L.faltan.priv);
      const files = v('p-adj').files;
      if (files && [...files].reduce((s, f) => s + f.size, 0) > 10 * 1024 * 1024) faltan.push(L.faltan.adj);
      if (faltan.length) { Swal.showValidationMessage(L.falta + faltan.join(', ') + '.'); return false; }
      return { tipo: v('p-tipo').value, nombre: v('p-nombre').value.trim() };
    },
  });
  if (r.isConfirmed && r.value) await registrarPeticion(r.value);
}

/** Modal «Consultar mi petición». */
export async function consultarPeticion() {
  const r = await swal.fire({
    title: L.consultar,
    input: 'text',
    inputLabel: L.ref,
    inputPlaceholder: 'PDB-2026-XXXXXX',
    showCancelButton: true,
    confirmButtonText: L.consultarBtn,
    inputValidator: (v) => (/^PDB-\d{4}-[A-Z0-9]{6}$/i.test(v.trim()) ? null : L.refMal),
  });
  if (!r.isConfirmed) return;
  const ref = String(r.value).trim().toUpperCase();
  let p: Peticion | undefined;
  try { p = JSON.parse(localStorage.getItem('puerto-peticiones') || '[]').find((x: Peticion) => x.ref === ref); } catch { /* */ }
  if (p) {
    const t = TIPOS_PETICION[p.tipo] ?? TIPOS_PETICION.otras;
    await swal.fire({ icon: 'info', title: L.tramite, html: `<span class="swal-ref">${ref}</span><p style="margin-top:16px">${t.texto} · ${t.departamento}<br>${L.recibidaEl(new Date(p.fecha).toLocaleDateString(L.locale))}</p>` });
  } else {
    await swal.fire({ icon: 'question', title: L.noEncontrada, html: L.noHay(ref, TEL) });
  }
}

/** Reserva de amarres de tránsito: «Próximamente» en la web actual. */
export async function reservar() {
  const r = await swal.fire({
    title: L.reservaT,
    html: L.reservaH(TEL),
    showCancelButton: true,
    confirmButtonText: L.abrir,
    cancelButtonText: L.cerrar,
  });
  if (r.isConfirmed) await abrirPeticion();
}

/** Cámaras en directo del puerto: reproductor HLS propio con selector. */
export async function camara() {
  let detener: (() => void) | undefined;
  await swal.fire({
    title: L.camT,
    html: plantillaCamara(),
    width: 900,
    showConfirmButton: false,
    showCloseButton: true,
    customClass: { popup: 'swal-cam' },
    didOpen: (el) => {
      const raiz = el.querySelector<HTMLElement>('[data-cam]');
      if (raiz) detener = montarCamara(raiz);
    },
    willClose: () => detener?.(),
  });
}

/** Mapa interactivo de viento, rachas y olas (iframe de meteo365). */
export async function mapaViento() {
  await swal.fire({
    title: L.mapT,
    html: `<div class="mapa-meteo"><iframe title="${L.mapT} · meteo365.es" allow="autoplay" loading="lazy" src="${site.mapaMeteo}"></iframe></div><p class="cam__credito" style="text-align:left">Datos: <a href="https://meteo365.es" target="_blank" rel="noopener">meteo365.es</a></p>`,
    width: 920,
    showConfirmButton: false,
    showCloseButton: true,
    customClass: { popup: 'swal-mapa' },
  });
}

/** Compartir: API nativa o copia del enlace. */
export async function compartir(titulo: string, enlace = location.href) {
  if (navigator.share) {
    try { await navigator.share({ title: titulo, url: enlace }); return; } catch { return; }
  }
  const e = encodeURIComponent(enlace), t = encodeURIComponent(titulo);
  await swal.fire({
    title: L.compartir,
    html: `<div class="acciones" style="justify-content:center">
      <a class="btn btn--linea btn--s" target="_blank" rel="noopener" href="https://wa.me/?text=${t}%20${e}">WhatsApp</a>
      <a class="btn btn--linea btn--s" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${e}">Facebook</a>
      <a class="btn btn--linea btn--s" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${t}&url=${e}">X</a>
      <a class="btn btn--linea btn--s" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${e}">LinkedIn</a>
      <button class="btn btn--oscuro btn--s" type="button" id="copiar-enlace">${L.copiar}</button></div>`,
    showConfirmButton: false,
    didOpen: () => document.getElementById('copiar-enlace')?.addEventListener('click', async (ev) => {
      await navigator.clipboard?.writeText(enlace);
      (ev.target as HTMLElement).textContent = L.copiado;
    }),
  });
}

function escapar(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/**
 * Enlaza los botones declarativos: <button data-accion="reservar|camara|peticion|consultar|compartir">.
 */
export function enlazarAcciones() {
  document.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-accion]');
    if (!b) return;
    e.preventDefault();
    const a = b.dataset.accion;
    if (a === 'reservar') reservar();
    else if (a === 'camara') camara();
    else if (a === 'mapa') mapaViento();
    else if (a === 'peticion') abrirPeticion(b.dataset.tipo);
    else if (a === 'consultar') consultarPeticion();
    else if (a === 'compartir') compartir(b.dataset.titulo || document.title, b.dataset.url);
  });
}
