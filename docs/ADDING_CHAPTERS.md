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

Blocks: `p`, `pair`, `exhibit` (a table and/or a drawing), `figure`, `takeaway`, `try`. Inline markup: `**bold**`, `*italic*`, and `{3}` for a reading note. Exhibits are numbered 1, 2, 3 through the chapter. `mark` puts the stable diamond on a table cell.

## A new drawing

Add an id to `FigureId` in `src/book/types.ts`, draw it in `src/figures/Figures.tsx` with the shared pieces (`Diamond` for the stable outcome, `Cross` for a miss, `Arrow`, `T` for captions), and add it to `MAP`. Add the id to `FIGURES` in `tools/test-book.ts`.

## The conclusion

Add a `conclusion` section in `BookCatalog.ts` the same way chapters are added (two pages, `kind: "conclusion"`). The reader, ring and contents already understand the kind.
