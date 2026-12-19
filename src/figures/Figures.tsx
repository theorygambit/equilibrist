import type { ReactNode } from "react";
import type { FigureId } from "../book/types";

/**
 * The drawings. Same visual language as the Theory Gambit games and the Theory Gambit mark: hairline strokes with round
 * caps, circles for people, squares for places, a cross for a miss and a diamond for the stable outcome. One accent
 * colour, used only for the thing the page is about. Everything draws in currentColor so both themes work.
 */
const W = 400;
const H = 150;

function Svg({ label, children, h = H }: { label: string; children: ReactNode; h?: number }) {
  return (
    <svg className="fig" viewBox={`0 0 ${W} ${h}`} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/** A small caption inside a drawing. */
function T({ x, y, children, a = "middle", acc = false }: { x: number; y: number; children: ReactNode; a?: "start" | "middle" | "end"; acc?: boolean }) {
  return (
    <text x={x} y={y} textAnchor={a} className={`fig-t${acc ? " fig-acc" : ""}`}>
      {children}
    </text>
  );
}

/** The stable outcome. */
const Diamond = ({ x, y, r = 8 }: { x: number; y: number; r?: number }) => <path className="fig-acc fig-fill" d={`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`} />;
/** A miss. */
const Cross = ({ x, y, r = 6 }: { x: number; y: number; r?: number }) => <path d={`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`} />;
const Arrow = ({ d, acc = false, dash = false }: { d: string; acc?: boolean; dash?: boolean }) => <path className={`${acc ? "fig-acc " : ""}${dash ? "fig-dash" : ""}`} d={d} markerEnd={acc ? "url(#head-acc)" : "url(#head)"} />;
const Defs = () => (
  <defs>
    <marker id="head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M1 1.5L8 5L1 8.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </marker>
    <marker id="head-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M1 1.5L8 5L1 8.5" fill="none" stroke="var(--fig-accent)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </marker>
  </defs>
);

function Cafes() {
  return (
    <Svg label="Two friends, each choosing between the corner café and the station café">
      <Defs />
      <circle cx="56" cy="75" r="20" />
      <circle cx="344" cy="75" r="20" />
      <T x={56} y={110}>YOU</T>
      <T x={344} y={110}>YOUR FRIEND</T>
      <rect x="170" y="22" width="60" height="38" />
      <rect x="170" y="90" width="60" height="38" />
      <T x={200} y={45}>CORNER</T>
      <T x={200} y={113}>STATION</T>
      <path className="fig-dash" d="M78 68L168 42M78 82L168 108M322 68L232 42M322 82L232 108" />
      <Diamond x={200} y={11} r={5} />
      <Diamond x={200} y={139} r={5} />
    </Svg>
  );
}

function Tennis() {
  return (
    <Svg label="A tennis ball in flight: forward motion and gravity are kept, tiny changes in gravity are left out">
      <Defs />
      <path d="M20 128H380" />
      <path className="fig-dash" d="M40 122Q200 -30 360 122" />
      <circle className="fig-acc fig-fill" cx="200" cy="46" r="9" />
      <Arrow d="M200 62V100" acc />
      <Arrow d="M232 36L276 36" />
      <T x={206} y={112} a="start" acc>GRAVITY</T>
      <T x={284} y={40} a="start">MOTION</T>
      <T x={360} y={144} a="end">TINY CHANGES LEFT OUT</T>
    </Svg>
  );
}

function Maps() {
  return (
    <Svg label="Three trips, three maps: flat, round and detailed terrain">
      <Defs />
      <path d="M30 80H110" />
      <circle cx="30" cy="80" r="4" className="fig-fill" />
      <circle cx="110" cy="80" r="4" className="fig-fill" />
      <T x={70} y={118}>LOCALLY FLAT</T>
      <circle cx="200" cy="72" r="34" />
      <path className="fig-acc" d="M174 56Q200 92 226 56" />
      <circle cx="174" cy="56" r="4" className="fig-fill" />
      <circle cx="226" cy="56" r="4" className="fig-fill" />
      <T x={200} y={126}>EARTH IS ROUND</T>
      <path d="M290 100L330 40L346 66L360 48L384 100Z" />
      <path className="fig-acc fig-dash" d="M298 94L322 62L334 78L352 58" />
      <T x={337} y={122}>DETAILED TERRAIN</T>
    </Svg>
  );
}

function Message() {
  return (
    <Svg label="One friend texts the other before either leaves, so the order of moves matters">
      <Defs />
      <circle cx="56" cy="64" r="20" />
      <circle cx="344" cy="64" r="20" />
      <T x={56} y={100}>FIRST</T>
      <T x={344} y={100}>SECOND</T>
      <Arrow d="M80 56Q200 -4 320 56" acc />
      <rect x="182" y="14" width="36" height="24" className="fig-acc" />
      <path className="fig-acc" d="M182 14L200 29L218 14" />
      <T x={200} y={62} acc>TEXT</T>
      <path className="fig-dash" d="M56 118H344" />
      <T x={56} y={140} a="start">1 SEND</T>
      <T x={200} y={140}>2 READ</T>
      <T x={344} y={140} a="end">3 CHOOSE</T>
    </Svg>
  );
}

function Timeline() {
  const pts = [
    [70, "1920S", "BOREL, VON NEUMANN"],
    [200, "1944", "WITH MORGENSTERN"],
    [330, "1970S", "EVOLUTIONARY BIOLOGY"],
  ] as const;
  return (
    <Svg label="A timeline: the 1920s, 1944 and the 1970s">
      <path d="M30 70H370" />
      {pts.map(([x, y, s], i) => (
        <g key={y}>
          <circle cx={x} cy="70" r={i === 1 ? 9 : 6} className={i === 1 ? "fig-acc fig-fill" : "fig-fill"} />
          <T x={x} y={44} acc={i === 1}>{y}</T>
          <T x={x} y={104}>{s}</T>
        </g>
      ))}
    </Svg>
  );
}

function Menu() {
  return (
    <Svg label="Nested sets: the full list of options, the ones available today, and the best of those">
      <rect x="30" y="14" width="340" height="122" rx="14" className="fig-dash" />
      <rect x="110" y="38" width="240" height="78" rx="12" />
      <circle cx="270" cy="77" r="22" className="fig-acc" />
      <Diamond x={270} y={77} r={7} />
      <T x={44} y={80} a="start">FULL LIST</T>
      <T x={122} y={60} a="start">AVAILABLE TODAY</T>
      <T x={270} y={112} acc>BEST AVAILABLE</T>
      <T x={150} y={90}>TEA · SANDWICH</T>
      <T x={72} y={128} a="start">· FULL LUNCH</T>
    </Svg>
  );
}

function Ranking() {
  return (
    <Svg label="If A is preferred to B and B to C, then A is ranked ahead of C">
      <Defs />
      {[70, 200, 330].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="92" r="22" />
          <T x={x} y={97}>{"ABC"[i]}</T>
        </g>
      ))}
      <Arrow d="M94 92H174" />
      <Arrow d="M224 92H304" />
      <Arrow d="M82 68Q200 -10 318 68" acc dash />
      <T x={200} y={30} acc>SO A COMES BEFORE C</T>
      <T x={134} y={120}>PREFERRED</T>
      <T x={264} y={120}>PREFERRED</T>
    </Svg>
  );
}

function Scorecards() {
  const bar = (x: number, v: number, name: string, acc = false) => (
    <g key={`${x}`}>
      <rect x={x} y={110 - v * 8} width="22" height={Math.max(v * 8, 1.5)} className={`${acc ? "fig-acc " : ""}fig-fill`} />
      <T x={x + 11} y={128}>{name}</T>
    </g>
  );
  return (
    <Svg label="Two scorecards for the same ranking of Havana, Paris and Venice">
      <path d="M20 110H380" />
      {bar(60, 1, "H", true)}
      {bar(92, 0, "P")}
      {bar(124, 0, "V")}
      <T x={102} y={146}>SCORECARD A</T>
      {bar(240, 10, "H", true)}
      {bar(272, 1, "P")}
      {bar(304, 1, "V")}
      <T x={282} y={146}>SCORECARD B</T>
      <T x={366} y={30} a="end">SAME ORDER</T>
    </Svg>
  );
}

function Gap() {
  const x = (v: number) => 40 + (v / 101) * 320;
  const line = (y: number, vals: number[], title: string) => (
    <g>
      <path d={`M40 ${y}H360`} />
      {vals.map((v, i) => (
        <g key={i}>
          <circle cx={x(v)} cy={y} r="5" className={i === 2 ? "fig-acc fig-fill" : "fig-fill"} />
          <T x={x(v)} y={y + (i === 1 ? 20 : -12)}>{"ABC"[i]}</T>
        </g>
      ))}
      <T x={40} y={y - 26} a="start">{title}</T>
    </g>
  );
  return (
    <Svg label="The same ranking drawn on two number lines with very different gaps">
      {line(52, [0, 1, 100], "FIRST SCORECARD")}
      {line(114, [0, 100, 101], "SECOND SCORECARD")}
      <T x={360} y={144} a="end" acc>ORDER, NOT DISTANCE</T>
    </Svg>
  );
}

function Special() {
  return (
    <Svg label="A new special joins the menu but cannot lift the other regular dish above the usual">
      <Defs />
      <circle cx="90" cy="70" r="26" className="fig-acc" />
      <circle cx="210" cy="70" r="26" />
      <circle cx="330" cy="70" r="26" className="fig-dash" />
      <T x={90} y={74}>USUAL</T>
      <T x={210} y={74}>OTHER</T>
      <T x={330} y={74}>SPECIAL</T>
      <Arrow d="M118 70H180" />
      <Arrow d="M300 70Q270 20 130 44" dash />
      <Cross x={210} y={124} />
      <T x={210} y={144}>CANNOT BE BEST</T>
      <Diamond x={90} y={124} r={7} />
      <T x={90} y={144} acc>CAN BE BEST</T>
    </Svg>
  );
}

function Decoy() {
  return (
    <Svg label="A new option that nobody wants can still change which original option people pick">
      <Defs />
      <rect x="40" y="26" width="170" height="98" rx="14" />
      <circle cx="95" cy="75" r="14" />
      <circle cx="155" cy="75" r="14" />
      <T x={125} y={146}>THE ORIGINAL OPTIONS</T>
      <circle cx="320" cy="75" r="14" className="fig-dash" />
      <T x={320} y={112}>NOBODY ORDERS IT</T>
      <Arrow d="M300 66Q260 24 170 52" acc dash />
      <T x={250} y={26} acc>STILL CHANGES THE PICK</T>
    </Svg>
  );
}

function Models() {
  return (
    <Svg label="Three models: a strategic grid, an extensive tree and a coalition of three">
      <rect x="40" y="26" width="60" height="60" />
      <path d="M70 26V86M40 56H100" />
      <T x={70} y={112}>STRATEGIC</T>
      <circle cx="200" cy="30" r="5" className="fig-fill" />
      <path d="M200 35L168 70M200 35L232 70" />
      <circle cx="168" cy="73" r="4" className="fig-fill" />
      <circle cx="232" cy="73" r="4" className="fig-fill" />
      <path d="M168 77L152 96M168 77L184 96M232 77L216 96M232 77L248 96" />
      <T x={200} y={124}>EXTENSIVE</T>
      <circle cx="330" cy="34" r="12" />
      <circle cx="304" cy="76" r="12" />
      <circle cx="356" cy="76" r="12" />
      <path className="fig-acc" d="M330 46L310 66M330 46L350 66M316 76H344" />
      <T x={330} y={112}>COALITIONAL</T>
    </Svg>
  );
}

function Pairs() {
  const cells: [number, number, boolean][] = [[0, 0, true], [1, 0, false], [0, 1, false], [1, 1, true]];
  return (
    <Svg h={190} label="Four pairs of choices for two friends. Both at the same café is stable, a mismatch is not">
      <T x={206} y={22}>YOUR FRIEND</T>
      <T x={170} y={42}>CORNER</T>
      <T x={250} y={42}>STATION</T>
      <T x={92} y={80} a="end">CORNER</T>
      <T x={92} y={130} a="end">STATION</T>
      <T x={40} y={104} a="start">YOU</T>
      <rect x="130" y="52" width="160" height="110" />
      <path d="M210 52V162M130 107H290" />
      {cells.map(([c, r, stable]) => {
        const x = 170 + c * 80;
        const y = 80 + r * 55;
        return <g key={`${c}${r}`}>{stable ? <Diamond x={x} y={y} r={10} /> : <Cross x={x} y={y} r={7} />}</g>;
      })}
      <T x={330} y={84} a="start" acc>STABLE</T>
      <T x={330} y={134} a="start">NOT STABLE</T>
    </Svg>
  );
}

const MAP: Record<Exclude<FigureId, "decision">, () => ReactNode> = {
  cafes: Cafes, tennis: Tennis, maps: Maps, message: Message, timeline: Timeline, menu: Menu, ranking: Ranking,
  scorecards: Scorecards, gap: Gap, special: Special, decoy: Decoy, models: Models, pairs: Pairs,
};

/** The decision diagram is real HTML, so its words wrap and scale with the text size. */
function Decision() {
  const cell = (t: string, d: string) => (
    <div className="dg-cell">
      <strong>{t}</strong>
      <span>{d}</span>
    </div>
  );
  return (
    <div className="dg" role="group" aria-label="A decision has four parts: options, preferences, interaction and the model">
      <div className="dg-root">
        <span className="dg-diamond" aria-hidden="true" />
        THE CHOICE
      </div>
      <div className="dg-grid">
        {cell("Options", "What can each person actually choose?")}
        {cell("Preferences", "How does each person rank those options or outcomes?")}
        {cell("Interaction", "Does my best move change when the other person changes theirs?")}
        {cell("Model", "Which details change the answer? Which can I leave out?")}
      </div>
    </div>
  );
}

export function Figure({ id }: { id: FigureId }) {
  if (id === "decision") return <Decision />;
  const F = MAP[id];
  return <F />;
}
