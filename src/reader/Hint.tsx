import { useEffect, useRef, type ReactNode } from "react";
import { BOOK_TITLE } from "../book/chapters";
import { IconMark, IconNote, IconPages, IconSearch, IconSwipe } from "./Icons";

const ROWS: { icon: ReactNode; title: string; text: string }[] = [
  { icon: <IconSwipe />, title: "Swipe or use the arrows", text: "Turn pages one at a time. Scroll mode shows a whole chapter." },
  { icon: <IconNote />, title: "Tap a small number", text: "Reading notes open from the text and explain a term." },
  { icon: <IconSearch />, title: "Search anything", text: "Open Contents to find a word, or type a page such as 1.4." },
  { icon: <IconPages />, title: "Make it yours", text: "Theme, text size and a daily goal are under Display." },
];

/** First run welcome. */
export function Hint({ onClose, total }: { onClose: () => void; total: number }) {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    button.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="rd-welcome" role="dialog" aria-modal="true" aria-label="Welcome to Equilibrist">
      <div className="rd-welcome__inner">
        <div className="rd-welcome__mark" aria-hidden="true">
          <IconMark size={72} />
        </div>
        <h1>Equilibrist</h1>
        <p className="rd-welcome__lede">
          {BOOK_TITLE}, one clear page at a time. {total} pages so far. <em>Read it, then go and play it.</em>
        </p>
        <ul>
          {ROWS.map((r) => (
            <li key={r.title}>
              <span className="rd-hint__icon">{r.icon}</span>
              <span>
                <strong>{r.title}</strong>
                <small>{r.text}</small>
              </span>
            </li>
          ))}
        </ul>
        <button ref={button} type="button" className="rd-btn rd-btn--primary rd-btn--wide" onClick={onClose}>
          Begin reading
        </button>
      </div>
    </div>
  );
}
