import * as fs from 'fs';
import { describe, expect, it } from 'vitest';
import { captureSeed, findContentProblems } from './seed-content-checks';

const CHAPTERS = fs
  .readdirSync(__dirname)
  .map((file) => Number(/^seed-math-chapter-(\d+)\.ts$/.exec(file)?.[1]))
  .filter(Boolean)
  .sort((a, b) => a - b);

// Every math topic has something to try out, so each has a lab tab.
const TOPICS_WITHOUT_LAB = new Set<string>();

describe.each(CHAPTERS)('math chapter %i seed', (chapter) => {
  it('writes complete, renderable content', async () => {
    const seed = await import(`./seed-math-chapter-${chapter}.ts`);
    const written = await captureSeed(seed[`seedMathChapter${chapter}`]);
    expect(findContentProblems(written, TOPICS_WITHOUT_LAB)).toEqual([]);
  });
});
