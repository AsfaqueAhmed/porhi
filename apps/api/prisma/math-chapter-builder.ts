import { ContentStatus, type PrismaClient } from '@prisma/client';
import { upsertMathQuestions } from './math-question-utils';
import { sscMathSubject } from './seed-math-chapter-1';
import type { QuestionData } from './seed-chapter-7-questions';

const BOOK = 'গণিত (নবম-দশম শ্রেণি, NCTB 2026)';

type Level = 'EASY' | 'MEDIUM' | 'HARD';

const bangla = (value: string | number) => String(value).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

/** Question helpers for one chapter. `topicNo` is the topic's position in the chapter, from 1. */
export function mathQuestionBuilders(chapter: number, chapterTitle: string) {
  const common = (topicNo: number, difficulty: Level) => ({
    topicId: `top_ssc_math_ch${chapter}_${topicNo}`,
    difficulty,
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  });
  const cite = (topicNo: number, pageNumber: number) => ({
    bookTitle: BOOK,
    chapterName: `${chapterTitle} · ${bangla(`${chapter}.${topicNo}`)}`,
    pageNumber,
  });

  /** The correct option is written first; prepareMathQuestions rotates the order. */
  const mcq = (
    n: string,
    topicNo: number,
    page: number,
    difficulty: Level,
    stem: string,
    correct: string,
    wrong: Array<[text: string, why: string]>,
    coreConcept: string,
    proTipShortcut: string,
  ): QuestionData => {
    const id = (letter: string) => `opt_math_${chapter}_${n}_${letter}`;
    return {
      id: `q_math_${chapter}_${n}`,
      type: 'MCQ',
      stem,
      options: [
        { id: id('a'), text: correct, isCorrect: true },
        ...wrong.map(([text], i) => ({ id: id('bcd'[i]), text, isCorrect: false })),
      ],
      explanation: {
        directAnswer: `সঠিক উত্তর: ${correct}`,
        coreConcept,
        distractorAnalysis: Object.fromEntries(wrong.map(([, why], i) => [id('bcd'[i]), why])),
        textbookCitation: cite(topicNo, page),
        proTipShortcut,
      },
      ...common(topicNo, difficulty),
    };
  };

  /** `stem` is the scenario only; the four sub-questions come from the chapter's CQ answers. */
  const cq = (
    n: string,
    topicNo: number,
    page: number,
    difficulty: Level,
    stem: string,
    directAnswer: string,
    coreConcept: string,
    [ka, kha, ga, gha]: [ka: string, kha: string, ga: string, gha: string],
  ): QuestionData => ({
    id: `q_math_${chapter}_${n}`,
    type: 'CQ_CREATIVE',
    stem,
    options: null,
    explanation: { directAnswer, coreConcept, textbookCitation: cite(topicNo, page) },
    cqRubric: {
      ka: { mark: 1, criteria: ka },
      kha: { mark: 2, criteria: kha },
      ga: { mark: 3, criteria: ga },
      gha: { mark: 4, criteria: gha },
    },
    ...common(topicNo, difficulty),
  });

  return { mcq, cq };
}

export interface MathLesson {
  /** Topic title, starting with its number: "৩.১ ...". */
  title: string;
  titleBangla: string;
  learningGoal: string;
  explanation: string;
  importantTerms: Array<{ termBangla: string; termEnglish: string; definition: string }>;
  workedExample: { problem: string; stepByStepSolution: string };
  memoryAid: string;
  interactiveWidgetUrl: string;
}

/** Writes a chapter with its topics, lessons and questions. Safe to run again. */
export async function seedMathChapter(
  prisma: PrismaClient,
  chapter: number,
  titleBangla: string,
  lessons: MathLesson[],
  questions: Parameters<typeof upsertMathQuestions>[1],
) {
  console.log(`📐 Seeding SSC Math Chapter ${chapter} (${titleBangla})...`);
  await prisma.subject.upsert({
    where: { code: sscMathSubject.code },
    update: sscMathSubject,
    create: sscMathSubject,
  });

  const chapterId = `chap_ssc_math_ch${chapter}`;
  const chapterData = { subjectId: sscMathSubject.id, orderIndex: chapter, titleBangla };
  await prisma.chapter.upsert({
    where: { id: chapterId },
    update: chapterData,
    create: { id: chapterId, ...chapterData },
  });

  for (const [i, { title, ...content }] of lessons.entries()) {
    const topicId = `top_ssc_math_ch${chapter}_${i + 1}`;
    const topicData = { chapterId, orderIndex: i + 1, titleBangla: title };
    await prisma.topic.upsert({
      where: { id: topicId },
      update: topicData,
      create: { id: topicId, ...topicData },
    });

    const lessonId = `les_ssc_math_ch${chapter}_${i + 1}`;
    const lessonData = { topicId, ...content, status: ContentStatus.PUBLISHED, version: 1 };
    await prisma.lesson.upsert({
      where: { id: lessonId },
      update: lessonData,
      create: { id: lessonId, ...lessonData },
    });
  }

  await upsertMathQuestions(prisma, questions);
}
