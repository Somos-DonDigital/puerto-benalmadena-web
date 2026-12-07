/**
 * Datos generales del Puerto Deportivo de Benalmádena.
 *
 * Fuente: web actual (puertobenalmadena.trabajando.online), páginas de
 * Contacto, Aviso legal y pie de página. Cuando se conecte el CMS (Payload),
 * este archivo se sustituye por la colección «Ajustes del sitio».
 */

export const site = {
  nombre: 'Puerto Deportivo de Benalmádena',
  razonSocial: 'Puerto Deportivo de Benalmádena, S.A.',
  cif: 'A-29791605',
  lema: 'Donde el mar lo une todo.',
  direccion: {
    linea: 'Edificio Capitanía, Av. Juan Sebastián Elcano, s/n',
    cp: '29630',
    localidad: 'Benalmádena',
    provincia: 'Málaga',
  },
  telefono: '+34 952 577 022',
  telefonoHref: 'tel:+34952577022',
  email: 'info@puertobenalmadena.es',
  /** Coordenadas de Capitanía (enlace «Ruta en Apple Maps» de la web actual). */
  coordenadas: { lat: 36.594139, lng: -4.512456 },
  rutas: {
    google: 'https://maps.app.goo.gl/wcSWNpzrx7njJCa36',
    apple:
      'https://maps.apple.com/place?address=Av.%20Juan%20Sebastian%20Elcano,%20s/n,%2029630%20Benalm%C3%A1dena,%20M%C3%A1laga,%20Espa%C3%B1a&coordinate=36.594139,-4.512456&name=Puerto%20Deportivo%20De%20Benalm%C3%A1dena',
  },
  redes: [
    { nombre: 'Instagram', url: 'https://www.instagram.com/puertobenalmadena/' },
    { nombre: 'TikTok', url: 'https://www.tiktok.com/@puertobenalmadena' },
    { nombre: 'Facebook', url: 'https://www.facebook.com/PDBenalmadena/' },
    { nombre: 'LinkedIn', url: 'https://www.linkedin.com/company/puerto-deportivo-de-benalm%C3%A1dena/' },
    { nombre: 'X', url: 'https://x.com/pdbenalmadena' },
  ],
  /** Canal de denuncias externo (Ley 2/2023), enlazado desde Transparencia. */
  canalDenuncias: 'https://canaldenuncia.datagestion.net/puertodeportivobenalmadena',
  windy: 'https://www.windy.com/36.599/-4.512?36.525,-4.512,11',
  /** Cifras de la portada de la web actual (actualizadas por el puerto en dic. 2026). */
  cifras: [
    { valor: 1035, etiqueta: 'amarres' },
    { valor: 3075, etiqueta: 'barcos al año' },
    { valor: 269861, etiqueta: 'm² de instalaciones' },
  ],
  /** Certificados con su distintivo (imágenes de la web actual). */
  certificados: [
    { nombre: 'Bandera Azul', logo: 'img/certificados/bandera-azul.png' },
    { nombre: 'ISO 9001', logo: 'img/certificados/iso-9001.png' },
    { nombre: 'ISO 14001', logo: 'img/certificados/iso-14001.png' },
    { nombre: 'ISO 45001', logo: 'img/certificados/iso-45001.png' },
  ],
  /**
   * Cámaras en directo del puerto. La señal se sirve en HLS (.m3u8) a través
   * del proveedor meteo365. El visor abre el flujo con nuestro propio
   * reproductor (sin iframes). El proveedor restringe la reproducción al
   * dominio del puerto: en otros dominios muestra la imagen de respaldo.
   */
  camaras: [
    {
      id: 'bocana',
      nombre: 'Bocana',
      embed: 'https://embed.meteo365.es/hafen?p=puertobenalmadena&parts=cam&cam=benalmadenabocana&solo=1',
      portada: 'https://webcam.meteo365.es/livecams/benalmadenabocana/current.webp',
    },
    {
      id: 'marina',
      nombre: 'Marina',
      embed: 'https://embed.meteo365.es/hafen?p=puertobenalmadena&parts=cam&cam=benalmadenamarina&solo=1',
      portada: 'https://webcam.meteo365.es/livecams/benalmadenamarina/current.webp',
    },
  ],
  /** Mapa interactivo de viento, rachas y olas (iframe de meteo365, sin clave). */
  mapaMeteo: 'https://embed.meteo365.es/karte?lat=36.594144&lon=-4.512327&z=11&set=hafen&layer=wind&units=knots',
} as const;

/** Menú principal. Las rutas son relativas a la base del sitio (ver `url()`). */
export const menuPrincipal = [
  { texto: 'Servicios', href: 'servicios/' },
  { texto: 'Tarifas', href: 'tarifas/' },
  { texto: 'Restauración', href: 'restauracion/' },
  { texto: 'Tiendas', href: 'tiendas/' },
  { texto: 'Eventos y noticias', href: 'eventos-y-noticias/' },
  { texto: 'Contacto', href: 'contacto/' },
];

/** Accesos de la barra institucional superior. */
export const menuInstitucional = [
  { texto: 'Portal de Transparencia', href: 'transparencia/' },
  { texto: 'Contratación', href: 'transparencia/contratacion/' },
  { texto: 'Empleo', href: 'empleo/' },
  { texto: 'Canal de denuncias', href: site.canalDenuncias, externo: true },
];

/** Columnas del pie de página. */
export const columnasPie = [
  {
    titulo: 'Navegantes',
    enlaces: [
      { texto: 'Gestión de amarres', href: 'servicios/#amarres' },
      { texto: 'Tarifas 2026', href: 'tarifas/' },
      { texto: 'Solicitud de puerto base', href: 'solicitud-de-puerto-base/' },
      { texto: 'Listas de espera', href: 'transparencia/amarres/' },
      { texto: 'Servicios de varadero', href: 'servicios/#varadero' },
      { texto: 'Chárter náutico', href: 'servicios/#charter' },
    ],
  },
  {
    titulo: 'Disfruta el puerto',
    enlaces: [
      { texto: 'Restauración', href: 'restauracion/' },
      { texto: 'Tiendas', href: 'tiendas/' },
      { texto: 'Plano del puerto', href: 'directorio/' },
      { texto: 'Eventos y noticias', href: 'eventos-y-noticias/' },
      { texto: 'Cámara en directo', href: 'camara/' },
    ],
  },
  {
    titulo: 'Portal de Transparencia',
    enlaces: [
      { texto: 'Organigrama', href: 'transparencia/organigrama/' },
      { texto: 'Contratación', href: 'transparencia/contratacion/' },
      { texto: 'Presupuestos', href: 'transparencia/presupuestos/' },
      { texto: 'Empleo y convocatorias', href: 'empleo/' },
      { texto: 'Documentación', href: 'transparencia/documentacion/' },
      { texto: 'Regulación chárter', href: 'transparencia/regulacion-charter/' },
    ],
  },
  {
    titulo: 'Contacto',
    enlaces: [
      { texto: 'Formulario de contacto', href: 'contacto/' },
      { texto: 'Cómo llegar', href: 'contacto/#como-llegar' },
      { texto: 'info@puertobenalmadena.es', href: 'mailto:info@puertobenalmadena.es' },
      { texto: '+34 952 577 022', href: 'tel:+34952577022' },
    ],
  },
];

export const enlacesLegales = [
  { texto: 'Aviso legal', href: 'aviso-legal/' },
  { texto: 'Política de privacidad', href: 'politica-de-privacidad/' },
  { texto: 'Política de cookies', href: 'politica-de-cookies/' },
  { texto: 'Declaración de accesibilidad', href: 'accesibilidad/' },
  { texto: 'Créditos', href: 'creditos/' },
];

/** Pie en inglés: mismas columnas; Transparencia y textos legales se publican en español. */
export const columnasPieEn = [
  { titulo: 'Sailors', enlaces: [
    { texto: 'Berth management', href: 'en/services/#amarres' },
    { texto: '2026 rates', href: 'en/rates/' },
    { texto: 'Home berth application', href: 'en/home-berth/' },
    { texto: 'Berth waiting list (ES)', href: 'transparencia/amarres/' },
    { texto: 'Boatyard services', href: 'en/services/#varadero' },
    { texto: 'Boat charter', href: 'en/services/#charter' },
  ] },
  { titulo: 'Enjoy the marina', enlaces: [
    { texto: 'Restaurants', href: 'en/restaurants/' },
    { texto: 'Shops', href: 'en/shops/' },
    { texto: 'Marina map', href: 'en/marina-map/' },
    { texto: 'Events & news', href: 'en/events/' },
    { texto: 'Live camera', href: 'en/live-camera/' },
  ] },
  { titulo: 'Transparency', enlaces: [
    { texto: 'Transparency portal', href: 'en/transparency/' },
    { texto: 'Procurement (ES)', href: 'transparencia/contratacion/' },
    { texto: 'Jobs (ES)', href: 'empleo/' },
    { texto: 'Budgets (ES)', href: 'transparencia/presupuestos/' },
  ] },
  { titulo: 'Contact', enlaces: [
    { texto: 'Contact form', href: 'en/contact/' },
    { texto: 'How to get here', href: 'en/contact/#como-llegar' },
    { texto: 'info@puertobenalmadena.es', href: 'mailto:info@puertobenalmadena.es' },
    { texto: '+34 952 577 022', href: 'tel:+34952577022' },
  ] },
];
export const enlacesLegalesEn = [
  { texto: 'Legal notice (ES)', href: 'aviso-legal/' },
  { texto: 'Privacy policy (ES)', href: 'politica-de-privacidad/' },
  { texto: 'Cookie policy (ES)', href: 'politica-de-cookies/' },
  { texto: 'Accessibility statement (ES)', href: 'accesibilidad/' },
  { texto: 'Credits (ES)', href: 'creditos/' },
];
