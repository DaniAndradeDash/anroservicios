import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/#inicio" className="logo">
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="presentation">
          <path d="M4 24 14 6h20l10 18-10 18H14L4 24Z" fill="#101319" stroke="#E31E24" strokeWidth="2" />
          <path d="M24 11 36 37h-7l-5-11-5 11h-7L24 11Z" fill="#F5F7FA" />
          <path d="M24 11v15l5 11h7L24 11Z" fill="#E31E24" />
          <path d="M18 29h9" fill="none" stroke="#FFB020" strokeWidth="2.5" />
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__name">
          ANRO<span>SERVICIOS</span>
        </span>
        {!compact && <span className="logo__tag">Equipo · Taller · Mecánica</span>}
      </span>
    </Link>
  );
}
