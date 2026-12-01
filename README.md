# Puerto Deportivo de Benalmádena · Nueva web

Propuesta de DonDigital para la nueva web del Puerto Deportivo de Benalmádena, S.A.
Versión de trabajo publicada en GitHub Pages (con `noindex`): todo el contenido procede de la web actual
(`puertobenalmadena.trabajando.online`). **No se ha inventado contenido.** Lo que falta o hay que confirmar
está marcado en la web con avisos «Revisión pendiente» / «Nota editorial» y listado abajo.

## Stack

| Pieza | Uso |
| --- | --- |
| [Astro 5](https://astro.build) | Sitio estático, HTML ligero y rápido |
| GSAP + ScrollTrigger | Animaciones (`src/scripts/animaciones.ts`) |
| SweetAlert2 | Ventanas: reserva, cámara, peticiones, compartir (`src/scripts/avisos.ts`) |
| Leaflet + teselas OpenStreetMap | Plano interactivo de locales (`src/scripts/plano.ts`). En producción conviene un proveedor con clave (MapTiler, Stadia) por volumen de tráfico |
| Open-Meteo | Previsión del tiempo a 7 días, sin clave ni cookies (`src/scripts/tiempo.ts`) |
| Fontsource | Geologica (títulos y textos), alojada en el propio sitio |

## Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:4321/puerto-benalmadena-web/
npm run build    # genera dist/
```

Variables de entorno opcionales:

- `SITE_URL` y `BASE_PATH`: dominio y subruta. En producción, `SITE_URL=https://www.puertobenalmadena.es BASE_PATH=/`.
- `STAGING=false`: quita la etiqueta `noindex` (solo en producción).

## Estructura

```
src/
├─ content/              Contenido en Markdown (futuras colecciones del CMS)
│  ├─ novedades/         Eventos y noticias (frontmatter con datos del cartel)
│  └─ legal/             Aviso legal, privacidad, cookies, accesibilidad
├─ data/                 Datos estructurados en TypeScript
│  ├─ site.ts            Datos del puerto, menús, pie
│  ├─ locales.ts         29 establecimientos con coordenadas
│  ├─ servicios.ts       Servicios
│  ├─ tarifas.ts         Tarifas 2026
│  ├─ transparencia.ts   Portal de Transparencia (documentos, expedientes, convocatorias)
│  ├─ colaboradores.ts   Entidades colaboradoras y créditos fotográficos
│  └─ peticiones.ts      Tipos de petición y departamento de destino
├─ components/           Piezas reutilizables (Cabecera, Pie, Cartel, Plano…)
├─ layouts/              Base (HTML común) y Pagina (página interior)
├─ scripts/              Comportamiento en el navegador
├─ styles/global.css     Sistema de diseño (tokens, base, componentes)
├─ lib/url.ts            Rutas con base, fechas y formatos
└─ pages/                Una ruta por archivo
public/img/              Imágenes (portada, locales, servicios, novedades, colaboradores)
```

## Sistema de diseño

- **Tipografía:** Geologica para todo, como en Óptica Andalus. Títulos seminegros y apretados; el `<em>` de un título pone esa parte en gris (titular a dos tonos). Tiene cirílico, así que el ruso se ve con la misma letra.
- **Color:** monocromo, sin azul ni naranja. Blanco y gris Apple (`#F5F5F7`) alternos; texto y acento `#1D1D1F`;
  antetítulos `#6E6E73`; oscuros `#111111`; gris claro `#D2D2D7` sobre oscuro. El color lo ponen las fotos,
  los carteles y las categorías del plano.
- **Botones:** píldora de 56 px (`.btn`, variantes `--acento`, `--oscuro`, `--linea`, `--blanco`, `--cristal`).
- **Cada sección termina con contacto:** componente `CtaFinal` (botón + «o llámanos al 952 577 022»).
- **Carteles** de eventos (`Cartel.astro`): color, tinta y forma de máscara (`arco`, `arco-invertido`, `hoja`,
  `circulo`, `redondeado`, `pildora`) se eligen en el frontmatter de cada novedad.
- **Fotos de locales:** siempre completas (`object-fit: contain` con fondo desenfocado), nunca recortadas.

## Cómo editar contenido (hasta tener CMS)

- **Nueva noticia o evento:** copiar un `.md` de `src/content/novedades/`, cambiar el frontmatter y el texto,
  y subir la foto a `public/img/novedades/`. El nombre del archivo es la URL.
- **Local:** editar `src/data/locales.ts` y poner la foto en `public/img/locales/<slug>.jpg`.
- **Documento de transparencia:** añadirlo al bloque correspondiente de `src/data/transparencia.ts`
  y actualizar la fecha `actualizado` del bloque.

## Rutas

Inicio · Servicios · Tarifas · Plano / Restauración / Tiendas · Ficha de local (29) · Eventos y noticias + ficha (7) ·
Portal de Transparencia (organigrama, contratación con CSV, convocatorias + ficha, empleo, presupuestos,
documentación, regulación chárter, lista de espera) · Contacto · Solicitud de puerto base · Cámara ·
Aviso legal · Privacidad · Cookies · Accesibilidad · Créditos · 404 · Portadas en inglés (`/en/`), italiano (`/it/`) y ruso (`/ru/`).

### Idiomas

- Configuración en `src/lib/idiomas.ts`: nombres, banderas, menú traducido y textos del aviso de idioma.
- `src/components/AvisoIdioma.astro` detecta el idioma del navegador (es, en, it, ru) y, si no coincide con el de la página, ofrece cambiar con una tarjeta escrita en el idioma del visitante. La elección se guarda en `localStorage` (`puerto-idioma`).
- El pie y la barra superior permiten cambiar de idioma en cualquier momento.
- Las portadas traducidas usan `src/components/PortadaIntl.astro`; los textos de cada idioma están en `src/pages/<código>/index.astro`.
- Pendiente: traducir el resto de páginas con el gestor de contenidos.

## Cumplimiento del pliego

| Requisito | Estado |
| --- | --- |
| Portal de Transparencia por bloques, fechas de actualización | Hecho |
| Descargas en formatos reutilizables | CSV de expedientes hecho; resto de PDF pendiente de originales en CSV/XLSX |
| Perfil del contratante enlazado a la PLACSP, filtros | Hecho (cada expediente abre su ficha oficial) |
| Convocatorias con página propia y documentos fechados | Hecho |
| WCAG 2.1 AA | Diseñado para AA (contraste, foco, teclado, `reduced-motion`, etiquetas). Falta auditoría formal |
| RGPD: textos legales, banner, primera capa en formularios | Hecho (textos a revisar por el DPO) |
| Formulario de peticiones: tipo, adjuntos, privacidad, antispam, acuse con referencia, enrutado | Hecho en el navegador; falta el servidor |
| Eventos, noticias, compartir, redes | Hecho |
| Directorio con fotos, filtros, búsqueda y plano | Hecho; horarios y redes de cada local pendientes (no están en la web actual) |
| Cámara en directo vía streaming, HTTPS, respaldo y aviso | Interfaz hecha; falta el servicio de streaming |
| ES + EN | Portada EN hecha; resto con el CMS |
| CMS con roles, propuestas de cambios de locales | Fase 2 (Payload) |

## Formularios

Hoy no hay servidor: los formularios validan, generan la referencia `PDB-AAAA-XXXXXX` y la guardan en el
navegador para poder consultarla. Al conectar el CMS, `registrarPeticion()` (`src/scripts/avisos.ts`) pasa a
hacer un `POST` al endpoint de peticiones, que enviará el acuse por correo y enrutará al departamento.

## Plan de migración al CMS (Payload)

Cada archivo de `src/data` y cada colección de `src/content` corresponde a una colección del CMS con los mismos
campos: Ajustes del sitio, Establecimientos (con flujo «propuesta → validación»), Servicios, Tarifas,
Novedades, Documentos de transparencia, Expedientes, Convocatorias, Páginas legales, Peticiones.
Astro leerá el CMS en la compilación y se recompilará con un webhook al publicar.

## Pendiente de confirmar con el puerto

- Torneo de pesca: la ficha dice «XXVII, 26 y 27 de agosto»; el balance náutico, «XXVIII, 30 y 31 de agosto».
- «Auditoría 2019» enlaza al presupuesto 2019.
- Reparto de departamentos para el enrutado de peticiones.
- Horarios, redes y fotos de calidad de cada local.
- Señal de la cámara y servicio de streaming.

## Errores detectados en la web actual

1. Los contadores de la portada se ven a 0.
2. «ISO 44001» debería ser ISO 45001.
3. «Amarre de transito» sin tilde.
4. Texto justificado con huecos grandes.
5. La reserva online dice «Próximamente» pero el menú enlaza a ella.
6. La ficha de la escuela náutica usa la URL `/alain-afflelou/`.
7. La noticia «náutica y deporte» termina con una frase de ChatGPT («Si quieres, puedo adaptarla…»). Eliminada aquí.
8. Incoherencia del torneo de pesca (ver arriba).
9. El aviso legal somete los conflictos a los «Juzgados y Tribunales de Valencia».
10. La política de cookies tiene vacío el apartado de cookies usadas y un tipo duplicado.

## Créditos

Fotos de portada de Wikimedia Commons con licencia CC (detalle en `/creditos/`). Diseño y desarrollo: DonDigital.

## Imágenes AVIF

Al compilar, `integraciones/avif.mjs` convierte cada JPG/PNG de `public/img` a AVIF
(`foto.avif` hasta 1920 px, más `foto-640.avif` y `foto-1280.avif`) y reescribe el HTML:
cada `<img>` local pasa a `<picture>` con AVIF y el original como respaldo; los fondos
`--img` usan `image-set()`. Los AVIF se guardan también en `public/img` como caché:
si cambias una foto, borra sus `.avif` y se regeneran en la siguiente compilación.

## Inglés

Páginas interiores en inglés bajo `/en/` (servicios, tarifas, restauración, tiendas, plano,
fichas de locales, eventos y noticias, contacto, cámara, solicitud de puerto base y acceso a
Transparencia). Cada página es una vista bilingüe en `src/components/Vista*.astro`; los
textos traducidos están en `src/data/*` (`serviciosEn`, `locales-en.ts`, `condicionesEn`…) y
las noticias en `src/content/novedades-en/`. `src/lib/i18n.ts` empareja las rutas ES ↔ EN
(selector de idioma y `hreflang`). Transparencia, empleo y textos legales se publican en
español (información oficial).
