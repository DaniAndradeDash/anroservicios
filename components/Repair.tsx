import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { repairs } from "@/lib/content";
import { waLink } from "@/lib/site";

export function Repair() {
  return (
    <section className="section section--repair" id="reparacion" aria-labelledby="repair-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="04"
            kicker="Taller"
            title={
              <span id="repair-title">
                Reparación <span className="text-accent">especializada</span>, sin vueltas.
              </span>
            }
            intro="De la falla eléctrica al motor que no arranca. Revisamos, te explicamos qué tiene y cotizamos antes de intervenir."
            action={
              <a className="btn btn--outline" href={waLink("Hola AnroServicios, necesito reparar un equipo.")} target="_blank" rel="noopener noreferrer">
                Cotizar reparación
                <Icon name="wrench" size={16} />
              </a>
            }
          />
        </Reveal>

        <div className="repair-grid">
          {repairs.map((repair, index) => (
            <Reveal key={repair.title} className="repair-card">
              <article>
                <div className="repair-card__head">
                  <span className="repair-card__icon" aria-hidden="true">
                    <Icon name={repair.icon} size={22} />
                  </span>
                  <span className="repair-card__index">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="repair-card__title">{repair.title}</h3>
                <ul className="repair-card__list">
                  {repair.symptoms.map((symptom) => (
                    <li key={symptom}>
                      <span aria-hidden="true" />
                      {symptom}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="repair-callout">
            <div className="repair-callout__stripe" aria-hidden="true" />
            <span className="repair-callout__icon" aria-hidden="true">
              <Icon name="bolt" size={24} />
            </span>
            <div className="repair-callout__copy">
              <p className="repair-callout__eyebrow">Diagnóstico honesto</p>
              <h3>No fuerces la máquina. Mándanos un video de la falla.</h3>
              <p>Con una foto o video podemos orientarte más rápido y darte una cotización más precisa.</p>
            </div>
            <a
              className="btn btn--whatsapp"
              href={waLink("Hola AnroServicios, les mando video de la falla de mi máquina.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={18} />
              Enviar video
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
