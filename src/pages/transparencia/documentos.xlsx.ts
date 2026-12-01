/** Inventario de documentos del Portal de Transparencia en Excel (.xlsx). */
import type { APIRoute } from 'astro';
import ExcelJS from 'exceljs';
import { inventario, expedientes } from '../../data/transparencia';

export const GET: APIRoute = async () => {
  const libro = new ExcelJS.Workbook();
  libro.creator = 'Puerto Deportivo de Benalmádena';
  const hoja = (nombre: string, cols: { header: string; key: string; width: number }[], filas: Record<string, unknown>[]) => {
    const h = libro.addWorksheet(nombre, { views: [{ state: 'frozen', ySplit: 1 }] });
    h.columns = cols;
    h.addRows(filas);
    h.getRow(1).font = { bold: true };
    h.autoFilter = { from: 'A1', to: { row: 1, column: cols.length } };
  };
  hoja('Documentos', [
    { header: 'Bloque', key: 'bloque', width: 34 },
    { header: 'Documento', key: 'titulo', width: 60 },
    { header: 'Formato', key: 'formato', width: 18 },
    { header: 'Enlace', key: 'url', width: 90 },
  ], inventario());
  hoja('Expedientes', [
    { header: 'Año', key: 'anio', width: 8 },
    { header: 'Expediente', key: 'titulo', width: 50 },
    { header: 'Objeto', key: 'objeto', width: 80 },
    { header: 'Estado (PLACSP)', key: 'estado', width: 18 },
    { header: 'Procedimiento', key: 'procedimiento', width: 20 },
    { header: 'Fin de ofertas', key: 'plazo', width: 18 },
    { header: 'Tipo de contrato', key: 'tipo', width: 16 },
    { header: 'Presupuesto base sin impuestos (€)', key: 'importe', width: 22 },
    { header: 'Enlace PLACSP', key: 'url', width: 90 },
  ], expedientes.map((e) => ({ ...e, objeto: e.objeto ?? '', procedimiento: e.procedimiento ?? '', plazo: e.plazo ?? '', estado: e.estado ?? '', tipo: e.tipo ?? '', importe: e.importe ? Number(e.importe.replace(/\./g, '').replace(',', '.')) : '' })));
  libro.getWorksheet('Expedientes')!.getColumn('importe').numFmt = '#,##0.00';
  const buf = await libro.xlsx.writeBuffer();
  return new Response(buf as ArrayBuffer, { headers: { 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' } });
};
