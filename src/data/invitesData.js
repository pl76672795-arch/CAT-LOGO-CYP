export const WA_PHONE = '51969277412';

export function waLink(msg) {
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;
}

export const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Catálogo (19)', to: '/catalogo' },
  { label: 'Demo Interactiva', to: '/funciones' },
  { label: 'Videos & Música', to: '/videos-musica' },
  { label: 'Precios y Combos', to: '/precios' },
  { label: '★ 1.er Modelo', to: '/primer-modelo', highlight: true },
  { label: 'Preguntas', to: '/preguntas' },
];

export const AUDIO_GUIDES = {
  '/': {
    title: 'Bienvenida Oficial + Canción CyP',
    subtitle: 'Narrador comercial y tema original de CyP Invitaciones',
    src: '/assets/audio/v2_presentacion_cyp.wav',
    needsBed: true,
    script: 'Bienvenido a CyP Invitaciones para Eventos. Explora 19 diseños reales en vivo para bodas, XV años, bautizos y cumpleaños con sobre animado, QR de Yape/Plin, grupo de WhatsApp para fotos, GPS y confirmación directa a tu celular.',
  },
  '/catalogo': {
    title: 'Guía del Catálogo en Vivo',
    subtitle: 'Cómo probar los 19 diseños reales antes de pedir',
    src: '/assets/audio/v2_guia_catalogo.wav',
    needsBed: true,
    script: 'Filtra por tu evento —Boda, XV años, Bautizo o Cumpleaños— y toca «Probar en vivo» para abrir la invitación real en tu celular. Si tu evento aún no está aquí, accede a la Promo Primer Modelo.',
  },
  '/funciones': {
    title: 'Guía de Funciones Interactivas',
    subtitle: 'Prueba el simulador de celular en tiempo real',
    src: '/assets/audio/guia_funciones.mp3',
    script: 'Toca cada botón a la izquierda para ver cómo tus invitados usarán el QR de Yape o Plin, el grupo de WhatsApp para fotos, el mapa GPS y la confirmación RSVP sin descargar ninguna app.',
  },
  '/videos-musica': {
    title: 'Videos 3D & Música Personalizada',
    subtitle: 'Escucha cómo suena una composición original para tu evento',
    src: '/assets/audio/guia_videos_musica.mp3',
    script: 'Los videos MP4 en 3D se envían al privado por WhatsApp para que veas la calidad real. Además, por solo 20 soles componemos una canción original dedicada con los nombres y fecha de tu evento.',
  },
  '/precios': {
    title: 'Guía de Tarifas y Combos',
    subtitle: 'Ahorra hasta S/ 30 con el Combo VIP Full',
    src: '/assets/audio/v2_guia_precios.wav',
    needsBed: true,
    script: 'Elige tu servicio individual o ahorra con el Combo Dúo a 100 soles y el Combo VIP Full con web, video y música personalizada a 110 soles. Usa el cotizador y envía tu pedido listo por WhatsApp.',
  },
  '/primer-modelo': {
    title: 'Promo Exclusiva Primer Modelo',
    subtitle: 'Estrena tu categoría desde S/ 50 o lleva los 3 a S/ 80',
    src: '/assets/audio/guia_primer_modelo.mp3',
    script: 'Si organizas una graduación, misa de honras, baby shower, primera comunión o aniversario, estrena categoría con tarifas especiales: web a 50 soles, video a 40, música a 10 o los 3 por solo 80 soles.',
  },
  '/preguntas': {
    title: 'Guía de Compra Segura 50/50',
    subtitle: 'Entrega en 24 a 48 h y correcciones incluidas',
    src: '/assets/audio/guia_preguntas.mp3',
    script: 'Trabajamos con total confianza: separas con el 50% por Yape o Plin, revisas tu vista previa con correcciones incluidas y cancelas el saldo cuando quede exactamente como la soñaste.',
  },
};

export const CATEGORIES = [
  { id: 'all', label: 'Todo (19)' },
  { id: 'bodas', label: 'Bodas' },
  { id: 'xv', label: 'XV años' },
  { id: 'bautizos', label: 'Bautizos' },
  { id: 'cumpleanos', label: 'Cumpleaños' },
  { id: 'otros', label: 'Más modelos' },
  { id: 'graduaciones', label: 'Graduaciones ★', isPromo: true },
  { id: 'misas', label: 'Misas y Honras ★', isPromo: true },
  { id: 'babyshower', label: 'Baby Shower' },
  { id: 'comunion', label: '1.ª Comunión ★', isPromo: true },
  { id: 'aniversarios', label: 'Aniversarios ★', isPromo: true },
  { id: 'corporativos', label: 'Corporativos ★', isPromo: true },
];

export const PROJECTS = [
  { id: 'boda-alex-diana', title: 'Boda Alex & Diana', category: 'bodas', categoryLabel: 'Boda', tag: 'Destacado', url: 'https://boda-alex-y-diana.netlify.app/', img: '/assets/card_boda_olivo.webp', styleNote: 'Estilo editorial olivo, dorado y sobre interactivo', featured: true },
  { id: 'boda-merson-liliana', title: 'Boda Merson & Liliana', category: 'bodas', categoryLabel: 'Boda', tag: 'Popular', url: 'https://merson-y-liliana.vercel.app/', img: '/assets/card_boda_jardin.webp', styleNote: 'Boda elegante con itinerario, galería y mapa GPS', featured: true },
  { id: 'boda-sonia-erick', title: 'Boda Sonia & Erick', category: 'bodas', categoryLabel: 'Boda', tag: 'Temático', url: 'https://sonia-y-erick.vercel.app/', img: '/assets/card_boda_vino.webp', styleNote: 'Matrimonio civil vino/dorado con intro personalizada', featured: true },
  { id: 'boda-carlos-lizbeth', title: 'Boda Carlos y Lizbeth', category: 'bodas', categoryLabel: 'Boda', tag: 'Clásico', url: 'https://mi-boda-carlos-y-lizbeth.netlify.app/', img: '/assets/card_boda_iglesia.webp', styleNote: 'Diseño romántico con cuenta regresiva y RSVP', featured: false },
  { id: 'xv-luciana', title: 'XV años de Luciana', category: 'xv', categoryLabel: 'XV años', tag: 'Destacado', url: 'https://invitacion-de-valiente-copia.vercel.app/', img: '/assets/card_xv_princesa.webp', styleNote: 'Temática de gala con música, galería y confirmación', featured: true },
  { id: 'xv-camila', title: 'XV años de Camila', category: 'xv', categoryLabel: 'XV años', tag: 'Elegante', url: 'https://15-de-camila.netlify.app/', img: '/assets/card_xv_azul.webp', styleNote: 'Estilo azul noche y dorado con confirmación a WhatsApp', featured: false },
  { id: 'xv-arlene-dafne', title: 'XV años de Arlene Dafne', category: 'xv', categoryLabel: 'XV años', tag: 'Moderno', url: 'https://invitacion-de-15-arlene-dafne.netlify.app/', img: '/assets/card_xv_lila.webp', styleNote: 'Paleta lila floral con itinerario y ubicación exacta', featured: false },
  { id: 'xv-evelyn', title: 'XV años de Evelyn', category: 'xv', categoryLabel: 'XV años', tag: 'Nuevo', url: 'https://15-de-evelyn.vercel.app/', img: '/assets/card_xv_evelyn.webp', styleNote: 'Gala dorada champagne con música, galería y confirmación', featured: true },
  { id: 'baby-shower-regalos-vivo', title: 'Baby Shower · Regalos en Vivo', category: 'babyshower', categoryLabel: 'Baby Shower', tag: 'Sistema S/ 90', url: 'https://invitacion-beby-shower.vercel.app/', img: '/assets/card_baby_shower.webp', styleNote: 'Incluye Sistema de Regalos en Tiempo Real (S/ 90) · Web base desde S/ 70', featured: true },
  { id: 'bautizo-italo-gael', title: 'Bautizo de Italo Gael', category: 'bautizos', categoryLabel: 'Bautizo', tag: 'Tierno', url: 'https://bautizo-italo-gael.netlify.app/', img: '/assets/card_bautizo.webp', styleNote: 'Diseño angelical en tonos crema y dorado', featured: true },
  { id: 'cumple-endrick-safari', title: 'Endrick Gael · 2 añitos y Cortapelo', category: 'cumpleanos', categoryLabel: 'Cumpleaños', tag: 'Infantil', url: 'https://invitacion-endrick-safari.vercel.app/', img: '/assets/card_cumple_safari.webp', styleNote: 'Temática safari infantil con mapa, QR y padrinos', featured: true },
  { id: 'cumple-hulk', title: 'Cumpleaños Florencio Cupé "Hulk"', category: 'cumpleanos', categoryLabel: 'Cumpleaños', tag: 'Homenaje', url: 'https://invitacion-hulk.vercel.app/', img: '/assets/card_cumple_rustico.webp', styleNote: 'Edición campestre y gallera personalizada al 100%', featured: false },
  { id: 'cumple-ian', title: 'Cumpleaños de Ian', category: 'cumpleanos', categoryLabel: 'Cumpleaños', tag: 'Infantil', url: 'https://cumple-de-ian.netlify.app/', img: '/assets/card_cumple_nubes.webp', styleNote: 'Animaciones alegres, música y confirmación rápida', featured: false },
  { id: 'cumple-sharun', title: 'Cumpleaños de Sharun', category: 'cumpleanos', categoryLabel: 'Cumpleaños', tag: 'Festivo', url: 'https://cumple-sharun.netlify.app/', img: '/assets/card_cumple_rosa.webp', styleNote: 'Diseño glam rosa y dorado listo para compartir', featured: false },
  { id: 'modelo-gala', title: 'Invitación Gala Clásica', category: 'otros', categoryLabel: 'Más modelos', tag: 'Versátil', url: 'https://lovely-lokum-833d6d.netlify.app/', img: '/assets/card_gala_champan.webp', styleNote: 'Adaptable a bodas, aniversarios o cenas de gala', featured: false },
  { id: 'modelo-moderna', title: 'Invitación Moderna Dorada', category: 'otros', categoryLabel: 'Más modelos', tag: 'Premium', url: 'https://strong-toffee-d3615a.netlify.app/', img: '/assets/card_moderna_marmol.webp', styleNote: 'Estética mármol y oro adaptable a cualquier evento', featured: false },
  { id: 'modelo-floral', title: 'Invitación Jardín Botánico', category: 'otros', categoryLabel: 'Más modelos', tag: 'Editorial', url: 'https://teal-treacle-3fe65c.netlify.app/', img: '/assets/card_floral_jardin.webp', styleNote: 'Estilo floral romántico para eventos al aire libre', featured: false },
  { id: 'modelo-romantica', title: 'Invitación Velada Romántica', category: 'otros', categoryLabel: 'Más modelos', tag: 'Nocturno', url: 'https://musical-llama-a79921.netlify.app/', img: '/assets/card_romantica_velas.webp', styleNote: 'Tonos cálidos a la luz de velas con música', featured: false },
  { id: 'modelo-minimal', title: 'Invitación Minimalista', category: 'otros', categoryLabel: 'Más modelos', tag: 'Limpio', url: 'https://tarjeta-de-invitacion-0.netlify.app/', img: '/assets/card_minimal_orquidea.webp', styleNote: 'Diseño minimalista sobrio y elegante para todo evento', featured: false },
];

export const CUSTOM_EVENTS = [
  { id: 'graduaciones', icon: 'grad', title: 'Graduaciones y Promociones', selectValue: 'Graduación o Promoción', desc: 'Inicial, colegio, universidad, titulación y fiestas de promo con fotos, GPS de ceremonia y álbum grupal.' },
  { id: 'misas', icon: 'dove', title: 'Misas de Honras y Cabo de Año', selectValue: 'Misa de Honras / Aniversario de Fallecimiento', desc: 'Diseño sobrio, respetuoso y emotivo para aniversario de fallecimiento o misa de mes con iglesia en Google Maps.' },
  { id: 'babyshower', icon: 'heart', title: 'Baby Shower y Revelación', selectValue: 'Baby Shower o Revelación de Género', desc: 'Estética tierna o moderna con lista de regalos, QR de Yape/Plin y confirmación directa a WhatsApp.' },
  { id: 'comunion', icon: 'cross', title: 'Primera Comunión y Confirmación', selectValue: 'Primera Comunión o Confirmación', desc: 'Diseño elegante con detalles dorados, ubicación exacta de parroquia y recepción e itinerario.' },
  { id: 'aniversarios', icon: 'ring', title: 'Aniversarios de Bodas', selectValue: 'Aniversario de Bodas', desc: 'Bodas de Plata (25 años), Oro (50 años) y renovaciones de votos con galería y canción dedicada.' },
  { id: 'pedida', icon: 'gem', title: 'Pedida de Mano y Compromiso', selectValue: 'Pedida de Mano o Compromiso', desc: 'Invitación íntima y elegante para cenas de compromiso, ubicación privada y código de vestimenta.' },
  { id: 'corporativos', icon: 'building', title: 'Corporativos e Inauguraciones', selectValue: 'Evento Corporativo o Inauguración', desc: 'Lanzamientos de marca, cenas de gala, aniversarios empresariales y conferencias con agenda.' },
  { id: 'patronales', icon: 'star', title: 'Fiestas Patronales y Homenajes', selectValue: 'Fiesta Patronal o Homenaje', desc: 'Aniversarios institucionales, homenajes familiares, peñas y celebraciones culturales con programa.' },
];

export const FAQS = [
  { q: '¿Cuáles son los precios exactos y qué incluyen los combos?', a: 'La Invitación Web Interactiva cuesta desde S/ 70 (o S/ 90 si incluyes el Sistema de Regalos en Vivo, ideal para Baby Shower o Bodas para que no se repitan regalos), el Video Invitación MP4 3D cuesta S/ 50 y la Música Personalizada cuesta S/ 20. Con el Combo Dúo (Web + Video) pagas S/ 100 y con el Combo VIP Full (Web + Video + Música) pagas S/ 110 (ahorras S/ 30). Las muestras de videos MP4 se envían al privado por WhatsApp.' },
  { q: '¿Cómo funciona la Promo «Sé nuestro Primer Modelo» (S/ 50, S/ 40, S/ 10 o todo a S/ 80)?', a: 'Si tu evento aún no tiene ejemplo en vivo en el catálogo (graduaciones, misas de honras, baby shower, primera comunión, aniversarios de bodas, pedidas de mano, corporativos, etc.) y te atreves a estrenar la categoría, accedes a Web S/ 50, Video MP4 S/ 40, Música S/ 10 o el Pack Completo de los 3 por solo S/ 80.', highlight: true },
  { q: '¿Pueden incluir mi QR de Yape/Plin y un QR para que me manden fotos del evento?', a: '¡Sí, viene incluido en la Invitación Web Interactiva! Colocamos tu mesa de regalos con QR de Yape/Plin descargable y un QR o enlace directo a tu grupo de WhatsApp para que tus invitados suban todas sus fotos y videos.' },
  { q: '¿En cuánto tiempo entregan mi invitación web o video 3D?', a: 'La entrega estándar es de 24 a 48 horas hábiles una vez que nos envías tus datos y fotos. Si tu evento es urgente, coordinamos entrega exprés por WhatsApp.' },
  { q: '¿Cómo les envío mis fotos, textos y ubicaciones?', a: 'Todo es 100% por WhatsApp. Te pasamos una ficha corta para que completes nombres, fecha, hora, enlaces de Google Maps y tus fotos; nosotros hacemos todo el diseño.' },
  { q: '¿Puedo pedir cambios o correcciones antes de la entrega final?', a: '¡Claro! Antes de cerrar tu pedido te enviamos una vista previa para que revises textos, fechas, fotos y botones, e incluimos correcciones para que quede exactamente a tu gusto.' },
  { q: '¿Mis invitados necesitan descargar alguna aplicación para verla?', a: 'No. Tu invitación web se abre al instante en cualquier celular (Android o iPhone) con un solo toque desde WhatsApp, sin instalar nada.' },
  { q: '¿Tiene límite de invitados o de envíos?', a: 'No tiene límite de envíos. Con un pago único puedes compartir tu enlace y/o video con todos tus familiares y amigos en cualquier ciudad del Perú o del extranjero.' },
  { q: '¿Cuánto tiempo permanece activa la invitación web en internet?', a: 'Tu enlace queda activo antes, durante y después de tu evento (hasta 6 meses) para que tus invitados puedan revisarlo y entrar al grupo de fotos sin problema.' },
  { q: '¿Qué es el servicio extra de Música Personalizada?', a: 'Componemos una canción original dedicada a tu evento con sus nombres, fecha y momentos especiales en el género que prefieras (bachata suave, balada, pop, acústica, etc.).' },
  { q: '¿Puedo usar mi canción favorita en lugar de pedir música personalizada?', a: '¡Sí! Podemos colocar tu canción favorita sin costo adicional en tu web o video, o componer una canción original exclusiva por S/ 20 (S/ 10 en Promo 1.er Modelo).' },
  { q: '¿Se paga todo al inicio o puedo separar con adelanto?', a: 'Para tu tranquilidad, inicias separando con el 50% de adelanto por Yape o Plin y cancelas el 50% restante cuando veas tu invitación terminada y aprobada.' },
  { q: '¿Atienden pedidos para provincias de todo el Perú y el extranjero?', a: 'Sí, el servicio es 100% online para Lima, todas las regiones del Perú y peruanos en el extranjero. Recibes tu enlace y video en máxima calidad.' },
  { q: '¿Qué pasa si luego necesito cambiar la hora o dirección del evento?', a: 'Si surge un imprevisto en el horario o el local, actualizamos tu invitación web en el mismo enlace: todos tus invitados verán los datos corregidos sin que tengas que reenviar nada.' },
  { q: '¿Es seguro poner mi QR de Yape o Plin en la mesa de regalos?', a: 'Totalmente seguro. El código QR de Yape o Plin solo sirve para recibir regalos (nunca permite retiros) y además es opcional: también podemos mostrar solo lluvia de sobres.' },
  { q: '¿Cómo hago mi pedido y qué medios de pago aceptan?', a: 'Toca cualquier botón verde de WhatsApp en esta página y cuéntanos la fecha de tu evento y el diseño o combo elegido. Aceptamos pagos rápidos y seguros por Yape y Plin.' },
];
