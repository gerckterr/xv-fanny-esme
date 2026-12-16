# Invitación digital · XV Años de Fanny & Esme

Invitación web interactiva (HTML5 + CSS3 + JavaScript, sin dependencias) lista para publicarse gratis en **GitHub Pages**.

## Estructura

```
xv-fanny-esme/
├── index.html            ← estructura de la invitación (no hace falta editar)
├── css/styles.css        ← diseño: colores, tipografías, animaciones
├── js/
│   ├── event-config.js   ← ★ AQUÍ SE EDITAN TODOS LOS DATOS ★
│   └── main.js           ← lógica: contador, partículas, música, calendario…
└── assets/
    ├── fonts/            ← tipografías alojadas localmente (carga rápida)
    ├── img/              ← foto de las festejadas, favicon, imagen para WhatsApp
    └── audio/            ← canción de fondo (opcional)
```

## 1. Editar los datos

Abre `js/event-config.js` y reemplaza cada `"PENDIENTE"` por el dato real. Lo que siga como `PENDIENTE` aparece en la invitación como **“Por confirmar”**, así nunca se muestra información inventada.

| Dato | Campo | Ejemplo |
|---|---|---|
| Fecha | `evento.fecha` | `"2027-03-20"` (AAAA-MM-DD) |
| Hora (para el contador) | `evento.hora` | `"19:00"` (24 h) |
| Padres | `padres[...]` | un grupo por festejada, o uno solo si los comparten |
| Padrinos / madrinas | `tituloPadrinos`, `padrinos[...]` | agrega tantos bloques como roles haya |
| Templo, dirección y hora de misa | `ceremonia` | |
| Salón, dirección y horario | `recepcion` | |

**Ubicaciones:** si dejas `mapsUrl` vacío, el botón busca automáticamente el lugar por nombre y dirección. Para mayor precisión, abre el lugar en Google Maps → *Compartir* → *Copiar vínculo* y pégalo en `mapsUrl`.

**Fotografía:** copia la foto en `assets/img/` (por ejemplo `festejadas.jpg`) y escribe `foto: "assets/img/festejadas.jpg"`. Para que cargue rápido, usa JPG o WebP de unos 1200 px de alto y menos de 400 KB (puedes comprimirla en squoosh.app). Se recorta automáticamente en el marco de arco (proporción 4:5).

**Música:** copia un `.mp3` en `assets/audio/` y escribe su ruta en `musica.archivo`. El botón flotante solo aparece si hay música. Los navegadores únicamente permiten sonido después de que el invitado toca la pantalla, por eso inicia al tocar “Abrir invitación”. Usa música de la que tengas derecho de uso.

**Efectos de sonido:** campanitas al abrir, un "ting" en los botones y un destello suave al aparecer cada sección. Se generan en el navegador (no hay archivos de audio) y se configuran en `efectosSonido`. El botón flotante silencia música y efectos a la vez. En iPhone no se oyen si el interruptor lateral está en modo silencio.

**Contador:** mientras la fecha esté pendiente se muestra una cuenta de demostración marcada como “Vista previa”. Cambia `vistaPrevia: false` si prefieres que diga solo “Fecha por confirmar”. El día del evento, el contador se reemplaza por `evento.mensajeDiaDelEvento`.

## 2. Vista previa para WhatsApp

WhatsApp no ejecuta JavaScript, así que el título, la descripción y la imagen del enlace se leen de las etiquetas `<meta>` al inicio de `index.html`. La imagen es `assets/img/og-image.jpg` (1200 × 630).

Cuando ya tengas la dirección final, cambia `content="assets/img/og-image.jpg"` por la URL completa, por ejemplo
`https://TU-USUARIO.github.io/xv-fanny-esme/assets/img/og-image.jpg`. Algunas apps solo muestran la imagen con la URL completa.

## 3. Probar en tu computadora

Basta con abrir `index.html` en el navegador. Para probar igual que en internet, puedes usar un servidor local:

```bash
cd xv-fanny-esme
python3 -m http.server 8000
# abre http://localhost:8000
```

## 4. Publicar en GitHub Pages

**Opción A · Desde la web (sin instalar nada)**
1. Entra a github.com e inicia sesión (o crea una cuenta).
2. Crea un repositorio nuevo, por ejemplo `xv-fanny-esme`, como **Public**.
3. En el repositorio: **Add file → Upload files**. Arrastra el *contenido* de la carpeta (`index.html`, `css`, `js`, `assets`, `README.md`) y pulsa **Commit changes**.
4. Ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y pulsa **Save**.
5. En 1 o 2 minutos aparecerá la dirección: `https://TU-USUARIO.github.io/xv-fanny-esme/`.

**Opción B · Con Git**
```bash
cd xv-fanny-esme
git init
git add .
git commit -m "Invitación XV Fanny & Esme"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/xv-fanny-esme.git
git push -u origin main
```
Después activa Pages como en el paso 4.

**Actualizar datos después de publicar:** edita `js/event-config.js` directamente en GitHub (ícono del lápiz) y pulsa *Commit changes*. Los cambios aparecen en uno o dos minutos. Si no los ves, recarga la página (en el celular, abre el enlace en una pestaña nueva).

## Notas técnicas

- Diseño *mobile first*, probado a 390 px (iPhone) y a 1440 px (escritorio).
- Partículas en `<canvas>` con densidad adaptada al tamaño de la pantalla; se pausan cuando la pestaña no está visible.
- Respeta la opción de “reducir movimiento” del sistema.
- Las tipografías Pinyon Script, Cormorant Garamond y Jost se publican bajo licencia SIL Open Font License y se incluyen localmente.
- Zona horaria por defecto: Ciudad de México (`-06:00`, sin horario de verano).
