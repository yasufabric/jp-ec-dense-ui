import { cx, yen } from "./types";

/** Strikethrough list price + big red sale price + % off + tax note. Prices are integers in JPY. */
export function PriceBlock({ price, listPrice, taxIncluded = true, points, small }: {
  price: number; listPrice?: number; taxIncluded?: boolean; points?: number; small?: boolean;
}) {
  const off = listPrice && listPrice > price ? Math.round((1 - price / listPrice) * 100) : 0;
  return (
    <div className={cx("jp-price", small && "jp-price--s")}>
      {listPrice ? (
        <span className="jp-price__old">
          <span className="jp-s">通常価格 </span><s>{yen(listPrice)}</s>
          <span style={srOnly}> から値下げ</span>
        </span>
      ) : null}
      <span className="jp-price__now">{price === 0 ? "0" : price.toLocaleString("ja-JP")}<small>円</small></span>
      <span className="jp-price__tax">{taxIncluded ? "(税込)" : "(税別)"}</span>
      {off > 0 && <span className="jp-price__off">{off}%OFF</span>}
      {points ? <span className="jp-point">{points.toLocaleString("ja-JP")}ポイント獲得</span> : null}
    </div>
  );
}
const srOnly = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" } as const;
