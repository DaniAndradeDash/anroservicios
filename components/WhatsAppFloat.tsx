import { Icon } from "@/components/Icon";
import { WA_DEFAULT } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={WA_DEFAULT}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotizar por WhatsApp con AnroServicios"
    >
      <span className="wa-float__icon" aria-hidden="true">
        <Icon name="whatsapp" size={28} />
      </span>
      <span className="wa-float__tooltip">Cotiza por WhatsApp</span>
    </a>
  );
}
