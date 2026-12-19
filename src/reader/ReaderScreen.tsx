import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { useStore } from "../core/useStore";
import { catalog, router } from "../services/library";
import { bookmarks } from "../services/BookmarkStore";
import { progress } from "../services/ProgressStore";
import { reading } from "../services/ReadingStore";
import { settings } from "../services/SettingsStore";
import { PageView } from "../page/PageView";
import { Hint } from "./Hint";
import { IconBookmark, IconHome, IconJump, IconMark, IconNext, IconPrev, IconDisplay, IconReturn } from "./Icons";
import { JumpSheet } from "./JumpSheet";
import { NoteSheet } from "./NoteSheet";
import { SettingsSheet } from "./SettingsSheet";

type SheetName = "nav" | "display" | null;

/** How long a page must stay in view before it counts as read. */
const READ_AFTER_MS = 2500;
/** A jump this many pages or further offers a way back. */
const FAR = 3;
const SWIPE_PX = 56;

/** The reader: a page at a time with a swipe, or every page in one scrolling column. */
export function ReaderScreen({ startKey }: { startKey: string | null }) {
  const s = useStore(settings);
  const saved = useStore(bookmarks).keys;
  const { hintSeen } = useStore(progress);
  const scroller = useRef<HTMLDivElement>(null);
  const pager = useRef<HTMLDivElement>(null);

  const [index, setIndex] = useState(() => {
    if (startKey && catalog.has(startKey)) return catalog.indexOf(startKey);
    const last = progress.getSnapshot().last;
    return last && catalog.has(last) ? catalog.indexOf(last) : 0;
  });
  const [sheet, setSheet] = useState<SheetName>(null);
  const [noteId, setNoteId] = useState<number | null>(null);
  const [origin, setOrigin] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);

  const entry = catalog.at(index);
  const span = catalog.spanAt(index);
  const isSaved = saved.includes(entry.key);
  const notes = entry.chapter?.data?.notes ?? [];
  const live = useRef({ index, mode: s.mode });
  live.current = { index, mode: s.mode };
  const programmatic = useRef(false);

  const place = useCallback((i: number, smooth = false) => {
    const el = scroller.current?.querySelector<HTMLElement>(`[data-i="${i}"]`);
    if (!el) return;
    programmatic.current = true;
    el.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "instant" as ScrollBehavior });
    window.setTimeout(() => (programmatic.current = false), smooth ? 700 : 80);
  }, []);

  const navigate = useCallback(
    (i: number, deliberate = true) => {
      const target = catalog.clamp(i);
      const from = live.current.index;
      if (target === from) return;
      if (deliberate && Math.abs(target - from) >= FAR) setOrigin(from);
      setDir(target > from ? 1 : -1);
      setIndex(target);
      if (live.current.mode === "scroll") place(target, !deliberate || Math.abs(target - from) <= 1);
    },
    [place],
  );

  const step = useCallback((d: 1 | -1) => navigate(live.current.index + d, false), [navigate]);

  // Keep the saved place and the address on the page being read.
  useEffect(() => {
    progress.setLast(entry.key);
    router.replace(`read/${entry.key}`);
    document.title = `${entry.data.title} | Equilibrist`;
  }, [entry.key, entry.data.title]);

  // A page counts as read when it has been on screen for a moment.
  useEffect(() => {
    if (!hintSeen || sheet) return;
    const key = entry.key;
    const t = window.setTimeout(() => reading.markRead(key), READ_AFTER_MS);
    return () => window.clearTimeout(t);
  }, [entry.key, hintSeen, sheet]);

  // Scroll mode: the page nearest the top is the current page.
  useEffect(() => {
    if (s.mode !== "scroll") return;
    const root = scroller.current;
    if (!root) return;
    place(live.current.index);
    const io = new IntersectionObserver(
      (list) => {
        if (programmatic.current) return;
        const best = list.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) setIndex(Number((best.target as HTMLElement).dataset.i));
      },
      { root, rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.01] },
    );
    root.querySelectorAll("[data-i]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [s.mode, place]);

  // Pages mode: start each page at its top.
  useEffect(() => {
    if (s.mode === "pages") pager.current?.scrollTo({ top: 0 });
  }, [index, s.mode]);

  useEffect(() => {
    if (origin === null) return;
    const t = window.setTimeout(() => setOrigin(null), 16000);
    return () => window.clearTimeout(t);
  }, [origin]);

  useEffect(() => {
    if (toast === null) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  // The browser's back and forward buttons can change the page.
  useEffect(
    () =>
      router.subscribe(() => {
        const r = router.getSnapshot();
        if (r.name === "reader" && r.key && catalog.has(r.key)) navigate(catalog.indexOf(r.key), false);
      }),
    [navigate],
  );

  const toggleBookmark = useCallback(() => {
    const e = catalog.at(live.current.index);
    const had = bookmarks.has(e.key);
    bookmarks.toggle(e.key);
    setToast(had ? "Bookmark removed" : `Bookmarked: ${e.data.title}`);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (sheet || noteId !== null || !hintSeen || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement).closest("input, textarea")) return;
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "b" || e.key === "B") toggleBookmark();
      else if (e.key === "g" || e.key === "G") setSheet("nav");
      else if (e.key === "+" || e.key === "=") settings.setTextSize(settings.getSnapshot().textSize + 1);
      else if (e.key === "-") settings.setTextSize(settings.getSnapshot().textSize - 1);
      else if (e.key === "Home") navigate(0, false);
      else if (e.key === "End") navigate(catalog.lastIndex, false);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet, noteId, hintSeen, step, navigate, toggleBookmark]);

  // Swipe to turn a page.
  const down = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: ReactPointerEvent) => {
    if ((e.target as HTMLElement).closest("button, a, input, table")) return;
    down.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: ReactPointerEvent) => {
    const d = down.current;
    down.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.6) step(dx < 0 ? 1 : -1);
  };

  const frac = catalog.fraction(index);
  const pageNotes = useMemo(() => notes, [notes]);
  const showBack = origin !== null && Math.abs(index - origin) >= FAR && sheet === null;

  return (
    <div className="rd-viewer" data-chrome="on" data-mode={s.mode} style={{ "--frac": frac } as CSSProperties}>
      {s.mode === "pages" ? (
        <div ref={pager} className="rd-pager" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div key={entry.key} className={`rd-turn${s.motion ? (dir === 1 ? " rd-turn--next" : " rd-turn--prev") : ""}`}>
            <PageView entry={entry} onNote={setNoteId} />
          </div>
        </div>
      ) : (
        <div ref={scroller} className="rd-scroll">
          {catalog.entries.map((e, i) => (
            <div key={e.key} data-i={i} className="rd-scroll__page">
              <PageView entry={e} onNote={setNoteId} />
            </div>
          ))}
        </div>
      )}

      <i className="rd-hairline" aria-hidden="true" />

      <header className="rd-bar rd-bar--top">
        <button type="button" className="rd-brand" onClick={() => setSheet("nav")} aria-label={`${span.title}. Open the contents`}>
          <span className="rd-brand__mark" aria-hidden="true">
            <IconMark size={28} />
          </span>
          <span className="rd-brand__text">
            <span className="rd-brand__kicker">{span.name}</span>
            <span className="rd-brand__title">{span.title}</span>
          </span>
        </button>
        <div className="rd-bar__actions">
          <a className="rd-icon-btn" href={router.href("")} onClick={(e) => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); router.go(""); } }} aria-label="Equilibrist home">
            <IconHome />
          </a>
          <button type="button" className="rd-icon-btn" onClick={() => setSheet("display")} aria-label="Display and reading settings">
            <IconDisplay />
          </button>
        </div>
      </header>

      <div className="rd-dockwrap">
        <nav className="rd-dock" aria-label="Reading controls">
          <button type="button" className="rd-icon-btn" onClick={() => setSheet("nav")} aria-label="Contents, search and bookmarks">
            <IconJump />
          </button>
          <button type="button" className="rd-icon-btn" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous page">
            <IconPrev />
          </button>
          <button type="button" className="rd-readout" onClick={() => setSheet("nav")} aria-label={`${span.name}, page ${entry.page} of ${entry.of}. Open the contents`}>
            <strong>{entry.kind === "cover" ? "Cover" : entry.page}</strong>
            <small>{entry.kind === "cover" ? "of the book" : `${span.short} · of ${entry.of}`}</small>
          </button>
          <button type="button" className="rd-icon-btn" onClick={() => step(1)} disabled={index === catalog.lastIndex} aria-label="Next page">
            <IconNext />
          </button>
          <button type="button" className={`rd-icon-btn${isSaved ? " rd-is-on" : ""}`} onClick={toggleBookmark} aria-label={isSaved ? "Remove bookmark" : "Bookmark this page"} aria-pressed={isSaved}>
            <IconBookmark filled={isSaved} />
          </button>
        </nav>
      </div>

      {showBack && origin !== null && (
        <button type="button" className="rd-chip" onClick={() => { const back = origin; setOrigin(index); navigate(back, false); }}>
          <IconReturn /> Back to {catalog.spanAt(origin).short}, page {catalog.at(origin).page}
        </button>
      )}
      {toast && <p className="rd-toast" role="status">{toast}</p>}
      <p className="rd-sr-only" aria-live="polite">{span.name}, {entry.data.title}, page {entry.page} of {entry.of}</p>

      {sheet === "nav" && <JumpSheet index={index} onGo={(i) => navigate(i)} onClose={() => setSheet(null)} />}
      {sheet === "display" && <SettingsSheet total={catalog.total} onClose={() => setSheet(null)} />}
      {noteId !== null && pageNotes.length > 0 && <NoteSheet notes={pageNotes} startId={noteId} onClose={() => setNoteId(null)} />}
      {!hintSeen && <Hint total={catalog.total} onClose={() => progress.dismissHint()} />}
    </div>
  );
}
