import type { ChapterData } from "../book/types";

/**
 * Chapter 7 of this edition, Coalitional Games and the Core (draft chapter 8). Typed from the chapter pages of the
 * visual reading companion to Martin J. Osborne's November 2000 draft. Wording is kept as printed; the tables are
 * rebuilt as data and the drawings are new. Pages are numbered 1 to 17 with no gaps (the printed header skips 2).
 * The `source` line keeps the pointer into the draft.
 */
export const CH07: ChapterData = {
  title: "Coalitional Games and the Core",
  question: "Who can get a better deal by walking away?",
  notes: [
    { id: 1, term: "Blocks", text: "A coalition blocks a deal if it has an alternative that makes every member strictly better off." },
    { id: 2, term: "The core", text: "The set of grand-coalition deals that no group can block." },
    { id: 3, term: "Cohesiveness", text: "All three can achieve any split a breakaway pair can arrange." },
    { id: 4, term: "Condorcet winner", text: "A policy that wins against every alternative." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Coalitional Games and the Core",
      deck: "Who can get a better deal by walking away?",
      source: "Coalitional Games · Draft pp. 235–267",
      blocks: [],
    },
    {
      title: "What can you do without the others?",
      deck: "A coalitional game starts with the deals that groups can make.",
      source: "§8.1 · PDF pp. 243–246",
      blocks: [
        {
          t: "pair",
          a: { label: "Who can team up?", text: "Picture two people who can make one unit of output together and none apart. Each can stay alone, but they need each other if either is to receive anything." },
          b: { label: "What can they do?", text: "The grand coalition is the group of all players. Its options here are all the ways to divide one unit. An outcome names who teams up and what each team does." },
        },
        {
          t: "exhibit", n: 1, title: "One unit to split", tag: "Two-player example", figure: "c7Split",
          table: { head: ["Group", "What it can do"], rows: [["One person alone", "Produce nothing"], ["Both people", "Produce one unit and divide it"]] },
        },
        { t: "takeaway", text: "The model gives each group its own menu of actions." },
      ],
    },
    {
      title: "Who can do better by leaving?",
      deck: "The core tests an agreement against every possible breakaway group.",
      source: "§§8.1–8.2 · PDF pp. 244–248",
      blocks: [
        {
          t: "pair",
          a: { label: "The test", text: "A coalition blocks{1} a deal if it has an alternative that makes every member strictly better off. If one member is merely indifferent, that is not enough to block in the ordinary core." },
          b: { label: "The shortcut", text: "If the payoff is divisible, compare what the group gets with what it could make alone. If it can make more, it can split the extra so everyone in the group gains." },
        },
        {
          t: "exhibit", n: 2, title: "A group’s outside option", tag: "Illustrative example", figure: "c7Outside",
          table: { head: ["Current total", "Group can make", "Does it block?"], rows: [["6 units", "8 units", "Yes, split the extra 2"], ["8 units", "8 units", "No extra to share"]] },
        },
        { t: "takeaway", text: "The core{2} is the set of grand-coalition deals that no group can block." },
      ],
    },
    {
      title: "Everyone can join. No deal may hold.",
      deck: "In the three-player majority game, any pair controls the whole unit.",
      source: "§8.2 · PDF pp. 248–249",
      blocks: [
        { t: "p", text: "Suppose you split one unit among three people. At least one person gets something. The other two together receive less than one, but they can claim the full unit as a majority. They can divide the difference so both do better." },
        { t: "p", text: "The same reasoning works for every split. All three can achieve any split a breakaway pair can arrange. Osborne calls that cohesiveness.{3} It still doesn’t guarantee a stable agreement." },
        {
          t: "exhibit", n: 3, title: "A pair walks away", tag: "Illustrative split", figure: "c7Majority",
          table: { head: ["Player", "Original split", "New split"], rows: [["A", "50%", "60%"], ["B", "50%", "0%"], ["C", "0%", "40%"]] },
        },
        { t: "takeaway", text: "A and C gain. B loses, but B’s permission isn’t needed." },
      ],
    },
    {
      title: "What land changes",
      deck: "In Osborne’s model, land gives its owner a different outside option.",
      source: "§8.3.1 · PDF pp. 251–253",
      blocks: [
        {
          t: "pair",
          a: { label: "No land to take along", text: "Workers can grow food with the landowner, but cannot grow it on their own. As long as the owner is already getting the whole harvest, no group can offer her more by leaving." },
          b: { label: "What caps one share?", text: "Say everyone grows 12 units, but the owner and all workers except Jo can grow 10. If Jo gets 3, the others share 9. They can leave Jo out and divide 10 instead." },
        },
        {
          t: "exhibit", n: 4, title: "The marginal product", tag: "Illustrative numbers", figure: "c7Marginal",
          table: { head: ["All together", "Without Jo", "Jo’s ceiling"], rows: [["12 units", "10 units", "12 − 10 = 2"]] },
        },
        { t: "takeaway", text: "With diminishing returns in this model, each worker can keep at most the extra output the group would lose without them." },
      ],
    },
    {
      title: "Same harvest. Different leverage.",
      deck: "Change the ownership rules and you change what a group can credibly do.",
      source: "§§8.3.2–3 · PDF pp. 254–255",
      blocks: [
        { t: "p", text: "Give everyone the same amount of land, and assume a group’s output is proportional to how many people it has. Anyone offered less than an equal share can leave and grow that share on their own." },
        { t: "p", text: "Give control to any majority instead and the deal unravels. A majority can exclude someone with a positive share and split that share among itself." },
        {
          t: "exhibit", n: 5, title: "Three ownership rules", tag: "Osborne’s models", figure: "c7Rules",
          table: { head: ["Ownership", "Core result"], rows: [["One owner", "Workers can receive zero."], ["Equal plots", "Only equal shares survive."], ["Any majority controls output", "No split survives."]] },
        },
        { t: "takeaway", text: "Bargaining power follows what each coalition controls if the agreement breaks." },
      ],
    },
    {
      title: "Why identical horses sell at one price",
      deck: "A buyer and seller can walk away from a deal together.",
      source: "§8.4 · PDF pp. 255–259",
      blocks: [
        {
          t: "pair",
          a: { label: "Spot the gap", text: "Suppose one horse seller receives 35 while another buyer pays 45. The horses are interchangeable and the parties can arrange a trade between them." },
          b: { label: "Make an offer", text: "At 40, the seller earns 5 more and the buyer saves 5. Both prefer this trade. In the model, that possibility rules out a lower seller receipt and a higher buyer payment in the same stable allocation." },
        },
        {
          t: "exhibit", n: 6, title: "A blocking trade", tag: "Illustrative prices", figure: "c7Trade",
          table: { head: ["", "Current deal", "Separate deal"], rows: [["Seller receives", "35", "40"], ["Buyer pays", "45", "40"]] },
        },
        { t: "takeaway", text: "With money conserved and as many buyers as sellers, core trades share a common price." },
      ],
    },
    {
      title: "One price doesn’t mean one exact price",
      deck: "Look at the people just inside and outside the market.",
      source: "§8.4.2 · PDF pp. 256–259",
      blocks: [
        { t: "p", text: "Illustration: the two owners value their horses at 30 and 90. The two buyers would pay at most 70 and 50. Only one horse can move to a buyer who values it more than the current owner does." },
        { t: "p", text: "The trading buyer won’t pay above 70. The buyer who stays out must not be willing to outbid them, so the price can’t fall below 50. The owners’ values of 30 and 90 don’t narrow that range further." },
        {
          t: "exhibit", n: 7, title: "A price range", tag: "Illustrative values", figure: "c7Range",
          table: { head: ["Trades", "Stays out", "Stable prices"], rows: [["Owner 30 → buyer 70", "Owner 90 · buyer 50", "50 to 70"]] },
        },
        { t: "takeaway", text: "The core may determine who trades while leaving room to negotiate the price." },
      ],
    },
    {
      title: "A swap can take three people",
      deck: "With different houses and no cash, follow what each person wants.",
      source: "§8.5.2 · PDF pp. 260–262",
      blocks: [
        {
          t: "pair",
          a: { label: "Point to a favorite", text: "Ada owns A and wants house B. Ben owns B and wants C. Cy owns C and wants A. No two-person swap gets both people their favorite house." },
          b: { label: "Close the loop", text: "Let each give up their house and take the one they point to. Remove the people and houses in the loop, then find the next loop among those left. A person can point to their own house and keep it." },
        },
        {
          t: "exhibit", n: 8, title: "Top trading cycles", tag: "Illustrative owners", figure: "c7Cycle",
          table: { head: ["Ada gets", "Ben gets", "Cy gets"], rows: [["House B", "House C", "House A"]] },
        },
        { t: "takeaway", text: "A cycle lets several swaps happen at once, even when none works on its own." },
      ],
    },
    {
      title: "What if one person only breaks even?",
      deck: "The strong core applies a stricter test to the same allocation.",
      source: "§8.5.3 · PDF pp. 262–264",
      blocks: [
        {
          t: "pair",
          a: { label: "Ordinary core", text: "In Osborne’s three-house example, player 2 already has her favorite. No group that includes her can make every member strictly better off. The other two can’t improve by leaving without her." },
          b: { label: "Strong core", text: "All three can rearrange their houses so players 1 and 3 gain while player 2 keeps her favorite. This blocks under the stronger rule. With strict rankings in this house model, top trading cycles gives the unique strong-core allocation." },
        },
        {
          t: "exhibit", n: 9, title: "Who has to gain?", tag: "Comparison", figure: "c7Tests",
          table: { head: ["Test", "An alternative blocks when…"], rows: [["Ordinary core", "Everyone in the group strictly gains."], ["Strong core", "Nobody loses and at least one gains."]] },
        },
        { t: "takeaway", text: "A different rule for ties can change which outcomes count as stable." },
      ],
    },
    {
      title: "Can any majority replace this policy?",
      deck: "A policy in the core survives every head-to-head challenge.",
      source: "§8.6 · PDF pp. 264–266",
      blocks: [
        {
          t: "pair",
          a: { label: "One line, three voters", text: "Imagine ideal policies at 10, 20 and 30. If each voter likes policies less as they move away on either side of their favorite, any move below 20 is opposed by the middle and right voters." },
          b: { label: "The other direction", text: "A move above 20 is opposed by the middle and left voters. So 20 wins against every alternative. A policy with this property is a Condorcet winner.{4}" },
        },
        {
          t: "exhibit", n: 10, title: "The median wins", tag: "Illustrative positions", figure: "c7Median",
          table: { head: ["Proposed move", "Who prefers 20?"], rows: [["Below 20", "Middle and right voters"], ["Above 20", "Left and middle voters"]] },
        },
        { t: "takeaway", text: "The median result needs a one-dimensional policy and single-peaked preferences." },
      ],
    },
    {
      title: "Let them vote on more than one issue",
      deck: "The majority that wants the next change need not be the last majority.",
      source: "§8.6 · PDF pp. 265–266",
      blocks: [
        {
          t: "pair",
          a: { label: "A different map", text: "Osborne uses a two-dimensional policy space. Two people may both prefer a nearby change to the current policy. Move there, and a different pair may find another change they prefer." },
          b: { label: "Change the rule", text: "A higher voting threshold means fewer coalitions can successfully block. Holding preferences and policies fixed, requiring more votes cannot shrink the core." },
        },
        {
          t: "exhibit", n: 11, title: "Who can block?", tag: "Illustrative thresholds", figure: "c7Threshold",
          table: { head: ["Rule", "With three voters"], rows: [["Simple majority", "Any two can replace the policy."], ["Unanimity", "All three have to back the change."]] },
        },
        { t: "takeaway", text: "A policy can have no unbeatable position in several dimensions. The voting rule matters." },
      ],
    },
    {
      title: "A match is only as stable as its best rival",
      deck: "Two people who want each other can undo a matching.",
      source: "§8.7.1–2 · PDF pp. 267–269",
      blocks: [
        {
          t: "pair",
          a: { label: "Check the individual", text: "Nobody should be assigned a partner they rank below being single. If they are, they don’t need anyone else’s help to improve." },
          b: { label: "Check each pair", text: "Two people on opposite sides can block if each prefers the other to their current partner or to being single. In one-to-one matching, these individual and pair checks are enough." },
        },
        {
          t: "exhibit", n: 12, title: "The two checks", tag: "Model summary", figure: "c7Checks",
          table: { head: ["Potential blocker", "What to look for"], rows: [["One person", "Would rather stay single"], ["One pair", "Both prefer one another"]] },
        },
        { t: "takeaway", text: "An entire group cannot improve for everyone without at least one individual or pair having a better option." },
      ],
    },
    {
      title: "Don’t accept the first offer for good",
      deck: "Deferred acceptance gives each receiver time to compare offers.",
      source: "§8.7.2 · PDF pp. 268–270",
      blocks: [
        {
          t: "pair",
          a: { label: "Propose and hold", text: "Each proposer starts with their favorite acceptable choice. Receivers hold their best acceptable offer and reject the rest. Rejected proposers move down their lists." },
          b: { label: "Why it’s stable", text: "If a proposer still prefers someone else at the end, they must have been rejected by that person. The receiver held a better offer then and never trades down. That pair won’t block." },
        },
        {
          t: "exhibit", n: 13, title: "Follow one proposer", tag: "Osborne’s worked example", figure: "c7Hold",
          table: { head: ["Round", "What changes"], rows: [["1", "X1 proposes to Y2. Y2 holds."], ["2", "Y2 prefers X2 and releases X1."], ["3", "X1 proposes to Y1 and is held."]] },
        },
        { t: "takeaway", text: "A hold is provisional. Once no new acceptable proposals remain, the held matches become final." },
      ],
    },
    {
      title: "The hospital that couldn’t afford to wait",
      deck: "The old US matching process rewarded making offers earlier.",
      source: "§8.7 · PDF pp. 270–273",
      blocks: [
        {
          t: "pair",
          a: { label: "Offers raced backward", text: "Osborne recounts that by 1944, student doctors were committing two years before internships began. Pushing offers later exposed a new problem: hospitals wanted fast answers, students wanted time for other offers." },
          b: { label: "Put the lists together", text: "A centralized system coordinated rankings. The earlier mechanism favored hospitals among stable outcomes; a revision first used in 1998 was designed to favor applicants as far as possible." },
        },
        {
          t: "exhibit", n: 14, title: "Same stability, different outcome", tag: "Textbook history", figure: "c7Sides",
          table: { head: ["Who proposes?", "Among stable one-to-one matches"], rows: [["Side X", "Best stable partners for X"], ["Side Y", "Best stable partners for Y"]] },
        },
        { t: "takeaway", text: "Couples may need jobs in the same city. With that added constraint, a stable match isn’t guaranteed." },
      ],
    },
    {
      title: "Can you trust your breakaway partner?",
      deck: "A better deal for your coalition may just be the next deal to unravel.",
      source: "§8.8 · PDF pp. 273–274",
      blocks: [
        { t: "p", text: "In the three-player majority game, start at (50%, 50%, 0%). A and C can leave for (60%, 0%, 40%). But B and C can then offer each other (0%, 30%, 70%). C does better twice. A, seeing the second move coming, might refuse the first." },
        { t: "p", text: "The core identifies a group that could improve if it sticks together. It doesn’t guarantee that the group itself can survive the next tempting offer." },
        { t: "takeaway", text: "Ask two questions: who can block this agreement, and who can block the bargain they would make instead?" },
      ],
    },
    {
      title: "Will the deal hold?",
      deck: "Start with what each group can achieve.",
      source: "Chapter 8 · PDF pp. 243–275",
      blocks: [
        { t: "figure", figure: "c7Deal" },
        { t: "try", text: "Take an agreement you know. Name a possible breakaway group and ask what it could do on its own." },
      ],
    },
  ],
};
