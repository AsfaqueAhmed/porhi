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

export const chapter6Batch2Questions: QuestionData[] = [
  // Topic 6.5: আপেক্ষিক তাপ ও তাপ ধারণক্ষমতা [top_ssc_physics_ch6_5]
  {
    id: 'q_ch6_5_mcq_1',
    topicId: 'top_ssc_physics_ch6_5',
    type: 'MCQ',
    stem: 'পানির আপেক্ষিক তাপ কত?',
    options: [
      { id: 'opt_6_5_1a', text: '230 J kg⁻¹K⁻¹', isCorrect: false },
      { id: 'opt_6_5_1b', text: '450 J kg⁻¹K⁻¹', isCorrect: false },
      { id: 'opt_6_5_1c', text: '4200 J kg⁻¹K⁻¹', isCorrect: true },
      { id: 'opt_6_5_1d', text: '42000 J kg⁻¹K⁻¹', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 4200 J kg⁻¹K⁻¹।',
      coreConcept: '1 kg পানির তাপমাত্রা 1 K বাড়াতে 4200 J তাপ লাগে।',
      stepDerivation: '1 gm পানির তাপমাত্রা 1°C বাড়াতে 1 cal = 4.2 J লাগে, তাই 1 kg পানির জন্য $4.2 \\times 1000 = 4200\\text{ J}$।',
      distractorAnalysis: {
        opt_6_5_1a: 'এটি সোনার আপেক্ষিক তাপ।',
        opt_6_5_1b: 'এটি লোহার আপেক্ষিক তাপ।',
        opt_6_5_1d: 'এটি 10 kg পানির তাপ ধারণক্ষমতার (J K⁻¹) মান।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 179,
      },
      proTipShortcut: 'সোনা 230, লোহা 450, পানি 4200: ধাতু চট করে গরম হয়, পানি হয় না।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_5_mcq_2',
    topicId: 'top_ssc_physics_ch6_5',
    type: 'MCQ',
    stem: 'তাপ ধারণক্ষমতা ($C$) ও আপেক্ষিক তাপের ($s$) মধ্যে সঠিক সম্পর্ক কোনটি?',
    options: [
      { id: 'opt_6_5_2a', text: 'C = m / s', isCorrect: false },
      { id: 'opt_6_5_2b', text: 'C = m s', isCorrect: true },
      { id: 'opt_6_5_2c', text: 's = C m', isCorrect: false },
      { id: 'opt_6_5_2d', text: 'C = s / m', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: C = m s।',
      coreConcept: 'কোনো বস্তুর সামগ্রিক তাপ ধারণক্ষমতা হলো ওই বস্তুর ভর এবং তার উপাদানের আপেক্ষিক তাপের গুণফলের সমান।',
      stepDerivation: 'তাপ ধারণক্ষমতা $C = \\frac{Q}{\\Delta T}$। আবার শোষিত তাপ $Q = m \\cdot s \\cdot \\Delta T$। অতএব $C = \\frac{m \\cdot s \\cdot \\Delta T}{\\Delta T} = m \\cdot s$।',
      distractorAnalysis: {
        opt_6_5_2a: 'আপেক্ষিক তাপ বেশি হলে তাপ ধারণক্ষমতা বাড়ে, কমে না।',
        opt_6_5_2c: 's = C/m হবে।',
        opt_6_5_2d: 'ভর বেশি হলে তাপ ধারণক্ষমতা বাড়ে, কমে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 179,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_5_mcq_3',
    topicId: 'top_ssc_physics_ch6_5',
    type: 'MCQ',
    stem: '2 kg পানির তাপমাত্রা 20°C থেকে 70°C-এ উন্নীত করতে কত তাপের প্রয়োজন?',
    options: [
      { id: 'opt_6_5_3a', text: '210,000 J', isCorrect: false },
      { id: 'opt_6_5_3b', text: '420,000 J', isCorrect: true },
      { id: 'opt_6_5_3c', text: '840,000 J', isCorrect: false },
      { id: 'opt_6_5_3d', text: '168,000 J', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 420,000 J।',
      coreConcept: 'তাপের পরিমাণ $Q = ms\\Delta T$।',
      stepDerivation: `দেওয়া আছে, $m = 2\\text{ kg}$, $s = 4200\\text{ J/(kg}\\cdot\\text{K)}$, $\\Delta T = 70 - 20 = 50\\text{ K}$।
$$Q = 2 \\times 4200 \\times 50 = 420,000\\text{ J} = 420\\text{ kJ}$$`,
      distractorAnalysis: {
        opt_6_5_3a: '2 kg-এর বদলে 1 kg ধরলে 210,000 J আসে।',
        opt_6_5_3c: 'তাপমাত্রার পার্থক্য 50 K-এর বদলে 100 K ধরলে 840,000 J আসে।',
        opt_6_5_3d: 'তাপমাত্রার পার্থক্য 20 K ধরলে 168,000 J আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 178,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_5_mcq_4',
    topicId: 'top_ssc_physics_ch6_5',
    type: 'MCQ',
    stem: 'একই চুলায় সমান ভরের পানি ও ধাতু রাখা হলো। পানি একই তাপমাত্রায় পৌঁছাতে অনেক বেশি সময় নেয় কেন?',
    options: [
      { id: 'opt_6_5_4a', text: 'পানির ঘনত্ব ধাতুর চেয়ে বেশি', isCorrect: false },
      { id: 'opt_6_5_4b', text: 'পানির আপেক্ষিক তাপ ধাতুর চেয়ে বেশি', isCorrect: true },
      { id: 'opt_6_5_4c', text: 'পানির আপেক্ষিক তাপ ধাতুর চেয়ে কম', isCorrect: false },
      { id: 'opt_6_5_4d', text: 'পানির গলনাঙ্ক ধাতুর চেয়ে বেশি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পানির আপেক্ষিক তাপ ধাতুর চেয়ে বেশি।',
      coreConcept: '$Q = ms\\Delta T$। সমান $m$ ও $\\Delta T$-তে যার $s$ বেশি, তার তাপও বেশি লাগে।',
      stepDerivation: '$1\\text{ kg}$ পানির তাপমাত্রা $1\\text{ K}$ বাড়াতে $4200\\text{ J}$ লাগে, $1\\text{ kg}$ সোনার লাগে মাত্র $230\\text{ J}$।',
      distractorAnalysis: {
        opt_6_5_4a: 'পানির ঘনত্ব অধিকাংশ ধাতুর চেয়ে কম; তাপের হিসাবেও ঘনত্ব আসে না।',
        opt_6_5_4c: 'আপেক্ষিক তাপ কম হলে পানি তাড়াতাড়ি গরম হতো।',
        opt_6_5_4d: 'পানির গলনাঙ্ক 0°C; এর সাথে উত্তপ্ত হওয়ার সময়ের সম্পর্ক নেই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 178,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_5_mcq_5',
    topicId: 'top_ssc_physics_ch6_5',
    type: 'MCQ',
    stem: '500 g ভরের একটি তামার পাত্রের তাপমাত্রা 10 K বাড়াতে 2000 J তাপ লাগে। তামার আপেক্ষিক তাপ কত?',
    options: [
      { id: 'opt_6_5_5a', text: '200 J/(kg·K)', isCorrect: false },
      { id: 'opt_6_5_5b', text: '400 J/(kg·K)', isCorrect: true },
      { id: 'opt_6_5_5c', text: '800 J/(kg·K)', isCorrect: false },
      { id: 'opt_6_5_5d', text: '1000 J/(kg·K)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 400 J/(kg·K)।',
      coreConcept: 'আপেক্ষিক তাপ $s = \\frac{Q}{m \\Delta T}$।',
      stepDerivation: `ভর $m = 500\\text{ g} = 0.5\\text{ kg}$, $Q = 2000\\text{ J}$, $\\Delta T = 10\\text{ K}$।
$$s = \\frac{2000}{0.5 \\times 10} = \\frac{2000}{5} = 400\\text{ J/(kg}\\cdot\\text{K)}$$`,
      distractorAnalysis: {
        opt_6_5_5a: 'ভর 0.5 kg-এর বদলে 1 kg ধরলে 200 আসে।',
        opt_6_5_5c: 'ভর 0.25 kg ধরলে 800 আসে।',
        opt_6_5_5d: 'ΔT = 10 K-এর বদলে 4 K ধরলে 1000 আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 178,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_5_mcq_6',
    topicId: 'top_ssc_physics_ch6_5',
    type: 'MCQ',
    stem: 'সমান ভরের তামা (s = 400), লোহা (s = 450) ও সোনাকে (s = 230) সমান তাপ দিলে কার তাপমাত্রা সবচেয়ে বেশি বাড়বে? (s-এর একক J kg⁻¹K⁻¹)',
    options: [
      { id: 'opt_6_5_6a', text: 'তামা', isCorrect: false },
      { id: 'opt_6_5_6b', text: 'লোহা', isCorrect: false },
      { id: 'opt_6_5_6c', text: 'সোনা', isCorrect: true },
      { id: 'opt_6_5_6d', text: 'সবার সমান', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সোনা।',
      coreConcept: '$\\Delta T = \\frac{Q}{ms}$। সমান ভর ও তাপে তাপমাত্রা বৃদ্ধি আপেক্ষিক তাপের ব্যস্তানুপাতিক ($\\Delta T \\propto \\frac{1}{s}$)। যার আপেক্ষিক তাপ সবচেয়ে কম, তার তাপমাত্রা সবচেয়ে বেশি দ্রুত বাড়বে।',
      stepDerivation: 'সোনার আপেক্ষিক তাপ (230) তিনটির মধ্যে সবচেয়ে কম, তাই একই তাপে সোনার তাপমাত্রা সবচেয়ে বেশি বাড়ে।',
      distractorAnalysis: {
        opt_6_5_6a: 'তামার আপেক্ষিক তাপ সোনার চেয়ে বেশি, তাই তাপমাত্রা কম বাড়বে।',
        opt_6_5_6b: 'লোহার আপেক্ষিক তাপ সবচেয়ে বেশি, তাই তাপমাত্রা সবচেয়ে কম বাড়বে।',
        opt_6_5_6d: 'আপেক্ষিক তাপ আলাদা, তাই তাপমাত্রা সমান বাড়বে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 178,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_5_cq_1',
    topicId: 'top_ssc_physics_ch6_5',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: একটি হালকা পাত্রে $20^\\circ\\text{C}$ তাপমাত্রার $1.5\\text{ kg}$ পানি আছে। $1000\\text{ W}$ ক্ষমতার একটি নিমজ্জন হিটার দিয়ে $5$ মিনিট তাপ দেওয়া হলো। হিটারের তাপের $84\\%$ পানি পায়, বাকিটা চারপাশে ছড়িয়ে যায়। (পানির আপেক্ষিক তাপ $4200\\text{ J kg}^{-1}\\text{K}^{-1}$)',
    options: null,
    explanation: {
      directAnswer: 'গ. $5$ মিনিট পর তাপমাত্রা $60^\\circ\\text{C}$। ঘ. ফুটতে আরও $5$ মিনিট লাগবে; তাপের ক্ষয় তাপমাত্রার সাথে বাড়ে বলে বাস্তবে কিছুটা বেশি সময় লাগবে।',
      coreConcept: 'বৈদ্যুতিক শক্তি রূপান্তর $W = Pt$, কার্যকর তাপ $Q = \\eta Pt$, এবং পানির তাপমাত্রা বৃদ্ধি $Q = ms\\Delta T$।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 178,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'একক ভর ও $1\\text{ K}$ তাপমাত্রা বৃদ্ধির উল্লেখে ১।' },
      kha: { mark: 2, criteria: 'পানির আপেক্ষিক তাপ বেশি বললে ১; অল্প তাপমাত্রা বৃদ্ধিতে বেশি তাপ নেওয়ার যুক্তিতে ১।' },
      ga: { mark: 3, criteria: 'পানির নেওয়া তাপ $252000\\text{ J}$-এ ১; $\\Delta T = 40\\text{ K}$-এ ১; $60^\\circ\\text{C}$-এ ১।' },
      gha: { mark: 4, criteria: 'মোট তাপ $504000\\text{ J}$-এ ১; আর $5$ মিনিট লাগবে বললে ১; তাপমাত্রার সাথে ক্ষয় বাড়ার যুক্তিতে ১; বাস্তবে বেশি সময়ের সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.6: ক্যালোরিমিতির মূলনীতি [top_ssc_physics_ch6_6]
  {
    id: 'q_ch6_6_mcq_1',
    topicId: 'top_ssc_physics_ch6_6',
    type: 'MCQ',
    stem: 'ক্যালোরিমিতির মূলনীতি কোন নীতির ওপর দাঁড়িয়ে আছে?',
    options: [
      { id: 'opt_6_6_1a', text: 'ভরবেগের সংরক্ষণশীলতা', isCorrect: false },
      { id: 'opt_6_6_1b', text: 'শক্তির সংরক্ষণশীলতা', isCorrect: true },
      { id: 'opt_6_6_1c', text: 'ভরের সংরক্ষণশীলতা', isCorrect: false },
      { id: 'opt_6_6_1d', text: 'নিউটনের তৃতীয় সূত্র', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: শক্তির সংরক্ষণশীলতা।',
      coreConcept: 'তাপ এক ধরনের শক্তি। তাপ নষ্ট না হলে উত্তপ্ত বস্তুর ছেড়ে দেওয়া তাপ = শীতল বস্তুর নেওয়া তাপ।',
      stepDerivation: '$$m_1 s_1 (T_1 - T) = m_2 s_2 (T - T_2)$$',
      distractorAnalysis: {
        opt_6_6_1a: 'ভরবেগের সংরক্ষণ সংঘর্ষের হিসাবে লাগে।',
        opt_6_6_1c: 'ভর একই থাকে ঠিকই, কিন্তু এখানে হিসাব হয় তাপের।',
        opt_6_6_1d: 'তৃতীয় সূত্র ক্রিয়া ও প্রতিক্রিয়া বল নিয়ে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 179,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_6_mcq_2',
    topicId: 'top_ssc_physics_ch6_6',
    type: 'MCQ',
    stem: '80°C তাপমাত্রার 1 kg পানির সাথে 20°C তাপমাত্রার 1 kg পানি মেশালে মিশ্রণের চূড়ান্ত তাপমাত্রা কত হবে?',
    options: [
      { id: 'opt_6_6_2a', text: '40°C', isCorrect: false },
      { id: 'opt_6_6_2b', text: '50°C', isCorrect: true },
      { id: 'opt_6_6_2c', text: '60°C', isCorrect: false },
      { id: 'opt_6_6_2d', text: '100°C', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 50°C।',
      coreConcept: 'একই পদার্থের সমভর মিশ্রিত করলে চূড়ান্ত তাপমাত্রা আদি তাপমাত্রাদ্বয়ের গড়ের সমান হয়।',
      stepDerivation: `$m_1 = m_2 = 1\\text{ kg}$, $s_1 = s_2$।
$$T_f = \\frac{T_1 + T_2}{2} = \\frac{80 + 20}{2} = 50^\\circ\\text{C}$$`,
      distractorAnalysis: {
        opt_6_6_2a: '40 হলো 20°C-এর দ্বিগুণ; মাঝামাঝি মান নয়।',
        opt_6_6_2c: '60 হলো দুই তাপমাত্রার পার্থক্য।',
        opt_6_6_2d: '100 হলো দুই তাপমাত্রার যোগফল; মিশ্রণ গরম পানির চেয়ে বেশি গরম হতে পারে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 180,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_6_mcq_3',
    topicId: 'top_ssc_physics_ch6_6',
    type: 'MCQ',
    stem: '120°C তাপমাত্রায় উত্তপ্ত 10 gm লোহা 30°C তাপমাত্রার 1 kg পানিতে ছেড়ে দেওয়া হলো। চূড়ান্ত তাপমাত্রা প্রায় কত? (লোহার s = 450, পানির s = 4200 J kg⁻¹K⁻¹)',
    options: [
      { id: 'opt_6_6_3a', text: '30.1°C', isCorrect: true },
      { id: 'opt_6_6_3b', text: '75°C', isCorrect: false },
      { id: 'opt_6_6_3c', text: '31.0°C', isCorrect: false },
      { id: 'opt_6_6_3d', text: '29.9°C', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 30.1°C।',
      coreConcept: 'লোহার ছেড়ে দেওয়া তাপ = পানির নেওয়া তাপ।',
      stepDerivation: `$$0.01 \\times 450 \\times (120 - T) = 1 \\times 4200 \\times (T - 30)$$
$$540 - 4.5T = 4200T - 126000$$
$$T = \\frac{126540}{4204.5} \\approx 30.1^\\circ\\text{C}$$`,
      distractorAnalysis: {
        opt_6_6_3b: 'দুই তাপমাত্রার গড় নিলে 75 আসে; ভর ও আপেক্ষিক তাপ আলাদা, তাই গড় খাটে না।',
        opt_6_6_3c: 'লোহার ভর 0.01 kg-এর বদলে 0.1 kg ধরলে প্রায় 31.0 আসে।',
        opt_6_6_3d: 'পানি তাপ পায়, তাই তাপমাত্রা 30°C-এর নিচে নামতে পারে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 181,
      },
      proTipShortcut: 'পানির তাপ ধারণক্ষমতা অনেক বেশি, তাই পানির তাপমাত্রা সামান্যই বাড়ে।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_6_mcq_4',
    topicId: 'top_ssc_physics_ch6_6',
    type: 'MCQ',
    stem: '0°C তাপমাত্রার 100 g বরফকে 0°C তাপমাত্রার 100 g পানিতে মেশালে কী ঘটবে?',
    options: [
      { id: 'opt_6_6_4a', text: 'সবটুকু বরফ গলে পানি হবে', isCorrect: false },
      { id: 'opt_6_6_4b', text: 'সবটুকু পানি জমে বরফ হবে', isCorrect: false },
      { id: 'opt_6_6_4c', text: 'বরফ ও পানি একই পরিমাণে থাকবে', isCorrect: true },
      { id: 'opt_6_6_4d', text: 'তাপমাত্রা 0°C-এর নিচে নামবে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বরফ ও পানি একই পরিমাণে থাকবে।',
      coreConcept: 'তাপ যায় শুধু তাপমাত্রার পার্থক্য থাকলে। এখানে দুটিই 0°C।',
      stepDerivation: 'তাপের আদান-প্রদান নেই, তাই কোনো বরফ গলে না, কোনো পানিও জমে না; মিশ্রণ 0°C-তেই থাকে।',
      distractorAnalysis: {
        opt_6_6_4a: 'গলতে সুপ্ততাপ লাগে, কিন্তু 0°C পানি থেকে তাপ আসবে না।',
        opt_6_6_4b: 'জমতে হলে পানিকে তাপ ছাড়তে হবে; সমান তাপমাত্রার বরফ তা নেবে না।',
        opt_6_6_4d: 'তাপ না গেলে তাপমাত্রাও বদলায় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 179,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_6_mcq_5',
    topicId: 'top_ssc_physics_ch6_6',
    type: 'MCQ',
    stem: '30°C তাপমাত্রার 1 liter পানিতে 0°C তাপমাত্রার 100 gm বরফ ছাড়া হলো। সবটুকু বরফ গলার পর পানির তাপমাত্রা কত হবে? (L = 334 kJ/kg, s = 4200 J kg⁻¹K⁻¹)',
    options: [
      { id: 'opt_6_6_5a', text: '27.3°C', isCorrect: false },
      { id: 'opt_6_6_5b', text: '20°C', isCorrect: true },
      { id: 'opt_6_6_5c', text: '22°C', isCorrect: false },
      { id: 'opt_6_6_5d', text: '0°C', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 20°C।',
      coreConcept: 'গরম পানির ছেড়ে দেওয়া তাপ দুই কাজে লাগে: বরফ গলানো এবং গলা পানিকে চূড়ান্ত তাপমাত্রায় তোলা।',
      stepDerivation: `$$m_1 L + m_1 s T = m_2 s (30 - T)$$
$$T = \\frac{30 \\times 1 \\times 4200 - 0.1 \\times 334000}{(1 + 0.1) \\times 4200} = \\frac{92600}{4620} \\approx 20^\\circ\\text{C}$$`,
      distractorAnalysis: {
        opt_6_6_5a: 'সুপ্ততাপ বাদ দিয়ে শুধু 0°C পানি মেশানোর হিসাব করলে 27.3 আসে।',
        opt_6_6_5c: 'গলে যাওয়া 0.1 kg পানির উত্তপ্ত হওয়ার তাপ বাদ দিলে 22 আসে।',
        opt_6_6_5d: 'পানির তাপ বরফ গলানোর পরও বেঁচে থাকে, তাই 0°C হবে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 180,
      },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_6_cq_1',
    topicId: 'top_ssc_physics_ch6_6',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: একটি পাত্রে $40^\\circ\\text{C}$ তাপমাত্রার $300\\text{ g}$ পানি আছে। তাতে $0^\\circ\\text{C}$ তাপমাত্রার $40\\text{ g}$ বরফ দেওয়া হলো। পাত্রের নেওয়া তাপ ও বাইরের ক্ষয় নগণ্য। (বরফ গলনের সুপ্ততাপ $334\\text{ kJ/kg}$, পানির আপেক্ষিক তাপ $4200\\text{ J kg}^{-1}\\text{K}^{-1}$)',
    options: null,
    explanation: {
      directAnswer: 'গ. বরফ গলাতে $13360\\text{ J}$ লাগে, পানি সর্বোচ্চ $50400\\text{ J}$ দিতে পারে, তাই সব বরফ গলবে। ঘ. শেষ তাপমাত্রা প্রায় $25.94^\\circ\\text{C}$; $0^\\circ\\text{C}$-এর পানি দিলে $35.29^\\circ\\text{C}$ হতো।',
      coreConcept: 'বর্জিত তাপ = গৃহীত তাপ; বরফের ক্ষেত্রে গলনের সুপ্ততাপ আলাদা করে ধরতে হয়।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 180,
      },
      proTipShortcut: 'আগে দেখো পানির ছাড়া তাপে সব বরফ গলে কি না, তারপর শেষ তাপমাত্রার সমীকরণ লেখো।',
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'বর্জিত তাপ ও গৃহীত তাপ সমান এবং বাইরে তাপ না যাওয়ার শর্তে ১।' },
      kha: { mark: 2, criteria: 'বরফ গলতে সুপ্ততাপ নেয় বললে ১; ঠান্ডা পানির সাথে তুলনায় ১।' },
      ga: { mark: 3, criteria: 'বরফ গলার তাপ $13360\\text{ J}$-এ ১; পানির ছাড়া সর্বোচ্চ তাপ $50400\\text{ J}$-এ ১; তুলনা করে সব বরফ গলার সিদ্ধান্তে ১।' },
      gha: { mark: 4, criteria: 'তাপের সমীকরণে সুপ্ততাপ ধরলে ১; $25.94^\\circ\\text{C}$-এ ১; $35.29^\\circ\\text{C}$-এ ১; সুপ্ততাপ দিয়ে পার্থক্য ব্যাখ্যায় ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.7: গলনাঙ্ক ও স্ফুটনাঙ্কের ওপর চাপের প্রভাব [top_ssc_physics_ch6_7]
  {
    id: 'q_ch6_7_mcq_1',
    topicId: 'top_ssc_physics_ch6_7',
    type: 'MCQ',
    stem: 'চাপ বাড়ালে বরফের গলনাঙ্কের কী পরিবর্তন ঘটে?',
    options: [
      { id: 'opt_6_7_1a', text: 'গলনাঙ্ক বাড়ে', isCorrect: false },
      { id: 'opt_6_7_1b', text: 'গলনাঙ্ক কমে', isCorrect: true },
      { id: 'opt_6_7_1c', text: 'গলনাঙ্ক অপরিবর্তিত থাকে', isCorrect: false },
      { id: 'opt_6_7_1d', text: 'গলনাঙ্ক ১০০°C হয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: গলনাঙ্ক কমে।',
      coreConcept: 'চাপ দিলে বরফের গলনাঙ্ক 0°C-এর নিচে নেমে যায়, তাই বরফের নিজের তাপমাত্রাতেই চাপ পড়া জায়গাটি গলে।',
      stepDerivation: 'চাপ সরিয়ে নিলে গলনাঙ্ক আগের মানে ফেরে, গলা পানি আবার জমে বরফ হয়।',
      distractorAnalysis: {
        opt_6_7_1a: 'বরফের ক্ষেত্রে উল্টো ঘটে: চাপে গলনাঙ্ক কমে।',
        opt_6_7_1c: 'চাপ বদলালে গলনাঙ্কও বদলায়।',
        opt_6_7_1d: '100°C প্রমাণ চাপে পানির স্ফুটনাঙ্ক, গলনাঙ্ক নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 181,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_7_mcq_2',
    topicId: 'top_ssc_physics_ch6_7',
    type: 'MCQ',
    stem: 'দুই টুকরা বরফকে একসাথে চেপে ধরে ছেড়ে দিলে জোড়া লেগে যায় কেন?',
    options: [
      { id: 'opt_6_7_2a', text: 'চাপে বরফের ভর বেড়ে টুকরা দুটি ভারী হয়', isCorrect: false },
      { id: 'opt_6_7_2b', text: 'চাপে তাপ তৈরি হয়ে দুটি টুকরাই পুরো গলে', isCorrect: false },
      { id: 'opt_6_7_2c', text: 'চাপে জোড়ার জায়গা গলে, চাপ সরালে আবার জমে', isCorrect: true },
      { id: 'opt_6_7_2d', text: 'চাপে গলনাঙ্ক বেড়ে টুকরা দুটি আরও শক্ত হয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: চাপে জোড়ার জায়গা গলে, চাপ সরালে আবার জমে।',
      coreConcept: 'চাপে গলনাঙ্ক কমে, চাপ সরালে আগের মানে ফেরে।',
      stepDerivation: 'চাপ → জোড়ার জায়গায় গলনাঙ্ক কমে → সেখানে বরফ গলে → চাপ সরে → গলনাঙ্ক আবার 0°C → পানি জমে দুই টুকরা এক হয়। একে পুনঃশিলীভবনও বলা হয়।',
      distractorAnalysis: {
        opt_6_7_2a: 'চাপ দিলে ভর বাড়ে না।',
        opt_6_7_2b: 'শুধু চাপ পড়া জায়গাটুকু গলে, পুরো টুকরা নয়।',
        opt_6_7_2d: 'বরফে চাপ দিলে গলনাঙ্ক বাড়ে না, কমে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 181,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_7_mcq_3',
    topicId: 'top_ssc_physics_ch6_7',
    type: 'MCQ',
    stem: 'প্রেশার কুকারে রান্না তাড়াতাড়ি হয় কেন?',
    options: [
      { id: 'opt_6_7_3a', text: 'বেশি চাপে পানির স্ফুটনাঙ্ক কমে যায়', isCorrect: false },
      { id: 'opt_6_7_3b', text: 'বেশি চাপে পানির স্ফুটনাঙ্ক বেড়ে যায়', isCorrect: true },
      { id: 'opt_6_7_3c', text: 'বেশি চাপে পানির আপেক্ষিক তাপ কমে', isCorrect: false },
      { id: 'opt_6_7_3d', text: 'বেশি চাপে পানি ফোটা শুরুই হয় না', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বেশি চাপে পানির স্ফুটনাঙ্ক বেড়ে যায়।',
      coreConcept: 'কুকার নিশ্ছিদ্র পাত্র। বাষ্প আটকে চাপ বাড়ায়, চাপ বাড়লে স্ফুটনাঙ্ক বাড়ে।',
      stepDerivation: 'খোলা পাত্রে পানি 100°C-এর বেশি গরম হয় না। কুকারে পানি আরও বেশি তাপমাত্রায় ফোটে, তাই খাবার তাড়াতাড়ি সেদ্ধ হয়।',
      distractorAnalysis: {
        opt_6_7_3a: 'স্ফুটনাঙ্ক কমলে তাপমাত্রা কম থাকত, রান্নায় বেশি সময় লাগত।',
        opt_6_7_3c: 'রান্নার গতি এখানে তাপমাত্রা ঠিক করে, আপেক্ষিক তাপের পরিবর্তন নয়।',
        opt_6_7_3d: 'পানি ফোটে, তবে বেশি তাপমাত্রায়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 182,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_7_mcq_4',
    topicId: 'top_ssc_physics_ch6_7',
    type: 'MCQ',
    stem: 'সমুদ্রপৃষ্ঠে খোলা পাত্রে পানি 100°C-এ ফোটে। উঁচু পর্বতের চূড়ায় খোলা পাত্রে পানি কখন ফুটবে?',
    options: [
      { id: 'opt_6_7_4a', text: 'ঠিক 100°C-এ', isCorrect: false },
      { id: 'opt_6_7_4b', text: '100°C-এর বেশি তাপমাত্রায়', isCorrect: false },
      { id: 'opt_6_7_4c', text: '100°C-এর কম তাপমাত্রায়', isCorrect: true },
      { id: 'opt_6_7_4d', text: 'কখনোই ফুটবে না', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 100°C-এর কম তাপমাত্রায়।',
      coreConcept: 'চাপ কম হলে স্ফুটনাঙ্ক কমে যায়।',
      stepDerivation: 'উচ্চতার সাথে বাতাসের চাপ কমে, তাই পানি তুলনামূলকভাবে কম তাপমাত্রায় ফুটতে থাকে।',
      distractorAnalysis: {
        opt_6_7_4a: 'স্ফুটনাঙ্ক চাপের ওপর নির্ভর করে, আর চূড়ায় চাপ কম।',
        opt_6_7_4b: 'চাপ বেশি হলে এমন হতো; চূড়ায় চাপ কম।',
        opt_6_7_4d: 'চাপ কম হলে পানি বরং আগে ফোটে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 182,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_7_mcq_5',
    topicId: 'top_ssc_physics_ch6_7',
    type: 'MCQ',
    stem: 'বরফখণ্ডের ওপর একটি তার রেখে তার দুই পাশে ওজন ঝোলানো হলো। তারটি বরফ ভেদ করে বেরিয়ে যাওয়ার পর কী দেখা যাবে?',
    options: [
      { id: 'opt_6_7_5a', text: 'বরফ কেটে দুই টুকরো হয়ে গেছে', isCorrect: false },
      { id: 'opt_6_7_5b', text: 'বরফ অখণ্ড এক টুকরোই আছে', isCorrect: true },
      { id: 'opt_6_7_5c', text: 'বরফ পুরোটা গলে পানি হয়ে গেছে', isCorrect: false },
      { id: 'opt_6_7_5d', text: 'তারটি বরফের মাঝখানে আটকে গেছে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বরফ অখণ্ড এক টুকরোই আছে।',
      coreConcept: 'তারের নিচে চাপ বেশি, গলনাঙ্ক কমে বরফ গলে; তার নেমে গেলে ওপরের পানির চাপ কমে, আবার জমে।',
      stepDerivation: 'তার যত নামে, নিচে গলা আর ওপরে জমা একসাথে চলতে থাকে। তাই তার বেরিয়ে গেলেও বরফ এক খণ্ডই থাকে।',
      distractorAnalysis: {
        opt_6_7_5a: 'দেখে তা-ই মনে হয়, কিন্তু তারের ওপরের পানি আবার জমে জোড়া লেগে যায়।',
        opt_6_7_5c: 'শুধু তারের ঠিক নিচের সরু অংশ গলে, পুরো বরফ নয়।',
        opt_6_7_5d: 'তারের নিচের বরফ গলতে থাকে, তাই তার নামতেই থাকে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 182,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_7_cq_1',
    topicId: 'top_ssc_physics_ch6_7',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: একটি খোলা পাত্র ও একটি প্রেশার কুকারে সমান পরিমাণ পানি ও ডাল নিয়ে একই চুলায় একই আঁচে রান্না বসানো হলো। খোলা পাত্রে পানি $100^\\circ\\text{C}$-এ ফুটে ১৫ মিনিটে শেষ হয়ে গেল, কিন্তু ডাল শক্ত রয়ে গেল। প্রেশার কুকারে পানি প্রায় $120^\\circ\\text{C}$-এ ফোটে; সেখানে ১২ মিনিটেই ডাল ভালোভাবে সেদ্ধ হলো।',
    options: null,
    explanation: {
      directAnswer: 'গ. আবদ্ধ বাষ্পে চাপ বাড়ে, তাই পানির স্ফুটনাঙ্ক বেড়ে প্রায় $120^\\circ\\text{C}$ হয়। ঘ. কুকারে ডাল $20^\\circ\\text{C}$ বেশি তাপমাত্রায় থাকে এবং বাষ্প বেরোয় না, তাই কম সময়ে সেদ্ধ হয়।',
      coreConcept: 'চাপের সাথে স্ফুটনাঙ্কের প্রত্যক্ষ সম্পর্ক এবং রান্নায় তাপমাত্রার প্রভাব।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 182,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'নির্দিষ্ট চাপ ও ফোটার তাপমাত্রার উল্লেখে ১।' },
      kha: { mark: 2, criteria: 'কম চাপে স্ফুটনাঙ্ক কমে বললে ১; কম তাপমাত্রায় সেদ্ধ ধীরে হওয়ার যুক্তিতে ১।' },
      ga: { mark: 3, criteria: 'বাষ্প আটকে চাপ বাড়ার কথায় ১; চাপ বাড়লে স্ফুটনাঙ্ক বাড়ার কারণে ১; উদ্দীপকের $120^\\circ\\text{C}$-এর সাথে মেলালে ১।' },
      gha: { mark: 4, criteria: 'খোলা পাত্রে তাপমাত্রা $100^\\circ\\text{C}$-এ আটকে থাকার কথায় ১; অতিরিক্ত তাপ বাষ্পে যাওয়ার যুক্তিতে ১; কুকারের বেশি তাপমাত্রার সাথে তুলনায় ১; সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.5: আপেক্ষিক তাপ ও তাপ ধারণক্ষমতা [top_ssc_physics_ch6_5]
  {
    id: 'q_ch6_5_mcq_7',
    topicId: 'top_ssc_physics_ch6_5',
    type: 'MCQ',
    stem: 'আপেক্ষিক তাপের আন্তর্জাতিক (SI) একক কোনটি?',
    options: [
      { id: 'opt_6_5_7a', text: 'J K⁻¹', isCorrect: false },
      { id: 'opt_6_5_7b', text: 'J kg⁻¹K⁻¹', isCorrect: true },
      { id: 'opt_6_5_7c', text: 'cal kg⁻¹', isCorrect: false },
      { id: 'opt_6_5_7d', text: 'J kg K', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: J kg⁻¹K⁻¹।',
      coreConcept: '$s = \\frac{Q}{m\\Delta T}$ সূত্র থেকে একক পাওয়া যায় $\\frac{\\text{J}}{\\text{kg}\\cdot\\text{K}} = \\text{J/(kg}\\cdot\\text{K)}$।',
      distractorAnalysis: {
        opt_6_5_7a: 'এটি তাপ ধারণক্ষমতার একক।',
        opt_6_5_7c: 'ক্যালরি SI একক নয়, তাপমাত্রার এককও এখানে নেই।',
        opt_6_5_7d: 'ভর ও তাপমাত্রা হরে থাকবে, লবে নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 178,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_5_mcq_8',
    topicId: 'top_ssc_physics_ch6_5',
    type: 'MCQ',
    stem: '10 kg সোনার তাপ ধারণক্ষমতা কত? (সোনার আপেক্ষিক তাপ 230 J kg⁻¹K⁻¹)',
    options: [
      { id: 'opt_6_5_8a', text: '23 J K⁻¹', isCorrect: false },
      { id: 'opt_6_5_8b', text: '2300 J K⁻¹', isCorrect: true },
      { id: 'opt_6_5_8c', text: '42000 J K⁻¹', isCorrect: false },
      { id: 'opt_6_5_8d', text: '230 J K⁻¹', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 2300 J K⁻¹।',
      coreConcept: 'তাপ ধারণক্ষমতা = ভর × আপেক্ষিক তাপ।',
      stepDerivation: '$$C = ms = 10 \\times 230 = 2300\\text{ J K}^{-1}$$',
      distractorAnalysis: {
        opt_6_5_8a: 'ভর দিয়ে গুণ না করে ভাগ করলে 23 আসে।',
        opt_6_5_8c: 'এটি 10 kg পানির তাপ ধারণক্ষমতা।',
        opt_6_5_8d: 'এটি 1 kg সোনার তাপ ধারণক্ষমতা।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 179,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.6: ক্যালোরিমিতির মূলনীতি [top_ssc_physics_ch6_6]
  {
    id: 'q_ch6_6_mcq_6',
    topicId: 'top_ssc_physics_ch6_6',
    type: 'MCQ',
    stem: '75°C তাপমাত্রার 2 liter পানিতে 20°C তাপমাত্রার 1 liter পানি যোগ করলে চূড়ান্ত তাপমাত্রা প্রায় কত হবে?',
    options: [
      { id: 'opt_6_6_6a', text: '47.5°C', isCorrect: false },
      { id: 'opt_6_6_6b', text: '56.7°C', isCorrect: true },
      { id: 'opt_6_6_6c', text: '38.3°C', isCorrect: false },
      { id: 'opt_6_6_6d', text: '65°C', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 56.7°C।',
      coreConcept: 'একই পদার্থ মেশালে চূড়ান্ত তাপমাত্রা ভর অনুযায়ী ভারযুক্ত গড়।',
      stepDerivation: '$$T = \\frac{2 \\times 75 + 1 \\times 20}{2 + 1} = \\frac{170}{3} \\approx 56.7^\\circ\\text{C}$$',
      distractorAnalysis: {
        opt_6_6_6a: 'ভর না দেখে দুই তাপমাত্রার গড় নিলে 47.5 আসে।',
        opt_6_6_6c: 'গরম ও ঠান্ডা পানির ভর উল্টে ধরলে 38.3 আসে।',
        opt_6_6_6d: 'আন্দাজে গরম পানির কাছাকাছি ধরা হয়েছে; হিসাবে 56.7 আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 180,
      },
      proTipShortcut: 'গরম পানির ভর বেশি, তাই চূড়ান্ত তাপমাত্রা গরমের দিকে ঝুঁকে থাকে।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_6_mcq_7',
    topicId: 'top_ssc_physics_ch6_6',
    type: 'MCQ',
    stem: 'গোসলের বালতির ঠান্ডা পানিতে ফুটন্ত গরম পানি ঢাললে কী ঘটে?',
    options: [
      { id: 'opt_6_6_7a', text: 'শুধু গরম পানির তাপমাত্রা কমে', isCorrect: false },
      { id: 'opt_6_6_7b', text: 'গরম পানির কমে, ঠান্ডা পানির বাড়ে', isCorrect: true },
      { id: 'opt_6_6_7c', text: 'শুধু ঠান্ডা পানির তাপমাত্রা বাড়ে', isCorrect: false },
      { id: 'opt_6_6_7d', text: 'দুটিরই তাপমাত্রা একটু একটু বাড়ে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: গরম পানির কমে, ঠান্ডা পানির বাড়ে।',
      coreConcept: 'তাপ গরম পানি থেকে ঠান্ডা পানিতে যায়, যতক্ষণ না পুরো পানির তাপমাত্রা সমান হয়।',
      stepDerivation: 'গরম পানি যতটুকু তাপ ছাড়ে, ঠান্ডা পানি ঠিক ততটুকু নেয়। শেষে পুরো বালতির পানি মাঝামাঝি একটি তাপমাত্রায় আসে।',
      distractorAnalysis: {
        opt_6_6_7a: 'গরম পানির ছেড়ে দেওয়া তাপ ঠান্ডা পানি নেয়, তাই তার তাপমাত্রা বাড়ে।',
        opt_6_6_7c: 'ঠান্ডা পানি যে তাপ পায় তা গরম পানি হারায়।',
        opt_6_6_7d: 'দুটিরই বাড়লে বাড়তি শক্তি কোথা থেকে আসত?',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 179,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.7: গলনাঙ্ক ও স্ফুটনাঙ্কের ওপর চাপের প্রভাব [top_ssc_physics_ch6_7]
  {
    id: 'q_ch6_7_mcq_6',
    topicId: 'top_ssc_physics_ch6_7',
    type: 'MCQ',
    stem: 'তরলের ওপর চাপ ও তার স্ফুটনাঙ্কের সম্পর্ক কোনটি?',
    options: [
      { id: 'opt_6_7_6a', text: 'চাপ বাড়লে স্ফুটনাঙ্ক কমে', isCorrect: false },
      { id: 'opt_6_7_6b', text: 'চাপ বাড়লে স্ফুটনাঙ্ক বাড়ে', isCorrect: true },
      { id: 'opt_6_7_6c', text: 'চাপ কমলে স্ফুটনাঙ্ক বাড়ে', isCorrect: false },
      { id: 'opt_6_7_6d', text: 'চাপ স্ফুটনাঙ্ক বদলায় না', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: চাপ বাড়লে স্ফুটনাঙ্ক বাড়ে।',
      coreConcept: 'চাপ কম হলে স্ফুটনাঙ্ক কমে যায়, চাপ বেশি হলে স্ফুটনাঙ্ক বেড়ে যায়।',
      stepDerivation: 'ফোটার সময় তরলের অণুকে বাইরের চাপ ঠেলে বের হতে হয়। চাপ বেশি হলে এ জন্য বেশি তাপমাত্রা লাগে।',
      distractorAnalysis: {
        opt_6_7_6a: 'বরফের গলনাঙ্কের সাথে গুলিয়ে ফেললে এমন মনে হয়; স্ফুটনাঙ্ক চাপের সাথে বাড়ে।',
        opt_6_7_6c: 'চাপ কমলে স্ফুটনাঙ্ক কমে, যেমন পর্বতের চূড়ায়।',
        opt_6_7_6d: 'পর্বতের চূড়া আর প্রেশার কুকার দেখায় যে চাপে স্ফুটনাঙ্ক বদলায়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 182,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_7_mcq_7',
    topicId: 'top_ssc_physics_ch6_7',
    type: 'MCQ',
    stem: 'প্রেশার কুকারকে নিশ্ছিদ্র করে বানানো হয় কেন?',
    options: [
      { id: 'opt_6_7_7a', text: 'বাইরের ঠান্ডা বাতাস যেন ভেতরে ঢুকতে না পারে', isCorrect: false },
      { id: 'opt_6_7_7b', text: 'ভেতরের বাষ্প আটকে থেকে যেন চাপ বাড়াতে পারে', isCorrect: true },
      { id: 'opt_6_7_7c', text: 'ভেতরের পানি যেন কোনোভাবেই বাষ্প হতে না পারে', isCorrect: false },
      { id: 'opt_6_7_7d', text: 'ভেতরের চাপ যেন বাইরের চাপের চেয়ে কম থাকে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ভেতরের বাষ্প আটকে থেকে যেন চাপ বাড়াতে পারে।',
      coreConcept: 'আটকে থাকা বাষ্প চাপ বাড়ায়, চাপ বাড়লে পানির স্ফুটনাঙ্ক বাড়ে।',
      stepDerivation: 'নিশ্ছিদ্র পাত্র → বাষ্প আবদ্ধ → চাপ বৃদ্ধি → স্ফুটনাঙ্ক বৃদ্ধি → বেশি তাপমাত্রায় রান্না। বাড়তি বাষ্প বের করার জন্য কুকারে ভালভ থাকে; ভেতরে চাপ থাকতে ঢাকনা খোলা বিপজ্জনক।',
      distractorAnalysis: {
        opt_6_7_7a: 'ভেতরের চাপ বেশি, তাই বাতাস ঢোকার প্রশ্ন নেই; মূল কাজ চাপ বাড়ানো।',
        opt_6_7_7c: 'বাষ্প তৈরি হয় বলেই চাপ বাড়ে।',
        opt_6_7_7d: 'চাপ কম হলে স্ফুটনাঙ্ক কমত, রান্না ধীর হতো।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 182,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_7_mcq_8',
    topicId: 'top_ssc_physics_ch6_7',
    type: 'MCQ',
    stem: 'চাপ বাড়িয়ে গ্যাসকে তরল করার সময় কোন ব্যবস্থাটি রাখতে হয়?',
    options: [
      { id: 'opt_6_7_8a', text: 'বাইরে থেকে আরও তাপ দেওয়ার ব্যবস্থা', isCorrect: false },
      { id: 'opt_6_7_8b', text: 'সৃষ্ট তাপ সরিয়ে নেওয়ার ব্যবস্থা', isCorrect: true },
      { id: 'opt_6_7_8c', text: 'গ্যাসের সাথে পানি মেশানোর ব্যবস্থা', isCorrect: false },
      { id: 'opt_6_7_8d', text: 'গ্যাসের আয়তন বাড়ানোর ব্যবস্থা', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সৃষ্ট তাপ সরিয়ে নেওয়ার ব্যবস্থা।',
      coreConcept: 'চাপ দিলে খুব বেশি শীতল না করেও গ্যাস তরল করা যায়, কিন্তু তখন অনেক তাপ সৃষ্টি হয়।',
      stepDerivation: 'গ্যাসকে চাপতে কাজ করতে হয়, আবার তরল হওয়ার সময় সুপ্ততাপও বের হয়। এই তাপ না সরালে গ্যাস গরম হয়ে তরল হতে চায় না।',
      distractorAnalysis: {
        opt_6_7_8a: 'তাপ দিলে অণুর গতি বাড়ে, তরল হওয়া কঠিন হয়।',
        opt_6_7_8c: 'গ্যাস তরল করতে পানি মেশাতে হয় না।',
        opt_6_7_8d: 'চাপ দিলে আয়তন কমে; বাড়ালে চাপ কমে যেত।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 182,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
