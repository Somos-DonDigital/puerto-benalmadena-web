/**
 * Puntos de interés y servicios del puerto (parking, aseos, capitanía, farmacia…).
 *
 * Capa independiente del directorio de locales (data/locales.ts): se dibuja
 * sobre el mismo plano pero no comparte datos, para no afectar a los comercios.
 *
 * Origen: plano oficial de puntos de interés facilitado por el Puerto (dic. 2026).
 * IMPORTANTE: el plano es una foto aérea sin coordenadas; las posiciones de
 * abajo son APROXIMADAS y están pendientes de ajustar sobre el mapa. El nombre
 * y la categoría sí son los oficiales.
 */

/** Grupo de servicio: decide color e icono, siguiendo la leyenda del plano. */
export type GrupoServicio = 'info' | 'transporte' | 'salud' | 'comercio' | 'aseo';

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
};

export const puntosInteres: PuntoInteres[] = [
  // Información y oficinas
  { id: 'capitania', nombre: 'Capitanía y gasolinera', grupo: 'info', icono: 'ancla', lat: 36.5956, lng: -4.5152, destino: 'Capitanía Puerto Deportivo de Benalmádena' },
  { id: 'correos', nombre: 'Correos', grupo: 'info', icono: 'sobre', lat: 36.59705, lng: -4.51035, destino: 'Correos Puerto Marina Benalmádena' },
  { id: 'atencion-ciudadano', nombre: 'Oficina de Atención al Ciudadano', grupo: 'info', icono: 'info', lat: 36.5972, lng: -4.51055 },
  // Aseos y servicios
  { id: 'duchas-levante', nombre: 'Duchas y aseos de usuarios', grupo: 'aseo', icono: 'ducha', lat: 36.5985, lng: -4.5123 },
  { id: 'duchas-centro', nombre: 'Duchas y aseos de usuarios', grupo: 'aseo', icono: 'ducha', lat: 36.5978, lng: -4.5114 },
  { id: 'banos-levante', nombre: 'Baños públicos', grupo: 'aseo', icono: 'wc', lat: 36.598, lng: -4.51175 },
  { id: 'banos-centro', nombre: 'Baños públicos', grupo: 'aseo', icono: 'wc', lat: 36.59735, lng: -4.5115 },
  { id: 'lavanderia', nombre: 'Lavandería', grupo: 'aseo', icono: 'lavanderia', lat: 36.59775, lng: -4.5116 },
  // Aparcamiento y transporte
  { id: 'parking-levante', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5982, lng: -4.5112 },
  { id: 'parking-darsena', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5979, lng: -4.5123 },
  { id: 'parking-centro', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5972, lng: -4.5127 },
  { id: 'parking-poniente', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5964, lng: -4.5136 },
  { id: 'parking-nautico', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.597, lng: -4.5115 },
  { id: 'taxi', nombre: 'Parada de taxi', grupo: 'transporte', icono: 'T', lat: 36.59735, lng: -4.51095 },
  { id: 'bus', nombre: 'Parada de autobús', grupo: 'transporte', icono: 'B', lat: 36.5969, lng: -4.5106 },
  // Salud
  { id: 'farmacia-1', nombre: 'Farmacia', grupo: 'salud', icono: 'cruz', lat: 36.597, lng: -4.51045 },
  { id: 'farmacia-2', nombre: 'Farmacia', grupo: 'salud', icono: 'cruz', lat: 36.5979, lng: -4.5121 },
  { id: 'desfibrilador-1', nombre: 'Desfibrilador', grupo: 'salud', icono: 'dea', lat: 36.59845, lng: -4.51205 },
  { id: 'desfibrilador-2', nombre: 'Desfibrilador', grupo: 'salud', icono: 'dea', lat: 36.5962, lng: -4.5133 },
  // Comercios y súper
  { id: 'centro-comercial', nombre: 'Centro comercial', grupo: 'comercio', icono: 'cc', lat: 36.5968, lng: -4.5112 },
  { id: 'super-1', nombre: 'Supermercado', grupo: 'comercio', icono: 'S', lat: 36.59665, lng: -4.51075 },
  { id: 'super-2', nombre: 'Supermercado', grupo: 'comercio', icono: 'S', lat: 36.5964, lng: -4.511 },
];
