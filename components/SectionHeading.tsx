import type { ReactNode } from "react";

export function SectionHeading({
  index,
  kicker,
  title,
  intro,
  action,
  align = "left",
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-head section-head--${align}`}>
      <div className="section-head__main">
        <p className="eyebrow">
          <span className="eyebrow__index">{index}</span>
          <span>{kicker}</span>
        </p>
        <h2 className="section-head__title">{title}</h2>
        {intro ? <p className="section-head__intro">{intro}</p> : null}
      </div>
      {action ? <div className="section-head__action">{action}</div> : null}
    </div>
  );
}
