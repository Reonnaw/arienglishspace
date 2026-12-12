import type { Lesson, Level, Module, Question, Section, Track } from "./types";

// Checks admin-submitted (or stored) module JSON before it is saved or rendered.
// Returns the cleaned module, or a message saying what is wrong.

const TRACKS: Track[] = ["general", "toefl", "ielts"];
const LEVELS: Level[] = ["Basic", "Intermediate", "Upper-Intermediate"];

class Invalid extends Error {}

const obj = (v: unknown, where: string) => {
  if (!v || typeof v !== "object" || Array.isArray(v)) throw new Invalid(`${where} is missing.`);
  return v as Record<string, unknown>;
};

function str(v: unknown, where: string, max: number, required = true): string {
  const s = typeof v === "string" ? v.trim() : "";
  if (required && !s) throw new Invalid(`${where} is required.`);
  if (s.length > max) throw new Invalid(`${where} is too long (max ${max} characters).`);
  return s;
}

function list<T>(v: unknown, where: string, min: number, max: number, item: (x: unknown, i: number) => T): T[] {
  const arr = Array.isArray(v) ? v : [];
  if (arr.length < min) throw new Invalid(`${where} needs at least ${min}.`);
  if (arr.length > max) throw new Invalid(`${where} can have at most ${max}.`);
  return arr.map(item);
}

const lines = (v: unknown, where: string) =>
  list(v, where, 0, 30, (x, i) => str(x, `${where} ${i + 1}`, 400, false)).filter(Boolean);

function question(v: unknown, where: string): Question {
  const o = obj(v, where);
  const options = list(o.options, `${where} options`, 2, 6, (x, i) => str(x, `${where} option ${i + 1}`, 200));
  const answer = o.answer;
  if (!Number.isInteger(answer) || (answer as number) < 0 || (answer as number) >= options.length)
    throw new Invalid(`${where}: pick the correct option.`);
  return {
    q: str(o.q, `${where} text`, 500),
    options,
    answer: answer as number,
    why: str(o.why, `${where} explanation`, 600, false),
  };
}

function section(v: unknown, where: string): Section {
  const o = obj(v, where);
  const examples = lines(o.examples, `${where} example`);
  return {
    heading: str(o.heading, `${where} heading`, 120),
    body: str(o.body, `${where} text`, 5000),
    ...(examples.length && { examples }),
  };
}

function lesson(v: unknown, moduleId: string, i: number): Lesson {
  const where = `Lesson ${i + 1}`;
  const o = obj(v, where);
  const minutes = Number(o.minutes);
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 120) throw new Invalid(`${where}: minutes must be 1–120.`);

  const out: Lesson = {
    id: `${moduleId}-${i + 1}`, // shortcut: ids follow lesson order, so reordering lessons moves saved progress with the position
    title: str(o.title, `${where} title`, 120),
    minutes,
    goal: str(o.goal, `${where} goal`, 300),
    sections: list(o.sections, `${where} sections`, 1, 10, (x, j) => section(x, `${where}, section ${j + 1}`)),
    quiz: list(o.quiz, `${where} quiz questions`, 1, 30, (x, j) => question(x, `${where}, question ${j + 1}`)),
  };
  const hint = str(o.hint, `${where} tip`, 400, false);
  if (hint) out.hint = hint;

  if (o.listen) {
    const l = obj(o.listen, `${where} listening`);
    out.listen = { title: str(l.title, `${where} listening title`, 120), script: str(l.script, `${where} listening script`, 5000) };
  }
  if (o.read) {
    const r = obj(o.read, `${where} reading`);
    out.read = { title: str(r.title, `${where} reading title`, 120), text: str(r.text, `${where} reading text`, 8000) };
  }
  if (o.task) {
    const t = obj(o.task, `${where} task`);
    if (t.kind !== "Writing" && t.kind !== "Speaking") throw new Invalid(`${where}: task type must be Writing or Speaking.`);
    out.task = {
      kind: t.kind,
      prompt: str(t.prompt, `${where} task prompt`, 1000),
      model: str(t.model, `${where} model answer`, 3000),
      checklist: lines(t.checklist, `${where} checklist item`),
    };
  }
  return out;
}

export function parseModule(v: unknown, id: string): Module | string {
  try {
    if (!/^c-[a-z0-9]{8}$/.test(id)) throw new Invalid("Invalid module id.");
    const o = obj(v, "Module");
    if (!TRACKS.includes(o.track as Track)) throw new Invalid("Pick a path (General, TOEFL or IELTS).");
    if (!LEVELS.includes(o.level as Level)) throw new Invalid("Pick a level.");
    return {
      id,
      track: o.track as Track,
      level: o.level as Level,
      title: str(o.title, "Module title", 120),
      description: str(o.description, "Module description", 400),
      skill: str(o.skill, "Skill", 40),
      lessons: list(o.lessons, "The module's lessons", 1, 20, (x, i) => lesson(x, id, i)),
    };
  } catch (e) {
    if (e instanceof Invalid) return e.message;
    throw e;
  }
}
