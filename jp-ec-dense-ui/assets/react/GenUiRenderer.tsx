import type { ReactNode } from "react";
import { cx } from "./types";
import { Badge } from "./Badge";
import { Countdown } from "./Countdown";
import { PriceBlock } from "./PriceBlock";
import { ProductCard } from "./ProductCard";
import { RankingBadge } from "./RankingBadge";
import { ReviewStars } from "./ReviewStars";
import { SaleBanner } from "./SaleBanner";
import { ShopHeader } from "./ShopHeader";
import type { Lang } from "./i18n";

/** Minimal renderer for the flat component list in references/components.schema.json.
 *  Unknown component names render nothing (allow-list = the safety property of declarative generative UI).
 *  Text is always rendered as React text, never as HTML. */
type Node = { id: string; component: string; children?: string[]; [k: string]: any };

const hl = (s: string): ReactNode[] => s.split("**").map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p));

export function GenUiRenderer({ components, lang = "ja" }: { components: Node[]; lang?: Lang }) {
  const byId = new Map(components.map((c) => [c.id, c]));
  const render = (id: string, depth = 0): ReactNode => {
    const n = byId.get(id);
    if (!n || depth > 12) return null; // missing ids / cycles are ignored
    const kids = (n.children ?? []).map((k) => <span key={k} style={{ display: "contents" }}>{render(k, depth + 1)}</span>);
    switch (n.component) {
      case "Badge": return <Badge tone={n.tone} large={n.large} bracket={n.bracket}>{n.text}</Badge>;
      case "SaleBanner": return <SaleBanner kicker={n.kicker} title={hl(String(n.title))} sub={n.sub} variant={n.variant} burst={n.burstText} />;
      case "PriceBlock": return <PriceBlock price={n.price} listPrice={n.listPrice} taxIncluded={n.taxIncluded} points={n.points} small={n.small} lang={lang} />;
      case "Countdown": return <Countdown until={n.until} label={n.label} lang={lang} />;
      case "RankingBadge": return <RankingBadge rank={n.rank} genre={n.genre} line={n.line} lang={lang} />;
      case "ReviewStars": return <ReviewStars score={n.score} count={n.count} href={n.href} lang={lang} />;
      case "ProductCard": return <ProductCard {...(n as any)} lang={lang} />;
      case "ShopHeader": return <ShopHeader name={n.name} tagline={n.tagline} tabs={n.tabs} utilityLinks={n.utilityLinks} ticker={n.ticker} lang={lang} />;
      case "Section": return (<section><h2 className={cx("jp-h", n.style === "bar" && "jp-h--bar", n.style === "yellow" && "jp-h--yellow")}>{n.heading}</h2>{kids}</section>);
      case "Grid": return <div className={cx("jp-grid", n.columns && `jp-grid--${n.columns}`)}>{kids}</div>;
      case "Row": return <div className="jp-row">{kids}</div>;
      case "Stack": return <div className="jp-stack">{kids}</div>;
      case "Cta": return (<a className={cx("jp-btn", n.variant === "red" && "jp-btn--red", n.variant === "ghost" && "jp-btn--ghost", n.block && "jp-btn--block")}
        href={/^(https?:\/\/|\/|#)/.test(n.href ?? "") ? n.href : "#"}>{n.text}</a>);
      case "SpecTable": return (<table className="jp-table"><tbody>{(n.rows ?? []).map((r: any) => (<tr key={r.label}><th>{r.label}</th><td>{r.value}</td></tr>))}</tbody></table>);
      default: return null;
    }
  };
  return <div className="jp-root" lang={lang}><div className="jp-page">{render("root")}</div></div>;
}
