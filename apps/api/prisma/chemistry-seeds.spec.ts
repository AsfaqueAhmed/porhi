import { describe, expect, it } from 'vitest';
import { captureSeed, findContentProblems } from './seed-content-checks';

const CHAPTERS = Array.from({ length: 12 }, (_, i) => i + 1);

// Definitions, history, lists and pen-and-paper calculation: nothing to change or look inside, so no lab.
const TOPICS_WITHOUT_LAB = new Set(
  [
    '1_1', '1_2', '1_3', '1_4', '1_5', '2_4', '3_1', '3_2', '3_3', '3_5', '3_6', '4_1',
    '4_5', '4_6', '5_1', '5_2', '6_1', '6_2', '6_3', '6_5', '7_1', '7_4', '7_6', '8_1',
    '8_2', '8_3', '8_6', '9_1', '9_2', '9_6', '10_1', '10_2', '10_5', '10_6', '11_2', '11_6',
    '12_4', '12_5', '12_6',
  ].map((id) => `top_ssc_chemistry_ch${id}`),
);

describe.each(CHAPTERS)('chemistry chapter %i seed', (chapter) => {
  it('writes complete, renderable content', async () => {
    const seed = await import(`./seed-chemistry-chapter-${chapter}.ts`);
    const written = await captureSeed(seed[`seedChemistryChapter${chapter}`]);
    expect(findContentProblems(written, TOPICS_WITHOUT_LAB)).toEqual([]);
  });

  // A board name here puts the question in the board question bank, so it needs a real exam paper as its source.
  it('labels every question as a model question', async () => {
    const seed = await import(`./seed-chemistry-chapter-${chapter}.ts`);
    const written = await captureSeed(seed[`seedChemistryChapter${chapter}`]);
    expect([...new Set(written.question.map((q) => q.boardSource))]).toEqual(['মডেল প্রশ্ন']);
  });
});
