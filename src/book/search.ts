import { catalog } from "./BookCatalog";
import type { Block, PageEntry } from "./types";

/** Strips inline markup so text can be searched and shown. */
export const plain = (s: string): string => s.replace(/\{\d+\}/g, "").replace(/_\{([^}]+)\}/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1");

const norm = (s: string): string => plain(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function blockText(b: Block): string {
  switch (b.t) {
    case "p":
    case "takeaway":
    case "try":
    case "question":
      return b.text;
    case "pair":
      return `${b.a.label}. ${b.a.text} ${b.b.label}. ${b.b.text}`;
    case "exhibit":
      return `${b.title}. ${b.table ? [...b.table.head, ...b.table.rows.flat()].join(" ") : ""}`;
    case "figure":
      return b.caption ?? "";
  }
}

const TEXTS: string[] = catalog.entries.map((e) => `${e.data.title}. ${e.data.deck}. ${e.data.blocks.map(blockText).join(" ")}`);
const NORMS: string[] = TEXTS.map(norm);

export interface SearchHit {
  index: number;
  entry: PageEntry;
  snippet: string;
}

/** Every page whose title or text contains all the words typed. Accents and case are ignored. */
export function searchBook(query: string, limit = 30): SearchHit[] {
  const words = norm(query).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  const hits: SearchHit[] = [];
  for (let i = 0; i < NORMS.length && hits.length < limit; i++) {
    const n = NORMS[i]!;
    if (!words.every((w) => n.includes(w))) continue;
    const text = plain(TEXTS[i]!);
    const at = Math.max(0, norm(text).indexOf(words[0]!) - 36);
    hits.push({ index: i, entry: catalog.at(i), snippet: `${at > 0 ? "…" : ""}${text.slice(at, at + 110).trim()}…` });
  }
  return hits;
}
