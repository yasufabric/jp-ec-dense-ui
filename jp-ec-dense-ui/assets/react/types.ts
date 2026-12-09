import type { ReactNode } from "react";
export type Tone = "red" | "yellow" | "orange" | "outline" | "dark";
export type Children = { children?: ReactNode };
export const cx = (...a: Array<string | false | null | undefined>) => a.filter(Boolean).join(" ");
export const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;
