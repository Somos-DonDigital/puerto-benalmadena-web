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
  local: { texto: 'Cambios en la ficha de un local', departamento: 'Actividades Comerciales' },
  evento: { texto: 'Organización de un evento en el puerto', departamento: 'Actividades Comerciales' },
  otras: { texto: 'Otras consultas', departamento: 'Atención al cliente' },
};

/**
 * Correo de destino de cada departamento, para el envío real del formulario.
 * Las peticiones de locales y de eventos van al Controlador/a de Actividades
 * Comerciales (petición del puerto, dic. 2026). Pendiente: que el puerto confirme
 * los correos; mientras falten, la petición se registra pero no se envía.
 */
export const DESTINOS: Record<string, string> = {
  'Actividades Comerciales': 'irene.torres@puertobenalmadena.es', // Controladora de Actividades Comerciales (tel. 669 966 133)
  'Marinería': '',
  'Administración': '',
  'Dirección': 'direccion@puertobenalmadena.es',
  'Atención al cliente': 'info@puertobenalmadena.es',
};

/** Textos de los tipos de petición y departamentos en inglés. */
export const TIPOS_EN: Record<string, { texto: string; departamento: string }> = {
  transito: { texto: 'Visitor berth booking', departamento: 'Mooring staff' },
  base: { texto: 'Home berth', departamento: 'Administration' },
  administracion: { texto: 'Administration and invoicing', departamento: 'Administration' },
  queja: { texto: 'Complaints', departamento: 'Management' },
  sugerencia: { texto: 'Suggestions', departamento: 'Management' },
  local: { texto: 'Changes to a business listing', departamento: 'Commercial activities' },
  evento: { texto: 'Organising an event at the marina', departamento: 'Commercial activities' },
  otras: { texto: 'Other enquiries', departamento: 'Customer service' },
};
