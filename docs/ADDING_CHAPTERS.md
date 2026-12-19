# Adding a chapter

Each chapter is one file of plain data. No component changes are needed.

1. Copy `src/data/ch01.ts` to `src/data/ch02.ts` and rename the export to `CH02`.
2. Fill it in. A chapter is `title`, `question`, `notes` and `pages`. Page 1 is always the opener (`kind: "opener"`).
3. Open `src/book/chapters.ts`, import it, and add it to `DATA` and `TITLES`:

```ts
import { CH02 } from "../data/ch02";
const TITLES = { 1: "Introduction", 2: "Nash equilibrium" };
const DATA = { 1: CH01, 2: CH02 };
```

4. Run `npm test`. It checks numbering, note markers, exhibit numbers and drawing names, and names the exact page and problem.

Pages, the contents, the ring, search, bookmarks and progress pick the chapter up automatically.

## Numbering, with no gaps

The edition numbers chapters 1 to 14 with no gaps. The draft's own numbers (1, 2, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 17) are kept in `DRAFT_CHAPTERS`, so every page still points to its source. Pages inside a chapter run 1 to N. Keys look like `ch04-p07` (chapter 4, page 7) and never change once published, so bookmarks and links stay valid.

## A page

```ts
{
  title: "Two cafés. One place to meet.",
  deck: "When does a decision become a game?",
  source: "§1.1 · PDF p. 15",
  blocks: [
    { t: "pair", a: { label: "The setup", text: "..." }, b: { label: "What changes", text: "..." } },
    { t: "exhibit", n: 1, title: "Where you both go", tag: "Illustrative example", figure: "cafes",
      table: { head: ["..."], rows: [["..."]], mark: [[0, 1]] } },
    { t: "takeaway", text: "..." },
  ],
}
```

Blocks: `p`, `pair`, `exhibit` (a table and/or a drawing), `figure`, `takeaway`, `try`, `question`. An opener can set its own `credit` line. Inline markup: `**bold**`, `*italic*`, `a_{i}` for a subscript, and `{3}` for a reading note. Curly braces with words inside, such as `{Tea, Coffee}`, are plain text. Exhibits are numbered 1, 2, 3 through the chapter. `mark` puts the stable diamond on a table cell.

## A new drawing

Add an id to `FigureId` in `src/book/types.ts`, draw it in `src/figures/Figures.tsx` with the shared pieces (`Diamond` for the stable outcome, `Cross` for a miss, `Arrow`, `T` for captions), and add it to `MAP`. Add the id to `FIGURES` in `tools/test-book.ts`.

## The conclusion

The two closing pages live in `src/data/conclusion.ts`. Page 1 is a normal page ending in a `question` block; page 2 has `kind: "closing"` and draws its credit from the book constants in `src/book/chapters.ts`. The reader, contents, ring, search and test already handle it.

## Where the chapters stand

All 14 chapters, the cover and the conclusion are in: 216 pages. Edition chapters 1 to 14 map to draft chapters 1, 2, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 17 (see `DRAFT_CHAPTERS`).

Figure ids are shared across chapters. Each chapter's drawings use their own prefix (`c2`, `c3`, `bg`, `sc`, `rz` and so on) so ids never collide. When you add a drawing, add its id to `FigureId` in `src/book/types.ts` and to the `FIGURES` list in `tools/test-book.ts`.
