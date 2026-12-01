/**
 * Idiomas de la web.
 *
 * El español es el idioma principal (todas las páginas). Inglés, italiano y
 * ruso tienen, de momento, su portada traducida; el resto de páginas se
 * traducirán con el gestor de contenidos (campos por idioma).
 *
 * Para añadir un idioma: añadirlo aquí, en astro.config.mjs (i18n.locales),
 * crear src/pages/<código>/index.astro con <PortadaIntl> y sus textos.
 */
import { url } from './url';

export type Idioma = 'es' | 'en' | 'it' | 'ru';

/** Banderas circulares en SVG (sin imágenes externas). */
const B = (id: string, cuerpo: string) =>
  `<svg viewBox="0 0 30 30" aria-hidden="true"><clipPath id="b${id}"><circle cx="15" cy="15" r="15"/></clipPath><g clip-path="url(#b${id})">${cuerpo}</g></svg>`;

export const IDIOMAS: Record<Idioma, { nombre: string; corto: string; og: string; ruta: string; bandera: string }> = {
  es: { nombre: 'Español', corto: 'ES', og: 'es_ES', ruta: '', bandera: B('es', '<rect width="30" height="30" fill="#AA151B"/><rect y="7.5" width="30" height="15" fill="#F1BF00"/>') },
  en: { nombre: 'English', corto: 'EN', og: 'en_GB', ruta: 'en/', bandera: B('en', '<rect width="30" height="30" fill="#012169"/><path d="M0 0l30 30M30 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l30 30M30 0L0 30" stroke="#C8102E" stroke-width="2.4"/><path d="M15 0v30M0 15h30" stroke="#fff" stroke-width="10"/><path d="M15 0v30M0 15h30" stroke="#C8102E" stroke-width="6"/>') },
  it: { nombre: 'Italiano', corto: 'IT', og: 'it_IT', ruta: 'it/', bandera: B('it', '<rect width="10" height="30" fill="#009246"/><rect x="10" width="10" height="30" fill="#fff"/><rect x="20" width="10" height="30" fill="#CE2B37"/>') },
  ru: { nombre: 'Русский', corto: 'RU', og: 'ru_RU', ruta: 'ru/', bandera: B('ru', '<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#0039A6"/><rect y="20" width="30" height="10" fill="#D52B1E"/>') },
};

export const CODIGOS = Object.keys(IDIOMAS) as Idioma[];

/** Portada de cada idioma. */
export const inicio = (c: Idioma) => url(IDIOMAS[c].ruta);

/**
 * Enlace a la versión en otro idioma: si la página indica su equivalente
 * (alternativas), se usa; si no, la portada de ese idioma.
 */
export const enlaceIdioma = (c: Idioma, alternativas: Partial<Record<Idioma, string>> = {}) => alternativas[c] ?? inicio(c);

/**
 * Textos del aviso de idioma, escritos en el idioma del visitante.
 * `nombres[x]` es el nombre del idioma x dicho en ese idioma.
 */
export const AVISO: Record<Idioma, { titulo: string; texto: (pagina: string, propio: string) => string; boton: string; cerrar: string; nombres: Record<Idioma, string> }> = {
  es: {
    titulo: 'Seleccionar idioma preferido',
    texto: (p, n) => `Estás navegando en <b>${p}</b>. ¿Preferirías ver el sitio en <b>${n}</b>?`,
    boton: 'Cambiar a español', cerrar: 'Cerrar',
    nombres: { es: 'español', en: 'inglés', it: 'italiano', ru: 'ruso' },
  },
  en: {
    titulo: 'Select your preferred language',
    texto: (p, n) => `You are browsing in <b>${p}</b>. Would you prefer to see the site in <b>${n}</b>?`,
    boton: 'Switch to English', cerrar: 'Close',
    nombres: { es: 'Spanish', en: 'English', it: 'Italian', ru: 'Russian' },
  },
  it: {
    titulo: 'Seleziona la lingua preferita',
    texto: (p, n) => `Stai navigando in <b>${p}</b>. Preferisci vedere il sito in <b>${n}</b>?`,
    boton: 'Passa all’italiano', cerrar: 'Chiudi',
    nombres: { es: 'spagnolo', en: 'inglese', it: 'italiano', ru: 'russo' },
  },
  ru: {
    titulo: 'Выберите язык',
    texto: (p, n) => `Вы просматриваете сайт на <b>${p}</b> языке. Хотите перейти на <b>${n}</b>?`,
    boton: 'Перейти на русский', cerrar: 'Закрыть',
    nombres: { es: 'испанском', en: 'английском', it: 'итальянском', ru: 'русский' },
  },
};

/** Etiquetas del menú principal en cada idioma (el español es el original). */
export const MENU: Partial<Record<Idioma, Record<string, string>>> = {
  en: { Servicios: 'Services', Tarifas: 'Rates', 'Restauración': 'Restaurants', Tiendas: 'Shops', 'Eventos y noticias': 'Events & news', Contacto: 'Contact' },
  it: { Servicios: 'Servizi', Tarifas: 'Tariffe', 'Restauración': 'Ristoranti', Tiendas: 'Negozi', 'Eventos y noticias': 'Eventi e notizie', Contacto: 'Contatti' },
  ru: { Servicios: 'Услуги', Tarifas: 'Тарифы', 'Restauración': 'Рестораны', Tiendas: 'Магазины', 'Eventos y noticias': 'События и новости', Contacto: 'Контакты' },
};

/** Frases sueltas de la interfaz común (cabecera y layout). */
export const UI: Record<Idioma, { reservar: string; inicio: string; saltar: string }> = {
  es: { reservar: 'Reservar amarre', inicio: 'Inicio', saltar: 'Saltar al contenido' },
  en: { reservar: 'Book a berth', inicio: 'Home', saltar: 'Skip to content' },
  it: { reservar: 'Prenota un ormeggio', inicio: 'Home', saltar: 'Vai al contenuto' },
  ru: { reservar: 'Забронировать место', inicio: 'Главная', saltar: 'Перейти к содержанию' },
};
