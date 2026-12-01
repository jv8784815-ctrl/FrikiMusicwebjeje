<div align="center">

<img src="assets/img/frikimusic-logo.png" alt="Logo de FrikiMusic" width="96" height="96">

# FrikiMusic · Web

**Tu música, con letra y a tu manera.**

Sitio oficial de FrikiMusic: landing en español e inglés, reproductor web, galería y una API mínima.

[![Sitio web](https://img.shields.io/badge/Sitio_web-frikimusic.org-2f7bf5?style=for-the-badge)](https://frikimusic.org)
[![Reproductor web](https://img.shields.io/badge/Reproductor-web-8A5CF6?style=for-the-badge)](https://frikimusic.org/reproductor/)
[![English](https://img.shields.io/badge/English-version-555?style=for-the-badge)](https://frikimusic.org/en/)

![Android](https://img.shields.io/badge/Android-3DDC84?style=flat-square&logo=android&logoColor=white)
![Windows](https://img.shields.io/badge/Windows-0078D4?style=flat-square&logo=windows&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000?style=flat-square&logo=vercel&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

<br>

<img src="assets/img/og-image-es.jpg" alt="FrikiMusic en PC, portátil y móvil Android" width="100%">

</div>

---

## ✨ ¿Qué es FrikiMusic?

Un reproductor de música **gratuito** para **Android y Windows**, creado por **Josexo**, un desarrollador independiente. Está pensado para escuchar música con letra, sin anuncios y sin cuenta propia.

<div align="center">

<img src="assets/galeria/frikimusic-banner-letras-sincronizadas.webp" alt="Letras sincronizadas y traducidas en FrikiMusic para Android" width="100%">

</div>

| | |
| --- | --- |
| 🎤 **Letras sincronizadas y traducidas** | Línea a línea, con la estrofa activa resaltada y traducción sin salir del reproductor. |
| 🎨 **Color dinámico real** | La interfaz toma el color que más se repite en la carátula del álbum. |
| ⬇️ **Streaming y descargas** | Escucha en línea o sin conexión, sin registrarte en FrikiMusic. |
| 🔁 **Tus playlists** | Inicio de sesión opcional con Spotify y YouTube Music para traer playlists y Me gusta. |
| 🧩 **Material Design 3** | Interfaz cuidada y temas personalizables. |
| 💬 **Discord** | Presencia de reproducción que muestra lo que estás escuchando. |

> Solo en **Android**: gestos en el reproductor, estadísticas de escucha, salas para escuchar con otras personas, portadas animadas, widget y DJ con IA opcional.
> Solo en **Windows**: importar playlists pegando un enlace, pantalla completa con F11 y reproductor basado en VLC.

## 📱 Capturas

<div align="center">
<table>
  <tr>
    <td align="center"><img src="assets/galeria/frikimusic-inicio-android.webp" alt="Inicio en Android" width="200"><br><sub>Inicio</sub></td>
    <td align="center"><img src="assets/galeria/frikimusic-letras-sincronizadas-android.webp" alt="Letras sincronizadas en Android" width="200"><br><sub>Letras</sub></td>
    <td align="center"><img src="assets/galeria/frikimusic-reproductor-android.webp" alt="Reproductor en Android" width="200"><br><sub>Reproductor</sub></td>
    <td align="center"><img src="assets/galeria/frikimusic-estadisticas-android.webp" alt="Estadísticas en Android" width="200"><br><sub>Estadísticas</sub></td>
  </tr>
</table>

<img src="assets/img/hero-devices-v5.webp" alt="FrikiMusic en monitor, portátil y móvil" width="85%">

</div>

Más capturas en la [galería](https://frikimusic.org/galeria.html).

## 🔗 Enlaces

- 🌐 Sitio y descargas: <https://frikimusic.org/#descargas>
- ▶️ Reproductor web: <https://frikimusic.org/reproductor/>
- 🖼️ Galería: <https://frikimusic.org/galeria.html>
- 🇬🇧 English: <https://frikimusic.org/en/>
- 🧑‍💻 Desarrollador: [jv8784815-ctrl](https://github.com/jv8784815-ctrl)

---

## 🛠️ Sobre este repositorio

Sitio de [frikimusic.org](https://frikimusic.org): landing (español e inglés), reproductor web, galería, páginas legales y una API mínima. Se despliega en **Vercel** como sitio estático con funciones serverless; **no hay paso de build**.

### Estructura

| Ruta | Qué es |
| --- | --- |
| `index.html` | Landing en español. |
| `en/index.html` | Landing en inglés (mismo diseño y scripts; textos traducidos). |
| `galeria.html` | Galería de capturas (solo en español). Cada imagen está también en el JSON-LD y en `sitemap.xml`. |
| `css/`, `js/`, `assets/` | Estilos, scripts e imágenes de la landing. |
| `js/lang.js` | Idioma de la landing (`FM.t`, `FM.locale`). Se carga antes que `main.js`. |
| `css/lang-switch.css`, `js/lang-switch.js` | Selector de idioma desplegable de la cabecera (ES / EN), en todas las páginas con cabecera. |
| `privacidad.html`, `terminos.html` | Páginas legales (solo en español, `noindex`). |
| `compartir.html` | Página de playlists compartidas (`/p/:código`, `noindex`). |
| `reproductor/` | Reproductor web (módulos ES en `js/`, estilos en `css/`, librerías en `vendor/`). Instalable como app (`manifest.webmanifest`). |
| `api/` | Funciones serverless: `downloads` (versiones y contadores de GitHub), `windows` (redirige al instalador), `play` y `top` (estadísticas, Supabase). |
| `supabase/schema.sql` | Esquema de la base de datos (RLS activado; las funciones solo las ejecuta `service_role`). |
| `extension-ytfetch/`, `FrikiMusic-Bridge.zip` | Extensión del navegador para el reproductor. |
| `vercel.json` | Cabeceras de seguridad, CSP, caché, rewrites y redirecciones. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | SEO. Si añades una página, añádela también al sitemap. |

### Variables de entorno (Vercel)

- `GITHUB_TOKEN` (opcional): sube el límite de la API de GitHub de 60 a 5000 peticiones/hora.
- `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` (o `SUPABASE_SECRET_KEY`): base de datos de `play` y `top`.
- `KV_REST_API_URL` / `KV_REST_API_TOKEN` (o `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`): Redis de `api/_redis.js`.

### Cosas a tener en cuenta

- **CSP**: `vercel.json` permite los scripts inline de la landing por hash (`sha256`). Si cambias el contenido de un `<script>` inline de `index.html`, `en/index.html` o `compartir.html`, hay que recalcular su hash y actualizar `Content-Security-Policy`; si no, el navegador lo bloquea. Si añades un servicio externo (fuentes, APIs), añade su dominio a `font-src`/`connect-src`/`img-src`.
- **Idiomas**: los textos de la landing están en el HTML; los de los scripts, en `js/lang.js`. Al cambiar un texto en `index.html`, cámbialo también en `en/index.html`.
- **Galería**: al añadir una imagen, agrégala a `galeria.html` (figura y JSON-LD) y a `sitemap.xml`.
- **Imágenes de vista previa**: `og-image-es.jpg` y `og-image-en.jpg` (1200×630) son las que se ven al compartir el enlace. `frikimusic-reproductor-android-windows-web.jpg` es una copia del banner en español.
- **Descargas**: `api/downloads` suma los contadores de todas las releases (hasta 10 páginas de 100) y se cachea 10 minutos; si GitHub falla, la web recurre a la API pública desde el navegador.
- **Formulario de contacto**: envía a Web3Forms con la clave pública de `js/main.js` (`WEB3FORMS_ACCESS_KEY`).
- `js/versus.js` no se carga en ninguna página; está pendiente de usarse o borrarse.

---

## 🇬🇧 English

**FrikiMusic** is a free music player for **Android and Windows**, made by **Josexo**, an independent developer. It focuses on listening with lyrics: synced, line-by-line lyrics with built-in translation, true dynamic color, streaming, offline downloads and a polished Material Design 3 interface. No ads and no FrikiMusic account.

<div align="center">
<img src="assets/img/og-image-en.jpg" alt="FrikiMusic on PC, laptop and Android" width="100%">
<br><br>
<img src="assets/galeria/frikimusic-banner-letras-sincronizadas-en.webp" alt="Synced and translated lyrics in FrikiMusic for Android" width="100%">
</div>

This repository contains the website ([frikimusic.org/en](https://frikimusic.org/en/)): landing page, web player, gallery and a small serverless API, deployed on Vercel with no build step.

---

<div align="center">

Hecho con ♥ por **[Josexo](https://github.com/jv8784815-ctrl)**

FrikiMusic no es una aplicación oficial de Spotify, YouTube, Google, Discord ni de ninguna otra marca mencionada, y no está afiliada a ellas.

</div>
