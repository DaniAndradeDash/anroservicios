import { Icon } from "@/components/Icon";
import { MachineGraphic } from "@/components/MachineGraphic";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { quoteMessages, usedEquipment } from "@/lib/content";
import { waLink } from "@/lib/site";

export function UsedEquipment() {
  return (
    <section className="section section--used" id="venta" aria-labelledby="used-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="03"
            kicker="Inventario"
            title={
              <span id="used-title">
                Equipo usado, <span className="text-accent">listo para trabajar</span>
              </span>
            }
            intro="Cada unidad pasa por servicio completo y pruebas. Incluye 30 días de garantía en motor y transmisión."
            action={
              <a className="btn btn--outline" href={quoteMessages.used} target="_blank" rel="noopener noreferrer">
                Inventario de la semana
                <Icon name="whatsapp" size={16} />
              </a>
            }
          />
        </Reveal>

        <div className="used-grid">
          {usedEquipment.map((item, index) => (
            <Reveal key={item.name} className="used-card">
              <article>
                <div className="used-card__media">
                  <span className="used-card__unit" aria-hidden="true">
                    UNIT / 0{index + 1}
                  </span>
                  <div className="used-card__badges">
                    <span className="badge badge--green">{item.badge}</span>
                    <span className="badge badge--dark">{item.condition}</span>
                  </div>
                  <MachineGraphic type={item.machine} />
                  <span className="used-card__warranty">
                    <Icon name="shield" size={13} />
                    Garantía 30 días
                  </span>
                </div>

                <div className="used-card__body">
                  <h3 className="used-card__title">{item.name}</h3>
                  <ul className="used-card__specs">
                    {item.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                  <p className="used-card__text">{item.description}</p>

                  <div className="used-card__footer">
                    <div className="used-card__price">
                      <span>Precio</span>
                      <strong>{item.price}</strong>
                      <small>MXN + IVA</small>
                    </div>
                    <a
                      className="btn btn--primary btn--sm"
                      href={waLink(item.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Me interesa
                      <Icon name="arrowUpRight" size={14} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="inventory-note">
            <Icon name="bolt" size={17} />
            <span>
              El inventario cambia cada semana.
              <a href={quoteMessages.used} target="_blank" rel="noopener noreferrer">
                Pregúntanos qué equipo acaba de llegar
                <Icon name="arrowRight" size={14} />
              </a>
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
