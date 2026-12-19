import type { ReactNode } from "react";
import { BookIcon, ExternalIcon, GamesIcon, HomeIcon } from "./TgIcons";
import { router, THEORY_GAMBIT_GAMES } from "../services/library";

export type Tab = "home" | "read" | "contents";

interface Item {
  id: string;
  label: string;
  icon: ReactNode;
  path?: string;
  href?: string;
}

const TABS: Item[] = [
  { id: "home", label: "Home", path: "", icon: <HomeIcon /> },
  { id: "read", label: "Read", path: "read", icon: <BookIcon /> },
  { id: "contents", label: "Contents", path: "contents", icon: <GamesIcon /> },
  { id: "play", label: "Play", href: THEORY_GAMBIT_GAMES, icon: <ExternalIcon /> },
];

/** The tab bar of the Theory Gambit family. Play leaves for the main site. */
export function TabBar({ active }: { active: Tab }) {
  return (
    <nav className="tabbar tabbar--four" aria-label="Main sections">
      {TABS.map((t) =>
        t.href ? (
          <a key={t.id} className="tab" href={t.href} target="_blank" rel="noopener noreferrer">
            {t.icon}
            <span>{t.label}</span>
          </a>
        ) : (
          <a
            key={t.id}
            className={`tab${t.id === active ? " is-active" : ""}`}
            href={router.href(t.path ?? "")}
            aria-current={t.id === active ? "page" : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              router.go(t.path ?? "");
            }}
          >
            {t.icon}
            <span>{t.label}</span>
          </a>
        ),
      )}
    </nav>
  );
}
