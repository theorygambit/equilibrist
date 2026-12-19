import type { ChapterData } from "../book/types";

/**
 * Chapter 4, Extensive Games with Perfect Information: Theory (chapter 5 of Osborne's draft). Typed from the pages of
 * the visual reading companion to Martin J. Osborne's November 2000 draft. Wording is kept as printed; the tables are
 * rebuilt as data and the drawings are new. Pages are numbered 1 to 14 with no gaps (the printed header skips 2).
 * The `source` line keeps the pointer into the draft.
 */
export const CH04: ChapterData = {
  title: "Extensive Games with Perfect Information: Theory",
  question: "What will they do after you move?",
  notes: [
    { id: 1, term: "Perfect information", text: "The player about to move knows the full history of moves." },
    { id: 2, term: "Backward induction", text: "Solve the later decision first and carry its result back to the earlier one." },
    { id: 3, term: "Strategy", text: "A plan that says what to do at every history where you might move." },
    { id: 4, term: "Subgame", text: "The continuation after a history. Take entry as a fact and consider only what remains." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Extensive Games with Perfect Information: Theory",
      deck: "What will they do after you move?",
      source: "Source draft · PDF pp. 161–187",
      blocks: [],
    },
    {
      title: "Would they really fight?",
      deck: "The challenger moves first. The incumbent responds only if it has to.",
      source: "§§5.1–5.2 · PDF pp. 161–163",
      blocks: [
        {
          t: "pair",
          a: { label: "Before entry", text: "An incumbent already controls a market. A challenger can enter or stay out. Staying out ends the game. Entering leaves a second decision to the incumbent." },
          b: { label: "After entry", text: "The incumbent sees the entry and chooses whether to fight or accommodate it. The timing matters: a response that could discourage entry is judged under different conditions once entry occurs." },
        },
        {
          t: "exhibit", n: 1, title: "The possible endings", tag: "Osborne’s entry game", figure: "c4Entry",
          table: {
            head: ["Challenger", "Incumbent", "Payoffs"],
            rows: [["Out", "No move", "(1, 2)"], ["In", "Acquiesce", "(2, 1)"], ["In", "Fight", "(0, 0)"]],
          },
        },
        { t: "takeaway", text: "The first number belongs to the challenger. The second belongs to the incumbent." },
      ],
    },
    {
      title: "How to read the branches",
      deck: "A history is the record of moves so far.",
      source: "§5.2.1 · PDF pp. 162–165",
      blocks: [
        {
          t: "pair",
          a: { label: "Trace the path", text: "Start with an empty record. If the challenger chooses In, the record now says In. That is not an ending because the incumbent has a choice left to make." },
          b: { label: "Find the end", text: "Out, In followed by Acquiesce, and In followed by Fight are terminal histories. No terminal history can be the unfinished beginning of another. Players rank these endings." },
        },
        {
          t: "exhibit", n: 2, title: "The next move", tag: "Osborne’s entry game", figure: "c4History",
          table: {
            head: ["History", "Who moves now?", "Available choices"],
            rows: [["Start", "Challenger", "In or Out"], ["In", "Incumbent", "Acquiesce or Fight"], ["Out", "No one", "Game over"]],
          },
        },
        { t: "takeaway", text: "Perfect information{1} means the player about to move knows the full history of moves." },
      ],
    },
    {
      title: "Start at the end",
      deck: "The move you make today depends on the response it will face.",
      source: "§5.2.2 · PDF p. 166",
      blocks: [
        {
          t: "pair",
          a: { label: "If entry happens", text: "At that point, the incumbent can fight for 0 or accommodate for 1. It prefers 1. What it might have liked before the challenger entered isn’t a choice it still has." },
          b: { label: "Back at the start", text: "The challenger now compares staying out for 1 with entering and being accommodated for 2. It enters. Solving the last decision changed how the first one looked." },
        },
        {
          t: "exhibit", n: 3, title: "Work toward the start", tag: "Osborne’s entry game", figure: "c4Back",
          table: {
            head: ["Solve first", "Compare", "Choose"],
            rows: [["Incumbent, after In", "1 vs. 0", "Acquiesce"], ["Challenger, at start", "2 vs. 1", "In"]],
          },
        },
        { t: "takeaway", text: "Backward induction{2} solves the later decision first and carries its result back to the earlier one." },
      ],
    },
    {
      title: "One move is not a plan",
      deck: "A strategy says what to do at every history where you might move.",
      source: "§5.3 · PDF pp. 167–169",
      blocks: [
        {
          t: "pair",
          a: { label: "Write both responses", text: "In Osborne’s second tree, player 1 chooses C or D. After C, player 2 can choose E or F. After D, player 2 can choose G or H." },
          b: { label: "Play only one branch", text: "The strategy EH says to choose E after C and H after D. If player 1 actually chooses C, the outcome is only (C, E). The unused H remains part of the plan." },
        },
        {
          t: "exhibit", n: 4, title: "The four possible plans", tag: "Osborne’s Fig. 157.1", figure: "c4Plans",
          table: {
            head: ["Strategy", "If C", "If D"],
            rows: [["EG", "E", "G"], ["EH", "E", "H"], ["FG", "F", "G"], ["FH", "F", "H"]],
          },
        },
        { t: "takeaway", text: "A strategy{3} covers moves that won’t be played as well as moves that will." },
      ],
    },
    {
      title: "Why Nash allows a bluff",
      deck: "Turn the entry tree into a table of complete plans.",
      source: "§5.4 · PDF pp. 169–171",
      blocks: [
        {
          t: "pair",
          a: { label: "The obvious pair", text: "If the incumbent will accommodate entry, the challenger prefers In. And if the challenger enters, the incumbent prefers to accommodate. Nobody gains by switching plans alone." },
          b: { label: "The strange pair", text: "If the incumbent plans to fight, Out protects the challenger. Once Out is chosen, the incumbent never moves. Changing its unused plan would leave its payoff at 2." },
        },
        {
          t: "exhibit", n: 5, title: "The strategic form", tag: "Osborne’s Fig. 160.1", figure: "c4Strategic",
          table: {
            head: ["Challenger plan", "Acquiesce", "Fight"],
            rows: [["In", "(2, 1) Nash", "(0, 0)"], ["Out", "(1, 2)", "(1, 2) Nash"]],
            mark: [[0, 1], [1, 2]],
          },
        },
        { t: "takeaway", text: "The Nash test holds the other player’s plan fixed. It need not test a threat that never gets played." },
      ],
    },
    {
      title: "Test the branch anyway",
      deck: "Imagine entry has happened, even if the proposed plan says it won’t.",
      source: "§§5.5.1–5.5.3 · PDF pp. 172–176",
      blocks: [
        {
          t: "pair",
          a: { label: "Restart at that point", text: "Take entry as a fact and consider only what remains. That continuation is a subgame.{4} Here, the incumbent is the only player who still has a decision." },
          b: { label: "Test the threat", text: "Fight gives the incumbent 0. Acquiesce gives it 1. So the threat fails as soon as the challenger actually enters. Out and Fight pass the start-of-game test but fail this one." },
        },
        {
          t: "exhibit", n: 6, title: "Two standards", tag: "Osborne’s entry game", figure: "c4Subgame",
          table: {
            head: ["Plans", "Nash", "Subgame perfect"],
            rows: [["In, Acquiesce", "Passes", "Passes"], ["Out, Fight", "Passes", "Fails after In"]],
          },
        },
        { t: "takeaway", text: "Subgame perfection requires a Nash equilibrium in every subgame, including ones the plans never reach." },
      ],
    },
    {
      title: "Change one payoff",
      deck: "A threat can become credible without becoming strictly better.",
      source: "§§5.2.2, 5.5.3 · PDF pp. 166, 176",
      blocks: [
        {
          t: "pair",
          a: { label: "Make fighting tie", text: "Raise the incumbent’s payoff from fighting to 1. It now gets 1 whether it fights or accommodates entry. The challenger’s payoffs haven’t changed." },
          b: { label: "Try both responses", text: "If the incumbent plans to accommodate, the challenger enters for 2. If the incumbent plans to fight, the challenger stays out for 1 rather than entering for 0." },
        },
        {
          t: "exhibit", n: 7, title: "Run both continuations", tag: "Osborne’s Fig. 156.1", figure: "c4Tie",
          table: {
            head: ["After In", "Incumbent payoff", "Challenger’s first move"],
            rows: [["Acquiesce", "1", "In"], ["Fight", "1", "Out"]],
          },
        },
        { t: "takeaway", text: "Both plans now pass the subgame test. The model no longer singles out a single outcome." },
      ],
    },
    {
      title: "Solve two branches first",
      deck: "Go back to the tree where C and D each give player 2 a move.",
      source: "§5.6 · PDF pp. 177–179",
      blocks: [
        {
          t: "pair",
          a: { label: "Read the second number", text: "After C, player 2 gets 1 from E or 0 from F, so choose E. After D, player 2 gets 2 from G or 3 from H, so choose H. Player 2’s complete plan is EH." },
          b: { label: "Read the first number", text: "Player 1 now compares C followed by E, which yields 2, with D followed by H, which yields 1. So player 1 chooses C. The path played is C then E." },
        },
        {
          t: "exhibit", n: 8, title: "Backward induction", tag: "Osborne’s Fig. 168.1", figure: "c4Solve",
          table: {
            head: ["Branch", "If player 2 picks left", "If player 2 picks right"],
            rows: [["After C", "E → (2, 1)", "F → (3, 0)"], ["After D", "G → (0, 2)", "H → (1, 3)"]],
          },
        },
        { t: "takeaway", text: "The equilibrium is (C, EH). H is credible even though that branch is never played." },
      ],
    },
    {
      title: "Carry ties backward",
      deck: "If two responses tie at a later node, keep both in the analysis.",
      source: "§5.6 · PDF pp. 179–180",
      blocks: [
        {
          t: "pair",
          a: { label: "Build the later plans", text: "In Osborne’s three-branch tree, player 2 ties between F and G after C, and between H and I after D. K is strictly best after E. That gives four admissible plans." },
          b: { label: "Solve each earlier choice", text: "The best first move changes with the later plan. Under GHK, all three first moves pay player 1 the same. Keep all three. The four later plans generate six equilibrium profiles." },
        },
        {
          t: "exhibit", n: 9, title: "All first-move options", tag: "Osborne’s Fig. 170.1", figure: "c4Ties",
          table: {
            head: ["Later plan", "Player 1 payoffs C, D, E", "Best first move"],
            rows: [["FHK / FIK", "3, 1, 1 / 3, 2, 1", "C for both"], ["GHK", "1, 1, 1", "C, D, or E"], ["GIK", "1, 2, 1", "D"]],
          },
        },
        { t: "takeaway", text: "Do not choose a tie-break for convenience and mistake the result for the only equilibrium." },
      ],
    },
    {
      title: "A last move matters",
      deck: "Why the finite-game guarantee has two parts.",
      source: "§§5.2, 5.6 · PDF pp. 165–166, 180–181",
      blocks: [
        {
          t: "pair",
          a: { label: "A finite horizon", text: "There is a maximum number of moves, so you have a last decision to start from. Infinitely long play may leave no such starting point." },
          b: { label: "A finite game", text: "A finite game also has finitely many terminal histories. In a finite decision set, at least one action is best. Backward induction can choose a best action at each step and yields at least one subgame perfect equilibrium." },
        },
        {
          t: "exhibit", n: 10, title: "When the guarantee applies", tag: "Osborne’s Prop. 171.1", figure: "c4Finite",
          table: {
            head: ["Game", "Has last decisions?", "Best action guaranteed?"],
            rows: [["Finite tree", "Yes", "Yes, among finite choices"], ["Choose any number in (0, 1)", "Yes", "No largest choice"]],
          },
        },
        { t: "takeaway", text: "One move can be enough to break existence if there is no best available action." },
      ],
    },
    {
      title: "When effort is a number",
      deck: "Backward induction can work with a continuous choice when a best action exists.",
      source: "§5.6 · PDF p. 184",
      blocks: [
        {
          t: "pair",
          a: { label: "Solve the follower", text: "Osborne gives each player a payoff: their effort multiplied by (c + the other player’s effort – their own effort). With c positive, player 2’s best effort is (c + player 1’s effort)/2." },
          b: { label: "Solve the leader", text: "Substitute player 2’s response into player 1’s payoff. The result is a downward parabola, zero at 0 and 3c. Its peak is halfway between them: player 1 chooses 3c/2." },
        },
        {
          t: "exhibit", n: 11, title: "Plan vs. realized effort", tag: "Osborne’s Ex. 174.1", figure: "c4Effort",
          table: {
            head: ["Who", "Equilibrium strategy", "Realized effort"],
            rows: [["Player 1", "Choose 3c/2", "3c/2"], ["Player 2", "Choose (c + a₁)/2", "5c/4"]],
          },
        },
        { t: "takeaway", text: "The follower’s strategy is a formula for every first move, not just the value seen in equilibrium." },
      ],
    },
    {
      title: "A solution isn’t a prediction",
      deck: "A tree can have a logical solution long before anyone can work it out.",
      source: "§5.6 · PDF pp. 186–187",
      blocks: [
        {
          t: "pair",
          a: { label: "What finiteness gives", text: "Osborne uses tic-tac-toe and chess to separate two claims. With a finite tree and no chance moves, backward induction can in principle assign an outcome to optimal play." },
          b: { label: "What it doesn’t give", text: "The argument is not a practical recipe for solving every large tree. It also does not say that human players will reason through all the branches during an actual game." },
        },
        { t: "takeaway", text: "Start with a small tree: solve each later decision before asking what the first player should do." },
      ],
    },
    {
      title: "Put the ideas together",
      deck: "The questions to carry into the next chapter.",
      source: "Chapter 5 · PDF pp. 161–187",
      blocks: [
        { t: "figure", figure: "c4Map" },
        { t: "try", text: "Before making a threat, ask what you would actually choose if the other person called it." },
      ],
    },
  ],
};
