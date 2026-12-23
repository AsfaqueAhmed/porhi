import * as fs from 'fs';
import * as path from 'path';
import { parseBoardSource } from '@pori/shared';
import { describe, expect, it } from 'vitest';
import type { BoardPaper } from './board-papers/types';
import { buildBoardQuestions, loadBoardPapers } from './seed-board-questions';
import { captureSeed, collectStrings, textProblems } from './seed-content-checks';

const FIGURE_DIR = path.join(__dirname, 'board-figures');
const SEED_FILES = { physics: 'seed-chapter', chemistry: 'seed-chemistry-chapter', biology: 'seed-biology-chapter' };
const SEED_NAMES = { physics: 'seedChapter', chemistry: 'seedChemistryChapter', biology: 'seedBiologyChapter' };

async function topicIdsOf(subject: BoardPaper['subject']) {
  const ids = new Set<string>();
  for (let chapter = 1; fs.existsSync(path.join(__dirname, `${SEED_FILES[subject]}-${chapter}.ts`)); chapter++) {
    const seed = await import(`./${SEED_FILES[subject]}-${chapter}.ts`);
    const written = await captureSeed(seed[`${SEED_NAMES[subject]}${chapter}`]);
    for (const topic of written.topic) ids.add(topic.id);
  }
  return ids;
}

// BOARD_PAPER=physics-dhaka-2024 checks one paper.
const papers = await loadBoardPapers(process.env.BOARD_PAPER);

describe.each(papers.map((p) => [`${p.subject} ${p.board} ${p.year}`, p] as const))('%s paper', (_name, paper) => {
  const questions = buildBoardQuestions(paper);

  it('accounts for every question of the paper', () => {
    const numbers = (type: 'MCQ' | 'CQ', kept: Array<{ no: number }>) =>
      [...kept, ...paper.skipped.filter((s) => s.type === type)].map((q) => q.no).sort((a, b) => a - b);
    const upTo = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
    expect(numbers('MCQ', paper.mcqs)).toEqual(upTo(25));
    const cqNumbers = numbers('CQ', paper.cqs);
    expect(cqNumbers).toEqual(upTo(cqNumbers.length));
    expect(cqNumbers.length).toBeGreaterThanOrEqual(8);
  });

  it('appears in the board bank under its own board and year', () => {
    const parsed = parseBoardSource(paper.boardSource);
    expect(parsed).toMatchObject({ boardKey: paper.board.toUpperCase(), year: paper.year, isVerifiedBoard: true });
  });

  it('is linked to real topics', async () => {
    const topicIds = await topicIdsOf(paper.subject);
    expect(questions.filter((q) => !topicIds.has(q.topicId)).map((q) => `${q.id}: ${q.topicId}`)).toEqual([]);
  });

  it('is complete and renderable', () => {
    const problems: string[] = [];
    for (const q of questions) {
      for (const [at, text] of collectStrings(q, q.id)) {
        problems.push(...textProblems(at, text));
        for (const [, file] of text.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
          const name = file.replace('/uploads/images/board/', '');
          if (name === file || !fs.existsSync(path.join(FIGURE_DIR, name))) problems.push(`${at}: missing figure ${file}`);
        }
      }
      if (q.type === 'MCQ') {
        const texts = q.options!.map((o) => o.text.trim());
        if (new Set(texts).size !== 4 || texts.some((t) => !t)) problems.push(`${q.id}: empty or repeated options`);
        if (Object.keys(q.explanation.distractorAnalysis ?? {}).length !== 3) problems.push(`${q.id}: wrong options not all explained`);
      } else if (/এর উত্তর:\*\* *(?:[-*] |\d+\. |\|)/.test(q.explanation.stepDerivation ?? '')) {
        problems.push(`${q.id}: answer list or table on the same line as its label`);
      }
    }
    expect(problems).toEqual([]);
  });
});
