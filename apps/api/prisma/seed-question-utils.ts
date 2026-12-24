import type { PrismaClient } from '@prisma/client';
import type { QuestionData as BaseQuestionData } from './seed-chapter-7-questions';

/** Chapter files declare their own near-identical question type; this accepts all of them. */
export type QuestionData = Omit<BaseQuestionData, 'boardSource'> & { boardSource?: string | null };

export interface CqPart {
  question: string;
  answer: string;
}

/** Sub-questions and model answers for one creative question (ক, খ, গ, ঘ). */
export interface CqAnswerSet {
  ka: CqPart;
  kha: CqPart;
  ga: CqPart;
  gha: CqPart;
}

export type CqAnswerMap = Record<string, CqAnswerSet>;

const CQ_PARTS = [
  { key: 'ka', label: 'ক', mark: '১' },
  { key: 'kha', label: 'খ', mark: '২' },
  { key: 'ga', label: 'গ', mark: '৩' },
  { key: 'gha', label: 'ঘ', mark: '৪' },
] as const;

function hashId(id: string): number {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  // Scramble the bits: ids that differ only in the last digit would otherwise rotate in step,
  // putting the key at D, C, B, A, D, C... in consecutive questions.
  hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b);
  hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b);
  return (hash ^ (hash >>> 16)) >>> 0;
}

/**
 * Prepares authored questions for the database:
 * - CQs show their four sub-questions in the stem and full model answers in the solution.
 * - MCQ options are rotated by question id, so the key is not always the first option.
 *   Option ids stay attached to their text, so saved attempts remain valid.
 */
export function prepareQuestions(
  questions: QuestionData[],
  cqAnswers: CqAnswerMap,
): QuestionData[] {
  const cqIds = new Set(questions.filter((q) => q.type === 'CQ_CREATIVE').map((q) => q.id));
  const unknown = Object.keys(cqAnswers).filter((id) => !cqIds.has(id));
  if (unknown.length > 0) {
    throw new Error(`CQ answers refer to unknown questions: ${unknown.join(', ')}`);
  }

  return questions.map((q) => {
    if (q.type !== 'CQ_CREATIVE') {
      const options = q.options ?? [];
      const shift = options.length > 0 ? hashId(q.id) % options.length : 0;
      return { ...q, options: [...options.slice(shift), ...options.slice(0, shift)] };
    }

    const parts = cqAnswers[q.id];
    if (!parts) throw new Error(`Missing CQ answers for ${q.id}`);

    const subQuestions = CQ_PARTS.map(
      ({ key, label, mark }) => `**${label}.** ${parts[key].question} [${mark}]`,
    ).join('\n\n');
    const solution = CQ_PARTS.map(
      ({ key, label }) => {
        const answer = parts[key].answer.trim();
        // Markdown needs a list or table to start on its own line.
        const startsBlock = /^(?:[-*] |\d+\. |\|)/.test(answer);
        return `**${label}-এর উত্তর:**${startsBlock ? '\n\n' : ' '}${answer}`;
      },
    ).join('\n\n');

    return {
      ...q,
      stem: `${q.stem.trim()}\n\n${subQuestions}`,
      explanation: { ...q.explanation, stepDerivation: solution },
    };
  });
}

export async function upsertQuestions(
  prisma: PrismaClient,
  questions: QuestionData[],
): Promise<void> {
  for (const q of questions) {
    const data = {
      topicId: q.topicId,
      type: q.type,
      stem: q.stem,
      options: q.options ?? undefined,
      explanation: q.explanation,
      cqRubric: q.cqRubric ?? undefined,
      difficulty: q.difficulty,
      boardSource: q.boardSource ?? 'মডেল প্রশ্ন',
      isVerified: q.isVerified,
      status: q.status,
      version: q.version,
    };
    await prisma.question.upsert({
      where: { id: q.id },
      update: data,
      create: { id: q.id, ...data },
    });
  }
}
