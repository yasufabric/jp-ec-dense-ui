import type { ReactNode } from "react";
import { cx, type Tone } from "./types";

/** Small solid label (送料無料, ポイント10倍). With `bracket`, renders inline red 【…】 text instead of a box. */
export function Badge({ tone = "red", large, bracket, children }: {
  tone?: Tone; large?: boolean; bracket?: boolean; children: ReactNode;
}) {
  if (bracket) return <span className="jp-bracket">【{children}】</span>;
  return (
    <span className={cx("jp-badge", tone !== "red" && `jp-badge--${tone}`, large && "jp-badge--l")}>{children}</span>
  );
}
