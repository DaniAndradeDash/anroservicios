/**
 * Servidor estático mínimo para previsualizar la exportación de Next.js.
 * Uso: node scripts/serve.mjs [carpeta] [puerto]
 * Sin dependencias externas.
 */
import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? "out");
const port = Number(process.env.PORT ?? process.argv[3] ?? 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

function resolveFile(rawUrl) {
  const urlPath = decodeURIComponent((rawUrl ?? "/").split("?")[0]);
  const relative = urlPath.replace(/^\/+/, "");
  const base = path.resolve(root, relative);

  // Evita salir de la carpeta exportada.
  if (base !== root && !base.startsWith(`${root}${path.sep}`)) return null;

  for (const candidate of [base, `${base}.html`, path.join(base, "index.html")]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

const server = http.createServer((request, response) => {
  const file = resolveFile(request.url);
  const notFound = path.join(root, "404.html");

  response.setHeader("Cache-Control", "no-store");

  if (!file) {
    response.statusCode = 404;
    response.setHeader("Content-Type", MIME[".html"]);
    if (existsSync(notFound)) {
      createReadStream(notFound).pipe(response);
    } else {
      response.end("404");
    }
    return;
  }

  response.statusCode = 200;
  response.setHeader("Content-Type", MIME[path.extname(file).toLowerCase()] ?? "application/octet-stream");
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(file).pipe(response);
});

server.listen(port, () => {
  console.log(`AnroServicios en http://localhost:${port} (sirviendo ${root})`);
});
