# FrikiMusic web

Sitio de [frikimusic.org](https://frikimusic.org): landing (español e inglés), reproductor web, páginas legales y una API mínima. Se despliega en Vercel como sitio estático con funciones serverless; no hay paso de build.

## Estructura

| Ruta | Qué es |
| --- | --- |
| `index.html` | Landing en español. |
| `en/index.html` | Landing en inglés (mismo diseño y scripts; textos traducidos). |
| `css/`, `js/`, `assets/` | Estilos, scripts e imágenes de la landing. |
| `js/lang.js` | Idioma de la landing (`FM.t`, `FM.locale`). Se carga antes que `main.js`. |
| `privacidad.html`, `terminos.html` | Páginas legales (solo en español). |
| `compartir.html` | Página de playlists compartidas (`/p/:código`, `noindex`). |
| `reproductor/` | Reproductor web (módulos ES en `js/`, estilos en `css/`, librerías en `vendor/`). Instalable como app (`manifest.webmanifest`). |
| `api/` | Funciones serverless: `downloads` (versiones y contadores de GitHub), `windows` (redirige al instalador), `play` y `top` (estadísticas, Supabase). |
| `supabase/schema.sql` | Esquema de la base de datos (RLS activado; las funciones solo las ejecuta `service_role`). |
| `extension-ytfetch/`, `FrikiMusic-Bridge.zip` | Extensión del navegador para el reproductor. |
| `vercel.json` | Cabeceras de seguridad, CSP, caché, rewrites y redirecciones. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | SEO. Si añades una página, añádela también al sitemap. |

## Variables de entorno (Vercel)

- `GITHUB_TOKEN` (opcional): sube el límite de la API de GitHub de 60 a 5000 peticiones/hora.
- `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` (o `SUPABASE_SECRET_KEY`): base de datos de `play` y `top`.
- `KV_REST_API_URL` / `KV_REST_API_TOKEN` (o `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`): Redis de `api/_redis.js`.

## Cosas a tener en cuenta

- **CSP**: `vercel.json` permite los scripts inline de la landing por hash (`sha256`). Si cambias el contenido de un `<script>` inline de `index.html`, `en/index.html` o `compartir.html`, hay que recalcular su hash y actualizar `Content-Security-Policy`; si no, el navegador lo bloquea. Si añades un servicio externo (fuentes, APIs), añade su dominio a `font-src`/`connect-src`/`img-src`.
- **Idiomas**: los textos de la landing están en el HTML; los de los scripts, en `js/lang.js`. Al cambiar un texto en `index.html`, cámbialo también en `en/index.html`.
- **Descargas**: `api/downloads` suma los contadores de todas las releases (hasta 10 páginas de 100) y se cachea 10 minutos; si GitHub falla, la web recurre a la API pública desde el navegador.
- **Formulario de contacto**: envía a Web3Forms con la clave pública de `js/main.js` (`WEB3FORMS_ACCESS_KEY`).
- `js/versus.js` no se carga en ninguna página; está pendiente de usarse o borrarse.
