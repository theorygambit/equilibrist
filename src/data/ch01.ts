import type { ChapterData } from "../book/types";

/**
 * Chapter 1, Introduction. Typed from the Chapter 1 pages of the visual reading companion to Martin J. Osborne's
 * November 2000 draft. Wording is kept as printed; the tables are rebuilt as data and the drawings are new.
 * Pages are numbered 1 to 15 with no gaps. The `source` line keeps the pointer into the draft.
 */
export const CH01: ChapterData = {
  title: "Introduction",
  question: "When does a decision become a game?",
  notes: [
    { id: 1, term: "Model", text: "A simplified description of a situation. It keeps what explains the question and leaves out the rest." },
    { id: 2, term: "Payoff function", text: "A scorecard that gives every option a number. A higher number means a higher rank, and equal numbers mean a tie." },
    { id: 3, term: "Ordinal", text: "The numbers show the order only. They say what comes first, not how far apart the options are." },
    { id: 4, term: "Nash equilibrium", text: "A pair of choices where neither person wants to switch while the other stays put. Chapter 2 gives it a full treatment." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Introduction",
      deck: "When does a decision become a game?",
      source: "Introduction · Draft pp. 1–8",
      blocks: [],
    },
    {
      title: "Two cafés. One place to meet.",
      deck: "When does a decision become a game?",
      source: "§1.1 · PDF p. 15",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "You and a friend agree to meet after work. There are two cafés you both know. Neither of you said which one, and now you can’t reach each other." },
          b: { label: "What changes", text: "You prefer the corner café. But if your friend goes to the station café, you’d rather go there. The better choice depends on where they go." },
        },
        {
          t: "exhibit", n: 1, title: "Where you both go", tag: "Illustrative example", figure: "cafes",
          table: {
            head: ["You / Your friend", "Corner café", "Station café"],
            rows: [
              ["Corner café", "You meet", "You miss each other"],
              ["Station café", "You miss each other", "You meet"],
            ],
            mark: [[0, 1], [1, 2]],
          },
        },
        { t: "takeaway", text: "You’re both trying to meet, but neither of you can make it happen alone." },
      ],
    },
    {
      title: "What a model keeps",
      deck: "Osborne starts with a tennis ball.",
      source: "§1.1 · PDF pp. 15–16",
      blocks: [
        {
          t: "pair",
          a: { label: "Keep what matters", text: "Picture a tennis ball lobbed over the net. To explain its arc, Osborne keeps its forward motion and the downward pull of gravity. The same idea helps explain the flight of a baseball." },
          b: { label: "Leave the rest out", text: "Gravity varies with distance from Earth’s surface. On a tennis court, treating it as constant is good enough for this question. Adding the variation would complicate the model without helping much." },
        },
        {
          t: "exhibit", n: 2, title: "The question sets the scope", tag: "Original table", figure: "tennis",
          table: { head: ["Question", "Keep in the model", "Leave out for now"], rows: [["Why does the ball arc?", "Motion and gravity", "Tiny changes in gravity"]] },
        },
        { t: "takeaway", text: "A useful model{1} simplifies the situation without throwing away what explains it." },
      ],
    },
    {
      title: "Three trips. Three maps.",
      deck: "What counts as a useful simplification depends on the trip.",
      source: "§1.1 · PDF p. 16",
      blocks: [
        { t: "p", text: "Osborne changes the scale of the journey and watches the assumptions change with it. The map that works between two nearby cities is not the map you’d use across continents or on a mountain." },
        {
          t: "exhibit", n: 3, title: "Same world, different questions", tag: "Osborne’s examples", figure: "maps",
          table: {
            head: ["Trip", "Useful assumption", "Why it matters"],
            rows: [
              ["Florence to Venice", "Locally flat", "Curvature can be ignored."],
              ["Beijing to Havana", "Earth is round", "A flat map can mislead."],
              ["Climbing the Matterhorn", "Detailed terrain", "Steep slopes decide the route."],
            ],
          },
        },
        { t: "takeaway", text: "Before asking if a model is realistic, ask what it needs to explain." },
      ],
    },
    {
      title: "Change one assumption",
      deck: "What would make the café model give the wrong answer?",
      source: "§1.1 · PDF p. 16",
      blocks: [
        {
          t: "pair",
          a: { label: "Make a prediction", text: "Our two-café model assumes neither friend can send a message before choosing. It explains why two people who both want to meet can still go to different places." },
          b: { label: "Check the setup", text: "Now give the first friend time to text the other before either leaves. If the message arrives and they both want to meet, the second friend can follow the plan. The order of moves now matters." },
        },
        {
          t: "exhibit", n: 4, title: "Add one detail", tag: "Illustrative example", figure: "message",
          table: { head: ["Before", "Change", "What the model now needs"], rows: [["Both choose in the dark", "One sends a text", "Who knows what, and when"]] },
        },
        { t: "takeaway", text: "If a prediction misses, check whether the model left out a detail that changes the decision." },
      ],
    },
    {
      title: "How the field took shape",
      deck: "From a result about competition to a way of studying interaction.",
      source: "§1.1 · PDF pp. 17–18",
      blocks: [
        {
          t: "pair",
          a: { label: "An unlikely route", text: "Osborne recounts how John von Neumann’s father worried about his son making a living in mathematics. Von Neumann earned a chemical engineering degree in Zürich and completed a mathematics doctorate in Budapest." },
          b: { label: "A bigger question", text: "In 1928, von Neumann proved a key result about strictly competitive games. He later joined economist Oskar Morgenstern to ask what this kind of reasoning could explain about economic behavior." },
        },
        {
          t: "exhibit", n: 5, title: "Three moments", tag: "Osborne’s historical outline", figure: "timeline",
          table: { head: ["1920s", "1944", "1970s"], rows: [["Borel and von Neumann", "Book with Morgenstern", "Use in evolutionary biology"]] },
        },
        { t: "takeaway", text: "The field did not stay confined to contests. It became a way to study how choices fit together." },
      ],
    },
    {
      title: "What’s actually on the menu?",
      deck: "A model of one person choosing starts with two separate questions.",
      source: "§1.2.1 · PDF p. 18",
      blocks: [
        {
          t: "pair",
          a: { label: "What is available?", text: "An action can belong to the full list of things you might do without being possible today. Osborne uses shopping: all the bundles you could imagine are not the same as the bundles you can afford." },
          b: { label: "What do you prefer?", text: "You can still like an option you can’t afford. The model keeps that preference separate from the money in your pocket. It predicts a choice from the options available in that situation." },
        },
        {
          t: "exhibit", n: 6, title: "Options vs. preferences", tag: "Illustrative example", figure: "menu",
          table: { head: ["Full list", "Available today", "Best available"], rows: [["Tea · sandwich · full lunch", "Tea · sandwich", "Sandwich, if you prefer it"]] },
        },
        { t: "takeaway", text: "Before calling a choice strange, check what the person could actually choose." },
      ],
    },
    {
      title: "Consistent doesn’t mean selfish",
      deck: "What rationality asks of the ranking, and what it leaves open.",
      source: "§1.2.2 · PDF pp. 18–19",
      blocks: [
        {
          t: "pair",
          a: { label: "Compare any pair", text: "The model assumes you can compare any two options. You either prefer one or regard them as equally good. If you prefer A to B and B to C, the same ranking puts A ahead of C." },
          b: { label: "You decide what counts", text: "The model doesn’t tell you what to care about. In Osborne’s example, someone values two units of another person’s income as much as one of her own. That concern fits inside the model." },
        },
        {
          t: "exhibit", n: 7, title: "Scoring the altruism exercise", tag: "Osborne’s example, worked", figure: "ranking",
          table: {
            head: ["Own, other", "Own + half of other", "Rank"],
            rows: [["1, 4", "1 + 2 = 3", "Tied first"], ["2, 1", "2 + 0.5 = 2.5", "Third"], ["3, 0", "3 + 0 = 3", "Tied first"]],
          },
        },
        { t: "takeaway", text: "Rational choice asks for consistent preferences. It doesn’t require self-interest." },
      ],
    },
    {
      title: "One ranking, many scorecards",
      deck: "Why Osborne gives Havana, Paris and Venice numbers.",
      source: "§1.2.2 · PDF p. 19",
      blocks: [
        {
          t: "pair",
          a: { label: "The traveler", text: "Three vacation packages are on offer. The traveler prefers Havana. Paris and Venice are equally appealing to her, so they tie. That’s all we know about her preferences." },
          b: { label: "The scorecard", text: "A payoff function{2} makes that ranking easier to work with. Assign Havana a larger number and give Paris and Venice the same number. Both scorecards below describe the same traveler." },
        },
        {
          t: "exhibit", n: 8, title: "Same order, different numbers", tag: "Osborne’s example", figure: "scorecards",
          table: { head: ["Package", "Scorecard A", "Scorecard B"], rows: [["Havana", "1", "10"], ["Paris", "0", "1"], ["Venice", "0", "1"]] },
        },
        { t: "takeaway", text: "A larger payoff means a higher rank here. Equal payoffs mean the options tie." },
      ],
    },
    {
      title: "The gap isn’t a measure of how much you care",
      deck: "Read the order of the numbers, not the distance between them.",
      source: "§1.2.2 · PDF pp. 19–20",
      blocks: [
        { t: "p", text: "Osborne gives two ways to score the same three options. On the first scorecard, the big jump is from B to C. On the second, the big jump is from A to B. Nothing about the person’s ranking changed." },
        { t: "p", text: "In both cases, C comes first, then B, then A. That’s what ordinal{3} means: the numbers show the order. As long as a change keeps the order and any ties, it can represent the same preferences." },
        {
          t: "exhibit", n: 9, title: "Which gap looks bigger?", tag: "Osborne’s example", figure: "gap",
          table: { head: ["Scorecard", "A → B → C", "Ranking"], rows: [["First", "0 → 1 → 100", "C above B above A"], ["Second", "0 → 100 → 101", "C above B above A"]] },
        },
        { t: "takeaway", text: "You can tell what comes first. You can’t tell how strongly the person prefers it." },
      ],
    },
    {
      title: "Then the restaurant adds a special",
      deck: "One order tells you little. A change in the menu gives you a test.",
      source: "§1.2.3 · PDF p. 20",
      blocks: [
        {
          t: "pair",
          a: { label: "Before the special", text: "Suppose you strictly prefer the usual dish to the other regular dish. On a day with no special, you pick your usual. More generally, the model lets you choose either option if they tie for first." },
          b: { label: "After the special", text: "If your preferences stay the same, the new special might beat your usual. But it can’t lift the other regular dish above your usual. The special is new; those two dishes haven’t changed." },
        },
        {
          t: "exhibit", n: 10, title: "Add an option, keep the ranking", tag: "Adapted from Osborne", figure: "special",
          table: { head: ["Menu", "Can be best", "Cannot be best"], rows: [["Usual + other regular", "Usual", "Other regular"], ["+ Today’s special", "Usual or special", "Other regular"]] },
        },
        { t: "takeaway", text: "To test a stable preference, compare what someone chooses across different sets of options." },
      ],
    },
    {
      title: "What if the menu changes what you want?",
      deck: "Back at the restaurant, people don’t always behave as the model predicts.",
      source: "§1.2.4 · PDF p. 21",
      blocks: [
        {
          t: "pair",
          a: { label: "The limit", text: "Osborne points out that adding an unattractive option can change which of the original options people pick. The new option can matter even when nobody wants to order it." },
          b: { label: "When it matters", text: "That mismatch may not matter much if you’re modeling how competition affects prices. It could matter a lot if you’re studying whether advertising changes what people want." },
        },
        {
          t: "exhibit", n: 11, title: "Same limit, different stakes", tag: "Based on Osborne’s discussion", figure: "decoy",
          table: {
            head: ["Question", "What to check"],
            rows: [["How does competition affect prices?", "Does the simplification change the answer?"], ["How does advertising shift choices?", "Does the model let preferences change?"]],
          },
        },
        { t: "takeaway", text: "A model can be useful for one question and miss the point of another." },
      ],
    },
    {
      title: "The same problem can need a different game",
      deck: "The café story gives us three ways to look at the chapters ahead.",
      source: "Preface · PDF pp. 9–11 / §1.3 · pp. 21–22",
      blocks: [
        { t: "p", text: "Osborne’s preface points to two main starting models. A strategic game describes the players’ choices and how those choices fit together. An extensive game places moves in order. A third family, coalitional games, asks what groups can achieve." },
        {
          t: "exhibit", n: 12, title: "What do you want to know?", tag: "Illustrative café callback", figure: "models",
          table: {
            head: ["Model", "Question", "In the café story"],
            rows: [
              ["Strategic", "What does each player choose?", "Both pick without seeing the other’s choice."],
              ["Extensive", "Who moves when?", "One texts before the other picks."],
              ["Coalitional", "What can a group achieve?", "The friends agree on a meeting plan."],
            ],
          },
        },
        { t: "takeaway", text: "Choose the model for the question, not just for the setting." },
      ],
    },
    {
      title: "The next question: would anyone switch?",
      deck: "A model describes the situation. A solution picks out possible outcomes.",
      source: "§1.3 · PDF pp. 21–22",
      blocks: [
        { t: "p", text: "Go back to the two cafés. The model tells us that there are four possible pairs of choices. It doesn’t by itself predict which pair we’ll see. One way to narrow the possibilities is to ask whether anyone would want to change their choice while the other person stays put." },
        { t: "figure", figure: "pairs", caption: "Four pairs of choices. Two are stable, two are not." },
        { t: "p", text: "If both friends go to the same café and each prefers meeting to missing, neither wants to switch alone. That still leaves two possible meeting places. Chapter 2 gives this test a name: Nash equilibrium.{4}" },
        { t: "takeaway", text: "Explaining why a pair of choices can hold is different from predicting which one will happen." },
      ],
    },
    {
      title: "Reading a decision",
      deck: "Start with what each person can do.",
      source: "Chapter 1 · PDF pp. 15–22",
      blocks: [
        { t: "figure", figure: "decision" },
        { t: "try", text: "Pick one decision from today. Ask what would change if the other person chose differently." },
      ],
    },
  ],
};
