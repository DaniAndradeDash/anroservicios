import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { autoServices, processSteps, quoteMessages } from "@/lib/content";

export function AutoCare() {
  return (
    <section className="section section--auto" id="mecanica" aria-labelledby="auto-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="05"
            kicker="Mecánica rápida"
            title={
              <span id="auto-title">
                Tu auto también
                <br />
                <span className="text-accent">tiene lugar aquí.</span>
              </span>
            }
            intro="Mantenimiento preventivo, diagnóstico de fallas y reparaciones del día a día. Trato directo, explicación clara y cotización antes de intervenir."
            action={
              <a className="btn btn--whatsapp" href={quoteMessages.auto} target="_blank" rel="noopener noreferrer">
                Agendar diagnóstico
                <Icon name="whatsapp" size={17} />
              </a>
            }
          />
        </Reveal>

        <Reveal className="auto-grid">
          <div className="auto-visual">
            <div className="auto-visual__main">
              <Image
                src="/images/taller-mecanica.webp"
                alt="Mecánico revisando el motor de un auto en taller"
                width={1000}
                height={850}
                sizes="(max-width: 900px) 100vw, 50vw"
                loading="lazy"
              />
              <div className="auto-visual__overlay" aria-hidden="true" />
              <span className="auto-visual__tag">Servicio / Auto</span>
            </div>

            <div className="auto-visual__secondary">
              <Image
                src="/images/aceite-anro.webp"
                alt="Cambio de aceite y mantenimiento preventivo"
                width={1000}
                height={700}
                sizes="(max-width: 900px) 40vw, 20vw"
                loading="lazy"
              />
            </div>

            <div className="auto-visual__card">
              <span className="auto-visual__card-icon" aria-hidden="true">
                <Icon name="check" size={16} />
              </span>
              <div>
                <strong>Diagnóstico claro</strong>
                <p>Te decimos qué tiene antes de reparar.</p>
              </div>
            </div>
          </div>

          <div className="auto-content">
            <p className="auto-content__eyebrow">Para autos y vehículos de trabajo</p>
            <h3 className="auto-content__title">Mecánica ágil, sin filas eternas.</h3>
            <p className="auto-content__text">
              Además del equipo de construcción, atendemos el mantenimiento y la mecánica de tu auto.
              Desde un servicio preventivo hasta el diagnóstico de una falla, con atención directa y
              precios claros.
            </p>

            <ul className="auto-list">
              {autoServices.map((service) => (
                <li key={service}>
                  <Icon name="check" size={15} />
                  {service}
                </li>
              ))}
            </ul>

            <div className="auto-note">
              <Icon name="bolt" size={18} />
              <p>
                <strong>Ideal si tu auto es tu herramienta de trabajo.</strong> Lo revisamos para que
                no pierdas el día y salgas con la confianza de que está listo.
              </p>
            </div>

            <a className="auto-content__link" href={quoteMessages.auto} target="_blank" rel="noopener noreferrer">
              Agenda tu cita por WhatsApp
              <Icon name="arrowRight" size={16} />
            </a>
          </div>
        </Reveal>

        <div className="process">
          <div className="process__head">
            <p className="eyebrow">
              <span className="eyebrow__index">+</span>
              <span>Proceso</span>
            </p>
            <h3>Así trabajamos</h3>
          </div>

          <div className="process__grid">
            {processSteps.map((step) => (
              <div className="process-step" key={step.step}>
                <span className="process-step__num" aria-hidden="true">
                  {step.step}
                </span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
