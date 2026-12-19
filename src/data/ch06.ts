import type { ChapterData } from "../book/types";

/**
 * Chapter 6, Extensive Games with Perfect Information: Extensions and Discussion (draft chapter 7). Typed from the
 * Chapter 7 pages of the visual reading companion to Martin J. Osborne's November 2000 draft. Wording is kept as
 * printed; the tables are rebuilt as data and the drawings are new.
 * Pages are numbered 1 to 15 with no gaps. The `source` line keeps the pointer into the draft.
 */
export const CH06: ChapterData = {
  title: "Extensive Games with Perfect Information: Extensions and Discussion",
  question: "What changes when the game changes?",
  notes: [
    { id: 1, term: "Condorcet winner", text: "An alternative that beats every rival head to head." },
    { id: 2, term: "Top cycle set", text: "Osborne’s name for the alternatives that can reach every rival through a chain of majority wins." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Extensive Games with Perfect Information: Extensions and Discussion",
      deck: "What changes when the game changes?",
      source: "Draft pp. 201–233 · PDF pp. 210–242",
      blocks: [],
    },
    {
      title: "Two stages, one blind choice",
      deck: "The players know the past, not each other’s current move.",
      source: "Draft pp. 203–206 · PDF pp. 212–215",
      blocks: [
        {
          t: "pair",
          a: { label: "First move", text: "Osborne’s first player can stay home with a book or go out. Go out, and both players pick Bach or Stravinsky independently. Neither gets to see the other pick before choosing." },
          b: { label: "Second stage", text: "A strategy is more than the first move. The first player’s plan must name a composer even if she intends to stay home." },
        },
        {
          t: "exhibit", n: 1, title: "Setup", tag: "", figure: "c6Setup",
          table: { head: ["First action", "Next actions"], rows: [["Book", "Game ends"], ["Concert", "Both pick independently"]] },
        },
        { t: "takeaway", text: "Simultaneous means the choices are hidden from each other at that stage." },
      ],
    },
    {
      title: "Solve the concert before the evening",
      deck: "Work backward, but solve the whole last-stage game.",
      source: "Draft pp. 204–206 · PDF pp. 213–215",
      blocks: [
        { t: "p", text: "Bach together and Stravinsky together are both stable: neither person wants to switch and attend alone. Player 1 prefers Bach together to reading, but reading to Stravinsky together." },
        {
          t: "exhibit", n: 2, title: "Backward induction", tag: "", figure: "c6Backward",
          table: {
            head: ["Concert continuation", "Player 1’s earlier move"],
            rows: [["Both pick Bach", "Go out"], ["Both pick Stravinsky", "Read at home"]],
          },
        },
        { t: "takeaway", text: "Both plans are subgame perfect. Even the home plan must specify a credible concert choice." },
      ],
    },
    {
      title: "Would you pay to enter?",
      deck: "A fixed entry fee changes the entry decision, not the output decision after entry.",
      source: "Draft pp. 209–210 · PDF pp. 218–219",
      blocks: [
        {
          t: "pair",
          a: { label: "Enter or stay out", text: "The challenger moves first. If it enters, both firms choose how much to produce at once. If it stays out, the incumbent sets output as a monopolist." },
          b: { label: "Set output", text: "In Osborne’s linear example, let demand minus unit cost be 12. Each firm makes 16 before the fee in the post-entry equilibrium." },
        },
        {
          t: "exhibit", n: 3, title: "Worked example", tag: "", figure: "c6Entry",
          table: {
            head: ["Branch", "Output", "Challenger profit"],
            rows: [["In", "4 each", "16 minus fee"], ["Out", "6 for incumbent", "0"]],
          },
        },
        { t: "takeaway", text: "Enter below a fee of 16, stay out above 16, and either can be optimal at 16." },
      ],
    },
    {
      title: "A threat must work after entry",
      deck: "A warning can deter entry only if it is credible once entry happens.",
      source: "Draft pp. 210 · PDF pp. 219",
      blocks: [
        {
          t: "pair",
          a: { label: "The threat", text: "The incumbent could announce it will flood the market if the challenger comes in. If the announcement worked, the incumbent would get to keep its monopoly." },
          b: { label: "The incentive", text: "But once the challenger has paid the fee, flooding the market is not the incumbent’s best response to the equilibrium output. Backward induction rules out this threat." },
        },
        { t: "takeaway", text: "Check what the player would actually want to do once the threatened event occurs." },
      ],
    },
    {
      title: "When nobody can change the result",
      deck: "Turning voters into players creates equilibria that are easy to miss.",
      source: "Draft pp. 211–213 · PDF pp. 220–222",
      blocks: [
        {
          t: "pair",
          a: { label: "The vote", text: "In Osborne’s election model, candidates announce positions first. Voters then cast their ballots. If everyone backs the same candidate, a single switch cannot overturn the result. Even a voter who dislikes the winner has no profitable deviation there." },
          b: { label: "The refinement", text: "So Nash equilibrium by itself may allow nearly any pair of positions. Take out weakly dominated votes in the two-candidate case, and the bite returns: a vote for your favorite never gives a worse result, and can help when you are pivotal." },
        },
        { t: "takeaway", text: "In this two-candidate model, the surviving outcome puts both candidates at the median voter’s favorite position." },
      ],
    },
    {
      title: "The first ballot isn’t the final choice",
      deck: "Committee members look through the ballot to the likely result.",
      source: "Draft pp. 213–216 · PDF pp. 222–225",
      blocks: [
        { t: "p", text: "Suppose the committee can accept X now or send Y and Z to a second vote. If Y would beat Z in that vote, a vote to delay is effectively a vote for Y." },
        { t: "p", text: "People do not have to rank Y or Z first to work this out. At the opening ballot they compare X with the expected survivor, Y." },
        {
          t: "exhibit", n: 4, title: "Pairwise majorities", tag: "", figure: "c6Ballot",
          table: { head: ["Voter 1", "Voter 2", "Voter 3"], rows: [["X > Y > Z", "Y > Z > X", "Z > X > Y"]] },
        },
        { t: "takeaway", text: "Y beats Z, then X beats Y. Change the agenda and one of the other choices can win." },
      ],
    },
    {
      title: "When the agenda can change everything",
      deck: "A Condorcet winner beats every rival head to head.",
      source: "Draft pp. 215–217 · PDF pp. 224–226",
      blocks: [
        {
          t: "pair",
          a: { label: "A clear winner", text: "If X beats every alternative separately, work backward. Whenever a ballot gives members a route to X, a majority favors it over what comes from the other branch. So a Condorcet winner{1} survives every binary agenda here." },
          b: { label: "A cycle", text: "If majorities cycle, that protection disappears. An option may beat some rivals only by a chain of majority wins. Osborne calls the alternatives that can reach every rival this way the top cycle set.{2}" },
        },
        { t: "takeaway", text: "The top cycle tells you which outcomes some agenda can produce under sophisticated voting, not which outcomes everyone likes." },
      ],
    },
    {
      title: "Why the big firm can leave first",
      deck: "The smaller firm can stay profitable on its own for longer.",
      source: "Draft pp. 217–220 · PDF pp. 226–229",
      blocks: [
        {
          t: "pair",
          a: { label: "Capacity", text: "Osborne assumes each firm can either produce at a fixed capacity or leave permanently. As demand falls, a big firm selling more units can push the market price below cost sooner, even alone." },
          b: { label: "Waiting", text: "If its future solo profits outweigh one period of losses alongside the bigger firm, the smaller one can afford to stay. Going backward, the big firm then leaves once the market can no longer sustain both." },
        },
        { t: "takeaway", text: "The small firm’s ability to wait changes the large firm’s best choice today." },
      ],
    },
    {
      title: "The financing changes the game",
      deck: "The small firm may need access to debt even if it never borrows.",
      source: "Draft pp. 220–222 · PDF pp. 229–231",
      blocks: [
        {
          t: "pair",
          a: { label: "Without credit", text: "Suppose the large firm calls the small firm’s bluff and stays one more period. With no borrowing allowed, the small firm cannot absorb the loss. It leaves, and the big firm gets the remaining solo profits." },
          b: { label: "With credit", text: "If the small firm can fund enough loss-making periods, the large firm’s early losses can wipe out its later solo gains. Then it is better off leaving immediately." },
        },
        {
          t: "exhibit", n: 5, title: "What changes?", tag: "", figure: "c6Credit",
          table: {
            head: ["Small firm’s constraint", "Can it wait out a deviation?"],
            rows: [["Cannot go into debt", "No: it must avoid a loss."], ["Can fund enough losses", "Yes: waiting is credible."]],
          },
        },
        { t: "takeaway", text: "The relevant question is whether the small firm can survive the move that never happens in equilibrium." },
      ],
    },
    {
      title: "Now chance gets a turn",
      deck: "An external random event adds branches with probabilities.",
      source: "Draft pp. 222–223 · PDF pp. 231–232",
      blocks: [
        { t: "p", text: "Player 1 can take A for a certain payoff of 1. If she picks B, half the time she gets 3 immediately. In the other half, player 2 chooses C for her own payoff of 1 rather than D for 0. C gives player 1 nothing." },
        {
          t: "exhibit", n: 6, title: "Player 1’s comparison", tag: "", figure: "c6Chance",
          table: { head: ["First move", "Player 1’s expected payoff"], rows: [["A", "1"], ["B", "½ × 3 + ½ × 0 = 1.5"]] },
        },
        { t: "takeaway", text: "Player 1 chooses B. Solve the later decision first, then average over chance." },
      ],
    },
    {
      title: "A tiny mistake can break a tie",
      deck: "Separate what someone selects from what actually happens.",
      source: "Draft pp. 224–226 · PDF pp. 233–235",
      blocks: [
        { t: "p", text: "Two people get 1 each only if both actions end up A. Otherwise they get 0. If mistakes are impossible, (B, B) survives: switching alone still yields nothing." },
        { t: "p", text: "If at least one person could accidentally play A when intending B, the other has a reason to intend A. In Osborne’s model, it makes success more likely than also intending B." },
        {
          t: "exhibit", n: 7, title: "Check the edge case", tag: "", figure: "c6Mistake",
          table: {
            head: ["Mistakes", "Pure equilibrium choices"],
            rows: [["Impossible for both", "(A, A) and (B, B)"], ["Possible for at least one", "(A, A) only"]],
          },
        },
        { t: "takeaway", text: "A profile that survives only because two outcomes tie may disappear under a little noise." },
      ],
    },
    {
      title: "What did the unexpected move mean?",
      deck: "A deviation can change what you believe about the other player.",
      source: "Draft pp. 226–229 · PDF pp. 235–238",
      blocks: [
        {
          t: "pair",
          a: { label: "The last market", text: "A chain-store faces challengers in several markets. Fighting hurts its current profit, but could scare off later entrants. In the final market it has no later challenger to scare. Work backward and the standard model unravels the threat." },
          b: { label: "An unexpected fight", text: "But imagine seeing the store fight anyway. Was it a slip? Or does the store care about something your payoff table omitted? Those interpretations imply different plans for the next challenger." },
        },
        { t: "takeaway", text: "Backward induction needs a view about what a player should infer after an unexpected move." },
      ],
    },
    {
      title: "Twenty rounds in, do you still stop?",
      deck: "The centipede game makes the belief problem vivid.",
      source: "Draft pp. 229–232 · PDF pp. 238–241",
      blocks: [
        {
          t: "pair",
          a: { label: "The prediction", text: "Two players alternate between stopping for a better immediate outcome or letting the game continue. In the last round the mover stops. Work backward and the logic predicts stopping on the first turn." },
          b: { label: "What people did", text: "Now imagine both players have continued twenty times. Would you treat every earlier decision as an error? Osborne reports that subjects in the cited study stopped earlier with experience, but actual outcomes remained far from the first-turn prediction." },
        },
        { t: "takeaway", text: "A prediction can follow from the model without telling us how people will interpret the evidence of play." },
      ],
    },
    {
      title: "Reading an extension",
      deck: "What does the model need to notice?",
      source: "Chapter 7 · PDF pp. 210–242",
      blocks: [
        { t: "figure", figure: "c6Read" },
        { t: "try", text: "Pick an outcome. Ask which move, probability or belief would have to change to undo it." },
      ],
    },
  ],
};
