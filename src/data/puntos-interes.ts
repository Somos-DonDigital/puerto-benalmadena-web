/**
 * Puntos de interés y servicios del puerto (parking, aseos, capitanía, farmacia,
 * y atractivos como Sea Life, las islas, el pueblo marinero…).
 *
 * Capa independiente del directorio de locales (data/locales.ts): se dibuja
 * sobre el mismo plano pero no comparte datos, para no afectar a los comercios.
 *
 * Origen de las coordenadas:
 *  - REALES (facilitadas por el Puerto por WhatsApp, dic. 2026): correos,
 *    atención al ciudadano, farmacia, lavandería, los baños, el varadero y
 *    todos los atractivos (Sea Life, escuela de vela, islas, pueblo marinero,
 *    dársenas).
 *  - APROXIMADAS, pendientes de confirmar por el Puerto: capitanía, duchas,
 *    aparcamientos, taxi, autobús, desfibriladores, centro comercial y súper
 *    (el Puerto aún no ha pasado su ubicación exacta).
 */

/** Grupo de servicio: decide color e icono, siguiendo la leyenda del plano. */
export type GrupoServicio = 'info' | 'transporte' | 'salud' | 'comercio' | 'aseo' | 'atractivo';

export interface PuntoInteres {
  id: string;
  nombre: string;
  grupo: GrupoServicio;
  /** Clave del glifo del marcador (ver GLIFOS en scripts/plano.ts). */
  icono: string;
  lat: number;
  lng: number;
  /** Destino textual para «Cómo llegar» (Google lo geolocaliza con precisión). Si falta, se usan las coordenadas. */
  destino?: string;
}

export const gruposServicio: Record<GrupoServicio, { nombre: string; color: string }> = {
  info: { nombre: 'Información y oficinas', color: '#14365C' },
  transporte: { nombre: 'Aparcamiento y transporte', color: '#1F3A93' },
  salud: { nombre: 'Salud', color: '#2E8B57' },
  comercio: { nombre: 'Comercios y súper', color: '#C0392B' },
  aseo: { nombre: 'Aseos y servicios', color: '#2A6CC2' },
  atractivo: { nombre: 'Qué ver en el puerto', color: '#7A4DA6' },
};

export const puntosInteres: PuntoInteres[] = [
  // Información y oficinas (coordenadas reales)
  { id: 'capitania', nombre: 'Capitanía y gasolinera', grupo: 'info', icono: 'ancla', lat: 36.5956, lng: -4.5152, destino: 'Capitanía Puerto Deportivo de Benalmádena' },
  { id: 'correos', nombre: 'Correos', grupo: 'info', icono: 'sobre', lat: 36.598696, lng: -4.517865 },
  { id: 'atencion-ciudadano', nombre: 'Oficina de Atención al Ciudadano', grupo: 'info', icono: 'info', lat: 36.5995, lng: -4.51712 },
  // Aseos y servicios
  { id: 'duchas-levante', nombre: 'Duchas y aseos de usuarios', grupo: 'aseo', icono: 'ducha', lat: 36.5985, lng: -4.5123 },
  { id: 'duchas-centro', nombre: 'Duchas y aseos de usuarios', grupo: 'aseo', icono: 'ducha', lat: 36.5978, lng: -4.5114 },
  { id: 'banos-varadero', nombre: 'Baños (varadero)', grupo: 'aseo', icono: 'wc', lat: 36.597856, lng: -4.510013 },
  { id: 'banos-kaleidos', nombre: 'Baños de pago (Kaleidos)', grupo: 'aseo', icono: 'wc', lat: 36.597238, lng: -4.511693 },
  { id: 'banos-poniente', nombre: 'Baños', grupo: 'aseo', icono: 'wc', lat: 36.594998, lng: -4.514081 },
  { id: 'lavanderia', nombre: 'Lavandería', grupo: 'aseo', icono: 'lavanderia', lat: 36.596727, lng: -4.512167 },
  // Aparcamiento y transporte (posición aproximada, pendiente del Puerto)
  { id: 'parking-levante', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5982, lng: -4.5112 },
  { id: 'parking-darsena', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5979, lng: -4.5123 },
  { id: 'parking-centro', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5972, lng: -4.5127 },
  { id: 'parking-poniente', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5964, lng: -4.5136 },
  { id: 'parking-nautico', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.597, lng: -4.5115 },
  { id: 'taxi', nombre: 'Parada de taxi', grupo: 'transporte', icono: 'T', lat: 36.59735, lng: -4.51095 },
  { id: 'bus', nombre: 'Parada de autobús', grupo: 'transporte', icono: 'B', lat: 36.5969, lng: -4.5106 },
  // Salud
  { id: 'farmacia-1', nombre: 'Farmacia', grupo: 'salud', icono: 'cruz', lat: 36.597794, lng: -4.513755 },
  { id: 'farmacia-2', nombre: 'Farmacia', grupo: 'salud', icono: 'cruz', lat: 36.5979, lng: -4.5121 },
  { id: 'desfibrilador-1', nombre: 'Desfibrilador', grupo: 'salud', icono: 'dea', lat: 36.59845, lng: -4.51205 },
  { id: 'desfibrilador-2', nombre: 'Desfibrilador', grupo: 'salud', icono: 'dea', lat: 36.5962, lng: -4.5133 },
  // Comercios y súper (posición aproximada, pendiente del Puerto)
  { id: 'centro-comercial', nombre: 'Centro comercial', grupo: 'comercio', icono: 'cc', lat: 36.5968, lng: -4.5112 },
  { id: 'super-1', nombre: 'Supermercado', grupo: 'comercio', icono: 'S', lat: 36.59665, lng: -4.51075 },
  { id: 'super-2', nombre: 'Supermercado', grupo: 'comercio', icono: 'S', lat: 36.5964, lng: -4.511 },
  // Qué ver en el puerto (coordenadas reales)
  { id: 'sea-life', nombre: 'Sea Life Benalmádena', grupo: 'atractivo', icono: 'estrella', lat: 36.596551, lng: -4.515147, destino: 'Sea Life Benalmádena' },
  { id: 'escuela-vela', nombre: 'Escuela de vela', grupo: 'atractivo', icono: 'estrella', lat: 36.594512, lng: -4.514576 },
  { id: 'varadero', nombre: 'Varadero', grupo: 'atractivo', icono: 'estrella', lat: 36.59706, lng: -4.508903 },
  { id: 'isla-levante', nombre: 'Isla de levante', grupo: 'atractivo', icono: 'estrella', lat: 36.597558, lng: -4.512871 },
  { id: 'isla-poniente', nombre: 'Isla de poniente', grupo: 'atractivo', icono: 'estrella', lat: 36.596034, lng: -4.514479 },
  { id: 'pueblo-marinero', nombre: 'Pueblo marinero', grupo: 'atractivo', icono: 'estrella', lat: 36.597831, lng: -4.510578 },
  { id: 'darsena-levante', nombre: 'Dársena de levante', grupo: 'atractivo', icono: 'estrella', lat: 36.597731, lng: -4.512412 },
  { id: 'darsena-levante-2', nombre: 'Dársena de levante', grupo: 'atractivo', icono: 'estrella', lat: 36.595992, lng: -4.514796 },
];
