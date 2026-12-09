import { useEffect, useState } from "react";
import { t, type Lang } from "./i18n";

const pad = (n: number) => String(n).padStart(2, "0");

/** Ticking countdown to `until` (ISO string or Date). Renders 00:00:00 and calls onEnd when over.
 *  Never fake urgency in real products: `until` must be a real deadline. */
export function Countdown({ until, label, onEnd, lang = "ja" }: {
  until: string | Date; label?: string; onEnd?: () => void; lang?: Lang;
}) {
  label = label ?? t[lang].until;
  const D = t[lang].d;
  const end = typeof until === "string" ? new Date(until).getTime() : until.getTime();
  const [left, setLeft] = useState(() => Math.max(0, end - Date.now()));
  useEffect(() => {
    const t = setInterval(() => {
      const v = Math.max(0, end - Date.now());
      setLeft(v);
      if (v === 0) { clearInterval(t); onEnd?.(); }
    }, 1000);
    return () => clearInterval(t);
  }, [end, onEnd]);
  const s = Math.floor(left / 1000);
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return (
    // role=timer is not announced live by default -> no screen reader spam every second
    <span className="jp-countdown" role="timer" aria-label={lang === "en" ? `${label} ${d}d ${h}h ${m}m` : `${label} ${d}日${h}時間${m}分`}>
      <span className="jp-countdown__unit">{label}</span>
      {d > 0 && (<><span className="jp-countdown__box">{d}</span><span className="jp-countdown__unit">{D}</span></>)}
      <span className="jp-countdown__box">{pad(h)}</span>:<span className="jp-countdown__box">{pad(m)}</span>:<span className="jp-countdown__box">{pad(sec)}</span>
    </span>
  );
}
