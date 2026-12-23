import { ContentStatus } from '@prisma/client';
import { chapter8Batch2Questions } from './seed-chapter-8-questions-batch2';
import { chapter8Batch3Questions } from './seed-chapter-8-questions-batch3';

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
    id: 'q_ch8_1_mcq_1',
    topicId: 'top_ssc_physics_ch8_1',
    type: 'MCQ',
    stem: 'আলো মূলত এক ধরনের কী?',
    options: [
      { id: 'opt_8_1_1a', text: 'যান্ত্রিক অনুদৈর্ঘ্য তরঙ্গ', isCorrect: false },
      { id: 'opt_8_1_1b', text: 'তাড়িতচৌম্বক অনুপ্রস্থ তরঙ্গ', isCorrect: true },
      { id: 'opt_8_1_1c', text: 'শব্দ তরঙ্গ', isCorrect: false },
      { id: 'opt_8_1_1d', text: 'স্থির তড়িৎক্ষেত্র', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: তাড়িতচৌম্বক অনুপ্রস্থ তরঙ্গ।',
      coreConcept: 'আলো বিদ্যুৎচৌম্বকীয় তরঙ্গ (Electromagnetic Wave)। এতে বৈদ্যুতিক ও চৌম্বক ক্ষেত্র তরঙ্গের বেগের সাথে লম্বভাবে কাঁপে, তাই এটি অনুপ্রস্থ এবং শূন্যস্থানেও চলতে পারে।',
      distractorAnalysis: {
        opt_8_1_1a: 'যান্ত্রিক তরঙ্গ সঞ্চালনের জন্য মাধ্যম প্রয়োজন হয়, যেমন শব্দ।',
        opt_8_1_1c: 'শব্দ একটি অনুদৈর্ঘ্য যান্ত্রিক তরঙ্গ।',
        opt_8_1_1d: 'আলো এগিয়ে চলা তরঙ্গ; এর ক্ষেত্র স্থির নয়, সময়ের সাথে বদলায়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 212,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_2',
    topicId: 'top_ssc_physics_ch8_1',
    type: 'MCQ',
    stem: 'দৃশ্যমান আলোর চেয়ে তরঙ্গদৈর্ঘ্য সামান্য কম, এমন বিদ্যুৎচৌম্বকীয় তরঙ্গ কোনটি?',
    options: [
      { id: 'opt_8_1_2a', text: 'ইনফ্রারেড', isCorrect: false },
      { id: 'opt_8_1_2b', text: 'আলট্রা ভায়োলেট', isCorrect: true },
      { id: 'opt_8_1_2c', text: 'মাইক্রোওয়েভ', isCorrect: false },
      { id: 'opt_8_1_2d', text: 'রেডিও ওয়েভ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: আলট্রা ভায়োলেট।',
      coreConcept: 'দৃশ্যমান আলোর সবচেয়ে ছোট তরঙ্গদৈর্ঘ্য বেগুনির, প্রায় $400\\text{ nm}$। এর চেয়ে একটু ছোট তরঙ্গদৈর্ঘ্যের আলো আলট্রা ভায়োলেট বা অতিবেগুনি, আমরা তা দেখতে পাই না।',
      distractorAnalysis: {
        opt_8_1_2a: 'ইনফ্রারেডের তরঙ্গদৈর্ঘ্য লাল আলোর চেয়ে বেশি।',
        opt_8_1_2c: 'মাইক্রোওয়েভের তরঙ্গদৈর্ঘ্য দৃশ্যমান আলোর চেয়ে অনেক বেশি।',
        opt_8_1_2d: 'রেডিও ওয়েভের তরঙ্গদৈর্ঘ্য এগুলোর মধ্যে সবচেয়ে বেশি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 213,
      },
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_3',
    topicId: 'top_ssc_physics_ch8_1',
    type: 'MCQ',
    stem: 'মানুষের চোখ কোন তরঙ্গদৈর্ঘ্যের আলো দেখতে পায়?',
    options: [
      { id: 'opt_8_1_3a', text: '100 nm – 300 nm', isCorrect: false },
      { id: 'opt_8_1_3b', text: '400 nm – 700 nm', isCorrect: true },
      { id: 'opt_8_1_3c', text: '800 nm – 1200 nm', isCorrect: false },
      { id: 'opt_8_1_3d', text: '1 mm – 1 m', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 400 nm – 700 nm।',
      coreConcept: 'সমগ্র তাড়িতচৌম্বক বর্ণালির কেবল $400\\text{ nm}$ (বেগুনি) থেকে $700\\text{ nm}$ (লাল) পর্যন্ত তরঙ্গদৈর্ঘ্যের অংশই আমাদের চোখে দর্শনের অনুভূতি জাগায়।',
      distractorAnalysis: {
        opt_8_1_3a: 'এটি অতিবেগুনি (UV) রশ্মির অঞ্চল।',
        opt_8_1_3c: 'এটি অবলোহিত (Infrared) রশ্মির অঞ্চল।',
        opt_8_1_3d: 'এটি মাইক্রোওয়েভ ও বেতার তরঙ্গের অঞ্চল।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 213,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_4',
    topicId: 'top_ssc_physics_ch8_2',
    type: 'MCQ',
    stem: 'আলোর প্রতিফলনের দ্বিতীয় সূত্র অনুযায়ী কোনটি সব সময় সত্য?',
    options: [
      { id: 'opt_8_1_4a', text: 'আপতন কোণ > প্রতিফলন কোণ', isCorrect: false },
      { id: 'opt_8_1_4b', text: 'আপতন কোণ = প্রতিফলন কোণ', isCorrect: true },
      { id: 'opt_8_1_4c', text: 'আপতন কোণ + প্রতিফলন কোণ = 90°', isCorrect: false },
      { id: 'opt_8_1_4d', text: 'প্রতিফলন কোণ সর্বদা 45°', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: আপতন কোণ = প্রতিফলন কোণ।',
      coreConcept: 'আলোর প্রতিফলনের দ্বিতীয় সূত্রানুসারে আপতন কোণ ($\\theta_i$) ও প্রতিফলন কোণ ($\\theta_r$) সর্বদা পরস্পর সমান।',
      distractorAnalysis: {
        opt_8_1_4a: 'প্রতিফলনে কোণ দুটি সব সময় সমান, একটি বড় অন্যটি ছোট হয় না।',
        opt_8_1_4c: 'তাদের যোগফল কেবল $\\theta_i = 45^\\circ$ হলে $90^\\circ$ হয়, সর্বদা নয়।',
        opt_8_1_4d: 'প্রতিফলন কোণ আপতন কোণের সমান হয়, তাই আপতন কোণ বদলালে এটিও বদলায়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 215,
      },
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_5',
    topicId: 'top_ssc_physics_ch8_2',
    type: 'MCQ',
    stem: 'একটি আলোকরশ্মি কোনো সমতল দর্পণে অভিলম্বের সাথে 42° কোণে আপতিত হলে, আপতিত রশ্মি ও প্রতিফলিত রশ্মির মধ্যবর্তী কোণ কত?',
    options: [
      { id: 'opt_8_1_5a', text: '42°', isCorrect: false },
      { id: 'opt_8_1_5b', text: '48°', isCorrect: false },
      { id: 'opt_8_1_5c', text: '84°', isCorrect: true },
      { id: 'opt_8_1_5d', text: '96°', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 84°।',
      coreConcept: 'আপতিত ও প্রতিফলিত রশ্মির মধ্যবর্তী কোণ $= \\theta_i + \\theta_r = 2\\theta_i$।',
      stepDerivation: '$$\\theta_i + \\theta_r = 42^\\circ + 42^\\circ = 84^\\circ$$',
      distractorAnalysis: {
        opt_8_1_5a: 'এটি কেবল প্রতিফলন কোণের মান।',
        opt_8_1_5b: '$90^\\circ - 42^\\circ = 48^\\circ$ হলো রশ্মি ও দর্পণের তলের মধ্যকার কোণ।',
        opt_8_1_5d: 'দর্পণের তলের সাথে কোণকে ($48^\\circ$) দ্বিগুণ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 215,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_6',
    topicId: 'top_ssc_physics_ch8_2',
    type: 'MCQ',
    stem: 'একটি আলোকরশ্মি কোনো সমতল দর্পণের ওপর লম্বভাবে আপতিত হলে প্রতিফলন কোণের মান কত হবে?',
    options: [
      { id: 'opt_8_1_6a', text: '0°', isCorrect: true },
      { id: 'opt_8_1_6b', text: '45°', isCorrect: false },
      { id: 'opt_8_1_6c', text: '90°', isCorrect: false },
      { id: 'opt_8_1_6d', text: '180°', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0°।',
      coreConcept: 'রশ্মি পৃষ্ঠের ওপর লম্বভাবে পড়া মানে এটি অভিলম্বের সাথে $0^\\circ$ কোণ তৈরি করে ($\\theta_i = 0^\\circ$), তাই $\\theta_r = 0^\\circ$ হয়ে একই পথে ফিরে আসে।',
      distractorAnalysis: {
        opt_8_1_6b: '$45^\\circ$ হতে হলে রশ্মিকে অভিলম্বের সাথে $45^\\circ$ কোণে পড়তে হতো।',
        opt_8_1_6c: '$90^\\circ$ হলো দর্পণের তলের সাথে কোণ; প্রতিফলন কোণ মাপা হয় অভিলম্বের সাথে।',
        opt_8_1_6d: 'বিপরীত দিকে যাওয়ার কোণ $180^\\circ$ হলেও প্রতিফলন কোণ $0^\\circ$।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 215,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_7',
    topicId: 'top_ssc_physics_ch8_2',
    type: 'MCQ',
    stem: 'বইয়ের পাতা বা ঘরের দেয়াল সব দিক থেকে দেখা যায় কোন ধরনের প্রতিফলনের কারণে?',
    options: [
      { id: 'opt_8_1_7a', text: 'নিয়মিত প্রতিফলন', isCorrect: false },
      { id: 'opt_8_1_7b', text: 'ব্যাপ্ত প্রতিফলন', isCorrect: true },
      { id: 'opt_8_1_7c', text: 'পূর্ণ অভ্যন্তরীণ প্রতিফলন', isCorrect: false },
      { id: 'opt_8_1_7d', text: 'আলোর বিচ্ছুরণ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ব্যাপ্ত প্রতিফলন।',
      coreConcept: 'অমসৃণ তলে পড়া আলো নানা দিকে ছড়িয়ে যায়; একে ব্যাপ্ত প্রতিফলন (Diffuse Reflection) বলে। সব দিকেই কিছু আলো যায় বলে যেকোনো জায়গা থেকে বস্তুটি দেখা যায়।',
      distractorAnalysis: {
        opt_8_1_7a: 'নিয়মিত প্রতিফলনে আলো কেবল নির্দিষ্ট দিকে যায় এবং প্রতিবিম্ব তৈরি করে।',
        opt_8_1_7c: 'এটি ঘটে ঘন মাধ্যম থেকে হালকা মাধ্যমে যাওয়ার সময়, দেয়াল বা কাগজে নয়।',
        opt_8_1_7d: 'বিচ্ছুরণ হলো সাদা আলোর বিভিন্ন রঙে ভাগ হয়ে যাওয়া।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 218,
      },
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_8',
    topicId: 'top_ssc_physics_ch8_2',
    type: 'MCQ',
    stem: 'আপতিত ও প্রতিফলিত রশ্মির মধ্যবর্তী কোণ 120° হলে আপতিত রশ্মি দর্পণের তলের সাথে কত কোণ তৈরি করে?',
    options: [
      { id: 'opt_8_1_8a', text: '30°', isCorrect: true },
      { id: 'opt_8_1_8b', text: '60°', isCorrect: false },
      { id: 'opt_8_1_8c', text: '90°', isCorrect: false },
      { id: 'opt_8_1_8d', text: '120°', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 30°।',
      coreConcept: '$\\theta_i + \\theta_r = 120^\\circ$ ও $\\theta_i = \\theta_r$ হওয়ায় $\\theta_i = 60^\\circ$। অতএব দর্পণের তলের সাথে দর্পণের তলের সাথে কোণ $= 90^\\circ - 60^\\circ = 30^\\circ$।',
      distractorAnalysis: {
        opt_8_1_8b: '$60^\\circ$ হলো অভিলম্বের সাথে আপতন কোণ, তলের সাথে নয়।',
        opt_8_1_8c: '$90^\\circ$ হলো অভিলম্ব ও তলের মধ্যকার কোণ।',
        opt_8_1_8d: 'এটি দুই রশ্মির মধ্যবর্তী কোণ, যা প্রশ্নেই দেওয়া আছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 215,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_9',
    topicId: 'top_ssc_physics_ch8_3',
    type: 'MCQ',
    stem: 'টেলিস্কোপের আয়নায় প্রলেপ কাচের পেছনে না দিয়ে সামনের পৃষ্ঠে দেওয়া হয় কেন?',
    options: [
      { id: 'opt_8_1_9a', text: 'দুটির বদলে একটি স্পষ্ট প্রতিবিম্ব পেতে', isCorrect: true },
      { id: 'opt_8_1_9b', text: 'আয়নার ফোকাস দূরত্ব দ্বিগুণ করতে', isCorrect: false },
      { id: 'opt_8_1_9c', text: 'প্রতিবিম্ব সোজা করতে', isCorrect: false },
      { id: 'opt_8_1_9d', text: 'আলোর রং বদলাতে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: দুটির বদলে একটি স্পষ্ট প্রতিবিম্ব পেতে।',
      coreConcept: 'প্রলেপ পেছনে থাকলে কাচের সামনের পৃষ্ঠ থেকেও প্রায় $4\\%$ আলো প্রতিফলিত হয়ে একটি হালকা বাড়তি প্রতিবিম্ব তৈরি করে। সামনের পৃষ্ঠে প্রলেপ দিলে এই দ্বিতীয় প্রতিবিম্ব আর হয় না।',
      distractorAnalysis: {
        opt_8_1_9b: 'ফোকাস দূরত্ব নির্ভর করে আয়নার বক্রতার ওপর, প্রলেপের জায়গার ওপর নয়।',
        opt_8_1_9c: 'প্রতিবিম্ব সোজা না উল্টো হবে তা ঠিক হয় বস্তুর অবস্থান ও আয়নার ধরন দিয়ে।',
        opt_8_1_9d: 'প্রলেপের জায়গা বদলালে আলোর রং বদলায় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 218,
      },
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_10',
    topicId: 'top_ssc_physics_ch8_2',
    type: 'MCQ',
    stem: 'ব্যাপ্ত প্রতিফলনের ক্ষেত্রে কোনটি সঠিক?',
    options: [
      { id: 'opt_8_1_10a', text: 'প্রতিফলনের কোনো সূত্রই এখানে খাটে না', isCorrect: false },
      { id: 'opt_8_1_10b', text: 'প্রতিটি রশ্মি প্রতিফলনের সূত্র মেনে চলে', isCorrect: true },
      { id: 'opt_8_1_10c', text: 'প্রতিফলিত রশ্মিগুলো পরস্পর সমান্তরাল থাকে', isCorrect: false },
      { id: 'opt_8_1_10d', text: 'এতে খুব স্পষ্ট প্রতিবিম্ব তৈরি হয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: প্রতিটি রশ্মি প্রতিফলনের সূত্র মেনে চলে।',
      coreConcept: 'অমসৃণ তলের একেক জায়গায় অভিলম্বের দিক একেক রকম। তাই প্রতিটি রশ্মি সূত্র মেনে প্রতিফলিত হলেও সব মিলিয়ে আলো নানা দিকে ছড়িয়ে পড়ে।',
      distractorAnalysis: {
        opt_8_1_10a: 'প্রতিটি বিন্দুতেই প্রতিফলনের দুটি সূত্র খাটে।',
        opt_8_1_10c: 'সমান্তরাল থাকে কেবল নিয়মিত প্রতিফলনে।',
        opt_8_1_10d: 'ব্যাপ্ত প্রতিফলনে কোনো স্পষ্ট প্রতিবিম্ব তৈরি হয় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 218,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_17',
    topicId: 'top_ssc_physics_ch8_2',
    type: 'MCQ',
    stem: 'আলোর প্রতিফলনের প্রথম সূত্র অনুযায়ী কোনগুলো একই সমতলে থাকে?',
    options: [
      { id: 'opt_8_1_17a', text: 'আপতিত রশ্মি, প্রতিফলিত রশ্মি ও অভিলম্ব', isCorrect: true },
      { id: 'opt_8_1_17b', text: 'আপতিত রশ্মি, অভিলম্ব ও দর্পণের পুরো তল', isCorrect: false },
      { id: 'opt_8_1_17c', text: 'আপতিত রশ্মি, প্রতিসরিত রশ্মি ও দর্পণের তল', isCorrect: false },
      { id: 'opt_8_1_17d', text: 'প্রতিফলিত রশ্মি ও দর্পণের পুরো তল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: আপতিত রশ্মি, প্রতিফলিত রশ্মি ও অভিলম্ব।',
      coreConcept: 'আলোর প্রতিফলনের প্রথম সূত্রানুযায়ী আপতিত রশ্মি, প্রতিফলিত রশ্মি এবং আপতন বিন্দুতে অঙ্কিত অভিলম্ব একই সমতলে অবস্থান করে।',
      distractorAnalysis: {
        opt_8_1_17b: 'অভিলম্ব দর্পণের তলের সাথে লম্ব, তাই ওই তলের ভেতরে থাকতে পারে না।',
        opt_8_1_17c: 'প্রতিফলনের সূত্রে প্রতিসরিত রশ্মির কথা নেই।',
        opt_8_1_17d: 'প্রতিফলিত রশ্মি দর্পণের তল থেকে দূরে সরে যায়, ওই তলে থাকে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 215,
      },
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_mcq_18',
    topicId: 'top_ssc_physics_ch8_1',
    type: 'MCQ',
    stem: 'একটি আলোক তরঙ্গের কম্পাঙ্ক $6 \\times 10^{14}\\text{ Hz}$ হলে এর তরঙ্গদৈর্ঘ্য কত? ($c = 3 \\times 10^8\\text{ m/s}$)',
    options: [
      { id: 'opt_8_1_18a', text: '400 nm', isCorrect: false },
      { id: 'opt_8_1_18b', text: '500 nm', isCorrect: true },
      { id: 'opt_8_1_18c', text: '600 nm', isCorrect: false },
      { id: 'opt_8_1_18d', text: '700 nm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 500 nm।',
      coreConcept: '$\\lambda = \\frac{c}{f} = \\frac{3 \\times 10^8}{6 \\times 10^{14}} = 0.5 \\times 10^{-6}\\text{ m} = 500 \\times 10^{-9}\\text{ m} = 500\\text{ nm}$।',
      distractorAnalysis: {
        opt_8_1_18a: '$400\\text{ nm}$-এর জন্য কম্পাঙ্ক $7.5 \\times 10^{14}\\text{ Hz}$।',
        opt_8_1_18c: '$600\\text{ nm}$-এর জন্য কম্পাঙ্ক $5 \\times 10^{14}\\text{ Hz}$।',
        opt_8_1_18d: '$700\\text{ nm}$-এর জন্য কম্পাঙ্ক $4.29 \\times 10^{14}\\text{ Hz}$।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 213,
      },
    },
    difficulty: 'MEDIUM',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_1',
    topicId: 'top_ssc_physics_ch8_3',
    type: 'MCQ',
    stem: 'কোন ধরনের প্রতিবিম্বকে পর্দায় ফেলা যায় না?',
    options: [
      { id: 'opt_8_2_1a', text: 'বাস্তব প্রতিবিম্ব', isCorrect: false },
      { id: 'opt_8_2_1b', text: 'অবাস্তব প্রতিবিম্ব', isCorrect: true },
      { id: 'opt_8_2_1c', text: 'সিনেমার পর্দার ছবি', isCorrect: false },
      { id: 'opt_8_2_1d', text: 'পিনহোল ক্যামেরার ছবি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: অবাস্তব প্রতিবিম্ব।',
      coreConcept: 'অবাস্তব প্রতিবিম্বে আলোকরশ্মি আসলে কোনো বিন্দুতে মেলে না, কেবল একটি বিন্দু থেকে আসছে বলে মনে হয়। সেখানে আলো পৌঁছায় না, তাই পর্দা রাখলেও প্রতিবিম্ব পড়ে না।',
      distractorAnalysis: {
        opt_8_2_1a: 'বাস্তব প্রতিবিম্বকে পর্দায় ফেলা যায়।',
        opt_8_2_1c: 'সিনেমার পর্দার ছবি বাস্তব প্রতিবিম্ব।',
        opt_8_2_1d: 'পিনহোল ক্যামেরায় আলো সত্যিই পর্দায় এসে পড়ে; এটি বাস্তব, উল্টো প্রতিবিম্ব।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 220,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_2',
    topicId: 'top_ssc_physics_ch8_3',
    type: 'MCQ',
    stem: 'একটি সমতল দর্পণ থেকে 1.2 m সামনে একটি বস্তু রাখা হলে, বস্তু ও তার প্রতিবিম্বের মধ্যবর্তী দূরত্ব কত হবে?',
    options: [
      { id: 'opt_8_2_2a', text: '0.6 m', isCorrect: false },
      { id: 'opt_8_2_2b', text: '1.2 m', isCorrect: false },
      { id: 'opt_8_2_2c', text: '2.4 m', isCorrect: true },
      { id: 'opt_8_2_2d', text: '3.6 m', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 2.4 m।',
      coreConcept: 'সমতল দর্পণ থেকে বস্তু ও প্রতিবিম্বের দূরত্ব সমান ($1.2\\text{ m}$ সামনে এবং $1.2\\text{ m}$ পেছনে), তাই মধ্যবর্তী দূরত্ব $= 1.2 + 1.2 = 2.4\\text{ m}$।',
      distractorAnalysis: {
        opt_8_2_2a: 'দূরত্ব দ্বিগুণ করার বদলে অর্ধেক করা হয়েছে।',
        opt_8_2_2b: '$1.2\\text{ m}$ হলো দর্পণ থেকে প্রতিবিম্বের দূরত্ব, বস্তু থেকে নয়।',
        opt_8_2_2d: '$1.2\\text{ m}$-কে 2-এর বদলে 3 দিয়ে গুণ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 219,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_3',
    topicId: 'top_ssc_physics_ch8_3',
    type: 'MCQ',
    stem: '1.70 m উচ্চতার একজন মানুষ একটি খাড়া সমতল আয়নায় তাঁর পূর্ণাঙ্গ প্রতিবিম্ব দেখতে চাইলে আয়নাটির দৈর্ঘ্য কমপক্ষে কত হতে হবে?',
    options: [
      { id: 'opt_8_2_3a', text: '0.425 m', isCorrect: false },
      { id: 'opt_8_2_3b', text: '0.85 m', isCorrect: true },
      { id: 'opt_8_2_3c', text: '1.70 m', isCorrect: false },
      { id: 'opt_8_2_3d', text: '3.40 m', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0.85 m।',
      coreConcept: 'পূর্ণাঙ্গ প্রতিবিম্ব দেখতে প্রয়োজনীয় সমতল দর্পণের ন্যূনতম দৈর্ঘ্য ব্যক্তির উচ্চতার অর্ধেক: $L_{\\min} = \\frac{H}{2} = \\frac{1.70}{2} = 0.85\\text{ m}$।',
      distractorAnalysis: {
        opt_8_2_3a: 'এক-চতুর্থাংশ নয়, অর্ধেক প্রয়োজন।',
        opt_8_2_3c: 'সম্পূর্ণ উচ্চতার দর্পণের প্রয়োজন হয় না।',
        opt_8_2_3d: 'উচ্চতার অর্ধেকের বদলে দ্বিগুণ নেওয়া হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 221,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_4',
    topicId: 'top_ssc_physics_ch8_3',
    type: 'MCQ',
    stem: 'ইংরেজি "b" অক্ষরটি সমতল দর্পণে কেমন দেখাবে?',
    options: [
      { id: 'opt_8_2_4a', text: 'p', isCorrect: false },
      { id: 'opt_8_2_4b', text: 'd', isCorrect: true },
      { id: 'opt_8_2_4c', text: 'q', isCorrect: false },
      { id: 'opt_8_2_4d', text: 'b', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: d।',
      coreConcept: 'সমতল দর্পণে ডান-বাম অদলবদল হয়, কিন্তু ওপর-নিচ ঠিক থাকে। তাই "b" দেখায় "d"-এর মতো।',
      distractorAnalysis: {
        opt_8_2_4a: '"b"-এর ওপর-নিচ উল্টালে "p" হয়, ডান-বাম উল্টালে নয়।',
        opt_8_2_4c: 'ওপর-নিচ ও ডান-বাম দুটিই উল্টালে "q" হয়।',
        opt_8_2_4d: '"b" ডান-বামে প্রতিসম নয়, তাই একই রকম দেখাতে পারে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 220,
      },
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_5',
    topicId: 'top_ssc_physics_ch8_4',
    type: 'MCQ',
    stem: 'একটি গোলীয় দর্পণের বক্রতার ব্যাসার্ধ R এবং ফোকাস দূরত্ব f-এর মধ্যে সম্পর্ক কোনটি?',
    options: [
      { id: 'opt_8_2_5a', text: 'f = 2R', isCorrect: false },
      { id: 'opt_8_2_5b', text: 'f = R/2', isCorrect: true },
      { id: 'opt_8_2_5c', text: 'f = R', isCorrect: false },
      { id: 'opt_8_2_5d', text: 'f = R/4', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: f = R/2।',
      coreConcept: 'ক্ষুদ্র উন্মেষের গোলীয় দর্পণের প্রধান ফোকাস $F$ ঠিক মেরু $P$ ও বক্রতার কেন্দ্র $C$-এর মধ্যবিন্দুতে অবস্থিত, অর্থাৎ $f = \\frac{R}{2}$।',
      distractorAnalysis: {
        opt_8_2_5a: 'সঠিক সম্পর্ক হলো $R = 2f$, $f = 2R$ নয়।',
        opt_8_2_5c: 'ফোকাস দূরত্ব বক্রতার ব্যাসার্ধের সমান নয়।',
        opt_8_2_5d: 'ব্যাসার্ধের অর্ধেকের বদলে চার ভাগের এক ভাগ নেওয়া হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 224,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_6',
    topicId: 'top_ssc_physics_ch8_4',
    type: 'MCQ',
    stem: 'একটি অবতল দর্পণের বক্রতার ব্যাসার্ধ 36 cm হলে এর ফোকাস দূরত্ব কত?',
    options: [
      { id: 'opt_8_2_6a', text: '9 cm', isCorrect: false },
      { id: 'opt_8_2_6b', text: '18 cm', isCorrect: true },
      { id: 'opt_8_2_6c', text: '36 cm', isCorrect: false },
      { id: 'opt_8_2_6d', text: '72 cm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 18 cm।',
      coreConcept: '$f = \\frac{R}{2} = \\frac{36}{2} = 18\\text{ cm}$।',
      distractorAnalysis: {
        opt_8_2_6a: 'ব্যাসার্ধকে 2-এর বদলে 4 দিয়ে ভাগ করা হয়েছে।',
        opt_8_2_6c: '$36\\text{ cm}$ হলো বক্রতার ব্যাসার্ধ।',
        opt_8_2_6d: '2 দিয়ে ভাগের বদলে গুণ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 229,
      },
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_7',
    topicId: 'top_ssc_physics_ch8_4',
    type: 'MCQ',
    stem: 'গোলীয় দর্পণের প্রতিফলক পৃষ্ঠের মধ্যবিন্দুকে কী বলা হয়?',
    options: [
      { id: 'opt_8_2_7a', text: 'বক্রতার কেন্দ্র (C)', isCorrect: false },
      { id: 'opt_8_2_7b', text: 'মেরু (P)', isCorrect: true },
      { id: 'opt_8_2_7c', text: 'প্রধান ফোকাস (F)', isCorrect: false },
      { id: 'opt_8_2_7d', text: 'উন্মেষ (Aperture)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: মেরু (P)।',
      coreConcept: 'গোলীয় দর্পণের প্রতিফলক তলের ঠিক মাঝের বিন্দুকে মেরু ($P$) বলে। বস্তু, প্রতিবিম্ব ও ফোকাসের দূরত্ব এখান থেকেই মাপা হয়।',
      distractorAnalysis: {
        opt_8_2_7a: 'বক্রতার কেন্দ্র $C$ দর্পণের পৃষ্ঠে নয়, কল্পিত গোলকের কেন্দ্রে থাকে।',
        opt_8_2_7c: 'প্রধান ফোকাস থাকে অক্ষের ওপর, মেরু থেকে ব্যাসার্ধের অর্ধেক দূরে।',
        opt_8_2_7d: 'উন্মেষ কোনো বিন্দু নয়, দর্পণের প্রতিফলক অংশের বিস্তার।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 224,
      },
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_8',
    topicId: 'top_ssc_physics_ch8_4',
    type: 'MCQ',
    stem: 'কোন ধরনের দর্পণের ফোকাস দূরত্ব অসীম?',
    options: [
      { id: 'opt_8_2_8a', text: 'অবতল দর্পণ', isCorrect: false },
      { id: 'opt_8_2_8b', text: 'উত্তল দর্পণ', isCorrect: false },
      { id: 'opt_8_2_8c', text: 'সমতল দর্পণ', isCorrect: true },
      { id: 'opt_8_2_8d', text: 'যেকোনো গোলীয় দর্পণ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সমতল দর্পণ।',
      coreConcept: 'সমতল দর্পণকে অসীম ব্যাসার্ধের গোলকের অংশ ভাবা যায়। $r = \\infty$ হলে $f = \\frac{r}{2} = \\infty$।',
      distractorAnalysis: {
        opt_8_2_8a: 'অবতল দর্পণের ফোকাস দূরত্ব ব্যাসার্ধের অর্ধেক, অসীম নয়।',
        opt_8_2_8b: 'উত্তল দর্পণের ফোকাস দূরত্বও ব্যাসার্ধের অর্ধেক, অসীম নয়।',
        opt_8_2_8d: 'গোলীয় দর্পণের ব্যাসার্ধ সসীম, তাই ফোকাস দূরত্বও সসীম।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 225,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_9',
    topicId: 'top_ssc_physics_ch8_4',
    type: 'MCQ',
    stem: 'চকচকে স্টিলের চামচের কোন দিকটি অবতল দর্পণের মতো কাজ করে?',
    options: [
      { id: 'opt_8_2_9a', text: 'বাইরের ফোলা দিক', isCorrect: false },
      { id: 'opt_8_2_9b', text: 'ভেতরের দিক', isCorrect: true },
      { id: 'opt_8_2_9c', text: 'হাতলের সমতল অংশ', isCorrect: false },
      { id: 'opt_8_2_9d', text: 'ভেতর ও বাইরের দুই দিকই', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ভেতরের দিক।',
      coreConcept: 'চামচের ভেতরের দিকটি দেবে থাকা, গোলকের ভেতরের পৃষ্ঠের মতো; তাই এটি অবতল দর্পণের মতো আলো প্রতিফলিত করে। বাইরের ফোলা দিক কাজ করে উত্তল দর্পণের মতো।',
      distractorAnalysis: {
        opt_8_2_9a: 'বাইরের ফোলা দিকটি উত্তল দর্পণের মতো কাজ করে।',
        opt_8_2_9c: 'সমতল অংশ সমতল দর্পণের মতো কাজ করে।',
        opt_8_2_9d: 'এক দিক অবতল হলে তার উল্টো দিকটি উত্তল হয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 227,
      },
    },
    difficulty: 'MEDIUM',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_10',
    topicId: 'top_ssc_physics_ch8_3',
    type: 'MCQ',
    stem: 'সমান্তরাল দুটি সমতল দর্পণের মাঝখানে কোনো বস্তু রাখলে মোট কয়টি প্রতিবিম্ব সৃষ্টি হয়?',
    options: [
      { id: 'opt_8_2_10a', text: '১ টি', isCorrect: false },
      { id: 'opt_8_2_10b', text: '২ টি', isCorrect: false },
      { id: 'opt_8_2_10c', text: '৪ টি', isCorrect: false },
      { id: 'opt_8_2_10d', text: 'অসংখ্য', isCorrect: true },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: অসংখ্য।',
      coreConcept: 'এক দর্পণের প্রতিবিম্ব অন্য দর্পণের জন্য বস্তুর মতো কাজ করে। এভাবে আলো দুই দর্পণের মধ্যে বারবার প্রতিফলিত হয় এবং একটির পেছনে আরেকটি অসংখ্য প্রতিবিম্ব তৈরি হয়।',
      distractorAnalysis: {
        opt_8_2_10a: 'একটি মাত্র দর্পণ থাকলে একটি প্রতিবিম্ব হতো।',
        opt_8_2_10b: 'প্রতিবিম্বগুলো আবার অপর দর্পণের জন্য লক্ষ্যবস্তু হিসেবে কাজ করে।',
        opt_8_2_10c: 'দুই দর্পণে দুই-দুই করে গুনলেও শেষ হয় না, কারণ প্রতিফলন চলতেই থাকে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 216,
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_mcq_16',
    topicId: 'top_ssc_physics_ch8_3',
    type: 'MCQ',
    stem: 'ইংরেজি বর্ণমালার কোন অক্ষরগুলো সমতল দর্পণে ঠিক আগের মতোই দেখায়?',
    options: [
      { id: 'opt_8_2_16a', text: 'B, C, D, E', isCorrect: false },
      { id: 'opt_8_2_16b', text: 'A, H, M, O', isCorrect: true },
      { id: 'opt_8_2_16c', text: 'F, G, J, L', isCorrect: false },
      { id: 'opt_8_2_16d', text: 'P, Q, R, S', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: A, H, M, O।',
      coreConcept: 'যেসব অক্ষরের ডান ও বাম অর্ধেক একই রকম, ডান-বাম অদলবদল হলেও সেগুলো একই দেখায়; যেমন A, H, I, M, O, T।',
      distractorAnalysis: {
        opt_8_2_16a: 'এগুলোর ওপর ও নিচের অর্ধেক একই রকম, ডান ও বাম নয়।',
        opt_8_2_16c: 'এগুলো অপ্রতিসম, তাই প্রতিবিম্বে উল্টে যায়।',
        opt_8_2_16d: 'এগুলোর কোনোটিই উল্লম্ব প্রতিসম নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 220,
      },
    },
    difficulty: 'EASY',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_cq_1',
    topicId: 'top_ssc_physics_ch8_1',
    type: 'CQ_CREATIVE',
    stem: 'লাল রঙের একটি লেজার রশ্মির তরঙ্গদৈর্ঘ্য $650\\text{ nm}$। রশ্মিটি শূন্যস্থান দিয়ে এসে একটি মসৃণ সমতল দর্পণের তলের সাথে $30^\\circ$ কোণে আপতিত হলো। শূন্যস্থানে আলোর বেগ $3 \\times 10^8\\text{ m/s}$। পরে দর্পণটি সরিয়ে সেখানে একটি সাদা অমসৃণ কাগজ রাখা হলো।',
    options: null,
    explanation: {
      directAnswer: 'গ: কম্পাঙ্ক প্রায় 4.62 × 10¹⁴ Hz এবং প্রতিফলন কোণ 60°। ঘ: কাগজেও প্রতিটি বিন্দুতে প্রতিফলনের সূত্র খাটে, কিন্তু আলো নানা দিকে ছড়িয়ে পড়ে; তাই লেজারের আলোকিত দাগ দেখা যায়, স্পষ্ট প্রতিবিম্ব নয়।',
      coreConcept: 'আপতন কোণ ও প্রতিফলন কোণ মাপা হয় অভিলম্বের সাথে, দর্পণের তলের সাথে নয়। আর অমসৃণ তলেও প্রতিটি রশ্মি প্রতিফলনের সূত্র মেনে চলে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 215,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'আগের মাধ্যমে ফিরে আসার কথা উল্লেখ করলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'পাতা অন্য রঙের আলো শোষণ করে বললে ১, সবুজ আলো প্রতিফলিত হয়ে চোখে আসে বললে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'সূত্র ও এককের রূপান্তরে ১, $f \\approx 4.62 \\times 10^{14}\\text{ Hz}$ পেলে ১, $\\theta_r = 60^\\circ$ পেলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'অমসৃণ তলে অভিলম্বের দিক বদলায় বললে ১, প্রতিটি বিন্দুতে সূত্র খাটে বললে ১, আলো ছড়িয়ে পড়ায় প্রতিবিম্ব হয় না বললে ১, দর্পণের সাথে তুলনাসহ সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_1_cq_3',
    topicId: 'top_ssc_physics_ch8_8',
    type: 'CQ_CREATIVE',
    stem: 'একটি সাবমেরিনের ভেতর থেকে সমুদ্রের ওপরের জাহাজ দেখার জন্য একটি খাড়া নলের ওপরে ও নিচে দুটি সমতল দর্পণ বসিয়ে পেরিস্কোপ বানানো হলো। দর্পণ দুটি পরস্পর সমান্তরাল এবং নলের অক্ষের সাথে $45^\\circ$ কোণে আছে। জাহাজ থেকে আসা অনুভূমিক রশ্মি প্রথমে ওপরের দর্পণে, পরে নিচের দর্পণে প্রতিফলিত হয়ে দর্শকের চোখে পৌঁছায়।',
    options: null,
    explanation: {
      directAnswer: 'গ: আপতন কোণ 45° এবং রশ্মির বিচ্যুতি 90°, তাই অনুভূমিক রশ্মি খাড়া নিচে নামে। ঘ: দ্বিতীয় দর্পণ রশ্মিকে আবার অনুভূমিক করে এবং প্রথমটির করা ডান-বাম অদলবদল ঠিক করে দেয়; এটি না থাকলে দর্শককে নলের নিচে মুখ রেখে তাকাতে হতো।',
      coreConcept: 'আপতন কোণ $\\theta$ হলে একবার প্রতিফলনে রশ্মির দিক $180^\\circ - 2\\theta$ কোণে বদলায়। $45^\\circ$ আপতনে তাই রশ্মি $90^\\circ$ বাঁকে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 215,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'সমান্তরাল রশ্মি প্রতিফলনের পরও সমান্তরাল থাকে বললে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'কাচের সামনের পৃষ্ঠ থেকেও আলো প্রতিফলিত হয়ে দ্বিতীয় প্রতিবিম্ব হয় বললে ১, সামনে প্রলেপ দিলে তা এড়ানো যায় বললে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'আপতন কোণ $45^\\circ$ নির্ণয়ে ১, বিচ্যুতি $90^\\circ$ নির্ণয়ে ১, রশ্মির পথ ঠিকভাবে আঁকলে বা বর্ণনা করলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'রশ্মি আবার অনুভূমিক হয় বললে ১, ডান-বাম অদলবদল ঠিক হয় বললে ১, দর্পণটি না থাকার অসুবিধায় ১, সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'MEDIUM',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_cq_1',
    topicId: 'top_ssc_physics_ch8_3',
    type: 'CQ_CREATIVE',
    stem: 'আরিফ একটি খাড়া সমতল দর্পণের সামনে 2 m দূরে দাঁড়িয়ে আছে। সে দেখল তার বাম হাত প্রতিবিম্বে ডান হাতের মতো মনে হচ্ছে। তার কাঁটাওয়ালা হাতঘড়িতে তখন ঠিক 4:15 বাজে।',
    options: null,
    explanation: {
      directAnswer: 'গ: আরিফ ও প্রতিবিম্বের দূরত্ব 4 m এবং দর্পণে ঘড়িতে 7:45 দেখা যাবে। ঘ: 1 m পেছালে প্রতিবিম্ব দর্পণের 3 m পেছনে ও আরিফ থেকে 6 m দূরে যায়; আকার ও ঘড়ির দেখানো সময় বদলায় না।',
      coreConcept: 'সমতল দর্পণে প্রতিবিম্বের দূরত্ব, আকার এবং পার্শ্বীয় পরিবর্তনজনিত ঘড়ির সময় নির্ণয়।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 219,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'নিয়মিত প্রতিফলন ও প্রতিবিম্ব তৈরির কথা উল্লেখ করলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'রশ্মি আসলে মেলে না, মেলে বলে মনে হয় বললে ১, পর্দায় পড়ে না বললে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'প্রতিবিম্ব $2\\text{ m}$ পেছনে বললে ১, $4\\text{ m}$ পেলে ১, 7:45 পেলে ১।',
      },
      gha: {
        mark: 4,
        criteria: '$3\\text{ m}$ ও $6\\text{ m}$ নির্ণয়ে ১, আকার সমান থাকার যুক্তিতে ১, সময় একই থাকার যুক্তিতে ১, সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch8_2_cq_3',
    topicId: 'top_ssc_physics_ch8_4',
    type: 'CQ_CREATIVE',
    stem: 'দুটি গোলীয় দর্পণ A ও B-এর বক্রতার ব্যাসার্ধ যথাক্রমে 24 cm ও 30 cm। কাচের A দর্পণের বাইরের ফোলা পৃষ্ঠে ধাতুর প্রলেপ দেওয়া, তাই এর ভেতরের দেবে থাকা দিক থেকে আলো প্রতিফলিত হয়। B দর্পণের ভেতরের পৃষ্ঠে প্রলেপ দেওয়া, তাই এর বাইরের ফোলা দিক থেকে আলো প্রতিফলিত হয়। দুটি দর্পণেই প্রধান অক্ষের সমান্তরাল রশ্মি ফেলা হলো।',
    options: null,
    explanation: {
      directAnswer: 'গ: A অবতল, ফোকাস দূরত্ব 12 cm; B উত্তল, ফোকাস দূরত্ব 15 cm (সূত্রে −15 cm)। ঘ: A রশ্মিগুলোকে সামনে 12 cm দূরে ফোকাসে মেলায়, B ছড়িয়ে দেয় এবং মনে হয় সেগুলো দর্পণের 15 cm পেছনের বিন্দু থেকে আসছে।',
      coreConcept: 'প্রতিফলক তল দেবে থাকলে অবতল, ফোলা থাকলে উত্তল। দুটির ফোকাস দূরত্বের মানই $f = \\frac{R}{2}$।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'অষ্টম অধ্যায়: আলোর প্রতিফলন',
        pageNumber: 224,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'মেরু ও বক্রতার কেন্দ্র দুটিই উল্লেখ করলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'রশ্মি মেরুর কাছে পড়ে এ অনুমান বললে ১, কিনারার রশ্মি একই বিন্দুতে মেলে না বললে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'দুটি দর্পণ ঠিকভাবে শনাক্ত করলে ১, $f_A = 12\\text{ cm}$ পেলে ১, $f_B = 15\\text{ cm}$ পেলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'অবতলে রশ্মি মেলে তা ব্যাখ্যায় ১, উত্তলে রশ্মি ছড়ায় তা ব্যাখ্যায় ১, রশ্মিচিত্র বা ফোকাসের তুলনায় ১, সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];

export const chapter8Questions: QuestionData[] = [
  ...batch1Questions,
  ...chapter8Batch2Questions,
  ...chapter8Batch3Questions,
];
