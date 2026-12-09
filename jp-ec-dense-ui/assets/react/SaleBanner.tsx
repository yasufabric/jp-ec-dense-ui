import type { ReactNode } from "react";
import { cx } from "./types";

/** Gradient banner: kicker line + huge outlined title + sub line. Put <em> around the part to highlight. */
export function SaleBanner({ kicker, title, sub, variant = "red", burst, children }: {
  kicker?: ReactNode; title: ReactNode; sub?: ReactNode; variant?: "red" | "yellow";
  burst?: ReactNode; children?: ReactNode;
}) {
  return (
    <section className={cx("jp-banner", variant === "yellow" && "jp-banner--yellow")}>
      {kicker && <div className="jp-banner__kicker">{kicker}</div>}
      <h2 className="jp-banner__title">{title}</h2>
      {sub && <div className="jp-banner__sub">{sub}</div>}
      {children}
      {burst && (
        <span className="jp-burst jp-burst--red jp-burst--tilt" style={{ position: "absolute", right: 8, top: 6 }}>{burst}</span>
      )}
    </section>
  );
}
