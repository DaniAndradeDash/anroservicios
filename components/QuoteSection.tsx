import { Icon } from "@/components/Icon";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { quoteMessages } from "@/lib/content";
import { site, WA_DEFAULT } from "@/lib/site";

const contactItems = [
  { icon: "whatsapp" as const, label: "WhatsApp", value: site.whatsappDisplay, href: WA_DEFAULT, external: true },
  { icon: "phone" as const, label: "Teléfono", value: site.phoneDisplay, href: site.phoneHref, external: false },
  { icon: "clock" as const, label: "Horario", value: site.hoursShort, href: null, external: false },
  { icon: "mapPin" as const, label: "Ubicación", value: "Monterrey, Nuevo León", href: site.mapsUrl, external: true },
];

export function QuoteSection() {
  return (
    <section className="section section--quote" id="cotizar" aria-labelledby="quote-title">
      <div className="quote-glow" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <div className="emergency-banner">
            <span className="emergency-banner__stripe" aria-hidden="true" />
            <div className="emergency-banner__icon" aria-hidden="true">
              <Icon name="bolt" size={23} />
            </div>
            <div className="emergency-banner__copy">
              <p>¿Tu máquina falló hoy?</p>
              <span>No esperes al lunes. Mándanos un video de la falla y revisamos el caso.</span>
            </div>
            <a className="btn btn--whatsapp" href={quoteMessages.video} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} />
              Enviar video de la falla
            </a>
          </div>
        </Reveal>

        <Reveal>
          <SectionHeading
            index="08"
            kicker="Cotiza"
            title={
              <span id="quote-title">
                Cuéntanos qué necesitas.
                <br />
                <span className="text-accent">Te respondemos en minutos.</span>
              </span>
            }
            intro="Mándanos los detalles o un video. Con eso podemos darte una orientación y un precio más preciso."
          />
        </Reveal>

        <div className="quote-grid">
          <Reveal className="quote-info">
            <div className="quote-info__block">
              <h3>Cotiza sin compromiso</h3>
              <p>
                Atendemos rentas, reparaciones, compra de equipo usado y mecánica para tu auto. Si no
                sabes exactamente qué necesitas, escríbenos y te ayudamos a identificarlo.
              </p>
            </div>

            <div className="quote-contact">
              {contactItems.map((item) => {
                const content = (
                  <>
                    <span className="quote-contact__icon" aria-hidden="true">
                      <Icon name={item.icon} size={19} />
                    </span>
                    <span>
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </span>
                  </>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    className="quote-contact__item"
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {content}
                  </a>
                ) : (
                  <div className="quote-contact__item" key={item.label}>
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="quote-info__badges">
              <span>
                <Icon name="check" size={14} />
                Respuesta en minutos
              </span>
              <span>
                <Icon name="check" size={14} />
                Sin compromiso
              </span>
            </div>

            <p className="quote-info__note">
              <Icon name="mapPin" size={15} />
              Coordinamos entregas y recepción de reparaciones por WhatsApp.
            </p>
          </Reveal>

          <Reveal>
            <QuoteForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
