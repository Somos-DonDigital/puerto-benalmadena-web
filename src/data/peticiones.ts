/**
 * Tipos de petición (motivos del formulario de contacto de la web actual) y
 * departamento al que se enruta cada una (pliego: enrutado por departamento).
 * Pendiente de confirmar con el puerto el reparto de departamentos.
 */
export const TIPOS_PETICION: Record<string, { texto: string; departamento: string }> = {
  transito: { texto: 'Reserva de amarres de tránsito', departamento: 'Marinería' },
  base: { texto: 'Puerto base', departamento: 'Administración' },
  administracion: { texto: 'Administración y facturación', departamento: 'Administración' },
  queja: { texto: 'Quejas y reclamaciones', departamento: 'Dirección' },
  sugerencia: { texto: 'Sugerencias', departamento: 'Dirección' },
  otras: { texto: 'Otras consultas', departamento: 'Atención al cliente' },
};
