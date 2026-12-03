/**
 * Versión en inglés de las páginas interiores (pliego: «español e inglés como mínimo»).
 * Rutas: cada página en español tiene su equivalente en /en/. Transparencia, empleo y
 * textos legales se publican en español (información pública oficial) con una página
 * de acceso en inglés.
 */
import { url } from './url';
import type { Idioma } from './idiomas';

/** Ruta en español → ruta en inglés. */
const MAPA: Record<string, string> = {
  '': 'en/',
  'servicios/': 'en/services/',
  'tarifas/': 'en/rates/',
  'restauracion/': 'en/restaurants/',
  'tiendas/': 'en/shops/',
  'directorio/': 'en/marina-map/',
  'eventos-y-noticias/': 'en/events/',
  'contacto/': 'en/contact/',
  'camara/': 'en/live-camera/',
  'solicitud-de-puerto-base/': 'en/home-berth/',
  'transparencia/': 'en/transparency/',
};
const INVERSO = Object.fromEntries(Object.entries(MAPA).map(([a, b]) => [b, a]));

/** Ruta inglesa de una ruta española (con ancla opcional); null si no hay versión en inglés. */
export const rutaEn = (es: string): string | null => {
  const [p, ancla] = es.split('#');
  let r: string | null = MAPA[p] ?? null;
  if (!r && p.startsWith('locales/')) r = p.replace('locales/', 'en/businesses/');
  if (!r && /^eventos-y-noticias\/.+/.test(p)) r = p.replace('eventos-y-noticias/', 'en/events/');
  return r ? r + (ancla ? `#${ancla}` : '') : null;
};
/** Ruta española de una ruta inglesa. */
export const rutaEs = (en: string): string => {
  const [p, ancla] = en.split('#');
  let r = INVERSO[p] ?? p;
  if (p.startsWith('en/businesses/')) r = p.replace('en/businesses/', 'locales/');
  else if (/^en\/events\/.+/.test(p)) r = p.replace('en/events/', 'eventos-y-noticias/');
  return r + (ancla ? `#${ancla}` : '');
};

/** Enlace interno en el idioma de la página: en inglés, a la versión inglesa si existe. */
export const enlace = (idioma: Idioma, es: string) => url(idioma === 'en' ? rutaEn(es) ?? es : es);

/** Alternativas de idioma para una pareja de páginas (para Base/Pagina). */
export const pareja = (es: string) => {
  const en = rutaEn(es);
  return en ? { es: url(es), en: url(en) } : {};
};

/** Textos comunes de la interfaz. */
export const T = {
  es: {
    inicio: 'Inicio', llamanos: 'o llámanos al', contactar: 'Contactar', migas: 'Migas de pan',
    verFicha: 'Ver ficha', comoLlegar: 'Cómo llegar', todos: 'Todos', buscar: 'Busca un restaurante, tienda…', buscarSr: 'Buscar un local',
    explorar: 'Toca para explorar el mapa', resultado: 'resultado', resultados: 'resultados', sinResultados: 'No hay locales que coincidan con tu búsqueda.',
    acercar: 'Acercar', alejar: 'Alejar', zoomMac: '⌘ + rueda para hacer zoom', zoomPc: 'Ctrl + rueda para hacer zoom', planoAria: 'Plano del puerto', filtrarCat: 'Filtrar por categoría', capaServicios: 'Servicios del puerto', capaComercios: 'Locales y comercios', ver: 'Ver', ocultar: 'Ocultar',
    cerrar: 'Cerrar',
  },
  en: {
    inicio: 'Home', llamanos: 'or call us on', contactar: 'Contact us', migas: 'Breadcrumb',
    verFicha: 'View details', comoLlegar: 'Directions', todos: 'All', buscar: 'Search for a restaurant, shop…', buscarSr: 'Search for a business',
    explorar: 'Tap to explore the map', resultado: 'result', resultados: 'results', sinResultados: 'No businesses match your search.',
    acercar: 'Zoom in', alejar: 'Zoom out', zoomMac: '⌘ + scroll to zoom', zoomPc: 'Ctrl + scroll to zoom', planoAria: 'Marina map', filtrarCat: 'Filter by category', capaServicios: 'Port services', capaComercios: 'Shops & dining', ver: 'Show', ocultar: 'Hide',
    cerrar: 'Close',
  },
} as const;
export const t = (idioma: Idioma) => (idioma === 'en' ? T.en : T.es);
