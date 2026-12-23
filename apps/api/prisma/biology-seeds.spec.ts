import { describe, expect, it } from 'vitest';
import { prepareBiologyQuestions } from './biology-question-utils';
import { captureSeed, findContentProblems } from './seed-content-checks';

const CHAPTERS = Array.from({ length: 14 }, (_, i) => i + 1);

describe('prepareBiologyQuestions', () => {
  const part = (n: string) => ({ question: `প্রশ্ন ${n}`, answer: `উত্তর ${n}` });
  const answers = { cq: { ka: part('১'), kha: part('২'), ga: part('৩'), gha: part('৪') } };
  const cq: any = { id: 'cq', type: 'CQ_CREATIVE', stem: 'উদ্দীপক', options: null, explanation: {} };
  const mcq = (id: string): any => ({
    id,
    type: 'MCQ',
    stem: 's',
    explanation: {},
    options: ['a', 'b', 'c', 'd'].map((x) => ({ id: x, text: x, isCorrect: x === 'a' })),
  });

  it('adds sub-questions to the stem and model answers to the solution', () => {
    const [q] = prepareBiologyQuestions([cq], answers);
    expect(q.stem).toContain('**ঘ.** প্রশ্ন ৪ [৪]');
    expect(q.explanation.stepDerivation).toContain('**ক-এর উত্তর:** উত্তর ১');
  });

  it('spreads the correct option across all four positions and keeps option ids', () => {
    const prepared = prepareBiologyQuestions(
      Array.from({ length: 80 }, (_, i) => mcq(`q_${i}`)),
      {},
    );
    const positions = new Set(prepared.map((q) => q.options!.findIndex((o) => o.isCorrect)));
    expect(positions.size).toBe(4);
    expect(prepared[0].options!.find((o) => o.isCorrect)!.id).toBe('a');
  });

  it('rejects missing and unknown CQ answers', () => {
    expect(() => prepareBiologyQuestions([cq], {})).toThrow('Missing CQ answers for cq');
    expect(() => prepareBiologyQuestions([], answers)).toThrow('unknown questions: cq');
  });
});

// Definitions, history, uses and lists of diseases: nothing to change or look inside, so no lab.
const TOPICS_WITHOUT_LAB = new Set(
  ['1_1', '1_2', '6_7', '7_5', '8_4', '9_5', '10_7', '11_1', '11_6', '13_5', '13_6', '14_1', '14_3', '14_4', '14_6'].map(
    (id) => `top_ssc_biology_ch${id}`,
  ),
);

describe.each(CHAPTERS)('biology chapter %i seed', (chapter) => {
  it('writes complete, renderable content', async () => {
    const seed = await import(`./seed-biology-chapter-${chapter}.ts`);
    const written = await captureSeed(seed[`seedBiologyChapter${chapter}`]);
    expect(findContentProblems(written, TOPICS_WITHOUT_LAB)).toEqual([]);
  });
});
