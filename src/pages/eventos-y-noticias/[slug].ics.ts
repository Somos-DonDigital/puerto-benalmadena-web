/** «Añadir al calendario»: archivo .ics de cada evento con fecha (iCalendar, RFC 5545). */
import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../../data/site';

export async function getStaticPaths() {
  const eventos = (await getCollection('novedades')).filter((n) => n.data.tipo === 'evento' && n.data.inicio);
  return eventos.map((n) => ({ params: { slug: n.id }, props: { n } }));
}

const dia = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, '');
const utc = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const txt = (s: string) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (m) => '\\' + m).replace(/\n/g, '\\n');

export const GET: APIRoute = ({ props, site: web }) => {
  const { n } = props as { n: CollectionEntry<'novedades'> };
  const d = n.data;
  const inicio = d.inicio!;
  let fechas: string[];
  if (d.todoElDia) {
    const fin = new Date((d.fin ?? inicio).getTime() + 86400000); // DTEND exclusivo
    fechas = [`DTSTART;VALUE=DATE:${dia(inicio)}`, `DTEND;VALUE=DATE:${dia(fin)}`];
  } else {
    const fin = d.fin ?? new Date(inicio.getTime() + 2 * 3600000); // sin hora de fin publicada: 2 h
    fechas = [`DTSTART:${utc(inicio)}`, `DTEND:${utc(fin)}`];
  }
  const enlace = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}eventos-y-noticias/${n.id}/`, web ?? 'https://somos-dondigital.github.io').toString();
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Puerto Deportivo de Benalmádena//Agenda//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${n.id}@puertobenalmadena.es`,
    `DTSTAMP:${utc(new Date())}`,
    ...fechas,
    `SUMMARY:${txt(d.titulo)}`,
    `DESCRIPTION:${txt(d.resumen + '\n' + enlace)}`,
    `LOCATION:${txt(d.lugar ? `${d.lugar}, ${site.nombre}` : `${site.nombre}, ${site.direccion.linea}, ${site.direccion.cp} ${site.direccion.localidad}`)}`,
    `URL:${enlace}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  return new Response(ics, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
