/**
 * CONFIGURACIÓN CENTRAL DE LA INVITACIÓN DE XV AÑOS
 * -------------------------------------------------
 * Modifica cualquier dato aquí y la invitación se actualizará automáticamente.
 */
window.INVITACION_CONFIG = {
  // Título de la pestaña del navegador
  tituloPagina: "Mis Quince Años - Hellen Lucero",

  // SECCIÓN 1: Portada (Océano, perlas y medusa)
  portada: {
    nombreLineas: ["Hellen", "Lucero"],
    subtitulo: "Mis xv Años",
    // ID del video de YouTube para la música de fondo (original: Ricchi E Poveri - Sarà Perché Ti Amo)
    youtubeVideoId: "m3xfP4M50wo",
    imagenFondo: "assets/media/portada-oceano.jpg",
    imagenReproductor: "assets/media/MAHJs45Wv3M.png",
  },

  // SECCIÓN 2: Mensaje de bienvenida (Acuario azul)
  bienvenida: {
    imagenFondo: "assets/media/bienvenida-acuario.jpg",
    imagenPapel: "assets/media/MAEIByFrjK8.png",
    lineas: [
      "Mis Quince Años",
      "Empieza una nueva etapa llena de sueños, risas y momentos bonitos.",
      "Me encantaría compartir contigo esta noche tan especial y hacerla inolvidable.",
    ],
  },

  // SECCIÓN 3: Padres y Padrinos (Foto vintage con velo oscuro)
  familia: {
    imagenFondo: "assets/media/familia-helicoptero.jpg",
    introPadres: "Con la bendición de Dios y el amor de mis padres",
    padres: [
      "David Sánchez Crisanto",
      "Hellen I ALBURQUEQUE Fernández",
    ],
    introPadrinos: "junto a mis padrinos",
    padrinos: [
      "Cecilia Viviana Fuentes Vértiz",
      "Arturo Arredondo",
    ],
    cierre: [
      "tengo el honor de invitarte",
      " a celebrar conmigo este día tan especial",
    ],
  },

  // SECCIÓN 4: Cuenta Regresiva (Venecia atardecer)
  cuentaRegresiva: {
    imagenFondo: "assets/media/MAHPnF0FWS0.jpg",
    tituloLinea1: "Días",
    tituloLinea2: "faltantes",
    // Fecha objetivo en formato ISO con zona horaria (Perú UTC-05:00)
    fechaObjetivoISO: "2026-12-17T00:00:00-05:00",
    // Texto visible en la esquina inferior derecha
    etiquetaFecha: "Fecha:",
    textoFecha: "17 de diciembre 26",
  },

  // SECCIÓN 5: Itinerario (Coliseo Romano azul)
  itinerario: {
    imagenFondo: "assets/media/MAHNKOzoqf4.png",
    titulo: "Itinerario",
    eventos: [
      {
        hora: "19:00",
        topHora: 172.42,
        descripciones: [
          { texto: "Recepción de invitados", top: 231.31 },
        ],
      },
      {
        hora: "19:30",
        topHora: 275.90,
        descripciones: [
          { texto: "Entrada de la quinceañera", top: 349.99 },
          { texto: "Protocolo de honor", top: 391.13 },
          { texto: "Baile con el papa", top: 432.27 },
        ],
      },
      {
        hora: "20:30",
        topHora: 475.66,
        descripciones: [
          { texto: "Fotos oficiales y tiktoks", top: 534.54 },
        ],
      },
      {
        hora: "21:00",
        topHora: 579.14,
        descripciones: [
          { texto: "Coreografía", top: 638.02 },
        ],
      },
      {
        hora: "23:00",
        topHora: 682.62,
        descripciones: [
          { texto: "Hora loca", top: 741.50 },
        ],
      },
      {
        hora: "00:00",
        topHora: 786.10,
        descripciones: [
          { texto: "Happy Birthday\n\nFuegos artificiales", top: 852.00 },
        ],
      },
      {
        hora: "00:10",
        topHora: 926.48,
        descripciones: [
          { texto: "Hora Loca", top: 991.22 },
        ],
      },
      {
        hora: "01:00",
        topHora: 1035.81,
        descripciones: [
          { texto: "Hora Loca", top: 1100.55 },
        ],
      },
      {
        hora: "03:00",
        topHora: 1145.19,
        descripciones: [
          { texto: "Fin", top: 1209.93 },
        ],
      },
    ],
  },

  // SECCIÓN 6: Ubicación (Letrero EX Fabrizzio P&G — San Juan Bosco 675, Sullana)
  ubicacion: {
    imagenFondo: "assets/media/ubicacion-fabrizzio.jpg",
    imagenIconoClic: "assets/media/MAEwp32l0vA.png",
    enlaceMapa:
      "https://www.google.com/maps/place/Fabrizzio+P%26G/@-4.8972495,-80.6963121,18.5z/data=!4m6!3m5!1s0x9035fbaaeca9552d:0xa401602df1222406!8m2!3d-4.8969029!4d-80.6959244!16s%2Fg%2F11rgvd03sb?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    alt: "Ubicación: EX Fabrizzio P&G (San Juan Bosco 675, Sullana)",
  },

  // SECCIÓN 7: Dress Code (Acuarela)
  dressCode: {
    imagenFondo: "assets/media/MAHPnN-paO8.jpg",
    alt: "Dress Code Elegante — Mujeres: vestido largo, Hombres: camisa y corbata. El color perla y plateado están reservados.",
  },

  // SECCIÓN 8: Confirmar Asistencia (Formulario Nombre + DNI -> WhatsApp)
  confirmacion: {
    imagenFondo: "assets/media/MAHJsuXV7ts.png",
    // Número en formato internacional sin "+" ni espacios (Perú +51)
    numeroWhatsApp: "51962935852",
    mensajePlantilla:
      "¡Hola! Confirmo mi asistencia a los XV Años de Hellen Lucero ✨\n\nNombre: {nombre}\nDNI: {dni}",
    alt: "Confirmar asistencia aquí",
  },

  // SECCIÓN 9: Regalo (Cristo Redentor) + Despedida
  regalo: {
    imagenFondo: "assets/media/regalo-cristo.jpg",
    imagenPapel: "assets/media/MAE-me-Zy6A.png",
    imagenIconoClic: "assets/media/MAEwp32l0vA.png",
    textoBoton: "Si deseas colaborar con mi regalo, dar clic aquí",
    enlaceRegalo: "https://canva.link/neegk439nkxu7wl",
    despedidaTitulo: "¡ tu presencia es importante para nosotros!",
    despedidaSubtitulo: "Te esperamos",
  },

  // SECCIÓN 10: Galería de Fotos (4 fotografías)
  galeria: [
    {
      imagen: "assets/media/MAHPBtcbydo.png",
      alt: "Fotografía 1 de la quinceañera",
      // Encuadre exacto de Canva (px sobre tarjeta de 425px)
      box: { top: 0, height: 718.96 },
      crop: { left: -26.76, top: 0, width: 478.53, height: 718.96 },
    },
    {
      imagen: "assets/media/MAHPBuyXUzQ.jpg",
      alt: "Fotografía 2 de la quinceañera",
      box: { top: 734.28, height: 683.53 },
      crop: { left: -14.93, top: 0, width: 454.86, height: 683.53 },
    },
    {
      imagen: "assets/media/MAHPpLc9IB4.png",
      alt: "Fotografía familiar",
      box: { top: 1432.81, height: 286.07 },
      crop: { left: -1.57, top: 0, width: 428.13, height: 286.07 },
    },
    {
      imagen: "assets/media/MAHPg1TzG4Y.png",
      alt: "Detalle del vestido en el espejo",
      box: { top: 1733.88, height: 683.53 },
      crop: { left: -751.86, top: -700.97, width: 1556.40, height: 2075.20 },
    },
  ],

  // SECCIÓN 11: Empresas y colaboradores simbólicos (Producción & Música)
  colaboradores: {
    titulo: "Producción & Música",
    empresas: [
      {
        nombre: "JK Producciones",
        logo: "assets/media/logo-jk-producciones.png",
        clase: "colab-logo--jk",
      },
      {
        nombre: "DJ Matt",
        logo: "assets/media/logo-dj-matt.png",
        clase: "colab-logo--matt",
      },
    ],
  },
};
