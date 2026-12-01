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
 */
import L from 'leaflet';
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

  // Mapa: sin rueda de ratón para no secuestrar el scroll de la página
  const mapa = L.map(lienzo, { scrollWheelZoom: false, zoomControl: false, attributionControl: true });
  mapa.attributionControl.setPrefix(false);
  L.control.zoom({ position: 'bottomright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(mapa);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(mapa);
  lienzo.addEventListener('click', () => mapa.scrollWheelZoom.enable(), { once: true });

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
          <span class="pl-item__foto"><img src="${l.foto}" alt="" loading="lazy" width="266" height="250"></span>
          <span class="pl-item__t">
            <span class="pl-item__cat"><span class="punto" style="background:${l.color}"></span>${numero(l.slug)} · ${esc(l.catNombre)}</span>
            <span class="pl-item__nombre">${esc(l.nombre)}</span>
            <span class="pl-item__dir">${esc(l.direccion)}</span>
          </span>
        </button></li>`).join('')
      : '<li class="pl-vacio">No hay locales que coincidan con tu búsqueda.</li>';
    if (encuadrar && v.length) mapa.fitBounds(L.latLngBounds(v.map((l) => [l.lat, l.lng])), { padding: [48, 48], maxZoom: 18 });
  }

  function seleccionar(slug: string | null) {
    sel = slug;
    marcadores.forEach((m, s) => m.getElement()?.classList.toggle('pin--activo', s === slug));
    lista.querySelectorAll('.pl-item').forEach((b) => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.slug === slug)));
    const l = datos.find((x) => x.slug === slug);
    if (!l) { ficha.hidden = true; raiz.classList.remove('plano--ficha'); return; }
    mapa.flyTo([l.lat, l.lng], Math.max(mapa.getZoom(), 18), { duration: 0.8 });
    ficha.innerHTML = `
      <div class="pl-ficha__foto" style="--img:url('${l.foto}')">
        <img src="${l.foto}" alt="${esc(l.nombre)}" width="266" height="250">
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
    if (matchMedia('(max-width: 900px)').matches) ficha.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  lista.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.pl-item');
    if (b) seleccionar(b.dataset.slug!);
  });
  chips.forEach((c) => c.addEventListener('click', () => { cat = c.dataset.planoChip!; seleccionar(null); pintar(); }));
  buscar?.addEventListener('input', () => { q = norm(buscar.value.trim()); pintar(); });
  ficha.addEventListener('keydown', (e) => { if (e.key === 'Escape') seleccionar(null); });

  pintar();
  // Leaflet necesita recalcular si el contenedor cambia de tamaño
  new ResizeObserver(() => mapa.invalidateSize()).observe(lienzo);
}
