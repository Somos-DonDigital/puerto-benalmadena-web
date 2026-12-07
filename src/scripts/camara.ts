/**
 * Cámaras en directo del puerto.
 *
 * La señal se sirve con los iframes oficiales de meteo365 (el «servicio de
 * streaming intermedio»): solo la imagen, en 16:9, arranca sola cuando está a
 * la vista y se pausa al salir de pantalla. El selector entre Bocana y Marina
 * lo ponemos nosotros. El proveedor restringe la reproducción a los dominios
 * autorizados del puerto; en otros dominios el propio iframe muestra su aviso.
 */
import { site } from '../data/site';

type Camara = { id: string; nombre: string; embed: string; portada: string };
const CAMARAS = site.camaras as readonly Camara[];

/** HTML del visor (una sola cámara o selector si hay varias). */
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
      <iframe class="cam__if" data-cam-if title="Cámara en directo · meteo365.es" allow="autoplay" loading="lazy" src="${CAMARAS[0].embed}"></iframe>
      <span class="cam__directo"><span></span>EN DIRECTO</span>
    </div>
    ${sel}
    <p class="cam__credito">Cámaras: <a href="https://meteo365.es" target="_blank" rel="noopener">meteo365.es</a></p>
  </div>`;
}

/** Monta el visor dentro de `raiz`. Devuelve una función para detenerlo. */
export function montarCamara(raiz: HTMLElement): () => void {
  const marco = raiz.querySelector<HTMLIFrameElement>('[data-cam-if]')!;

  const mostrar = (cam: Camara) => {
    if (marco.src !== cam.embed) marco.src = cam.embed;
  };

  raiz.querySelectorAll<HTMLButtonElement>('[data-cam-op]').forEach((b) => {
    b.addEventListener('click', () => {
      raiz.querySelectorAll<HTMLButtonElement>('[data-cam-op]').forEach((o) => {
        const act = o === b;
        o.classList.toggle('es-activa', act);
        o.setAttribute('aria-selected', String(act));
      });
      const cam = CAMARAS.find((c) => c.id === b.dataset.camOp);
      if (cam) mostrar(cam);
    });
  });

  // Al cerrar: vaciar el iframe para detener la reproducción.
  return () => {
    marco.src = 'about:blank';
  };
}
