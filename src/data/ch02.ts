import type { ChapterData } from "../book/types";

/**
 * Chapter 2, Nash Equilibrium: Theory (draft chapter 2). Typed from the Chapter 2 pages of the visual reading companion
 * to Martin J. Osborne's November 2000 draft. Wording is kept as printed; the tables are rebuilt as data and the drawings
 * are new. Pages are numbered 1 to 18 with no gaps (the printed header skips 02). The `source` line keeps the pointer
 * into the draft.
 */
export const CH02: ChapterData = {
  title: "Nash Equilibrium: Theory",
  question: "Would anyone do better by switching alone?",
  notes: [
    { id: 1, term: "Action profile", text: "One action from each player." },
    { id: 2, term: "Best reply", text: "A chosen action that is at least as good as every alternative for that player, with the other players’ actions held fixed." },
    { id: 3, term: "Equilibrium", text: "A possible steady state. People act on beliefs about others’ choices, and those beliefs turn out to be right. If a switch by one player improves nobody’s payoff, it is a Nash equilibrium." },
    { id: 4, term: "Focal point", text: "Something that makes one of several stable outcomes stand out without anyone needing to propose it." },
    { id: 5, term: "Strictly dominates", text: "Always gets you a better result than the other action." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Nash Equilibrium: Theory",
      deck: "Would anyone do better by switching alone?",
      source: "Source draft · PDF pp. 23–63",
      blocks: [],
    },
    {
      title: "You pick once. So does everyone else.",
      deck: "A strategic game is a model of decisions made without seeing the other choices.",
      source: "§2.1 · PDF pp. 23–24",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "List the players, then the actions each can take. One action from each player gives you an action profile.{1} Each player ranks the possible profiles, not just her own moves." },
          b: { label: "What “at once” means", text: "People needn’t move at the same instant. What matters is that neither knows the other’s choice when committing. Even a plan can count as one action if you cannot revise it." },
        },
        {
          t: "exhibit", n: 1, title: "Model ingredients", tag: "Original table", figure: "c2Model",
          table: { head: ["Players", "Actions", "Preferences"], rows: [["Who decides?", "What can each do?", "How does each rank the combinations?"]] },
        },
        { t: "takeaway", text: "The other player’s move is part of the outcome you have to rank." },
      ],
    },
    {
      title: "Two cells. One choice.",
      deck: "Osborne’s Prisoner’s Dilemma starts with two suspects held apart.",
      source: "§2.2 · PDF pp. 24–25",
      blocks: [
        {
          t: "pair",
          a: { label: "What each knows", text: "There is enough evidence for a minor conviction. The larger charge needs testimony. If just one suspect informs, that person goes free and the other serves four years." },
          b: { label: "What each can do", text: "Each can stay quiet or inform. If both stay quiet, each serves one year. If both inform, each serves three. The first number in each cell is the row player’s sentence." },
        },
        {
          t: "exhibit", n: 2, title: "Years in prison", tag: "Original table", figure: "c2Held",
          table: {
            head: ["Suspect 1 / Suspect 2", "Quiet", "Inform"],
            rows: [["Quiet", "1, 1", "4, 0"], ["Inform", "0, 4", "3, 3"]],
            mark: [[1, 2]],
          },
        },
        { t: "takeaway", text: "These numbers are years, not points. A lower number is better." },
      ],
    },
    {
      title: "Why both inform",
      deck: "Test each person’s options while holding the other’s choice fixed.",
      source: "§2.2.1 / §2.7.1 · PDF pp. 25–26, 36–38",
      blocks: [
        {
          t: "pair",
          a: { label: "Compare the sentences", text: "If the other stays quiet, informing cuts your sentence from one year to zero. If the other informs, informing cuts it from four years to three. Informing wins either way." },
          b: { label: "Outside the cells", text: "In Osborne’s joint-project example, each partner has a reason to coast if the other does the work. Yet both working beats both coasting. The choices that are individually attractive can undermine the joint result." },
        },
        {
          t: "exhibit", n: 3, title: "One suspect’s sentence", tag: "Original table", figure: "c2Sentence",
          table: {
            head: ["Other chooses", "You stay quiet", "You inform"],
            rows: [["Quiet", "1 year", "0 years"], ["Inform", "4 years", "3 years"]],
          },
        },
        { t: "takeaway", text: "Mutual silence is better for both. It doesn’t survive a one-person switch." },
      ],
    },
    {
      title: "One evening. Two favorite concerts.",
      deck: "Both people want to go together; they disagree about where.",
      source: "§2.3 / §2.7.2 · PDF pp. 28–29, 39–40",
      blocks: [
        {
          t: "pair",
          a: { label: "Bach or Stravinsky?", text: "One prefers Bach; the other prefers Stravinsky. Both would rather attend either concert together than sit alone at their favorite." },
          b: { label: "Find the two matches", text: "If both choose Bach, the Stravinsky fan would rather stay together than switch alone. The same logic keeps them together at Stravinsky. They agree about meeting, not which meeting they want." },
        },
        {
          t: "exhibit", n: 4, title: "Bach or Stravinsky?", tag: "Osborne’s payoffs", figure: "c2Concerts",
          table: {
            head: ["Row / Column", "Bach", "Stravinsky"],
            rows: [["Bach", "2, 1", "0, 0"], ["Stravinsky", "0, 0", "1, 2"]],
            mark: [[0, 1], [1, 2]],
          },
        },
        { t: "takeaway", text: "Both matches can hold. The model doesn’t say which favorite wins." },
      ],
    },
    {
      title: "One wants to match. One wants to miss.",
      deck: "Matching Pennies has no equilibrium in fixed choices.",
      source: "§2.4 / §2.7.3 · PDF pp. 29–30, 40",
      blocks: [
        {
          t: "pair",
          a: { label: "The coin game", text: "Two people each show heads or tails. If the sides match, the second player pays the first a dollar. If they differ, the first pays the second." },
          b: { label: "Follow the replies", text: "At either match, the second player would flip. At either mismatch, the first player would flip. Every cell has someone who wants out." },
        },
        {
          t: "exhibit", n: 5, title: "Matching Pennies", tag: "Osborne’s payoffs", figure: "c2Pennies",
          table: {
            head: ["Row / Column", "Heads", "Tails"],
            rows: [["Heads", "1, −1", "−1, 1"], ["Tails", "−1, 1", "1, −1"]],
          },
        },
        { t: "takeaway", text: "No fixed pair passes. Chapter 4 asks what changes when players can randomize." },
      ],
    },
    {
      title: "Will the other hunter stay at their post?",
      deck: "Rousseau’s hunt is about trusting the other person to do their part.",
      source: "§2.5 / §2.7.4 · PDF pp. 30–31, 40–41",
      blocks: [
        {
          t: "pair",
          a: { label: "The stag", text: "Each hunter would rather share a stag than catch a hare. But the stag only gets caught if all hunters stay at their posts. You can leave to catch a hare alone, and the others lose the stag." },
          b: { label: "The hare", text: "In the two-hunter version, if your partner stays, stay. If they chase a hare, a hare is better than waiting empty-handed. Both hunters can settle on either plan." },
        },
        {
          t: "exhibit", n: 6, title: "Stag Hunt", tag: "Osborne’s payoffs", figure: "c2Stag",
          table: {
            head: ["Row / Column", "Stag", "Hare"],
            rows: [["Stag", "2, 2", "0, 1"], ["Hare", "1, 0", "1, 1"]],
            mark: [[0, 1], [1, 2]],
          },
        },
        { t: "takeaway", text: "Unlike the prisoners, the hunters can sustain the better joint outcome." },
      ],
    },
    {
      title: "Would anyone switch on their own?",
      deck: "Nash equilibrium applies this test to an entire profile.",
      source: "§2.6 · PDF pp. 31–36",
      blocks: [
        {
          t: "pair",
          a: { label: "Fix everyone else", text: "Pick a player and hold the other players’ actions fixed. If the chosen action is at least as good as every alternative for that player, it’s a best reply.{2} Repeat for everyone." },
          b: { label: "Check expectations", text: "Osborne treats equilibrium{3} as a possible steady state. People act on beliefs about others’ choices, and those beliefs turn out to be right. Regular buyers and sellers meeting different partners illustrate the idea." },
        },
        {
          t: "exhibit", n: 7, title: "The equilibrium test", tag: "Original table", figure: "c2Switch",
          table: {
            head: ["A unilateral switch…", "What that tells you"],
            rows: [["Improves someone’s payoff", "Not an equilibrium"], ["Improves nobody’s payoff", "Nash equilibrium"]],
          },
        },
        { t: "takeaway", text: "An equilibrium need not benefit everyone. It only has to withstand a switch by one player." },
      ],
    },
    {
      title: "A payoff table doesn’t tell you what people value.",
      deck: "Osborne asks what a laboratory experiment actually tests.",
      source: "§2.6 / §2.7.1 · PDF pp. 33–38",
      blocks: [
        {
          t: "pair",
          a: { label: "What the studies found", text: "Osborne reports a study where 78% informed in the last ten of twenty rounds against different opponents. Other setups gave different rates. Allowing face-to-face communication often lowered informing." },
          b: { label: "What it can’t prove", text: "A participant may care about the other person’s reward or may still be learning the game. Facing the same opponent repeatedly changes the stakes. A result can test several assumptions at once." },
        },
        { t: "takeaway", text: "In the specified dilemma, mistaken beliefs about the other move cannot make staying quiet optimal." },
      ],
    },
    {
      title: "Why pick fifty-fifty?",
      deck: "A focal point can help people find one of several stable outcomes.",
      source: "§2.7.5–6 · PDF pp. 41–42",
      blocks: [
        {
          t: "pair",
          a: { label: "The $100 question", text: "Two people independently split $100 into two piles. In Osborne’s example, they each get $10 if the splits match and nothing if they differ. Every matching split can hold." },
          b: { label: "The natural answer", text: "Fifty-fifty stands out without anyone needing to propose it. In a version of the concert game where both prefer Bach, a shared favorite could do the same. Both going to Stravinsky would still be stable." },
        },
        { t: "takeaway", text: "A focal point{4} can guide expectations. The equilibrium test itself doesn’t pick a winner." },
      ],
    },
    {
      title: "Mark the best replies",
      deck: "Scan down for the first payoff and across for the second.",
      source: "§2.8.1–3 · PDF pp. 45–51",
      blocks: [
        {
          t: "pair",
          a: { label: "Hold a column fixed", text: "Compare first numbers down each column. If the column player picks R, T and B tie at 1. Keep them both: a best-response function can return several answers." },
          b: { label: "Hold a row fixed", text: "Compare second numbers across each row. A cell with both payoffs marked is a pair of mutual best replies. Here those cells are (M, L) and (B, R)." },
        },
        {
          t: "exhibit", n: 8, title: "Find two stars in a cell", tag: "Osborne’s payoffs", figure: "c2Stars",
          table: {
            head: ["Row / Column", "L", "C", "R"],
            rows: [["T", "1, 2★", "2★, 1", "1★, 0"], ["M", "2★, 1★", "0, 1★", "0, 0"], ["B", "0, 1", "0, 0", "1★, 2★"]],
            mark: [[1, 1], [2, 3]],
          },
        },
        { t: "takeaway", text: "For continuous choices, the same idea is to find where both best-response curves agree." },
      ],
    },
    {
      title: "Who pays for the park?",
      deck: "You can enjoy a public good even if you didn’t help pay for it.",
      source: "§2.7.7 · PDF pp. 42–43",
      blocks: [
        {
          t: "pair",
          a: { label: "Exactly enough", text: "Suppose at least three people must contribute, and contributions are never refunded. Everyone would prefer a free park, but would rather pay and get it than have none." },
          b: { label: "The threshold", text: "With exactly three contributors, no payer wants to quit: the park would disappear. With nobody contributing, paying alone loses money. If four or more pay, one can drop out and still enjoy the park." },
        },
        {
          t: "exhibit", n: 9, title: "Three required contributors", tag: "Original table", figure: "c2Park",
          table: {
            head: ["Contributors", "Does anyone gain by switching?", "Equilibrium?"],
            rows: [["0", "No", "Yes"], ["1 or 2", "A contributor can save money", "No"], ["3", "No", "Yes"], ["4 or more", "A contributor can free ride", "No"]],
          },
        },
        { t: "takeaway", text: "A funded park and an unfunded park can both be stable." },
      ],
    },
    {
      title: "When their contribution replaces yours",
      deck: "Let each person choose how much to give.",
      source: "§2.8.4 · PDF pp. 52–55",
      blocks: [
        {
          t: "pair",
          a: { label: "Total benefit, own cost", text: "You benefit from the sum of the gifts, but pay only your own. Under Osborne’s assumptions, if the other person gives one more unit, your best reply can fall by one, until you reach zero." },
          b: { label: "Find both replies", text: "If you want six units funded and would give six on your own, three from your partner can leave you wanting to give three. That is only your reply. The other person has to want their gift too." },
        },
        {
          t: "exhibit", n: 10, title: "Illustrative target: 6", tag: "Original table", figure: "c2Replace",
          table: { head: ["They give", "Your best reply", "Total"], rows: [["0", "6", "6"], ["3", "3", "6"], ["7", "0", "7"]] },
        },
        { t: "takeaway", text: "A best reply for one person is not yet an equilibrium for both." },
      ],
    },
    {
      title: "Always worse, or just sometimes worse?",
      deck: "That difference tells you what you can cross out.",
      source: "§2.7.8 / §2.9.1–2 · PDF pp. 43, 55–58",
      blocks: [
        {
          t: "pair",
          a: { label: "Strict domination", text: "At a red light, one lane is empty and the other has a car. If the empty lane always gets you through faster, it strictly dominates{5} waiting behind the car." },
          b: { label: "Weak domination", text: "Put a car in both lanes. The left is faster if the right car waits to turn, but ties otherwise. The right can still be a best reply in the tied case." },
        },
        {
          t: "exhibit", n: 11, title: "What can be crossed out?", tag: "Original table", figure: "c2Cross",
          table: {
            head: ["Alternative action", "Can worse action appear in Nash?"],
            rows: [["Strictly better every time", "No"], ["Never worse, better at least once", "Yes, in a nonstrict equilibrium"]],
          },
        },
        { t: "takeaway", text: "Strictly dominated actions never appear in equilibrium. Weakly dominated ones can appear in a nonstrict equilibrium." },
      ],
    },
    {
      title: "Everyone votes for B. Most prefer A.",
      deck: "An equilibrium can include a vote for a less-preferred candidate.",
      source: "§2.9.3 · PDF pp. 58–59",
      blocks: [
        {
          t: "pair",
          a: { label: "The rules", text: "An odd number vote for A or B. Nobody abstains and most prefer A. Voting for A can’t hurt A, and it elects A when the voter is pivotal." },
          b: { label: "Nobody is pivotal", text: "Suppose everyone votes for B. If there are at least three people, one A supporter switching cannot reverse the result. They prefer an A victory, but this switch won’t produce one." },
        },
        {
          t: "exhibit", n: 12, title: "Three voters", tag: "Original table", figure: "c2Ballot",
          table: { head: ["Ballots", "Winner", "What changed?"], rows: [["B, B, B", "B", "Starting point"], ["A, B, B", "B", "One ballot, same winner"]] },
        },
        { t: "takeaway", text: "An action can be worse in some situations and still tie in the one you are testing." },
      ],
    },
    {
      title: "Say what you want. The middle report wins.",
      deck: "Under these assumptions, the median rule makes honesty a best reply.",
      source: "§2.9.4 · PDF pp. 59–61",
      blocks: [
        {
          t: "pair",
          a: { label: "Choose a number", text: "Everyone reports a policy on a line, and the middle report wins. There are an odd number of people. Each likes a policy less the farther it is from their favorite." },
          b: { label: "Hold others fixed", text: "If two others report 2 and 9, your report controls the result between those bounds. If your ideal is 5, reporting 5 gets you 5. Stretching to 7 moves the result away from your ideal." },
        },
        {
          t: "exhibit", n: 13, title: "Others report 2 and 9", tag: "Original table", figure: "c2Median",
          table: { head: ["Your report", "Chosen median", "Distance from ideal 5"], rows: [["5", "5", "0"], ["7", "7", "2"]] },
        },
        { t: "takeaway", text: "Truthful reporting is an equilibrium under this rule. It isn’t necessarily the only one." },
      ],
    },
    {
      title: "Same roles don’t require the same moves",
      deck: "A game can be symmetric even when some equilibria aren’t.",
      source: "§2.7.5 / §2.10 · PDF pp. 41, 61–63",
      blocks: [
        {
          t: "pair",
          a: { label: "A shared rule", text: "Two pedestrians from the same population avoid a collision if each steps to their own right or each to their own left. Exchanging their labels changes nothing. Either shared convention can hold." },
          b: { label: "A contrast", text: "In the Hawk–Dove exercise, each animal wants to be aggressive against a passive opponent and passive against an aggressive one. Roles are interchangeable, but their equilibrium moves differ." },
        },
        {
          t: "exhibit", n: 14, title: "Symmetry of game vs. result", tag: "Original table", figure: "c2Symmetry",
          table: { head: ["Situation", "Pure equilibrium moves"], rows: [["Pedestrians", "Both left, or both right"], ["Hawk–Dove", "One aggressive, one passive"]] },
        },
        { t: "takeaway", text: "Symmetry can describe the rules without requiring the players to pick identical actions." },
      ],
    },
    {
      title: "Put the ideas together",
      deck: "The questions to carry into the next chapter.",
      source: "Chapter 2 · PDF pp. 23–63",
      blocks: [
        { t: "figure", figure: "c2Plan" },
        { t: "try", text: "Pick a decision involving two people. Hold one person’s choice fixed and ask what the other would do." },
      ],
    },
  ],
};
