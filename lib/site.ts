const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://anroservicios.com";

/** URL pública del sitio, sin slash final. Configúrala en .env / variables de Hostinger. */
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const site = {
  name: "AnroServicios",
  legalName: "ANRO Servicios",
  shortName: "ANRO",
  tagline: "Equipo ligero, refacciones y mecánica rápida",
  description:
    "Renta, venta y reparación de equipo ligero para construcción en Monterrey, N.L. Allanadoras, reglas láser, rompedoras, generadores y vibradores. Mecánica rápida para tu auto y envíos a todo México.",
  phoneDisplay: "81 3140 4726",
  phoneE164: "+528131404726",
  phoneHref: "tel:+528131404726",
  whatsappNumber: "528131404726",
  whatsappDisplay: "+52 81 3140 4726",
  email: null,
  city: "Monterrey",
  state: "Nuevo León",
  country: "México",
  addressLine: "Monterrey, Nuevo León, México",
  coordinates: "25.6866° N / 100.3161° O",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=ANRO+Servicios+Monterrey",
  openingHours: [
    { days: "Lunes a viernes", time: "9:00 – 18:00" },
    { days: "Sábado", time: "9:00 – 14:00" },
    { days: "Domingo", time: "Cerrado" },
  ],
  hoursShort: "Lun–Vie 9:00–18:00 · Sáb 9:00–14:00",
  ogImage: "/images/og-anroservicios.jpg",
} as const;

export const NAV_LINKS = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Renta", href: "/#renta" },
  { label: "Equipo usado", href: "/#venta" },
  { label: "Reparación", href: "/#reparacion" },
  { label: "Mecánica rápida", href: "/#mecanica" },
  { label: "Taller", href: "/#taller" },
  { label: "Preguntas", href: "/#preguntas" },
] as const;

export function waLink(message = "Hola AnroServicios, quiero cotizar un servicio.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WA_DEFAULT = waLink();
