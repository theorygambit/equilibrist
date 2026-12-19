import type { ChapterData } from "../book/types";

/** The last two pages of the book. Page 2 is the closing page and draws its credit from the book constants. */
export const CONCLUSION: ChapterData = {
  title: "Conclusion",
  question: "Before you choose, find the game.",
  notes: [],
  pages: [
    {
      title: "Before you choose, find the game.",
      deck: "The decision changes when the situation changes.",
      source: "Reading companion",
      blocks: [
        {
          t: "pair",
          a: { label: "Two people, two cafés", text: "We started with two friends who both wanted to meet. What mattered was not which café one of them liked more. It was whether the other person would be there, and whether they could settle that before leaving." },
          b: { label: "The same question elsewhere", text: "An offer changes if someone can walk away. A bid changes if winning tells you what rivals knew. A promise changes if you’ll have to face the same person tomorrow." },
        },
        { t: "question", text: "Who else gets a move, and what would make them choose differently?" },
      ],
    },
    {
      kind: "closing",
      title: "Thank you for reading.",
      deck: "",
      source: "Reading companion",
      blocks: [{ t: "p", text: "We began with a missed meeting at a café and ended with a way to think through a bid, a vote, a promise, or a deal." }],
    },
  ],
};
