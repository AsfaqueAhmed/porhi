import { ContentStatus } from '@prisma/client';
import { chapter1Batch2Questions } from './seed-chapter-1-questions-batch2';
import { chapter1Batch3Questions } from './seed-chapter-1-questions-batch3';

export interface QuestionData {
  id: string;
  topicId: string;
  type: 'MCQ' | 'CQ_CREATIVE';
  stem: string;
  options: Array<{ id: string; text: string; isCorrect: boolean }> | null;
  explanation: {
    directAnswer: string;
    coreConcept: string;
    stepDerivation: string;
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
  // 1.1 পদার্থবিজ্ঞান [top_ssc_physics_ch1_1]
  {
    id: 'q_ch1_1_mcq_1',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'MCQ',
    stem: 'বিজ্ঞানের কোন শাখাটিকে সবচেয়ে প্রাচীন শাখা বলা হয়?',
    options: [
      { id: 'opt_1_1a', text: 'পদার্থবিজ্ঞান', isCorrect: true },
      { id: 'opt_1_1b', text: 'জীববিজ্ঞান', isCorrect: false },
      { id: 'opt_1_1c', text: 'রসায়ন', isCorrect: false },
      { id: 'opt_1_1d', text: 'পরিসংখ্যান', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পদার্থবিজ্ঞান।',
      coreConcept: 'লিখিত ইতিহাস শুরুর অনেক আগে থেকেই মানুষ আকাশের গ্রহ-নক্ষত্র পর্যবেক্ষণ করত। এই জ্যোতির্বিদ্যা পদার্থবিজ্ঞানেরই অংশ, তাই পদার্থবিজ্ঞান সবচেয়ে প্রাচীন শাখা।',
      stepDerivation: `১. অন্য শাখাগুলো সুসংগঠিত হওয়ার আগেই জ্যোতির্বিদ্যার চর্চা শুরু হয়েছিল।
২. জ্যোতির্বিদ্যায় বস্তুর গতি ও আলো নিয়ে কাজ করা হয়, যা পদার্থবিজ্ঞানের বিষয়।
৩. তাই প্রাচীনতম শাখা হলো পদার্থবিজ্ঞান।`,
      distractorAnalysis: {
        opt_1_1b: 'জীববিজ্ঞান জীবের অণু ও রসায়নের ওপর দাঁড়িয়ে গড়ে উঠেছে, এটি প্রাচীনতম শাখা নয়।',
        opt_1_1c: 'রসায়নের ভিত্তি পরমাণুর গঠন, যা পদার্থবিজ্ঞানের বিষয়; সংগঠিত রসায়ন অনেক পরের।',
        opt_1_1d: 'পরিসংখ্যান গণিতভিত্তিক তুলনামূলক নতুন বিষয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 3,
      },
      proTipShortcut: 'প্রাচীনতম এবং সবচেয়ে মৌলিক, দুটি বিশেষণই পদার্থবিজ্ঞানের জন্য।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_1_mcq_2',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'MCQ',
    stem: 'বিজ্ঞানীরা কোনো ঘটনা ব্যাখ্যার জন্য একটি নতুন সূত্র দিলেন। পরীক্ষার ফল বারবার সূত্রটির সঙ্গে না মিললে কী করা হয়?',
    options: [
      { id: 'opt_1_2a', text: 'সূত্রটি পরিবর্তন করা হয় বা বাদ দেওয়া হয়', isCorrect: true },
      { id: 'opt_1_2b', text: 'পরীক্ষার ফল গোপন রেখে সূত্রটি রাখা হয়', isCorrect: false },
      { id: 'opt_1_2c', text: 'ভোট নিয়ে সূত্রটি ঠিক কি না ঠিক করা হয়', isCorrect: false },
      { id: 'opt_1_2d', text: 'আর কোনো পরীক্ষা না করার সিদ্ধান্ত হয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সূত্রটি পরিবর্তন করা হয় বা বাদ দেওয়া হয়।',
      coreConcept: 'পদার্থবিজ্ঞানে সূত্রের সত্যতা ঠিক হয় পরীক্ষার ফল দিয়ে, কারও মতামত দিয়ে নয়।',
      stepDerivation: `১. পর্যবেক্ষণ বা যুক্তি থেকে একটি সূত্র প্রস্তাব করা হয়।
২. পরীক্ষা করে দেখা হয় সূত্রের হিসাব বাস্তবের সঙ্গে মেলে কি না।
৩. মিললে সূত্রটি গ্রহণ করা হয়; না মিললে সূত্রটি বদলানো হয় বা পরিত্যাগ করা হয়।`,
      distractorAnalysis: {
        opt_1_2b: 'পরীক্ষার ফল গোপন করা বিজ্ঞানের নিয়মের বিরোধী; ফল সবার যাচাইয়ের জন্য খোলা থাকে।',
        opt_1_2c: 'বিজ্ঞানে সত্য ঠিক হয় প্রমাণে, ভোটে নয়।',
        opt_1_2d: 'অমিল দেখা দিলে আরও বেশি পরীক্ষা করা হয়, কম নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 4,
      },
      proTipShortcut: 'সূত্র বনাম পরীক্ষা: শেষ কথা পরীক্ষার।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_1_mcq_3',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'MCQ',
    stem: 'পদার্থবিজ্ঞান মূলত কোন বিষয়টি বোঝার চেষ্টা করে?',
    options: [
      { id: 'opt_1_3a', text: 'পদার্থ, শক্তি এবং এদের মিথস্ক্রিয়া', isCorrect: true },
      { id: 'opt_1_3b', text: 'শুধু যন্ত্রপাতি তৈরির কৌশল', isCorrect: false },
      { id: 'opt_1_3c', text: 'জীবের শ্রেণিবিন্যাস ও বংশগতি', isCorrect: false },
      { id: 'opt_1_3d', text: 'শুধু গ্রহ ও নক্ষত্রের দূরত্ব', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পদার্থ, শক্তি এবং এদের মিথস্ক্রিয়া।',
      coreConcept: 'বিজ্ঞানের যে শাখা পদার্থ আর শক্তি এবং এ দুইয়ের মাঝে যে মিথস্ক্রিয়া (Interaction) হয় তা বোঝার চেষ্টা করে, সেটিই পদার্থবিজ্ঞান।',
      stepDerivation: `১. সংজ্ঞার তিনটি অংশ: পদার্থ, শক্তি ও মিথস্ক্রিয়া।
২. পদার্থ বলতে অণু-পরমাণু থেকে নক্ষত্র পর্যন্ত সবই বোঝায়।
৩. তিনটি অংশই আছে কেবল প্রথম বর্ণনাটিতে: পদার্থ, শক্তি এবং এদের মিথস্ক্রিয়া।`,
      distractorAnalysis: {
        opt_1_3b: 'যন্ত্র তৈরি প্রযুক্তির কাজ; পদার্থবিজ্ঞানের জ্ঞান সেখানে ব্যবহার হয় মাত্র।',
        opt_1_3c: 'এটি জীববিজ্ঞানের আলোচ্য বিষয়।',
        opt_1_3d: 'গ্রহ-নক্ষত্র পদার্থবিজ্ঞানের একটি অংশ, পুরোটা নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 3,
      },
      proTipShortcut: 'সংজ্ঞায় তিনটি শব্দ খুঁজবে: পদার্থ, শক্তি, মিথস্ক্রিয়া।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_1_cq_1',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'CQ_CREATIVE',
    stem: 'তানভীর দেখল, কলের পানিতে একটি কাঁচা ডিম ডুবে যায়। সে ধারণা করল, “পানিতে লবণ মেশালে একসময় ডিমটি ভাসবে।” ধারণাটি যাচাই করতে সে সমান পরিমাণ পানি নিয়ে পাঁচটি গ্লাসে ০, ১, ২, ৩ ও ৪ চামচ লবণ মেশাল। একই ডিম প্রতিটি গ্লাসে ছেড়ে ফল ছকে লিখল এবং পুরো কাজটি তিনবার করল। দেখা গেল, ৩ ও ৪ চামচ লবণের গ্লাসে ডিমটি প্রতিবারই ভাসে।',
    options: null,
    explanation: {
      directAnswer: 'তানভীর নিজের ধারণা থেকে যাচাইযোগ্য একটি অনুমান করে একই ডিমে বারবার পরীক্ষা করেছে। ফল ধারণার সঙ্গে মিলেছে বলে তা গ্রহণযোগ্য; না মিললে ধারণা বদলাতে হতো, ফল নয়।',
      coreConcept: 'পদার্থবিজ্ঞানে প্রস্তাবিত কোনো ধারণা বা সূত্র পরীক্ষা করে যাচাই করা হয়; পরীক্ষার ফলই ঠিক করে সেটি গ্রহণ করা হবে, না বদলানো হবে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 4,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'সংজ্ঞায় পদার্থ, শক্তি ও মিথস্ক্রিয়ার উল্লেখ করলে ১।' },
      kha: { mark: 2, criteria: 'রসায়ন অণু-পরমাণু নিয়ে কাজ করে তা বললে ১; পরমাণুর গঠন পদার্থবিজ্ঞান ব্যাখ্যা করে তা দেখালে আরও ১।' },
      ga: { mark: 3, criteria: 'ধারণা দেওয়া, শুধু লবণ বদলে পরীক্ষা এবং ফল লেখা ও মেলানো, উদ্দীপকের এই তিনটি ধাপের প্রতিটির জন্য ১।' },
      gha: { mark: 4, criteria: 'ফল না মিললে ধারণা বদলাতে হবে তা বললে ১; একবার নয়, বারবার পরীক্ষার গুরুত্ব ব্যাখ্যায় ১; ফল গোপন বা বদলানো কেন ভুল তার জন্য ১; স্পষ্ট সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.2 পদার্থবিজ্ঞানের পরিসর [top_ssc_physics_ch1_2]
  {
    id: 'q_ch1_2_mcq_1',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'MCQ',
    stem: 'নিচের কোনটি চিরায়ত পদার্থবিজ্ঞানের (Classical Physics) শাখা?',
    options: [
      { id: 'opt_1_2_1a', text: 'শব্দবিজ্ঞান', isCorrect: true },
      { id: 'opt_1_2_1b', text: 'কণা পদার্থবিজ্ঞান', isCorrect: false },
      { id: 'opt_1_2_1c', text: 'নিউক্লীয় পদার্থবিজ্ঞান', isCorrect: false },
      { id: 'opt_1_2_1d', text: 'কঠিন অবস্থার পদার্থবিজ্ঞান', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: শব্দবিজ্ঞান।',
      coreConcept: 'চিরায়ত শাখা পাঁচটি: বলবিজ্ঞান, শব্দবিজ্ঞান, তাপ ও তাপগতি বিজ্ঞান, বিদ্যুৎ ও চৌম্বক বিজ্ঞান এবং আলোক বিজ্ঞান।',
      stepDerivation: `১. কোয়ান্টাম বলবিজ্ঞান ও আপেক্ষিক তত্ত্বের ওপর গড়ে ওঠা শাখাগুলো আধুনিক।
২. শব্দবিজ্ঞান এর আগেই গড়ে উঠেছে, তাই এটি চিরায়ত।`,
      distractorAnalysis: {
        opt_1_2_1b: 'এটি আধুনিক শাখা; মৌলিক কণা নিয়ে কাজ করে।',
        opt_1_2_1c: 'এটি আধুনিক শাখা; নিউক্লিয়াস নিয়ে কাজ করে।',
        opt_1_2_1d: 'এটি আধুনিক শাখা; অর্ধপরিবাহীর জ্ঞান এখান থেকে এসেছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
      proTipShortcut: 'চিরায়ত পাঁচ: বল, শব্দ, তাপ, বিদ্যুৎ-চৌম্বক, আলো।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_2_mcq_2',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'MCQ',
    stem: 'আধুনিক পদার্থবিজ্ঞান কোন দুটি তত্ত্বের ওপর দাঁড়িয়ে আছে?',
    options: [
      { id: 'opt_1_2_2a', text: 'কোয়ান্টাম বলবিজ্ঞান ও আপেক্ষিক তত্ত্ব', isCorrect: true },
      { id: 'opt_1_2_2b', text: 'গতির সূত্র ও মহাকর্ষ সূত্র', isCorrect: false },
      { id: 'opt_1_2_2c', text: 'তাপগতিবিজ্ঞানের প্রথম ও দ্বিতীয় সূত্র', isCorrect: false },
      { id: 'opt_1_2_2d', text: 'সূর্যকেন্দ্রিক মডেল ও ক্যালকুলাস', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: কোয়ান্টাম বলবিজ্ঞান ও আপেক্ষিক তত্ত্ব।',
      coreConcept: 'বিশ শতকের গোড়ায় কোয়ান্টাম বলবিজ্ঞান ও আইনস্টাইনের আপেক্ষিক তত্ত্ব (Theory of Relativity) থেকে আধুনিক পদার্থবিজ্ঞানের জন্ম।',
      stepDerivation: `১. পরমাণুর মতো ক্ষুদ্র জগৎ ব্যাখ্যা করে কোয়ান্টাম বলবিজ্ঞান।
২. আলোর বেগের কাছাকাছি গতির ঘটনা ব্যাখ্যা করে আপেক্ষিক তত্ত্ব।
৩. আণবিক ও পারমাণবিক, নিউক্লীয়, কঠিন অবস্থার ও কণা পদার্থবিজ্ঞান এদের ওপর গড়ে উঠেছে।`,
      distractorAnalysis: {
        opt_1_2_2b: 'এগুলো নিউটনের সূত্র, চিরায়ত বলবিজ্ঞানের ভিত্তি।',
        opt_1_2_2c: 'এগুলো তাপগতি বিজ্ঞানের সূত্র, এটি চিরায়ত শাখা।',
        opt_1_2_2d: 'একটি সৌরজগতের মডেল, অন্যটি গণিতের শাখা।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
      proTipShortcut: 'আধুনিক = কোয়ান্টাম + রিলেটিভিটি।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_2_mcq_3',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'MCQ',
    stem: 'জ্যোতির্বিজ্ঞান ও পদার্থবিজ্ঞান মিলে কোন শাখা তৈরি হয়েছে?',
    options: [
      { id: 'opt_1_2_3a', text: 'Astrophysics', isCorrect: true },
      { id: 'opt_1_2_3b', text: 'Geophysics', isCorrect: false },
      { id: 'opt_1_2_3c', text: 'Biophysics', isCorrect: false },
      { id: 'opt_1_2_3d', text: 'Medical Physics', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: Astrophysics।',
      coreConcept: 'Astronomy (জ্যোতির্বিজ্ঞান) ও Physics মিলে Astrophysics বা জ্যোতিঃপদার্থবিজ্ঞান।',
      stepDerivation: `১. নক্ষত্র, গ্যালাক্সি ও মহাবিশ্বের গঠন ব্যাখ্যায় পদার্থবিজ্ঞানের নিয়ম ব্যবহার করে এই শাখা।
২. Astro শব্দাংশটি নক্ষত্র বোঝায়।`,
      distractorAnalysis: {
        opt_1_2_3b: 'Geophysics হলো ভূবিজ্ঞান ও পদার্থবিজ্ঞানের মিলন।',
        opt_1_2_3c: 'Biophysics হলো জীববিজ্ঞান ও পদার্থবিজ্ঞানের মিলন।',
        opt_1_2_3d: 'Medical Physics হলো চিকিৎসাবিজ্ঞানে পদার্থবিজ্ঞানের ব্যবহার।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
      proTipShortcut: 'Astronomy + Physics = Astrophysics।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_2_cq_1',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'CQ_CREATIVE',
    stem: 'একটি ডায়াগনস্টিক সেন্টারে এক্স-রে যন্ত্র ও কম্পিউটার আছে। পাশের ওয়ার্কশপে কপিকল দিয়ে ভারী ইঞ্জিন তোলা হয় এবং একটি বৈদ্যুতিক মোটর চলে। এক সেমিনারে বক্তা বললেন, “আজকের প্রযুক্তি দাঁড়িয়ে আছে দুই পায়ে: একটি চিরায়ত, অন্যটি আধুনিক পদার্থবিজ্ঞান।”',
    options: null,
    explanation: {
      directAnswer: 'কপিকল বলবিজ্ঞানের এবং মোটর বিদ্যুৎ ও চৌম্বক বিজ্ঞানের প্রয়োগ, দুটিই চিরায়ত। এক্স-রে ও কম্পিউটারের অর্ধপরিবাহী আধুনিক পদার্থবিজ্ঞানের ফল। দুই ধারাই দরকার, তাই বক্তার কথা ঠিক।',
      coreConcept: 'চিরায়ত পদার্থবিজ্ঞানের পাঁচ শাখা এবং কোয়ান্টাম ও আপেক্ষিক তত্ত্বের ওপর গড়ে ওঠা আধুনিক শাখা মিলেই আজকের প্রযুক্তি তৈরি করেছে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'Astronomy ও Physics মিলে গঠিত শাখা বা নক্ষত্র-মহাকাশের পদার্থবিজ্ঞান লিখলে ১।' },
      kha: { mark: 2, criteria: 'দুটি ধারার ভিত্তি আলাদা করে বললে ১; প্রতিটির অন্তত একটি শাখার নাম দিলে আরও ১।' },
      ga: { mark: 3, criteria: 'কপিকলের শাখা ১, মোটরের শাখা ১, দুটিই কেন চিরায়ত তার কারণ ১।' },
      gha: { mark: 4, criteria: 'এক্স-রে বা কম্পিউটারে আধুনিক পদার্থবিজ্ঞানের ভূমিকা ১; ওয়ার্কশপে চিরায়ত ভূমিকা ১; একটি যন্ত্রে দুই ধারার মিলনের উদাহরণ ১; বক্তার উক্তির সিদ্ধান্ত ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.3 পদার্থবিজ্ঞানের ক্রমবিকাশ [top_ssc_physics_ch1_3]
  {
    id: 'q_ch1_3_mcq_1',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'MCQ',
    stem: 'কোন বিজ্ঞানীকে আলোকবিজ্ঞানের স্থপতি বলা হয়?',
    options: [
      { id: 'opt_1_3_1a', text: 'ইবনে আল হাইয়াম', isCorrect: true },
      { id: 'opt_1_3_1b', text: 'আল খোয়ারিজমি', isCorrect: false },
      { id: 'opt_1_3_1c', text: 'আল মাসুদি', isCorrect: false },
      { id: 'opt_1_3_1d', text: 'ওমর খৈয়াম', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ইবনে আল হাইয়াম।',
      coreConcept: 'ইবনে আল হাইয়াম (জন্ম ৯৬৫) আলো নিয়ে পরীক্ষাভিত্তিক কাজ করেছিলেন, তাই তাঁকে আলোকবিজ্ঞানের স্থপতি বলা হয়।',
      stepDerivation: `১. আল খোয়ারিজমির নাম জড়িয়ে আছে অ্যালজেবরার সঙ্গে।
২. আল মাসুদি প্রকৃতির ইতিহাস নিয়ে ৩০ খণ্ডের এনসাইক্লোপিডিয়া লিখেছিলেন।
৩. আলোর ওপর কাজ ইবনে আল হাইয়ামের।`,
      distractorAnalysis: {
        opt_1_3_1b: 'তাঁর ‘আল জাবির’ বই থেকে অ্যালজেবরা নামটি এসেছে।',
        opt_1_3_1c: 'তিনি ৩০ খণ্ডের এনসাইক্লোপিডিয়া লিখেছিলেন।',
        opt_1_3_1d: 'তিনি কবি হিসেবে বেশি পরিচিত হলেও গণিতবিদ ও জ্যোতির্বিদ ছিলেন।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 6,
      },
      proTipShortcut: 'আলো = হাইয়াম, অ্যালজেবরা = খোয়ারিজমি।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_3_mcq_2',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'MCQ',
    stem: '‘বোজন’ (Boson) কণার নামকরণ কোন বিজ্ঞানীর নামে?',
    options: [
      { id: 'opt_1_3_2a', text: 'সত্যেন্দ্রনাথ বসু', isCorrect: true },
      { id: 'opt_1_3_2b', text: 'জগদীশচন্দ্র বসু', isCorrect: false },
      { id: 'opt_1_3_2c', text: 'নিলস বোর', isCorrect: false },
      { id: 'opt_1_3_2d', text: 'ম্যাক্স বর্ন', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সত্যেন্দ্রনাথ বসু।',
      coreConcept: 'ঢাকা বিশ্ববিদ্যালয়ের শিক্ষক সত্যেন্দ্রনাথ বসু ১৯২৪ সালে বিকিরণের কোয়ান্টাম সংখ্যায়নতত্ত্ব দেন। তাঁর অবদানের স্বীকৃতিতে এক ধরনের মৌলিক কণার নাম বোজন।',
      stepDerivation: `১. Bose নাম থেকে Boson শব্দটি এসেছে।
২. কাজটি প্ল্যাংকের কোয়ান্টাম তত্ত্বের একটি সঠিক গাণিতিক ভিত্তি দেয়।
৩. জগদীশচন্দ্র বসু ভিন্ন বিজ্ঞানী; তাঁর কাজ বেতার তরঙ্গ ও উদ্ভিদ নিয়ে।`,
      distractorAnalysis: {
        opt_1_3_2b: 'তিনি বিনা তারে রেডিও সংকেত পাঠানো ও উদ্ভিদের সাড়া নিয়ে কাজের জন্য পরিচিত।',
        opt_1_3_2c: 'তাঁর নাম পরমাণুর গঠনের মডেলের সঙ্গে জড়িত।',
        opt_1_3_2d: 'তিনি কোয়ান্টাম বলবিজ্ঞানে কাজ করেছেন, কিন্তু বোজন নামটি তাঁর নামে নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 8,
      },
      proTipShortcut: 'Bose + on = Boson।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_3_mcq_3',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'MCQ',
    stem: 'কত সালে আইনস্টাইন থিওরি অব রিলেটিভিটি প্রকাশ করেন?',
    options: [
      { id: 'opt_1_3_3a', text: '1905', isCorrect: true },
      { id: 'opt_1_3_3b', text: '1864', isCorrect: false },
      { id: 'opt_1_3_3c', text: '1900', isCorrect: false },
      { id: 'opt_1_3_3d', text: '1924', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 1905।',
      coreConcept: 'আইনস্টাইন ১৯০৫ সালে আপেক্ষিক তত্ত্ব দেন। এখান থেকেই E = mc² সম্পর্কটি পাওয়া যায়।',
      stepDerivation: `১. ১৮৮৭ সালের মাইকেলসন-মোরলির পরীক্ষায় ইথারের অস্তিত্ব পাওয়া যায়নি।
২. আইনস্টাইনের তত্ত্ব আলোর বেগ সব পর্যবেক্ষকের কাছে সমান ধরে এর ব্যাখ্যা দেয়।
৩. প্রকাশের সাল 1905।`,
      distractorAnalysis: {
        opt_1_3_3b: 'এই সালে ম্যাক্সওয়েল আলোকে বিদ্যুৎ চৌম্বকীয় তরঙ্গ বলে দেখান।',
        opt_1_3_3c: 'এই সালে ম্যাক্স প্ল্যাংক কোয়ান্টাম তত্ত্ব দেন।',
        opt_1_3_3d: 'এই সালে সত্যেন্দ্রনাথ বসু কোয়ান্টাম সংখ্যায়নতত্ত্ব দেন।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 8,
      },
      proTipShortcut: 'প্ল্যাংক 1900, আইনস্টাইন 1905, বসু 1924।',
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_3_mcq_4',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'MCQ',
    stem: 'তরলে ডোবানো বস্তুর ওপর ঊর্ধ্বমুখী বলের বিষয়টি কোন প্রাচীন বিজ্ঞানী আবিষ্কার করেন?',
    options: [
      { id: 'opt_1_3_4a', text: 'আর্কিমিডিস', isCorrect: true },
      { id: 'opt_1_3_4b', text: 'থেলিস', isCorrect: false },
      { id: 'opt_1_3_4c', text: 'পিথাগোরাস', isCorrect: false },
      { id: 'opt_1_3_4d', text: 'ইরাতোস্থিনিস', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: আর্কিমিডিস।',
      coreConcept: 'আর্কিমিডিস (জন্ম খ্রিস্টপূর্ব ২৮৭) তরল পদার্থের ঊর্ধ্বমুখী বল আবিষ্কার করেন। এই জ্ঞান আজও জাহাজ তৈরিতে কাজে লাগে।',
      stepDerivation: `১. একই বিজ্ঞানী গোলীয় আয়না দিয়ে সূর্যের আলো কেন্দ্রীভূত করার কাজের জন্যও পরিচিত।
২. বস্তু যতটা তরল সরায়, তরল তাকে ততটাই ওপরে ঠেলে; এই ধারণা পরে পঞ্চম অধ্যায়ে পড়বে।`,
      distractorAnalysis: {
        opt_1_3_4b: 'তিনি সূর্যগ্রহণের ভবিষ্যদ্বাণী ও লোডস্টোনের ধর্মের জন্য পরিচিত।',
        opt_1_3_4c: 'তিনি জ্যামিতি ও কম্পমান তারের কাজের জন্য পরিচিত।',
        opt_1_3_4d: 'তিনি পৃথিবীর ব্যাসার্ধ মেপেছিলেন।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 6,
      },
      proTipShortcut: 'ভাসা-ডোবা মানেই আর্কিমিডিস।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_3_cq_1',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'CQ_CREATIVE',
    stem: `বিজ্ঞান মেলায় দুটি স্টল বসেছে।
- স্টল A: আর্কিমিডিসের তরলে ঊর্ধ্বমুখী বলের পরীক্ষা এবং ইবনে আল হাইয়ামের আলোর কাজের মডেল।
- স্টল B: ম্যাক্স প্ল্যাংক, সত্যেন্দ্রনাথ বসু ও আইনস্টাইনের ছবি, নিচে লেখা 1900, 1924 ও 1905।
একজন দর্শক মন্তব্য করলেন, “স্টল B-এর বিজ্ঞানীরা না এলে আজকের পদার্থবিজ্ঞান চিরায়ত যুগেই আটকে থাকত।”`,
    options: null,
    explanation: {
      directAnswer: 'স্টল A-তে আর্কিমিডিস তরলের ঊর্ধ্বমুখী বল ও হাইয়াম আলোকবিজ্ঞানের ভিত্তি দেন। স্টল B-এর প্ল্যাংক কোয়ান্টাম তত্ত্ব, আইনস্টাইন আপেক্ষিক তত্ত্ব ও বসু কোয়ান্টাম সংখ্যায়নতত্ত্ব দিয়ে আধুনিক পদার্থবিজ্ঞান গড়েন, তাই মন্তব্যটি মূলত ঠিক।',
      coreConcept: 'প্রাচীন ও মধ্যযুগের পর্যবেক্ষণ থেকে শুরু করে বিশ শতকের কোয়ান্টাম ও আপেক্ষিক তত্ত্ব পর্যন্ত পদার্থবিজ্ঞান ধাপে ধাপে এগিয়েছে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 6,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'কোয়ান্টাম তত্ত্বের প্রস্তাবক হিসেবে ম্যাক্স প্ল্যাংকের নাম লিখলে ১।' },
      kha: { mark: 2, criteria: 'গ্যালিলিও সূত্র দিয়ে পরে পরীক্ষায় যাচাই করতেন তা বললে ১; এটিই আধুনিক বিজ্ঞানের পদ্ধতি তা বললে আরও ১।' },
      ga: { mark: 3, criteria: 'আর্কিমিডিসের অবদান ১, ইবনে আল হাইয়ামের অবদান ১, দুটির বর্তমান গুরুত্ব ১।' },
      gha: { mark: 4, criteria: 'প্ল্যাংক, আইনস্টাইন ও বসুর অবদানের প্রতিটিতে ১ করে, মোট ৩; মন্তব্যের মূল্যায়নে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.4 পদার্থবিজ্ঞানের উদ্দেশ্য [top_ssc_physics_ch1_4]
  {
    id: 'q_ch1_4_mcq_1',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'MCQ',
    stem: 'পদার্থবিজ্ঞানের উদ্দেশ্য হিসেবে নিচের কোনটি গ্রহণযোগ্য নয়?',
    options: [
      { id: 'opt_1_4_1a', text: 'প্রকৃতির নিয়ম ইচ্ছেমতো বদলে দেওয়া', isCorrect: true },
      { id: 'opt_1_4_1b', text: 'প্রকৃতির রহস্য উদ্‌ঘাটন করা', isCorrect: false },
      { id: 'opt_1_4_1c', text: 'প্রকৃতির নিয়মগুলো জানা', isCorrect: false },
      { id: 'opt_1_4_1d', text: 'নিয়ম ব্যবহার করে প্রযুক্তির বিকাশ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: প্রকৃতির নিয়ম ইচ্ছেমতো বদলে দেওয়া।',
      coreConcept: 'পদার্থবিজ্ঞানের উদ্দেশ্য তিনটি: প্রকৃতির রহস্য উদ্‌ঘাটন, প্রকৃতির নিয়মগুলো জানা এবং সেই নিয়ম ব্যবহার করে প্রযুক্তির বিকাশ।',
      stepDerivation: `১. নিয়ম আবিষ্কার করা যায়, তৈরি বা বাতিল করা যায় না।
২. প্রযুক্তিও প্রকৃতির নিয়ম মেনেই কাজ করে।
৩. তাই নিয়ম বদলে দেওয়ার কথাটি উদ্দেশ্য হতে পারে না।`,
      distractorAnalysis: {
        opt_1_4_1b: 'এটি প্রথম উদ্দেশ্য; যেমন কোয়ার্ক পর্যন্ত পদার্থের গঠন খোঁজা।',
        opt_1_4_1c: 'এটি দ্বিতীয় উদ্দেশ্য; যেমন মহাকর্ষ সূত্র জানা।',
        opt_1_4_1d: 'এটি তৃতীয় উদ্দেশ্য; যেমন ট্রানজিস্টর তৈরি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 11,
      },
      proTipShortcut: 'রহস্য → নিয়ম → প্রযুক্তি।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_4_mcq_2',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'MCQ',
    stem: 'হাত থেকে ছাড়া বস্তুর পড়া আর সূর্যের চারদিকে পৃথিবীর ঘোরা, দুটিই একই সূত্রে ব্যাখ্যা করা যায়। সূত্রটি কোনটি?',
    options: [
      { id: 'opt_1_4_2a', text: 'নিউটনের মহাকর্ষ সূত্র', isCorrect: true },
      { id: 'opt_1_4_2b', text: 'কুলম্বের সূত্র', isCorrect: false },
      { id: 'opt_1_4_2c', text: 'তাপগতিবিজ্ঞানের প্রথম সূত্র', isCorrect: false },
      { id: 'opt_1_4_2d', text: 'পরমাণু তত্ত্ব', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: নিউটনের মহাকর্ষ সূত্র।',
      coreConcept: 'প্রকৃতির নিয়ম জানার অর্থই হলো, একেবারে আলাদা মনে হওয়া ঘটনাকে একটি সূত্রে বাঁধা। মহাকর্ষ সূত্র তার সেরা উদাহরণ।',
      stepDerivation: `১. বস্তু পড়ে পৃথিবীর আকর্ষণে।
২. পৃথিবী ঘোরে সূর্যের আকর্ষণে।
৩. দুটিই ভর আছে এমন দুই বস্তুর আকর্ষণ, তাই মহাকর্ষ সূত্রেই ব্যাখ্যা হয়।`,
      distractorAnalysis: {
        opt_1_4_2b: 'এটি দুটি আধানের মধ্যকার বলের সূত্র।',
        opt_1_4_2c: 'এটি তাপ ও কাজের সম্পর্কের সূত্র।',
        opt_1_4_2d: 'এটি পদার্থের গঠনের ধারণা, গতির ব্যাখ্যা নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 12,
      },
      proTipShortcut: 'কম সূত্রে বেশি ঘটনার ব্যাখ্যা, এটাই পদার্থবিজ্ঞানের লক্ষ্য।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_4_mcq_3',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'MCQ',
    stem: 'অর্ধপরিবাহীর ধর্ম কাজে লাগিয়ে ট্রানজিস্টর তৈরি পদার্থবিজ্ঞানের কোন উদ্দেশ্যের উদাহরণ?',
    options: [
      { id: 'opt_1_4_3a', text: 'প্রযুক্তির বিকাশ', isCorrect: true },
      { id: 'opt_1_4_3b', text: 'প্রকৃতির রহস্য উদ্‌ঘাটন', isCorrect: false },
      { id: 'opt_1_4_3c', text: 'নতুন গ্রহ খোঁজা', isCorrect: false },
      { id: 'opt_1_4_3d', text: 'প্রাচীন ইতিহাস সংরক্ষণ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: প্রযুক্তির বিকাশ।',
      coreConcept: 'প্রকৃতির জানা নিয়ম ব্যবহার করে কাজের জিনিস তৈরি করাই প্রযুক্তির বিকাশ।',
      stepDerivation: `১. কঠিন অবস্থার পদার্থবিজ্ঞান অর্ধপরিবাহীর নিয়ম জানিয়েছে।
২. সেই নিয়ম ব্যবহার করে ট্রানজিস্টর হয়েছে, যা আধুনিক ইলেকট্রনিকসের ভিত্তি।
৩. জ্ঞান এখানে কাজে লেগেছে, তাই এটি তৃতীয় উদ্দেশ্য।`,
      distractorAnalysis: {
        opt_1_4_3b: 'রহস্য উদ্‌ঘাটন হলো অজানা জানা; এখানে জানা নিয়ম কাজে লাগানো হয়েছে।',
        opt_1_4_3c: 'এর সঙ্গে অর্ধপরিবাহীর সম্পর্ক নেই।',
        opt_1_4_3d: 'এটি পদার্থবিজ্ঞানের উদ্দেশ্য নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 13,
      },
      proTipShortcut: '“ব্যবহার করে তৈরি” মানেই প্রযুক্তি।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_4_cq_1',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'CQ_CREATIVE',
    stem: '1831 সালে ফ্যারাডে ও হেনরি আলাদাভাবে দেখলেন, তারের কুণ্ডলীর কাছে চুম্বক নাড়ালে কুণ্ডলীতে বিদ্যুৎ তৈরি হয়। তখন অনেকে জিজ্ঞেস করেছিলেন, “এতে লাভ কী?” আজ বিশ্বের প্রায় সব বিদ্যুৎকেন্দ্রের জেনারেটর এই নিয়মেই চলে।',
    options: null,
    explanation: {
      directAnswer: 'চুম্বক নাড়ালে বিদ্যুৎ হওয়া আবিষ্কার প্রথম উদ্দেশ্য, তার নিয়ম জানা দ্বিতীয় উদ্দেশ্য। সেই নিয়ম থেকে জেনারেটর তৈরি তৃতীয় উদ্দেশ্য; তাই তাৎক্ষণিক লাভ না দেখা গেলেও মৌলিক গবেষণা জরুরি।',
      coreConcept: 'পদার্থবিজ্ঞানের তিন উদ্দেশ্য পরস্পর যুক্ত: রহস্য উদ্‌ঘাটন, নিয়ম জানা এবং সেই নিয়ম ব্যবহার করে প্রযুক্তির বিকাশ।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 12,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'পদার্থবিজ্ঞানের তিনটি উদ্দেশ্যের যেকোনো একটি ঠিক লিখলে ১।' },
      kha: { mark: 2, criteria: 'আলাদা ঘটনাকে এক সূত্রে আনার কথা বললে ১; উপযুক্ত উদাহরণে (যেমন মহাকর্ষ) আরও ১।' },
      ga: { mark: 3, criteria: 'রহস্য উদ্‌ঘাটন উদ্দীপকের সঙ্গে মিলিয়ে ১; নিয়ম জানা মিলিয়ে ১; পরীক্ষা বা দুই বিজ্ঞানীর একই ফলের গুরুত্ব ১।' },
      gha: { mark: 4, criteria: 'নিয়ম থেকে জেনারেটরের ধাপ ব্যাখ্যায় ১; সমাজে বিদ্যুতের প্রভাবে ১; মৌলিক গবেষণার লাভ দেরিতে আসার যুক্তিতে ১; সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.5 ভৌত রাশি এবং তাদের পরিমাপ [top_ssc_physics_ch1_5]
  {
    id: 'q_ch1_5_mcq_1',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'MCQ',
    stem: 'নিচের কোনটি SI পদ্ধতির মৌলিক একক?',
    options: [
      { id: 'opt_1_5_1a', text: 'ক্যান্ডেলা', isCorrect: true },
      { id: 'opt_1_5_1b', text: 'নিউটন', isCorrect: false },
      { id: 'opt_1_5_1c', text: 'জুল', isCorrect: false },
      { id: 'opt_1_5_1d', text: 'প্যাসকেল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ক্যান্ডেলা।',
      coreConcept: 'SI-তে মৌলিক একক সাতটি: মিটার, কিলোগ্রাম, সেকেন্ড, অ্যাম্পিয়ার, কেলভিন, মোল ও ক্যান্ডেলা।',
      stepDerivation: `১. ক্যান্ডেলা (cd) দীপন তীব্রতার একক, এটি মৌলিক।
২. নিউটন = kg m/s², জুল = N m, প্যাসকেল = N/m²; তিনটিই অন্য একক মিলিয়ে তৈরি।`,
      distractorAnalysis: {
        opt_1_5_1b: 'এটি বলের একক, kg m s⁻² দিয়ে তৈরি, তাই লব্ধ।',
        opt_1_5_1c: 'এটি কাজের একক, N m দিয়ে তৈরি, তাই লব্ধ।',
        opt_1_5_1d: 'এটি চাপের একক, N m⁻² দিয়ে তৈরি, তাই লব্ধ।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 14,
      },
      proTipShortcut: 'যে একক ভেঙে অন্য একক পাওয়া যায় তা লব্ধ।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_5_mcq_2',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'MCQ',
    stem: 'চাপ = বল/ক্ষেত্রফল। বলের মাত্রা MLT⁻² হলে চাপের মাত্রা কোনটি?',
    options: [
      { id: 'opt_1_5_2a', text: 'ML⁻¹T⁻²', isCorrect: true },
      { id: 'opt_1_5_2b', text: 'MLT⁻²', isCorrect: false },
      { id: 'opt_1_5_2c', text: 'ML²T⁻²', isCorrect: false },
      { id: 'opt_1_5_2d', text: 'ML³T⁻²', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ML⁻¹T⁻²।',
      coreConcept: 'কোনো রাশির মাত্রা বের করতে সূত্রের প্রতিটি রাশির জায়গায় তার মাত্রা বসাতে হয়।',
      stepDerivation: `১. বলের মাত্রা MLT⁻²।
২. ক্ষেত্রফলের মাত্রা L²।
৩. চাপের মাত্রা = MLT⁻² / L² = ML⁻¹T⁻²।`,
      distractorAnalysis: {
        opt_1_5_2b: 'এটি বলের মাত্রা; ক্ষেত্রফল দিয়ে ভাগ করা হয়নি।',
        opt_1_5_2c: 'এটি বল × দৈর্ঘ্যের মাত্রা।',
        opt_1_5_2d: 'এখানে L² দিয়ে ভাগ না করে গুণ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 19,
      },
      proTipShortcut: 'ভাগ হলে ঘাত বিয়োগ: L¹ ÷ L² = L⁻¹।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_5_mcq_3',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'MCQ',
    stem: '1 MW এবং 1 μs যথাক্রমে কত?',
    options: [
      { id: 'opt_1_5_3a', text: '10⁶ W এবং 10⁻⁶ s', isCorrect: true },
      { id: 'opt_1_5_3b', text: '10³ W এবং 10⁻³ s', isCorrect: false },
      { id: 'opt_1_5_3c', text: '10⁹ W এবং 10⁻⁹ s', isCorrect: false },
      { id: 'opt_1_5_3d', text: '10⁶ W এবং 10⁻³ s', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 10⁶ W এবং 10⁻⁶ s।',
      coreConcept: 'মেগা (M) = 10⁶ এবং মাইক্রো (μ) = 10⁻⁶।',
      stepDerivation: `১. 1 MW = 1 × 10⁶ W।
২. 1 μs = 1 × 10⁻⁶ s।`,
      distractorAnalysis: {
        opt_1_5_3b: 'এগুলো কিলো ও মিলির মান।',
        opt_1_5_3c: 'এগুলো গিগা ও ন্যানোর মান।',
        opt_1_5_3d: 'প্রথমটি ঠিক, কিন্তু 10⁻³ হলো মিলি, মাইক্রো নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 18,
      },
      proTipShortcut: 'মেগা আর মাইক্রো একে অপরের বিপরীত: 10⁶ ও 10⁻⁶।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_5_mcq_4',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'MCQ',
    stem: 'বেগের মাত্রা LT⁻¹ এবং সময়ের মাত্রা T। ত্বরণ = বেগের পরিবর্তন/সময় হলে ত্বরণের মাত্রা কোনটি?',
    options: [
      { id: 'opt_1_5_4a', text: 'LT⁻²', isCorrect: true },
      { id: 'opt_1_5_4b', text: 'LT⁻¹', isCorrect: false },
      { id: 'opt_1_5_4c', text: 'LT', isCorrect: false },
      { id: 'opt_1_5_4d', text: 'L²T⁻²', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: LT⁻²।',
      coreConcept: 'মাত্রা জানায়, একটি রাশি কোন কোন মৌলিক রাশি দিয়ে কোন সূচকে তৈরি।',
      stepDerivation: `১. বেগের পরিবর্তনের মাত্রাও LT⁻¹।
২. ত্বরণ = LT⁻¹ / T = LT⁻²।`,
      distractorAnalysis: {
        opt_1_5_4b: 'এটি বেগের মাত্রা; সময় দিয়ে ভাগ করা হয়নি।',
        opt_1_5_4c: 'এখানে ভাগের বদলে ভুলভাবে ঘাত বাড়ানো হয়েছে।',
        opt_1_5_4d: 'এটি বেগের বর্গের মাত্রা।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 19,
      },
      proTipShortcut: 'ত্বরণের একক m s⁻² দেখেই মাত্রা LT⁻² লেখা যায়।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_5_cq_1',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'CQ_CREATIVE',
    stem: 'ল্যাবে 2 kg ভরের একটি ট্রলি স্থির অবস্থান থেকে 5 s-এ 50 m/s বেগ পেল। শিক্ষক বোর্ডে লিখলেন: ত্বরণ = বেগের পরিবর্তন/সময়, বল = ভর × ত্বরণ। এক ছাত্র খাতায় ফল লিখল এভাবে: “ভর 2Kg, সময় 5 secs, বল 20newtons.”',
    options: null,
    explanation: {
      directAnswer: 'ত্বরণ 10 m/s², বল 20 N এবং বলের মাত্রা MLT⁻²। ছাত্রের সংখ্যাগুলো ঠিক, কিন্তু লেখার নিয়মে ভুল আছে; শুদ্ধ রূপ 2 kg, 5 s ও 20 N।',
      coreConcept: 'সূত্র থেকে রাশির মান ও মাত্রা দুটিই বের করা যায়; আর এককসহ রাশি লেখার আন্তর্জাতিক নিয়ম মানলে সবাই একইভাবে বুঝতে পারে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 19,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'যে রাশি অন্য রাশির ওপর নির্ভর করে না, এই মূল কথাটি লিখলে ১।' },
      kha: { mark: 2, criteria: 'বল বের করতে ভর, দৈর্ঘ্য ও সময় লাগে তা দেখালে ১; তাই এটি লব্ধ রাশি, এই যুক্তিতে আরও ১।' },
      ga: { mark: 3, criteria: 'ত্বরণ 10 m/s² পেলে ১; বল 20 N পেলে ১; মাত্রা MLT⁻² দেখালে ১।' },
      gha: { mark: 4, criteria: 'ফাঁকা না রাখার ভুল ১; K ও k-এর ভুল ১; secs ও newtons লেখার ভুল ১; শুদ্ধ রূপসহ কেন নিয়ম দরকার তার সিদ্ধান্ত ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.6 পরিমাপের যন্ত্রপাতি [top_ssc_physics_ch1_6]
  {
    id: 'q_ch1_6_mcq_1',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'MCQ',
    stem: 'একটি স্লাইড ক্যালিপার্সের প্রধান স্কেলের ক্ষুদ্রতম ভাগ 1 mm এবং ভার্নিয়ার স্কেলে ২০টি ভাগ আছে, যা প্রধান স্কেলের ১৯টি ভাগের সমান। ভার্নিয়ার ধ্রুবক কত?',
    options: [
      { id: 'opt_1_6_1a', text: '0.05 mm', isCorrect: true },
      { id: 'opt_1_6_1b', text: '0.01 mm', isCorrect: false },
      { id: 'opt_1_6_1c', text: '0.1 mm', isCorrect: false },
      { id: 'opt_1_6_1d', text: '0.5 mm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0.05 mm।',
      coreConcept: 'ভার্নিয়ার ধ্রুবক = প্রধান স্কেলের ক্ষুদ্রতম ভাগ / ভার্নিয়ার স্কেলের ভাগসংখ্যা, অর্থাৎ VC = S/n।',
      stepDerivation: `১. S = 1 mm, n = 20।
২. VC = 1 mm / 20 = 0.05 mm = 0.005 cm।`,
      distractorAnalysis: {
        opt_1_6_1b: 'এর জন্য ভার্নিয়ারে 100টি ভাগ লাগত।',
        opt_1_6_1c: 'এটি 10 ভাগের ভার্নিয়ারের মান।',
        opt_1_6_1d: 'এখানে 20-এর বদলে 2 দিয়ে ভাগ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 21,
      },
      proTipShortcut: 'ভাগ যত বেশি, ধ্রুবক তত ছোট, মাপ তত সূক্ষ্ম।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_6_mcq_2',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'MCQ',
    stem: 'স্লাইড ক্যালিপার্স দিয়ে একটি দণ্ডের ব্যাস মাপার সময় প্রধান স্কেলের পাঠ 3.4 cm, ভার্নিয়ার সমপাতন 6 এবং ভার্নিয়ার ধ্রুবক 0.01 cm। ব্যাস কত?',
    options: [
      { id: 'opt_1_6_2a', text: '3.46 cm', isCorrect: true },
      { id: 'opt_1_6_2b', text: '4.00 cm', isCorrect: false },
      { id: 'opt_1_6_2c', text: '3.406 cm', isCorrect: false },
      { id: 'opt_1_6_2d', text: '3.52 cm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 3.46 cm।',
      coreConcept: 'পাঠ = প্রধান স্কেলের পাঠ + (ভার্নিয়ার সমপাতন × ভার্নিয়ার ধ্রুবক), অর্থাৎ L = M + V × VC।',
      stepDerivation: `১. M = 3.4 cm, V = 6, VC = 0.01 cm।
২. V × VC = 6 × 0.01 = 0.06 cm।
৩. L = 3.4 + 0.06 = 3.46 cm।`,
      distractorAnalysis: {
        opt_1_6_2b: 'এখানে 6 × 0.1 = 0.6 cm ধরা হয়েছে; ধ্রুবকের দশমিক ভুল।',
        opt_1_6_2c: 'এখানে ভার্নিয়ার ধ্রুবক 0.001 cm ধরা হয়েছে।',
        opt_1_6_2d: 'এখানে ভার্নিয়ারের অংশ দ্বিগুণ ধরা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 25,
      },
      proTipShortcut: 'আগে গুণ, পরে যোগ।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_6_mcq_3',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'MCQ',
    stem: 'একটি স্ক্রু-গেইজের বৃত্তাকার স্কেল একবার ঘোরালে স্ক্রু 0.5 mm এগোয়। বৃত্তাকার স্কেলে ৫০টি ভাগ থাকলে ন্যূনাঙ্ক কত?',
    options: [
      { id: 'opt_1_6_3a', text: '0.01 mm', isCorrect: true },
      { id: 'opt_1_6_3b', text: '0.001 mm', isCorrect: false },
      { id: 'opt_1_6_3c', text: '0.1 mm', isCorrect: false },
      { id: 'opt_1_6_3d', text: '0.025 mm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0.01 mm।',
      coreConcept: 'ন্যূনাঙ্ক = পিচ / বৃত্তাকার স্কেলের ভাগসংখ্যা।',
      stepDerivation: `১. একবার ঘোরালে যতটা এগোয় সেটাই পিচ, 0.5 mm।
২. ন্যূনাঙ্ক = 0.5 mm / 50 = 0.01 mm।`,
      distractorAnalysis: {
        opt_1_6_3b: 'এর জন্য 500টি ভাগ লাগত।',
        opt_1_6_3c: 'এর জন্য মাত্র 5টি ভাগ থাকতে হতো।',
        opt_1_6_3d: '0.5-কে 20 দিয়ে ভাগ করলে এই মান আসে, 50 দিয়ে নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 22,
      },
      proTipShortcut: 'পিচ 1 mm ও 100 ভাগ, অথবা 0.5 mm ও 50 ভাগ, দুই ক্ষেত্রেই 0.01 mm।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_6_mcq_4',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'MCQ',
    stem: 'মিলিমিটার দাগ কাটা একটি সাধারণ মিটার স্কেল দিয়ে নিচের কোন দৈর্ঘ্যটি সরাসরি মাপা সম্ভব?',
    options: [
      { id: 'opt_1_6_4a', text: '36.4 cm', isCorrect: true },
      { id: 'opt_1_6_4b', text: '36.42 cm', isCorrect: false },
      { id: 'opt_1_6_4c', text: '36.425 cm', isCorrect: false },
      { id: 'opt_1_6_4d', text: '0.36425 m', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 36.4 cm।',
      coreConcept: 'মিটার স্কেলের ক্ষুদ্রতম ভাগ 1 mm বা 0.1 cm। এর চেয়ে সূক্ষ্ম মাপ সরাসরি পড়া যায় না।',
      stepDerivation: `১. 36.4 cm = 364 mm, পূর্ণ মিলিমিটার, তাই দাগ দেখে পড়া যায়।
২. বাকি মানগুলোতে মিলিমিটারের ভগ্নাংশ আছে।
৩. সেগুলোর জন্য ভার্নিয়ার বা স্ক্রু-গেইজ লাগে।`,
      distractorAnalysis: {
        opt_1_6_4b: 'এটি 364.2 mm; 0.2 mm মিটার স্কেলে পড়া যায় না।',
        opt_1_6_4c: 'এটি 364.25 mm; মিলিমিটারের ভগ্নাংশ আছে।',
        opt_1_6_4d: 'এটিও 364.25 mm, শুধু এককটি মিটার।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 20,
      },
      proTipShortcut: 'মানটিকে mm-এ নিয়ে দেখো পূর্ণ সংখ্যা কি না।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_6_cq_1',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'CQ_CREATIVE',
    stem: `ব্যবহারিক ক্লাসে সায়মা স্লাইড ক্যালিপার্স দিয়ে একটি মার্বেলের এবং নাবিল স্ক্রু-গেইজ দিয়ে একটি তারের ব্যাস মাপল। দুটি যন্ত্রেই শূন্য দাগ ঠিক আছে। স্ক্রু-গেইজটি সর্বোচ্চ 25 mm চওড়া বস্তু ধরতে পারে।

| যন্ত্র | তথ্য | পাঠ |
| :--- | :--- | :--- |
| স্লাইড ক্যালিপার্স | ক্ষুদ্রতম ভাগ 1 mm, ভার্নিয়ারে ২০ ভাগ | প্রধান স্কেল 4.3 cm, সমপাতন 7 |
| স্ক্রু-গেইজ | পিচ 0.5 mm, বৃত্তাকার স্কেলে ৫০ ভাগ | রৈখিক স্কেল 1.5 mm, বৃত্তাকার স্কেল 32 |

নাবিল বলল, “যন্ত্র দুটি অদলবদল করলেও একই মানের ফল পেতাম।”`,
    options: null,
    explanation: {
      directAnswer: 'মার্বেলের ব্যাস 4.335 cm এবং তারের ব্যাস 1.82 mm। মার্বেল স্ক্রু-গেইজে ধরবে না, আর তার ক্যালিপার্সে মাপলে আপেক্ষিক ত্রুটি প্রায় পাঁচ গুণ বাড়বে; তাই নাবিলের কথা ঠিক নয়।',
      coreConcept: 'স্লাইড ক্যালিপার্সের পাঠ = M + V × VC এবং স্ক্রু-গেইজের পাঠ = রৈখিক পাঠ + বৃত্তাকার পাঠ × ন্যূনাঙ্ক। কোন যন্ত্র লাগবে তা ঠিক হয় বস্তুর আকার ও দরকারি সূক্ষ্মতা দিয়ে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 22,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'পূর্ণ এক পাক ঘোরালে স্ক্রু যতটা এগোয়, এ কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'ভার্নিয়ারের কাজ মিলিমিটারের ভগ্নাংশ মাপা, তা বললে ১; মূল স্কেলের সীমা উল্লেখ করলে আরও ১।' },
      ga: { mark: 3, criteria: 'দুই যন্ত্রের VC ও ন্যূনাঙ্ক বের করলে ১; মার্বেলের ব্যাস 4.335 cm পেলে ১; তারের ব্যাস 1.82 mm পেলে ১।' },
      gha: { mark: 4, criteria: 'মার্বেল স্ক্রু-গেইজে না ধরার কারণ ১; ক্যালিপার্সে তারের সূক্ষ্মতা কমার হিসাব ১; আপেক্ষিক তুলনা ১; নাবিলের কথার সিদ্ধান্ত ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.7 পরিমাপের ত্রুটি ও নির্ভুলতা [top_ssc_physics_ch1_7]
  {
    id: 'q_ch1_7_mcq_1',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'MCQ',
    stem: 'আপেক্ষিক ত্রুটি কীভাবে বের করা হয়?',
    options: [
      { id: 'opt_1_7_1a', text: 'চূড়ান্ত ত্রুটি ÷ পরিমাপ করা মান', isCorrect: true },
      { id: 'opt_1_7_1b', text: 'পরিমাপ করা মান ÷ চূড়ান্ত ত্রুটি', isCorrect: false },
      { id: 'opt_1_7_1c', text: 'চূড়ান্ত ত্রুটি × পরিমাপ করা মান', isCorrect: false },
      { id: 'opt_1_7_1d', text: 'চূড়ান্ত ত্রুটি + পরিমাপ করা মান', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: চূড়ান্ত ত্রুটি ÷ পরিমাপ করা মান।',
      coreConcept: 'চূড়ান্ত ত্রুটি (absolute error) পরিমাপের তুলনায় কত বড়, তা জানায় আপেক্ষিক ত্রুটি (relative error)।',
      stepDerivation: `১. যেমন (7 ± 0.5) mm মাপে চূড়ান্ত ত্রুটি 0.5 mm।
২. আপেক্ষিক ত্রুটি = 0.5/7 = 0.071।
৩. 100% দিয়ে গুণ করলে 7.1%।`,
      distractorAnalysis: {
        opt_1_7_1b: 'ভাগটি উল্টো; এতে 1-এর চেয়ে অনেক বড় মান আসবে।',
        opt_1_7_1c: 'গুণ করলে তুলনা পাওয়া যায় না, এককও থেকে যায়।',
        opt_1_7_1d: 'যোগ করলে পাওয়া যায় মাপের সর্বোচ্চ সম্ভাব্য মান, ত্রুটির অনুপাত নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 27,
      },
      proTipShortcut: 'আপেক্ষিক ত্রুটির একক নেই, কারণ একই রাশির অনুপাত।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_7_mcq_2',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'MCQ',
    stem: 'একটি ঘনকের বাহুর মাপে 2% ত্রুটি আছে। আয়তনের ত্রুটি প্রায় কত হবে?',
    options: [
      { id: 'opt_1_7_2a', text: '6%', isCorrect: true },
      { id: 'opt_1_7_2b', text: '2%', isCorrect: false },
      { id: 'opt_1_7_2c', text: '4%', isCorrect: false },
      { id: 'opt_1_7_2d', text: '8%', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 6%।',
      coreConcept: 'আয়তনে দৈর্ঘ্য তিনবার গুণ হয়, তাই ছোট ত্রুটির ক্ষেত্রে আয়তনের আপেক্ষিক ত্রুটি দৈর্ঘ্যের ত্রুটির প্রায় তিন গুণ।',
      stepDerivation: `১. বাহু 1.02 গুণ হলে আয়তন হয় 1.02³ = 1.0612 গুণ।
২. ত্রুটি = 6.12%, অর্থাৎ প্রায় 6%।`,
      distractorAnalysis: {
        opt_1_7_2b: 'এটি শুধু বাহুর ত্রুটি।',
        opt_1_7_2c: 'এটি ক্ষেত্রফলের আনুমানিক ত্রুটি, দুই গুণ।',
        opt_1_7_2d: '2³ = 8 করা ঠিক নয়; ত্রুটি ঘাত হয় না, প্রায় 3 দিয়ে গুণ হয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 28,
      },
      proTipShortcut: 'ক্ষেত্রফল ≈ 2 গুণ, আয়তন ≈ 3 গুণ।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_7_mcq_3',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'MCQ',
    stem: 'মিলিমিটার দাগ কাটা স্কেলে মেপে একটি দৈর্ঘ্য লেখা হলো 7 mm। চূড়ান্ত ত্রুটিসহ মাপটি কীভাবে লেখা উচিত?',
    options: [
      { id: 'opt_1_7_3a', text: '7 ± 0.5 mm', isCorrect: true },
      { id: 'opt_1_7_3b', text: '7 ± 1 mm', isCorrect: false },
      { id: 'opt_1_7_3c', text: '7 ± 0.1 mm', isCorrect: false },
      { id: 'opt_1_7_3d', text: '7 ± 5 mm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 7 ± 0.5 mm।',
      coreConcept: 'স্কেলের দুই দাগের মাঝামাঝি পর্যন্ত মান কাছের দাগে ধরা হয়, তাই ভুল হতে পারে ক্ষুদ্রতম ভাগের অর্ধেক।',
      stepDerivation: `১. ক্ষুদ্রতম ভাগ 1 mm, অর্ধেক 0.5 mm।
২. আসল মান 6.5 mm থেকে 7.5 mm-এর মধ্যে।
৩. তাই লেখা হয় 7 ± 0.5 mm।`,
      distractorAnalysis: {
        opt_1_7_3b: '1 mm ভুল মানে পুরো একটি ঘর ভুল পড়া।',
        opt_1_7_3c: 'এত কম ত্রুটির জন্য ভার্নিয়ারের মতো সূক্ষ্ম যন্ত্র লাগে।',
        opt_1_7_3d: 'এত বড় ত্রুটি হলে মাপটির কোনো অর্থ থাকে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 26,
      },
      proTipShortcut: 'ত্রুটি = ক্ষুদ্রতম ভাগের অর্ধেক।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_7_mcq_4',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'MCQ',
    stem: '10 cm বাহুর একটি বর্গের বাহু মাপতে 10% ত্রুটি হতে পারে। ক্ষেত্রফলের সর্বোচ্চ ত্রুটি কত?',
    options: [
      { id: 'opt_1_7_4a', text: '21%', isCorrect: true },
      { id: 'opt_1_7_4b', text: '10%', isCorrect: false },
      { id: 'opt_1_7_4c', text: '20%', isCorrect: false },
      { id: 'opt_1_7_4d', text: '100%', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 21%।',
      coreConcept: 'সর্বোচ্চ ত্রুটি বের করতে বাহুর সর্বোচ্চ মান ধরে ক্ষেত্রফল হিসাব করতে হয়।',
      stepDerivation: `১. মাপা ক্ষেত্রফল = 10 × 10 = 100 cm²।
২. বাহুর সর্বোচ্চ মান 11 cm, ক্ষেত্রফল = 121 cm²।
৩. ত্রুটি = (121 − 100)/100 = 21%।
৪. সর্বনিম্ন মান 9 cm ধরলে 81 cm², ত্রুটি 19%; তাই সর্বোচ্চ 21%।`,
      distractorAnalysis: {
        opt_1_7_4b: 'এটি শুধু বাহুর ত্রুটি।',
        opt_1_7_4c: 'এটি দুই গুণের সহজ আন্দাজ; ত্রুটি বড় হলে এই আন্দাজে কিছুটা কম আসে।',
        opt_1_7_4d: 'ক্ষেত্রফল দ্বিগুণ হলে 100% হতো, এখানে তা হয়নি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 28,
      },
      proTipShortcut: '11² = 121, তাই অতিরিক্ত 21।',
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_7_cq_1',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'CQ_CREATIVE',
    stem: 'অনিক মিলিমিটার দাগ কাটা স্কেল দিয়ে একটি কাঠের ব্লক মেপে পেল: দৈর্ঘ্য 10 cm, প্রস্থ 5 cm, উচ্চতা 4 cm। স্কেলের ক্ষুদ্রতম ভাগের অর্ধেক, অর্থাৎ 0.05 cm, প্রতিটি মাপের চূড়ান্ত ত্রুটি। সীমান্ত বলল, “ব্লকের ওপরের তলের ক্ষেত্রফলের চেয়ে আয়তনের শতকরা ত্রুটি বেশি হবে।”',
    options: null,
    explanation: {
      directAnswer: 'দৈর্ঘ্যের ত্রুটি 0.5%। ক্ষেত্রফলের সর্বোচ্চ ত্রুটি প্রায় 1.5% এবং আয়তনের প্রায় 2.8%, তাই সীমান্তের কথা ঠিক।',
      coreConcept: 'একাধিক মাপ গুণ করলে প্রতিটির আপেক্ষিক ত্রুটি জমা হয়; তাই ক্ষেত্রফলের চেয়ে আয়তনে ত্রুটি বেশি।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 27,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'পরিমাপের সম্ভাব্য সর্বোচ্চ ভুলের পরিমাণ, এ অর্থ লিখলে ১।' },
      kha: { mark: 2, criteria: 'যন্ত্রের ক্ষুদ্রতম ভাগের সীমা বললে ১; ত্রুটি কমানো গেলেও শূন্য না হওয়ার যুক্তিতে আরও ১।' },
      ga: { mark: 3, criteria: 'সূত্র ঠিক লিখলে ১; মান বসালে ১; 0.005 ও 0.5% পেলে ১।' },
      gha: { mark: 4, criteria: 'ক্ষেত্রফলের সর্বোচ্চ মান 50.75 cm² ও ত্রুটি ≈ 1.5% পেলে ১; আয়তনের সর্বোচ্চ মান ≈ 205.55 cm³ ও ত্রুটি ≈ 2.8% পেলে ১; বেশি হওয়ার কারণ ব্যাখ্যায় ১; সীমান্তের কথার সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];

export const chapter1Questions: QuestionData[] = [
  ...batch1Questions,
  ...chapter1Batch2Questions,
  ...chapter1Batch3Questions,
];
