import { THEORY_GAMBIT_GAMES } from "../services/library";
import { Reveal, Words } from "../shared/Reveal";
import { Link, Outbound } from "../shared/Link";
import { ArrowRightIcon, PlayIcon } from "../shared/TgIcons";
import { Portrait } from "./Portrait";

export function Finale() {
  return (
    <section className="act act-finale" aria-labelledby="fin-h">
      <div className="finale-fig" aria-hidden="true">
        <Portrait seed={2} set="footer" every={9000} />
      </div>
      <Reveal>
        <h2 id="fin-h" className="display">
          Close the book. <em>Open a game.</em>
        </h2>
      </Reveal>
      <Words text="Reading gets you the idea. Playing gets you the instinct. Do one, then the other, and notice which one sticks." />
      <div className="btnrow">
        <Outbound className="btn btn-solid" href={THEORY_GAMBIT_GAMES} motion="play">
          <PlayIcon />
          <span>Play on Theory Gambit</span>
          <ArrowRightIcon />
        </Outbound>
        <Link className="btn" to="contents">
          <span>Contents</span>
        </Link>
      </div>
    </section>
  );
}
