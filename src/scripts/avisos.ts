/**
 * Ventanas modales (SweetAlert2) con la identidad del puerto.
 *
 * Los formularios todavía no tienen servidor: en la versión de trabajo
 * generan el acuse con número de referencia y lo guardan en el navegador
 * para poder «consultar la petición». Al conectar el CMS, `registrarPeticion`
 * pasa a hacer un POST al endpoint de peticiones (ver README, «Formularios»).
 */
import Swal from 'sweetalert2';
import { TIPOS_PETICION } from '../data/peticiones';

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const TEL = '952 577 022';

export const swal = Swal.mixin({
  confirmButtonText: 'Entendido',
  cancelButtonText: 'Cancelar',
  showCloseButton: true,
  closeButtonAriaLabel: 'Cerrar',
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
    title: 'Petición recibida',
    html: `Gracias, ${escapar(datos.nombre)}. Tu petición de <b>${tipo.texto.toLowerCase()}</b> se ha enviado a <b>${tipo.departamento}</b>.<br>Guarda tu número de referencia:<br><span class="swal-ref">${ref}</span><p style="margin-top:16px;font-size:13px">Versión de trabajo: el envío real se activará al conectar el gestor de contenidos.</p>`,
  });
  return ref;
}

/** Modal «Abrir una petición» (portada y contacto). */
export async function abrirPeticion() {
  const opciones = Object.entries(TIPOS_PETICION).map(([v, t]) => `<option value="${v}">${t.texto}</option>`).join('');
  const r = await swal.fire({
    title: 'Abrir una petición',
    html: `
      <form id="f-pet" class="form" style="text-align:left;margin-top:8px" novalidate>
        <div class="campo"><label for="p-tipo">Tipo de petición <span class="req">*</span></label><select id="p-tipo" required><option value="">Selecciona una opción</option>${opciones}</select></div>
        <div class="campo"><label for="p-nombre">Nombre y apellidos <span class="req">*</span></label><input id="p-nombre" autocomplete="name" required></div>
        <div class="campo"><label for="p-email">Correo electrónico <span class="req">*</span></label><input id="p-email" type="email" autocomplete="email" required></div>
        <div class="campo"><label for="p-msg">Mensaje <span class="req">*</span></label><textarea id="p-msg" required></textarea></div>
        <div class="campo"><label for="p-adj">Adjuntos (opcional)</label><input id="p-adj" type="file" multiple accept=".pdf,.jpg,.jpeg,.png"><span class="campo__ayuda">PDF, JPG o PNG. Máximo 10 MB en total.</span></div>
        <label class="check"><input id="p-priv" type="checkbox" required><span>He leído y acepto la <a href="${BASE}politica-de-privacidad/" target="_blank">política de privacidad</a>.</span></label>
        <input class="trampa" id="p-web" tabindex="-1" autocomplete="off" aria-hidden="true">
      </form>`,
    showCancelButton: true,
    confirmButtonText: 'Enviar petición',
    focusConfirm: false,
    width: 620,
    preConfirm: () => {
      const v = (id: string) => (document.getElementById(id) as HTMLInputElement);
      if ((v('p-web').value || '').trim()) return false; // antispam
      const faltan: string[] = [];
      if (!v('p-tipo').value) faltan.push('el tipo de petición');
      if (!v('p-nombre').value.trim()) faltan.push('tu nombre');
      if (!/^\S+@\S+\.\S+$/.test(v('p-email').value)) faltan.push('un correo válido');
      if (!v('p-msg').value.trim()) faltan.push('el mensaje');
      if (!v('p-priv').checked) faltan.push('aceptar la política de privacidad');
      const files = v('p-adj').files;
      if (files && [...files].reduce((s, f) => s + f.size, 0) > 10 * 1024 * 1024) faltan.push('adjuntos de menos de 10 MB');
      if (faltan.length) { Swal.showValidationMessage('Falta ' + faltan.join(', ') + '.'); return false; }
      return { tipo: v('p-tipo').value, nombre: v('p-nombre').value.trim() };
    },
  });
  if (r.isConfirmed && r.value) await registrarPeticion(r.value);
}

/** Modal «Consultar mi petición». */
export async function consultarPeticion() {
  const r = await swal.fire({
    title: 'Consultar mi petición',
    input: 'text',
    inputLabel: 'Número de referencia',
    inputPlaceholder: 'PDB-2026-XXXXXX',
    showCancelButton: true,
    confirmButtonText: 'Consultar',
    inputValidator: (v) => (/^PDB-\d{4}-[A-Z0-9]{6}$/i.test(v.trim()) ? null : 'Escribe la referencia tal y como aparece en tu acuse.'),
  });
  if (!r.isConfirmed) return;
  const ref = String(r.value).trim().toUpperCase();
  let p: Peticion | undefined;
  try { p = JSON.parse(localStorage.getItem('puerto-peticiones') || '[]').find((x: Peticion) => x.ref === ref); } catch { /* */ }
  if (p) {
    const t = TIPOS_PETICION[p.tipo] ?? TIPOS_PETICION.otras;
    await swal.fire({ icon: 'info', title: 'En tramitación', html: `<span class="swal-ref">${ref}</span><p style="margin-top:16px">${t.texto} · ${t.departamento}<br>Recibida el ${new Date(p.fecha).toLocaleDateString('es-ES')}.</p>` });
  } else {
    await swal.fire({ icon: 'question', title: 'No la encontramos', html: `No hay ninguna petición con la referencia <b>${ref}</b> en este dispositivo. Si necesitas ayuda, llámanos al <a href="tel:+34952577022"><b>${TEL}</b></a>.` });
  }
}

/** Reserva de amarres de tránsito: «Próximamente» en la web actual. */
export async function reservar() {
  const r = await swal.fire({
    title: 'Reserva de amarres de tránsito',
    html: `El Puerto de Benalmádena pone a tu disposición un sistema de reservas de amarres de tránsito totalmente digital y accesible.<br><br><b>Próximamente.</b> Mientras tanto, solicítalo por teléfono al <a href="tel:+34952577022"><b>${TEL}</b></a> o abre una petición.`,
    showCancelButton: true,
    confirmButtonText: 'Abrir una petición',
    cancelButtonText: 'Cerrar',
  });
  if (r.isConfirmed) await abrirPeticion();
}

/** Cámara de la torre: pendiente del servicio de streaming intermedio (pliego). */
export async function camara() {
  await swal.fire({
    title: 'Cámara de la torre',
    html: `<img src="${BASE}img/portada/panoramica-noria.jpg" alt="Imagen de respaldo de la dársena" style="width:100%;border-radius:18px;margin-bottom:16px">La señal en directo se servirá a través de un servicio de streaming intermedio, con HTTPS y esta imagen de respaldo si la cámara no está disponible.<p style="margin-top:12px;font-size:13px">El encuadre y la resolución no permiten identificar personas ni matrículas. <a href="${BASE}camara/"><b>Más información</b></a></p>`,
    width: 720,
  });
}

/** Compartir: API nativa o copia del enlace. */
export async function compartir(titulo: string, enlace = location.href) {
  if (navigator.share) {
    try { await navigator.share({ title: titulo, url: enlace }); return; } catch { return; }
  }
  const e = encodeURIComponent(enlace), t = encodeURIComponent(titulo);
  await swal.fire({
    title: 'Compartir',
    html: `<div class="acciones" style="justify-content:center">
      <a class="btn btn--linea btn--s" target="_blank" rel="noopener" href="https://wa.me/?text=${t}%20${e}">WhatsApp</a>
      <a class="btn btn--linea btn--s" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${e}">Facebook</a>
      <a class="btn btn--linea btn--s" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${t}&url=${e}">X</a>
      <a class="btn btn--linea btn--s" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${e}">LinkedIn</a>
      <button class="btn btn--oscuro btn--s" type="button" id="copiar-enlace">Copiar enlace</button></div>`,
    showConfirmButton: false,
    didOpen: () => document.getElementById('copiar-enlace')?.addEventListener('click', async (ev) => {
      await navigator.clipboard?.writeText(enlace);
      (ev.target as HTMLElement).textContent = 'Enlace copiado';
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
    else if (a === 'peticion') abrirPeticion();
    else if (a === 'consultar') consultarPeticion();
    else if (a === 'compartir') compartir(b.dataset.titulo || document.title, b.dataset.url);
  });
}
