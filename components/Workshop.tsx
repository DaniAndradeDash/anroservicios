import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { gallery } from "@/lib/content";
import { waLink } from "@/lib/site";

const trustPoints = ["Equipo probado", "Refacciones y consumibles", "Atención directa"];

export function Workshop() {
  return (
    <section className="section section--workshop" id="taller" aria-labelledby="workshop-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="06"
            kicker="Operación"
            title={
              <span id="workshop-title">
                Del taller <span className="text-accent">a tu obra.</span>
              </span>
            }
            intro="Equipo, herramienta y manos que responden. Así se prepara cada unidad antes de salir a trabajar contigo."
            action={
              <a className="btn btn--outline" href={waLink("Hola AnroServicios, quiero coordinar una visita al taller.")} target="_blank" rel="noopener noreferrer">
                Coordinar una visita
                <Icon name="mapPin" size={16} />
              </a>
            }
          />
        </Reveal>

        <div className="gallery">
          {gallery.map((item) => (
            <figure className={`gallery__item ${item.className}`} key={item.src}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 60vw"
                className="gallery__image"
                loading="lazy"
              />
              <div className="gallery__overlay" aria-hidden="true" />
              <figcaption className="gallery__caption">
                <span>{item.kicker}</span>
                <strong>{item.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div>

        <Reveal>
          <ul className="workshop-trust">
            {trustPoints.map((point) => (
              <li key={point}>
                <Icon name="check" size={15} />
                {point}
              </li>
            ))}
            <li className="workshop-trust__location">
              <Icon name="mapPin" size={15} />
              Monterrey, N.L.
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
