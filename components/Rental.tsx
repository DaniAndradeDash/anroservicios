import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { rentalIncludes, rentals } from "@/lib/content";
import { waLink } from "@/lib/site";

export function Rental() {
  return (
    <section className="section section--rental" id="renta" aria-labelledby="rental-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="02"
            kicker="Tarifario"
            title={
              <span id="rental-title">
                Renta de <span className="text-accent">equipo ligero</span>
              </span>
            }
            intro="Tarifas claras para planear tu colado, demolición o mantenimiento. Incluye capacitación básica de uso y depósito reembolsable."
            action={
              <a className="btn btn--primary" href={waLink("Hola AnroServicios, quiero consultar disponibilidad de renta.")} target="_blank" rel="noopener noreferrer">
                Consultar disponibilidad
                <Icon name="whatsapp" size={17} />
              </a>
            }
          />
        </Reveal>

        <Reveal>
          <div className="rate-table-wrap">
            <table className="rate-table">
              <caption className="sr-only">
                Precios de renta de equipo ligero para construcción en Monterrey. Precios en pesos mexicanos más IVA.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Equipo</th>
                  <th scope="col">1 día</th>
                  <th scope="col">1 semana</th>
                  <th scope="col">1 mes</th>
                  <th scope="col">
                    <span className="sr-only">Cotizar</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rentals.map((item) => (
                  <tr key={item.name}>
                    <td data-label="Equipo">
                      <div className="rate-table__equipment">
                        <span className="rate-table__icon" aria-hidden="true">
                          <Icon name={item.icon} size={20} />
                        </span>
                        <span className="rate-table__name">
                          <strong>{item.name}</strong>
                          <small>{item.note}</small>
                        </span>
                        {item.highlight ? <span className="badge badge--amber">{item.highlight}</span> : null}
                      </div>
                    </td>
                    <td data-label="1 día" className="rate-table__price">
                      {item.day}
                    </td>
                    <td data-label="1 semana" className="rate-table__price">
                      {item.week}
                    </td>
                    <td data-label="1 mes" className="rate-table__price rate-table__price--featured">
                      {item.month}
                    </td>
                    <td data-label="Cotizar" className="rate-table__action">
                      <a
                        className="btn btn--outline-green btn--sm"
                        href={waLink(item.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Rentar ${item.name} por WhatsApp`}
                      >
                        Rentar
                        <Icon name="arrowUpRight" size={14} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="table-note">
            Precios en MXN + IVA. No incluye traslado fuera de Monterrey. Sujeto a disponibilidad.
          </p>
        </Reveal>

        <div className="rental-includes">
          {rentalIncludes.map((item) => (
            <div className="rental-include" key={item.title}>
              <span className="rental-include__icon" aria-hidden="true">
                <Icon name="check" size={16} />
              </span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
