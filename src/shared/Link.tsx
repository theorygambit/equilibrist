import type { ReactNode } from "react";
import { router } from "../services/library";

/** A link inside the site: a real address for the browser, a quiet route change for the app. */
export function Link({ to, className, children, motion }: { to: string; className?: string; children: ReactNode; motion?: string }) {
  return (
    <a
      className={className}
      href={router.href(to)}
      data-motion={motion}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        router.go(to);
      }}
    >
      {children}
    </a>
  );
}

/** A link to the main Theory Gambit site. */
export function Outbound({ href, className, children, motion }: { href: string; className?: string; children: ReactNode; motion?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" data-motion={motion}>
      {children}
    </a>
  );
}
