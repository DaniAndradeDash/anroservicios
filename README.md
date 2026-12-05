# AnroServicios — Landing page

Sitio de una sola página para **ANRO Servicios**, taller de equipo ligero para
construcción y mecánica rápida en Monterrey, N.L. La página presenta renta, venta
de equipo usado, reparación especializada y servicios mecánicos para auto, con un
diseño industrial/tecnológico y enfoque en conversión por WhatsApp.

- **Stack:** Next.js 16 (App Router), React 19, TypeScript.
- **Salida:** 100% estática (`output: "export"`), lista para subir a Hostinger/cPanel.
- **Sin backend:** el formulario genera un mensaje y abre WhatsApp; no almacena datos.
- **SEO:** metadata, canonical, Open Graph/Twitter, JSON-LD (`LocalBusiness`,
  `AutoRepair`, `FAQPage`), `robots.txt`, `sitemap.xml` y `manifest.webmanifest`.
- **Rendimiento:** fuentes autoalojadas, imágenes locales, CSS propio sin frameworks
  de UI y sin dependencias de cliente más allá de React.

## Requisitos

- Node.js 20.9 o superior (probado con Node 24).
- npm.

## Inicio rápido

```bash
npm install
npm run dev
```

Abre <http://localhost:3000>.

> **Redes corporativas con certificados internos:** si `npm` o `next` fallan por
> TLS, ejecuta los comandos con `NODE_OPTIONS=--use-system-ca`. En PowerShell:
>
> ```powershell
> $env:NODE_OPTIONS="--use-system-ca"
> npm install
> ```

## Compilar y previsualizar

```bash
npm run build
npm run preview
```

- `npm run build` genera la carpeta `out/`.
- `npm run preview` sirve `out/` en <http://localhost:4173> con un servidor Node
  sin dependencias (`scripts/serve.mjs`).

## Configuración

1. Copia `.env.example` a `.env.local`.
2. Ajusta la URL pública si el dominio final no es `https://anroservicios.com`:

```env
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

La variable se incorpora al HTML **en tiempo de build**. Si cambia el dominio,
vuelve a compilar y sube de nuevo `out/`.

## Estructura del proyecto

```text
app/
  layout.tsx            Metadatos globales, fuentes locales, header/footer
  page.tsx              Landing: orden de secciones + JSON-LD
  globals.css           Sistema de diseño y responsive completo
  robots.ts             robots.txt
  sitemap.ts            sitemap.xml
  manifest.ts           manifest.webmanifest
  not-found.tsx         Página 404
  icon.svg              Favicon
  fonts/                Barlow, Barlow Condensed y JetBrains Mono (woff2)
components/             Secciones y UI (Hero, Rental, QuoteForm, etc.)
lib/
  site.ts               Dominio, teléfono, WhatsApp, horario, navegación
  content.ts            Servicios, precios, inventario, FAQs, galería
  structured-data.ts    JSON-LD de negocio, servicios y preguntas
public/
  images/               Fotografías locales + imagen Open Graph (1200×630)
  .htaccess             HTTPS, caché, compresión, seguridad y 404
scripts/serve.mjs       Vista previa local de out/
```

## Dónde editar el contenido

| Qué | Archivo |
| --- | --- |
| Teléfono, WhatsApp, horario, dominio, navegación | `lib/site.ts` |
| Servicios, precios de renta, equipo usado, reparaciones, FAQs, galería | `lib/content.ts` |
| Título, descripción, keywords, Open Graph | `app/layout.tsx` y `app/page.tsx` |
| Datos estructurados (Schema.org) | `lib/structured-data.ts` |
| Colores, tipografía, espaciados y responsive | `app/globals.css` (`:root`) |
| Mensaje precargado del formulario | `components/QuoteForm.tsx` |
| Imagen para compartir en redes | `public/images/og-anroservicios.jpg` |
| Reglas de servidor | `public/.htaccess` |

### Datos pendientes de confirmar

El sitio usa la información disponible actualmente. **No se inventaron** dirección
física, correo ni redes sociales. Cuando los tengas:

- Agrega `streetAddress`, `email` y perfiles en `lib/site.ts` y
  `lib/structured-data.ts` (campo `sameAs`).
- Actualiza `site.mapsUrl` con la ficha real de Google Business Profile.
- Mantén los precios en MXN + IVA y la leyenda de disponibilidad.

## Despliegue en Hostinger

Guía paso a paso: **[DEPLOY-HOSTINGER.md](./DEPLOY-HOSTINGER.md)**.

Resumen: compila, sube **el contenido** de `out/` a `public_html` (incluido
`.htaccess`), activa el SSL y verifica `robots.txt`, `sitemap.xml` y la página 404.

## Scripts

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en `:3000` |
| `npm run build` | Exportación estática a `out/` |
| `npm run preview` / `npm start` | Sirve `out/` en `:4173` |
| `npm run package` | Genera `anroservicios-deploy.zip` (incluye `.htaccess`) |
| `npm install` | Instala dependencias |

## Notas técnicas

- La exportación estática no incluye servidor Node ni rutas API. Cualquier
  formulario debe resolverse en el navegador (aquí: WhatsApp).
- `trailingSlash: true` genera URLs con `/` final; `images.unoptimized: true` evita
  depender del optimizador de imágenes de Next.
- Los archivos `.txt` de `out/` (payloads RSC de Next) son normales y no afectan el
  sitio; no los borres si haces despliegues incrementales.
- El menú móvil se renderiza fuera del `<header>` a propósito: el `backdrop-filter`
  del header crea un *containing block* que rompería `position: fixed`.
- El menú incluye un respaldo inline que abre/cierra con HTML/CSS si React no
  llega a hidratar (por ejemplo, si un chunk de `_next` no carga o el HTML quedó
  cacheado de un despliegue anterior). React lo desactiva al marcar
  `data-hydrated="true"`.
- Si cambias el dominio, actualiza también las reglas `RewriteCond` de
  `public/.htaccess` (HTTPS y `www`).

## Checklist antes de publicar

- [ ] `npm run build` sin errores y `out/index.html` presente.
- [ ] `NEXT_PUBLIC_SITE_URL` con el dominio definitivo.
- [ ] Teléfono y WhatsApp correctos en `lib/site.ts`.
- [ ] Precios y disponibilidad vigentes en `lib/content.ts`.
- [ ] Imagen Open Graph y favicon revisados.
- [ ] SSL activo y HTTPS forzado en Hostinger.
- [ ] `https://dominio.com/robots.txt` y `/sitemap.xml` responden.
- [ ] Enviar el sitemap en Google Search Console.
- [ ] Probar el formulario y el botón flotante de WhatsApp en móvil.
