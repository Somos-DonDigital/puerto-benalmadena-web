/** Listado de expedientes en CSV (formato reutilizable que pide el pliego). */
import type { APIRoute } from 'astro';
import { expedientes } from '../../../data/transparencia';

export const GET: APIRoute = () => {
  const esc = (s: string | number) => `"${String(s).replace(/"/g, '""')}"`;
  const filas = [['Año', 'Expediente', 'Objeto', 'Estado (PLACSP)', 'Tipo de contrato', 'Procedimiento', 'Presupuesto base sin impuestos (€)', 'Fin de presentación de ofertas', 'Enlace PLACSP'], ...expedientes.map((e) => [e.anio, e.titulo, e.objeto ?? '', e.estado ?? '', e.tipo ?? '', e.procedimiento ?? '', e.importe ?? '', e.plazo ?? '', e.url])];
  const csv = '﻿' + filas.map((f) => f.map(esc).join(';')).join('\r\n');
  return new Response(csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};
