import type { ChapterData } from "../book/types";

/**
 * Chapter 9 in this edition, Strictly Competitive Games and Maxminimization (Osborne’s chapter 11). Typed from the chapter 11 pages of the
 * visual reading companion to Martin J. Osborne’s November 2000 draft. Wording is kept as printed; the tables are rebuilt as data and the
 * drawings are new. Pages are numbered 1 to 12 with no gaps. The `source` line keeps the pointer into the draft.
 */
export const CH09: ChapterData = {
  title: "Strictly Competitive Games and Maxminimization",
  question: "A reading companion",
  notes: [
    { id: 1, term: "Maxminimization", text: "Compare the worst-case results of your moves and maximize your minimum payoff." },
    { id: 2, term: "Value of the game", text: "When one side’s floor meets the other’s ceiling, the shared number is the value of the game." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Strictly Competitive Games and Maxminimization",
      deck: "A reading companion",
      source: "Source draft · PDF pp. 315–328",
      blocks: [],
    },
    {
      title: "Start with the worst that can happen",
      deck: "You can choose your move. You don’t get to choose the reply.",
      source: "§§11.1–2 · PDF pp. 315–316",
      blocks: [
        {
          t: "pair",
          a: { label: "A choice without a forecast", text: "Suppose you’re playing a game for the first time and have no useful prediction about the other player. For each move you could make, ask what you’d earn against the reply that hurts you most." },
          b: { label: "Pick the highest floor", text: "Now compare those worst-case results. If your worst result is 5 with one move and 4 with another, the first buys you more protection. Osborne calls this maxminimization{1}: maximize your minimum payoff." },
        },
        {
          t: "exhibit", n: 1, title: "Osborne’s bargaining game", tag: "Pure strategies only", figure: "scFloor",
          table: {
            head: ["Demand", "Smallest payoff"],
            rows: [
              ["$4", "$4"],
              ["$5 or $6", "$5"],
              ["$7", "$4"],
              ["$10", "$1"],
            ],
          },
        },
        { t: "takeaway", text: "A demand of $6 can pay more than $5, but it can’t guarantee more in this example." },
      ],
    },
    {
      title: "A fixed move gives your opponent a target",
      deck: "Osborne’s two-by-two example has no safe pure move.",
      source: "§11.2 · PDF p. 317",
      blocks: [
        {
          t: "pair",
          a: { label: "Commit to Top", text: "Top looks attractive if the other player picks Left: you earn 2. But Right leaves you with −1. If you are judging this by the worst case, Top guarantees only −1." },
          b: { label: "Commit to Bottom", text: "Bottom earns 1 against Right, but Left leaves you with −1. Looking at fixed moves alone makes Top and Bottom look equally exposed. What if the other player can’t predict which one you’ll draw?" },
        },
        {
          t: "exhibit", n: 2, title: "Payoff to Player 1", tag: "Fig. 337.2, simplified", figure: "scTarget",
          table: {
            head: ["Your move", "Left", "Right"],
            rows: [
              ["Top", "2", "−1"],
              ["Bottom", "−1", "1"],
            ],
          },
        },
        { t: "takeaway", text: "When the opponent can punish either fixed move, a mix may raise your guaranteed expected payoff." },
      ],
    },
    {
      title: "Mix until the two replies pay the same",
      deck: "More Top helps against Left and hurts against Right.",
      source: "§11.2 · PDF pp. 317–318",
      blocks: [
        {
          t: "pair",
          a: { label: "Calculate each reply", text: "Let p be the chance of playing Top. Against Left, your average payoff is 3p − 1. Against Right it’s 1 − 2p. A mix of Left and Right gives an average between those two values." },
          b: { label: "Raise the lower number", text: "Below p = 0.4, Left limits what you can guarantee. Above it, Right does. Exactly at 0.4, both give 0.2, so neither reply can push your expected payoff below 0.2." },
        },
        {
          t: "exhibit", n: 3, title: "Find the crossing", tag: "Expected payoff", figure: "scCross",
          table: {
            head: ["Chance of Top", "Against Left", "Against Right"],
            rows: [
              ["0%", "−1", "1"],
              ["40%", "0.2", "0.2"],
              ["100%", "2", "−1"],
            ],
          },
        },
        { t: "takeaway", text: "The 0.2 floor is for expected payoff. An individual round can still end at −1." },
      ],
    },
    {
      title: "When your gain really is their loss",
      deck: "Strict competition is more precise than ordinary rivalry.",
      source: "§11.3 · PDF pp. 318–319",
      blocks: [
        {
          t: "pair",
          a: { label: "Reverse the entire ranking", text: "Compare any two outcomes. If you prefer the first, the other player must prefer the second. If you are indifferent, the other player must be indifferent too. Matching Pennies has this structure." },
          b: { label: "Find one common gain", text: "The Prisoner’s Dilemma fails that test. Both players would rather both stay quiet than both inform. They are still adversaries in some comparisons, but their interests are not opposite in every comparison." },
        },
        { t: "takeaway", text: "If both sides prefer one outcome to another, the game isn’t strictly competitive." },
      ],
    },
    {
      title: "The ranking can flip when chance comes in",
      deck: "Opposite preferences over sure outcomes aren’t enough.",
      source: "§11.3 · PDF pp. 319–320",
      blocks: [
        {
          t: "pair",
          a: { label: "Compare the fixed outcomes", text: "In Osborne’s example, the highest payoff for Player 1 is paired with the lowest one for Player 2, and so on down the ranking. With fixed moves alone, their preferences are exact opposites." },
          b: { label: "Now compare a lottery", text: "Compare (2, 1) to a 60% chance of (0, 5) and a 40% chance of (5, 0). The lottery pays (2, 3) on average. Player 1 is indifferent; Player 2 prefers the lottery." },
        },
        {
          t: "exhibit", n: 4, title: "One tie, one preference", tag: "Fig. 339.1, worked", figure: "scLottery",
          table: {
            head: ["Option", "Player 1", "Player 2"],
            rows: [
              ["Sure payoff", "2", "1"],
              ["Lottery, in expectation", "2", "3"],
            ],
          },
        },
        { t: "takeaway", text: "Check that preferences stay opposed over mixed outcomes before treating a mixed game as zero-sum." },
      ],
    },
    {
      title: "A floor for you. A ceiling for them.",
      deck: "In a zero-sum representation, both players work on the same number.",
      source: "§11.3 · PDF pp. 320–323",
      blocks: [
        {
          t: "pair",
          a: { label: "From below", text: "Player 1 chooses the strategy that gives her the highest minimum payoff. Think of it as a floor: the opponent can’t force her average below it." },
          b: { label: "From above", text: "Player 2 likes whatever lowers Player 1’s payoff. She picks a strategy that makes Player 1’s best possible result as low as possible. That puts a ceiling on the same number." },
        },
        {
          t: "exhibit", n: 5, title: "Two orders of optimizing", tag: "Using Player 1’s payoff", figure: "scBounds",
          table: {
            head: ["Operation", "Guarantee"],
            rows: [
              ["Maximize over your moves after evaluating each minimum", "Highest floor"],
              ["Minimize over the rival’s moves after evaluating each maximum", "Lowest ceiling"],
            ],
          },
        },
        { t: "takeaway", text: "The floor can’t exceed the ceiling. When they meet, the shared number is the value of the game{2}." },
      ],
    },
    {
      title: "Why the plans fit without coordination",
      deck: "In strictly competitive games, an equilibrium strategy is also a safeguard.",
      source: "§11.3 · PDF pp. 320–323",
      blocks: [
        {
          t: "pair",
          a: { label: "Why the values meet", text: "At equilibrium, each player is responding as well as possible to the other. In a zero-sum game, the rival’s best reply is also the worst reply for you. Your equilibrium payoff is therefore the minimum against your equilibrium strategy." },
          b: { label: "Why you can swap plans", text: "If two strategy pairs are equilibria, their values are the same. Pair the first player’s floor-protecting strategy from one with the second player’s ceiling-protecting strategy from the other. Neither player can gain by switching." },
        },
        { t: "takeaway", text: "Any such pair of safeguarding strategies is an equilibrium once the floor equals the ceiling." },
      ],
    },
    {
      title: "A card game posed the problem in 1713",
      deck: "Waldegrave’s breakthrough was to stop looking for one fixed rule.",
      source: "§11.3 · PDF pp. 324–326",
      blocks: [
        {
          t: "pair",
          a: { label: "The borderline card", text: "In le Her, each player gets a hidden card and can exchange it under different rules. The question wasn’t whether to trade a low card. It was whether to trade a borderline card: a seven for the first player, an eight for the second." },
          b: { label: "Turn the rule into a mix", text: "A fixed rule invited the other player to respond. Waldegrave found probabilities that protected each player regardless of the other’s rule. For the first player, trading through six 3/8 of the time and through seven 5/8 of the time equalized the replies." },
        },
        {
          t: "exhibit", n: 6, title: "The reduced game", tag: "Player 1’s rescaled payoff", figure: "scMix",
          table: {
            head: ["Player 1 trades through", "Player 2: through 7", "Player 2: through 8"],
            rows: [
              ["6", "0", "5"],
              ["7", "3", "0"],
            ],
          },
        },
        { t: "takeaway", text: "Against either column, the mix gives 15/8. That is a payoff in the reduced model, not a probability." },
      ],
    },
    {
      title: "Same payoff. Different protection.",
      deck: "A Nash payoff and a maxmin payoff can agree without the strategies agreeing.",
      source: "§11.3 · PDF pp. 326–327",
      blocks: [
        {
          t: "pair",
          a: { label: "The equilibrium plan", text: "In Osborne’s game, Player 1 chooses Top 25% of the time at equilibrium. Against the opponent’s equilibrium mix it pays 4. But against Left every time, the very same strategy pays only 3.75." },
          b: { label: "The safeguard", text: "Switch Player 1’s chance of Top to one third. The expected payoff is 4 against Left and 4 against Right. This is not Player 1’s equilibrium strategy, but it protects her payoff against any reply." },
        },
        {
          t: "exhibit", n: 7, title: "The opponent’s reply", tag: "Fig. 346.1, worked", figure: "scReply",
          table: {
            head: ["Chance of Top", "Against Left", "Against Right"],
            rows: [
              ["25%", "3.75", "4.5"],
              ["One third", "4", "4"],
            ],
          },
        },
        { t: "takeaway", text: "Outside strict competition, a strategy that earns 4 at equilibrium need not guarantee 4." },
      ],
    },
    {
      title: "People got close. Was it close enough?",
      deck: "O’Neill tested a game whose equilibrium calls for a specific mix.",
      source: "§11.3 · PDF pp. 327–328",
      blocks: [
        {
          t: "pair",
          a: { label: "The experiment", text: "O’Neill asked 25 pairs to play a four-action game 105 times each. The equilibrium says to use actions 1, 2 and 3 with probability 20% each, and J with 40%. Every win transferred five cents from loser to winner." },
          b: { label: "The test", text: "The average choices looked close. But the test compared frequencies of the 16 joint outcomes, not just the choices each player averaged. Under the exact prediction, a deviation at least as large as the one observed had a probability below 0.001." },
        },
        {
          t: "exhibit", n: 8, title: "How often they played J", tag: "O’Neill as reported by Osborne", figure: "scPlay",
          table: {
            head: ["Prediction", "Player 1 role", "Player 2 role"],
            rows: [
              ["40%", "36.2%", "42.6%"],
            ],
          },
        },
        { t: "takeaway", text: "A model can give exact strategic guarantees without being an exact description of human play." },
      ],
    },
    {
      title: "Put the ideas together",
      deck: "The questions to carry into the next chapter.",
      source: "Chapter 11 · PDF pp. 315–328",
      blocks: [
        { t: "figure", figure: "scIdeas" },
        { t: "try", text: "Before modeling a rivalry as zero-sum, look for one outcome both sides would prefer." },
      ],
    },
  ],
};
