import type { ReactNode } from "react";
import { Badge } from "./Badge";
import type { Lang } from "./i18n";
import { PriceBlock } from "./PriceBlock";
import { RankingBadge } from "./RankingBadge";
import { ReviewStars } from "./ReviewStars";

/** Dense grid card: rank medal, image (or emoji fallback), 【bracket】-stuffed title, price, stars, labels. */
export function ProductCard({ title, href = "#", image, alt = "", emoji = "🛍️", shop, price, listPrice, points,
  rank, score, reviews, labels = [], brackets = [], lang = "ja" }: {
  title: string; href?: string; image?: string; alt?: string; emoji?: string; shop?: string; price: number; listPrice?: number;
  points?: number; rank?: number; score?: number; reviews?: number; labels?: string[]; brackets?: string[]; lang?: Lang;
}) {
  return (
    <a className="jp-card" href={href}>
      <div className="jp-card__img">
        {rank ? <span className="jp-card__rank"><RankingBadge rank={rank} lang={lang} /></span> : null}
        {image ? <img src={image} alt={alt} loading="lazy" /> : <span aria-hidden="true">{emoji}</span>}
      </div>
      <div className="jp-card__title">
        {brackets.map((b) => <Badge key={b} bracket>{b}</Badge>)}{title}
      </div>
      {shop && <div className="jp-card__shop">{shop}</div>}
      <PriceBlock price={price} listPrice={listPrice} points={points} small lang={lang} />
      {score != null && reviews != null && <ReviewStars score={score} count={reviews} lang={lang} />}
      {labels.length > 0 && (
        <div className="jp-card__labels">{labels.map((l) => <Badge key={l} tone="outline">{l}</Badge>)}</div>
      )}
    </a>
  );
}
export type { ReactNode };
