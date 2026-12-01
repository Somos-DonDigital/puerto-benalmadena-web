/**
 * Versión AVIF de una imagen local (la genera integraciones/avif.mjs al compilar).
 * Para el HTML que se pinta desde JS (plano, galería): <picture> con AVIF y el
 * original como respaldo, y fondos con image-set().
 */
const local = /\/img\/.+\.(jpe?g|png)(\?.*)?$/i;
export const avif = (src: string) => src.replace(/\.(jpe?g|png)(\?.*)?$/i, '.avif');
export const picture = (src: string, img: string) =>
  local.test(src) ? `<picture><source type="image/avif" srcset="${avif(src)}">${img}</picture>` : img;
export const fondo = (src: string) =>
  local.test(src) ? `image-set(url('${avif(src)}') type('image/avif'), url('${src}') type('image/jpeg'))` : `url('${src}')`;
