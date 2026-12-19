import type { ChapterData } from "../book/types";

/**
 * Chapter 3, Mixed Strategy Equilibrium (draft chapter 4). Typed from the Chapter 4 pages of the visual reading
 * companion to Martin J. Osborne's November 2000 draft. Wording is kept as printed; the tables are rebuilt as data and
 * the drawings are new. Pages are numbered 1 to 19 with no gaps (the printed headers skip 02). The `source` line keeps
 * the pointer into the draft.
 */
export const CH03: ChapterData = {
  title: "Mixed Strategy Equilibrium",
  question: "When being predictable costs you.",
  notes: [
    { id: 1, term: "Von Neumann–Morgenstern preferences", text: "Each outcome gets a payoff, and the value of a lottery is the weighted average of those payoffs. The weights are probabilities." },
    { id: 2, term: "Mixed strategy", text: "A probability for every available action. Always choosing one action is the case where that action gets probability 1." },
    { id: 3, term: "Support", text: "The set of actions a player uses with positive probability." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Mixed Strategy Equilibrium",
      deck: "When being predictable costs you.",
      source: "Source · Draft pp. 97–149",
      blocks: [],
    },
    {
      title: "The move you can’t show",
      deck: "Matching Pennies has no stable pair of fixed actions.",
      source: "§4.1.2 · Fig. 98.1",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "One player wins if the coins match. The other wins if they differ. If you already know what your opponent will do, you can choose the side that gives you the result you want." },
          b: { label: "The reasoning", text: "But then your opponent would rather change. That is why every fixed pair fails the Nash test: somebody always has a profitable switch." },
        },
        {
          t: "exhibit", n: 1, title: "Matching Pennies", tag: "After Fig. 98.1", figure: "c3Coins",
          table: {
            head: ["Row / Column", "Heads", "Tails"],
            rows: [["Heads", "+1, −1", "−1, +1"], ["Tails", "−1, +1", "+1, −1"]],
          },
        },
        { t: "takeaway", text: "A predictable action is an invitation to respond." },
      ],
    },
    {
      title: "A steady pattern can vary",
      deck: "The outcome changes. The probabilities stay put.",
      source: "§§4.1.1–2, 4.3.5",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Suppose the column player picks Heads 70% of the time. The row player matches more often with Heads than Tails, so the best reply is to always choose Heads. Then column wants Tails. The 70% mix cannot be stable." },
          b: { label: "The reasoning", text: "At 50%, however, the row player matches half the time whichever face they choose. The reverse holds too: against a fair mix, column cannot do better by choosing either face." },
        },
        {
          t: "exhibit", n: 2, title: "Row’s best response", tag: "Illustrative example", figure: "c3Reply",
          table: {
            head: ["Column picks Heads", "Row best response"],
            rows: [["Less than 50%", "Always Tails"], ["Exactly 50%", "Any mix"], ["More than 50%", "Always Heads"]],
          },
        },
        { t: "takeaway", text: "Both mixes must hold up at once. Here the only equilibrium is 50–50 for each." },
      ],
    },
    {
      title: "A lottery needs more than ranks",
      deck: "What you like most does not settle how you feel about risk.",
      source: "§4.1.3 · pp. 99–102",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Say you rank a large win above a modest win above nothing. That ordering doesn’t say whether you would take a modest win for sure or a 50–50 chance of a large win or nothing." },
          b: { label: "The reasoning", text: "Osborne uses von Neumann–Morgenstern preferences{1}: each outcome gets a payoff, and the value of a lottery is the weighted average of those payoffs. The weights are probabilities." },
        },
        {
          t: "exhibit", n: 3, title: "Same ranking, two people", tag: "Illustrative example", figure: "c3Lottery",
          table: {
            head: ["In either case", "Large win", "Modest win", "Nothing"],
            rows: [["Person A", "10", "9", "0"], ["Person B", "10", "1", "0"]],
          },
        },
        { t: "takeaway", text: "The same lottery scores 5 for both. One prefers the sure win; the other prefers the gamble." },
      ],
    },
    {
      title: "Write the choices as probabilities",
      deck: "A pure strategy is a special case of a mixed strategy.",
      source: "§§4.2–4.3.2",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "A mixed strategy{2} lists a probability for every available action. A player who always goes to Bach is assigning probability 1 to Bach and 0 to Stravinsky." },
          b: { label: "The reasoning", text: "In the standard model, each player’s draw is independent of the others. To get the probability of one particular pair of moves, multiply the two probabilities." },
        },
        {
          t: "exhibit", n: 4, title: "Three ways to split", tag: "Illustrative example", figure: "c3Split",
          table: {
            head: ["Bach", "Stravinsky", "What it means"],
            rows: [["1", "0", "Always Bach"], ["2/3", "1/3", "Bach twice as likely"], ["0", "1", "Always Stravinsky"]],
          },
        },
        { t: "takeaway", text: "A strategy is the whole probability rule, not the action drawn this time." },
      ],
    },
    {
      title: "The actions you use must tie",
      deck: "Nobody can gain by changing only their own probabilities.",
      source: "§§4.3.3–4.3.7",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Hold the other players’ mixes fixed. Compute the expected payoff of each of your pure actions. Any mix you choose averages those numbers; it cannot exceed the best of them." },
          b: { label: "The reasoning", text: "So every action you actually use must earn the same top payoff. An unused action can tie, but it cannot earn more. Check both conditions for every player." },
        },
        {
          t: "exhibit", n: 5, title: "Averaging the payoffs", tag: "Illustrative example", figure: "c3Tie",
          table: {
            head: ["Expected payoff", "9", "9", "6"],
            rows: [["Candidate mix", "1/2", "1/2", "0"]],
          },
        },
        { t: "takeaway", text: "An equilibrium mix does not reward you for throwing probability at an inferior move." },
      ],
    },
    {
      title: "Two concerts, three equilibria",
      deck: "They want to meet, but prefer different plans.",
      source: "§4.3.6, 4.5",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "One person prefers Bach, the other Stravinsky. Both would rather attend together than sit in separate halls. Meeting at Bach is stable. So is meeting at Stravinsky." },
          b: { label: "The reasoning", text: "There is also a mixed equilibrium. It is not a compromise to take turns or a promise to meet. Each person adjusts the chance they choose Bach so the other person has no better move." },
        },
        {
          t: "exhibit", n: 6, title: "The concert game", tag: "Illustrative example", figure: "c3Concerts",
          table: {
            head: ["Row / Column", "Bach", "Stravinsky"],
            rows: [["Bach", "2, 1", "0, 0"], ["Stravinsky", "0, 0", "1, 2"]],
            mark: [[0, 0], [1, 1]],
          },
        },
        { t: "takeaway", text: "Neither pure equilibrium disappears when players are allowed to randomize." },
      ],
    },
    {
      title: "Solve the other player’s tie",
      deck: "Your probability is pinned down by the other person’s payoff.",
      source: "§4.3.6 · Worked example",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Let q be the chance column chooses Bach. Row gets 2q from Bach and 1 – q from Stravinsky. The tie is 2q = 1 – q, so q = 1/3." },
          b: { label: "The reasoning", text: "Let p be the chance row chooses Bach. Column gets p from Bach and 2(1 – p) from Stravinsky. The tie is p = 2(1 – p), so p = 2/3." },
        },
        {
          t: "exhibit", n: 7, title: "Who mixes, whose payoffs tie", tag: "Worked example", figure: "c3Solve",
          table: {
            head: ["Probability", "Who mixes?", "Whose payoffs tie?"],
            rows: [["p = 2/3", "Row", "Column"], ["q = 1/3", "Column", "Row"]],
          },
        },
        { t: "takeaway", text: "They meet with probability 4/9, so the mixed equilibrium can be worse than either pure one." },
      ],
    },
    {
      title: "A mix can rule out an action",
      deck: "Look beyond comparisons between two fixed moves.",
      source: "§4.4 · Original numbers",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Consider an action that pays 1 whichever of two columns the opponent picks. Action A pays 3 or 0; B pays 0 or 3. Neither fixed action beats the safe action in both columns." },
          b: { label: "The reasoning", text: "But mixing A and B evenly earns 1.5 against either column. That strictly dominates the safe action. No best response can give positive probability to the safe action." },
        },
        {
          t: "exhibit", n: 8, title: "Safe versus an even mix", tag: "Original numbers", figure: "c3Dominated",
          table: {
            head: ["Choice", "Left", "Right"],
            rows: [["Safe", "1", "1"], ["Equal A/B mix", "1.5", "1.5"]],
          },
        },
        { t: "takeaway", text: "Strict dominance can come from a mixture, even when it comes from no pure action." },
      ],
    },
    {
      title: "The quote you can’t check",
      deck: "The expert knows which repair is needed. You don’t.",
      source: "§§4.6.1–2 · Fig. 122.1",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "A minor repair fixes a minor problem; a major repair can fix either. In Osborne’s setup, an expert can earn more by selling a major repair for a minor fault than by quoting honestly." },
          b: { label: "The reasoning", text: "The customer believes a minor quote but may challenge a major one. A skeptical customer makes overselling less attractive. An expert who is usually honest makes trusting a large quote more attractive." },
        },
        {
          t: "exhibit", n: 9, title: "Trust and overselling", tag: "After Fig. 122.1", figure: "c3Trust",
          table: {
            head: ["If customers…", "Experts have more reason to…"],
            rows: [["Accept every major quote", "Oversell minor jobs"], ["Always challenge major quotes", "Quote minor jobs honestly"]],
          },
        },
        { t: "takeaway", text: "Incentives run both ways. The value of trust depends on how often it is deserved." },
      ],
    },
    {
      title: "What keeps both sides mixing?",
      deck: "The repair example shows why isolated intuition can misfire.",
      source: "§4.6.3 · pp. 124–125",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "If a major quote costs less than the expected cost of seeking another remedy when the problem is unknown, the customer accepts even when the quote reveals nothing. In that case the expert oversells." },
          b: { label: "The reasoning", text: "If the major quote costs more than that alternative, the model has an interior mix. Customers accept often enough to make experts indifferent; experts quote honestly often enough to make customers indifferent." },
        },
        {
          t: "exhibit", n: 10, title: "Moving the interior mix", tag: "Illustrative example", figure: "c3Interior",
          table: {
            head: ["Change in the interior mix", "Model’s response"],
            rows: [["Major problems become rarer", "Honesty rises; acceptance unchanged"], ["Profit from overselling falls", "Acceptance rises"]],
          },
        },
        { t: "takeaway", text: "These are results of the model and its assumptions, not an estimate of how real repair shops behave." },
      ],
    },
    {
      title: "What a 50–50 split can hide",
      deck: "Two stable populations can look alike from one encounter.",
      source: "§§4.1.1, 4.7",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Everyone could independently choose Left or Right with equal odds. Or half the people could always pick Left while the other half always pick Right. With random pairing, your opponent chooses either half the time in both stories." },
          b: { label: "The reasoning", text: "In the approaching-pedestrian game, matching moves avoid a collision. If everyone uses the fair mix, half the encounters mismatch. All-Left and all-Right are also stable outcomes." },
        },
        {
          t: "exhibit", n: 11, title: "Two fair mixes meeting", tag: "Illustrative example", figure: "c3Walkers",
          table: {
            head: ["Independent fair mixes", "Total probability"],
            rows: [["Left/Left or Right/Right", "1/2"], ["Left/Right or Right/Left", "1/2"]],
          },
        },
        { t: "takeaway", text: "A symmetric equilibrium means the same probability rule for all players, not the same move every time." },
      ],
    },
    {
      title: "More witnesses, fewer calls?",
      deck: "An equilibrium prediction, not advice about emergencies.",
      source: "§4.8 · pp. 128–130",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Osborne models a group that wants a crime reported but would prefer someone else to make the call. Calling guarantees the benefit v at cost c. Waiting gets v only if at least one other person calls." },
          b: { label: "The reasoning", text: "One designated caller can be stable. If the witnesses act symmetrically and independently instead, each mixes only when the chance nobody else calls is exactly c/v." },
        },
        {
          t: "exhibit", n: 12, title: "Call or wait", tag: "Illustrative example", figure: "c3Call",
          table: {
            head: ["Expected payoff if you…", "Value"],
            rows: [["Call", "v − c"], ["Wait", "v × chance someone else calls"]],
          },
        },
        { t: "takeaway", text: "The incentive to call depends on being the one person who would make a difference." },
      ],
    },
    {
      title: "Why the group result flips",
      deck: "Each witness adjusts to the size of the group.",
      source: "§4.8 · Eqs. 129.1–2",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "For n witnesses, each calling with probability p, nobody else calls with probability (1 – p)^(n–1). Set that equal to c/v. In a larger group, each person can call less often while keeping this chance fixed." },
          b: { label: "The reasoning", text: "The chance nobody calls is (1 – p) × c/v. As group size rises, p falls, so the chance nobody calls rises. The effect is produced by the symmetry and independence assumptions." },
        },
        {
          t: "exhibit", n: 13, title: "Two witnesses or three", tag: "Illustrative example", figure: "c3Group",
          table: {
            head: ["Example: c/v = 1/4", "Each calls", "Anyone calls"],
            rows: [["2 witnesses", "75%", "93.75%"], ["3 witnesses", "50%", "87.5%"]],
          },
        },
        { t: "takeaway", text: "A pattern can be stable for individuals while producing a worse collective outcome." },
      ],
    },
    {
      title: "How would anyone learn this?",
      deck: "An equilibrium describes consistency, not how people get there.",
      source: "§4.9 · pp. 131–135",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Sometimes strict dominance lets players reason through what others will do. Where it doesn’t, Osborne considers learning from prior play. Different ideas of what the past means generate different dynamics." },
          b: { label: "The reasoning", text: "Remember only the last move and you can get stuck chasing each other. In the concert game, alternating mismatches can persist. Use the full record and you are instead responding to historical frequencies." },
        },
        {
          t: "exhibit", n: 14, title: "Two ways to learn", tag: "Illustrative example", figure: "c3Learn",
          table: {
            head: ["Learning rule", "What informs the next best reply"],
            rows: [["Best-response dynamics", "Opponent’s last action"], ["Fictitious play", "Opponent’s observed action frequencies"]],
          },
        },
        { t: "takeaway", text: "Some learning processes converge in some games. Neither rule guarantees convergence in general." },
      ],
    },
    {
      title: "Find the actions in play",
      deck: "A systematic way to look for all finite equilibria.",
      source: "§§4.3.8, 4.10",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "A support{3} is the set of actions a player uses with positive probability. Start with one candidate support for each player. Check all possible choices of those sets for a complete search." },
          b: { label: "The reasoning", text: "Solve for probabilities that give every supported action the same payoff. Require positive probabilities there and total probability 1. Then check the actions left out: none can do better." },
        },
        {
          t: "exhibit", n: 15, title: "The support checklist", tag: "Illustrative example", figure: "c3Support",
          table: {
            head: ["Checklist", "What to test"],
            rows: [["Inside the support", "Equal top payoffs"], ["Outside the support", "No strictly higher payoff"], ["Probabilities", "Positive inside; sum to 1"]],
          },
        },
        { t: "takeaway", text: "A finite game has a mixed equilibrium. Existence does not tell you it is unique or easy to find." },
      ],
    },
    {
      title: "When every bid costs you",
      deck: "With a continuum of actions, use a distribution rather than a list.",
      source: "§4.11 · All-pay auction",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Two bidders value a prize at K and both pay their bids, even the loser. A predictable bid invites either a slight overbid or a cheaper way to win. The game has no fixed-bid equilibrium." },
          b: { label: "The reasoning", text: "Osborne shows that drawing uniformly from 0 to K is an equilibrium. Against that draw, a bid b wins with probability b/K and costs b regardless of the result. Its expected net value is zero." },
        },
        {
          t: "exhibit", n: 16, title: "Every bid earns the same", tag: "All-pay auction", figure: "c3AllPay",
          table: {
            head: ["Bid", "Win chance", "Expected net"],
            rows: [["K/4", "1/4", "K/4 − K/4 = 0"], ["K/2", "1/2", "K/2 − K/2 = 0"]],
          },
        },
        { t: "takeaway", text: "The other player’s distribution makes every bid in the interval equally good." },
      ],
    },
    {
      title: "The payoff scale has rules",
      deck: "Averages make distances between numbers matter.",
      source: "§4.12 · Original example",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "For certain outcomes, any transformation that preserves rank works. For lotteries scored by expected payoff, adding the same number and multiplying by a positive constant preserves the lottery ordering." },
          b: { label: "The reasoning", text: "Other changes need not preserve it. Under payoffs 0, 1, 2, a fair lottery over 0 and 2 ties the sure middle. Square the payoffs and the lottery scores 2 while the sure middle stays at 1." },
        },
        {
          t: "exhibit", n: 17, title: "Squaring changes the answer", tag: "Original example", figure: "c3Scale",
          table: {
            head: ["Payoffs", "Sure middle", "Fair extremes"],
            rows: [["0, 1, 2", "1", "1"], ["0, 1, 4", "1", "2"]],
          },
        },
        { t: "takeaway", text: "Expected-payoff representation is a modeling assumption. It does not require risk neutrality." },
      ],
    },
    {
      title: "When mixing works",
      deck: "Check the payoffs, then check the assumptions.",
      source: "Chapter 4 · PDF pp. 108–160",
      blocks: [
        { t: "figure", figure: "c3Rule" },
        { t: "try", text: "To find someone’s mixing probability, ask what would make the other player indifferent." },
      ],
    },
  ],
};
