import { cx } from "./types";
import { t, type Lang } from "./i18n";

/** Medal-style rank (1位/2位/3位 get gold/silver/bronze). Use <RankingBadge line> for the yellow "ジャンル 1位" text strip. */
export function RankingBadge({ rank, genre, line, lang = "ja" }: { rank: number; genre?: string; line?: boolean; lang?: Lang }) {
  const L = t[lang];
  if (line) return <span className="jp-rankline">🏆 {L.rank(rank, genre)}</span>;
  return (
    <span className={cx("jp-rank", rank <= 3 && `jp-rank--${rank}`)} aria-label={L.rank(rank, genre)}>
      <span className="jp-rank__n">{rank}</span><span className="jp-rank__l">{L.rankUnit || "RANK"}</span>
    </span>
  );
}
