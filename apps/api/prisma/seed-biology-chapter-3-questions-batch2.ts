import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter3QuestionsBatch2: QuestionData[] = [
  // =========================================================================
  // Topic 3.2: ক্রোমোজোম রূপ (V, L, J, I) ও অ্যানাফেজ চলন [top_ssc_biology_ch3_2]
  // =========================================================================
  {
    id: "q_bio_3_29",
    topicId: "top_ssc_biology_ch3_2",
    type: "MCQ",
    stem: "অ্যানাফেজ ধাপে সেন্ট্রোমিয়ার ঠিক মাঝখানে অবস্থান করলে ক্রোমোজোমটি দেখতে ইংরেজি কোন অক্ষরের মতো দেখায়?",
    options: [
      { id: "opt_bio_3_29_a", text: "ইংরেজি V অক্ষরের মতো", isCorrect: true },
      { id: "opt_bio_3_29_b", text: "ইংরেজি L অক্ষরের মতো", isCorrect: false },
      { id: "opt_bio_3_29_c", text: "ইংরেজি J অক্ষরের মতো", isCorrect: false },
      { id: "opt_bio_3_29_d", text: "ইংরেজি I অক্ষরের মতো", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ইংরেজি V অক্ষরের মতো।",
      coreConcept: "সেন্ট্রোমিয়ার ক্রোমোজোমের ঠিক মাঝখানে অবস্থান করলে তাকে মেটাসেন্ট্রিক ক্রোমোজোম বলে। অ্যানাফেজ চলনে সেন্ট্রোমিয়ার মেরুর দিকে এগিয়ে যাওয়ার সময় দুটি সমান বাহু পেছনে বেঁকে গিয়ে ইংরেজি 'V' অক্ষরের রূপ নেয় (পৃষ্ঠা ৫৫)।",
      distractorAnalysis: {
        opt_bio_3_29_b: "L অক্ষরের মতো দেখায় সাব-মেটাসেন্ট্রিক ক্রোমোজোম, যেখানে সেন্ট্রোমিয়ার মাঝখানের কিছুটা পাশে থাকে।",
        opt_bio_3_29_c: "J অক্ষরের মতো দেখায় অ্যাক্রোসেন্ট্রিক ক্রোমোজোম, যেখানে সেন্ট্রোমিয়ার প্রান্তের খুব কাছে থাকে।",
        opt_bio_3_29_d: "I অক্ষরের মতো দেখায় টেলোসেন্ট্রিক ক্রোমোজোম, যেখানে সেন্ট্রোমিয়ার একেবারে শেষ প্রান্তে থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 55
      },
      proTipShortcut: "Meta = মাঝখান = সমান সমান দুই বাহু = ইংরেজি V!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_30",
    topicId: "top_ssc_biology_ch3_2",
    type: "MCQ",
    stem: "যে ক্রোমোজোমের সেন্ট্রোমিয়ার এক প্রান্তের খুব কাছাকাছি অবস্থিত তাকে কী বলা হয়?",
    options: [
      { id: "opt_bio_3_30_a", text: "মেটাসেন্ট্রিক", isCorrect: false },
      { id: "opt_bio_3_30_b", text: "সাবমেটাসেন্ট্রিক", isCorrect: false },
      { id: "opt_bio_3_30_c", text: "অ্যাক্রোসেন্ট্রিক", isCorrect: true },
      { id: "opt_bio_3_30_d", text: "টেলোসেন্ট্রিক", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যাক্রোসেন্ট্রিক।",
      coreConcept: "সেন্ট্রোমিয়ার প্রান্তের খুব কাছাকাছি থাকলে তাকে অ্যাক্রোসেন্ট্রিক (Acrocentric) বলে এবং অ্যানাফেজ চলনে এটি ইংরেজি 'J' অক্ষরের মতো দেখায় (পৃষ্ঠা ৫৫)।",
      distractorAnalysis: {
        opt_bio_3_30_a: "মেটাসেন্ট্রিকের সেন্ট্রোমিয়ার ঠিক মাঝখানে থাকে (V)।",
        opt_bio_3_30_b: "সাবমেটাসেন্ট্রিকের সেন্ট্রোমিয়ার মাঝখান থেকে সামান্য একপাশে থাকে (L)।",
        opt_bio_3_30_d: "টেলোসেন্ট্রিকের সেন্ট্রোমিয়ার একেবারে শেষ প্রান্তে থাকে (I)।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 55
      },
      proTipShortcut: "Acro = প্রান্তের নিকটবর্তী = J আকৃতি!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_31",
    topicId: "top_ssc_biology_ch3_2",
    type: "MCQ",
    stem: "ইংরেজি 'I' বা সোজা দণ্ডের মতো দেখায় নিচের কোন ক্রোমোজোমটি?",
    options: [
      { id: "opt_bio_3_31_a", text: "মেটাসেন্ট্রিক", isCorrect: false },
      { id: "opt_bio_3_31_b", text: "সাবমেটাসেন্ট্রিক", isCorrect: false },
      { id: "opt_bio_3_31_c", text: "অ্যাক্রোসেন্ট্রিক", isCorrect: false },
      { id: "opt_bio_3_31_d", text: "টেলোসেন্ট্রিক", isCorrect: true }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: টেলোসেন্ট্রিক।",
      coreConcept: "সেন্ট্রোমিয়ার একেবারে ক্রোমোজোমের শেষ প্রান্তে অবস্থিত হলে তাকে টেলোসেন্ট্রিক বলে। অ্যানাফেজে এটি ইংরেজি 'I' বর্ণের মতো দেখায় (পৃষ্ঠা ৫৫)।",
      distractorAnalysis: {
        opt_bio_3_31_a: "মেটাসেন্ট্রিক V আকৃতির।",
        opt_bio_3_31_b: "সাবমেটাসেন্ট্রিক L আকৃতির।",
        opt_bio_3_31_c: "অ্যাক্রোসেন্ট্রিক J আকৃতির।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 55
      },
      proTipShortcut: "Telo = প্রান্ত (Terminal) = সোজা লাঠির মতো I!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_32",
    topicId: "top_ssc_biology_ch3_2",
    type: "MCQ",
    stem: "অ্যানাফেজ পর্যায়ের শেষের দিকে অপত্য ক্রোমোজোমসমূহের কোন পরিবর্তনটি লক্ষ্য করা যায়?",
    options: [
      { id: "opt_bio_3_32_a", text: "ক্রোমোজোমের দৈর্ঘ্য বৃদ্ধি পেতে থাকে", isCorrect: true },
      { id: "opt_bio_3_32_b", text: "ক্রোমোজোম আরও খাটো ও মোটা হতে থাকে", isCorrect: false },
      { id: "opt_bio_3_32_c", text: "বিভক্ত সেন্ট্রোমিয়ার আবার যুক্ত হয়", isCorrect: false },
      { id: "opt_bio_3_32_d", text: "নিউক্লিয়ার মেমব্রেন বিলুপ্ত হতে শুরু করে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্রোমোজোমের দৈর্ঘ্য বৃদ্ধি পেতে থাকে।",
      coreConcept: "অ্যানাফেজ পর্যায়ের শেষের দিকে অপত্য ক্রোমোজোমগুলো স্পিন্ডল যন্ত্রের দুই মেরুপ্রান্তে অবস্থান নেয় এবং ক্রোমোজোমের দৈর্ঘ্য বৃদ্ধি পেতে থাকে (পৃষ্ঠা ৫৫)।",
      distractorAnalysis: {
        opt_bio_3_32_b: "সর্বাধিক মোটা ও খাটো থাকে মেটাফেজে, অ্যানাফেজের শেষে ক্রোমোজোম সরু ও লম্বা হতে শুরু করে।",
        opt_bio_3_32_c: "বিভক্ত সেন্ট্রোমিয়ার আর কখনই পুনরায় যুক্ত হয় না।",
        opt_bio_3_32_d: "নিউক্লিয়ার মেমব্রেনের বিলুপ্তি শুরু হয় প্রো-মেটাফেজে এবং মেটাফেজে তা সম্পূর্ণ হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 55
      },
      proTipShortcut: "মেরুতে পৌঁছালেই ক্রোমোজোমের সংকোচন শেষ এবং দৈর্ঘ্য বৃদ্ধি শুরু!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_33",
    topicId: "top_ssc_biology_ch3_2",
    type: "MCQ",
    stem: "অ্যানাফেজে অপত্য ক্রোমোজোমকে মেরুর দিকে নিয়ে যায় স্পিন্ডল যন্ত্রের কোন তন্তু?",
    options: [
      { id: "opt_bio_3_33_a", text: "আকর্ষণ তন্তু", isCorrect: true },
      { id: "opt_bio_3_33_b", text: "মেরু থেকে মেরু পর্যন্ত বিস্তৃত তন্তু", isCorrect: false },
      { id: "opt_bio_3_33_c", text: "অ্যাস্টার-রে", isCorrect: false },
      { id: "opt_bio_3_33_d", text: "কোষপ্রাচীরের সেলুলোজ তন্তু", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আকর্ষণ তন্তু।",
      coreConcept: "প্রো-মেটাফেজে আকর্ষণ তন্তু (ক্রোমোজোমাল তন্তু) সেন্ট্রোমিয়ারের সাথে যুক্ত হয়। অ্যানাফেজে এই তন্তুর টানেই সেন্ট্রোমিয়ার আগে ও বাহু পেছনে রেখে অপত্য ক্রোমোজোম মেরুর দিকে যায়।",
      distractorAnalysis: {
        opt_bio_3_33_b: "মেরু থেকে মেরু পর্যন্ত বিস্তৃত তন্তু স্পিন্ডলের কাঠামো ধরে রাখে, কিন্তু সেন্ট্রোমিয়ারের সাথে যুক্ত থাকে না।",
        opt_bio_3_33_c: "অ্যাস্টার-রে প্রাণিকোষের সেন্ট্রিওলের চারদিকে বিচ্ছুরিত রশ্মি; ক্রোমোজোমের সাথে যুক্ত নয়।",
        opt_bio_3_33_d: "সেলুলোজ তন্তু উদ্ভিদের কোষপ্রাচীরের উপাদান, স্পিন্ডল যন্ত্রের নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 54
      },
      proTipShortcut: "যে তন্তু সেন্ট্রোমিয়ার ধরে, সেই তন্তুই টানে = আকর্ষণ তন্তু।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_34",
    topicId: "top_ssc_biology_ch3_2",
    type: "MCQ",
    stem: "সাবমেটাসেন্ট্রিক ক্রোমোজোমে বাহু দুটির দৈর্ঘ্য কেমন হয়?",
    options: [
      { id: "opt_bio_3_34_a", text: "উভয় বাহু সম্পূর্ণ সমান", isCorrect: false },
      { id: "opt_bio_3_34_b", text: "একটি বাহু অন্যটির চেয়ে কিছুটা ছোট", isCorrect: true },
      { id: "opt_bio_3_34_c", text: "একটি বাহু অতি ক্ষুদ্র", isCorrect: false },
      { id: "opt_bio_3_34_d", text: "কেবল একটি বাহু থাকে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: একটি বাহু অন্যটির চেয়ে কিছুটা ছোট।",
      coreConcept: "সাবমেটাসেন্ট্রিক ক্রোমোজোমে সেন্ট্রোমিয়ার মাঝখান থেকে কিছুটা একপাশে সরে থাকায় একটি বাহু সামান্য বড় এবং অপর বাহুটি সামান্য ছোট হয়, যা ইংরেজি L অক্ষরের রূপ দেয়।",
      distractorAnalysis: {
        opt_bio_3_34_a: "সমান বাহু থাকে মেটাসেন্ট্রিকে (V)।",
        opt_bio_3_34_c: "একটি বাহু অতি ক্ষুদ্র হয় অ্যাক্রোসেন্ট্রিকে (J)।",
        opt_bio_3_34_d: "কেবল একটি বাহু দেখা যায় টেলোসেন্ট্রিকে (I)।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 55
      },
      proTipShortcut: "Sub-meta = কিছুটা অসম বাহু = L আকৃতি!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_35",
    topicId: "top_ssc_biology_ch3_2",
    type: "CQ_CREATIVE",
    stem: "শ্রেণিকক্ষে দলগত কাজ করার সময় শিক্ষক শিক্ষার্থীদের রঙিন সুতা দিয়ে ক্রোমোজোমের মেটাফেজ ও অ্যানাফেজ মডেল তৈরি করতে বললেন। সুমাইয়ার দল দুটি সমান সুতার মাঝখানে গিঁট দিল; কিন্তু তানিয়ার দল এক প্রান্তের খুব কাছে গিঁট দিল। পরে তারা গিঁট বরাবর সুতা দুটি আলাদা করে অ্যানাফেজ চলন প্রদর্শন করল।",
    options: null,
    explanation: {
      directAnswer: "গ: সুমাইয়ার মডেল মেটাসেন্ট্রিক (V), তানিয়ার মডেল অ্যাক্রোসেন্ট্রিক (J)। ঘ: গিঁটের অবস্থান বদলে একই পদ্ধতিতে V, L, J ও I চারটি রূপই দেখানো যায়।",
      coreConcept: "পাঠ্যবইয়ের দলগত কাজ অনুসারে সুতার সাহায্যে সেন্ট্রোমিয়ারের অবস্থানভিত্তিক ক্রোমোজোমের ৪টি রূপ নির্মাণ ও বিশ্লেষণ।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 56
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "সেন্ট্রোমিয়ার ঠিক মাঝখানে থাকার কথা লিখলে ১" },
      kha: { mark: 2, criteria: "আকর্ষণ তন্তু সেন্ট্রোমিয়ারে যুক্ত ১; তাই বাহু অনুগামী হওয়ার ব্যাখ্যা ১" },
      ga: { mark: 3, criteria: "দুটি মডেলের নাম শনাক্ত ১; বাহু ও আকৃতির সঠিক তুলনা ২" },
      gha: { mark: 4, criteria: "চারটি রূপের গিঁটের অবস্থান ২; গিঁট বরাবর কেটে অ্যানাফেজ দেখানো ১; মডেলের মূল্যায়ন ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 3.4: অনিয়ন্ত্রিত মাইটোসিস, টিউমার ও ক্যান্সার [top_ssc_biology_ch3_4]
  // =========================================================================
  {
    id: "q_bio_3_36",
    topicId: "top_ssc_biology_ch3_4",
    type: "MCQ",
    stem: "স্বাভাবিক কোষ বিভাজনের অভ্যন্তরীণ নিয়ন্ত্রণ ব্যবস্থা নষ্ট হলে নিচের কোনটি সৃষ্টি হয়?",
    options: [
      { id: "opt_bio_3_36_a", text: "টিউমার", isCorrect: true },
      { id: "opt_bio_3_36_b", text: "জাইগোট", isCorrect: false },
      { id: "opt_bio_3_36_c", text: "পরাগরেণু", isCorrect: false },
      { id: "opt_bio_3_36_d", text: "ক্লোরোপ্লাস্ট", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: টিউমার।",
      coreConcept: "কোনো কারণে কোষ বিভাজনের নিয়ন্ত্রণ নষ্ট হয়ে গেলে অস্বাভাবিকভাবে কোষ বিভাজন চলতে থাকে। এর ফলে অস্বাভাবিক স্ফীত কোষপিণ্ড বা টিউমার সৃষ্টি হয় (পৃষ্ঠা ৫৮)।",
      distractorAnalysis: {
        opt_bio_3_36_b: "জাইগোট হলো স্বাভাবিক যৌন জননের ফল।",
        opt_bio_3_36_c: "পরাগরেণু মিয়োসিসের মাধ্যমে তৈরি স্বাভাবিক হ্যাপ্লয়েড রেণু।",
        opt_bio_3_36_d: "ক্লোরোপ্লাস্ট সালোকসংশ্লেষণকারী অঙ্গাণু।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২",
        pageNumber: 58
      },
      proTipShortcut: "অনিয়ন্ত্রিত বিভাজন = পিণ্ডাকার কোষপুঞ্জ বা টিউমার!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_37",
    topicId: "top_ssc_biology_ch3_4",
    type: "MCQ",
    stem: "পাঠ্যবই অনুযায়ী প্রাণঘাতী ক্ষতিকর টিউমারকে কী বলা হয়?",
    options: [
      { id: "opt_bio_3_37_a", text: "ক্যান্সার (Cancer)", isCorrect: true },
      { id: "opt_bio_3_37_b", text: "পলিপ", isCorrect: false },
      { id: "opt_bio_3_37_c", text: "বেনাইন টিউমার", isCorrect: false },
      { id: "opt_bio_3_37_d", text: "সিস্ট", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্যান্সার (Cancer)।",
      coreConcept: "পাঠ্যবইয়ের পৃষ্ঠা ৫৮ অনুসারে টিউমার প্রাণঘাতী হলে তাকে ক্যান্সার বলে।",
      distractorAnalysis: {
        opt_bio_3_37_b: "পলিপ হলো শ্লৈষ্মিক ঝিল্লির ছোট নির্দোষ উপবৃদ্ধি।",
        opt_bio_3_37_c: "বেনাইন টিউমার প্রাণঘাতী নয় এবং দেহের অন্যান্য অঙ্গে ছড়ায় না।",
        opt_bio_3_37_d: "সিস্ট হলো তরলপূর্ণ থলি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২",
        pageNumber: 58
      },
      proTipShortcut: "প্রাণঘাতী ক্ষতিকর টিউমার = ক্যান্সার!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_38",
    topicId: "top_ssc_biology_ch3_4",
    type: "MCQ",
    stem: "যেসব রাসায়নিক উপাদান বা বাহ্যিক প্রভাবক জীবকোষে ক্যান্সার সৃষ্টিতে ভূমিকা রাখে তাদের কী বলে?",
    options: [
      { id: "opt_bio_3_38_a", text: "অ্যালার্জেন", isCorrect: false },
      { id: "opt_bio_3_38_b", text: "কার্সিনোজেন (Carcinogen)", isCorrect: true },
      { id: "opt_bio_3_38_c", text: "অ্যান্টিবডি", isCorrect: false },
      { id: "opt_bio_3_38_d", text: "হরমোন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কার্সিনোজেন (Carcinogen)।",
      coreConcept: "ক্যান্সার উৎপাদক পদার্থসমূহকে কার্সিনোজেন বলা হয়। যেমন তামাকের বিষাক্ত টার, আর্সেনিক ও ক্ষতিকর অতিবেগুনি রশ্মি।",
      distractorAnalysis: {
        opt_bio_3_38_a: "অ্যালার্জেন অ্যালার্জি তৈরি করে, সরাসরি ক্যান্সার নয়।",
        opt_bio_3_38_c: "অ্যান্টিবডি রোগ প্রতিরোধে কাজ করে।",
        opt_bio_3_38_d: "হরমোন জৈব রাসায়নিক বার্তাবাহক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২ (পরিপূরক)",
        pageNumber: 58
      },
      proTipShortcut: "Carcinoma (ক্যান্সার) তৈরি করে = Carcinogen!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_39",
    topicId: "top_ssc_biology_ch3_4",
    type: "MCQ",
    stem: "ম্যালিগন্যান্ট টিউমারের অন্যতম প্রধান জীবনঘাতী বৈশিষ্ট্য কোনটি?",
    options: [
      { id: "opt_bio_3_39_a", text: "একটি নির্দিষ্ট পর্দা দিয়ে আবৃত থাকে", isCorrect: false },
      { id: "opt_bio_3_39_b", text: "আশপাশের টিস্যু আক্রমণ করে ও দেহে ছড়ায়", isCorrect: true },
      { id: "opt_bio_3_39_c", text: "এর কোষে কোনো নিউক্লিয়াস থাকে না", isCorrect: false },
      { id: "opt_bio_3_39_d", text: "কোষ বিভাজনের হার অত্যন্ত ধীরগতির হয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আশপাশের টিস্যু আক্রমণ করে ও দেহে ছড়ায়।",
      coreConcept: "ম্যালিগন্যান্ট টিউমারের কোষগুলো স্বাভাবিক কলা ধ্বংস করে এবং রক্ত বা লসিকার মাধ্যমে অন্যান্য অঙ্গে ছড়িয়ে পড়ে (মেটাস্ট্যাসিস), যা বেনাইন টিউমারে ঘটে না।",
      distractorAnalysis: {
        opt_bio_3_39_a: "নির্দিষ্ট পর্দায় আবৃত থাকা বেনাইন টিউমারের বৈশিষ্ট্য।",
        opt_bio_3_39_c: "ম্যালিগন্যান্ট কোষে বিশৃঙ্খল নিউক্লিয়াস থাকে।",
        opt_bio_3_39_d: "ম্যালিগন্যান্ট টিউমারে কোষ বিভাজনের হার অত্যন্ত দ্রুত ও অস্বাভাবিক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২ (পরিপূরক)",
        pageNumber: 58
      },
      proTipShortcut: "Malignant = আগ্রাসী, ছড়িয়ে পড়া ক্যান্সার!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_40",
    topicId: "top_ssc_biology_ch3_4",
    type: "MCQ",
    stem: "নিচের কোন ভাইরাসটি কোষে অনিয়ন্ত্রিত বিভাজন উস্কে দিয়ে জরায়ু-মুখের ক্যান্সার সৃষ্টিতে ভূমিকা রাখে?",
    options: [
      { id: "opt_bio_3_40_a", text: "টিএমভি (TMV)", isCorrect: false },
      { id: "opt_bio_3_40_b", text: "হিউম্যান প্যাপিলোমা ভাইরাস (HPV)", isCorrect: true },
      { id: "opt_bio_3_40_c", text: "টি-২ ফাজ", isCorrect: false },
      { id: "opt_bio_3_40_d", text: "ইনফ্লুয়েঞ্জা ভাইরাস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হিউম্যান প্যাপিলোমা ভাইরাস (HPV)।",
      coreConcept: "প্যাপিলোমা ভাইরাস মানবদেহের কোষে প্রবেশ করে স্বাভাবিক কোষচক্রের নিয়ন্ত্রণ নষ্ট করে এবং টিউমার ও ক্যান্সার সৃষ্টিতে ভূমিকা রাখে।",
      distractorAnalysis: {
        opt_bio_3_40_a: "টিএমভি হলো তামাকের মোজাইক রোগ সৃষ্টিকারী উদ্ভিদ ভাইরাস।",
        opt_bio_3_40_c: "টি-২ ফাজ ব্যাকটেরিয়া আক্রমণকারী ভাইরাস।",
        opt_bio_3_40_d: "ইনফ্লুয়েঞ্জা ভাইরাস ফ্লু বা সাধারণ সর্দি-কাশি ঘটায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২ (পরিপূরক)",
        pageNumber: 58
      },
      proTipShortcut: "HPV = Human Papilloma Virus → অনকোজেনিক ভাইরাস!"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_41",
    topicId: "top_ssc_biology_ch3_4",
    type: "MCQ",
    stem: "সূর্যের আলোর কোন ক্ষতিকর উপাদানটি ত্বকের কোষে মিউটেশন ঘটিয়ে ক্যান্সার ঝুঁকি বাড়ায়?",
    options: [
      { id: "opt_bio_3_41_a", text: "দৃশ্যমান লাল আলো", isCorrect: false },
      { id: "opt_bio_3_41_b", text: "অতিবেগুনি রশ্মি (UV rays)", isCorrect: true },
      { id: "opt_bio_3_41_c", text: "অবলোহিত রশ্মি (IR rays)", isCorrect: false },
      { id: "opt_bio_3_41_d", text: "বেতার তরঙ্গ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অতিবেগুনি রশ্মি (UV rays)।",
      coreConcept: "অতিবেগুনি রশ্মি DNA-র গঠন ক্ষতিগ্রস্ত করে মিউটেশন ঘটাতে পারে। এতে কোষ বিভাজনের নিয়ন্ত্রণ নষ্ট হলে ত্বকের ক্যান্সার হতে পারে।",
      distractorAnalysis: {
        opt_bio_3_41_a: "দৃশ্যমান আলো ক্ষতিকর নয়, সালোকসংশ্লেষণে ব্যবহৃত হয়।",
        opt_bio_3_41_c: "অবলোহিত রশ্মি প্রধানত তাপীয় অনুভূতি সৃষ্টি করে।",
        opt_bio_3_41_d: "বেতার তরঙ্গ কম শক্তির দীর্ঘ তরঙ্গ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২ (পরিপূরক)",
        pageNumber: 58
      },
      proTipShortcut: "UV rays = ডিএনএ বিকৃতি ও মিউটেশনের কারণ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_42",
    topicId: "top_ssc_biology_ch3_4",
    type: "MCQ",
    stem: "ধূমপান ও জর্দা সেবনে ফুসফুস ও মুখের ক্যান্সারের জন্য তামাকের কোন উপাদান প্রধানত দায়ী?",
    options: [
      { id: "opt_bio_3_42_a", text: "ধোঁয়ার জলীয় বাষ্প", isCorrect: false },
      { id: "opt_bio_3_42_b", text: "টার ও অন্যান্য কার্সিনোজেন", isCorrect: true },
      { id: "opt_bio_3_42_c", text: "তামাকপাতার ক্লোরোফিল", isCorrect: false },
      { id: "opt_bio_3_42_d", text: "ধোঁয়ার কার্বন ডাই-অক্সাইড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: টার ও অন্যান্য কার্সিনোজেন।",
      coreConcept: "তামাকে থাকা টার ও অন্যান্য কার্সিনোজেন DNA-র ক্ষতি করে কোষ বিভাজনের নিয়ন্ত্রণ নষ্ট করে। নিকোটিন মূলত আসক্তি সৃষ্টি করে, ফলে মানুষ বারবার এসব কার্সিনোজেনের সংস্পর্শে আসে।",
      distractorAnalysis: {
        opt_bio_3_42_a: "জলীয় বাষ্প DNA-র ক্ষতি করে না।",
        opt_bio_3_42_c: "ক্লোরোফিল উদ্ভিদের সবুজ রঞ্জক; এটি কার্সিনোজেন নয়।",
        opt_bio_3_42_d: "কার্বন ডাই-অক্সাইড শ্বাসকষ্ট বাড়াতে পারে, কিন্তু ক্যান্সার সৃষ্টি করে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২ (পরিপূরক)",
        pageNumber: 58
      },
      proTipShortcut: "নিকোটিন = আসক্তি; টার ও অন্যান্য কার্সিনোজেন = ক্যান্সার।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_43",
    topicId: "top_ssc_biology_ch3_4",
    type: "MCQ",
    stem: "ক্যান্সার কোষের অস্বাভাবিক আচরণের অন্যতম প্রমাণ কোনটি?",
    options: [
      { id: "opt_bio_3_43_a", text: "আয়ু শেষে কোষগুলো স্বাভাবিকভাবে মারা যায়", isCorrect: false },
      { id: "opt_bio_3_43_b", text: "নিয়ন্ত্রণ সংকেত উপেক্ষা করে অবিরাম বিভাজিত হয়", isCorrect: true },
      { id: "opt_bio_3_43_c", text: "এদের কোষে মাইটোসিস ঘটে না", isCorrect: false },
      { id: "opt_bio_3_43_d", text: "এরা স্পিন্ডল তন্তু তৈরি করতে পারে না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: নিয়ন্ত্রণ সংকেত উপেক্ষা করে অবিরাম বিভাজিত হয়।",
      coreConcept: "ক্যান্সার কোষের বিভাজন কোনো জৈবিক নিয়ন্ত্রণের তোয়াক্কা করে না; এরা পুষ্টি শোষণ করে অস্বাভাবিক দ্রুততায় সংখ্যাবৃদ্ধি চালিয়ে যায়।",
      distractorAnalysis: {
        opt_bio_3_43_a: "স্বাভাবিক কোষই আয়ু শেষে মারা যায়; ক্যান্সার কোষে এই নিয়ম ভেঙে পড়ে।",
        opt_bio_3_43_c: "ক্যান্সার কোষে মাইটোসিস বন্ধ হয় না, বরং অনিয়ন্ত্রিতভাবে চলতে থাকে।",
        opt_bio_3_43_d: "এরা দ্রুত বিভাজনের জন্য স্পিন্ডল যন্ত্র ব্যবহার করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২ (পরিপূরক)",
        pageNumber: 58
      },
      proTipShortcut: "ক্যান্সার কোষ = নিয়ন্ত্রণহীন অবিরাম বিভাজনকারী অমর কোষ!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_44",
    topicId: "top_ssc_biology_ch3_4",
    type: "MCQ",
    stem: "নিচের কোন বক্তব্যটি বৈজ্ঞানিকভাবে সঠিক?",
    options: [
      { id: "opt_bio_3_44_a", text: "সব টিউমারই ক্যান্সার", isCorrect: false },
      { id: "opt_bio_3_44_b", text: "সব টিউমার ক্যান্সার নয়", isCorrect: true },
      { id: "opt_bio_3_44_c", text: "টিউমারে কোষ বিভাজন ঘটে না", isCorrect: false },
      { id: "opt_bio_3_44_d", text: "মাইটোসিস কখনো অনিয়ন্ত্রিত হয় না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সব টিউমার ক্যান্সার নয়।",
      coreConcept: "অনিয়ন্ত্রিত কোষ বিভাজনে টিউমার সৃষ্টি হয়; কেবল প্রাণঘাতী টিউমারকে ক্যান্সার বলে (পৃষ্ঠা ৫৮)। তাই টিউমার মানেই ক্যান্সার নয়।",
      distractorAnalysis: {
        opt_bio_3_44_a: "বেনাইন টিউমার ক্যান্সার নয়।",
        opt_bio_3_44_c: "টিউমার অনিয়ন্ত্রিত কোষ বিভাজনের মাধ্যমেই গড়ে ওঠে।",
        opt_bio_3_44_d: "মাইটোসিস নিয়ন্ত্রণহীন হয়ে টিউমার ও ক্যান্সার সৃষ্টি করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২",
        pageNumber: 58
      },
      proTipShortcut: "টিউমার দুই রকম: বেনাইন (নির্দোষ) ও ম্যালিগন্যান্ট (ক্যান্সার)!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_45",
    topicId: "top_ssc_biology_ch3_4",
    type: "CQ_CREATIVE",
    stem: "৫০ বছর বয়সী শওকত সাহেব দীর্ঘদিন ধরে নিয়মিত তামাক ও চুন দিয়ে জর্দা সেবন করতেন। সম্প্রতি তার গালে একটি শক্ত মাংসপিণ্ড দেখা দেয় এবং সেটি আশপাশের টিস্যু আক্রমণ করে ঘা সৃষ্টি করে। চিকিৎসক বায়োপসি পরীক্ষার পর জানালেন এটি একটি ক্ষতিকর ম্যালিগন্যান্ট টিউমার।",
    options: null,
    explanation: {
      directAnswer: "গ: কার্সিনোজেনের প্রভাবে কোষ বিভাজনের নিয়ন্ত্রণ নষ্ট হয়ে অনিয়ন্ত্রিত মাইটোসিসে টিউমার হয়েছে। ঘ: দীর্ঘদিনের জর্দা সেবন তাঁর ঝুঁকি অনেক বাড়িয়েছে; উক্তিটি বহুলাংশে যথার্থ।",
      coreConcept: "অনিয়ন্ত্রিত মাইটোসিস, টিউমারের শ্রেণিবিভাগ এবং কার্সিনোজেনের ভূমিকা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২ (পরিপূরক)",
        pageNumber: 58
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ক্যান্সার সৃষ্টিকারী পদার্থ বা প্রভাবক বললে ১" },
      kha: { mark: 2, criteria: "দুটি সঠিক পার্থক্যের জন্য ১ করে মোট ২" },
      ga: { mark: 3, criteria: "নিয়ন্ত্রণ নষ্ট হওয়া ১; অনিয়ন্ত্রিত মাইটোসিস ১; টিউমার সৃষ্টি ও উদ্দীপকের সাথে সংযোগ ১" },
      gha: { mark: 4, criteria: "তামাকের কার্সিনোজেন ও ক্ষতি ২; অন্য কারণ বা প্রতিরোধ বিবেচনা ১; যুক্তিসহ সিদ্ধান্ত ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_46",
    topicId: "top_ssc_biology_ch3_4",
    type: "CQ_CREATIVE",
    stem: "(পাঠ্যবইয়ের ৬৩ পৃষ্ঠার সৃজনশীল প্রশ্ন অবলম্বনে) চিত্র A-তে একটি উদ্ভিদকোষ দেখানো হয়েছে, যার অপত্য ক্রোমোজোমগুলো দুই বিপরীত মেরুর দিকে সরে যাচ্ছে। চিত্র B-তে একজন মানুষের হাতে একটি অস্বাভাবিক উপবৃদ্ধি দেখা যাচ্ছে।",
    options: null,
    explanation: {
      directAnswer: "গ: চিত্র A হলো অ্যানাফেজ। ঘ: চিত্র B-এর উপবৃদ্ধি একটি টিউমার, যার কারণ অনিয়ন্ত্রিত মাইটোসিস; প্রাণঘাতী হলে তা ক্যান্সার।",
      coreConcept: "স্বাভাবিক মাইটোসিস বনাম অস্বাভাবিক অনিয়ন্ত্রিত কোষ বিভাজনের তুলনা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২ ও নমুনা প্রশ্ন",
        pageNumber: 63
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "বিভাজনের আগের প্রস্তুতি পর্যায় বললে ১" },
      kha: { mark: 2, criteria: "নিয়ন্ত্রিত থাকার কথা ১; নিয়ন্ত্রণ না থাকলে টিউমারের আশঙ্কা ১" },
      ga: { mark: 3, criteria: "অ্যানাফেজ শনাক্ত ১; সেন্ট্রোমিয়ার বিভাজন, মেরুমুখী চলন ও আকৃতির বর্ণনা ২" },
      gha: { mark: 4, criteria: "টিউমার শনাক্ত ১; স্বাভাবিক নিয়ন্ত্রিত বিভাজন ১; নিয়ন্ত্রণ নষ্ট হয়ে কোষ জমা ১; ক্যান্সারের সাথে সম্পর্কসহ সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 3.5: মিয়োসিস হ্রাসমূলক বিভাজন ও হ্যাপ্লয়েড-ডিপ্লয়েড চক্র [top_ssc_biology_ch3_5]
  // =========================================================================
  {
    id: "q_bio_3_47",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "মিয়োসিস কোষ বিভাজনের একটি সম্পূর্ণ চক্রে নিউক্লিয়াস ও ক্রোমোজোম যথাক্রমে কয়বার করে বিভাজিত হয়?",
    options: [
      { id: "opt_bio_3_47_a", text: "নিউক্লিয়াস একবার, ক্রোমোজোম দুইবার", isCorrect: false },
      { id: "opt_bio_3_47_b", text: "নিউক্লিয়াস দুইবার, ক্রোমোজোম একবার", isCorrect: true },
      { id: "opt_bio_3_47_c", text: "উভয়ই একবার করে", isCorrect: false },
      { id: "opt_bio_3_47_d", text: "উভয়ই দুইবার করে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: নিউক্লিয়াস দুইবার, ক্রোমোজোম একবার।",
      coreConcept: "মিয়োসিসে নিউক্লিয়াস পর পর দুবার বিভক্ত হয় কিন্তু ক্রোমোজোম মাত্র একবার বিভক্ত হয়। ফলে উৎপন্ন ৪টি অপত্য কোষে ক্রোমোজোম সংখ্যা অর্ধেক হয়ে যায় (পৃষ্ঠা ৫৯)।",
      distractorAnalysis: {
        opt_bio_3_47_a: "এটি ভুল ক্রম, নিউক্লিয়াস বেশি বিভক্ত হয়।",
        opt_bio_3_47_c: "উভয়ই একবার বিভাজিত হয় মাইটোসিসে।",
        opt_bio_3_47_d: "উভয়ই দুইবার বিভাজিত হলে ক্রোমোজোম সংখ্যা সমান থেকে যেত, অর্ধেক হতো না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 59
      },
      proTipShortcut: "মিয়োসিস রুল: নিউক্লিয়াস ২ বার, ক্রোমোজোম ১ বার → ফলাফল অর্ধেক (n)!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_48",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "মিয়োসিস বিভাজনের চূড়ান্ত ফল হিসেবে একটি ডিপ্লয়েড মাতৃকোষ থেকে কয়টি অপত্য কোষ সৃষ্টি হয়?",
    options: [
      { id: "opt_bio_3_48_a", text: "২টি ডিপ্লয়েড কোষ", isCorrect: false },
      { id: "opt_bio_3_48_b", text: "২টি হ্যাপ্লয়েড কোষ", isCorrect: false },
      { id: "opt_bio_3_48_c", text: "৪টি হ্যাপ্লয়েড কোষ", isCorrect: true },
      { id: "opt_bio_3_48_d", text: "৪টি ডিপ্লয়েড কোষ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৪টি হ্যাপ্লয়েড কোষ।",
      coreConcept: "মিয়োসিস বিভাজনে একটি মাতৃকোষ থেকে ৪টি অপত্য কোষ পাওয়া যায়, যেগুলোর প্রতিটিই মাতৃকোষের অর্ধেক সংখ্যক ক্রোমোজোম (n) ধারণ করে (পৃষ্ঠা ৫৯)।",
      distractorAnalysis: {
        opt_bio_3_48_a: "২টি ডিপ্লয়েড কোষ মাইটোসিসে পাওয়া যায়।",
        opt_bio_3_48_b: "প্রথম বিভাজনে ২টি কোষ তৈরি হলেও চূড়ান্তভাবে মোট ৪টি হয়।",
        opt_bio_3_48_d: "অপত্য কোষে ক্রোমোজোম ডিপ্লয়েড থাকে না, হ্যাপ্লয়েড হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 59
      },
      proTipShortcut: "মিয়োসিসের আউটপুট = ৪টি হ্যাপ্লয়েড (n) গ্যামেট!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_49",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "মিয়োসিস বিভাজনের কোন ধাপে ক্রোমোজোম সংখ্যার প্রকৃত হ্রাস ঘটে?",
    options: [
      { id: "opt_bio_3_49_a", text: "প্রথম বিভাজনে (মিয়োসিস-১)", isCorrect: true },
      { id: "opt_bio_3_49_b", text: "দ্বিতীয় বিভাজনে (মিয়োসিস-২)", isCorrect: false },
      { id: "opt_bio_3_49_c", text: "ইন্টারকাইনেসিসে", isCorrect: false },
      { id: "opt_bio_3_49_d", text: "সাইটোকাইনেসিস-২ এ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রথম বিভাজনে (মিয়োসিস-১)।",
      coreConcept: "প্রথমবারে নিউক্লিয়াসের ক্রোমোজোম সংখ্যায় অর্ধেক হয়ে যায় (হ্রাস বিভাজন)। দ্বিতীয় বিভাজনটি মূলত মাইটোসিসের অনুরূপ সমবিভাজন (পৃষ্ঠা ৫৯-৬০)।",
      distractorAnalysis: {
        opt_bio_3_49_b: "দ্বিতীয় বিভাজন সমবিভাজন, সেখানে ক্রোমোজোম আর কমে না।",
        opt_bio_3_49_c: "ইন্টারকাইনেসিস দুটি বিভাজনের মধ্যবর্তী বিশ্রামকাল।",
        opt_bio_3_49_d: "সাইটোকাইনেসিস সাইটোপ্লাজম বিভাজন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 59
      },
      proTipShortcut: "মিয়োসিস-১ = আসল হ্রাসমূলক বিভাজন (2n → n)!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_50",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "যদি একটি জীবের দেহকোষে ক্রোমোজোম সংখ্যা ৪ হয় এবং জননকোষ তৈরিতে মিয়োসিস না হতো, তবে জাইগোটে ক্রোমোজোম সংখ্যা কত হতো?",
    options: [
      { id: "opt_bio_3_50_a", text: "২", isCorrect: false },
      { id: "opt_bio_3_50_b", text: "৪", isCorrect: false },
      { id: "opt_bio_3_50_c", text: "৮", isCorrect: true },
      { id: "opt_bio_3_50_d", text: "১৬", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৮।",
      coreConcept: "পাঠ্যবইয়ের পৃষ্ঠা ৬০-এর উদাহরণ: পুং ও স্ত্রী জননকোষ যদি ৪টি করে ক্রোমোজোম বহন করত, তবে মিলনের ফলে জাইগোটে ক্রোমোজোম সংখ্যা হতো ৪ + ৪ = ৮ (মাতৃজীবের দ্বিগুণ)।",
      distractorAnalysis: {
        opt_bio_3_50_a: "২ হলো হ্যাপ্লয়েড গ্যামেটের ক্রোমোজোম সংখ্যা।",
        opt_bio_3_50_b: "৪ হলো স্বাভাবিক ডিপ্লয়েড জীবের স্বাভাবিক ক্রোমোজোম সংখ্যা।",
        opt_bio_3_50_d: "১৬ হবে তার পরের প্রজন্মে যদি দ্বিগুণ হতে থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      },
      proTipShortcut: "মিয়োসিস না হলে প্রতি প্রজন্মে ক্রোমোজোম দ্বিগুণ হয়ে জীব ধ্বংস হতো!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_51",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "সপুষ্পক উদ্ভিদের কোন কোন অঙ্গে মিয়োসিস কোষ বিভাজন সংঘটিত হয়?",
    options: [
      { id: "opt_bio_3_51_a", text: "মূল ও কাণ্ডের অগ্রভাগে", isCorrect: false },
      { id: "opt_bio_3_51_b", text: "পরাগধানী ও ডিম্বকে", isCorrect: true },
      { id: "opt_bio_3_51_c", text: "পাতার মেসোফিল কলায়", isCorrect: false },
      { id: "opt_bio_3_51_d", text: "ফলের ত্বকে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পরাগধানী ও ডিম্বকে।",
      coreConcept: "সপুষ্পক উদ্ভিদের পরাগধানীর মধ্যে পরাগরেণু এবং ডিম্বকের মধ্যে ডিম্বাণু তৈরির সময় জনন মাতৃকোষে মিয়োসিস ঘটে (পৃষ্ঠা ৬০)।",
      distractorAnalysis: {
        opt_bio_3_51_a: "মূল ও কাণ্ডের অগ্রভাগে মাইটোসিস ঘটে।",
        opt_bio_3_51_c: "মেসোফিল কলায় সালোকসংশ্লেষণ ঘটে।",
        opt_bio_3_51_d: "ফলের ত্বক উদ্ভিদের স্থায়ী দেহকোষ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      },
      proTipShortcut: "উদ্ভিদে মিয়োসিস = পুংস্তবকের পরাগধানী ও স্ত্রীস্তবকের ডিম্বক!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_52",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "উন্নত প্রাণিদেহের কোন অঙ্গগুলোতে মিয়োসিস বিভাজন ঘটে?",
    options: [
      { id: "opt_bio_3_52_a", text: "যকৃত ও বৃক্কে", isCorrect: false },
      { id: "opt_bio_3_52_b", text: "শুক্রাশয় ও ডিম্বাশয়ে", isCorrect: true },
      { id: "opt_bio_3_52_c", text: "হৃৎপিণ্ড ও ফুসফুসে", isCorrect: false },
      { id: "opt_bio_3_52_d", text: "অস্থিমজ্জা ও প্লীহায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শুক্রাশয় ও ডিম্বাশয়ে।",
      coreConcept: "উন্নত প্রাণিদেহের শুক্রাশয়ে শুক্রাণু এবং ডিম্বাশয়ে ডিম্বাণু তৈরির জনন মাতৃকোষে মিয়োসিস ঘটে (পৃষ্ঠা ৬০)।",
      distractorAnalysis: {
        opt_bio_3_52_a: "যকৃত ও বৃক্ক দেহকোষের অঙ্গ, যেখানে মাইটোসিস ঘটে।",
        opt_bio_3_52_c: "হৃৎপিণ্ড ও ফুসফুসে কেবল দৈহিক কোষ রয়েছে।",
        opt_bio_3_52_d: "অস্থিমজ্জায় রক্তকোষ তৈরির স্টেম সেল মাইটোসিসে বাড়ে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      },
      proTipShortcut: "প্রাণীর জননাঙ্গ = শুক্রাশয় ও ডিম্বাশয়ে মিয়োসিস।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_53",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "ছত্রাক, শৈবাল ও মসজাতীয় হ্যাপ্লয়েড উদ্ভিদের জীবনচক্রে কখন মিয়োসিস ঘটে?",
    options: [
      { id: "opt_bio_3_53_a", text: "গ্যামেট তৈরির পূর্বে", isCorrect: false },
      { id: "opt_bio_3_53_b", text: "ডিপ্লয়েড জাইগোটে হ্যাপ্লয়েড রেণু তৈরির সময়", isCorrect: true },
      { id: "opt_bio_3_53_c", text: "কেবল অঙ্গজ প্রজননে", isCorrect: false },
      { id: "opt_bio_3_53_d", text: "এদের জীবনচক্রে কখনই মিয়োসিস ঘটে না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডিপ্লয়েড জাইগোটে হ্যাপ্লয়েড রেণু তৈরির সময়।",
      coreConcept: "নিম্নশ্রেণির হ্যাপ্লয়েড উদ্ভিদের ডিপ্লয়েড মাতৃকোষ থেকে যখন হ্যাপ্লয়েড রেণু উৎপন্ন হয়, তখন জাইগোটে এই ধরনের বিভাজন ঘটে (পৃষ্ঠা ৬০)।",
      distractorAnalysis: {
        opt_bio_3_53_a: "এদের প্রধান দেহই হ্যাপ্লয়েড, তাই গ্যামেট মাইটোসিসে তৈরি হয়।",
        opt_bio_3_53_c: "অঙ্গজ প্রজননে মাইটোসিস ঘটে।",
        opt_bio_3_53_d: "যৌন প্রজননকারী সকল জীবেই কোনো না কোনো স্তরে মিয়োসিস ঘটে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      },
      proTipShortcut: "হ্যাপ্লয়েড জীবে জাইগোটিক মিয়োসিস ঘটে।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_54",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "যৌন জননকারী জীবে বংশপরম্পরায় ক্রোমোজোম সংখ্যা একই থাকে কোন দুটি ঘটনার মিলিত ফলে?",
    options: [
      { id: "opt_bio_3_54_a", text: "মাইটোসিস ও সাইটোকাইনেসিস", isCorrect: false },
      { id: "opt_bio_3_54_b", text: "মিয়োসিস ও নিষেক", isCorrect: true },
      { id: "opt_bio_3_54_c", text: "মাইটোসিস ও অঙ্গজ জনন", isCorrect: false },
      { id: "opt_bio_3_54_d", text: "ক্যারিওকাইনেসিস ও ক্ষতপূরণ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মিয়োসিস ও নিষেক।",
      coreConcept: "মিয়োসিসে গ্যামেটের ক্রোমোজোম সংখ্যা অর্ধেক (n) হয় এবং নিষেকে দুটি গ্যামেট মিলে জাইগোটে আবার 2n হয়। তাই প্রতি প্রজন্মে ক্রোমোজোম সংখ্যা একই থাকে (পৃষ্ঠা ৬০)।",
      distractorAnalysis: {
        opt_bio_3_54_a: "এ দুটি দেহকোষের সংখ্যা বাড়ায়; গ্যামেটের ক্রোমোজোম সংখ্যা অর্ধেক করে না।",
        opt_bio_3_54_c: "অঙ্গজ জনন অযৌন প্রক্রিয়া; এতে গ্যামেটের মিলন ঘটে না।",
        opt_bio_3_54_d: "ক্ষতপূরণ দেহকোষের মাইটোসিসের কাজ; বংশপরম্পরার ক্রোমোজোম সংখ্যার সাথে সম্পর্কিত নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      },
      proTipShortcut: "n + n = 2n চক্র মিয়োসিসের সর্বশ্রেষ্ঠ দান!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_55",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "মিয়োসিস-২ বিভাজনটি নিচের কোনটির অনুরূপ?",
    options: [
      { id: "opt_bio_3_55_a", text: "মাইটোসিস", isCorrect: true },
      { id: "opt_bio_3_55_b", text: "অ্যামাইটোসিস", isCorrect: false },
      { id: "opt_bio_3_55_c", text: "মিয়োসিস-১", isCorrect: false },
      { id: "opt_bio_3_55_d", text: "দ্বি-বিভাজন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মাইটোসিস।",
      coreConcept: "পাঠ্যবইয়ের পৃষ্ঠা ৬০ অনুযায়ী: দ্বিতীয় বিভাজনটি মূলত মাইটোসিসের অনুরূপ, অর্থাৎ ক্রোমোজোম সংখ্যার আর কোনো হ্রাস ঘটে না।"
      ,
      distractorAnalysis: {
        opt_bio_3_55_b: "অ্যামাইটোসিসে স্পিন্ডল গঠিত হয় না, কিন্তু মিয়োসিস-২ এ স্পিন্ডল গঠিত হয়।",
        opt_bio_3_55_c: "মিয়োসিস-১ এ ক্রোমোজোম হ্রাস পায়, কিন্তু মিয়োসিস-২ এ ক্রোমোজোম সমান থাকে।",
        opt_bio_3_55_d: "দ্বি-বিভাজন ব্যাকটেরিয়ার মতো আদিকোষী জীবে ঘটে; এতে স্পিন্ডল যন্ত্র গঠিত হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      },
      proTipShortcut: "মিয়োসিস-২ = মাইটোসিসের অনুরূপ সমবিভাজন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_56",
    topicId: "top_ssc_biology_ch3_5",
    type: "CQ_CREATIVE",
    stem: "একটি উন্নত সপুষ্পক উদ্ভিদের কাণ্ডের ভাজক কলা এবং ফুলের পরাগধানীর কোষ বিভাজন অণুবীক্ষণে পর্যবেক্ষণ করা হলো। দেখা গেল কাণ্ডের কোষে একটি মাতৃকোষ থেকে সমান ক্রোমোজোমযুক্ত দুটি অপত্য কোষ সৃষ্টি হচ্ছে। কিন্তু পরাগধানীর একটি মাতৃকোষ থেকে অর্ধেক সংখ্যক ক্রোমোজোম বিশিষ্ট চারটি ভিন্ন অপত্য কোষ সৃষ্টি হচ্ছে।",
    options: null,
    explanation: {
      directAnswer: "গ: পরাগধানীতে মিয়োসিস-১ ও মিয়োসিস-২ মিলে চারটি হ্যাপ্লয়েড কোষ হয়। ঘ: সেখানে মাইটোসিস হলে প্রতি প্রজন্মে ক্রোমোজোম দ্বিগুণ হতো; তাই উক্তিটি যথার্থ।",
      coreConcept: "মাইটোসিস ও মিয়োসিসের তুলনামূলক মেকানিজম এবং জননকোষ উৎপাদনে মিয়োসিসের হ্রাসমূলক রূপ।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 59
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "মাতৃকোষের অর্ধেক বা এক সেট (n) ক্রোমোজোম বললে ১" },
      kha: { mark: 2, criteria: "ক্রোমোজোম অর্ধেক হওয়ার কথা ১; নিউক্লিয়াস দুবার বিভাজনের ব্যাখ্যা ১" },
      ga: { mark: 3, criteria: "মিয়োসিস শনাক্ত ১; মিয়োসিস-১ ১; মিয়োসিস-২ ও চারটি কোষ ১" },
      gha: { mark: 4, criteria: "2n গ্যামেট হতো ১; জাইগোটে 4n ও পরের প্রজন্মে বৃদ্ধি ১; বৈশিষ্ট্যের আমূল পরিবর্তন ১; সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_CQ_03",
    topicId: "top_ssc_biology_ch3_2",
    type: "CQ_CREATIVE",
    stem: "অণুবীক্ষণ যন্ত্রে একটি বিভাজনশীল কোষে দেখা গেল অপত্য ক্রোমোজোমগুলো দুই বিপরীত মেরুর দিকে অগ্রসর হচ্ছে। এদের মধ্যে কিছু ক্রোমোজোমের সেন্ট্রোমিয়ার মাঝখানের সামান্য একপাশে থাকায় ইংরেজি L বর্ণের রূপ ধারণ করেছে এবং অন্য কিছু ক্রোমোজোমে সেন্ট্রোমিয়ার একেবারে শেষ প্রান্তে থাকায় ইংরেজি I বর্ণের রূপ ধারণ করেছে।",
    options: null,
    explanation: {
      directAnswer: "গ: L হলো সাবমেটাসেন্ট্রিক, I হলো টেলোসেন্ট্রিক। ঘ: সেন্ট্রোমিয়ারের অবস্থান বাহুর দৈর্ঘ্য ঠিক করে, আর বাহুর দৈর্ঘ্যই অ্যানাফেজের আকৃতি ঠিক করে; উক্তিটি যথার্থ।",
      coreConcept: "অ্যানাফেজ মেরুমুখী চলনে সেন্ট্রোমিয়ারের অবস্থানের ওপর ভিত্তি করে ক্রোমোজোমের বাহুদ্বয়ের রূপান্তর।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 55
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "সেন্ট্রোমিয়ার একেবারে প্রান্তে থাকার কথা লিখলে ১" },
      kha: { mark: 2, criteria: "আকর্ষণ তন্তুর সংযোগ ১; টানের ফলে বাহু পেছনে থাকা ১" },
      ga: { mark: 3, criteria: "নাম শনাক্ত ১; সেন্ট্রোমিয়ার ও বাহুর সঠিক তুলনা ২" },
      gha: { mark: 4, criteria: "অবস্থান ও বাহুর সম্পর্ক ১; চারটি রূপের উদাহরণ ২; সিদ্ধান্ত ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_CQ_04",
    topicId: "top_ssc_biology_ch3_4",
    type: "CQ_CREATIVE",
    stem: "হাসপাতালের ক্যান্সার ইউনিটে ডা. রফিক একটি সেমিনারে বললেন, “আমাদের দেহের কোষ বিভাজন সুনিয়ন্ত্রিতভাবে ঘটে। কিন্তু কার্সিনোজেন, যেমন তামাকের টার, অতিরিক্ত এক্স-রে বা তেজস্ক্রিয় বিকিরণ এই নিয়ন্ত্রণ নষ্ট করতে পারে। তখন কোষ অনিয়ন্ত্রিতভাবে বিভাজিত হয়ে টিউমার সৃষ্টি করে, যা প্রাণঘাতী হলে তাকে ক্যান্সার বলে।”",
    options: null,
    explanation: {
      directAnswer: "গ: কার্সিনোজেন DNA-র ক্ষতি করে বিভাজনের নিয়ন্ত্রণ নষ্ট করে, ফলে অনিয়ন্ত্রিত মাইটোসিস চলে। ঘ: কার্সিনোজেন এড়ালে ঝুঁকি অনেক কমে, তবে বংশগতি ও বয়সও কারণ হওয়ায় দ্রুত পরীক্ষাও দরকার।",
      coreConcept: "অনিয়ন্ত্রিত মাইটোসিস, চেকপয়েন্ট নিয়ন্ত্রণ বিনষ্ট হওয়া এবং কার্সিনোজেনসমূহের জীবনঘাতী প্রভাব।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২ (পরিপূরক)",
        pageNumber: 58
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "অনিয়ন্ত্রিত বিভাজনে সৃষ্ট কোষপিণ্ড বললে ১" },
      kha: { mark: 2, criteria: "কেবল প্রাণঘাতী টিউমার ক্যান্সার ১; উদাহরণ বা কারণ ১" },
      ga: { mark: 3, criteria: "DNA/নিয়ন্ত্রণ নষ্ট হওয়া ১; অবিরাম মাইটোসিস ১; টিউমার থেকে ক্যান্সার ১" },
      gha: { mark: 4, criteria: "কার্সিনোজেন এড়ানোর যুক্তি ২; অন্য কারণ ও প্রাথমিক শনাক্তকরণ ১; সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
