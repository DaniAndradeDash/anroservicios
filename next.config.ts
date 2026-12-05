import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportación 100% estática: ideal para cPanel / Hostinger (solo archivos).
  output: "export",
  trailingSlash: true,
  images: {
    // La exportación estática no usa el optimizador de imágenes de Next.
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
