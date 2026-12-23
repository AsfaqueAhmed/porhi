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

const BOOK = 'রসায়ন (নবম-দশম শ্রেণি, NCTB 2026)';

export const chemistryChapter9QuestionsBatch1: QuestionData[] = [
  // Topic 9.1: এসিড ও ক্ষারকের সাধারণ বৈশিষ্ট্য [top_ssc_chemistry_ch9_1]
  {
    id: 'q_chem_9_01',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'MCQ',
    stem: 'নীল লিটমাস কাগজ এসিডের জলীয় দ্রবণে ডুবালে কোন বর্ণ ধারণ করে?',
    options: [
      { id: 'opt_chem_9_01_a', text: 'লাল', isCorrect: true },
      { id: 'opt_chem_9_01_b', text: 'নীলই থাকে', isCorrect: false },
      { id: 'opt_chem_9_01_c', text: 'সবুজ', isCorrect: false },
      { id: 'opt_chem_9_01_d', text: 'বর্ণহীন', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: লাল।',
      coreConcept: 'এসিডের জলীয় দ্রবণ নীল লিটমাসকে লাল করে।',
      stepDerivation: 'এসিড পানিতে বিয়োজিত হয়ে H⁺ আয়ন দেয়: HCl(aq) → H⁺(aq) + Cl⁻(aq)। এ H⁺ আয়নের জন্যই নীল লিটমাস লাল হয়। H₂SO₄, HNO₃ এমনকি তেঁতুলের রসেও একই ফল পাওয়া যায়।',
      distractorAnalysis: {
        opt_chem_9_01_b: 'নীল লিটমাস নীলই থাকে ক্ষার বা নিরপেক্ষ দ্রবণে, এসিডে নয়।',
        opt_chem_9_01_c: 'সবুজ হলো নিরপেক্ষ দ্রবণে ইউনিভার্সাল নির্দেশকের বর্ণ, লিটমাসের নয়।',
        opt_chem_9_01_d: 'লিটমাস কাগজ বর্ণহীন হয় না; এটি লাল অথবা নীল থাকে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 209,
      },
      proTipShortcut: 'অ-নী-লা: অম্ল নীলকে লাল করে।',
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_02',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'MCQ',
    stem: 'জিংক (Zn) একটি সক্রিয় ধাতু। এর সাথে লঘু হাইড্রোক্লোরিক এসিডের বিক্রিয়ায় কোন গ্যাস উৎপন্ন হয়?',
    options: [
      { id: 'opt_chem_9_02_a', text: 'O₂', isCorrect: false },
      { id: 'opt_chem_9_02_b', text: 'H₂', isCorrect: true },
      { id: 'opt_chem_9_02_c', text: 'Cl₂', isCorrect: false },
      { id: 'opt_chem_9_02_d', text: 'CO₂', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: H₂।',
      coreConcept: 'সক্রিয় ধাতু এসিডের সাথে বিক্রিয়া করে ধাতুটির লবণ ও হাইড্রোজেন গ্যাস উৎপন্ন করে।',
      stepDerivation: 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)। জিংক এসিডের হাইড্রোজেনকে প্রতিস্থাপন করে জিংক ক্লোরাইড লবণ তৈরি করে, আর হাইড্রোজেন গ্যাস বুদ্‌বুদ আকারে বেরিয়ে আসে।',
      distractorAnalysis: {
        opt_chem_9_02_a: 'বিক্রিয়কে কোনো অক্সিজেন পরমাণু নেই, তাই O₂ আসতে পারে না।',
        opt_chem_9_02_c: 'ক্লোরিন লবণে Cl⁻ আয়ন হিসেবে থেকে যায়, গ্যাস হয়ে বের হয় না।',
        opt_chem_9_02_d: 'CO₂ পাওয়া যায় কার্বনেট বা বাইকার্বনেটের সাথে এসিডের বিক্রিয়ায়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 209,
      },
      proTipShortcut: 'ধাতু + এসিড → লবণ + H₂; কার্বনেট + এসিড → লবণ + পানি + CO₂।',
    },
    difficulty: 'EASY',
    boardSource: 'রাজশাহী বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_03',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'MCQ',
    stem: 'ক্যালসিয়াম কার্বনেটের সাথে লঘু HCl-এর বিক্রিয়ায় উৎপন্ন গ্যাস চুনের পানিতে চালনা করলে প্রথমে কী ঘটে?',
    options: [
      { id: 'opt_chem_9_03_a', text: 'চুনের পানি স্বচ্ছ থাকে', isCorrect: false },
      { id: 'opt_chem_9_03_b', text: 'চুনের পানি লাল হয়', isCorrect: false },
      { id: 'opt_chem_9_03_c', text: 'চুনের পানি ঘোলা হয়', isCorrect: true },
      { id: 'opt_chem_9_03_d', text: 'চুনের পানি নীল হয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: চুনের পানি ঘোলা হয়।',
      coreConcept: 'উৎপন্ন গ্যাসটি CO₂। এটি চুনের পানির সাথে অদ্রবণীয় CaCO₃ তৈরি করে।',
      stepDerivation: `প্রথম ধাপ: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂।

দ্বিতীয় ধাপ: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O।

CaCO₃ পানিতে অদ্রবণীয় বলে চুনের পানি ঘোলা দেখায়। আরও CO₂ চালনা করলে দ্রবণীয় Ca(HCO₃)₂ তৈরি হয়ে পানি আবার স্বচ্ছ হয়।`,
      distractorAnalysis: {
        opt_chem_9_03_a: 'স্বচ্ছ হয় অতিরিক্ত CO₂ চালনার পরে; প্রথমে ঘোলা হয়।',
        opt_chem_9_03_b: 'এ বিক্রিয়ায় কোনো লাল পদার্থ তৈরি হয় না।',
        opt_chem_9_03_d: 'CaCO₃ সাদা, তাই নীল হওয়ার কারণ নেই।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 210,
      },
      proTipShortcut: 'অল্প CO₂ দিলে ঘোলা, বেশি CO₂ দিলে আবার স্বচ্ছ।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'চট্টগ্রাম বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_04',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'MCQ',
    stem: 'নিচের কোন যৌগটি ক্ষারক, কিন্তু ক্ষার নয়?',
    options: [
      { id: 'opt_chem_9_04_a', text: 'NaOH', isCorrect: false },
      { id: 'opt_chem_9_04_b', text: 'KOH', isCorrect: false },
      { id: 'opt_chem_9_04_c', text: 'Fe(OH)₂', isCorrect: true },
      { id: 'opt_chem_9_04_d', text: 'Ca(OH)₂', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: Fe(OH)₂।',
      coreConcept: 'ক্ষার হতে দুটি শর্ত লাগে: যৌগে OH⁻ মূলক থাকতে হবে এবং যৌগটি পানিতে দ্রবণীয় হতে হবে।',
      stepDerivation: 'Fe(OH)₂ এসিডের সাথে লবণ ও পানি তৈরি করে, তাই এটি ক্ষারক। এতে OH⁻ মূলকও আছে, কিন্তু এটি পানিতে দ্রবণীয় নয়। দ্বিতীয় শর্তটি পূরণ না হওয়ায় এটি ক্ষার নয়।',
      distractorAnalysis: {
        opt_chem_9_04_a: 'NaOH-এ OH⁻ মূলক আছে এবং এটি পানিতে দ্রবণীয়, তাই এটি ক্ষারও।',
        opt_chem_9_04_b: 'KOH পানিতে দ্রবণীয় হাইড্রোক্সাইড, তাই এটি ক্ষারও।',
        opt_chem_9_04_d: 'Ca(OH)₂ পানিতে কিছুটা দ্রবীভূত হয়ে OH⁻ দেয় (চুনের পানি), তাই এটি ক্ষার হিসেবে গণ্য।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.২',
        pageNumber: 214,
      },
      proTipShortcut: 'OH⁻ আছে + পানিতে গলে = ক্ষার।',
    },
    difficulty: 'EASY',
    boardSource: 'যশোর বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_05',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'MCQ',
    stem: 'লঘু NaOH দ্রবণ হাতে লাগলে কেমন অনুভূত হয়?',
    options: [
      { id: 'opt_chem_9_05_a', text: 'খসখসে', isCorrect: false },
      { id: 'opt_chem_9_05_b', text: 'পিচ্ছিল', isCorrect: true },
      { id: 'opt_chem_9_05_c', text: 'আঠালো', isCorrect: false },
      { id: 'opt_chem_9_05_d', text: 'দানাদার', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পিচ্ছিল।',
      coreConcept: 'ক্ষার দ্রবণ পিচ্ছিল জাতীয় পদার্থ।',
      stepDerivation: 'লঘু NaOH দ্রবণ স্পর্শ করলে এক প্রকার পিচ্ছিল অনুভূতি হয়। তবে ক্ষার ত্বকের ক্ষতি করে, তাই ইচ্ছা করে স্পর্শ করা যাবে না। ল্যাবরেটরিতে ক্ষার চিনতে লিটমাস ব্যবহার করতে হবে।',
      distractorAnalysis: {
        opt_chem_9_05_a: 'খসখসে অনুভূতি ক্ষার দ্রবণের ধর্ম নয়।',
        opt_chem_9_05_c: 'ক্ষার দ্রবণ আঠার মতো লেগে থাকে না, পিছলে যায়।',
        opt_chem_9_05_d: 'দ্রবণে কোনো কঠিন দানা থাকে না।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.২',
        pageNumber: 215,
      },
      proTipShortcut: 'এসিড: টক স্বাদ। ক্ষার: পিচ্ছিল। কোনোটিই মুখে বা হাতে নিয়ে পরীক্ষা করা যাবে না।',
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_06',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'MCQ',
    stem: 'Cu(NO₃)₂ দ্রবণে কয়েক ফোঁটা লঘু NaOH দ্রবণ যোগ করলে কোন বর্ণের অধঃক্ষেপ পড়ে?',
    options: [
      { id: 'opt_chem_9_06_a', text: 'সাদা', isCorrect: false },
      { id: 'opt_chem_9_06_b', text: 'সবুজ', isCorrect: false },
      { id: 'opt_chem_9_06_c', text: 'হালকা নীল', isCorrect: true },
      { id: 'opt_chem_9_06_d', text: 'লালচে বাদামি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: হালকা নীল।',
      coreConcept: 'ধাতব লবণের দ্রবণে ক্ষার যোগ করলে ঐ ধাতুর হাইড্রোক্সাইডের অধঃক্ষেপ পড়ে।',
      stepDerivation: 'Cu(NO₃)₂ + 2NaOH → Cu(OH)₂↓ + 2NaNO₃। কপার হাইড্রোক্সাইডের বর্ণ হালকা নীল। NaNO₃ পানিতে দ্রবীভূত থাকে।',
      distractorAnalysis: {
        opt_chem_9_06_a: 'সাদা অধঃক্ষেপ দেয় Al(OH)₃ ও Zn(OH)₂।',
        opt_chem_9_06_b: 'সবুজ অধঃক্ষেপ দেয় Fe(OH)₂।',
        opt_chem_9_06_d: 'লালচে বাদামি অধঃক্ষেপ দেয় Fe(OH)₃।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.২',
        pageNumber: 216,
      },
      proTipShortcut: 'Cu²⁺: হালকা নীল, Fe²⁺: সবুজ, Fe³⁺: লালচে বাদামি, Al³⁺ ও Zn²⁺: সাদা।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_07',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'MCQ',
    stem: 'Al(OH)₃ একটি ক্ষারক হলেও একে ক্ষার বলা হয় না কেন?',
    options: [
      { id: 'opt_chem_9_07_a', text: 'এটি পানিতে অদ্রবণীয়', isCorrect: true },
      { id: 'opt_chem_9_07_b', text: 'এটি এসিডের সাথে বিক্রিয়া করে না', isCorrect: false },
      { id: 'opt_chem_9_07_c', text: 'এটি একটি লবণ', isCorrect: false },
      { id: 'opt_chem_9_07_d', text: 'এতে OH⁻ মূলক নেই', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: এটি পানিতে অদ্রবণীয়।',
      coreConcept: 'সব ক্ষারই ক্ষারক, কিন্তু সব ক্ষারক ক্ষার নয়। পার্থক্যটি পানিতে দ্রবণীয়তায়।',
      stepDerivation: 'Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O। এসিডের সাথে লবণ ও পানি দেয় বলে এটি ক্ষারক। কিন্তু পানিতে দ্রবীভূত হয় না, তাই এটি ক্ষার নয়।',
      distractorAnalysis: {
        opt_chem_9_07_b: 'এন্টাসিডের Al(OH)₃ পাকস্থলীর HCl-এর সাথে বিক্রিয়া করেই কাজ করে।',
        opt_chem_9_07_c: 'Al(OH)₃ ধাতুর হাইড্রোক্সাইড, অর্থাৎ ক্ষারক। লবণ হলো AlCl₃।',
        opt_chem_9_07_d: 'সংকেতেই দেখা যায় এতে তিনটি OH⁻ মূলক আছে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.২',
        pageNumber: 214,
      },
      proTipShortcut: 'Al(OH)₃, Fe(OH)₂, Cu(OH)₂: পানিতে অদ্রবণীয়, তাই শুধু ক্ষারক।',
    },
    difficulty: 'MEDIUM',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_08',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'MCQ',
    stem: 'সোডিয়াম বাইকার্বনেটে লঘু H₂SO₄ যোগ করলে কোন গ্যাস উৎপন্ন হয়?',
    options: [
      { id: 'opt_chem_9_08_a', text: 'H₂', isCorrect: false },
      { id: 'opt_chem_9_08_b', text: 'SO₂', isCorrect: false },
      { id: 'opt_chem_9_08_c', text: 'CO₂', isCorrect: true },
      { id: 'opt_chem_9_08_d', text: 'O₂', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: CO₂।',
      coreConcept: 'ধাতব বাইকার্বনেট লঘু এসিডের সাথে বিক্রিয়া করে লবণ, পানি ও CO₂ উৎপন্ন করে।',
      stepDerivation: '2NaHCO₃ + H₂SO₄ → Na₂SO₄ + 2H₂O + 2CO₂। গ্যাসটি চুনের পানিকে ঘোলা করে, এভাবেই CO₂ শনাক্ত করা যায়।',
      distractorAnalysis: {
        opt_chem_9_08_a: 'H₂ আসে সক্রিয় ধাতুর সাথে এসিডের বিক্রিয়ায়।',
        opt_chem_9_08_b: 'সালফার Na₂SO₄ লবণে থেকে যায়, SO₂ হয়ে বের হয় না।',
        opt_chem_9_08_d: 'এ বিক্রিয়ায় মুক্ত অক্সিজেন তৈরি হয় না।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 211,
      },
      proTipShortcut: 'কার্বনেট বা বাইকার্বনেট + এসিড → CO₂।',
    },
    difficulty: 'EASY',
    boardSource: 'দিনাজপুর বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_09',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'MCQ',
    stem: 'গাঢ় এসিড শরীরে লেগে গেলে প্রথমে কী করতে হবে?',
    options: [
      { id: 'opt_chem_9_09_a', text: 'গাঢ় NaOH ঢালতে হবে', isCorrect: false },
      { id: 'opt_chem_9_09_b', text: 'পানি দিয়ে বারবার ধুতে হবে', isCorrect: true },
      { id: 'opt_chem_9_09_c', text: 'তেল মেখে রাখতে হবে', isCorrect: false },
      { id: 'opt_chem_9_09_d', text: 'শুকনো কাপড়ে ঘষতে হবে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পানি দিয়ে বারবার ধুতে হবে।',
      coreConcept: 'গাঢ় এসিড ও গাঢ় ক্ষার অত্যন্ত ক্ষয়কারক, তাই দ্রুত ধুয়ে সরাতে হয়।',
      stepDerivation: 'আক্রান্ত জায়গা পানি দিয়ে বারবার ধুতে হবে এবং এরপর শিক্ষককে জানাতে হবে। প্রচুর পানি এসিডকে লঘু করে এবং ত্বক থেকে সরিয়ে নেয়।',
      distractorAnalysis: {
        opt_chem_9_09_a: 'গাঢ় NaOH নিজেই ক্ষয়কারক; প্রশমনে তাপও বের হয়, তাই ক্ষত বাড়ে।',
        opt_chem_9_09_c: 'তেল এসিড সরায় না, বরং এসিড ত্বকে লেগে থাকে।',
        opt_chem_9_09_d: 'ঘষলে এসিড আরও জায়গায় ছড়ায় এবং ত্বকের ক্ষতি বাড়ে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.৩',
        pageNumber: 218,
      },
      proTipShortcut: 'আগে পানি, তারপর শিক্ষককে জানাও।',
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_cq01',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'CQ_CREATIVE',
    stem: `রসায়ন পরীক্ষাগারে তানভীর দুটি টেস্টটিউবে কাজ করছে। প্রথম টেস্টটিউবে জিংকের কুচির ওপর লঘু হাইড্রোক্লোরিক এসিড যোগ করতেই বুদ্‌বুদ আকারে ‘A’ গ্যাস বের হলো। দ্বিতীয় টেস্টটিউবে মার্বেল পাথরের (CaCO₃) গুঁড়ার ওপর একই এসিড যোগ করায় ‘B’ গ্যাস বের হলো।

শিক্ষক বললেন, “দুটি গ্যাসই বর্ণহীন ও গন্ধহীন। তবে চুনের পানি ব্যবহার করে এদের সহজেই আলাদা করা যায়।”`,
    options: null,
    explanation: {
      directAnswer: 'A হলো H₂ এবং B হলো CO₂। B গ্যাস অল্প চালনায় চুনের পানিকে ঘোলা এবং অতিরিক্ত চালনায় আবার স্বচ্ছ করে; A গ্যাসে কোনো পরিবর্তন হয় না। তাই শিক্ষকের কথা সঠিক।',
      coreConcept: 'এসিড সক্রিয় ধাতুর সাথে H₂ এবং ধাতব কার্বনেটের সাথে CO₂ উৎপন্ন করে।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 210,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'জলীয় দ্রবণে H⁺ দান করার কথা উল্লেখ করলে ১।' },
      kha: { mark: 2, criteria: 'এসিডের বিয়োজনে H⁺ তৈরির কথায় ১, H⁺-এর প্রভাবে নীল লিটমাস লাল হওয়ার কথায় ১।' },
      ga: { mark: 3, criteria: 'সক্রিয় ধাতু চিহ্নিত করলে ১, সমতাকৃত সমীকরণে ১, A গ্যাসকে H₂ হিসেবে শনাক্ত করলে ১।' },
      gha: { mark: 4, criteria: 'B গ্যাস শনাক্ত ও সমীকরণে ১, অল্প চালনায় ঘোলা হওয়ার সমীকরণে ১, অতিরিক্ত চালনায় স্বচ্ছ হওয়ার সমীকরণে ১, H₂-এর সাথে তুলনা করে সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'ঢাকা বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_cq02',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'CQ_CREATIVE',
    stem: `শিক্ষক ক্লাসে তিনটি পাত্র দেখালেন। পাত্র-১ এ আছে সোডিয়াম হাইড্রোক্সাইড (NaOH), পাত্র-২ এ ফেরিক হাইড্রোক্সাইড [Fe(OH)₃] এবং পাত্র-৩ এ ক্যালসিয়াম হাইড্রোক্সাইড [Ca(OH)₂]।

তিনি বললেন, “এরা সবাই এসিডের সাথে বিক্রিয়া করে লবণ ও পানি তৈরি করে, কিন্তু পানিতে মেশালে সবার আচরণ এক নয়।”`,
    options: null,
    explanation: {
      directAnswer: 'তিনটি যৌগই HCl-এর সাথে লবণ ও পানি দেয়, তাই তিনটিই ক্ষারক। NaOH ও Ca(OH)₂ পানিতে দ্রবীভূত হয়ে OH⁻ দেয় বলে ক্ষারও; Fe(OH)₃ অদ্রবণীয় বলে শুধু ক্ষারক।',
      coreConcept: 'হাইড্রোক্সাইড মূলকধারী পানিতে দ্রবণীয় ক্ষারকই ক্ষার।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.২',
        pageNumber: 214,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'অক্সাইড বা হাইড্রোক্সাইড এবং এসিডের সাথে লবণ ও পানি উৎপন্ন করার কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'ক্ষার দ্রবণের পিচ্ছিল প্রকৃতির কথায় ১, স্পর্শ না করার কারণে ১।' },
      ga: { mark: 3, criteria: 'প্রতিটি সমতাকৃত সমীকরণে ১ করে ২, উৎপন্ন লবণ চিহ্নিত করে বিক্রিয়ার ধরন বললে ১।' },
      gha: { mark: 4, criteria: 'ক্ষারক হওয়ার যুক্তিতে ১, ক্ষারের দুটি শর্তে ১, তিনটি যৌগে শর্ত প্রয়োগে ১, সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'রাজশাহী বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_cq03',
    topicId: 'top_ssc_chemistry_ch9_1',
    type: 'CQ_CREATIVE',
    stem: `সীমার মা একটি লোহার কৌটায় তেঁতুলের আচার রেখেছিলেন। কয়েক সপ্তাহ পর তিনি দেখলেন, কৌটার ভেতরের গা খসখসে হয়ে ছোট ছোট গর্ত হয়েছে এবং আচারের স্বাদ বদলে গেছে।

সীমা বলল, “আচারে এসিড আছে। তাই আচার লোহার কৌটায় না রেখে কাচের বয়ামে রাখা উচিত ছিল।”`,
    options: null,
    explanation: {
      directAnswer: 'তেঁতুলের টারটারিক এসিড লোহার সাথে বিক্রিয়া করে লোহার লবণ ও H₂ তৈরি করেছে, তাই কৌটা ক্ষয়ে গেছে। কাচের সাথে এ এসিড বিক্রিয়া করে না, তাই সীমার পরামর্শ সঠিক।',
      coreConcept: 'এসিড ক্ষয়কারী; সক্রিয় ধাতুর সাথে বিক্রিয়া করে লবণ ও হাইড্রোজেন উৎপন্ন করে।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 209,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'টারটারিক এসিড লিখলে ১।' },
      kha: { mark: 2, criteria: 'ক্ষয়কারী ধর্মের অর্থে ১, লোহার পাতের উদাহরণে ১।' },
      ga: { mark: 3, criteria: 'এসিডের H⁺ দেওয়ার কথায় ১, লোহার সাথে বিক্রিয়ার সমীকরণে ১, গর্ত হওয়ার সাথে সম্পর্ক দেখালে ১।' },
      gha: { mark: 4, criteria: 'লোহার কৌটার ক্ষতিতে ১, আচারে লবণ মেশার কথায় ১, কাচের সুবিধায় ১, সীমার বক্তব্যের পক্ষে সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 9.2: তীব্র ও দুর্বল এসিড এবং ক্ষারক [top_ssc_chemistry_ch9_2]
  {
    id: 'q_chem_9_10',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'MCQ',
    stem: 'জলীয় দ্রবণে সম্পূর্ণ (100%) বিয়োজিত হয় কোন এসিডটি?',
    options: [
      { id: 'opt_chem_9_10_a', text: 'CH₃COOH', isCorrect: false },
      { id: 'opt_chem_9_10_b', text: 'H₂CO₃', isCorrect: false },
      { id: 'opt_chem_9_10_c', text: 'HCl', isCorrect: true },
      { id: 'opt_chem_9_10_d', text: 'সাইট্রিক এসিড', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: HCl।',
      coreConcept: 'যে এসিড পানিতে সম্পূর্ণ বিয়োজিত হয় সেটি তীব্র বা সবল এসিড।',
      stepDerivation: 'HCl(aq) → H⁺(aq) + Cl⁻(aq)। একমুখী তীর চিহ্ন বোঝায় সব অণুই আয়নে ভেঙে গেছে।',
      distractorAnalysis: {
        opt_chem_9_10_a: 'ইথানয়িক এসিড মৃদু; ২৫°C তাপমাত্রায় ১০০০টি অণুর মাত্র ৪টি বিয়োজিত হয়।',
        opt_chem_9_10_b: 'কার্বনিক এসিড মৃদু এসিড, আংশিক বিয়োজিত হয়।',
        opt_chem_9_10_d: 'সাইট্রিক এসিড জলীয় দ্রবণে আংশিক বিয়োজিত হয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 208,
      },
      proTipShortcut: 'তীব্র এসিড: HCl, H₂SO₄, HNO₃।',
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_11',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'MCQ',
    stem: '25°C তাপমাত্রায় পানিতে ১০০০টি CH₃COOH অণুর মধ্যে কতটি বিয়োজিত হয়?',
    options: [
      { id: 'opt_chem_9_11_a', text: '১০০০টি', isCorrect: false },
      { id: 'opt_chem_9_11_b', text: '৯৯৬টি', isCorrect: false },
      { id: 'opt_chem_9_11_c', text: '৪টি', isCorrect: true },
      { id: 'opt_chem_9_11_d', text: 'একটিও নয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ৪টি।',
      coreConcept: 'CH₃COOH মৃদু এসিড, পানিতে আংশিক বিয়োজিত হয়।',
      stepDerivation: 'CH₃COOH(aq) ⇌ H⁺(aq) + CH₃COO⁻(aq)। ১০০০টি অণুর মধ্যে মাত্র ৪টি আয়নে ভাঙে। শতকরা হার = (4 ÷ 1000) × 100 = 0.4%।',
      distractorAnalysis: {
        opt_chem_9_11_a: 'সব অণু বিয়োজিত হয় HCl-এর মতো তীব্র এসিডের।',
        opt_chem_9_11_b: '৯৯৬টি হলো অবিয়োজিত অণুর সংখ্যা: 1000 − 4 = 996।',
        opt_chem_9_11_d: 'কিছু অণু বিয়োজিত হয় বলেই দ্রবণটি নীল লিটমাসকে লাল করে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 208,
      },
      proTipShortcut: '1000-এ 4, অর্থাৎ 0.4%; 4% নয়।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_12',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'MCQ',
    stem: 'নিচের কোনটি দুর্বল ক্ষার?',
    options: [
      { id: 'opt_chem_9_12_a', text: 'NaOH', isCorrect: false },
      { id: 'opt_chem_9_12_b', text: 'KOH', isCorrect: false },
      { id: 'opt_chem_9_12_c', text: 'Ca(OH)₂', isCorrect: false },
      { id: 'opt_chem_9_12_d', text: 'NH₄OH', isCorrect: true },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: NH₄OH।',
      coreConcept: 'যে ক্ষার জলীয় দ্রবণে আংশিক আয়নিত হয় সেটি দুর্বল বা মৃদু ক্ষার।',
      stepDerivation: 'NH₄OH(aq) ⇌ NH₄⁺(aq) + OH⁻(aq)। দ্রবণে OH⁻ আয়ন কম থাকে। তাই একই পরীক্ষায় NaOH দ্রবণের চেয়ে NH₄OH দ্রবণে বাল্ব কম উজ্জ্বল হয়ে জ্বলে।',
      distractorAnalysis: {
        opt_chem_9_12_a: 'NaOH পানিতে সম্পূর্ণ আয়নিত হয়, এটি তীব্র ক্ষার।',
        opt_chem_9_12_b: 'KOH পানিতে সম্পূর্ণ আয়নিত হয়, এটি তীব্র ক্ষার।',
        opt_chem_9_12_c: 'Ca(OH)₂ কম দ্রবণীয়, কিন্তু যেটুকু দ্রবীভূত হয় তা সম্পূর্ণ আয়নিত হয়; এটি তীব্র ক্ষার।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.৩',
        pageNumber: 219,
      },
      proTipShortcut: 'মৃদু ক্ষারের উদাহরণ: NH₄OH।',
    },
    difficulty: 'EASY',
    boardSource: 'বরিশাল বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_13',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'MCQ',
    stem: 'একই ঘনমাত্রার HCl (পাত্র A) ও CH₃COOH (পাত্র B) দ্রবণে একই বর্তনী লাগানো হলো। কোন পাত্রের বাল্ব বেশি উজ্জ্বল জ্বলবে?',
    options: [
      { id: 'opt_chem_9_13_a', text: 'পাত্র B', isCorrect: false },
      { id: 'opt_chem_9_13_b', text: 'পাত্র A', isCorrect: true },
      { id: 'opt_chem_9_13_c', text: 'দুটিই সমান উজ্জ্বল', isCorrect: false },
      { id: 'opt_chem_9_13_d', text: 'কোনোটিই জ্বলবে না', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পাত্র A।',
      coreConcept: 'দ্রবণে আয়ন যত বেশি, বিদ্যুৎ পরিবহন তত বেশি।',
      stepDerivation: 'HCl তীব্র এসিড, সম্পূর্ণ বিয়োজিত হয়ে বেশি H⁺ দেয়। CH₃COOH মৃদু এসিড, অল্প H⁺ দেয়। তাই A পাত্রে বেশি বিদ্যুৎ প্রবাহিত হয় এবং বাল্ব বেশি উজ্জ্বল হয়।',
      distractorAnalysis: {
        opt_chem_9_13_a: 'B পাত্রে আয়ন কম, তাই বাল্ব কম উজ্জ্বল হয়।',
        opt_chem_9_13_c: 'ঘনমাত্রা সমান হলেও বিয়োজনের পরিমাণ সমান নয়।',
        opt_chem_9_13_d: 'দুটি দ্রবণেই কিছু আয়ন আছে, তাই দুটি বাল্বই জ্বলে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.৩',
        pageNumber: 218,
      },
      proTipShortcut: 'বেশি আয়ন, বেশি আলো।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'দিনাজপুর বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_14',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'MCQ',
    stem: 'সফট ড্রিংকসে কোন মৃদু এসিড থাকে?',
    options: [
      { id: 'opt_chem_9_14_a', text: 'সালফিউরিক এসিড', isCorrect: false },
      { id: 'opt_chem_9_14_b', text: 'কার্বনিক এসিড', isCorrect: true },
      { id: 'opt_chem_9_14_c', text: 'নাইট্রিক এসিড', isCorrect: false },
      { id: 'opt_chem_9_14_d', text: 'টারটারিক এসিড', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: কার্বনিক এসিড।',
      coreConcept: 'সফট ড্রিংকসে CO₂ দ্রবীভূত থাকে, যা পানির সাথে কার্বনিক এসিড তৈরি করে।',
      stepDerivation: 'CO₂(g) + H₂O(l) → H₂CO₃(aq)। কার্বনিক এসিড মৃদু, পানিতে আংশিক বিয়োজিত হয়।',
      distractorAnalysis: {
        opt_chem_9_14_a: 'H₂SO₄ তীব্র ও ক্ষয়কারী এসিড, পানীয়তে দেওয়া যায় না।',
        opt_chem_9_14_c: 'HNO₃ তীব্র ও ক্ষয়কারী এসিড, খাবারে থাকে না।',
        opt_chem_9_14_d: 'টারটারিক এসিড থাকে তেঁতুলে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 209,
      },
      proTipShortcut: 'দুধ: ল্যাকটিক, লেবু: সাইট্রিক, তেঁতুল: টারটারিক, চা: ট্যানিক, ভিনেগার: ইথানয়িক।',
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_15',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'MCQ',
    stem: 'এসিডের তীব্রতা ও গাঢ়ত্ব সম্পর্কে কোন উক্তিটি সঠিক?',
    options: [
      { id: 'opt_chem_9_15_a', text: 'গাঢ় এসিড মানেই তীব্র এসিড', isCorrect: false },
      { id: 'opt_chem_9_15_b', text: 'লঘু এসিড কখনো তীব্র হতে পারে না', isCorrect: false },
      { id: 'opt_chem_9_15_c', text: 'তীব্রতা নির্ভর করে বিয়োজনের মাত্রার ওপর', isCorrect: true },
      { id: 'opt_chem_9_15_d', text: 'মৃদু এসিডকে গাঢ় করলে তীব্র এসিড হয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: তীব্রতা নির্ভর করে বিয়োজনের মাত্রার ওপর।',
      coreConcept: 'তীব্র বা মৃদু বলা হয় বিয়োজনের পরিমাণ দেখে; গাঢ় বা লঘু বলা হয় পানির তুলনায় এসিডের পরিমাণ দেখে।',
      stepDerivation: 'অল্প HCl বেশি পানিতে গুলে লঘু দ্রবণ বানালেও এটি সম্পূর্ণ বিয়োজিত হয়, তাই এটি লঘু কিন্তু তীব্র এসিড। আবার বেশি CH₃COOH থাকলে দ্রবণ গাঢ় হয়, কিন্তু এসিডটি মৃদুই থাকে।',
      distractorAnalysis: {
        opt_chem_9_15_a: 'গাঢ় CH₃COOH দ্রবণে এসিড বেশি থাকলেও তা আংশিক বিয়োজিত হয়, তাই মৃদু।',
        opt_chem_9_15_b: 'লঘু HCl সম্পূর্ণ বিয়োজিত হয়, তাই লঘু হয়েও তীব্র।',
        opt_chem_9_15_d: 'এসিডের পরিমাণ বাড়ালে ঘনমাত্রা বাড়ে; মৃদু এসিড তীব্র এসিডে বদলে যায় না।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 208,
      },
      proTipShortcut: 'তীব্র/মৃদু = কতটা ভাঙে। গাঢ়/লঘু = কতটা আছে।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'সিলেট বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_16',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'MCQ',
    stem: 'অ্যামোনিয়ার জলীয় দ্রবণ দুর্বল ক্ষার হিসেবে আচরণ করে কেন?',
    options: [
      { id: 'opt_chem_9_16_a', text: 'এটি আংশিক আয়নিত হয়ে অল্প OH⁻ দেয়', isCorrect: true },
      { id: 'opt_chem_9_16_b', text: 'এটি পানিতে কোনো আয়ন তৈরি করে না', isCorrect: false },
      { id: 'opt_chem_9_16_c', text: 'এটি পানিতে H⁺ আয়ন তৈরি করে', isCorrect: false },
      { id: 'opt_chem_9_16_d', text: 'এটি এসিডের সাথে বিক্রিয়া করে না', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: এটি আংশিক আয়নিত হয়ে অল্প OH⁻ দেয়।',
      coreConcept: 'ক্ষারের বৈশিষ্ট্য দ্রবণে থাকা OH⁻ আয়নের ওপর নির্ভর করে।',
      stepDerivation: 'NH₃(g) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)। দ্রবণে অ্যামোনিয়া অণু ও পানির অণুই বেশি থাকে, NH₄⁺ ও OH⁻ থাকে অল্প। তাই এটি দুর্বল ক্ষার।',
      distractorAnalysis: {
        opt_chem_9_16_b: 'অল্প হলেও NH₄⁺ ও OH⁻ আয়ন তৈরি হয়, তাই দ্রবণটি লাল লিটমাসকে নীল করে।',
        opt_chem_9_16_c: 'H⁺ দেয় এসিড; অ্যামোনিয়ার দ্রবণ দেয় OH⁻।',
        opt_chem_9_16_d: 'NH₄OH + HCl → NH₄Cl + H₂O বিক্রিয়ায় এটি এসিডকে প্রশমিত করে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.২',
        pageNumber: 217,
      },
      proTipShortcut: 'দুর্বল এসিডে H⁺ কম, দুর্বল ক্ষারে OH⁻ কম।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_17',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'MCQ',
    stem: 'জলীয় দ্রবণে একটি H₂SO₄ অণু সম্পূর্ণ বিয়োজিত হলে কয়টি H⁺ আয়ন পাওয়া যায়?',
    options: [
      { id: 'opt_chem_9_17_a', text: '১টি', isCorrect: false },
      { id: 'opt_chem_9_17_b', text: '২টি', isCorrect: true },
      { id: 'opt_chem_9_17_c', text: '৩টি', isCorrect: false },
      { id: 'opt_chem_9_17_d', text: '৪টি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ২টি।',
      coreConcept: 'H₂SO₄ তীব্র এসিড; এর প্রতিটি অণুতে দুটি প্রতিস্থাপনীয় হাইড্রোজেন আছে।',
      stepDerivation: 'H₂SO₄(aq) → 2H⁺(aq) + SO₄²⁻(aq)। চার্জ মিলিয়ে দেখি: 2 × (+1) + (−2) = 0। অতএব প্রতি মোল এসিড থেকে 2 মোল H⁺ আসে।',
      distractorAnalysis: {
        opt_chem_9_17_a: '১টি H⁺ দেয় HCl বা HNO₃।',
        opt_chem_9_17_c: 'অণুতে হাইড্রোজেন আছে মাত্র দুটি, তাই তিনটি H⁺ সম্ভব নয়।',
        opt_chem_9_17_d: '৪ হলো অক্সিজেন পরমাণুর সংখ্যা, হাইড্রোজেনের নয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 208,
      },
      proTipShortcut: 'pH-এর অঙ্কে H₂SO₄ থাকলে ঘনমাত্রাকে ২ দিয়ে গুণ করতে হয়।',
    },
    difficulty: 'EASY',
    boardSource: 'ময়মনসিংহ বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_18',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'MCQ',
    stem: 'কোনো এসিডের বিয়োজন সমীকরণে উভমুখী তীর চিহ্ন (⇌) দেওয়ার অর্থ কী?',
    options: [
      { id: 'opt_chem_9_18_a', text: 'এসিডটি সম্পূর্ণ বিয়োজিত হয়', isCorrect: false },
      { id: 'opt_chem_9_18_b', text: 'এসিডটি আংশিক বিয়োজিত হয়', isCorrect: true },
      { id: 'opt_chem_9_18_c', text: 'এসিডটি পানিতে গলে না', isCorrect: false },
      { id: 'opt_chem_9_18_d', text: 'এসিডটি খুব গাঢ়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: এসিডটি আংশিক বিয়োজিত হয়।',
      coreConcept: 'একমুখী তীর (→) সম্পূর্ণ বিয়োজন এবং উভমুখী তীর (⇌) আংশিক বিয়োজন বোঝায়।',
      stepDerivation: 'CH₃COOH(aq) ⇌ H⁺(aq) + CH₃COO⁻(aq)। কিছু অণু আয়নে ভাঙে, বাকিগুলো অবিয়োজিত থাকে। তাই এ ধরনের এসিডকে মৃদু বা দুর্বল এসিড বলে।',
      distractorAnalysis: {
        opt_chem_9_18_a: 'সম্পূর্ণ বিয়োজন বোঝাতে একমুখী তীর (→) দেওয়া হয়।',
        opt_chem_9_18_c: 'সমীকরণে (aq) লেখা আছে, অর্থাৎ এসিডটি পানিতে দ্রবীভূত।',
        opt_chem_9_18_d: 'তীর চিহ্ন এসিডের গাঢ়ত্ব বোঝায় না, বিয়োজনের ধরন বোঝায়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 208,
      },
      proTipShortcut: '→ তীব্র, ⇌ মৃদু।',
    },
    difficulty: 'MEDIUM',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_cq04',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'CQ_CREATIVE',
    stem: `শিক্ষক দুটি বিকারে একই ঘনমাত্রার দুটি এসিড নিলেন: বিকার-X এ 1 M HCl এবং বিকার-Y তে 1 M CH₃COOH। প্রতিটি বিকারে দুটি করে গ্রাফাইট দণ্ড ডুবিয়ে তার দিয়ে ব্যাটারি ও বাল্বের সাথে যুক্ত করলেন।

দেখা গেল, X বিকারের বাল্ব উজ্জ্বল হয়ে জ্বলছে, কিন্তু Y বিকারের বাল্ব টিমটিম করছে। শিক্ষক জানালেন, এ অবস্থায় Y বিকারে প্রতি ১০০০টি CH₃COOH অণুর মাত্র ৪টি বিয়োজিত হয়।`,
    options: null,
    explanation: {
      directAnswer: 'X বিকারে [H⁺] = 1 M এবং Y বিকারে [H⁺] = 0.004 M, অর্থাৎ X-এ ২৫০ গুণ বেশি। আয়ন বেশি বলে X দ্রবণে বিদ্যুৎ বেশি প্রবাহিত হয় এবং বাল্ব বেশি উজ্জ্বল হয়।',
      coreConcept: 'এসিডের তীব্রতা বিয়োজনের মাত্রার ওপর নির্ভর করে; আয়ন যত বেশি, দ্রবণ তত ভালো বিদ্যুৎ পরিবহন করে।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.৩',
        pageNumber: 218,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'জলীয় দ্রবণে সম্পূর্ণ বিয়োজনের কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'গাঢ়ত্বের ভিত্তিতে ১, তীব্রতার ভিত্তিতে ১।' },
      ga: { mark: 3, criteria: 'দুটি বিয়োজন সমীকরণে ১, দুটি [H⁺] নির্ণয়ে ১, অনুপাত নির্ণয়ে ১।' },
      gha: { mark: 4, criteria: 'বিদ্যুৎ পরিবহনে আয়নের ভূমিকায় ১, X-এর ব্যাখ্যায় ১, Y-এর ব্যাখ্যায় ১, একই ঘনমাত্রা উল্লেখ করে সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'কুমিল্লা বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_cq05',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'CQ_CREATIVE',
    stem: `ফাহিম বাজারে সফট ড্রিংকস ও ভিনেগারের বোতলের লেবেল পড়ে জানল, সফট ড্রিংকসে কার্বনিক এসিড (H₂CO₃) এবং ভিনেগারে ইথানয়িক এসিড (CH₃COOH) আছে।

সে ভাবল, “ল্যাবরেটরির এসিড ত্বকে লাগলে ক্ষত হয়। তাহলে এসিডযুক্ত এসব খাবার খেলে আমাদের ক্ষতি হয় না কেন?”`,
    options: null,
    explanation: {
      directAnswer: 'খাবারের এসিডগুলো মৃদু ও লঘু; আংশিক বিয়োজিত হয়ে অল্প H⁺ দেয়, তাই পরিমিত খেলে ক্ষতি করে না। গাঢ় HCl বা H₂SO₄ সম্পূর্ণ বিয়োজিত হয় এবং অত্যন্ত ক্ষয়কারী, তাই বিপজ্জনক।',
      coreConcept: 'এসিডের ক্ষতিকর প্রভাব নির্ভর করে এর তীব্রতা ও গাঢ়ত্বের ওপর।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.১',
        pageNumber: 209,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'ইথানয়িক (এসিটিক) এসিড লিখলে ১।' },
      kha: { mark: 2, criteria: 'আংশিক বিয়োজনের কথায় ১, উভমুখী তীরসহ সমীকরণে ১।' },
      ga: { mark: 3, criteria: 'সমীকরণে ১, 1000-এ ৪টি অণু বিয়োজনের তথ্যে ১, কম H⁺-এর ফল ব্যাখ্যায় ১।' },
      gha: { mark: 4, criteria: 'খাবারের এসিডের বৈশিষ্ট্যে ১, তীব্র এসিডের ক্ষতিতে ১, পাকস্থলীর HCl বা অতিরিক্ত গ্রহণের সতর্কতায় ১, ফাহিমের প্রশ্নের স্পষ্ট উত্তরে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'দিনাজপুর বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_9_cq06',
    topicId: 'top_ssc_chemistry_ch9_2',
    type: 'CQ_CREATIVE',
    stem: `শিক্ষক বললেন, “NaOH ও Mg(OH)₂ দুটিই এসিডকে প্রশমিত করতে পারে। কিন্তু এসিডিটি হলে রোগীকে Mg(OH)₂যুক্ত এন্টাসিড খেতে দেওয়া হয়, NaOH কখনোই দেওয়া হয় না।”

তিনি আরও জানালেন, NaOH পানিতে সহজে দ্রবীভূত হয়, কিন্তু Mg(OH)₂ খুব সামান্য দ্রবীভূত হয়।`,
    options: null,
    explanation: {
      directAnswer: 'Mg(OH)₂ পাকস্থলীর HCl-কে MgCl₂ ও পানিতে পরিণত করে। NaOH দ্রবণে প্রচুর OH⁻ থাকে বলে এটি ক্ষয়কারক; সামান্য দ্রবণীয় Mg(OH)₂ দ্রবণে একসাথে অল্প OH⁻ থাকে, তাই এটি নিরাপদ।',
      coreConcept: 'প্রশমনের ক্ষমতা থাকলেই ক্ষারক ওষুধ হয় না; দ্রবণে OH⁻-এর পরিমাণ ও ক্ষয়কারী ধর্মও দেখতে হয়।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'নবম অধ্যায়: এসিড-ক্ষারক সমতা · ৯.৫',
        pageNumber: 223,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'জলীয় দ্রবণে সম্পূর্ণ আয়নিত হওয়ার কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'হাইড্রোক্সাইড হওয়া ও এসিড প্রশমনের কথায় ১, সমীকরণ বা উৎপাদ উল্লেখে ১।' },
      ga: { mark: 3, criteria: 'অতিরিক্ত HCl-এর সমস্যায় ১, সমতাকৃত সমীকরণে ১, মোল অনুপাত বা ফল ব্যাখ্যায় ১।' },
      gha: { mark: 4, criteria: 'দুটিরই প্রশমন ক্ষমতায় ১, NaOH-এর ক্ষতিতে ১, Mg(OH)₂-এর নিরাপত্তায় ১, তুলনামূলক সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'যশোর বোর্ড সৃজনশীল মডেল',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
