import type { ReactNode } from "react";
import type { FigureId, IdeasId } from "../book/types";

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


function Sum() {
  const v = [4, 7, 10, 13];
  return (
    <Svg label="Four terms 4, 7, 10 and 13. The sum from the second to the fourth is 30">
      <Defs />
      {v.map((n, i) => (
        <g key={n}>
          <circle cx={70 + i * 86} cy="60" r="20" className={i > 0 ? "fig-acc" : ""} />
          <T x={70 + i * 86} y={64}>{n}</T>
          <T x={70 + i * 86} y={102}>{`i = ${i + 1}`}</T>
        </g>
      ))}
      <path className="fig-acc" d="M142 28V20H340V28" />
      <T x={241} y={14} acc>I FROM 2 THROUGH 4</T>
      <T x={241} y={138} acc>7 + 10 + 13 = 30</T>
    </Svg>
  );
}

function Partition() {
  const dot = (x: number, y: number, s: string, bad = false) => (
    <g key={`${x}${y}`}>
      <circle cx={x} cy={y} r="13" className={bad ? "fig-dash" : ""} />
      <T x={x} y={y + 3}>{s}</T>
    </g>
  );
  return (
    <Svg label="Left: players A and B in one group, C and D in another, a partition. Right: B appears twice and D is missing, not a partition">
      <rect x="20" y="30" width="86" height="56" rx="14" className="fig-acc" />
      <rect x="116" y="30" width="86" height="56" rx="14" className="fig-acc" />
      {dot(48, 58, "A")}{dot(78, 58, "B")}{dot(144, 58, "C")}{dot(174, 58, "D")}
      <Diamond x={111} y={108} r={7} />
      <T x={111} y={130} acc>PARTITION</T>
      <rect x="226" y="30" width="86" height="56" rx="14" />
      <rect x="276" y="44" width="86" height="56" rx="14" />
      {dot(254, 58, "A")}{dot(284, 58, "B")}{dot(334, 72, "C")}
      <circle cx="364" cy="22" r="11" className="fig-dash" />
      <T x={364} y={25}>D</T>
      <Cross x={294} y={120} r={7} />
      <T x={294} y={142}>NOT A PARTITION</T>
    </Svg>
  );
}

function Interval() {
  const line = (y: number, closed: boolean, title: string) => (
    <g>
      <path d={`M60 ${y}H340`} />
      <circle cx="60" cy={y} r="6" className={closed ? "fig-acc fig-fill" : "fig-acc"} style={closed ? undefined : { fill: "var(--bg)" }} />
      <circle cx="340" cy={y} r="6" className={closed ? "fig-acc fig-fill" : "fig-acc"} style={closed ? undefined : { fill: "var(--bg)" }} />
      <path className="fig-acc" d={`M66 ${y}H334`} style={{ strokeWidth: 3 }} />
      <T x={60} y={y + 22}>0</T>
      <T x={340} y={y + 22}>1</T>
      <T x={200} y={y - 14}>{title}</T>
    </g>
  );
  return (
    <Svg label="Two number lines from 0 to 1. The first includes both endpoints, the second leaves them out">
      {line(48, true, "0 ≤ p ≤ 1 INCLUDES 0 AND 1")}
      {line(116, false, "0 < p < 1 LEAVES THEM OUT")}
    </Svg>
  );
}

function Curves() {
  const x = (v: number) => 40 + v * 32;
  const y = (v: number) => 128 - v * 4.4;
  const pts = (f: (v: number) => number) => Array.from({ length: 41 }, (_, i) => `${i ? "L" : "M"}${x(i / 4).toFixed(1)} ${y(f(i / 4)).toFixed(1)}`).join("");
  return (
    <Svg label="A straight line 2x plus 3 that keeps rising and a curve x times 10 minus x that peaks at x equals 5">
      <path d="M40 128H360M40 128V14" />
      <path className="fig-dash" d={pts((v) => 2 * v + 3)} />
      <path d={pts((v) => v * (10 - v))} className="fig-acc" />
      <Diamond x={x(5)} y={y(25)} r={7} />
      <T x={x(5)} y={y(25) - 12} acc>HIGHEST AT x = 5</T>
      <T x={x(10) - 4} y={y(23) - 8} a="end">2x + 3</T>
      <T x={x(0.4)} y={y(23)} a="start" acc>x(10 – x)</T>
      <T x={40} y={144} a="start">0</T>
      <T x={360} y={144} a="end">10</T>
    </Svg>
  );
}

function Ties() {
  const bar = (x: number, v: number, name: string, best: boolean) => (
    <g key={x}>
      <rect x={x} y={104 - v * 14} width="28" height={v * 14} className={`${best ? "fig-acc " : ""}fig-fill`} />
      <T x={x + 14} y={122}>{name}</T>
      {best && <Diamond x={x + 14} y={104 - v * 14 - 12} r={6} />}
    </g>
  );
  return (
    <Svg label="Left: actions A and B tie, so the best response is both. Right: A beats B, so the best response is A alone">
      <path d="M30 104H190M214 104H374" />
      {bar(60, 4, "A", true)}{bar(116, 4, "B", true)}
      <T x={110} y={142}>TIE: {"{A, B}"}</T>
      {bar(244, 4, "A", true)}{bar(300, 2, "B", false)}
      <T x={294} y={142}>ONE BEST: {"{A}"}</T>
    </Svg>
  );
}

function Deviate() {
  const c = (x: number, y: number, s: string, acc = false) => (
    <g key={`${x}${y}`}>
      <circle cx={x} cy={y} r="19" className={acc ? "fig-acc" : ""} />
      <T x={x} y={y + 3}>{s}</T>
    </g>
  );
  return (
    <Svg label="The profile T, L, M becomes T, R, M when only player 2 changes from L to R">
      <Defs />
      {c(90, 38, "T")}{c(200, 38, "L")}{c(310, 38, "M")}
      {c(90, 112, "T")}{c(200, 112, "R", true)}{c(310, 112, "M")}
      <T x={36} y={42} a="end">BEFORE</T>
      <T x={36} y={116} a="end">AFTER</T>
      <Arrow d="M200 62V86" acc />
      <path className="fig-dash" d="M90 60V90M310 60V90" />
      <T x={90} y={14}>PLAYER 1</T>
      <T x={200} y={14} acc>PLAYER 2</T>
      <T x={310} y={14}>PLAYER 3</T>
    </Svg>
  );
}

function DiscountSum() {
  const h = [10, 5, 2.5, 1.25, 0.6];
  return (
    <Svg label="Payoffs of 10, 5 and 2.5 shrinking by half each round, continuing without end, with a total of 20">
      <path d="M30 118H370" />
      {h.map((v, i) => (
        <rect key={i} x={50 + i * 56} y={118 - v * 9.2} width="32" height={v * 9.2} className={`${i < 3 ? "fig-acc " : ""}fig-fill`} style={i > 2 ? { opacity: 0.45 } : undefined} />
      ))}
      <T x={66} y={134}>10</T>
      <T x={122} y={134}>5</T>
      <T x={178} y={134}>2.5</T>
      <T x={332} y={104}>...</T>
      <T x={370} y={32} a="end" acc>ALL ROUNDS = 20</T>
      <T x={370} y={50} a="end">FIRST THREE = 17.5</T>
    </Svg>
  );
}

function Dice() {
  return (
    <Svg label="Left: a bar of six equal parts with two shaded, one third. Right: a six by six grid with one cell shaded, one thirty-sixth">
      <rect x="24" y="52" width="150" height="26" />
      {[1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${24 + k * 25} 52V78`} />)}
      <rect x="99" y="52" width="50" height="26" className="fig-acc fig-fill" style={{ opacity: 0.55 }} />
      <T x={99} y={44}>3 OR 4</T>
      <T x={99} y={104}>ADD: 1/6 + 1/6 = 1/3</T>
      <rect x="236" y="20" width="108" height="108" />
      {[1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${236 + k * 18} 20V128M236 ${20 + k * 18}H344`} />)}
      <rect x="290" y="56" width="18" height="18" className="fig-acc fig-fill" />
      <T x={290} y={144}>MULTIPLY: 1/36</T>
    </Svg>
  );
}

function Lottery() {
  const x = (v: number) => 40 + v * 26;
  const pts: [number, number][] = [[4, 1 / 2], [6, 1 / 6], [12, 1 / 3]];
  return (
    <Svg label="Payoffs 4, 6 and 12 drawn as circles sized by their chance, with the expected value 7 marked">
      <path d="M40 84H360" />
      {[0, 4, 6, 7, 12].map((v) => <path key={v} d={`M${x(v)} 80V88`} />)}
      {pts.map(([v, p]) => (
        <g key={v}>
          <circle cx={x(v)} cy="84" r={8 + p * 26} />
          <T x={x(v)} y={134}>{v}</T>
        </g>
      ))}
      <Diamond x={x(7)} y={84} r={9} />
      <T x={x(7)} y={32} acc>EXPECTED VALUE 7</T>
      <path className="fig-acc fig-dash" d={`M${x(7)} 38V70`} />
      <T x={360} y={110} a="end">SIZE = CHANCE</T>
    </Svg>
  );
}

function Cdf() {
  const x = (k: number) => 50 + k * 50;
  const y = (v: number) => 120 - v * 100;
  let d = `M${x(0)} ${y(0)}`;
  for (let k = 1; k <= 6; k++) d += `H${x(k)}V${y(k / 6)}`;
  return (
    <Svg label="The cumulative distribution of a fair die, a staircase. The step at 3 is the chance of exactly 3">
      <path d="M50 120H360M50 120V16" />
      <path d={d} />
      <rect x={x(3) - 2} y={y(3 / 6)} width="4" height={y(2 / 6) - y(3 / 6)} className="fig-acc fig-fill" />
      <path className="fig-acc fig-dash" d={`M${x(3)} ${y(3 / 6)}H${x(0)}`} />
      <T x={x(0) - 8} y={y(3 / 6) + 3} a="end" acc>3/6</T>
      <T x={x(3) + 12} y={y(2.5 / 6) + 3} a="start" acc>EXACTLY 3 = 1/6</T>
      {[1, 2, 3, 4, 5, 6].map((k) => <T key={k} x={x(k)} y={136}>{k}</T>)}
    </Svg>
  );
}

function Bayes() {
  const dots = Array.from({ length: 100 }, (_, i) => i);
  const carrier = (i: number) => i < 10;
  const positive = (i: number) => (carrier(i) ? i < 9 : i - 10 < 18);
  return (
    <Svg h={150} label="One hundred people as dots. Ten carry the gene, nine of them test positive. Of the ninety others, eighteen test positive">
      {dots.map((i) => {
        const cx = 34 + (i % 20) * 14;
        const cy = 22 + Math.floor(i / 20) * 14;
        return <circle key={i} cx={cx} cy={cy} r="4.4" className={`${carrier(i) ? "fig-acc " : ""}${positive(i) ? "fig-fill" : ""}`} />;
      })}
      <T x={34} y={108} a="start" acc>10 CARRY THE GENE, 9 TEST POSITIVE</T>
      <T x={34} y={126} a="start">90 DO NOT, 18 TEST POSITIVE</T>
      <T x={366} y={144} a="end">9 OF 27 POSITIVES CARRY IT</T>
    </Svg>
  );
}

function Proof() {
  return (
    <Svg label="Positive numbers sit inside the nonnegative numbers. Zero is nonnegative but not positive, so the reverse claim fails">
      <ellipse cx="200" cy="66" rx="172" ry="56" />
      <ellipse cx="268" cy="66" rx="92" ry="38" className="fig-acc" />
      <T x={104} y={44}>NONNEGATIVE</T>
      <T x={268} y={70} acc>POSITIVE</T>
      <circle cx="104" cy="74" r="5" className="fig-fill" />
      <T x={104} y={96}>0</T>
      <T x={200} y={142}>POSITIVE FITS INSIDE NONNEGATIVE. THE REVERSE FAILS AT 0.</T>
    </Svg>
  );
}

function Decision({ root, label, cells }: DecisionData) {
  return (
    <div className="dg" role="group" aria-label={label}>
      <div className="dg-root">
        <span className="dg-diamond" aria-hidden="true" />
        {root}
      </div>
      <div className="dg-grid">
        {cells.map(([t, d]) => (
          <div className="dg-cell" key={t}>
            <strong>{t}</strong>
            <span>{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface DecisionData {
  root: string;
  label: string;
  cells: [string, string][];
}
const DECISIONS = {
  decision: {
    root: "THE CHOICE",
    label: "A decision has four parts: options, preferences, interaction and the model",
    cells: [
      ["Options", "What can each person actually choose?"],
      ["Preferences", "How does each person rank those options or outcomes?"],
      ["Interaction", "Does my best move change when the other person changes theirs?"],
      ["Model", "Which details change the answer? Which can I leave out?"],
    ],
  },
  putEvo: {
    root: "THE GAME",
    label: "Four questions for an evolutionary game: residents, ties, matching and stability",
    cells: [
      ["Residents", "What happens when the rare type meets the common one?"],
      ["Ties", "If those payoffs tie, who benefits when mutants are the opponent?"],
      ["Matching", "Do roles, kinship, or the population mix change who meets whom?"],
      ["Stability", "After a small shift, do payoffs pull the population back?"],
    ],
  },
  putFuture: {
    root: "THE GAME",
    label: "Four questions for a repeated game: the future, the temptation, the response and the floor",
    cells: [
      ["The future", "How much do both players care about later rounds?"],
      ["The temptation", "How much can one player gain by departing from the plan today?"],
      ["The response", "What would both players actually do after a deviation?"],
      ["The floor", "Can each secure a better payoff by choosing D every round?"],
    ],
  },
  putRepeat: {
    root: "REPETITION",
    label: "Four questions about the same future: floor, feasibility, patience and credibility",
    cells: [
      ["Floor", "What can each player get by best-responding?"],
      ["Feasibility", "Could a sequence of stage outcomes produce the target?"],
      ["Patience", "Can a future loss outweigh the gain from a deviation?"],
      ["Credibility", "Will players enforce the response when it is their turn?"],
    ],
  },
  notation: {
    root: "WHAT DOES IT TELL US?",
    label: "Four questions to ask of notation: sets and profiles, functions and sums, probability, and proofs",
    cells: [
      ["Sets and profiles", "What can each person do, and what did each one choose?"],
      ["Functions and sums", "How does the outcome change when an input or sequence changes?"],
      ["Probability", "What are we averaging? Which evidence conditions the answer?"],
      ["Proofs", "What do we assume, and exactly which direction are we proving?"],
    ],
  },
} satisfies Record<string, DecisionData>;
type DecisionId = keyof typeof DECISIONS;

const Half = ({ x, y, r = 9 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle className="fig-acc" cx={x} cy={y} r={r} />
    <path className="fig-acc fig-fill" d={`M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z`} />
  </g>
);
/** One round: open for C, filled for D. */
const Sq = ({ x, y, s = 20, d = false, acc = false }: { x: number; y: number; s?: number; d?: boolean; acc?: boolean }) => (
  <rect className={`${acc ? "fig-acc " : ""}${d ? "fig-fill" : ""}`.trim()} x={x - s / 2} y={y - s / 2} width={s} height={s} />
);

/* Chapter 11: Evolutionary Equilibrium */

function Mutants() {
  const crowd = Array.from({ length: 15 }, (_, i) => ({ x: 150 + (i % 5) * 26, y: 44 + Math.floor(i / 5) * 26 }));
  return (
    <Svg label="A rare mutant almost always meets a resident and only rarely meets another mutant">
      <Defs />
      <circle className="fig-acc" cx="52" cy="70" r="20" />
      <T x={52} y={106} acc>MUTANT</T>
      {crowd.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r="8" />
      ))}
      <T x={202} y={124}>RESIDENTS</T>
      <Arrow d="M76 70L132 70" />
      <circle className="fig-acc fig-fill" cx="360" cy="70" r="8" />
      <T x={360} y={96} acc>RARELY</T>
      <Arrow d="M62 48Q200 -16 346 58" acc dash />
    </Svg>
  );
}

function Starts() {
  const panel = (cx: number, mostly: "open" | "filled") => {
    const cells = Array.from({ length: 9 }, (_, i) => ({ x: cx - 26 + (i % 3) * 26, y: 28 + Math.floor(i / 3) * 26 }));
    return (
      <g>
        {cells.map((c, i) => {
          const odd = i === 4;
          const filled = mostly === "filled" ? !odd : odd;
          return <circle key={i} className={`${odd ? "fig-acc " : ""}${filled ? "fig-fill" : ""}`.trim()} cx={c.x} cy={c.y} r="9" />;
        })}
        <T x={cx} y={112}>{mostly === "open" ? "MOSTLY X" : "MOSTLY Y"}</T>
        <Diamond x={cx - 30} y={128} r={6} />
        <T x={cx - 18} y={131} a="start" acc>STABLE</T>
      </g>
    );
  };
  return (
    <Svg label="Two starting populations, mostly X and mostly Y. A rare newcomer fails in both">
      {panel(100, "open")}
      {panel(300, "filled")}
      <path className="fig-dash" d="M200 20V124" />
      <T x={200} y={146}>OPEN = X · FILLED = Y</T>
    </Svg>
  );
}

function PureTest() {
  const row = (y: number, label: string, strict: boolean) => (
    <g>
      <T x={20} y={y + 3} a="start">{label}</T>
      <circle cx="226" cy={y} r="14" />
      <T x={226} y={y + 3}>R</T>
      <path d={strict ? `M258 ${y - 7}L272 ${y}L258 ${y + 7}` : `M258 ${y - 9}L272 ${y - 2}L258 ${y + 5}M258 ${y + 10}H272`} />
      <circle className="fig-acc" cx="304" cy={y} r="14" />
      <T x={304} y={y + 3} acc>M</T>
    </g>
  );
  return (
    <Svg label="Two steps: the resident does at least as well against residents, and strictly better against mutants if tied">
      {row(44, "AGAINST RESIDENTS", false)}
      {row(106, "IF TIED, AGAINST MUTANTS", true)}
      <path d="M330 44H350V106H330" />
      <Diamond x={350} y={75} r={8} />
      <T x={350} y={98} acc>HOLDS</T>
    </Svg>
  );
}

function HawkDove() {
  return (
    <Svg label="A number line for injury cost c against the resource value v. Aggression holds when c is at most v and fails when c is above v">
      <Defs />
      <Arrow d="M36 84H364" />
      <path className="fig-acc" d="M200 72V96" />
      <T x={200} y={114} acc>c = v</T>
      <Diamond x={118} y={60} r={8} />
      <T x={118} y={36}>AGGRESSION STABLE</T>
      <Cross x={282} y={60} r={7} />
      <T x={282} y={36}>PASSIVE INVADES</T>
      <T x={36} y={134} a="start">LOW INJURY COST</T>
      <T x={364} y={134} a="end">HIGH INJURY COST</T>
    </Svg>
  );
}

function MixedMutant() {
  return (
    <Svg label="A mutant that plays half Y and half Z earns 1.5 against its own type while X earns only 1, so it invades X">
      <Defs />
      <circle cx="64" cy="66" r="22" />
      <Cross x={64} y={66} r={8} />
      <T x={64} y={112}>X EARNS 1</T>
      <circle className="fig-acc" cx="274" cy="66" r="28" />
      <path className="fig-acc fig-fill" d="M274 38A28 28 0 0 1 274 94Z" />
      <T x={274} y={118} acc>HALF Y, HALF Z</T>
      <T x={274} y={134}>EARNS 1.5 VS ITSELF</T>
      <Arrow d="M240 66H100" acc />
      <T x={170} y={54} acc>INVADES</T>
    </Svg>
  );
}

function SameRate() {
  const mixed = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 276 + (i % 3) * 30, y: 48 + Math.floor(i / 3) * 30, d: i < 3 }));
  return (
    <Svg label="One animal that mixes half and half, and a population of two fixed types, give the same aggregate rate">
      <circle className="fig-acc" cx="80" cy="64" r="24" />
      <path className="fig-acc fig-fill" d="M80 40A24 24 0 0 1 80 88Z" />
      <T x={80} y={110}>EACH ONE MIXES</T>
      <path d="M176 58H204M176 70H204" />
      {mixed.map((c, i) => (
        <circle key={i} className={`fig-acc ${c.d ? "fig-fill" : ""}`.trim()} cx={c.x} cy={c.y} r="10" />
      ))}
      <T x={306} y={110}>TWO PERSISTENT TYPES</T>
      <T x={200} y={142} acc>SAME AGGREGATE RATE</T>
    </Svg>
  );
}

function Roles() {
  const panel = (x0: number, title: string, ownerAttacks: boolean) => (
    <g>
      <T x={x0 + 90} y={22}>{title}</T>
      <rect x={x0 + 10} y="38" width="60" height="50" />
      <circle cx={x0 + 40} cy="63" r="9" />
      <circle cx={x0 + 150} cy="63" r="9" />
      {ownerAttacks ? <Arrow d={`M${x0 + 52} 63H${x0 + 134}`} acc /> : <Arrow d={`M${x0 + 134} 63H${x0 + 56}`} acc />}
      <T x={x0 + 40} y={106}>OWNER</T>
      <T x={x0 + 150} y={106}>INTRUDER</T>
      <Diamond x={x0 + 66} y={130} r={6} />
      <T x={x0 + 80} y={133} a="start" acc>STABLE</T>
    </g>
  );
  return (
    <Svg label="Two conventions: the owner attacks and the intruder yields, or the intruder attacks and the owner yields">
      <Defs />
      {panel(10, "AP: OWNER ATTACKS", true)}
      {panel(210, "PA: INTRUDER ATTACKS", false)}
      <path className="fig-dash" d="M200 20V140" />
    </Svg>
  );
}

function Siblings() {
  return (
    <Svg label="An unrelated mutant meets residents, but clonal siblings meet each other">
      <Defs />
      <T x={100} y={16}>UNRELATED</T>
      <circle className="fig-acc" cx="48" cy="80" r="14" />
      <Arrow d="M66 80H122" />
      {[50, 80, 110].map((y) => (
        <circle key={y} cx="140" cy={y} r="9" />
      ))}
      <T x={100} y={134}>MEETS RESIDENTS</T>
      <path className="fig-dash" d="M200 20V140" />
      <T x={300} y={16}>CLONAL SIBLINGS</T>
      <circle className="fig-acc fig-fill" cx="300" cy="40" r="6" />
      <path className="fig-acc" d="M297 45L268 68M303 45L332 68" />
      <circle className="fig-acc" cx="262" cy="84" r="14" />
      <circle className="fig-acc" cx="338" cy="84" r="14" />
      <Arrow d="M282 84H318" acc />
      <T x={300} y={134}>MEET EACH OTHER</T>
    </Svg>
  );
}

function Genes() {
  return (
    <Svg label="A dominant mutation shows in half the offspring, a recessive one in one quarter of the offspring of two carriers">
      <T x={90} y={14}>DOMINANT</T>
      <Half x={62} y={34} />
      <circle cx="118" cy="34" r="9" />
      <path d="M71 34H109M90 34V50M90 50L66 74M90 50L114 74" />
      <Half x={66} y={86} />
      <circle cx="114" cy="86" r="9" />
      <T x={90} y={124}>1 IN 2 CARRY</T>
      <path className="fig-dash" d="M200 10V130" />
      <T x={300} y={14}>RECESSIVE</T>
      <Half x={272} y={34} />
      <Half x={328} y={34} />
      <path d="M281 34H319M300 34V50M300 50L240 74M300 50L280 74M300 50L320 74M300 50L360 74" />
      <circle className="fig-acc fig-fill" cx="240" cy="86" r="9" />
      <Half x={280} y={86} />
      <Half x={320} y={86} />
      <circle cx="360" cy="86" r="9" />
      <T x={300} y={124}>1 IN 4 HAS TWO COPIES</T>
      <T x={200} y={146} a="middle">HALF FILLED = ONE COPY</T>
    </Svg>
  );
}

function Kinship() {
  const base = 100;
  const u = 12;
  const bar = (x: number, v: number, win: boolean, name: string) => (
    <g>
      <rect className={win ? "fig-acc fig-fill" : ""} x={x} y={base - v * u} width="26" height={v * u} />
      <T x={x + 13} y={base + 14}>{name}</T>
      {win ? <Diamond x={x + 13} y={base - v * u - 20} r={6} /> : <Cross x={x + 13} y={base - v * u - 20} r={5} />}
    </g>
  );
  return (
    <Svg label="Two sibling games. When mutual cooperation pays 5 cooperating is stable; when it pays 3 defecting is stable">
      <path d={`M20 ${base}H380`} />
      <path className="fig-dash" d={`M20 ${base - 4 * u}H380`} />
      <T x={380} y={base - 4 * u - 6} a="end">D AGAINST C</T>
      <T x={380} y={base - 4 * u + 14} a="end">= 4</T>
      {bar(70, 5, true, "C")}
      {bar(110, 4, false, "D")}
      <T x={118} y={136}>MUTUAL C = 5</T>
      {bar(236, 3, false, "C")}
      {bar(276, 4, true, "D")}
      <T x={284} y={136}>MUTUAL C = 3</T>
    </Svg>
  );
}

function Wasps() {
  return (
    <Svg label="Digging takes a long time, invading takes less but can lose the contest">
      <T x={20} y={55} a="start">DIG</T>
      <path d="M70 52H318" />
      <circle className="fig-acc fig-fill" cx="332" cy="52" r="6" />
      <T x={194} y={38}>Tdig</T>
      <T x={20} y={111} a="start">INVADE</T>
      <path d="M70 108H150" />
      <circle className="fig-acc fig-fill" cx="162" cy="108" r="6" />
      <path className="fig-dash" d="M176 108H210" />
      <Cross x={224} y={108} r={6} />
      <T x={110} y={94}>Tinv</T>
      <T x={224} y={132}>LOSES WITH π</T>
      <T x={332} y={72} a="end" acc>EGG</T>
    </Svg>
  );
}

function Push() {
  return (
    <Svg label="A balance on a hilltop. A few more diggers push the share farther away instead of pulling it back">
      <Defs />
      <path d="M30 128H370" />
      <path d="M40 128Q200 -18 360 128" />
      <circle className="fig-acc fig-fill" cx="200" cy="46" r="8" />
      <Arrow d="M184 42L142 54" acc />
      <Arrow d="M216 42L258 54" acc />
      <Cross x={200} y={92} r={6} />
      <T x={200} y={112}>UNSTABLE BALANCE</T>
      <T x={30} y={146} a="start">FEWER DIGGERS</T>
      <T x={370} y={146} a="end">MORE DIGGERS</T>
    </Svg>
  );
}

/* Chapter 12: Repeated games, The Prisoner's Dilemma */

function OneRound() {
  return (
    <Svg h={190} label="One round of the Prisoner's Dilemma. D,D is stable, yet both prefer C,C">
      <Defs />
      <T x={210} y={20}>OTHER</T>
      <T x={170} y={40}>C</T>
      <T x={250} y={40}>D</T>
      <T x={118} y={84} a="end">C</T>
      <T x={118} y={138} a="end">D</T>
      <T x={56} y={110} a="start">YOU</T>
      <rect x="130" y="50" width="160" height="110" />
      <path d="M210 50V160M130 105H290" />
      <Diamond x={250} y={133} r={10} />
      <Arrow d="M238 120L184 92" acc dash />
      <T x={310} y={72} a="start" acc>BOTH PREFER</T>
      <T x={310} y={86} a="start" acc>C,C</T>
      <T x={310} y={136} a="start">D,D IS STABLE</T>
    </Svg>
  );
}

function Discount() {
  const base = 112;
  const bars = [
    { x: 70, v: 1, name: "NOW", n: "1" },
    { x: 180, v: 0.8, name: "NEXT ROUND", n: "0.8" },
    { x: 290, v: 0.64, name: "TWO LATER", n: "0.64" },
  ];
  return (
    <Svg label="The weight of a payoff shrinks by the factor delta each round: 1, 0.8, 0.64">
      <Defs />
      <path d={`M30 ${base}H370`} />
      {bars.map((b, i) => (
        <g key={b.x}>
          <rect className={i === 0 ? "fig-fill" : "fig-acc"} x={b.x} y={base - b.v * 80} width="40" height={b.v * 80} />
          <T x={b.x + 20} y={base - b.v * 80 - 8}>{b.n}</T>
          <T x={b.x + 20} y={base + 16}>{b.name}</T>
        </g>
      ))}
      <Arrow d="M116 40H172" acc />
      <T x={144} y={32} acc>× δ</T>
      <Arrow d="M226 40H282" acc />
      <T x={254} y={32} acc>× δ</T>
    </Svg>
  );
}

function Patience() {
  const x = (i: number) => 74 + i * 56;
  const y = (v: number) => 120 - v * 30;
  const stay: [number, number][] = [0, 1, 2, 3, 4, 5].map((i) => [x(i), y(2)]);
  const dev: [number, number][] = [[x(0), y(3)], ...[1, 2, 3, 4, 5].map((i): [number, number] => [x(i), y(1)])];
  const line = (pts: [number, number][]) => pts.map(([px, py], i) => `${i ? "L" : "M"}${px} ${py}`).join("");
  return (
    <Svg label="Two payoff streams: staying with C pays 2 every round, defecting pays 3 once and then 1 every round">
      <path d="M50 124H372M50 20V124" />
      {[1, 2, 3].map((v) => (
        <T key={v} x={40} y={y(v) + 3} a="end">{v}</T>
      ))}
      <path d={line(stay)} />
      {stay.map(([px, py]) => (
        <circle key={px} className="fig-fill" cx={px} cy={py} r="3.5" />
      ))}
      <path className="fig-acc" d={line(dev)} />
      {dev.map(([px, py]) => (
        <circle key={px} className="fig-acc fig-fill" cx={px} cy={py} r="3.5" />
      ))}
      <T x={x(2)} y={y(2) - 10} a="start">STAY WITH C</T>
      <T x={x(2)} y={y(1) + 16} a="start" acc>DEFECT, THEN BEST RESPOND</T>
      <T x={372} y={142} a="end">ROUND</T>
    </Svg>
  );
}

function Punish() {
  const xs = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => 40 + i * 46);
  const mark = ["c", "c", "dev", "d", "d", "c", "c", "c"];
  return (
    <Svg label="A deviation, then k rounds of D as punishment, then a return to C">
      <Defs />
      {xs.map((px, i) => (
        <Sq key={px} x={px} y={56} s={24} d={mark[i] !== "c"} acc={mark[i] === "dev"} />
      ))}
      <T x={xs[2]!} y={30} acc>DEVIATES</T>
      <Arrow d={`M${xs[2]!} 36V40`} acc />
      <path d={`M${xs[3]! - 12} 82H${xs[4]! + 12}`} />
      <T x={(xs[3]! + xs[4]!) / 2} y={96}>k ROUNDS OF D</T>
      <path d={`M${xs[5]! - 12} 82H${xs[7]! + 12}`} />
      <T x={xs[6]!} y={96}>BACK TO C</T>
      <T x={200} y={140}>FILLED = D · OPEN = C</T>
    </Svg>
  );
}

function Copy() {
  const xs = [130, 180, 230, 280, 330];
  const theirs = [false, true, true, false, false];
  const yours = [false, false, true, true, false];
  return (
    <Svg label="Tit-for-tat starts with C, then each move copies the other player's previous move">
      <Defs />
      <T x={20} y={39} a="start">THEIR MOVE</T>
      <T x={20} y={99} a="start">YOUR MOVE</T>
      {xs.map((px, i) => (
        <g key={px}>
          <Sq x={px} y={36} d={theirs[i]} />
          <Sq x={px} y={96} d={yours[i]} acc={i === 0} />
        </g>
      ))}
      {xs.slice(0, -1).map((px) => (
        <Arrow key={px} d={`M${px + 6} 50L${px + 44} 82`} />
      ))}
      <T x={xs[0]!} y={126} acc>STARTS WITH C</T>
      <T x={330} y={146} a="end">FILLED = D · OPEN = C</T>
    </Svg>
  );
}

/** The four corners of the stage payoffs, drawn as payoff for player 1 across and payoff for player 2 up. */
const CX = (v: number) => 110 + v * 40;
const CY = (v: number) => 150 - v * 40;
function Corners() {
  return (
    <Svg h={170} label="The four stage outcomes as corners of a shape. Averages of them fill the shape">
      <Defs />
      <Arrow d="M110 150H262" />
      <Arrow d="M110 150V12" />
      <T x={266} y={154} a="start">PLAYER 1</T>
      <T x={116} y={12} a="start">PLAYER 2</T>
      <path className="fig-acc" d={`M${CX(0)} ${CY(3)}L${CX(2)} ${CY(2)}L${CX(3)} ${CY(0)}L${CX(1)} ${CY(1)}Z`} />
      {[[0, 3], [2, 2], [3, 0], [1, 1]].map(([a, b]) => (
        <circle key={`${a}${b}`} className="fig-fill" cx={CX(a!)} cy={CY(b!)} r="4" />
      ))}
      <T x={CX(0) - 8} y={CY(3) + 3} a="end">C,D</T>
      <T x={CX(2) + 10} y={CY(2) + 3} a="start">C,C</T>
      <T x={CX(3) + 6} y={CY(0) - 10} a="start">D,C</T>
      <T x={CX(1)} y={CY(1) + 18}>D,D</T>
      <T x={296} y={70} a="start">ANY MIX OF</T>
      <T x={296} y={84} a="start">THE FOUR</T>
      <T x={296} y={98} a="start">CORNERS</T>
    </Svg>
  );
}

function Floor() {
  const a = [CX(1), CY(1)];
  const b = [CX(2.5), CY(1)];
  const c = [CX(2), CY(2)];
  const d = [CX(1), CY(2.5)];
  return (
    <Svg h={170} label="Of all the averages the four outcomes can make, only those above the floor of 1 for both players can be equilibrium payoffs">
      <Defs />
      <Arrow d="M110 150H262" />
      <Arrow d="M110 150V12" />
      <T x={266} y={154} a="start">PLAYER 1</T>
      <T x={116} y={12} a="start">PLAYER 2</T>
      <path className="fig-dash" d={`M${CX(0)} ${CY(3)}L${CX(2)} ${CY(2)}L${CX(3)} ${CY(0)}L${CX(1)} ${CY(1)}Z`} />
      <path className="fig-dash" d={`M110 ${CY(1)}H262M${CX(1)} 150V16`} />
      <path className="fig-acc" d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}L${d[0]} ${d[1]}Z`} />
      <Diamond x={a[0]!} y={a[1]!} r={6} />
      <T x={266} y={CY(1) + 3} a="start">FLOOR = 1</T>
      <T x={296} y={60} a="start" acc>ABOVE BOTH</T>
      <T x={296} y={74} a="start" acc>FLOORS</T>
      <T x={CX(1) - 6} y={CY(1) + 18} a="end">D,D</T>
    </Svg>
  );
}

function Histories() {
  const on = [50, 110, 170, 230, 290];
  return (
    <Svg label="Two kinds of history: on the planned path, and off it after a deviation">
      <path d="M50 46H290" />
      {on.map((px) => (
        <circle key={px} className="fig-fill" cx={px} cy="46" r="6" />
      ))}
      <T x={50} y={28} a="start">ON THE PLAN</T>
      <path className="fig-acc fig-dash" d="M170 52L210 98H314" />
      <Cross x={190} y={75} r={5} />
      <circle className="fig-acc fig-fill" cx="250" cy="98" r="6" />
      <circle className="fig-acc fig-fill" cx="314" cy="98" r="6" />
      <T x={282} y={124} acc>OFF THE PLAN</T>
      <T x={186} y={108} a="end">DEVIATION</T>
    </Svg>
  );
}

function Triggers() {
  const dot = (x: number, y: number, s: string, acc = false) => (
    <g>
      <circle className={acc ? "fig-acc" : ""} cx={x} cy={y} r="16" />
      <T x={x} y={y + 3} acc={acc}>{s}</T>
    </g>
  );
  return (
    <Svg label="After C,D. The opponent-only trigger leaves the second player wanting to switch, the either-player trigger does not">
      <T x={100} y={18}>OPPONENT-ONLY</T>
      {dot(66, 62, "D")}
      {dot(134, 62, "C", true)}
      <Cross x={100} y={106} r={6} />
      <T x={100} y={134}>SECOND WANTS TO SWITCH</T>
      <path className="fig-dash" d="M200 14V140" />
      <T x={300} y={18}>EITHER-PLAYER</T>
      {dot(266, 62, "D")}
      {dot(334, 62, "D")}
      <Diamond x={300} y={106} r={8} />
      <T x={300} y={134} acc>NEITHER WANTS TO</T>
      <T x={300} y={146} acc>SWITCH</T>
    </Svg>
  );
}

function Echo() {
  return (
    <Svg label="A number line for the discount factor. The two tests meet only at one half">
      <Defs />
      <path d="M40 90H360" />
      {[40, 200, 360].map((px) => (
        <path key={px} d={`M${px} 84V96`} />
      ))}
      <T x={40} y={112}>0</T>
      <T x={200} y={112} acc>½</T>
      <T x={360} y={112}>1</T>
      <path d="M44 60H196M44 54V60M196 54V60" />
      <T x={120} y={44}>LAST ROUND D,D: δ ≤ ½</T>
      <path d="M204 60H356M204 54V60M356 54V60" />
      <T x={280} y={44}>UNEVEN MOVES: δ ≥ ½</T>
      <Diamond x={200} y={90} r={8} />
      <T x={200} y={138} acc>BOTH TESTS PASS</T>
    </Svg>
  );
}

/* Chapter 13: Repeated games, General Results */

function Minmax() {
  const base = 112;
  const bars = [
    { x: 80, h: 66, name: "IF THEY A" },
    { x: 160, h: 44, name: "IF THEY B" },
    { x: 240, h: 24, name: "IF THEY C" },
  ];
  return (
    <Svg label="My best payoff against each fixed move of the others. The lowest of them is the floor">
      <path d={`M50 ${base}H330`} />
      {bars.map((b, i) => (
        <g key={b.x}>
          <rect className={i === 2 ? "fig-acc fig-fill" : "fig-fill"} x={b.x} y={base - b.h} width="32" height={b.h} />
          <T x={b.x + 16} y={base + 15}>{b.name}</T>
        </g>
      ))}
      <path className="fig-acc fig-dash" d={`M50 ${base - 24}H330`} />
      <T x={340} y={base - 21} a="start" acc>FLOOR</T>
      <T x={200} y={146}>BEST PAYOFF AGAINST EACH MOVE</T>
    </Svg>
  );
}

function States() {
  const box = (x: number, label: string, acc = false) => (
    <g>
      <rect className={acc ? "fig-acc" : ""} x={x - 32} y="52" width="64" height="40" />
      <T x={x} y={75} acc={acc}>{label}</T>
    </g>
  );
  return (
    <Svg label="Three states: play B, first C round, second C round. A deviation starts the count, and two rounds of C lead back to B">
      <Defs />
      {box(70, "B", true)}
      {box(200, "C 1")}
      {box(330, "C 2")}
      <Arrow d="M104 72H164" dash />
      <T x={134} y={58}>DEVIATES</T>
      <Arrow d="M234 72H294" />
      <T x={264} y={58}>COMPLY</T>
      <Arrow d="M330 96Q200 150 74 96" acc />
      <T x={200} y={142} acc>BACK TO B</T>
      <path className="fig-acc" d="M52 50Q70 22 88 50" />
      <T x={70} y={22} acc>STAY AT B</T>
    </Svg>
  );
}

function Check() {
  const base = 112;
  const u = 34;
  const rounds = [
    { x: 90, comply: 0, dev: 1 },
    { x: 200, comply: 0, dev: 0 },
    { x: 310, comply: 2, dev: 0 },
  ];
  return (
    <Svg label="At the first C, complying pays 0, 0, 2 while deviating pays at most 1, 0, 0">
      <path d={`M40 ${base}H360`} />
      {rounds.map((r, i) => (
        <g key={r.x}>
          <rect className="fig-fill" x={r.x - 22} y={base - Math.max(r.comply * u, 1.5)} width="18" height={Math.max(r.comply * u, 1.5)} />
          <rect className="fig-acc fig-dash" x={r.x + 4} y={base - Math.max(r.dev * u, 1.5)} width="18" height={Math.max(r.dev * u, 1.5)} />
          <T x={r.x} y={base + 15}>{`ROUND ${i + 1}`}</T>
        </g>
      ))}
      <T x={200} y={22} acc>FIRST C: THE STRICTEST TEST</T>
      <T x={200} y={146}>FILLED = COMPLY · DASHED = DEVIATE</T>
    </Svg>
  );
}

function C2Grid({ x, y, s = 44 }: { x: number; y: number; s?: number }) {
  return (
    <>
      <rect x={x} y={y} width={s * 2} height={s * 2} />
      <path d={`M${x + s} ${y}V${y + s * 2}M${x} ${y + s}H${x + s * 2}`} />
    </>
  );
}

function C2Model() {
  return (
    <Svg label="Three ingredients of a strategic game: players, their actions, and how each ranks the combinations">
      <Defs />
      <circle cx="60" cy="60" r="14" />
      <circle cx="92" cy="60" r="14" />
      <T x={76} y={104}>PLAYERS</T>
      <Arrow d="M118 60H160" />
      <rect x="170" y="44" width="28" height="32" />
      <rect x="206" y="44" width="28" height="32" />
      <T x={202} y={104}>ACTIONS</T>
      <Arrow d="M246 60H288" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={300} y={34 + i * 18} width={70 - i * 20} height="8" className={i === 0 ? "fig-acc fig-fill" : "fig-fill"} />
      ))}
      <T x={335} y={104}>PREFERENCES</T>
      <T x={200} y={140}>OVER EVERY COMBINATION</T>
    </Svg>
  );
}

function C2Held() {
  return (
    <Svg label="Two suspects held apart, each choosing between staying quiet and informing">
      <circle cx="70" cy="62" r="20" />
      <circle cx="330" cy="62" r="20" />
      <T x={70} y={100}>SUSPECT 1</T>
      <T x={330} y={100}>SUSPECT 2</T>
      <path className="fig-dash" d="M200 14V116" />
      <rect x="138" y="50" width="24" height="24" />
      <rect x="238" y="50" width="24" height="24" />
      <T x={150} y={90}>QUIET</T>
      <T x={250} y={90} acc>INFORM</T>
      <Diamond x={250} y={36} r={6} />
      <T x={200} y={140}>NEITHER SEES THE OTHER’S CHOICE</T>
    </Svg>
  );
}

function C2Sentence() {
  const h = 14;
  const bar = (x: number, v: number, acc = false) => (
    <g>
      <rect x={x} y={104 - v * h} width="26" height={Math.max(v * h, 1.5)} className={`${acc ? "fig-acc " : ""}fig-fill`} />
      <T x={x + 13} y={98 - v * h}>{v}</T>
    </g>
  );
  return (
    <Svg label="Years in prison for one suspect. Informing gives a shorter sentence whatever the other does">
      <path d="M20 104H380" />
      {bar(70, 1)}
      {bar(104, 0, true)}
      <T x={100} y={122}>OTHER QUIET</T>
      {bar(250, 4)}
      {bar(284, 3, true)}
      <T x={280} y={122}>OTHER INFORMS</T>
      <T x={200} y={144}>LEFT BAR: YOU STAY QUIET. RIGHT BAR: YOU INFORM.</T>
    </Svg>
  );
}

function C2Concerts() {
  return (
    <Svg label="Two people who each want to attend a concert together. Both at Bach is stable, both at Stravinsky is stable">
      <rect x="60" y="56" width="90" height="46" />
      <rect x="250" y="56" width="90" height="46" />
      <T x={105} y={84}>BACH</T>
      <T x={295} y={84}>STRAVINSKY</T>
      <circle cx="90" cy="30" r="9" />
      <circle cx="120" cy="30" r="9" />
      <circle cx="280" cy="30" r="9" />
      <circle cx="310" cy="30" r="9" />
      <Diamond x={105} y={122} r={7} />
      <Diamond x={295} y={122} r={7} />
      <T x={200} y={126} acc>BOTH STAY TOGETHER</T>
      <T x={200} y={142}>EITHER MATCH CAN HOLD</T>
    </Svg>
  );
}

function C2Pennies() {
  return (
    <Svg label="Matching Pennies: in every cell someone wants to switch, so the replies go around in a circle">
      <Defs />
      <C2Grid x={100} y={14} s={65} />
      <Cross x={132} y={46} r={6} />
      <Cross x={232} y={46} r={6} />
      <Cross x={232} y={112} r={6} />
      <Cross x={132} y={112} r={6} />
      <Arrow d="M150 40H210" acc />
      <Arrow d="M232 62V96" acc />
      <Arrow d="M210 130H152" acc />
      <Arrow d="M132 96V62" acc />
      <T x={300} y={70} a="start" acc>NO CELL</T>
      <T x={300} y={86} a="start" acc>IS STABLE</T>
    </Svg>
  );
}

function C2Stag() {
  return (
    <Svg label="Stag Hunt: both hunters staying at their posts is stable, and so is both chasing a hare">
      <circle cx="60" cy="70" r="16" />
      <circle cx="140" cy="70" r="16" />
      <path d="M76 70H124" className="fig-acc" />
      <Diamond x={100} y={30} r={7} />
      <T x={100} y={110} acc>BOTH AT THEIR POSTS</T>
      <circle cx="260" cy="70" r="16" />
      <circle cx="340" cy="70" r="16" />
      <path className="fig-dash" d="M276 70H324" />
      <Diamond x={300} y={30} r={7} />
      <T x={300} y={110}>BOTH CHASE A HARE</T>
      <T x={200} y={142}>THE STAG NEEDS BOTH</T>
    </Svg>
  );
}

function C2Switch() {
  return (
    <Svg label="If a switch by one player helps someone, the profile is not an equilibrium. If it helps nobody, it is">
      <Defs />
      <rect x="40" y="56" width="50" height="38" />
      <T x={65} y={79}>PROFILE</T>
      <Arrow d="M94 75H148" />
      <circle cx="170" cy="75" r="16" />
      <T x={170} y={112}>ONE SWITCHES</T>
      <Cross x={65} y={34} r={6} />
      <T x={65} y={20}>IF IT HELPS</T>
      <rect x="250" y="56" width="50" height="38" className="fig-acc" />
      <T x={275} y={79}>PROFILE</T>
      <Diamond x={275} y={34} r={7} />
      <T x={275} y={20} acc>IF IT HELPS NOBODY</T>
      <path className="fig-dash" d="M310 75H356" />
      <circle cx="366" cy="75" r="8" className="fig-dash" />
      <T x={340} y={112}>NO GAIN</T>
    </Svg>
  );
}

function C2Stars() {
  const pts: [number, number, boolean][] = [[0, 0, false], [1, 0, false], [2, 0, false], [0, 1, false], [1, 1, true], [2, 1, false], [0, 2, false], [1, 2, false], [2, 2, true]];
  return (
    <Svg h={170} label="A three by three grid. Two cells carry both best replies and are marked stable">
      <rect x="130" y="30" width="140" height="132" />
      <path d="M176.7 30V162M223.3 30V162M130 74H270M130 118H270" />
      {["L", "C", "R"].map((l, i) => <T key={l} x={153 + i * 46.7} y={22}>{l}</T>)}
      {["T", "M", "B"].map((l, i) => <T key={l} x={118} y={56 + i * 44} a="end">{l}</T>)}
      {pts.map(([c, r, s]) => <g key={`${c}${r}`}>{s ? <Diamond x={153 + c * 46.7} y={52 + r * 44} r={9} /> : <circle cx={153 + c * 46.7} cy={52 + r * 44} r="2.5" className="fig-fill" />}</g>)}
      <T x={290} y={86} a="start" acc>BOTH BEST</T>
      <T x={290} y={102} a="start" acc>REPLIES</T>
    </Svg>
  );
}

function C2Park() {
  const cols: [number, number, string, "ok" | "no"][] = [[70, 0, "0", "ok"], [160, 2, "1 OR 2", "no"], [250, 3, "3", "ok"], [340, 4, "4 OR MORE", "no"]];
  return (
    <Svg label="A park that needs three contributors. Zero and exactly three contributors are stable, other counts are not">
      {cols.map(([x, n, label, kind]) => (
        <g key={label}>
          {kind === "ok" ? <Diamond x={x} y={26} r={7} /> : <Cross x={x} y={26} r={6} />}
          {Array.from({ length: n }, (_, i) => (
            <circle key={i} cx={x - ((n - 1) * 10) + i * 20} cy="70" r="7" className={kind === "ok" ? "fig-acc fig-fill" : "fig-fill"} />
          ))}
          {n === 0 && <circle cx={x} cy="70" r="7" className="fig-dash" />}
          <T x={x} y={110}>{label}</T>
        </g>
      ))}
      <T x={200} y={140}>CONTRIBUTORS</T>
    </Svg>
  );
}

function C2Replace() {
  const X = (g: number) => 50 + g * 40;
  const Y = (v: number) => 120 - v * 14;
  return (
    <Svg label="Your best reply falls by one for each unit the other person gives, until it reaches zero">
      <path d="M50 120H340M50 120V24" />
      <path className="fig-acc" d={`M${X(0)} ${Y(6)}L${X(6)} ${Y(0)}L${X(7)} ${Y(0)}`} />
      {[[0, 6], [3, 3], [7, 0]].map(([g, v]) => <circle key={g} cx={X(g!)} cy={Y(v!)} r="5" className={g === 3 ? "fig-acc fig-fill" : "fig-fill"} />)}
      <T x={X(0) + 10} y={Y(6) - 6} a="start">6</T>
      <T x={X(3) + 10} y={Y(3) - 8} a="start" acc>3</T>
      <T x={X(7)} y={Y(0) - 12}>0</T>
      <T x={340} y={142} a="end">WHAT THEY GIVE</T>
      <T x={56} y={16} a="start">YOUR BEST REPLY</T>
    </Svg>
  );
}

function C2Cross() {
  return (
    <Svg label="A strictly dominated action never appears in equilibrium. A weakly dominated one can">
      <Defs />
      <circle cx="70" cy="40" r="16" className="fig-acc" />
      <circle cx="170" cy="40" r="16" />
      <Arrow d="M92 40H146" acc />
      <Cross x={170} y={40} r={7} />
      <T x={230} y={44} a="start">STRICTLY WORSE: CROSS IT OUT</T>
      <circle cx="70" cy="106" r="16" />
      <circle cx="170" cy="106" r="16" className="fig-dash" />
      <path className="fig-dash" d="M92 106H146" />
      <Diamond x={170} y={106} r={6} />
      <T x={230} y={110} a="start" acc>WEAKLY WORSE: CAN STAY</T>
    </Svg>
  );
}

function C2Ballot() {
  return (
    <Svg label="Three voters all vote B. One A supporter who switches still leaves B the winner">
      {[110, 200, 290].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="56" r="18" className={i === 0 ? "fig-acc" : ""} />
          <T x={x} y={61} acc={i === 0}>{i === 0 ? "A" : "B"}</T>
        </g>
      ))}
      <path className="fig-dash" d="M110 76V104M200 76V104M290 76V104M110 104H290" />
      <rect x="170" y="108" width="60" height="26" />
      <T x={200} y={126}>B WINS</T>
      <Diamond x={248} y={121} r={6} />
      <T x={110} y={28} a="middle" acc>SWITCH</T>
    </Svg>
  );
}

function C2Median() {
  const x = (v: number) => 40 + v * 32;
  return (
    <Svg label="A number line from 0 to 10. Others report 2 and 9. Reporting your ideal of 5 gives 5, reporting 7 gives 7">
      <path d="M40 80H360" />
      {[0, 2, 5, 7, 9, 10].map((v) => <T key={v} x={x(v)} y={104}>{v}</T>)}
      <circle cx={x(2)} cy="80" r="6" className="fig-fill" />
      <circle cx={x(9)} cy="80" r="6" className="fig-fill" />
      <T x={x(2)} y={58}>OTHER</T>
      <T x={x(9)} y={58}>OTHER</T>
      <Diamond x={x(5)} y={80} r={8} />
      <T x={x(5)} y={58} acc>YOUR IDEAL</T>
      <Cross x={x(7)} y={80} r={5} />
      <path className="fig-dash" d={`M${x(5)} 124H${x(7)}`} />
      <T x={(x(5) + x(7)) / 2} y={144}>DISTANCE 2</T>
    </Svg>
  );
}

function C2Symmetry() {
  return (
    <Svg label="Pedestrians pick the same move. In Hawk and Dove the two equilibrium moves differ">
      <Defs />
      <circle cx="50" cy="60" r="14" />
      <circle cx="120" cy="60" r="14" />
      <Arrow d="M50 90H78" />
      <Arrow d="M120 90H148" />
      <T x={85} y={122}>PEDESTRIANS</T>
      <T x={85} y={138} acc>SAME MOVE</T>
      <path className="fig-dash" d="M200 20V140" />
      <circle cx="270" cy="60" r="14" className="fig-acc fig-fill" />
      <circle cx="340" cy="60" r="14" />
      <T x={270} y={96}>AGGRESSIVE</T>
      <T x={340} y={96}>PASSIVE</T>
      <T x={305} y={122}>HAWK AND DOVE</T>
      <T x={305} y={138} acc>DIFFERENT MOVES</T>
    </Svg>
  );
}

/** The closing diagram is HTML, so its words wrap and scale with the text size. */
function C2Plan() {
  const cell = (t: string, d: string) => (
    <div className="dg-cell">
      <strong>{t}</strong>
      <span>{d}</span>
    </div>
  );
  return (
    <div className="dg" role="group" aria-label="Who would switch? Actions, best replies, equilibrium and limits">
      <div className="dg-root">
        <span className="dg-diamond" aria-hidden="true" />
        WHO WOULD SWITCH?
      </div>
      <div className="dg-grid">
        {cell("Actions", "List each player’s options and rank the outcomes for each player.")}
        {cell("Best replies", "Hold the others fixed. Keep every action tied for best.")}
        {cell("Equilibrium", "Check whether every player is already using a best reply.")}
        {cell("Limits", "Stability can coexist with poor outcomes, several outcomes, or no pure equilibrium.")}
      </div>
    </div>
  );
}

/* Chapter 3 drawings (fragment). Uses Svg, T, Diamond, Cross, Arrow and Defs from Figures.tsx. */

function C3Coins() {
  return (
    <Svg label="Matching Pennies: from every pair of choices one player wants to switch, so the switches go round in a circle">
      <Defs />
      <T x={200} y={16}>COLUMN</T>
      <T x={165} y={30}>HEADS</T>
      <T x={235} y={30}>TAILS</T>
      <T x={30} y={84} a="start">ROW</T>
      <T x={122} y={60} a="end">HEADS</T>
      <T x={122} y={110} a="end">TAILS</T>
      <rect x="130" y="36" width="140" height="100" />
      <path d="M200 36V136M130 86H270" />
      <Arrow d="M182 61H218" acc />
      <Arrow d="M235 72V100" acc />
      <Arrow d="M218 111H182" acc />
      <Arrow d="M165 100V72" acc />
      <Cross x={200} y={86} r={5} />
      <T x={284} y={90} a="start" acc>ALWAYS A SWITCH</T>
    </Svg>
  );
}

function C3Reply() {
  return (
    <Svg label="Row's best response as column's chance of Heads rises: always Tails below 50%, any mix at 50%, always Heads above">
      <path d="M40 90H360" />
      <path d="M40 84V96M200 84V96M360 84V96" />
      <path className="fig-acc" d="M40 90H196M204 90H360" />
      <Diamond x={200} y={90} r={8} />
      <T x={120} y={68}>ALWAYS TAILS</T>
      <T x={280} y={68}>ALWAYS HEADS</T>
      <T x={200} y={58} acc>ANY MIX</T>
      <T x={40} y={114}>0%</T>
      <T x={200} y={114}>50%</T>
      <T x={360} y={114}>100%</T>
      <T x={200} y={140}>COLUMN PICKS HEADS</T>
    </Svg>
  );
}

function C3Lottery() {
  return (
    <Svg label="A sure modest win beside a 50-50 lottery between a large win and nothing">
      <rect x="46" y="61" width="28" height="28" />
      <T x={60} y={108}>SURE MODEST WIN</T>
      <T x={140} y={79}>OR</T>
      <circle className="fig-acc fig-fill" cx="220" cy="75" r="8" />
      <path className="fig-acc" d="M227 71L312 42M227 79L312 108" />
      <circle cx="320" cy="40" r="4" className="fig-fill" />
      <circle cx="320" cy="110" r="4" className="fig-fill" />
      <T x={330} y={44} a="start">LARGE WIN</T>
      <T x={330} y={114} a="start">NOTHING</T>
      <T x={262} y={46} acc>1/2</T>
      <T x={262} y={112} acc>1/2</T>
      <T x={220} y={138} acc>A 50–50 LOTTERY</T>
    </Svg>
  );
}

function C3Split() {
  const rows: [number, string, string][] = [[28, "1 · 0", "1"], [64, "2/3 · 1/3", "2/3"], [100, "0 · 1", "0"]];
  const share = [1, 2 / 3, 0];
  return (
    <Svg label="Three ways to split probability between Bach and Stravinsky: all Bach, two thirds Bach, all Stravinsky">
      <T x={90} y={16} a="start" acc>BACH</T>
      <T x={330} y={16} a="end">STRAVINSKY</T>
      {rows.map(([y, name], i) => (
        <g key={name}>
          <T x={80} y={y + 12} a="end">{name}</T>
          {share[i]! > 0 && <rect x="90" y={y} width={240 * share[i]!} height="18" className="fig-acc fig-fill" />}
          <rect x="90" y={y} width="240" height="18" />
        </g>
      ))}
      <T x={210} y={142}>BAR LENGTH IS PROBABILITY</T>
    </Svg>
  );
}

function C3Tie() {
  const bars: [number, number, string, boolean][] = [[90, 9, "1/2", true], [200, 9, "1/2", true], [310, 6, "0", false]];
  return (
    <Svg label="Three actions earn 9, 9 and 6. The mix puts weight 1/2, 1/2 and 0, so only the two best are used">
      <path d="M40 118H360" />
      <path className="fig-dash" d="M50 37H350" />
      {bars.map(([x, v, w, used]) => (
        <g key={x}>
          <rect x={x - 25} y={118 - v * 9} width="50" height={v * 9} className={used ? "fig-acc fig-fill" : "fig-dash"} />
          <T x={x} y={118 - v * 9 - 7}>{String(v)}</T>
          <T x={x} y={134} acc={used}>{`MIX ${w}`}</T>
        </g>
      ))}
    </Svg>
  );
}

function C3Concerts() {
  const tiles: [number, string, boolean][] = [[70, "BOTH BACH", false], [200, "BOTH STRAVINSKY", false], [330, "A MIX", true]];
  return (
    <Svg label="Three equilibria of the concert game: both at Bach, both at Stravinsky, and a mix">
      {tiles.map(([c, name, mix]) => (
        <g key={name}>
          <rect x={c - 56} y="24" width="112" height="84" />
          <circle cx={c - 14} cy="52" r="9" className={mix ? "fig-dash" : ""} />
          <circle cx={c + 14} cy="52" r="9" className={mix ? "fig-dash" : ""} />
          <Diamond x={c} y={84} r={9} />
          <T x={c} y={128} acc>{name}</T>
        </g>
      ))}
    </Svg>
  );
}

function C3Solve() {
  const x = (v: number) => 60 + v * 280;
  const line = (y: number, v: number, title: string, label: string) => (
    <g>
      <T x={60} y={y - 16} a="start">{title}</T>
      <path d={`M60 ${y}H340M60 ${y - 5}V${y + 5}M340 ${y - 5}V${y + 5}`} />
      <circle cx={x(v)} cy={y} r="6" className="fig-acc fig-fill" />
      <T x={x(v)} y={y + 22} acc>{label}</T>
      <T x={60} y={y + 22} a="middle">0</T>
      <T x={340} y={y + 22}>1</T>
    </g>
  );
  return (
    <Svg label="Two number lines from 0 to 1: row's chance of Bach is 2/3 and column's chance of Bach is 1/3">
      {line(48, 2 / 3, "ROW’S CHANCE OF BACH", "p = 2/3")}
      {line(112, 1 / 3, "COLUMN’S CHANCE OF BACH", "q = 1/3")}
    </Svg>
  );
}

function C3Dominated() {
  const group = (c: number, name: string) => (
    <g key={name}>
      <rect x={c - 36} y={116 - 40} width="30" height="40" />
      <rect x={c + 6} y={116 - 60} width="30" height="60" className="fig-acc fig-fill" />
      <T x={c - 21} y={69}>1</T>
      <T x={c + 21} y={49} acc>1.5</T>
      <T x={c - 21} y={130}>SAFE</T>
      <T x={c + 21} y={130} acc>MIX</T>
      <T x={c} y={146}>{name}</T>
    </g>
  );
  return (
    <Svg label="Against Left and against Right, an even mix of A and B earns 1.5 while the safe action earns 1">
      <path d="M40 116H360" />
      {group(120, "LEFT")}
      {group(280, "RIGHT")}
    </Svg>
  );
}

function C3Trust() {
  return (
    <Svg label="Customers who accept every major quote invite overselling. Customers who always challenge invite honest quotes">
      <Defs />
      <circle cx="70" cy="75" r="24" />
      <circle cx="330" cy="75" r="24" />
      <T x={70} y={79}>YOU</T>
      <T x={330} y={79}>EXPERT</T>
      <Arrow d="M88 57Q200 4 312 57" acc />
      <T x={200} y={22} acc>ACCEPT EVERY MAJOR QUOTE · OVERSELL</T>
      <Arrow d="M88 93Q200 146 312 93" />
      <T x={200} y={146}>ALWAYS CHALLENGE · QUOTE HONESTLY</T>
    </Svg>
  );
}

function C3Interior() {
  return (
    <Svg label="Rarer major problems raise honesty and leave acceptance unchanged. Less profit from overselling raises acceptance">
      <Defs />
      <path className="fig-dash" d="M200 34V126" />
      <T x={100} y={22}>MAJOR PROBLEMS RARER</T>
      <T x={300} y={22}>OVERSELLING PAYS LESS</T>
      <Arrow d="M60 108V50" acc />
      <path d="M122 80H158" />
      <circle cx="140" cy="80" r="3" className="fig-fill" />
      <path d="M242 80H278" />
      <circle cx="260" cy="80" r="3" className="fig-fill" />
      <Arrow d="M340 108V50" acc />
      <T x={60} y={132}>HONESTY</T>
      <T x={140} y={132}>ACCEPTANCE</T>
      <T x={260} y={132}>HONESTY</T>
      <T x={340} y={132}>ACCEPTANCE</T>
    </Svg>
  );
}

function C3Walkers() {
  return (
    <Svg label="Two fair mixes meeting: four equally likely pairs, half of them matching moves and half mismatching">
      <T x={165} y={22}>LEFT</T>
      <T x={235} y={22}>RIGHT</T>
      <T x={122} y={60} a="end">LEFT</T>
      <T x={122} y={110} a="end">RIGHT</T>
      <rect x="130" y="30" width="140" height="100" />
      <path d="M200 30V130M130 80H270" />
      <T x={165} y={59} acc>1/4</T>
      <T x={235} y={59}>1/4</T>
      <T x={165} y={109}>1/4</T>
      <T x={235} y={109} acc>1/4</T>
      <T x={284} y={60} a="start" acc>MATCH 1/2</T>
      <T x={284} y={110} a="start">MISMATCH 1/2</T>
    </Svg>
  );
}

function C3Call() {
  return (
    <Svg label="A witness who calls gets v minus c. A witness who waits gets v only if someone else calls">
      <circle cx="70" cy="75" r="20" />
      <T x={70} y={79}>YOU</T>
      <path className="fig-acc" d="M90 68L200 38" />
      <path d="M90 82L200 112" />
      <circle cx="206" cy="36" r="4" className="fig-acc fig-fill" />
      <circle cx="206" cy="114" r="4" className="fig-fill" />
      <T x={218} y={40} a="start" acc>CALL: v − c</T>
      <T x={218} y={104} a="start">WAIT: v ×</T>
      <T x={218} y={120} a="start">CHANCE SOMEONE ELSE CALLS</T>
    </Svg>
  );
}

function C3Group() {
  const bar = (x: number, v: number, label: string, acc: boolean, text: string) => (
    <g key={x}>
      <rect x={x} y={112 - v * 0.8} width="30" height={v * 0.8} className={acc ? "fig-acc fig-fill" : ""} />
      <T x={x + 15} y={112 - v * 0.8 - 6} acc={acc}>{text}</T>
      <T x={x + 15} y={125}>{label}</T>
    </g>
  );
  return (
    <Svg label="With two witnesses each calls 75% and someone calls 93.75%. With three, each calls 50% and someone calls 87.5%">
      <path d="M30 112H370" />
      {bar(64, 75, "EACH", false, "75%")}
      {bar(104, 93.75, "ANY", true, "93.75%")}
      <T x={100} y={144}>2 WITNESSES</T>
      {bar(244, 50, "EACH", false, "50%")}
      {bar(284, 87.5, "ANY", true, "87.5%")}
      <T x={280} y={144}>3 WITNESSES</T>
    </Svg>
  );
}

function C3Learn() {
  return (
    <Svg label="Best-response dynamics reacts to the last action. Fictitious play reacts to the frequencies seen so far">
      <Defs />
      <path className="fig-dash" d="M200 34V126" />
      <T x={105} y={22}>BEST RESPONSE</T>
      <circle cx="60" cy="68" r="18" />
      <circle cx="150" cy="68" r="18" />
      <Arrow d="M80 60H130" acc />
      <Arrow d="M130 76H80" acc />
      <T x={105} y={110}>OPPONENT’S LAST ACTION</T>
      <T x={295} y={22}>FICTITIOUS PLAY</T>
      <path d="M240 96H350" />
      <rect x="252" y="48" width="26" height="48" className="fig-acc fig-fill" />
      <rect x="292" y="70" width="26" height="26" className="fig-fill" />
      <rect x="332" y="82" width="12" height="14" className="fig-fill" />
      <T x={295} y={110}>OBSERVED FREQUENCIES</T>
    </Svg>
  );
}

function C3Support() {
  return (
    <Svg label="Two actions inside the support tie for the top payoff; the action outside it is no better">
      <rect x="62" y="38" width="146" height="70" rx="14" className="fig-acc" />
      <circle cx="105" cy="73" r="18" />
      <circle cx="165" cy="73" r="18" />
      <circle cx="310" cy="73" r="18" className="fig-dash" />
      <T x={105} y={77}>1</T>
      <T x={165} y={77}>2</T>
      <T x={310} y={77}>3</T>
      <T x={135} y={28} acc>INSIDE: EQUAL TOP PAYOFFS</T>
      <T x={310} y={28}>OUTSIDE: NOT HIGHER</T>
      <T x={135} y={128} acc>THE SUPPORT</T>
      <Cross x={310} y={114} r={5} />
    </Svg>
  );
}

function C3AllPay() {
  return (
    <Svg label="Against a uniform draw from 0 to K, a bid of K/4 wins a quarter of the time and K/2 wins half the time">
      <T x={40} y={22} a="start">BID K/4</T>
      <rect x="40" y="28" width="320" height="16" />
      <rect x="40" y="28" width="80" height="16" className="fig-acc fig-fill" />
      <T x={360} y={22} a="end" acc>WINS 1/4</T>
      <T x={40} y={66} a="start">BID K/2</T>
      <rect x="40" y="72" width="320" height="16" />
      <rect x="40" y="72" width="160" height="16" className="fig-acc fig-fill" />
      <T x={360} y={66} a="end" acc>WINS 1/2</T>
      <path d="M40 108H360M40 103V113M360 103V113" />
      <T x={40} y={128}>0</T>
      <T x={360} y={128}>K</T>
      <T x={200} y={144}>THE OTHER BID IS DRAWN UNIFORMLY</T>
    </Svg>
  );
}

function C3Scale() {
  const bars = (x0: number, vals: number[]) =>
    vals.map((v, i) => (
      <g key={i}>
        <rect x={x0 + i * 34} y={112 - Math.max(v * 20, 1.5)} width="22" height={Math.max(v * 20, 1.5)} className="fig-fill" />
        <T x={x0 + i * 34 + 11} y={126}>{String(v)}</T>
      </g>
    ));
  return (
    <Svg label="With payoffs 0, 1, 2 the fair lottery ties the sure middle. With 0, 1, 4 it scores 2 and beats the sure middle at 1">
      <path d="M30 112H370" />
      <path className="fig-dash" d="M200 30V132" />
      {bars(50, [0, 1, 2])}
      <path className="fig-acc fig-dash" d="M40 92H128" />
      <T x={90} y={24}>TIE</T>
      <T x={90} y={144}>0, 1, 2</T>
      {bars(250, [0, 1, 4])}
      <path className="fig-acc fig-dash" d="M240 72H328" />
      <T x={290} y={24} acc>LOTTERY SCORES MORE</T>
      <T x={290} y={144}>0, 1, 4</T>
    </Svg>
  );
}

/** The last page's diagram is real HTML, so its words wrap and scale with the text size. Same parts as the decision diagram. */
function C3Rule() {
  const cell = (t: string, d: string) => (
    <div className="dg-cell">
      <strong>{t}</strong>
      <span>{d}</span>
    </div>
  );
  return (
    <div className="dg" role="group" aria-label="The probability rule has four parts: beliefs, payoffs, support and interpretation">
      <div className="dg-root">
        <span className="dg-diamond" aria-hidden="true" />
        THE PROBABILITY RULE
      </div>
      <div className="dg-grid">
        {cell("Beliefs", "What probabilities do I assign to their moves?")}
        {cell("Payoffs", "What does each of my actions earn on average?")}
        {cell("Support", "Used actions tie for first. No unused action can beat them.")}
        {cell("Interpretation", "One person randomizes, or the same mix appears across people.")}
      </div>
    </div>
  );
}

/* Chapter 4 drawings (draft chapter 5). Fragment: paste below Pairs() in Figures.tsx. Uses Svg, T, Diamond, Cross, Arrow, Defs. */

const C4Dot = ({ x, y, acc = false }: { x: number; y: number; acc?: boolean }) => <circle cx={x} cy={y} r="4" className={`fig-fill${acc ? " fig-acc" : ""}`} />;
const C4End = ({ x, y, acc = false }: { x: number; y: number; acc?: boolean }) => <rect x={x - 4} y={y - 4} width="8" height="8" className={acc ? "fig-acc" : undefined} />;

/** The entry tree: challenger at the root, incumbent after In. */
function C4EntryBase() {
  return (
    <>
      <path d="M50 76L190 30M50 76L190 112M190 112L330 84M190 112L330 140" />
      <C4Dot x={50} y={76} />
      <C4Dot x={190} y={112} />
      <C4End x={190} y={30} />
      <C4End x={330} y={84} />
      <C4End x={330} y={140} />
      <T x={110} y={42} a="end">OUT</T>
      <T x={110} y={106} a="end">IN</T>
      <T x={268} y={88}>ACQUIESCE</T>
      <T x={246} y={146}>FIGHT</T>
    </>
  );
}

function C4Entry() {
  return (
    <Svg h={160} label="The entry game: the challenger chooses Out or In, and after In the incumbent chooses Acquiesce or Fight">
      <C4EntryBase />
      <T x={200} y={34} a="start">(1, 2)</T>
      <T x={340} y={87} a="start">(2, 1)</T>
      <T x={340} y={143} a="start">(0, 0)</T>
      <T x={50} y={98}>CHALLENGER</T>
      <C4Dot x={190} y={112} acc />
      <T x={190} y={134} acc>INCUMBENT</T>
    </Svg>
  );
}

function C4History() {
  return (
    <Svg h={160} label="A history is the record of moves so far. After In the record is not an ending because the incumbent still has a move">
      <C4EntryBase />
      <path className="fig-acc" d="M50 76L190 112" />
      <C4Dot x={190} y={112} acc />
      <T x={50} y={98}>START</T>
      <T x={50} y={20} a="start" acc>RECORD SO FAR: IN</T>
      <T x={190} y={134} acc>MORE TO PLAY</T>
      <T x={200} y={50} a="start">ENDING</T>
      <T x={340} y={87} a="start">ENDING</T>
      <T x={340} y={143} a="start">ENDING</T>
    </Svg>
  );
}

function C4Back() {
  return (
    <Svg h={160} label="Backward induction in the entry game: the incumbent acquiesces, so the challenger enters">
      <C4EntryBase />
      <path className="fig-acc" d="M50 76L190 112M190 112L330 84" />
      <Cross x={260} y={126} />
      <Diamond x={330} y={84} r={7} />
      <T x={390} y={20} a="end" acc>1 INCUMBENT: 1 VS 0</T>
      <T x={390} y={36} a="end" acc>2 CHALLENGER: 2 VS 1</T>
    </Svg>
  );
}

function C4Subgame() {
  return (
    <Svg h={160} label="After In, the incumbent's decision is a subgame. Fight fails the test there">
      <C4EntryBase />
      <rect x="168" y="68" width="222" height="86" rx="10" className="fig-acc fig-dash" />
      <Cross x={260} y={126} />
      <T x={390} y={60} a="end" acc>SUBGAME</T>
      <T x={390} y={20} a="end">FIGHT 0 VS ACQUIESCE 1</T>
    </Svg>
  );
}

function C4Tie() {
  return (
    <Svg h={160} label="With the incumbent's payoff from fighting raised to 1, fighting and accommodating tie">
      <C4EntryBase />
      <T x={340} y={87} a="start">1</T>
      <T x={340} y={143} a="start">1</T>
      <path className="fig-acc" d="M364 84H372V140H364" />
      <T x={378} y={116} a="start" acc>TIE</T>
      <T x={190} y={134} acc>INCUMBENT</T>
    </Svg>
  );
}

/** A two-step tree: player 1 chooses C or D, player 2 answers at each. */
function C4PlansBase({ leaves }: { leaves: [string, string, string, string] }) {
  return (
    <>
      <path d="M60 75L190 38M60 75L190 112M190 38L320 20M190 38L320 56M190 112L320 94M190 112L320 130" />
      <C4Dot x={60} y={75} />
      <C4Dot x={190} y={38} />
      <C4Dot x={190} y={112} />
      {[20, 56, 94, 130].map((y) => (
        <C4End key={y} x={320} y={y} />
      ))}
      {leaves.map((s, i) => (
        <T key={i} x={332} y={[23, 59, 97, 133][i]!} a="start">{s}</T>
      ))}
      <T x={116} y={46} a="end">C</T>
      <T x={116} y={108} a="end">D</T>
      <T x={60} y={96}>PLAYER 1</T>
      <T x={190} y={26}>PLAYER 2</T>
      <T x={190} y={136}>PLAYER 2</T>
    </>
  );
}

function C4Plans() {
  return (
    <Svg label="Player 1 chooses C or D. Player 2 then chooses E or F after C, and G or H after D. The plan EH is one of four">
      <C4PlansBase leaves={["E", "F", "G", "H"]} />
      <path className="fig-acc" d="M190 38L320 20M190 112L320 130" />
      <T x={390} y={146} a="end" acc>PLAN EH</T>
    </Svg>
  );
}

function C4Strategic() {
  return (
    <Svg h={160} label="The entry game as a table of plans. Two cells are Nash equilibria">
      <T x={240} y={14}>INCUMBENT PLAN</T>
      <T x={190} y={32}>ACQUIESCE</T>
      <T x={290} y={32}>FIGHT</T>
      <T x={128} y={68} a="end">IN</T>
      <T x={128} y={113} a="end">OUT</T>
      <T x={20} y={92} a="start">CHALLENGER</T>
      <rect x="140" y="40" width="200" height="90" />
      <path d="M240 40V130M140 85H340" />
      <Cross x={290} y={63} r={7} />
      <Cross x={190} y={108} r={7} />
      <Diamond x={190} y={63} r={10} />
      <Diamond x={290} y={108} r={10} />
      <Diamond x={150} y={148} r={5} />
      <T x={162} y={151} a="start" acc>NASH</T>
      <Cross x={230} y={148} r={4} />
      <T x={242} y={151} a="start">NOT NASH</T>
    </Svg>
  );
}

function C4Solve() {
  const pay = ["E (2, 1)", "F (3, 0)", "G (0, 2)", "H (1, 3)"] as [string, string, string, string];
  return (
    <Svg label="Backward induction: player 2 picks E after C and H after D, so player 1 compares 2 with 1 and picks C">
      <C4PlansBase leaves={pay} />
      <path className="fig-acc" d="M60 75L190 38M190 38L320 20" />
      <path className="fig-acc fig-dash" d="M190 112L320 130" />
      <Cross x={255} y={47} />
      <Cross x={255} y={103} />
      <Diamond x={320} y={20} r={7} />
      <T x={390} y={146} a="end" acc>EQUILIBRIUM (C, EH)</T>
    </Svg>
  );
}

function C4Ties() {
  return (
    <Svg label="A three-branch tree. Player 2 ties between F and G after C, and between H and I after D. K is strictly best after E">
      <path d="M50 80L190 28M50 80L190 80M50 80L190 132M190 28L320 14M190 28L320 42M190 80L320 66M190 80L320 94M190 132L320 132" />
      <C4Dot x={50} y={80} />
      <C4Dot x={190} y={28} />
      <C4Dot x={190} y={80} />
      <C4Dot x={190} y={132} />
      {([[14, "F"], [42, "G"], [66, "H"], [94, "I"], [132, "K"]] as const).map(([y, s]) => (
        <g key={s}>
          <C4End x={320} y={y} acc={s === "K"} />
          <T x={332} y={y + 3} a="start">{s}</T>
        </g>
      ))}
      <T x={112} y={46} a="end">C</T>
      <T x={112} y={74} a="end">D</T>
      <T x={112} y={116} a="end">E</T>
      <T x={50} y={102}>PLAYER 1</T>
      <path className="fig-acc" d="M352 14H358V42H352M352 66H358V94H352" />
      <T x={364} y={31} a="start" acc>TIE</T>
      <T x={364} y={83} a="start" acc>TIE</T>
      <T x={346} y={135} a="start" acc>BEST</T>
    </Svg>
  );
}

function C4Finite() {
  return (
    <Svg label="With finitely many choices a best one exists. With any number in the open interval from 0 to 1 there is no largest">
      <path className="fig-dash" d="M200 20V140" />
      {[50, 100, 150].map((x) => (
        <circle key={x} cx={x} cy={84} r="8" className={x === 150 ? "fig-acc" : undefined} />
      ))}
      <Diamond x={150} y={56} r={6} />
      <T x={100} y={118}>FINITE CHOICES</T>
      <T x={100} y={134} acc>A BEST ONE EXISTS</T>
      <path d="M230 84H380" />
      <circle cx="230" cy="84" r="5" />
      <circle cx="380" cy="84" r="5" />
      {[262, 300, 332, 354, 366].map((x) => (
        <circle key={x} cx={x} cy={84} r="2.5" className="fig-fill" />
      ))}
      <Arrow d="M280 56H368" acc dash />
      <T x={230} y={106}>0</T>
      <T x={380} y={106}>1</T>
      <T x={305} y={30} acc>NO LARGEST</T>
      <T x={305} y={134}>ANY NUMBER IN (0, 1)</T>
    </Svg>
  );
}

function C4Effort() {
  return (
    <Svg label="Player 1's payoff is a downward parabola, zero at 0 and 3c, with its peak at 3c/2">
      <path d="M30 120H370" />
      <path d="M60 120Q200 -20 340 120" />
      <path className="fig-dash" d="M200 56V120" />
      <Diamond x={200} y={50} r={6} />
      <T x={60} y={138}>0</T>
      <T x={200} y={138} acc>3c/2</T>
      <T x={340} y={138}>3c</T>
      <T x={200} y={24}>PLAYER 1’S PAYOFF</T>
    </Svg>
  );
}

/** The closing map is real HTML, so its words wrap and scale with the text size. It reuses the decision diagram's classes. */
function C4Map() {
  const cell = (t: string, d: string) => (
    <div className="dg-cell">
      <strong>{t}</strong>
      <span>{d}</span>
    </div>
  );
  return (
    <div className="dg" role="group" aria-label="The game rests on history, strategy, subgame and backward induction">
      <div className="dg-root">
        <span className="dg-diamond" aria-hidden="true" />
        THE GAME
      </div>
      <div className="dg-grid">
        {cell("History", "What has happened, and who moves next?")}
        {cell("Strategy", "What would each player do at every possible turn?")}
        {cell("Subgame", "Would those plans still hold if play began here?")}
        {cell("Backward induction", "Solve the last choices first. Carry all ties back.")}
      </div>
    </div>
  );
}

function C5Offer() {
  return (
    <Svg label="A proposer offers one pound. The responder accepts and gets one pound, or rejects and both get nothing">
      <Defs />
      <circle cx="50" cy="75" r="20" />
      <T x={50} y={112}>PROPOSER</T>
      <Arrow d="M74 75H150" acc />
      <T x={112} y={64} acc>OFFER £1</T>
      <circle cx="170" cy="75" r="20" />
      <T x={170} y={112}>YOU</T>
      <path d="M192 66L270 38M192 84L270 112" />
      <rect x="272" y="26" width="24" height="24" className="fig-acc" />
      <Diamond x={284} y={38} r={6} />
      <T x={308} y={42} a="start" acc>ACCEPT</T>
      <rect x="272" y="100" width="24" height="24" />
      <Cross x={284} y={112} r={6} />
      <T x={308} y={116} a="start">REJECT</T>
      <T x={308} y={58} a="start">£99 / £1</T>
      <T x={308} y={132} a="start">£0 / £0</T>
    </Svg>
  );
}

function C5Zero() {
  const xs = [330, 250, 190, 160, 145];
  return (
    <Svg label="Offers cut in half again and again approach zero, but zero itself is rejected, so there is no best offer">
      <Defs />
      <path d="M40 80H370" />
      <circle cx="40" cy="80" r="6" />
      <Cross x={40} y={80} r={9} />
      <T x={40} y={112}>ZERO</T>
      {xs.map((x, i) => (
        <circle key={x} cx={x + 0} cy="80" r={i === 0 ? 6 : 5} className={i === 0 ? "fig-acc fig-fill" : "fig-fill"} />
      ))}
      <Arrow d="M322 54Q250 20 160 52" acc dash />
      <Arrow d="M240 40Q200 24 156 56" dash />
      <T x={340} y={112} a="end">LARGER OFFER</T>
      <T x={200} y={20} acc>HALVE IT AGAIN</T>
      <T x={40} y={140} a="start">NO BEST OFFER</T>
    </Svg>
  );
}

function C5Cologne() {
  const bar = (x: number, v: number, name: string, acc = false) => (
    <g>
      <rect x={x} y={110 - v * 0.8} width="26" height={v * 0.8} className={`${acc ? "fig-acc " : ""}fig-fill`} />
      <T x={x + 13} y={100 - v * 0.8 + 0}>{`${v}%`}</T>
      <T x={x + 13} y={128}>{name}</T>
    </g>
  );
  return (
    <Svg label="Proposers asked to keep 65 percent, then 69 percent a week later, and nearly one offer in five was rejected">
      <path d="M20 110H220" />
      {bar(60, 65, "ROUND 1")}
      {bar(130, 69, "A WEEK LATER", true)}
      <T x={120} y={146}>SHARE PROPOSERS ASKED TO KEEP</T>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx={270 + i * 24} cy="70" r="9" />
          {i === 4 && <Cross x={270 + i * 24} y={70} r={5} />}
        </g>
      ))}
      <T x={318} y={104}>NEARLY ONE IN FIVE</T>
      <T x={318} y={122} acc>REJECTED</T>
    </Svg>
  );
}

function C5Effort() {
  return (
    <Svg label="Two effort levels create a small pot or a large pot, but the responder nets less than nothing either way">
      <path d="M20 110H380" />
      <rect x="70" y="90" width="40" height="20" className="fig-fill" />
      <T x={90} y={84}>POT £20</T>
      <T x={90} y={128}>LOW · COSTS £1</T>
      <rect x="250" y="38" width="40" height="72" className="fig-acc fig-fill" />
      <T x={270} y={140}>HIGH · COSTS £2</T>
      <T x={270} y={30} a="middle" acc>POT £100</T>
      <path className="fig-dash" d="M120 110H370" />
      <Cross x={90} y={52} r={6} />
      <Cross x={330} y={52} r={6} />
      <T x={90} y={72}>YOU GET NONE</T>
      <T x={330} y={72}>YOU GET NONE</T>
    </Svg>
  );
}

function C5Reply() {
  const x = (v: number) => 60 + (v - 2) * 40;
  const pts: [number, number][] = [[4, 4], [6, 3], [8, 2]];
  return (
    <Svg label="For each leader output of 4, 6 or 8, the follower's best reply is 4, 3 or 2">
      <path d="M40 120H370M40 120V20" />
      {pts.map(([l, f], i) => (
        <g key={l}>
          <circle cx={x(l)} cy={120 - f * 24} r={i === 1 ? 8 : 5} className={i === 1 ? "fig-acc fig-fill" : "fig-fill"} />
          <T x={x(l)} y={134}>{l}</T>
          <T x={x(l) + 8} y={110 - f * 24} a="start" acc={i === 1}>{`REPLY ${f}`}</T>
        </g>
      ))}
      <path className="fig-dash" d={`M${x(4)} ${120 - 96}L${x(8)} ${120 - 48}`} />
      <T x={370} y={146} a="end">LEADER OUTPUT</T>
      <T x={46} y={14} a="start">FOLLOWER</T>
    </Svg>
  );
}

function C5Timing() {
  const row = (y: number, name: string, a: number, b: number, acc = false) => (
    <g>
      <T x={20} y={y + 4} a="start" acc={acc}>{name}</T>
      <rect x="170" y={y - 8} width={a * 14} height="16" className={`${acc ? "fig-acc " : ""}fig-fill`} />
      <rect x="280" y={y - 8} width={b * 14} height="16" className="fig-fill" />
      <T x={170 + a * 14 + 8} y={y + 4} a="start">{a}</T>
      <T x={280 + b * 14 + 8} y={y + 4} a="start">{b}</T>
    </g>
  );
  return (
    <Svg label="Units sold by firm 1 and firm 2 when they choose at the same time, when firm 1 commits first, and when firm 1 revises last">
      <T x={170} y={20} a="start">FIRM 1 UNITS</T>
      <T x={280} y={20} a="start">FIRM 2 UNITS</T>
      {row(52, "SIMULTANEOUS", 4, 4)}
      {row(88, "FIRM 1 COMMITS", 6, 3, true)}
      {row(124, "FIRM 1 REVISES", 3, 6)}
    </Svg>
  );
}

function C5Bills() {
  return (
    <Svg label="Three legislators vote. The first group pays nothing because the second could match, and the second group pays nothing because it faces no payments">
      <Defs />
      {[110, 200, 290].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="50" r="18" className={i < 2 ? "fig-acc" : ""} />
          <T x={x} y={54}>{`SEAT ${i + 1}`}</T>
        </g>
      ))}
      <path className="fig-dash" d="M80 92H320" />
      <T x={20} y={84} a="start">FIRST GROUP</T>
      <Cross x={110} y={118} r={6} />
      <Cross x={200} y={118} r={6} />
      <Cross x={290} y={118} r={6} />
      <T x={200} y={142}>NO PAYMENTS</T>
      <Diamond x={366} y={50} r={7} />
      <T x={366} y={82} a="middle" acc>SECOND</T>
      <T x={366} y={96} a="middle" acc>BILL WINS</T>
    </Svg>
  );
}

function C5Match() {
  const grp = (x0: number, vals: number[], title: string, acc = false) => (
    <g>
      <path d={`M${x0} 120H${x0 + 140}`} />
      {vals.map((v, i) => (
        <rect key={i} x={x0 + 8 + i * 44} y={120 - v * 0.8} width="30" height={Math.max(v * 0.8, 1.5)} className={`${acc && i < 3 ? "fig-acc " : ""}fig-fill`} />
      ))}
      <T x={x0 + 70} y={142}>{title}</T>
    </g>
  );
  return (
    <Svg label="Two ways to spend 150: 75, 75, 0 can be matched for 75, while 50, 50, 50 costs 100 to match">
      {grp(40, [75, 75, 0], "75 · 75 · 0")}
      {grp(220, [50, 50, 50], "50 · 50 · 50", true)}
      <path className="fig-dash" d="M30 56H380" />
      <T x={380} y={48} a="end">100 · WHAT THE SECOND BILL IS WORTH</T>
      <T x={110} y={28} a="middle">CHEAPEST PAIR 75</T>
      <T x={290} y={28} a="middle" acc>CHEAPEST PAIR 100</T>
    </Svg>
  );
}

function C5Race() {
  return (
    <Svg label="You are two steps from the line and your opponent is one step away. Two steps at once wins">
      <Defs />
      <path d="M30 80H370" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={70 + i * 70 - 8} y="72" width="16" height="16" />
      ))}
      <path className="fig-acc" d="M350 50V110" />
      <T x={350} y={126} acc>LINE</T>
      <circle cx="210" cy="50" r="12" />
      <T x={210} y={30}>YOU</T>
      <circle cx="280" cy="110" r="12" />
      <T x={280} y={140}>OPPONENT</T>
      <Arrow d="M226 44Q290 14 340 44" acc />
      <T x={284} y={20} acc>TWO STEPS COST 4</T>
      <Cross x={142} y={50} r={6} />
      <T x={142} y={34}>ONE STEP LOSES</T>
    </Svg>
  );
}

function C5Rival() {
  const track = (y: number, opp: number, label: string, acc = false) => (
    <g>
      <T x={20} y={y - 14} a="start" acc={acc}>{label}</T>
      <path d={`M30 ${y}H370`} />
      <path className="fig-acc" d={`M370 ${y - 14}V${y + 14}`} />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={370 - i * 80} cy={y} r="3" className="fig-fill" />
      ))}
      <circle cx={370 - 2 * 80} cy={y} r="9" />
      <T x={370 - 2 * 80} y={y + 24}>YOU</T>
      <rect x={370 - opp * 80 - 7} y={y - 7} width="14" height="14" className={acc ? "fig-acc" : ""} />
      <T x={370 - opp * 80} y={y + 24}>RIVAL</T>
    </g>
  );
  return (
    <Svg label="You are two steps from the line. A rival one step away forces you to take two steps at once. A rival three steps away lets you take two single steps">
      {track(52, 1, "RIVAL 1 STEP AWAY · COST 4")}
      {track(122, 3, "RIVAL 3 STEPS AWAY · COST 2", true)}
    </Svg>
  );
}

function C5Debt() {
  return (
    <Svg label="The planned path of three single steps costs 3. The reply path of a two-step finish costs 5, which is over a debt cap of 3">
      <Defs />
      <path d="M30 50H370" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={70 + i * 90} cy="50" r="6" className="fig-fill" />
      ))}
      <T x={30} y={30} a="start">PLAN · THREE SINGLES · COST 3</T>
      <path className="fig-dash" d="M30 108H370" />
      <Arrow d="M70 108H200" />
      <Arrow d="M200 108Q260 70 340 108" acc />
      <T x={270} y={134} acc>TWO-STEP FINISH · COST 5</T>
      <path className="fig-acc" d="M30 78H370" />
      <T x={370} y={74} a="end" acc>DEBT CAP 3</T>
      <Cross x={344} y={108} r={7} />
    </Svg>
  );
}

/** The closing map is real HTML, so its words wrap and scale with the text size. */
function C5Map() {
  const cell = (t: string, d: string) => (
    <div className="dg-cell">
      <strong>{t}</strong>
      <span>{d}</span>
    </div>
  );
  return (
    <div className="dg" role="group" aria-label="The game, with four questions: last move, commitment, outside the path and model limits">
      <div className="dg-root">
        <span className="dg-diamond" aria-hidden="true" />
        THE GAME
      </div>
      <div className="dg-grid">
        {cell("Last move", "What does the next player prefer at each possible turn?")}
        {cell("Commitment", "Can the first move be changed after the other person reacts?")}
        {cell("Outside the path", "Could someone carry out the response that deters a challenge?")}
        {cell("Model limits", "What changes with fairness, uncertainty, or a budget cap?")}
      </div>
    </div>
  );
}

function C6Setup() {
  return (
    <Svg label="Player 1 reads a book and the game ends, or goes to the concert where both players pick independently">
      <Defs />
      <circle cx="46" cy="75" r="18" />
      <T x={46} y={106}>PLAYER 1</T>
      <Arrow d="M64 68L128 36" />
      <Arrow d="M64 82L128 114" acc />
      <T x={92} y={44} a="end">BOOK</T>
      <T x={40} y={138} a="start" acc>CONCERT</T>
      <circle cx="140" cy="32" r="4" className="fig-fill" />
      <T x={152} y={36} a="start">GAME ENDS</T>
      <rect x="146" y="92" width="226" height="46" className="fig-acc" />
      <path className="fig-dash" d="M259 98V132" />
      <T x={202} y={112}>BACH OR</T>
      <T x={202} y={126}>STRAVINSKY</T>
      <T x={316} y={112}>BACH OR</T>
      <T x={316} y={126}>STRAVINSKY</T>
      <T x={202} y={86} a="middle">PLAYER 1</T>
      <T x={316} y={86} a="middle">PLAYER 2</T>
    </Svg>
  );
}

function C6Backward() {
  return (
    <Svg label="Both pick Bach leads player 1 to go out; both pick Stravinsky leads player 1 to read at home">
      <Defs />
      <T x={198} y={16}>CONCERT CONTINUATION</T>
      <T x={330} y={16}>EARLIER MOVE</T>
      <rect x="40" y="30" width="150" height="40" />
      <rect x="40" y="94" width="150" height="40" />
      <T x={115} y={54}>BOTH PICK BACH</T>
      <T x={115} y={118}>BOTH PICK STRAVINSKY</T>
      <Diamond x={22} y={50} r={7} />
      <Diamond x={22} y={114} r={7} />
      <Arrow d="M194 50H286" acc />
      <Arrow d="M194 114H286" acc />
      <circle cx="310" cy="50" r="18" />
      <circle cx="310" cy="114" r="18" />
      <T x={310} y={54}>GO</T>
      <T x={310} y={118}>HOME</T>
      <T x={346} y={54} a="start">OUT</T>
      <T x={346} y={118} a="start">READ</T>
    </Svg>
  );
}

function C6Entry() {
  const bar = (x: number, v: number, acc = false) => <rect key={x} x={x} y={112 - v * 12} width="24" height={v * 12} className={`${acc ? "fig-acc " : ""}fig-fill`} />;
  return (
    <Svg label="If the challenger enters, each firm makes 4. If it stays out, the incumbent makes 6">
      <path d="M20 112H380" />
      {bar(70, 4)}
      {bar(106, 4)}
      <T x={100} y={130} acc>IN</T>
      <T x={100} y={30}>4 EACH</T>
      <T x={100} y={144}>16 MINUS FEE</T>
      {bar(266, 6)}
      <T x={278} y={130}>OUT</T>
      <T x={278} y={30}>6 FOR INCUMBENT</T>
      <T x={278} y={144}>PROFIT 0</T>
      <path className="fig-dash" d="M190 24V140" />
    </Svg>
  );
}

function C6Ballot() {
  return (
    <Svg label="Majorities go round in a circle: X beats Y, Y beats Z, Z beats X">
      <Defs />
      {[["X", 200, 30], ["Y", 296, 118], ["Z", 104, 118]].map(([l, x, y]) => (
        <g key={l as string}>
          <circle cx={x as number} cy={y as number} r="16" />
          <T x={x as number} y={(y as number) + 3}>{l as string}</T>
        </g>
      ))}
      <Arrow d="M214 42L284 104" acc />
      <Arrow d="M278 124Q200 148 122 124" acc />
      <Arrow d="M110 104L186 42" acc />
      <T x={268} y={64} a="start">X BEATS Y</T>
      <T x={200} y={146}>Y BEATS Z</T>
      <T x={132} y={64} a="end">Z BEATS X</T>
      <T x={200} y={80} acc>NO WINNER</T>
    </Svg>
  );
}

function C6Credit() {
  const pane = (x: number, ok: boolean) => (
    <g>
      <path d={`M${x} 70H${x + 150}`} />
      <rect x={x + 30} y="70" width="22" height="26" className="fig-fill" />
      <rect x={x + 90} y="40" width="22" height="30" className={ok ? "fig-acc fig-fill" : "fig-fill"} />
      <T x={x + 41} y={112}>LOSS</T>
      <T x={x + 101} y={30}>GAINS</T>
      {ok ? <Diamond x={x + 75} y={132} r={7} /> : <Cross x={x + 75} y={132} />}
    </g>
  );
  return (
    <Svg label="Without credit the small firm cannot sit through a loss and leaves. With credit it can wait">
      {pane(30, false)}
      {pane(220, true)}
      <T x={105} y={146}>CANNOT GO INTO DEBT</T>
      <T x={295} y={146} acc>CAN FUND LOSSES</T>
    </Svg>
  );
}

function C6Chance() {
  return (
    <Svg label="Player 1 takes A for 1, or B, which is a coin toss between 3 and 0, worth 1.5 on average">
      <Defs />
      <circle cx="40" cy="75" r="14" />
      <T x={40} y={100}>PLAYER 1</T>
      <Arrow d="M54 69L196 34" />
      <Arrow d="M54 81L146 112" acc />
      <T x={110} y={42}>A</T>
      <T x={92} y={110} acc>B</T>
      <T x={214} y={38} a="start">PAYOFF 1</T>
      <circle cx="160" cy="116" r="12" className="fig-dash" />
      <T x={160} y={119}>½</T>
      <T x={160} y={142}>CHANCE</T>
      <Arrow d="M172 112L254 90" acc />
      <Arrow d="M172 120L254 134" />
      <T x={262} y={88} a="start" acc>½ : PAYOFF 3</T>
      <T x={262} y={138} a="start">½ : PLAYER 2, THEN 0</T>
      <T x={372} y={62} a="end" acc>B = 1.5</T>
    </Svg>
  );
}

function C6Mistake() {
  const row = (y: number, aa: boolean, bb: boolean, label: string, acc = false) => (
    <g>
      <T x={30} y={y - 12} a="start" acc={acc}>{label}</T>
      <rect x="40" y={y} width="130" height="30" />
      <rect x="230" y={y} width="130" height="30" />
      <T x={105} y={y + 19}>(A, A)</T>
      <T x={295} y={y + 19}>(B, B)</T>
      {aa ? <Diamond x={186} y={y + 15} r={7} /> : <Cross x={186} y={y + 15} />}
      {bb ? <Diamond x={376} y={y + 15} r={7} /> : <Cross x={376} y={y + 15} />}
    </g>
  );
  return (
    <Svg label="With no mistakes both (A, A) and (B, B) survive. If a mistake is possible only (A, A) does">
      {row(30, true, true, "MISTAKES IMPOSSIBLE")}
      {row(100, true, false, "POSSIBLE FOR AT LEAST ONE", true)}
    </Svg>
  );
}

/** The extension diagram is real HTML, so its words wrap and scale with the text size. Same classes as Decision. */
function C6Read() {
  const cell = (t: string, d: string) => (
    <div className="dg-cell">
      <strong>{t}</strong>
      <span>{d}</span>
    </div>
  );
  return (
    <div className="dg" role="group" aria-label="An extension of the game asks about timing, procedures, chance and beliefs">
      <div className="dg-root">
        <span className="dg-diamond" aria-hidden="true" />
        THE GAME
      </div>
      <div className="dg-grid">
        {cell("Timing", "Who moves together? Who sees what first?")}
        {cell("Procedures", "What does each ballot or market stage lead to?")}
        {cell("Chance", "What risks affect outcomes even when plans stay fixed?")}
        {cell("Beliefs", "What would an unexpected move tell you?")}
      </div>
    </div>
  );
}

function C7Split() {
  return (
    <Svg label="One person alone produces nothing; two people together produce one unit and divide it">
      <Defs />
      <circle cx="56" cy="62" r="18" />
      <Cross x={104} y={62} />
      <T x={56} y={104}>ALONE</T>
      <T x={104} y={90}>NOTHING</T>
      <path className="fig-dash" d="M150 20V130" />
      <circle cx="196" cy="62" r="18" />
      <circle cx="344" cy="62" r="18" />
      <rect x="250" y="42" width="40" height="40" className="fig-acc" />
      <path className="fig-acc fig-dash" d="M270 42V82" />
      <path d="M214 62H248M292 62H326" />
      <T x={196} y={104}>PERSON</T>
      <T x={344} y={104}>PERSON</T>
      <T x={270} y={104} acc>1 UNIT TO DIVIDE</T>
      <T x={270} y={140}>TOGETHER</T>
    </Svg>
  );
}

function C7Outside() {
  return (
    <Svg label="A group that can make 8 units beats a current total of 6 units and can split the extra 2">
      <T x={60} y={32} a="start">CURRENT TOTAL · 6</T>
      <rect x="60" y="40" width="180" height="18" />
      <T x={60} y={86} a="start">GROUP CAN MAKE · 8</T>
      <rect x="60" y="94" width="180" height="18" />
      <rect x="240" y="94" width="60" height="18" className="fig-acc fig-dash" />
      <T x={270} y={134} acc>EXTRA 2 TO SPLIT</T>
      <path d="M240 36V116" className="fig-dash" />
    </Svg>
  );
}

function C7Majority() {
  const p: [number, string, string][] = [[80, "A", "50 TO 60"], [200, "B", "50 TO 0"], [320, "C", "0 TO 40"]];
  return (
    <Svg label="A and C walk away together and split the unit, leaving B with nothing">
      <Defs />
      <path className="fig-acc" d="M100 60Q200 -6 300 60" />
      <T x={200} y={14} acc>A AND C WALK AWAY</T>
      {p.map(([x, n, s]) => (
        <g key={n}>
          <circle cx={x} cy="78" r="20" />
          <T x={x} y={82}>{n}</T>
          <T x={x} y={118}>{s}</T>
        </g>
      ))}
      <Cross x={200} y={138} r={5} />
    </Svg>
  );
}

function C7Marginal() {
  return (
    <Svg label="Twelve units all together, ten without Jo, so Jo's ceiling is the difference of two units">
      <path d="M40 124H360" />
      <rect x="90" y="28" width="56" height="96" />
      <rect x="200" y="44" width="56" height="80" />
      <rect x="200" y="28" width="56" height="16" className="fig-acc fig-dash" />
      <T x={118} y={142}>ALL TOGETHER · 12</T>
      <T x={228} y={142}>WITHOUT JO · 10</T>
      <T x={272} y={40} a="start" acc>JO’S CEILING · 2</T>
    </Svg>
  );
}

function C7Rules() {
  return (
    <Svg label="Three ownership rules: one owner holds the land, equal plots, and any majority controls output">
      <Defs />
      <rect x="48" y="26" width="44" height="30" className="fig-acc" />
      {[34, 70, 106].map((x) => <circle key={x} cx={x} cy="90" r="8" />)}
      <T x={70} y={128}>ONE OWNER</T>
      {[168, 200, 232].map((x) => (
        <g key={x}>
          <rect x={x - 12} y="30" width="24" height="24" />
          <circle cx={x} cy="88" r="8" />
        </g>
      ))}
      <T x={200} y={128}>EQUAL PLOTS</T>
      <circle cx="304" cy="50" r="9" className="fig-acc" />
      <circle cx="356" cy="50" r="9" className="fig-acc" />
      <path className="fig-acc" d="M315 50H345" />
      <circle cx="330" cy="92" r="9" className="fig-dash" />
      <T x={330} y={128}>ANY MAJORITY</T>
    </Svg>
  );
}

function C7Trade() {
  const x = (v: number) => 40 + (v - 30) * 16;
  return (
    <Svg label="A seller receiving 35 and a buyer paying 45 can both gain by trading at 40">
      <Defs />
      <path d={`M${x(30)} 90H${x(50)}`} className="fig-dash" />
      <circle cx={x(35)} cy="90" r="9" />
      <circle cx={x(45)} cy="90" r="9" />
      <T x={x(35)} y={124}>SELLER · 35</T>
      <T x={x(45)} y={124}>BUYER · 45</T>
      <Arrow d={`M${x(35) + 12} 70Q${(x(35) + x(40)) / 2} 50 ${x(40) - 12} 66`} acc />
      <Arrow d={`M${x(45) - 12} 70Q${(x(45) + x(40)) / 2} 50 ${x(40) + 12} 66`} acc />
      <Diamond x={x(40)} y={90} r={9} />
      <T x={x(40)} y={34} acc>BOTH PREFER 40</T>
    </Svg>
  );
}

function C7Range() {
  const x = (v: number) => 40 + ((v - 30) / 60) * 320;
  const pts: [number, string][] = [[30, "OWNER 30"], [50, "BUYER 50"], [70, "BUYER 70"], [90, "OWNER 90"]];
  return (
    <Svg label="A number line from 30 to 90 with the stable price range from 50 to 70 highlighted">
      <path d="M40 80H360" />
      <rect x={x(50)} y="72" width={x(70) - x(50)} height="16" className="fig-acc fig-fill" />
      {pts.map(([v, s]) => (
        <g key={v}>
          <circle cx={x(v)} cy="80" r="5" className={v === 50 || v === 70 ? "fig-acc" : ""} style={{ fill: "var(--bg)" }} />
          <T x={x(v)} y={112}>{s}</T>
        </g>
      ))}
      <T x={200} y={50} acc>STABLE PRICES 50 TO 70</T>
    </Svg>
  );
}

function C7Cycle() {
  return (
    <Svg label="Ada, Ben and Cy each point to the next person's house, forming a loop that trades at once">
      <Defs />
      <circle cx="200" cy="30" r="20" />
      <circle cx="116" cy="94" r="20" />
      <circle cx="284" cy="94" r="20" />
      <T x={200} y={33}>ADA</T>
      <T x={116} y={97}>BEN</T>
      <T x={284} y={97}>CY</T>
      <Arrow d="M186 47L132 78" acc />
      <Arrow d="M140 98H260" acc />
      <Arrow d="M268 78L214 47" acc />
      <T x={200} y={142}>EACH TAKES THE HOUSE THEY POINT TO</T>
    </Svg>
  );
}

function C7Tests() {
  const up = (x: number) => <Arrow d={`M${x} 72V36`} acc />;
  return (
    <Svg label="The ordinary core needs everyone to gain; the strong core needs nobody to lose and one to gain">
      <Defs />
      {[60, 100, 140].map((x) => (
        <g key={x}>
          <circle cx={x} cy="88" r="14" />
          {up(x)}
        </g>
      ))}
      <T x={100} y={134}>ORDINARY CORE</T>
      <path className="fig-dash" d="M200 20V140" />
      {[260, 300, 340].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="88" r="14" />
          {i < 2 ? up(x) : <path d={`M${x - 8} 50H${x + 8}M${x - 8} 58H${x + 8}`} />}
        </g>
      ))}
      <T x={300} y={134}>STRONG CORE</T>
    </Svg>
  );
}

function C7Median() {
  return (
    <Svg label="Voters at 10, 20 and 30: any move below or above 20 is opposed by a majority, so 20 wins">
      <path d="M40 84H360" />
      <circle cx="80" cy="84" r="7" />
      <circle cx="320" cy="84" r="7" />
      <Diamond x={200} y={84} r={10} />
      <Cross x={140} y={84} r={5} />
      <Cross x={260} y={84} r={5} />
      <T x={140} y={62}>BELOW 20</T>
      <T x={260} y={62}>ABOVE 20</T>
      <T x={200} y={36} acc>20 WINS</T>
      {[80, 200, 320].map((x, i) => (
        <g key={x}>
          <T x={x} y={116}>{["10", "20", "30"][i]}</T>
          <T x={x} y={132}>{["LEFT", "MIDDLE", "RIGHT"][i]}</T>
        </g>
      ))}
    </Svg>
  );
}

function C7Threshold() {
  return (
    <Svg label="With a simple majority any two of three voters can replace the policy; with unanimity all three must agree">
      {[[100, 30], [64, 90], [136, 90]].map(([x, y]) => <circle key={`l${x}`} cx={x} cy={y} r="11" />)}
      <path className="fig-acc" d="M76 90H124" />
      <T x={100} y={134}>ANY TWO CAN BLOCK</T>
      <path className="fig-dash" d="M200 20V140" />
      {[[300, 30], [264, 90], [336, 90]].map(([x, y]) => <circle key={`r${x}`} cx={x} cy={y} r="11" />)}
      <path className="fig-acc" d="M293 41L270 79M307 41L330 79M276 90H324" />
      <T x={300} y={134}>ALL THREE MUST AGREE</T>
    </Svg>
  );
}

function C7Checks() {
  return (
    <Svg label="Two checks: one person who would rather stay single, and one pair who prefer each other">
      <Defs />
      <circle cx="90" cy="56" r="20" />
      <Cross x={138} y={56} />
      <T x={114} y={104}>ONE PERSON</T>
      <T x={114} y={122}>RATHER SINGLE</T>
      <path className="fig-dash" d="M200 20V140" />
      <circle cx="256" cy="56" r="20" />
      <circle cx="344" cy="56" r="20" />
      <Arrow d="M280 48H320" acc />
      <Arrow d="M320 64H280" acc />
      <T x={300} y={104}>ONE PAIR</T>
      <T x={300} y={122}>PREFER ONE ANOTHER</T>
    </Svg>
  );
}

function C7Hold() {
  return (
    <Svg label="Proposer X1 proposes to Y2 and is held, is released when Y2 prefers X2, then proposes to Y1 and is held">
      <Defs />
      {[[60, 40, "X1"], [60, 100, "X2"], [340, 40, "Y1"], [340, 100, "Y2"]].map(([x, y, s]) => (
        <g key={s as string}>
          <circle cx={x as number} cy={y as number} r="17" />
          <T x={x as number} y={(y as number) + 3}>{s as string}</T>
        </g>
      ))}
      <Arrow d="M78 46L322 94" dash />
      <Cross x={200} y={70} r={5} />
      <Arrow d="M78 100H322" />
      <Arrow d="M78 40H322" acc />
      <T x={200} y={30} acc>3 HELD</T>
      <T x={200} y={118}>2 HELD</T>
      <T x={252} y={64} a="start">1 RELEASED</T>
      <T x={200} y={144}>HOLD NOW, DECIDE LATER</T>
    </Svg>
  );
}

function C7Sides() {
  return (
    <Svg label="Two ways to run the same matching: side X proposes, or side Y proposes">
      <Defs />
      {[[50, 40], [50, 90], [150, 40], [150, 90]].map(([x, y]) => <circle key={`a${x}${y}`} cx={x} cy={y} r="11" />)}
      <T x={50} y={66}>X</T>
      <T x={150} y={66}>Y</T>
      <Arrow d="M64 40H134" acc />
      <Arrow d="M64 90H134" acc />
      <T x={100} y={134}>X PROPOSES</T>
      <path className="fig-dash" d="M200 20V140" />
      {[[250, 40], [250, 90], [350, 40], [350, 90]].map(([x, y]) => <circle key={`b${x}${y}`} cx={x} cy={y} r="11" />)}
      <T x={250} y={66}>X</T>
      <T x={350} y={66}>Y</T>
      <Arrow d="M336 40H266" acc />
      <Arrow d="M336 90H266" acc />
      <T x={300} y={134}>Y PROPOSES</T>
    </Svg>
  );
}

/** The closing diagram is real HTML, so its words wrap and scale with the text size. It reuses the decision diagram's classes. */
function C7Deal() {
  const cell = (t: string, d: string) => (
    <div className="dg-cell">
      <strong>{t}</strong>
      <span>{d}</span>
    </div>
  );
  return (
    <div className="dg" role="group" aria-label="An agreement is tested through groups, outside options, the blocking test and the core">
      <div className="dg-root">
        <span className="dg-diamond" aria-hidden="true" />
        THE AGREEMENT
      </div>
      <div className="dg-grid">
        {cell("Groups", "Who can act alone or team up?")}
        {cell("Outside options", "What could each group secure if it left?")}
        {cell("Blocking test", "Could every member of a group gain?")}
        {cell("The core", "Keep only deals that no group can block.")}
      </div>
    </div>
  );
}

function Bars({ x0, base = 108, vals, k, names, acc = [], gap = 34, w = 22 }: { x0: number; base?: number; vals: number[]; k: number; names: string[]; acc?: number[]; gap?: number; w?: number }) {
  return (
    <g>
      <path d={`M${x0 - 12} ${base}H${x0 + (vals.length - 1) * gap + w + 12}`} />
      {vals.map((v, i) => (
        <g key={i}>
          <rect x={x0 + i * gap} y={base - Math.max(v * k, 1.5)} width={w} height={Math.max(v * k, 1.5)} className={`${acc.includes(i) ? "fig-acc " : ""}fig-fill`} />
          <T x={x0 + i * gap + w / 2} y={base + 16}>{names[i]!}</T>
        </g>
      ))}
    </g>
  );
}

/* ---------- Chapter 8: Bayesian games ---------- */

function BgCheck() {
  return (
    <Svg label="Player 1 picks B or S. The type who wants to meet answers B, the type who wants to avoid answers S">
      <Defs />
      <circle cx="50" cy="75" r="20" />
      <T x={50} y={112}>PLAYER 1</T>
      <rect x="150" y="26" width="44" height="34" />
      <rect x="150" y="90" width="44" height="34" />
      <T x={172} y={47}>B</T>
      <T x={172} y={111}>S</T>
      <Arrow d="M72 66L148 46" acc />
      <Arrow d="M72 84L148 104" />
      <circle cx="320" cy="43" r="16" />
      <circle cx="320" cy="107" r="16" className="fig-dash" />
      <T x={320} y={75}>MEETS</T>
      <T x={320} y={139}>AVOIDS</T>
      <path className="fig-dash" d="M304 43H198M304 107H198" />
      <Diamond x={172} y={14} r={5} />
    </Svg>
  );
}

function BgTypes() {
  const cells: [number, number, string][] = [[165, 48, "BOTH"], [235, 48, "ONLY 1"], [165, 92, "ONLY 2"], [235, 92, "NEITHER"]];
  return (
    <Svg label="Four possible states. Seeing her own preference rules out two of them">
      <rect x="130" y="26" width="140" height="90" />
      <path d="M200 26V116M130 71H270" />
      {cells.map(([x, y, s]) => <T key={s} x={x} y={y + 3}>{s}</T>)}
      <Cross x={165} y={107} r={4} />
      <Cross x={235} y={107} r={4} />
      <path className="fig-acc" d="M126 22H274V74H126Z" />
      <T x={280} y={50} a="start" acc>STILL POSSIBLE</T>
      <T x={200} y={140}>EACH PLAYER SEES HER OWN TASTE</T>
    </Svg>
  );
}

function BgDefs() {
  return (
    <Svg label="A state, then a signal, then a type">
      <Defs />
      {[70, 200, 330].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="66" r="22" className={i === 2 ? "fig-acc" : ""} />
          <T x={x} y={106}>{["STATE", "SIGNAL", "TYPE"][i]!}</T>
          <T x={x} y={124} acc={i === 2}>{["WHAT IS TRUE", "WHAT YOU SEE", "WHAT YOU DO"][i]!}</T>
        </g>
      ))}
      <Arrow d="M96 66H172" />
      <Arrow d="M226 66H302" acc />
    </Svg>
  );
}

function BgNews() {
  return (
    <Svg label="Player 2 earns 2 without the state and only a little with it, because Player 1 responds">
      <Bars x0={130} vals={[2, 0.6]} k={30} names={["NO STATE", "THE STATE"]} acc={[1]} gap={110} w={40} />
      <Cross x={281} y={74} r={6} />
      <T x={371} y={30} a="end" acc>KNOWS MORE, EARNS LESS</T>
    </Svg>
  );
}

function BgChain() {
  return (
    <Svg label="Doubt about what the other knows spreads from the first state to the third">
      <Defs />
      {[80, 200, 320].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="80" r="22" className={i === 2 ? "fig-acc" : ""} />
          <T x={x} y={84}>{["α", "β", "γ"][i]!}</T>
        </g>
      ))}
      <path className="fig-dash" d="M58 54V44H222V54" />
      <T x={140} y={34}>PLAYER 2 PLAYS R</T>
      <path className="fig-dash" d="M178 106V116H342V106" />
      <T x={260} y={134}>PLAYER 1 PLAYS R</T>
      <Arrow d="M224 80H294" acc />
    </Svg>
  );
}

function BgFirms() {
  return (
    <Svg label="Firm 1 picks one output without knowing whether its rival has low or high cost">
      <Defs />
      <circle cx="56" cy="75" r="22" className="fig-acc" />
      <T x={56} y={112}>FIRM 1</T>
      <rect x="160" y="62" width="40" height="26" />
      <T x={180} y={79}>q₁</T>
      <Arrow d="M80 75H156" acc />
      <circle cx="320" cy="38" r="16" />
      <circle cx="320" cy="112" r="16" />
      <T x={320} y={64}>FIRM 2 LOW</T>
      <T x={320} y={138}>FIRM 2 HIGH</T>
      <path className="fig-dash" d="M204 70L304 40M204 82L304 110" />
    </Svg>
  );
}

function BgStates() {
  const c: [number, number, string][] = [[110, 30, "L0"], [210, 30, "L1"], [110, 80, "H0"], [210, 80, "H1"]];
  return (
    <Svg label="Four states. An uninformed Firm 1 cannot tell L0 from H0, and a low-cost Firm 2 cannot tell L0 from L1">
      <g transform="translate(-70 0)">
        {c.map(([x, y, s]) => (
          <g key={s}>
            <rect x={x} y={y} width="80" height="40" />
            <T x={x + 40} y={y + 24}>{s}</T>
          </g>
        ))}
        <rect x="104" y="24" width="92" height="102" rx="10" className="fig-acc" />
        <rect x="104" y="24" width="198" height="52" rx="10" className="fig-dash" />
      </g>
      <T x={250} y={62} a="start" acc>FIRM 1: THIS COLUMN</T>
      <T x={250} y={100} a="start">FIRM 2 LOW: THIS ROW</T>
    </Svg>
  );
}

function BgPivot() {
  return (
    <Svg label="Your payment changes the outcome only when none of the others pays">
      <Defs />
      <circle cx="60" cy="75" r="22" className="fig-acc" />
      <T x={60} y={112}>YOU</T>
      {[150, 200, 250].map((x) => (
        <g key={x}>
          <circle cx={x} cy="75" r="16" className="fig-dash" />
          <Cross x={x} y={75} r={5} />
        </g>
      ))}
      <T x={200} y={112}>NOBODY ELSE PAYS</T>
      <Arrow d="M276 75H334" acc />
      <rect x="338" y="62" width="26" height="26" className="fig-acc" />
      <T x={200} y={30} acc>ONLY THEN YOUR ENVELOPE MATTERS</T>
    </Svg>
  );
}

function BgCutoff() {
  return (
    <Svg label="A value line with a cutoff. Below it you wait, above it you pay">
      <path d="M40 80H360" />
      <T x={140} y={62}>WAIT</T>
      <T x={310} y={62} acc>PAY</T>
      <Diamond x={240} y={80} r={9} />
      <T x={240} y={112} acc>V*</T>
      <T x={40} y={104} a="start">LOW VALUE</T>
      <T x={360} y={104} a="end">HIGH VALUE</T>
    </Svg>
  );
}

function BgFormats() {
  const bids = [1.2, 3, 2];
  const group = (x0: number, level: number, title: string, acc: boolean) => (
    <g>
      <Bars x0={x0} base={100} vals={bids} k={22} names={["", "", ""]} gap={32} w={20} acc={acc ? [1] : []} />
      <path className={acc ? "fig-acc fig-dash" : "fig-dash"} d={`M${x0 - 6} ${100 - level * 22}H${x0 + 84}`} />
      <T x={x0 + 40} y={130} acc={acc}>{title}</T>
    </g>
  );
  return (
    <Svg label="In a first-price auction the winner pays their own bid. In a second-price auction the winner pays the next-highest bid">
      {group(50, 3, "FIRST: OWN BID", true)}
      {group(250, 2, "SECOND: NEXT-HIGHEST", false)}
    </Svg>
  );
}

function BgShade() {
  return (
    <Svg label="Expected payoff rises and then falls as the bid grows, and peaks at half the value">
      <path d="M30 110H370" />
      <path d="M40 110Q190 -10 340 110" />
      <Diamond x={190} y={50} r={8} />
      <T x={190} y={132} acc>BID = V / 2</T>
      <T x={40} y={28} a="start">EXPECTED PAYOFF</T>
      <T x={370} y={128} a="end">BID</T>
    </Svg>
  );
}

function BgWinner() {
  return (
    <Svg label="If you win, the rival's signal must lie below a cutoff">
      <path d="M40 80H360" />
      <path className="fig-acc" d="M40 80H200" />
      <circle cx="200" cy="80" r="5" className="fig-fill" />
      <T x={120} y={58} acc>THE RIVAL’S SIGNAL</T>
      <T x={120} y={104} acc>IS BELOW THE CUTOFF</T>
      <T x={200} y={128}>CUTOFF</T>
      <Cross x={290} y={80} r={6} />
      <T x={290} y={58}>NOT HERE</T>
    </Svg>
  );
}

function BgSpectrum() {
  return (
    <Svg label="Three neighbouring licences whose values depend on each other">
      <Defs />
      {[70, 175, 280].map((x) => <rect key={x} x={x} y="56" width="50" height="34" />)}
      <Arrow d="M122 73H173" acc dash />
      <Arrow d="M227 73H278" acc dash />
      <path className="fig-acc" d="M70 56H120V90H70Z" />
      <T x={95} y={112}>REGION</T>
      <T x={200} y={112}>NEIGHBOR</T>
      <T x={305} y={112}>NEIGHBOR</T>
      <T x={200} y={30} acc>ONE VALUE DEPENDS ON THE NEXT</T>
    </Svg>
  );
}

function BgVote() {
  return (
    <Svg label="A juror matters only when every other juror votes to convict">
      {[60, 130, 200, 270, 340].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="80" r="18" className={i === 2 ? "fig-acc" : ""} />
          <T x={x} y={84}>{i === 2 ? "YOU" : "C"}</T>
        </g>
      ))}
      <Diamond x={200} y={38} r={7} />
      <T x={200} y={134}>ALL OTHERS CONVICT</T>
      <T x={200} y={22} acc>PIVOTAL</T>
    </Svg>
  );
}

function BgJury() {
  return (
    <Svg label="One innocence signal alone gives a probability of guilt of 0.20. Adding eleven guilt signals pushes it near 1">
      <Bars x0={110} base={120} vals={[0.2, 1]} k={90} names={["ONE SIGNAL", "PLUS 11 GUILT"]} acc={[1]} gap={130} w={40} />
      <T x={130} y={96}>0.20</T>
      <T x={260} y={22} acc>{"> 0.999999"}</T>
    </Svg>
  );
}

function BgMax() {
  return (
    <Svg label="Four rival valuations. The highest one is the one that matters">
      <Bars x0={60} vals={[2, 3.4, 1.2, 2.6]} k={22} names={["R", "R", "R", "R"]} acc={[1]} gap={44} w={26} />
      <path className="fig-dash" d="M50 33H214" />
      <T x={238} y={37} a="start" acc>X: THE HIGHEST RIVAL</T>
    </Svg>
  );
}

function BgEquiv() {
  return (
    <Svg label="First price and second price give the same expected bill">
      <circle cx="112" cy="70" r="46" />
      <circle cx="288" cy="70" r="46" />
      <T x={112} y={74}>FIRST PRICE</T>
      <T x={288} y={74}>SECOND PRICE</T>
      <path className="fig-acc" d="M182 62H218M182 78H218" />
      <T x={200} y={142} acc>SAME EXPECTED BILL</T>
    </Svg>
  );
}

/* ---------- Chapter 9: strictly competitive games ---------- */

function ScFloor() {
  return (
    <Svg label="The smallest payoff for each demand. A demand of 5 or 6 has the highest floor">
      <Bars x0={60} vals={[4, 5, 4, 1]} k={14} names={["$4", "$5 / $6", "$7", "$10"]} acc={[1]} gap={80} w={34} />
      <T x={370} y={26} a="end" acc>HIGHEST FLOOR</T>
    </Svg>
  );
}

function ScTarget() {
  return (
    <Svg label="Each fixed move can be punished by one reply, leaving a payoff of minus one">
      <T x={170} y={30}>LEFT</T>
      <T x={250} y={30}>RIGHT</T>
      <T x={122} y={64} a="end">TOP</T>
      <T x={122} y={104} a="end">BOTTOM</T>
      <rect x="130" y="40" width="160" height="80" />
      <path d="M210 40V120M130 80H290" />
      <T x={170} y={64}>2</T>
      <Cross x={250} y={60} r={6} />
      <Cross x={170} y={100} r={6} />
      <T x={250} y={104}>1</T>
      <T x={210} y={142} acc>−1 IS THE TARGET</T>
    </Svg>
  );
}

function ScCross() {
  return (
    <Svg label="Two lines of expected payoff cross when the chance of Top is 0.4">
      <path d="M50 20V128H340" />
      <path d="M60 120L340 30" />
      <path d="M60 60L340 120" />
      <Diamond x={172} y={84} r={8} />
      <T x={346} y={34} a="start">LEFT</T>
      <T x={346} y={124} a="start">RIGHT</T>
      <T x={172} y={142} acc>P = 0.4</T>
    </Svg>
  );
}

function ScLottery() {
  return (
    <Svg label="A sure payoff beside a lottery with a sixty percent and a forty percent branch">
      <rect x="40" y="52" width="70" height="46" />
      <T x={75} y={79}>SURE</T>
      <T x={160} y={79}>OR</T>
      <rect x="200" y="62" width="72" height="30" className="fig-acc" />
      <rect x="272" y="62" width="48" height="30" className="fig-dash" />
      <T x={236} y={82} acc>60%</T>
      <T x={296} y={82}>40%</T>
      <T x={260} y={118} acc>THE LOTTERY CAN SWAP THE RANKING</T>
    </Svg>
  );
}

function ScBounds() {
  return (
    <Svg label="The floor rises and the ceiling falls until they meet at the value of the game">
      <Defs />
      <path className="fig-dash" d="M200 14V136" />
      <Arrow d="M150 120L150 80" acc />
      <Arrow d="M250 20L250 62" />
      <Diamond x={200} y={72} r={8} />
      <T x={150} y={136}>FLOOR</T>
      <T x={250} y={14}>CEILING</T>
      <T x={232} y={104} a="start" acc>VALUE OF THE GAME</T>
    </Svg>
  );
}

function ScMix() {
  return (
    <Svg label="Player 1 trades through six three-eighths of the time and through seven five-eighths of the time">
      <rect x="40" y="52" width="120" height="34" className="fig-dash" />
      <rect x="160" y="52" width="200" height="34" className="fig-acc" />
      <T x={100} y={73}>THROUGH 6: 3/8</T>
      <T x={260} y={73} acc>THROUGH 7: 5/8</T>
      <T x={200} y={116}>PLAYER 1 MIXES</T>
    </Svg>
  );
}

function ScReply() {
  return (
    <Svg label="At a one-quarter chance of Top, Left pays 3.75. At one third, both replies pay 4">
      <Bars x0={50} base={110} vals={[3.75, 4.5]} k={16} names={["LEFT", "RIGHT"]} gap={46} w={26} />
      <T x={89} y={142}>25%</T>
      <Bars x0={240} base={110} vals={[4, 4]} k={16} names={["LEFT", "RIGHT"]} acc={[0, 1]} gap={46} w={26} />
      <T x={279} y={142} acc>ONE THIRD</T>
    </Svg>
  );
}

function ScPlay() {
  return (
    <Svg label="The prediction is forty percent. Player 1 played J thirty-six percent of the time and Player 2 forty-three percent">
      <Bars x0={130} base={112} vals={[36.2, 42.6]} k={1.4} names={["PLAYER 1", "PLAYER 2"]} gap={80} w={40} />
      <path className="fig-acc fig-dash" d="M70 56H330" />
      <T x={330} y={46} a="end" acc>PREDICTED 40%</T>
    </Svg>
  );
}

/* ---------- Chapter 10: rationalizability ---------- */

function RzAsk() {
  return (
    <Svg label="Nash equilibrium asks whether the strategies fit together. Rationalizability asks whether the reasoning does">
      <Defs />
      <circle cx="60" cy="64" r="16" />
      <circle cx="130" cy="64" r="16" />
      <Arrow d="M78 58H112" />
      <Arrow d="M112 70H78" />
      <Diamond x={95} y={32} r={6} />
      <T x={95} y={116}>NASH EQUILIBRIUM</T>
      <path className="fig-dash" d="M190 20V130" />
      {[250, 310, 370].map((x) => <circle key={x} cx={x} cy="64" r="14" className="fig-acc" />)}
      <Arrow d="M284 64H264" acc />
      <Arrow d="M344 64H324" acc />
      <T x={310} y={116} acc>RATIONALIZABILITY</T>
    </Svg>
  );
}

function RzPot() {
  return (
    <Svg label="Two people each name a demand. If the demands fit inside the four dollar pot, both are paid in full">
      <circle cx="50" cy="75" r="20" />
      <circle cx="350" cy="75" r="20" />
      <rect x="170" y="48" width="60" height="54" />
      <T x={200} y={79}>$4 POT</T>
      <path className="fig-dash" d="M72 75H168M328 75H232" />
      <T x={120} y={66}>$1</T>
      <T x={280} y={66}>$3</T>
      <Diamond x={200} y={32} r={6} />
      <T x={200} y={128}>THE DEMANDS FIT</T>
    </Svg>
  );
}

function RzDemands() {
  return (
    <Svg label="Demands of zero and one dollars are never a best response. Two, three and four are">
      {[0, 1, 2, 3, 4].map((i) => {
        const cx = 60 + i * 66;
        return (
          <g key={i}>
            <rect x={cx - 24} y="56" width="48" height="40" className={i > 1 ? "fig-acc" : "fig-dash"} />
            <T x={cx} y={80}>{`$${i}`}</T>
            {i < 2 && <Cross x={cx} y={38} r={6} />}
          </g>
        );
      })}
      <T x={93} y={124}>NEVER BEST</T>
      <T x={258} y={124} acc>STILL IN PLAY</T>
    </Svg>
  );
}

function RzRounds() {
  const rows = [[0, 1], [0, 1, 4], [0, 1, 3, 4]];
  return (
    <Svg label="Each round of reasoning removes more demands until only two dollars is left">
      {rows.map((cut, r) => (
        <g key={r}>
          {[0, 1, 2, 3, 4].map((i) => {
            const cx = 60 + i * 66;
            const y = 22 + r * 40;
            return cut.includes(i) ? <Cross key={i} x={cx} y={y} r={5} /> : <g key={i}><rect x={cx - 20} y={y - 11} width="40" height="22" className={r === 2 ? "fig-acc" : ""} />{r === 2 && <Diamond x={cx} y={y} r={5} />}</g>;
          })}
        </g>
      ))}
      <T x={200} y={144}>ONE ROUND CHANGES THE NEXT</T>
    </Svg>
  );
}

function RzChain() {
  return (
    <Svg label="A move is justified by a belief, which is justified by a belief about a belief, and the chain never runs out">
      <Defs />
      {[60, 140, 220, 300].map((x) => <circle key={x} cx={x} cy="70" r="18" className={x === 60 ? "fig-acc" : ""} />)}
      <Arrow d="M122 70H80" />
      <Arrow d="M202 70H160" />
      <Arrow d="M282 70H240" />
      <Arrow d="M366 70H322" dash />
      <T x={60} y={108} acc>MY MOVE</T>
      <T x={140} y={108}>THEIR BELIEF</T>
      <T x={220} y={108}>MY BELIEF</T>
      <T x={300} y={108}>AND SO ON</T>
    </Svg>
  );
}

function RzLoop() {
  const sq: [number, number, string][] = [[160, 40, "TOP"], [260, 40, "RIGHT"], [260, 105, "BOTTOM"], [160, 105, "LEFT"]];
  return (
    <Svg label="Top is best against Right, Right against Bottom, Bottom against Left and Left against Top">
      <Defs />
      {sq.map(([x, y, s]) => (
        <g key={s}>
          <rect x={x - 30} y={y - 15} width="60" height="30" />
          <T x={x} y={y + 3}>{s}</T>
        </g>
      ))}
      <Arrow d="M194 40H226" acc />
      <Arrow d="M260 59V86" acc />
      <Arrow d="M226 105H194" acc />
      <Arrow d="M160 86V59" acc />
    </Svg>
  );
}

function RzMix() {
  return (
    <Svg label="Against each row, an equal mix of Left and Center pays 1.5, which beats Right's 1">
      <Bars x0={40} base={100} vals={[3, 0, 1, 1.5]} k={20} names={["L", "C", "R", "MIX"]} acc={[3]} gap={34} w={22} />
      <T x={92} y={138}>AGAINST TOP</T>
      <Bars x0={230} base={100} vals={[0, 3, 1, 1.5]} k={20} names={["L", "C", "R", "MIX"]} acc={[3]} gap={34} w={22} />
      <T x={282} y={138}>AGAINST BOTTOM</T>
    </Svg>
  );
}

function RzDelete() {
  return (
    <Svg label="Delete column Bach, then row Bach, then column Book. Stravinsky and Stravinsky remain">
      <T x={170} y={20}>BACH</T>
      <T x={240} y={20}>STRAVINSKY</T>
      <T x={310} y={20}>BOOK</T>
      <T x={128} y={54} a="end">BACH</T>
      <T x={128} y={99} a="end">STRAVINSKY</T>
      <rect x="135" y="28" width="210" height="90" />
      <path d="M205 28V118M275 28V118M135 73H345" />
      <Cross x={170} y={50} r={6} />
      <Cross x={170} y={95} r={6} />
      <Cross x={240} y={50} r={6} />
      <Cross x={310} y={50} r={6} />
      <Cross x={310} y={95} r={6} />
      <Diamond x={240} y={95} r={9} />
      <T x={200} y={142} acc>THE LAST PAIR</T>
    </Svg>
  );
}

function RzCut() {
  return (
    <Svg label="Compare, cut, recheck, and repeat until the set stops changing">
      <Defs />
      {[70, 200, 330].map((x, i) => (
        <g key={x}>
          <rect x={x - 40} y="60" width="80" height="34" />
          <T x={x} y={81}>{["COMPARE", "CUT", "RECHECK"][i]!}</T>
        </g>
      ))}
      <Arrow d="M112 77H158" />
      <Arrow d="M242 77H288" />
      <Arrow d="M330 58Q200 -10 70 58" acc dash />
      <T x={200} y={124} acc>REPEAT UNTIL NOTHING CHANGES</T>
    </Svg>
  );
}

function RzTie() {
  return (
    <Svg label="Top beats Bottom against Left and ties it against Right">
      <Bars x0={70} base={104} vals={[1, 0]} k={50} names={["TOP", "BOTTOM"]} acc={[0]} gap={50} w={26} />
      <T x={101} y={140}>AGAINST LEFT</T>
      <Bars x0={250} base={104} vals={[0, 0]} k={50} names={["TOP", "BOTTOM"]} gap={50} w={26} />
      <T x={281} y={140}>AGAINST RIGHT</T>
      <T x={281} y={66} acc>A TIE</T>
    </Svg>
  );
}

function RzOrder() {
  return (
    <Svg label="Two different orders of weak deletion end in two different places">
      <Defs />
      <rect x="22" y="58" width="44" height="34" />
      <T x={44} y={79}>START</T>
      <Arrow d="M66 68L206 38" />
      <Arrow d="M66 82L206 112" />
      <T x={120} y={36}>LEFT FIRST</T>
      <T x={120} y={134}>RIGHT FIRST</T>
      <Arrow d="M216 36H318" dash />
      <Arrow d="M216 114H318" dash />
      <circle cx="350" cy="36" r="16" className="fig-acc" />
      <circle cx="350" cy="114" r="16" />
      <T x={350} y={75} acc>NOT THE SAME</T>
    </Svg>
  );
}

function RzCard() {
  return (
    <Svg label="Accepting a low number can never win, one number after another, until only the top is left">
      <Defs />
      {[1, 2, 3, 4, 5, 6].map((n, i) => {
        const cx = 40 + i * 64;
        return (
          <g key={n}>
            <circle cx={cx} cy="64" r="15" className={n === 6 ? "fig-acc" : "fig-dash"} />
            <T x={cx} y={68}>{String(n)}</T>
            {i < 5 && <Arrow d={`M${cx + 18} 64H${cx + 46}`} dash />}
          </g>
        );
      })}
      <T x={136} y={110}>ACCEPTING CAN’T WIN</T>
      <T x={360} y={132} a="end" acc>ONLY THE TOP SURVIVES</T>
    </Svg>
  );
}

/** The closing diagram of a chapter. Real HTML, so its words wrap and scale with the text size. */
function Ideas({ label, items }: { label: string; items: [string, string][] }) {
  return (
    <div className="dg" role="group" aria-label={label}>
      <div className="dg-root">
        <span className="dg-diamond" aria-hidden="true" />
        THE GAME
      </div>
      <div className="dg-grid">
        {items.map(([t, d]) => (
          <div className="dg-cell" key={t}>
            <strong>{t}</strong>
            <span>{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const IDEAS: Record<IdeasId, { label: string; items: [string, string][] }> = {
  bgIdeas: {
    label: "A Bayesian game: state, signal, belief and best response",
    items: [
      ["State", "What could be true, including what others know?"],
      ["Signal", "Which possibilities can you rule out?"],
      ["Belief", "How likely are the remaining possibilities? What does winning or being pivotal reveal?"],
      ["Best response", "Which action pays most on average against the other types’ plans?"],
    ],
  },
  scIdeas: {
    label: "Strictly competitive games: floor, mix, opposition and value",
    items: [
      ["Find the floor", "For each strategy, ask how low the other player can push your expected payoff."],
      ["Try a mix", "A mix can improve the guarantee when every fixed move has a weak spot."],
      ["Check opposition", "Are both players’ rankings reversed, including over lotteries?"],
      ["Find the value", "When one side’s floor meets the other’s ceiling, neither can gain by switching."],
    ],
  },
  rzIdeas: {
    label: "Rationalizability: belief, first deletion, repeat and check ties",
    items: [
      ["Belief", "Best replies are relative to what you think others might do."],
      ["First deletion", "Remove actions that cannot be best under any belief."],
      ["Repeat", "The surviving options now set the bounds of the next round."],
      ["Check ties", "Weak deletions can produce different survivors in different orders."],
    ],
  },
};

type MapId = Exclude<FigureId, DecisionId | IdeasId | "c2Plan" | "c3Rule" | "c4Map" | "c5Map" | "c6Read" | "c7Deal">;

const MAP: Record<MapId, () => ReactNode> = {
  cafes: Cafes,
  tennis: Tennis,
  maps: Maps,
  message: Message,
  timeline: Timeline,
  menu: Menu,
  ranking: Ranking,
  scorecards: Scorecards,
  gap: Gap,
  special: Special,
  decoy: Decoy,
  models: Models,
  pairs: Pairs,
  sum: Sum,
  partition: Partition,
  interval: Interval,
  curves: Curves,
  ties: Ties,
  deviate: Deviate,
  discountSum: DiscountSum,
  dice: Dice,
  lottery: Lottery,
  cdf: Cdf,
  bayes: Bayes,
  proof: Proof,
  mutants: Mutants,
  starts: Starts,
  pureTest: PureTest,
  hawkDove: HawkDove,
  mixedMutant: MixedMutant,
  sameRate: SameRate,
  roles: Roles,
  siblings: Siblings,
  genes: Genes,
  kinship: Kinship,
  wasps: Wasps,
  push: Push,
  oneRound: OneRound,
  discount: Discount,
  patience: Patience,
  punish: Punish,
  copy: Copy,
  corners: Corners,
  floor: Floor,
  histories: Histories,
  triggers: Triggers,
  echo: Echo,
  minmax: Minmax,
  states: States,
  check: Check,
  c2Model: C2Model,
  c2Held: C2Held,
  c2Sentence: C2Sentence,
  c2Concerts: C2Concerts,
  c2Pennies: C2Pennies,
  c2Stag: C2Stag,
  c2Switch: C2Switch,
  c2Stars: C2Stars,
  c2Park: C2Park,
  c2Replace: C2Replace,
  c2Cross: C2Cross,
  c2Ballot: C2Ballot,
  c2Median: C2Median,
  c2Symmetry: C2Symmetry,
  c3Coins: C3Coins,
  c3Reply: C3Reply,
  c3Lottery: C3Lottery,
  c3Split: C3Split,
  c3Tie: C3Tie,
  c3Concerts: C3Concerts,
  c3Solve: C3Solve,
  c3Dominated: C3Dominated,
  c3Trust: C3Trust,
  c3Interior: C3Interior,
  c3Walkers: C3Walkers,
  c3Call: C3Call,
  c3Group: C3Group,
  c3Learn: C3Learn,
  c3Support: C3Support,
  c3AllPay: C3AllPay,
  c3Scale: C3Scale,
  c4Entry: C4Entry,
  c4History: C4History,
  c4Back: C4Back,
  c4Plans: C4Plans,
  c4Strategic: C4Strategic,
  c4Subgame: C4Subgame,
  c4Tie: C4Tie,
  c4Solve: C4Solve,
  c4Ties: C4Ties,
  c4Finite: C4Finite,
  c4Effort: C4Effort,
  c5Offer: C5Offer,
  c5Zero: C5Zero,
  c5Cologne: C5Cologne,
  c5Effort: C5Effort,
  c5Reply: C5Reply,
  c5Timing: C5Timing,
  c5Bills: C5Bills,
  c5Match: C5Match,
  c5Race: C5Race,
  c5Rival: C5Rival,
  c5Debt: C5Debt,
  c6Setup: C6Setup,
  c6Backward: C6Backward,
  c6Entry: C6Entry,
  c6Ballot: C6Ballot,
  c6Credit: C6Credit,
  c6Chance: C6Chance,
  c6Mistake: C6Mistake,
  c7Split: C7Split,
  c7Outside: C7Outside,
  c7Majority: C7Majority,
  c7Marginal: C7Marginal,
  c7Rules: C7Rules,
  c7Trade: C7Trade,
  c7Range: C7Range,
  c7Cycle: C7Cycle,
  c7Tests: C7Tests,
  c7Median: C7Median,
  c7Threshold: C7Threshold,
  c7Checks: C7Checks,
  c7Hold: C7Hold,
  c7Sides: C7Sides,
  bgCheck: BgCheck,
  bgTypes: BgTypes,
  bgDefs: BgDefs,
  bgNews: BgNews,
  bgChain: BgChain,
  bgFirms: BgFirms,
  bgStates: BgStates,
  bgPivot: BgPivot,
  bgCutoff: BgCutoff,
  bgFormats: BgFormats,
  bgShade: BgShade,
  bgWinner: BgWinner,
  bgSpectrum: BgSpectrum,
  bgVote: BgVote,
  bgJury: BgJury,
  bgMax: BgMax,
  bgEquiv: BgEquiv,
  scFloor: ScFloor,
  scTarget: ScTarget,
  scCross: ScCross,
  scLottery: ScLottery,
  scBounds: ScBounds,
  scMix: ScMix,
  scReply: ScReply,
  scPlay: ScPlay,
  rzAsk: RzAsk,
  rzPot: RzPot,
  rzDemands: RzDemands,
  rzRounds: RzRounds,
  rzChain: RzChain,
  rzLoop: RzLoop,
  rzMix: RzMix,
  rzDelete: RzDelete,
  rzCut: RzCut,
  rzTie: RzTie,
  rzOrder: RzOrder,
  rzCard: RzCard,
};

export function Figure({ id }: { id: FigureId }) {
  if (id in DECISIONS) return <Decision {...DECISIONS[id as DecisionId]} />;
  if (id === "bgIdeas" || id === "scIdeas" || id === "rzIdeas") return <Ideas {...IDEAS[id]} />;
  if (id === "c2Plan") return <C2Plan />;
  if (id === "c3Rule") return <C3Rule />;
  if (id === "c4Map") return <C4Map />;
  if (id === "c5Map") return <C5Map />;
  if (id === "c6Read") return <C6Read />;
  if (id === "c7Deal") return <C7Deal />;
  const F = MAP[id as MapId];
  return <F />;
}
