import { catalog, THEORY_GAMBIT_GAMES } from "../services/library";
import { useStore } from "../core/useStore";
import { progress } from "../services/ProgressStore";
import { reading } from "../services/ReadingStore";
import { Link, Outbound } from "../shared/Link";
import { ArrowRightIcon, PlayIcon } from "../shared/TgIcons";
import { Hero } from "./Hero";

/** The opening page: the animated hero, then the two ways on. */
export function Cover() {
  const p = useStore(progress);
  const r = useStore(reading);
  const resume = p.last && catalog.has(p.last) ? catalog.indexOf(p.last) : -1;
  const done = Object.keys(r.seen).filter((k) => catalog.has(k)).length;
  const here = resume >= 0 ? catalog.at(resume) : null;
  const span = resume >= 0 ? catalog.spanAt(resume) : null;

  return (
    <header className="cover">
      <Hero />
      <div className="cover-body">
        <span className="eyebrow">A visual reading companion</span>
        <p className="lede">Opening Moves is game theory one clear page at a time, after Martin J. Osborne. When an idea clicks, carry it over to Theory Gambit and play it.</p>
        <div className="btnrow">
          <Link className="btn btn-solid" to={here ? `read/${here.key}` : "read/cover"} motion="read">
            <span>{here ? "Continue reading" : "Start reading"}</span>
            <ArrowRightIcon />
          </Link>
          <Outbound className="btn" href={THEORY_GAMBIT_GAMES} motion="play">
            <PlayIcon />
            <span>Play the games</span>
          </Outbound>
        </div>
        {here && span && (
          <p className="cover-sub muted">
            {span.name}, page {here.page}. {done} of {catalog.total} pages read.
          </p>
        )}
      </div>
    </header>
  );
}
