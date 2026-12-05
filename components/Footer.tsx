import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { site, WA_DEFAULT } from "@/lib/site";

const serviceLinks = [
  { label: "Renta de equipo", href: "/#renta" },
  { label: "Venta de usado", href: "/#venta" },
  { label: "Reparación", href: "/#reparacion" },
  { label: "Mecánica rápida", href: "/#mecanica" },
];

const companyLinks = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Taller", href: "/#taller" },
  { label: "Preguntas frecuentes", href: "/#preguntas" },
  { label: "Cotizar", href: "/#cotizar" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contacto">
      <div className="footer__watermark" aria-hidden="true">
        ANRO
      </div>

      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p className="footer__description">
            Renta, venta y reparación de equipo ligero para construcción, además de mecánica rápida
            para tu auto. Taller en Monterrey y envíos a todo México.
          </p>
          <div className="footer__contact">
            <a href={site.phoneHref}>
              <Icon name="phone" size={16} />
              {site.phoneDisplay}
            </a>
            <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={16} />
              WhatsApp directo
            </a>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="mapPin" size={16} />
              Monterrey, N.L.
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h3>Servicios</h3>
          <ul>
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3>Empresa</h3>
          <ul>
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col footer__col--hours">
          <h3>Horario</h3>
          <ul className="footer__hours">
            {site.openingHours.map((entry) => (
              <li key={entry.days}>
                <span>{entry.days}</span>
                <strong>{entry.time}</strong>
              </li>
            ))}
          </ul>
          <a className="footer__cta" href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
            Cotizar ahora
            <Icon name="arrowUpRight" size={15} />
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} {site.legalName}. Todos los derechos reservados.</p>
        <p className="footer__legal">
          Precios en MXN + IVA, sujetos a disponibilidad. Imágenes ilustrativas.
        </p>
      </div>
    </footer>
  );
}
