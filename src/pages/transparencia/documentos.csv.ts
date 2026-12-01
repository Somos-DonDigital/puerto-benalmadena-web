/** Inventario de documentos del Portal de Transparencia en CSV (pliego: formatos reutilizables). */
import type { APIRoute } from 'astro';
import { inventario } from '../../data/transparencia';

export const GET: APIRoute = () => {
  const esc = (s: string) => `"${String(s).replace(/"/g, '""')}"`;
  const filas = [['Bloque', 'Documento', 'Formato', 'Enlace'], ...inventario().map((d) => [d.bloque, d.titulo, d.formato, d.url])];
  return new Response('﻿' + filas.map((f) => f.map(esc).join(';')).join('\r\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};
