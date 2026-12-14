# Web de Buelta ta Saltoka Gimnasia Kluba

Web estática (HTML + CSS, sin dependencias) del club de gimnasia de trampolín Buelta ta Saltoka (Bilbao).
Castellano en la raíz y euskera en `eu/`, con las mismas páginas y nombres de archivo en los dos idiomas.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` / `eu/index.html` | Inicio |
| `club.html` / `eu/club.html` | El club / Kluba |
| `entrena.html` / `eu/entrena.html` | Horario, lugar, requisitos y cómo apuntarse |
| `competiciones.html` / `eu/competiciones.html` | Competiciones, logros y galería |
| `socios.html` / `eu/socios.html` | Asamblea General, convocatorias y carpeta privada de socios |
| `contacto.html` / `eu/contacto.html` | Contacto, aviso legal y privacidad |
| `cuota-2027.html` / `eu/cuota-2027.html` | Aviso de la junta: cuota de 2027, reconocimiento médico y licencia (no está en el menú) |
| `css/estilos.css` | Estilos comunes (colores en `:root`, modo oscuro automático) |
| `js/menu.js` | Menú desplegable en móvil, vídeos que se cargan al pulsar y avisos con fecha de caducidad (`data-hasta`) |
| `img/` | Logo, iconos y fotos (`img/fotos/`, cada foto en tamaño normal y `-sm`) |

Cabecera y pie se repiten en cada página: si cambias un enlace del menú o del pie, cámbialo en las 14 páginas.

## Publicar la web (GitHub Pages)

1. En GitHub: **Settings → Pages**.
2. En *Build and deployment*, elige **Deploy from a branch**.
3. Selecciona la rama donde esté la web y la carpeta **`/ (root)`**, y pulsa **Save**.
4. En unos minutos la web estará en `https://enaizabil.github.io/Web-Saltoka/`.

## Tareas habituales

### Publicar una convocatoria de asamblea

Los estatutos (art. 21) obligan a publicar la convocatoria en la web oficial **con al menos 15 días de antelación**.

1. Sube la convocatoria y la documentación a la carpeta privada de socios del Drive
   (`Saltoka / Saltoka - Documentación socios (privado)`).
2. En `socios.html`, sustituye el bloque marcado con el comentario `CONVOCATORIA` por la fecha, la hora,
   el lugar (1ª y 2ª convocatoria) y el orden del día. Haz lo mismo en `eu/socios.html` (comentario `DEIALDIA`).
3. Cuando se celebre la asamblea, vuelve a dejar el aviso de «no hay ninguna asamblea convocada» con la fecha de la última.

### Aviso de la cuota de 2027 (temporal)

La página `cuota-2027.html` (y `eu/cuota-2027.html`) no está en el menú. Se enlaza desde una franja en la portada
y desde «Cómo apuntarte» en `entrena.html`.

1. La franja de la portada se oculta sola desde el **18 de enero de 2027**: lo indica el atributo
   `data-hasta="2027-01-18"`, que lee `js/menu.js`. Cuando quieras, borra el bloque marcado con el comentario
   `AVISO CUOTA 2027` en `index.html` y en `eu/index.html`.
2. La página puede quedarse como archivo. Si la retiras, borra también el enlace de `entrena.html` y `eu/entrena.html`.
3. Para un aviso nuevo, copia `cuota-2027.html` y `eu/cuota-2027.html` con otro nombre y cambia el contenido de `<main>`.
   Para una franja que caduque sola, usa `<aside class="banner" data-hasta="AAAA-MM-DD">`.

### Dar acceso a la carpeta de socios

La carpeta es privada. En Google Drive: botón derecho → **Compartir** → añade el correo de cada socio o socia
con permiso de **Lector**. No uses «Cualquier persona con el enlace»: anularía la protección.

### Añadir o cambiar fotos

- Publica solo fotos de deportistas con **autorización de imagen firmada**, y sin nombres en el archivo ni en el pie de foto.
- Guarda cada foto en dos tamaños dentro de `img/fotos/`: `nombre.jpg` (unos 1400 px de ancho) y `nombre-sm.jpg` (unos 700 px).
  Quita los metadatos (EXIF/GPS) antes de subirlas.

### Cambiar horario, correo o Instagram

Busca el texto en las 14 páginas (por ejemplo, `10:00` o `saltokacg@gmail.com`) y cámbialo en todas.

## Pendientes

- Puntuaciones de Oihan Ruiz en el Mundial por Edades de Nanjing (noviembre de 2026, 12.º): consultarlas en la web
  de la Real Federación Española de Gimnasia y añadirlas a `competiciones.html` y `eu/competiciones.html`.
