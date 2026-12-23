import type { CqPart } from '../seed-question-utils';

/** One MCQ of a real exam paper. Options keep the paper's own order. */
export interface BoardMcq {
  /** Question number in the paper. */
  no: number;
  topicId: string;
  stem: string;
  options: [string, string, string, string];
  /** Index of the correct option. */
  answer: 0 | 1 | 2 | 3;
  /** Why the answer is right, with the working for a calculation. */
  why: string;
  /** Why each option is wrong, by index; null for the correct one. */
  whyNot: [string | null, string | null, string | null, string | null];
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  /** Textbook page that answers it. */
  page: number;
}

/** One creative question of a real exam paper. */
export interface BoardCq {
  no: number;
  /** Topic of the গ and ঘ parts. */
  topicId: string;
  stem: string;
  ka: CqPart;
  kha: CqPart;
  ga: CqPart;
  gha: CqPart;
  /** One or two sentences with the গ and ঘ results. */
  summary: string;
  /** What earns the marks of each part. */
  rubric: { ka: string; kha: string; ga: string; gha: string };
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  page: number;
}

export interface BoardPaper {
  subject: 'physics' | 'chemistry' | 'biology';
  /** Short key used in question ids, e.g. "dhaka". */
  board: string;
  year: number;
  /** Shown to students and parsed by the board question bank, e.g. "ঢাকা বোর্ড ২০২৪". */
  boardSource: string;
  mcqs: BoardMcq[];
  cqs: BoardCq[];
  /** Questions left out because the printed question is faulty or incomplete. */
  skipped: Array<{ type: 'MCQ' | 'CQ'; no: number; reason: string }>;
}
