export type Route = { name: "home" } | { name: "library" } | { name: "reader"; key: string | null };

/**
 * A very small router for a site with three screens. Paths are real paths (no "#") under the base the site is served from.
 * The reader keeps its own page in the address bar with replaceState, so only a real move between screens notifies.
 */
export class Router {
  private readonly base: string;
  private readonly listeners = new Set<() => void>();
  private route: Route;

  constructor(base: string) {
    this.base = base.endsWith("/") ? base : `${base}/`;
    this.route = this.parse();
    window.addEventListener("popstate", () => this.sync());
  }

  readonly getSnapshot = (): Route => this.route;

  readonly subscribe = (l: () => void): (() => void) => {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  };

  /** A link target under the base: "" home, "contents" the library, "read/ch01-p03" a page. */
  href(path: string): string {
    return `${this.base}${path.replace(/^\/+/, "")}`;
  }

  go(path: string): void {
    const next = this.href(path);
    if (window.location.pathname !== next) window.history.pushState(null, "", next);
    this.sync();
  }

  /** Update the address without a navigation, used by the reader as pages turn. */
  replace(path: string): void {
    const next = this.href(path);
    if (window.location.pathname !== next) window.history.replaceState(null, "", next);
  }

  private sync(): void {
    this.route = this.parse();
    this.listeners.forEach((l) => l());
  }

  private parse(): Route {
    const path = window.location.pathname;
    const rel = path.startsWith(this.base) ? path.slice(this.base.length).replace(/\/+$/, "") : "";
    if (rel === "contents") return { name: "library" };
    if (rel === "read") return { name: "reader", key: null };
    const m = /^read\/([a-z0-9-]+)$/.exec(rel);
    if (m) return { name: "reader", key: m[1]! };
    return { name: "home" };
  }
}
