import { Store } from "../core/Store";

export interface Bookmarks {
  /** Page keys such as "ch04-p07", in the order they were added. The reader sorts them by position. */
  keys: string[];
  /** Optional short note for a bookmarked page. */
  notes: Record<string, string>;
}

export class BookmarkStore extends Store<Bookmarks> {
  constructor() {
    super("eq.bookmarks.v1", { keys: [], notes: {} });
  }

  has(key: string): boolean {
    return this.getSnapshot().keys.includes(key);
  }

  toggle(key: string): void {
    if (this.has(key)) this.remove(key);
    else this.patch({ keys: [...this.getSnapshot().keys, key] });
  }

  remove(key: string): void {
    const { keys, notes } = this.getSnapshot();
    const next = { ...notes };
    delete next[key];
    this.patch({ keys: keys.filter((k) => k !== key), notes: next });
  }

  setNote(key: string, text: string): void {
    const notes = { ...this.getSnapshot().notes };
    if (text.trim()) notes[key] = text.slice(0, 160);
    else delete notes[key];
    this.patch({ notes });
  }
}

export const bookmarks = new BookmarkStore();
