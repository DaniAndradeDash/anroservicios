"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { NAV_LINKS, site, WA_DEFAULT } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Marca que React ya hidrató. El script de respaldo del layout solo actúa si
  // este flag no está presente (por ejemplo, si un chunk de JS no cargó).
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
    return () => {
      delete document.documentElement.dataset.hydrated;
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1180) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <p className="topbar__item">
            <Icon name="mapPin" size={13} />
            Monterrey, N.L. <span className="topbar__sep">/</span> Envíos a todo México
          </p>
          <div className="topbar__links">
            <p className="topbar__item topbar__hours">
              <Icon name="clock" size={13} />
              {site.hoursShort}
            </p>
            <a className="topbar__phone" href={site.phoneHref}>
              <Icon name="phone" size={13} />
              {site.phoneDisplay}
            </a>
            <a className="topbar__wa" href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={13} />
              WhatsApp directo
            </a>
          </div>
        </div>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}>
        <div className="container site-header__inner">
          <Logo />

          <nav className="nav" aria-label="Navegación principal">
            {NAV_LINKS.slice(0, 5).map((link) => (
              <a key={link.href} href={link.href} className="nav__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a className="btn btn--ghost btn--sm site-header__phone" href={site.phoneHref}>
              <Icon name="phone" size={15} />
              {site.phoneDisplay}
            </a>
            <a className="btn btn--primary btn--sm site-header__quote" href="/#cotizar" onClick={() => setOpen(false)}>
              Cotizar
              <Icon name="arrowRight" size={15} />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? "close" : "menu"} size={23} />
            </button>
          </div>
        </div>

      </header>

      {/* Fuera del <header>: su backdrop-filter crea un containing block para position: fixed. */}
      <div
        id="mobile-menu"
        className={`mobile-menu${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        aria-hidden={!open}
      >
        <div className="container mobile-menu__inner">
          <p className="mobile-menu__eyebrow">Navegación // ANRO</p>
          <nav className="mobile-menu__nav" aria-label="Navegación móvil">
            {NAV_LINKS.map((link, index) => (
              <a key={link.href} href={link.href} className="mobile-menu__link" onClick={() => setOpen(false)}>
                <span>{link.label}</span>
                <span className="mobile-menu__index">0{index + 1}</span>
              </a>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <a className="btn btn--whatsapp" href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} />
              Cotizar por WhatsApp
            </a>
            <a className="mobile-menu__phone" href={site.phoneHref}>
              <Icon name="phone" size={16} />
              {site.phoneDisplay}
            </a>
            <p className="mobile-menu__meta">
              <Icon name="mapPin" size={13} /> {site.addressLine}
            </p>
            <p className="mobile-menu__meta">
              <Icon name="clock" size={13} /> {site.hoursShort}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
