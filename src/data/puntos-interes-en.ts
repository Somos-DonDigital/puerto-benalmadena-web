/** Traducciones al inglés de los puntos de interés (data/puntos-interes.ts). */
import type { GrupoServicio } from './puntos-interes';

export const gruposServicioEn: Record<GrupoServicio, string> = {
  info: 'Information & offices',
  transporte: 'Parking & transport',
  salud: 'Health',
  comercio: 'Shops & supermarket',
  aseo: 'Toilets & services',
};

/** Nombre en inglés por id de punto. */
export const nombresServicioEn: Record<string, string> = {
  capitania: 'Harbour Master & petrol station',
  correos: 'Post office',
  'atencion-ciudadano': 'Public Attention Office',
  'duchas-levante': 'Showers & toilets',
  'duchas-centro': 'Showers & toilets',
  'banos-levante': 'Public toilets',
  'banos-centro': 'Public toilets',
  lavanderia: 'Laundry',
  'parking-levante': 'Parking',
  'parking-darsena': 'Parking',
  'parking-centro': 'Parking',
  'parking-poniente': 'Parking',
  'parking-nautico': 'Parking',
  taxi: 'Taxi rank',
  bus: 'Bus stop',
  'farmacia-1': 'Pharmacy',
  'farmacia-2': 'Pharmacy',
  'desfibrilador-1': 'Defibrillator',
  'desfibrilador-2': 'Defibrillator',
  'centro-comercial': 'Shopping centre',
  'super-1': 'Supermarket',
  'super-2': 'Supermarket',
};
