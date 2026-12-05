import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { faqs } from "@/lib/content";
import { site, waLink } from "@/lib/site";

export function Faq() {
  return (
    <section className="section section--faq" id="preguntas" aria-labelledby="faq-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="07"
            kicker="Preguntas frecuentes"
            title={
              <span id="faq-title">
                Lo que suelen <span className="text-accent">preguntarnos</span>
              </span>
            }
            intro="Si tu duda no está aquí, escríbenos. Respondemos dentro del horario de atención."
          />
        </Reveal>

        <div className="faq-grid">
          <Reveal className="faq-list">
            {faqs.map((faq, index) => (
              <details className="faq-item" key={faq.question} open={index === 0}>
                <summary className="faq-item__summary">
                  <span className="faq-item__question">{faq.question}</span>
                  <span className="faq-item__icon" aria-hidden="true">
                    <Icon name="plus" size={18} />
                  </span>
                </summary>
                <div className="faq-item__answer">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </Reveal>

          <Reveal className="faq-aside">
            <div className="faq-card">
              <span className="faq-card__icon" aria-hidden="true">
                <Icon name="whatsapp" size={26} />
              </span>
              <p className="faq-card__eyebrow">Respuesta directa</p>
              <h3>¿No encuentras tu respuesta?</h3>
              <p>
                Mándanos una foto o video de tu equipo o auto. Te orientamos y cotizamos por WhatsApp.
              </p>
              <a
                className="btn btn--whatsapp btn--full"
                href={waLink("Hola AnroServicios, tengo una duda sobre sus servicios.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={18} />
                Preguntar por WhatsApp
              </a>
              <a className="faq-card__phone" href={site.phoneHref}>
                <Icon name="phone" size={16} />
                {site.phoneDisplay}
              </a>
              <p className="faq-card__hours">
                <Icon name="clock" size={14} />
                {site.hoursShort}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
