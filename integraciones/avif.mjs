/**
 * Integración AVIF (se ejecuta al terminar `astro build`):
 *  1. Convierte cada JPG/PNG de dist/img a AVIF: `foto.avif` (máx. 1920 px de ancho)
 *     y variantes `foto-640.avif` y `foto-1280.avif` cuando la original es más ancha.
 *  2. Reescribe el HTML generado: cada <img> local pasa a <picture> con un <source>
 *     AVIF (srcset por anchos) y el JPG/PNG original como respaldo; los fondos
 *     `--img:url(...)` pasan a image-set() con AVIF primero.
 * Los originales se conservan para navegadores antiguos y para og:image.
 * Caché: cada AVIF generado se copia también a public/img (se versiona en git),
 * así las compilaciones siguientes solo convierten las fotos nuevas.
 */
import { readdir, readFile, writeFile, stat, access } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ANCHOS = [640, 1280];
const MAX = 1920;

async function* recorrer(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* recorrer(p);
    else yield p;
  }
}

export default function avif() {
  return {
    name: 'puerto-avif',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        const publico = fileURLToPath(new URL('../public/', import.meta.url));
        const base = (process.env.BASE_PATH ?? '/puerto-benalmadena-web').replace(/\/$/, '');
        /** ruta pública sin extensión → anchos AVIF disponibles */
        const mapa = new Map();
        let antes = 0, despues = 0, n = 0;

        // 1 · Conversión
        const imgDir = join(raiz, 'img');
        const trabajos = [];
        for await (const f of recorrer(imgDir)) {
          if (!/\.(jpe?g|png)$/i.test(f)) continue;
          trabajos.push(f);
        }
        const convertir = async (f) => {
          const sin = f.replace(/\.(jpe?g|png)$/i, '');
          const meta = await sharp(f).metadata();
          const ancho = meta.width ?? MAX;
          const anchos = [];
          const salida = async (w, destino) => {
            const enPublic = join(publico, relative(raiz, destino));
            const existe = await access(destino).then(() => true, () => false);
            if (existe) return (await stat(destino)).size; // ya convertida (si cambias la foto, borra sus .avif)
            const buf = await sharp(f).rotate().resize({ width: Math.min(w, ancho), withoutEnlargement: true }).avif({ quality: 55, effort: 4 }).toBuffer();
            await writeFile(destino, buf);
            await writeFile(enPublic, buf).catch(() => {});
            return buf.length;
          };
          for (const w of ANCHOS) if (ancho > w * 1.15) { await salida(w, `${sin}-${w}.avif`); anchos.push(w); }
          const tam = await salida(MAX, `${sin}.avif`);
          anchos.push(Math.min(ancho, MAX));
          antes += (await stat(f)).size; despues += tam; n++;
          const pub = `${base}/${relative(raiz, sin).split(sep).join('/')}`;
          mapa.set(pub, anchos);
        };
        // en paralelo, de 6 en 6
        for (let i = 0; i < trabajos.length; i += 6) await Promise.all(trabajos.slice(i, i + 6).map(convertir));

        // 2 · Reescritura del HTML
        const srcset = (pub) => {
          const anchos = mapa.get(pub);
          return anchos.map((w, i) => `${pub}${i === anchos.length - 1 ? '' : `-${w}`}.avif ${w}w`).join(', ');
        };
        const clave = (src) => {
          const m = src.match(/^([^?#]+)\.(jpe?g|png)(?:[?#].*)?$/i);
          return m && mapa.has(m[1]) ? m[1] : null;
        };
        let paginas = 0;
        for await (const f of recorrer(raiz)) {
          if (!f.endsWith('.html')) continue;
          let html = await readFile(f, 'utf8');
          const original = html;
          html = html.replace(/<img\b[^>]*>/gi, (tag) => {
            const src = tag.match(/\ssrc=["']([^"']+)["']/i)?.[1];
            const k = src && clave(src);
            if (!k) return tag;
            const sizes = tag.match(/\ssizes=["']([^"']+)["']/i)?.[1] ?? '100vw';
            return `<picture><source type="image/avif" srcset="${srcset(k)}" sizes="${sizes}">${tag}</picture>`;
          });
          // Fondos desenfocados: --img:url('…') → image-set con AVIF ligero primero
          html = html.replace(/--img:\s*url\((?:'|&#39;|&quot;|")?([^'")&]+)(?:'|&#39;|&quot;|")?\)/gi, (todo, src) => {
            const k = clave(src);
            if (!k) return todo;
            const ligero = mapa.get(k).includes(640) ? `${k}-640.avif` : `${k}.avif`;
            return `--img:image-set(url(${ligero}) type(&#39;image/avif&#39;), url(${src}) type(&#39;image/jpeg&#39;))`;
          });
          if (html !== original) { await writeFile(f, html); paginas++; }
        }
        logger.info(`AVIF: ${n} imágenes, ${(antes / 1048576).toFixed(1)} MB → ${(despues / 1048576).toFixed(1)} MB; ${paginas} páginas reescritas`);
      },
    },
  };
}
