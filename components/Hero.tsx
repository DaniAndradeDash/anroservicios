import Image from "next/image";
import { Icon } from "@/components/Icon";
import { site, waLink } from "@/lib/site";

const metrics = [
  { icon: "clock" as const, title: "Entrega inmediata", text: "Coordina hoy tu equipo" },
  { icon: "shield" as const, title: "30 días de garantía", text: "En motor y transmisión" },
  { icon: "truck" as const, title: "Envíos a todo México", text: "Salimos desde Monterrey" },
];

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Renta · Venta · Reparación · Mecánica rápida
          </p>

          <h1 className="hero__title" id="hero-title">
            Potencia para tu obra.
            <br />
            <span className="text-accent">Precisión</span> para tu máquina.
          </h1>

          <p className="hero__lead">
            Equipo ligero para construcción y servicio mecánico para tu auto. Allanadoras, reglas láser,
            rompedoras, generadores y vibradores listos para trabajar, con taller propio en Monterrey y
            envíos a todo México.
          </p>

          <div className="hero__actions">
            <a
              className="btn btn--whatsapp btn--lg"
              href={waLink("Hola AnroServicios, quiero cotizar un servicio.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={19} />
              Cotizar por WhatsApp
            </a>
            <a className="btn btn--outline btn--lg" href="/#renta">
              Ver tarifas de renta
              <Icon name="arrowDown" size={17} />
            </a>
          </div>

          <ul className="hero__tags" aria-label="Equipo y servicios disponibles">
            {["Allanadoras", "Regla láser TOPP SCREED", "Rompedoras", "Generadores", "Mecánica rápida"].map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <ul className="hero__metrics">
            {metrics.map((metric) => (
              <li key={metric.title} className="hero__metric">
                <span className="hero__metric-icon" aria-hidden="true">
                  <Icon name={metric.icon} size={19} />
                </span>
                <span>
                  <strong>{metric.title}</strong>
                  <small>{metric.text}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <Image
              src="/images/hero-anro.webp"
              alt="Trabajadores de construcción en una obra de Monterrey al atardecer"
              width={1100}
              height={1500}
              priority
              sizes="(max-width: 900px) 100vw, 44vw"
              className="hero__image"
            />
            <div className="hero__image-overlay" aria-hidden="true" />

            <div className="hero__hud hero__hud--top">
              <span className="hero__hud-label">ANRO // SERVICIO INTEGRAL</span>
              <span className="hero__hud-status">
                <span className="status-dot" aria-hidden="true" />
                Operativo
              </span>
            </div>

            <div className="hero__hud hero__hud--bottom">
              <div>
                <span className="hero__hud-label">Diagnóstico · Reparación · Pruebas</span>
                <strong>Equipo listo para tu obra</strong>
              </div>
              <span className="hero__coords">{site.coordinates}</span>
            </div>
          </div>

          <div className="hero__badge">
            <span>30</span>
            <small>días de garantía</small>
          </div>

          <div className="hero__side-label" aria-hidden="true">
            MONTERREY · N.L. — MX
          </div>
        </div>
      </div>
    </section>
  );
}
