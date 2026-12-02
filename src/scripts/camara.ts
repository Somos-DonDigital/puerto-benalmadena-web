/**
 * Reproductor de las cámaras en directo del puerto.
 *
 * Toma el flujo HLS (.m3u8) del proveedor y lo reproduce con nuestro propio
 * <video> (sin iframes). En Safari usa HLS nativo; en el resto, hls.js. Si el
 * flujo no está disponible —por ejemplo, en un dominio que el proveedor no
 * tiene autorizado— muestra la imagen de respaldo en lugar de un visor en
 * negro.
 */
import { site } from '../data/site';
import { url } from '../lib/url';

type Camara = { id: string; nombre: string; stream: string; portada: string };
const CAMARAS = site.camaras as readonly Camara[];
const RESPALDO = url('img/portada/panoramica-noria.jpg');
const ESPERA = 9000;

/** HTML del reproductor (una sola cámara o selector si hay varias). */
export function plantillaCamara(): string {
  const sel =
    CAMARAS.length > 1
      ? `<div class="cam__sel" role="tablist" aria-label="Elegir cámara">${CAMARAS.map(
          (c, i) =>
            `<button type="button" class="cam__op${i === 0 ? ' es-activa' : ''}" role="tab" aria-selected="${i === 0}" data-cam-op="${c.id}">${c.nombre}</button>`,
        ).join('')}</div>`
      : '';
  return `<div class="cam" data-cam>
    <div class="cam__visor">
      <video class="cam__video" data-cam-video playsinline muted autoplay disablepictureinpicture></video>
      <span class="cam__directo" data-cam-directo hidden><span></span>EN DIRECTO</span>
      <div class="cam__caido" data-cam-caido hidden>
        <img data-cam-respaldo src="${RESPALDO}" alt="" />
        <p data-cam-aviso>La cámara no está disponible ahora mismo.</p>
      </div>
      <button type="button" class="cam__fs" data-cam-fs aria-label="Pantalla completa" title="Pantalla completa">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>
      </button>
    </div>
    ${sel}
  </div>`;
}

/** Monta el reproductor dentro de `raiz`. Devuelve una función para detenerlo. */
export function montarCamara(raiz: HTMLElement): () => void {
  const video = raiz.querySelector<HTMLVideoElement>('[data-cam-video]')!;
  const directo = raiz.querySelector<HTMLElement>('[data-cam-directo]')!;
  const caido = raiz.querySelector<HTMLElement>('[data-cam-caido]')!;
  const respaldo = raiz.querySelector<HTMLImageElement>('[data-cam-respaldo]')!;
  const visor = raiz.querySelector<HTMLElement>('.cam__visor')!;

  let hls: { destroy(): void } | null = null;
  let reloj: number | undefined;
  let vivo = true;

  const limpiar = () => {
    window.clearTimeout(reloj);
    if (hls) { hls.destroy(); hls = null; }
    video.removeAttribute('src');
    video.load();
  };

  const caerse = (cam: Camara) => {
    window.clearTimeout(reloj);
    if (hls) { hls.destroy(); hls = null; }
    respaldo.src = cam.portada;
    respaldo.onerror = () => { respaldo.onerror = null; respaldo.src = RESPALDO; };
    directo.hidden = true;
    caido.hidden = false;
    video.hidden = true;
  };

  const arrancar = () => {
    directo.hidden = false;
    caido.hidden = true;
    video.hidden = false;
  };

  const cargar = async (cam: Camara) => {
    limpiar();
    caido.hidden = true;
    video.hidden = false;
    directo.hidden = true;
    video.poster = cam.portada;
    reloj = window.setTimeout(() => caerse(cam), ESPERA);
    video.addEventListener('playing', arrancar, { once: true });

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = cam.stream;
      video.addEventListener('error', () => caerse(cam), { once: true });
      video.play().catch(() => {});
      return;
    }
    try {
      const Hls = (await import('hls.js')).default;
      if (!vivo) return;
      if (!Hls.isSupported()) { caerse(cam); return; }
      const h = new Hls({ liveDurationInfinity: true, lowLatencyMode: false });
      hls = h;
      h.on(Hls.Events.ERROR, (_e, d) => { if (d.fatal) caerse(cam); });
      h.loadSource(cam.stream);
      h.attachMedia(video);
      h.on(Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => {}));
    } catch {
      caerse(cam);
    }
  };

  // Selector de cámara
  raiz.querySelectorAll<HTMLButtonElement>('[data-cam-op]').forEach((b) => {
    b.addEventListener('click', () => {
      raiz.querySelectorAll<HTMLButtonElement>('[data-cam-op]').forEach((o) => {
        const act = o === b;
        o.classList.toggle('es-activa', act);
        o.setAttribute('aria-selected', String(act));
      });
      const cam = CAMARAS.find((c) => c.id === b.dataset.camOp);
      if (cam) cargar(cam);
    });
  });

  // Pantalla completa
  raiz.querySelector<HTMLButtonElement>('[data-cam-fs]')?.addEventListener('click', () => {
    const d = document as Document & { webkitFullscreenElement?: Element };
    const el = visor as HTMLElement & { webkitRequestFullscreen?: () => void };
    const v = video as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (d.fullscreenElement || d.webkitFullscreenElement) { document.exitFullscreen?.(); return; }
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  });

  cargar(CAMARAS[0]);

  return () => { vivo = false; limpiar(); };
}
