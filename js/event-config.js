/* =====================================================================
   CONFIGURACIÓN DE LA INVITACIÓN – XV AÑOS FANNY & ESME
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para cambiar los datos.
   No hace falta tocar el diseño (CSS) ni la lógica (main.js).

   REGLAS SENCILLAS
   • Escribe el texto entre comillas:  nombre: "Parroquia de San José",
   • No borres las comas al final de cada línea.
   • Todo lo que diga  "PENDIENTE"  todavía no tiene dato real.
     Mientras siga así, en la invitación aparecerá como "Por confirmar".
   • Las rutas de fotos y música son relativas a la carpeta del proyecto,
     por ejemplo: "assets/img/festejadas.jpg"
   ===================================================================== */

window.EVENT_CONFIG = {

  /* ---------- FESTEJADAS ---------- */
  festejadas: {
    nombre1: "Fanny",
    nombre2: "Esme",
    // Nombres completos (aparecen debajo de los nombres en la portada). Déjalo "" para ocultarlo.
    nombresCompletos: "Estefanía y Esmeralda Ramírez",
    // Mensaje principal de la sección de presentación
    mensaje:
      "Con la bendición de Dios y el amor de nuestras familias, tenemos el honor de invitarte a celebrar nuestros XV años.",
    // Frase corta opcional bajo los nombres (déjala vacía "" si no la quieres)
    frase: "Una noche mágica para recordar por siempre",
    // Fotografía principal. Ejemplo: "assets/img/festejadas.jpg"
    foto: "PENDIENTE",
    // Texto alternativo de la foto (accesibilidad)
    fotoAlt: "Estefanía y Esmeralda Ramírez",
  },

  /* ---------- FECHA Y HORA DEL EVENTO ----------
     El contador regresivo cuenta hasta esta fecha y hora.
     fecha: formato AAAA-MM-DD   →  ejemplo "2027-03-20"
     hora:  formato 24 h HH:MM   →  ejemplo "19:00"
     zonaHoraria: desfase respecto a UTC. Ciudad de México = "-06:00"   */
  evento: {
    fecha: "PENDIENTE",
    hora: "13:00",              // inicio de la misa
    zonaHoraria: "-06:00",
    // Duración aproximada (horas) del bloque en Google Calendar (13:00 + 11 h = medianoche)
    duracionHoras: 11,
    // Mensaje que sustituye al contador cuando llega el gran día
    mensajeDiaDelEvento: "¡Hoy es la noche mágica! Te esperamos para celebrar juntos.",
  },

  /* ---------- PADRES ----------
     Un grupo por familia. "titulo" es opcional (déjalo "" para ocultarlo).
     Si cada festejada tuviera padres distintos, agrega otro grupo.   */
  padres: [
    {
      titulo: "",
      nombres: ["Francisco Ramírez", "Luz Ortíz"],
    },
  ],

  /* ---------- PADRINOS / MADRINAS ----------
     tituloSeccion: encabezado de la tarjeta destacada.
     Agrega bloques si hay padrinos con un rol específico, por ejemplo
     { rol: "Padrinos de anillo", nombres: ["…", "…"] }. "rol" puede ir vacío. */
  tituloPadrinos: "Nuestras madrinas",
  padrinos: [
    {
      rol: "",
      nombres: ["Noemí Martínez", "Karen Gaytán"],
    },
  ],

  /* ---------- CEREMONIA RELIGIOSA ---------- */
  ceremonia: {
    templo: "Parroquia San Francisco de Asís",
    direccion: "16 de Julio 304, San Francisco, C.P. 37295",
    horaMisa: "13:00",            // formato 24 h → se muestra "1:00 p.m."
    // Opcional: pega aquí el enlace de Google Maps (botón "Compartir").
    // Si lo dejas vacío, se buscará automáticamente con templo + dirección.
    mapsUrl: "",
  },

  /* ---------- RECEPCIÓN ---------- */
  recepcion: {
    salon: "Long Beach",
    direccion: "Fraccionamiento Paraíso Real, C.P. 37294",
    horario: "16:00",             // formato 24 h → se muestra "4:00 p.m."
    mapsUrl: "",
  },

  /* ---------- CÓDIGO DE VESTIMENTA (opcional) ----------
     Déjalo vacío "" para ocultar la sección. Ejemplo: "Formal"     */
  vestimenta: "",

  /* ---------- MÚSICA AMBIENTAL (opcional) ----------
     Copia un .mp3 en assets/audio/ y escribe su ruta.
     Si lo dejas vacío, el botón de música no aparece.             */
  musica: {
    archivo: "",                 // ejemplo "assets/audio/cancion.mp3"
    volumen: 0.5,                // 0 a 1
    reproducirAlAbrir: true,     // inicia al tocar "Abrir invitación"
  },

  /* ---------- EFECTOS DE SONIDO ----------
     Se generan con el navegador (no requieren archivos).
     El botón flotante de sonido permite silenciarlos en cualquier momento. */
  efectosSonido: {
    activado: true,
    volumen: 0.6,                // 0 a 1
    alAbrir: true,               // campanitas mágicas al abrir la invitación
    alTocarBotones: true,        // "ting" de cristal en los botones
    alAparecerSecciones: true,   // destello suave al aparecer cada sección
  },

  /* ---------- VISTA PREVIA ----------
     Mientras la fecha esté PENDIENTE, el contador muestra una cuenta
     de demostración (marcada como "Vista previa") para que veas cómo
     se verá. Cambia a false para mostrar "Fecha por confirmar".     */
  vistaPrevia: true,
};
