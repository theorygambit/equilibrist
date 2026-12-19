import { CH01 } from "../data/ch01";
import { CH02 } from "../data/ch02";
import { CH03 } from "../data/ch03";
import { CH04 } from "../data/ch04";
import { CH05 } from "../data/ch05";
import { CH06 } from "../data/ch06";
import { CH07 } from "../data/ch07";
import { CH08 } from "../data/ch08";
import { CH09 } from "../data/ch09";
import { CH10 } from "../data/ch10";
import { CH11 } from "../data/ch11";
import { CH12 } from "../data/ch12";
import { CH13 } from "../data/ch13";
import { CH14 } from "../data/ch14";
import { CONCLUSION } from "../data/conclusion";
import type { ChapterData, ChapterSlot } from "./types";

/** The title of this edition. A gambit is an opening move, and each chapter is a first move into an idea. */
export const BOOK_TITLE = "Opening Moves";
export const BOOK_SUBTITLE = "A Theory Gambit guide to game theory";
/** The book the pages follow. Always credited. */
export const BOOK_BASED_ON = "An Introduction to Game Theory";
export const BOOK_AUTHOR = "Martin J. Osborne";
export const BOOK_EDITION = "A visual reading companion";
export const BOOK_CREDIT = `After ${BOOK_AUTHOR}’s ${BOOK_BASED_ON}`;
export const BOOK_SOURCE = "Selected chapters from the November 2000 draft";

/**
 * The whole book, in reading order. Chapter numbers here run 1, 2, 3 with no gaps: this is the edition's numbering.
 * `draft` is the chapter number in Osborne's draft, so each page still points back to its source.
 *
 * To add a chapter: write src/data/chNN.ts (copy ch01.ts), import it above, and put it in `data` below.
 * Chapters whose `data` is null show as "Soon" and are skipped by the reader.
 */
const DRAFT_CHAPTERS = [1, 2, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 17] as const;
const TITLES: Record<number, string> = {
  1: "Introduction",
  2: "Nash Equilibrium: Theory",
  3: "Mixed Strategy Equilibrium",
  4: "Extensive Games with Perfect Information: Theory",
  5: "Extensive Games with Perfect Information: Illustrations",
  6: "Extensive Games with Perfect Information: Extensions and Discussion",
  7: "Coalitional Games and the Core",
  8: "Bayesian Games",
  9: "Strictly Competitive Games and Maxminimization",
  10: "Rationalizability",
  11: "Evolutionary Equilibrium",
  12: "Repeated games: The Prisoner’s Dilemma",
  13: "Repeated games: General Results",
  14: "Appendix: Mathematics",
};
const DATA: Record<number, ChapterData> = {
  1: CH01,
  2: CH02,
  3: CH03,
  4: CH04,
  5: CH05,
  6: CH06,
  7: CH07,
  8: CH08,
  9: CH09,
  10: CH10,
  11: CH11,
  12: CH12,
  13: CH13,
  14: CH14,
};

/** The two closing pages, after the last chapter. */
export const CONCLUSION_DATA: ChapterData = CONCLUSION;

export const CHAPTERS: readonly ChapterSlot[] = DRAFT_CHAPTERS.map((draft, i) => ({
  number: i + 1,
  draft,
  title: TITLES[i + 1] ?? null,
  data: DATA[i + 1] ?? null,
}));

export const pad2 = (n: number): string => String(n).padStart(2, "0");
export const chapterId = (number: number): string => `ch${pad2(number)}`;
