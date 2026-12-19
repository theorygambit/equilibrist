import type { ChapterData } from "../book/types";

/**
 * Chapter 11, Evolutionary Equilibrium (chapter 13 of Osborne's November 2000 draft). Typed from the draft 13 pages of the
 * visual reading companion. Wording is kept as printed; the tables are rebuilt as data and the drawings are new.
 * Pages are numbered 1 to 17 with no gaps (the draft pages skip one number). The `source` line keeps the pointer into the draft.
 */
export const CH11: ChapterData = {
  title: "Evolutionary Equilibrium",
  question: "Can a rare newcomer spread in the population?",
  notes: [
    { id: 1, term: "Evolutionary stability", text: "It asks whether a very small share of a different strategy can gain ground." },
    { id: 2, term: "Mutant", text: "A different behavior that appears in only a small fraction of the population. Its first test is mostly against residents, not itself." },
    { id: 3, term: "Neutral stability", text: "A mutant can tie. An ESS demands a strict fitness edge where the first test ties." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Evolutionary Equilibrium",
      deck: "Can a rare newcomer spread in the population?",
      source: "Source draft · PDF pp. 342–367",
      blocks: [],
    },
    {
      title: "What can take over?",
      deck: "A behavior’s success depends on the population it enters.",
      source: "§§13.1–2.1 · PDF pp. 342–344",
      blocks: [
        {
          t: "pair",
          a: { label: "Start with a population", text: "Suppose members of a large population meet in random pairs. They inherit a rule for how to behave, and occasional mutations introduce different rules. Payoffs track reproductive success in the model." },
          b: { label: "Introduce a few mutants", text: "If a different behavior appears in only a small fraction of the population, its first test is mostly against residents, not itself. But rare meetings between mutants{2} can settle what happens when they tie against residents." },
        },
        {
          t: "exhibit", n: 1, title: "Who meets whom", tag: "Random pairing", figure: "mutants",
          table: { head: ["Opponent", "Chance"], rows: [["Resident", "1 – ε"], ["Mutant", "ε"]] },
        },
        { t: "takeaway", text: "Evolutionary stability{1} asks whether a very small share of a different strategy can gain ground." },
      ],
    },
    {
      title: "The worse outcome can survive",
      deck: "A stable population need not be the happiest population.",
      source: "§13.2.2 · PDF pp. 344–345",
      blocks: [
        {
          t: "pair",
          a: { label: "Start with everyone on X", text: "In Osborne’s first example, two X players earn 2 each, two Y players earn 1 each, and a mismatch pays 0. If almost everyone uses X, a rare Y mostly meets X and earns almost nothing." },
          b: { label: "Start with everyone on Y", text: "Reverse the starting point. Two X players would do better together, but a rare X hardly ever meets another X. Its higher payoff in those rare meetings cannot offset the zeros from meeting Y." },
        },
        {
          t: "exhibit", n: 2, title: "Same game, two starts", tag: "Osborne’s Fig. 281.1, left", figure: "starts",
          table: { head: ["Population", "Resident fitness", "Mutant fitness"], rows: [["Mostly X", "2(1 – ε)", "ε"], ["Mostly Y", "1 – ε", "2ε"]] },
        },
        { t: "takeaway", text: "Both behaviors are stable against small invasions, although X earns more when everyone uses it." },
      ],
    },
    {
      title: "A tie isn’t enough",
      deck: "The test goes beyond Nash when residents and mutants tie against residents.",
      source: "§§13.2.2–4 · PDF pp. 345–347",
      blocks: [
        {
          t: "pair",
          a: { label: "Check the common match", text: "If a mutant does better against residents than residents do against each other, it invades. A strict loss in that comparison rules out the mutant for a small enough share." },
          b: { label: "Then check the rare match", text: "If both do equally well against residents, ask who earns more when the opponent is a mutant. In Osborne’s second table, Y earns zero against X while X earns 2 against X; a rare X can therefore invade Y." },
        },
        {
          t: "exhibit", n: 3, title: "The pure test", tag: "Osborne’s Def. 284.1", figure: "pureTest",
          table: { head: ["Compare", "Resident must"], rows: [["Against residents", "Do at least as well as the mutant"], ["Against mutants, if tied", "Do strictly better than the mutant"]] },
        },
        { t: "takeaway", text: "A strict symmetric Nash equilibrium passes. An ordinary symmetric Nash equilibrium may fail." },
      ],
    },
    {
      title: "When aggression stops paying",
      deck: "In Hawk–Dove, how much the resource is worth matters less than its value relative to injury.",
      source: "§§13.2.4, 13.3.5 · PDF pp. 347–349, 353–354",
      blocks: [
        {
          t: "pair",
          a: { label: "Read the contest", text: "The resource is worth v. If both act aggressively, each wins with a one-half chance and the loser pays c. If neither escalates, the resource is split in expectation, with no injury." },
          b: { label: "Test the extremes", text: "Passive residents can be invaded by an aggressive type that takes the whole resource. Aggression itself is stable when v is at least c. When c exceeds v, passive mutants do better against aggressive residents." },
        },
        {
          t: "exhibit", n: 4, title: "Row player’s payoff", tag: "Osborne’s Fig. 285.1", figure: "hawkDove",
          table: { head: ["You / opponent", "Aggressive", "Passive"], rows: [["Aggressive", "(v – c)/2", "v"], ["Passive", "0", "v/2"]] },
        },
        { t: "takeaway", text: "At v = c, an aggressive resident ties against aggressive opponents but earns more than a passive mutant against passive opponents." },
      ],
    },
    {
      title: "Test a mixed mutation too",
      deck: "A rule safe against each pure alternative can fail against a mixture.",
      source: "§13.3.1–2 · PDF pp. 349–351",
      blocks: [
        {
          t: "pair",
          a: { label: "One at a time", text: "In Osborne’s three-action example, X, Y and Z all earn 2 against X. But Y earns 0 against Y, and X earns 1 against Y. The same holds for Z against Z. Neither pure mutant can invade X." },
          b: { label: "Put them together", text: "Now give the mutant a fifty-fifty rule over Y and Z. When two such mutants meet, half of the pairings are mismatches, and those pay 3. The mixed mutant earns 1.5 against its own type; X earns only 1." },
        },
        {
          t: "exhibit", n: 5, title: "Ties against X", tag: "Osborne’s Fig. 287.1", figure: "mixedMutant",
          table: { head: ["Mutant rule", "Mutant vs. itself", "X vs. mutant"], rows: [["Always Y or always Z", "0", "1"], ["Half Y, half Z", "1.5", "1"]] },
        },
        { t: "takeaway", text: "An ESS must withstand every tied mixed response as well as tied pure responses." },
      ],
    },
    {
      title: "One rule or two types?",
      deck: "An equilibrium fraction can have two very different interpretations.",
      source: "§13.3.3–5 · PDF pp. 351–354",
      blocks: [
        {
          t: "pair",
          a: { label: "Individual randomness", text: "If injury is more costly than the resource, the stable Hawk–Dove rule uses aggression with probability v/c. At that fraction, aggression and passivity have equal expected payoffs." },
          b: { label: "Population variety", text: "Alternatively, a fraction v/c always acts aggressively while the rest always act passively. The match frequencies are the same under random pairing, but different organisms always do different things." },
        },
        {
          t: "exhibit", n: 6, title: "Same aggregate rate", tag: "Osborne’s Hawk–Dove", figure: "sameRate",
          table: { head: ["Example v = 2, c = 4", "Aggressive", "Passive"], rows: [["Each individual mixes", "Probability ½", "Probability ½"], ["Two persistent types", "Half the population", "Half the population"]] },
        },
        { t: "takeaway", text: "With c > v, a higher injury cost means a smaller aggressive share in this model." },
      ],
    },
    {
      title: "Not every balance pushes back",
      deck: "A symmetric mixed Nash equilibrium can restore a disturbance, ignore it, or fail to resist it.",
      source: "§13.3.5–6 · PDF pp. 352–356",
      blocks: [
        {
          t: "pair",
          a: { label: "Balance with a response", text: "In Osborne’s anti-coordination version of Bach or Stravinsky, each side uses L two-thirds of the time; the mixed equilibrium passes the ESS test. In the earlier coordination example, the two pure conventions are stable but their mixed equilibrium fails." },
          b: { label: "No stable strategy", text: "If every payoff is 1, all strategies are Nash and none drives out mutants. In Osborne’s modified rock–paper–scissors, the equal mix is the only symmetric Nash equilibrium, but a pure mutant does strictly better against itself than the mix does against it." },
        },
        { t: "takeaway", text: "Neutral stability{3} means a mutant can tie. An ESS demands a strict fitness edge where the first test ties." },
      ],
    },
    {
      title: "The contest can be about waiting",
      deck: "In a war of attrition, the same resource can be won at many different waiting times.",
      source: "§13.3.5 · PDF p. 355",
      blocks: [
        {
          t: "pair",
          a: { label: "A whole distribution", text: "With equal valuations v, the symmetric equilibrium randomizes the duration of display. The probability of stopping by time t is 1 – exp(−t/v). No one fixed waiting time is the symmetric equilibrium." },
          b: { label: "What the chapter proves", text: "Osborne checks mutants that pick a fixed duration. The resident mix does better against that mutant than the mutant does against its own type. The calculation does not establish the comparison against all possible mixed deviations." },
        },
        { t: "takeaway", text: "The class of mutants you test determines how strong your stability claim is." },
      ],
    },
    {
      title: "Owner or intruder?",
      deck: "Once a role is visible, behavior no longer has to be the same in every encounter.",
      source: "§13.4 · PDF pp. 356–359",
      blocks: [
        {
          t: "pair",
          a: { label: "A strategy has two parts", text: "An animal can act differently as an owner and as an intruder. Denote aggression by A and passivity by P. AP means aggressive as owner, passive as intruder. PA means the reverse." },
          b: { label: "Two conventions work", text: "With each role equally likely and injury cost above the value for either side, AP and PA are both strict symmetric equilibria. Either convention prevents both animals from escalating when they follow it." },
        },
        {
          t: "exhibit", n: 7, title: "Same roles, two rules", tag: "Osborne’s Fig. 294.1", figure: "roles",
          table: { head: ["Rule", "Owner", "Intruder"], rows: [["AP", "Aggressive", "Passive"], ["PA", "Passive", "Aggressive"]] },
        },
        { t: "takeaway", text: "The model explains why an ownership convention can persist. It does not say the owner must be the winner." },
      ],
    },
    {
      title: "Change who meets and the test changes",
      deck: "The spider example checks the model; the sibling example changes it.",
      source: "§§13.4–5.1 · PDF pp. 358–360",
      blocks: [
        {
          t: "pair",
          a: { label: "What fieldwork found", text: "Osborne describes New Mexico funnel-web spiders. At an average site, similar-sized spiders usually settle in favor of the owner. When weights differ substantially, the heavier spider generally wins." },
          b: { label: "Now match siblings", text: "With asexual inheritance in the chapter’s model, siblings of a mutant share its behavior. A mutant’s descendants usually don’t meet residents in the relevant sibling interaction; they meet each other." },
        },
        {
          t: "exhibit", n: 8, title: "Prisoner’s Dilemma", tag: "Osborne’s Fig. 297.1", figure: "siblings",
          table: { head: ["Matching", "Test", "Stable action"], rows: [["Unrelated", "Can a rare defector gain?", "Defection"], ["Clonal siblings", "Which pair earns more?", "Cooperation"]] },
        },
        { t: "takeaway", text: "A mutation that is rare in the wider population can be common among the partners it actually meets." },
      ],
    },
    {
      title: "Two ways a gene can show up",
      deck: "The chapter’s simple two-gene model distinguishes dominant and recessive mutations.",
      source: "§13.5.2 · PDF pp. 360–363",
      blocks: [
        {
          t: "pair",
          a: { label: "A dominant mutation", text: "When a rare carrier mates with a resident in the model, half the offspring carry the mutation and express its behavior. A rare carrier therefore faces the resident action and its own action with equal probability among siblings." },
          b: { label: "A recessive mutation", text: "A carrier with one mutant copy acts like a resident. Look instead at rare families with two carriers. One-quarter of their offspring inherit two mutant copies, so the model compares fitness with a different set of weights." },
        },
        {
          t: "exhibit", n: 9, title: "Testing a mutant b", tag: "a is the resident action", figure: "genes",
          table: { head: ["Case", "Effective payoff to compare with u(a,a)"], rows: [["Dominant", "½u(b,a) + ½u(b,b)"], ["Recessive", "³⁄₅u(b,a) + ¹⁄₅u(a,b) + ¹⁄₅u(b,b)"]] },
        },
        { t: "takeaway", text: "In the model, strict resistance under both tests is sufficient; passing both ordinary Nash tests is necessary." },
      ],
    },
    {
      title: "Kinship doesn’t guarantee cooperation",
      deck: "Change the reward for cooperating together and the stable outcome flips.",
      source: "§13.5.2 · PDF pp. 363–364",
      blocks: [
        {
          t: "pair",
          a: { label: "When cooperation holds", text: "In the first sibling example, two cooperators earn 5 each. Against a resident cooperator, the effective payoff to a defector is 4 under both inheritance tests. The resident action can resist the mutation." },
          b: { label: "When cooperation breaks", text: "Osborne changes mutual cooperation from 5 to 3 and keeps the other numbers fixed. The defector’s effective payoff is still 4. Now the cooperator fails both tests, and defection becomes the stable action." },
        },
        {
          t: "exhibit", n: 10, title: "Two sibling games", tag: "Osborne’s Figs. 300.1 & 301.1", figure: "kinship",
          table: { head: ["Mutual C payoff", "Effective D against C", "Stable action"], rows: [["5", "4", "Cooperate"], ["3", "4", "Defect"]] },
        },
        { t: "takeaway", text: "Relatedness changes which behavior meets which. It does not erase the size of the payoff difference." },
      ],
    },
    {
      title: "Dig a burrow or take one over?",
      deck: "Golden digger wasps can do either, and the payoff depends on what the population does.",
      source: "§13.6 · PDF pp. 364–365",
      blocks: [
        {
          t: "pair",
          a: { label: "Digging takes time", text: "The wasps stock nests with katydids for their young. Digging and stocking takes time Tdig. An invader spends less time Tinv but loses the contest with probability π." },
          b: { label: "More invaders, more risk", text: "Let p be the digging share. In a digging interval each invader can attempt Tdig/Tinv invasions. Multiply that by invaders per digger, (1 – p)/p, to get the modeled invasion chance q, provided it is at most 1." },
        },
        {
          t: "exhibit", n: 11, title: "Eggs per unit of time", tag: "Osborne’s simple wasp model", figure: "wasps",
          table: { head: ["Behavior", "Expected rate"], rows: [["Dig", "(1 – q + qπ) / Tdig"], ["Invade", "(1 – π) / Tinv"]] },
        },
        { t: "takeaway", text: "The unit to compare is eggs per time, not success per attempt." },
      ],
    },
    {
      title: "A balance that doesn’t return",
      deck: "Equal payoffs can describe a steady state without making it stable.",
      source: "§13.6 · PDF pp. 365–366",
      blocks: [
        {
          t: "pair",
          a: { label: "Find the balance", text: "Equating the two rates gives p = (1 – π)Tdig/Tinv when the result is inside the feasible range. All digging is stable if a rare invader’s rate is strictly below the resident digging rate." },
          b: { label: "Push it a little", text: "At the interior balance, add a few diggers. Invasion risk falls, making digging even more attractive. The simple model pushes the share farther from the original balance instead of pulling it back." },
        },
        {
          t: "exhibit", n: 12, title: "The perturbation", tag: "Osborne’s wasp model", figure: "push",
          table: { head: ["Small change", "Immediate effect", "What follows"], rows: [["More diggers", "Lower invasion risk", "Digging pays better"]] },
        },
        { t: "takeaway", text: "Field observations found individuals sometimes dug and sometimes invaded; the simple model’s unstable balance was not the whole story." },
      ],
    },
    {
      title: "When the field sends you back",
      deck: "A model earns trust by showing which assumption needs another look.",
      source: "§13.6 · PDF p. 366",
      blocks: [
        {
          t: "pair",
          a: { label: "An extra benefit", text: "One proposed variant lets a digger benefit from surviving an invasion if the invader helped stock the nest first. That changes how the reward for digging moves as invasion becomes more common." },
          b: { label: "Two different sites", text: "Osborne reports that the resulting model matched observations at one study site much better than at another. The point is not that every population follows one rule. It is that a small change in the interaction can change the stability result." },
        },
        { t: "takeaway", text: "The question to carry forward: when a behavior increases by a little, do its incentives pull it back or push it farther?" },
      ],
    },
    {
      title: "Put the ideas together",
      deck: "The questions to carry into the next chapter.",
      source: "Draft chapter 13 · PDF pp. 342–367",
      blocks: [
        { t: "figure", figure: "putEvo" },
        { t: "try", text: "Choose a behavior that succeeds when rare. Ask what would happen to its payoff if many more people used it." },
      ],
    },
  ],
};
