import type { ChapterData } from "../book/types";

/**
 * Chapter 12, Repeated games: The Prisoner’s Dilemma (chapter 14 of Osborne’s November 2000 draft). Typed from the draft 14
 * pages of the visual reading companion. Wording is kept as printed; the tables are rebuilt as data and the drawings are new.
 * The printed exhibits carry no number, so they are numbered 1 to 10 in order. Pages are numbered 1 to 15 with no gaps
 * (the draft pages skip one number). The `source` line keeps the pointer into the draft.
 */
export const CH12: ChapterData = {
  title: "Repeated games: The Prisoner’s Dilemma",
  question: "What changes when there’s another round?",
  notes: [
    { id: 1, term: "Strategy", text: "A complete plan for what to do after any history, even a history your own plan was supposed to prevent." },
    { id: 2, term: "Discount factor", text: "Between zero and one. A payoff next round counts δ times as much as the same payoff now." },
    { id: 3, term: "Subgame perfect", text: "Nash asks about the whole plan. Subgame perfection asks again at every history." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Repeated games: The Prisoner’s Dilemma",
      deck: "What changes when there’s another round?",
      source: "Source draft · PDF pp. 368–388",
      blocks: [],
    },
    {
      title: "Would you ask again?",
      deck: "Osborne starts with a neighbor watching your house.",
      source: "§14.1 · PDF pp. 368–369",
      blocks: [
        {
          t: "pair",
          a: { label: "This time", text: "Watching a neighbor’s house takes time. If you expected never to see them again, the immediate cost would be easy to notice and the future benefit easy to ignore." },
          b: { label: "Next time", text: "Neighbors expect to meet again. Someone who takes advantage today may lose help tomorrow. The repeated Prisoner’s Dilemma asks exactly how much future cooperation must be worth for that to matter." },
        },
        {
          t: "exhibit", n: 1, title: "What one round pays", tag: "Osborne’s Figure 389.1", figure: "oneRound",
          table: { head: ["You / other", "Other chooses C", "Other chooses D"], rows: [["You choose C", "2, 2", "0, 3"], ["You choose D", "3, 0", "1, 1"]], mark: [[1, 2]] },
        },
        { t: "takeaway", text: "D pays more in either column today. Both players would still prefer (C,C) to (D,D)." },
      ],
    },
    {
      title: "The game isn’t over",
      deck: "A round is simultaneous. Its outcome doesn’t stay secret.",
      source: "§§14.3–14.4 · PDF pp. 372–374",
      blocks: [
        { t: "p", text: "In every round both players act without seeing the other’s move that round. Once the round is over, both see what happened. Next round they face the same options again. This chapter gives them no known final round." },
        { t: "p", text: "A strategy{1} is a complete plan for what to do after any history, even a history your own plan was supposed to prevent. Saying “cooperate in every round” is a strategy. Saying “we both cooperated” describes an outcome; it does not tell us what either person would do after trouble." },
        { t: "takeaway", text: "A history tells you what happened. A strategy tells you what to do next." },
      ],
    },
    {
      title: "How much is tomorrow worth today?",
      deck: "The discount factor controls what later rounds are worth.",
      source: "§14.2 · PDF pp. 370–372",
      blocks: [
        {
          t: "pair",
          a: { label: "Discounting", text: "Call the discount factor{2} δ, between zero and one. A payoff next round counts δ times as much as the same payoff now. Two rounds away, the weight is δ². Near one, people put more weight on the future." },
          b: { label: "Normalizing", text: "Multiply the discounted total by 1−δ to get the discounted average. That changes the scale, not the ranking. Two points every round now average to 2, however patient the player is." },
        },
        {
          t: "exhibit", n: 2, title: "The same two points", tag: "If δ = 0.8", figure: "discount",
          table: { head: ["When received", "Weight in total", "Value in total"], rows: [["Now", "1", "2"], ["Next round", "0.8", "1.6"], ["Two rounds later", "0.64", "1.28"]] },
        },
        { t: "takeaway", text: "Changing payoff gaps can change how people rank streams, even if the one-round rankings stay the same." },
      ],
    },
    {
      title: "One good round. The rest at a loss.",
      deck: "A permanent response turns a short-term gain into a long-term comparison.",
      source: "§14.5.1 · PDF pp. 375–376",
      blocks: [
        {
          t: "pair",
          a: { label: "Cooperate", text: "If both start with C and switch to D forever after the other defects, both keep getting 2 on the planned path. Against an opponent using this rule, defect once and their next move is D." },
          b: { label: "Deviate", text: "You get 3 now. Once your opponent plays D forever, your best response is D, for 1 each future round. In today’s units, compare the extra 1 now with the future losses, δ + δ² + ... = δ/(1−δ)." },
        },
        {
          t: "exhibit", n: 3, title: "The patience threshold", tag: "Normalized payoffs", figure: "patience",
          table: { head: ["Your plan", "Payoff stream", "Discounted average"], rows: [["Stay with C", "2, 2, 2, ...", "2"], ["Defect, then best respond", "3, 1, 1, ...", "3 − 2δ"]] },
        },
        { t: "takeaway", text: "At δ ≥ ½ the gain doesn’t pay. This establishes Nash, not yet credibility after a defection." },
      ],
    },
    {
      title: "Can you forgive without inviting more?",
      deck: "Instead of responding forever, count down a fixed number of rounds.",
      source: "§14.5.2 · PDF pp. 376–377",
      blocks: [
        {
          t: "pair",
          a: { label: "Start the clock", text: "When a defection triggers k rounds of D, the best reply during those rounds is to play D too. After the countdown, cooperation resumes. The deviation earns one now and costs one in each of the next k rounds." },
          b: { label: "Add the losses", text: "The deviation pays only if 1 is bigger than δ + δ² + ... + δᵏ. For k = 1, the loss is just δ, always less than one. Two or more rounds can deter the deviation if the future matters enough." },
        },
        {
          t: "exhibit", n: 4, title: "Punishment length", tag: "Thresholds rounded", figure: "punish",
          table: { head: ["Rounds of D", "Minimum δ", "What happens next"], rows: [["1", "None below 1", "Returns to C"], ["2", "About 0.618", "Returns to C"], ["3", "About 0.544", "Returns to C"]] },
        },
        { t: "takeaway", text: "Shorter punishments can work, but they ask both players to put more weight on the future." },
      ],
    },
    {
      title: "Copy the last move",
      deck: "Tit-for-tat starts with cooperation, then copies the other player.",
      source: "§§14.4–14.5.3 · PDF pp. 374–377",
      blocks: [
        {
          t: "pair",
          a: { label: "The reply rule", text: "If the other player chose C last round, play C now. If they chose D, play D. Against this rule, you can keep choosing D after defecting, or return to C to get the opponent to return to C next." },
          b: { label: "How to test it", text: "Defecting forever yields 3, then 1 forever. Alternating D and C against a copier earns 3, then 0, on repeat. Compare both streams against 2 forever. In this example both comparisons are met when δ ≥ ½." },
        },
        {
          t: "exhibit", n: 5, title: "Against tit-for-tat", tag: "Normalized payoffs", figure: "copy",
          table: { head: ["Your action pattern", "Your payoff stream", "Discounted average"], rows: [["Always C", "2, 2, ...", "2"], ["Always D", "3, 1, 1, ...", "3 − 2δ"], ["Alternate D and C", "3, 0, 3, 0, ...", "3/(1+δ)"]] },
        },
        { t: "takeaway", text: "A rule can support cooperation from the start and still be a poor reply after a bad history." },
      ],
    },
    {
      title: "More than two futures",
      deck: "Repetition can share the good and bad rounds in different proportions.",
      source: "§14.6 · PDF pp. 377–381",
      blocks: [
        {
          t: "pair",
          a: { label: "Build a cycle", text: "Suppose the players repeat (C,C), then (C,D). The first player alternates 2 and 0. The second alternates 2 and 3. Their simple averages are 1 and 2½." },
          b: { label: "Change the mix", text: "The discounted averages approach these simple averages as δ approaches one. By varying the frequency of the four possible outcomes, the players can approximate weighted combinations of the four payoff pairs." },
        },
        {
          t: "exhibit", n: 6, title: "Four corners, many averages", tag: "Based on Figure 400.1", figure: "corners",
          table: { head: ["Stage outcome", "Player 1 payoff", "Player 2 payoff"], rows: [["C,C", "2", "2"], ["C,D", "0", "3"], ["D,C", "3", "0"], ["D,D", "1", "1"]] },
        },
        { t: "takeaway", text: "Payoffs a path can produce are one question. Whether anyone will stay on that path is another." },
      ],
    },
    {
      title: "The floor is one",
      deck: "Neither player needs to accept a deal worse than playing D.",
      source: "§14.6 · PDF pp. 379–381",
      blocks: [
        {
          t: "pair",
          a: { label: "The guarantee", text: "Playing D every round guarantees at least 1 against any response. That sets a lower bound for equilibrium payoffs. Mutual D every round is an equilibrium, even for very patient players." },
          b: { label: "Above the floor", text: "For an attainable average strictly above 1 for both players, repeat a cycle approximating it and switch to D forever after a deviation. With enough patience the recurring gain over 1 can outweigh a one-round temptation." },
        },
        {
          t: "exhibit", n: 7, title: "Two separate tests", tag: "Payoffs as δ approaches 1", figure: "floor",
          table: { head: ["Test", "What it asks"], rows: [["Feasibility", "Could a mix of stage outcomes produce it?"], ["Individual rationality", "Can either player guarantee more by playing D?"]] },
        },
        { t: "takeaway", text: "The result is approximate for patient players; it does not say that every particular path with a good average works." },
      ],
    },
    {
      title: "A good average can hide a bad moment",
      deck: "Try cooperating once, then planning to defect forever.",
      source: "§14.6 · PDF p. 381",
      blocks: [
        { t: "p", text: "Both players average more than 1 as long as the first round matters at all: they get 2 today, then 1 forever. But the plan unravels today. If you defect immediately against the promised C, you get 3 instead of 2. You can still guarantee at least 1 in all later rounds." },
        { t: "p", text: "There’s no future stream of better treatment left to lose. So this exact path cannot be an equilibrium, even though its discounted average clears the floor." },
        { t: "takeaway", text: "A sustainable payoff need not come from the schedule you first imagined." },
      ],
    },
    {
      title: "Test the rule after something goes wrong",
      deck: "Nash asks about the whole plan. Subgame perfection asks again at every history.",
      source: "§§14.7–14.8 · PDF pp. 381–384",
      blocks: [
        {
          t: "pair",
          a: { label: "The small test", text: "After any history, change just the next action. Then return to your original rule, applied to the new history your deviation creates. If any such switch improves your payoff, the plan is not subgame perfect{3}." },
          b: { label: "Why it suffices", text: "With bounded payoffs and δ below one, distant losses and gains matter less. If a long deviation pays, a finite portion can capture its gain. Working backward through those changes finds a profitable single change somewhere." },
        },
        {
          t: "exhibit", n: 8, title: "Check both types of history", tag: "One-deviation test", figure: "histories",
          table: { head: ["History", "Question"], rows: [["On the plan", "Would I gain by breaking it now?"], ["Off the plan", "Would I really take this promised response?"]] },
        },
        { t: "takeaway", text: "The response must make sense after the violation, not just sound convincing before it." },
      ],
    },
    {
      title: "The rule that punishes its own mistake",
      deck: "Triggering on either player’s D makes permanent punishment credible here.",
      source: "§14.8.1–2 · PDF pp. 383–385",
      blocks: [
        {
          t: "pair",
          a: { label: "The original rule", text: "Under the opponent-only rule, the player who defected is still told to cooperate next round if their rival has only played C. That player would rather play D against the rival’s punishment. The plan thus fails after this history." },
          b: { label: "The fix", text: "Trigger when either player defects. Now the rule tells both to play D during punishment, even the person who started it. Each is best responding to the other’s D. The same change can make a fixed-length response credible." },
        },
        {
          t: "exhibit", n: 9, title: "After (C,D)", tag: "Two trigger designs", figure: "triggers",
          table: { head: ["Rule", "Next prescribed actions"], rows: [["Opponent-only trigger", "D,C: the second player wants to switch"], ["Either-player trigger", "D,D: neither wants to switch"]] },
        },
        { t: "takeaway", text: "The modified permanent rule is subgame perfect for δ ≥ ½ in this game." },
      ],
    },
    {
      title: "When copying gets stuck in an echo",
      deck: "Tit-for-tat can turn one mistake into alternating retaliation.",
      source: "§14.8.3 · PDF pp. 385–386",
      blocks: [
        {
          t: "pair",
          a: { label: "An uneven history", text: "After an outcome with one C and one D, two copiers exchange roles each round. One can choose D to lock in mutual D instead; the other can choose C to restore mutual C." },
          b: { label: "A history of mutual D", text: "Following tit-for-tat after mutual D means playing D forever. If the future matters enough, one player prefers switching to C to trade rounds of 0 and 3 instead." },
        },
        {
          t: "exhibit", n: 10, title: "After-the-fact incentives", tag: "For Osborne’s 2,3,1,0 payoffs", figure: "echo",
          table: { head: ["History checked", "Condition from the test"], rows: [["Uneven last moves", "One side needs δ ≥ ½"], ["Last round was D,D", "Staying at D needs δ ≤ ½"]] },
        },
        { t: "takeaway", text: "For these exact payoffs, the pair is Nash for δ ≥ ½ but subgame perfect only at δ = ½." },
      ],
    },
    {
      title: "What repetition can and cannot do",
      deck: "A credible threat broadens the possibilities. It doesn’t pick one for you.",
      source: "§14.8.4 · PDF pp. 387–388",
      blocks: [
        { t: "p", text: "Take a cycle that gives both players a long-run average above 1. Each follows its part so long as the whole history agrees with the cycle. After any deviation by either player, both choose D forever. That punishment is credible because D is a best reply to D." },
        { t: "p", text: "For sufficiently patient players, these plans can approximate the feasible payoffs that clear both players’ floor, not just constant cooperation. Mutual D still works too. Repetition puts more outcomes on the table; it does not tell us which equilibrium people will select." },
        { t: "takeaway", text: "Look for a future worth protecting and a response that remains sensible once you need it." },
      ],
    },
    {
      title: "Put the ideas together",
      deck: "The questions to carry into the next chapter.",
      source: "Draft chapter 14 · PDF pp. 368–388",
      blocks: [
        { t: "figure", figure: "putFuture" },
        { t: "try", text: "Pick a repeated decision. Ask which response would still be worth making once the other person has broken the agreement." },
      ],
    },
  ],
};
