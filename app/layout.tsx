import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

const barlow = localFont({
  src: [
    { path: "./fonts/barlow-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/barlow-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/barlow-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/barlow-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-barlow",
  display: "swap",
  fallback: ["Segoe UI", "system-ui", "sans-serif"],
});

const barlowCondensed = localFont({
  src: [
    { path: "./fonts/barlow-condensed-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/barlow-condensed-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/barlow-condensed-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
  fallback: ["Arial Narrow", "Impact", "sans-serif"],
});

const jetbrainsMono = localFont({
  src: [{ path: "./fonts/jetbrains-mono-400-600.woff2", weight: "400 600", style: "normal" }],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
  fallback: ["Consolas", "ui-monospace", "monospace"],
});

const title = "AnroServicios | Renta, venta y reparación de equipo ligero en Monterrey";
const description =
  "Renta y venta de equipo ligero para construcción en Monterrey: allanadoras, reglas láser TOPP SCREED, rompedoras, generadores y vibradores. Reparación especializada y mecánica rápida para tu auto. Envíos a todo México.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | AnroServicios",
  },
  description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  keywords: [
    "renta de equipo para construcción Monterrey",
    "renta de allanadora Monterrey",
    "renta de regla láser TOPP SCREED",
    "reparación de allanadoras Monterrey",
    "reparación de generadores Monterrey",
    "venta de equipo usado construcción",
    "mecánica rápida Monterrey",
    "taller mecánico Monterrey",
    "AnroServicios",
    "ANRO Servicios",
  ],
  alternates: {
    canonical: "/",
  },
  category: "Construcción y mecánica automotriz",
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "/",
    siteName: site.name,
    title,
    description,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: "AnroServicios — renta, venta y reparación de equipo ligero en Monterrey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07090c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={`${barlow.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
        {/*
          Respaldo sin hidratación: si los chunks de React no cargan (caché
          vieja, deploy incompleto, red), el botón hamburguesa seguiría muerto.
          Este script permite abrir/cerrar el menú con HTML/CSS y se desactiva
          en cuanto React marca data-hydrated="true".
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function () {
  var root = document.documentElement;
  function setExpanded(button, open) {
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
  function closeMenu(menu, button) {
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    menu.setAttribute("aria-hidden", "true");
    if (button) setExpanded(button, false);
  }
  document.addEventListener("click", function (event) {
    var target = event.target;
    var button = target && target.closest ? target.closest(".menu-toggle") : null;
    if (!button || root.dataset.hydrated === "true") return;
    var menu = document.getElementById("mobile-menu");
    if (!menu) return;
    event.preventDefault();
    event.stopPropagation();
    var open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    setExpanded(button, open);
  }, true);
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || root.dataset.hydrated === "true") return;
    var menu = document.getElementById("mobile-menu");
    if (menu && menu.classList.contains("is-open")) {
      closeMenu(menu, document.querySelector(".menu-toggle"));
    }
  });
})();`,
          }}
        />
      </body>
    </html>
  );
}
