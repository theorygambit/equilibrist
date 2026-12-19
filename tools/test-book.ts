import { CHAPTERS } from "../src/book/chapters.ts";
import { BookCatalog } from "../src/book/BookCatalog.ts";
import { searchBook } from "../src/book/search.ts";
import type { Block, ChapterData, FigureId } from "../src/book/types.ts";

/**
 * Checks the whole book before it ships: numbering with no gaps, every note marker has a note, exhibits count up from
 * one, every drawing exists, and the catalog finds pages. Run with `npm test`. It fails the deploy on any mistake.
 */
const FIGURES: FigureId[] = [
  "cafes", "tennis", "maps", "message", "timeline", "menu", "ranking", "scorecards",
  "gap", "special", "decoy", "models", "pairs", "decision", "sum", "partition",
  "interval", "curves", "ties", "deviate", "discountSum", "dice", "lottery", "cdf",
  "bayes", "proof", "notation", "mutants", "starts", "pureTest", "hawkDove", "mixedMutant",
  "sameRate", "roles", "siblings", "genes", "kinship", "wasps", "push", "putEvo",
  "oneRound", "discount", "patience", "punish", "copy", "corners", "floor", "histories",
  "triggers", "echo", "putFuture", "minmax", "states", "check", "putRepeat", "c2Model",
  "c2Held", "c2Sentence", "c2Concerts", "c2Pennies", "c2Stag", "c2Switch", "c2Stars", "c2Park",
  "c2Replace", "c2Cross", "c2Ballot", "c2Median", "c2Symmetry", "c2Plan", "c3Coins", "c3Reply",
  "c3Lottery", "c3Split", "c3Tie", "c3Concerts", "c3Solve", "c3Dominated", "c3Trust", "c3Interior",
  "c3Walkers", "c3Call", "c3Group", "c3Learn", "c3Support", "c3AllPay", "c3Scale", "c3Rule",
  "c4Entry", "c4History", "c4Back", "c4Plans", "c4Strategic", "c4Subgame", "c4Tie", "c4Solve",
  "c4Ties", "c4Finite", "c4Effort", "c4Map", "c5Offer", "c5Zero", "c5Cologne", "c5Effort",
  "c5Reply", "c5Timing", "c5Bills", "c5Match", "c5Race", "c5Rival", "c5Debt", "c5Map",
  "c6Setup", "c6Backward", "c6Entry", "c6Ballot", "c6Credit", "c6Chance", "c6Mistake", "c6Read",
  "c7Split", "c7Outside", "c7Majority", "c7Marginal", "c7Rules", "c7Trade", "c7Range", "c7Cycle",
  "c7Tests", "c7Median", "c7Threshold", "c7Checks", "c7Hold", "c7Sides", "c7Deal", "bgCheck",
  "bgTypes", "bgDefs", "bgNews", "bgChain", "bgFirms", "bgStates", "bgPivot", "bgCutoff",
  "bgFormats", "bgShade", "bgWinner", "bgSpectrum", "bgVote", "bgJury", "bgMax", "bgEquiv",
  "scFloor", "scTarget", "scCross", "scLottery", "scBounds", "scMix", "scReply", "scPlay",
  "rzAsk", "rzPot", "rzDemands", "rzRounds", "rzChain", "rzLoop", "rzMix", "rzDelete",
  "rzCut", "rzTie", "rzOrder", "rzCard", "bgIdeas", "scIdeas", "rzIdeas",
];
let failures = 0;
const ok = (cond: boolean, msg: string) => {
  if (!cond) {
    failures++;
    console.error(`FAIL  ${msg}`);
  }
};

// Edition numbering has no gaps.
CHAPTERS.forEach((c, i) => ok(c.number === i + 1, `Chapter slot ${i} is numbered ${c.number}, expected ${i + 1}`));
ok(new Set(CHAPTERS.map((c) => c.draft)).size === CHAPTERS.length, "Draft chapter numbers must be unique");

const catalog = new BookCatalog(CHAPTERS);
ok(catalog.entries[0]?.key === "cover", "The cover comes first");
ok(new Set(catalog.entries.map((e) => e.key)).size === catalog.total, "Page keys must be unique");

const markers = (text: string): number[] => [...text.matchAll(/\{(\d+)\}/g)].map((m) => Number(m[1]));
function texts(b: Block): string[] {
  if (b.t === "pair") return [b.a.text, b.b.text];
  if (b.t === "p" || b.t === "takeaway" || b.t === "try" || b.t === "question") return [b.text];
  return [];
}

function checkChapter(n: number, d: ChapterData): void {
  const where = `Chapter ${n}`;
  ok(d.pages.length > 1, `${where} has pages`);
  ok(d.pages[0]?.kind === "opener", `${where} starts with an opener page`);
  const noteIds = new Set(d.notes.map((x) => x.id));
  ok(noteIds.size === d.notes.length, `${where} has duplicate note ids`);
  const used = new Set<number>();
  let exhibit = 0;
  d.pages.forEach((p, i) => {
    const at = `${where}, page ${i + 1}`;
    ok(p.title.trim().length > 0 && p.deck.trim().length > 0 && p.source.trim().length > 0, `${at} needs a title, deck and source`);
    for (const b of p.blocks) {
      for (const t of texts(b)) for (const id of markers(t)) { used.add(id); ok(noteIds.has(id), `${at} uses note ${id} which does not exist`); }
      if (b.t === "exhibit") {
        exhibit++;
        ok(b.n === exhibit, `${at}: exhibit is numbered ${b.n}, expected ${exhibit}`);
        if (b.figure) ok(FIGURES.includes(b.figure), `${at}: unknown figure ${b.figure}`);
        if (b.table) {
          const w = b.table.head.length;
          b.table.rows.forEach((r, k) => ok(r.length === w, `${at}: table row ${k + 1} has ${r.length} cells, header has ${w}`));
          b.table.mark?.forEach(([r, c]) => ok(r < b.table!.rows.length && c < w, `${at}: table mark [${r},${c}] is outside the table`));
        }
      }
      if (b.t === "figure") ok(FIGURES.includes(b.figure), `${at}: unknown figure ${b.figure}`);
    }
  });
  for (const id of noteIds) ok(used.has(id), `${where} defines note ${id} but never uses it`);
}

CHAPTERS.forEach((c) => c.data && checkChapter(c.number, c.data));

// The conclusion: two pages, the second is the closing page.
const endSpan = catalog.span("conclusion");
ok(endSpan?.count === 2, "The conclusion has two pages");
ok(catalog.entries[catalog.lastIndex]?.data.kind === "closing", "The last page of the book is the closing page");
ok(catalog.entries[catalog.lastIndex]?.key === "conclusion-p02", "The closing page key is conclusion-p02");

// Pages within a chapter are numbered 1..n and know how many there are.
for (const span of catalog.spans.filter((s) => s.kind === "chapter" || s.kind === "conclusion")) {
  catalog.entries.slice(span.start, span.start + span.count).forEach((e, i) => {
    ok(e.page === i + 1 && e.of === span.count, `${span.name}: page ${i + 1} is numbered ${e.page} of ${e.of}`);
    const id = e.chapter ? `ch${String(e.chapter.number).padStart(2, "0")}` : "conclusion";
    ok(e.key === `${id}-p${String(i + 1).padStart(2, "0")}`, `${span.name}: unexpected key ${e.key}`);
  });
}

// Lookup and search.
ok(catalog.resolve("1.4") === catalog.indexOf("ch01-p04"), "1.4 resolves to chapter 1, page 4");
ok(catalog.resolve("ch1") === catalog.indexOf("ch01-p01"), "ch1 resolves to its first page");
ok(catalog.resolve("cover") === 0, "cover resolves to 0");
ok(catalog.resolve("nonsense") === null, "nonsense resolves to null");
ok(searchBook("tennis").some((h) => h.entry.key === "ch01-p03"), "search finds the tennis ball page");
ok(searchBook("cafes").length > 0, "search ignores accents");
ok(searchBook("zzzzqq").length === 0, "search returns nothing for gibberish");
ok(searchBook("partition").some((h) => h.entry.key === "ch14-p03"), "search finds the partition page");
ok(catalog.resolve("14.5") === catalog.indexOf("ch14-p05"), "14.5 resolves to chapter 14, page 5");

const real = CHAPTERS.filter((c) => c.data).length;
console.log(`${catalog.total} pages in ${real} of ${CHAPTERS.length} chapters, ${catalog.entries.filter((e) => e.data.blocks.some((b) => b.t === "exhibit")).length} pages with exhibits.`);
if (failures) {
  console.error(`${failures} problem(s).`);
  process.exit(1);
}
console.log("The book is consistent.");
