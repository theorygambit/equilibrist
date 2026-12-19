/**
 * The shapes of the book. Everything a chapter says is plain data in src/data, so adding a chapter means adding one file.
 *
 * Inline markup in any text field:
 *   **bold**   *italic*   {3}  opens note number 3 of the chapter (see ChapterData.notes)
 */
export type Marked = string;

/** The small drawings. Each id is drawn by src/figures/Figures.tsx. */
export type FigureId =
  | "cafes" | "tennis" | "maps" | "message" | "timeline" | "menu" | "ranking"
  | "scorecards" | "gap" | "special" | "decoy" | "models" | "pairs" | "decision";

export interface TableData {
  head: string[];
  rows: string[][];
  /** The first cell of each row is a row heading. Default true. */
  rowHead?: boolean;
  /** Cells to mark with the equilibrium diamond, as [row, column] in `rows`. */
  mark?: [number, number][];
}

export interface Column {
  label: string;
  text: Marked;
}

export type Block =
  | { t: "p"; text: Marked }
  /** Two numbered columns: "01 THE SETUP" and "02 WHAT CHANGES". */
  | { t: "pair"; a: Column; b: Column }
  | { t: "exhibit"; n: number; title: string; tag: string; figure?: FigureId; table?: TableData }
  | { t: "figure"; figure: FigureId; caption?: string }
  | { t: "takeaway"; text: Marked }
  | { t: "try"; text: Marked };

export interface PageData {
  title: string;
  /** The italic line under the title. */
  deck: Marked;
  /** Where the page sits in the draft, shown small at the foot. */
  source: string;
  blocks: Block[];
  /** "opener" is the chapter's title page. */
  kind?: "opener";
}

export interface NoteData {
  id: number;
  term: string;
  text: Marked;
}

export interface ChapterData {
  title: string;
  question: string;
  pages: PageData[];
  notes: NoteData[];
}

/** A chapter slot in the book. `data` is filled once the chapter has been typed in. */
export interface ChapterSlot {
  /** The chapter number in this edition: 1, 2, 3 with no gaps. */
  number: number;
  /** The chapter number in Osborne's draft, kept so every source line stays traceable. */
  draft: number;
  title: string | null;
  data: ChapterData | null;
}

/** One page of the book as the reader sees it. */
export interface PageEntry {
  /** Stable name such as "ch01-p03". Bookmarks, progress and links use it. */
  key: string;
  chapter: ChapterSlot | null;
  kind: "cover" | "chapter" | "conclusion";
  /** Page number inside its chapter, from 1 with no gaps. */
  page: number;
  /** How many pages the chapter has. */
  of: number;
  data: PageData;
}
