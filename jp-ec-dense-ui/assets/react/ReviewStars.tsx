import { t, type Lang } from "./i18n";

/** ★ rating with numeric score and review count. `score` 0-5. Text is the source of truth for assistive tech. */
export function ReviewStars({ score, count, href, lang = "ja" }: { score: number; count: number; href?: string; lang?: Lang }) {
  const pct = `${Math.max(0, Math.min(5, score)) * 20}%`;
  return (
    <span className="jp-row" style={{ gap: 4 }}>
      <span className="jp-stars" style={{ ["--pct" as string]: pct }} aria-hidden="true" />
      <span className="jp-review__score">{score.toFixed(2)}</span>
      <a className="jp-review__count" href={href ?? "#reviews"}>{t[lang].reviews(count.toLocaleString("ja-JP"))}</a>
      <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{lang === "en" ? `${score.toFixed(2)} out of 5, ${count} reviews` : `5点満点中${score.toFixed(2)}、レビュー${count}件`}</span>
    </span>
  );
}
