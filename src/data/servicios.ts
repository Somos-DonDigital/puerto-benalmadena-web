/**
 * Servicios del puerto.
 * Fuente: página «Servicios» de la web actual (textos literales, ligeramente
 * ordenados). En el CMS: colección «Servicios».
 */

export interface Servicio {
  id: string;
  etiqueta: string;
  titulo: string;
  resumen: string;
  /** Párrafos completos para la página de servicios. */
  texto: string[];
  /** Lista opcional (p. ej. horarios). */
  lista?: string[];
  imagen: string;
  cta?: { texto: string; href: string };
}

export const servicios: Servicio[] = [
  {
    id: 'amarres',
    etiqueta: 'Amarres',
    titulo: 'Gestión de amarres',
    resumen: 'Amarres para distintas esloras, tanto para estancias cortas como para tu base permanente.',
    texto: [
      'Encontrar el lugar perfecto para tu barco es más fácil de lo que imaginas. Te ofrecemos una amplia variedad de amarres adaptados a diferentes esloras, tanto si estás de paso y buscas una estancia corta como si quieres convertir nuestro puerto en tu base permanente.',
      'Puedes consultar las plazas disponibles y las condiciones en nuestras oficinas, por teléfono o email, y solicitar tu puesto en la lista de espera con total comodidad. Si lo que buscas es un contrato de base, solo tienes que rellenar el formulario web y nuestro equipo de administración se pondrá en contacto contigo de inmediato.',
    ],
    imagen: 'img/locales/escuela-nautica-maritima-benalmadena.jpg',
    cta: { texto: 'Solicitud de puerto base', href: 'solicitud-de-puerto-base/' },
  },
  {
    id: 'capitania',
    etiqueta: 'Capitanía',
    titulo: 'Capitanía',
    resumen: 'Dirección, administración, mantenimiento y marinería, con horario según la temporada.',
    texto: [
      'Detrás de una gran experiencia en el mar, hay un equipo coordinado en tierra para que todo funcione a la perfección. En las oficinas de Capitanía encontrarás las dependencias de Dirección y todos nuestros departamentos esenciales: administración, mantenimiento y marinería. Estamos aquí para facilitarte las cosas y resolver cualquier gestión durante tu estancia.',
    ],
    lista: [
      'Temporada baja (noviembre a marzo): de 8:00 a 14:30 h',
      'Temporada media (abril, mayo, septiembre y octubre): de 8:00 a 17:30 h',
      'Temporada alta (junio, julio y agosto): de 8:00 a 19:30 h',
    ],
    imagen: 'img/portada/capitania.jpg',
  },
  {
    id: 'gasolinera',
    etiqueta: 'Combustible',
    titulo: 'Gasolinera 24 horas',
    resumen: 'Estación de combustible portuaria operativa las 24 horas del día.',
    texto: [
      'Para que nada interrumpa tu travesía, nuestra estación de combustible portuaria permanece operativa las 24 horas del día. Accede al servicio en el momento que lo necesites, sin restricciones horarias y con la máxima seguridad y comodidad. Tú solo preocúpate de disfrutar de la navegación.',
    ],
    imagen: 'img/portada/gasolinera.jpg',
  },
  {
    id: 'parking',
    etiqueta: 'Aparcamiento',
    titulo: 'Parking y recarga eléctrica',
    resumen: 'Tres zonas de aparcamiento vigiladas las 24 horas y dos puntos de recarga en la Zona de Varadero.',
    texto: [
      'Llegar al puerto, aparcar y empezar a disfrutar es todo uno. Disponemos de tres zonas de aparcamiento exclusivo dentro del recinto (dos exteriores y una subterránea) para que dejes tu coche a un paso de los barcos y de la zona de ocio. Tanto nuestro aparcamiento subterráneo como el de superficie están operativos y vigilados las 24 horas para tu total tranquilidad.',
      'Además, nos sumamos a la movilidad sostenible: ahora cuentas con dos puntos de recarga eléctrica en el parking descubierto de la Zona de Varadero. Así, mientras tú navegas, tu coche recupera energía para estar listo cuando regreses.',
    ],
    imagen: 'img/portada/vista-cenital.jpg',
  },
  {
    id: 'charter',
    etiqueta: 'Chárter',
    titulo: 'Chárter náutico',
    resumen: 'Alquila tu embarcación con o sin patrón, adaptada al tipo de navegación que buscas.',
    texto: [
      'La Costa del Sol se vive mejor desde el agua. Con nuestro servicio de chárter náutico, te lo ponemos muy fácil para que disfrutes del mar a tu medida. Alquila la embarcación perfecta, con o sin patrón, adaptada al tipo de navegación que buscas y siempre con las máximas garantías de seguridad.',
      '¿Eres profesional del sector? Si gestionas servicios de chárter y quieres operar en una base portuaria de primer nivel, te invitamos a colaborar con nosotros como proveedor autorizado. Solicita tu registro a través de nuestro formulario y consulta la normativa específica del puerto.',
    ],
    imagen: 'img/locales/carrera-yachting.jpg',
    cta: { texto: 'Regulación chárter', href: 'transparencia/regulacion-charter/' },
  },
  {
    id: 'varadero',
    etiqueta: 'Varadero',
    titulo: 'Servicios en varadero',
    resumen: 'Varadas, botaduras, limpiezas, patentes, reparaciones e invernaje.',
    texto: ['Varadas, botaduras, limpiezas, patentes, reparaciones, invernaje, etc.'],
    imagen: 'img/locales/varadero-benalmadena.jpg',
    cta: { texto: 'Llamar al varadero', href: 'tel:+34952564700' },
  },
];
