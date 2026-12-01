/**
 * Tarifas 2026 del Puerto Deportivo de Benalmádena.
 * Fuente: página «Tarifas» de la web actual. Importes en euros, IVA no incluido.
 * Se conservan los cuatro decimales publicados.
 */

/** T.1 Tarifas diarias de alquiler de amarres: [eslora, manga, alta, baja]. */
export const amarresDiarios: [number, number, number, number][] = [
  [6, 2, 6.5933, 5.1629],
  [6, 2.15, 8.3039, 5.4319],
  [6, 2.5, 10.3259, 5.6899],
  [8, 3, 12.4662, 7.7767],
  [10, 3.5, 17.4354, 9.4329],
  [12, 3.8, 21.5341, 11.9823],
  [15, 4.5, 31.9242, 19.5869],
  [18, 4.8, 40.9488, 25.8793],
  [20, 5.2, 47.951, 31.8597],
  [26, 5.8, 53.0071, 36.5207],
  [30, 6.5, 69.3773, 48.9514],
];

/** Exceso de medidas: mismas columnas que la tabla anterior. */
export const excesoMedidas: [number, number, number, number][] = [
  [6, 2, 0.5494, 0.4302],
  [6, 2.15, 0.6436, 0.4211],
  [6, 2.5, 0.6885, 0.3793],
  [8, 3, 0.5194, 0.324],
  [10, 3.5, 0.4981, 0.2694],
  [12, 3.8, 0.4722, 0.2628],
  [15, 4.5, 0.4731, 0.2902],
  [18, 4.8, 0.474, 0.2995],
  [20, 5.2, 0.4611, 0.3063],
  [26, 5.8, 0.3514, 0.2422],
  [30, 6.5, 0.3558, 0.2511],
];

export const condiciones = [
  'Estos precios no incluyen suministro de agua y de electricidad.',
  'Las tarifas diarias se multiplicarán por el coeficiente 1,2 durante los tres primeros días en estancias inferiores a 30 días.',
  'Los barcos con bandera española o extranjera están sujetos a la Tasa 0. Ayuda a la navegación.',
  'A las embarcaciones multicasco se incrementará en un 50 % la tarifa correspondiente a su eslora. Consultar precios y disponibilidad.',
  'Se considera pago anticipado aquel que se realiza en un plazo de 48 h desde la solicitud.',
];

export const descuentosPagoAnticipado = [
  { contrato: 'Mensual', descuento: '3 %' },
  { contrato: 'Trimestral', descuento: '6 %' },
  { contrato: 'Semestral', descuento: '12 %' },
  { contrato: 'Anual', descuento: '24 %' },
];

/** T.4 Servicios y suministros. */
export const suministros = {
  electricidad: {
    conContador: { precio: 0.4732, unidad: 'kWh' },
    sinContador: [
      ['Barcos mayores de 15 m', 4.0982],
      ['Barcos mayores de 12 m', 3.0869],
      ['Barcos mayores de 10 m', 2.0867],
      ['Barcos mayores de 8 m', 1.5918],
      ['Barcos mayores de 6 m', 1.068],
    ] as [string, number][],
  },
  agua: {
    conContador: { precio: 1.5454, unidad: 'm³' },
    sinContador: [
      ['Barcos mayores de 15 m', 1.0647],
      ['Barcos mayores de 12 m', 0.8282],
      ['Barcos mayores de 10 m', 0.656],
      ['Barcos mayores de 8 m', 0.4086],
      ['Barcos mayores de 6 m', 0.2365],
    ] as [string, number][],
  },
  enchufes: [
    ['De 32 A', 130.3198],
    ['De 16 A y 5 vástagos', 108.6418],
    ['De 16 A y 3 vástagos', 86.9409],
    ['De 16 A y 5 vástagos (Zetac)', 28.9461],
  ] as [string, number][],
  /** Suministro eléctrico bonificado para embarcaciones con base en el puerto (sin contador, €/día). */
  electricidadBonificada: [
    ['Barcos mayores de 6 m', 0.0847],
    ['Barcos mayores de 8 m', 0.1693],
    ['Barcos mayores de 10 m', 0.2822],
    ['Barcos mayores de 12 m', 0.4234],
    ['Veleros mayores de 13 m', 0.4234],
    ['Barcos a motor mayores de 13 m', 0.5644],
    ['Barcos mayores de 14 m', 0.7055],
  ] as [string, number][],
};

/** Formatea un importe con el número de decimales publicado y coma decimal. */
export const euros = (n: number, decimales = 4, locale = 'es-ES') =>
  n.toLocaleString(locale, { minimumFractionDigits: decimales, maximumFractionDigits: decimales });

/** Versión en inglés de los textos de tarifas (importes idénticos). */
export const condicionesEn = [
  'These prices do not include water or electricity.',
  'Daily rates are multiplied by a coefficient of 1.2 for the first three days of stays shorter than 30 days.',
  'Spanish and foreign-flagged boats are subject to Tasa 0 (aids to navigation fee).',
  'For multihulls, the rate for their length is increased by 50 %. Please ask for prices and availability.',
  'Advance payment means payment made within 48 hours of the request.',
];
export const descuentosEn: Record<string, string> = { Mensual: 'Monthly', Trimestral: 'Quarterly', Semestral: 'Six-monthly', Anual: 'Annual' };
/** Etiquetas de suministros en inglés. */
export const suministroEn = (s: string) =>
  s.replace('Barcos a motor mayores de', 'Motor boats over').replace('Veleros mayores de', 'Sailing boats over').replace('Barcos mayores de', 'Boats over')
    .replace(/^De 32 A$/, '32 A').replace(/^De 16 A y (\d) vástagos/, '16 A, $1-pin');
