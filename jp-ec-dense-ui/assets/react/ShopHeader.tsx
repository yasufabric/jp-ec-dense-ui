import type { ReactNode } from "react";

export interface ShopTab { label: string; href: string; current?: boolean }

/** Top utility bar + logo/search row + red tab nav + optional ticker. */
export function ShopHeader({ name, tagline, tabs, utilityLinks = [], ticker, onSearch }: {
  name: string; tagline?: ReactNode; tabs: ShopTab[]; utilityLinks?: { label: string; href: string }[];
  ticker?: string; onSearch?: (q: string) => void;
}) {
  return (
    <header>
      {utilityLinks.length > 0 && (
        <div className="jp-topbar">
          <span>{tagline}</span>
          <span className="jp-row">{utilityLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</span>
        </div>
      )}
      <div className="jp-shophead">
        <a className="jp-logo" href="#top">{name}</a>
        <form className="jp-search" role="search" onSubmit={(e) => { e.preventDefault(); onSearch?.(new FormData(e.currentTarget).get("q") as string); }}>
          <input name="q" aria-label="商品を検索" placeholder="キーワードで探す" />
          <button type="submit">検索</button>
        </form>
      </div>
      <nav aria-label="ショップメニュー">
        <ul className="jp-tabs">
          {tabs.map((t) => (
            <li key={t.label}><a href={t.href} aria-current={t.current ? "page" : undefined}>{t.label}</a></li>
          ))}
        </ul>
      </nav>
      {ticker && <div className="jp-ticker"><span>{ticker}</span></div>}
    </header>
  );
}
