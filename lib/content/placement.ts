import type { Question } from "./types";

export const PLACEMENT_ID = "placement";

// 4 Basic + 4 Intermediate + 4 Upper-Intermediate questions, in that order.
export const placementQuiz: Question[] = [
  { q: "Hello! My name ___ Sari.", options: ["am", "is", "are", "be"], answer: 1, why: "\"My name\" is singular: is." },
  { q: "She ___ coffee every morning.", options: ["drink", "drinks", "drinking", "is drink"], answer: 1, why: "He/she/it + verb-s in the present simple." },
  { q: "There ___ two books on the table.", options: ["is", "are", "be", "has"], answer: 1, why: "Plural noun: there are." },
  { q: "I was born ___ 2005.", options: ["on", "at", "in", "to"], answer: 2, why: "Use \"in\" for years." },
  { q: "When I arrived, they ___ dinner.", options: ["have", "were having", "has had", "are having"], answer: 1, why: "A background action in the past: past continuous." },
  { q: "I ___ to Bali three times.", options: ["have been", "went been", "am going", "was"], answer: 0, why: "Life experience without a specific time: present perfect." },
  { q: "If it rains tomorrow, we ___ at home.", options: ["stay", "will stay", "stayed", "would stayed"], answer: 1, why: "First conditional: if + present, will + verb." },
  { q: "This is the phone ___ I bought last week.", options: ["who", "where", "which", "what"], answer: 2, why: "\"Which\" (or that) refers to things." },
  { q: "If I had studied harder, I ___ the exam.", options: ["would pass", "will pass", "would have passed", "passed"], answer: 2, why: "Third conditional: would have + past participle." },
  { q: "The report ___ by the manager before the meeting started.", options: ["had been checked", "has checked", "was checking", "checks"], answer: 0, why: "Past perfect passive: something done to the report earlier." },
  { q: "Not only ___ late, but he also forgot the documents.", options: ["he was", "was he", "he is", "is he"], answer: 1, why: "After \"Not only\" at the start, invert the subject and verb." },
  { q: "Choose the most formal option: \"We need to ___ the problem.\"", options: ["look into", "check out", "investigate", "dig around"], answer: 2, why: "\"Investigate\" is the formal equivalent of \"look into\"." },
];

export function placementLevel(score: number) {
  if (score <= 4) return { level: "Basic", moduleId: "m1" };
  if (score <= 8) return { level: "Intermediate", moduleId: "m4" };
  return { level: "Upper-Intermediate", moduleId: "m7" };
}
