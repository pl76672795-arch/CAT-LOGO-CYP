/* ==========================================================================
   CyP Invitaciones para Eventos — Datos Centralizados (7 Páginas)
   ========================================================================== */
window.CYP_DATA = (() => {
  const WA_PHONE = '51969277412';
  const SITE_URL = 'https://cyp-catalogo-evento.vercel.app';

  const WA_SVG = '<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.97.57 3.81 1.56 5.36L2.5 22l4.78-1.25A9.96 9.96 0 0 0 12.03 22C17.56 22 22 17.52 22 12S17.56 2 12.03 2Zm5.8 14.12c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.16.11-1.87-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.95-4.31-5.1-4.51-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.2 1.04-2.5.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.17 1.4Z"/></svg>';

  const NAV_ITEMS = [
    { id: 'inicio', label: 'Inicio', href: 'index.html' },
    { id: 'catalogo', label: 'Catálogo (17)', href: 'catalogo.html' },
    { id: 'funciones', label: 'Demo Interactiva', href: 'funciones.html' },
    { id: 'videos-musica', label: 'Videos & Música', href: 'videos-musica.html' },
    { id: 'precios', label: 'Precios y Combos', href: 'precios.html' },
    { id: 'primer-modelo', label: '★ 1.er Modelo', href: 'primer-modelo.html', highlight: true },
    { id: 'preguntas', label: 'Preguntas', href: 'preguntas.html' }
  ];

  const AUDIO_GUIDES = {
    inicio: {
      title: 'Bienvenida Oficial + Canción CyP',
      subtitle: 'Narrador comercial y tema original de CyP Invitaciones',
      duration: '1:00',
      src: 'assets/presentacion_cyp.mp3',
      fallback: 'assets/presentacion_cyp.mp3',
      script: 'Bienvenido a CyP Invitaciones. Desliza y prueba nuestros 17 diseños reales en vivo, con sobre animado, QR de Yape y Plin, grupo de WhatsApp para fotos, mapa GPS y confirmación directa a tu celular.'
    },
    catalogo: {
      title: 'Guía del Catálogo en Vivo',
      subtitle: 'Cómo probar los 17 diseños reales antes de pedir',
      duration: '0:15',
      src: 'assets/audio/guia_catalogo.mp3',
      fallback: 'assets/presentacion_cyp.mp3',
      script: 'Filtra por tu evento —Boda, XV años, Bautizo o Cumpleaños— y toca «Probar en vivo» para abrir la invitación real en tu celular. Si tu evento aún no está aquí, accede a la Promo Primer Modelo.'
    },
    funciones: {
      title: 'Guía de Funciones Interactivas',
      subtitle: 'Prueba el simulador de celular en tiempo real',
      duration: '0:15',
      src: 'assets/audio/guia_funciones.mp3',
      fallback: 'assets/presentacion_cyp.mp3',
      script: 'Toca cada botón a la izquierda para ver cómo tus invitados usarán el QR de Yape o Plin, el grupo de WhatsApp para fotos, el mapa GPS y la confirmación RSVP sin descargar ninguna app.'
    },
    'videos-musica': {
      title: 'Muestra de Música Personalizada y Videos 3D',
      subtitle: 'Escucha cómo suena una composición original para tu evento',
      duration: '1:00',
      src: 'assets/audio/guia_videos_musica.mp3',
      fallback: 'assets/presentacion_cyp.mp3',
      script: 'Los videos MP4 en 3D se envían al privado por WhatsApp para que veas la calidad real. Además, por solo 20 soles componemos una canción original dedicada con los nombres y fecha de tu evento.'
    },
    precios: {
      title: 'Guía de Tarifas y Combos',
      subtitle: 'Ahorra hasta S/ 30 con el Combo VIP Full',
      duration: '0:15',
      src: 'assets/audio/guia_precios.mp3',
      fallback: 'assets/presentacion_cyp.mp3',
      script: 'Elige tu servicio individual o ahorra con el Combo Dúo a 100 soles y el Combo VIP Full con web, video y música personalizada a 110 soles. Usa el cotizador y envía tu pedido listo por WhatsApp.'
    },
    'primer-modelo': {
      title: 'Promo Exclusiva Primer Modelo',
      subtitle: 'Estrena tu categoría desde S/ 50 o lleva los 3 a S/ 80',
      duration: '0:15',
      src: 'assets/audio/guia_primer_modelo.mp3',
      fallback: 'assets/presentacion_cyp.mp3',
      script: 'Si organizas una graduación, misa de honras, baby shower, primera comunión o aniversario, estrena categoría con tarifas especiales: web a 50 soles, video a 40, música a 10 o los 3 por solo 80 soles.'
    },
    preguntas: {
      title: 'Guía de Compra Segura 50/50',
      subtitle: 'Entrega en 24 a 48 h y correcciones incluidas',
      duration: '0:15',
      src: 'assets/audio/guia_preguntas.mp3',
      fallback: 'assets/presentacion_cyp.mp3',
      script: 'Trabajamos con total confianza: separas con el 50% por Yape o Plin, revisas tu vista previa con correcciones incluidas y cancelas el saldo cuando quede exactamente como la soñaste.'
    }
  };

  const CATEGORIES = [
    { id: 'all', label: 'Todo (17)' },
    { id: 'bodas', label: 'Bodas' },
    { id: 'xv', label: 'XV años' },
    { id: 'bautizos', label: 'Bautizos' },
    { id: 'cumpleanos', label: 'Cumpleaños' },
    { id: 'otros', label: 'Más modelos' },
    { id: 'graduaciones', label: 'Graduaciones ★', isPromo: true },
    { id: 'misas', label: 'Misas y Honras ★', isPromo: true },
    { id: 'babyshower', label: 'Baby Shower ★', isPromo: true },
    { id: 'comunion', label: '1.ª Comunión ★', isPromo: true },
    { id: 'aniversarios', label: 'Aniversarios ★', isPromo: true },
    { id: 'corporativos', label: 'Corporativos ★', isPromo: true }
  ];

  const PROJECTS = [
    { id: 'boda-alex-diana', title: 'Boda Alex & Diana', category: 'bodas', categoryLabel: 'Boda', tag: 'Destacado', url: 'https://boda-alex-y-diana.netlify.app/', img: 'assets/card_boda_olivo.webp', styleNote: 'Estilo editorial olivo, dorado y sobre interactivo', featured: true },
    { id: 'boda-merson-liliana', title: 'Boda Merson & Liliana', category: 'bodas', categoryLabel: 'Boda', tag: 'Popular', url: 'https://merson-y-liliana.vercel.app/', img: 'assets/card_boda_jardin.webp', styleNote: 'Boda elegante con itinerario, galería y mapa GPS', featured: true },
    { id: 'boda-sonia-erick', title: 'Boda Sonia & Erick', category: 'bodas', categoryLabel: 'Boda', tag: 'Temático', url: 'https://sonia-y-erick.vercel.app/', img: 'assets/card_boda_vino.webp', styleNote: 'Matrimonio civil vino/dorado con intro personalizada', featured: true },
    { id: 'boda-carlos-lizbeth', title: 'Boda Carlos y Lizbeth', category: 'bodas', categoryLabel: 'Boda', tag: 'Clásico', url: 'https://mi-boda-carlos-y-lizbeth.netlify.app/', img: 'assets/card_boda_iglesia.webp', styleNote: 'Diseño romántico con cuenta regresiva y RSVP', featured: false },
    { id: 'xv-luciana', title: 'XV años de Luciana', category: 'xv', categoryLabel: 'XV años', tag: 'Destacado', url: 'https://invitacion-de-valiente-copia.vercel.app/', img: 'assets/card_xv_princesa.webp', styleNote: 'Temática de gala con música, galería y confirmación', featured: true },
    { id: 'xv-camila', title: 'XV años de Camila', category: 'xv', categoryLabel: 'XV años', tag: 'Elegante', url: 'https://15-de-camila.netlify.app/', img: 'assets/card_xv_azul.webp', styleNote: 'Estilo azul noche y dorado con confirmación a WhatsApp', featured: false },
    { id: 'xv-arlene-dafne', title: 'XV años de Arlene Dafne', category: 'xv', categoryLabel: 'XV años', tag: 'Moderno', url: 'https://invitacion-de-15-arlene-dafne.netlify.app/', img: 'assets/card_xv_lila.webp', styleNote: 'Paleta lila floral con itinerario y ubicación exacta', featured: false },
    { id: 'bautizo-italo-gael', title: 'Bautizo de Italo Gael', category: 'bautizos', categoryLabel: 'Bautizo', tag: 'Tierno', url: 'https://bautizo-italo-gael.netlify.app/', img: 'assets/card_bautizo.webp', styleNote: 'Diseño angelical en tonos crema y dorado', featured: true },
    { id: 'cumple-endrick-safari', title: 'Endrick Gael · 2 añitos y Cortapelo', category: 'cumpleanos', categoryLabel: 'Cumpleaños', tag: 'Infantil', url: 'https://invitacion-endrick-safari.vercel.app/', img: 'assets/card_cumple_safari.webp', styleNote: 'Temática safari infantil con mapa, QR y padrinos', featured: true },
    { id: 'cumple-hulk', title: 'Cumpleaños Florencio Cupé "Hulk"', category: 'cumpleanos', categoryLabel: 'Cumpleaños', tag: 'Homenaje', url: 'https://invitacion-hulk.vercel.app/', img: 'assets/card_cumple_rustico.webp', styleNote: 'Edición campestre y gallera personalizada al 100%', featured: false },
    { id: 'cumple-ian', title: 'Cumpleaños de Ian', category: 'cumpleanos', categoryLabel: 'Cumpleaños', tag: 'Infantil', url: 'https://cumple-de-ian.netlify.app/', img: 'assets/card_cumple_nubes.webp', styleNote: 'Animaciones alegres, música y confirmación rápida', featured: false },
    { id: 'cumple-sharun', title: 'Cumpleaños de Sharun', category: 'cumpleanos', categoryLabel: 'Cumpleaños', tag: 'Festivo', url: 'https://cumple-sharun.netlify.app/', img: 'assets/card_cumple_rosa.webp', styleNote: 'Diseño glam rosa y dorado listo para compartir', featured: false },
    { id: 'modelo-gala', title: 'Invitación Gala Clásica', category: 'otros', categoryLabel: 'Más modelos', tag: 'Versátil', url: 'https://lovely-lokum-833d6d.netlify.app/', img: 'assets/card_gala_champan.webp', styleNote: 'Adaptable a bodas, aniversarios o cenas de gala', featured: false },
    { id: 'modelo-moderna', title: 'Invitación Moderna Dorada', category: 'otros', categoryLabel: 'Más modelos', tag: 'Premium', url: 'https://strong-toffee-d3615a.netlify.app/', img: 'assets/card_moderna_marmol.webp', styleNote: 'Estética mármol y oro adaptable a cualquier evento', featured: false },
    { id: 'modelo-floral', title: 'Invitación Jardín Botánico', category: 'otros', categoryLabel: 'Más modelos', tag: 'Editorial', url: 'https://teal-treacle-3fe65c.netlify.app/', img: 'assets/card_floral_jardin.webp', styleNote: 'Estilo floral romántico para eventos al aire libre', featured: false },
    { id: 'modelo-romantica', title: 'Invitación Velada Romántica', category: 'otros', categoryLabel: 'Más modelos', tag: 'Nocturno', url: 'https://musical-llama-a79921.netlify.app/', img: 'assets/card_romantica_velas.webp', styleNote: 'Tonos cálidos a la luz de velas con música', featured: false },
    { id: 'modelo-minimal', title: 'Invitación Minimalista', category: 'otros', categoryLabel: 'Más modelos', tag: 'Limpio', url: 'https://tarjeta-de-invitacion-0.netlify.app/', img: 'assets/card_minimal_orquidea.webp', styleNote: 'Diseño minimalista sobrio y elegante para todo evento', featured: false }
  ];

  const CUSTOM_EVENTS = [
    { id: 'graduaciones', icon: '<svg class="h-7 w-7 drop-shadow-sm" viewBox="0 0 32 32" fill="none"><defs><linearGradient id="gGrad" x1="3" y1="6" x2="29" y2="26" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#F7E1A6"/><stop offset="55%" stop-color="#C8963B"/><stop offset="100%" stop-color="#7A5210"/></linearGradient></defs><path d="M16 5L3 11.5L16 18L29 11.5L16 5Z" fill="url(#gGrad)" stroke="#FFF5D9" stroke-width="1"/><path d="M8 14.5V21.5C8 23.8 11.6 26 16 26C20.4 26 24 23.8 24 21.5V14.5" stroke="#0D1B14" stroke-width="2" fill="#162B20"/><path d="M27 12.5V21" stroke="#B88D3B" stroke-width="2" stroke-linecap="round"/><circle cx="27" cy="22" r="1.8" fill="#E8CB8B"/></svg>', title: 'Graduaciones y Promociones', selectValue: 'Graduación o Promoción', desc: 'Inicial, colegio, universidad, titulación y fiestas de promo con fotos, GPS de ceremonia y álbum grupal.' },
    { id: 'misas', icon: '<svg class="h-7 w-7 drop-shadow-sm" viewBox="0 0 32 32" fill="none"><defs><linearGradient id="gDove" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="60%" stop-color="#EDE2CC"/><stop offset="100%" stop-color="#C8A96B"/></linearGradient></defs><path d="M26 9C22 9 19 11 17 14C15 10 11 7 6 7C8 12 10 15 13 17C10 18 7 20 5 23C11 23 16 21 20 18C22 16.5 24.5 14 26 9Z" fill="url(#gDove)" stroke="#B88D3B" stroke-width="1.2" stroke-linejoin="round"/></svg>', title: 'Misas de Honras y Cabo de Año', selectValue: 'Misa de Honras / Aniversario de Fallecimiento', desc: 'Diseño sobrio, respetuoso y emotivo para aniversario de fallecimiento o misa de mes con iglesia en Google Maps.' },
    { id: 'babyshower', icon: '<svg class="h-7 w-7 drop-shadow-sm" viewBox="0 0 32 32" fill="none"><defs><linearGradient id="gBaby" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FCE8B2"/><stop offset="60%" stop-color="#D4A347"/><stop offset="100%" stop-color="#8C6117"/></linearGradient></defs><path d="M16 4C11 4 7 8 7 13C7 20 16 28 16 28C16 28 25 20 25 13C25 8 21 4 16 4Z" fill="url(#gBaby)" stroke="#FFF5D9" stroke-width="1"/><circle cx="16" cy="13" r="4.2" fill="#0D1B14"/></svg>', title: 'Baby Shower y Revelación', selectValue: 'Baby Shower o Revelación de Género', desc: 'Estética tierna o moderna con lista de regalos, QR de Yape/Plin y confirmación directa a WhatsApp.' },
    { id: 'comunion', icon: '<svg class="h-7 w-7 drop-shadow-sm" viewBox="0 0 32 32" fill="none"><defs><linearGradient id="gCross" x1="8" y1="3" x2="24" y2="29" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFF0C4"/><stop offset="50%" stop-color="#D4A347"/><stop offset="100%" stop-color="#805612"/></linearGradient></defs><path d="M13.5 4H18.5V11.5H25V16.5H18.5V28H13.5V16.5H7V11.5H13.5V4Z" fill="url(#gCross)" stroke="#FFF7DF" stroke-width="1" stroke-linejoin="round"/></svg>', title: 'Primera Comunión y Confirmación', selectValue: 'Primera Comunión o Confirmación', desc: 'Diseño elegante con detalles dorados, ubicación exacta de parroquia y recepción e itinerario.' },
    { id: 'aniversarios', icon: '<svg class="h-7 w-7 drop-shadow-sm" viewBox="0 0 32 32" fill="none"><defs><linearGradient id="gRing" x1="5" y1="6" x2="27" y2="28" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFF0C4"/><stop offset="50%" stop-color="#D7A74A"/><stop offset="100%" stop-color="#855A13"/></linearGradient></defs><circle cx="16" cy="18.5" r="8.5" stroke="url(#gRing)" stroke-width="3.2"/><path d="M12.5 9.5L16 5L19.5 9.5L16 12.5L12.5 9.5Z" fill="#FFF4D6" stroke="#B88D3B" stroke-width="1"/></svg>', title: 'Aniversarios de Bodas', selectValue: 'Aniversario de Bodas', desc: 'Bodas de Plata (25 años), Oro (50 años) y renovaciones de votos con galería y canción dedicada.' },
    { id: 'pedida', icon: '<svg class="h-7 w-7 drop-shadow-sm" viewBox="0 0 32 32" fill="none"><defs><linearGradient id="gFlw" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FCE8B2"/><stop offset="55%" stop-color="#C8963B"/><stop offset="100%" stop-color="#7D5412"/></linearGradient></defs><circle cx="16" cy="12" r="4" fill="url(#gFlw)"/><circle cx="11.5" cy="15.5" r="3.5" fill="url(#gFlw)"/><circle cx="20.5" cy="15.5" r="3.5" fill="url(#gFlw)"/><path d="M16 16V27M16 22L11 19M16 23L21 20" stroke="#162B20" stroke-width="2" stroke-linecap="round"/></svg>', title: 'Pedida de Mano y Compromiso', selectValue: 'Pedida de Mano o Compromiso', desc: 'Invitación íntima y elegante para cenas de compromiso, ubicación privada y código de vestimenta.' },
    { id: 'corporativos', icon: '<svg class="h-7 w-7 drop-shadow-sm" viewBox="0 0 32 32" fill="none"><defs><linearGradient id="gCorp" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#214231"/><stop offset="100%" stop-color="#0D1B14"/></linearGradient></defs><rect x="7" y="5" width="18" height="23" rx="2.5" fill="url(#gCorp)" stroke="#D4A347" stroke-width="1.4"/><path d="M11 10H14M18 10H21M11 15H14M18 15H21M14 28V22H18V28" stroke="#F4DFAA" stroke-width="1.8" stroke-linecap="round"/></svg>', title: 'Corporativos e Inauguraciones', selectValue: 'Evento Corporativo o Inauguración', desc: 'Lanzamientos de marca, cenas de gala, aniversarios empresariales y conferencias con agenda.' },
    { id: 'patronales', icon: '<svg class="h-7 w-7 drop-shadow-sm" viewBox="0 0 32 32" fill="none"><defs><linearGradient id="gFest" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFF0C4"/><stop offset="50%" stop-color="#D4A347"/><stop offset="100%" stop-color="#875B14"/></linearGradient></defs><path d="M16 4L18.5 11.5L26 14L18.5 16.5L16 24L13.5 16.5L6 14L13.5 11.5L16 4Z" fill="url(#gFest)" stroke="#FFF7DF" stroke-width="1"/><circle cx="24" cy="7" r="1.8" fill="#E8CB8B"/><circle cx="8" cy="24" r="1.8" fill="#B88D3B"/></svg>', title: 'Fiestas Patronales y Homenajes', selectValue: 'Fiesta Patronal o Homenaje', desc: 'Aniversarios institucionales, homenajes familiares, peñas y celebraciones culturales con programa.' }
  ];

  const FEATURES = [
    {
      id: 'yape', badge: 'Regalos sin Estrés', title: 'QR de Yape / Plin', short: 'Mesa de regalos moderna con QR descargable en 1 toque.',
      screenHtml: `
        <div class="text-center">
          <span class="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Mesa de Regalos</span>
          <h4 class="mt-1 font-serif text-2xl font-bold text-emeraldDeep">Nuestro mejor regalo es tu presencia</h4>
          <p class="mt-1 text-xs text-inkSoft">Si deseas tener un detalle, puedes yapear o plinear en segundos:</p>
          <div class="mx-auto mt-4 flex h-32 w-32 items-center justify-center rounded-2xl border-2 border-gold/50 bg-white p-2 shadow-sm">
            <svg class="h-24 w-24 text-emeraldDeep" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
              <path d="M6 6h18v18H6V6zm4 4v10h10V10H10zm30-4h18v18H40V6zm4 4v10h10V10H44zM6 40h18v18H6V40zm4 4v10h10V44H10zm18-16h6v6h-6v-6zm8 8h6v6h-6v-6zm-8 8h6v6h-6v-6zm16-8h6v14h-6V36zm8 0h6v6h-6v-6zm-16 16h14v6H36v-6z"/>
            </svg>
          </div>
          <div class="mt-4 flex gap-2">
            <span class="flex-1 rounded-full bg-emeraldDeep py-2 text-[11px] font-semibold text-goldLight">Descargar QR</span>
            <span class="flex-1 rounded-full border border-emeraldDeep/25 bg-white py-2 text-[11px] font-semibold text-emeraldDeep">Copiar número</span>
          </div>
        </div>
        <p class="mt-4 text-center text-[11px] text-inkSoft">Incluye Yape, Plin o cuenta bancaria opcional.</p>`
    },
    {
      id: 'fotos', badge: 'Recuerdos en Vivo', title: 'QR Grupo WhatsApp de Fotos', short: 'Recopila todas las fotos y videos que graben tus invitados.',
      screenHtml: `
        <div class="text-center">
          <span class="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Álbum Colaborativo</span>
          <h4 class="mt-1 font-serif text-2xl font-bold text-emeraldDeep">¡Comparte tus fotos y videos!</h4>
          <p class="mt-1 text-xs text-inkSoft">Escanea o toca el botón para unirte al grupo oficial del evento.</p>
          <div class="mx-auto mt-4 flex h-32 w-32 flex-col items-center justify-center rounded-2xl bg-waDeep p-3 text-white shadow-md ring-2 ring-waGreen/50">
            <svg class="h-14 w-14 text-waGreen" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span class="mt-1 text-[9px] font-bold uppercase tracking-widest text-waLight">QR Grupo WhatsApp</span>
          </div>
          <div class="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-waGreen py-2.5 text-xs font-bold text-white shadow-sm">
            ${WA_SVG}<span>Unirme al grupo de WhatsApp</span>
          </div>
        </div>
        <p class="mt-4 text-center text-[11px] text-inkSoft">¡No pierdas ni un video de tu gran día!</p>`
    },
    {
      id: 'rsvp', badge: 'Organización', title: 'Confirmación RSVP a WhatsApp', short: 'Nombre, acompañantes y mensaje llegan directo a tu chat.',
      screenHtml: `
        <div>
          <span class="block text-center text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Asistencia</span>
          <h4 class="mt-1 text-center font-serif text-2xl font-bold text-emeraldDeep">Confirma tu asistencia</h4>
          <div class="mt-4 space-y-2.5 text-xs">
            <div class="rounded-xl border border-gold/30 bg-white px-3 py-2 text-inkSoft">Nombre: <strong class="text-emeraldDeep">Familia Rojas</strong></div>
            <div class="flex gap-2">
              <span class="flex-1 rounded-xl bg-waDeep py-2 text-center font-semibold text-waLight">✓ Sí asistiré</span>
              <span class="flex-1 rounded-xl border border-gold/25 bg-white py-2 text-center text-inkSoft">No podré</span>
            </div>
            <div class="rounded-xl border border-gold/30 bg-white px-3 py-2 text-inkSoft">Personas: <strong class="text-emeraldDeep">2 adultos</strong></div>
            <div class="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-waGreen py-2.5 text-center font-bold text-white shadow-sm">${WA_SVG}<span>Enviar por WhatsApp</span></div>
          </div>
        </div>
        <p class="mt-4 text-center text-[11px] text-inkSoft">Llega ordenado directamente a tu número.</p>`
    },
    {
      id: 'maps', badge: 'Cero Pérdidas', title: 'GPS Google Maps + Calendar', short: 'Ruta exacta con 1 toque y recordatorio automático.',
      screenHtml: `
        <div>
          <span class="block text-center text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Ubicación Exacta</span>
          <h4 class="mt-1 text-center font-serif text-2xl font-bold text-emeraldDeep">Cómo llegar sin perderse</h4>
          <div class="mt-4 rounded-2xl border border-gold/30 bg-white p-3.5 shadow-sm">
            <div class="flex items-center gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emeraldDeep text-goldLight"><svg class="h-5 w-5" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="gPin" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FCE8B2"/><stop offset="100%" stop-color="#B88D3B"/></linearGradient></defs><path d="M12 2C8.1 2 5 5.1 5 9C5 14.2 12 22 12 22C12 22 19 14.2 19 9C19 5.1 15.9 2 12 2Z" fill="url(#gPin)"/><circle cx="12" cy="9" r="2.6" fill="#0D1B14"/></svg></span>
              <div>
                <span class="block text-xs font-bold text-emeraldDeep">Iglesia &amp; Local de Recepción</span>
                <span class="block text-[11px] text-inkSoft">Ruta directa en Google Maps o Waze</span>
              </div>
            </div>
            <div class="mt-3 rounded-full bg-emeraldDeep py-2 text-center text-xs font-semibold text-goldLight">Abrir en Google Maps ↗</div>
            <div class="mt-2 rounded-full border border-emeraldDeep/20 bg-ivory py-2 text-center text-xs font-semibold text-emeraldDeep">Agendar en Google Calendar</div>
          </div>
        </div>
        <p class="mt-4 text-center text-[11px] text-inkSoft">Tus invitados llegan puntuales y sin preguntar direcciones.</p>`
    },
    {
      id: 'sobre', badge: 'Factor Wow', title: 'Sobre Animado 3D + Música', short: 'Apertura elegante con sello dorado y canción al abrir.',
      screenHtml: `
        <div class="text-center">
          <span class="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Primera Impresión</span>
          <h4 class="mt-1 font-serif text-2xl font-bold text-emeraldDeep">Emociona desde el segundo 1</h4>
          <div class="mx-auto mt-4 rounded-2xl bg-emeraldDeep p-5 text-ivory shadow-md">
            <span class="inline-flex h-12 w-12 items-center justify-center rounded-full gold-gradient text-emeraldDeep font-serif text-xl font-bold shadow">✦</span>
            <p class="mt-3 font-serif text-xl text-white">Tienes una invitación especial</p>
            <span class="mt-2 inline-block rounded-full border border-goldLight/60 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-goldLight">Tocar para abrir sobre</span>
          </div>
        </div>
        <p class="mt-4 text-center text-[11px] text-inkSoft">Incluye tu canción favorita o canción personalizada.</p>`
    },
    {
      id: 'itinerario', badge: 'Todo en Orden', title: 'Cuenta Regresiva + Itinerario', short: 'Reloj en vivo, horarios, dress code y envíos ilimitados.',
      screenHtml: `
        <div>
          <span class="block text-center text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Detalles del Evento</span>
          <h4 class="mt-1 text-center font-serif text-2xl font-bold text-emeraldDeep">Cuenta regresiva en vivo</h4>
          <div class="mt-4 grid grid-cols-4 gap-1.5 text-center">
            <div class="rounded-xl bg-emeraldDeep py-2 text-white"><span class="block font-serif text-lg font-bold">18</span><span class="text-[9px] text-goldLight">DÍAS</span></div>
            <div class="rounded-xl bg-emeraldDeep py-2 text-white"><span class="block font-serif text-lg font-bold">09</span><span class="text-[9px] text-goldLight">HRS</span></div>
            <div class="rounded-xl bg-emeraldDeep py-2 text-white"><span class="block font-serif text-lg font-bold">42</span><span class="text-[9px] text-goldLight">MIN</span></div>
            <div class="rounded-xl bg-emeraldDeep py-2 text-white"><span class="block font-serif text-lg font-bold">15</span><span class="text-[9px] text-goldLight">SEG</span></div>
          </div>
          <div class="mt-4 space-y-2 text-xs">
            <div class="flex justify-between rounded-xl bg-white px-3 py-2 border border-gold/20"><strong>4:00 p. m.</strong><span class="text-inkSoft">Ceremonia</span></div>
            <div class="flex justify-between rounded-xl bg-white px-3 py-2 border border-gold/20"><strong>6:00 p. m.</strong><span class="text-inkSoft">Recepción y Brindis</span></div>
            <div class="flex justify-between rounded-xl bg-white px-3 py-2 border border-gold/20"><strong>Dress Code</strong><span class="text-emeraldDeep font-semibold">Elegante</span></div>
          </div>
        </div>
        <p class="mt-4 text-center text-[11px] text-inkSoft">Envíos ilimitados sin pagar por tarjeta impresa.</p>`
    }
  ];

  const FAQS = [
    { q: '¿Cuáles son los precios exactos y qué incluyen los combos?', a: 'La <strong>Invitación Web Interactiva</strong> cuesta <strong>S/ 70</strong>, el <strong>Video Invitación MP4 3D</strong> cuesta <strong>S/ 50</strong> y la <strong>Música Personalizada</strong> cuesta <strong>S/ 20</strong>. Con el <strong>Combo Dúo</strong> (Web + Video) pagas <strong>S/ 100</strong> y con el <strong>Combo VIP Full</strong> (Web + Video + Música) pagas <strong>S/ 110</strong> (ahorras S/ 30). Las muestras de videos MP4 se envían al privado por WhatsApp.' },
    { q: '¿Cómo funciona la Promo «Sé nuestro Primer Modelo» (S/ 50, S/ 40, S/ 10 o todo a S/ 80)?', a: 'Si tu evento aún no tiene ejemplo en vivo en el catálogo (graduaciones, misas de honras, baby shower, primera comunión, aniversarios de bodas, pedidas de mano, corporativos, etc.) y te atreves a estrenar la categoría, accedes a <strong>Web S/ 50</strong>, <strong>Video MP4 S/ 40</strong>, <strong>Música S/ 10</strong> o el <strong>Pack Completo de los 3 por solo S/ 80</strong>.', highlight: true },
    { q: '¿Pueden incluir mi QR de Yape/Plin y un QR para que me manden fotos del evento?', a: '¡Sí, viene incluido en la Invitación Web Interactiva! Colocamos tu mesa de regalos con <strong>QR de Yape/Plin descargable</strong> y un <strong>QR o enlace directo a tu grupo de WhatsApp</strong> para que tus invitados suban todas sus fotos y videos.' },
    { q: '¿En cuánto tiempo entregan mi invitación web o video 3D?', a: 'La entrega estándar es de <strong>24 a 48 horas hábiles</strong> una vez que nos envías tus datos y fotos. Si tu evento es urgente, coordinamos entrega exprés por WhatsApp.' },
    { q: '¿Cómo les envío mis fotos, textos y ubicaciones?', a: 'Todo es 100% por WhatsApp. Te pasamos una ficha corta para que completes nombres, fecha, hora, enlaces de Google Maps y tus fotos; nosotros hacemos todo el diseño.' },
    { q: '¿Puedo pedir cambios o correcciones antes de la entrega final?', a: '¡Claro! Antes de cerrar tu pedido te enviamos una vista previa para que revises textos, fechas, fotos y botones, e incluimos correcciones para que quede exactamente a tu gusto.' },
    { q: '¿Mis invitados necesitan descargar alguna aplicación para verla?', a: 'No. Tu invitación web se abre al instante en cualquier celular (Android o iPhone) con un solo toque desde WhatsApp, sin instalar nada.' },
    { q: '¿Tiene límite de invitados o de envíos?', a: 'No tiene límite de envíos. Con un pago único puedes compartir tu enlace y/o video con todos tus familiares y amigos en cualquier ciudad del Perú o del extranjero.' },
    { q: '¿Cuánto tiempo permanece activa la invitación web en internet?', a: 'Tu enlace queda activo antes, durante y después de tu evento (hasta 6 meses) para que tus invitados puedan revisarlo y entrar al grupo de fotos sin problema.' },
    { q: '¿Qué es el servicio extra de Música Personalizada?', a: 'Componemos una canción original dedicada a tu evento con sus nombres, fecha y momentos especiales en el género que prefieras (balada, pop, acústica, etc.).' },
    { q: '¿Puedo usar mi canción favorita en lugar de pedir música personalizada?', a: '¡Sí! Podemos colocar tu canción favorita sin costo adicional en tu web o video, o componer una canción original exclusiva por S/ 20 (S/ 10 en Promo 1.er Modelo).' },
    { q: '¿Se paga todo al inicio o puedo separar con adelanto?', a: 'Para tu tranquilidad, inicias separando con el <strong>50% de adelanto</strong> por Yape o Plin y cancelas el <strong>50% restante</strong> cuando veas tu invitación terminada y aprobada.' },
    { q: '¿Atienden pedidos para provincias de todo el Perú y el extranjero?', a: 'Sí, el servicio es 100% online para Lima, todas las regiones del Perú y peruanos en el extranjero. Recibes tu enlace y video en máxima calidad.' },
    { q: '¿Qué pasa si luego necesito cambiar la hora o dirección del evento?', a: 'Si surge un imprevisto en el horario o el local, actualizamos tu invitación web en el mismo enlace: todos tus invitados verán los datos corregidos sin que tengas que reenviar nada.' },
    { q: '¿Es seguro poner mi QR de Yape o Plin en la mesa de regalos?', a: 'Totalmente seguro. El código QR de Yape o Plin solo sirve para recibir regalos (nunca permite retiros) y además es opcional: también podemos mostrar solo lluvia de sobres.' },
    { q: '¿Cómo hago mi pedido y qué medios de pago aceptan?', a: 'Toca cualquier botón verde de WhatsApp en esta página y cuéntanos la fecha de tu evento y el diseño o combo elegido. Aceptamos pagos rápidos y seguros por <strong>Yape</strong> y <strong>Plin</strong>.' }
  ];

  function waLink(msg) {
    return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;
  }

  return { WA_PHONE, SITE_URL, WA_SVG, NAV_ITEMS, AUDIO_GUIDES, CATEGORIES, PROJECTS, CUSTOM_EVENTS, FEATURES, FAQS, waLink };
})();
