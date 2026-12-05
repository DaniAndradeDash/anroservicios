const items = [
  "Renta de equipo",
  "Venta de usado",
  "Reparación especializada",
  "Mecánica rápida",
  "Allanadoras",
  "TOPP SCREED",
  "Generadores",
  "Envíos a todo México",
];

export function Ticker() {
  return (
    <div className="ticker" role="presentation">
      <div className="ticker__track">
        <div className="ticker__group">
          {items.map((item) => (
            <span className="ticker__item" key={item}>
              {item}
              <span className="ticker__star" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
        <div className="ticker__group" aria-hidden="true">
          {items.map((item) => (
            <span className="ticker__item" key={`dup-${item}`}>
              {item}
              <span className="ticker__star">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
