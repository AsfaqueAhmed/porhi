import { ContentStatus } from '@prisma/client';
import { chapter6Batch2Questions } from './seed-chapter-6-questions-batch2';
import { chapter6Batch3Questions } from './seed-chapter-6-questions-batch3';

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

const batch1Questions: QuestionData[] = [
  // Topic 6.1: তাপ ও তাপমাত্রা (Heat and Temperature) [top_ssc_physics_ch6_1]
  {
    id: 'q_ch6_1_mcq_1',
    topicId: 'top_ssc_physics_ch6_1',
    type: 'MCQ',
    stem: 'তাপের আন্তর্জাতিক (SI) একক কোনটি?',
    options: [
      { id: 'opt_6_1_1a', text: 'কেলভিন (K)', isCorrect: false },
      { id: 'opt_6_1_1b', text: 'ক্যালরি (cal)', isCorrect: false },
      { id: 'opt_6_1_1c', text: 'জুল (J)', isCorrect: true },
      { id: 'opt_6_1_1d', text: 'ওয়াট (W)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: জুল (J)।',
      coreConcept: 'তাপ এক প্রকার শক্তি। সকল প্রকার শক্তি ও কাজের আন্তর্জাতিক (SI) একক হলো জুল (J)।',
      stepDerivation: 'তাপ হলো তাপমাত্রার পার্থক্যের কারণে স্থানান্তরিত শক্তি। শক্তি কাজের সমতুল্য হওয়ায় এর একক জুল ($1\\text{ J} = 1\\text{ N}\\cdot\\text{m} = 1\\text{ kg}\\cdot\\text{m}^2/\\text{s}^2$)।',
      distractorAnalysis: {
        opt_6_1_1a: 'কেলভিন হলো তাপমাত্রার SI একক, তাপের নয়।',
        opt_6_1_1b: 'ক্যালরি তাপের একক ঠিকই, কিন্তু SI একক নয় (1 cal = 4.2 J)।',
        opt_6_1_1d: 'ওয়াট হলো ক্ষমতার একক (কাজ করার হার)।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 161,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_1_mcq_2',
    topicId: 'top_ssc_physics_ch6_1',
    type: 'MCQ',
    stem: 'তাপমাত্রা আসলে কিসের পরিমাপ?',
    options: [
      { id: 'opt_6_1_2a', text: 'অণুগুলোর মোট গতিশক্তির', isCorrect: false },
      { id: 'opt_6_1_2b', text: 'অণুগুলোর গড় গতিশক্তির', isCorrect: true },
      { id: 'opt_6_1_2c', text: 'অণুগুলোর আকর্ষণ বলের', isCorrect: false },
      { id: 'opt_6_1_2d', text: 'অণুগুলোর সম্মিলিত ভরের', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: অণুগুলোর গড় গতিশক্তির।',
      coreConcept: 'তাপমাত্রা হলো পদার্থের ভেতরকার অণুগুলোর গড় গতিশক্তির একটি পরিমাপ।',
      stepDerivation: 'এক কাপ ও এক বালতি পানি একই তাপমাত্রায় থাকলে অণুর গড় গতিশক্তি সমান, কিন্তু বালতিতে অণু বেশি বলে মোট তাপশক্তি বেশি।',
      distractorAnalysis: {
        opt_6_1_2a: 'অণুগুলোর সম্মিলিত গতিশক্তি তাপশক্তির পরিমাণ বোঝায়, তাপমাত্রা নয়।',
        opt_6_1_2c: 'আন্তঃআণবিক বল পদার্থের অবস্থা ঠিক করে, তাপমাত্রা নয়।',
        opt_6_1_2d: 'বেশি ভরের ঠান্ডা পানির চেয়ে অল্প গরম পানির তাপমাত্রা বেশি হতে পারে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 162,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_1_mcq_3',
    topicId: 'top_ssc_physics_ch6_1',
    type: 'MCQ',
    stem: 'দুটি ভিন্ন বস্তুর তাপীয় সংস্পর্শে তাপপ্রবাহের দিক কোনটির ওপর নির্ভর করে?',
    options: [
      { id: 'opt_6_1_3a', text: 'বস্তু দুটির মোট অভ্যন্তরীণ শক্তি', isCorrect: false },
      { id: 'opt_6_1_3b', text: 'বস্তু দুটির নিজস্ব ভর', isCorrect: false },
      { id: 'opt_6_1_3c', text: 'বস্তু দুটির তাপমাত্রা', isCorrect: true },
      { id: 'opt_6_1_3d', text: 'বস্তু দুটির আয়তন', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বস্তু দুটির তাপমাত্রা।',
      coreConcept: 'তাপ সব সময় বেশি তাপমাত্রার বস্তু থেকে কম তাপমাত্রার বস্তুতে যায়, যতক্ষণ না দুটির তাপমাত্রা সমান হয়।',
      stepDerivation: 'তুলনা: দুটি পাত্র নল দিয়ে যুক্ত করলে পানি কোন দিকে যাবে তা পানির পরিমাণ নয়, পৃষ্ঠের উচ্চতা ঠিক করে। এখানে উচ্চতা তাপমাত্রার মতো, পানির পরিমাণ তাপের মতো।',
      distractorAnalysis: {
        opt_6_1_3a: 'গরম আলপিনের মোট শক্তি এক গ্লাস পানির চেয়ে কম, তবু তাপ আলপিন থেকেই পানিতে যায়।',
        opt_6_1_3b: 'ভর কম হলেও বেশি তাপমাত্রার বস্তু তাপ দেয়।',
        opt_6_1_3d: 'আয়তন তাপের দিক ঠিক করে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 162,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_1_mcq_4',
    topicId: 'top_ssc_physics_ch6_1',
    type: 'MCQ',
    stem: '1 ক্যালরি তাপ কত জুলের সমান?',
    options: [
      { id: 'opt_6_1_4a', text: '0.24 J', isCorrect: false },
      { id: 'opt_6_1_4b', text: '4.2 J', isCorrect: true },
      { id: 'opt_6_1_4c', text: '4200 J', isCorrect: false },
      { id: 'opt_6_1_4d', text: '1000 J', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 4.2 J।',
      coreConcept: '1 gm পানির তাপমাত্রা 1°C বাড়াতে যে তাপ লাগে তা 1 ক্যালরি, আর তা 4.2 J-এর সমান।',
      stepDerivation: 'যাচাই: $Q = ms\\Delta T = 0.001 \\times 4200 \\times 1 = 4.2\\text{ J}$।',
      distractorAnalysis: {
        opt_6_1_4a: '0.24 হলো উল্টো হিসাব: 1 J = 0.24 cal (প্রায়)।',
        opt_6_1_4c: '4200 J হলো 1 kcal, অর্থাৎ 1000 ক্যালরি।',
        opt_6_1_4d: '1000 ক্যালরি = 1 kcal; এটি জুলের মান নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 161,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_1_cq_1',
    topicId: 'top_ssc_physics_ch6_1',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: পাত্র $A$-তে $20^\\circ\\text{C}$ তাপমাত্রার $4\\text{ kg}$ পানি এবং পাত্র $B$-তে $80^\\circ\\text{C}$ তাপমাত্রার $200\\text{ g}$ পানি আছে। পাত্র দুটিকে গায়ে গায়ে লাগিয়ে রাখা হলো, যেন এদের মধ্যে তাপ চলাচল করতে পারে। বাইরে কোনো তাপ যায় না এবং পাত্রের নিজের গ্রহণ করা তাপ নগণ্য। (পানির আপেক্ষিক তাপ $4200\\text{ J kg}^{-1}\\text{K}^{-1}$)',
    options: null,
    explanation: {
      directAnswer: 'গ. $0^\\circ\\text{C}$-এর সাপেক্ষে $A$-তে $336000\\text{ J}$, $B$-তে $67200\\text{ J}$; $A$-তে $5$ গুণ। ঘ. তাপ যাবে $B$ থেকে $A$-তে, শেষ তাপমাত্রা প্রায় $22.86^\\circ\\text{C}$; দিক ঠিক করে তাপমাত্রা।',
      coreConcept: 'তাপ একধরনের শক্তি; তাপ কোন দিকে যাবে তা ঠিক করে তাপমাত্রা, মোট তাপ নয়।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 162,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'তাপ শক্তি এবং অণুর গতি বা তাপমাত্রার পার্থক্যের কথা থাকলে ১।' },
      kha: { mark: 2, criteria: 'তাপ শক্তি, পদার্থ নয় বললে ১; অণুর কম্পন বা গতিশক্তি বাড়ার কথায় ১।' },
      ga: { mark: 3, criteria: '$Q = ms\\Delta T$ লিখলে ১; $Q_A$ ও $Q_B$ সঠিক হলে ১; $5$ গুণের তুলনায় ১।' },
      gha: { mark: 4, criteria: 'তাপমাত্রা দিয়ে দিক ঠিক করলে ১; তাপ বিনিময়ের সমীকরণে ১; $22.86^\\circ\\text{C}$-এ ১; উক্তিটি ভুল, এই সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.2: তাপমাত্রার স্কেল [top_ssc_physics_ch6_2]
  {
    id: 'q_ch6_2_mcq_1',
    topicId: 'top_ssc_physics_ch6_2',
    type: 'MCQ',
    stem: 'কোন তাপমাত্রায় সেলসিয়াস ও ফারেনহাইট স্কেলে পাঠ অভিন্ন হয়?',
    options: [
      { id: 'opt_6_2_1a', text: '0°', isCorrect: false },
      { id: 'opt_6_2_1b', text: '40°', isCorrect: false },
      { id: 'opt_6_2_1c', text: '-40°', isCorrect: true },
      { id: 'opt_6_2_1d', text: '-273°', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: -40°।',
      coreConcept: '$\\frac{C}{5} = \\frac{F-32}{9}$ সূত্রে $C = F = x$ বসালে $x = -40$ পাওয়া যায়।',
      stepDerivation: '$$\\frac{x}{5} = \\frac{x-32}{9} \\implies 9x = 5x - 160 \\implies 4x = -160 \\implies x = -40$$ অর্থাৎ $-40^\\circ\\text{C} = -40^\\circ\\text{F}$।',
      distractorAnalysis: {
        opt_6_2_1a: '0°C = 32°F, পাঠ সমান নয়।',
        opt_6_2_1b: '40°C = 104°F, পাঠ সমান নয়।',
        opt_6_2_1d: '-273°C = -459.4°F, পাঠ সমান নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 165,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_2_mcq_2',
    topicId: 'top_ssc_physics_ch6_2',
    type: 'MCQ',
    stem: 'সুস্থ মানবদেহের স্বাভাবিক তাপমাত্রা 98.4°F হলে সেলসিয়াস স্কেলে তা কত?',
    options: [
      { id: 'opt_6_2_2a', text: '35.0°C', isCorrect: false },
      { id: 'opt_6_2_2b', text: '36.89°C', isCorrect: true },
      { id: 'opt_6_2_2c', text: '38.4°C', isCorrect: false },
      { id: 'opt_6_2_2d', text: '40.0°C', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 36.89°C (প্রায় 37°C)।',
      coreConcept: '$\\frac{C}{5} = \\frac{F-32}{9}$।',
      stepDerivation: '$$\\frac{C}{5} = \\frac{98.4 - 32}{9} = \\frac{66.4}{9} \\approx 7.378 \\implies C = 7.378 \\times 5 = 36.89^\\circ\\text{C}$$',
      distractorAnalysis: {
        opt_6_2_2a: '35°C = 95°F, 98.4°F নয়।',
        opt_6_2_2c: '98.4 থেকে 60 বিয়োগ করার মতো ভুল; আগে 32 বিয়োগ করে 5/9 গুণ করতে হয়।',
        opt_6_2_2d: '40°C = 104°F, যা প্রবল জ্বর।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 166,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_2_mcq_3',
    topicId: 'top_ssc_physics_ch6_2',
    type: 'MCQ',
    stem: 'রোধ থার্মোমিটারে কোন তাপমাত্রিক ধর্ম ব্যবহার করা হয়?',
    options: [
      { id: 'opt_6_2_3a', text: 'তরলের আয়তন প্রসারণ', isCorrect: false },
      { id: 'opt_6_2_3b', text: 'ধাতুর বৈদ্যুতিক রোধ', isCorrect: true },
      { id: 'opt_6_2_3c', text: 'নির্দিষ্ট আয়তনে গ্যাসের চাপ', isCorrect: false },
      { id: 'opt_6_2_3d', text: 'দুই ধাতুর সংযোগে সৃষ্ট ইএমএফ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ধাতুর বৈদ্যুতিক রোধ।',
      coreConcept: 'তাপমাত্রার সাথে ধাতুর রোধ বদলায়, তাই রোধ মেপে তাপমাত্রা বের করা যায়।',
      stepDerivation: 'এখানে ধাতু হলো তাপমাত্রিক পদার্থ, আর রোধ হলো তাপমাত্রিক ধর্ম।',
      distractorAnalysis: {
        opt_6_2_3a: 'এটি পারদ বা অ্যালকোহল থার্মোমিটারের তাপমাত্রিক ধর্ম।',
        opt_6_2_3c: 'এটি গ্যাস থার্মোমিটারের তাপমাত্রিক ধর্ম।',
        opt_6_2_3d: 'এটি থার্মোকাপলের তাপমাত্রিক ধর্ম।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 163,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_2_mcq_4',
    topicId: 'top_ssc_physics_ch6_2',
    type: 'MCQ',
    stem: 'একটি ত্রুটিপূর্ণ থার্মোমিটার বরফে 4°C এবং বাষ্পে 96°C পাঠ দেয়। থার্মোমিটারটি 50°C পাঠ দিলে প্রকৃত তাপমাত্রা কত?',
    options: [
      { id: 'opt_6_2_4a', text: '46°C', isCorrect: false },
      { id: 'opt_6_2_4b', text: '50°C', isCorrect: true },
      { id: 'opt_6_2_4c', text: '54°C', isCorrect: false },
      { id: 'opt_6_2_4d', text: '52°C', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 50°C।',
      coreConcept: 'যেকোনো স্কেলে (পাঠ − বরফবিন্দু) ÷ (বাষ্পবিন্দু − বরফবিন্দু) একই থাকে: $\\frac{X - X_i}{X_s - X_i} = \\frac{T_C}{100}$।',
      stepDerivation: '$$\\frac{50 - 4}{96 - 4} = \\frac{T_C}{100} \\implies \\frac{46}{92} = \\frac{T_C}{100} \\implies T_C = 50^\\circ\\text{C}$$',
      distractorAnalysis: {
        opt_6_2_4a: '50 থেকে বরফবিন্দুর 4 শুধু বিয়োগ করলে 46 আসে; ভাগ সংখ্যার সংশোধন বাকি থাকে।',
        opt_6_2_4c: '4 বিয়োগের বদলে যোগ করা হয়েছে।',
        opt_6_2_4d: 'আন্দাজে অর্ধেক ত্রুটি যোগ করলে এমন হয়; সূত্রে বসালে ঠিক 50 আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 165,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_2_cq_1',
    topicId: 'top_ssc_physics_ch6_2',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: একটি বিশেষ থার্মোমিটারে বরফবিন্দু $10^\\circ X$ এবং পানির স্ফুটনাঙ্ক $130^\\circ X$ দিয়ে চিহ্নিত করা হয়েছে। একদিন আবহাওয়া দপ্তর জানাল শহরের তাপমাত্রা $40^\\circ\\text{C}$।',
    options: null,
    explanation: {
      directAnswer: 'গ. পাঠ $58^\\circ X$। ঘ. প্রায় $-36.67^\\circ\\text{C}$ তাপমাত্রায় বিশেষ ও ফারেনহাইট দুই স্কেলেই পাঠ $-34$; বিশেষ স্কেলের এক ঘর সেলসিয়াসের চেয়ে ছোট, তাই সূক্ষ্মতর।',
      coreConcept: 'অজানা স্কেলের সাথে সেলসিয়াস স্কেলের রূপান্তর সূত্র: $\\frac{X - X_i}{X_s - X_i} = \\frac{C - 0}{100 - 0}$।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 165,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'সর্বনিম্ন সম্ভব তাপমাত্রা এবং $0\\text{ K}$ বা $-273.15^\\circ\\text{C}$ উল্লেখে ১।' },
      kha: { mark: 2, criteria: 'দুই স্কেলে এক ঘরের মাপ সমান বললে ১; শূন্যের অবস্থান আলাদা বললে ১।' },
      ga: { mark: 3, criteria: 'স্কেলের অনুপাত লিখলে ১; মান বসালে ১; $58^\\circ X$-এ ১।' },
      gha: { mark: 4, criteria: 'দুই স্কেলের সমীকরণ লিখলে ১; $-36.67^\\circ\\text{C}$-এ ১; পাঠ $-34$ যাচাই করলে ১; ঘরের মাপ তুলনা করে সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.3: পদার্থের তাপীয় প্রসারণ [top_ssc_physics_ch6_3]
  {
    id: 'q_ch6_3_mcq_1',
    topicId: 'top_ssc_physics_ch6_3',
    type: 'MCQ',
    stem: 'কঠিন পদার্থের দৈর্ঘ্য প্রসারণ সহগ α, ক্ষেত্রফল প্রসারণ সহগ β এবং আয়তন প্রসারণ সহগ γ-এর মধ্যে সঠিক সম্পর্ক কোনটি?',
    options: [
      { id: 'opt_6_3_1a', text: 'α = 2β = 3γ', isCorrect: false },
      { id: 'opt_6_3_1b', text: 'α/1 = β/2 = γ/3', isCorrect: true },
      { id: 'opt_6_3_1c', text: 'α = β = γ', isCorrect: false },
      { id: 'opt_6_3_1d', text: 'γ = 2β = 3α', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: α/1 = β/2 = γ/3।',
      coreConcept: 'ক্ষেত্রফল প্রসারণ সহগ দৈর্ঘ্য প্রসারণ সহগের প্রায় দ্বিগুণ ($\\beta \\approx 2\\alpha$) এবং আয়তন প্রসারণ সহগ দৈর্ঘ্য প্রসারণ সহগের প্রায় তিনগুণ ($\\gamma \\approx 3\\alpha$)।',
      stepDerivation: '$$\\beta = 2\\alpha \\implies \\alpha = \\frac{\\beta}{2}$$ এবং $$\\gamma = 3\\alpha \\implies \\alpha = \\frac{\\gamma}{3}$$ অতএব $$\\frac{\\alpha}{1} = \\frac{\\beta}{2} = \\frac{\\gamma}{3}$$',
      distractorAnalysis: {
        opt_6_3_1a: 'এতে β = α/2 হয়; আসলে β = 2α।',
        opt_6_3_1c: 'তিনটি সহগ সমান নয়।',
        opt_6_3_1d: 'এতে β = 1.5α হয়; আসলে β = 2α।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 170,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_3_mcq_2',
    topicId: 'top_ssc_physics_ch6_3',
    type: 'MCQ',
    stem: '20 m দৈর্ঘ্যের একটি তামার তারের তাপমাত্রা 50 K বাড়ালে এর দৈর্ঘ্য কতটুকু বাড়বে? (তামার α = 16.7 × 10⁻⁶ K⁻¹)',
    options: [
      { id: 'opt_6_3_2a', text: '0.0167 m', isCorrect: true },
      { id: 'opt_6_3_2b', text: '0.167 m', isCorrect: false },
      { id: 'opt_6_3_2c', text: '0.00167 m', isCorrect: false },
      { id: 'opt_6_3_2d', text: '1.67 m', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0.0167 m (বা 16.7 mm)।',
      coreConcept: '$\\Delta L = L_1 \\cdot \\alpha \\cdot \\Delta T$।',
      stepDerivation: '$$\\Delta L = 20 \\times (16.7 \\times 10^{-6}) \\times 50 = 1000 \\times 16.7 \\times 10^{-6} = 1.67 \\times 10^{-2}\\text{ m} = 0.0167\\text{ m}$$',
      distractorAnalysis: {
        opt_6_3_2b: 'দশমিক এক ঘর সরে গেছে (10 গুণ বেশি)।',
        opt_6_3_2c: 'দশমিক এক ঘর সরে গেছে (10 গুণ কম)।',
        opt_6_3_2d: '10⁻⁶-এর হিসাব ভুল হওয়ায় 100 গুণ বেশি এসেছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 168,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_3_mcq_3',
    topicId: 'top_ssc_physics_ch6_3',
    type: 'MCQ',
    stem: 'সরু নলের কাচের বাল্বে তরল ভরে তাপ দিলে প্রথমে তরলের উচ্চতা একটু নেমে যায় কেন?',
    options: [
      { id: 'opt_6_3_3a', text: 'তরল আগে বাষ্প হয়ে উড়ে যায়', isCorrect: false },
      { id: 'opt_6_3_3b', text: 'বাল্বটি আগে গরম হয়ে প্রসারিত হয়', isCorrect: true },
      { id: 'opt_6_3_3c', text: 'তরল আগে গরম হয়ে সংকুচিত হয়', isCorrect: false },
      { id: 'opt_6_3_3d', text: 'বাল্বটি আগে গরম হয়ে সংকুচিত হয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বাল্বটি আগে গরম হয়ে প্রসারিত হয়।',
      coreConcept: 'তরলের তাপমাত্রা বাড়ার আগেই বাল্বের তাপমাত্রা বাড়ে, বাল্ব একটু বড় হয়, তাই তরল A থেকে B-তে নামে।',
      stepDerivation: 'AB উচ্চতা থেকে পাত্রের প্রসারণ, BC থেকে তরলের প্রকৃত প্রসারণ এবং AC থেকে আপাত প্রসারণ পাওয়া যায়।',
      distractorAnalysis: {
        opt_6_3_3a: 'অল্প তাপে শুরুতেই তরল উড়ে যায় না।',
        opt_6_3_3c: 'তরল উত্তপ্ত হলে প্রসারিত হয়; পরে তাই উচ্চতা A ছাড়িয়ে C-তে ওঠে।',
        opt_6_3_3d: 'কাচ উত্তপ্ত হলে প্রসারিত হয়, সংকুচিত নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 173,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_3_mcq_4',
    topicId: 'top_ssc_physics_ch6_3',
    type: 'MCQ',
    stem: 'তরলের প্রকৃত প্রসারণ ($V_L$), আপাত প্রসারণ ($V_a$) এবং পাত্রের প্রসারণের ($V_B$) মধ্যে সঠিক সম্পর্ক কোনটি?',
    options: [
      { id: 'opt_6_3_4a', text: '$V_L = V_a - V_B$', isCorrect: false },
      { id: 'opt_6_3_4b', text: '$V_L = V_a + V_B$', isCorrect: true },
      { id: 'opt_6_3_4c', text: '$V_a = V_L + V_B$', isCorrect: false },
      { id: 'opt_6_3_4d', text: '$V_L = V_a \\times V_B$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $V_L = V_a + V_B$।',
      coreConcept: 'আপাত প্রসারণে পাত্রের প্রসারণ বাদ পড়ে যায়: $V_a = V_L - V_B$।',
      stepDerivation: '$V_a = V_L - V_B$ থেকে $V_L = V_a + V_B$।',
      distractorAnalysis: {
        opt_6_3_4a: 'এতে প্রকৃত প্রসারণ আপাতের চেয়ে কম হয়ে যায়, যা সম্ভব নয়।',
        opt_6_3_4c: 'আপাত প্রসারণ প্রকৃতের চেয়ে কম, বেশি নয়।',
        opt_6_3_4d: 'প্রসারণগুলো যোগ-বিয়োগ হয়, গুণ নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 173,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_3_cq_1',
    topicId: 'top_ssc_physics_ch6_3',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: রেললাইনের প্রতিটি ইস্পাতের পাতের দৈর্ঘ্য $20^\\circ\\text{C}$ তাপমাত্রায় $50\\text{ m}$। গ্রীষ্মে পাতের তাপমাত্রা $55^\\circ\\text{C}$ পর্যন্ত উঠতে পারে। প্রকৌশলী $20^\\circ\\text{C}$ তাপমাত্রায় দুটি পাতের সংযোগস্থলে $1.5\\text{ cm}$ ফাঁক রাখলেন। (ইস্পাতের দৈর্ঘ্য প্রসারণ সহগ $\\alpha = 11 \\times 10^{-6}\\text{ K}^{-1}$)',
    options: null,
    explanation: {
      directAnswer: 'গ. প্রতিটি পাত $1.925\\text{ cm}$ বাড়বে। ঘ. $1.5\\text{ cm}$ ফাঁক যথেষ্ট নয়, এটি $47.3^\\circ\\text{C}$ পর্যন্ত চলে; অন্তত $1.925\\text{ cm}$ ফাঁক দরকার।',
      coreConcept: 'কঠিনের দৈর্ঘ্য প্রসারণ $\\Delta L = L_1 \\alpha \\Delta T$ এবং বাস্তব প্রকৌশলগত ঝুঁকি বিশ্লেষণ।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 170,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'একক দৈর্ঘ্য ও $1\\text{ K}$ তাপমাত্রা বৃদ্ধির উল্লেখে ১।' },
      kha: { mark: 2, criteria: 'ভেতর ও বাইরের অসম প্রসারণের কথায় ১; পীড়নে ফেটে যাওয়ার যুক্তিতে ১।' },
      ga: { mark: 3, criteria: '$\\Delta T = 35\\text{ K}$-এ ১; $\\Delta L = \\alpha L_1 \\Delta T$ প্রয়োগে ১; $1.925\\text{ cm}$-এ ১।' },
      gha: { mark: 4, criteria: 'ফাঁকের সাথে তুলনায় ১; $47.3^\\circ\\text{C}$ সীমা বের করলে ১; লাইন বেঁকে যাওয়ার কারণে ১; উপযুক্ত ফাঁকের পরামর্শে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.4: পদার্থের অবস্থার পরিবর্তন ও সুপ্ততাপ [top_ssc_physics_ch6_4]
  {
    id: 'q_ch6_4_mcq_1',
    topicId: 'top_ssc_physics_ch6_4',
    type: 'MCQ',
    stem: 'বরফ গলনের সুপ্ততাপ কত?',
    options: [
      { id: 'opt_6_4_1a', text: '4.2 kJ/kg', isCorrect: false },
      { id: 'opt_6_4_1b', text: '334 kJ/kg', isCorrect: true },
      { id: 'opt_6_4_1c', text: '33.4 kJ/kg', isCorrect: false },
      { id: 'opt_6_4_1d', text: '3340 kJ/kg', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 334 kJ/kg।',
      coreConcept: '0°C তাপমাত্রার 1 kg বরফকে 0°C তাপমাত্রার পানিতে পরিণত করতে 334 kJ তাপ লাগে।',
      stepDerivation: `$L = 334\\text{ kJ/kg} = 3.34 \\times 10^5\\text{ J/kg}$
তুলনা: এই তাপ দিয়ে 1 kg পানির তাপমাত্রা প্রায় 80°C বাড়ানো যায়।`,
      distractorAnalysis: {
        opt_6_4_1a: '4.2 kJ হলো 1 kg পানির তাপমাত্রা 1 K বাড়াতে লাগা তাপ।',
        opt_6_4_1c: 'এটি 10 গুণ কম।',
        opt_6_4_1d: 'এটি 10 গুণ বেশি।',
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
    id: 'q_ch6_4_mcq_2',
    topicId: 'top_ssc_physics_ch6_4',
    type: 'MCQ',
    stem: 'বায়বীয় অবস্থা থেকে তরল অবস্থায় রূপান্তরকে কী বলে?',
    options: [
      { id: 'opt_6_4_2a', text: 'কঠিনীভবন', isCorrect: false },
      { id: 'opt_6_4_2b', text: 'ঘনীভবন', isCorrect: true },
      { id: 'opt_6_4_2c', text: 'বাষ্পীভবন', isCorrect: false },
      { id: 'opt_6_4_2d', text: 'বাষ্পায়ন', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ঘনীভবন।',
      coreConcept: 'তাপ সরিয়ে নিলে গ্যাস প্রথমে তরল (ঘনীভবন), তারপর কঠিন (কঠিনীভবন) হয়।',
      stepDerivation: 'বিপরীত জোড়া: গলন ↔ কঠিনীভবন, বাষ্পীভবন ↔ ঘনীভবন।',
      distractorAnalysis: {
        opt_6_4_2a: 'তরল থেকে কঠিন হওয়া হলো কঠিনীভবন।',
        opt_6_4_2c: 'স্ফুটনাঙ্কে তরল থেকে গ্যাস হওয়া হলো বাষ্পীভবন।',
        opt_6_4_2d: 'যেকোনো তাপমাত্রায় পৃষ্ঠ থেকে তরলের বাষ্প হওয়া হলো বাষ্পায়ন।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 177,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_4_mcq_3',
    topicId: 'top_ssc_physics_ch6_4',
    type: 'MCQ',
    stem: 'গলন চলার সময় তাপ দেওয়া সত্ত্বেও তাপমাত্রা বাড়ে না কেন?',
    options: [
      { id: 'opt_6_4_3a', text: 'অণুগুলোর গতিশক্তি তখন শূন্য হয়ে যায়', isCorrect: false },
      { id: 'opt_6_4_3b', text: 'তাপ আন্তঃআণবিক বন্ধন শিথিল করতে ব্যয় হয়', isCorrect: true },
      { id: 'opt_6_4_3c', text: 'পদার্থ তখন আর কোনো তাপ গ্রহণ করে না', isCorrect: false },
      { id: 'opt_6_4_3d', text: 'তাপ পদার্থের ভর বাড়াতে ব্যয় হয়ে যায়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: তাপ আন্তঃআণবিক বন্ধন শিথিল করতে ব্যয় হয়।',
      coreConcept: 'তাপমাত্রা অণুর গড় গতিশক্তির পরিমাপ। গলনের সময় তাপ বন্ধন শিথিল করতে লাগে, গতি বাড়াতে নয়।',
      stepDerivation: 'তাই তাপমাত্রা-সময় লেখচিত্রে গলনাঙ্কে একটি অনুভূমিক রেখা দেখা যায়। সবটুকু গলে গেলে তাপমাত্রা আবার বাড়ে।',
      distractorAnalysis: {
        opt_6_4_3a: 'অণুগুলো তখনও গতিশীল; গতিশক্তি শূন্য হয় না।',
        opt_6_4_3c: 'পদার্থ তাপ নেয়, সেই তাপই গলনের সুপ্ততাপ।',
        opt_6_4_3d: 'তাপ দিলে ভর বাড়ে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 175,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_4_mcq_4',
    topicId: 'top_ssc_physics_ch6_4',
    type: 'MCQ',
    stem: 'ঘামে ভেজা শরীরে বাতাস লাগলে শীতল লাগে কেন?',
    options: [
      { id: 'opt_6_4_4a', text: 'বাতাস শরীরের ভেতরে ঢুকে তাপ বের করে আনে', isCorrect: false },
      { id: 'opt_6_4_4b', text: 'ঘাম বাষ্প হওয়ার সময় শরীর থেকে সুপ্ততাপ নেয়', isCorrect: true },
      { id: 'opt_6_4_4c', text: 'ঘাম বাষ্প হওয়ার সময় শরীরে সুপ্ততাপ ছাড়ে', isCorrect: false },
      { id: 'opt_6_4_4d', text: 'বাতাস গায়ের ঘাম বের হওয়া বন্ধ করে দেয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ঘাম বাষ্প হওয়ার সময় শরীর থেকে সুপ্ততাপ নেয়।',
      coreConcept: 'বাষ্পায়ন শীতলতা সৃষ্টি করে: তরল বাষ্প হতে যে সুপ্ততাপ লাগে তা শরীর থেকে আসে।',
      stepDerivation: 'বেশি শক্তির অণুগুলো পৃষ্ঠ ছেড়ে চলে গেলে বাকি তরলের অণুর গড় গতিশক্তি কমে, তাই তাপমাত্রা কমে। পাখার বাতাসে বাষ্পায়ন দ্রুত হয়, শীতলতাও বেশি লাগে।',
      distractorAnalysis: {
        opt_6_4_4a: 'বাতাস লোমকূপ দিয়ে শরীরে ঢোকে না।',
        opt_6_4_4c: 'বাষ্প হতে তাপ লাগে, তাই তাপ ছাড়ে না, নেয়।',
        opt_6_4_4d: 'ঘাম বন্ধ হয় না; বাতাসে তা দ্রুত বাষ্প হয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 176,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_4_cq_1',
    topicId: 'top_ssc_physics_ch6_4',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: একটি বিকারে $0^\\circ\\text{C}$ তাপমাত্রার $250\\text{ g}$ বরফ নিয়ে বার্নার দিয়ে সমান হারে তাপ দেওয়া হলো। $10$ মিনিট পর দেখা গেল সব বরফ গলে $0^\\circ\\text{C}$ তাপমাত্রার পানি হয়েছে। তাপ দেওয়া চালু রাখায় আরও প্রায় $12.6$ মিনিট পর পানি ফুটতে শুরু করল। (বরফ গলনের সুপ্ততাপ $334\\text{ kJ/kg}$, পানির আপেক্ষিক তাপ $4200\\text{ J kg}^{-1}\\text{K}^{-1}$; বিকারের নেওয়া তাপ নগণ্য)',
    options: null,
    explanation: {
      directAnswer: 'গ. তাপ দেওয়ার হার প্রায় $139.2\\text{ W}$। ঘ. পানি ফোটাতে প্রায় $12.57$ মিনিট লাগে, যা উদ্দীপকের সাথে মেলে; গলনে তাপ বন্ধন শিথিল করতে যায় বলে তাপমাত্রা স্থির থাকে।',
      coreConcept: 'সুপ্ততাপের সমীকরণ $Q = mL_f$ এবং তাপমাত্রার পরিবর্তনে তাপ $Q = ms\\Delta T$।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 176,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'একক ভর এবং স্থির তাপমাত্রায় অবস্থা পরিবর্তনের কথা থাকলে ১।' },
      kha: { mark: 2, criteria: 'বাষ্প তরল হওয়ার সময় সুপ্ততাপ ছাড়ে বললে ১; ফুটন্ত পানির সাথে তুলনায় ১।' },
      ga: { mark: 3, criteria: '$Q_1 = mL_f$ লিখলে ১; $83500\\text{ J}$-এ ১; $139.2\\text{ W}$-এ ১।' },
      gha: { mark: 4, criteria: '$Q_2 = 105000\\text{ J}$-এ ১; সময় প্রায় $12.57$ মিনিটে ১; গলনে তাপমাত্রা স্থির থাকার কারণে ১; দুই ধাপের তুলনাসহ সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.1: তাপ ও তাপমাত্রা (Heat and Temperature) [top_ssc_physics_ch6_1]
  {
    id: 'q_ch6_1_mcq_5',
    topicId: 'top_ssc_physics_ch6_1',
    type: 'MCQ',
    stem: 'তাপের মাত্রা সমীকরণ কোনটি?',
    options: [
      { id: 'opt_6_1_5a', text: '[MLT⁻²]', isCorrect: false },
      { id: 'opt_6_1_5b', text: '[ML²T⁻²]', isCorrect: true },
      { id: 'opt_6_1_5c', text: '[ML²T⁻³]', isCorrect: false },
      { id: 'opt_6_1_5d', text: '[ML⁻¹T⁻²]', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: [ML²T⁻²]।',
      coreConcept: 'তাপ এক প্রকার শক্তি বা কাজ। কাজের মাত্রা বল × সরণ = [MLT⁻²] × [L] = [ML²T⁻²]।',
      distractorAnalysis: {
        opt_6_1_5a: 'এটি বলের মাত্রা।',
        opt_6_1_5c: 'এটি ক্ষমতার মাত্রা।',
        opt_6_1_5d: 'এটি চাপের মাত্রা।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 161,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.2: তাপমাত্রার স্কেল [top_ssc_physics_ch6_2]
  {
    id: 'q_ch6_2_mcq_5',
    topicId: 'top_ssc_physics_ch6_2',
    type: 'MCQ',
    stem: '50°C তাপমাত্রা ফারেনহাইট স্কেলে কত?',
    options: [
      { id: 'opt_6_2_5a', text: '90°F', isCorrect: false },
      { id: 'opt_6_2_5b', text: '122°F', isCorrect: true },
      { id: 'opt_6_2_5c', text: '100°F', isCorrect: false },
      { id: 'opt_6_2_5d', text: '142°F', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 122°F।',
      coreConcept: '$\\frac{C}{5} = \\frac{F-32}{9} \\implies F = \\frac{9}{5}C + 32$।',
      stepDerivation: '$$F = \\frac{9}{5}(50) + 32 = 90 + 32 = 122^\\circ\\text{F}$$',
      distractorAnalysis: {
        opt_6_2_5a: '9/5 গুণ করে 32 যোগ না করলে 90 আসে।',
        opt_6_2_5c: '50-কে 2 দিয়ে গুণ করলে 100 আসে।',
        opt_6_2_5d: '90-এর সাথে 32-এর বদলে 52 যোগ হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 165,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_2_mcq_6',
    topicId: 'top_ssc_physics_ch6_2',
    type: 'MCQ',
    stem: 'জ্বর মাপার থার্মোমিটারের সরু নলের গোড়ায় খুব সরু বক্রতা রাখা হয় কেন?',
    options: [
      { id: 'opt_6_2_6a', text: 'পারদ যেন দ্রুত উত্তপ্ত হয়', isCorrect: false },
      { id: 'opt_6_2_6b', text: 'পারদ যেন নিজে থেকে নেমে না যায়', isCorrect: true },
      { id: 'opt_6_2_6c', text: 'পারদ যেন নল বেয়ে উঠতে না পারে', isCorrect: false },
      { id: 'opt_6_2_6d', text: 'পারদ যেন নলের গায়ে লেগে না থাকে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পারদ যেন নিজে থেকে নেমে না যায়।',
      coreConcept: 'শরীর থেকে বের করে পাঠ নিতে হয়। বক্রতার জন্য পারদস্তম্ভ তাপমাত্রা কমলেও নেমে আসতে পারে না।',
      stepDerivation: 'তাই পরের বার মাপার আগে থার্মোমিটার ঝাঁকিয়ে পারদ নামাতে হয়।',
      distractorAnalysis: {
        opt_6_2_6a: 'বক্রতা উত্তপ্ত হওয়ার হার বাড়ায় না।',
        opt_6_2_6c: 'পারদ ওপরে উঠতে না পারলে তাপমাত্রা মাপাই যেত না।',
        opt_6_2_6d: 'বক্রতার কাজ পারদকে আটকে রাখা, গায়ে লাগা ঠেকানো নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 172,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.3: পদার্থের তাপীয় প্রসারণ [top_ssc_physics_ch6_3]
  {
    id: 'q_ch6_3_mcq_5',
    topicId: 'top_ssc_physics_ch6_3',
    type: 'MCQ',
    stem: 'নির্দিষ্ট চাপে 27°C (300 K) তাপমাত্রার গ্যাসের আয়তন প্রসারণ সহগ কত?',
    options: [
      { id: 'opt_6_3_5a', text: '3.33 × 10⁻³ K⁻¹', isCorrect: true },
      { id: 'opt_6_3_5b', text: '3.70 × 10⁻² K⁻¹', isCorrect: false },
      { id: 'opt_6_3_5c', text: '3.66 × 10⁻³ K⁻¹', isCorrect: false },
      { id: 'opt_6_3_5d', text: '300 K⁻¹', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 3.33 × 10⁻³ K⁻¹।',
      coreConcept: 'নির্দিষ্ট চাপে গ্যাসের আয়তন প্রসারণ সহগ $\\gamma_P = \\frac{1}{T_1}$, যেখানে $T_1$ কেলভিনে।',
      stepDerivation: `$$\\gamma_P = \\frac{1}{300} = 3.33 \\times 10^{-3}\\text{ K}^{-1}$$
তাপমাত্রা যত কম, গ্যাসের প্রসারণ সহগ তত বেশি। কঠিনের মতো এটি ধ্রুব নয়।`,
      distractorAnalysis: {
        opt_6_3_5b: 'কেলভিনের বদলে 27 বসালে (1/27) এই মান আসে।',
        opt_6_3_5c: 'এটি 273 K-এ মান (1/273)।',
        opt_6_3_5d: 'উল্টো মান (1/T) নেওয়া হয়নি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 174,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 6.4: পদার্থের অবস্থার পরিবর্তন ও সুপ্ততাপ [top_ssc_physics_ch6_4]
  {
    id: 'q_ch6_4_mcq_5',
    topicId: 'top_ssc_physics_ch6_4',
    type: 'MCQ',
    stem: 'ঘূর্ণিঝড়ের সময় জলীয় বাষ্প ওপরে উঠে জলকণায় পরিণত হয়। তখন সুপ্ততাপের কী ঘটে?',
    options: [
      { id: 'opt_6_4_5a', text: 'বাতাস থেকে শোষিত হয়', isCorrect: false },
      { id: 'opt_6_4_5b', text: 'শক্তি হিসেবে বের হয়ে আসে', isCorrect: true },
      { id: 'opt_6_4_5c', text: 'জলকণার ভেতরে জমা থাকে', isCorrect: false },
      { id: 'opt_6_4_5d', text: 'সমুদ্রের পানিতে ফিরে যায়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: শক্তি হিসেবে বের হয়ে আসে।',
      coreConcept: 'পানি বাষ্প হতে যতটুকু সুপ্ততাপ নেয়, বাষ্প পানি হতে ঠিক ততটুকু ছাড়ে।',
      stepDerivation: 'এই মুক্ত তাপই ঘূর্ণিঝড়ের প্রচণ্ড শক্তির উৎস হিসেবে কাজ করে।',
      distractorAnalysis: {
        opt_6_4_5a: 'বাষ্প থেকে পানি হওয়ার সময় তাপ শোষিত নয়, মুক্ত হয়।',
        opt_6_4_5c: 'বাষ্পের বাড়তি শক্তি জলকণায় থেকে যায় না, বের হয়ে আসে।',
        opt_6_4_5d: 'তাপ মুক্ত হয় ওপরের বাতাসে, সমুদ্রে নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 177,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch6_4_mcq_6',
    topicId: 'top_ssc_physics_ch6_4',
    type: 'MCQ',
    stem: 'বাষ্পায়নের হার নিচের কোনটির ওপর নির্ভর করে না?',
    options: [
      { id: 'opt_6_4_6a', text: 'তরলের উপরিভাগের ক্ষেত্রফল', isCorrect: false },
      { id: 'opt_6_4_6b', text: 'বাতাসের শুষ্কতা', isCorrect: false },
      { id: 'opt_6_4_6c', text: 'তরলের গভীরতা', isCorrect: true },
      { id: 'opt_6_4_6d', text: 'বাতাসের প্রবাহ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: তরলের গভীরতা।',
      coreConcept: 'বাষ্পায়ন ঘটে শুধু তরলের পৃষ্ঠ থেকে, তাই তরল কতটা গভীর তা হার ঠিক করে না।',
      stepDerivation: 'নিয়ামক ছয়টি: বাতাসের প্রবাহ, উপরিভাগের ক্ষেত্রফল, তরলের প্রকৃতি, বাতাসের চাপ, উষ্ণতা এবং বায়ুর শুষ্কতা।',
      distractorAnalysis: {
        opt_6_4_6a: 'ক্ষেত্রফল যত বেশি, বাষ্পায়ন তত বেশি।',
        opt_6_4_6b: 'বাতাস যত শুষ্ক, বাষ্পায়ন তত দ্রুত।',
        opt_6_4_6d: 'বাতাসের প্রবাহ বেশি হলে বাষ্পায়ন বেশি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'ষষ্ঠ অধ্যায়: বস্তুর ওপর তাপের প্রভাব',
        pageNumber: 177,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];

export const chapter6Questions: QuestionData[] = [
  ...batch1Questions,
  ...chapter6Batch2Questions,
  ...chapter6Batch3Questions,
];
