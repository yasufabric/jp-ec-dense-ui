export type Lang = "ja" | "en";
/** Visible strings used by the components. Pass lang="en" for English sites; extend as needed. */
export const t = {
  ja: { listPrice: "通常価格 ", yen: "円", taxIn: "(税込)", taxEx: "(税別)", off: "%OFF", points: "ポイント獲得", rank: (n: number, g?: string) => `${g ? g + " " : ""}ランキング${n}位`,
        rankUnit: "位", until: "終了まであと", d: "日", reviews: (n: string) => `(${n}件)`, search: "検索", searchPh: "キーワードで探す", priceDown: " から値下げ" },
  en: { listPrice: "List price ", yen: "", taxIn: "(tax incl.)", taxEx: "(excl. tax)", off: "% OFF", points: " pts earned", rank: (n: number, g?: string) => `${g ? g + " " : ""}Ranked #${n}`,
        rankUnit: "", until: "Ends in ", d: "d", reviews: (n: string) => `(${n} reviews)`, search: "Search", searchPh: "Search keywords", priceDown: " (reduced)" },
} as const;
