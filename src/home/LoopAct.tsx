import { THEORY_GAMBIT } from "../services/library";
import { Reveal } from "../shared/Reveal";
import { Outbound } from "../shared/Link";
import { ArrowRightIcon, PlayIcon } from "../shared/TgIcons";

const STEPS = [
  { n: "01", t: "Read", d: "A page sets up one idea with a small example and a single takeaway." },
  { n: "02", t: "Try", d: "Its game on Theory Gambit lets you make the choices and watch what follows." },
  { n: "03", t: "Check", d: "Come back to the page. It reads differently once you have lived the idea." },
];

const STARTERS = [
  { slug: "dominant-strategy", name: "Dominant Strategy", hook: "One move that wins, whatever anyone else does." },
  { slug: "prisoners-dilemma", name: "Prisoner's Dilemma", hook: "Two sensible people, and a result that is worse for both." },
  { slug: "matching-pennies", name: "Matching Pennies", hook: "A game where being predictable is the only way to lose." },
  { slug: "stag-hunt", name: "Stag Hunt", hook: "Trust pays more than safety, if the other player agrees." },
  { slug: "ultimatum", name: "Ultimatum", hook: "Offer a split. They can take it or burn it for both." },
];

/** Act two: how the book and the games fit together, and five games to start with. */
export function LoopAct() {
  return (
    <section className="act act-loop" aria-labelledby="loop-h">
      <Reveal>
        <span className="eyebrow">How it works</span>
        <h2 id="loop-h" className="display">
          Read a page. <em>Then play the idea.</em>
        </h2>
        <p className="lede-s">The book explains. The games make you feel why it is true. Each does half the job.</p>
      </Reveal>

      <ol className="loop-steps">
        {STEPS.map((s) => (
          <li key={s.n}>
            <b>{s.n}</b>
            <span>
              <strong>{s.t}</strong>
              <small>{s.d}</small>
            </span>
          </li>
        ))}
      </ol>

      <h3 className="title-s loop-sub">Five to start with</h3>
      <ul className="starters">
        {STARTERS.map((g) => (
          <li key={g.slug}>
            <Outbound className="starter" href={`${THEORY_GAMBIT}g/${g.slug}`} motion="play">
              <span className="starter__icon">
                <PlayIcon />
              </span>
              <span className="starter__text">
                <strong>{g.name}</strong>
                <small>{g.hook}</small>
              </span>
              <ArrowRightIcon />
            </Outbound>
          </li>
        ))}
      </ul>
    </section>
  );
}
