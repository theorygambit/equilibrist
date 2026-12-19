import type { ChapterData } from "../book/types";

/**
 * Edition chapter 14 is Chapter 17 of Osborne's draft, the mathematical appendix. Typed from the supplied page images;
 * wording is kept as printed, the tables are rebuilt as data and every drawing is new. Pages run 1 to 14 with no gaps.
 */
export const CH14: ChapterData = {
  title: "Appendix: Mathematics",
  question: "The notation underneath the games.",
  notes: [
    { id: 1, term: "Partition", text: "A split of everything into groups so that each item is in exactly one group. No repeats and nobody left out." },
    { id: 2, term: "Best response", text: "The best action or actions for a player, given what the others do. When two actions tie, the best response is a set of both." },
    { id: 3, term: "Expected value", text: "A weighted average: each possible payoff multiplied by its chance. It need not be a payoff you can actually receive." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Appendix: Mathematics",
      deck: "The notation underneath the games.",
      credit: "Based on the supplied draft by Martin J. Osborne",
      source: "Source draft · PDF pp. 399–411",
      blocks: [],
    },
    {
      title: "Read the symbols as instructions",
      deck: "An index is a counter, not another mystery variable.",
      source: "§§17.1–2 · PDF pp. 399–400",
      blocks: [
        {
          t: "pair",
          a: { label: "Which numbers count?", text: "A nonnegative number can be zero; a positive number cannot. If a player is allowed to bid zero, the rule is bid ≥ 0, not bid > 0." },
          b: { label: "What do we add?", text: "A sum with index i running from 2 through 4 tells you to add the second, third and fourth terms. Changing the index from i to j changes no amount." },
        },
        {
          t: "exhibit", n: 1, title: "Read out the sum", tag: "Illustrative values", figure: "sum",
          table: { head: ["Terms", "Included", "Total"], rows: [["4, 7, 10, 13", "Second to fourth", "7 + 10 + 13 = 30"]] },
        },
        { t: "takeaway", text: "Check the bounds before adding. The first and last index are included." },
      ],
    },
    {
      title: "A set is a menu, not a to-do list",
      deck: "Membership matters. Order and repetition don’t.",
      source: "§17.3 · PDF pp. 400–401",
      blocks: [
        {
          t: "pair",
          a: { label: "Membership", text: "Writing {Tea, Coffee, Tea} does not make a third option. Tea belongs to the set; the singleton set {Tea} is a subset of it. A set can also be its own subset." },
          b: { label: "Partition", text: "A partition{1} puts every item in exactly one group. Giving the same player to two teams is not a partition. Leaving a player unassigned isn’t one either." },
        },
        {
          t: "exhibit", n: 2, title: "Four players", tag: "Illustrative groups", figure: "partition",
          table: { head: ["Proposed groups", "Partition?"], rows: [["{A, B} and {C, D}", "Yes, each player appears once."], ["{A, B} and {B, C}", "No, B repeats and D is missing."]] },
        },
        { t: "takeaway", text: "If a coalition model splits players into groups, check that its groups form a partition." },
      ],
    },
    {
      title: "You don’t need to list every option",
      deck: "A condition can describe actions even when there are infinitely many.",
      source: "§17.3 · PDF pp. 400–401",
      blocks: [
        {
          t: "pair",
          a: { label: "Read after the colon", text: "Start with the set of available actions. Keep exactly those greater than 1. The colon in the exhibit means “such that” and introduces the condition each member has to satisfy." },
          b: { label: "More than one infinity", text: "Positive integers can be counted forever: 1, 2, 3, and so on. Real numbers between 0 and 1 cannot be put in one exhaustive list. Both sets are infinite." },
        },
        {
          t: "exhibit", n: 3, title: "Boundaries count", tag: "Original example", figure: "interval",
          table: { head: ["Set", "What it permits"], rows: [["{p : 0 ≤ p ≤ 1}", "Any probability, including 0 and 1."], ["{p : 0 < p < 1}", "Only probabilities between them."]] },
        },
        { t: "takeaway", text: "A model can allow every price or probability in an interval without listing any of them." },
      ],
    },
    {
      title: "A rule tells you what moves with what",
      deck: "For a numeric graph, read the input across and the result up.",
      source: "§17.4 · PDF pp. 401–403",
      blocks: [
        {
          t: "pair",
          a: { label: "A fixed change", text: "An affine rule has the form f(x) = ax + b. The slope a is the change for one extra unit of x. The intercept b is the value at x = 0. Osborne calls it linear when b = 0." },
          b: { label: "A turning point", text: "A quadratic can rise and then fall. In a payoff like x(10 – x), earning more per unit of x at first does not mean that more x always pays. The highest point is at x = 5." },
        },
        {
          t: "exhibit", n: 4, title: "Try both rules", tag: "Illustrative values", figure: "curves",
          table: { head: ["x", "2x + 3", "x(10 – x)"], rows: [["2", "7", "16"], ["5", "13", "25"], ["8", "19", "16"]] },
        },
        { t: "takeaway", text: "A payoff rule can tell you whether to keep increasing an action or stop at an interior choice." },
      ],
    },
    {
      title: "What if two answers are equally good?",
      deck: "A best response can return a set, not just a single action.",
      source: "§17.4 · PDF pp. 403–404",
      blocks: [
        {
          t: "pair",
          a: { label: "Jumps", text: "A continuous rule has no jump at the point you are checking. A discontinuity can appear when a tiny price change moves all buyers from one firm to another." },
          b: { label: "Ties", text: "If two routes to city hall are equally good, a rule returning the best routes{2} can give both. When only one is best, the output is still a set, just with one member." },
        },
        {
          t: "exhibit", n: 5, title: "Best responses", tag: "Illustrative payoffs", figure: "ties",
          table: { head: ["Payoff for A", "Payoff for B", "Best-response set"], rows: [["4", "4", "{A, B}"], ["4", "2", "{A}"]] },
        },
        { t: "takeaway", text: "When players tie between actions, keeping both options can reveal equilibria you would otherwise miss." },
      ],
    },
    {
      title: "Change one move. Leave the rest alone.",
      deck: "A profile is a list with a label for each player.",
      source: "§17.5 · PDF pp. 404–405",
      blocks: [
        {
          t: "pair",
          a: { label: "Read the original", text: "In the profile (T, L, M), player 1 picks T, player 2 picks L, and player 3 picks M. The order is meaningful because it tells us who did what." },
          b: { label: "Read the deviation", text: "The symbol a_{−i} means everybody’s action except player i’s. Writing (b_{i}, a_{−i}) inserts player i’s proposed new move and keeps everyone else where they were." },
        },
        {
          t: "exhibit", n: 6, title: "One player deviates", tag: "Osborne’s example", figure: "deviate",
          table: { head: ["Before", "Change", "After"], rows: [["(T, L, M)", "Player 2: L → R", "(T, R, M)"]] },
        },
        { t: "takeaway", text: "Nash equilibrium asks whether a player gains from exactly this kind of one-person substitution." },
      ],
    },
    {
      title: "A payoff now and a payoff later",
      deck: "A sequence keeps track of order. Discounting gives it weights.",
      source: "§17.6 · PDF p. 405",
      blocks: [
        {
          t: "pair",
          a: { label: "Each round counts", text: "Suppose a payoff of 10 repeats and the discount factor is ½. The values today are 10 this round, 5 next round, and 2.5 in the round after." },
          b: { label: "The infinite total", text: "If the same factor r multiplies each successive term, and |r| < 1, the infinite sum starting at a is a divided by 1 – r. Here that is 10 ÷ ½ = 20." },
        },
        {
          t: "exhibit", n: 7, title: "Finite vs. infinite", tag: "Illustrative payoffs", figure: "discountSum",
          table: { head: ["Rounds", "Value today"], rows: [["First three", "10 + 5 + 2.5 = 17.5"], ["All rounds", "10 ÷ (1 – ½) = 20"]] },
        },
        { t: "takeaway", text: "Use the future stream to compare repeating cooperation with a one-time gain followed by punishment." },
      ],
    },
    {
      title: "When to add, when to multiply",
      deck: "Either and both ask different probability questions.",
      source: "§§17.7.1–2 · PDF pp. 405–406",
      blocks: [
        {
          t: "pair",
          a: { label: "Add disjoint events", text: "A fair die can land on 3 or 4, but cannot do both on one roll. Add their probabilities: 1/6 + 1/6 = 1/3." },
          b: { label: "Multiply independent events", text: "For two independently rolled dice, the chance the first shows 3 and the second shows 4 is 1/6 × 1/6 = 1/36. Without independence, that multiplication need not work." },
        },
        {
          t: "exhibit", n: 8, title: "Two tests", tag: "Fair dice examples", figure: "dice",
          table: { head: ["Question", "Condition", "Operation"], rows: [["Either event?", "Can’t both happen", "Add"], ["Both events?", "Independent", "Multiply"]] },
        },
        { t: "takeaway", text: "In a mixed-strategy model, multiplying players’ action probabilities assumes their randomizations are independent." },
      ],
    },
    {
      title: "An average you may never actually see",
      deck: "Expected value weights each possible outcome by its probability.",
      source: "§17.7.3 · PDF pp. 406–407",
      blocks: [
        {
          t: "pair",
          a: { label: "Weight the payoffs", text: "Osborne’s lottery pays 12 one-third of the time, 4 half the time, and 6 one-sixth of the time. Each outcome contributes its amount multiplied by its chance." },
          b: { label: "Read the result", text: "The expected value{3} is 7. No single play pays 7. If repeated independent plays use the same odds, the average tends toward 7." },
        },
        {
          t: "exhibit", n: 9, title: "Calculate the average", tag: "Osborne’s lottery", figure: "lottery",
          table: { head: ["Payoff", "Probability", "Weighted amount"], rows: [["12", "1/3", "4"], ["4", "1/2", "2"], ["6", "1/6", "1"]] },
        },
        { t: "takeaway", text: "Expected value describes a weighted average. It is not a guaranteed payment or everyone’s preferred bet." },
      ],
    },
    {
      title: "Ask for everything up to this point",
      deck: "A cumulative distribution answers “at most x.”",
      source: "§17.7.4 · PDF p. 407",
      blocks: [
        {
          t: "pair",
          a: { label: "Count up to x", text: "For a fair die, the probability of rolling 3 or less is 3/6. The probability of rolling exactly 3 is the difference between the probabilities of 3 or less and 2 or less." },
          b: { label: "Between two cuts", text: "For a continuous draw, a single point can have zero probability. A whole interval can still have positive probability. Take the difference of the cumulative probabilities at its endpoints." },
        },
        {
          t: "exhibit", n: 10, title: "At most vs. exactly", tag: "Fair die", figure: "cdf",
          table: { head: ["What you ask", "Probability"], rows: [["At most 3", "F(3) = 3/6"], ["Exactly 3", "F(3) – F(2) = 1/6"]] },
        },
        { t: "takeaway", text: "In an auction model, a cumulative distribution can tell you the chance a rival’s valuation falls below a cutoff." },
      ],
    },
    {
      title: "A positive signal changes the denominator",
      deck: "A likelihood tells you how often a type produces a signal, not which type you have.",
      source: "§17.7.5 · PDF pp. 408–410",
      blocks: [
        {
          t: "pair",
          a: { label: "Start with 100", text: "In Osborne’s hypothetical example, 10 of 100 people carry a gene. The test is positive for 90% of carriers and 20% of noncarriers. That gives 9 positives from carriers and 18 from noncarriers." },
          b: { label: "Look only at positives", text: "Once you see a positive result, the comparison group is the 27 people testing positive. Nine carry the gene. The chance rises from 10% to one-third, not to 90%." },
        },
        {
          t: "exhibit", n: 11, title: "Recount the group", tag: "Textbook thought experiment", figure: "bayes",
          table: { head: ["Group", "Expected count", "Expected positives"], rows: [["Carriers", "10", "9"], ["Noncarriers", "90", "18"], ["Total", "100", "27"]] },
        },
        { t: "takeaway", text: "Bayes’ rule compares the joint chance of the type and signal with the total chance of that signal." },
      ],
    },
    {
      title: "What did we actually prove?",
      deck: "The order of the argument matters as much as the conclusion.",
      source: "§§17.7.5–17.8 · PDF pp. 410–411",
      blocks: [
        {
          t: "pair",
          a: { label: "If is one direction", text: "If a payoff is positive, it is nonnegative. The reverse fails at zero. To establish “if and only if,” you must show both directions." },
          b: { label: "Track the job", text: "A lemma supports a later result. A proposition is a main result, and a corollary follows from one. The labels tell you where to focus, not which rules of logic apply." },
        },
        {
          t: "exhibit", n: 12, title: "Test the reverse", tag: "Original example", figure: "proof",
          table: { head: ["Claim", "Status"], rows: [["Positive → nonnegative", "True"], ["Nonnegative → positive", "False: zero is nonnegative."]] },
        },
        { t: "takeaway", text: "A useful proof makes its assumptions and conclusions clear. Try a counterexample before assuming the reverse." },
      ],
    },
    {
      title: "Read the notation",
      deck: "Translate the symbol into a question you can answer.",
      source: "Chapter 17 · PDF pp. 399–411",
      blocks: [
        { t: "figure", figure: "notation" },
        { t: "try", text: "Take one formula from a chapter you read. List what changes, what stays fixed, and what its result actually establishes." },
      ],
    },
  ],
};
