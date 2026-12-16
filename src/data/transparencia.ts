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

import { url } from '../lib/url';
/** Documentos alojados en la propia web (public/docs/AAAA/MM/), copiados de la web anterior. */
const doc = (ruta: string) => (ruta.startsWith('http') ? ruta : url('docs' + ruta.replace('/wp-content/uploads', '')));

export interface Documento {
  titulo: string;
  url: string;
  /** «PDF · 391 KB» o «Enlace externo». */
  formato: string;
  /** Fecha exacta (AAAA-MM-DD) cuando el documento la indica. */
  fecha?: string;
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
  { slug: 'contratacion', titulo: 'Contratación', descripcion: 'Información sobre procesos de contratación y licitaciones públicas.', actualizado: '2026-12' },
  { slug: 'convocatorias', titulo: 'Empleo y convocatorias', descripcion: 'Procesos de selección de personal, su estado y documentación, y bolsa de trabajo.', actualizado: '2026-12', ruta: 'empleo/' },
  { slug: 'presupuestos', titulo: 'Presupuestos y auditorías', descripcion: 'Presupuestos anuales e informes de auditoría de cuentas.', actualizado: '2026-01' },
  { slug: 'documentacion', titulo: 'Documentación', descripcion: 'Estatutos, censo de actividades y documentación general.', actualizado: '2026-01' },
  { slug: 'atencion-al-ciudadano', titulo: 'Atención al ciudadano', descripcion: 'Datos de contacto del Puerto Deportivo de Benalmádena para la atención al ciudadano.', actualizado: '2026-12' },
  { slug: 'regulacion-charter', titulo: 'Regulación chárter', descripcion: 'Normativa aplicable a la actividad de chárter náutico.', actualizado: '2026-03' },
  { slug: 'amarres', titulo: 'Listas de espera', descripcion: 'Listas de espera del Puerto Deportivo de Benalmádena.', actualizado: '2026-06' },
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
    { titulo: 'Listado de consejeros 2023-2027', url: doc('/wp-content/uploads/2026/01/consejeros-2023-2027.pdf'), formato: 'PDF · 133 KB' },
  ] as Documento[],
};

/**
 * Organigrama estructural de plazas (fuente: «Organigrama RPT», junio de 2026,
 * organigrama-260622.pdf) encabezado por el Consejo de Administración y el
 * Consejero Delegado (cargos de la página de Organigrama). `plazas`: número
 * entre paréntesis en el documento.
 */
export interface Nodo { id: string; titulo: string; plazas?: number; nombre?: string; nivel: 'gobierno' | 'direccion' | 'area' | 'equipo'; enlaces?: Documento[]; hijos?: Nodo[] }
export const arbolOrganigrama: Nodo = {
  id: 'consejo', titulo: 'Consejo de Administración', nivel: 'gobierno',
  nombre: 'Presidente: Juan Antonio Lara Martín',
  hijos: [{
    id: 'consejero', titulo: 'Consejero Delegado', nivel: 'gobierno',
    nombre: 'José Luis Bergillos Roldán',
    hijos: [
      { id: 'explotacion', titulo: 'Dirección de Explotación', plazas: 1, nivel: 'direccion', hijos: [
        { id: 'mantenimiento', titulo: 'Encargado/a de Mantenimiento', plazas: 1, nivel: 'area', hijos: [
          { id: 'of-mantenimiento', titulo: 'Oficiales de Mantenimiento', plazas: 5, nivel: 'equipo' },
        ] },
        { id: 'sistemas', titulo: 'Responsable de Sistemas de Gestión', plazas: 1, nivel: 'area', hijos: [
          { id: 'administrativos', titulo: 'Administrativas/os', plazas: 5, nivel: 'equipo' },
        ] },
        { id: 'logistica', titulo: 'Jefe/a de Logística', plazas: 1, nivel: 'area' },
        { id: 'servicio', titulo: 'Jefe/a de Servicio', plazas: 1, nivel: 'area', hijos: [
          { id: 'marineria', titulo: 'Oficiales de Marinería', plazas: 15, nivel: 'equipo' },
          { id: 'comerciales', titulo: 'Controlador/a de Actividades Comerciales', plazas: 1, nivel: 'equipo' },
        ] },
        { id: 'contabilidad', titulo: 'Contabilidad', plazas: 1, nivel: 'area' },
        { id: 'financiero', titulo: 'Controlador/a Financiero/a', plazas: 1, nivel: 'area' },
      ] },
      { id: 'tecnica', titulo: 'Dirección Técnica', plazas: 1, nivel: 'direccion', hijos: [
        { id: 'oficina-1', titulo: 'Oficina Técnica', plazas: 1, nivel: 'area' },
        { id: 'oficina-2', titulo: 'Oficina Técnica', plazas: 1, nivel: 'area' },
      ] },
    ],
  }],
};
/** Consejo de Administración (relación facilitada por el Puerto, diciembre de 2026). */
export const consejeros: { nombre: string; cargo?: string }[] = [
  { nombre: 'D. Juan Antonio Lara Martín', cargo: 'Presidente' },
  { nombre: 'D. José Luis Bergillos Roldán', cargo: 'Consejero-Delegado' },
  { nombre: 'Dª María Presentación Aguilera Crespillo' },
  { nombre: 'D. Agustín Calderón Gutiérrez' },
  { nombre: 'D. Antoine Miranda de Fazio' },
  { nombre: 'D. Enrique San Miguel Manzanares' },
  { nombre: 'D. Manuel Arroyo García' },
  { nombre: 'D. Juan Francisco Fernández López' },
  { nombre: 'D. Enrique García Moreno' },
  { nombre: 'D. Ignacio Ruz Hernández-Pinzón', cargo: 'Secretario no consejero' },
];
/** Total de plazas del organigrama (suma de los números del documento). */
export const totalPlazas = (n: Nodo = arbolOrganigrama): number => (n.plazas ?? 0) + (n.hijos ?? []).reduce((s, h) => s + totalPlazas(h), 0);

/** Perfil del contratante en la Plataforma de Contratación del Sector Público (Ley 9/2017). */
export const perfilContratante =
  'https://contrataciondelestado.es/wps/portal/plataforma/perfil_contratante/lista_perfiles/!ut/p/z1/hYzNCoJAFIWfxQeIe_2bweVoakqQPzg1dxMDRgyluQgJn74h2lpndzjf-YDgBDTq2Vz10zxGfQcFivhZyLQWReRj3lQpenHDWZAdbEXoBv0yg1kuPbRAQKaPJ1BuxBlG3HetUBFbFaAHEo7_ELIzrkSg_dMHCf0kkKWsWFvkiMUu2-47N8TcY1_gh2MaynlJNrdaOM4bJDSgtQ!!/dz/d5/L2dBISEvZ0FBIS9nQSEh/';

const PLACSP = 'https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=';

/**
 * Datos de cada expediente leídos de su ficha en la PLACSP el 1 de diciembre de 2026:
 * estado de la licitación, presupuesto base sin impuestos (€) y tipo de contrato.
 */
const PLACSP_DATOS: Record<string, [string, string, string]> = {"T0IEB2bczFakU02jNGj1Fw%3D%3D": ["Evaluación", "341.618,56", "Obras"], "eqIc4suK270IYE3ZiZ%2BxmQ%3D%3D": ["Evaluación", "112.500,00", "Servicios"], "UG6cd%2BhXc%2F%2FVGIpKDxgsAQ%3D%3D": ["Evaluación", "121.900,00", "Servicios"], "VvrxBb7svM0UqXM96WStVA%3D%3D": ["Evaluación", "192.000,00", "Servicios"], "w5%2Bqbw8El5U%2FbjW6njtWLw%3D%3D": ["Evaluación", "488.000,00", "Servicios"], "sv5sf1O6l6D%2B3JAijKO%2Bkg%3D%3D": ["Evaluación", "312.000,00", "Servicios"], "ZfAUrnkQgNDI8aL3PRS10Q%3D%3D": ["Anulada", "312.000,00", "Servicios"], "5v8NkJrVn6Y%2FbjW6njtWLw%3D%3D": ["Anulada", "488.000,00", "Servicios"], "hRgxetaNPO4kJPJS%2BPS9vg%3D%3D": ["Evaluación", "133.136,85", "Suministros"], "iOQ5YGtXPFpVq4S9zvaQpQ%3D%3D": ["Evaluación", "76.978,35", "Obras"], "rmaGnVBGo6uFlFRHfEzEaw%3D%3D": ["Evaluación", "192.000,00", "Servicios"], "7ky5tE1RfqzkY6rls5tG9A%3D%3D": ["Adjudicada", "22.901,00", "Suministros"], "Omi8ZaKO7lvmnwcj%2BxbdTg%3D%3D": ["Evaluación", "966.193,31", "Servicios"], "u64jJZ1QwRIIYE3ZiZ%2BxmQ%3D%3D": ["Evaluación", "242.880,00", "Suministros"], "eKmo2aapAmd9PLkba5eRog%3D%3D": ["Evaluación", "131.287,48", "Servicios"], "nXisDA8oNp%2FzAq95uGTrDQ%3D%3D": ["Resuelta", "59.900,00", "Servicios"], "6rg8MaINLtkadbH3CysQuQ%3D%3D": ["Evaluación", "99.400,00", "Suministros"], "ZaqKLNga8pDi0Kd8%2Brcp6w%3D%3D": ["Evaluación", "44.081,76", "Obras"], "AtRkaLz%2BSKI2wEhQbcAqug%3D%3D": ["Evaluación", "252.780,00", "Servicios"], "qit0zKqBHsOTylGzYmBF9Q%3D%3D": ["Evaluación", "266.500,00", "Servicios"], "GNbkItT%2FKjqLAncw3qdZkA%3D%3D": ["Anulada", "252.780,00", "Servicios"], "lZX1mQuRubgadbH3CysQuQ%3D%3D": ["Evaluación", "85.168,21", "Servicios"], "1iqspyXqyUpSYrkJkLlFdw%3D%3D": ["Evaluación", "95.000,00", "Servicios"], "opVCD7jWkbF9PLkba5eRog%3D%3D": ["Adjudicada", "56.100,00", "Servicios"], "uPpHh5xBrT2ExvMJXBMHHQ%3D%3D": ["Evaluación", "214.600,00", "Servicios"], "4s2tPN%2BJHhJ4zIRvjBVCSw%3D%3D": ["Resuelta", "74.800,00", "Servicios"], "aIyxxjtUVipVYjgxA4nMUw%3D%3D": ["Evaluación", "81.112,59", "Suministros"], "RkP1GhUsfZT%2B3JAijKO%2Bkg%3D%3D": ["Evaluación", "59.671,00", "Servicios"], "JZEAT9mP4217h85%2Fpmmsfw%3D%3D": ["Evaluación", "1.066.666,67", "Suministros"], "4JrAh5Qj72Auf4aBO%2BvQlQ%3D%3D": ["Evaluación", "118.800,00", "Servicios"], "UrkIL9Gy2%2FUBPRBxZ4nJ%2Fg%3D%3D": ["Evaluación", "28.000,00", "Servicios"], "NZWaNQwl7KIBPRBxZ4nJ%2Fg%3D%3D": ["Anulada", "28.000,00", "Servicios"], "le3TwjKbM%2B2XQV0WE7lYPw%3D%3D": ["Anuncio Previo", "28.000,00", "Servicios"], "W1COl8cKVbyFQ%2FlhRK79lA%3D%3D": ["Evaluación", "50.000,00", "Servicios"], "i3aVDOBCVQzI8aL3PRS10Q%3D%3D": ["Publicada", "99.000,00", "Servicios"], "EHFl82HC1l2kU02jNGj1Fw%3D%3D": ["Publicada", "154.440,00", "Servicios"], "GJGekXHomMlJ8Trn0ZPzLw%3D%3D": ["Publicada", "36.400,00", "Servicios"], "7TwkPQrwnCSsNfRW6APEDw%3D%3D": ["Publicada", "8.643.364,09", "Obras"], "tzzPvskre%2FBWhbmkna2nXQ%3D%3D": ["Publicada", "4.500.000,00", "Suministros"], "LIN9xXy0Lyk3vLk2DU2Ddg%3D%3D": ["Evaluación", "24.793,39", "Suministros"], "x2bcdf3o%2FPoS7pcxhTeWOg%3D%3D": ["Evaluación", "99.000,00", "Servicios"], "65lBUxy%2F02Xmnwcj%2BxbdTg%3D%3D": ["Evaluación", "197.745,74", "Obras"], "0b0cEJK9BDL9pbnDwlaUlg%3D%3D": ["Evaluación", "40.000,00", "Servicios"], "BodTfeySCSc%2FbjW6njtWLw%3D%3D": ["Evaluación", "5.267.461,10", "Servicios"], "d7LvUtAFqKO9Hd5zqvq9cg%3D%3D": ["Evaluación", "313.000,00", "Concesión de Servicios"], "ornr%2FKpAnx4Xhk1FZxEyvw%3D%3D": ["Evaluación", "4.500.000,00", "Suministros"], "8Ohrec7LrRQ3vLk2DU2Ddg%3D%3D": ["Evaluación", "147.109,29", "Obras"], "T5DIflkCh3XN3k3tjedSGw%3D%3D": ["Evaluación", "75.300,00", "Suministros"], "YJ9UlKrUw9g%2B1TMyIiZmzw%3D%3D": ["Evaluación", "2.790.024,65", "Obras"], "1FY1JB5%2FijTyoM4us5k4vw%3D%3D": ["Evaluación", "643.867,15", "Obras"], "TcYCRVCss7XCfVQHDepjGQ%3D%3D": ["Evaluación", "120.000,00", "Servicios"]};
export const PLACSP_FECHA = '2026-12-01';
/** Procedimiento, fin del plazo de ofertas y objeto del contrato (expedientes de 2026, leídos de la PLACSP). */
const PLACSP_DETALLE: Record<string, [string, string, string]> = {"i3aVDOBCVQzI8aL3PRS10Q%3D%3D": ["Abierto simplificado", "18/12/2026 23:59", "Redacción del Proyecto de Construcción de la Reurbanización de la Calle La Fragata-Puerto Deportivo de Benalmádena dirección de obra y coordinación de seguridad y salud."], "EHFl82HC1l2kU02jNGj1Fw%3D%3D": ["Abierto", "10/12/2026 23:59", "Servicios de mantenimiento de las instalaciones subacuáticas del Puerto Deportivo de Benalmádena"], "GJGekXHomMlJ8Trn0ZPzLw%3D%3D": ["Abierto", "10/12/2026 23:59", "Servicio de Auditoría financiera de las cuentas anuales del Puerto Deportivo de Benalmádena S.A.M. para los ejercicios 2026,2027,2028 y 2029 con la posibilidad de una prorroga de un año para el ejercicio 2030."], "7TwkPQrwnCSsNfRW6APEDw%3D%3D": ["Abierto", "31/12/2026 23:59", "El objeto del contrato es la ejecución de las OBRAS DE REMODELACION DE LA RED DE INSTALACIONES DEL PUERTO, según el «Proyecto Básico y de Ejecución de Remodelación de las instalaciones del Puerto de Benalmádena»"], "tzzPvskre%2FBWhbmkna2nXQ%3D%3D": ["Abierto", "15/12/2026 23:59", "Suministro de combustible a la Estación de Servicio del Puerto Deportivo de Benalmádena, incluido el abanderamiento de la estación y el mantenimiento integral de la instalación, de conformidad con el Pliego de Prescripciones Técnicas Particulares (PPTP), que rige esta contratación"], "LIN9xXy0Lyk3vLk2DU2Ddg%3D%3D": ["Abierto simplificado", "04/11/2026 23:59", "Suministro e instalación de 10 Torretas de suministro de servicios (agua y electricidad) para amarres en el Puerto Deportivo de Benalmádena comprendiendo el suministro de los equipos, su instalación y puesta en funcionamiento, conforme a las características técnicas, unidades y ubicación que se detallan en el Pliego de Prescripciones Técnicas Particulares (PPTP)."], "x2bcdf3o%2FPoS7pcxhTeWOg%3D%3D": ["Abierto simplificado", "12/10/2026 23:59", "Redacción del Proyecto de Construcción de la «Reurbanización de la calle La Fragata-Puerto Deportivo de Benalmádena», dirección de obra y coordinación de seguridad y salud."], "65lBUxy%2F02Xmnwcj%2BxbdTg%3D%3D": ["Abierto simplificado", "14/09/2026 23:59", "Obras de Traslado del Centro de Entrega y Abonado Denominado CT-1 desde su ubicación junto al Centro Náutico al Nuevo Emplazamiento dentro del Puerto Deportivo de Benalmádena"], "0b0cEJK9BDL9pbnDwlaUlg%3D%3D": ["Abierto simplificado", "27/08/2026 23:59", "Suministro, Montaje y Desmontaje de la Iluminación Navideña en las Instalaciones del Puerto Deportivo de Benalmádena 2026"], "BodTfeySCSc%2FbjW6njtWLw%3D%3D": ["Abierto", "15/10/2026 23:59", "Explotación Integral del varadero, marina seca, movimiento de embarcaciones y dependencias adscritas del Puerto Deportivo de Benalmadena"], "d7LvUtAFqKO9Hd5zqvq9cg%3D%3D": ["Abierto", "23/07/2026 23:59", "Trabajos de desguace de un artefacto flotante en el Puerto Deportivo de Benalmádena (Málaga)"], "ornr%2FKpAnx4Xhk1FZxEyvw%3D%3D": ["Abierto", "09/09/2026 23:59", "Suministro de combustible a la Estación de Servicio del Puerto Deportivo de Benalmádena"], "8Ohrec7LrRQ3vLk2DU2Ddg%3D%3D": ["Abierto simplificado", "14/07/2026 14:00", "Obras de Traslado del Centro de Entrega y Abonado Denominado CT-1 desde su ubicación junto al Centro Náutico al Nuevo emplazamiento dentro del Puerto Deportivo de Benalmádena"], "T5DIflkCh3XN3k3tjedSGw%3D%3D": ["Abierto simplificado", "11/06/2026 23:59", "Suministro e Instalación de seis barreras para control de accesos en el Puerto Deportivo de Benalmadena, S.A.M."], "YJ9UlKrUw9g%2B1TMyIiZmzw%3D%3D": ["Abierto", "30/06/2026 23:59", "Obra de Reforma de los Edificios del Centro Náutico en el Puerto Deportivo de Benalmádena (Málaga)."], "1FY1JB5%2FijTyoM4us5k4vw%3D%3D": ["Abierto simplificado", "16/06/2026 23:59", "Obras de Traslados de los Centros de Transformación de distribución nº 6714 y 6716 desde su ubicación en la playa de malapesquera al nuevo emplazamiento dentro del Puerto Deportivo de Benalmádena"], "TcYCRVCss7XCfVQHDepjGQ%3D%3D": ["Abierto", "06/04/2026 14:00", "Gestión Integral de Recursos Humanos, confección de nóminas, seguros sociales y asesoramiento laboral integral"], "T0IEB2bczFakU02jNGj1Fw%3D%3D": ["Abierto simplificado", "13/02/2026 23:59", "Obras de adecuación y recalce de muelle para el atraque de embarcaciones turísticas en el Puerto Deportivo de Benalmádena"]};

/** Agrupación de los estados de la PLACSP en los filtros del pliego. */
export type GrupoExp = 'abiertas' | 'curso' | 'adjudicadas' | 'anuladas';
export const GRUPOS_EXP: Record<GrupoExp, string> = { abiertas: 'Abiertas', curso: 'En curso', adjudicadas: 'Adjudicadas', anuladas: 'Anuladas' };
const grupoDe = (estado: string): GrupoExp =>
  /plazo|publicada/i.test(estado) ? 'abiertas' : /adjudicada|resuelta|formalizada/i.test(estado) ? 'adjudicadas' : /anulada|desierta|desistid/i.test(estado) ? 'anuladas' : 'curso';

/** Expedientes publicados: [título, idEvl, año]. El año se deduce de la referencia del expediente. */
export const expedientes: { titulo: string; url: string; anio: number; estado?: string; grupo?: GrupoExp; importe?: string; tipo?: string; procedimiento?: string; plazo?: string; objeto?: string }[] = (
  [
    ["20.26 Proyecto de reurbanización de la calle La Fragata", 'i3aVDOBCVQzI8aL3PRS10Q%3D%3D', 2026],
    ["18.26 Mantenimiento de instalaciones subacuáticas", 'EHFl82HC1l2kU02jNGj1Fw%3D%3D', 2026],
    ["17.26 Auditoría financiera de las cuentas del puerto", 'GJGekXHomMlJ8Trn0ZPzLw%3D%3D', 2026],
    ["16.26 Obras de remodelación de la red de instalaciones del puerto", '7TwkPQrwnCSsNfRW6APEDw%3D%3D', 2026],
    ["15.26 Suministro de combustible (2)", 'tzzPvskre%2FBWhbmkna2nXQ%3D%3D', 2026],
    ["14.26 Suministro e instalación de torretas", 'LIN9xXy0Lyk3vLk2DU2Ddg%3D%3D', 2026],
    ["12.26 Reurbanización de la calle La Fragata", 'x2bcdf3o%2FPoS7pcxhTeWOg%3D%3D', 2026],
    ["11.26 Traslado del CT-1", '65lBUxy%2F02Xmnwcj%2BxbdTg%3D%3D', 2026],
    ["10.26 Iluminación navideña 2026", '0b0cEJK9BDL9pbnDwlaUlg%3D%3D', 2026],
    ["9.26 Concesión del varadero", 'BodTfeySCSc%2FbjW6njtWLw%3D%3D', 2026],
    ["8.26 Desguace del artefacto flotante «Willow»", 'd7LvUtAFqKO9Hd5zqvq9cg%3D%3D', 2026],
    ["7.26 Suministro de combustible a la estación de servicio", 'ornr%2FKpAnx4Xhk1FZxEyvw%3D%3D', 2026],
    ["6.26 Traslado del CT-1", '8Ohrec7LrRQ3vLk2DU2Ddg%3D%3D', 2026],
    ["5.26 Instalación de barreras de control de accesos", 'T5DIflkCh3XN3k3tjedSGw%3D%3D', 2026],
    ["4.26 Reforma de los edificios del Centro Náutico", 'YJ9UlKrUw9g%2B1TMyIiZmzw%3D%3D', 2026],
    ["3.26 Traslado de centros de transformación", '1FY1JB5%2FijTyoM4us5k4vw%3D%3D', 2026],
    ["2.26 Gestión de recursos humanos del puerto", 'TcYCRVCss7XCfVQHDepjGQ%3D%3D', 2026],
    ['1.26 Adecuación y recalce de muelle', 'T0IEB2bczFakU02jNGj1Fw%3D%3D', 2026],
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
).map(([titulo, id, anio]) => {
  const x = PLACSP_DATOS[id];
  const y = PLACSP_DETALLE[id];
  return { titulo, url: PLACSP + id, anio, ...(x ? { estado: x[0], grupo: grupoDe(x[0]), importe: x[1], tipo: x[2] } : {}), ...(y ? { procedimiento: y[0], plazo: y[1], objeto: y[2] } : {}) };
});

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
  d.url.match(/\/(?:uploads|docs)\/(\d{4})\/(\d{2})\//)?.slice(1, 3).join('-') ??
  d.url.match(/edicto=(\d{4})(\d{2})\d{2}/)?.slice(1, 3).join('-') ?? null; // BOP: fecha del edicto

/**
 * Procesos de selección. `estado` y `situacion`: los indica el puerto (revisión de
 * diciembre de 2026); si faltan, el estado se deduce de los documentos. `publicada`:
 * fecha (AAAA-MM-DD) o, si solo se conoce el mes, AAAA-MM. Documentos de las bolsas
 * de 2026: puertobenalmadena.es/convocatorias-y-tramites/bolsa-de-empleo.
 */
export interface Convocatoria { slug: string; puesto: string; publicada: string; estado?: EstadoConvocatoria; situacion?: string; documentos: Documento[] }
export const estadoConv = (c: Convocatoria): EstadoConvocatoria => c.estado ?? estadoDe(c.documentos);
/** Fecha del documento (AAAA-MM-DD) si se conoce, o el mes de subida. */
export const fechaDoc = (d: Documento) => d.fecha ?? mesDoc(d);
export const convocatorias: Convocatoria[] = [
  {
    slug: 'controlador-financiero',
    puesto: '1 plaza de Controlador/a Financiero/a',
    publicada: '2026-09-01',
    estado: 'abierta' as EstadoConvocatoria,
    situacion: 'Iniciado. Pendiente de fecha de examen.',
    documentos: [
      { titulo: 'Publicación en el BOP', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/09/Bop.pdf', formato: 'PDF', fecha: '2026-09-01' },
      { titulo: 'Bases de la convocatoria', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/09/DOC010926-01092026110819.pdf', formato: 'PDF' },
      { titulo: 'Anexo de subsanación de las bases', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/09/Anexo-Subsanacion-Bases-CF.pdf', formato: 'PDF', fecha: '2026-09-13' },
      { titulo: 'Solicitud del proceso de selección', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/04/Solicitud-bolsas.pdf', formato: 'PDF' },
    ] as Documento[],
  },
  {
    slug: 'bolsa-administrativo',
    puesto: 'Bolsa de Administrativo/a',
    publicada: '2026-04',
    estado: 'resolucion' as EstadoConvocatoria,
    situacion: 'En proceso de resolución.',
    documentos: [
      { titulo: 'Publicación en el BOP', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/04/BOP.pdf', formato: 'PDF' },
      { titulo: 'Bases de la convocatoria', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/04/BOLSA-ADMINISTRATIVO.pdf', formato: 'PDF' },
      { titulo: 'Solicitud del proceso de selección', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/04/Solicitud-bolsas.pdf', formato: 'PDF' },
      { titulo: 'Tribunal calificador', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/TRIBUNAL-BOLSA-ADMINISTRATIVO-2026.pdf', formato: 'PDF' },
      { titulo: 'Listado provisional de admitidos y excluidos', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/LISTADO-PROVISIONAL-ADMIN-CORREC.pdf', formato: 'PDF' },
      { titulo: 'Listado definitivo de admitidos y excluidos', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/10/LISTADO-DEFINITIVO-DE-ADMITIDOS-BOLSA-DE-ADMINISTRATIVO.pdf', formato: 'PDF', fecha: '2026-10-23' },
      { titulo: 'Convocatoria de la 1.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/10/CONVOCATORIA-1a-PRUEBA-BOLSA-DE-ADMINISTRATIVO.pdf', formato: 'PDF' },
      { titulo: 'Puntuación provisional de la 1.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/11/PUNTUACIONES-PROVISIONALES-1a-PRUEBA-BOLSA-ADMINISTRATIVO-06.11.26.pdf', formato: 'PDF', fecha: '2026-11-06' },
      { titulo: 'Plantilla de respuestas', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/11/RESPUESTAS-CORRECTAS-EXAMEN-TIPO-TEST-1a-PRUEBA-ADMINISTRATIVO-6.11.26.pdf', formato: 'PDF', fecha: '2026-11-06' },
      { titulo: 'Examen con respuestas', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/11/EXAMEN-COMPLETO-CON-RESPUESTAS.pdf', formato: 'PDF' },
      { titulo: 'Convocatoria de la 2.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/11/CONVOCATORIA-2a-PRUEBA-LISTADO-DEFINITIVO.pdf', formato: 'PDF' },
      { titulo: 'Puntuación provisional de la 2.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/12/PUNTUACIONES-PROVISIONALES-2a-PRUEBA.pdf', formato: 'PDF', fecha: '2026-12-01' },
      // 16/12/2026: enviados por Eduardo Cabello. Se enlazan desde la web en producción (PDF con datos de
      // aspirantes, servidos con noindex); no se suben a este repositorio porque es público.
      { titulo: 'Puntuación definitiva de la 2.ª prueba', url: 'https://puertobenalmadena.es/empleo/administrativo/08-puntuaciones-definitivas-2-prueba.pdf', formato: 'PDF', fecha: '2026-12-16' },
      { titulo: 'Puntuación provisional de la fase de concurso', url: 'https://puertobenalmadena.es/empleo/administrativo/09-puntuaciones-provisionales-fase-de-concurso.pdf', formato: 'PDF', fecha: '2026-12-16' },
    ] as Documento[],
  },
  {
    slug: 'bolsa-oficial-1-mantenimiento',
    puesto: 'Bolsa de Oficial 1.ª de Mantenimiento',
    publicada: '2026-04',
    estado: 'cerrada' as EstadoConvocatoria,
    situacion: 'Cerrado. Bolsa creada.',
    documentos: [
      { titulo: 'Publicación en el BOP', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/04/BOP.pdf', formato: 'PDF' },
      { titulo: 'Bases de la convocatoria', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/04/BOLSA-OFICIAL-1a-MANTENIMIENTO.pdf', formato: 'PDF' },
      { titulo: 'Solicitud del proceso de selección', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/04/Solicitud-bolsas.pdf', formato: 'PDF' },
      { titulo: 'Tribunal calificador', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/TRIBUNAL-BOLSA-MANTENIMIENTO.pdf', formato: 'PDF' },
      { titulo: 'Listado provisional de admitidos y excluidos', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/LISTADOS-ADMITIDOS-Y-EXCLUIDOS-MANTENIMIENTO.pdf', formato: 'PDF' },
      { titulo: 'Listado definitivo de admitidos', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/LISTADO-DEFINITIVO-ADMITIDOS-MANT.pdf', formato: 'PDF' },
      { titulo: 'Convocatoria de la 1.ª prueba (natación)', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/Piscina.pdf', formato: 'PDF' },
      { titulo: 'Resultados de la 1.ª prueba (natación)', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/MANTENIMIENTO-1a-PRUEBA-NATACION.pdf', formato: 'PDF' },
      { titulo: 'Resolución de alegaciones de la 1.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/ESTIMACION-ALEGACIONES-1a-PRUEBA-Y-FECHA-DE-REPETICION-mantenimiento_removed.pdf', formato: 'PDF' },
      { titulo: 'Convocatoria de la 2.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/07/MANTENIMIENTO-1a-PRUEBA.pdf', formato: 'PDF' },
      { titulo: 'Resolución de alegaciones', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/07/ESTIMACION-ALEGACION-1a-PRUEBA-Mario-Fernandez-Marquez-mantenimiento.pdf', formato: 'PDF' },
      { titulo: 'Puntuación provisional de la 2.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/07/PUNTUACION-PROVISIONAL-2a-PRUEBA-OFICIAL-1a-MANTENIMIENTO.pdf', formato: 'PDF' },
      { titulo: 'Puntuación definitiva de la 2.ª prueba y convocatoria de la 3.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/08/PUNTUACION-DEFINITIVA-2a-PRUEBA-OFICIAL-1a-MANTENIMIENTO-Y-CONVOCATORIA-3a-PRUEBA.pdf', formato: 'PDF', fecha: '2026-08-05' },
      { titulo: 'Puntuación provisional de la 3.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/08/PUNTUACION-PROVISIONAL-3a-PRUEBA-OFICIAL-1a-MANTENIMIENTO.pdf', formato: 'PDF', fecha: '2026-08-21' },
      { titulo: 'Puntuación provisional de la fase de concurso', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/08/PUNTUACION-PROVISIONAL-FASE-CONCURSO-OFICIAL-1a-MANTENIMIENTO.pdf', formato: 'PDF', fecha: '2026-08-21' },
      { titulo: 'Puntuación definitiva de la 3.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/09/PUNTUACION-DEFINITIVA-3a-PRUEBA-OFICIAL-1a-MANTENIMIENTO.pdf', formato: 'PDF', fecha: '2026-09-30' },
      { titulo: 'Puntuación definitiva de la fase de concurso', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/09/PUNTUACION-DEFINITIVA-FASE-CONCURSO-OFICIAL-1a-MANTENIMIENTO.pdf', formato: 'PDF', fecha: '2026-09-30' },
      { titulo: 'Certificado de aprobación de la bolsa', url: url('docs/2026/09/certificado-aprobacion-bolsa-mantenimiento.pdf'), formato: 'PDF', fecha: '2026-09-30' },
    ] as Documento[],
  },
  {
    slug: 'bolsa-oficial-1-marineria',
    puesto: 'Bolsa de Oficial 1.ª de Marinería',
    publicada: '2026-04',
    estado: 'cerrada' as EstadoConvocatoria,
    situacion: 'Cerrado. Bolsa creada.',
    documentos: [
      { titulo: 'Publicación en el BOP', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/04/BOP.pdf', formato: 'PDF' },
      { titulo: 'Bases de la convocatoria', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/04/BOLSA-OFICIAL-1a-MARINERIA.pdf', formato: 'PDF' },
      { titulo: 'Solicitud del proceso de selección', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/04/Solicitud-bolsas.pdf', formato: 'PDF' },
      { titulo: 'Tribunal calificador', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/TRIIBUNAL-BOLSA-MARINERIA.pdf', formato: 'PDF' },
      { titulo: 'Listado provisional de admitidos y excluidos', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/LISTADOS-ADMITIDOS-Y-EXCLUIDOS-MARINERIA.pdf', formato: 'PDF' },
      { titulo: 'Listado definitivo de admitidos', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/LISTADO-DEFINITIVO-ADMITIDOS-MARINE.pdf', formato: 'PDF' },
      { titulo: 'Convocatoria de la 1.ª prueba (natación)', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/Piscina.pdf', formato: 'PDF' },
      { titulo: 'Resultados de la 1.ª prueba (natación)', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/MARINERIA-1a-PRUEBA-NATACION.pdf', formato: 'PDF' },
      { titulo: 'Resolución de alegaciones', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/06/ESTIMACION-ALEGACIONES-1a-PRUEBA-Y-FECHA-DE-REPETICION-Marineria.pdf', formato: 'PDF' },
      { titulo: 'Convocatoria de la 2.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/07/MARINERIA-1a-PRUEBA.pdf', formato: 'PDF' },
      { titulo: 'Puntuación provisional de la 2.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/07/PUNTUACION-PROVISIONAL-2a-PRUEBA-OFICIAL-1a-MARINERIA.pdf', formato: 'PDF' },
      { titulo: 'Puntuación definitiva de la 2.ª prueba y convocatoria de la 3.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/08/PUNTUACION-DEFINITIVA-2a-PRUEBA-OFICIAL-1a-MARINERIA-Y-CONVOCTORIA-3a-PRUEBA.pdf', formato: 'PDF', fecha: '2026-08-05' },
      { titulo: 'Puntuación provisional de la 3.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/08/PUNTUACION-PROVISIONAL-3a-PRUEBA-OFICIAL-1a-MARINERIA.pdf', formato: 'PDF', fecha: '2026-08-21' },
      { titulo: 'Puntuación provisional de la fase de concurso', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/08/PUNTUACION-PROVISIONAL-FASE-CONCURSO-OFICIAL-1a-MARINERIA.pdf', formato: 'PDF', fecha: '2026-08-21' },
      { titulo: 'Puntuación definitiva de la 3.ª prueba', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/09/PUNTUACION-DEFINITIVA-3a-PRUEBA-FASE-OPOSICION-OFICIAL-1a-MARINARIA.pdf', formato: 'PDF', fecha: '2026-09-30' },
      { titulo: 'Puntuación definitiva de la fase de concurso', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/09/PUNTUACION-DEFINITIVA-FASE-CONCURSO-OFICIAL-1a-MARINERIA.pdf', formato: 'PDF', fecha: '2026-09-30' },
      { titulo: 'Certificado de aprobación de la bolsa', url: 'https://eag3dmvuqj8.exactdn.com/wp-content/uploads/2026/09/CERTIFICADO-APROBACION-BOLSA-DE-MARINERIA.pdf', formato: 'PDF', fecha: '2026-09-30' },
    ] as Documento[],
  },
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
  { titulo: 'Censo de actividades', url: doc('/wp-content/uploads/2026/01/CENSO-ACTIVIDADES.pdf'), formato: 'PDF · 320 KB' },
];

/** Datos para atención al ciudadano (facilitados por el puerto, diciembre de 2026). */
export const atencionCiudadano = [
  { etiqueta: 'Información general', correo: 'info@puertobenalmadena.es' },
  { etiqueta: 'Dirección', correo: 'direccion@puertobenalmadena.es' },
  { etiqueta: 'Consejero Delegado', correo: 'joseluis.bergillos@benalmadena.es' },
  { etiqueta: 'Registro', correo: 'registro@puertobenalmadena.es' },
];

export const regulacionCharter: Documento[] = [
  { titulo: 'Instrucciones Normativa Lista 6', url: doc('/wp-content/uploads/2026/03/Instrucciones-Normativa-Lista-6.pdf'), formato: 'PDF · 186 KB' },
];

export const listaEspera: Documento[] = [
  { titulo: 'Lista de espera de amarres', url: doc('/wp-content/uploads/2026/06/LISTA-DE-ESPERA-WEB.pdf'), formato: 'PDF · 226 KB' },
];

/**
 * Categorías del pliego (Ley 19/2013 y Ley 1/2014 de Andalucía) con lo que hay
 * publicado en cada una. Lo que no tiene documentos se muestra como tal.
 */
export interface Categoria { id: string; titulo: string; items: { texto: string; href: string; externo?: boolean }[] }
export const categorias: Categoria[] = [
  { id: 'institucional', titulo: 'Institucional y organizativa', items: [
    { texto: 'Organigrama y Consejo de Administración', href: 'transparencia/organigrama/' },
    { texto: 'Empleo: procesos de selección y bolsa', href: 'empleo/' },
    { texto: 'Listado de consejeros 2023-2027', href: 'transparencia/organigrama/#consejo' },
    { texto: 'Datos para atención al ciudadano', href: 'transparencia/atencion-al-ciudadano/' },
  ] },
  { id: 'normativa', titulo: 'Normativa', items: [
    { texto: 'Estatutos del Puerto Deportivo de Benalmádena', href: doc('/wp-content/uploads/2026/01/ESTATUTOS-DEL-PUERTO_compressed.pdf'), externo: true },
    { texto: 'Regulación chárter', href: 'transparencia/regulacion-charter/' },
  ] },
  { id: 'economica', titulo: 'Económica y presupuestaria', items: [
    { texto: 'Presupuestos anuales', href: 'transparencia/presupuestos/' },
    { texto: 'Informes de auditoría', href: 'transparencia/presupuestos/' },
    { texto: 'Inmovilizado material', href: 'transparencia/presupuestos/' },
  ] },
  { id: 'contratos', titulo: 'Contratos, convenios y subvenciones', items: [
    { texto: 'Perfil del contratante y expedientes', href: 'transparencia/contratacion/' },
  ] },
  { id: 'retribuciones', titulo: 'Retribuciones', items: [

  ] },
  { id: 'otros', titulo: 'Otra información', items: [
    { texto: 'Listas de espera', href: 'transparencia/amarres/' },
    { texto: 'Censo de actividades', href: doc('/wp-content/uploads/2026/01/CENSO-ACTIVIDADES.pdf'), externo: true },
    { texto: 'Documentación', href: 'transparencia/documentacion/' },
  ] },
];

/** Inventario de todos los documentos del portal (para la descarga en CSV y Excel). */
export const inventario = (): { bloque: string; titulo: string; formato: string; url: string }[] => [
  ...documentacion.map((d) => ({ bloque: 'Documentación', ...d })),
  ...presupuestos.map((d) => ({ bloque: 'Presupuestos', ...d })),
  ...auditorias.map((d) => ({ bloque: 'Auditorías', ...d })),
  ...regulacionCharter.map((d) => ({ bloque: 'Regulación chárter', ...d })),
  ...listaEspera.map((d) => ({ bloque: 'Listas de espera', ...d })),
  ...convocatorias.flatMap((c) => c.documentos.map((d) => ({ bloque: `Empleo · ${c.puesto}`, ...d }))),
].map(({ bloque, titulo, formato, url: u }) => ({ bloque, titulo, formato, url: absoluta(u) }));
/** Enlace completo (con dominio) para las descargas en CSV y Excel. */
const absoluta = (u: string) => (/^https?:/.test(u) ? u : new URL(u, import.meta.env.SITE ?? 'https://somos-dondigital.github.io').href);
