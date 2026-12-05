# Despliegue en Hostinger (cPanel / hPanel)

Este proyecto se exporta como sitio **100% estático**: no necesita Node, PHP,
base de datos ni procesos en el servidor. Solo se suben los archivos de `out/`
a `public_html`.

> **Dominio asumido:** `https://anroservicios.com`. Si usas otro, cámbialo en
> `.env.local`, en `lib/site.ts` y en las reglas de `public/.htaccess` antes de
> compilar.

---

## 1. Compilar en tu equipo

Requisitos: Node.js 20.9+ y npm.

```bash
npm ci
npm run build
```

En PowerShell, si hay problemas de certificados:

```powershell
$env:NODE_OPTIONS="--use-system-ca"
npm ci
npm run build
```

Al terminar debe existir `out/` con, al menos:

```text
out/
├── index.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── manifest.webmanifest
├── .htaccess
├── icon.svg
├── images/
└── _next/
```

Prueba local antes de subir:

```bash
npm run preview
```

Abre <http://localhost:4173> y revisa escritorio y móvil.

---

## 2. Respaldar el sitio actual

1. Entra a **hPanel** → **Sitios web** → **Administrar**.
2. Abre **Administrador de archivos** (File Manager).
3. Entra a `public_html`.
4. Si ya hay un sitio, descarga una copia o comprime la carpeta actual y guárdala
   fuera de `public_html` (por ejemplo `backup-2026-01/`).

No borres la carpeta `.well-known` si existe: se usa para validaciones SSL.

---

## 3. Subir el sitio

### Opción A — Administrador de archivos (recomendada)

1. Genera el ZIP de despliegue (incluye `.htaccess` de forma confiable):

   ```bash
   npm run package
   ```

   Se crea `anroservicios-deploy.zip` en la raíz del proyecto. Si prefieres
   comprimir manualmente, hazlo desde **dentro** de `out/` y confirma que el ZIP
   incluye `.htaccess`; el compresor de Windows puede omitir archivos ocultos.

2. En `public_html`, elimina los archivos del sitio anterior (`index.html`,
   `default.php`, etc.). Conserva `.well-known`.
3. Sube el ZIP con **Subir** y luego usa **Extraer**.
4. Verifica que `index.html`, `.htaccess`, `_next/`, `images/` y `404.html` queden
   directamente en `public_html` (no dentro de una subcarpeta como `out/`).
5. Activa **Mostrar archivos ocultos** en el administrador para confirmar que
   `.htaccess` se subió.

### Opción B — FTP / SFTP (FileZilla)

1. En hPanel → **Archivos** → **Cuentas FTP**, crea o consulta una cuenta.
2. Conéctate con FileZilla (host, usuario, contraseña y puerto 21 o 22).
3. Sube el contenido de `out/` dentro de `public_html`.
4. Asegúrate de incluir archivos ocultos: en FileZilla,
   **Servidor → Forzar la visualización de archivos ocultos**.
5. Permisos recomendados: archivos `644`, carpetas `755`.

---

## 4. SSL y HTTPS

1. hPanel → **Seguridad** → **SSL**.
2. Instala el certificado gratuito (Let's Encrypt) para el dominio y `www`.
3. Activa **Forzar HTTPS** si la opción está disponible.
4. El archivo `.htaccess` también redirige de HTTP a HTTPS y de `www` al dominio
   principal. Si usas otro dominio, edita estas reglas:

```apache
RewriteCond %{HTTP_HOST} ^anroservicios\.com$ [NC]
RewriteCond %{HTTPS} !=on
RewriteRule ^ https://anroservicios.com%{REQUEST_URI} [L,R=301]

RewriteCond %{HTTP_HOST} ^www\.anroservicios\.com$ [NC]
RewriteRule ^ https://anroservicios.com%{REQUEST_URI} [L,R=301]
```

> Mientras el SSL no esté activo, las redirecciones a `https://` pueden causar
> errores. Instala primero el certificado.

---

## 5. Verificación posterior

Abre en el navegador:

- `https://anroservicios.com/` → landing completa.
- `https://anroservicios.com/robots.txt` → debe listar el sitemap.
- `https://anroservicios.com/sitemap.xml` → una URL con `lastmod`.
- `https://anroservicios.com/manifest.webmanifest`.
- `https://anroservicios.com/pagina-inexistente` → página 404 personalizada con
  estado HTTP 404.
- Revisa la consola del navegador: sin errores de fuentes, imágenes ni CSP.
- Prueba el formulario: debe abrir WhatsApp con el mensaje precargado.
- Prueba el botón flotante de WhatsApp y el menú móvil (abrir/cerrar, Escape).

Comprobaciones útiles:

```bash
curl -I https://anroservicios.com/
curl -I https://anroservicios.com/robots.txt
curl -I https://anroservicios.com/pagina-inexistente
```

En las cabeceras deberías ver `X-Content-Type-Options`, `X-Frame-Options`,
`Referrer-Policy`, `Content-Security-Policy`, compresión (`content-encoding`) y
`cache-control`.

---

## 6. Google Search Console y SEO

1. Agrega la propiedad en [Google Search Console](https://search.google.com/search-console).
2. Verifica por DNS o subiendo el archivo HTML que te indique Google.
3. En **Sitemaps**, envía `https://anroservicios.com/sitemap.xml`.
4. Usa **Inspección de URL** para solicitar indexación de la home.
5. Valida los datos estructurados con
   [Rich Results Test](https://search.google.com/test/rich-results).
6. Revisa el rendimiento con [PageSpeed Insights](https://pagespeed.web.dev/).

Datos estructurados incluidos: `LocalBusiness` + `AutoRepair`, `WebSite` y
`FAQPage`. Cuando tengas dirección, correo y perfiles sociales, agrégalos en
`lib/structured-data.ts` (`address`, `email`, `sameAs`) y recompila.

### Google Business Profile

Para SEO local, crea o reclama la ficha de **ANRO Servicios** en Google Business
Profile con la dirección real, horario, teléfono y fotos del taller. El sitio ya
enlaza a una búsqueda de Google Maps, pero una ficha verificada mejora mucho la
visibilidad en "cerca de mí".

---

## 7. Actualizaciones futuras

1. Edita contenido en `lib/content.ts` o `lib/site.ts`.
2. Ejecuta `npm run build`.
3. Sube de nuevo el contenido de `out/`, sobrescribiendo archivos.
4. Purga la caché:
   - hPanel → **Rendimiento** → **Caché** → borrar caché de LiteSpeed.
   - Si usas Cloudflare/Hostinger CDN, purga también ahí.
5. Recarga con `Ctrl + F5`.

El HTML se sirve con `max-age=0, must-revalidate`, así que los cambios se ven al
recargar; los assets con hash de `_next/static` se cachean un año.

---

## 8. Despliegue automático opcional (GitHub Actions + FTP)

El repositorio incluye `.github/workflows/deploy-hostinger.yml` con activación
**manual** (`workflow_dispatch`), para que no falle en cada push hasta que
configures los secretos.

### Secretos del repositorio

En GitHub → **Settings → Secrets and variables → Actions**:

| Secreto | Ejemplo |
| --- | --- |
| `FTP_SERVER` | `ftp.anroservicios.com` o la IP que da Hostinger |
| `FTP_USERNAME` | usuario FTP de hPanel |
| `FTP_PASSWORD` | contraseña FTP |

### Variable opcional

| Variable | Valor |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://anroservicios.com` |

Luego: **Actions → Deploy to Hostinger (FTP) → Run workflow**.

El workflow compila y sube `out/` a `/public_html/` sin borrar archivos remotos
que no estén en el build. Revisa que `.htaccess` se conserve después del primer
despliegue.

---

## 9. Solución de problemas

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| Error 500 al abrir el sitio | Directiva no soportada en `.htaccess` | Renómbralo temporalmente a `.htaccess.bak`; Hostinger/LiteSpeed soporta las incluidas, pero puede variar por plan |
| Error 403 | Permisos incorrectos | Archivos `644`, carpetas `755` |
| Se ve la versión anterior | Caché de LiteSpeed/CDN/navegador | Purga caché y recarga forzada |
| Bucle de redirección | SSL no activo o reglas de dominio | Activa SSL; revisa `RewriteCond` y el dominio |
| 404 genérico de Hostinger | Falta `404.html` o `.htaccess` | Vuelve a subir ambos archivos |
| Imágenes o fuentes no cargan | Falta `_next/` o `images/`, o se subió la carpeta `out/` dentro de `public_html` | Sube el **contenido** de `out/` directamente en `public_html` |
| El formulario no abre WhatsApp | Bloqueador de ventanas emergentes | El formulario muestra un enlace alternativo "Abrir WhatsApp" |
| El botón hamburguesa no abre el menú | Caché con HTML viejo apuntando a chunks `_next` ya reemplazados, o `_next/` incompleto | Purga la caché de LiteSpeed, recarga forzada y confirma que `https://tu-dominio/_next/...` responde 200. El sitio incluye un respaldo sin hidratación, pero requiere que los archivos nuevos estén subidos |
| `robots.txt` o `sitemap.xml` con dominio incorrecto | `NEXT_PUBLIC_SITE_URL` equivocada al compilar | Corrige `.env.local`, recompila y vuelve a subir |
| Los cambios de contenido no aparecen | No se recompiló | `npm run build` y subir de nuevo `out/` |

---

## 10. Rollback

Conserva el ZIP o la carpeta de respaldo del sitio anterior. Para revertir:

1. Vacía `public_html` (excepto `.well-known`).
2. Sube y extrae el respaldo.
3. Purga la caché.

También puedes volver a un commit anterior, ejecutar `npm run build` y subir el
nuevo `out/`.
