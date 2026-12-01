// @ts-check
/**
 * Configuración de Astro.
 *
 * La versión de trabajo se publica en GitHub Pages bajo
 * https://somos-dondigital.github.io/puerto-benalmadena-web/, por eso `base`.
 * En producción (dominio propio) bastará con cambiar `site` y quitar `base`:
 * todas las rutas internas pasan por el helper `url()` de src/lib/url.ts.
 */
import { defineConfig } from 'astro/config';
import avif from './integraciones/avif.mjs';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://somos-dondigital.github.io',
  base: process.env.BASE_PATH ?? '/puerto-benalmadena-web',
  trailingSlash: 'always',
  integrations: [avif()],
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'it', 'ru'],
    routing: { prefixDefaultLocale: false },
  },
});
