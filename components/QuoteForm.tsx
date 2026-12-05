"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { waLink } from "@/lib/site";

export function QuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  const [fallbackHref, setFallbackHref] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("website") ?? "").length > 0) return;

    const nombre = String(data.get("nombre") ?? "").trim();
    const telefono = String(data.get("telefono") ?? "").trim();
    const servicio = String(data.get("servicio") ?? "").trim();
    const equipo = String(data.get("equipo") ?? "").trim();
    const detalle = String(data.get("detalle") ?? "").trim();

    const lines = [
      `Hola AnroServicios, soy ${nombre}.`,
      `Servicio: ${servicio}`,
      equipo ? `Equipo o vehículo: ${equipo}` : null,
      telefono ? `Teléfono: ${telefono}` : null,
      `Detalle: ${detalle}`,
    ].filter(Boolean);

    const href = waLink(lines.join("\n"));
    setFallbackHref(href);
    setSent(true);
    window.open(href, "_blank", "noopener,noreferrer");
  }

  function resetForm() {
    formRef.current?.reset();
    setSent(false);
    setFallbackHref("");
  }

  return (
    <div className="quote-form">
      <div className="quote-form__head">
        <p className="quote-form__eyebrow">Formulario / 01</p>
        <h3>Solicita tu cotización</h3>
        <p>Te llevamos a WhatsApp con tu mensaje listo para enviar.</p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="form">
        <div className="form__row">
          <div className="form__field">
            <label htmlFor="nombre">
              Nombre <span aria-hidden="true">*</span>
            </label>
            <input id="nombre" name="nombre" type="text" autoComplete="name" placeholder="Tu nombre" required maxLength={80} />
          </div>
          <div className="form__field">
            <label htmlFor="telefono">Teléfono</label>
            <input id="telefono" name="telefono" type="tel" autoComplete="tel" inputMode="tel" placeholder="81 0000 0000" maxLength={20} />
          </div>
        </div>

        <div className="form__row">
          <div className="form__field">
            <label htmlFor="servicio">
              ¿Qué necesitas? <span aria-hidden="true">*</span>
            </label>
            <select id="servicio" name="servicio" required defaultValue="">
              <option value="" disabled>
                Selecciona un servicio
              </option>
              <option>Renta de equipo</option>
              <option>Reparación de equipo</option>
              <option>Compra de equipo usado</option>
              <option>Mecánica para mi auto</option>
              <option>Otro servicio</option>
            </select>
          </div>
          <div className="form__field">
            <label htmlFor="equipo">Equipo o vehículo</label>
            <input id="equipo" name="equipo" type="text" placeholder="Ej. Allanadora doble / Nissan Versa" maxLength={100} />
          </div>
        </div>

        <div className="form__field">
          <label htmlFor="detalle">
            Cuéntanos un poco más <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="detalle"
            name="detalle"
            rows={4}
            placeholder="Describe la falla, fechas de renta o el equipo que buscas."
            required
            maxLength={600}
          />
        </div>

        <div className="form__honeypot" aria-hidden="true">
          <label htmlFor="website">No llenar este campo</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {sent ? (
          <div className="form__success" role="status">
            <p>
              <strong>Listo.</strong> Abrimos WhatsApp con tu mensaje. Si no se abrió, usa el enlace de abajo.
            </p>
            <a className="btn btn--whatsapp btn--full" href={fallbackHref} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} />
              Abrir WhatsApp
            </a>
            <button type="button" className="form__reset" onClick={resetForm}>
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <button className="btn btn--whatsapp btn--lg btn--full" type="submit">
            <Icon name="whatsapp" size={19} />
            Enviar por WhatsApp
            <Icon name="arrowRight" size={17} />
          </button>
        )}

        <p className="form__disclaimer">
          Al continuar se abrirá WhatsApp con tu mensaje precargado. Este sitio no almacena tus datos.
        </p>
      </form>
    </div>
  );
}
