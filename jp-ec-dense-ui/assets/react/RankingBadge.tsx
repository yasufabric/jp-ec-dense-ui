import { cx } from "./types";

/** Medal-style rank (1位/2位/3位 get gold/silver/bronze). Use <RankingBadge line> for the yellow "ジャンル 1位" text strip. */
export function RankingBadge({ rank, genre, line }: { rank: number; genre?: string; line?: boolean }) {
  if (line) return <span className="jp-rankline">🏆 {genre ? `${genre} ` : ""}ランキング{rank}位</span>;
  return (
    <span className={cx("jp-rank", rank <= 3 && `jp-rank--${rank}`)} aria-label={`${genre ?? ""}${rank}位`}>
      <span className="jp-rank__n">{rank}</span><span className="jp-rank__l">位</span>
    </span>
  );
}
