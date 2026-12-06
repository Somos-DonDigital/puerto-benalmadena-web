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

interface ServicioPlano {
  id: string; nombre: string; grupo: string; grupoNombre: string; color: string;
  icono: string; lat: number; lng: number; llegar: string; foto?: string; descripcion?: string;
}

/** Glifos de los marcadores de servicio: texto corto o SVG (currentColor). */
const GLIFOS: Record<string, string> = {
  P: 'P', T: 'T', B: 'B', S: 'S', cc: 'CC', wc: 'WC', cruz: '+', info: 'i',
  ancla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v13M5 12a7 7 0 0 0 14 0M5 12H3m16 0h2"/></svg>',
  sobre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  ducha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.4 6 10a6 6 0 0 1-12 0c0-3.6 6-10 6-10Z"/></svg>',
  dea: '<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"><path d="M12 20.3S3.6 14.8 3.6 8.9A4.3 4.3 0 0 1 12 6a4.3 4.3 0 0 1 8.4 2.9C20.4 14.8 12 20.3 12 20.3Z M12.7 8l-3 4.5h2.1l-.9 3 3.3-4.4h-2.1z"/></svg>',
  lavanderia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13.5" r="3.6"/><path d="M7 6h.01M10 6h.01"/></svg>',
  estrella: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8Z"/></svg>',
};
const glifo = (k: string) => GLIFOS[k] ?? k;
const flechaSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>';

const esc = (s = '') => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function iniciarPlanos() {
  document.querySelectorAll<HTMLElement>('[data-plano]').forEach(iniciar);
}

function iniciar(raiz: HTMLElement) {
  const datos: LocalPlano[] = JSON.parse(raiz.querySelector('[data-plano-datos]')!.textContent || '[]');
  const tx: Record<string, string> = JSON.parse(raiz.dataset.textos || '{}');
  const lienzo = raiz.querySelector<HTMLElement>('[data-plano-mapa]')!;
  const lista = raiz.querySelector<HTMLElement>('[data-plano-lista]')!;
  const ficha = raiz.querySelector<HTMLElement>('[data-plano-ficha]')!;
  const buscar = raiz.querySelector<HTMLInputElement>('[data-plano-buscar]');
  const chips = [...raiz.querySelectorAll<HTMLButtonElement>('[data-plano-chip]')];
  const contador = raiz.querySelector<HTMLElement>('[data-plano-contador]');

  const servicios: ServicioPlano[] = JSON.parse(raiz.querySelector('[data-plano-servicios]')?.textContent || '[]');
  const base = raiz.dataset.capa === 'servicios' ? 'servicios' : 'comercios';
  const chipsCaja = raiz.querySelector<HTMLElement>('[data-plano-chips]');
  const chipsServ = [...raiz.querySelectorAll<HTMLButtonElement>('[data-plano-chip-serv]')];
  const chipsServCaja = raiz.querySelector<HTMLElement>('[data-plano-chips-serv]');
  const btnCapa = raiz.querySelector<HTMLButtonElement>('[data-plano-capa]');

  let cat = new URLSearchParams(location.search).get('c') || raiz.dataset.cat || 'todos';
  let grupoSel = 'todos';
  let q = '';
  let sel: string | null = null;
  let servSel: string | null = null;
  let comActivo = base === 'comercios';
  let servActivo = base === 'servicios';
  const movil = matchMedia('(max-width: 1000px)');

  // Mapa: sin rueda de ratón (ni arrastre en móvil) para no secuestrar el scroll de la página
  const mapa = L.map(lienzo, { scrollWheelZoom: false, zoomControl: false, attributionControl: true, dragging: !movil.matches, tap: false, fadeAnimation: !movil.matches, preferCanvas: true } as L.MapOptions);
  mapa.attributionControl.setPrefix(false);
  L.control.zoom({ position: 'bottomright', zoomInTitle: tx.acercar ?? 'Acercar', zoomOutTitle: tx.alejar ?? 'Alejar' }).addTo(mapa);
  // Teselas de OpenStreetMap (sin clave); el gris se aplica a la capa por CSS.
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    updateWhenIdle: false,
    keepBuffer: 4,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(mapa);
  // La rueda siempre desplaza la página. Zoom con Ctrl/⌘ + rueda (como Google Maps)
  // o con los botones +/−; la etiqueta de la esquina se resalta al pasar la rueda.
  const aviso = raiz.querySelector<HTMLElement>('[data-plano-aviso]');
  if (aviso) aviso.textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? tx.zoomMac : tx.zoomPc;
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

  // Marcadores de la capa de servicios
  const servMarcadores = new Map<string, L.Marker>();
  servicios.forEach((s) => {
    const icono = L.divIcon({
      className: 'pin-serv',
      html: `<span class="pin-serv__p" style="--c:${s.color}">${glifo(s.icono)}</span>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });
    const m = L.marker([s.lat, s.lng], { icon: icono, title: s.nombre, alt: s.nombre, keyboard: true, riseOnHover: true });
    m.bindTooltip(s.nombre, { direction: 'top', offset: [0, -15], className: 'pin__tip' });
    m.on('click', () => seleccionarServicio(s.id));
    servMarcadores.set(s.id, m);
  });

  const visibles = () =>
    comActivo
      ? datos.filter((l) => (cat === 'todos' || l.categoria === cat) && (!q || norm(`${l.nombre} ${l.catNombre} ${l.descripcion}`).includes(q)))
      : [];
  const serviciosVisibles = () =>
    servActivo
      ? servicios.filter((s) => (grupoSel === 'todos' || s.grupo === grupoSel) && (!q || norm(`${s.nombre} ${s.grupoNombre}`).includes(q)))
      : [];

  function filaServicio(s: ServicioPlano) {
    const medio = s.foto
      ? `<span class="srv-item__foto" style="--img:${fondoAvif(s.foto)}">${picture(s.foto, `<img src="${s.foto}" alt="" loading="lazy">`)}<span class="srv-item__foto-ins" style="--c:${s.color}">${glifo(s.icono)}</span></span>`
      : `<span class="srv-item__ic" style="--c:${s.color}">${glifo(s.icono)}</span>`;
    return `<li><div class="srv-item" data-serv="${s.id}" role="button" tabindex="0" aria-pressed="${servSel === s.id}">
      ${medio}
      <span class="srv-item__t"><span class="srv-item__g">${esc(s.grupoNombre)}</span><span class="srv-item__n">${esc(s.nombre)}</span></span>
      <a class="srv-item__ir" href="${s.llegar}" target="_blank" rel="noopener" data-parar>${tx.comoLlegar} ${flechaSvg}</a>
    </div></li>`;
  }

  function pintar(encuadrar = true) {
    const v = visibles();
    const sv = serviciosVisibles();
    const ids = new Set(v.map((l) => l.slug));
    const sIds = new Set(sv.map((s) => s.id));
    marcadores.forEach((m, slug) => (ids.has(slug) ? m.addTo(mapa) : m.remove()));
    servMarcadores.forEach((m, id) => (sIds.has(id) ? m.addTo(mapa) : m.remove()));
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.planoChip === cat)));
    chipsCaja?.classList.toggle('es-oculto', !comActivo);
    chipsServ.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.planoChipServ === grupoSel)));
    chipsServCaja?.classList.toggle('es-oculto', !servActivo);
    if (btnCapa) {
      const otra = base === 'servicios';   // true → el botón controla los comercios
      const activa = otra ? comActivo : servActivo;
      const nombre = otra ? tx.capaComercios : tx.capaServicios;
      btnCapa.textContent = `${activa ? tx.ocultar : tx.ver} ${nombre}`;
      btnCapa.setAttribute('aria-pressed', String(activa));
    }
    const total = v.length + sv.length;
    if (contador) contador.textContent = `${total} ${total === 1 ? tx.resultado : tx.resultados}`;
    const htmlCom = v.map((l) => `
        <li><button type="button" class="pl-item" data-slug="${l.slug}" aria-pressed="${sel === l.slug}">
          <span class="pl-item__foto" style="--img:${fondoAvif(l.foto)}">${picture(l.foto, `<img src="${l.foto}" alt="" loading="lazy">`)}</span>
          <span class="pl-item__t">
            <span class="pl-item__cat"><span class="punto" style="background:${l.color}"></span>${numero(l.slug)} · ${esc(l.catNombre)}</span>
            <span class="pl-item__nombre">${esc(l.nombre)}</span>
            <span class="pl-item__dir">${esc(l.direccion)}</span>
          </span>
        </button></li>`).join('');
    const htmlSrv = sv.map(filaServicio).join('');
    // Cuando conviven las dos capas, se separan con un título por bloque.
    const mixto = comActivo && servActivo;
    lista.innerHTML = total
      ? (servActivo ? (mixto ? `<li class="plano__grupo-tit">${tx.capaServicios}</li>` : '') + htmlSrv : '') +
        (comActivo ? (mixto ? `<li class="plano__grupo-tit">${tx.capaComercios}</li>` : '') + htmlCom : '')
      : `<li class="pl-vacio">${tx.sinResultados}</li>`;
    const pts = [...v.map((l) => [l.lat, l.lng] as [number, number]), ...sv.map((s) => [s.lat, s.lng] as [number, number])];
    if (encuadrar && pts.length) mapa.fitBounds(L.latLngBounds(pts), { padding: movil.matches ? [20, 20] : [48, 48], maxZoom: 18 });
  }

  function seleccionarServicio(id: string | null) {
    servSel = id;
    // Limpia la selección de comercio sin cerrar la ficha (la vamos a reutilizar)
    sel = null;
    marcadores.forEach((m) => m.getElement()?.classList.remove('pin--activo'));
    lista.querySelectorAll('.pl-item').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    servMarcadores.forEach((m, s) => m.getElement()?.classList.toggle('pin-serv--activo', s === id));
    lista.querySelectorAll('.srv-item').forEach((b) => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.serv === id)));
    const s = servicios.find((x) => x.id === id);
    if (!s) { ficha.hidden = true; raiz.classList.remove('plano--ficha'); cerrarHoja(); return; }
    mapa.flyTo([s.lat, s.lng], Math.max(mapa.getZoom(), 18), { duration: 0.8 });
    const cab = s.foto
      ? `<div class="pl-ficha__foto" style="--img:${fondoAvif(s.foto)}">${picture(s.foto, `<img src="${s.foto}" alt="${esc(s.nombre)}">`)}<button type="button" class="pl-ficha__cerrar" data-cerrar aria-label="${tx.cerrar}">×</button></div>`
      : `<div class="pl-ficha__foto pl-ficha__foto--icono" style="background:${s.color}">${glifo(s.icono)}<button type="button" class="pl-ficha__cerrar" data-cerrar aria-label="${tx.cerrar}">×</button></div>`;
    ficha.innerHTML = `
      <span class="pl-ficha__asa" aria-hidden="true"></span>
      ${cab}
      <div class="pl-ficha__cuerpo">
        <span class="eb" style="color:${s.color}">${esc(s.grupoNombre)}</span>
        <h3 class="h3">${esc(s.nombre)}</h3>
        ${s.descripcion ? `<p>${esc(s.descripcion)}</p>` : ''}
        <div class="acciones">
          <a class="btn btn--linea btn--s" href="${s.llegar}" target="_blank" rel="noopener">${tx.comoLlegar}</a>
        </div>
      </div>`;
    ficha.hidden = false;
    raiz.classList.add('plano--ficha');
    ficha.querySelector<HTMLButtonElement>('[data-cerrar]')!.addEventListener('click', () => seleccionarServicio(null));
    if (movil.matches) {
      document.documentElement.style.overflow = 'hidden';
      if (fondo) fondo.hidden = false;
      ficha.scrollTop = 0;
    }
    lista.querySelector(`.srv-item[data-serv="${id}"]`)?.parentElement?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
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
    if (slug) { servSel = null; servMarcadores.forEach((m) => m.getElement()?.classList.remove('pin-serv--activo')); }
    marcadores.forEach((m, s) => m.getElement()?.classList.toggle('pin--activo', s === slug));
    lista.querySelectorAll('.pl-item').forEach((b) => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.slug === slug)));
    const l = datos.find((x) => x.slug === slug);
    if (!l) { ficha.hidden = true; raiz.classList.remove('plano--ficha'); cerrarHoja(); return; }
    mapa.flyTo([l.lat, l.lng], Math.max(mapa.getZoom(), 18), { duration: 0.8 });
    ficha.innerHTML = `
      <span class="pl-ficha__asa" aria-hidden="true"></span>
      <div class="pl-ficha__foto" style="--img:${fondoAvif(l.foto)}">
        ${picture(l.foto, `<img src="${l.foto}" alt="${esc(l.nombre)}">`)}
        <button type="button" class="pl-ficha__cerrar" data-cerrar aria-label="${tx.cerrar}">×</button>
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
          <a class="btn btn--oscuro btn--s" href="${l.ficha}">${tx.verFicha}</a>
          <a class="btn btn--linea btn--s" href="${l.llegar}" target="_blank" rel="noopener">${tx.comoLlegar}</a>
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
    if ((e.target as HTMLElement).closest('[data-parar]')) return; // «Cómo llegar»: abre el enlace
    const b = (e.target as HTMLElement).closest<HTMLElement>('.pl-item');
    if (b) { seleccionar(b.dataset.slug!); return; }
    const s = (e.target as HTMLElement).closest<HTMLElement>('.srv-item');
    if (s) seleccionarServicio(s.dataset.serv!);
  });
  lista.addEventListener('keydown', (e) => {
    const s = (e.target as HTMLElement).closest<HTMLElement>('.srv-item');
    if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); seleccionarServicio(s.dataset.serv!); }
  });
  chips.forEach((c) => c.addEventListener('click', () => { cat = c.dataset.planoChip!; seleccionar(null); pintar(); }));
  chipsServ.forEach((c) => c.addEventListener('click', () => { grupoSel = c.dataset.planoChipServ!; seleccionarServicio(null); pintar(); }));
  btnCapa?.addEventListener('click', () => {
    if (base === 'servicios') comActivo = !comActivo; else servActivo = !servActivo;
    seleccionar(null);
    servSel = null;
    servMarcadores.forEach((m) => m.getElement()?.classList.remove('pin-serv--activo'));
    pintar();
  });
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
