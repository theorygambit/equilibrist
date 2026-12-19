import type { ChapterData } from "../book/types";

/**
 * Chapter 5, Extensive Games with Perfect Information: Illustrations (draft chapter 6). Typed from the Chapter 6 pages
 * of the visual reading companion to Martin J. Osborne's November 2000 draft. Wording is kept as printed; the tables
 * are rebuilt as data and the drawings are new.
 * Pages are numbered 1 to 13 with no gaps (the printed header skips 2). The `source` line keeps the pointer into the draft.
 */
export const CH05: ChapterData = {
  title: "Extensive Games with Perfect Information: Illustrations",
  question: "Why the next move changes the first.",
  notes: [
    { id: 1, term: "Work backward", text: "Find the response before you decide what to offer. Solve the last move first, then use it to choose the move before it." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Extensive Games with Perfect Information: Illustrations",
      deck: "Why the next move changes the first.",
      source: "Source draft · PDF pp. 188–209",
      blocks: [],
    },
    {
      title: "Would you take £1?",
      deck: "The offer is small. The alternative is nothing.",
      source: "§6.2.1 · PDF p. 188",
      blocks: [
        {
          t: "pair",
          a: { label: "The proposal", text: "Suppose someone hands me £100 to divide between us. I offer you £1 and keep £99 if you accept. If you refuse, neither of us gets anything. You cannot make a counteroffer." },
          b: { label: "The last move", text: "If all you care about is how much money you get, £1 beats zero. That reasoning holds for every positive offer. The puzzle starts at zero, where accepting and rejecting pay you the same." },
        },
        {
          t: "exhibit", n: 1, title: "Follow the offer", tag: "Illustrative amounts", figure: "c5Offer",
          table: { head: ["Your reply", "Proposer gets", "You get"], rows: [["Accept £1", "£99", "£1"], ["Reject £1", "£0", "£0"]] },
        },
        { t: "takeaway", text: "Work backward.{1} Find the response before you decide what to offer." },
      ],
    },
    {
      title: "Why the offer falls all the way to zero",
      deck: "In this model you can split the money as finely as you like.",
      source: "§6.2.1 · PDF pp. 188–190",
      blocks: [
        {
          t: "pair",
          a: { label: "If zero is accepted", text: "The proposer keeps the whole pot by offering zero. The responder is indifferent at zero and accepts every positive amount. No one has a profitable change at any stage." },
          b: { label: "If zero is rejected", text: "Any positive offer can be cut in half and still be accepted. But zero gets rejected. The proposer wants to approach zero without reaching it, so there is no best offer." },
        },
        {
          t: "exhibit", n: 2, title: "The zero offer", tag: "Continuous money model", figure: "c5Zero",
          table: { head: ["Response to zero", "Best offer", "Why"], rows: [["Accept", "Zero", "Keep the whole pot"], ["Reject", "None", "Any positive offer can be cut"]] },
        },
        { t: "takeaway", text: "Zero is the equilibrium offer under these rules, not a prediction about what people always do." },
      ],
    },
    {
      title: "The students said no",
      deck: "In Cologne, some responders turned down money they could have kept.",
      source: "§6.2.1 · PDF pp. 190–191",
      blocks: [
        {
          t: "pair",
          a: { label: "What happened", text: "In an early experiment, 42 students split into proposer and responder groups. Proposers on average asked to keep 65% in the first round and 69% a week later. Across both rounds, nearly one offer in five was rejected." },
          b: { label: "What it changes", text: "Responders may care about fairness or bring habits from repeated dealings. Fairness alone does not explain all rejections if proposers know the minimum people will accept. Uncertainty about that threshold can matter." },
        },
        {
          t: "exhibit", n: 3, title: "What a rejection costs", tag: "Model variants", figure: "c5Cologne",
          table: {
            head: ["Game", "What the responder can do"],
            rows: [["Ultimatum", "Reject and leave both with zero"], ["Dictator", "Cannot reject"], ["Impunity", "Reject their own share; the proposer keeps theirs"]],
          },
        },
        { t: "takeaway", text: "When a prediction fails, check what people value and what they know about each other." },
      ],
    },
    {
      title: "The work happens before the deal",
      deck: "The holdup game starts one move earlier.",
      source: "§6.2.2 · PDF pp. 192–193",
      blocks: [
        {
          t: "pair",
          a: { label: "Before bargaining", text: "The responder chooses how much effort to put in. More effort makes a bigger pot but costs more. Then the proposer sets the split after the work is finished." },
          b: { label: "After bargaining", text: "Work backward again. With the original ultimatum assumptions, the responder gets none of either pot. She knows that before she chooses effort, so she takes the less costly option." },
        },
        {
          t: "exhibit", n: 4, title: "The investment decision", tag: "Illustrative amounts", figure: "c5Effort",
          table: { head: ["Effort and cost", "Pot created", "Responder’s net"], rows: [["Low; costs £1", "£20", "−£1"], ["High; costs £2", "£100", "−£2"]] },
        },
        { t: "takeaway", text: "If you get none of the extra value you create, you may decide not to create it." },
      ],
    },
    {
      title: "Set your output. Then watch theirs.",
      deck: "Stackelberg turns the simultaneous quantity game into two moves.",
      source: "§6.3.1–2 · PDF pp. 193–195",
      blocks: [
        {
          t: "pair",
          a: { label: "Follower first", text: "Two firms sell the same good. More total output means a lower price. Start with the second firm: for each quantity the first firm might choose, find the second firm’s most profitable reply." },
          b: { label: "Leader second", text: "Now the first firm compares the profits it would make after allowing for the response each quantity invites. These are three examples, not the only quantities it considers." },
        },
        {
          t: "exhibit", n: 5, title: "Response and choice", tag: "Illustrative linear market", figure: "c5Reply",
          table: { head: ["Leader output", "Follower’s best reply", "Leader profit"], rows: [["4", "4", "16"], ["6", "3", "18"], ["8", "2", "16"]] },
        },
        { t: "takeaway", text: "The follower’s strategy is a plan for every possible first move, not just the reply we end up seeing." },
      ],
    },
    {
      title: "The option to change your mind can hurt",
      deck: "A choice matters because the other firm expects it to stick.",
      source: "§6.3.2–3 · PDF pp. 195–198",
      blocks: [
        {
          t: "pair",
          a: { label: "When it sticks", text: "In the example, price minus unit cost is 12 minus total output in the relevant range. Simultaneous choice gives both firms 4 units and profit 16. A committed leader supplies 6 and earns 18." },
          b: { label: "When you can revise", text: "Hold the follower’s 3 units fixed and the leader would prefer to cut output to 4½. If the follower knows the leader can revise after seeing its move, it will choose differently." },
        },
        {
          t: "exhibit", n: 6, title: "Same market, different timing", tag: "Illustrative linear market", figure: "c5Timing",
          table: {
            head: ["Timing", "Firm 1: units / profit", "Firm 2: units / profit"],
            rows: [["Simultaneous", "4 / 16", "4 / 16"], ["Firm 1 commits first", "6 / 18", "3 / 9"], ["Firm 1 revises last", "3 / 9", "6 / 18"]],
          },
        },
        { t: "takeaway", text: "Moving first helps here because the first choice sticks." },
      ],
    },
    {
      title: "The last move needn’t cost anything",
      deck: "A stylized legislature shows when going second helps.",
      source: "§6.4 · PDF pp. 198–200",
      blocks: [
        {
          t: "pair",
          a: { label: "The setup", text: "Two groups back rival bills. The first proposes payments before the second responds. In the model, each legislator votes for the higher payment. Ties favor the second group’s bill." },
          b: { label: "The last move", text: "With three legislators, two votes suffice. If each group values its bill at 300, any first move worth making leaves two payments totaling 200 or less. The second group can afford to match them." },
        },
        {
          t: "exhibit", n: 7, title: "The response goes unused", tag: "Osborne’s stylized model", figure: "c5Bills",
          table: { head: ["Move", "Equilibrium outcome"], rows: [["First group anticipates the match", "Pays nothing"], ["Second group sees no payments", "Pays nothing; its bill wins on ties"]] },
        },
        { t: "takeaway", text: "An action can shape what happens even if nobody needs to take it." },
      ],
    },
    {
      title: "Why the cheapest majority matters",
      deck: "Compare the cost of a response with what it would win.",
      source: "§6.4 · PDF pp. 199–202",
      blocks: [
        {
          t: "pair",
          a: { label: "The second group", text: "If it values its bill at 100, a match under 100 pays off. A match over 100 doesn’t. At exactly 100 it is indifferent between matching and letting the rival bill pass." },
          b: { label: "The first group", text: "Give the first group a valuation of 300. In Osborne’s divisible-payment discussion, equilibrium spreads 150 evenly across the three seats. The cheapest pair costs 100 to match, and the second group declines." },
        },
        {
          t: "exhibit", n: 8, title: "What the rival can match", tag: "Osborne’s stylized model", figure: "c5Match",
          table: {
            head: ["First group spends as", "Cheapest pair", "Second group"],
            rows: [["75, 75, 0", "75", "Can win for less than 100"], ["50, 50, 50", "100", "Indifferent; declines here"]],
          },
        },
        { t: "takeaway", text: "Who can respond and how ties break determine which first moves are worth making." },
      ],
    },
    {
      title: "When two steps are worth four",
      deck: "Sometimes the expensive move is cheap compared with losing.",
      source: "§6.5.1–2 · PDF pp. 203–204",
      blocks: [
        {
          t: "pair",
          a: { label: "The cost of speed", text: "Two players alternate turns. A single step costs 1; two steps at once cost 4. The prize is worth between 6 and 7 to each player. If both pass in succession, nobody wins." },
          b: { label: "Two steps from the line", text: "You move next. You’re two steps away and your opponent is one away. Take one step and they finish next. Pass and they still finish. Take two steps and you win now." },
        },
        {
          t: "exhibit", n: 9, title: "Two steps vs. one", tag: "Osborne’s race model", figure: "c5Race",
          table: { head: ["Your move", "Who wins", "Your payoff"], rows: [["Pass", "Opponent", "0"], ["One step", "Opponent", "−1"], ["Two steps", "You", "Prize minus 4"]] },
        },
        { t: "takeaway", text: "Solve the positions near the finish first. Their answers tell you what earlier choices lead to." },
      ],
    },
    {
      title: "The rival is there. You still slow down.",
      deck: "Move the opponent farther back and the answer changes.",
      source: "§6.5.2 · PDF pp. 205–207",
      blocks: [
        {
          t: "pair",
          a: { label: "The next position", text: "You’re still two steps away, but your rival is now three away. You take one step. They cannot finish on their next turn, even by taking two. You can finish when your turn comes back." },
          b: { label: "Why they don’t chase", text: "Any move costs them something and loses anyway. They pass. You take the last step and win. Two single steps cost 2 in total instead of the 4 you’d pay to finish immediately." },
        },
        {
          t: "exhibit", n: 10, title: "Same leader, different rival", tag: "Osborne’s race model", figure: "c5Rival",
          table: { head: ["Opponent starts", "Winning sequence", "Winner’s cost"], rows: [["1 step away", "Take two now", "4"], ["3 steps away", "One, rival passes, one", "2"]] },
        },
        { t: "takeaway", text: "Competition needn’t speed up the winner. It depends on how close the other player is and what they can do." },
      ],
    },
    {
      title: "The move you never had to make",
      deck: "A budget can bind even when the winning path stays below it.",
      source: "§6.5.2–3 · PDF pp. 206–209",
      blocks: [
        {
          t: "pair",
          a: { label: "The winning path", text: "Both players start three steps away. The first normally takes three single steps, paying 3 in total. The rival passes because a chase can be answered by an immediate two-step finish." },
          b: { label: "The path off the page", text: "If your rival takes a step after your first, you can finish at once with two steps. That raises your cost to 5. A debt cap of 3 rules out that answer even though the normal path spends only 3." },
        },
        {
          t: "exhibit", n: 11, title: "What your plan must cover", tag: "Osborne’s race model", figure: "c5Debt",
          table: { head: ["Rival’s reply", "Your finish", "Total cost"], rows: [["Passes", "Two more singles", "3"], ["Takes one step", "One two-step move", "5"]] },
        },
        { t: "takeaway", text: "Check whether you can afford the response you’re relying on, not just the moves you expect to make." },
      ],
    },
    {
      title: "Put the ideas together",
      deck: "The questions to carry into the next chapter.",
      source: "Chapter 6 · PDF pp. 188–209",
      blocks: [
        { t: "figure", figure: "c5Map" },
        { t: "try", text: "Take a decision you’re about to make. Before choosing, write down what the other person could reasonably do next." },
      ],
    },
  ],
};
