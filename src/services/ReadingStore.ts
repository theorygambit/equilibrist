import { Store } from "../core/Store";

export interface Reading {
  /** Page keys that have been read. */
  seen: Record<string, 1>;
  /** Pages opened today, so a day can be counted without storing every visit. */
  today: { date: string; keys: string[] };
  /** Finished days: date to number of distinct pages read. */
  history: Record<string, number>;
  /** Pages the reader wants to get through each day. */
  goal: number;
}

const KEEP_DAYS = 120;

/** Local calendar date as YYYY-MM-DD. */
function dayKey(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function shiftDay(key: string, delta: number): string {
  const [y, m, d] = key.split("-").map(Number) as [number, number, number];
  return dayKey(new Date(y, m - 1, d + delta));
}

/**
 * What has been read, and how much today. A page counts as read once it has stayed in view for a moment, so flicking
 * past a hundred pages on the way somewhere does not mark them.
 */
export class ReadingStore extends Store<Reading> {
  constructor() {
    super("eq.reading.v1", { seen: {}, today: { date: dayKey(), keys: [] }, history: {}, goal: 10 });
    this.rollDay();
  }

  isRead(key: string): boolean {
    return this.getSnapshot().seen[key] === 1;
  }

  /** How many of the given pages have been read. */
  countRead(keys: readonly string[]): number {
    const { seen } = this.getSnapshot();
    let n = 0;
    for (const k of keys) if (seen[k] === 1) n++;
    return n;
  }

  /** Consecutive days with at least one page read, counting today when it has one. */
  get streak(): number {
    const { history, today } = this.getSnapshot();
    const days: Record<string, number> = { ...history, [today.date]: today.keys.length };
    let cursor = today.date;
    if (!days[cursor]) cursor = shiftDay(cursor, -1);
    let n = 0;
    while ((days[cursor] ?? 0) > 0) {
      n++;
      cursor = shiftDay(cursor, -1);
    }
    return n;
  }

  markRead(key: string): void {
    this.rollDay();
    const s = this.getSnapshot();
    const known = s.seen[key] === 1;
    const counted = s.today.keys.includes(key);
    if (known && counted) return;
    this.patch({
      seen: known ? s.seen : { ...s.seen, [key]: 1 },
      today: counted ? s.today : { ...s.today, keys: [...s.today.keys, key] },
    });
  }

  setGoal(goal: number): void {
    this.patch({ goal });
  }

  /** Start a new day's tally when midnight has passed since the last visit. */
  private rollDay(): void {
    const s = this.getSnapshot();
    const now = dayKey();
    if (s.today.date === now) return;
    const history = { ...s.history };
    if (s.today.keys.length) history[s.today.date] = s.today.keys.length;
    const cutoff = shiftDay(now, -KEEP_DAYS);
    for (const k of Object.keys(history)) if (k < cutoff) delete history[k];
    this.patch({ today: { date: now, keys: [] }, history });
  }
}

export const reading = new ReadingStore();
