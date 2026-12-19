import { useMemo, useState, type FormEvent } from "react";
import { useStore } from "../core/useStore";
import { catalog, router, THEORY_GAMBIT_GAMES } from "../services/library";
import { searchBook } from "../book/search";
import { bookmarks } from "../services/BookmarkStore";
import { reading } from "../services/ReadingStore";
import { IconExternal, IconHome, IconList, IconMark, IconSearch, IconTrash } from "./Icons";
import { Sheet } from "./Sheet";

type Tab = "contents" | "marks";

interface Props {
  index: number;
  onGo: (index: number) => void;
  onClose: () => void;
}

/** Contents, search and bookmarks in one sheet. */
export function JumpSheet({ index, onGo, onClose }: Props) {
  const marks = useStore(bookmarks);
  const r = useStore(reading);
  const [tab, setTab] = useState<Tab>("contents");
  const [text, setText] = useState("");
  const go = (i: number) => {
    onGo(i);
    onClose();
  };

  const here = catalog.spanAt(index);
  const done = useMemo(() => reading.countRead(catalog.entries.map((e) => e.key)), [r]);
  const today = r.today.keys.length;
  const goalPct = Math.min(100, Math.round((today / Math.max(1, r.goal)) * 100));
  const streak = reading.streak;

  const q = text.trim();
  const jump = q ? catalog.resolve(q) : null;
  const hits = useMemo(() => (q.length > 1 ? searchBook(q) : []), [q]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (jump !== null) go(jump);
    else if (hits[0]) go(hits[0].index);
  };

  const markKeys = [...marks.keys].filter((k) => catalog.has(k)).sort((a, b) => catalog.indexOf(a) - catalog.indexOf(b));

  const sticky = (
    <>
      <div className="rd-stats rd-stats--compact">
        <div className="rd-stats__text">
          <strong>
            {here.name} <span>page {catalog.at(index).page} of {here.count}</span>
          </strong>
          <small>{here.title}</small>
          <div className="rd-goal" role="img" aria-label={`${today} of ${r.goal} pages today`}>
            <i style={{ width: `${goalPct}%` }} />
          </div>
          <small>
            Today {today} of {r.goal} pages{streak > 1 ? `  ·  ${streak} day streak` : ""}  ·  {done} of {catalog.total} read
          </small>
        </div>
      </div>
      <form className="rd-search" onSubmit={submit} role="search">
        <IconSearch />
        <label className="rd-sr-only" htmlFor="nav-search">
          Search the book, or type a page such as 1.4
        </label>
        <input id="nav-search" type="search" inputMode="search" enterKeyHint="go" autoComplete="off" autoCorrect="off" spellCheck={false} placeholder="Search the book, or type 1.4" value={text} onChange={(e) => setText(e.target.value)} />
        {text && (
          <button type="button" className="rd-search__clear" onClick={() => setText("")} aria-label="Clear search">
            Clear
          </button>
        )}
      </form>
      {!q && (
        <div className="rd-tabs" role="tablist" aria-label="Browse by">
          <button type="button" role="tab" aria-selected={tab === "contents"} onClick={() => setTab("contents")}>
            <IconList /> Contents
          </button>
          <button type="button" role="tab" aria-selected={tab === "marks"} onClick={() => setTab("marks")}>
            <IconMark size={20} /> Marks{marks.keys.length > 0 && <b>{marks.keys.length}</b>}
          </button>
        </div>
      )}
    </>
  );

  return (
    <Sheet label="Contents of the book" onClose={onClose} header="Contents" tall sticky={sticky}>
      {q ? (
        <ul className="rd-slist" aria-live="polite">
          {jump !== null && (
            <li>
              <button type="button" className="rd-srow rd-srow--page" onClick={() => go(jump)}>
                <span className="rd-srow__n" aria-hidden="true">{catalog.at(jump).page}</span>
                <span className="rd-srow__main">
                  <strong>Go to {catalog.spanAt(jump).name}, page {catalog.at(jump).page}</strong>
                  <small>{catalog.at(jump).data.title}</small>
                </span>
              </button>
            </li>
          )}
          {hits.map((h) => (
            <li key={h.entry.key}>
              <button type="button" className="rd-srow rd-srow--page" onClick={() => go(h.index)}>
                <span className="rd-srow__n" aria-hidden="true">{h.entry.page}</span>
                <span className="rd-srow__main">
                  <strong>{h.entry.data.title}</strong>
                  <small>{catalog.spanAt(h.index).name} · {h.snippet}</small>
                </span>
              </button>
            </li>
          ))}
          {jump === null && hits.length === 0 && (
            <li className="rd-empty">
              <IconSearch />
              <strong>Nothing found</strong>
              <p>Try a word from a page, or a page such as 1.4 for chapter 1, page 4.</p>
            </li>
          )}
        </ul>
      ) : tab === "contents" ? (
        <ul className="rd-slist">
          {catalog.slots.map((slot) => {
            const span = catalog.span(`ch${String(slot.number).padStart(2, "0")}`);
            if (!span) {
              return (
                <li key={slot.number}>
                  <div className="rd-srow rd-srow--soon" aria-disabled="true">
                    <span className="rd-srow__n">{slot.number}</span>
                    <span className="rd-srow__main">
                      <strong>{slot.title ?? `Chapter ${slot.number}`}</strong>
                      <small>Soon</small>
                    </span>
                  </div>
                </li>
              );
            }
            const pct = Math.round((reading.countRead(catalog.keysOf(span)) / span.count) * 100);
            const on = here.id === span.id;
            return (
              <li key={slot.number}>
                <button type="button" className={`rd-srow${on ? " rd-is-on" : ""}`} aria-current={on ? "true" : undefined} onClick={() => go(span.start)}>
                  <span className="rd-srow__n">{slot.number}</span>
                  <span className="rd-srow__main">
                    <strong>{span.title}</strong>
                    <small>{span.count} pages{pct ? `  ·  ${pct}% read` : ""}</small>
                  </span>
                  {pct > 0 && <i className="rd-srow__bar" style={{ width: `${pct}%` }} />}
                </button>
                {on && (
                  <ol className="rd-pages" aria-label={`Pages of ${span.name}`}>
                    {catalog.entries.slice(span.start, span.start + span.count).map((e, k) => (
                      <li key={e.key}>
                        <button type="button" className={e.key === catalog.at(index).key ? "rd-is-on" : ""} data-read={reading.isRead(e.key)} aria-current={e.key === catalog.at(index).key ? "page" : undefined} onClick={() => go(span.start + k)}>
                          <b>{e.page}</b>
                          <span>{e.data.title}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            );
          })}
          {catalog.span("conclusion") && (
            <li>
              <button type="button" className={`rd-srow${here.id === "conclusion" ? " rd-is-on" : ""}`} onClick={() => go(catalog.span("conclusion")!.start)}>
                <span className="rd-srow__n">E</span>
                <span className="rd-srow__main">
                  <strong>Conclusion</strong>
                  <small>{catalog.span("conclusion")!.count} pages</small>
                </span>
              </button>
            </li>
          )}
        </ul>
      ) : markKeys.length === 0 ? (
        <div className="rd-empty">
          <IconMark size={44} />
          <strong>No bookmarks yet</strong>
          <p>Tap the bookmark in the bar below a page to keep your place. Add a note to remember why.</p>
        </div>
      ) : (
        <ul className="rd-marks">
          {markKeys.map((k) => {
            const i = catalog.indexOf(k);
            const e = catalog.at(i);
            return (
              <li key={k} className="rd-mark">
                <button type="button" className="rd-mark__go" onClick={() => go(i)} aria-label={`Go to ${catalog.spanAt(i).name}, page ${e.page}`}>
                  <strong>{e.page}</strong>
                  <small>{catalog.spanAt(i).short}</small>
                </button>
                <label className="rd-sr-only" htmlFor={`note-${k}`}>Note for {e.data.title}</label>
                <input id={`note-${k}`} className="rd-mark__note" placeholder={e.data.title} maxLength={160} value={marks.notes[k] ?? ""} onChange={(ev) => bookmarks.setNote(k, ev.target.value)} />
                <button type="button" className="rd-icon-btn" onClick={() => bookmarks.remove(k)} aria-label={`Remove bookmark on ${e.data.title}`}>
                  <IconTrash />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <nav className="rd-links" aria-label="Elsewhere">
        <a className="rd-link" href={router.href("")} onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); router.go(""); } }}>
          <IconHome /> Equilibrist home
        </a>
        <a className="rd-link" href={THEORY_GAMBIT_GAMES} target="_blank" rel="noopener noreferrer">
          <IconExternal /> Play the games on Theory Gambit
        </a>
      </nav>
    </Sheet>
  );
}
