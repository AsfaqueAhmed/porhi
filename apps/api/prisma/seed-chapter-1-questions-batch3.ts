import { ContentStatus } from '@prisma/client';
import { QuestionData } from './seed-chapter-1-questions';

export const chapter1Batch3Questions: QuestionData[] = [
  // 1.1 পদার্থবিজ্ঞান [top_ssc_physics_ch1_1]
  {
    id: 'q_ch1_1_mcq_7',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'MCQ',
    stem: 'পরমাণুর কেন্দ্রের নিউক্লিয়াসের গঠন ও বিক্রিয়া নিয়ে আলোচনা করে পদার্থবিজ্ঞানের কোন শাখা?',
    options: [
      { id: 'opt_1_1_7a', text: 'নিউক্লীয় পদার্থবিজ্ঞান', isCorrect: true },
      { id: 'opt_1_1_7b', text: 'কঠিন অবস্থার পদার্থবিজ্ঞান', isCorrect: false },
      { id: 'opt_1_1_7c', text: 'আণবিক পদার্থবিজ্ঞান', isCorrect: false },
      { id: 'opt_1_1_7d', text: 'তাপ ও তাপগতি বিজ্ঞান', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: নিউক্লীয় পদার্থবিজ্ঞান।',
      coreConcept: 'আধুনিক পদার্থবিজ্ঞানের যে শাখা নিউক্লিয়াস নিয়ে কাজ করে তার নাম নিউক্লীয় পদার্থবিজ্ঞান (Nuclear Physics)।',
      stepDerivation: `১. নিউক্লিয়াসের গঠন, তেজস্ক্রিয়তা ও নিউক্লিয়ার বিক্রিয়া এই শাখার বিষয়।
২. নিউক্লিয়ার বিদ্যুৎকেন্দ্রের মূল জ্ঞান এখান থেকেই আসে।`,
      distractorAnalysis: {
        opt_1_1_7b: 'এটি অর্ধপরিবাহীর মতো কঠিন পদার্থের ধর্ম নিয়ে কাজ করে।',
        opt_1_1_7c: 'এটি অণু ও পরমাণুর গঠন ও আচরণ নিয়ে কাজ করে, আলাদা করে নিউক্লিয়াস নিয়ে নয়।',
        opt_1_1_7d: 'এটি চিরায়ত শাখা; তাপ ও তার কাজে রূপান্তর এর বিষয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 4,
      },
      proTipShortcut: 'Nucleus থেকে Nuclear।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_1_mcq_8',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'MCQ',
    stem: `পদার্থ ও শক্তি সম্পর্কে নিচের উক্তিগুলো দেখো:
(i) কোয়ার্ক পদার্থের কণা
(ii) বিদ্যুৎ চৌম্বকীয় শক্তি শক্তির একটি রূপ
(iii) ইলেকট্রন শক্তির একটি রূপ
নিচের কোনটি সঠিক?`,
    options: [
      { id: 'opt_1_1_8a', text: 'i ও ii', isCorrect: true },
      { id: 'opt_1_1_8b', text: 'i ও iii', isCorrect: false },
      { id: 'opt_1_1_8c', text: 'ii ও iii', isCorrect: false },
      { id: 'opt_1_1_8d', text: 'i, ii ও iii', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: i ও ii।',
      coreConcept: 'পদার্থের তালিকায় আছে অণু-পরমাণু, ইলেকট্রন, প্রোটন, নিউট্রন, কোয়ার্ক। শক্তির তালিকায় আছে স্থিতি, গতি, মাধ্যাকর্ষণ, বিদ্যুৎ চৌম্বকীয়, নিউক্লিয়ার।',
      stepDerivation: `(i) প্রোটন ও নিউট্রন কোয়ার্ক দিয়ে তৈরি, তাই কোয়ার্ক পদার্থের কণা। ঠিক।
(ii) বিদ্যুৎ চৌম্বকীয় শক্তি শক্তির রূপ। ঠিক।
(iii) ইলেকট্রন একটি কণা, শক্তির রূপ নয়। ভুল।`,
      distractorAnalysis: {
        opt_1_1_8b: 'তৃতীয় উক্তিটি ভুল, ইলেকট্রন পদার্থের কণা।',
        opt_1_1_8c: 'তৃতীয় উক্তি ভুল, আর প্রথম উক্তিটি ঠিক হওয়া সত্ত্বেও বাদ পড়েছে।',
        opt_1_1_8d: 'তৃতীয় উক্তিটি ভুল হওয়ায় তিনটি একসঙ্গে ঠিক হতে পারে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 3,
      },
      proTipShortcut: 'বহুপদী প্রশ্নে আগে ভুল উক্তিটি খুঁজে বাদ দাও।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_1_mcq_9',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'MCQ',
    stem: 'জীববিজ্ঞানের বিভিন্ন প্রক্রিয়া পদার্থবিজ্ঞানের নিয়ম দিয়ে ব্যাখ্যা করে কোন শাখা?',
    options: [
      { id: 'opt_1_1_9a', text: 'জীবপদার্থবিজ্ঞান (Biophysics)', isCorrect: true },
      { id: 'opt_1_1_9b', text: 'ভূ-পদার্থবিজ্ঞান (Geophysics)', isCorrect: false },
      { id: 'opt_1_1_9c', text: 'জ্যোতিঃপদার্থবিজ্ঞান (Astrophysics)', isCorrect: false },
      { id: 'opt_1_1_9d', text: 'রাসায়নিক পদার্থবিজ্ঞান (Chemical Physics)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: জীবপদার্থবিজ্ঞান (Biophysics)।',
      coreConcept: 'পদার্থবিজ্ঞানের সঙ্গে অন্য বিজ্ঞান মিলে নতুন শাখা তৈরি হয়। জীববিজ্ঞানের সঙ্গে মিলে হয়েছে Biophysics।',
      stepDerivation: `১. Bio মানে জীব, physics মানে পদার্থবিজ্ঞান।
২. রক্তের প্রবাহ বা স্নায়ুর বৈদ্যুতিক সংকেত ব্যাখ্যা এই শাখার কাজ।`,
      distractorAnalysis: {
        opt_1_1_9b: 'Geo মানে পৃথিবী; এটি পৃথিবীর গঠন নিয়ে কাজ করে।',
        opt_1_1_9c: 'Astro মানে নক্ষত্র; এটি মহাকাশের বস্তু নিয়ে কাজ করে।',
        opt_1_1_9d: 'এটি রসায়ন ও পদার্থবিজ্ঞানের যৌথ শাখা।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 4,
      },
      proTipShortcut: 'নামের প্রথম অংশ (Bio, Geo, Astro) দেখলেই বিষয় বোঝা যায়।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_1_cq_3',
    topicId: 'top_ssc_physics_ch1_1',
    type: 'CQ_CREATIVE',
    stem: 'বিজ্ঞান ক্লাবের আলোচনায় তিনজন কথা বলছিল। অর্পা বলল, “আমি জীবকোষের ডিএনএ নিয়ে পড়ছি।” রাতুল বলল, “ডিএনএ একটি জটিল অণু, এর বন্ধন বুঝতে রসায়ন লাগে।” সুমি বলল, “অণুর বন্ধন বুঝতে হলে পরমাণু ও ইলেকট্রনের কথা জানতে হবে।” শিক্ষক বললেন, “তোমরা তিনজন একই সিঁড়ির তিনটি ধাপে দাঁড়িয়ে আছ।”',
    options: null,
    explanation: {
      directAnswer: 'অর্পার বিষয় জীববিজ্ঞান, রাতুলের রসায়ন, সুমির পদার্থবিজ্ঞান। প্রতিটি ওপরের ধাপ নিচের ধাপের জ্ঞানের ওপর নির্ভর করে, তাই শিক্ষকের কথা ঠিক এবং পদার্থবিজ্ঞান সবচেয়ে মৌলিক, তবে অন্য শাখাগুলোও অপরিহার্য।',
      coreConcept: 'জীববিজ্ঞানের ভিত্তি রসায়ন এবং রসায়নের ভিত্তি পদার্থবিজ্ঞান; তাই পদার্থবিজ্ঞানকে সবচেয়ে মৌলিক শাখা বলা হয়।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.১',
        pageNumber: 3,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'ইলেকট্রন, প্রোটন, নিউট্রন, কোয়ার্ক বা অণু-পরমাণুর যেকোনো দুটি লিখলে ১।' },
      kha: { mark: 2, criteria: 'পদার্থ ও শক্তির একটি করে ঠিক উদাহরণে ১; কোনটি কণা, কোনটি কাজ করার সামর্থ্য, এই পার্থক্যে আরও ১।' },
      ga: { mark: 3, criteria: 'তিনজনের বিষয় ঠিকভাবে শনাক্তে ১; ডিএনএ → অণুর বন্ধন → ইলেকট্রন ধারাটি দেখালে ১; প্রতিটি কেন আগেরটির ওপর নির্ভর করে তা লিখলে ১।' },
      gha: { mark: 4, criteria: 'জীববিজ্ঞান রসায়নের ওপর নির্ভরশীল তার যুক্তিতে ১; রসায়ন পদার্থবিজ্ঞানের ওপর নির্ভরশীল তার যুক্তিতে ১; অন্য শাখার নিজস্ব গুরুত্ব বললে ১; শিক্ষকের উক্তির মূল্যায়নে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.2 পদার্থবিজ্ঞানের পরিসর [top_ssc_physics_ch1_2]
  {
    id: 'q_ch1_2_mcq_7',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'MCQ',
    stem: '“প্রযুক্তি ভালো বা খারাপ হতে পারে, কিন্তু জ্ঞান কখনো খারাপ হয় না।” কথাটির সবচেয়ে উপযুক্ত উদাহরণ কোনটি?',
    options: [
      { id: 'opt_1_2_7a', text: 'নিউক্লিয়ার শক্তির জ্ঞান দিয়ে বোমাও হয়, বিদ্যুৎকেন্দ্রও হয়', isCorrect: true },
      { id: 'opt_1_2_7b', text: 'সব যন্ত্রই মানুষের ক্ষতি করে', isCorrect: false },
      { id: 'opt_1_2_7c', text: 'নতুন জ্ঞান অর্জন বন্ধ রাখাই নিরাপদ', isCorrect: false },
      { id: 'opt_1_2_7d', text: 'জ্ঞান ও প্রযুক্তি আসলে একই জিনিস', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: নিউক্লিয়ার শক্তির জ্ঞান দিয়ে বোমাও হয়, বিদ্যুৎকেন্দ্রও হয়।',
      coreConcept: 'বিজ্ঞান দেয় জ্ঞান; সেই জ্ঞান কীভাবে কাজে লাগানো হবে তা মানুষের সিদ্ধান্ত। একই জ্ঞান থেকে কল্যাণকর ও ক্ষতিকর দুই রকম প্রযুক্তি হতে পারে।',
      stepDerivation: `১. নিউক্লিয়াস ভাঙলে শক্তি পাওয়া যায়, এটি জ্ঞান।
২. তা দিয়ে বোমা বানানো ক্ষতিকর প্রযুক্তি, বিদ্যুৎ তৈরি কল্যাণকর প্রযুক্তি।
৩. ভালো-মন্দ ব্যবহারে, জ্ঞানে নয়।`,
      distractorAnalysis: {
        opt_1_2_7b: 'অনেক যন্ত্র জীবন বাঁচায়, তাই কথাটি ঠিক নয়।',
        opt_1_2_7c: 'উক্তিটি জ্ঞানের পক্ষে, জ্ঞান বন্ধ করার পক্ষে নয়।',
        opt_1_2_7d: 'জ্ঞান হলো জানা, প্রযুক্তি হলো তার ব্যবহার; দুটি আলাদা।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
      proTipShortcut: 'জ্ঞান নিরপেক্ষ, ব্যবহার ভালো বা মন্দ।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_2_mcq_8',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'MCQ',
    stem: `আধুনিক পদার্থবিজ্ঞানের শাখা কোনগুলো?
(i) কঠিন অবস্থার পদার্থবিজ্ঞান
(ii) আলোক বিজ্ঞান
(iii) কণা পদার্থবিজ্ঞান
নিচের কোনটি সঠিক?`,
    options: [
      { id: 'opt_1_2_8a', text: 'i ও iii', isCorrect: true },
      { id: 'opt_1_2_8b', text: 'i ও ii', isCorrect: false },
      { id: 'opt_1_2_8c', text: 'ii ও iii', isCorrect: false },
      { id: 'opt_1_2_8d', text: 'i, ii ও iii', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: i ও iii।',
      coreConcept: 'আধুনিক শাখা: আণবিক ও পারমাণবিক, নিউক্লীয়, কঠিন অবস্থার এবং কণা পদার্থবিজ্ঞান।',
      stepDerivation: `(i) আধুনিক শাখা। ঠিক।
(ii) আলোক বিজ্ঞান চিরায়ত শাখা। তাই এখানে ঠিক নয়।
(iii) আধুনিক শাখা। ঠিক।`,
      distractorAnalysis: {
        opt_1_2_8b: 'আলোক বিজ্ঞান চিরায়ত শাখা।',
        opt_1_2_8c: 'আলোক বিজ্ঞান চিরায়ত, আর কঠিন অবস্থার পদার্থবিজ্ঞান বাদ পড়েছে।',
        opt_1_2_8d: 'আলোক বিজ্ঞান চিরায়ত হওয়ায় তিনটি একসঙ্গে ঠিক নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
      proTipShortcut: 'আলোক বিজ্ঞান পুরোনো পাঁচ শাখার একটি।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_2_mcq_9',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'MCQ',
    stem: 'বস্তুর গতি ও তার কারণ হিসেবে বল নিয়ে আলোচনা করে চিরায়ত পদার্থবিজ্ঞানের কোন শাখা?',
    options: [
      { id: 'opt_1_2_9a', text: 'বলবিজ্ঞান', isCorrect: true },
      { id: 'opt_1_2_9b', text: 'আলোক বিজ্ঞান', isCorrect: false },
      { id: 'opt_1_2_9c', text: 'শব্দবিজ্ঞান', isCorrect: false },
      { id: 'opt_1_2_9d', text: 'তাপ ও তাপগতি বিজ্ঞান', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বলবিজ্ঞান।',
      coreConcept: 'বল ও গতি বলবিজ্ঞানের (Mechanics) বিষয়।',
      stepDerivation: `১. বস্তু কীভাবে চলে এবং কেন চলে, এই দুই প্রশ্নের উত্তর দেয় বলবিজ্ঞান।
২. এই বইয়ের গতি ও বল অধ্যায় দুটি বলবিজ্ঞানের অংশ।`,
      distractorAnalysis: {
        opt_1_2_9b: 'এটি আলোর প্রতিফলন, প্রতিসরণের মতো ঘটনা নিয়ে কাজ করে।',
        opt_1_2_9c: 'এটি শব্দের উৎপত্তি ও সঞ্চালন নিয়ে কাজ করে।',
        opt_1_2_9d: 'এটি তাপ ও তাপের কাজে রূপান্তর নিয়ে কাজ করে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
      proTipShortcut: 'গতি + বল = বলবিজ্ঞান।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_2_cq_3',
    topicId: 'top_ssc_physics_ch1_2',
    type: 'CQ_CREATIVE',
    stem: `একটি বিশ্ববিদ্যালয়ের তিনজন গবেষক বছরের কাজের বিবরণ দিলেন।
- গবেষক ১: ভূমিকম্পের তরঙ্গ বিশ্লেষণ করে মাটির নিচের স্তরের গঠন বের করেছেন।
- গবেষক ২: হৃৎপিণ্ডের বৈদ্যুতিক সংকেত মেপে তার নিয়ম ব্যাখ্যা করেছেন।
- গবেষক ৩: দূরের নক্ষত্রের আলো বিশ্লেষণ করে তার তাপমাত্রা হিসাব করেছেন।
উপাচার্য বললেন, “তিনজনের বিভাগ আলাদা, কিন্তু ভাষা একটাই: পদার্থবিজ্ঞান।”`,
    options: null,
    explanation: {
      directAnswer: 'গবেষক ১ ভূ-পদার্থবিজ্ঞান, ২ জীবপদার্থবিজ্ঞান, ৩ জ্যোতিঃপদার্থবিজ্ঞানের কাজ করেছেন। তিনজনই তরঙ্গ, বিদ্যুৎ ও আলোর একই নিয়ম ব্যবহার করেছেন, তাই উপাচার্যের কথা ঠিক।',
      coreConcept: 'পদার্থবিজ্ঞানের নিয়ম সব জায়গায় একই, তাই অন্য বিজ্ঞানের সঙ্গে মিলে Geophysics, Biophysics, Astrophysics-এর মতো শাখা তৈরি হয়েছে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.২',
        pageNumber: 4,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'চিরায়ত পদার্থবিজ্ঞানের একটি শাখার নাম ঠিক লিখলে ১।' },
      kha: { mark: 2, criteria: 'আধুনিক শাখার নাম ১; কোয়ান্টাম বা আপেক্ষিক তত্ত্বের ওপর নির্ভরতার কারণে আরও ১।' },
      ga: { mark: 3, criteria: 'প্রতিটি গবেষকের শাখা কারণসহ লিখলে ১ করে, মোট ৩।' },
      gha: { mark: 4, criteria: 'তরঙ্গ, বিদ্যুৎ, আলো, এই তিন ক্ষেত্রের সাধারণ পদার্থবিজ্ঞান দেখালে ২; অন্য বিজ্ঞানের জ্ঞানও লাগে তা বললে ১; সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.3 পদার্থবিজ্ঞানের ক্রমবিকাশ [top_ssc_physics_ch1_3]
  {
    id: 'q_ch1_3_mcq_8',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'MCQ',
    stem: '1911 সালে নিউক্লিয়াস আবিষ্কার করেন কে?',
    options: [
      { id: 'opt_1_3_8a', text: 'রাদারফোর্ড', isCorrect: true },
      { id: 'opt_1_3_8b', text: 'থমসন', isCorrect: false },
      { id: 'opt_1_3_8c', text: 'ডাল্টন', isCorrect: false },
      { id: 'opt_1_3_8d', text: 'বেকেরেল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: রাদারফোর্ড।',
      coreConcept: 'থমসন ১৮৯৭ সালে ইলেকট্রন আবিষ্কারের পর রাদারফোর্ড ১৯১১ সালে দেখান, পরমাণুর কেন্দ্রে খুব ছোট একটি নিউক্লিয়াস আছে।',
      stepDerivation: `১. ডাল্টন (1803): পরমাণুর ধারণা।
২. থমসন (1897): ইলেকট্রন।
৩. রাদারফোর্ড (1911): নিউক্লিয়াস।
সময়ের ক্রমে পরমাণুর ভেতরের ছবি ক্রমে স্পষ্ট হয়েছে।`,
      distractorAnalysis: {
        opt_1_3_8b: 'তিনি 1897 সালে ইলেকট্রন আবিষ্কার করেন।',
        opt_1_3_8c: 'তিনি 1803 সালে পরমাণু তত্ত্ব দেন।',
        opt_1_3_8d: 'তিনি 1896 সালে তেজস্ক্রিয়তা আবিষ্কার করেন।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 8,
      },
      proTipShortcut: 'ডাল্টন, থমসন, রাদারফোর্ড: বাইরে থেকে ভেতরে।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_3_mcq_9',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'MCQ',
    stem: 'জগদীশচন্দ্র বসু ১৮৯৫ সালে প্রথম কোন কাজটি করে দেখান?',
    options: [
      { id: 'opt_1_3_9a', text: 'বিনা তারে রেডিও সংকেত পাঠানো', isCorrect: true },
      { id: 'opt_1_3_9b', text: 'ইলেকট্রনের ভর নির্ণয়', isCorrect: false },
      { id: 'opt_1_3_9c', text: 'সূর্যগ্রহণের ভবিষ্যদ্বাণী', isCorrect: false },
      { id: 'opt_1_3_9d', text: 'বাষ্পীয় ইঞ্জিন তৈরি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বিনা তারে রেডিও সংকেত পাঠানো।',
      coreConcept: 'জগদীশচন্দ্র বসু তার ছাড়া দূরে রেডিও সংকেত পাঠিয়ে দেখান। IEEE তাঁকে রেডিও বিজ্ঞানের একজন জনক হিসেবে স্বীকৃতি দিয়েছে।',
      stepDerivation: `১. তিনি প্রায় 5 mm তরঙ্গদৈর্ঘ্যের তরঙ্গ তৈরি করেছিলেন।
২. সংকেত ধরতে অর্ধপরিবাহী জংশন ব্যবহার করেছিলেন।
৩. আবিষ্কারটির পেটেন্ট নিতে তিনি আগ্রহী ছিলেন না।`,
      distractorAnalysis: {
        opt_1_3_9b: 'এই কাজ তাঁর নয়; ইলেকট্রন আবিষ্কার থমসনের।',
        opt_1_3_9c: 'এটি থেলিসের সঙ্গে জড়িত প্রাচীন ঘটনা।',
        opt_1_3_9d: 'বাষ্পীয় ইঞ্জিন তাঁর জন্মেরও আগের।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 10,
      },
      proTipShortcut: 'জগদীশচন্দ্র = বেতার + ক্রেস্কোগ্রাফ।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_3_mcq_10',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'MCQ',
    stem: 'উদ্ভিদের সূক্ষ্ম বৃদ্ধি মাপার জন্য জগদীশচন্দ্র বসু কোন যন্ত্র তৈরি করেন?',
    options: [
      { id: 'opt_1_3_10a', text: 'ক্রেস্কোগ্রাফ', isCorrect: true },
      { id: 'opt_1_3_10b', text: 'টেলিস্কোপ', isCorrect: false },
      { id: 'opt_1_3_10c', text: 'অ্যাক্সেলারেটর', isCorrect: false },
      { id: 'opt_1_3_10d', text: 'ভোল্টার ব্যাটারি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ক্রেস্কোগ্রাফ।',
      coreConcept: 'ক্রেস্কোগ্রাফ উদ্ভিদের অতি সামান্য বৃদ্ধিকে বহুগুণ বড় করে দেখায়।',
      stepDerivation: `১. জগদীশচন্দ্র দেখান, উদ্দীপকে উদ্ভিদও সাড়া দেয় এবং সেই সাড়া বৈদ্যুতিক প্রকৃতির।
২. সাড়া ও বৃদ্ধি মাপতে তিনি নিজের সূক্ষ্ম যন্ত্র তৈরি করেন; এর একটি ক্রেস্কোগ্রাফ।`,
      distractorAnalysis: {
        opt_1_3_10b: 'টেলিস্কোপ দূরের বস্তু দেখার যন্ত্র।',
        opt_1_3_10c: 'অ্যাক্সেলারেটর কণার গতিশক্তি বাড়ানোর যন্ত্র।',
        opt_1_3_10d: 'এটি বিদ্যুৎ প্রবাহের উৎস, ভোল্টার তৈরি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 11,
      },
      proTipShortcut: 'Crescograph নামটি লাতিন crescere (বেড়ে ওঠা) থেকে।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_3_cq_3',
    topicId: 'top_ssc_physics_ch1_3',
    type: 'CQ_CREATIVE',
    stem: `স্কুলের দেয়ালপত্রিকায় দুই বাঙালি বিজ্ঞানীর কথা ছাপা হলো।
- বিজ্ঞানী P: 1895 সালে তার ছাড়াই দূরে রেডিও সংকেত পাঠিয়ে দেখান। পরে উদ্ভিদের সাড়া নিয়ে গবেষণা করেন, কিন্তু আবিষ্কারের পেটেন্ট নিতে আগ্রহী ছিলেন না।
- বিজ্ঞানী Q: ঢাকা বিশ্ববিদ্যালয়ে পড়ানোর সময় 1924 সালে কোয়ান্টাম তত্ত্বের একটি নতুন গাণিতিক ব্যাখ্যা দেন।
নিচে লেখা ছিল, “দুজনের পদবি এক, কাজের জগৎ আলাদা।”`,
    options: null,
    explanation: {
      directAnswer: 'P হলেন জগদীশচন্দ্র বসু, Q সত্যেন্দ্রনাথ বসু। P-এর কাজ মূলত পরীক্ষানির্ভর, Q-এর কাজ তাত্ত্বিক; দুটিই পদার্থবিজ্ঞানকে এগিয়েছে, তাই পত্রিকার কথা ঠিক।',
      coreConcept: 'জগদীশচন্দ্র বসু বেতার তরঙ্গ ও উদ্ভিদের সাড়া নিয়ে পরীক্ষা করেন; সত্যেন্দ্রনাথ বসু কোয়ান্টাম সংখ্যায়নতত্ত্ব দেন, যার স্বীকৃতিতে বোজন কণার নাম।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৩',
        pageNumber: 10,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'যন্ত্রটির নাম ক্রেস্কোগ্রাফ লিখলে ১।' },
      kha: { mark: 2, criteria: 'সবার ব্যবহারের জন্য জ্ঞান খোলা রাখার মনোভাব বললে ১; এর ফলে অন্যদের কাজের সুযোগ বা নিজের আর্থিক লাভ ছেড়ে দেওয়ার কথা বললে আরও ১।' },
      ga: { mark: 3, criteria: 'P-কে শনাক্তে ১; রেডিও নিয়ে কাজ ১; উদ্ভিদ নিয়ে কাজ ১।' },
      gha: { mark: 4, criteria: 'Q-এর তত্ত্ব ও বোজন ১; P-এর কাজের ধরন ১; পরীক্ষা ও তত্ত্বের পার্থক্য ও পরিপূরকতা ১; উক্তির মূল্যায়ন ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.4 পদার্থবিজ্ঞানের উদ্দেশ্য [top_ssc_physics_ch1_4]
  {
    id: 'q_ch1_4_mcq_7',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'MCQ',
    stem: 'পদার্থের গঠন সম্পর্কে জ্ঞান কোন ক্রমে গভীরে গেছে?',
    options: [
      { id: 'opt_1_4_7a', text: 'অণু → পরমাণু → নিউক্লিয়াস → প্রোটন ও নিউট্রন → কোয়ার্ক', isCorrect: true },
      { id: 'opt_1_4_7b', text: 'অণু → নিউক্লিয়াস → পরমাণু → কোয়ার্ক → প্রোটন ও নিউট্রন', isCorrect: false },
      { id: 'opt_1_4_7c', text: 'কোয়ার্ক → অণু → পরমাণু → প্রোটন ও নিউট্রন → নিউক্লিয়াস', isCorrect: false },
      { id: 'opt_1_4_7d', text: 'পরমাণু → অণু → কোয়ার্ক → নিউক্লিয়াস → প্রোটন ও নিউট্রন', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: অণু → পরমাণু → নিউক্লিয়াস → প্রোটন ও নিউট্রন → কোয়ার্ক।',
      coreConcept: 'পদার্থ ভাঙতে ভাঙতে বিজ্ঞানীরা একের পর এক ছোট একক পেয়েছেন। এটি প্রকৃতির রহস্য উদ্‌ঘাটনের উদাহরণ।',
      stepDerivation: `১. অণু পরমাণু দিয়ে তৈরি।
২. পরমাণুর কেন্দ্রে নিউক্লিয়াস।
৩. নিউক্লিয়াসে প্রোটন ও নিউট্রন।
৪. প্রোটন ও নিউট্রন কোয়ার্ক দিয়ে তৈরি।`,
      distractorAnalysis: {
        opt_1_4_7b: 'নিউক্লিয়াস পরমাণুর ভেতরে থাকে, তাই পরমাণু আগে আসবে।',
        opt_1_4_7c: 'কোয়ার্ক সবচেয়ে ভেতরের, শুরুতে আসবে না।',
        opt_1_4_7d: 'অণু পরমাণুর চেয়ে বড়; অণু আগে আসবে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 12,
      },
      proTipShortcut: 'বড় থেকে ছোট সাজাও।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_4_mcq_8',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'MCQ',
    stem: 'প্রকৃতির নিয়ম খুঁজে বের করতে পদার্থবিজ্ঞানীরা প্রধানত কোন দুটি পথ ব্যবহার করেন?',
    options: [
      { id: 'opt_1_4_8a', text: 'তত্ত্ব ও পরীক্ষা', isCorrect: true },
      { id: 'opt_1_4_8b', text: 'অনুমান ও বিশ্বাস', isCorrect: false },
      { id: 'opt_1_4_8c', text: 'বিজ্ঞাপন ও জরিপ', isCorrect: false },
      { id: 'opt_1_4_8d', text: 'মুখস্থ ও অনুকরণ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: তত্ত্ব ও পরীক্ষা।',
      coreConcept: 'কখনো যুক্তি ও গণিত দিয়ে তত্ত্ব দাঁড় করানো হয়, কখনো পরীক্ষা থেকে নিয়ম পাওয়া যায়। দুই পথ একে অপরকে যাচাই করে।',
      stepDerivation: `১. তত্ত্ব বলে কী ঘটার কথা।
২. পরীক্ষা দেখায় কী ঘটে।
৩. দুটি মিললে নিয়মটি প্রতিষ্ঠিত হয়।`,
      distractorAnalysis: {
        opt_1_4_8b: 'বিশ্বাস দিয়ে নিয়মের সত্যতা যাচাই হয় না।',
        opt_1_4_8c: 'এগুলো ব্যবসা বা সমাজ গবেষণার উপায়।',
        opt_1_4_8d: 'এতে নতুন নিয়ম আবিষ্কার হয় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 12,
      },
      proTipShortcut: 'তাত্ত্বিক + ব্যবহারিক।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_4_mcq_9',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'MCQ',
    stem: 'E = mc² সম্পর্কের জ্ঞান কাজে লাগিয়ে বাংলাদেশে কোন প্রকল্প গড়ে উঠেছে?',
    options: [
      { id: 'opt_1_4_9a', text: 'রূপপুর নিউক্লিয়ার বিদ্যুৎকেন্দ্র', isCorrect: true },
      { id: 'opt_1_4_9b', text: 'কাপ্তাই পানি বিদ্যুৎকেন্দ্র', isCorrect: false },
      { id: 'opt_1_4_9c', text: 'কুতুবদিয়া বায়ু বিদ্যুৎকেন্দ্র', isCorrect: false },
      { id: 'opt_1_4_9d', text: 'বসু বিজ্ঞান মন্দির', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: রূপপুর নিউক্লিয়ার বিদ্যুৎকেন্দ্র।',
      coreConcept: 'নিউক্লিয়ার বিদ্যুৎকেন্দ্রে নিউক্লিয়াস ভেঙে যে ভর কমে, তা E = mc² অনুযায়ী তাপশক্তি হয়। সেই তাপ দিয়ে বিদ্যুৎ তৈরি হয়।',
      stepDerivation: `১. জ্ঞান: ভর ও শক্তি পরস্পর রূপান্তরযোগ্য।
২. প্রযুক্তি: নিয়ন্ত্রিতভাবে নিউক্লিয়াস ভেঙে বিদ্যুৎ।
৩. বাংলাদেশে এমন কেন্দ্র রূপপুরে।`,
      distractorAnalysis: {
        opt_1_4_9b: 'এখানে বাঁধের পানির বিভবশক্তি ব্যবহার হয়।',
        opt_1_4_9c: 'এখানে বাতাসের গতিশক্তি ব্যবহার হয়।',
        opt_1_4_9d: 'এটি জগদীশচন্দ্র বসুর প্রতিষ্ঠিত গবেষণাগার, বিদ্যুৎকেন্দ্র নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 13,
      },
      proTipShortcut: 'নিউক্লিয়ার → রূপপুর; পানি → কাপ্তাই।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_4_cq_3',
    topicId: 'top_ssc_physics_ch1_4',
    type: 'CQ_CREATIVE',
    stem: 'হাজার বছর আগে চীনের মানুষ দেখেছিল, লোডস্টোন নামের পাথর লোহা টানে। গ্রিসের মানুষ দেখেছিল, অ্যাম্বারকে পশম দিয়ে ঘষলে তা হালকা বস্তু টানে। দুটি ঘটনাকে তখন সম্পূর্ণ আলাদা মনে করা হতো। বহু পরে বিজ্ঞানীরা দেখালেন, দুটির পেছনে একটিই বল। আরও পরে এই বলের সঙ্গে নিউক্লিয়াসের ভেতরের আরেকটি বলও এক হয়ে গেল।',
    options: null,
    explanation: {
      directAnswer: 'লোডস্টোনের চৌম্বকত্ব ও অ্যাম্বারের বিদ্যুৎ একই বিদ্যুৎ চৌম্বকীয় বলের দুই রূপ; এর সঙ্গে দুর্বল নিউক্লিয় বল মিলে ইলেকট্রো উইক ফোর্স। এই একত্রীকরণ রহস্য উদ্‌ঘাটনের বড় উদাহরণ, তবে কাজটি এখনো শেষ হয়নি।',
      coreConcept: 'প্রকৃতির রহস্য উদ্‌ঘাটনের একটি পথ হলো আলাদা মনে হওয়া বলগুলোকে এক করে দেখা: বিদ্যুৎ + চৌম্বক → বিদ্যুৎ চৌম্বকীয় বল; তার সঙ্গে দুর্বল নিউক্লিয় বল → ইলেকট্রো উইক ফোর্স।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৪',
        pageNumber: 11,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'অ্যাম্বারের কথা উল্লেখ করলে ১।' },
      kha: { mark: 2, criteria: 'অণু থেকে কোয়ার্ক পর্যন্ত ঠিক ক্রম লিখলে ১; প্রতিটি ধাপে নতুন রহস্য উদ্‌ঘাটনের কথা বললে আরও ১।' },
      ga: { mark: 3, criteria: 'লোডস্টোন ঘটনায় ১; অ্যাম্বার ঘটনায় ১; দুটির সাধারণ বলের নাম ১।' },
      gha: { mark: 4, criteria: 'বিদ্যুৎ-চৌম্বক একত্র হওয়া ১; দুর্বল নিউক্লিয় বল ও ইলেকট্রো উইক ফোর্স ১; এটি কোন উদ্দেশ্য পূরণ করে ১; এখনো অসম্পূর্ণ কাজের উল্লেখসহ সিদ্ধান্ত ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.5 ভৌত রাশি এবং তাদের পরিমাপ [top_ssc_physics_ch1_5]
  {
    id: 'q_ch1_5_mcq_8',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'MCQ',
    stem: 'একটি ভাইরাসের আকার 100 nm। মিটারে এটি কত?',
    options: [
      { id: 'opt_1_5_8a', text: '1 × 10⁻⁷ m', isCorrect: true },
      { id: 'opt_1_5_8b', text: '1 × 10⁻⁹ m', isCorrect: false },
      { id: 'opt_1_5_8c', text: '1 × 10⁻¹¹ m', isCorrect: false },
      { id: 'opt_1_5_8d', text: '1 × 10⁻⁵ m', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 1 × 10⁻⁷ m।',
      coreConcept: 'ন্যানো (n) = 10⁻⁹।',
      stepDerivation: `১. 100 nm = 100 × 10⁻⁹ m।
২. 100 = 10², তাই 10² × 10⁻⁹ = 10⁻⁷ m।`,
      distractorAnalysis: {
        opt_1_5_8b: 'এটি 1 nm-এর মান; 100 গুণ করা হয়নি।',
        opt_1_5_8c: 'এখানে 100 দিয়ে গুণের বদলে ভাগ করা হয়েছে।',
        opt_1_5_8d: 'এখানে সূচকের যোগে ভুল হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 18,
      },
      proTipShortcut: 'সূচক যোগ করো: 2 + (−9) = −7।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_5_mcq_9',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'MCQ',
    stem: 'একটি বেতার তরঙ্গের কম্পাঙ্ক 3.2 GHz। হার্জে এটি কত?',
    options: [
      { id: 'opt_1_5_9a', text: '3.2 × 10⁹ Hz', isCorrect: true },
      { id: 'opt_1_5_9b', text: '3.2 × 10⁶ Hz', isCorrect: false },
      { id: 'opt_1_5_9c', text: '3.2 × 10¹² Hz', isCorrect: false },
      { id: 'opt_1_5_9d', text: '3.2 × 10³ Hz', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 3.2 × 10⁹ Hz।',
      coreConcept: 'গিগা (G) = 10⁹।',
      stepDerivation: '3.2 GHz = 3.2 × 10⁹ Hz।',
      distractorAnalysis: {
        opt_1_5_9b: 'এটি মেগাহার্জের (MHz) হিসাব।',
        opt_1_5_9c: 'এটি টেরাহার্জের (THz) হিসাব।',
        opt_1_5_9d: 'এটি কিলোহার্জের (kHz) হিসাব।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 18,
      },
      proTipShortcut: 'কিলো 10³, মেগা 10⁶, গিগা 10⁹, টেরা 10¹²।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_5_mcq_10',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'MCQ',
    stem: 'আন্তর্জাতিক নিয়ম অনুযায়ী এককসহ রাশি লেখার কোনটি শুদ্ধ?',
    options: [
      { id: 'opt_1_5_10a', text: '75 kg', isCorrect: true },
      { id: 'opt_1_5_10b', text: '75kg', isCorrect: false },
      { id: 'opt_1_5_10c', text: '75 kgs', isCorrect: false },
      { id: 'opt_1_5_10d', text: '75 Kg.', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 75 kg।',
      coreConcept: 'সংখ্যা ও এককের মাঝে একটি ফাঁকা থাকে; এককের বহুবচন হয় না; এককের পরে দাঁড়ি বা ফুলস্টপ বসে না।',
      stepDerivation: `১. 75 ও kg-এর মাঝে ফাঁকা আছে।
২. s যোগ করে বহুবচন করা হয়নি।
৩. কিলো ছোট হাতের k দিয়ে লেখা।
৪. শেষে বিন্দু নেই। চারটি নিয়মই মানা হয়েছে।`,
      distractorAnalysis: {
        opt_1_5_10b: 'সংখ্যা ও এককের মাঝে ফাঁকা নেই।',
        opt_1_5_10c: 'এককের বহুবচন হয় না।',
        opt_1_5_10d: 'কিলো বড় হাতের K দিয়ে লেখা হয়েছে এবং শেষে বিন্দু আছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 19,
      },
      proTipShortcut: 'ফাঁকা দাও, s দিয়ো না, বিন্দু দিয়ো না।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_5_cq_3',
    topicId: 'top_ssc_physics_ch1_5',
    type: 'CQ_CREATIVE',
    stem: 'একটি কম্পিউটারের বিবরণে লেখা আছে: হার্ডডিস্কের ধারণক্ষমতা 2 TB, ডিস্কে তথ্য রাখার প্রতিটি দাগ (track) 45 nm চওড়া, প্রসেসরের কম্পাঙ্ক 3.6 GHz। কম্পাঙ্ক মানে প্রতি সেকেন্ডে স্পন্দনের সংখ্যা। মিতু বলল, “45 nm আর 3.6 GHz পড়ে আমি বড়-ছোট কিছুই বুঝি না; উপসর্গ না থাকলেই ভালো ছিল।”',
    options: null,
    explanation: {
      directAnswer: '2 TB = 2 × 10¹² B, 45 nm = 4.5 × 10⁻⁸ m, 3.6 GHz = 3.6 × 10⁹ Hz। 1 cm জায়গায় প্রায় 2.2 লক্ষ দাগ বসে এবং একটি স্পন্দনে লাগে প্রায় 0.28 ns; উপসর্গ ছাড়া এসব লেখা অনেক কঠিন হতো।',
      coreConcept: 'উপসর্গ (prefix) দিয়ে খুব বড় ও খুব ছোট মান সংক্ষেপে লেখা যায়; হিসাবের সময় 10-এর সূচকে বদলে নিতে হয়।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৫',
        pageNumber: 18,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '10⁻⁹ লিখলে ১।' },
      kha: { mark: 2, criteria: 'খুব বড় বা ছোট সংখ্যা সংক্ষেপে লেখার কথা বললে ১; উদাহরণ দিলে আরও ১।' },
      ga: { mark: 3, criteria: 'তিনটি মানের প্রতিটির ঠিক রূপান্তরে ১ করে।' },
      gha: { mark: 4, criteria: '1 cm-এ দাগের সংখ্যা ≈ 2.2 × 10⁵ পেলে ১; একটি স্পন্দনের সময় ≈ 2.8 × 10⁻¹⁰ s পেলে ১; উপসর্গের সুবিধা উদাহরণসহ ১; মিতুর কথার সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.6 পরিমাপের যন্ত্রপাতি [top_ssc_physics_ch1_6]
  {
    id: 'q_ch1_6_mcq_8',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'MCQ',
    stem: 'স্লাইড ক্যালিপার্সে ভার্নিয়ারের শূন্য দাগ প্রধান স্কেলের 2.3 cm ও 2.4 cm দাগের মাঝে, 2.4 cm-এর খুব কাছে আছে। প্রধান স্কেলের পাঠ M কত ধরতে হবে?',
    options: [
      { id: 'opt_1_6_8a', text: '2.3 cm', isCorrect: true },
      { id: 'opt_1_6_8b', text: '2.4 cm', isCorrect: false },
      { id: 'opt_1_6_8c', text: '2.35 cm', isCorrect: false },
      { id: 'opt_1_6_8d', text: '2.38 cm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 2.3 cm।',
      coreConcept: 'ভার্নিয়ারের শূন্য দাগ যে দাগটি পার হয়ে এসেছে সেটিই প্রধান স্কেলের পাঠ; সবচেয়ে কাছের দাগ নয়।',
      stepDerivation: `১. শূন্য দাগ 2.3 cm পার হয়েছে, 2.4 cm পার হয়নি।
২. তাই M = 2.3 cm।
৩. বাকি অংশটুকু ভার্নিয়ার সমপাতন থেকে আসবে।`,
      distractorAnalysis: {
        opt_1_6_8b: 'কাছের দাগ হলেও শূন্য দাগ এটি পার হয়নি; ধরলে মাপ প্রায় 1 mm বেশি আসবে।',
        opt_1_6_8c: 'মাঝের মান চোখে আন্দাজ করা হয় না, ভার্নিয়ার দিয়ে বের করা হয়।',
        opt_1_6_8d: 'অতিরিক্ত অংশ আন্দাজে লেখা যায় না; সেটি V × VC থেকে আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 25,
      },
      proTipShortcut: '“পেরিয়ে আসা” দাগ, “কাছের” দাগ নয়।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_6_mcq_9',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'MCQ',
    stem: 'স্ক্রু-গেইজে রৈখিক স্কেলের পাঠ 4 mm, বৃত্তাকার স্কেলের পাঠ 25 এবং ন্যূনাঙ্ক 0.01 mm। তারের ব্যাস কত?',
    options: [
      { id: 'opt_1_6_9a', text: '4.25 mm', isCorrect: true },
      { id: 'opt_1_6_9b', text: '4.025 mm', isCorrect: false },
      { id: 'opt_1_6_9c', text: '6.50 mm', isCorrect: false },
      { id: 'opt_1_6_9d', text: '29 mm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 4.25 mm।',
      coreConcept: 'পাঠ = রৈখিক স্কেলের পাঠ + (বৃত্তাকার স্কেলের পাঠ × ন্যূনাঙ্ক)।',
      stepDerivation: `১. 25 × 0.01 mm = 0.25 mm।
২. ব্যাস = 4 + 0.25 = 4.25 mm।`,
      distractorAnalysis: {
        opt_1_6_9b: 'এখানে ন্যূনাঙ্ক 0.001 mm ধরা হয়েছে।',
        opt_1_6_9c: 'এখানে ন্যূনাঙ্ক 0.1 mm ধরা হয়েছে।',
        opt_1_6_9d: 'এখানে ন্যূনাঙ্ক দিয়ে গুণ না করে সরাসরি যোগ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 22,
      },
      proTipShortcut: 'বৃত্তাকার স্কেলের পাঠ একটি সংখ্যা মাত্র; ন্যূনাঙ্ক দিয়ে গুণ করলে তবেই mm হয়।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_6_mcq_10',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'MCQ',
    stem: '1 ইঞ্চি = 2.54 cm। 12 ইঞ্চি লম্বা একটি স্কেল কত সেন্টিমিটার?',
    options: [
      { id: 'opt_1_6_10a', text: '30.48 cm', isCorrect: true },
      { id: 'opt_1_6_10b', text: '25.40 cm', isCorrect: false },
      { id: 'opt_1_6_10c', text: '14.54 cm', isCorrect: false },
      { id: 'opt_1_6_10d', text: '4.72 cm', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 30.48 cm।',
      coreConcept: 'ইঞ্চি থেকে সেন্টিমিটারে নিতে 2.54 দিয়ে গুণ করতে হয়।',
      stepDerivation: '12 × 2.54 cm = 30.48 cm।',
      distractorAnalysis: {
        opt_1_6_10b: 'এটি 10 ইঞ্চির মান।',
        opt_1_6_10c: 'এখানে গুণের বদলে যোগ করা হয়েছে।',
        opt_1_6_10d: 'এখানে গুণের বদলে 2.54 দিয়ে ভাগ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 20,
      },
      proTipShortcut: 'এক ফুট স্কেল প্রায় 30 cm, মনে রাখলে উত্তর যাচাই করা সহজ।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_6_cq_3',
    topicId: 'top_ssc_physics_ch1_6',
    type: 'CQ_CREATIVE',
    stem: `একটি দেয়াশলাইয়ের বাক্স দুই বন্ধু মাপল। মিতা ব্যবহার করল স্লাইড ক্যালিপার্স (ক্ষুদ্রতম ভাগ 1 mm, ভার্নিয়ারে ১০ ভাগ), আর জয় ব্যবহার করল সাধারণ মিটার স্কেল।

| মাপ | মিতার প্রধান স্কেল | মিতার সমপাতন | জয়ের মাপ |
| :--- | :---: | :---: | :---: |
| দৈর্ঘ্য | 4.8 cm | 6 | 4.9 cm |
| প্রস্থ | 3.5 cm | 4 | 3.5 cm |
| উচ্চতা | 1.3 cm | 2 | 1.3 cm |

জয় বলল, “আমার মাপেও আয়তন প্রায় একই আসে, তাই কোন যন্ত্রে মাপলাম তাতে কিছু যায় আসে না।”`,
    options: null,
    explanation: {
      directAnswer: 'মিতার মাপ 4.86, 3.54 ও 1.32 cm, আয়তন 22.71 cm³; জয়ের আয়তন 22.30 cm³, প্রায় 1.8% কম। মোটামুটি কাজে স্কেল চলে, কিন্তু সূক্ষ্ম কাজে যন্ত্রের পার্থক্য গুরুত্বপূর্ণ, তাই জয়ের কথা সব ক্ষেত্রে ঠিক নয়।',
      coreConcept: 'সূক্ষ্ম যন্ত্রে মাপলে প্রতিটি দৈর্ঘ্যের ত্রুটি কমে; আয়তনে তিনটি দৈর্ঘ্যের ত্রুটি একসঙ্গে জমা হয়।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৬',
        pageNumber: 25,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'VC = S/n বা ক্ষুদ্রতম ভাগ ও ভাগসংখ্যার অনুপাত লিখলে ১।' },
      kha: { mark: 2, criteria: 'কাছের দাগ নিলে মাপ বেশি হয়ে যেতে পারে তা বললে ১; বাকি অংশ ভার্নিয়ার থেকে আসে তা বললে আরও ১।' },
      ga: { mark: 3, criteria: 'VC = 0.01 cm পেলে ১; তিনটি মাপ ঠিক পেলে ১; আয়তন ≈ 22.71 cm³ পেলে ১।' },
      gha: { mark: 4, criteria: 'জয়ের আয়তন ≈ 22.30 cm³ পেলে ১; পার্থক্যের শতকরা ≈ 1.8% পেলে ১; কোন কাজে কোনটি চলে তার যুক্তি ১; জয়ের কথার সিদ্ধান্ত ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // 1.7 পরিমাপের ত্রুটি ও নির্ভুলতা [top_ssc_physics_ch1_7]
  {
    id: 'q_ch1_7_mcq_8',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'MCQ',
    stem: 'একটি দণ্ডের দৈর্ঘ্য (10 ± 0.1) cm। আপেক্ষিক ত্রুটি শতকরায় কত?',
    options: [
      { id: 'opt_1_7_8a', text: '1%', isCorrect: true },
      { id: 'opt_1_7_8b', text: '0.1%', isCorrect: false },
      { id: 'opt_1_7_8c', text: '10%', isCorrect: false },
      { id: 'opt_1_7_8d', text: '0.01%', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 1%।',
      coreConcept: 'শতকরা ত্রুটি = (চূড়ান্ত ত্রুটি / পরিমাপ করা মান) × 100%।',
      stepDerivation: '0.1/10 × 100% = 0.01 × 100% = 1%।',
      distractorAnalysis: {
        opt_1_7_8b: 'এখানে চূড়ান্ত ত্রুটির সংখ্যাটিই শতকরা ধরা হয়েছে।',
        opt_1_7_8c: 'দশমিক এক ঘর ভুল হয়েছে।',
        opt_1_7_8d: '0.01 হলো আপেক্ষিক ত্রুটি; 100% দিয়ে গুণ করা হয়নি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 27,
      },
      proTipShortcut: '10-এর 1 শতাংশ = 0.1।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_7_mcq_9',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'MCQ',
    stem: '20 cm বাহুর একটি বর্গাকার টাইল মিলিমিটার স্কেলে মাপা হলো, চূড়ান্ত ত্রুটি 0.05 cm। ক্ষেত্রফলের ত্রুটি প্রায় কত শতাংশ?',
    options: [
      { id: 'opt_1_7_9a', text: '0.5%', isCorrect: true },
      { id: 'opt_1_7_9b', text: '0.25%', isCorrect: false },
      { id: 'opt_1_7_9c', text: '0.75%', isCorrect: false },
      { id: 'opt_1_7_9d', text: '5%', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0.5%।',
      coreConcept: 'আগে বাহুর আপেক্ষিক ত্রুটি বের করে তাকে প্রায় দুই গুণ করলেই ক্ষেত্রফলের ত্রুটি পাওয়া যায়।',
      stepDerivation: `১. বাহুর ত্রুটি = 0.05/20 = 0.0025 = 0.25%।
২. সর্বোচ্চ ক্ষেত্রফল = 20.05² = 402.0025 cm²।
৩. ত্রুটি = 2.0025/400 = 0.50%।`,
      distractorAnalysis: {
        opt_1_7_9b: 'এটি শুধু বাহুর ত্রুটি।',
        opt_1_7_9c: 'এটি তিন গুণ, আয়তনের জন্য প্রযোজ্য।',
        opt_1_7_9d: 'দশমিক এক ঘর ভুল হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 28,
      },
      proTipShortcut: '0.25% × 2 = 0.5%।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_7_mcq_10',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'MCQ',
    stem: 'পরিমাপে ত্রুটি সম্পর্কে কোন কথাটি ঠিক?',
    options: [
      { id: 'opt_1_7_10a', text: 'যত্ন নিলে ত্রুটি কমে, কিন্তু একেবারে শূন্য হয় না', isCorrect: true },
      { id: 'opt_1_7_10b', text: 'ভালো যন্ত্রে মাপলে ত্রুটি একেবারে থাকে না', isCorrect: false },
      { id: 'opt_1_7_10c', text: 'ত্রুটি থাকলে মাপটি অবশ্যই ফেলে দিতে হয়', isCorrect: false },
      { id: 'opt_1_7_10d', text: 'ত্রুটি শুধু দৈর্ঘ্য মাপার ক্ষেত্রেই ঘটে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: যত্ন নিলে ত্রুটি কমে, কিন্তু একেবারে শূন্য হয় না।',
      coreConcept: 'যেকোনো পরিমাপক যন্ত্রের একটি সূক্ষ্মতার সীমা আছে। তাই কিছু ত্রুটি থাকা স্বাভাবিক; কত ত্রুটি আছে তা জানানোই গুরুত্বপূর্ণ।',
      stepDerivation: `১. স্কেলের ক্ষুদ্রতম ভাগের চেয়ে ছোট মান পড়া যায় না।
২. ভালো যন্ত্রে এই সীমা ছোট হয়, শূন্য হয় না।
৩. তাই বিজ্ঞানে মাপের সঙ্গে ± দিয়ে ত্রুটি লেখা হয়।`,
      distractorAnalysis: {
        opt_1_7_10b: 'ভালো যন্ত্রেরও ন্যূনাঙ্ক আছে, তাই সামান্য ত্রুটি থাকবেই।',
        opt_1_7_10c: 'ত্রুটির পরিমাণ জানা থাকলে মাপটি কাজে লাগে।',
        opt_1_7_10d: 'ভর, সময়, তাপমাত্রা, সব পরিমাপেই ত্রুটি হয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 26,
      },
      proTipShortcut: 'ত্রুটি লুকিয়ো না, ± দিয়ে লেখো।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch1_7_cq_3',
    topicId: 'top_ssc_physics_ch1_7',
    type: 'CQ_CREATIVE',
    stem: 'একজন শিক্ষার্থী মিলিমিটার দাগ কাটা স্কেলে একটি কাঠের ব্লক মেপে পেল: দৈর্ঘ্য 10.0 cm, প্রস্থ 5.0 cm, উচ্চতা 2.0 cm। প্রতিটি মাপে চূড়ান্ত ত্রুটি 0.05 cm। তার বন্ধু পরামর্শ দিল, “তিনটি মাপই ক্যালিপার্সে আবার নেওয়ার সময় না থাকলে শুধু উচ্চতাটা নাও, তাতেই আয়তনের ত্রুটি অর্ধেকের নিচে নামবে।” ক্যালিপার্সে চূড়ান্ত ত্রুটি 0.005 cm।',
    options: null,
    explanation: {
      directAnswer: 'দৈর্ঘ্য, প্রস্থ ও উচ্চতার ত্রুটি 0.5%, 1% ও 2.5%। আয়তনের ত্রুটি প্রায় 4.0%; শুধু উচ্চতা ক্যালিপার্সে মাপলে তা প্রায় 1.8% হয়, তাই পরামর্শটি ঠিক।',
      coreConcept: 'একই চূড়ান্ত ত্রুটিতে ছোট মাপের আপেক্ষিক ত্রুটি বড় হয়; তাই ছোট মাপটি সূক্ষ্ম যন্ত্রে নিলে আয়তনের ত্রুটি সবচেয়ে বেশি কমে।',
      stepDerivation: '',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'প্রথম অধ্যায়: ভৌত রাশি এবং তাদের পরিমাপ · ১.৭',
        pageNumber: 28,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'সূত্র বা অনুপাত ঠিক লিখলে ১।' },
      kha: { mark: 2, criteria: 'একই ত্রুটি বড় মাপের ছোট অংশ, ছোট মাপের বড় অংশ তা বললে ১; উদাহরণে আরও ১।' },
      ga: { mark: 3, criteria: 'দৈর্ঘ্য, প্রস্থ ও উচ্চতার শতকরা ত্রুটির প্রতিটিতে ১ করে।' },
      gha: { mark: 4, criteria: 'স্কেলে আয়তনের ত্রুটি ≈ 4.0% পেলে ১; ক্যালিপার্সে উচ্চতা নিলে ≈ 1.8% পেলে ১; উচ্চতা বেছে নেওয়ার কারণ ১; পরামর্শের সিদ্ধান্ত ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
