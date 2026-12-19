import type { ChapterData } from "../book/types";

/**
 * Chapter 10 in this edition, Rationalizability (Osborne’s chapter 12). Typed from the chapter 12 pages of the visual reading companion to
 * Martin J. Osborne’s November 2000 draft. Wording is kept as printed; the tables are rebuilt as data and the drawings are new.
 * Pages are numbered 1 to 14 with no gaps. The `source` line keeps the pointer into the draft.
 * The printed exhibits in this chapter carry no number or title, so the numbers follow page order and the titles are short labels.
 */
export const CH10: ChapterData = {
  title: "Rationalizability",
  question: "A reading companion",
  notes: [
    { id: 1, term: "Rationalizable", text: "Every action in a player’s set must be best under some belief confined to the other players’ sets." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Rationalizability",
      deck: "A reading companion",
      source: "Source draft · PDF pp. 329–341",
      blocks: [],
    },
    {
      title: "What can you rule out?",
      deck: "Nash equilibrium and rationalizability answer different questions.",
      source: "§12.1 · PDF pp. 329–330",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Imagine facing the game for the first time. You can compare payoffs and form a belief about what the others might choose. But you have no track record to prove what they will actually do." },
          b: { label: "The reasoning", text: "Rationality says you pick an action that gives the best expected payoff under your belief. Nash equilibrium goes further: everyone is best responding to the actual strategies of the others." },
        },
        {
          t: "exhibit", n: 1, title: "Two questions", tag: "Adapted from Osborne", figure: "rzAsk",
          table: {
            head: ["Concept", "What it asks"],
            rows: [
              ["Nash equilibrium", "Do the strategies fit together?"],
              ["Rationalizability", "Can the reasoning behind a move hang together?"],
            ],
          },
        },
        { t: "takeaway", text: "Your move can make sense under a belief even if that belief turns out to be wrong." },
      ],
    },
    {
      title: "Four dollars on the table",
      deck: "Osborne turns a simple split into a test of strategic reasoning.",
      source: "Ex. 350.1 · PDF pp. 330–331",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "You and another person each name a whole-dollar amount from $0 to $4. If the two demands fit within the $4 pot, you both get exactly what you ask for." },
          b: { label: "The reasoning", text: "If you make equal demands that exceed the pot, you split it evenly. If unequal demands exceed it, the smaller claim gets a little extra at the expense of the larger one." },
        },
        {
          t: "exhibit", n: 2, title: "Demands and outcomes", tag: "Adapted from Osborne", figure: "rzPot",
          table: {
            head: ["Demands", "What happens"],
            rows: [
              ["$1 and $3", "Both get what they asked for."],
              ["$3 and $3", "They get $2 each."],
              ["$2 and $3", "The $2 claimant gets slightly more than $2."],
            ],
          },
        },
        { t: "takeaway", text: "That small penalty matters: asking for more than the pot can cover is not a free gamble." },
      ],
    },
    {
      title: "Which demands ever pay?",
      deck: "Start by taking your opponent’s possible choices at face value.",
      source: "Ex. 350.1 · PDF pp. 330–331",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "No matter what the other person does, asking for $0 pays nothing. Asking for $1 always pays at least $1. But $1 can also go: $2 earns strictly more against every possible demand." },
          b: { label: "The reasoning", text: "There is still a case for each larger demand. If you’re sure they’ll ask for $2, you ask for $2. If you’re sure they’ll ask for $1, ask for $3. Against a certain demand of $0, ask for $4." },
        },
        {
          t: "exhibit", n: 3, title: "A belief behind each demand", tag: "Adapted from Osborne", figure: "rzDemands",
          table: {
            head: ["Demand", "One belief that makes it best"],
            rows: [
              ["$2", "The other asks for $2."],
              ["$3", "The other asks for $1."],
              ["$4", "The other asks for $0."],
            ],
          },
        },
        { t: "takeaway", text: "A move survives the first cut if at least one belief makes it a best response." },
      ],
    },
    {
      title: "Now think from their side",
      deck: "Once $0 and $1 go, the case for $4 goes with them.",
      source: "Ex. 350.1 · PDF pp. 331–332",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Your opponent can do the same arithmetic and rule out $0 and $1. If you expect them to do that, $4 no longer makes sense. Asking for $2 beats it against every remaining demand." },
          b: { label: "The reasoning", text: "Asking for $3 still makes sense if you expect $4. But if you think they know you’ll also rule out $0 and $1, they’ll rule out $4. Now $2 beats $3 against either remaining demand." },
        },
        {
          t: "exhibit", n: 4, title: "Round by round", tag: "Adapted from Osborne", figure: "rzRounds",
          table: {
            head: ["What you can rely on", "Demands still in play"],
            rows: [
              ["Your own rationality", "$2, $3, $4"],
              ["Their rationality too", "$2, $3"],
              ["They expect you to be rational", "$2"],
            ],
          },
        },
        { t: "takeaway", text: "One round changes what counts as a sensible belief in the next." },
      ],
    },
    {
      title: "A belief needs a reason",
      deck: "You don’t have to defend every belief that supports your move.",
      source: "Def. 354.1 · PDF pp. 332–334",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Find one belief under which your move is best. Then ask: could the moves I expect from others also be best responses to beliefs of their own? Keep tracing that reasoning back." },
          b: { label: "The reasoning", text: "You don’t need a single shared forecast. You need sets of actions that support each other: every action in a player’s set must be best under some belief confined to the other players’ sets." },
        },
        {
          t: "exhibit", n: 5, title: "Three checks", tag: "Adapted from Osborne", figure: "rzChain",
          table: {
            head: ["Check", "The question"],
            rows: [
              ["My best reply", "What might the other player do?"],
              ["Their best reply", "What might they believe about me?"],
              ["Keep going", "Are those beliefs about defensible choices?"],
            ],
          },
        },
        { t: "takeaway", text: "A rationalizable{1} move has at least one chain of justification that never runs out." },
      ],
    },
    {
      title: "Survival isn’t a prediction",
      deck: "A move can pass the reasoning test without appearing in any Nash equilibrium.",
      source: "Figs. 355.1–2 · PDF pp. 334–335",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "In Osborne’s three-by-three game, the only Nash equilibrium is Middle and Center. Yet Top is best against Right; Right is best against Bottom; Bottom is best against Left; and Left is best against Top." },
          b: { label: "The reasoning", text: "All four outside choices have a defensible story, so they survive. But the stories are not a single forecast all players agree on. Conversely, anything used with positive probability in a Nash equilibrium always survives." },
        },
        {
          t: "exhibit", n: 6, title: "A loop of best replies", tag: "Adapted from Osborne", figure: "rzLoop",
          table: {
            head: ["A self-supporting loop"],
            rows: [
              ["Top ← Right ← Bottom ← Left ← Top"],
            ],
          },
        },
        { t: "takeaway", text: "Rationalizability rules moves out. It may leave several incompatible stories about the game." },
      ],
    },
    {
      title: "A mix can beat a move",
      deck: "Strict dominance is a comparison against every remaining opposing choice.",
      source: "Fig. 356.1 · PDF p. 336",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Osborne gives the column player a safe option, Right, which pays 1 against either row. Left pays 3 against Top and 0 against Bottom; Center reverses those payoffs." },
          b: { label: "The reasoning", text: "Neither Left nor Center alone beats Right everywhere. But a fifty-fifty mix of them pays 1.5 against either row. Right can’t be best under any belief about which row will be chosen." },
        },
        {
          t: "exhibit", n: 7, title: "Right against a mix", tag: "Adapted from Osborne", figure: "rzMix",
          table: {
            head: ["Column choice", "Against Top", "Against Bottom"],
            rows: [
              ["Left", "3", "0"],
              ["Center", "0", "3"],
              ["Right", "1", "1"],
              ["Equal Left/Center mix", "1.5", "1.5"],
            ],
          },
        },
        { t: "takeaway", text: "In a finite game, a pure action is never best exactly when a strategy strictly dominates it." },
      ],
    },
    {
      title: "Delete, then look again",
      deck: "Bach, Stravinsky, or an evening with a book.",
      source: "Ex. 357.3 · PDF pp. 337–338",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "In Osborne’s concert game, column can stay home with a book. It pays column 2 against either row. Choosing Bach pays column at most 1, so column’s Bach goes first." },
          b: { label: "The reasoning", text: "Row now compares Bach and Stravinsky against the options still left. Stravinsky beats Bach against both. Once row’s Bach goes, column prefers Stravinsky to Book, 3 to 2." },
        },
        {
          t: "exhibit", n: 8, title: "The concert game", tag: "Adapted from Osborne", figure: "rzDelete",
          table: {
            head: ["Row / Column", "Bach", "Stravinsky", "Book"],
            rows: [
              ["Bach", "3, 1", "0, 0", "−1, 2"],
              ["Stravinsky", "0, 0", "1, 3", "0, 2"],
            ],
            mark: [[1, 2]],
          },
        },
        { t: "takeaway", text: "The last pair is (Stravinsky, Stravinsky). The deletions uncover one another." },
      ],
    },
    {
      title: "Strict means every time",
      deck: "In a finite game, it doesn’t matter which strict cut comes first.",
      source: "Prop. 357.2 · PDF p. 337",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Start with every move. Delete one or more moves strictly dominated in the current game. Recheck the reduced set for everyone, since a move’s only justification might have just disappeared." },
          b: { label: "The reasoning", text: "Stop only when no strict deletion is left. In a finite game any complete strict-deletion sequence leaves the same set. The result is exactly the profiles formed from each player’s rationalizable actions." },
        },
        {
          t: "exhibit", n: 9, title: "The deletion routine", tag: "Adapted from Osborne", figure: "rzCut",
          table: {
            head: ["Stage", "What to do"],
            rows: [
              ["Compare", "Check each remaining opposing choice."],
              ["Cut", "Remove only strictly dominated moves."],
              ["Recheck", "Repeat until the set stops changing."],
            ],
          },
        },
        { t: "takeaway", text: "Don’t stop after finding one bad choice. Its absence changes the problem." },
      ],
    },
    {
      title: "One tie changes the logic",
      deck: "Weakly dominated moves are never better, but can still be best.",
      source: "Fig. 359.1 · PDF p. 339",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "In Osborne’s example, Top pays row 1 against Left and 0 against Right. Bottom pays 0 either way. Top is at least as good everywhere, and better against Left." },
          b: { label: "The reasoning", text: "If row is certain column will choose Right, both row moves pay 0. Bottom is then a best reply. But give Left any chance at all and Top does better." },
        },
        {
          t: "exhibit", n: 10, title: "Row’s two moves", tag: "Adapted from Osborne", figure: "rzTie",
          table: {
            head: ["Row’s choice", "Against Left", "Against Right"],
            rows: [
              ["Top", "1", "0"],
              ["Bottom", "0", "0"],
            ],
          },
        },
        { t: "takeaway", text: "Strict dominance rules out an action under every belief. Weak dominance does not." },
      ],
    },
    {
      title: "Weak cuts can disagree",
      deck: "The first harmless-looking deletion can change the outcome.",
      source: "Fig. 360.1 · PDF p. 340",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "In this game, column’s Center weakly dominates both Left and Right. Delete Left first, and row’s Bottom beats Top against Right while tying it against Center." },
          b: { label: "The reasoning", text: "Delete Right first instead, and row’s Top beats Bottom against Left while tying it against Center. The remaining payoffs differ, even though both sequences make valid weak deletions." },
        },
        {
          t: "exhibit", n: 11, title: "Two deletion orders", tag: "Adapted from Osborne", figure: "rzOrder",
          table: {
            head: ["Row / Column", "Left", "Center", "Right"],
            rows: [
              ["Top", "1, 1", "1, 1", "0, 0"],
              ["Bottom", "0, 0", "1, 2", "1, 2"],
            ],
          },
        },
        { t: "takeaway", text: "With ties, deletion order can change the destination." },
      ],
    },
    {
      title: "The card nobody takes",
      deck: "Two sides show consecutive numbers. You see only your own.",
      source: "Ex. 360.1 · PDF pp. 340–341",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Each person can veto, guaranteeing a tie. If both accept, the higher number wins. If you see 1, accepting can’t win, so start by deleting every plan that accepts 1." },
          b: { label: "The reasoning", text: "Now 2 can’t win either. The only smaller number it might beat is 1, and nobody accepts 1 anymore. Apply the same reasoning to 3, then to every number short of the top." },
        },
        {
          t: "exhibit", n: 12, title: "Why accepting cannot win", tag: "Adapted from Osborne", figure: "rzCard",
          table: {
            head: ["You see", "Why accepting cannot win"],
            rows: [
              ["1", "No lower number exists."],
              ["2", "The only lower number possible is now vetoed."],
              ["3 through the next-to-highest", "The same argument repeats."],
            ],
          },
        },
        { t: "takeaway", text: "Only plans that veto every number or accept just the highest survive these rounds. Either way, the game ties." },
      ],
    },
    {
      title: "Put the ideas together",
      deck: "The questions to carry into the next chapter.",
      source: "Chapter 12 · PDF pp. 329–341",
      blocks: [
        { t: "figure", figure: "rzIdeas" },
        { t: "try", text: "Cross out one strictly dominated move. Look at the reduced game before crossing out another." },
      ],
    },
  ],
};
