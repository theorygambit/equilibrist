/**
 * The shapes of the book. Everything a chapter says is plain data in src/data, so adding a chapter means adding one file.
 *
 * Inline markup in any text field:
 *   **bold**   *italic*   a_{i} subscript   {3}  opens note number 3 of the chapter (see ChapterData.notes)
 */
export type Marked = string;

/** The small drawings. Each id is drawn by src/figures/Figures.tsx. */
export type FigureId =
  | "cafes" | "tennis" | "maps" | "message" | "timeline" | "menu" | "ranking" | "scorecards" | "gap" | "special"
  | "decoy" | "models" | "pairs" | "decision" | "sum" | "partition" | "interval" | "curves" | "ties" | "deviate"
  | "discountSum" | "dice" | "lottery" | "cdf" | "bayes" | "proof" | "notation" | "mutants" | "starts" | "pureTest"
  | "hawkDove" | "mixedMutant" | "sameRate" | "roles" | "siblings" | "genes" | "kinship" | "wasps" | "push"
  | "putEvo" | "oneRound" | "discount" | "patience" | "punish" | "copy" | "corners" | "floor" | "histories"
  | "triggers" | "echo" | "putFuture" | "minmax" | "states" | "check" | "putRepeat" | "c2Model" | "c2Held"
  | "c2Sentence" | "c2Concerts" | "c2Pennies" | "c2Stag" | "c2Switch" | "c2Stars" | "c2Park" | "c2Replace"
  | "c2Cross" | "c2Ballot" | "c2Median" | "c2Symmetry" | "c2Plan" | "c3Coins" | "c3Reply" | "c3Lottery" | "c3Split"
  | "c3Tie" | "c3Concerts" | "c3Solve" | "c3Dominated" | "c3Trust" | "c3Interior" | "c3Walkers" | "c3Call"
  | "c3Group" | "c3Learn" | "c3Support" | "c3AllPay" | "c3Scale" | "c3Rule" | "c4Entry" | "c4History" | "c4Back"
  | "c4Plans" | "c4Strategic" | "c4Subgame" | "c4Tie" | "c4Solve" | "c4Ties" | "c4Finite" | "c4Effort" | "c4Map"
  | "c5Offer" | "c5Zero" | "c5Cologne" | "c5Effort" | "c5Reply" | "c5Timing" | "c5Bills" | "c5Match" | "c5Race"
  | "c5Rival" | "c5Debt" | "c5Map" | "c6Setup" | "c6Backward" | "c6Entry" | "c6Ballot" | "c6Credit" | "c6Chance"
  | "c6Mistake" | "c6Read" | "c7Split" | "c7Outside" | "c7Majority" | "c7Marginal" | "c7Rules" | "c7Trade"
  | "c7Range" | "c7Cycle" | "c7Tests" | "c7Median" | "c7Threshold" | "c7Checks" | "c7Hold" | "c7Sides" | "c7Deal"
  | "bgCheck" | "bgTypes" | "bgDefs" | "bgNews" | "bgChain" | "bgFirms" | "bgStates" | "bgPivot" | "bgCutoff"
  | "bgFormats" | "bgShade" | "bgWinner" | "bgSpectrum" | "bgVote" | "bgJury" | "bgMax" | "bgEquiv" | "scFloor"
  | "scTarget" | "scCross" | "scLottery" | "scBounds" | "scMix" | "scReply" | "scPlay" | "rzAsk" | "rzPot"
  | "rzDemands" | "rzRounds" | "rzChain" | "rzLoop" | "rzMix" | "rzDelete" | "rzCut" | "rzTie" | "rzOrder"
  | "rzCard" | "bgIdeas" | "scIdeas" | "rzIdeas";

/** The closing word diagrams, drawn as HTML. */
export type IdeasId = "bgIdeas" | "scIdeas" | "rzIdeas";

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
  | { t: "try"; text: Marked }
  /** The closing question, set larger than a takeaway. */
  | { t: "question"; text: Marked };

export interface PageData {
  title: string;
  /** The italic line under the title. */
  deck: Marked;
  /** Where the page sits in the draft, shown small at the foot. */
  source: string;
  blocks: Block[];
  /** "opener" is the chapter's title page. "closing" is the last page of the book. */
  kind?: "opener" | "closing";
  /** The line under an opener. Defaults to the November 2000 draft credit. */
  credit?: string;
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
