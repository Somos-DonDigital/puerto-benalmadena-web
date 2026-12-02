/**
 * Utilidades de rutas y formato.
 */

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/**
 * Convierte una ruta interna relativa («servicios/», «img/x.jpg») en una URL
 * con la base del sitio. Deja intactas las externas (http, mailto, tel, #).
 */
export function url(ruta = ''): string {
  if (/^(https?:|mailto:|tel:|#)/.test(ruta)) return ruta;
  return BASE + ruta.replace(/^\//, '');
}

/** ¿Es un enlace externo? Se abre en pestaña nueva con rel="noopener". */
export const esExterno = (href: string) => /^https?:/.test(href);

/** Fecha larga en español: «26 de enero de 2026». */
export const fechaLarga = (d: Date) =>
  d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });

/** «2026-06» → «junio de 2026». */
export const mesAnio = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
};

/** «2026-09-30» → «30 de septiembre de 2026»; «2026-04» → «abril de 2026». */
export const fechaTexto = (f: string) => (f.length > 7 ? fechaLarga(new Date(f + 'T12:00:00')) : mesAnio(f));
/** Texto de publicación de una convocatoria, con fecha exacta o solo el mes. */
export const publicadaTexto = (f: string) => (f.length > 7 ? `Publicada el ${fechaTexto(f)}` : `Publicada en ${fechaTexto(f)}`);

/** Número con separador de miles español: 88145 → «88.145». */
export const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** Enlace de «Cómo llegar» de Google Maps a unas coordenadas. */
export const comoLlegar = (lat: number, lng: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
