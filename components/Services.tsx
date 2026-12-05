import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/content";
import { waLink } from "@/lib/site";

export function Services() {
  return (
    <section className="section section--services" id="servicios" aria-labelledby="services-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="01"
            kicker="Servicios"
            title={
              <span id="services-title">
                Todo lo que tu obra
                <br />y tu auto necesitan.
              </span>
            }
            intro="Un solo taller para mantener tu operación en marcha. Elige el servicio o escríbenos y te orientamos sin compromiso."
            action={
              <a className="btn btn--outline" href={waLink("Hola AnroServicios, necesito orientación sobre un servicio.")} target="_blank" rel="noopener noreferrer">
                Hablar con un asesor
                <Icon name="arrowUpRight" size={16} />
              </a>
            }
          />
        </Reveal>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.index}>
              <div className="service-card__top">
                <span className="service-card__icon" aria-hidden="true">
                  <Icon name={service.icon} size={24} />
                </span>
                <span className="service-card__index">{service.index}</span>
              </div>
              <p className="service-card__short">{service.short}</p>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__text">{service.description}</p>
              <ul className="service-card__list">
                {service.bullets.map((bullet) => (
                  <li key={bullet}>
                    <Icon name="check" size={14} />
                    {bullet}
                  </li>
                ))}
              </ul>
              <a className="service-card__link" href={service.href}>
                {service.linkLabel}
                <Icon name="arrowRight" size={15} />
              </a>
            </article>
          ))}
        </div>

        <Reveal>
          <p className="service-note">
            <Icon name="tools" size={17} />
            También damos servicio a cortadoras, apisonadoras, revolvedoras y bombas.
            <a href={waLink("Hola AnroServicios, quiero preguntar por otro tipo de equipo.")} target="_blank" rel="noopener noreferrer">
              Pregunta por tu equipo
              <Icon name="arrowUpRight" size={14} />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
