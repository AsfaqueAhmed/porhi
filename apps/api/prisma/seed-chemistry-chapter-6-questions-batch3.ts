import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chemistry-chapter-6-questions';

const BOOK = 'রসায়ন (নবম-দশম শ্রেণি, NCTB 2026)';

export const chemistryChapter6QuestionsBatch3: QuestionData[] = [
  // Topic 6.5: শতকরা সংযুতি, স্থূল ও আণবিক সংকেত [top_ssc_chemistry_ch6_5]
  {
    id: 'q_chem_6_5_01',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'MCQ',
    stem: 'পানিতে (H₂O) হাইড্রোজেনের শতকরা সংযুতি কত? (H = 1, O = 16)',
    options: [
      { id: 'opt_chem_6_5_01_a', text: '5.56%', isCorrect: false },
      { id: 'opt_chem_6_5_01_b', text: '11.11%', isCorrect: true },
      { id: 'opt_chem_6_5_01_c', text: '88.89%', isCorrect: false },
      { id: 'opt_chem_6_5_01_d', text: '12.50%', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 11.11%।',
      coreConcept: 'শতকরা সংযুতি $= \\frac{\\text{পারমাণবিক ভর} \\times \\text{পরমাণুর সংখ্যা} \\times 100}{\\text{আণবিক ভর}}\\%$',
      stepDerivation: `1. H₂O-এর আণবিক ভর = 2 + 16 = 18

2. H-এর শতকরা সংযুতি $= \\frac{1 \\times 2 \\times 100}{18}\\% = 11.11\\%$`,
      distractorAnalysis: {
        opt_chem_6_5_01_a: 'H পরমাণু ২টির বদলে ১টি ধরলে 1 ÷ 18 × 100 = 5.56% আসে।',
        opt_chem_6_5_01_c: 'এটি অক্সিজেনের শতকরা সংযুতি (16 ÷ 18 × 100)।',
        opt_chem_6_5_01_d: 'আণবিক ভর 18-এর বদলে O-এর ভর 16 দিয়ে ভাগ করলে 12.50% আসে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২',
        pageNumber: 120,
      },
      proTipShortcut: 'H ও O মিলে 100% হয়: 11.11 + 88.89 = 100।',
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড ২০১৯',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_02',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'MCQ',
    stem: 'গ্লুকোজের (C₆H₁₂O₆) স্থূল সংকেত কোনটি?',
    options: [
      { id: 'opt_chem_6_5_02_a', text: 'CHO', isCorrect: false },
      { id: 'opt_chem_6_5_02_b', text: 'CH₂O', isCorrect: true },
      { id: 'opt_chem_6_5_02_c', text: 'C₆H₁₂O₆', isCorrect: false },
      { id: 'opt_chem_6_5_02_d', text: 'C₂H₄O₂', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: CH₂O।',
      coreConcept: 'অণুতে বিদ্যমান পরমাণুগুলোর সরলতম অনুপাত যে সংকেত প্রকাশ করে, তা-ই স্থূল সংকেত।',
      stepDerivation: 'C : H : O = 6 : 12 : 6। প্রতিটিকে 6 দিয়ে ভাগ করলে 1 : 2 : 1। তাই স্থূল সংকেত CH₂O।',
      distractorAnalysis: {
        opt_chem_6_5_02_a: 'H পরমাণু C ও O-এর দ্বিগুণ (১২টি), তাই অনুপাত 1:1:1 নয়।',
        opt_chem_6_5_02_c: 'এটি আণবিক সংকেত; 6 দিয়ে আরও সরল করা যায়।',
        opt_chem_6_5_02_d: 'এখানে সব সংখ্যাকে 2 দিয়ে আরও ভাগ করা যায়, তাই এটি সরলতম নয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২.২',
        pageNumber: 125,
      },
      proTipShortcut: 'সব সংখ্যার গ.সা.গু. দিয়ে ভাগ করো।',
    },
    difficulty: 'EASY',
    boardSource: 'রাজশাহী বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_03',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'MCQ',
    stem: 'একটি যৌগের স্থূল সংকেত CH₂ এবং আণবিক ভর 56। যৌগটির আণবিক সংকেত কোনটি?',
    options: [
      { id: 'opt_chem_6_5_03_a', text: 'C₂H₄', isCorrect: false },
      { id: 'opt_chem_6_5_03_b', text: 'C₃H₆', isCorrect: false },
      { id: 'opt_chem_6_5_03_c', text: 'C₄H₈', isCorrect: true },
      { id: 'opt_chem_6_5_03_d', text: 'C₅H₁₀', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: C₄H₈।',
      coreConcept: 'আণবিক সংকেত = (স্থূল সংকেত)ₙ, যেখানে $n = \\frac{\\text{আণবিক ভর}}{\\text{স্থূল সংকেতের ভর}}$',
      stepDerivation: `1. CH₂-এর ভর = 12 + 2 = 14

2. $n = \\frac{56}{14} = 4$

3. আণবিক সংকেত = (CH₂)₄ = C₄H₈`,
      distractorAnalysis: {
        opt_chem_6_5_03_a: 'C₂H₄-এর আণবিক ভর 28 (n = 2)।',
        opt_chem_6_5_03_b: 'C₃H₆-এর আণবিক ভর 42 (n = 3)।',
        opt_chem_6_5_03_d: 'C₅H₁₀-এর আণবিক ভর 70 (n = 5)।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২.২',
        pageNumber: 124,
      },
      proTipShortcut: 'উত্তর যাচাই করো: 12 × 4 + 8 = 56।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'কুমিল্লা বোর্ড ২০১৯',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_04',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'MCQ',
    stem: '3 g কার্বন ও 8 g অক্সিজেন যুক্ত হয়ে একটি যৌগ তৈরি করল। যৌগটির স্থূল সংকেত কোনটি?',
    options: [
      { id: 'opt_chem_6_5_04_a', text: 'CO', isCorrect: false },
      { id: 'opt_chem_6_5_04_b', text: 'C₃O₈', isCorrect: false },
      { id: 'opt_chem_6_5_04_c', text: 'CO₂', isCorrect: true },
      { id: 'opt_chem_6_5_04_d', text: 'C₂O', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: CO₂।',
      coreConcept: 'ভরকে পারমাণবিক ভর দিয়ে ভাগ করলে পরমাণুর মোল অনুপাত পাওয়া যায়।',
      stepDerivation: `1. C: 3 ÷ 12 = 0.25 মোল

2. O: 8 ÷ 16 = 0.5 মোল

3. ক্ষুদ্রতম সংখ্যা 0.25 দিয়ে ভাগ করলে C : O = 1 : 2

4. স্থূল সংকেত CO₂`,
      distractorAnalysis: {
        opt_chem_6_5_04_a: 'CO হলে 3 g কার্বনের সাথে 4 g অক্সিজেন যুক্ত হতো।',
        opt_chem_6_5_04_b: 'ভরের অনুপাত সরাসরি বসানো হয়েছে; আগে পারমাণবিক ভর দিয়ে ভাগ করতে হবে।',
        opt_chem_6_5_04_d: 'অনুপাত উল্টে গেছে। অক্সিজেন পরমাণু কার্বনের দ্বিগুণ, অর্ধেক নয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২.১',
        pageNumber: 123,
      },
      proTipShortcut: 'শতকরা সংযুতির বদলে ভর দেওয়া থাকলেও নিয়ম একই।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_05',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'MCQ',
    stem: 'কোন জোড়ার যৌগ দুটির স্থূল সংকেত একই?',
    options: [
      { id: 'opt_chem_6_5_05_a', text: 'CH₄ ও C₂H₆', isCorrect: false },
      { id: 'opt_chem_6_5_05_b', text: 'C₆H₆ ও C₂H₂', isCorrect: true },
      { id: 'opt_chem_6_5_05_c', text: 'H₂O ও H₂O₂', isCorrect: false },
      { id: 'opt_chem_6_5_05_d', text: 'CO ও CO₂', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: C₆H₆ ও C₂H₂।',
      coreConcept: 'পরমাণুর সরলতম অনুপাত এক হলে স্থূল সংকেতও এক হয়।',
      stepDerivation: 'C₆H₆ (বেনজিন): 6 : 6 = 1 : 1, স্থূল সংকেত CH। C₂H₂ (ইথাইন): 2 : 2 = 1 : 1, স্থূল সংকেত CH।',
      distractorAnalysis: {
        opt_chem_6_5_05_a: 'CH₄-এর স্থূল সংকেত CH₄ (1:4), C₂H₆-এর CH₃ (1:3)।',
        opt_chem_6_5_05_c: 'H₂O-এর স্থূল সংকেত H₂O, কিন্তু H₂O₂-এর HO।',
        opt_chem_6_5_05_d: 'CO-তে অনুপাত 1:1 আর CO₂-তে 1:2।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২.২',
        pageNumber: 125,
      },
      proTipShortcut: 'স্থূল সংকেত এক হলেও যৌগ আলাদা হতে পারে; পার্থক্য ধরা পড়ে আণবিক ভরে (78 ও 26)।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'দিনাজপুর বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_06',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'MCQ',
    stem: 'H₂SO₄-এ অক্সিজেনের শতকরা সংযুতি কত? (H = 1, S = 32, O = 16)',
    options: [
      { id: 'opt_chem_6_5_06_a', text: '32.65%', isCorrect: false },
      { id: 'opt_chem_6_5_06_b', text: '2.04%', isCorrect: false },
      { id: 'opt_chem_6_5_06_c', text: '65.31%', isCorrect: true },
      { id: 'opt_chem_6_5_06_d', text: '16.33%', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 65.31%।',
      coreConcept: 'যৌগে থাকা মৌলটির মোট ভরকে আণবিক ভর দিয়ে ভাগ করে 100 দিয়ে গুণ করতে হয়।',
      stepDerivation: `1. আণবিক ভর = 2 + 32 + 64 = 98

2. O-এর শতকরা সংযুতি $= \\frac{16 \\times 4 \\times 100}{98}\\% = 65.31\\%$`,
      distractorAnalysis: {
        opt_chem_6_5_06_a: 'এটি সালফারের শতকরা সংযুতি (32 ÷ 98 × 100)।',
        opt_chem_6_5_06_b: 'এটি হাইড্রোজেনের শতকরা সংযুতি (2 ÷ 98 × 100)।',
        opt_chem_6_5_06_d: 'O পরমাণু ৪টির বদলে ১টি ধরলে 16 ÷ 98 × 100 = 16.33% আসে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২',
        pageNumber: 121,
      },
      proTipShortcut: 'যাচাই: 2.04 + 32.65 + 65.31 = 100।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'যশোর বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_07',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'MCQ',
    stem: 'একটি যৌগে H = 11.11% ও O = 88.89%। যৌগটির স্থূল সংকেত কোনটি?',
    options: [
      { id: 'opt_chem_6_5_07_a', text: 'HO', isCorrect: false },
      { id: 'opt_chem_6_5_07_b', text: 'H₂O', isCorrect: true },
      { id: 'opt_chem_6_5_07_c', text: 'H₂O₂', isCorrect: false },
      { id: 'opt_chem_6_5_07_d', text: 'HO₂', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: H₂O।',
      coreConcept: 'শতকরা সংযুতিকে পারমাণবিক ভর দিয়ে, তারপর ক্ষুদ্রতম ভাগফল দিয়ে ভাগ করতে হয়।',
      stepDerivation: `1. H: 11.11 ÷ 1 = 11.11

2. O: 88.89 ÷ 16 = 5.56

3. 5.56 দিয়ে ভাগ করলে H : O = 2 : 1

4. স্থূল সংকেত H₂O`,
      distractorAnalysis: {
        opt_chem_6_5_07_a: 'HO-তে H থাকে 1 ÷ 17 × 100 = 5.88%।',
        opt_chem_6_5_07_c: 'H₂O₂ সরলতম অনুপাত নয়; এর স্থূল সংকেত HO এবং H থাকে 5.88%।',
        opt_chem_6_5_07_d: 'HO₂-তে H থাকে 1 ÷ 33 × 100 = 3.03%।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২.১',
        pageNumber: 123,
      },
      proTipShortcut: 'H-এর শতকরা কম হলেও পরমাণু বেশি হতে পারে, কারণ H খুব হালকা।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'সিলেট বোর্ড ২০১৯',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_08',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'MCQ',
    stem: 'আণবিক সংকেত = (স্থূল সংকেত)ₙ হলে কখন দুটি সংকেত একই হয়?',
    options: [
      { id: 'opt_chem_6_5_08_a', text: 'n = 0 হলে', isCorrect: false },
      { id: 'opt_chem_6_5_08_b', text: 'n = 1 হলে', isCorrect: true },
      { id: 'opt_chem_6_5_08_c', text: 'n = 2 হলে', isCorrect: false },
      { id: 'opt_chem_6_5_08_d', text: 'n-এর যেকোনো মানে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: n = 1 হলে।',
      coreConcept: 'স্থূল সংকেতের ভর ও আণবিক ভর সমান হলে n = 1 হয়।',
      stepDerivation: 'H₂O-এর স্থূল সংকেতের ভর 18, আণবিক ভরও 18। তাই n = 18 ÷ 18 = 1 এবং দুটি সংকেতই H₂O। H₂SO₄-এর বেলায়ও তা-ই।',
      distractorAnalysis: {
        opt_chem_6_5_08_a: 'n = 0 হলে কোনো পরমাণুই থাকে না; এমন যৌগ সম্ভব নয়।',
        opt_chem_6_5_08_c: 'n = 2 হলে আণবিক সংকেতে পরমাণু দ্বিগুণ হয়; যেমন HO থেকে H₂O₂।',
        opt_chem_6_5_08_d: 'n = 6 হলে CH থেকে C₆H₆ হয়; সংকেত দুটি আলাদা।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২.২',
        pageNumber: 124,
      },
      proTipShortcut: 'সংকেতের সংখ্যাগুলোকে আর ভাগ করা না গেলে n = 1।',
    },
    difficulty: 'EASY',
    boardSource: 'বরিশাল বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_09',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'MCQ',
    stem: 'একটি যৌগে C = 92.31% ও H = 7.69%। যৌগটির আণবিক ভর 78 হলে আণবিক সংকেত কোনটি?',
    options: [
      { id: 'opt_chem_6_5_09_a', text: 'C₂H₂', isCorrect: false },
      { id: 'opt_chem_6_5_09_b', text: 'C₆H₆', isCorrect: true },
      { id: 'opt_chem_6_5_09_c', text: 'C₄H₄', isCorrect: false },
      { id: 'opt_chem_6_5_09_d', text: 'CH', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: C₆H₆।',
      coreConcept: 'আগে স্থূল সংকেত, তারপর আণবিক ভর ÷ স্থূল সংকেতের ভর = n।',
      stepDerivation: `1. C: 92.31 ÷ 12 = 7.69; H: 7.69 ÷ 1 = 7.69

2. C : H = 1 : 1, স্থূল সংকেত CH, ভর 13

3. $n = \\frac{78}{13} = 6$

4. আণবিক সংকেত C₆H₆ (বেনজিন)`,
      distractorAnalysis: {
        opt_chem_6_5_09_a: 'C₂H₂-এর আণবিক ভর 26 (n = 2)।',
        opt_chem_6_5_09_c: 'C₄H₄-এর আণবিক ভর 52 (n = 4)।',
        opt_chem_6_5_09_d: 'CH শুধু স্থূল সংকেত; এর ভর 13।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২.২',
        pageNumber: 124,
      },
      proTipShortcut: 'শতকরা সংযুতি একা শুধু স্থূল সংকেত দেয়; আণবিক সংকেতের জন্য আণবিক ভরও লাগে।',
    },
    difficulty: 'HARD',
    boardSource: 'ঢাকা বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_10',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'CQ_CREATIVE',
    stem: 'গবেষণাগারে একটি জৈব এসিড বিশ্লেষণ করে পাওয়া গেল: কার্বন 40.00%, হাইড্রোজেন 6.67% এবং বাকি অংশ অক্সিজেন। যৌগটির আণবিক ভর 60।',
    options: null,
    explanation: {
      directAnswer: 'অক্সিজেন 53.33%। স্থূল সংকেত CH₂O, এর ভর 30, তাই n = 2 এবং আণবিক সংকেত C₂H₄O₂ (ইথানয়িক এসিড)।',
      coreConcept: 'শতকরা সংযুতি থেকে স্থূল সংকেত এবং আণবিক ভর থেকে আণবিক সংকেত নির্ণয়।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২.২',
        pageNumber: 124,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'পরমাণুর সংখ্যার অনুপাত (সরলতম) প্রকাশের কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'H₂O-তে সংখ্যাগুলো আর ভাগ করা যায় না, এ কথায় ১; H₂O₂-কে 2 দিয়ে ভাগ করে HO হয়, এ কথায় ১।' },
      ga: { mark: 3, criteria: 'অক্সিজেন 53.33% বের করলে ১; পারমাণবিক ভর দিয়ে ভাগে ১; অনুপাত 1 : 2 : 1 থেকে CH₂O লিখলে ১।' },
      gha: { mark: 4, criteria: 'স্থূল সংকেতের ভর 30-এ ১; n = 2-এ ১; C₂H₄O₂ লিখে ভর যাচাইয়ে ১; শতকরা সংযুতি একা যথেষ্ট নয়, এ বিশ্লেষণে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'ঢাকা বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_11',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'CQ_CREATIVE',
    stem: 'একজন কৃষকের কাছে দুটি সার আছে: (১) ইউরিয়া, CO(NH₂)₂ এবং (২) অ্যামোনিয়াম নাইট্রেট, NH₄NO₃। তিনি জানতে চান, সমান ওজনের বস্তার কোনটি থেকে বেশি নাইট্রোজেন পাওয়া যাবে। (H = 1, C = 12, N = 14, O = 16)',
    options: null,
    explanation: {
      directAnswer: 'ইউরিয়াতে নাইট্রোজেন 46.67% এবং অ্যামোনিয়াম নাইট্রেটে 35%। তাই সমান ওজনে ইউরিয়া থেকে বেশি নাইট্রোজেন পাওয়া যায়।',
      coreConcept: 'আণবিক সংকেত থেকে মৌলের শতকরা সংযুতি নির্ণয় ও বাস্তব তুলনা।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২',
        pageNumber: 119,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '“যৌগের 100 গ্রামে মৌলের গ্রামে পরিমাণ” লিখলে ১।' },
      kha: { mark: 2, criteria: 'যৌগের ভর তার মৌলগুলোর ভরের যোগফল, এ কথায় ১; সূত্রে বা উদাহরণে যোগ করে 100 দেখালে ১।' },
      ga: { mark: 3, criteria: 'আণবিক ভর 60 পেলে ১; N পরমাণু ২টি ধরে সূত্রে বসালে ১; 46.67% পেলে ১।' },
      gha: { mark: 4, criteria: 'NH₄NO₃-এর আণবিক ভর 80-তে ১; নাইট্রোজেন 35%-এ ১; সমান ওজনের বস্তায় তুলনায় ১; কৃষকের জন্য স্পষ্ট পরামর্শে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'কুমিল্লা বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_5_12',
    topicId: 'top_ssc_chemistry_ch6_5',
    type: 'CQ_CREATIVE',
    stem: 'একটি হাইড্রোকার্বনে কার্বনের শতকরা সংযুতি 85.71% এবং বাকি অংশ হাইড্রোজেন। যৌগটির একটি অণুর ভর 7.0 × 10⁻²³ g।',
    options: null,
    explanation: {
      directAnswer: 'যৌগটির স্থূল সংকেত CH₂, আণবিক ভর 42 এবং আণবিক সংকেত C₃H₆।',
      coreConcept: 'শতকরা সংযুতি থেকে স্থূল সংকেত, একটি অণুর ভর থেকে আণবিক ভর এবং দুটি মিলিয়ে আণবিক সংকেত।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.২.২',
        pageNumber: 124,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'একটি অণুতে প্রতিটি মৌলের পরমাণুর প্রকৃত সংখ্যা, এ কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'স্থূল সংকেত শুধু অনুপাত দেখায়, এ কথায় ১; বেনজিন ও ইথাইন (বা অনুরূপ) উদাহরণে ১।' },
      ga: { mark: 3, criteria: 'H = 14.29% বের করলে ১; পারমাণবিক ভর দিয়ে ভাগে ১; অনুপাত 1 : 2 থেকে CH₂ লিখলে ১।' },
      gha: { mark: 4, criteria: 'একটি অণুর ভর থেকে আণবিক ভর 42 পেলে ১; CH₂-এর ভর 14 থেকে n = 3 পেলে ১; C₃H₆ লিখলে ১; সংযুতি বা ভর মিলিয়ে যাচাইয়ে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'যশোর বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.6: স্টয়কিওমিতি, লিমিটিং বিক্রিয়ক ও উৎপাদের শতকরা পরিমাণ [top_ssc_chemistry_ch6_6]
  {
    id: 'q_chem_6_6_01',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'MCQ',
    stem: 'রাসায়নিক বিক্রিয়ায় যে বিক্রিয়ক বিক্রিয়া করে আগে শেষ হয়ে যায় তাকে কী বলে?',
    options: [
      { id: 'opt_chem_6_6_01_a', text: 'প্রভাবক', isCorrect: false },
      { id: 'opt_chem_6_6_01_b', text: 'লিমিটিং বিক্রিয়ক', isCorrect: true },
      { id: 'opt_chem_6_6_01_c', text: 'উদ্বৃত্ত বিক্রিয়ক', isCorrect: false },
      { id: 'opt_chem_6_6_01_d', text: 'উৎপাদ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: লিমিটিং বিক্রিয়ক।',
      coreConcept: 'যে বিক্রিয়কের পরিমাণ স্টয়কিওমিতি অনুযায়ী কম থাকে, সেটিই লিমিটিং বিক্রিয়ক।',
      stepDerivation: 'লিমিটিং বিক্রিয়ক শেষ হলে বিক্রিয়া থেমে যায়। তাই কতটুকু উৎপাদ হবে এবং কোন বিক্রিয়ক কতটুকু থেকে যাবে, দুটিই লিমিটিং বিক্রিয়ক থেকে হিসাব করা হয়।',
      distractorAnalysis: {
        opt_chem_6_6_01_a: 'প্রভাবক বিক্রিয়ার গতি বদলায়, কিন্তু নিজে শেষ হয় না।',
        opt_chem_6_6_01_c: 'উদ্বৃত্ত বিক্রিয়ক বিক্রিয়ার পরও পাত্রে থেকে যায়।',
        opt_chem_6_6_01_d: 'উৎপাদ বিক্রিয়ার ফলে নতুন তৈরি হয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৪',
        pageNumber: 133,
      },
      proTipShortcut: 'আগে যে শেষ, সে-ই লিমিটিং।',
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড ২০১৯',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_02',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'MCQ',
    stem: '2H₂(g) + O₂(g) → 2H₂O(l) বিক্রিয়ায় 4 g H₂ ও 16 g O₂ নেওয়া হলো। লিমিটিং বিক্রিয়ক কোনটি?',
    options: [
      { id: 'opt_chem_6_6_02_a', text: 'H₂', isCorrect: false },
      { id: 'opt_chem_6_6_02_b', text: 'O₂', isCorrect: true },
      { id: 'opt_chem_6_6_02_c', text: 'H₂O', isCorrect: false },
      { id: 'opt_chem_6_6_02_d', text: 'H₂ ও O₂ উভয়ই', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: O₂।',
      coreConcept: 'সমীকরণ অনুযায়ী 4 g H₂-এর সাথে 32 g O₂ বিক্রিয়া করে।',
      stepDerivation: `1. 2H₂ = 2 × 2 = 4 g; O₂ = 32 g

2. 4 g H₂-এর জন্য লাগে 32 g O₂

3. দেওয়া আছে 16 g O₂, অর্থাৎ কম

4. তাই O₂ লিমিটিং বিক্রিয়ক`,
      distractorAnalysis: {
        opt_chem_6_6_02_a: 'H₂-এর মাত্র 2 g খরচ হয়, বাকি 2 g থেকে যায়।',
        opt_chem_6_6_02_c: 'H₂O উৎপাদ, বিক্রিয়ক নয়।',
        opt_chem_6_6_02_d: 'দুটি একসাথে শেষ হতে 4 g H₂-এর সাথে 32 g O₂ লাগত।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৪',
        pageNumber: 134,
      },
      proTipShortcut: 'কার ভর কম তা নয়, প্রয়োজনের তুলনায় কে কম সেটি দেখো। এখানে O₂-এর ভর বেশি হয়েও সেটিই লিমিটিং।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'রাজশাহী বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_03',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'MCQ',
    stem: 'উৎপাদের শতকরা পরিমাণ নির্ণয়ের সূত্র কোনটি?',
    options: [
      { id: 'opt_chem_6_6_03_a', text: '$\\frac{\\text{হিসাবকৃত উৎপাদ} \\times 100}{\\text{প্রকৃত উৎপাদ}}$', isCorrect: false },
      { id: 'opt_chem_6_6_03_b', text: '$\\frac{\\text{প্রকৃত উৎপাদ} \\times 100}{\\text{হিসাবকৃত উৎপাদ}}$', isCorrect: true },
      { id: 'opt_chem_6_6_03_c', text: '$\\frac{\\text{প্রকৃত উৎপাদ} \\times 100}{\\text{বিক্রিয়কের ভর}}$', isCorrect: false },
      { id: 'opt_chem_6_6_03_d', text: '$\\frac{\\text{প্রকৃত উৎপাদ} \\times \\text{হিসাবকৃত উৎপাদ}}{100}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $\\frac{\\text{প্রকৃত উৎপাদ} \\times 100}{\\text{হিসাবকৃত উৎপাদ}}$।',
      coreConcept: 'বিক্রিয়ায় যতটুকু উৎপাদ পাওয়ার কথা, তার শতকরা কত ভাগ পাওয়া গেল, তা-ই উৎপাদের শতকরা পরিমাণ।',
      stepDerivation: 'উদাহরণ: 2 g Mg থেকে হিসাবে MgO হওয়ার কথা 3.33 g, পাওয়া গেল 3.25 g। শতকরা পরিমাণ $= \\frac{3.25 \\times 100}{3.33} = 97.6$',
      distractorAnalysis: {
        opt_chem_6_6_03_a: 'লব ও হর উল্টে গেছে; এতে মান সাধারণত 100-এর বেশি আসবে।',
        opt_chem_6_6_03_c: 'হরে বিক্রিয়কের ভর নয়, সমীকরণ থেকে হিসাব করা উৎপাদের ভর বসবে।',
        opt_chem_6_6_03_d: 'শতকরা মানে তুলনা, তাই দুটি উৎপাদের গুণ নয়, ভাগ হবে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৫',
        pageNumber: 135,
      },
      proTipShortcut: 'হাতে পাওয়া ÷ হিসাবে পাওয়া × 100',
    },
    difficulty: 'EASY',
    boardSource: 'কুমিল্লা বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_04',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'MCQ',
    stem: '10 g CaCO₃ সম্পূর্ণ বিয়োজিত হলে কত গ্রাম CaO পাওয়া যাবে? (Ca = 40, C = 12, O = 16)',
    options: [
      { id: 'opt_chem_6_6_04_a', text: '10.0', isCorrect: false },
      { id: 'opt_chem_6_6_04_b', text: '5.6', isCorrect: true },
      { id: 'opt_chem_6_6_04_c', text: '4.4', isCorrect: false },
      { id: 'opt_chem_6_6_04_d', text: '17.86', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 5.6।',
      coreConcept: 'CaCO₃(s) → CaO(s) + CO₂(g)',
      stepDerivation: `1. 1 মোল CaCO₃ = 100 g; 1 মোল CaO = 40 + 16 = 56 g

2. 100 g CaCO₃ থেকে CaO হয় 56 g

3. 10 g থেকে হয় $\\frac{56 \\times 10}{100} = 5.6$ g`,
      distractorAnalysis: {
        opt_chem_6_6_04_a: 'বিয়োজনে CO₂ গ্যাস বেরিয়ে যায়, তাই কঠিন পদার্থের ভর 10 g থাকে না।',
        opt_chem_6_6_04_c: 'এটি উৎপন্ন CO₂-এর ভর।',
        opt_chem_6_6_04_d: 'অনুপাত উল্টে 10 × 100 ÷ 56 করলে এটি আসে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৫',
        pageNumber: 135,
      },
      proTipShortcut: 'যাচাই: 5.6 g CaO + 4.4 g CO₂ = 10 g।',
    },
    difficulty: 'EASY',
    boardSource: 'যশোর বোর্ড ২০১৯',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_05',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'MCQ',
    stem: 'সমীকরণ থেকে হিসাব করা উৎপাদ 20 g, কিন্তু পাওয়া গেল 16 g। উৎপাদের শতকরা পরিমাণ কত?',
    options: [
      { id: 'opt_chem_6_6_05_a', text: '20%', isCorrect: false },
      { id: 'opt_chem_6_6_05_b', text: '80%', isCorrect: true },
      { id: 'opt_chem_6_6_05_c', text: '125%', isCorrect: false },
      { id: 'opt_chem_6_6_05_d', text: '4%', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 80%।',
      coreConcept: 'উৎপাদের শতকরা পরিমাণ = প্রকৃত উৎপাদ × 100 ÷ হিসাবকৃত উৎপাদ',
      stepDerivation: '$\\frac{16 \\times 100}{20} = 80$, অর্থাৎ 80%',
      distractorAnalysis: {
        opt_chem_6_6_05_a: 'এটি যতটুকু কম পাওয়া গেছে তার শতকরা হার (4 ÷ 20 × 100)।',
        opt_chem_6_6_05_c: 'লব ও হর উল্টে 20 ÷ 16 × 100 করলে 125% আসে।',
        opt_chem_6_6_05_d: '4 হলো কম পাওয়া উৎপাদের ভর (g), শতকরা পরিমাণ নয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৫',
        pageNumber: 135,
      },
      proTipShortcut: 'হিসাবকৃত উৎপাদ সব সময় হরে।',
    },
    difficulty: 'EASY',
    boardSource: 'দিনাজপুর বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_06',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'MCQ',
    stem: 'N₂(g) + 3H₂(g) → 2NH₃(g) বিক্রিয়ায় 1 মোল N₂ ও 2 মোল H₂ মেশালে সর্বোচ্চ কত মোল NH₃ হবে?',
    options: [
      { id: 'opt_chem_6_6_06_a', text: '2.0', isCorrect: false },
      { id: 'opt_chem_6_6_06_b', text: '1.33', isCorrect: true },
      { id: 'opt_chem_6_6_06_c', text: '3.0', isCorrect: false },
      { id: 'opt_chem_6_6_06_d', text: '0.67', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 1.33।',
      coreConcept: 'উৎপাদের পরিমাণ লিমিটিং বিক্রিয়ক থেকে হিসাব করতে হয়।',
      stepDerivation: `1. 1 মোল N₂-এর জন্য লাগে 3 মোল H₂; আছে 2 মোল। তাই H₂ লিমিটিং।

2. 3 মোল H₂ থেকে হয় 2 মোল NH₃

3. 2 মোল H₂ থেকে হয় $\\frac{2 \\times 2}{3} = 1.33$ মোল NH₃`,
      distractorAnalysis: {
        opt_chem_6_6_06_a: '1 মোল N₂ পুরো বিক্রিয়া করলে 2 মোল NH₃ হতো, কিন্তু তার জন্য 3 মোল H₂ লাগত।',
        opt_chem_6_6_06_c: 'অনুপাত উল্টে 2 × 3 ÷ 2 করলে 3 আসে।',
        opt_chem_6_6_06_d: 'এটি বিক্রিয়া করা N₂-এর মোল সংখ্যা (2 ÷ 3), NH₃ এর দ্বিগুণ।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৩.২',
        pageNumber: 132,
      },
      proTipShortcut: 'আগে লিমিটিং বিক্রিয়ক ধরো, তারপর উৎপাদ।',
    },
    difficulty: 'HARD',
    boardSource: 'চট্টগ্রাম বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_07',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'MCQ',
    stem: 'পাঠ্যবই অনুযায়ী প্রকৃত উৎপাদ হিসাবকৃত উৎপাদের চেয়ে কম হয় কেন?',
    options: [
      { id: 'opt_chem_6_6_07_a', text: 'বিক্রিয়ায় কিছু পরমাণু ধ্বংস হয় বলে', isCorrect: false },
      { id: 'opt_chem_6_6_07_b', text: 'সমীকরণটি সমতাযুক্ত করা হয় বলে', isCorrect: false },
      { id: 'opt_chem_6_6_07_c', text: 'লিমিটিং বিক্রিয়ক শেষ হয়ে যায় বলে', isCorrect: false },
      { id: 'opt_chem_6_6_07_d', text: 'বিক্রিয়ক 100% বিশুদ্ধ থাকে না বলে', isCorrect: true },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বিক্রিয়ক 100% বিশুদ্ধ থাকে না বলে।',
      coreConcept: 'বিক্রিয়কে অপদ্রব্য থাকলে আসল বিক্রিয়কের পরিমাণ মাপা ভরের চেয়ে কম হয়।',
      stepDerivation: 'ধরো 100 g CaCO₃ মাপা হলো, কিন্তু সেটি 90% বিশুদ্ধ। বিক্রিয়া করবে 90 g, তাই CaO হবে 90 × 56 ÷ 100 = 50.4 g; অথচ 100 g ধরে হিসাব করলে 56 g হওয়ার কথা।',
      distractorAnalysis: {
        opt_chem_6_6_07_a: 'রাসায়নিক বিক্রিয়ায় পরমাণু ধ্বংস হয় না, শুধু নতুনভাবে সাজে।',
        opt_chem_6_6_07_b: 'সমতাকরণ শুধু হিসাবটিকে সঠিক করে, উৎপাদ কমায় না।',
        opt_chem_6_6_07_c: 'লিমিটিং বিক্রিয়ক শেষ হবে ধরেই উৎপাদ হিসাব করা হয়, তাই এটি কম পাওয়ার কারণ নয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৫',
        pageNumber: 135,
      },
      proTipShortcut: 'সবচেয়ে বিশুদ্ধ বিক্রিয়ককে অ্যানালার গ্রেড বলে।',
    },
    difficulty: 'EASY',
    boardSource: 'সিলেট বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_08',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'MCQ',
    stem: '24 g Mg অতিরিক্ত অক্সিজেনে সম্পূর্ণ পোড়ালে কত গ্রাম MgO হবে? (Mg = 24, O = 16)',
    options: [
      { id: 'opt_chem_6_6_08_a', text: '24', isCorrect: false },
      { id: 'opt_chem_6_6_08_b', text: '32', isCorrect: false },
      { id: 'opt_chem_6_6_08_c', text: '40', isCorrect: true },
      { id: 'opt_chem_6_6_08_d', text: '56', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 40।',
      coreConcept: '2Mg(s) + O₂(g) → 2MgO(s)',
      stepDerivation: `1. 2 × 24 = 48 g Mg থেকে হয় 2 × 40 = 80 g MgO

2. 24 g Mg থেকে হয় $\\frac{80 \\times 24}{48} = 40$ g MgO`,
      distractorAnalysis: {
        opt_chem_6_6_08_a: 'Mg-এর সাথে অক্সিজেন যুক্ত হয়, তাই ভর 24 g-এর বেশি হবে।',
        opt_chem_6_6_08_b: '32 g হলো 1 মোল O₂-এর ভর, MgO-এর নয়।',
        opt_chem_6_6_08_d: '24 g Mg-এর সাথে 32 g নয়, 16 g অক্সিজেন যুক্ত হয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৩.২',
        pageNumber: 131,
      },
      proTipShortcut: '24 g Mg + 16 g অক্সিজেন = 40 g MgO, ভর সংরক্ষিত।',
    },
    difficulty: 'EASY',
    boardSource: 'বরিশাল বোর্ড ২০২০',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_09',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'MCQ',
    stem: '5 g H₂ ও 5 g O₂ মিশিয়ে বিক্রিয়া ঘটালে কোন বিক্রিয়ক কত গ্রাম অবশিষ্ট থাকবে?',
    options: [
      { id: 'opt_chem_6_6_09_a', text: '4.375 g H₂', isCorrect: true },
      { id: 'opt_chem_6_6_09_b', text: '0.625 g H₂', isCorrect: false },
      { id: 'opt_chem_6_6_09_c', text: '4.375 g O₂', isCorrect: false },
      { id: 'opt_chem_6_6_09_d', text: '0.625 g O₂', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 4.375 g H₂।',
      coreConcept: '2H₂ + O₂ → 2H₂O সমীকরণে 4 g H₂-এর সাথে 32 g O₂ বিক্রিয়া করে।',
      stepDerivation: `1. 5 g H₂-এর জন্য লাগত $\\frac{32 \\times 5}{4} = 40$ g O₂; আছে 5 g। তাই O₂ লিমিটিং।

2. 5 g O₂-এর সাথে বিক্রিয়া করে $\\frac{4 \\times 5}{32} = 0.625$ g H₂

3. অবশিষ্ট H₂ = 5 − 0.625 = 4.375 g`,
      distractorAnalysis: {
        opt_chem_6_6_09_b: 'এটি খরচ হওয়া H₂-এর ভর, অবশিষ্ট নয়।',
        opt_chem_6_6_09_c: 'O₂ লিমিটিং বিক্রিয়ক, তাই এটি পুরোটাই শেষ হয়ে যায়।',
        opt_chem_6_6_09_d: '0.625 g হলো খরচ হওয়া H₂; O₂-এর কিছুই অবশিষ্ট থাকে না।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৪',
        pageNumber: 134,
      },
      proTipShortcut: 'অবশিষ্ট = নেওয়া − খরচ হওয়া।',
    },
    difficulty: 'HARD',
    boardSource: 'ঢাকা বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_10',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'CQ_CREATIVE',
    stem: 'একটি পাত্রে 5.0 g Mg ধাতুর সাথে 100 mL 2.0 মোলার HCl দ্রবণ যোগ করা হলো। এতে হাইড্রোজেন গ্যাস ও ম্যাগনেসিয়াম ক্লোরাইড উৎপন্ন হলো। বিক্রিয়া শেষে দেখা গেল, পাত্রে কিছু ম্যাগনেসিয়াম রয়ে গেছে। (Mg = 24)',
    options: null,
    explanation: {
      directAnswer: 'HCl আছে 0.2 মোল, যা 2.4 g Mg-এর সাথে বিক্রিয়া করে শেষ হয়। তাই HCl লিমিটিং বিক্রিয়ক এবং 2.6 g Mg অবশিষ্ট থাকে।',
      coreConcept: 'দ্রবণের মোলারিটি থেকে মোল, তারপর সমীকরণের অনুপাত থেকে লিমিটিং বিক্রিয়ক নির্ণয়।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৪',
        pageNumber: 133,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'বিক্রিয়ক ও উৎপাদের পরিমাণের হিসাব, এ কথা থাকলে ১।' },
      kha: { mark: 2, criteria: 'সমীকরণে বিক্রিয়কের মোল অনুপাত ও আণবিক ভর আলাদা, এ কথায় ১; সমান ভর নিয়ে একটি উদাহরণে ১।' },
      ga: { mark: 3, criteria: 'সমতাযুক্ত সমীকরণে ১; মোল = মোলারিটি × আয়তন (L) বসালে ১; 0.2 মোল পেলে ১।' },
      gha: { mark: 4, criteria: 'Mg-এর মোল বা প্রয়োজনীয় HCl হিসাবে ১; HCl-কে লিমিটিং বলায় ১; খরচ হওয়া Mg 2.4 g-এ ১; অবশিষ্ট 2.6 g ও উদ্দীপকের সাথে মিলে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'ঢাকা বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_11',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'CQ_CREATIVE',
    stem: 'একটি কারখানায় নাইট্রোজেন ও হাইড্রোজেন গ্যাস থেকে অ্যামোনিয়া তৈরি করা হয়: N₂(g) + 3H₂(g) → 2NH₃(g)। একটি চুল্লিতে 280 g N₂ ও 50 g H₂ নেওয়া হলো। বিক্রিয়া শেষে পাওয়া গেল 204 g NH₃।',
    options: null,
    explanation: {
      directAnswer: 'H₂ লিমিটিং বিক্রিয়ক। হিসাব অনুযায়ী NH₃ হওয়ার কথা 283.33 g, পাওয়া গেছে 204 g; উৎপাদের শতকরা পরিমাণ 72%।',
      coreConcept: 'লিমিটিং বিক্রিয়ক থেকে হিসাবকৃত উৎপাদ এবং উৎপাদের শতকরা পরিমাণ নির্ণয়।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৫',
        pageNumber: 135,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'স্টয়কিওমিতি অনুযায়ী পরিমাণ কম থাকার কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'বিক্রিয়কের অবিশুদ্ধতার কথা ব্যাখ্যা করলে ১; আরেকটি কারণ (বিক্রিয়া অসম্পূর্ণ থাকা বা সংগ্রহে অপচয়) ব্যাখ্যা করলে ১।' },
      ga: { mark: 3, criteria: 'দুটি বিক্রিয়কের মোল 10 ও 25 পেলে ১; প্রয়োজনীয় 30 মোল H₂-এর সাথে তুলনায় ১; H₂-কে লিমিটিং বলায় ১।' },
      gha: { mark: 4, criteria: 'H₂ থেকে NH₃-এর হিসাব শুরু করলে ১; 283.33 g পেলে ১; সূত্রে বসিয়ে 72% পেলে ১; অবশিষ্ট বা অপচয় নিয়ে সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'চট্টগ্রাম বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_6_6_12',
    topicId: 'top_ssc_chemistry_ch6_6',
    type: 'CQ_CREATIVE',
    stem: 'ল্যাবে মারুফ 50 g CaCO₃ উত্তপ্ত করে চুন (CaO) তৈরি করল: CaCO₃(s) → CaO(s) + CO₂(g)। পরীক্ষা শেষে সে 22.4 g CaO পেল। (Ca = 40, C = 12, O = 16)',
    options: null,
    explanation: {
      directAnswer: '50 g CaCO₃ সম্পূর্ণ বিয়োজিত হলে প্রমাণ অবস্থায় 11.2 L CO₂ ও 28 g CaO হওয়ার কথা। পাওয়া গেছে 22.4 g CaO, তাই উৎপাদের শতকরা পরিমাণ 80%।',
      coreConcept: 'সমীকরণ থেকে গ্যাসের আয়তন ও উৎপাদের ভর এবং উৎপাদের শতকরা পরিমাণ নির্ণয়।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'ষষ্ঠ অধ্যায়: মোলের ধারণা ও রাসায়নিক গণনা · ৬.৫',
        pageNumber: 135,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'সূত্রে প্রকৃত ও হিসাবকৃত উৎপাদ ঠিক জায়গায় লিখলে ১।' },
      kha: { mark: 2, criteria: 'CO₂ গ্যাস বেরিয়ে যাওয়ার কথায় ১; সমীকরণ বা ভরের হিসাব দিলে ১।' },
      ga: { mark: 3, criteria: 'CaCO₃-এর মোল 0.5 পেলে ১; CO₂-এর মোল 0.5 লিখলে ১; এককসহ 11.2 L পেলে ১।' },
      gha: { mark: 4, criteria: 'হিসাবকৃত CaO 28 g পেলে ১; 80% পেলে ১; অন্তত দুটি যুক্তিসঙ্গত ত্রুটি ব্যাখ্যায় ১; ফল উন্নত করার উপায়সহ সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'রাজশাহী বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
