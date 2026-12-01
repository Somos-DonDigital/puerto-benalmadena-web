/**
 * Plano interactivo de establecimientos (Leaflet + teselas de OpenStreetMap en
 * escala de grises). En producción se puede cambiar a un proveedor con clave
 * (MapTiler, Stadia…) cambiando solo la URL de `tileLayer`.
 *
 * Marcado esperado (lo genera src/components/Plano.astro):
 *  [data-plano]                contenedor, con data-cat inicial opcional
 *    script[type=application/json][data-plano-datos]   locales
 *    [data-plano-mapa]         lienzo del mapa
 *    [data-plano-chip=cat]     filtros (aria-pressed)
 *    [data-plano-buscar]       input de búsqueda
 *    [data-plano-lista]        lista lateral (se rellena aquí)
 *    [data-plano-ficha]        ficha del local seleccionado
 *
 * Las fotos de los locales se muestran completas (object-fit: contain), sin recortes.
 *
 * En móvil (≤ 1000 px) cambia la forma de uso, pensada para el pulgar:
 *  - el mapa no se arrastra hasta tocarlo («Toca para explorar»), así no
 *    atrapa el scroll de la página;
 *  - los locales son tarjetas que se deslizan en horizontal; la tarjeta
 *    centrada resalta su chincheta y el mapa la sigue;
 *  - al tocar una tarjeta o una chincheta, la ficha sube como hoja inferior.
 */
import L from 'leaflet';
import { fondo as fondoAvif, picture } from '../lib/avif';
import 'leaflet/dist/leaflet.css';

interface LocalPlano {
  slug: string; nombre: string; categoria: string; catNombre: string; color: string;
  descripcion: string; direccion: string; telefono?: string; web?: string;
  lat: number; lng: number; foto: string; ficha: string; llegar: string;
}

const esc = (s = '') => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function iniciarPlanos() {
  document.querySelectorAll<HTMLElement>('[data-plano]').forEach(iniciar);
}

function iniciar(raiz: HTMLElement) {
  const datos: LocalPlano[] = JSON.parse(raiz.querySelector('[data-plano-datos]')!.textContent || '[]');
  const lienzo = raiz.querySelector<HTMLElement>('[data-plano-mapa]')!;
  const lista = raiz.querySelector<HTMLElement>('[data-plano-lista]')!;
  const ficha = raiz.querySelector<HTMLElement>('[data-plano-ficha]')!;
  const buscar = raiz.querySelector<HTMLInputElement>('[data-plano-buscar]');
  const chips = [...raiz.querySelectorAll<HTMLButtonElement>('[data-plano-chip]')];
  const contador = raiz.querySelector<HTMLElement>('[data-plano-contador]');

  let cat = new URLSearchParams(location.search).get('c') || raiz.dataset.cat || 'todos';
  let q = '';
  let sel: string | null = null;
  const movil = matchMedia('(max-width: 1000px)');

  // Mapa: sin rueda de ratón (ni arrastre en móvil) para no secuestrar el scroll de la página
  const mapa = L.map(lienzo, { scrollWheelZoom: false, zoomControl: false, attributionControl: true, dragging: !movil.matches, tap: false } as L.MapOptions);
  mapa.attributionControl.setPrefix(false);
  L.control.zoom({ position: 'bottomright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(mapa);
  // Teselas de CARTO (CDN rápido, ya en gris claro y con versión retina): sin filtros CSS,
  // que en móvil ralentizaban el pintado. Datos © OpenStreetMap.
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 20,
    subdomains: 'abcd',
    detectRetina: false,
    updateWhenIdle: false,
    keepBuffer: 4,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · © <a href="https://carto.com/attributions">CARTO</a>',
  }).addTo(mapa);
  // La rueda siempre desplaza la página. Zoom con Ctrl/⌘ + rueda (como Google Maps)
  // o con los botones +/−; la etiqueta de la esquina se resalta al pasar la rueda.
  const aviso = raiz.querySelector<HTMLElement>('[data-plano-aviso]');
  if (aviso) aviso.textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ + rueda para hacer zoom' : 'Ctrl + rueda para hacer zoom';
  let tAviso = 0, acumulado = 0, tZoom = 0;
  lienzo.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      e.stopPropagation();
      acumulado += e.deltaY;
      clearTimeout(tZoom);
      tZoom = window.setTimeout(() => {
        const paso = acumulado < 0 ? 1 : -1;
        acumulado = 0;
        mapa.setZoomAround(mapa.mouseEventToContainerPoint(e), mapa.getZoom() + paso);
      }, 40);
      aviso?.classList.remove('ver');
      return;
    }
    if (movil.matches || !aviso || Math.abs(e.deltaY) < 4) return;
    aviso.classList.add('ver');
    clearTimeout(tAviso);
    tAviso = window.setTimeout(() => aviso.classList.remove('ver'), 1200);
  }, { passive: false });

  // Móvil: capa «Toca para explorar» que activa el arrastre del mapa
  const activar = raiz.querySelector<HTMLButtonElement>('[data-plano-activar]');
  activar?.addEventListener('click', () => {
    mapa.dragging.enable();
    activar.hidden = true;
  });

  // Marcadores numerados con el color de su categoría
  const marcadores = new Map<string, L.Marker>();
  datos.forEach((l, i) => {
    const icono = L.divIcon({
      className: 'pin',
      html: `<span class="pin__punto" style="--c:${l.color}">${i + 1}</span>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
    });
    const m = L.marker([l.lat, l.lng], { icon: icono, title: l.nombre, alt: l.nombre, keyboard: true, riseOnHover: true });
    m.bindTooltip(l.nombre, { direction: 'top', offset: [0, -18], className: 'pin__tip' });
    m.on('click', () => seleccionar(l.slug));
    marcadores.set(l.slug, m);
  });
  const numero = (slug: string) => datos.findIndex((l) => l.slug === slug) + 1;

  const visibles = () =>
    datos.filter((l) => (cat === 'todos' || l.categoria === cat) && (!q || norm(`${l.nombre} ${l.catNombre} ${l.descripcion}`).includes(q)));

  function pintar(encuadrar = true) {
    const v = visibles();
    const ids = new Set(v.map((l) => l.slug));
    marcadores.forEach((m, slug) => (ids.has(slug) ? m.addTo(mapa) : m.remove()));
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.planoChip === cat)));
    if (contador) contador.textContent = `${v.length} ${v.length === 1 ? 'resultado' : 'resultados'}`;
    lista.innerHTML = v.length
      ? v.map((l) => `
        <li><button type="button" class="pl-item" data-slug="${l.slug}" aria-pressed="${sel === l.slug}">
          <span class="pl-item__foto" style="--img:${fondoAvif(l.foto)}">${picture(l.foto, `<img src="${l.foto}" alt="" loading="lazy">`)}</span>
          <span class="pl-item__t">
            <span class="pl-item__cat"><span class="punto" style="background:${l.color}"></span>${numero(l.slug)} · ${esc(l.catNombre)}</span>
            <span class="pl-item__nombre">${esc(l.nombre)}</span>
            <span class="pl-item__dir">${esc(l.direccion)}</span>
          </span>
        </button></li>`).join('')
      : '<li class="pl-vacio">No hay locales que coincidan con tu búsqueda.</li>';
    if (encuadrar && v.length) mapa.fitBounds(L.latLngBounds(v.map((l) => [l.lat, l.lng])), { padding: movil.matches ? [20, 20] : [48, 48], maxZoom: 18 });
  }

  /** Resalta una chincheta y centra el mapa en ella, sin abrir la ficha (carrusel móvil). */
  function resaltar(slug: string) {
    marcadores.forEach((m, s) => m.getElement()?.classList.toggle('pin--activo', s === slug));
    const l = datos.find((x) => x.slug === slug);
    if (l) mapa.panTo([l.lat, l.lng], { animate: true, duration: 0.5 });
  }

  /** Lleva la tarjeta de un local al centro del carrusel móvil. */
  function centrarTarjeta(slug: string) {
    const b = lista.querySelector<HTMLElement>(`.pl-item[data-slug="${slug}"]`);
    b?.parentElement?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  const fondo = raiz.querySelector<HTMLElement>('[data-plano-fondo]');
  const cerrarHoja = () => { document.documentElement.style.overflow = ''; if (fondo) fondo.hidden = true; };

  function seleccionar(slug: string | null) {
    sel = slug;
    marcadores.forEach((m, s) => m.getElement()?.classList.toggle('pin--activo', s === slug));
    lista.querySelectorAll('.pl-item').forEach((b) => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.slug === slug)));
    const l = datos.find((x) => x.slug === slug);
    if (!l) { ficha.hidden = true; raiz.classList.remove('plano--ficha'); cerrarHoja(); return; }
    mapa.flyTo([l.lat, l.lng], Math.max(mapa.getZoom(), 18), { duration: 0.8 });
    ficha.innerHTML = `
      <span class="pl-ficha__asa" aria-hidden="true"></span>
      <div class="pl-ficha__foto" style="--img:${fondoAvif(l.foto)}">
        ${picture(l.foto, `<img src="${l.foto}" alt="${esc(l.nombre)}">`)}
        <button type="button" class="pl-ficha__cerrar" data-cerrar aria-label="Cerrar ficha">×</button>
      </div>
      <div class="pl-ficha__cuerpo">
        <span class="eb" style="color:${l.color === '#1D1D1F' ? 'var(--tinta)' : l.color}">${esc(l.catNombre)}</span>
        <h3 class="h3">${esc(l.nombre)}</h3>
        <p>${esc(l.descripcion)}</p>
        <ul class="pl-ficha__datos">
          <li>${esc(l.direccion)}</li>
          ${l.telefono ? `<li><a href="tel:+34${l.telefono.replace(/\s/g, '')}"><b>${esc(l.telefono)}</b></a></li>` : ''}
          ${l.web ? `<li><a class="pl-web" href="https://${l.web}" target="_blank" rel="noopener">${esc(l.web)}</a></li>` : ''}
        </ul>
        <div class="acciones">
          <a class="btn btn--oscuro btn--s" href="${l.ficha}">Ver ficha</a>
          <a class="btn btn--linea btn--s" href="${l.llegar}" target="_blank" rel="noopener">Cómo llegar</a>
        </div>
      </div>`;
    ficha.hidden = false;
    raiz.classList.add('plano--ficha');
    ficha.querySelector<HTMLButtonElement>('[data-cerrar]')!.addEventListener('click', () => seleccionar(null));
    if (movil.matches) {
      // Hoja inferior: bloquea el scroll de la página y muestra el fondo oscuro
      document.documentElement.style.overflow = 'hidden';
      if (fondo) fondo.hidden = false;
      ficha.scrollTop = 0;
      centrarTarjeta(l.slug);
      ficha.querySelector<HTMLButtonElement>('[data-cerrar]')!.focus({ preventScroll: true });
    }
  }

  lista.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.pl-item');
    if (b) seleccionar(b.dataset.slug!);
  });
  chips.forEach((c) => c.addEventListener('click', () => { cat = c.dataset.planoChip!; seleccionar(null); pintar(); }));
  buscar?.addEventListener('input', () => { q = norm(buscar.value.trim()); pintar(); });
  ficha.addEventListener('keydown', (e) => { if (e.key === 'Escape') seleccionar(null); });
  fondo?.addEventListener('click', () => seleccionar(null));

  // Carrusel móvil: la tarjeta que queda en el centro resalta su chincheta
  let t: number | undefined;
  lista.addEventListener('scroll', () => {
    if (!movil.matches) return;
    clearTimeout(t);
    t = window.setTimeout(() => {
      const centro = lista.getBoundingClientRect().left + lista.clientWidth / 2;
      let mejor: HTMLElement | null = null, d = Infinity;
      lista.querySelectorAll<HTMLElement>('.pl-item').forEach((b) => {
        const r = b.getBoundingClientRect(); const dd = Math.abs(r.left + r.width / 2 - centro);
        if (dd < d) { d = dd; mejor = b; }
      });
      if (mejor) resaltar((mejor as HTMLElement).dataset.slug!);
    }, 120);
  }, { passive: true });

  pintar();
  // Leaflet necesita recalcular si el contenedor cambia de tamaño
  new ResizeObserver(() => mapa.invalidateSize()).observe(lienzo);
}
