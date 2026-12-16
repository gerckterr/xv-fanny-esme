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
    // Mensaje principal de la sección de presentación
    mensaje:
      "Con la bendición de Dios y el amor de nuestras familias, tenemos el honor de invitarte a celebrar nuestros XV años.",
    // Frase corta opcional bajo los nombres (déjala vacía "" si no la quieres)
    frase: "Una noche mágica para recordar por siempre",
    // Fotografía principal. Ejemplo: "assets/img/festejadas.jpg"
    foto: "PENDIENTE",
    // Texto alternativo de la foto (accesibilidad)
    fotoAlt: "Fanny y Esme",
  },

  /* ---------- FECHA Y HORA DEL EVENTO ----------
     El contador regresivo cuenta hasta esta fecha y hora.
     fecha: formato AAAA-MM-DD   →  ejemplo "2027-03-20"
     hora:  formato 24 h HH:MM   →  ejemplo "19:00"
     zonaHoraria: desfase respecto a UTC. Ciudad de México = "-06:00"   */
  evento: {
    fecha: "PENDIENTE",
    hora: "PENDIENTE",
    zonaHoraria: "-06:00",
    // Duración aproximada (horas) para el recordatorio en Google Calendar
    duracionHoras: 6,
    // Mensaje que sustituye al contador cuando llega el gran día
    mensajeDiaDelEvento: "¡Hoy es la noche mágica! Te esperamos para celebrar juntos.",
  },

  /* ---------- PADRES ----------
     Un grupo por festejada. Si Fanny y Esme comparten padres,
     deja un solo grupo y en "titulo" escribe "Nuestros padres".     */
  padres: [
    {
      titulo: "Padres de Fanny",
      nombres: ["PENDIENTE", "PENDIENTE"],
    },
    {
      titulo: "Padres de Esme",
      nombres: ["PENDIENTE", "PENDIENTE"],
    },
  ],

  /* ---------- PADRINOS ----------
     Agrega o quita bloques según necesites. Ejemplos de "rol":
     "Padrinos de velación", "Padrinos de anillo", "Padrinos de pastel"… */
  padrinos: [
    {
      rol: "Padrinos de velación",
      nombres: ["PENDIENTE", "PENDIENTE"],
    },
  ],

  /* ---------- CEREMONIA RELIGIOSA ---------- */
  ceremonia: {
    templo: "PENDIENTE",
    direccion: "PENDIENTE",
    horaMisa: "PENDIENTE",        // ejemplo "17:00" o "5:00 p.m."
    // Opcional: pega aquí el enlace de Google Maps (botón "Compartir").
    // Si lo dejas vacío, se buscará automáticamente con templo + dirección.
    mapsUrl: "",
  },

  /* ---------- RECEPCIÓN ---------- */
  recepcion: {
    salon: "PENDIENTE",
    direccion: "PENDIENTE",
    horario: "PENDIENTE",         // ejemplo "20:00 a 2:00 h"
    mapsUrl: "",
  },

  /* ---------- CONFIRMACIÓN POR WHATSAPP ----------
     Número con código de país, SOLO dígitos, sin "+" ni espacios.
     México: 52 + 10 dígitos  →  ejemplo "525512345678"          */
  confirmacion: {
    telefonoWhatsApp: "PENDIENTE",
    // Fecha límite opcional, en texto libre. Ejemplo: "1 de marzo"
    fechaLimite: "",
    mensaje: "¡Hola! Quiero confirmar mi asistencia a los XV años de Fanny & Esme.",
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

  /* ---------- VISTA PREVIA ----------
     Mientras la fecha esté PENDIENTE, el contador muestra una cuenta
     de demostración (marcada como "Vista previa") para que veas cómo
     se verá. Cambia a false para mostrar "Fecha por confirmar".     */
  vistaPrevia: true,
};
