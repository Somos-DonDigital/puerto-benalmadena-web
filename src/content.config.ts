/**
 * Colecciones de contenido (Markdown).
 *
 * - novedades: eventos y noticias. El bloque `cartel` define cómo se ve la
 *   tarjeta tipo cartel (color de fondo, tinta, forma de la máscara de imagen).
 * - legal: textos legales y declaración de accesibilidad. `avisos` son notas
 *   internas para revisión; se muestran en la versión de trabajo y se eliminan
 *   antes de publicar.
 *
 * En el CMS (Payload) estas colecciones tendrán exactamente estos campos.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Formas de máscara para la imagen de los carteles. */
export const FORMAS = ['arco', 'arco-invertido', 'hoja', 'circulo', 'redondeado', 'pildora'] as const;

const novedades = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/novedades' }),
  schema: z.object({
    titulo: z.string(),
    tituloCorto: z.string(),
    fecha: z.coerce.date(),
    tipo: z.enum(['evento', 'noticia']),
    resumen: z.string(),
    /** Fecha del evento en texto libre, tal y como la publica el puerto. */
    cuando: z.string().optional(),
    /** Fechas para la agenda y el «Añadir al calendario» (ISO). Sin hora = todo el día. */
    inicio: z.coerce.date().optional(),
    fin: z.coerce.date().optional(),
    todoElDia: z.boolean().default(false),
    /** Galería de fotos del evento (opcional). */
    galeria: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    lugar: z.string().optional(),
    inscripcion: z.string().url().optional(),
    /** Nota editorial interna (datos por confirmar, correcciones hechas). */
    nota: z.string().optional(),
    imagen: z.string(),
    alt: z.string(),
    /** Código QR escaneable (imagen) y su destino, p. ej. la ubicación del evento. */
    qr: z.string().optional(),
    qrEnlace: z.string().url().optional(),
    /** Logos de quienes participan, agrupados por rol (Organiza, Colabora, Patrocina…). */
    participantes: z.array(z.object({
      rol: z.string(),
      logos: z.array(z.object({ src: z.string().optional(), nombre: z.string() })),
    })).default([]),
    cartel: z.object({
      linea: z.string(),
      fondo: z.string(),
      tinta: z.string(),
      forma: z.enum(FORMAS),
      encuadre: z.string().default('50% 50%'),
    }),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    titulo: z.string(),
    actualizado: z.coerce.date(),
    avisos: z.array(z.string()).default([]),
  }),
});

/** Traducción al inglés de cada novedad (mismo id que en «novedades»). */
const novedadesEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/novedades-en' }),
  schema: z.object({
    titulo: z.string(),
    tituloCorto: z.string(),
    resumen: z.string(),
    cuando: z.string().optional(),
    lugar: z.string().optional(),
    alt: z.string(),
    linea: z.string(),
  }),
});

export const collections = { novedades, novedadesEn, legal };
