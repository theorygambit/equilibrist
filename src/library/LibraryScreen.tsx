import { useMemo, useState } from "react";
import { useStore } from "../core/useStore";
import { catalog } from "../services/library";
import { searchBook } from "../book/search";
import { progress } from "../services/ProgressStore";
import { reading } from "../services/ReadingStore";
import { Link } from "../shared/Link";
import { ArrowRightIcon, SearchIcon } from "../shared/TgIcons";

/** Contents: continue reading, search the whole book, and every chapter in order. */
export function LibraryScreen() {
  const p = useStore(progress);
  useStore(reading);
  const [q, setQ] = useState("");
  const last = p.last && catalog.has(p.last) ? catalog.at(catalog.indexOf(p.last)) : null;
  const hits = useMemo(() => (q.trim().length > 1 ? searchBook(q.trim()) : []), [q]);

  return (
    <div className="screen page library" data-screen="library">
      <div className="lib-col">
        <span className="eyebrow">Contents</span>
        <h1 className="display">
          The whole book, <em>in order.</em>
        </h1>

        {last && (
          <Link className="lib-continue" to={`read/${last.key}`}>
            <span>
              <small>Continue reading</small>
              <strong>{last.data.title}</strong>
              <em>{last.kind === "cover" ? "Cover" : `Chapter ${last.chapter!.number}, page ${last.page} of ${last.of}`}</em>
            </span>
            <ArrowRightIcon />
          </Link>
        )}

        <div className="search lib-search">
          <label className="sr" htmlFor="lib-q">Search the book</label>
          <SearchIcon />
          <input id="lib-q" type="search" autoComplete="off" spellCheck={false} placeholder="Search every page" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>

        {q.trim().length > 1 ? (
          <ul className="chapter-list" aria-live="polite">
            {hits.map((h) => (
              <li key={h.entry.key}>
                <Link className="chapter-row" to={`read/${h.entry.key}`}>
                  <span className="chapter-row__n">{h.entry.page}</span>
                  <span className="chapter-row__text">
                    <strong>{h.entry.data.title}</strong>
                    <small>{catalog.spanAt(h.index).name} · {h.snippet}</small>
                  </span>
                </Link>
              </li>
            ))}
            {hits.length === 0 && <li className="muted lib-none">Nothing found. Try another word.</li>}
          </ul>
        ) : (
          <ul className="chapter-list">
            {catalog.slots.map((slot) => {
              const span = catalog.span(`ch${String(slot.number).padStart(2, "0")}`);
              if (!span) {
                return (
                  <li key={slot.number}>
                    <div className="chapter-row chapter-row--soon" aria-disabled="true">
                      <span className="chapter-row__n">{slot.number}</span>
                      <span className="chapter-row__text">
                        <strong>{slot.title ?? `Chapter ${slot.number}`}</strong>
                        <small>Soon</small>
                      </span>
                    </div>
                  </li>
                );
              }
              const pct = Math.round((reading.countRead(catalog.keysOf(span)) / span.count) * 100);
              return (
                <li key={slot.number}>
                  <Link className="chapter-row" to={`read/${catalog.at(span.start).key}`}>
                    <span className="chapter-row__n">{slot.number}</span>
                    <span className="chapter-row__text">
                      <strong>{span.title}</strong>
                      <small>{span.count} pages{pct > 0 ? `, ${pct}% read` : ""}</small>
                    </span>
                    {pct > 0 && <i className="chapter-row__bar" style={{ width: `${pct}%` }} />}
                  </Link>
                </li>
              );
            })}
            {catalog.span("conclusion") && (
              <li>
                <Link className="chapter-row" to={`read/${catalog.at(catalog.span("conclusion")!.start).key}`}>
                  <span className="chapter-row__n">E</span>
                  <span className="chapter-row__text">
                    <strong>Conclusion</strong>
                    <small>{catalog.span("conclusion")!.count} pages</small>
                  </span>
                </Link>
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
