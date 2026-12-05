import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { WA_DEFAULT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="contenido" className="not-found">
      <div className="container not-found__inner">
        <p className="eyebrow">
          <span className="eyebrow__index">404</span>
          <span>Fuera de ruta</span>
        </p>
        <h1>Esa página no está en el taller.</h1>
        <p>
          La dirección que buscas no existe o cambió. Regresa al inicio o escríbenos por WhatsApp y
          te ayudamos a encontrar lo que necesitas.
        </p>
        <div className="not-found__actions">
          <a className="btn btn--primary" href="/">
            Volver al inicio
            <Icon name="arrowRight" size={16} />
          </a>
          <a className="btn btn--whatsapp" href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} />
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
