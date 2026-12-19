import { catalog } from "../services/library";
import { useStore } from "../core/useStore";
import { reading } from "../services/ReadingStore";
import { router } from "../services/library";

/**
 * The book as one ring: an arc per chapter, in order. Open chapters are solid and fill with rose as you read them;
 * chapters still to come are dashed. A diamond marks the chapter you are in. Tap an open arc to go there.
 */
export function ChapterRing({ currentId }: { currentId: string | null }) {
  useStore(reading);
  const items = [
    ...catalog.slots.map((s) => ({ label: String(s.number), span: catalog.span(`ch${String(s.number).padStart(2, "0")}`) })),
    { label: "E", span: catalog.span("conclusion") },
  ];
  const n = items.length;
  const R = 112;
  const cx = 140;
  const cy = 140;
  const gap = 0.06;
  const arc = (a0: number, a1: number, r: number) => {
    const p = (a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)] as const;
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  };
  const read = reading.countRead(catalog.entries.map((e) => e.key));
  const pct = Math.round((read / catalog.total) * 100);
  const open = catalog.spans.filter((s) => s.kind === "chapter").length;

  return (
    <div className="ring" role="group" aria-label={`The book as a ring of ${n} parts. ${open} chapters are open.`}>
      <svg viewBox="0 0 280 280" className="ring-svg">
        <circle cx={cx} cy={cy} r={R - 18} className="ring-inner" />
        {items.map((item, i) => {
          const a0 = (i / n) * Math.PI * 2 + gap / 2;
          const a1 = ((i + 1) / n) * Math.PI * 2 - gap / 2;
          const span = item.span;
          const share = span ? reading.countRead(catalog.keysOf(span)) / span.count : 0;
          const mid = (a0 + a1) / 2;
          const lx = cx + (R + 18) * Math.sin(mid);
          const ly = cy - (R + 18) * Math.cos(mid);
          const here = span && span.id === currentId;
          const body = (
            <>
              <path d={arc(a0, a1, R)} className={span ? "ring-arc" : "ring-arc ring-arc--soon"} />
              {share > 0 && <path d={arc(a0, a0 + (a1 - a0) * share, R)} className="ring-arc ring-arc--read" />}
              <text x={lx} y={ly + 3} textAnchor="middle" className={`ring-n${span ? "" : " ring-n--soon"}`}>
                {item.label}
              </text>
              {here && <path className="ring-here" d={`M${cx + (R - 30) * Math.sin(mid)} ${cy - (R - 30) * Math.cos(mid) - 6}l6 6l-6 6l-6 -6z`} />}
            </>
          );
          return span ? (
            <a key={item.label} href={router.href(`read/${catalog.at(span.start).key}`)} onClick={(e) => { e.preventDefault(); router.go(`read/${catalog.at(span.start).key}`); }} aria-label={`${span.name}, ${span.title}, ${Math.round(share * 100)}% read`}>
              {body}
            </a>
          ) : (
            <g key={item.label} aria-label={`${item.label === "E" ? "Closing" : `Chapter ${item.label}`}, soon`}>{body}</g>
          );
        })}
        <text x={cx} y={cy - 2} textAnchor="middle" className="ring-pct">{pct}%</text>
        <text x={cx} y={cy + 20} textAnchor="middle" className="ring-sub">READ</text>
      </svg>
    </div>
  );
}
