import { ContentStatus } from '@prisma/client';
import { chapter2Batch2Questions } from './seed-chapter-2-questions-batch2';
import { chapter2Batch3Questions } from './seed-chapter-2-questions-batch3';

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
  // 2.1 স্থিতি এবং গতি [top_ssc_physics_ch2_1]
  {
    id: 'q_ch2_1_mcq_1',
    topicId: 'top_ssc_physics_ch2_1',
    type: 'MCQ',
    stem: 'কোনো বস্তুর অবস্থান যে বিন্দুর সাপেক্ষে মাপা হয় তাকে কী বলে?',
    options: [
      { id: 'opt_2_1_1a', text: 'প্রসঙ্গ বিন্দু', isCorrect: true },
      { id: 'opt_2_1_1b', text: 'সাম্যবিন্দু', isCorrect: false },
      { id: 'opt_2_1_1c', text: 'শেষ অবস্থান', isCorrect: false },
      { id: 'opt_2_1_1d', text: 'পরম বিন্দু', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: প্রসঙ্গ বিন্দু।',
      coreConcept: 'অবস্থান মানে একটি নির্দিষ্ট বিন্দু থেকে কত দূরে এবং কোন দিকে। সেই নির্দিষ্ট বিন্দুই প্রসঙ্গ বিন্দু বা মূলবিন্দু (origin)।',
      stepDerivation: `১. “আমার বাসা স্কুল থেকে 1 km উত্তরে” কথাটিতে স্কুল প্রসঙ্গ বিন্দু।
২. যেকোনো বিন্দুকেই প্রসঙ্গ বিন্দু ধরা যায়, শুধু একবার ঠিক করে নিলে বদলানো যাবে না।`,
      distractorAnalysis: {
        opt_2_1_1b: 'সাম্যবিন্দু হলো স্পন্দনরত বস্তু যে বিন্দুর দুপাশে দোলে।',
        opt_2_1_1c: 'শেষ অবস্থান বস্তুর নিজের জায়গা, মাপার উৎস নয়।',
        opt_2_1_1d: 'মহাবিশ্বে পরম স্থির কোনো বিন্দু জানা নেই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.১',
        pageNumber: 34,
      },
      proTipShortcut: '“কোথা থেকে মাপছি?” উত্তরটিই প্রসঙ্গ বিন্দু।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_1_mcq_2',
    topicId: 'top_ssc_physics_ch2_1',
    type: 'MCQ',
    stem: 'চলন্ত ট্রেনের কামরায় মুখোমুখি বসা দুই যাত্রী একে অপরের সাপেক্ষে স্থির, কিন্তু প্ল্যাটফর্মের মানুষের সাপেক্ষে গতিশীল। এ থেকে কী বোঝা যায়?',
    options: [
      { id: 'opt_2_1_2a', text: 'স্থিতি ও গতি দুটিই আপেক্ষিক', isCorrect: true },
      { id: 'opt_2_1_2b', text: 'ট্রেনের যাত্রীরা পরম স্থির', isCorrect: false },
      { id: 'opt_2_1_2c', text: 'প্ল্যাটফর্মের মানুষটি ভুল দেখছে', isCorrect: false },
      { id: 'opt_2_1_2d', text: 'গতি প্রসঙ্গ বিন্দুর ওপর নির্ভর করে না', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: স্থিতি ও গতি দুটিই আপেক্ষিক।',
      coreConcept: 'একই বস্তু এক পর্যবেক্ষকের কাছে স্থির, অন্যের কাছে গতিশীল হতে পারে। দুজনের পর্যবেক্ষণই ঠিক।',
      stepDerivation: `১. দুই যাত্রীর মাঝের দূরত্ব ও দিক বদলায় না, তাই পরস্পরের সাপেক্ষে স্থির।
২. প্ল্যাটফর্ম থেকে তাদের অবস্থান বদলায়, তাই গতিশীল।
৩. ফল প্রসঙ্গ বিন্দুর ওপর নির্ভর করছে, অর্থাৎ আপেক্ষিক।`,
      distractorAnalysis: {
        opt_2_1_2b: 'পরম স্থির বলতে কিছু নেই; পৃথিবী নিজেই চলছে।',
        opt_2_1_2c: 'দুজনের পর্যবেক্ষণই নিজের সাপেক্ষে ঠিক।',
        opt_2_1_2d: 'উদাহরণটি ঠিক উল্টোটাই দেখায়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.১',
        pageNumber: 35,
      },
      proTipShortcut: 'আগে জিজ্ঞেস করো: কার সাপেক্ষে?',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_1_mcq_3',
    topicId: 'top_ssc_physics_ch2_1',
    type: 'MCQ',
    stem: 'মহাবিশ্বে পরম স্থির বস্তু খুঁজে পাওয়া যায় না কেন?',
    options: [
      { id: 'opt_2_1_3a', text: 'পৃথিবী, সূর্য, ছায়াপথ সবই চলমান', isCorrect: true },
      { id: 'opt_2_1_3b', text: 'সব বস্তুর ভর সমান', isCorrect: false },
      { id: 'opt_2_1_3c', text: 'আলোর বেগ অনেক বেশি', isCorrect: false },
      { id: 'opt_2_1_3d', text: 'বস্তু চোখে দেখা যায় না', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পৃথিবী, সূর্য, ছায়াপথ সবই চলমান।',
      coreConcept: 'পরম স্থিতি মাপতে হলে সম্পূর্ণ স্থির একটি প্রসঙ্গ বিন্দু লাগবে। আমাদের জানা কোনো কিছুই স্থির নয়।',
      stepDerivation: `১. পৃথিবী নিজ অক্ষে ঘোরে এবং সূর্যের চারদিকে ঘোরে।
২. সূর্য ছায়াপথের কেন্দ্রের চারদিকে ঘোরে।
৩. ছায়াপথও চলছে। তাই সব স্থিতি ও গতিই আপেক্ষিক।`,
      distractorAnalysis: {
        opt_2_1_3b: 'বস্তুর ভর নানা রকম; এর সঙ্গে স্থিতির সম্পর্ক নেই।',
        opt_2_1_3c: 'আলোর বেগ বেশি বলে পরম স্থিতি অসম্ভব হয় না।',
        opt_2_1_3d: 'দেখা না গেলেও বস্তুর অবস্থান মাপা যায়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.১',
        pageNumber: 35,
      },
      proTipShortcut: 'পৃথিবী → সূর্য → ছায়াপথ, সবাই ঘুরছে।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_1_mcq_4',
    topicId: 'top_ssc_physics_ch2_1',
    type: 'MCQ',
    stem: 'সোজা রাস্তায় দুটি গাড়ি একই দিকে 60 km/h বেগে পাশাপাশি চলছে। একটি গাড়ির চালকের কাছে অন্য গাড়িটির বেগ কত মনে হবে?',
    options: [
      { id: 'opt_2_1_4a', text: '0 km/h', isCorrect: true },
      { id: 'opt_2_1_4b', text: '60 km/h', isCorrect: false },
      { id: 'opt_2_1_4c', text: '120 km/h', isCorrect: false },
      { id: 'opt_2_1_4d', text: '30 km/h', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0 km/h।',
      coreConcept: 'দুজনের মাঝের দূরত্ব না বদলালে একজন অন্যজনকে স্থির দেখে।',
      stepDerivation: `১. প্রতি ঘণ্টায় দুটি গাড়িই 60 km এগোয়।
২. দুটির মাঝের দূরত্ব একই থাকে।
৩. তাই এক চালকের সাপেক্ষে অন্য গাড়ির বেগ 60 − 60 = 0 km/h।`,
      distractorAnalysis: {
        opt_2_1_4b: 'এটি রাস্তার সাপেক্ষে বেগ।',
        opt_2_1_4c: 'বিপরীত দিকে চললে পরস্পরের সাপেক্ষে 120 km/h হতো।',
        opt_2_1_4d: 'বেগের গড় বা অর্ধেক নেওয়ার কারণ নেই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.১',
        pageNumber: 35,
      },
      proTipShortcut: 'একই দিকে: বিয়োগ; বিপরীত দিকে: যোগ।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_1_mcq_5',
    topicId: 'top_ssc_physics_ch2_1',
    type: 'MCQ',
    stem: '“গাছটি পুকুর থেকে 20 m দূরে।” গাছটির অবস্থান সম্পূর্ণভাবে জানাতে আর কী বলা দরকার?',
    options: [
      { id: 'opt_2_1_5a', text: 'পুকুর থেকে কোন দিকে', isCorrect: true },
      { id: 'opt_2_1_5b', text: 'গাছটির ভর', isCorrect: false },
      { id: 'opt_2_1_5c', text: 'পুকুরের গভীরতা', isCorrect: false },
      { id: 'opt_2_1_5d', text: 'গাছটির বয়স', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পুকুর থেকে কোন দিকে।',
      coreConcept: 'অবস্থান বোঝাতে প্রসঙ্গ বিন্দু থেকে দূরত্ব এবং দিক দুটিই লাগে।',
      stepDerivation: `১. 20 m দূরে মানে পুকুরকে ঘিরে একটি বৃত্তের যেকোনো জায়গা হতে পারে।
২. দিক বললে (যেমন উত্তর দিকে) একটিমাত্র বিন্দু পাওয়া যায়।`,
      distractorAnalysis: {
        opt_2_1_5b: 'ভর দিয়ে জায়গা জানা যায় না।',
        opt_2_1_5c: 'পুকুরের গভীরতা গাছের জায়গা জানায় না।',
        opt_2_1_5d: 'বয়সের সঙ্গে অবস্থানের সম্পর্ক নেই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.১',
        pageNumber: 34,
      },
      proTipShortcut: 'অবস্থান = দূরত্ব + দিক।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_1_cq_1',
    topicId: 'top_ssc_physics_ch2_1',
    type: 'CQ_CREATIVE',
    stem: 'সোনার বাংলা এক্সপ্রেস সোজা রেলপথে 72 km/h সুষম বেগে চলছে। কামরায় তানভীর ও ফাহিম মুখোমুখি বসে দাবা খেলছে, টেবিলে একটি পানির বোতল রাখা। প্ল্যাটফর্মে দাঁড়িয়ে স্টেশনমাস্টার শাকিল সাহেব ট্রেনটি দেখছেন। রেলপথের সমান্তরাল সড়কে একটি গাড়ি একই দিকে 54 km/h বেগে এবং একটি বাস বিপরীত দিকে 90 km/h বেগে চলছে।',
    options: null,
    explanation: {
      directAnswer: 'বোতলটি তানভীরের সাপেক্ষে স্থির, শাকিল সাহেবের সাপেক্ষে 72 km/h বেগে গতিশীল। গাড়ির চালক ট্রেনকে 18 km/h বেগে এগিয়ে যেতে এবং বাসের যাত্রী 162 km/h বেগে পার হতে দেখবে; সব পর্যবেক্ষণই নিজের সাপেক্ষে ঠিক।',
      coreConcept: 'স্থিতি ও গতি প্রসঙ্গ বিন্দুর ওপর নির্ভর করে। একই দিকে চললে পরস্পরের সাপেক্ষে বেগ বিয়োগ হয়, বিপরীত দিকে চললে যোগ হয়।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.১',
        pageNumber: 35,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'যে বিন্দুর সাপেক্ষে অবস্থান মাপা হয়, এ কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'পৃথিবী, সূর্য ও ছায়াপথের গতি বললে ১; তাই পরম স্থির প্রসঙ্গ বিন্দু নেই তা বললে আরও ১।' },
      ga: { mark: 3, criteria: 'তানভীরের সাপেক্ষে স্থির কারণসহ ১; শাকিল সাহেবের সাপেক্ষে গতিশীল কারণসহ ১; বেগ 72 km/h ও দিক ১।' },
      gha: { mark: 4, criteria: 'গাড়ির সাপেক্ষে 18 km/h ১; বাসের সাপেক্ষে 162 km/h ১; একই ট্রেনের আলাদা বেগের কারণ ১; গতি আপেক্ষিক এই সিদ্ধান্ত ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_1_cq_2',
    topicId: 'top_ssc_physics_ch2_1',
    type: 'CQ_CREATIVE',
    stem: `একটি সোজা মহাসড়কে তিনটি যান চলছে।
- ট্রাক P: উত্তর দিকে 40 km/h
- মোটরসাইকেল Q: উত্তর দিকে 60 km/h
- অ্যাম্বুলেন্স R: দক্ষিণ দিকে 80 km/h
রাস্তার পাশের পুলিশ বক্স থেকে একজন কর্মকর্তা দেখলেন, এই মুহূর্তে P বক্সের 1 km উত্তরে এবং Q বক্সের ঠিক সামনে।`,
    options: null,
    explanation: {
      directAnswer: 'P-এর সাপেক্ষে Q-এর বেগ 20 km/h উত্তর দিকে, তাই 3 মিনিটে Q ট্রাকটিকে ধরবে, পুলিশ বক্স থেকে 3 km উত্তরে। Q ও R-এর পরস্পরের সাপেক্ষে বেগ 140 km/h, যা মুখোমুখি চলার ঝুঁকি বাড়ায়।',
      coreConcept: 'অবস্থান জানাতে দূরত্ব ও দিক দুটিই লাগে; সময়ের সঙ্গে প্রসঙ্গ বিন্দুর সাপেক্ষে অবস্থান বদলালে বস্তু গতিশীল।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.১',
        pageNumber: 34,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'সময়ের সঙ্গে প্রসঙ্গ বিন্দুর সাপেক্ষে অবস্থানের পরিবর্তন লিখলে ১।' },
      kha: { mark: 2, criteria: 'শুধু দূরত্ব বললে অনেক বিন্দু হতে পারে তা বললে ১; দিকসহ উদাহরণে আরও ১।' },
      ga: { mark: 3, criteria: 'দুটি বেগের পার্থক্য 20 km/h পেলে ১; সময় 0.05 h বা 3 min পেলে ১; বক্স থেকে 3 km উত্তরে পেলে ১।' },
      gha: { mark: 4, criteria: 'বিপরীত দিকের বেগ যোগ করা হবে তা বললে ১; 140 km/h পেলে ১; পুলিশের সাপেক্ষে মান বা দূরত্ব কমার হিসাবে তুলনায় ১; নিরাপত্তার সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 2.2 বিভিন্ন প্রকার গতি [top_ssc_physics_ch2_2]
  {
    id: 'q_ch2_2_mcq_1',
    topicId: 'top_ssc_physics_ch2_2',
    type: 'MCQ',
    stem: 'একটি গাড়ি সোজা রাস্তায় কোনো বাঁক না নিয়ে চলছে। গাড়িটির গতি কোন ধরনের?',
    options: [
      { id: 'opt_2_2_1a', text: 'সরলরৈখিক গতি', isCorrect: true },
      { id: 'opt_2_2_1b', text: 'ঘূর্ণন গতি', isCorrect: false },
      { id: 'opt_2_2_1c', text: 'পর্যায়বৃত্ত গতি', isCorrect: false },
      { id: 'opt_2_2_1d', text: 'সরল স্পন্দন গতি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সরলরৈখিক গতি।',
      coreConcept: 'বস্তু সরলরেখা বরাবর চললে তার গতি সরলরৈখিক গতি (Linear Motion)।',
      stepDerivation: `১. পথটি সোজা, দিক বদলাচ্ছে না।
২. একই পথে বারবার ফিরেও আসছে না।
৩. তাই এটি সরলরৈখিক গতি।`,
      distractorAnalysis: {
        opt_2_2_1b: 'এতে বস্তু একটি বিন্দুকে ঘিরে সমান দূরত্বে ঘোরে।',
        opt_2_2_1c: 'এতে নির্দিষ্ট সময় পরপর একই গতি আবার ঘটে।',
        opt_2_2_1d: 'এতে বস্তু সাম্যবিন্দুর দুপাশে দোলে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.২',
        pageNumber: 36,
      },
      proTipShortcut: 'পথ দেখো: সোজা হলে সরলরৈখিক।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_2_mcq_2',
    topicId: 'top_ssc_physics_ch2_2',
    type: 'MCQ',
    stem: 'সুতায় ঝোলানো একটি ছোট পাথর সামান্য টেনে ছেড়ে দিলে সেটি দুলতে থাকে। এই গতির নাম কী?',
    options: [
      { id: 'opt_2_2_2a', text: 'সরল স্পন্দন গতি', isCorrect: true },
      { id: 'opt_2_2_2b', text: 'সরলরৈখিক গতি', isCorrect: false },
      { id: 'opt_2_2_2c', text: 'ঘূর্ণন গতি', isCorrect: false },
      { id: 'opt_2_2_2d', text: 'কেবল চলন গতি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সরল স্পন্দন গতি।',
      coreConcept: 'সাম্যবিন্দুর দুপাশে নির্দিষ্ট সময় পরপর যাওয়া-আসার বিশেষ গতিকে সরল স্পন্দন গতি (Simple Harmonic Motion) বলে।',
      stepDerivation: `১. পাথরটি মাঝের সাম্যবিন্দুর একবার এক পাশে, একবার অন্য পাশে যায়।
২. দুই প্রান্তে মুহূর্তের জন্য থামে, মাঝখানে বেগ সবচেয়ে বেশি।
৩. দোলনা, পেন্ডুলাম ও স্প্রিংয়ের গতি একই রকম।`,
      distractorAnalysis: {
        opt_2_2_2b: 'পাথর একদিকে সোজা চলে যাচ্ছে না, ফিরে আসছে।',
        opt_2_2_2c: 'পাথর পূর্ণ বৃত্তে ঘোরে না।',
        opt_2_2_2d: 'কেবল চলন বললে বারবার ফিরে আসার বিষয়টি বোঝা যায় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.২',
        pageNumber: 37,
      },
      proTipShortcut: 'দুপাশে দোলা = স্পন্দন।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_2_mcq_3',
    topicId: 'top_ssc_physics_ch2_2',
    type: 'MCQ',
    stem: 'কোন গতিটি পর্যায়বৃত্ত, কিন্তু সরল স্পন্দন গতি নয়?',
    options: [
      { id: 'opt_2_2_3a', text: 'ঘড়ির কাঁটার গতি', isCorrect: true },
      { id: 'opt_2_2_3b', text: 'পেন্ডুলামের গতি', isCorrect: false },
      { id: 'opt_2_2_3c', text: 'দোলনার গতি', isCorrect: false },
      { id: 'opt_2_2_3d', text: 'স্প্রিংয়ে ঝোলানো ভরের গতি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ঘড়ির কাঁটার গতি।',
      coreConcept: 'সব সরল স্পন্দন গতিই পর্যায়বৃত্ত, কিন্তু সব পর্যায়বৃত্ত গতি স্পন্দন নয়।',
      stepDerivation: `১. ঘড়ির কাঁটা নির্দিষ্ট সময় পরপর একই জায়গায় আসে, তাই পর্যায়বৃত্ত।
২. কিন্তু একই দিকে ঘুরতেই থাকে, সাম্যবিন্দুর দুপাশে দোলে না।
৩. তাই এটি স্পন্দন নয়।`,
      distractorAnalysis: {
        opt_2_2_3b: 'পেন্ডুলাম সাম্যবিন্দুর দুপাশে দোলে, তাই স্পন্দন।',
        opt_2_2_3c: 'দোলনাও দুপাশে দোলে, তাই স্পন্দন।',
        opt_2_2_3d: 'ভরটি ওপর-নিচে দোলে, তাই স্পন্দন।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.২',
        pageNumber: 37,
      },
      proTipShortcut: 'ঘুরলে শুধু পর্যায়বৃত্ত, দুললে স্পন্দনও।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_2_mcq_4',
    topicId: 'top_ssc_physics_ch2_2',
    type: 'MCQ',
    stem: 'একটি বস্তুর সব কণা একই সময়ে একই দিকে সমান দূরত্ব গেলে সেই গতিকে কী বলে?',
    options: [
      { id: 'opt_2_2_4a', text: 'চলন গতি', isCorrect: true },
      { id: 'opt_2_2_4b', text: 'ঘূর্ণন গতি', isCorrect: false },
      { id: 'opt_2_2_4c', text: 'সরল স্পন্দন গতি', isCorrect: false },
      { id: 'opt_2_2_4d', text: 'পর্যায়বৃত্ত গতি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: চলন গতি।',
      coreConcept: 'চলন গতিতে বস্তু না ঘুরে জায়গা বদলায়, তাই প্রতিটি কণার সরণ একই।',
      stepDerivation: `১. মেঝেতে একটি বই না ঘুরিয়ে ঠেলে সরাও।
২. বইয়ের প্রতিটি কোণ একই দিকে সমান দূরত্ব যায়।
৩. এটিই চলন গতি (Translational Motion)।`,
      distractorAnalysis: {
        opt_2_2_4b: 'ঘূর্ণনে অক্ষের কাছের কণা কম পথ, দূরের কণা বেশি পথ যায়।',
        opt_2_2_4c: 'স্পন্দনে সাম্যবিন্দুর দুপাশে যাওয়া-আসা থাকতে হয়।',
        opt_2_2_4d: 'এতে সময় পরপর পুনরাবৃত্তি থাকতে হয়; সব কণার সমান দূরত্ব শর্ত নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.২',
        pageNumber: 36,
      },
      proTipShortcut: 'না ঘুরে সরে যাওয়া = চলন।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_2_mcq_5',
    topicId: 'top_ssc_physics_ch2_2',
    type: 'MCQ',
    stem: 'হ্যালির ধূমকেতু প্রায় 76 বছর পরপর সূর্যের কাছে ফিরে আসে। এর গতি কোন ধরনের?',
    options: [
      { id: 'opt_2_2_5a', text: 'পর্যায়বৃত্ত গতি', isCorrect: true },
      { id: 'opt_2_2_5b', text: 'সরলরৈখিক গতি', isCorrect: false },
      { id: 'opt_2_2_5c', text: 'সরল স্পন্দন গতি', isCorrect: false },
      { id: 'opt_2_2_5d', text: 'অনিয়মিত গতি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পর্যায়বৃত্ত গতি।',
      coreConcept: 'নির্দিষ্ট সময় পরপর একই পথে একই দিক থেকে ফিরে এলে গতিটি পর্যায়বৃত্ত।',
      stepDerivation: `১. ধূমকেতুটি উপবৃত্তাকার পথে ঘোরে।
২. একবার ঘুরে আসার সময়, অর্থাৎ পর্যায়কাল, প্রায় 76 বছর।
৩. পথ বৃত্ত না হয়ে উপবৃত্ত হলেও গতি পর্যায়বৃত্ত হতে পারে।`,
      distractorAnalysis: {
        opt_2_2_5b: 'পথটি বাঁকা, সোজা নয়।',
        opt_2_2_5c: 'এটি সাম্যবিন্দুর দুপাশে দোলে না।',
        opt_2_2_5d: 'ফিরে আসার সময় নির্দিষ্ট, তাই অনিয়মিত নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.২',
        pageNumber: 37,
      },
      proTipShortcut: '“প্রতি … পরপর” দেখলে পর্যায়বৃত্ত।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_2_cq_1',
    topicId: 'top_ssc_physics_ch2_2',
    type: 'CQ_CREATIVE',
    stem: `বিজ্ঞান মেলায় তিনটি প্রদর্শনী আছে।
- প্রদর্শনী ১: একটি সিলিং পাখা প্রতি মিনিটে 360 বার ঘুরছে।
- প্রদর্শনী ২: স্প্রিংয়ে ঝোলানো একটি ভর টেনে ছেড়ে দেওয়ায় প্রতি সেকেন্ডে 4 বার ওঠানামা করছে।
- প্রদর্শনী ৩: একটি বাক্স না ঘুরে সোজা মেঝের ওপর দিয়ে সরে যাচ্ছে।`,
    options: null,
    explanation: {
      directAnswer: 'পাখার পর্যায়কাল 0.167 s, স্প্রিংয়ের 0.25 s। পাখার গতি ঘূর্ণন ও পর্যায়বৃত্ত, স্প্রিংয়ের গতি সরল স্পন্দন ও পর্যায়বৃত্ত, বাক্সের গতি চলন কিন্তু পর্যায়বৃত্ত নয়।',
      coreConcept: 'গতির ধরন ঠিক হয় বস্তু কোন পথে চলে, পুনরাবৃত্তি আছে কি না এবং সাম্যবিন্দুর দুপাশে দোলে কি না দেখে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.২',
        pageNumber: 36,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'একবার পূর্ণ গতি সম্পন্ন করার সময় লিখলে ১।' },
      kha: { mark: 2, criteria: 'সব কণার একই দিকে সমান সরণ বললে ১; বাক্সের উদাহরণে প্রয়োগ করলে আরও ১।' },
      ga: { mark: 3, criteria: 'পাখার পর্যায়কাল ≈ 0.167 s ১; স্প্রিংয়ের পর্যায়কাল 0.25 s ১; তুলনায় 1.5 গুণ বা পাখা দ্রুত তা বললে ১।' },
      gha: { mark: 4, criteria: 'পাখার গতির ধরন কারণসহ ১; স্প্রিংয়ের গতির ধরন কারণসহ ১; বাক্সের গতির ধরন কারণসহ ১; কোন দুটি পর্যায়বৃত্ত তার সিদ্ধান্ত ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_2_cq_2',
    topicId: 'top_ssc_physics_ch2_2',
    type: 'CQ_CREATIVE',
    stem: `শহরের চৌরাস্তায় দাঁড়িয়ে একজন সার্জেন্ট দেখলেন:
- একটি গাড়ি সোজা দক্ষিণ দিকে 60 km/h দ্রুতিতে যাচ্ছে।
- একটি গাড়ি গোলচত্বর ঘিরে 30 km/h দ্রুতিতে ঘুরছে।
- পাশের পার্কে একটি শিশু নাগরদোলায় ঘুরছে, আরেকটি শিশু দোলনায় সামনে-পেছনে দুলছে।`,
    options: null,
    explanation: {
      directAnswer: 'প্রথম গাড়ির গতি সরলরৈখিক ও তার বেগ সুষম; গোলচত্বরের গাড়ির গতি ঘূর্ণন, দ্রুতি সুষম হলেও বেগ সুষম নয়। নাগরদোলা ও দোলনা দুটিই পর্যায়বৃত্ত, কিন্তু কেবল দোলনা স্পন্দন।',
      coreConcept: 'পথের আকার ও পুনরাবৃত্তি দেখে গতি চেনা যায়; বৃত্তাকার পথে দ্রুতি এক থাকলেও দিক বদলায়।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.২',
        pageNumber: 36,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'সরলরেখা বরাবর গতির কথা লিখলে ১।' },
      kha: { mark: 2, criteria: 'বেগের মান ও দিক দুটিই আছে তা বললে ১; বৃত্তাকার পথে দিক বদলায় বলে বেগ বদলায় তা বললে আরও ১।' },
      ga: { mark: 3, criteria: 'প্রথম গাড়ির গতির ধরন ও কারণ ১; দ্বিতীয় গাড়ির গতির ধরন ও কারণ ১; পাঁচ মিনিট বা এক পাকের দূরত্ব-সরণের তুলনায় ১।' },
      gha: { mark: 4, criteria: 'নাগরদোলা ঘূর্ণন ও পর্যায়বৃত্ত ১; দোলনা স্পন্দন ও পর্যায়বৃত্ত ১; প্রান্তে থামা ও সাম্যবিন্দুর পার্থক্য ১; সিদ্ধান্ত ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 2.3 স্কেলার ও ভেক্টর রাশি [top_ssc_physics_ch2_3]
  {
    id: 'q_ch2_3_mcq_1',
    topicId: 'top_ssc_physics_ch2_3',
    type: 'MCQ',
    stem: 'নিচের কোনটি ভেক্টর রাশি?',
    options: [
      { id: 'opt_2_3_1a', text: 'বেগ', isCorrect: true },
      { id: 'opt_2_3_1b', text: 'তাপমাত্রা', isCorrect: false },
      { id: 'opt_2_3_1c', text: 'সময়', isCorrect: false },
      { id: 'opt_2_3_1d', text: 'ভর', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বেগ।',
      coreConcept: 'যে রাশি প্রকাশ করতে মান ও দিক দুটিই লাগে সেটি ভেক্টর রাশি।',
      stepDerivation: `১. “গাড়িটির বেগ উত্তর দিকে 10 m/s” কথাটিতে মান ও দিক দুটিই আছে।
২. তাপমাত্রা, সময় ও ভরের কোনো দিক নেই; শুধু মান দিলেই চলে।`,
      distractorAnalysis: {
        opt_2_3_1b: 'তাপমাত্রা 30 °C বললেই সম্পূর্ণ, দিক লাগে না।',
        opt_2_3_1c: 'সময় 5 s বললেই সম্পূর্ণ, দিক লাগে না।',
        opt_2_3_1d: 'ভর 2 kg বললেই সম্পূর্ণ, দিক লাগে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৩',
        pageNumber: 38,
      },
      proTipShortcut: '“কোন দিকে?” প্রশ্নটি মানালে ভেক্টর।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_3_mcq_2',
    topicId: 'top_ssc_physics_ch2_3',
    type: 'MCQ',
    stem: 'A ও B দুটি ভেক্টর সমান হওয়ার শর্ত কোনটি?',
    options: [
      { id: 'opt_2_3_2a', text: 'মান সমান এবং দিক একই', isCorrect: true },
      { id: 'opt_2_3_2b', text: 'শুধু মান সমান', isCorrect: false },
      { id: 'opt_2_3_2c', text: 'শুধু দিক একই', isCorrect: false },
      { id: 'opt_2_3_2d', text: 'একই বিন্দু থেকে শুরু হওয়া', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: মান সমান এবং দিক একই।',
      coreConcept: 'ভেক্টর মান ও দিক দিয়ে ঠিক হয়, কোথায় আঁকা হয়েছে তা দিয়ে নয়।',
      stepDerivation: `১. মান সমান কিন্তু দিক আলাদা হলে ভেক্টর দুটি আলাদা।
২. দিক এক কিন্তু মান আলাদা হলেও আলাদা।
৩. মান ও দিক দুটিই মিললে ভেক্টর দুটি সমান, আলাদা জায়গায় আঁকা হলেও।`,
      distractorAnalysis: {
        opt_2_3_2b: 'দিক আলাদা হলে সমান মান যথেষ্ট নয়।',
        opt_2_3_2c: 'মান আলাদা হলে একই দিক যথেষ্ট নয়।',
        opt_2_3_2d: 'শুরুর বিন্দু এক হওয়া দরকার নেই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৩',
        pageNumber: 38,
      },
      proTipShortcut: 'তীরের দৈর্ঘ্য ও দিক, দুটিই মেলাও।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_3_mcq_3',
    topicId: 'top_ssc_physics_ch2_3',
    type: 'MCQ',
    stem: 'A থেকে B বিন্দুতে সরণ 3 km পূর্ব দিকে। তাহলে B থেকে A বিন্দুতে সরণ কত?',
    options: [
      { id: 'opt_2_3_3a', text: '3 km পশ্চিম দিকে', isCorrect: true },
      { id: 'opt_2_3_3b', text: '3 km পূর্ব দিকে', isCorrect: false },
      { id: 'opt_2_3_3c', text: '0 km', isCorrect: false },
      { id: 'opt_2_3_3d', text: '6 km পশ্চিম দিকে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 3 km পশ্চিম দিকে।',
      coreConcept: 'সরণ ভেক্টর, তাই উল্টো দিকে গেলে মান একই থাকে, চিহ্ন বা দিক উল্টে যায়।',
      stepDerivation: `১. A ও B-এর মাঝের দূরত্ব একই, 3 km।
২. যাওয়ার দিক এখন উল্টো, অর্থাৎ পশ্চিম।
৩. তাই BA সরণ = −(AB সরণ)।`,
      distractorAnalysis: {
        opt_2_3_3b: 'মান ঠিক, কিন্তু দিক উল্টো হওয়ার কথা।',
        opt_2_3_3c: 'A থেকে B গিয়ে আবার A-তে ফিরলে মোট সরণ শূন্য হতো; এখানে শুধু ফেরার অংশ চাওয়া হয়েছে।',
        opt_2_3_3d: 'মান দ্বিগুণ হওয়ার কারণ নেই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৩',
        pageNumber: 39,
      },
      proTipShortcut: 'ঋণ চিহ্ন মানে উল্টো দিক।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_3_mcq_4',
    topicId: 'top_ssc_physics_ch2_3',
    type: 'MCQ',
    stem: 'একটি গাড়ির গতির বর্ণনা “ঘণ্টায় 50 km”। এই তথ্যটি সম্পর্কে কোনটি ঠিক?',
    options: [
      { id: 'opt_2_3_4a', text: 'এটি দ্রুতি, কারণ দিকের উল্লেখ নেই', isCorrect: true },
      { id: 'opt_2_3_4b', text: 'এটি বেগ, কারণ মানের উল্লেখ আছে', isCorrect: false },
      { id: 'opt_2_3_4c', text: 'এটি সরণ, কারণ km এককটি আছে', isCorrect: false },
      { id: 'opt_2_3_4d', text: 'এটি ত্বরণ, কারণ সময়ের উল্লেখ আছে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: এটি দ্রুতি, কারণ দিকের উল্লেখ নেই।',
      coreConcept: 'দ্রুতি স্কেলার, তাই শুধু মান দিলেই চলে। বেগ বলতে গেলে দিকও বলতে হয়।',
      stepDerivation: `১. 50 km/h একটি মান।
২. কোন দিকে চলছে তা বলা নেই।
৩. তাই তথ্যটি দ্রুতি; “উত্তর দিকে 50 km/h” বললে বেগ হতো।`,
      distractorAnalysis: {
        opt_2_3_4b: 'বেগের জন্য মানের সঙ্গে দিকও চাই।',
        opt_2_3_4c: 'সরণের একক km, km/h নয়।',
        opt_2_3_4d: 'ত্বরণে বেগের পরিবর্তনের হার বলতে হয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৩',
        pageNumber: 38,
      },
      proTipShortcut: 'দ্রুতি + দিক = বেগ।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_3_mcq_5',
    topicId: 'top_ssc_physics_ch2_3',
    type: 'MCQ',
    stem: 'কোন জোড়ার দুটি রাশিই স্কেলার?',
    options: [
      { id: 'opt_2_3_5a', text: 'দূরত্ব ও দ্রুতি', isCorrect: true },
      { id: 'opt_2_3_5b', text: 'সরণ ও বেগ', isCorrect: false },
      { id: 'opt_2_3_5c', text: 'অবস্থান ও সময়', isCorrect: false },
      { id: 'opt_2_3_5d', text: 'ভর ও বল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: দূরত্ব ও দ্রুতি।',
      coreConcept: 'দূরত্ব ও দ্রুতি বলতে শুধু মান লাগে, তাই দুটিই স্কেলার।',
      stepDerivation: `১. দূরত্ব: কত পথ, দিক লাগে না।
২. দ্রুতি: প্রতি সেকেন্ডে কত পথ, দিক লাগে না।
৩. অন্য জোড়াগুলোয় অন্তত একটি ভেক্টর আছে।`,
      distractorAnalysis: {
        opt_2_3_5b: 'সরণ ও বেগ দুটিই ভেক্টর।',
        opt_2_3_5c: 'সময় স্কেলার, কিন্তু অবস্থান ভেক্টর।',
        opt_2_3_5d: 'ভর স্কেলার, কিন্তু বল ভেক্টর।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৩',
        pageNumber: 38,
      },
      proTipShortcut: 'জোড়ায় একটিও ভেক্টর থাকলে সেটি বাদ।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_3_cq_1',
    topicId: 'top_ssc_physics_ch2_3',
    type: 'CQ_CREATIVE',
    stem: 'একজন ক্রীড়াবিদ সমতল মাঠে A বিন্দু থেকে সোজা উত্তরে 30 m গিয়ে B বিন্দুতে পৌঁছালেন, তারপর সোজা পূর্বে 40 m গিয়ে C বিন্দুতে পৌঁছালেন। মোট সময় লাগল 25 s। শফিক বলল, “তাঁর গড় দ্রুতি ও গড় বেগের মান আলাদা হবে, কারণ একটি স্কেলার, অন্যটি ভেক্টর।”',
    options: null,
    explanation: {
      directAnswer: 'মোট দূরত্ব 70 m এবং সরণের মান 50 m। গড় দ্রুতি 2.8 m/s, গড় বেগের মান 2.0 m/s; পথে দিক বদলেছে বলেই মান দুটি আলাদা, তাই শফিকের কথা ঠিক।',
      coreConcept: 'দূরত্ব ও দ্রুতি স্কেলার, এগুলো সাধারণ যোগে পাওয়া যায়; সরণ ও বেগ ভেক্টর, এখানে দিকও হিসাবে আসে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৩',
        pageNumber: 38,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'মান ও দিক দুটিই লাগে এমন রাশি লিখলে ১।' },
      kha: { mark: 2, criteria: 'তাপমাত্রা প্রকাশে শুধু মান লাগে তা বললে ১; দিকের প্রশ্ন অর্থহীন তা উদাহরণসহ বললে আরও ১।' },
      ga: { mark: 3, criteria: 'দূরত্ব 70 m পেলে ১; সমকোণী ত্রিভুজ ধরে সূত্র বসালে ১; সরণ 50 m পেলে ১।' },
      gha: { mark: 4, criteria: 'গড় দ্রুতি 2.8 m/s পেলে ১; গড় বেগ 2.0 m/s পেলে ১; পার্থক্যের কারণ দিক বদল তা বললে ১; শফিকের কথার সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_3_cq_2',
    topicId: 'top_ssc_physics_ch2_3',
    type: 'CQ_CREATIVE',
    stem: `মাঠের কাজে একটি দল পাঁচটি তথ্য লিখল।
১. তাপমাত্রা 32 °C
২. বাক্সের ভর 5 kg
৩. বাক্সটি পূর্ব দিকে 12 m সরানো হলো
৪. তারপর একই রেখায় পশ্চিম দিকে 5 m ফেরানো হলো
৫. মোট সময় 17 s
মাহি হিসাব করল, “12 + 5 = 17, তাই বাক্সের দূরত্বও 17 m, সরণও 17 m।”`,
    options: null,
    explanation: {
      directAnswer: 'তাপমাত্রা, ভর ও সময় স্কেলার; পূর্বে 12 m ও পশ্চিমে 5 m সরণ ভেক্টর। দূরত্ব 17 m ঠিক, কিন্তু সরণ 12 − 5 = 7 m পূর্ব দিকে, তাই মাহির হিসাব অর্ধেক ঠিক।',
      coreConcept: 'স্কেলার রাশি সাধারণ নিয়মে যোগ হয়; ভেক্টর রাশি যোগ করতে দিক দেখতে হয়, উল্টো দিকের সরণ ঋণাত্মক।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৩',
        pageNumber: 38,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'শুধু মান দিয়ে প্রকাশ করা যায় এমন রাশি লিখলে ১।' },
      kha: { mark: 2, criteria: 'তীরের দৈর্ঘ্য মান বোঝায় ১; তীরের মাথা দিক বোঝায় ১।' },
      ga: { mark: 3, criteria: 'তাপমাত্রা, ভর ও সময় স্কেলার ঠিক চিনলে ১; তথ্য ৩ ও ৪ ভেক্টর চিনলে ১; কারণ হিসেবে দিকের উল্লেখ দেখালে ১।' },
      gha: { mark: 4, criteria: 'দূরত্ব 17 m যাচাই ১; পশ্চিম দিককে ঋণাত্মক ধরা ১; সরণ 7 m পূর্ব দিকে ১; মাহির ভুলের কারণ ও সিদ্ধান্ত ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 2.4 দূরত্ব ও সরণ [top_ssc_physics_ch2_4]
  {
    id: 'q_ch2_4_mcq_1',
    topicId: 'top_ssc_physics_ch2_4',
    type: 'MCQ',
    stem: '7 m ব্যাসার্ধের বৃত্তাকার পথে একজন ঠিক অর্ধেক পথ ঘুরলেন। তাঁর দূরত্ব ও সরণের মান যথাক্রমে কত? (π = 22/7)',
    options: [
      { id: 'opt_2_4_1a', text: '22 m ও 14 m', isCorrect: true },
      { id: 'opt_2_4_1b', text: '14 m ও 22 m', isCorrect: false },
      { id: 'opt_2_4_1c', text: '44 m ও 0 m', isCorrect: false },
      { id: 'opt_2_4_1d', text: '22 m ও 7 m', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 22 m ও 14 m।',
      coreConcept: 'দূরত্ব হলো চলা পথের দৈর্ঘ্য, সরণ হলো শুরু থেকে শেষ পর্যন্ত সোজা রেখা।',
      stepDerivation: `১. দূরত্ব = πr = (22/7) × 7 = 22 m।
২. শেষ বিন্দু ঠিক বিপরীত পাশে, তাই সরণ = ব্যাস = 2 × 7 = 14 m।`,
      distractorAnalysis: {
        opt_2_4_1b: 'দূরত্ব ও সরণ উল্টে গেছে; সরণ দূরত্বের চেয়ে বড় হতে পারে না।',
        opt_2_4_1c: 'এটি পুরো এক পাক ঘোরার মান।',
        opt_2_4_1d: 'সরণ ব্যাসের সমান, ব্যাসার্ধের নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৪',
        pageNumber: 39,
      },
      proTipShortcut: 'অর্ধবৃত্ত: πr ও 2r।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_4_mcq_2',
    topicId: 'top_ssc_physics_ch2_4',
    type: 'MCQ',
    stem: 'একজন দৌড়বিদ R ব্যাসার্ধের বৃত্তাকার মাঠে পুরো এক পাক ঘুরে শুরুর জায়গায় ফিরলেন। তাঁর সরণ কত?',
    options: [
      { id: 'opt_2_4_2a', text: '0', isCorrect: true },
      { id: 'opt_2_4_2b', text: '2πR', isCorrect: false },
      { id: 'opt_2_4_2c', text: '2R', isCorrect: false },
      { id: 'opt_2_4_2d', text: 'πR', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0।',
      coreConcept: 'সরণ শুধু শুরু ও শেষের অবস্থানের ওপর নির্ভর করে।',
      stepDerivation: `১. শুরু ও শেষ একই বিন্দু।
২. অবস্থানের পরিবর্তন নেই, তাই সরণ শূন্য।
৩. দূরত্ব কিন্তু শূন্য নয়, 2πR।`,
      distractorAnalysis: {
        opt_2_4_2b: 'এটি চলা পথের দৈর্ঘ্য, অর্থাৎ দূরত্ব।',
        opt_2_4_2c: 'এটি অর্ধেক পাকের সরণ।',
        opt_2_4_2d: 'এটি অর্ধেক পাকের দূরত্ব।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৪',
        pageNumber: 40,
      },
      proTipShortcut: 'ঘরে ফিরলে সরণ শূন্য।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_4_mcq_3',
    topicId: 'top_ssc_physics_ch2_4',
    type: 'MCQ',
    stem: 'দূরত্ব d এবং সরণের মান s হলে কোন সম্পর্কটি সব সময় ঠিক?',
    options: [
      { id: 'opt_2_4_3a', text: 'd ≥ s', isCorrect: true },
      { id: 'opt_2_4_3b', text: 'd < s', isCorrect: false },
      { id: 'opt_2_4_3c', text: 'd = s', isCorrect: false },
      { id: 'opt_2_4_3d', text: 'd ≤ s', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: d ≥ s।',
      coreConcept: 'দুই বিন্দুর মাঝে সবচেয়ে ছোট পথ সরলরেখা, আর সেটিই সরণের মান।',
      stepDerivation: `১. সোজা পথে একই দিকে গেলে d = s।
২. পথ বাঁকা হলে বা ফিরে এলে d > s।
৩. তাই সব ক্ষেত্রে d ≥ s।`,
      distractorAnalysis: {
        opt_2_4_3b: 'সরলরেখার চেয়ে ছোট পথ হয় না।',
        opt_2_4_3c: 'শুধু সোজা একমুখী পথে এটি ঠিক, সব সময় নয়।',
        opt_2_4_3d: 'বাঁকা পথে দূরত্ব বেশি হয়, তাই এটি ভুল।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৪',
        pageNumber: 39,
      },
      proTipShortcut: 'পথ কখনো সোজা রেখার চেয়ে ছোট নয়।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_4_mcq_4',
    topicId: 'top_ssc_physics_ch2_4',
    type: 'MCQ',
    stem: 'একটি গাড়ি পূর্ব দিকে 12 km গিয়ে উত্তর দিকে 5 km গেল। গাড়িটির সরণের মান কত?',
    options: [
      { id: 'opt_2_4_4a', text: '13 km', isCorrect: true },
      { id: 'opt_2_4_4b', text: '17 km', isCorrect: false },
      { id: 'opt_2_4_4c', text: '7 km', isCorrect: false },
      { id: 'opt_2_4_4d', text: '60 km', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 13 km।',
      coreConcept: 'পূর্ব ও উত্তর দিক পরস্পর লম্ব, তাই সরণ সমকোণী ত্রিভুজের অতিভুজ।',
      stepDerivation: `১. অতিভুজ = √(12² + 5²) = √(144 + 25)।
২. = √169 = 13 km।`,
      distractorAnalysis: {
        opt_2_4_4b: 'এটি মোট দূরত্ব, 12 + 5।',
        opt_2_4_4c: 'উল্টো দিকে ফিরে গেলে 12 − 5 হতো।',
        opt_2_4_4d: 'দৈর্ঘ্য দুটি গুণ করা হয়েছে, যার একক km² হয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৪',
        pageNumber: 39,
      },
      proTipShortcut: '5, 12, 13 একটি সমকোণী ত্রিভুজ।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_4_mcq_5',
    topicId: 'top_ssc_physics_ch2_4',
    type: 'MCQ',
    stem: 'কখন দূরত্ব ও সরণের মান সমান হয়?',
    options: [
      { id: 'opt_2_4_5a', text: 'সরলপথে একই দিকে চললে', isCorrect: true },
      { id: 'opt_2_4_5b', text: 'বৃত্তাকার পথে সমান দ্রুতিতে ঘুরলে', isCorrect: false },
      { id: 'opt_2_4_5c', text: 'সরলপথে গিয়ে ফিরে এলে', isCorrect: false },
      { id: 'opt_2_4_5d', text: 'যেকোনো পথে ধীরে চললে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সরলপথে একই দিকে চললে।',
      coreConcept: 'পথটি নিজেই সরলরেখা হলে এবং দিক না বদলালে চলা পথ ও সোজা দূরত্ব একই হয়।',
      stepDerivation: `১. সোজা পথে একমুখী গতিতে পথের দৈর্ঘ্য = শুরু-শেষের সোজা দূরত্ব।
২. দিক বদলালেই পথ বড় হয়ে যায়।`,
      distractorAnalysis: {
        opt_2_4_5b: 'বৃত্তাকার পথে দিক সব সময় বদলায়।',
        opt_2_4_5c: 'ফিরে এলে দূরত্ব বাড়ে কিন্তু সরণ কমে।',
        opt_2_4_5d: 'ধীরে বা জোরে চলার সঙ্গে এর সম্পর্ক নেই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৪',
        pageNumber: 39,
      },
      proTipShortcut: 'সোজা + একমুখী = সমান।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_4_cq_1',
    topicId: 'top_ssc_physics_ch2_4',
    type: 'CQ_CREATIVE',
    stem: `পার্কে 14 m ব্যাসার্ধের একটি গোল পুকুর আছে। সাজিদ ও আবির পাড়ের একই বিন্দু P থেকে একসঙ্গে যাত্রা শুরু করল।
- সাজিদ পাড় ধরে পরিধির চার ভাগের তিন ভাগ ঘুরে Q বিন্দুতে পৌঁছাল, সময় লাগল 33 s।
- আবির পুকুরের ওপরের সোজা সাঁকো দিয়ে কেন্দ্র হয়ে ঠিক বিপরীত পাড়ে গেল, সময় লাগল 14 s।
(π = 22/7)`,
    options: null,
    explanation: {
      directAnswer: 'সাজিদের দূরত্ব 66 m, সরণ প্রায় 19.8 m, গড় দ্রুতি 2 m/s ও গড় বেগ প্রায় 0.6 m/s। আবিরের দূরত্ব ও সরণ দুটিই 28 m এবং দ্রুতি ও বেগের মান দুটিই 2 m/s।',
      coreConcept: 'দূরত্ব চলা পথের দৈর্ঘ্য; সরণ শুরু থেকে শেষ বিন্দু পর্যন্ত সরলরেখা, যা দূরত্বের সমান বা তার চেয়ে ছোট।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৪',
        pageNumber: 39,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'শুরু থেকে শেষ অবস্থান পর্যন্ত নির্দিষ্ট দিকে সরলরৈখিক দূরত্ব লিখলে ১।' },
      kha: { mark: 2, criteria: 'শুরু ও শেষ একই বিন্দু হলে অবস্থান বদলায় না তা বললে ১; দূরত্ব কিন্তু শূন্য নয় তা উদাহরণসহ বললে আরও ১।' },
      ga: { mark: 3, criteria: 'পরিধি 88 m পেলে ১; তার 3/4 নেওয়া ১; 66 m পেলে ১।' },
      gha: { mark: 4, criteria: 'সাজিদের সরণ ≈ 19.8 m পেলে ১; তার গড় দ্রুতি ও গড় বেগ পেলে ১; আবিরের মান পেলে ১; পথের আকার দিয়ে তুলনা ও সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch2_4_cq_2',
    topicId: 'top_ssc_physics_ch2_4',
    type: 'CQ_CREATIVE',
    stem: 'একটি আয়তাকার মাঠের দৈর্ঘ্য AB = 80 m এবং প্রস্থ BC = 60 m। একজন অ্যাথলেট A থেকে দৈর্ঘ্য বরাবর B-তে গেলেন 40 s-এ, তারপর প্রস্থ বরাবর C-তে গেলেন 20 s-এ, শেষে কর্ণ বরাবর সোজা A-তে ফিরলেন 40 s-এ। তাঁর কোচ বললেন, “তুমি 100 s-এ কোনো কাজই করোনি, তোমার সরণ শূন্য!”',
    options: null,
    explanation: {
      directAnswer: 'A থেকে C পর্যন্ত সরণ 100 m। পুরো যাত্রায় দূরত্ব 240 m, সরণ 0; গড় দ্রুতি 2.4 m/s, গড় বেগ 0। সরণ শূন্য হলেও দৌড় মিথ্যা নয়, তাই কোচের কথা রসিকতা হিসেবে ঠিক, বিচার হিসেবে নয়।',
      coreConcept: 'দূরত্বে সব পথ যোগ হয়, সরণে শুধু শুরু ও শেষের অবস্থান দেখা হয়; তাই ফিরে এলে সরণ শূন্য কিন্তু দূরত্ব শূন্য নয়।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'দ্বিতীয় অধ্যায়: গতি · ২.৪',
        pageNumber: 40,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'L লিখলে ১।' },
      kha: { mark: 2, criteria: 'মান ও দিক দুটিই লাগে তা বললে ১; AB ও BA সরণের উদাহরণে বিপরীত দিক দেখালে আরও ১।' },
      ga: { mark: 3, criteria: 'সমকোণী ত্রিভুজ চিনলে ১; সূত্রে মান বসালে ১; 100 m পেলে ১।' },
      gha: { mark: 4, criteria: 'মোট দূরত্ব 240 m ও গড় দ্রুতি 2.4 m/s পেলে ১; সরণ 0 ও গড় বেগ 0 পেলে ১; দুটি আলাদা জিনিস মাপে তা ব্যাখ্যায় ১; কোচের কথার মূল্যায়নে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];

export const chapter2Questions: QuestionData[] = [
  ...batch1Questions,
  ...chapter2Batch2Questions,
  ...chapter2Batch3Questions,
];
