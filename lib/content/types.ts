export type Track = "general" | "toefl" | "ielts";
export type Level = "Basic" | "Intermediate" | "Upper-Intermediate";

export type Question = {
  q: string;
  options: string[];
  answer: number; // index into options
  why: string;
};

export type Section = {
  heading: string;
  body: string; // paragraphs separated by a blank line
  examples?: string[];
};

export type Lesson = {
  id: string; // globally unique, stored in lesson_progress.lesson_id
  title: string;
  minutes: number;
  goal: string; // "By the end you can..."
  hint?: string; // short tip in Bahasa Indonesia for beginners
  sections: Section[];
  listen?: { title: string; script: string }; // read aloud with the browser's speech engine
  read?: { title: string; text: string };
  task?: { kind: "Writing" | "Speaking"; prompt: string; model: string; checklist: string[] };
  quiz: Question[];
};

export type Module = {
  id: string;
  track: Track;
  title: string;
  description: string;
  level: Level;
  skill: string;
  lessons: Lesson[];
};
