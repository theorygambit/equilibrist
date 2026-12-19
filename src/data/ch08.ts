import type { ChapterData } from "../book/types";

/**
 * Chapter 8 in this edition, Bayesian Games (Osborne’s chapter 9). Typed from the chapter 9 pages of the visual reading companion to
 * Martin J. Osborne’s November 2000 draft. Wording is kept as printed; the tables are rebuilt as data and the drawings are new.
 * Pages are numbered 1 to 19 with no gaps. The `source` line keeps the pointer into the draft.
 */
export const CH08: ChapterData = {
  title: "Bayesian Games",
  question: "How do you choose when you don’t know what the other player knows?",
  notes: [
    { id: 1, term: "State", text: "Describes the relevant facts, including what players know and what they care about." },
    { id: 2, term: "Signal", text: "The part of that description you see. Several states can produce the same signal." },
    { id: 3, term: "Type", text: "Your signal identifies it. It puts probabilities on compatible states, predicts what the other types do in those states, and chooses an action with the highest expected payoff." },
  ],
  pages: [
    {
      kind: "opener",
      title: "Bayesian Games",
      deck: "How do you choose when you don’t know what the other player knows?",
      source: "Source draft · PDF pp. 276–314",
      blocks: [],
    },
    {
      title: "Do they want to meet you?",
      deck: "The same action can be sensible for one type and wrong for another.",
      source: "§9.2 · PDF pp. 276–279",
      blocks: [
        {
          t: "pair",
          a: { label: "One player knows", text: "Player 1 hopes to meet Player 2 at one of two performances, B or S. Player 2 knows whether she wants to meet or avoid Player 1. Player 1 gives each possibility a one-half chance." },
          b: { label: "What to expect", text: "If Player 1 picks B, the type who wants to meet chooses B and the type who wants to avoid chooses S. Given those replies, B gives Player 1 an average of 1. S gives her one-half." },
        },
        {
          t: "exhibit", n: 1, title: "Player 1’s check", tag: "Osborne’s Ex. 271.1", figure: "bgCheck",
          table: {
            head: ["Player 1 picks", "Meet type picks B", "Avoid type picks S"],
            rows: [
              ["B", "2", "0"],
              ["S", "0", "1"],
            ],
          },
        },
        { t: "takeaway", text: "One equilibrium is B for Player 1, and B if meeting or S if avoiding for Player 2." },
      ],
    },
    {
      title: "Now neither knows",
      deck: "Each player can know her own preference without knowing the other’s.",
      source: "§9.2 · PDF pp. 279–281",
      blocks: [
        {
          t: "pair",
          a: { label: "Four possible states", text: "Both want to meet; only Player 1 wants to meet; only Player 2 wants to meet; or neither does. Each player sees her own preference, which rules out two states but leaves two possible." },
          b: { label: "Check four types", text: "Osborne gives Player 1 a one-half belief that Player 2 wants to meet, and Player 2 a two-thirds belief that Player 1 does. Check a best response for each type, not just for the two people who happen to show up." },
        },
        {
          t: "exhibit", n: 2, title: "Two equilibria", tag: "Osborne’s Ex. 274.2", figure: "bgTypes",
          table: {
            head: ["Profile", "Player 1: meet / avoid", "Player 2: meet / avoid"],
            rows: [
              ["One", "B / B", "B / S"],
              ["Two", "S / B", "S / S"],
            ],
          },
        },
        { t: "takeaway", text: "A strategy must say what each type does, even though only one type of each player is realized." },
      ],
    },
    {
      title: "State, signal, type",
      deck: "Three labels for three different parts of the same decision.",
      source: "§9.3 · PDF pp. 281–285",
      blocks: [
        {
          t: "pair",
          a: { label: "What is true", text: "A state{1} describes the relevant facts, including what players know and what they care about. A signal{2} is the part of that description you see. Several states can produce the same signal." },
          b: { label: "What you do with it", text: "Your signal identifies your type{3}. That type puts probabilities on compatible states, predicts what the other types do in those states, and chooses an action with the highest expected payoff." },
        },
        {
          t: "exhibit", n: 3, title: "What the model needs", tag: "Osborne’s definitions", figure: "bgDefs",
          table: {
            head: ["Inputs", "For each player", "Equilibrium check"],
            rows: [
              ["Players and states", "Actions, signals, beliefs, payoffs", "Best response for every type"],
            ],
          },
        },
        { t: "takeaway", text: "If beliefs come from a prior, update on the signal. The definition can also specify those conditional beliefs directly." },
      ],
    },
    {
      title: "Knowing more can leave you worse off",
      deck: "In a game, other people can respond to what they know you know.",
      source: "§9.4.1 · PDF pp. 286–287",
      blocks: [
        {
          t: "pair",
          a: { label: "Before the news", text: "In Osborne’s two-state game, an uninformed Player 2 prefers L even though M or R can do better in particular states. Player 1 responds with B. Both players get 2." },
          b: { label: "After the news", text: "Give Player 2 the state and let Player 1 know she has it. Player 2 now chooses R in the first state and M in the second. Player 1 responds with T, leaving Player 2 with only 3ε in either state." },
        },
        {
          t: "exhibit", n: 4, title: "The new response", tag: "Osborne’s Fig. 281.1", figure: "bgNews",
          table: {
            head: ["Player 2 knows", "Player 1 plays", "Player 2 earns"],
            rows: [
              ["No state", "B", "2"],
              ["The state", "T", "3ε, with ε < ½"],
            ],
          },
        },
        { t: "takeaway", text: "The loss comes from everyone adjusting their strategies, not from knowledge making a choice worse in isolation." },
      ],
    },
    {
      title: "One doubt can travel a long way",
      deck: "Knowing the payoffs isn’t the same as knowing that everyone knows them.",
      source: "§9.4.2 · PDF pp. 287–288",
      blocks: [
        {
          t: "pair",
          a: { label: "Start in state α", text: "Player 1 knows the state and prefers R regardless of the other move. Player 2 can’t distinguish α from β and puts three quarters on α, so she chooses R in both." },
          b: { label: "Follow the doubt", text: "Player 1 can’t distinguish β from γ and puts three quarters on β, so she chooses R in both. Player 2 knows γ when it happens and best responds to R by choosing R as well." },
        },
        {
          t: "exhibit", n: 5, title: "The inference chain", tag: "Osborne’s Fig. 282.1", figure: "bgChain",
          table: {
            head: ["First choice", "Then", "Finally"],
            rows: [
              ["P1 plays R in α", "P2: R in α/β; P1: R in β/γ", "P2 also plays R in γ"],
            ],
          },
        },
        { t: "takeaway", text: "In γ, both know each other’s payoffs. Doubt about the other player’s knowledge still rules out L, L in this example." },
      ],
    },
    {
      title: "One rival, two possible costs",
      deck: "Firm 1 must pick one output before knowing which rival it faces.",
      source: "§9.5.1 · PDF pp. 288–290",
      blocks: [
        {
          t: "pair",
          a: { label: "The informed firm", text: "Firm 2 knows its own unit cost. With low costs it can produce more profitably than it can with high costs. Its strategy specifies one quantity for each cost type." },
          b: { label: "The uninformed firm", text: "Firm 1’s cost is known to both. Firm 1 puts probability θ on its rival having low costs and 1 – θ on high costs. It chooses a single output against the probability-weighted profits of the two cases." },
        },
        {
          t: "exhibit", n: 6, title: "Three best responses", tag: "Osborne’s Cournot variant", figure: "bgFirms",
          table: {
            head: ["Decision", "Given", "Objective"],
            rows: [
              ["Firm 1 chooses q₁", "qL, qH and θ", "Expected profit"],
              ["Firm 2 chooses qL or qH", "q₁ and its actual cost", "Type-specific profit"],
            ],
          },
        },
        { t: "takeaway", text: "An equilibrium solves all three best responses together: q₁, qL, and qH." },
      ],
    },
    {
      title: "Does your rival know your cost?",
      deck: "Beliefs about knowledge can change a choice even when the actual cost is fixed.",
      source: "§9.5.2 · PDF pp. 290–292",
      blocks: [
        {
          t: "pair",
          a: { label: "Four states now", text: "L and H mark Firm 2’s low or high cost. Use 0 if Firm 1 does not know the cost, and 1 if it does. An informed Firm 1 knows which cost it faces." },
          b: { label: "Who can rule out what?", text: "An uninformed Firm 1 cannot tell L0 from H0. A low-cost Firm 2 cannot tell L0 from L1; a high-cost one cannot tell H0 from H1. Firm 2 puts probability π on the rival knowing." },
        },
        {
          t: "exhibit", n: 7, title: "Compatible states", tag: "Osborne’s Fig. 287.1", figure: "bgStates",
          table: {
            head: ["Player", "What she sees", "States still possible"],
            rows: [
              ["Firm 1", "Does not know cost", "L0 / H0"],
              ["Firm 2", "Has low cost", "L0 / L1"],
              ["Firm 2", "Has high cost", "H0 / H1"],
            ],
          },
        },
        { t: "takeaway", text: "At π = 0 the original uncertain-cost model returns; at π = 1 the informed types behave as in complete information." },
      ],
    },
    {
      title: "Will anyone pay for the public good?",
      deck: "One envelope funding the full cost is enough. No one sees anyone else’s valuation.",
      source: "§9.6 · PDF pp. 292–294",
      blocks: [
        {
          t: "pair",
          a: { label: "Pay or wait", text: "Pay c and the good is guaranteed; your payoff is your value v minus c. Pay nothing and you still receive the full benefit if someone else funds it." },
          b: { label: "What your payment buys", text: "Suppose the other players pay only above a shared cutoff. Your envelope changes the outcome only when nobody else pays. Multiply your valuation by the probability of that event, then compare with c." },
        },
        {
          t: "exhibit", n: 8, title: "The pivotal event", tag: "Osborne’s funding model", figure: "bgPivot",
          table: {
            head: ["Event", "If you pay", "If you wait"],
            rows: [
              ["Nobody else pays", "v – c", "0"],
              ["Someone else pays", "v – c", "v"],
            ],
          },
        },
        { t: "takeaway", text: "Your contribution matters only when nobody else pays. That is the chance to compare against the cost." },
      ],
    },
    {
      title: "More people, more waiting?",
      deck: "As the group grows, the personal cutoff and the group outcome can move differently.",
      source: "§9.6 · PDF pp. 293–295",
      blocks: [
        {
          t: "pair",
          a: { label: "Find the cutoff", text: "If others use cutoff v*, the probability none of the n – 1 other people pays is F(v*) to the power n – 1. At the shared cutoff, the value of being pivotal equals the cost." },
          b: { label: "Two forces", text: "More people means one more possible contributor. But it also raises the cutoff, making each person less willing to pay. Depending on the valuation distribution, provision can become more or less likely." },
        },
        {
          t: "exhibit", n: 9, title: "Symmetric equilibrium", tag: "Osborne’s Eq. 289.2", figure: "bgCutoff",
          table: {
            head: ["Quantity", "Expression"],
            rows: [
              ["Cutoff solves", "v* × F(v*)^(n–1) = c"],
              ["Chance the good is funded", "1 – F(v*)^n"],
            ],
          },
        },
        { t: "takeaway", text: "For n > 1 the cutoff exceeds c: even someone who values the good above cost may wait for someone else." },
      ],
    },
    {
      title: "The art and the oil tract",
      deck: "A rival’s information can be irrelevant to your value or part of what determines it.",
      source: "§9.7.1–2 · PDF pp. 295–298",
      blocks: [
        {
          t: "pair",
          a: { label: "Private value", text: "If you want a painting for your wall rather than for resale, what someone else thinks of it does not change your own valuation. In a second-price auction, bidding your value keeps you from winning at a loss or missing a profitable win." },
          b: { label: "Interdependent value", text: "If you want an oil tract, a rival’s geological test would help you estimate what it is worth. You see your test, not theirs. The same instruction to bid your value no longer tells you what number to use." },
        },
        {
          t: "exhibit", n: 10, title: "Who pays what?", tag: "Sealed bids", figure: "bgFormats",
          table: {
            head: ["Format", "Who wins?", "Price paid"],
            rows: [
              ["First price", "Highest bidder", "Their own bid"],
              ["Second price", "Highest bidder", "Next-highest bid"],
            ],
          },
        },
        { t: "takeaway", text: "Private value means you know your own valuation. It does not mean you know anyone else’s." },
      ],
    },
    {
      title: "Why bid less than it’s worth?",
      deck: "In a first-price auction, bidding more raises the chance of winning and raises the price.",
      source: "§9.7.2 · PDF pp. 297–300",
      blocks: [
        {
          t: "pair",
          a: { label: "The trade-off", text: "Take two risk-neutral bidders with independent values uniform from 0 to 1. If your rival bids half her value, your bid b up to one-half wins with probability 2b. If you win, you keep v – b." },
          b: { label: "Find the best bid", text: "The product 2b(v – b) peaks at b = v/2. So bidding half is a best response to bidding half. With n bidders in the same uniform model, the symmetric bid is (1 – 1/n)v." },
        },
        {
          t: "exhibit", n: 11, title: "If your value is 0.80", tag: "Two-bidder example", figure: "bgShade",
          table: {
            head: ["Bid", "Chance of win", "Expected payoff"],
            rows: [
              ["0.30", "0.60", "0.30"],
              ["0.40", "0.80", "0.32"],
              ["0.50", "1.00", "0.30"],
            ],
          },
        },
        { t: "takeaway", text: "Bid shading is an equilibrium result under stated assumptions, not a rule to always bid half." },
      ],
    },
    {
      title: "Winning is news",
      deck: "The fact that you won tells you something about what the others saw.",
      source: "§9.7.3 · PDF pp. 300–303",
      blocks: [
        {
          t: "pair",
          a: { label: "Read the signal", text: "Osborne uses two bidders with independent signals from 0 to 1. Your value is α times your signal plus γ times the other bidder’s. If you win against an increasing bid rule, the rival’s signal must be below a cutoff." },
          b: { label: "Revise the estimate", text: "A low winning bid means you beat a low rival bid. On average the rival’s signal is then lower than your estimate made before learning you won. Ignore that and you risk the winner’s curse." },
        },
        {
          t: "exhibit", n: 12, title: "The linear example", tag: "Osborne’s §9.7.3", figure: "bgWinner",
          table: {
            head: ["Value assumptions", "First-price bid", "Second-price bid"],
            rows: [
              ["α ≥ γ ≥ 0; signal t", "(α + γ)t/2", "(α + γ)t"],
            ],
          },
        },
        { t: "takeaway", text: "In a pure common-value case α = γ, both bidders share the same value once both signals are known." },
      ],
    },
    {
      title: "The licenses fit together",
      deck: "The spectrum story shows where a model stops lining up with its application.",
      source: "§9.7 · PDF pp. 303–304",
      blocks: [
        {
          t: "pair",
          a: { label: "Before auctions", text: "Osborne describes how hearings for U.S. spectrum licenses left a backlog. Lotteries were faster, but winning licenses could be resold for large sums. A Cape Cod winner sold one for $41.5 million." },
          b: { label: "The design problem", text: "A company might value one region more if it also wins a neighboring region. The licenses were interdependent, so advisers could not lift a one-object sealed-bid result straight into practice." },
        },
        {
          t: "exhibit", n: 13, title: "The FCC’s choice", tag: "Osborne’s historical sidebar", figure: "bgSpectrum",
          table: {
            head: ["Problem", "Mechanism"],
            rows: [
              ["Many interdependent licenses", "Simultaneous open ascending auctions"],
              ["Buyers need to adjust across areas", "Observe bids as the rounds unfold"],
            ],
          },
        },
        { t: "takeaway", text: "Use theory to identify which details matter before assuming its simplest auction fits." },
      ],
    },
    {
      title: "Your vote counts under one condition",
      deck: "With unanimity for conviction, everyone else must already vote to convict.",
      source: "§9.8.1–2 · PDF pp. 304–308",
      blocks: [
        {
          t: "pair",
          a: { label: "What you see", text: "Each juror sees evidence pointing to guilt or innocence. They all care about a correct verdict. A juror’s threshold z reflects how costly she finds convicting an innocent person relative to acquitting a guilty one." },
          b: { label: "When you matter", text: "If another juror votes to acquit, your vote changes nothing. If everyone else votes to convict, your decision matters. If those votes track their signals, the pivotal case tells you what the other evidence says." },
        },
        {
          t: "exhibit", n: 14, title: "The vote test", tag: "Osborne’s unanimity model", figure: "bgVote",
          table: {
            head: ["Other votes", "Your vote", "Does it matter?"],
            rows: [
              ["At least one acquit", "Either", "No"],
              ["All convict", "Acquit or convict", "Yes"],
            ],
          },
        },
        { t: "takeaway", text: "Compare the guilt probability in the pivotal case with z, not the probability from your own signal alone." },
      ],
    },
    {
      title: "A larger jury can change the vote",
      deck: "Under this model, honest signals do not guarantee sincere voting in equilibrium.",
      source: "§9.8.2 · PDF pp. 308–310",
      blocks: [
        {
          t: "pair",
          a: { label: "Try sincere voting", text: "Suppose every other juror votes their signal. With p = q = 0.8 and a one-half prior, a juror who gets an innocence signal and is pivotal on a 12-person jury sees the equivalent of eleven guilt signals too." },
          b: { label: "Let votes mix", text: "In one symmetric equilibrium, guilt-signal jurors vote to convict and innocence-signal jurors sometimes do too. Their mixing rate makes them indifferent once they condition on everyone else voting to convict." },
        },
        {
          t: "exhibit", n: 15, title: "Scale of the inference", tag: "Osborne’s example", figure: "bgJury",
          table: {
            head: ["Evidence", "Probability of guilt"],
            rows: [
              ["One innocence signal alone", "0.20"],
              ["One innocence + 11 guilt signals", "> 0.999999"],
            ],
          },
        },
        { t: "takeaway", text: "False convictions can rise with jury size in this particular equilibrium. It’s not a universal claim about real juries." },
      ],
    },
    {
      title: "The auction math, without the uniform shortcut",
      deck: "First-price bidding can be expressed through the strongest rival.",
      source: "§9.9.1 · PDF pp. 311–313",
      blocks: [
        {
          t: "pair",
          a: { label: "Track the other bids", text: "Let X be the highest rival valuation. With n – 1 independent rivals drawn from F, X has cumulative distribution F(x) to the power n – 1. An increasing bid rule links each bid to the valuation it can beat." },
          b: { label: "Price the winning case", text: "The appendix maximizes expected surplus: margin if you win, multiplied by chance of winning. In the resulting symmetric equilibrium, a type v bids the expected X among cases where X falls below v." },
        },
        {
          t: "exhibit", n: 16, title: "The same result twice", tag: "Private values", figure: "bgMax",
          table: {
            head: ["Case", "Symmetric first-price bid"],
            rows: [
              ["General distribution F", "E[X given X < v]"],
              ["Two uniform bidders", "Average of 0 through v: v/2"],
            ],
          },
        },
        { t: "takeaway", text: "The bid depends on the distribution of the strongest rival, not just on your own value." },
      ],
    },
    {
      title: "Same average, different payments",
      deck: "Revenue equivalence compares equilibria under specific conditions.",
      source: "§9.9.2 · PDF pp. 312–314",
      blocks: [
        {
          t: "pair",
          a: { label: "Not the same bill", text: "In the private-value case, first price charges your shaded bid when you win. Second price charges the highest competing valuation if bidders bid their values. Those bills differ in individual auctions." },
          b: { label: "Same expectation", text: "Conditional on your valuation v and winning, the expected second-price bill is the mean of the highest rival value below v. That same mean is your first-price equilibrium bid." },
        },
        {
          t: "exhibit", n: 17, title: "What holds constant", tag: "Osborne’s appendix", figure: "bgEquiv",
          table: {
            head: ["Assumptions", "Result"],
            rows: [
              ["Risk neutral; independent, identically distributed signals", "Same expected payment by type"],
              ["Highest type wins; lowest type earns zero", "Same expected seller revenue"],
            ],
          },
        },
        { t: "takeaway", text: "When information, risk preferences or allocation rules change, check the assumptions before carrying the result over." },
      ],
    },
    {
      title: "Put the ideas together",
      deck: "The questions to carry into the next chapter.",
      source: "Chapter 9 · PDF pp. 276–314",
      blocks: [
        { t: "figure", figure: "bgIdeas" },
        { t: "try", text: "Next time an outcome surprises you, ask what it tells you about the information you didn’t see." },
      ],
    },
  ],
};
