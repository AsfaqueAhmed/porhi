import { ContentStatus, PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';
import type { BoardPaper } from './board-papers/types';
import { prepareQuestions, upsertQuestions, type QuestionData } from './seed-question-utils';

const PAPER_DIR = path.join(__dirname, 'board-papers');
const FIGURE_DIR = path.join(__dirname, 'board-figures');

const BOOK_TITLES = {
  physics: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
  chemistry: 'রসায়ন (নবম-দশম শ্রেণি, NCTB 2026)',
  biology: 'জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
} as const;

const CHAPTER_ORDINALS = [
  'প্রথম', 'দ্বিতীয়', 'তৃতীয়', 'চতুর্থ', 'পঞ্চম', 'ষষ্ঠ', 'সপ্তম', 'অষ্টম', 'নবম', 'দশম',
  'একাদশ', 'দ্বাদশ', 'ত্রয়োদশ', 'চতুর্দশ',
];

/** Loads every paper, or only the one named, e.g. "physics-dhaka-2024". */
export async function loadBoardPapers(only?: string): Promise<BoardPaper[]> {
  const files = fs
    .readdirSync(PAPER_DIR)
    .filter((name) => /-\d{4}\.ts$/.test(name) && (!only || name === `${only}.ts`))
    .sort();
  return Promise.all(files.map(async (name) => (await import(`./board-papers/${name}`)).paper as BoardPaper));
}

function citation(paper: BoardPaper, topicId: string, pageNumber: number) {
  const chapter = Number(/_ch(\d+)_/.exec(topicId)?.[1]);
  return {
    bookTitle: BOOK_TITLES[paper.subject],
    chapterName: `${CHAPTER_ORDINALS[chapter - 1]} অধ্যায়`,
    pageNumber,
  };
}

/** Turns a paper into database questions. MCQ options stay in the order the board printed them. */
export function buildBoardQuestions(paper: BoardPaper): QuestionData[] {
  const prefix = `q_board_${paper.subject}_${paper.board}_${paper.year}`;
  // The board bank lists by id, so the padding keeps the paper's order.
  const padded = (no: number) => String(no).padStart(2, '0');
  const shared = {
    boardSource: paper.boardSource,
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  };

  const mcqs = paper.mcqs.map((q): QuestionData => {
    const id = `${prefix}_mcq_${padded(q.no)}`;
    const optionIds = ['a', 'b', 'c', 'd'].map((letter) => `${id}_${letter}`);
    return {
      ...shared,
      id,
      topicId: q.topicId,
      type: 'MCQ',
      stem: q.stem,
      options: q.options.map((text, i) => ({ id: optionIds[i], text, isCorrect: i === q.answer })),
      explanation: {
        directAnswer: `সঠিক উত্তর: ${q.options[q.answer]}`,
        coreConcept: q.why,
        distractorAnalysis: Object.fromEntries(
          q.whyNot.flatMap((reason, i) => (reason && i !== q.answer ? [[optionIds[i], reason]] : [])),
        ),
        textbookCitation: citation(paper, q.topicId, q.page),
      },
      cqRubric: null,
      difficulty: q.difficulty,
    };
  });

  const cqId = (no: number) => `${prefix}_cq_${padded(no)}`;
  const cqs = prepareQuestions(
    paper.cqs.map((q): QuestionData => ({
      ...shared,
      id: cqId(q.no),
      topicId: q.topicId,
      type: 'CQ_CREATIVE',
      stem: q.stem,
      options: null,
      explanation: {
        directAnswer: q.summary,
        coreConcept: q.summary,
        textbookCitation: citation(paper, q.topicId, q.page),
      },
      cqRubric: {
        ka: { mark: 1, criteria: q.rubric.ka },
        kha: { mark: 2, criteria: q.rubric.kha },
        ga: { mark: 3, criteria: q.rubric.ga },
        gha: { mark: 4, criteria: q.rubric.gha },
      },
      difficulty: q.difficulty,
    })),
    Object.fromEntries(
      paper.cqs.map(({ no, ka, kha, ga, gha }) => [cqId(no), { ka, kha, ga, gha }]),
    ),
  );

  return [...mcqs, ...cqs];
}

/** Seeds every paper in board-papers/ and copies their figures: `npx tsx prisma/seed-board-questions.ts`. */
async function main() {
  const target = path.join(process.cwd(), 'uploads', 'images', 'board');
  fs.mkdirSync(target, { recursive: true });
  for (const file of fs.readdirSync(FIGURE_DIR).filter((name) => name.endsWith('.png'))) {
    fs.copyFileSync(path.join(FIGURE_DIR, file), path.join(target, file));
  }

  const prisma = new PrismaClient();
  try {
    // Paper names given on the command line limit the run to those papers.
    const names = process.argv.slice(2);
    const papers = names.length
      ? (await Promise.all(names.map((name) => loadBoardPapers(name)))).flat()
      : await loadBoardPapers();
    if (names.length && papers.length !== names.length) throw new Error('A named paper file was not found');
    for (const paper of papers) {
      const questions = buildBoardQuestions(paper);
      await upsertQuestions(prisma, questions);
      console.log(`✅ ${paper.subject} ${paper.boardSource}: ${questions.length} questions`);
    }
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main().catch((err) => {
    console.error('❌ Board question seeding failed:', err);
    process.exit(1);
  });
}
