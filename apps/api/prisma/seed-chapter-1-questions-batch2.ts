import { ContentStatus } from '@prisma/client';
import { QuestionData } from './seed-chapter-1-questions';

export const chapter1Batch2Questions: QuestionData[] = [
  // 1.1 পদার্থবিজ্ঞান [top_ssc_physics_ch1_1]
  {
    id: 'q_ch1_1_mcq_4',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'MCQ',
    stem: 'নিচের কোন সেটের সবগুলোই শক্তির উদাহরণ?',
    options: [
      { id: 'opt_1_4a', text: 'স্থিতিশক্তি, গতিশক্তি, নিউক্লিয়ার শক্তি', isCorrect: true },
      { id: 'opt_1_4b', text: 'ইলেকট্রন, প্রোটন, নিউট্রন', isCorrect: false },
      { id: 'opt_1_4c', text: 'অণু, পরমাণু, কোয়ার্ক', isCorrect: false },
      { id: 'opt_1_4d', text: 'গতিশক্তি, ইলেকট্রন, অণু', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: স্থিতিশক্তি, গতিশক্তি, নিউক্লিয়ার শক্তি।',
      coreConcept: 'পদার্থবিজ্ঞানের সংজ্ঞায় পদার্থ ও শক্তি আলাদা করে বলা হয়। কণাগুলো পদার্থের দিকে, আর স্থিতি, গতি, বিদ্যুৎ চৌম্বকীয় বা নিউক্লিয়ার হলো শক্তির রূপ।',
      stepDerivation: `১. ইলেকট্রন, প্রোটন, নিউট্রন, কোয়ার্ক, অণু ও পরমাণু হলো পদার্থের কণা।
২. স্থিতি, গতি ও নিউক্লিয়ার হলো শক্তির বিভিন্ন রূপ।
৩. যে সেটে একটিও কণা নেই সেটিই ঠিক।`,
      distractorAnalysis: {
        opt_1_4b: 'এগুলো পরমাণুর ভেতরের কণা, শক্তি নয়।',
        opt_1_4c: 'এগুলো পদার্থের গঠন-একক, শক্তি নয়।',
        opt_1_4d: 'গতিশক্তি শক্তি হলেও ইলেকট্রন ও অণু পদার্থ, তাই পুরো সেটটি ঠিক নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 3,
      },
      proTipShortcut: 'কণা মানে পদার্থ; কাজ করার সামর্থ্য মানে শক্তি।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_1_mcq_5',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'MCQ',
    stem: 'রসায়নকে পদার্থবিজ্ঞানের ওপর নির্ভরশীল বলার প্রধান কারণ কোনটি?',
    options: [
      { id: 'opt_1_5a', text: 'অণু-পরমাণুর গঠন পদার্থবিজ্ঞানের নিয়মে ব্যাখ্যা হয়', isCorrect: true },
      { id: 'opt_1_5b', text: 'রসায়নে কোনো পরীক্ষা করা হয় না', isCorrect: false },
      { id: 'opt_1_5c', text: 'রসায়ন শুধু জীবদেহ নিয়ে কাজ করে', isCorrect: false },
      { id: 'opt_1_5d', text: 'পদার্থবিজ্ঞানের আগে রসায়নের জন্ম হয়েছে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: অণু-পরমাণুর গঠন পদার্থবিজ্ঞানের নিয়মে ব্যাখ্যা হয়।',
      coreConcept: 'রসায়ন অণু-পরমাণু ও এদের বন্ধন নিয়ে কাজ করে। পরমাণুর গঠন ও ইলেকট্রনের আচরণ পদার্থবিজ্ঞান ব্যাখ্যা করে, তাই রসায়ন পদার্থবিজ্ঞানের ওপর দাঁড়িয়ে আছে।',
      stepDerivation: `১. রাসায়নিক বিক্রিয়া মানে পরমাণুর ইলেকট্রনের আদান-প্রদান বা শেয়ার।
২. ইলেকট্রনের আচরণ ব্যাখ্যা করে পদার্থবিজ্ঞান।
৩. একইভাবে জীববিজ্ঞানের জটিল অণুর ব্যাখ্যা দেয় রসায়ন। ধারাটি হলো পদার্থবিজ্ঞান, তারপর রসায়ন, তারপর জীববিজ্ঞান।`,
      distractorAnalysis: {
        opt_1_5b: 'রসায়ন একটি পরীক্ষানির্ভর বিজ্ঞান।',
        opt_1_5c: 'জীবদেহ নিয়ে কাজ করে জীববিজ্ঞান।',
        opt_1_5d: 'ঘটনা উল্টো; পদার্থবিজ্ঞানই প্রাচীনতর।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 3,
      },
      proTipShortcut: 'জীববিজ্ঞানের ভিত্তি রসায়ন, রসায়নের ভিত্তি পদার্থবিজ্ঞান।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_1_mcq_6',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'MCQ',
    stem: '“মিথস্ক্রিয়া” বলতে পদার্থবিজ্ঞানের সংজ্ঞায় কী বোঝায়?',
    options: [
      { id: 'opt_1_6a', text: 'পদার্থ ও শক্তির একে অপরের ওপর ক্রিয়া', isCorrect: true },
      { id: 'opt_1_6b', text: 'দুটি রাশির গুণফল বের করা', isCorrect: false },
      { id: 'opt_1_6c', text: 'কোনো পদার্থের ভর মাপা', isCorrect: false },
      { id: 'opt_1_6d', text: 'একটি এককের বদলে অন্য একক লেখা', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পদার্থ ও শক্তির একে অপরের ওপর ক্রিয়া।',
      coreConcept: 'পদার্থ ও শক্তি আলাদা আলাদা পড়ে থাকে না, এরা একে অপরের ওপর প্রভাব ফেলে। এই পারস্পরিক ক্রিয়াই মিথস্ক্রিয়া (Interaction)।',
      stepDerivation: `১. যেমন সূর্যের আলো কালো কাপড়ে পড়লে কাপড় গরম হয়।
২. এখানে আলো হলো শক্তি, কাপড় হলো পদার্থ।
৩. শক্তি পদার্থের অবস্থা বদলাচ্ছে, এটি একটি মিথস্ক্রিয়া।`,
      distractorAnalysis: {
        opt_1_6b: 'গুণফল বের করা একটি গাণিতিক কাজ, প্রাকৃতিক ক্রিয়া নয়।',
        opt_1_6c: 'ভর মাপা একটি পরিমাপ, মিথস্ক্রিয়া নয়।',
        opt_1_6d: 'এটি একক রূপান্তর।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 3,
      },
      proTipShortcut: 'Inter = পরস্পর, action = ক্রিয়া।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_1_cq_2',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'CQ_CREATIVE',
    stem: 'তানহাদের গ্রামের বাড়ির ছাদে একটি সৌর প্যানেল আছে। সূর্যের আলো প্যানেলে পড়লে বিদ্যুৎ তৈরি হয়, সেই বিদ্যুতে একটি ছোট পাখা ঘোরে এবং একটি বাতি জ্বলে। কিছুক্ষণ পর হাত দিয়ে দেখা গেল, প্যানেল ও বাতি দুটিই গরম হয়েছে। তানহার ভাই বলল, “পদার্থবিজ্ঞান মানে শুধু যন্ত্র বানানো।”',
    options: null,
    explanation: {
      directAnswer: 'প্যানেল, তার, পাখা ও বাতি পদার্থ; আলো, বিদ্যুৎ, গতি ও তাপ শক্তি; আলো প্যানেলে পড়ে বিদ্যুৎ হওয়া মিথস্ক্রিয়া। যন্ত্র বানানো এই জ্ঞানের প্রয়োগ মাত্র, তাই ভাইয়ের কথা ঠিক নয়।',
      coreConcept: 'পদার্থবিজ্ঞানের বিষয় হলো পদার্থ, শক্তি ও এদের মিথস্ক্রিয়া; যন্ত্র বানানো এই জ্ঞানের একটি ব্যবহার মাত্র।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 3,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'মিথস্ক্রিয়া মানে পারস্পরিক ক্রিয়া, এ কথা ঠিকভাবে লিখলে ১।' },
      kha: { mark: 2, criteria: 'জ্যোতির্বিদ্যার চর্চা অনেক আগে শুরু হয়েছে বললে ১; জ্যোতির্বিদ্যা পদার্থবিজ্ঞানের অংশ তা যুক্ত করলে আরও ১।' },
      ga: { mark: 3, criteria: 'উদ্দীপকের পদার্থ শনাক্তে ১, শক্তি শনাক্তে ১, অন্তত একটি মিথস্ক্রিয়া বুঝিয়ে লিখলে ১।' },
      gha: { mark: 4, criteria: 'জানা ও বোঝা যে মূল কাজ তার যুক্তিতে ১; প্যানেলের উদাহরণে জ্ঞান আগে, যন্ত্র পরে দেখালে ১; যন্ত্রের বাইরের কোনো বিষয়ের উদাহরণে ১; ভাইয়ের কথার মূল্যায়নে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.2 পদার্থবিজ্ঞানের পরিসর [top_ssc_physics_ch1_2]
  {
    id: 'q_ch1_2_mcq_4',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'MCQ',
    stem: 'হাসপাতালে রোগ নির্ণয়ের যন্ত্রে পদার্থবিজ্ঞানের জ্ঞান ব্যবহার করা নিয়ে কাজ করে কোন শাখা?',
    options: [
      { id: 'opt_1_2_4a', text: 'Medical Physics', isCorrect: true },
      { id: 'opt_1_2_4b', text: 'Geophysics', isCorrect: false },
      { id: 'opt_1_2_4c', text: 'Chemical Physics', isCorrect: false },
      { id: 'opt_1_2_4d', text: 'Astrophysics', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: Medical Physics।',
      coreConcept: 'চিকিৎসাবিজ্ঞান ও পদার্থবিজ্ঞানের যৌথ শাখা Medical Physics।',
      stepDerivation: `১. এক্স-রে, আলট্রাসনোগ্রাফি বা সিটি স্ক্যান, সবই পদার্থবিজ্ঞানের আবিষ্কারের ওপর তৈরি।
২. এসব যন্ত্রের নীতি ও নিরাপদ ব্যবহার Medical Physics-এর বিষয়।`,
      distractorAnalysis: {
        opt_1_2_4b: 'এটি পৃথিবীর গঠন নিয়ে কাজ করে।',
        opt_1_2_4c: 'এটি অণুর গঠন ও রাসায়নিক ঘটনা নিয়ে কাজ করে।',
        opt_1_2_4d: 'এটি মহাকাশের বস্তু নিয়ে কাজ করে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
      proTipShortcut: 'Medical মানেই চিকিৎসা।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_2_mcq_5',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'MCQ',
    stem: 'ভূকম্পন তরঙ্গ বিশ্লেষণ করে পৃথিবীর ভেতরের গঠন জানা কোন শাখার কাজ?',
    options: [
      { id: 'opt_1_2_5a', text: 'ভূ-পদার্থবিজ্ঞান (Geophysics)', isCorrect: true },
      { id: 'opt_1_2_5b', text: 'জ্যোতিঃপদার্থবিজ্ঞান (Astrophysics)', isCorrect: false },
      { id: 'opt_1_2_5c', text: 'জীবপদার্থবিজ্ঞান (Biophysics)', isCorrect: false },
      { id: 'opt_1_2_5d', text: 'কণা পদার্থবিজ্ঞান (Particle Physics)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ভূ-পদার্থবিজ্ঞান (Geophysics)।',
      coreConcept: 'ভূবিজ্ঞানের সঙ্গে পদার্থবিজ্ঞান মিলে Geophysics তৈরি হয়েছে। এর বিষয় পৃথিবীর গঠন ও ভূমিকম্পের মতো ঘটনা।',
      stepDerivation: `১. ভূমিকম্পের তরঙ্গ পৃথিবীর নানা স্তরে নানা বেগে চলে।
২. সেই তরঙ্গের পাঠ বিশ্লেষণে তরঙ্গের পদার্থবিজ্ঞান ব্যবহার করা হয়।
৩. বিষয়বস্তু পৃথিবী, তাই শাখাটি ভূ-পদার্থবিজ্ঞান।`,
      distractorAnalysis: {
        opt_1_2_5b: 'এটি নক্ষত্র ও মহাকাশ নিয়ে কাজ করে।',
        opt_1_2_5c: 'এটি জীবদেহের প্রক্রিয়া নিয়ে কাজ করে।',
        opt_1_2_5d: 'এটি মৌলিক কণা নিয়ে কাজ করে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
      proTipShortcut: 'Geo = পৃথিবী।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_2_mcq_6',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'MCQ',
    stem: 'ইলেকট্রনিকস প্রযুক্তি গড়ে ওঠার পেছনে সবচেয়ে বড় অবদান কোন বিজ্ঞানের?',
    options: [
      { id: 'opt_1_2_6a', text: 'পদার্থবিজ্ঞান', isCorrect: true },
      { id: 'opt_1_2_6b', text: 'ভূবিজ্ঞান', isCorrect: false },
      { id: 'opt_1_2_6c', text: 'জীববিজ্ঞান', isCorrect: false },
      { id: 'opt_1_2_6d', text: 'আবহাওয়াবিজ্ঞান', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পদার্থবিজ্ঞান।',
      coreConcept: 'অর্ধপরিবাহী ও ইলেকট্রনের আচরণ বুঝেই ইলেকট্রনিকস গড়ে উঠেছে; এই জ্ঞান পদার্থবিজ্ঞানের।',
      stepDerivation: `১. কঠিন অবস্থার পদার্থবিজ্ঞান অর্ধপরিবাহীর ধর্ম ব্যাখ্যা করেছে।
২. সেখান থেকে ট্রানজিস্টর ও আধুনিক ইলেকট্রনিকস এসেছে।`,
      distractorAnalysis: {
        opt_1_2_6b: 'ভূবিজ্ঞান পৃথিবীর গঠন নিয়ে কাজ করে।',
        opt_1_2_6c: 'জীববিজ্ঞান জীব নিয়ে কাজ করে; ইলেকট্রনিকস এটি ব্যবহার করে, তৈরি করেনি।',
        opt_1_2_6d: 'আবহাওয়াবিজ্ঞান বায়ুমণ্ডল নিয়ে কাজ করে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
      proTipShortcut: 'ইলেকট্রনিকসের মূলে ইলেকট্রন, আর ইলেকট্রন পদার্থবিজ্ঞানের বিষয়।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_2_cq_2',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'CQ_CREATIVE',
    stem: 'ইতিহাস ক্লাসে ছবি দেখানো হলো: ১৯৪৫ সালে নিউক্লিয়ার বোমায় একটি শহর ধ্বংস হয়েছে। পরের ছবিতে একটি নিউক্লিয়ার বিদ্যুৎকেন্দ্র, যা কয়েক লক্ষ বাড়িতে বিদ্যুৎ দেয়। নাবিলা বলল, “নিউক্লিয়াস নিয়ে গবেষণা না হলেই ভালো হতো।” রাফি বলল, “দোষ জ্ঞানের নয়, ব্যবহারের।”',
    options: null,
    explanation: {
      directAnswer: 'দুটি ছবিই নিউক্লিয়াস ভেঙে শক্তি পাওয়ার একই জ্ঞানের ব্যবহার; একটিতে শক্তি অনিয়ন্ত্রিত, অন্যটিতে নিয়ন্ত্রিত। গবেষণা বন্ধ করলে কল্যাণকর ব্যবহারও হারাত, তাই রাফির কথা বেশি যুক্তিসঙ্গত।',
      coreConcept: 'বিজ্ঞান জ্ঞান দেয়, প্রযুক্তি সেই জ্ঞান ব্যবহার করে। জ্ঞান খারাপ নয়; প্রযুক্তি ভালো বা খারাপ দুই কাজেই লাগতে পারে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'নিউক্লিয়াস নিয়ে কাজ করা শাখার ঠিক নাম লিখলে ১।' },
      kha: { mark: 2, criteria: 'বিজ্ঞান মানে জ্ঞান, প্রযুক্তি মানে ব্যবহার, এই পার্থক্যে ১; উপযুক্ত উদাহরণে আরও ১।' },
      ga: { mark: 3, criteria: 'দুটি ছবির মূল জ্ঞান এক, তা বললে ১; বোমায় অনিয়ন্ত্রিত শক্তি ১; বিদ্যুৎকেন্দ্রে নিয়ন্ত্রিত শক্তি ১।' },
      gha: { mark: 4, criteria: 'নাবিলার আশঙ্কার কারণ স্বীকারে ১; জ্ঞান বন্ধ করলে ক্ষতির যুক্তিতে ১; ব্যবহারে মানুষের দায়িত্ব ব্যাখ্যায় ১; কার মত গ্রহণযোগ্য তার সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.3 পদার্থবিজ্ঞানের ক্রমবিকাশ [top_ssc_physics_ch1_3]
  {
    id: 'q_ch1_3_mcq_5',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'MCQ',
    stem: 'ম্যাক্সওয়েলের তত্ত্ব থেকে আলো সম্পর্কে কী জানা যায়?',
    options: [
      { id: 'opt_1_3_5a', text: 'আলো একটি বিদ্যুৎ চৌম্বকীয় তরঙ্গ', isCorrect: true },
      { id: 'opt_1_3_5b', text: 'আলোর বেগ শব্দের বেগের সমান', isCorrect: false },
      { id: 'opt_1_3_5c', text: 'আলো কেবল পানিতে চলতে পারে', isCorrect: false },
      { id: 'opt_1_3_5d', text: 'আলো চৌম্বকক্ষেত্রে থেমে যায়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: আলো একটি বিদ্যুৎ চৌম্বকীয় তরঙ্গ।',
      coreConcept: '১৮৬৪ সালে ম্যাক্সওয়েল বিদ্যুৎ ও চৌম্বক ক্ষেত্রকে একই সূত্রের মধ্যে এনে দেখান যে আলো আসলে বিদ্যুৎ চৌম্বকীয় তরঙ্গ।',
      stepDerivation: `১. অরস্টেড ও ফ্যারাডের কাজে বিদ্যুৎ ও চুম্বকের সম্পর্ক জানা ছিল।
২. ম্যাক্সওয়েল সমীকরণ দিয়ে সেগুলো একত্র করেন।
৩. সমীকরণ থেকে যে তরঙ্গ পাওয়া যায় তার বেগ আলোর বেগের সমান, তাই আলোও এমন তরঙ্গ।`,
      distractorAnalysis: {
        opt_1_3_5b: 'আলোর বেগ প্রায় 3 × 10⁸ m/s, শব্দের বেগ তার তুলনায় অনেক কম।',
        opt_1_3_5c: 'আলো শূন্যস্থানেও চলে।',
        opt_1_3_5d: 'চৌম্বকক্ষেত্রে আলো থামে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 7,
      },
      proTipShortcut: 'বিদ্যুৎ + চুম্বক, দুই মিলে আলো: ম্যাক্সওয়েল 1864।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_3_mcq_6',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'MCQ',
    stem: 'এক্স-রে এবং তেজস্ক্রিয়তা যথাক্রমে কারা আবিষ্কার করেন?',
    options: [
      { id: 'opt_1_3_6a', text: 'রন্টজেন ও বেকেরেল', isCorrect: true },
      { id: 'opt_1_3_6b', text: 'বেকেরেল ও রন্টজেন', isCorrect: false },
      { id: 'opt_1_3_6c', text: 'থমসন ও রাদারফোর্ড', isCorrect: false },
      { id: 'opt_1_3_6d', text: 'প্ল্যাংক ও বোর', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: রন্টজেন ও বেকেরেল।',
      coreConcept: 'রন্টজেন ১৮৯৫ সালে এক্স-রে এবং বেকেরেল ১৮৯৬ সালে তেজস্ক্রিয়তা আবিষ্কার করেন।',
      stepDerivation: `১. প্রশ্নে ক্রম চাওয়া হয়েছে: আগে এক্স-রে, পরে তেজস্ক্রিয়তা।
২. এক্স-রে: রন্টজেন (1895); তেজস্ক্রিয়তা: বেকেরেল (1896)।
৩. পরে পিয়ারে ও মেরি কুরি তেজস্ক্রিয় মৌল রেডিয়াম আবিষ্কার করেন।`,
      distractorAnalysis: {
        opt_1_3_6b: 'নাম দুটি ঠিক, কিন্তু ক্রম উল্টো।',
        opt_1_3_6c: 'থমসন ইলেকট্রন ও রাদারফোর্ড নিউক্লিয়াস আবিষ্কার করেন।',
        opt_1_3_6d: 'প্ল্যাংক কোয়ান্টাম তত্ত্ব ও বোর পরমাণুর মডেল দেন।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 9,
      },
      proTipShortcut: '“যথাক্রমে” দেখলে ক্রম মিলিয়ে নাও।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_3_mcq_7',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'MCQ',
    stem: 'কপার্নিকাস ১৫৪৩ সালে তাঁর বইয়ে কোন ধারণার ব্যাখ্যা দেন?',
    options: [
      { id: 'opt_1_3_7a', text: 'সূর্যকেন্দ্রিক সৌরজগৎ', isCorrect: true },
      { id: 'opt_1_3_7b', text: 'পৃথিবীকেন্দ্রিক সৌরজগৎ', isCorrect: false },
      { id: 'opt_1_3_7c', text: 'অবিভাজ্য পরমাণু', isCorrect: false },
      { id: 'opt_1_3_7d', text: 'প্রসারমাণ মহাবিশ্ব', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সূর্যকেন্দ্রিক সৌরজগৎ।',
      coreConcept: 'কপার্নিকাস সূর্যকে কেন্দ্রে রেখে গ্রহগুলোর গতি ব্যাখ্যা করেন।',
      stepDerivation: `১. প্রাচীন গ্রিসের আরিস্তারাকস প্রথম সূর্যকেন্দ্রিক ধারণা দিয়েছিলেন, কিন্তু তা গুরুত্ব পায়নি।
২. কপার্নিকাসের বই প্রায় দেড় হাজার বছর পর ধারণাটিকে ফিরিয়ে আনে।
৩. গ্যালিলিও পরে এর পক্ষে প্রমাণ দেন এবং শাস্তিও পান।`,
      distractorAnalysis: {
        opt_1_3_7b: 'এই পুরোনো ধারণাটিই তিনি বাতিল করেন।',
        opt_1_3_7c: 'পরমাণুর ধারণা ডেমোক্রিটাস ও পরে ডাল্টনের।',
        opt_1_3_7d: 'এটি বিশ শতকে হাবলের পর্যবেক্ষণ থেকে এসেছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 7,
      },
      proTipShortcut: 'কপার্নিকাস = কেন্দ্রে সূর্য।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_3_cq_2',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'CQ_CREATIVE',
    stem: 'অলিম্পিয়াডের আলোচনায় একজন অধ্যাপক একটি সময়রেখা দেখালেন: 1687 (নিউটন) → 1864 (ম্যাক্সওয়েল) → 1887 (মাইকেলসন ও মোরলি) → 1900 (প্ল্যাংক) → 1905 (আইনস্টাইন)। তিনি বললেন, “মাঝের পরীক্ষাটি কিছু খুঁজে পায়নি, অথচ সেটিই ইতিহাস বদলে দিয়েছিল।”',
    options: null,
    explanation: {
      directAnswer: 'নিউটন গতি ও মহাকর্ষের এবং ম্যাক্সওয়েল বিদ্যুৎ, চুম্বক ও আলোর একীভূত ব্যাখ্যা দেন। মাইকেলসন-মোরলির পরীক্ষায় ইথার পাওয়া যায়নি; সেই না-পাওয়াই আইনস্টাইনের আপেক্ষিক তত্ত্বের পথ খুলে দেয়।',
      coreConcept: 'চিরায়ত পদার্থবিজ্ঞানের সাফল্যের পর কিছু পরীক্ষার ফল মেলেনি; সেই অমিল থেকেই কোয়ান্টাম ও আপেক্ষিক তত্ত্বের জন্ম।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 8,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '1905 সাল বা আইনস্টাইনের নাম ঠিকভাবে লিখলে ১।' },
      kha: { mark: 2, criteria: 'ম্যাক্সওয়েল বিদ্যুৎ ও চৌম্বক ক্ষেত্র একত্র করেন তা বললে ১; আলো যে বিদ্যুৎ চৌম্বকীয় তরঙ্গ তা বললে আরও ১।' },
      ga: { mark: 3, criteria: 'নিউটনের গতিসূত্র ও মহাকর্ষ ১; ক্যালকুলাস ১; আকাশ ও পৃথিবীর ঘটনা এক সূত্রে আনা ১।' },
      gha: { mark: 4, criteria: 'ইথারের ধারণা ব্যাখ্যায় ১; পরীক্ষায় ইথার না পাওয়ায় ১; আইনস্টাইনের তত্ত্বের সঙ্গে যোগসূত্রে ১; ঋণাত্মক ফলের গুরুত্ব নিয়ে সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.4 পদার্থবিজ্ঞানের উদ্দেশ্য [top_ssc_physics_ch1_4]
  {
    id: 'q_ch1_4_mcq_4',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'MCQ',
    stem: '1938 সালে অটোহান ও স্ট্রেসম্যান কোন ঘটনাটি দেখান?',
    options: [
      { id: 'opt_1_4_4a', text: 'নিউক্লিয়াস ভেঙে শক্তি পাওয়া যায়', isCorrect: true },
      { id: 'opt_1_4_4b', text: 'আলো বিদ্যুৎ চৌম্বকীয় তরঙ্গ', isCorrect: false },
      { id: 'opt_1_4_4c', text: 'ইলেকট্রন ঋণাত্মক আধানের কণা', isCorrect: false },
      { id: 'opt_1_4_4d', text: 'গ্যালাক্সিগুলো দূরে সরে যাচ্ছে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: নিউক্লিয়াস ভেঙে শক্তি পাওয়া যায়।',
      coreConcept: 'নিউক্লিয়াস ভাঙলে কিছু ভর কমে যায়, আর E = mc² অনুযায়ী সেই ভর শক্তি হিসেবে বেরিয়ে আসে।',
      stepDerivation: `১. ১৯০৫ সালে আইনস্টাইন ভর ও শক্তির সম্পর্ক দেন।
২. ১৯৩৮ সালে নিউক্লিয়াস ভেঙে সেই সম্পর্কের বাস্তব রূপ দেখা যায়।
৩. এ থেকেই নিউক্লিয়ার বোমা এবং পরে নিউক্লিয়ার বিদ্যুৎকেন্দ্র এসেছে।`,
      distractorAnalysis: {
        opt_1_4_4b: 'এটি 1864 সালে ম্যাক্সওয়েল দেখান।',
        opt_1_4_4c: 'ইলেকট্রন 1897 সালে থমসন আবিষ্কার করেন।',
        opt_1_4_4d: 'এটি হাবলের পর্যবেক্ষণ।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 13,
      },
      proTipShortcut: 'নিউক্লিয়াস ভাঙা: ভর কমে, শক্তি বাড়ে।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_4_mcq_5',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'MCQ',
    stem: 'প্রাচীন গ্রিসে কোন পদার্থকে পশম দিয়ে ঘষে স্থির বিদ্যুতের আকর্ষণ দেখা গিয়েছিল?',
    options: [
      { id: 'opt_1_4_5a', text: 'অ্যাম্বার', isCorrect: true },
      { id: 'opt_1_4_5b', text: 'লোডস্টোন', isCorrect: false },
      { id: 'opt_1_4_5c', text: 'কোয়ার্টজ', isCorrect: false },
      { id: 'opt_1_4_5d', text: 'রেডিয়াম', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: অ্যাম্বার।',
      coreConcept: 'অ্যাম্বারকে পশম দিয়ে ঘষলে তা হালকা বস্তুকে আকর্ষণ করে। Electricity শব্দটি অ্যাম্বারের গ্রিক নাম (electron) থেকে এসেছে।',
      stepDerivation: `১. লোডস্টোন চৌম্বক ধর্ম দেখায়, ঘষতে হয় না।
২. অ্যাম্বার ঘষলে বিদ্যুতের আকর্ষণ দেখা যায়।
৩. বহু পরে জানা গেছে, দুটি ঘটনাই একই বিদ্যুৎ চৌম্বকীয় বলের দুই রূপ।`,
      distractorAnalysis: {
        opt_1_4_5b: 'এটি প্রাকৃতিক চুম্বক; চৌম্বকত্বের উদাহরণ।',
        opt_1_4_5c: 'এটি একটি স্ফটিক; Electricity নামটির সঙ্গে এর সম্পর্ক নেই।',
        opt_1_4_5d: 'রেডিয়াম তেজস্ক্রিয় মৌল, ১৮৯৯ সালের দিকে আবিষ্কৃত।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 11,
      },
      proTipShortcut: 'অ্যাম্বার = বিদ্যুৎ, লোডস্টোন = চুম্বক।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_4_mcq_6',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'MCQ',
    stem: 'বিদ্যুৎ চৌম্বকীয় বল ও দুর্বল নিউক্লিয় বলকে একত্রে কী বলা হয়?',
    options: [
      { id: 'opt_1_4_6a', text: 'ইলেকট্রো উইক ফোর্স', isCorrect: true },
      { id: 'opt_1_4_6b', text: 'মহাকর্ষ বল', isCorrect: false },
      { id: 'opt_1_4_6c', text: 'সবল নিউক্লিয় বল', isCorrect: false },
      { id: 'opt_1_4_6d', text: 'ঘর্ষণ বল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ইলেকট্রো উইক ফোর্স।',
      coreConcept: 'বিজ্ঞানীরা দেখিয়েছেন, আলাদা মনে হলেও বিদ্যুৎ চৌম্বকীয় বল ও দুর্বল নিউক্লিয় বল একই বলের দুই রূপ। এর নাম ইলেকট্রো উইক ফোর্স (Electroweak Force)।',
      stepDerivation: `১. প্রথমে বিদ্যুৎ ও চৌম্বক বল এক হয়েছিল।
২. বিটা রশ্মির ব্যাখ্যা দিতে গিয়ে দুর্বল নিউক্লিয় বলের কথা জানা যায়।
৩. পরে এই দুই বলও এক সূত্রে আসে।`,
      distractorAnalysis: {
        opt_1_4_6b: 'এটি ভরের কারণে আকর্ষণ; এই একত্রীকরণের অংশ নয়।',
        opt_1_4_6c: 'এটি প্রোটন ও নিউট্রনকে নিউক্লিয়াসে ধরে রাখে, আলাদা বল।',
        opt_1_4_6d: 'এটি স্পর্শে থাকা দুই তলের বাধা।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 12,
      },
      proTipShortcut: 'Electro (বিদ্যুৎ চৌম্বকীয়) + Weak (দুর্বল) = Electroweak।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_4_cq_2',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'CQ_CREATIVE',
    stem: 'রূপপুর বিদ্যুৎকেন্দ্রে ইউরেনিয়ামের নিউক্লিয়াস নিয়ন্ত্রিতভাবে ভেঙে তাপ তৈরি করার পরিকল্পনা করা হয়েছে। একটি নিউক্লিয়াস ভাঙলে প্রায় 3.5 × 10⁻²⁸ kg ভর কমে যায়। আলোর বেগ c = 3 × 10⁸ m/s ধরা যায়। সজল বলল, “এত সামান্য ভর থেকে বিদ্যুৎ তৈরি অসম্ভব।”',
    options: null,
    explanation: {
      directAnswer: 'একটি নিউক্লিয়াস থেকে 3.15 × 10⁻¹¹ J শক্তি পাওয়া যায়। প্রতি সেকেন্ডে প্রায় 3.2 × 10¹⁹টি নিউক্লিয়াস ভাঙলেই 10⁹ J শক্তি মেলে, আর সামান্য ইউরেনিয়ামেই এর চেয়ে বহুগুণ বেশি নিউক্লিয়াস থাকে; তাই সজলের কথা ঠিক নয়।',
      coreConcept: 'নিউক্লিয়াস ভাঙলে যে ভর কমে তা E = mc² অনুযায়ী শক্তি হয়; c² খুব বড় বলে সামান্য ভর থেকেও প্রচুর শক্তি আসে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 13,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'E = mc² সমীকরণটি লিখলে ১।' },
      kha: { mark: 2, criteria: '1938 সালে অটোহান ও স্ট্রেসম্যানের নিউক্লিয়াস ভাঙার কথা বললে ১; ভর কমে শক্তি পাওয়ার কথা বললে আরও ১।' },
      ga: { mark: 3, criteria: 'সূত্র লিখলে ১; মান ঠিক বসালে ১; এককসহ 3.15 × 10⁻¹¹ J পেলে ১।' },
      gha: { mark: 4, criteria: 'একটি নিউক্লিয়াসের শক্তি সামান্য তা স্বীকারে ১; নিউক্লিয়াসের বিশাল সংখ্যা বা হিসাব দেখালে ১; নিয়ন্ত্রিত তাপ থেকে বিদ্যুতের ধাপ ১; সজলের কথার সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.5 ভৌত রাশি এবং তাদের পরিমাপ [top_ssc_physics_ch1_5]
  {
    id: 'q_ch1_5_mcq_5',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'MCQ',
    stem: 'পৃষ্ঠটান = বল/দৈর্ঘ্য এবং বলের মাত্রা MLT⁻² হলে পৃষ্ঠটানের মাত্রা কোনটি?',
    options: [
      { id: 'opt_1_5_5a', text: 'MT⁻²', isCorrect: true },
      { id: 'opt_1_5_5b', text: 'MLT⁻²', isCorrect: false },
      { id: 'opt_1_5_5c', text: 'ML⁻¹T⁻²', isCorrect: false },
      { id: 'opt_1_5_5d', text: 'ML²T⁻²', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: MT⁻²।',
      coreConcept: 'সূত্র দেওয়া থাকলে নতুন রাশির মাত্রাও একই নিয়মে বের করা যায়।',
      stepDerivation: `১. বলের মাত্রা MLT⁻², দৈর্ঘ্যের মাত্রা L।
২. MLT⁻² / L = MT⁻²।`,
      distractorAnalysis: {
        opt_1_5_5b: 'এটি বলের মাত্রা; দৈর্ঘ্য দিয়ে ভাগ করা হয়নি।',
        opt_1_5_5c: 'এখানে L দিয়ে দুইবার ভাগ করা হয়েছে; এটি চাপের মাত্রা।',
        opt_1_5_5d: 'এখানে ভাগের বদলে L দিয়ে গুণ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 19,
      },
      proTipShortcut: 'উপরে-নিচে একই L থাকলে কেটে যায়।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_5_mcq_6',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'MCQ',
    stem: 'মহাকর্ষ সূত্র F = Gm₁m₂/r² এবং বলের মাত্রা MLT⁻² হলে G-এর মাত্রা কোনটি?',
    options: [
      { id: 'opt_1_5_6a', text: 'M⁻¹L³T⁻²', isCorrect: true },
      { id: 'opt_1_5_6b', text: 'ML³T⁻²', isCorrect: false },
      { id: 'opt_1_5_6c', text: 'M⁻¹L²T⁻²', isCorrect: false },
      { id: 'opt_1_5_6d', text: 'M²L³T⁻²', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: M⁻¹L³T⁻²।',
      coreConcept: 'সূত্রটি সাজিয়ে G-কে এক পাশে এনে মাত্রা বসাতে হয়।',
      stepDerivation: `১. G = F r² / (m₁m₂)।
২. মাত্রা = MLT⁻² × L² / M² = M⁻¹L³T⁻²।`,
      distractorAnalysis: {
        opt_1_5_6b: 'দুটি ভরের একটি দিয়ে মাত্র ভাগ করলেও M থাকত না; এখানে হরের M² ধরা হয়নি।',
        opt_1_5_6c: 'r² থেকে L² এবং বল থেকে L, মোট L³ হওয়ার কথা।',
        opt_1_5_6d: 'এখানে M² দিয়ে ভাগের বদলে ভুল ঘাত বসেছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 19,
      },
      proTipShortcut: 'M-এর ঘাত: 1 − 2 = −1; L-এর ঘাত: 1 + 2 = 3।',
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_5_mcq_7',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'MCQ',
    stem: '1 pm এবং 1 fm যথাক্রমে কত মিটার?',
    options: [
      { id: 'opt_1_5_7a', text: '10⁻¹² m এবং 10⁻¹⁵ m', isCorrect: true },
      { id: 'opt_1_5_7b', text: '10⁻⁹ m এবং 10⁻¹² m', isCorrect: false },
      { id: 'opt_1_5_7c', text: '10⁻¹⁵ m এবং 10⁻¹² m', isCorrect: false },
      { id: 'opt_1_5_7d', text: '10⁻⁶ m এবং 10⁻⁹ m', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 10⁻¹² m এবং 10⁻¹⁵ m।',
      coreConcept: 'পিকো (p) = 10⁻¹² এবং ফেমটো (f) = 10⁻¹⁵।',
      stepDerivation: `১. মিলির পর প্রতিবার 10⁻³ গুণ করে ছোট হয়: মিলি, মাইক্রো, ন্যানো, পিকো, ফেমটো, এটো।
২. তাই পিকো 10⁻¹², ফেমটো 10⁻¹⁵।
৩. প্রোটনের ব্যাসার্ধ প্রায় 1 fm।`,
      distractorAnalysis: {
        opt_1_5_7b: 'এগুলো ন্যানো ও পিকোর মান।',
        opt_1_5_7c: 'মান দুটি ঠিক, কিন্তু ক্রম উল্টো।',
        opt_1_5_7d: 'এগুলো মাইক্রো ও ন্যানোর মান।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 18,
      },
      proTipShortcut: 'মি-মা-ন্যা-পি-ফে-এ: প্রতি ধাপে 10⁻³।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_5_cq_2',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'CQ_CREATIVE',
    stem: `একটি সরল দোলকের দৈর্ঘ্য L = 1 m এবং মাধ্যাকর্ষণজনিত ত্বরণ g = 9.8 m/s²। দোলনকাল T বের করতে দুই বন্ধু দুটি সমীকরণ লিখল।
- অনিন্দ্য: T = 2π√(L/g)
- রিফাত: T = 2π√(g/L)
শিক্ষক বললেন, “2π শুধু একটি সংখ্যা, এর মাত্রা নেই। কোনটি ভুল তা মাপ না নিয়েই বলা যায়।”`,
    options: null,
    explanation: {
      directAnswer: '√(L/g)-এর মাত্রা T, কিন্তু √(g/L)-এর মাত্রা T⁻¹। তাই রিফাতের সমীকরণ নিশ্চিতভাবে ভুল, অনিন্দ্যেরটি গ্রহণযোগ্য; তা থেকে দোলনকাল প্রায় 2.01 s।',
      coreConcept: 'সমীকরণের দুই পাশের মাত্রা এক না হলে সমীকরণটি ভুল; মাত্রা মিলিয়ে তাই সমীকরণ যাচাই করা যায়।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 19,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'মৌলিক রাশি ও তার সূচক দিয়ে রাশির প্রকাশের কথা বললে ১।' },
      kha: { mark: 2, criteria: 'বাস্তব বস্তু হারাতে বা বদলাতে পারে তা বললে ১; ধ্রুবক সব জায়গায় একই থাকে তা বললে আরও ১।' },
      ga: { mark: 3, criteria: 'L ও g-এর মাত্রা ঠিক লিখলে ১; L/g-এর মাত্রা T² পেলে ১; বর্গমূল নিয়ে T পেলে ১।' },
      gha: { mark: 4, criteria: 'রিফাতের সমীকরণের ডান পাশের মাত্রা T⁻¹ দেখালে ১; বাম পাশের সঙ্গে তুলনায় ১; অনিন্দ্যের সমীকরণে মান বসিয়ে প্রায় 2.01 s পেলে ১; মাত্রা যাচাইয়ের সীমা বলে সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.6 পরিমাপের যন্ত্রপাতি [top_ssc_physics_ch1_6]
  {
    id: 'q_ch1_6_mcq_5',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'MCQ',
    stem: 'একটি স্লাইড ক্যালিপার্সের ভার্নিয়ার স্কেলে ৫০টি ভাগ এবং প্রধান স্কেলের ক্ষুদ্রতম ভাগ 1 mm। এটি দিয়ে সর্বনিম্ন কত দৈর্ঘ্য মাপা যায়?',
    options: [
      { id: 'opt_1_6_5a', text: '0.02 mm', isCorrect: true },
      { id: 'opt_1_6_5b', text: '0.05 mm', isCorrect: false },
      { id: 'opt_1_6_5c', text: '0.01 mm', isCorrect: false },
      { id: 'opt_1_6_5d', text: '0.2 mm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0.02 mm।',
      coreConcept: 'স্লাইড ক্যালিপার্স সর্বনিম্ন তার ভার্নিয়ার ধ্রুবকের সমান দৈর্ঘ্য মাপতে পারে।',
      stepDerivation: 'VC = S/n = 1 mm / 50 = 0.02 mm।',
      distractorAnalysis: {
        opt_1_6_5b: 'এটি 20 ভাগের ভার্নিয়ারের মান।',
        opt_1_6_5c: 'এটি 100 ভাগের ভার্নিয়ারের মান।',
        opt_1_6_5d: 'এখানে 50-এর বদলে 5 দিয়ে ভাগ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 21,
      },
      proTipShortcut: '1/50 = 2/100 = 0.02।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_6_mcq_6',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'MCQ',
    stem: 'একটি সরু তারের ব্যাস সবচেয়ে সূক্ষ্মভাবে মাপা যাবে কোন যন্ত্রে?',
    options: [
      { id: 'opt_1_6_6a', text: 'স্ক্রু-গেইজ', isCorrect: true },
      { id: 'opt_1_6_6b', text: 'মিটার স্কেল', isCorrect: false },
      { id: 'opt_1_6_6c', text: 'মাপার ফিতা', isCorrect: false },
      { id: 'opt_1_6_6d', text: 'ব্যালান্স', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: স্ক্রু-গেইজ।',
      coreConcept: 'স্ক্রু-গেইজের ন্যূনাঙ্ক সাধারণত 0.01 mm, তাই পাতলা পাত বা সরু তারের ব্যাস মাপতে এটি উপযুক্ত।',
      stepDerivation: `১. মিটার স্কেল মাপে 1 mm পর্যন্ত।
২. স্ক্রু-গেইজ মাপে 0.01 mm পর্যন্ত, অর্থাৎ 100 গুণ সূক্ষ্ম।
৩. তারের ব্যাস 1 mm-এর কাছাকাছি, তাই স্ক্রু-গেইজ চাই।`,
      distractorAnalysis: {
        opt_1_6_6b: 'এর ক্ষুদ্রতম ভাগ 1 mm, তারের ব্যাস পড়া যাবে না।',
        opt_1_6_6c: 'এটি বড় দৈর্ঘ্যের জন্য; ক্ষুদ্রতম ভাগ 1 mm-ই।',
        opt_1_6_6d: 'ব্যালান্স ভর মাপে, দৈর্ঘ্য নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 22,
      },
      proTipShortcut: 'যত সরু বস্তু, তত ছোট ন্যূনাঙ্ক।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_6_mcq_7',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'MCQ',
    stem: 'ব্যালান্স দিয়ে আসলে কোন রাশিটি মেপে সেখান থেকে ভর বের করা হয়?',
    options: [
      { id: 'opt_1_6_7a', text: 'ওজন', isCorrect: true },
      { id: 'opt_1_6_7b', text: 'আয়তন', isCorrect: false },
      { id: 'opt_1_6_7c', text: 'ঘনত্ব', isCorrect: false },
      { id: 'opt_1_6_7d', text: 'দৈর্ঘ্য', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ওজন।',
      coreConcept: 'ভর সরাসরি মাপা যায় না। বস্তুটিকে পৃথিবী যে বলে টানে, অর্থাৎ ওজন, সেটি মেপে ভর হিসাব করা হয়।',
      stepDerivation: `১. ব্যালান্সে বস্তু রাখলে তার ওজন যন্ত্রে চাপ দেয়।
২. ওজন ভরের সমানুপাতিক।
৩. তাই যন্ত্রের পাঠ সরাসরি kg বা g এককে দাগানো থাকে।`,
      distractorAnalysis: {
        opt_1_6_7b: 'আয়তন মাপতে মাপচোঙ বা দৈর্ঘ্যের মাপ লাগে।',
        opt_1_6_7c: 'ঘনত্ব বের করতে ভর ও আয়তন দুটিই লাগে।',
        opt_1_6_7d: 'দৈর্ঘ্য মাপে স্কেল।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 23,
      },
      proTipShortcut: 'ওজন মাপা হয়, ভর পড়া হয়।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_6_cq_2',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'CQ_CREATIVE',
    stem: `রিশাদ একটি ফাঁপা পিতলের নলের মাপ নিল। স্লাইড ক্যালিপার্সের প্রধান স্কেলের ক্ষুদ্রতম ভাগ 1 mm এবং ভার্নিয়ারের ২০ ভাগ প্রধান স্কেলের ১৯ ভাগের সমান।

| মাপ | প্রধান স্কেল | ভার্নিয়ার সমপাতন |
| :--- | :---: | :---: |
| বাইরের ব্যাস | 4.4 cm | 6 |
| ভেতরের ব্যাস | 4.0 cm | 4 |

নলটির দৈর্ঘ্য 10 cm। রিশাদ হিসাব করে বলল, “নলে 27 cm³-এর কিছু বেশি পিতল আছে।” তার বন্ধু বলল, “নলটির বাইরের মাপ ধরলে তো 150 cm³-এর বেশি হয়!”`,
    options: null,
    explanation: {
      directAnswer: 'বাইরের ব্যাস 4.43 cm, ভেতরের ব্যাস 4.02 cm, দেয়ালের পুরুত্ব 0.205 cm। ধাতুর আয়তন প্রায় 27.2 cm³, তাই রিশাদ ঠিক; বন্ধু ভেতরের ফাঁকা অংশ বাদ দেয়নি।',
      coreConcept: 'ফাঁপা নলের ধাতুর আয়তন = বাইরের সিলিন্ডারের আয়তন − ভেতরের ফাঁকা সিলিন্ডারের আয়তন।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 21,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'ভার্নিয়ারের যে দাগ প্রধান স্কেলের কোনো দাগের সঙ্গে মেলে, এ কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'চোয়াল বাইরে ও ভেতরে দুভাবেই ধরা যায় তা বললে ১; কোন চোয়ালে কোন মাপ তা উল্লেখ করলে আরও ১।' },
      ga: { mark: 3, criteria: 'VC = 0.005 cm পেলে ১; দুই ব্যাস 4.43 cm ও 4.02 cm পেলে ১; পুরুত্ব 0.205 cm পেলে ১।' },
      gha: { mark: 4, criteria: 'আয়তনের সূত্র ও ব্যাসার্ধ ঠিক বসালে ১; বাইরের আয়তন ≈ 154.1 cm³ পেলে ১; ধাতুর আয়তন ≈ 27.2 cm³ পেলে ১; দুজনের কথার মূল্যায়নে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.7 পরিমাপের ত্রুটি ও নির্ভুলতা [top_ssc_physics_ch1_7]
  {
    id: 'q_ch1_7_mcq_5',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'MCQ',
    stem: 'একটি বৃত্তের ব্যাসার্ধ মাপায় 1.5% ত্রুটি আছে। বৃত্তের ক্ষেত্রফলের (πr²) ত্রুটি প্রায় কত?',
    options: [
      { id: 'opt_1_7_5a', text: '3%', isCorrect: true },
      { id: 'opt_1_7_5b', text: '1.5%', isCorrect: false },
      { id: 'opt_1_7_5c', text: '2.25%', isCorrect: false },
      { id: 'opt_1_7_5d', text: '4.5%', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 3%।',
      coreConcept: 'ক্ষেত্রফলে ব্যাসার্ধ দুইবার গুণ হয়, তাই ছোট ত্রুটি প্রায় দ্বিগুণ হয়ে আসে।',
      stepDerivation: `১. ব্যাসার্ধ 1.015 গুণ হলে ক্ষেত্রফল 1.015² = 1.0302 গুণ।
২. ত্রুটি = 3.02%, অর্থাৎ প্রায় 3%।`,
      distractorAnalysis: {
        opt_1_7_5b: 'এটি শুধু ব্যাসার্ধের ত্রুটি।',
        opt_1_7_5c: 'ত্রুটির বর্গ (1.5²) নেওয়া হয় না।',
        opt_1_7_5d: 'এটি তিন গুণ, যা আয়তনের জন্য প্রযোজ্য।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 28,
      },
      proTipShortcut: 'π একটি ধ্রুব সংখ্যা, এতে ত্রুটি বাড়ে না।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_7_mcq_6',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'MCQ',
    stem: 'একই মিলিমিটার স্কেলে একটি কলম (140 mm) ও একটি বোতাম (10 mm) মাপা হলো। কোন কথাটি ঠিক?',
    options: [
      { id: 'opt_1_7_6a', text: 'বোতামের মাপে আপেক্ষিক ত্রুটি বেশি', isCorrect: true },
      { id: 'opt_1_7_6b', text: 'কলমের মাপে আপেক্ষিক ত্রুটি বেশি', isCorrect: false },
      { id: 'opt_1_7_6c', text: 'দুটির আপেক্ষিক ত্রুটি সমান', isCorrect: false },
      { id: 'opt_1_7_6d', text: 'কোনোটিতেই ত্রুটি নেই', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বোতামের মাপে আপেক্ষিক ত্রুটি বেশি।',
      coreConcept: 'একই স্কেলে চূড়ান্ত ত্রুটি একই থাকে, কিন্তু ছোট বস্তুর ক্ষেত্রে তা মাপের তুলনায় বড় অংশ।',
      stepDerivation: `১. চূড়ান্ত ত্রুটি দুটিতেই 0.5 mm।
২. বোতাম: 0.5/10 = 0.05 = 5%।
৩. কলম: 0.5/140 = 0.0036 = 0.36%।
৪. তাই ছোট বস্তুর জন্য বেশি সূক্ষ্ম যন্ত্র দরকার।`,
      distractorAnalysis: {
        opt_1_7_6b: 'কলম বড়, তাই একই 0.5 mm তার তুলনায় ছোট অংশ।',
        opt_1_7_6c: 'চূড়ান্ত ত্রুটি সমান, আপেক্ষিক ত্রুটি নয়।',
        opt_1_7_6d: 'কোনো পরিমাপই পুরোপুরি ত্রুটিহীন নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 27,
      },
      proTipShortcut: 'হর যত ছোট, আপেক্ষিক ত্রুটি তত বড়।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_7_mcq_7',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'MCQ',
    stem: 'একটি মাপ লেখা আছে (4.0 ± 0.5) cm। আসল মান কোন সীমার মধ্যে?',
    options: [
      { id: 'opt_1_7_7a', text: '3.5 cm থেকে 4.5 cm', isCorrect: true },
      { id: 'opt_1_7_7b', text: '4.0 cm থেকে 4.5 cm', isCorrect: false },
      { id: 'opt_1_7_7c', text: '3.5 cm থেকে 4.0 cm', isCorrect: false },
      { id: 'opt_1_7_7d', text: '0.5 cm থেকে 4.0 cm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 3.5 cm থেকে 4.5 cm।',
      coreConcept: '± চিহ্নের অর্থ ত্রুটি যোগের দিকেও হতে পারে, বিয়োগের দিকেও হতে পারে।',
      stepDerivation: `১. সর্বনিম্ন = 4.0 − 0.5 = 3.5 cm।
২. সর্বোচ্চ = 4.0 + 0.5 = 4.5 cm।`,
      distractorAnalysis: {
        opt_1_7_7b: 'এখানে শুধু যোগের দিক ধরা হয়েছে।',
        opt_1_7_7c: 'এখানে শুধু বিয়োগের দিক ধরা হয়েছে।',
        opt_1_7_7d: '0.5 cm ত্রুটির পরিমাণ, সর্বনিম্ন মান নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 27,
      },
      proTipShortcut: '± মানে দুই দিকেই।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_7_cq_2',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'CQ_CREATIVE',
    stem: 'একটি ধাতব গোলকের ঘনত্ব (ভর/আয়তন) বের করতে একদল শিক্ষার্থী মাপল: ব্যাসার্ধ (2.00 ± 0.02) cm, ভর (295.0 ± 0.5) g। গোলকের আয়তনের সূত্র V = (4/3)πr³। দলের একজন বলল, “ভর মাপার ব্যালান্সটা আরও দামি কিনলেই ঘনত্বের ফল অনেক নির্ভুল হবে।”',
    options: null,
    explanation: {
      directAnswer: 'ব্যাসার্ধের আপেক্ষিক ত্রুটি 1%, ভরের 0.17%। আয়তনের ত্রুটি প্রায় 3%, তাই ঘনত্বের ত্রুটির প্রায় পুরোটাই ব্যাসার্ধ থেকে আসে; ব্যালান্স নয়, ব্যাসার্ধ মাপার যন্ত্র উন্নত করা দরকার।',
      coreConcept: 'আয়তনে ব্যাসার্ধ তিনবার গুণ হয়, তাই ব্যাসার্ধের ছোট আপেক্ষিক ত্রুটি আয়তনে প্রায় তিন গুণ হয়ে আসে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 28,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'চূড়ান্ত ত্রুটি ও পরিমাপ করা মানের অনুপাত লিখলে ১।' },
      kha: { mark: 2, criteria: '± চিহ্নের দুই দিকের সীমা বোঝালে ১; ত্রুটি না লিখলে মাপের নির্ভরযোগ্যতা বোঝা যায় না বললে আরও ১।' },
      ga: { mark: 3, criteria: 'ব্যাসার্ধের ত্রুটি 1% পেলে ১; ভরের ত্রুটি ≈ 0.17% পেলে ১; কোনটি কত গুণ বড় তার তুলনা ১।' },
      gha: { mark: 4, criteria: 'আয়তনের সর্বোচ্চ মান বা 1.01³ ব্যবহার করে ≈ 3% পেলে ১; ভরের ত্রুটির সঙ্গে তুলনা ১; কোন যন্ত্র উন্নত করা দরকার তার যুক্তি ১; উক্তির মূল্যায়নে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
