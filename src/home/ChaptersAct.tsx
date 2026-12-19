import { catalog } from "../services/library";
import { useStore } from "../core/useStore";
import { progress } from "../services/ProgressStore";
import { ChapterRing } from "../library/ChapterRing";
import { Reveal } from "../shared/Reveal";
import { Link } from "../shared/Link";
import { ArrowRightIcon } from "../shared/TgIcons";

/** Act three: the whole book as a ring, one arc per chapter. */
export function ChaptersAct() {
  const p = useStore(progress);
  const last = p.last && catalog.has(p.last) ? catalog.at(catalog.indexOf(p.last)) : null;
  const open = catalog.spans.filter((s) => s.kind === "chapter").length;
  const total = catalog.slots.length;
  return (
    <section className="act act-chapters" aria-labelledby="chap-h">
      <Reveal>
        <span className="eyebrow">The book</span>
        <h2 id="chap-h" className="display">
          {total} chapters, <em>one ring.</em>
        </h2>
        <p className="lede-s">{open} of {total} chapters are open, and the last arc is the conclusion. The dashed arcs are on their way. Tap an open arc to start there.</p>
      </Reveal>
      <ChapterRing currentId={last ? catalog.chapterIdOf(last) : null} />
      <div className="btnrow">
        <Link className="btn btn-solid" to={last ? `read/${last.key}` : "read/cover"}>
          <span>{last ? "Continue reading" : "Open the book"}</span>
          <ArrowRightIcon />
        </Link>
        <Link className="btn" to="contents">
          <span>Contents</span>
        </Link>
      </div>
    </section>
  );
}
