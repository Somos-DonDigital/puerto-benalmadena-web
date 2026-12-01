/**
 * Portal de Transparencia.
 *
 * Fuente: subpáginas de «Transparencia» de la web actual. Los documentos se
 * enlazan a su ubicación actual; al migrar, se subirán a la biblioteca de
 * medios del CMS (PDF y, cuando exista, CSV/XLSX, como pide el pliego).
 *
 * Cada bloque lleva `actualizado`: fecha de última actualización visible
 * (Ley 19/2013 y Ley 1/2014 de Andalucía). Hasta que el puerto la confirme,
 * se toma la fecha de subida más reciente de sus documentos.
 */

const ORIGEN = 'https://puertobenalmadena.trabajando.online';
const doc = (ruta: string) => (ruta.startsWith('http') ? ruta : ORIGEN + ruta);

export interface Documento {
  titulo: string;
  url: string;
  /** «PDF · 391 KB» o «Enlace externo». */
  formato: string;
}

export interface Bloque {
  slug: string;
  titulo: string;
  descripcion: string;
  actualizado?: string;
  externo?: string;
  /** Ruta interna fuera del portal (p. ej. la sección propia de Empleo). */
  ruta?: string;
}

/** Bloques del índice del portal (orden de la web actual). */
export const bloques: Bloque[] = [
  { slug: 'organigrama', titulo: 'Organigrama', descripcion: 'Estructura organizativa y responsables del Puerto de Benalmádena.', actualizado: '2026-06' },
  { slug: 'contratacion', titulo: 'Contratación', descripcion: 'Información sobre procesos de contratación y licitaciones públicas.', actualizado: '2026-01' },
  { slug: 'convocatorias', titulo: 'Empleo y convocatorias', descripcion: 'Procesos de selección de personal, su estado y documentación, y bolsa de trabajo.', actualizado: '2026-03', ruta: 'empleo/' },
  { slug: 'presupuestos', titulo: 'Presupuestos y auditorías', descripcion: 'Presupuestos anuales e informes de auditoría de cuentas.', actualizado: '2026-01' },
  { slug: 'documentacion', titulo: 'Documentación', descripcion: 'Estatutos, retribuciones, consejeros y documentación general.', actualizado: '2026-01' },
  { slug: 'regulacion-charter', titulo: 'Regulación chárter', descripcion: 'Normativa aplicable a la actividad de chárter náutico.', actualizado: '2026-03' },
  { slug: 'amarres', titulo: 'Lista de espera de amarres', descripcion: 'Acceso a la lista de solicitudes de amarre de puerto base.', actualizado: '2026-06' },
  { slug: 'canal-de-denuncias', titulo: 'Canal de denuncias', descripcion: 'Canal confidencial para comunicar irregularidades o incumplimientos.', externo: 'https://canaldenuncia.datagestion.net/puertodeportivobenalmadena' },
];

export const organigrama = {
  cargos: [
    {
      cargo: 'Presidente del Consejo',
      nombre: 'Juan Antonio Lara Martín',
      enlaces: [
        { titulo: 'Información de transparencia', url: 'https://www.benalmadena.es/contenido_transparencia.php?m=benalmadena-transparencia&s=corporacion&c=1&p=1', formato: 'Enlace externo' },
        { titulo: 'Currículo', url: 'https://www.benalmadena.es/pags/ayuntamiento-corporacion-detalles.php?p=3&c=23', formato: 'Enlace externo' },
      ],
    },
    {
      cargo: 'Consejero Delegado',
      nombre: 'José Luis Bergillos Roldán',
      enlaces: [
        { titulo: 'Información de transparencia', url: 'https://www.benalmadena.es/contenido_transparencia.php?m=benalmadena-transparencia&s=corporacion&c=3&p=2', formato: 'Enlace externo' },
        { titulo: 'Currículo', url: 'https://www.benalmadena.es/pags/ayuntamiento-corporacion-detalles.php?p=3&c=32', formato: 'Enlace externo' },
      ],
    },
  ],
  consejo: [
    { titulo: 'Consejo de Administración · Concejales (página 1)', url: 'https://www.benalmadena.es/contenido_transparencia.php?m=benalmadena-transparencia&s=corporacion&c=3&p=2', formato: 'Enlace externo' },
    { titulo: 'Consejo de Administración · Concejales (página 2)', url: 'https://www.benalmadena.es/contenido_transparencia.php?m=benalmadena-transparencia&s=corporacion&c=1&p=1', formato: 'Enlace externo' },
  ] as Documento[],
  equipo: [{ titulo: 'Organigrama RPT', url: doc('/wp-content/uploads/2026/06/organigrama-260622.pdf'), formato: 'PDF · 391 KB' }] as Documento[],
};

/** Perfil del contratante en la Plataforma de Contratación del Sector Público (Ley 9/2017). */
export const perfilContratante =
  'https://contrataciondelestado.es/wps/portal/plataforma/perfil_contratante/lista_perfiles/!ut/p/z1/hYzNCoJAFIWfxQeIe_2bweVoakqQPzg1dxMDRgyluQgJn74h2lpndzjf-YDgBDTq2Vz10zxGfQcFivhZyLQWReRj3lQpenHDWZAdbEXoBv0yg1kuPbRAQKaPJ1BuxBlG3HetUBFbFaAHEo7_ELIzrkSg_dMHCf0kkKWsWFvkiMUu2-47N8TcY1_gh2MaynlJNrdaOM4bJDSgtQ!!/dz/d5/L2dBISEvZ0FBIS9nQSEh/';

const PLACSP = 'https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=';

/** Expedientes publicados: [título, idEvl, año]. El año se deduce de la referencia del expediente. */
export const expedientes: { titulo: string; url: string; anio: number }[] = (
  [
    ['01.26 Adecuación y recalce muelle', 'T0IEB2bczFakU02jNGj1Fw%3D%3D', 2026],
    ['14.25 Reurbanización Av. Puerto Benalmádena', 'eqIc4suK270IYE3ZiZ%2BxmQ%3D%3D', 2025],
    ['13.25 Proyecto abrigo bocana Puerto', 'UG6cd%2BhXc%2F%2FVGIpKDxgsAQ%3D%3D', 2025],
    ['12.25 Mantenimiento jardines', 'VvrxBb7svM0UqXM96WStVA%3D%3D', 2025],
    ['11.25 Luces de Navidad', 'W1COl8cKVbyFQ%2FlhRK79lA%3D%3D', 2025],
    ['10.25 Limpieza viales', 'w5%2Bqbw8El5U%2FbjW6njtWLw%3D%3D', 2025],
    ['9.25 Limpieza oficinas WC', 'sv5sf1O6l6D%2B3JAijKO%2Bkg%3D%3D', 2025],
    ['8.25 Limpieza edificios y WC', 'ZfAUrnkQgNDI8aL3PRS10Q%3D%3D', 2025],
    ['7.25 Limpieza viales', '5v8NkJrVn6Y%2FbjW6njtWLw%3D%3D', 2025],
    ['6.25 Instalación fotovoltaica', 'hRgxetaNPO4kJPJS%2BPS9vg%3D%3D', 2025],
    ['5.25 Obras jardineras', 'iOQ5YGtXPFpVq4S9zvaQpQ%3D%3D', 2025],
    ['4.25 Mantenimiento jardines', 'rmaGnVBGo6uFlFRHfEzEaw%3D%3D', 2025],
    ['3/25 Suministro 4 motores sumergibles', '7ky5tE1RfqzkY6rls5tG9A%3D%3D', 2025],
    ['2/2025 Alquiler inmueble bar-restaurante', 'Omi8ZaKO7lvmnwcj%2BxbdTg%3D%3D', 2025],
    ['1.25 Renting 7 vehículos', 'u64jJZ1QwRIIYE3ZiZ%2BxmQ%3D%3D', 2025],
    ['13/24 Reforma Centro Náutico', 'eKmo2aapAmd9PLkba5eRog%3D%3D', 2024],
    ['12/24 Luces de Navidad', 'nXisDA8oNp%2FzAq95uGTrDQ%3D%3D', 2024],
    ['11.2024 Suministro 2 módulos aseos autolimpiables', '6rg8MaINLtkadbH3CysQuQ%3D%3D', 2024],
    ['10.2024 Construcción fondeos amarre barcos', 'ZaqKLNga8pDi0Kd8%2Brcp6w%3D%3D', 2024],
    ['9.2024 Desguace artefacto flotante', 'AtRkaLz%2BSKI2wEhQbcAqug%3D%3D', 2024],
    ['8.2024 Remodelación instalaciones', 'qit0zKqBHsOTylGzYmBF9Q%3D%3D', 2024],
    ['7.2024 Desguace artefacto flotante', 'GNbkItT%2FKjqLAncw3qdZkA%3D%3D', 2024],
    ['6/2024 Suministro e instalación tablas pantalanes', 'lZX1mQuRubgadbH3CysQuQ%3D%3D', 2024],
    ['5/2024 Desguace artefacto flotante', '1iqspyXqyUpSYrkJkLlFdw%3D%3D', 2024],
    ['4/24 Torrebermeja', 'opVCD7jWkbF9PLkba5eRog%3D%3D', 2024],
    ['3/2024 Proyecto Centro Náutico', 'uPpHh5xBrT2ExvMJXBMHHQ%3D%3D', 2024],
    ['2/2024 Desguace artefacto flotante «Willow»', '4s2tPN%2BJHhJ4zIRvjBVCSw%3D%3D', 2024],
    ['1/2024 Suministro tablas pantalanes', 'aIyxxjtUVipVYjgxA4nMUw%3D%3D', 2024],
    ['S005/2023 Alquiler, montaje y desmontaje de iluminación navideña', 'RkP1GhUsfZT%2B3JAijKO%2Bkg%3D%3D', 2023],
    ['003/2023 Suministro de combustible a la estación de servicio', 'JZEAT9mP4217h85%2Fpmmsfw%3D%3D', 2023],
    ['001/2023 Mantenimiento y mejora de instalaciones subacuáticas', '4JrAh5Qj72Auf4aBO%2BvQlQ%3D%3D', 2023],
    ['Auditoría financiera de las cuentas anuales 2023, 2024 y 2025', 'UrkIL9Gy2%2FUBPRBxZ4nJ%2Fg%3D%3D', 2023],
    ['0006/2022 Auditoría financiera de las cuentas anuales 2022, 2023 y 2024', 'NZWaNQwl7KIBPRBxZ4nJ%2Fg%3D%3D', 2022],
    ['006/2022 Auditoría financiera de las cuentas anuales 2022, 2023 y 2024', 'le3TwjKbM%2B2XQV0WE7lYPw%3D%3D', 2022],
  ] as [string, string, number][]
).map(([titulo, id, anio]) => ({ titulo, url: PLACSP + id, anio }));

/**
 * Convocatorias de personal con sus documentos (pliego: página por convocatoria,
 * estado, histórico y fecha de publicación de cada documento).
 *
 * Estado: hasta que el puerto lo marque en el CMS, se deduce de los documentos
 * publicados (con resolución → cerrada; con listas o examen → en resolución;
 * solo convocatoria → abierta). Fecha de cada documento: mes de subida en la web
 * actual (carpeta /uploads/AAAA/MM/), pendiente de que el puerto dé la fecha exacta.
 */
export type EstadoConvocatoria = 'abierta' | 'resolucion' | 'cerrada';
export const ESTADOS: Record<EstadoConvocatoria, string> = { abierta: 'Abierta', resolucion: 'En resolución', cerrada: 'Cerrada' };
export const estadoDe = (docs: Documento[]): EstadoConvocatoria =>
  docs.some((d) => /resoluci[oó]n/i.test(d.titulo)) ? 'cerrada'
  : docs.some((d) => /admitidos|examen|calificaciones|acta/i.test(d.titulo)) ? 'resolucion'
  : 'abierta';
/** «2026-02» a partir de la ruta del archivo; null si es un enlace externo. */
export const mesDoc = (d: Documento) =>
  d.url.match(/\/uploads\/(\d{4})\/(\d{2})\//)?.slice(1, 3).join('-') ??
  d.url.match(/edicto=(\d{4})(\d{2})\d{2}/)?.slice(1, 3).join('-') ?? null; // BOP: fecha del edicto

export const convocatorias = [
  {
    slug: 'jefe-de-logistica',
    puesto: 'Jefe de Logística',
    publicada: '2026-01-19',
    documentos: [
      { titulo: 'Convocatoria', url: doc('/wp-content/uploads/2026/01/convocatoria-jefe-de-logistica.pdf'), formato: 'PDF · 121 KB' },
      { titulo: 'Justificación', url: doc('/wp-content/uploads/2026/01/Justificacion-Jefe-de-Logistica.pdf'), formato: 'PDF · 496 KB' },
      { titulo: 'Formulario de solicitud', url: doc('/wp-content/uploads/2026/01/Formulario-de-solicitud.pdf'), formato: 'PDF · 232 KB' },
      { titulo: 'Bases de la convocatoria (BOP Málaga)', url: 'https://www.bopmalaga.es/edicto.php?edicto=20260119-00084-2026&control=232124332', formato: 'Enlace externo' },
      { titulo: 'Lista provisional de admitidos', url: doc('/wp-content/uploads/2026/01/lista-logistica.pdf'), formato: 'PDF · 518 KB' },
      { titulo: 'Listado definitivo de admitidos', url: doc('/wp-content/uploads/2026/02/listado-definitivo-admitidos.pdf'), formato: 'PDF · 298 KB' },
      { titulo: 'Resolución de adjudicación', url: doc('/wp-content/uploads/2026/02/resolucion-adjudicacion-1.pdf'), formato: 'PDF · 220 KB' },
    ] as Documento[],
  },
  {
    slug: 'encargado-de-mantenimiento',
    puesto: 'Encargado de Mantenimiento',
    publicada: '2026-01-19',
    documentos: [
      { titulo: 'Convocatoria', url: doc('/wp-content/uploads/2026/01/convocatoria-encargado-mantenimiento.pdf'), formato: 'PDF · 123 KB' },
      { titulo: 'Justificación', url: doc('/wp-content/uploads/2026/01/Justificacion-Encargado-Mantenimiento.pdf'), formato: 'PDF · 495 KB' },
      { titulo: 'Formulario de solicitud', url: doc('/wp-content/uploads/2026/01/Formulario-de-solicitud.pdf'), formato: 'PDF · 232 KB' },
      { titulo: 'Bases de la convocatoria (BOP Málaga)', url: 'https://www.bopmalaga.es/edicto.php?edicto=20260119-00084-2026&control=232124332', formato: 'Enlace externo' },
      { titulo: 'Lista provisional de admitidos', url: doc('/wp-content/uploads/2026/01/lista-manten.pdf'), formato: 'PDF · 518 KB' },
      { titulo: 'Listado definitivo de admitidos', url: doc('/wp-content/uploads/2026/02/listado-definitivo-admitidos.pdf'), formato: 'PDF · 298 KB' },
      { titulo: 'Convocatoria de examen', url: doc('/wp-content/uploads/2026/02/convocatoria-examen-mantenimiento.pdf'), formato: 'PDF · 256 KB' },
      { titulo: 'Calificaciones del examen', url: doc('/wp-content/uploads/2026/03/Calificaciones-Examen-Encargado-Mantenimiento.pdf'), formato: 'PDF · 309 KB' },
      { titulo: 'Acta del tribunal (promoción interna)', url: doc('/wp-content/uploads/2026/02/Acta-Tribunal-Promocion-Interna-Mantenimiento.pdf'), formato: 'PDF · 423 KB' },
    ] as Documento[],
  },
  {
    slug: 'control-de-actividades-comerciales',
    puesto: 'Control de Actividades Comerciales',
    publicada: '2026-01-19',
    documentos: [
      { titulo: 'Convocatoria', url: doc('/wp-content/uploads/2026/01/convocatoria-control-actividades-comerciales.pdf'), formato: 'PDF · 121 KB' },
      { titulo: 'Justificación', url: doc('/wp-content/uploads/2026/01/Justificacion-Control-actividades-comerciales.pdf'), formato: 'PDF · 411 KB' },
      { titulo: 'Formulario de solicitud', url: doc('/wp-content/uploads/2026/01/Formulario-de-solicitud.pdf'), formato: 'PDF · 232 KB' },
      { titulo: 'Bases de la convocatoria (BOP Málaga)', url: 'https://www.bopmalaga.es/edicto.php?edicto=20260119-00084-2026&control=232124332', formato: 'Enlace externo' },
      { titulo: 'Lista provisional de admitidos', url: doc('/wp-content/uploads/2026/01/lista-control-comercial.pdf'), formato: 'PDF · 512 KB' },
      { titulo: 'Listado definitivo de admitidos', url: doc('/wp-content/uploads/2026/02/listado-definitivo-admitidos.pdf'), formato: 'PDF · 298 KB' },
      { titulo: 'Resolución de adjudicación', url: doc('/wp-content/uploads/2026/02/resolucion-adjudicacion-1.pdf'), formato: 'PDF · 220 KB' },
    ] as Documento[],
  },
];

export const presupuestos: Documento[] = [
  { titulo: 'Presupuesto 2024', url: doc('/wp-content/uploads/2026/01/PRESUPUESTO-2024.pdf'), formato: 'PDF · 190 KB' },
  { titulo: 'Presupuesto 2020', url: doc('/wp-content/uploads/2026/01/PRESUPUESTO-2020.pdf'), formato: 'PDF · 959 KB' },
  // En la web actual este documento aparece como «Auditoría 2019»; el archivo es PRESUPUESTO-2019.pdf.
  { titulo: 'Presupuesto 2019', url: doc('/wp-content/uploads/2026/01/PRESUPUESTO-2019.pdf'), formato: 'PDF · 1.064 KB' },
  { titulo: 'Presupuesto 2018', url: doc('/wp-content/uploads/2026/01/PRESUPUESTOS-ANUALES-2018.pdf'), formato: 'PDF · 4.178 KB' },
  { titulo: 'Presupuesto 2017', url: doc('/wp-content/uploads/2026/01/PRESUPUESTOS-ANUALES-2017.pdf'), formato: 'PDF · 5.402 KB' },
  { titulo: 'Presupuesto 2016', url: doc('/wp-content/uploads/2026/01/PRESUPUESTO-2016.pdf'), formato: 'PDF · 4.153 KB' },
  { titulo: 'Inmovilizado material a 31/12/2020', url: doc('/wp-content/uploads/2026/01/INMOVILIZADO-MATERIAL-A-31122020-1.pdf'), formato: 'PDF · 186 KB' },
];

export const auditorias: Documento[] = [
  { titulo: 'Auditoría 2020', url: doc('/wp-content/uploads/2026/01/auditoria-2020.pdf'), formato: 'PDF · 1.464 KB' },
  // Pendiente: en la web actual «Auditoría 2019» enlaza al presupuesto de 2019.
  { titulo: 'Auditoría 2018', url: doc('/wp-content/uploads/2026/01/INFORME-AUDITORIA-2018.pdf'), formato: 'PDF · 1.508 KB' },
  { titulo: 'Auditoría 2017', url: doc('/wp-content/uploads/2026/01/INFORME-AUDITORIA-2017.pdf'), formato: 'PDF · 1.016 KB' },
  { titulo: 'Auditoría 2016', url: doc('/wp-content/uploads/2026/01/INFORME-AUDITORIA-2016.pdf'), formato: 'PDF · 989 KB' },
];

export const documentacion: Documento[] = [
  { titulo: 'Estatutos del Puerto Deportivo de Benalmádena', url: doc('/wp-content/uploads/2026/01/ESTATUTOS-DEL-PUERTO_compressed.pdf'), formato: 'PDF · 4.136 KB' },
  { titulo: 'Datos para atención al ciudadano', url: doc('/wp-content/uploads/2026/01/Datos-atencion-al-ciudadano.pdf'), formato: 'PDF · 47 KB' },
  { titulo: 'Retribuciones de las personas de máxima responsabilidad', url: doc('/wp-content/uploads/2026/01/retribuciones-personal-maxima-responsabilidad-t.pdf'), formato: 'PDF · 605 KB' },
  { titulo: 'Listado de consejeros 2023-2027', url: doc('/wp-content/uploads/2026/01/consejeros-2023-2027.pdf'), formato: 'PDF · 133 KB' },
  { titulo: 'Censo de actividades', url: doc('/wp-content/uploads/2026/01/CENSO-ACTIVIDADES.pdf'), formato: 'PDF · 320 KB' },
];

export const regulacionCharter: Documento[] = [
  { titulo: 'Instrucciones Normativa Lista 6', url: doc('/wp-content/uploads/2026/03/Instrucciones-Normativa-Lista-6.pdf'), formato: 'PDF · 186 KB' },
];

export const listaEspera: Documento[] = [
  { titulo: 'Lista de espera de amarres', url: doc('/wp-content/uploads/2026/06/LISTA-DE-ESPERA-WEB.pdf'), formato: 'PDF · 226 KB' },
];
