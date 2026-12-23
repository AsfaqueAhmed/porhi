import { ContentStatus } from '@prisma/client';

export interface QuestionData {
  id: string;
  topicId: string;
  type: 'MCQ' | 'CQ_CREATIVE';
  stem: string;
  options: Array<{ id: string; text: string; isCorrect: boolean }> | null;
  explanation: {
    directAnswer: string;
    coreConcept: string;
    stepDerivation?: string;
    distractorAnalysis?: Record<string, string>;
    textbookCitation?: {
      bookTitle: string;
      chapterName: string;
      pageNumber?: number;
    };
    proTipShortcut?: string;
  };
  cqRubric?: {
    ka: { mark: number; criteria: string };
    kha: { mark: number; criteria: string };
    ga: { mark: number; criteria: string };
    gha: { mark: number; criteria: string };
  } | null;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  boardSource?: string;
  isVerified: boolean;
  status: ContentStatus;
  version: number;
}

const BOOK = 'রসায়ন (নবম-দশম শ্রেণি, NCTB 2026)';

export const chemistryChapter6QuestionsBatch1: QuestionData[] = [
  // Topic 6.1: মোল ও অ্যাভোগেড্রোর সংখ্যা [top_ssc_chemistry_ch6_1]
  {
    id: 'q_chem_6_1_01',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'MCQ',
    stem: 'কণার সংখ্যার ভিত্তিতে রাসায়নিক পদার্থ পরিমাপের একক কোনটি?',
    options: [
      { id: 'opt_chem_6_1_01_a', text: 'গ্রাম', isCorrect: false },
      { id: 'opt_chem_6_1_01_b', text: 'মোল', isCorrect: true },
      { id: 'opt_chem_6_1_01_c', text: 'লিটার', isCorrect: false },
      { id: 'opt_chem_6_1_01_d', text: 'মোলারিটি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: মোল।',
      coreConcept: 'মোল হলো রাসায়নিক পদার্থ পরিমাপের একক। যেকোনো পদার্থের 1 মোলে 6.023 × 10²³টি কণা থাকে।',
      stepDerivation: '১২টিকে যেমন 1 ডজন বলা হয়, তেমনি 6.023 × 10²³টি কণাকে 1 মোল বলা হয়। কণা হতে পারে পরমাণু, অণু বা আয়ন। তাই ভর আলাদা হলেও 1 মোল O₂ ও 1 মোল H₂O-তে অণুর সংখ্যা একই।',
      distractorAnalysis: {
        opt_chem_6_1_01_a: 'গ্রাম ভরের একক; সমান গ্রামের দুটি পদার্থে কণার সংখ্যা এক হয় না।',
        opt_chem_6_1_01_c: 'লিটার আয়তনের একক।',
        opt_chem_6_1_01_d: 'মোলারিটি দ্রবণের ঘনমাত্রা বোঝায়: 1 লিটার দ্রবণে কত মোল দ্রব আছে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 111,
      },
      proTipShortcut: 'ডজন = 12টি, মোল = 6.023 × 10²³টি।',
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড ২০১৯',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_02',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'MCQ',
    stem: 'অ্যাভোগেড্রোর সংখ্যার মান কোনটি?',
    options: [
      { id: 'opt_chem_6_1_02_a', text: '6.023 × 10²²', isCorrect: false },
      { id: 'opt_chem_6_1_02_b', text: '6.023 × 10²³', isCorrect: true },
      { id: 'opt_chem_6_1_02_c', text: '6.023 × 10⁻²³', isCorrect: false },
      { id: 'opt_chem_6_1_02_d', text: '3.01 × 10²³', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 6.023 × 10²³।',
      coreConcept: '1 মোল পদার্থে যতগুলো অণু, পরমাণু বা আয়ন থাকে, সেই সংখ্যাই অ্যাভোগেড্রোর সংখ্যা।',
      stepDerivation: '12 g কার্বনে 6.023 × 10²³টি C পরমাণু এবং 18 g পানিতে 6.023 × 10²³টি H₂O অণু থাকে। দুটিই 1 মোল। হিসাবের সময় অনেক বইয়ে 6.02 × 10²³ লেখা হয়; মান প্রায় একই।',
      distractorAnalysis: {
        opt_chem_6_1_02_a: 'সূচক 22 হলে মানটি 10 ভাগের 1 ভাগ হয়ে যায়, অর্থাৎ 0.1 মোলের কণার সংখ্যা।',
        opt_chem_6_1_02_c: 'ঋণাত্মক সূচকে মানটি 1-এর চেয়ে অনেক ছোট হয়; কণার সংখ্যা এমন হতে পারে না।',
        opt_chem_6_1_02_d: 'এটি 0.5 মোল পদার্থের কণার সংখ্যা।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 111,
      },
      proTipShortcut: 'ঘাত ধনাত্মক এবং 23।',
    },
    difficulty: 'EASY',
    boardSource: 'রাজশাহী বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_03',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'MCQ',
    stem: '1 মোল H₂SO₄-এ মোট পরমাণুর সংখ্যা কত?',
    options: [
      { id: 'opt_chem_6_1_03_a', text: '6.023 × 10²³', isCorrect: false },
      { id: 'opt_chem_6_1_03_b', text: '1.807 × 10²⁴', isCorrect: false },
      { id: 'opt_chem_6_1_03_c', text: '4.216 × 10²⁴', isCorrect: true },
      { id: 'opt_chem_6_1_03_d', text: '2.409 × 10²⁴', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 4.216 × 10²⁴।',
      coreConcept: 'মোট পরমাণু = অণুর সংখ্যা × একটি অণুতে পরমাণুর সংখ্যা।',
      stepDerivation: `1. একটি H₂SO₄ অণুতে পরমাণু = 2 + 1 + 4 = 7টি

2. 1 মোলে অণু = 6.023 × 10²³টি

3. মোট পরমাণু = 7 × 6.023 × 10²³ = 4.216 × 10²⁴টি`,
      distractorAnalysis: {
        opt_chem_6_1_03_a: 'এটি অণুর সংখ্যা। প্রতিটি অণুতে ৭টি পরমাণু আছে, সেটি গুণ করা হয়নি।',
        opt_chem_6_1_03_b: 'এটি 3 × 6.023 × 10²³, অর্থাৎ শুধু H ও S পরমাণুর সংখ্যা; O বাদ পড়েছে।',
        opt_chem_6_1_03_d: 'এটি 4 × 6.023 × 10²³, অর্থাৎ শুধু O পরমাণুর সংখ্যা।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১.২',
        pageNumber: 115,
      },
      proTipShortcut: 'আগে দেখো প্রশ্নে অণু চেয়েছে, না পরমাণু।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'কুমিল্লা বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_04',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'MCQ',
    stem: '1 g পানিতে কতটি পানির অণু আছে?',
    options: [
      { id: 'opt_chem_6_1_04_a', text: '3.35 × 10²²', isCorrect: true },
      { id: 'opt_chem_6_1_04_b', text: '6.023 × 10²³', isCorrect: false },
      { id: 'opt_chem_6_1_04_c', text: '1.08 × 10²⁵', isCorrect: false },
      { id: 'opt_chem_6_1_04_d', text: '1.00 × 10²³', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 3.35 × 10²²।',
      coreConcept: 'অণুর সংখ্যা $N = \\frac{w}{M} \\times 6.023 \\times 10^{23}$',
      stepDerivation: `1. H₂O-এর আণবিক ভর = 2 + 16 = 18

2. 18 g পানিতে অণু = 6.023 × 10²³টি

3. 1 g পানিতে অণু = $\\frac{6.023 \\times 10^{23}}{18}$ = 3.35 × 10²²টি`,
      distractorAnalysis: {
        opt_chem_6_1_04_b: 'এটি 18 g (1 মোল) পানির অণুর সংখ্যা।',
        opt_chem_6_1_04_c: '18 দিয়ে ভাগ না করে গুণ করলে এটি আসে।',
        opt_chem_6_1_04_d: 'এটি 1 g পানিতে মোট পরমাণুর সংখ্যা (3 × 3.35 × 10²²)।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 112,
      },
      proTipShortcut: '1 মোলের কম ভর হলে উত্তর 6.023 × 10²³-এর চেয়ে ছোট হবেই।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'যশোর বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_05',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'MCQ',
    stem: 'একটি কার্বন পরমাণুর ভর কত গ্রাম? (C = 12)',
    options: [
      { id: 'opt_chem_6_1_05_a', text: '1.99 × 10⁻²³', isCorrect: true },
      { id: 'opt_chem_6_1_05_b', text: '1.66 × 10⁻²⁴', isCorrect: false },
      { id: 'opt_chem_6_1_05_c', text: '12.00', isCorrect: false },
      { id: 'opt_chem_6_1_05_d', text: '5.02 × 10²²', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 1.99 × 10⁻²³।',
      coreConcept: 'একটি পরমাণুর ভর = 1 মোল পরমাণুর ভর ÷ অ্যাভোগেড্রোর সংখ্যা।',
      stepDerivation: `1. 6.023 × 10²³টি C পরমাণুর ভর = 12 g

2. ১টি C পরমাণুর ভর = $\\frac{12}{6.023 \\times 10^{23}}$ g = 1.99 × 10⁻²³ g`,
      distractorAnalysis: {
        opt_chem_6_1_05_b: 'এটি 1 ÷ (6.023 × 10²³), অর্থাৎ পারমাণবিক ভর 12 গুণ করা হয়নি।',
        opt_chem_6_1_05_c: 'এটি 1 মোল, অর্থাৎ 6.023 × 10²³টি কার্বন পরমাণুর মোট ভর।',
        opt_chem_6_1_05_d: 'লব ও হর উল্টে 6.023 × 10²³-কে 12 দিয়ে ভাগ করলে এটি আসে। একটি পরমাণুর ভর এত বড় হতে পারে না।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 112,
      },
      proTipShortcut: 'একটি কণার ভর গ্রামে লিখলে ঘাত সব সময় ঋণাত্মক হয়।',
    },
    difficulty: 'HARD',
    boardSource: 'চট্টগ্রাম বোর্ড ২০২২',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_06',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'MCQ',
    stem: '5 মোল CO₂ গ্যাসে কতটি CO₂ অণু আছে?',
    options: [
      { id: 'opt_chem_6_1_06_a', text: '1.20 × 10²³', isCorrect: false },
      { id: 'opt_chem_6_1_06_b', text: '3.01 × 10²⁴', isCorrect: true },
      { id: 'opt_chem_6_1_06_c', text: '6.023 × 10²³', isCorrect: false },
      { id: 'opt_chem_6_1_06_d', text: '3.01 × 10²³', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 3.01 × 10²⁴।',
      coreConcept: 'অণুর সংখ্যা N = n × 6.023 × 10²³',
      stepDerivation: 'N = 5 × 6.023 × 10²³ = 30.115 × 10²³ = 3.01 × 10²⁴টি',
      distractorAnalysis: {
        opt_chem_6_1_06_a: '5 দিয়ে গুণ না করে ভাগ করলে এটি আসে।',
        opt_chem_6_1_06_c: 'এটি 1 মোল গ্যাসের অণুর সংখ্যা।',
        opt_chem_6_1_06_d: 'এটি 0.5 মোল গ্যাসের অণুর সংখ্যা; দশমিক এক ঘর সরে গেছে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১.১',
        pageNumber: 113,
      },
      proTipShortcut: '5 × 6 = 30, তাই উত্তর 30 × 10²³ বা 3 × 10²⁴-এর কাছাকাছি।',
    },
    difficulty: 'EASY',
    boardSource: 'বরিশাল বোর্ড ২০১৯',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_07',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'MCQ',
    stem: '1 মোল NaCl-এ মোট কতটি আয়ন থাকে?',
    options: [
      { id: 'opt_chem_6_1_07_a', text: '6.023 × 10²³', isCorrect: false },
      { id: 'opt_chem_6_1_07_b', text: '1.205 × 10²⁴', isCorrect: true },
      { id: 'opt_chem_6_1_07_c', text: '3.01 × 10²³', isCorrect: false },
      { id: 'opt_chem_6_1_07_d', text: '1.807 × 10²⁴', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 1.205 × 10²⁴।',
      coreConcept: '1 মোল NaCl-এ 1 মোল Na⁺ ও 1 মোল Cl⁻ আয়ন থাকে।',
      stepDerivation: `1. Na⁺ আয়ন = 6.023 × 10²³টি

2. Cl⁻ আয়ন = 6.023 × 10²³টি

3. মোট আয়ন = 2 × 6.023 × 10²³ = 1.205 × 10²⁴টি`,
      distractorAnalysis: {
        opt_chem_6_1_07_a: 'এটি শুধু Na⁺ বা শুধু Cl⁻ আয়নের সংখ্যা।',
        opt_chem_6_1_07_c: 'এটি 0.5 মোল কণার সংখ্যা; 2 দিয়ে গুণের বদলে ভাগ করা হয়েছে।',
        opt_chem_6_1_07_d: 'এটি 3 মোল আয়ন, যা CaCl₂-এর মতো যৌগে হয় (১টি Ca²⁺ ও ২টি Cl⁻)।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 111,
      },
      proTipShortcut: 'আগে সংকেত থেকে গুনে নাও একটি এককে মোট কয়টি আয়ন।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'দিনাজপুর বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_08',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'MCQ',
    stem: '3.01 × 10²³টি নাইট্রোজেন অণু (N₂) কত মোলের সমান?',
    options: [
      { id: 'opt_chem_6_1_08_a', text: '0.5', isCorrect: true },
      { id: 'opt_chem_6_1_08_b', text: '1.0', isCorrect: false },
      { id: 'opt_chem_6_1_08_c', text: '2.0', isCorrect: false },
      { id: 'opt_chem_6_1_08_d', text: '0.25', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0.5।',
      coreConcept: 'মোল সংখ্যা $n = \\frac{N}{6.023 \\times 10^{23}}$',
      stepDerivation: '$n = \\frac{3.01 \\times 10^{23}}{6.023 \\times 10^{23}} = 0.5$ মোল',
      distractorAnalysis: {
        opt_chem_6_1_08_b: 'এটি N পরমাণুর মোল সংখ্যা। প্রতি অণুতে ২টি N পরমাণু, তাই পরমাণু 1 মোল; কিন্তু প্রশ্নে অণু চাওয়া হয়েছে।',
        opt_chem_6_1_08_c: 'লব ও হর উল্টে 6.023 ÷ 3.01 করলে 2 আসে।',
        opt_chem_6_1_08_d: '0.5-কে আবার 2 দিয়ে ভাগ করলে এটি আসে; অণুর মোল বের করতে 2 দিয়ে ভাগ লাগে না।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১.১',
        pageNumber: 113,
      },
      proTipShortcut: '3.01 হলো 6.023-এর প্রায় অর্ধেক, তাই 0.5 মোল।',
    },
    difficulty: 'EASY',
    boardSource: 'সিলেট বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_09',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'MCQ',
    stem: '44 g CO₂ এবং 32 g O₂-এর ক্ষেত্রে কোনটি সঠিক?',
    options: [
      { id: 'opt_chem_6_1_09_a', text: 'পরমাণুর সংখ্যা সমান', isCorrect: false },
      { id: 'opt_chem_6_1_09_b', text: 'অণুর সংখ্যা সমান', isCorrect: true },
      { id: 'opt_chem_6_1_09_c', text: 'CO₂-এ অণুর সংখ্যা বেশি', isCorrect: false },
      { id: 'opt_chem_6_1_09_d', text: 'O₂-এ অণুর সংখ্যা বেশি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: অণুর সংখ্যা সমান।',
      coreConcept: 'যেকোনো পদার্থের 1 মোলে অণুর সংখ্যা সমান।',
      stepDerivation: `1. CO₂: $n = \\frac{44}{44} = 1$ মোল

2. O₂: $n = \\frac{32}{32} = 1$ মোল

3. দুটিতেই অণু 6.023 × 10²³টি।`,
      distractorAnalysis: {
        opt_chem_6_1_09_a: 'CO₂ অণুতে ৩টি ও O₂ অণুতে ২টি পরমাণু। তাই মোট পরমাণু যথাক্রমে 3 মোল ও 2 মোল।',
        opt_chem_6_1_09_c: 'ভর বেশি হলেই অণু বেশি হয় না। CO₂-এর আণবিক ভরও বেশি (44)।',
        opt_chem_6_1_09_d: 'O₂-এর আণবিক ভর কম হলেও নেওয়া হয়েছে ঠিক 1 মোল, CO₂-ও 1 মোল।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 111,
      },
      proTipShortcut: 'আণবিক ভরের সমান গ্রাম মানেই 1 মোল।',
    },
    difficulty: 'HARD',
    boardSource: 'ঢাকা বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_10',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'CQ_CREATIVE',
    stem: 'রসায়ন পরীক্ষাগারে শিক্ষক দুটি টেস্টটিউব দেখালেন। টেস্টটিউব A-তে 18 g H₂O এবং টেস্টটিউব B-তে 18 g গ্লুকোজ (C₆H₁₂O₆) আছে। রবিন বলল, দুটিতেই ভর 18 g, তাই অণুর সংখ্যাও সমান।',
    options: null,
    explanation: {
      directAnswer: 'A-তে অণু 6.023 × 10²³টি এবং B-তে 6.023 × 10²²টি। ভর সমান হলেও আণবিক ভর আলাদা বলে অণু ও পরমাণু কোনোটির সংখ্যাই সমান নয়; রবিনের কথা ভুল।',
      coreConcept: 'সমান ভর মানে সমান মোল নয়; ভরকে আণবিক ভর দিয়ে ভাগ করে মোল বের করতে হয়।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 112,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '6.023 × 10²³টি কণা এবং “পদার্থের পরিমাণ”, দুটি কথাই থাকলে ১।' },
      kha: { mark: 2, criteria: 'সংখ্যাটি শুধু কণা গণনার সংখ্যা, পদার্থভেদে বদলায় না, এ কথা লিখলে ১; অন্তত দুই ধরনের কণার উদাহরণ দিলে আরও ১।' },
      ga: { mark: 3, criteria: 'দুটি যৌগের আণবিক ভর 18 ও 180 বের করলে ১; মোল সংখ্যা 1 ও 0.1 পেলে ১; অণুর সংখ্যা ঠিকভাবে লিখলে ১।' },
      gha: { mark: 4, criteria: 'অণুর সংখ্যার তুলনায় ১; দুই পাত্রে মোট পরমাণু হিসাবে ২; রবিনের দাবি ভুল, এ সিদ্ধান্ত কারণসহ লিখলে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'সৃজনশীল মডেল প্রশ্ন (বোর্ড মান)',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_11',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'CQ_CREATIVE',
    stem: 'একটি বায়ুশূন্য ফ্লাস্কে 4.4 g CO₂ গ্যাস নেওয়া হলো। অন্য একটি সিলিন্ডারে 3.01 × 10²³টি মিথেন (CH₄) অণু রাখা আছে।',
    options: null,
    explanation: {
      directAnswer: 'ফ্লাস্কে 0.1 মোল CO₂ আছে: 6.023 × 10²²টি C ও 1.205 × 10²³টি O পরমাণু। সিলিন্ডারে 0.5 মোল CH₄ আছে, তাই পরমাণুর সংখ্যা CH₄-এ বেশি, CO₂-এর প্রায় 8.3 গুণ।',
      coreConcept: 'ভর বা অণুর সংখ্যা থেকে মোল, তারপর একটি অণুতে পরমাণুর সংখ্যা দিয়ে গুণ।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১.২',
        pageNumber: 115,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '6.023 × 10²³ লিখলে ১।' },
      kha: { mark: 2, criteria: '1 মোল পানির ভর 18 g ও অণু 6.023 × 10²³টি লিখলে ১; ভাগ করে এককসহ 2.99 × 10⁻²³ g পেলে ১।' },
      ga: { mark: 3, criteria: 'CO₂-এর মোল সংখ্যা 0.1 পেলে ১; C পরমাণুর সংখ্যায় ১; O পরমাণুর সংখ্যায় ১।' },
      gha: { mark: 4, criteria: 'CH₄-এর মোল সংখ্যায় ১; দুটি গ্যাসের মোট পরমাণু হিসাবে ২; অনুপাতসহ সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'দিনাজপুর বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_1_12',
    topicId: 'top_ssc_chemistry_ch6_1',
    type: 'CQ_CREATIVE',
    stem: 'একজন রসায়নবিদ পরীক্ষাগারে 0.05 মোল NaCl এবং 0.02 মোল CaCl₂ পানিতে দ্রবীভূত করে একটি লবণের দ্রবণ তৈরি করলেন। দ্রবণে লবণ দুটি সম্পূর্ণ আয়নে ভেঙে থাকে।',
    options: null,
    explanation: {
      directAnswer: 'NaCl-এর ভর 2.925 g। দ্রবণে ক্যাটায়ন 4.216 × 10²²টি, অ্যানায়ন (Cl⁻) 5.421 × 10²²টি, মোট আয়ন 9.637 × 10²²টি; তবু দ্রবণটি আধান নিরপেক্ষ।',
      coreConcept: 'আয়নিক যৌগের মোল সংখ্যা থেকে প্রতিটি আয়নের মোল ও সংখ্যা নির্ণয়।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 111,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '58.5 g লিখলে ১।' },
      kha: { mark: 2, criteria: 'CaCl₂ থেকে ৩টি ও NaCl থেকে ২টি আয়ন হয়, এ কথা লিখলে ১; মোলের হিসাবে 3 মোল ও 2 মোল তুলনা করলে ১।' },
      ga: { mark: 3, criteria: 'NaCl-এর আণবিক ভর 58.5 বের করলে ১; সূত্রে মান বসালে ১; এককসহ 2.925 g পেলে ১।' },
      gha: { mark: 4, criteria: 'ক্যাটায়নের মোট সংখ্যায় ১; অ্যানায়নের মোট সংখ্যায় ১; মোট আয়নের সংখ্যায় ১; আধানের হিসাব মিলিয়ে সিদ্ধান্ত দিলে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'কুমিল্লা বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.2: আণবিক ভর ও মোলার ভর [top_ssc_chemistry_ch6_2]
  {
    id: 'q_chem_6_2_01',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'MCQ',
    stem: 'H₂SO₄-এর আণবিক ভর কত? (H = 1, S = 32, O = 16)',
    options: [
      { id: 'opt_chem_6_2_01_a', text: '97', isCorrect: false },
      { id: 'opt_chem_6_2_01_b', text: '98', isCorrect: true },
      { id: 'opt_chem_6_2_01_c', text: '82', isCorrect: false },
      { id: 'opt_chem_6_2_01_d', text: '106', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 98।',
      coreConcept: 'অণুর সব পরমাণুর পারমাণবিক ভর যোগ করলে আণবিক ভর পাওয়া যায়।',
      stepDerivation: '(1 × 2) + (32 × 1) + (16 × 4) = 2 + 32 + 64 = 98। আণবিক ভরের একক নেই; 1 মোল H₂SO₄-এর ভর 98 g।',
      distractorAnalysis: {
        opt_chem_6_2_01_a: 'H পরমাণু ২টির বদলে ১টি ধরলে 97 হয়।',
        opt_chem_6_2_01_c: 'O পরমাণু ৪টির বদলে ৩টি ধরলে 82 হয়; সেটি H₂SO₃-এর ভর।',
        opt_chem_6_2_01_d: 'এটি Na₂CO₃-এর আণবিক ভর।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২',
        pageNumber: 120,
      },
      proTipShortcut: 'SO₄ অংশের ভর 96, এটি মনে রাখলে সালফেট যৌগের হিসাব দ্রুত হয়।',
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_02',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'MCQ',
    stem: 'তুঁতের (CuSO₄·5H₂O) আণবিক ভর কত? (Cu = 63.5, S = 32, O = 16, H = 1)',
    options: [
      { id: 'opt_chem_6_2_02_a', text: '159.5', isCorrect: false },
      { id: 'opt_chem_6_2_02_b', text: '249.5', isCorrect: true },
      { id: 'opt_chem_6_2_02_c', text: '177.5', isCorrect: false },
      { id: 'opt_chem_6_2_02_d', text: '241.5', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 249.5।',
      coreConcept: 'ডট চিহ্নের পরের 5H₂O মানে 5 অণু পানি; এর ভর যোগ করতে হয়।',
      stepDerivation: `1. CuSO₄ = 63.5 + 32 + 16 × 4 = 159.5

2. 5H₂O = 5 × 18 = 90

3. মোট = 159.5 + 90 = 249.5`,
      distractorAnalysis: {
        opt_chem_6_2_02_a: 'এটি শুধু CuSO₄-এর ভর; কেলাস পানি বাদ গেছে।',
        opt_chem_6_2_02_c: 'এখানে 5 অণুর বদলে 1 অণু পানি যোগ করা হয়েছে (159.5 + 18)।',
        opt_chem_6_2_02_d: '5 দিয়ে শুধু O-কে গুণ করা হয়েছে, H-কে নয় (159.5 + 2 + 80)।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 112,
      },
      proTipShortcut: 'তুঁতে = 159.5 + 90 = 249.5',
    },
    difficulty: 'MEDIUM',
    boardSource: 'চট্টগ্রাম বোর্ড ২০১৯',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_03',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'MCQ',
    stem: 'নিচের কোন যৌগের আণবিক ভর 106? (H = 1, C = 12, O = 16, Na = 23, K = 39, Ca = 40)',
    options: [
      { id: 'opt_chem_6_2_03_a', text: 'NaHCO₃', isCorrect: false },
      { id: 'opt_chem_6_2_03_b', text: 'Na₂CO₃', isCorrect: true },
      { id: 'opt_chem_6_2_03_c', text: 'CaCO₃', isCorrect: false },
      { id: 'opt_chem_6_2_03_d', text: 'K₂CO₃', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: Na₂CO₃।',
      coreConcept: 'সংকেত থেকে প্রতিটি মৌলের পরমাণু সংখ্যা গুনে পারমাণবিক ভর দিয়ে গুণ করে যোগ করতে হয়।',
      stepDerivation: 'Na₂CO₃ = 23 × 2 + 12 + 16 × 3 = 46 + 12 + 48 = 106',
      distractorAnalysis: {
        opt_chem_6_2_03_a: 'NaHCO₃ = 23 + 1 + 12 + 48 = 84',
        opt_chem_6_2_03_c: 'CaCO₃ = 40 + 12 + 48 = 100',
        opt_chem_6_2_03_d: 'K₂CO₃ = 39 × 2 + 12 + 48 = 138',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১.৩',
        pageNumber: 117,
      },
      proTipShortcut: 'দ্রবণ তৈরির অঙ্কে Na₂CO₃ = 106 বারবার লাগে।',
    },
    difficulty: 'EASY',
    boardSource: 'যশোর বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_04',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'MCQ',
    stem: 'একটি গ্লুকোজ (C₆H₁₂O₆) অণুর ভর কত গ্রাম?',
    options: [
      { id: 'opt_chem_6_2_04_a', text: '180', isCorrect: false },
      { id: 'opt_chem_6_2_04_b', text: '2.99 × 10⁻²²', isCorrect: true },
      { id: 'opt_chem_6_2_04_c', text: '1.08 × 10²⁶', isCorrect: false },
      { id: 'opt_chem_6_2_04_d', text: '5.56 × 10⁻³', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 2.99 × 10⁻²²।',
      coreConcept: 'একটি অণুর ভর = 1 মোলের ভর ÷ 6.023 × 10²³',
      stepDerivation: `1. আণবিক ভর = 12 × 6 + 1 × 12 + 16 × 6 = 180

2. ১টি অণুর ভর = $\\frac{180}{6.023 \\times 10^{23}}$ g = 2.99 × 10⁻²² g`,
      distractorAnalysis: {
        opt_chem_6_2_04_a: 'এটি 1 মোল গ্লুকোজের ভর।',
        opt_chem_6_2_04_c: '180-কে 6.023 × 10²³ দিয়ে ভাগ না করে গুণ করলে এটি আসে।',
        opt_chem_6_2_04_d: 'এটি 1 ÷ 180, অর্থাৎ 1 g গ্লুকোজের মোল সংখ্যা।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 112,
      },
      proTipShortcut: 'পানির একটি অণুর ভর 2.99 × 10⁻²³ g। গ্লুকোজের আণবিক ভর তার 10 গুণ, তাই ভরও 10 গুণ।',
    },
    difficulty: 'HARD',
    boardSource: 'বরিশাল বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_05',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'MCQ',
    stem: 'Al₂(SO₄)₃-এর আণবিক ভর কত? (Al = 27, S = 32, O = 16)',
    options: [
      { id: 'opt_chem_6_2_05_a', text: '150', isCorrect: false },
      { id: 'opt_chem_6_2_05_b', text: '342', isCorrect: true },
      { id: 'opt_chem_6_2_05_c', text: '278', isCorrect: false },
      { id: 'opt_chem_6_2_05_d', text: '315', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 342।',
      coreConcept: 'বন্ধনীর বাইরের সংখ্যা ভেতরের সব পরমাণুকে গুণ করে।',
      stepDerivation: `1. ২টি Al = 27 × 2 = 54

2. ৩টি SO₄ = 3 × (32 + 64) = 288

3. মোট = 54 + 288 = 342`,
      distractorAnalysis: {
        opt_chem_6_2_05_a: 'বন্ধনীর বাইরের 3 দিয়ে গুণ না করলে 54 + 96 = 150 হয়।',
        opt_chem_6_2_05_c: '3 দিয়ে শুধু O-কে গুণ করলে 54 + 32 + 192 = 278 হয়; S-ও ৩টি।',
        opt_chem_6_2_05_d: 'Al পরমাণু ২টির বদলে ১টি ধরলে 27 + 288 = 315 হয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২',
        pageNumber: 121,
      },
      proTipShortcut: 'এই যৌগে O পরমাণু 4 × 3 = 12টি।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'রাজশাহী বোর্ড ২০১৯',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_06',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'MCQ',
    stem: '0.25 মোল CaCO₃-এর ভর কত গ্রাম? (Ca = 40, C = 12, O = 16)',
    options: [
      { id: 'opt_chem_6_2_06_a', text: '100', isCorrect: false },
      { id: 'opt_chem_6_2_06_b', text: '50', isCorrect: false },
      { id: 'opt_chem_6_2_06_c', text: '25', isCorrect: true },
      { id: 'opt_chem_6_2_06_d', text: '400', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 25।',
      coreConcept: '$n = \\frac{w}{M}$ থেকে w = n × M',
      stepDerivation: `1. M = 40 + 12 + 16 × 3 = 100

2. w = 0.25 × 100 = 25 g`,
      distractorAnalysis: {
        opt_chem_6_2_06_a: 'এটি 1 মোল CaCO₃-এর ভর।',
        opt_chem_6_2_06_b: 'এটি 0.5 মোল CaCO₃-এর ভর।',
        opt_chem_6_2_06_d: '100-কে 0.25 দিয়ে গুণ না করে ভাগ করলে 400 আসে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১.১',
        pageNumber: 113,
      },
      proTipShortcut: '0.25 মানে চার ভাগের এক ভাগ; 100-এর চার ভাগের এক ভাগ 25।',
    },
    difficulty: 'EASY',
    boardSource: 'দিনাজপুর বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_07',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'MCQ',
    stem: 'কোন মৌলের 1 মোল পরমাণুর ভর 32 g?',
    options: [
      { id: 'opt_chem_6_2_07_a', text: 'অক্সিজেন', isCorrect: false },
      { id: 'opt_chem_6_2_07_b', text: 'সালফার', isCorrect: true },
      { id: 'opt_chem_6_2_07_c', text: 'ফসফরাস', isCorrect: false },
      { id: 'opt_chem_6_2_07_d', text: 'ক্লোরিন', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সালফার।',
      coreConcept: 'পারমাণবিক ভরকে গ্রামে প্রকাশ করলে 1 মোল পরমাণুর ভর পাওয়া যায়।',
      stepDerivation: 'সালফারের (S) পারমাণবিক ভর 32। তাই 1 মোল S পরমাণুর ভর 32 g।',
      distractorAnalysis: {
        opt_chem_6_2_07_a: 'O-এর পারমাণবিক ভর 16, তাই 1 মোল O পরমাণুর ভর 16 g। 32 g হলো 1 মোল O₂ অণুর ভর।',
        opt_chem_6_2_07_c: 'P-এর পারমাণবিক ভর 31, তাই 1 মোল পরমাণুর ভর 31 g।',
        opt_chem_6_2_07_d: 'Cl-এর পারমাণবিক ভর 35.5, তাই 1 মোল পরমাণুর ভর 35.5 g।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 111,
      },
      proTipShortcut: 'প্রশ্নে “পরমাণু” না “অণু” লেখা, সেটি আগে দেখো।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'সিলেট বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_08',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'MCQ',
    stem: '1 মোল নাইট্রিক এসিডের (HNO₃) ভর কত? (H = 1, N = 14, O = 16)',
    options: [
      { id: 'opt_chem_6_2_08_a', text: '63 g', isCorrect: true },
      { id: 'opt_chem_6_2_08_b', text: '47 g', isCorrect: false },
      { id: 'opt_chem_6_2_08_c', text: '31 g', isCorrect: false },
      { id: 'opt_chem_6_2_08_d', text: '79 g', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 63 g।',
      coreConcept: 'আণবিক ভরকে গ্রামে প্রকাশ করলে 1 মোলের ভর পাওয়া যায়।',
      stepDerivation: 'HNO₃-এর আণবিক ভর = 1 + 14 + 16 × 3 = 63। তাই 1 মোল HNO₃ = 63 g।',
      distractorAnalysis: {
        opt_chem_6_2_08_b: 'O পরমাণু ৩টির বদলে ২টি ধরলে 47 হয়; সেটি HNO₂-এর ভর।',
        opt_chem_6_2_08_c: 'O পরমাণু ১টি ধরলে 1 + 14 + 16 = 31 হয়।',
        opt_chem_6_2_08_d: 'O পরমাণু ৪টি ধরলে 1 + 14 + 64 = 79 হয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১',
        pageNumber: 111,
      },
      proTipShortcut: 'আণবিক ভর 63 (একক নেই), 1 মোলের ভর 63 g।',
    },
    difficulty: 'EASY',
    boardSource: 'কুমিল্লা বোর্ড ২০১৯',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_09',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'MCQ',
    stem: 'সমান ভরের কোন গ্যাসে অণুর সংখ্যা সবচেয়ে বেশি?',
    options: [
      { id: 'opt_chem_6_2_09_a', text: 'H₂', isCorrect: true },
      { id: 'opt_chem_6_2_09_b', text: 'CH₄', isCorrect: false },
      { id: 'opt_chem_6_2_09_c', text: 'O₂', isCorrect: false },
      { id: 'opt_chem_6_2_09_d', text: 'CO₂', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: H₂।',
      coreConcept: '$n = \\frac{w}{M}$; ভর সমান হলে যার আণবিক ভর যত কম, তার মোল তত বেশি।',
      stepDerivation: `প্রতিটি গ্যাস 88 g করে নিলে:

- H₂: 88 ÷ 2 = 44 মোল
- CH₄: 88 ÷ 16 = 5.5 মোল
- O₂: 88 ÷ 32 = 2.75 মোল
- CO₂: 88 ÷ 44 = 2 মোল

তাই H₂-এ অণুর সংখ্যা সবচেয়ে বেশি।`,
      distractorAnalysis: {
        opt_chem_6_2_09_b: 'CH₄-এর আণবিক ভর 16, অর্থাৎ H₂-এর 8 গুণ। তাই সমান ভরে অণু 8 ভাগের 1 ভাগ।',
        opt_chem_6_2_09_c: 'O₂-এর আণবিক ভর 32, তাই অণু H₂-এর 16 ভাগের 1 ভাগ।',
        opt_chem_6_2_09_d: 'CO₂-এর আণবিক ভর 44, চারটির মধ্যে সবচেয়ে বেশি; তাই অণু সবচেয়ে কম।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.১.১',
        pageNumber: 113,
      },
      proTipShortcut: 'সমান ভরে হালকা অণুর গ্যাসেই অণু বেশি।',
    },
    difficulty: 'HARD',
    boardSource: 'ঢাকা বোর্ড ২০২২',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_10',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'CQ_CREATIVE',
    stem: 'শিক্ষক তিনটি পাত্রে তিনটি যৌগ রাখলেন: ১ম পাত্রে 49 g H₂SO₄, ২য় পাত্রে 24.95 g তুঁতে (CuSO₄·5H₂O) এবং ৩য় পাত্রে 53 g Na₂CO₃।',
    options: null,
    explanation: {
      directAnswer: '২য় পাত্রে 0.1 মোল তুঁতে আছে, যার 9 g কেলাস পানি। ১ম ও ৩য় পাত্রে মোল সমান (0.5), কিন্তু পরমাণু সমান নয়: 2.108 × 10²⁴ ও 1.807 × 10²⁴টি।',
      coreConcept: 'আণবিক ভর থেকে মোল, কেলাস পানির ভর ও মোট পরমাণুর সংখ্যা নির্ণয়।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · পরীক্ষণ',
        pageNumber: 138,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '1 মোল পদার্থের ভর এবং একক (g বা g/mol) থাকলে ১।' },
      kha: { mark: 2, criteria: 'তাপে 5 অণু কেলাস পানি বের হয়ে যাওয়ার কথা লিখলে ১; সমতাযুক্ত সমীকরণ ও বর্ণ পরিবর্তন লিখলে ১।' },
      ga: { mark: 3, criteria: 'তুঁতের আণবিক ভর 249.5 পেলে ১; মোল সংখ্যা বা অনুপাত ঠিক বসালে ১; পানির ভর 9 g পেলে ১।' },
      gha: { mark: 4, criteria: 'দুই পাত্রের মোল সংখ্যা 0.5 করে পেলে ১; একটি অণুতে পরমাণু 7 ও 6 গুনলে ১; মোট পরমাণুর সংখ্যায় ১; তুলনা ও সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'চট্টগ্রাম বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_11',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'CQ_CREATIVE',
    stem: 'একটি অজ্ঞাত গ্যাসীয় হাইড্রোকার্বনে কার্বন ও হাইড্রোজেন পরমাণুর সংখ্যার অনুপাত 1 : 2। যৌগটির একটি অণুর ভর 4.65 × 10⁻²³ g।',
    options: null,
    explanation: {
      directAnswer: 'যৌগটির আণবিক ভর 28, স্থূল সংকেত CH₂ এবং আণবিক সংকেত C₂H₄ (ইথিন)। এর স্থূল ও আণবিক সংকেত আলাদা।',
      coreConcept: 'একটি অণুর ভর থেকে আণবিক ভর এবং স্থূল সংকেত থেকে আণবিক সংকেত নির্ণয়।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২.২',
        pageNumber: 124,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '“অণুর সব পরমাণুর পারমাণবিক ভরের যোগফল” লিখলে ১।' },
      kha: { mark: 2, criteria: 'আপেক্ষিক ভর দুটি ভরের অনুপাত, এ কথা লিখলে ১; একই এককের দুটি রাশি ভাগ হলে একক কাটা যায়, উদাহরণসহ লিখলে ১।' },
      ga: { mark: 3, criteria: '1 মোলে অণুর সংখ্যা লিখলে ১; গুণ করে 28 g পেলে ১; আণবিক ভর 28 (একক ছাড়া) লিখলে ১।' },
      gha: { mark: 4, criteria: 'স্থূল সংকেত CH₂ ও ভর 14 লিখলে ১; n = 2 পেলে ১; আণবিক সংকেত C₂H₄ ও যাচাইয়ে ১; যৌগের পরিচয় বা দুই সংকেতের পার্থক্যে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'যশোর বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_2_12',
    topicId: 'top_ssc_chemistry_ch6_2',
    type: 'CQ_CREATIVE',
    stem: 'শিক্ষক বোর্ডে দুটি সংকেত লিখলেন: (P) FeSO₄·7H₂O (গ্রিন ভিট্রিয়ল) এবং (Q) Al₂(SO₄)₃। পারমাণবিক ভর: Fe = 56, Al = 27, S = 32, O = 16, H = 1।',
    options: null,
    explanation: {
      directAnswer: 'P-এর আণবিক ভর 278 ও Q-এর 342। 100 g নমুনায় সালফার আছে P-তে 11.51 g ও Q-তে 28.07 g, তাই Q-তে সালফার বেশি।',
      coreConcept: 'কেলাস পানি ও বন্ধনীযুক্ত সংকেতের আণবিক ভর এবং মৌলের শতকরা সংযুতি নির্ণয়।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২',
        pageNumber: 121,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'কেলাসের সাথে যুক্ত নির্দিষ্ট সংখ্যক পানির অণু, এ কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'অনার্দ্র CuSO₄ বাতাস থেকে পানি শোষণ করে, এ কথায় ১; এতে মাপা ভর বেশি ও ফল ভুল হয়, এ কথায় ১।' },
      ga: { mark: 3, criteria: 'P-এর আণবিক ভর 278 ধাপসহ পেলে ১.৫; Q-এর আণবিক ভর 342 ধাপসহ পেলে ১.৫।' },
      gha: { mark: 4, criteria: 'শতকরা সংযুতির সূত্রে ১; P-এর জন্য 11.51 পেলে ১; Q-এর জন্য 28.07 পেলে ১; কারণসহ সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'রাজশাহী বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
