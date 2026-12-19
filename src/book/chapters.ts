import { CH01 } from "../data/ch01";
import type { ChapterData, ChapterSlot } from "./types";

/** The title of this edition. A gambit is an opening move, and each chapter is a first move into an idea. */
export const BOOK_TITLE = "Opening Moves";
export const BOOK_SUBTITLE = "A Theory Gambit guide to game theory";
/** The book the pages follow. Always credited. */
export const BOOK_BASED_ON = "An Introduction to Game Theory";
export const BOOK_AUTHOR = "Martin J. Osborne";
export const BOOK_EDITION = "A visual reading companion";
export const BOOK_CREDIT = `After ${BOOK_AUTHOR}'s ${BOOK_BASED_ON}`;
export const BOOK_SOURCE = "Selected chapters from the November 2000 draft";

/**
 * The whole book, in reading order. Chapter numbers here run 1, 2, 3 with no gaps: this is the edition's numbering.
 * `draft` is the chapter number in Osborne's draft, so each page still points back to its source.
 *
 * To add a chapter: write src/data/chNN.ts (copy ch01.ts), import it above, and put it in `data` below.
 * Chapters whose `data` is null show as "Soon" and are skipped by the reader.
 */
const DRAFT_CHAPTERS = [1, 2, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 17] as const;
const TITLES: Record<number, string> = { 1: "Introduction" };
const DATA: Record<number, ChapterData> = { 1: CH01 };

export const CHAPTERS: readonly ChapterSlot[] = DRAFT_CHAPTERS.map((draft, i) => ({
  number: i + 1,
  draft,
  title: TITLES[i + 1] ?? null,
  data: DATA[i + 1] ?? null,
}));

export const pad2 = (n: number): string => String(n).padStart(2, "0");
export const chapterId = (number: number): string => `ch${pad2(number)}`;
