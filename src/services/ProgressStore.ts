import { Store } from "../core/Store";

export interface Progress {
  /** Last page shown, as a page key. Empty means nothing yet. */
  last: string;
  /** The first run gesture guide has been dismissed. */
  hintSeen: boolean;
}

export class ProgressStore extends Store<Progress> {
  constructor() {
    super("eq.progress.v1", { last: "", hintSeen: false });
  }

  setLast(key: string): void {
    if (key !== this.getSnapshot().last) this.patch({ last: key });
  }

  dismissHint(): void {
    this.patch({ hintSeen: true });
  }
}

export const progress = new ProgressStore();
