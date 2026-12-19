import type { ChapterData } from "../book/types";

/**
 * Chapter 13, Repeated games: General Results (chapter 15 of Osborne’s November 2000 draft). Typed from the draft 15 pages of
 * the visual reading companion. Wording is kept as printed; the tables are rebuilt as data and the drawings are new.
 * The printed exhibits carry no number, so they are numbered 1 to 3 in order. Pages are numbered 1 to 11 with no gaps
 * (the draft pages skip one number). The `source` line keeps the pointer into the draft.
 */
export const CH13: ChapterData = {
  title: "Repeated games: General Results",
  question: "What makes a future consequence credible?",
  notes: [
    { id: 1, term: "Minmax payoff", text: "Hold the other players’ actions fixed and find my best response. Then ask which choice by the others makes that best response pay the least." },
    { id: 2, term: "Subgame perfection", text: "It asks about incentives after a deviation, not just before it." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Repeated games: General Results",
      deck: "What makes a future consequence credible?",
      source: "Draft pp. 411–420 · PDF pp. 389–398",
      blocks: [],
    },
    {
      title: "Find the floor",
      deck: "My best response still matters when everyone else makes things difficult.",
      source: "Draft pp. 411–412 · PDF pp. 389–390",
      blocks: [
        {
          t: "pair",
          a: { label: "Best response", text: "First, hold the other players’ actions fixed and find my best response. Then ask which choice by the others makes that best response pay the least. That is my pure-strategy minmax{1} payoff." },
          b: { label: "The floor", text: "In the Prisoner’s Dilemma, the other player can defect and leave me with at most 1. Defecting in response gets me that 1. Cooperating against defection gets me 0." },
        },
        {
          t: "exhibit", n: 1, title: "Two steps", tag: "", figure: "minmax",
          table: { head: ["Who chooses", "What to calculate"], rows: [["Me", "Best payoff against their fixed move"], ["The others", "Lowest of those best payoffs"]] },
        },
        { t: "takeaway", text: "In a pure-strategy Nash equilibrium of the repeated game, nobody earns below their minmax floor." },
      ],
    },
    {
      title: "A profitable move can cost you later",
      deck: "This is the logic behind the Nash folk theorem.",
      source: "Draft pp. 412–414 · PDF pp. 390–392",
      blocks: [
        {
          t: "pair",
          a: { label: "On the path", text: "Start with an action profile that pays everyone more than their minmax floor. Repeat it until the first lone deviation. Then the others can switch to actions that hold the deviator down to that floor." },
          b: { label: "After a deviation", text: "The deviator can take a higher payoff now. But if the future counts enough, the lost payoff from then on can be worth more. For targets that take several outcomes to reach, use a sequence of outcomes to approximate the desired average." },
        },
        { t: "takeaway", text: "With enough patience, any feasible target strictly above every player’s floor can be approximated in Nash equilibrium." },
      ],
    },
    {
      title: "Will anyone carry out the punishment?",
      deck: "A threat that deters at the start can still fail after someone deviates.",
      source: "Draft pp. 414–415 · PDF pp. 392–393",
      blocks: [
        {
          t: "pair",
          a: { label: "Too rewarding", text: "In Osborne’s example, the only one-shot Nash equilibrium, (A, A), pays 4 each. Returning to it rewards a player who had been earning 2 at (B, B)." },
          b: { label: "Too hard to enforce", text: "Choosing (C, C) forever has the opposite problem. Both get 0 there, and each can get 1 by switching alone. Neither player wants to carry the threat out." },
        },
        { t: "takeaway", text: "Subgame perfection{2} checks the incentives after a deviation, not just before it." },
      ],
    },
    {
      title: "Two rounds, then a reset",
      deck: "Give players a reason to finish the punishment instead of abandoning it.",
      source: "Draft pp. 415–416 · PDF pp. 393–394",
      blocks: [
        { t: "p", text: "Start by playing B. Any deviation sends both players to C for two rounds. Both must play C in both rounds to return to B. If someone deviates from C, the two-round count starts over." },
        {
          t: "exhibit", n: 2, title: "State transitions", tag: "", figure: "states",
          table: { head: ["Current state", "If both comply", "If someone deviates"], rows: [["Play B", "Stay at B", "First C round"], ["First C round", "Second C round", "First C round"], ["Second C round", "Back to B", "First C round"]] },
        },
        { t: "takeaway", text: "The return to B is what makes carrying out C worthwhile for patient players." },
      ],
    },
    {
      title: "Check all three states",
      deck: "The strictest test is at the start of punishment.",
      source: "Draft p. 416 · PDF p. 394",
      blocks: [
        { t: "p", text: "The table shows one player’s next three payoffs when the other follows the strategy and she either complies or deviates once. Later payoffs are the same in each comparison." },
        {
          t: "exhibit", n: 3, title: "One-deviation check", tag: "", figure: "check",
          table: { head: ["State", "Comply", "Deviate, then comply"], rows: [["B", "2, 2, 2", "At most 3, 0, 0"], ["First C", "0, 0, 2", "At most 1, 0, 0"], ["Second C", "0, 2, 2", "At most 1, 0, 0"]] },
        },
        { t: "takeaway", text: "At the first C, 2δ² must be at least 1. That also covers the other two states." },
      ],
    },
    {
      title: "The result is broad. It isn’t a prediction.",
      deck: "The two-player version survives the credibility test.",
      source: "Draft pp. 416–418 · PDF pp. 394–396",
      blocks: [
        {
          t: "pair",
          a: { label: "What it says", text: "For two players, Osborne states that sufficiently patient players can reach arbitrarily close to feasible payoffs strictly above both minmax floors in a subgame perfect equilibrium. The punishment must deter the original deviation without making enforcement itself unattractive." },
          b: { label: "What it doesn’t", text: "This tells us what can be sustained. It does not pick one outcome from all the feasible ones. The draft leaves a step in the general construction open and warns against extending the result to every multiplayer game." },
        },
        { t: "takeaway", text: "Existence tells you what is possible under the rules, not what people will choose." },
      ],
    },
    {
      title: "The rule that won twice",
      deck: "Start by cooperating. Then repeat the other player’s previous move.",
      source: "Draft pp. 418–419 · PDF pp. 396–397",
      blocks: [
        {
          t: "pair",
          a: { label: "The tournaments", text: "Robert Axelrod had computer strategies play the repeated Prisoner’s Dilemma against each other. Anatol Rapoport’s tit-for-tat won the first tournament. Entrants knew the first result before the second tournament. Tit-for-tat won again." },
          b: { label: "The limit", text: "That was a result against those submitted strategies. Change the starting population or which rules can enter the contest, and the winner can change. Osborne discusses settings where unconditional defection or win–stay, lose–shift can do well." },
        },
        { t: "takeaway", text: "Winning a tournament is evidence about that tournament, not proof of a universally best rule." },
      ],
    },
    {
      title: "The other fish was a reflection",
      deck: "A mirror stood in for a partner during predator inspection.",
      source: "Draft pp. 419–420 · PDF pp. 397–398",
      blocks: [
        {
          t: "pair",
          a: { label: "The experiment", text: "In Milinski’s experiment, a stickleback approached a predator behind glass. A straight mirror made its partner appear to move with it. An angled mirror made its partner appear to fall behind as it moved forward." },
          b: { label: "The interpretation", text: "The fish approached more closely with the apparent cooperator. That fits a reciprocity explanation, but the mirror cannot identify the exact strategy. Grouping or feeling safer beside another fish are competing explanations." },
        },
        { t: "takeaway", text: "The observation was closer approaches. Tit-for-tat is one interpretation, not a measurement." },
      ],
    },
    {
      title: "An ending changes what you need to ask",
      deck: "This draft names finite repetition but does not develop it.",
      source: "Draft p. 420 · PDF p. 398",
      blocks: [
        { t: "p", text: "Section 15.3 is marked “To be written.” The chapter’s results above are about infinite repetition. A finite game has a last round; it cannot rely on a response after that round to shape current behavior." },
        { t: "takeaway", text: "Don’t carry the infinite-horizon result into a known finite ending without checking the incentives again." },
      ],
    },
    {
      title: "What repetition allows",
      deck: "Four questions about the same future.",
      source: "Draft chapter 15 · PDF pp. 389–398",
      blocks: [
        { t: "figure", figure: "putRepeat" },
        { t: "try", text: "Ask whether the response still pays when someone actually breaks the agreement." },
      ],
    },
  ],
};
