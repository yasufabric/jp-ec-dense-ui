import { cx } from "./types";
import { t, type Lang } from "./i18n";

/** Strikethrough list price + big red sale price + % off + tax note. Prices are integers in JPY. */
export function PriceBlock({ price, listPrice, taxIncluded = true, points, small, lang = "ja" }: {
  price: number; listPrice?: number; taxIncluded?: boolean; points?: number; small?: boolean; lang?: Lang;
}) {
  const L = t[lang];
  const fmt = (n: number) => n.toLocaleString("ja-JP");
  const off = listPrice && listPrice > price ? Math.round((1 - price / listPrice) * 100) : 0;
  return (
    <div className={cx("jp-price", small && "jp-price--s")}>
      {listPrice ? (
        <span className="jp-price__old">
          <span className="jp-s">{L.listPrice}</span><s>{lang === "en" ? "¥" : ""}{fmt(listPrice)}{L.yen}</s>
          <span style={srOnly}>{L.priceDown}</span>
        </span>
      ) : null}
      <span className="jp-price__now">{lang === "en" && <small>¥</small>}{fmt(price)}{lang === "ja" && <small>円</small>}</span>
      <span className="jp-price__tax">{taxIncluded ? L.taxIn : L.taxEx}</span>
      {off > 0 && <span className="jp-price__off">{off}{L.off}</span>}
      {points ? <span className="jp-point">{fmt(points)}{L.points}</span> : null}
    </div>
  );
}
const srOnly = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" } as const;
