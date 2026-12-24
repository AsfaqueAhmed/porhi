import * as fs from 'fs';
import * as path from 'path';
import { ContentStatus, type Prisma, type PrismaClient } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';
import { prepareQuestions, upsertQuestions, type CqAnswerMap } from './seed-question-utils';

/**
 * Subjects whose chapters live in `seed-<slug>-chapter-<n>.ts` files, in catalog order.
 * A subject that is not ready keeps its content, but students cannot open it.
 */
export const SSC_SUBJECTS = {
  'higher-math': { key: 'hmath', code: 'ssc_higher_math', nameBangla: 'উচ্চতর গণিত', isReady: true },
  science: { key: 'sci', code: 'ssc_science', nameBangla: 'বিজ্ঞান', isReady: true },
  ict: { key: 'ict', code: 'ssc_ict', nameBangla: 'তথ্য ও যোগাযোগ প্রযুক্তি', isReady: true },
  bgs: { key: 'bgs', code: 'ssc_bgs', nameBangla: 'বাংলাদেশ ও বিশ্বপরিচয়', isReady: false },
} as const;

export type SscSubjectSlug = keyof typeof SSC_SUBJECTS;

type Level = 'EASY' | 'MEDIUM' | 'HARD';

export interface ChapterLesson {
  /** Topic title, starting with its number: "৩.১ ...". */
  title: string;
  titleBangla: string;
  learningGoal: string;
  explanation: string;
  importantTerms: Array<{ termBangla: string; termEnglish: string; definition: string }>;
  workedExample: { problem: string; stepByStepSolution: string };
  memoryAid: string;
  /** Tab of the chapter's lab file, e.g. "vector-lab.html#tab=add". Leave out when nothing can be explored. */
  lab?: string;
}

const bangla = (value: string) => value.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

/** Everything one chapter file needs. `title` is e.g. 'প্রথম অধ্যায়: উন্নততর জীবনধারা (Better Life)'. */
export function sscChapter(slug: SscSubjectSlug, chapter: number, title: string) {
  const { key, code, nameBangla, isReady } = SSC_SUBJECTS[slug];
  const topicId = (topicNo: number) => `top_${code}_ch${chapter}_${topicNo}`;

  const common = (topicNo: number, difficulty: Level) => ({
    topicId: topicId(topicNo),
    difficulty,
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  });
  const cite = (topicNo: number, pageNumber: number) => ({
    bookTitle: `${nameBangla} (নবম-দশম শ্রেণি, NCTB 2026)`,
    chapterName: `${title.replace(/ \([A-Za-z][^)]*\)$/, '')} · ${bangla(`${chapter}.${topicNo}`)}`,
    pageNumber,
  });

  /** `n` is unique in the chapter ("01"). Write the correct option first; seeding rotates the order. */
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
    const id = (letter: string) => `opt_${key}_${chapter}_${n}_${letter}`;
    return {
      id: `q_${key}_${chapter}_${n}`,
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
    id: `q_${key}_${chapter}_${n}`,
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

  /** Writes the chapter with its topics, lessons and questions. Safe to run again. */
  const seed = async (
    prisma: PrismaClient,
    lessons: ChapterLesson[],
    questions: QuestionData[],
    cqAnswers: CqAnswerMap,
  ) => {
    const subject = {
      id: `sub_${code}`,
      code,
      nameBangla,
      classLevel: 'CLASS_9_10',
      program: 'SSC',
      syllabusYear: 2026,
      isReady,
    } satisfies Prisma.SubjectCreateInput;
    await prisma.subject.upsert({ where: { code }, update: subject, create: subject });

    const chapterId = `chap_${code}_ch${chapter}`;
    const chapterData = { subjectId: subject.id, orderIndex: chapter, titleBangla: title };
    await prisma.chapter.upsert({
      where: { id: chapterId },
      update: chapterData,
      create: { id: chapterId, ...chapterData },
    });

    for (const [i, { title: topicTitle, lab, ...content }] of lessons.entries()) {
      const id = topicId(i + 1);
      const topicData = { chapterId, orderIndex: i + 1, titleBangla: topicTitle };
      await prisma.topic.upsert({ where: { id }, update: topicData, create: { id, ...topicData } });

      const lessonId = id.replace(/^top_/, 'les_');
      const lessonData = {
        topicId: id,
        ...content,
        interactiveWidgetUrl: lab ? `/uploads/interactive/${lab}` : null,
        status: ContentStatus.PUBLISHED,
        version: 1,
      };
      await prisma.lesson.upsert({
        where: { id: lessonId },
        update: lessonData,
        create: { id: lessonId, ...lessonData },
      });
    }

    await upsertQuestions(prisma, prepareQuestions(questions, cqAnswers));
  };

  return { mcq, cq, seed };
}

/** Chapter numbers that have a seed file, in order. */
export function sscChapterNumbers(slug: SscSubjectSlug): number[] {
  return fs
    .readdirSync(__dirname)
    .map((file) => Number(new RegExp(`^seed-${slug}-chapter-(\\d+)\\.ts$`).exec(file)?.[1]))
    .filter(Boolean)
    .sort((a, b) => a - b);
}

export async function seedSscSubject(prisma: PrismaClient, slug: SscSubjectSlug): Promise<void> {
  const uploads = path.join(process.cwd(), 'uploads', 'interactive');
  fs.mkdirSync(uploads, { recursive: true });
  for (const chapter of sscChapterNumbers(slug)) {
    const file = path.join(__dirname, `seed-${slug}-chapter-${chapter}`);
    for (const lab of new Set(fs.readFileSync(`${file}.ts`, 'utf8').match(/[a-z0-9-]+-lab\.html/g))) {
      fs.copyFileSync(path.join(__dirname, 'sample-simulations', lab), path.join(uploads, lab));
    }
    await (await import(file)).seedChapter(prisma);
    console.log(`📘 ${SSC_SUBJECTS[slug].nameBangla}: chapter ${chapter}`);
  }
}
