/**
 * Puntos de interés y servicios del puerto, según el PLANO OFICIAL del Puerto
 * (leyenda numerada 1-16 + iconos de servicio).
 *
 * Capa independiente del directorio de locales (data/locales.ts): se dibuja
 * sobre el mismo plano pero no comparte datos, para no afectar a los comercios.
 *
 * Coordenadas:
 *  - [REAL] GPS facilitado por el Puerto (Ángel, WhatsApp dic. 2026).
 *  - [APROX] posición estimada a partir del plano oficial, pendiente de que el
 *    Puerto nos pase el GPS exacto (puntos 2, 3, 15, 2.º desfibrilador, 2.ª
 *    farmacia, aparcamientos, taxi, bus, súper, centro comercial y baños
 *    públicos). Marcadas abajo con APROX.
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
  /** Foto del punto (ruta dentro de public/). Solo atractivos con imagen propia; los servicios genéricos usan su icono. */
  foto?: string;
}

export const gruposServicio: Record<GrupoServicio, { nombre: string; color: string }> = {
  info: { nombre: 'Información y oficinas', color: '#14365C' },
  transporte: { nombre: 'Aparcamiento y transporte', color: '#1F3A93' },
  salud: { nombre: 'Salud', color: '#2E8B57' },
  comercio: { nombre: 'Comercios y súper', color: '#C0392B' },
  aseo: { nombre: 'Aseos y servicios', color: '#2A6CC2' },
  atractivo: { nombre: 'Puntos de interés', color: '#7A4DA6' },
};

export const puntosInteres: PuntoInteres[] = [
  // Información y oficinas
  { id: 'capitania', nombre: 'Capitanía (oficinas) y gasolinera', grupo: 'info', icono: 'ancla', lat: 36.594106, lng: -4.512331 }, // 1 REAL
  { id: 'correos', nombre: 'Correos', grupo: 'info', icono: 'sobre', lat: 36.598696, lng: -4.517865 }, // 5 REAL
  { id: 'atencion-ciudadano', nombre: 'Oficina de Atención al Ciudadano', grupo: 'info', icono: 'info', lat: 36.5995, lng: -4.51712 }, // 7 REAL

  // Puntos de interés (leyenda numerada)
  { id: 'centro-nautico', nombre: 'Centro Náutico', grupo: 'atractivo', icono: 'estrella', lat: 36.595116, lng: -4.514726 }, // 2 REAL
  { id: 'escuela-buceo', nombre: 'Escuela de Buceo (Nautilus)', grupo: 'atractivo', icono: 'estrella', lat: 36.59724, lng: -4.509589, foto: 'img/locales/academia-nautica-nautilus.jpg' }, // 3 REAL
  { id: 'escuela-buceo-crespo', nombre: 'Escuela de Buceo (Crespo)', grupo: 'atractivo', icono: 'estrella', lat: 36.594893, lng: -4.514584 }, // 3 REAL (club náutico)
  { id: 'sea-life', nombre: 'Sea Life (Parque Submarino)', grupo: 'atractivo', icono: 'estrella', lat: 36.596551, lng: -4.515147, destino: 'Sea Life Benalmádena' }, // 4 REAL
  { id: 'escuela-vela', nombre: 'Escuela Municipal de Vela', grupo: 'atractivo', icono: 'estrella', lat: 36.594512, lng: -4.514576 }, // 6 REAL
  { id: 'varadero', nombre: 'Varadero de Benalmádena', grupo: 'atractivo', icono: 'estrella', lat: 36.59706, lng: -4.508903, foto: 'img/locales/varadero-benalmadena.jpg' }, // 8 REAL
  { id: 'islas-levante', nombre: 'Islas de levante', grupo: 'atractivo', icono: 'estrella', lat: 36.597558, lng: -4.512871 }, // 10 REAL
  { id: 'islas-poniente', nombre: 'Islas de poniente', grupo: 'atractivo', icono: 'estrella', lat: 36.596034, lng: -4.514479 }, // 11 REAL
  { id: 'pueblo-marinero', nombre: 'Pueblo marinero', grupo: 'atractivo', icono: 'estrella', lat: 36.597831, lng: -4.510578 }, // 12 REAL
  { id: 'darsena-levante', nombre: 'Dársena de levante', grupo: 'atractivo', icono: 'estrella', lat: 36.597731, lng: -4.512412 }, // 13 REAL
  { id: 'darsena-poniente', nombre: 'Dársena de poniente', grupo: 'atractivo', icono: 'estrella', lat: 36.595992, lng: -4.514796 }, // 14 REAL
  { id: 'noria', nombre: 'Noria', grupo: 'atractivo', icono: 'estrella', lat: 36.597558, lng: -4.509795, foto: 'img/locales/noria-mirador-princess.jpg' }, // 15 REAL

  // Aseos y servicios
  { id: 'duchas-9a', nombre: 'Duchas y aseos de usuarios', grupo: 'aseo', icono: 'ducha', lat: 36.594998, lng: -4.514081 }, // 9 REAL
  { id: 'duchas-9b', nombre: 'Duchas y aseos de usuarios', grupo: 'aseo', icono: 'ducha', lat: 36.597856, lng: -4.510013 }, // 9 REAL
  { id: 'banos-kaleidos', nombre: 'Baños de pago (Kaleidos)', grupo: 'aseo', icono: 'wc', lat: 36.597238, lng: -4.511693 }, // REAL
  { id: 'lavanderia', nombre: 'Lavandería', grupo: 'aseo', icono: 'lavanderia', lat: 36.596727, lng: -4.512167 }, // 16 REAL
  { id: 'banos-pub-1', nombre: 'Baños públicos', grupo: 'aseo', icono: 'wc', lat: 36.5986786, lng: -4.5103846 }, // REAL
  { id: 'banos-pub-2', nombre: 'Baños públicos', grupo: 'aseo', icono: 'wc', lat: 36.5957365, lng: -4.5156223 }, // REAL

  // Salud
  { id: 'farmacia-1', nombre: 'Farmacia', grupo: 'salud', icono: 'cruz', lat: 36.597794, lng: -4.513755 }, // REAL
  { id: 'farmacia-2', nombre: 'Farmacia Costa del Sol', grupo: 'salud', icono: 'cruz', lat: 36.5993817, lng: -4.5172004 }, // REAL
  { id: 'desfibrilador-capitania', nombre: 'Desfibrilador', grupo: 'salud', icono: 'dea', lat: 36.59412, lng: -4.512172 }, // junto a 1 (REAL)
  { id: 'desfibrilador-levante', nombre: 'Desfibrilador', grupo: 'salud', icono: 'dea', lat: 36.597435, lng: -4.509467 }, // puerta varadero (REAL)

  // Aparcamiento y transporte
  { id: 'parking-solymar', nombre: 'Aparcamiento (Solymar)', grupo: 'transporte', icono: 'P', lat: 36.5991734, lng: -4.5176281 }, // REAL
  { id: 'parking-norte', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5986336, lng: -4.5129474 }, // REAL
  { id: 'parking-marina', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5969963, lng: -4.5118514 }, // REAL (Parking Marina)
  { id: 'parking-central', nombre: 'Aparcamiento central', grupo: 'transporte', icono: 'P', lat: 36.596052, lng: -4.5113934 }, // REAL (Aparcamiento Central)
  { id: 'parking-sur', nombre: 'Aparcamiento', grupo: 'transporte', icono: 'P', lat: 36.5951543, lng: -4.5134182 }, // REAL
  { id: 'parking-exterior', nombre: 'Aparcamiento exterior (espigón)', grupo: 'transporte', icono: 'P', lat: 36.5955424, lng: -4.5097207 }, // REAL (Aparcamiento Exterior)
  { id: 'parking-levante', nombre: 'Aparcamiento de Puerto Marina', grupo: 'transporte', icono: 'P', lat: 36.5976654, lng: -4.5097895 }, // REAL
  { id: 'parking-espigon-oeste', nombre: 'Aparcamiento (espigón)', grupo: 'transporte', icono: 'P', lat: 36.5936, lng: -4.5116 }, // espigón oeste
  { id: 'taxi', nombre: 'Parada de taxi', grupo: 'transporte', icono: 'T', lat: 36.597228, lng: -4.515073 }, // REAL (frente al C. comercial)
  { id: 'taxi-principal', nombre: 'Parada de taxi (principal)', grupo: 'transporte', icono: 'T', lat: 36.598282, lng: -4.513071 }, // REAL
  { id: 'taxi-solimar', nombre: 'Parada de taxi (Solimar)', grupo: 'transporte', icono: 'T', lat: 36.598195, lng: -4.517894 }, // REAL
  { id: 'bus', nombre: 'Parada de autobús (Málaga)', grupo: 'transporte', icono: 'B', lat: 36.599238, lng: -4.516917 }, // REAL
  { id: 'bus-fuengirola', nombre: 'Parada de autobús (Fuengirola)', grupo: 'transporte', icono: 'B', lat: 36.599178, lng: -4.517255 }, // REAL

  // Comercios y súper (APROX, según plano)
  { id: 'centro-comercial', nombre: 'Centro comercial', grupo: 'comercio', icono: 'cc', lat: 36.597195, lng: -4.51476 }, // REAL
  { id: 'super-1', nombre: 'Supermercado (Carrefour)', grupo: 'comercio', icono: 'S', lat: 36.598442, lng: -4.518091 }, // REAL
  { id: 'super-2', nombre: 'Supermercado (Supercor Express)', grupo: 'comercio', icono: 'S', lat: 36.5970708, lng: -4.5149271 }, // REAL
];
