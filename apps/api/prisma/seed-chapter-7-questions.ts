import { ContentStatus } from '@prisma/client';
import { chapter7Batch2Questions } from './seed-chapter-7-questions-batch2';
import { chapter7Batch3Questions } from './seed-chapter-7-questions-batch3';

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
  {
    id: 'q_ch7_1_mcq_1',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: 'সরল স্পন্দন গতিসম্পন্ন কোনো কণার ত্বরণ ও সরণের মধ্যে সম্পর্ক কোনটি?',
    options: [
      { id: 'opt_7_1_1a', text: 'a ∝ x', isCorrect: false },
      { id: 'opt_7_1_1b', text: 'a ∝ -x', isCorrect: true },
      { id: 'opt_7_1_1c', text: 'a ∝ x²', isCorrect: false },
      { id: 'opt_7_1_1d', text: 'a ∝ 1/x', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: a ∝ -x।',
      coreConcept: 'সরল স্পন্দন গতিতে প্রত্যয়নী বল $F = -kx$ হওয়ায় ত্বরণ $a = -\\frac{k}{m}x$, অর্থাৎ ত্বরণ সরণের সমানুপাতিক এবং সর্বদা সাম্যাবস্থামুখী।',
      distractorAnalysis: {
        opt_7_1_1a: 'এতে ঋণাত্মক চিহ্ন নেই; তাহলে ত্বরণ সরণের দিকেই হতো, কিন্তু আসলে তা সরণের উল্টো দিকে।',
        opt_7_1_1c: 'ত্বরণ সরণের বর্গের সমানুপাতিক নয়।',
        opt_7_1_1d: 'সরণ বাড়লে ত্বরণের মান কমে না, বরং একই অনুপাতে বাড়ে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 188,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_mcq_2',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: 'সরল স্পন্দন গতিসম্পন্ন কোনো বস্তুর বেগ কোন অবস্থানে সর্বোচ্চ হয়?',
    options: [
      { id: 'opt_7_1_2a', text: 'সর্বোচ্চ বিস্তারের অবস্থানে', isCorrect: false },
      { id: 'opt_7_1_2b', text: 'সাম্যাবস্থানে', isCorrect: true },
      { id: 'opt_7_1_2c', text: 'বিস্তারের অর্ধেক দূরত্বে', isCorrect: false },
      { id: 'opt_7_1_2d', text: 'সর্বত্র বেগ সমান থাকে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সাম্যাবস্থানে।',
      coreConcept: 'সাম্যাবস্থা ($x = 0$) পার হওয়ার সময় স্প্রিংয়ের সঞ্চিত শক্তির পুরোটা গতিশক্তিতে বদলে যায়, তাই বেগ সবচেয়ে বেশি। প্রান্তে ($x = \\pm A$) ভরটি মুহূর্তের জন্য থামে, সেখানে বেগ শূন্য।',
      distractorAnalysis: {
        opt_7_1_2a: 'প্রান্তবিন্দুতে বেগ শূন্য কিন্তু ত্বরণ সর্বোচ্চ।',
        opt_7_1_2c: 'অর্ধেক বিস্তারে বেগ সর্বোচ্চের চেয়ে কম থাকে।',
        opt_7_1_2d: 'সরল স্পন্দনে বেগ প্রতিনিয়ত পরিবর্তিত হয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 189,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_mcq_3',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: 'কম্পাঙ্ক ($f$) ও পর্যায়কাল ($T$)-এর সঠিক সম্পর্ক কোনটি?',
    options: [
      { id: 'opt_7_1_3a', text: 'f = T', isCorrect: false },
      { id: 'opt_7_1_3b', text: 'fT = 1', isCorrect: true },
      { id: 'opt_7_1_3c', text: 'f = T²', isCorrect: false },
      { id: 'opt_7_1_3d', text: 'f = 2T', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: fT = 1।',
      coreConcept: 'কম্পাঙ্ক হলো পর্যায়কালের ব্যস্তানুপাতিক ($f = \\frac{1}{T} \\implies fT = 1$)।',
      distractorAnalysis: {
        opt_7_1_3a: '$f$ আর $T$ সমান নয়; একটি বাড়লে অন্যটি কমে।',
        opt_7_1_3c: 'পর্যায়কাল বাড়লে কম্পাঙ্ক কমে, কিন্তু $f = T^2$ হলে উল্টোটা হতো।',
        opt_7_1_3d: '$f$ ও $T$ ব্যস্তানুপাতিক, সমানুপাতিক নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 190,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_mcq_4',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: 'একটি দোলকের একটি পূর্ণ দোলনে 2 s সময় লাগে। দোলকটির কম্পাঙ্ক কত?',
    options: [
      { id: 'opt_7_1_4a', text: '0.5 Hz', isCorrect: true },
      { id: 'opt_7_1_4b', text: '1.0 Hz', isCorrect: false },
      { id: 'opt_7_1_4c', text: '2.0 Hz', isCorrect: false },
      { id: 'opt_7_1_4d', text: '0.25 Hz', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0.5 Hz।',
      coreConcept: 'কম্পাঙ্ক হলো প্রতি সেকেন্ডে পূর্ণ স্পন্দনের সংখ্যা: $f = \\frac{1}{T} = \\frac{1}{2} = 0.5\\text{ Hz}$।',
      distractorAnalysis: {
        opt_7_1_4b: 'এটি অর্ধেক দোলনের সময় $1\\text{ s}$-কে পর্যায়কাল ধরলে আসে।',
        opt_7_1_4c: 'এটি পর্যায়কালের মান ($2\\text{ s}$), কম্পাঙ্ক নয়।',
        opt_7_1_4d: '$4\\text{ s}$ পর্যায়কাল ধরলে এই মান আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 190,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_mcq_5',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: 'একটি সরল দোলকের কার্যকর দৈর্ঘ্য ৪ গুণ করা হলে দোলনকাল কত গুণ হবে?',
    options: [
      { id: 'opt_7_1_5a', text: '১/২ গুণ', isCorrect: false },
      { id: 'opt_7_1_5b', text: '২ গুণ', isCorrect: true },
      { id: 'opt_7_1_5c', text: '৪ গুণ', isCorrect: false },
      { id: 'opt_7_1_5d', text: '১৬ গুণ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ২ গুণ।',
      coreConcept: '$T = 2\\pi\\sqrt{\\frac{\\ell}{g}} \\implies T \\propto \\sqrt{\\ell}$।',
      stepDerivation: '$\\frac{T_2}{T_1} = \\sqrt{\\frac{4\\ell_1}{\\ell_1}} = \\sqrt{4} = 2$।',
      distractorAnalysis: {
        opt_7_1_5a: 'ব্যস্তানুপাতিক ধরা হয়েছে।',
        opt_7_1_5c: 'বর্গমূল নেওয়া হয়নি।',
        opt_7_1_5d: 'বর্গ করা হয়েছে, বর্গমূল নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 188,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_mcq_6',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: 'একটি সরল দোলকের ববের ভর 50 g থেকে বাড়িয়ে 100 g করা হলে (দৈর্ঘ্য অপরিবর্তিত রেখে) দোলনকাল—',
    options: [
      { id: 'opt_7_1_6a', text: 'দ্বিগুণ হবে', isCorrect: false },
      { id: 'opt_7_1_6b', text: 'অর্ধেক হবে', isCorrect: false },
      { id: 'opt_7_1_6c', text: 'অপরিবর্তিত থাকবে', isCorrect: true },
      { id: 'opt_7_1_6d', text: '√২ গুণ হবে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: অপরিবর্তিত থাকবে।',
      coreConcept: 'সরল দোলকের দোলনকালের সমীকরণ $T = 2\\pi\\sqrt{\\frac{\\ell}{g}}$-তে ভর ($m$) অনুপস্থিত; তাই ববের ভরের ওপর দোলনকাল নির্ভর করে না।',
      distractorAnalysis: {
        opt_7_1_6a: 'স্প্রিং-ভর ব্যবস্থার সাথে গুলিয়ে ফেলা হয়েছে।',
        opt_7_1_6b: 'সরল দোলকের সূত্রে ভরই নেই, তাই ভর বাড়লে দোলনকাল কমবে না।',
        opt_7_1_6d: 'স্প্রিংয়ে ভর দ্বিগুণ করলে $\\sqrt{2}$ গুণ হতো, সরল দোলকে নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 188,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_mcq_7',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: 'স্প্রিং ধ্রুবকের ($k$) SI একক কোনটি?',
    options: [
      { id: 'opt_7_1_7a', text: 'N·m', isCorrect: false },
      { id: 'opt_7_1_7b', text: 'N/m', isCorrect: true },
      { id: 'opt_7_1_7c', text: 'N/m²', isCorrect: false },
      { id: 'opt_7_1_7d', text: 'kg/s', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: N/m।',
      coreConcept: '$|F| = kx \\implies k = \\frac{F}{x}$ হওয়ায় স্প্রিং ধ্রুবকের SI একক নিউটন প্রতি মিটার ($\\text{N/m}$)।',
      distractorAnalysis: {
        opt_7_1_7a: '$\\text{N}\\cdot\\text{m}$ হলো কাজ বা টর্কের একক।',
        opt_7_1_7c: '$\\text{N/m}^2$ হলো চাপের একক (প্যাসকেল)।',
        opt_7_1_7d: '$\\text{N/m} = \\text{kg/s}^2$; $\\text{kg/s}$ নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 188,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_mcq_8',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: '100 N/m স্প্রিং ধ্রুবকবিশিষ্ট একটি স্প্রিংয়ের সাথে 1 kg ভর যুক্ত করে দোলালে এর দোলনকাল কত হবে?',
    options: [
      { id: 'opt_7_1_8a', text: '0.314 s', isCorrect: false },
      { id: 'opt_7_1_8b', text: '0.628 s', isCorrect: true },
      { id: 'opt_7_1_8c', text: '1.256 s', isCorrect: false },
      { id: 'opt_7_1_8d', text: '6.28 s', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0.628 s।',
      coreConcept: 'স্প্রিং-ভর ব্যবস্থার দোলনকাল $T = 2\\pi\\sqrt{\\frac{m}{k}}$।',
      stepDerivation: '$T = 2\\pi\\sqrt{\\frac{1}{100}} = 2 \\times 3.1416 \\times 0.1 = 0.628\\text{ s}$।',
      distractorAnalysis: {
        opt_7_1_8a: '$\\pi \\times 0.1$ হিসাব করা হয়েছে ($2$ বাদ পড়েছে)।',
        opt_7_1_8c: '$2\\pi$-এর বদলে $4\\pi$ দিয়ে গুণ করলে এই মান আসে।',
        opt_7_1_8d: '$k = 1\\text{ N/m}$ ধরে হিসাব করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 188,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_mcq_9',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: 'সরল স্পন্দন গতির সাম্যাবস্থায় কোনটি শূন্য হয়?',
    options: [
      { id: 'opt_7_1_9a', text: 'বেগ', isCorrect: false },
      { id: 'opt_7_1_9b', text: 'গতিশক্তি', isCorrect: false },
      { id: 'opt_7_1_9c', text: 'প্রত্যয়নী বল', isCorrect: true },
      { id: 'opt_7_1_9d', text: 'কম্পাঙ্ক', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: প্রত্যয়নী বল।',
      coreConcept: 'সাম্যাবস্থায় সরণ $x = 0$, তাই $F = -kx = 0$; বল শূন্য বলে ত্বরণও শূন্য।',
      distractorAnalysis: {
        opt_7_1_9a: 'সাম্যাবস্থায় বেগ সর্বোচ্চ।',
        opt_7_1_9b: 'সাম্যাবস্থায় গতিশক্তি সর্বোচ্চ।',
        opt_7_1_9d: 'কম্পাঙ্ক ধ্রুব থাকে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 188,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_mcq_10',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: 'একটি সরল দোলকের দোলনকাল $T$। এটি সাম্যাবস্থা থেকে এক প্রান্তে যেতে কত সময় নেবে?',
    options: [
      { id: 'opt_7_1_10a', text: 'T/4', isCorrect: true },
      { id: 'opt_7_1_10b', text: 'T/2', isCorrect: false },
      { id: 'opt_7_1_10c', text: 'T', isCorrect: false },
      { id: 'opt_7_1_10d', text: '3T/4', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: T/4।',
      coreConcept: 'একটি পূর্ণ দোলনে ৪টি সমান অংশ থাকে: সাম্যাবস্থা $\\to$ ডান প্রান্ত $\\to$ সাম্যাবস্থা $\\to$ বাম প্রান্ত $\\to$ সাম্যাবস্থা। তাই প্রতিটি অংশে সময় লাগে $T/4$।',
      distractorAnalysis: {
        opt_7_1_10b: 'এক প্রান্ত থেকে অপর প্রান্তে যেতে $T/2$ সময় লাগে।',
        opt_7_1_10c: 'একটি পূর্ণ দোলনের সময় $T$।',
        opt_7_1_10d: 'তিনটি চতুর্থাংশের সময়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 190,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_mcq_16',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'MCQ',
    stem: '1 m লম্বা সুতায় 10 g ভরের একটি পাথর ঝুলিয়ে ছোট কোণে দোলানো হলো। দোলনকাল কত? (g = 9.8 m/s²)',
    options: [
      { id: 'opt_7_1_16a', text: '1.0 s', isCorrect: false },
      { id: 'opt_7_1_16b', text: '2.0 s', isCorrect: true },
      { id: 'opt_7_1_16c', text: '3.1 s', isCorrect: false },
      { id: 'opt_7_1_16d', text: '6.3 s', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 2.0 s।',
      coreConcept: 'সরল দোলকের দোলনকাল $T = 2\\pi\\sqrt{\\frac{l}{g}}$; পাথরের ভর হিসাবে লাগে না।',
      stepDerivation: '$$T = 2\\pi\\sqrt{\\frac{1}{9.8}} \\approx 2.0\\text{ s}$$',
      distractorAnalysis: {
        opt_7_1_16a: '$2\\pi$-এর বদলে $\\pi$ দিয়ে গুণ করলে এটি আসে; তা অর্ধেক দোলনের সময়।',
        opt_7_1_16c: 'এটি কেবল $\\pi$-এর মান; $\\frac{l}{g}$-এর বর্গমূল ও 2 বাদ পড়েছে।',
        opt_7_1_16d: 'এটি $2\\pi$-এর মান; $g$ দিয়ে ভাগ করা হয়নি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 188,
      },
      proTipShortcut: '1 m লম্বা দোলকের দোলনকাল প্রায় 2 s, মনে রাখলে উত্তর যাচাই করা সহজ।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_2_mcq_1',
    topicId: 'top_ssc_physics_ch7_2',
    type: 'MCQ',
    stem: 'নিচের কোনটি অনুপ্রস্থ তরঙ্গের বৈশিষ্ট্য?',
    options: [
      { id: 'opt_7_2_1a', text: 'কণা তরঙ্গপ্রবাহের সমান্তরালে কাঁপে', isCorrect: false },
      { id: 'opt_7_2_1b', text: 'সংকোচন ও প্রসারণ তৈরি করে এগোয়', isCorrect: false },
      { id: 'opt_7_2_1c', text: 'কণা তরঙ্গপ্রবাহের দিকের সাথে লম্বভাবে কাঁপে', isCorrect: true },
      { id: 'opt_7_2_1d', text: 'কণা তরঙ্গের সাথে দূরে সরে যায়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: কণা তরঙ্গপ্রবাহের দিকের সাথে লম্বভাবে কাঁপে।',
      coreConcept: 'অনুপ্রস্থ তরঙ্গে কণার কম্পন ও তরঙ্গ গতির দিক পরস্পর লম্ব ($90^\\circ$) থাকে এবং তরঙ্গশীর্ষ ও তরঙ্গপাদ গঠিত হয়।',
      distractorAnalysis: {
        opt_7_2_1a: 'এটি অনুদৈর্ঘ্য তরঙ্গের বৈশিষ্ট্য।',
        opt_7_2_1b: 'সংকোচন-প্রসারণ অনুদৈর্ঘ্য তরঙ্গে ঘটে।',
        opt_7_2_1d: 'কোনো যান্ত্রিক তরঙ্গেই মাধ্যমের কণা তরঙ্গের সাথে সরে যায় না; নিজের জায়গায় কাঁপে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 195,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_2_mcq_2',
    topicId: 'top_ssc_physics_ch7_2',
    type: 'MCQ',
    stem: 'একটি তরঙ্গের কম্পাঙ্ক 50 Hz এবং তরঙ্গদৈর্ঘ্য 4 m হলে তরঙ্গবেগ কত?',
    options: [
      { id: 'opt_7_2_2a', text: '12.5 m/s', isCorrect: false },
      { id: 'opt_7_2_2b', text: '54 m/s', isCorrect: false },
      { id: 'opt_7_2_2c', text: '200 m/s', isCorrect: true },
      { id: 'opt_7_2_2d', text: '400 m/s', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 200 m/s।',
      coreConcept: '$v = f\\lambda$।',
      stepDerivation: '$v = 50 \\times 4 = 200\\text{ m/s}$।',
      distractorAnalysis: {
        opt_7_2_2a: '$f/\\lambda$ করা হয়েছে।',
        opt_7_2_2b: 'যোগ করা হয়েছে।',
        opt_7_2_2d: 'তরঙ্গদৈর্ঘ্য $4\\text{ m}$-এর বদলে $8\\text{ m}$ ধরলে এই মান আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 195,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_2_mcq_3',
    topicId: 'top_ssc_physics_ch7_2',
    type: 'MCQ',
    stem: 'পরপর দুটি তরঙ্গশীর্ষের মধ্যবর্তী দূরত্ব 2.5 m। তরঙ্গের বেগ 25 m/s হলে পর্যায়কাল কত?',
    options: [
      { id: 'opt_7_2_3a', text: '0.1 s', isCorrect: true },
      { id: 'opt_7_2_3b', text: '0.4 s', isCorrect: false },
      { id: 'opt_7_2_3c', text: '2.5 s', isCorrect: false },
      { id: 'opt_7_2_3d', text: '10 s', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0.1 s।',
      coreConcept: '$v = \\frac{\\lambda}{T} \\implies T = \\frac{\\lambda}{v}$।',
      stepDerivation: '$T = \\frac{2.5}{25} = 0.1\\text{ s}$।',
      distractorAnalysis: {
        opt_7_2_3b: 'বেগ ব্যবহার না করে $1/\\lambda = 1/2.5$ করা হয়েছে।',
        opt_7_2_3c: 'তরঙ্গদৈর্ঘ্যের মান লেখা হয়েছে।',
        opt_7_2_3d: 'এটি কম্পাঙ্ক $f = v/\\lambda = 10\\text{ Hz}$-এর মান, পর্যায়কাল নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 195,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_2_mcq_4',
    topicId: 'top_ssc_physics_ch7_2',
    type: 'MCQ',
    stem: 'স্প্রিংয়ের সংকোচন ও প্রসারণের মাধ্যমে সৃষ্ট তরঙ্গ কোন ধরনের?',
    options: [
      { id: 'opt_7_2_4a', text: 'অনুপ্রস্থ তরঙ্গ', isCorrect: false },
      { id: 'opt_7_2_4b', text: 'অনুদৈর্ঘ্য তরঙ্গ', isCorrect: true },
      { id: 'opt_7_2_4c', text: 'তড়িৎচুম্বকীয় তরঙ্গ', isCorrect: false },
      { id: 'opt_7_2_4d', text: 'তাপ তরঙ্গ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: অনুদৈর্ঘ্য তরঙ্গ।',
      coreConcept: 'স্প্রিংয়ের কুণ্ডলী তরঙ্গের বেগের দিক বরাবরই সামনে-পেছনে কাঁপে, তাই তরঙ্গটি অনুদৈর্ঘ্য।',
      distractorAnalysis: {
        opt_7_2_4a: 'দড়িতে ওপর-নিচে ঝাঁকালে অনুপ্রস্থ হয়, স্প্রিংয়ের সংকোচন-প্রসারণে নয়।',
        opt_7_2_4c: 'স্প্রিংয়ে যান্ত্রিক তরঙ্গ তৈরি হয়।',
        opt_7_2_4d: 'তাপীয় বিকিরণ তড়িৎচুম্বকীয় তরঙ্গ।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 194,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_2_mcq_5',
    topicId: 'top_ssc_physics_ch7_2',
    type: 'MCQ',
    stem: 'একটি তরঙ্গের পর্যায়কাল 0.02 s এবং তরঙ্গদৈর্ঘ্য 0.4 m। এর তরঙ্গবেগ কত?',
    options: [
      { id: 'opt_7_2_5a', text: '8 m/s', isCorrect: false },
      { id: 'opt_7_2_5b', text: '20 m/s', isCorrect: true },
      { id: 'opt_7_2_5c', text: '50 m/s', isCorrect: false },
      { id: 'opt_7_2_5d', text: '0.008 m/s', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 20 m/s।',
      coreConcept: '$v = \\frac{\\lambda}{T}$।',
      stepDerivation: '$v = \\frac{0.4}{0.02} = 20\\text{ m/s}$।',
      distractorAnalysis: {
        opt_7_2_5a: '$\\lambda$-কে $T$ দিয়ে ভাগ না করে 20 দিয়ে গুণ করা হয়েছে।',
        opt_7_2_5c: 'এটি কম্পাঙ্ক $f = 1/0.02 = 50\\text{ Hz}$।',
        opt_7_2_5d: '$\\lambda \\times T$ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 195,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_2_mcq_6',
    topicId: 'top_ssc_physics_ch7_2',
    type: 'MCQ',
    stem: 'তরঙ্গের দুটি কণা "সমদশায়" আছে বলতে কী বোঝায়?',
    options: [
      { id: 'opt_7_2_6a', text: 'তাদের সরণ বিপরীতমুখী', isCorrect: false },
      { id: 'opt_7_2_6b', text: 'তাদের সরণ ও গতির দিক একই', isCorrect: true },
      { id: 'opt_7_2_6c', text: 'তাদের মধ্যে দূরত্ব λ/2', isCorrect: false },
      { id: 'opt_7_2_6d', text: 'তাদের কম্পাঙ্ক অসমান', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: তাদের সরণ ও গতির দিক একই।',
      coreConcept: 'একই দশার দুটি কণার সরণ ও চলার দিক একই থাকে। পাশাপাশি এমন দুটি কণার দূরত্বই তরঙ্গদৈর্ঘ্য $\\lambda$।',
      distractorAnalysis: {
        opt_7_2_6a: 'সরণ বিপরীতমুখী হলে দশা বিপরীত, এক নয়।',
        opt_7_2_6c: '$\\lambda/2$ দূরত্ব মানে বিপরীত দশা।',
        opt_7_2_6d: 'একই তরঙ্গের সব কণার কম্পাঙ্ক সমান।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 197,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_2_mcq_7',
    topicId: 'top_ssc_physics_ch7_2',
    type: 'MCQ',
    stem: 'পুকুরের পানিতে ভাসমান একটি কর্ক 4 সেকেন্ডে ১২ বার সম্পূর্ণ ওঠানামা করে। তরঙ্গটির কম্পাঙ্ক কত?',
    options: [
      { id: 'opt_7_2_7a', text: '0.33 Hz', isCorrect: false },
      { id: 'opt_7_2_7b', text: '3 Hz', isCorrect: true },
      { id: 'opt_7_2_7c', text: '4 Hz', isCorrect: false },
      { id: 'opt_7_2_7d', text: '48 Hz', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 3 Hz।',
      coreConcept: 'কম্পাঙ্ক $f = \\frac{\\text{কম্পন সংখ্যা}}{\\text{সময়}}$।',
      stepDerivation: '$f = \\frac{12}{4} = 3\\text{ Hz}$।',
      distractorAnalysis: {
        opt_7_2_7a: 'এটি পর্যায়কাল $T = 4/12 = 0.33\\text{ s}$।',
        opt_7_2_7c: 'সময়ের মান বসানো হয়েছে।',
        opt_7_2_7d: 'গুণ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 195,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_2_mcq_8',
    topicId: 'top_ssc_physics_ch7_2',
    type: 'MCQ',
    stem: 'তরঙ্গের ক্ষেত্রে নিচের কোন ঘটনাগুলো ঘটে?',
    options: [
      { id: 'opt_7_2_8a', text: 'শুধু প্রতিফলন ও প্রতিসরণ', isCorrect: false },
      { id: 'opt_7_2_8b', text: 'শুধু উপরিপাতন', isCorrect: false },
      { id: 'opt_7_2_8c', text: 'প্রতিফলন, প্রতিসরণ ও উপরিপাতন', isCorrect: true },
      { id: 'opt_7_2_8d', text: 'মাধ্যমের কণার স্থায়ী স্থানান্তর', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: প্রতিফলন, প্রতিসরণ ও উপরিপাতন।',
      coreConcept: 'সকল তরঙ্গ প্রতিফলিত হয়, মাধ্যম বদলালে প্রতিসরিত হয় এবং একাধিক তরঙ্গ মিলিত হলে উপরিপাতন ঘটে।',
      distractorAnalysis: {
        opt_7_2_8a: 'এ দুটির সাথে উপরিপাতনও ঘটে, তাই এটি অসম্পূর্ণ।',
        opt_7_2_8b: 'প্রতিফলন ও প্রতিসরণও তরঙ্গের বৈশিষ্ট্য।',
        opt_7_2_8d: 'কণা নিজের জায়গায় কাঁপে, তরঙ্গের সাথে সরে যায় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 192,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_2_mcq_9',
    topicId: 'top_ssc_physics_ch7_2',
    type: 'MCQ',
    stem: 'একটি বস্তু বাতাসে প্রতি সেকেন্ডে ১০০ বার কাঁপছে। এতে কোন ধরনের শব্দ তৈরি হবে?',
    options: [
      { id: 'opt_7_2_9a', text: 'শব্দেতর শব্দ', isCorrect: false },
      { id: 'opt_7_2_9b', text: 'শ্রাব্য শব্দ', isCorrect: true },
      { id: 'opt_7_2_9c', text: 'শব্দোত্তর শব্দ', isCorrect: false },
      { id: 'opt_7_2_9d', text: 'কোনো শব্দই নয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: শ্রাব্য শব্দ।',
      coreConcept: 'কম্পাঙ্ক $100\\text{ Hz}$, যা শ্রাব্যতার সীমা $20\\text{ Hz}$ থেকে $20,000\\text{ Hz}$-এর ভেতরে।',
      distractorAnalysis: {
        opt_7_2_9a: 'শব্দেতর হতে হলে কম্পাঙ্ক $20\\text{ Hz}$-এর কম হতে হয়।',
        opt_7_2_9c: 'শব্দোত্তর হতে হলে কম্পাঙ্ক $20\\text{ kHz}$-এর বেশি হতে হয়।',
        opt_7_2_9d: 'কম্পমান বস্তু বাতাসে সংকোচন ও প্রসারণ তৈরি করে, তাই শব্দ হবেই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 199,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_1_cq_1',
    topicId: 'top_ssc_physics_ch7_1',
    type: 'CQ_CREATIVE',
    stem: 'একটি সরল দোলকের দৈর্ঘ্য 1.2 m এবং ববের ভর 50 g। দোলকটিকে ছোট কোণে দোলানো হচ্ছে, যাতে বিস্তার 10 cm হয়। ওই স্থানে অভিকর্ষজ ত্বরণ g = 9.8 m/s²।',
    options: null,
    explanation: {
      directAnswer: 'গ: দোলনকাল প্রায় 2.20 s এবং কম্পাঙ্ক প্রায় 0.455 Hz। ঘ: দোলনকাল 2 s করতে দৈর্ঘ্য প্রায় 0.207 m কমিয়ে 0.993 m করতে হবে; ভর বা বিস্তার বদলে কাজ হবে না।',
      coreConcept: 'সরল দোলকের দোলনকাল $T = 2\\pi\\sqrt{\\frac{\\ell}{g}}$ এবং সেকেন্ড দোলকের শর্ত ($T = 2\\text{ s}$)।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 188,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'প্রত্যয়নী বল (বা ত্বরণ) যে সরণের সমানুপাতিক ও বিপরীতমুখী তা উল্লেখ করলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'দোলনকাল অপরিবর্তিত থাকবে বললে ১; সূত্রে ভর নেই এবং কারণ ব্যাখ্যা করলে আরও ১।',
      },
      ga: {
        mark: 3,
        criteria: 'সূত্র লিখলে ১, মান বসিয়ে $T \\approx 2.20\\text{ s}$ পেলে ১, $f \\approx 0.455\\text{ Hz}$ পেলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'কেবল দৈর্ঘ্য বদলাতে হবে এ যুক্তিতে ১, $l\' = 0.993\\text{ m}$ নির্ণয়ে ১, $0.207\\text{ m}$ কমানো নির্ণয়ে ১, কারণসহ সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch7_2_cq_1',
    topicId: 'top_ssc_physics_ch7_2',
    type: 'CQ_CREATIVE',
    stem: 'একটি পুকুরের পানিতে ভাসমান একটি কাঠের টুকরা 5 সেকেন্ডে ২০ বার ওপর-নিচে দোলে। পরপর দুটি ঢেউয়ের শীর্ষের মধ্যবর্তী দূরত্ব 0.45 m। ঢেউ বারবার তীরে এসে পৌঁছালেও কাঠের টুকরাটি তীরে আসে না।',
    options: null,
    explanation: {
      directAnswer: 'গ: কম্পাঙ্ক 4 Hz এবং তরঙ্গের বেগ 1.8 m/s। ঘ: তরঙ্গ শক্তি বয়ে নেয়, মাধ্যমের কণা নয়; পানির কণা নিজের জায়গায় ওপর-নিচে কাঁপে বলে কাঠের টুকরাটিও তীরে ভেসে যায় না।',
      coreConcept: 'তরঙ্গ কম্পাঙ্ক $f = \\frac{N}{t}$, তরঙ্গবেগ $v = f\\lambda$ এবং তরঙ্গের শক্তি সঞ্চালন ধর্ম।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'সপ্তম অধ্যায়: তরঙ্গ ও শব্দ',
        pageNumber: 195,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'বিচ্যুতি বা আন্দোলনের স্থানান্তর উল্লেখ করে সংজ্ঞা দিলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'প্রতিটি সঠিক পার্থক্যে ১ করে মোট ২।',
      },
      ga: {
        mark: 3,
        criteria: '$f = 4\\text{ Hz}$ পেলে ১, $\\lambda = 0.45\\text{ m}$ শনাক্ত করলে ১, $v = 1.8\\text{ m/s}$ পেলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'ঢেউ ও কণার গতি আলাদা করলে ১, কণার কম্পন লম্বভাবে নিজ স্থানে তা বললে ১, শক্তি স্থানান্তরের ব্যাখ্যায় ১, কাঠের টুকরা প্রসঙ্গে সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];

export const chapter7Questions: QuestionData[] = [
  ...batch1Questions,
  ...chapter7Batch2Questions,
  ...chapter7Batch3Questions,
];
