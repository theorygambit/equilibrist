import { BOOK_CREDIT, BOOK_EDITION, BOOK_SOURCE, BOOK_TITLE, CHAPTERS, CONCLUSION_DATA, chapterId, pad2 } from "./chapters";
import type { ChapterSlot, PageData, PageEntry } from "./types";

/** The chapter that has been typed in, as the reader sees it. */
export interface Span {
  id: string;
  kind: "cover" | "chapter" | "conclusion";
  slot: ChapterSlot | null;
  title: string;
  /** "Cover", "Chapter 4", "Conclusion". */
  name: string;
  /** "Cover", "Ch 4", "End". */
  short: string;
  /** Position of its first page in the whole book. */
  start: number;
  count: number;
}

const COVER: PageData = {
  kind: "opener",
  title: BOOK_TITLE,
  deck: BOOK_CREDIT,
  source: `${BOOK_EDITION} · ${BOOK_SOURCE}`,
  blocks: [],
};

/**
 * The pages that exist, in order, with keys that never change. Chapters without text yet have no pages here; they
 * are listed by `slots` so the contents can show them as "Soon". Page numbers inside a chapter run from 1 with no gaps.
 */
export class BookCatalog {
  readonly entries: readonly PageEntry[];
  readonly spans: readonly Span[];
  readonly slots: readonly ChapterSlot[];
  private readonly byKey: ReadonlyMap<string, number>;

  constructor(slots: readonly ChapterSlot[]) {
    this.slots = slots;
    const entries: PageEntry[] = [];
    const spans: Span[] = [];
    const add = (span: Omit<Span, "start" | "count">, pages: PageData[], slot: ChapterSlot | null) => {
      const start = entries.length;
      pages.forEach((data, i) => {
        const key = span.kind === "cover" ? "cover" : `${span.id}-p${pad2(i + 1)}`;
        entries.push({ key, chapter: slot, kind: span.kind, page: i + 1, of: pages.length, data });
      });
      spans.push({ ...span, start, count: pages.length });
    };
    add({ id: "cover", kind: "cover", slot: null, title: BOOK_TITLE, name: "Cover", short: "Cover" }, [COVER], null);
    for (const slot of slots) {
      if (!slot.data) continue;
      add({ id: chapterId(slot.number), kind: "chapter", slot, title: slot.data.title, name: `Chapter ${slot.number}`, short: `Ch ${slot.number}` }, slot.data.pages, slot);
    }
    add({ id: "conclusion", kind: "conclusion", slot: null, title: CONCLUSION_DATA.title, name: "Closing", short: "End" }, CONCLUSION_DATA.pages, null);
    this.entries = entries;
    this.spans = spans;
    this.byKey = new Map(entries.map((e, i) => [e.key, i]));
  }

  get total(): number {
    return this.entries.length;
  }
  get lastIndex(): number {
    return this.entries.length - 1;
  }
  clamp(i: number): number {
    return Math.min(this.lastIndex, Math.max(0, Math.round(i)));
  }
  at(i: number): PageEntry {
    return this.entries[this.clamp(i)]!;
  }
  indexOf(key: string): number {
    return this.byKey.get(key) ?? -1;
  }
  has(key: string): boolean {
    return this.byKey.has(key);
  }
  spanAt(i: number): Span {
    const id = this.chapterIdOf(this.at(i));
    return this.spans.find((s) => s.id === id)!;
  }
  span(id: string): Span | undefined {
    return this.spans.find((s) => s.id === id);
  }
  chapterIdOf(e: PageEntry): string {
    return e.kind === "cover" ? "cover" : e.kind === "conclusion" ? "conclusion" : chapterId(e.chapter!.number);
  }
  keysOf(span: Span): string[] {
    return this.entries.slice(span.start, span.start + span.count).map((e) => e.key);
  }
  fraction(i: number): number {
    return this.lastIndex > 0 ? this.clamp(i) / this.lastIndex : 0;
  }
  /** Reads "1.4", "ch1", "4", "cover". Returns a position or null. */
  resolve(text: string): number | null {
    const q = text.trim().toLowerCase();
    if (this.has(q)) return this.indexOf(q);
    if (q === "cover") return 0;
    const m = /^(?:ch(?:apter)?\s*)?(\d{1,2})(?:\s*[.:/ ]\s*(?:p\s*)?(\d{1,2}))?$/.exec(q);
    if (!m) return null;
    const span = this.span(chapterId(Number(m[1])));
    if (!span) return null;
    const page = m[2] ? Number(m[2]) : 1;
    return span.start + Math.min(span.count, Math.max(1, page)) - 1;
  }
}

export const catalog = new BookCatalog(CHAPTERS);
