import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter13QuestionsBatch2: QuestionData[] = [
  // -------------------------------------------------------------------------
  // Topic 13.3: বাস্তুতন্ত্রে শক্তি প্রবাহ ও ট্রফিক লেভেল (MCQs: q_bio_13_31 to q_bio_13_42)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_13_31",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "পৃথিবীতে পৌঁছানো সূর্যের আলো ও তাপশক্তির সর্বোচ্চ কত শতাংশ সবুজ উদ্ভিদ সালোকসংশ্লেষণে ব্যবহার করে?",
    options: [
      { id: "opt_bio_13_31_a", text: "২%", isCorrect: true },
      { id: "opt_bio_13_31_b", text: "১০%", isCorrect: false },
      { id: "opt_bio_13_31_c", text: "৫০%", isCorrect: false },
      { id: "opt_bio_13_31_d", text: "৯০%", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২%।",
      coreConcept: "সূর্য থেকে পৃথিবীতে আসা আলো ও তাপশক্তির বড়জোর ২% সবুজ উদ্ভিদ সালোকসংশ্লেষণে ব্যবহার করে এবং শর্করায় রাসায়নিক শক্তি হিসেবে জমা রাখে।",
      distractorAnalysis: {
        opt_bio_13_31_b: "১০% হলো এক ট্রফিক লেভেল থেকে পরের লেভেলে যাওয়া শক্তির আনুমানিক হার।",
        opt_bio_13_31_c: "বইয়ে বলা হয়েছে বড়জোর ২%; অর্ধেক শক্তি উদ্ভিদ ব্যবহার করতে পারে না।",
        opt_bio_13_31_d: "৯০% হলো প্রতি ট্রফিক ধাপে কমে যাওয়া শক্তির আনুমানিক হার।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 292
      },
      proTipShortcut: "সূর্য → উদ্ভিদ: ২%; লেভেল → লেভেল: ১০%।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_32",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "বাস্তুতন্ত্রে শক্তিপ্রবাহের বৈশিষ্ট্য কোনটি?",
    options: [
      { id: "opt_bio_13_32_a", text: "সব সময় চক্রাকার", isCorrect: false },
      { id: "opt_bio_13_32_b", text: "সব সময় একমুখী", isCorrect: true },
      { id: "opt_bio_13_32_c", text: "দিনে একমুখী, রাতে বিপরীতমুখী", isCorrect: false },
      { id: "opt_bio_13_32_d", text: "উপরের স্তর থেকে নিচের স্তরে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সব সময় একমুখী।",
      coreConcept: "শক্তি উৎপাদক থেকে ক্রমে উপরের স্তরের খাদকে যায় এবং প্রতি ধাপে তাপ হিসেবে কিছু শক্তি বেরিয়ে যায়। এই প্রবাহ বিপরীতমুখী করা যায় না।",
      distractorAnalysis: {
        opt_bio_13_32_a: "চক্রাকারে প্রবাহিত হয় পুষ্টিদ্রব্য, শক্তি নয়।",
        opt_bio_13_32_c: "শক্তিপ্রবাহকে কখনো বিপরীতমুখী করা যায় না।",
        opt_bio_13_32_d: "শক্তি নিচের স্তর (উৎপাদক) থেকে উপরের স্তরে যায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "পুষ্টি = চক্রাকার; শক্তি = একমুখী।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_33",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "এক ট্রফিক লেভেল থেকে পরের লেভেলে যাওয়ার সময় প্রায় কত শতাংশ শক্তি কমে যায় বা ব্যবহারযোগ্যতা হারায়?",
    options: [
      { id: "opt_bio_13_33_a", text: "১০%", isCorrect: false },
      { id: "opt_bio_13_33_b", text: "৫০%", isCorrect: false },
      { id: "opt_bio_13_33_c", text: "৯০%", isCorrect: true },
      { id: "opt_bio_13_33_d", text: "১০০%", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৯০%।",
      coreConcept: "কোনো ট্রফিক লেভেলের শক্তির প্রায় ১০% ঠিক উপরের লেভেলে সঞ্চারিত হয়। বাকি প্রায় ৯০% তাপ হিসেবে বেরিয়ে যায় বা আংশিক অব্যবহৃত থেকে যায়।",
      distractorAnalysis: {
        opt_bio_13_33_a: "১০% হলো পরবর্তী পুষ্টি স্তরে স্থানান্তরিত শক্তির পরিমাণ।",
        opt_bio_13_33_b: "৫০% অপচয় হয় না, অপচয়ের পরিমাণ প্রায় ৯০%।",
        opt_bio_13_33_d: "১০০% অপচয় হলে কোনো জীবই বেঁচে থাকতে পারত না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "অপচয় ৯০% = সঞ্চিত ১০%।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_34",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "একটি খাদ্যশিকলে উৎপাদকে ১,০০০ কিলোক্যালরি শক্তি আছে। তৃতীয় স্তরের খাদক প্রায় কত কিলোক্যালরি পাবে?",
    options: [
      { id: "opt_bio_13_34_a", text: "১০০", isCorrect: false },
      { id: "opt_bio_13_34_b", text: "১০", isCorrect: false },
      { id: "opt_bio_13_34_c", text: "১", isCorrect: true },
      { id: "opt_bio_13_34_d", text: "০.১", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১।",
      coreConcept: "প্রতি ধাপে প্রায় ১০% যায়: উৎপাদক ১,০০০ → প্রথম স্তরের খাদক ১০০ → দ্বিতীয় স্তরের খাদক ১০ → তৃতীয় স্তরের খাদক ১ কিলোক্যালরি।",
      distractorAnalysis: {
        opt_bio_13_34_a: "এটি প্রথম স্তরের খাদকের (২য় ট্রফিক লেভেল) শক্তি।",
        opt_bio_13_34_b: "এটি দ্বিতীয় স্তরের খাদকের (৩য় ট্রফিক লেভেল) শক্তি।",
        opt_bio_13_34_d: "এটি পঞ্চম ট্রফিক লেভেলের শক্তি; এক ধাপ বেশি ধরা হয়েছে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "উৎপাদক থেকে যত ধাপ উপরে, ততবার ১০ দিয়ে ভাগ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_35",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "শক্তি পিরামিডের উপরের দিক ক্রমশ সরু হয় কেন?",
    options: [
      { id: "opt_bio_13_35_a", text: "প্রতিটি উপরের স্তরে শক্তি বেড়ে যায় বলে", isCorrect: false },
      { id: "opt_bio_13_35_b", text: "প্রতিটি উপরের স্তরে শক্তি কমে যায় বলে", isCorrect: true },
      { id: "opt_bio_13_35_c", text: "উপরের স্তরের জীব আকারে ছোট বলে", isCorrect: false },
      { id: "opt_bio_13_35_d", text: "বিয়োজক কেবল উপরের স্তরে থাকে বলে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রতিটি উপরের স্তরে শক্তি কমে যায় বলে।",
      coreConcept: "উৎপাদক স্তরে শক্তি সবচেয়ে বেশি, তাই পিরামিডের ভূমি চওড়া। প্রতি ধাপে প্রায় ৯০% শক্তি কমে যাওয়ায় উপরের স্তরগুলো সরু হয় এবং চূড়ান্ত খাদক থাকে শীর্ষে।",
      distractorAnalysis: {
        opt_bio_13_35_a: "শক্তি বাড়লে উপরের দিক চওড়া হতো।",
        opt_bio_13_35_c: "পিরামিড শক্তির পরিমাণ দেখায়, জীবের আকার নয়।",
        opt_bio_13_35_d: "বিয়োজক সব স্তরের মৃতদেহের উপর কাজ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "শক্তির পিরামিড = সর্বদা সোজা (Always Upright)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_36",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "খাদ্যশিকলের আকার সাধারণত ৪ বা ৫টি ধাপের মধ্যে সীমাবদ্ধ থাকে কেন?",
    options: [
      { id: "opt_bio_13_36_a", text: "প্রতি ধাপে শক্তি কমে শেষে প্রায় কিছুই থাকে না", isCorrect: true },
      { id: "opt_bio_13_36_b", text: "উপরের স্তরের শিকারি প্রাণীদের আয়ু অনেক কম", isCorrect: false },
      { id: "opt_bio_13_36_c", text: "বিয়োজক উপরের স্তরের খাদকদের ধ্বংস করে ফেলে", isCorrect: false },
      { id: "opt_bio_13_36_d", text: "উৎপাদক পাঁচটির বেশি প্রাণীর জন্য খাদ্য বানায় না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রতি ধাপে শক্তি কমে শেষে প্রায় কিছুই থাকে না।",
      coreConcept: "প্রতি ধাপে প্রায় ৯০% শক্তি কমে যায়। শিকল যত দীর্ঘ হয়, ঊর্ধ্বতম লেভেলে শক্তি তত কমে এবং একপর্যায়ে আর কোনো শক্তিই অবশিষ্ট থাকে না।",
      distractorAnalysis: {
        opt_bio_13_36_b: "আয়ু নয়, পাওয়া শক্তির পরিমাণই ধাপের সংখ্যা সীমিত করে।",
        opt_bio_13_36_c: "বিয়োজক মৃতদেহ ভাঙে; এটি ধাপের সংখ্যা সীমিত করে না।",
        opt_bio_13_36_d: "উৎপাদক কত প্রাণীর খাদ্য জোগাবে তার এমন কোনো নির্দিষ্ট সীমা নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "ধাপ বাড়লে শক্তি কমে, তাই শিকল ছোট।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_37",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "একটি শক্তি পিরামিডে প্রথম ট্রফিক লেভেলে শক্তি ১০০ একক হলে চতুর্থ ট্রফিক লেভেলে কত একক থাকবে?",
    options: [
      { id: "opt_bio_13_37_a", text: "১০", isCorrect: false },
      { id: "opt_bio_13_37_b", text: "০.১", isCorrect: true },
      { id: "opt_bio_13_37_c", text: "১", isCorrect: false },
      { id: "opt_bio_13_37_d", text: "০.০১", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ০.১।",
      coreConcept: "চিত্র ১৩.০৬-এ শক্তির মান ১০০ → ১০ → ১ → ০.১। প্রতি ধাপে আগের স্তরের প্রায় ১০% শক্তি যায়।",
      distractorAnalysis: {
        opt_bio_13_37_a: "এটি দ্বিতীয় ট্রফিক লেভেলের শক্তি।",
        opt_bio_13_37_c: "এটি তৃতীয় ট্রফিক লেভেলের শক্তি।",
        opt_bio_13_37_d: "এটি পঞ্চম ট্রফিক লেভেলের শক্তি হতো।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 294
      },
      proTipShortcut: "১ম থেকে ৪র্থ লেভেলে যেতে তিন ধাপ, তাই তিনবার ১০ দিয়ে ভাগ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_38",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "কোন ক্ষেত্রে একটি খাদ্যশিকলে শক্তির অপচয় কম হবে?",
    options: [
      { id: "opt_bio_13_38_a", text: "খাদ্যস্তরের সংখ্যা বেশি হলে", isCorrect: false },
      { id: "opt_bio_13_38_b", text: "খাদ্যস্তরের সংখ্যা কম হলে", isCorrect: true },
      { id: "opt_bio_13_38_c", text: "সর্বোচ্চ খাদক বেশি খেলে", isCorrect: false },
      { id: "opt_bio_13_38_d", text: "বিয়োজকের সংখ্যা কম হলে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: খাদ্যস্তরের সংখ্যা কম হলে।",
      coreConcept: "এক জীব থেকে আরেক জীবে খাদ্যশক্তি যাওয়ার সময় প্রতিবার কিছু শক্তি অপচয় হয়। তাই খাদ্যস্তরের সংখ্যা কম হলে অপচয়ও কম হয়।",
      distractorAnalysis: {
        opt_bio_13_38_a: "স্তর যত বেশি, প্রতি স্থানান্তরে অপচয়ও তত বেশি।",
        opt_bio_13_38_c: "খাদক বেশি খেলেও প্রতি ধাপের অপচয় থেকেই যায়।",
        opt_bio_13_38_d: "বিয়োজক কমলে মৃতদেহ জমে, ধাপের অপচয় কমে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "কম স্তর = কম অপচয়।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_39",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "চিত্র ১৩.০৫ অনুযায়ী জীবদেহ থেকে শক্তিক্ষয় ঘটে কোন প্রক্রিয়ায়?",
    options: [
      { id: "opt_bio_13_39_a", text: "শ্বসন", isCorrect: true },
      { id: "opt_bio_13_39_b", text: "সালোকসংশ্লেষণ", isCorrect: false },
      { id: "opt_bio_13_39_c", text: "পরাগায়ন", isCorrect: false },
      { id: "opt_bio_13_39_d", text: "বীজ বিতরণ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শ্বসন।",
      coreConcept: "উৎপাদক, তৃণভোজী, মাংসাশী ও বিয়োজক—সবাই শ্বসনে সঞ্চিত শক্তির একাংশ ব্যবহার করে, যা তাপ হিসেবে পরিবেশে বেরিয়ে যায়।",
      distractorAnalysis: {
        opt_bio_13_39_b: "এতে শক্তি ক্ষয় নয়, সৌরশক্তি শর্করায় জমা হয়।",
        opt_bio_13_39_c: "পরাগায়ন পরাগরেণু স্থানান্তরের ঘটনা, শক্তিক্ষয়ের পথ নয়।",
        opt_bio_13_39_d: "বীজ বিতরণ উদ্ভিদের বিস্তার ঘটায়; শক্তিক্ষয়ের পথ হিসেবে দেখানো হয়নি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 292
      },
      proTipShortcut: "শ্বসন = শক্তির খরচ; সালোকসংশ্লেষণ = শক্তির সঞ্চয়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_40",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "বাস্তুতন্ত্রের কোন জীবগুলোর ক্ষেত্রে শ্বসনে শক্তিক্ষয় ঘটে?",
    options: [
      { id: "opt_bio_13_40_a", text: "কেবল উৎপাদক ও তৃণভোজীর", isCorrect: false },
      { id: "opt_bio_13_40_b", text: "উৎপাদক, খাদক ও বিয়োজক সবার", isCorrect: true },
      { id: "opt_bio_13_40_c", text: "কেবল তৃণভোজী ও মাংসাশীর", isCorrect: false },
      { id: "opt_bio_13_40_d", text: "কেবল মাংসাশী ও বিয়োজকের", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: উৎপাদক, খাদক ও বিয়োজক সবার।",
      coreConcept: "চিত্র ১৩.০৫-এ উৎপাদক, তৃণভোজী, মাংসাশী ও বিয়োজক—চারটি থেকেই ‘শ্বসনে শক্তিক্ষয়’-এর দিকে তীর গেছে। সব সজীব কোষেই শ্বসন ঘটে।",
      distractorAnalysis: {
        opt_bio_13_40_a: "মাংসাশী ও বিয়োজকও শ্বসন করে।",
        opt_bio_13_40_c: "সবুজ উদ্ভিদ ও বিয়োজকও জীব; তাদেরও শ্বসন হয়।",
        opt_bio_13_40_d: "উৎপাদক ও তৃণভোজীর শ্বসনেও শক্তিক্ষয় হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 292
      },
      proTipShortcut: "উদ্ভিদও শ্বসন করে, শুধু সালোকসংশ্লেষণ নয়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_41",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "কোন ট্রফিক লেভেলে সঞ্চিত শক্তির পরিমাণ সবচেয়ে কম?",
    options: [
      { id: "opt_bio_13_41_a", text: "উৎপাদক স্তরে", isCorrect: false },
      { id: "opt_bio_13_41_b", text: "তৃণভোজী স্তরে", isCorrect: false },
      { id: "opt_bio_13_41_c", text: "সর্বোচ্চ বা শীর্ষ খাদক স্তরে", isCorrect: true },
      { id: "opt_bio_13_41_d", text: "সকল স্তরে সমান", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সর্বোচ্চ বা শীর্ষ খাদক স্তরে।",
      coreConcept: "প্রতি ধাপে প্রায় ৯০% শক্তি কমতে থাকে। চিত্র ১৩.০৬ অনুযায়ী প্রথম লেভেলে ১০০ একক থাকলে চতুর্থ লেভেলে থাকে ০.১ একক, অর্থাৎ উৎপাদকের শক্তির মাত্র ০.১%।",
      distractorAnalysis: {
        opt_bio_13_41_a: "উৎপাদকে সঞ্চিত শক্তি সবচেয়ে বেশি থাকে।",
        opt_bio_13_41_b: "তৃণভোজীতে মাংসাশীর চেয়ে অনেক বেশি শক্তি থাকে।",
        opt_bio_13_41_d: "প্রতি স্তরে শক্তির পরিমাণ সমান নয়, ক্রমান্বয়ে কমতে থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "উপরে শক্তি সবচেয়ে কম, নিচে সবচেয়ে বেশি।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_42",
    topicId: "top_ssc_biology_ch13_3",
    type: "MCQ",
    stem: "“ঘাস (১০,০০০ J) → হরিণ (১,০০০ J) → বাঘ (X J)”—এই শিকলে X-এর মান প্রায় কত?",
    options: [
      { id: "opt_bio_13_42_a", text: "১০০ J", isCorrect: true },
      { id: "opt_bio_13_42_b", text: "৫০০ J", isCorrect: false },
      { id: "opt_bio_13_42_c", text: "১০ J", isCorrect: false },
      { id: "opt_bio_13_42_d", text: "১ J", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১০০ J।",
      coreConcept: "এক ট্রফিক লেভেলের প্রায় ১০% শক্তি পরের লেভেলে যায়। তাই X = ১,০০০ J × ১০% = ১০০ J।",
      distractorAnalysis: {
        opt_bio_13_42_b: "৫০% শক্তি স্থানান্তরিত হয় না, মাত্র ১০% হয়।",
        opt_bio_13_42_c: "১০ J হলো আরও এক ধাপ পরের মান; বাঘ খাদ্য পায় সরাসরি হরিণ থেকে।",
        opt_bio_13_42_d: "১ J হলো আরও দুই ধাপ পরের মান; এখানে হরিণ থেকে বাঘ মাত্র এক ধাপ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "১,০০০-এর ১০% = ১০০।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------------------
  // Topic 13.4: পুষ্টি উপাদানের চক্রপ্রবাহ (MCQs: q_bio_13_43 to q_bio_13_54)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_13_43",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "বাস্তুতন্ত্রে পুষ্টিদ্রব্যের চক্রাকারে প্রবাহিত হওয়ার প্রক্রিয়াকে কী বলে?",
    options: [
      { id: "opt_bio_13_43_a", text: "শক্তিপ্রবাহ", isCorrect: false },
      { id: "opt_bio_13_43_b", text: "পুষ্টিপ্রবাহ", isCorrect: true },
      { id: "opt_bio_13_43_c", text: "খাদ্যশিকল", isCorrect: false },
      { id: "opt_bio_13_43_d", text: "সহাবস্থান", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পুষ্টিপ্রবাহ।",
      coreConcept: "উদ্ভিদ অজৈব বস্তু নিয়ে খাদ্য তৈরি করে, তা প্রাণীতে যায়, আর মৃত্যুর পর বিয়োজক সেগুলো অজৈব বস্তুতে পরিণত করে ফিরিয়ে দেয়। পুষ্টিদ্রব্যের এই চক্রাকার প্রবাহই পুষ্টিপ্রবাহ।",
      distractorAnalysis: {
        opt_bio_13_43_a: "শক্তিপ্রবাহ একমুখী, চক্রাকার নয়।",
        opt_bio_13_43_c: "খাদ্যশিকল হলো উৎপাদক থেকে খাদকে খাদ্যশক্তির ধারা; এটি পুষ্টিপ্রবাহের মাধ্যম, নিজে চক্র নয়।",
        opt_bio_13_43_d: "সহাবস্থান হলো জীবদের মধ্যকার জৈবিক সম্পর্ক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 291
      },
      proTipShortcut: "পুষ্টি = চক্র, শক্তি = একমুখী।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_44",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "শিমজাতীয় উদ্ভিদের মূলের গুটিতে (Nodule) থেকে বায়বীয় নাইট্রোজেন সংবন্ধন করে কোনটি?",
    options: [
      { id: "opt_bio_13_44_a", text: "Penicillium", isCorrect: false },
      { id: "opt_bio_13_44_b", text: "Rhizobium", isCorrect: true },
      { id: "opt_bio_13_44_c", text: "Escherichia coli", isCorrect: false },
      { id: "opt_bio_13_44_d", text: "Pseudomonas", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: Rhizobium।",
      coreConcept: "রাইজোবিয়াম (Rhizobium) ব্যাকটেরিয়া শিমজাতীয় উদ্ভিদের শিকড়ে গুটি তৈরি করে বায়বীয় নাইট্রোজেন সংবন্ধন করে। উদ্ভিদ নাইট্রোজেন পায়, ব্যাকটেরিয়া পায় শর্করাজাতীয় খাদ্য।",
      distractorAnalysis: {
        opt_bio_13_44_a: "এটি ছত্রাক; পেনিসিলিন আবিষ্কারের সাথে যুক্ত।",
        opt_bio_13_44_c: "এটি মানুষের অন্ত্রে বাস করে; মূলের গুটি তৈরি করে না।",
        opt_bio_13_44_d: "জিন প্রকৌশলে পাওয়া এর একটি জাত তেল নষ্ট করে; মূলে গুটি তৈরি করে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 298
      },
      proTipShortcut: "রাইজোবিয়াম = শিমজাতীয় উদ্ভিদের গুটি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_45",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "পুষ্টিদ্রব্য প্রবাহের চিত্রে বিয়োজক থেকে পুষ্টি উৎপাদকে পৌঁছানোর আগে কোথায় জমা হয়?",
    options: [
      { id: "opt_bio_13_45_a", text: "তৃণভোজী প্রাণীতে", isCorrect: false },
      { id: "opt_bio_13_45_b", text: "পুষ্টি ভান্ডারে", isCorrect: true },
      { id: "opt_bio_13_45_c", text: "মাংসাশী প্রাণীতে", isCorrect: false },
      { id: "opt_bio_13_45_d", text: "সবুজ উদ্ভিদের ফলে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পুষ্টি ভান্ডারে।",
      coreConcept: "চিত্র ১৩.০৫-এ পথটি হলো বিয়োজক → পুষ্টি ভান্ডার → উৎপাদক। মাটি ও পানির এই ভান্ডার থেকে উদ্ভিদ আবার অজৈব বস্তু নেয়।",
      distractorAnalysis: {
        opt_bio_13_45_a: "তৃণভোজী পুষ্টি পায় উৎপাদক খেয়ে, বিয়োজক থেকে নয়।",
        opt_bio_13_45_c: "মাংসাশী থেকে পুষ্টি বিয়োজকে যায়, উল্টোটা নয়।",
        opt_bio_13_45_d: "ফল উৎপাদকেরই অংশ; বিয়োজকের পুষ্টি সরাসরি সেখানে জমা হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 292
      },
      proTipShortcut: "বিয়োজক → পুষ্টি ভান্ডার → উৎপাদক।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_46",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "পুষ্টিপ্রবাহে বিয়োজক মৃত উদ্ভিদ ও প্রাণীর দেহকে কীসে রূপান্তরিত করে পরিবেশে ফিরিয়ে দেয়?",
    options: [
      { id: "opt_bio_13_46_a", text: "সৌরশক্তিতে", isCorrect: false },
      { id: "opt_bio_13_46_b", text: "অজৈব বস্তুতে", isCorrect: true },
      { id: "opt_bio_13_46_c", text: "সবুজ উদ্ভিদে", isCorrect: false },
      { id: "opt_bio_13_46_d", text: "ফাইটোপ্ল্যাংকটনে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অজৈব বস্তুতে।",
      coreConcept: "মৃত্যুর পর বিয়োজক উদ্ভিদ ও প্রাণীর দেহ খাদ্য হিসেবে ব্যবহার করে অজৈব বস্তুতে রূপান্তরিত করে। সবুজ উদ্ভিদ এই অজৈব বস্তু নিয়ে আবার খাদ্য তৈরি করে।",
      distractorAnalysis: {
        opt_bio_13_46_a: "শক্তির মূল উৎস সূর্য; কোনো জীব সৌরশক্তি তৈরি করতে পারে না।",
        opt_bio_13_46_c: "বিয়োজক উদ্ভিদ বানায় না, উদ্ভিদের পুষ্টির জোগান ফেরায়।",
        opt_bio_13_46_d: "ফাইটোপ্ল্যাংকটন জীব; মৃতদেহ ভেঙে জীব তৈরি হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 291
      },
      proTipShortcut: "মৃতদেহ (জৈব) → বিয়োজক → অজৈব বস্তু।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_47",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "বাস্তুতন্ত্রে পুষ্টি ও শক্তির প্রবাহের তুলনায় কোনটি সঠিক?",
    options: [
      { id: "opt_bio_13_47_a", text: "পুষ্টি একমুখী, শক্তি চক্রাকারে ঘোরে", isCorrect: false },
      { id: "opt_bio_13_47_b", text: "পুষ্টি চক্রাকারে ঘোরে, শক্তি একমুখী", isCorrect: true },
      { id: "opt_bio_13_47_c", text: "পুষ্টি ও শক্তি দুটিই চক্রাকারে ঘোরে", isCorrect: false },
      { id: "opt_bio_13_47_d", text: "পুষ্টি ও শক্তি দুটিই একমুখী", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পুষ্টি চক্রাকারে ঘোরে, শক্তি একমুখী।",
      coreConcept: "পুষ্টিদ্রব্য বিয়োজকের মাধ্যমে পরিবেশে ফিরে আবার উদ্ভিদে যায় (চক্রাকার)। শক্তি প্রতি ধাপে তাপ হিসেবে বেরিয়ে যায় এবং একদিকেই চলে (একমুখী)।",
      distractorAnalysis: {
        opt_bio_13_47_a: "সম্পর্কটি উল্টো বলা হয়েছে।",
        opt_bio_13_47_c: "শক্তিপ্রবাহ কখনো বিপরীতমুখী করা যায় না, তাই চক্র হয় না।",
        opt_bio_13_47_d: "বিয়োজকের কাজে পুষ্টি আবার উৎপাদকে ফেরে, তাই এটি একমুখী নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "বজ্রপাত: N2 + O2 → 2NO।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_48",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "জীবকুল শ্বসনে যে CO₂ ত্যাগ করে, সবুজ উদ্ভিদ তা কোন কাজে ব্যবহার করে?",
    options: [
      { id: "opt_bio_13_48_a", text: "সালোকসংশ্লেষণে", isCorrect: true },
      { id: "opt_bio_13_48_b", text: "শ্বসনে", isCorrect: false },
      { id: "opt_bio_13_48_c", text: "পর-পরাগায়নে", isCorrect: false },
      { id: "opt_bio_13_48_d", text: "বীজ বিতরণে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সালোকসংশ্লেষণে।",
      coreConcept: "জীবকুলের শ্বসনের CO₂ সবুজ উদ্ভিদ সালোকসংশ্লেষণে ব্যবহার করে এবং O₂ ত্যাগ করে, যা আবার জীবকুলের শ্বসনে লাগে। এভাবে উদ্ভিদ ও প্রাণী পরস্পর নির্ভরশীল।",
      distractorAnalysis: {
        opt_bio_13_48_b: "শ্বসনে CO₂ তৈরি হয়; ব্যবহৃত হয় O₂।",
        opt_bio_13_48_c: "পর-পরাগায়নে কীটপতঙ্গ সাহায্য করে; এতে CO₂ লাগে না।",
        opt_bio_13_48_d: "বীজ বিতরণে পশুপাখি সাহায্য করে; এতে CO₂ লাগে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 296
      },
      proTipShortcut: "শ্বসনের CO₂ → সালোকসংশ্লেষণ; সালোকসংশ্লেষণের O₂ → শ্বসন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_49",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "নিচের কোনটি গ্রিনহাউস গ্যাস নয়?",
    options: [
      { id: "opt_bio_13_49_a", text: "অক্সিজেন (O₂)", isCorrect: true },
      { id: "opt_bio_13_49_b", text: "মিথেন (CH₄)", isCorrect: false },
      { id: "opt_bio_13_49_c", text: "নাইট্রাস অক্সাইড (N₂O)", isCorrect: false },
      { id: "opt_bio_13_49_d", text: "কার্বন ডাই-অক্সাইড (CO₂)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অক্সিজেন (O₂)।",
      coreConcept: "বইয়ে গ্রিনহাউস গ্যাস হিসেবে CO₂, CO, CH₄, N₂O ইত্যাদির নাম আছে। এগুলো বাড়লে বায়ুর তাপমাত্রা বাড়ে, যাকে গ্রিনহাউস ইফেক্ট বলে।",
      distractorAnalysis: {
        opt_bio_13_49_b: "মিথেন একটি গ্রিনহাউস গ্যাস; বইয়ে এর উৎপাদন কমাতে বলা হয়েছে।",
        opt_bio_13_49_c: "এটিও গ্রিনহাউস গ্যাস।",
        opt_bio_13_49_d: "এটি প্রধান পরিচিত গ্রিনহাউস গ্যাস।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৬",
        pageNumber: 300
      },
      proTipShortcut: "গ্রিনহাউস গ্যাস: CO₂, CO, CH₄, N₂O।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_50",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "উদ্ভিদ নিজের তৈরি খাদ্যের কিছু অংশ নিজ প্রয়োজনে ব্যবহার করে। অবশিষ্ট অংশের কী হয়?",
    options: [
      { id: "opt_bio_13_50_a", text: "উদ্ভিদদেহে জমা থাকে", isCorrect: true },
      { id: "opt_bio_13_50_b", text: "বায়ুতে মিশে যায়", isCorrect: false },
      { id: "opt_bio_13_50_c", text: "মূল দিয়ে বেরিয়ে যায়", isCorrect: false },
      { id: "opt_bio_13_50_d", text: "তখনই বিয়োজকে যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: উদ্ভিদদেহে জমা থাকে।",
      coreConcept: "উদ্ভিদদেহে জমা খাদ্যই তৃণভোজী প্রাণী খায় এবং পর্যায়ক্রমে মাংসাশী প্রাণীতে যায়। এভাবে খাদ্যশৃঙ্খলের মাধ্যমে পুষ্টি প্রবাহিত হয়।",
      distractorAnalysis: {
        opt_bio_13_50_b: "খাদ্য (শর্করা) বায়ুতে মেশে না; উদ্ভিদ বায়ুতে ছাড়ে অক্সিজেন।",
        opt_bio_13_50_c: "মূল পানি ও খনিজ শোষণ করে; সঞ্চিত খাদ্য বের করে দেয় না।",
        opt_bio_13_50_d: "বিয়োজক কাজ করে উদ্ভিদের মৃত্যু বা বর্জ্যের পর।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 291
      },
      proTipShortcut: "উদ্ভিদের সঞ্চয়ই তৃণভোজীর খাদ্য।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_51",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "উদ্ভিদ চাষে বেশি করে জৈব সার দিতে বলা হয় কেন?",
    options: [
      { id: "opt_bio_13_51_a", text: "জৈব বস্তু মাটির অণুজীব ধ্বংস করে", isCorrect: false },
      { id: "opt_bio_13_51_b", text: "জৈব বস্তু উদ্ভিদের জন্য বেশি পুষ্টিকর", isCorrect: true },
      { id: "opt_bio_13_51_c", text: "জৈব বস্তু সৌরশক্তির বিকল্প উৎস", isCorrect: false },
      { id: "opt_bio_13_51_d", text: "জৈব বস্তু জীবের আগেই পরিবেশে ছিল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জৈব বস্তু উদ্ভিদের জন্য বেশি পুষ্টিকর।",
      coreConcept: "জৈব বস্তু বা হিউমাসে উদ্ভিদ ও প্রাণীর কোষ, টিস্যু ও অঙ্গ থাকে। এটি উদ্ভিদের জন্য বেশি পুষ্টিকর, তাই চাষে বেশি করে জৈব সার দিতে হয়।",
      distractorAnalysis: {
        opt_bio_13_51_a: "উল্টো; মাত্রাতিরিক্ত রাসায়নিক সার ও কীটনাশক উপকারী জীবাণু ধ্বংস করে।",
        opt_bio_13_51_c: "সালোকসংশ্লেষণের শক্তি আসে সূর্য থেকে, সার থেকে নয়।",
        opt_bio_13_51_d: "এটি অজৈব বস্তুর বৈশিষ্ট্য; জৈব বস্তু জীবদেহ থেকে আসে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.১",
        pageNumber: 285
      },
      proTipShortcut: "জৈব সার = বেশি পুষ্টি + মাটির জীবাণু নিরাপদ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_52",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "পুষ্টিপ্রবাহের সঠিক ক্রম কোনটি?",
    options: [
      { id: "opt_bio_13_52_a", text: "অজৈব বস্তু → উদ্ভিদ → তৃণভোজী → মাংসাশী → বিয়োজক → অজৈব বস্তু", isCorrect: true },
      { id: "opt_bio_13_52_b", text: "অজৈব বস্তু → তৃণভোজী → উদ্ভিদ → মাংসাশী → বিয়োজক → অজৈব বস্তু", isCorrect: false },
      { id: "opt_bio_13_52_c", text: "অজৈব বস্তু → বিয়োজক → উদ্ভিদ → মাংসাশী → তৃণভোজী → অজৈব বস্তু", isCorrect: false },
      { id: "opt_bio_13_52_d", text: "উদ্ভিদ → অজৈব বস্তু → মাংসাশী → তৃণভোজী → বিয়োজক → উদ্ভিদ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অজৈব বস্তু → উদ্ভিদ → তৃণভোজী → মাংসাশী → বিয়োজক → অজৈব বস্তু।",
      coreConcept: "সবুজ উদ্ভিদ অজৈব বস্তু থেকে খাদ্য তৈরি করে, সেই খাদ্য তৃণভোজী হয়ে মাংসাশীতে যায়, শেষে বিয়োজক মৃতদেহকে অজৈব বস্তুতে ফেরায়। তাই প্রবাহটি যেখানে শুরু সেখানেই শেষ হয়।",
      distractorAnalysis: {
        opt_bio_13_52_b: "কোনো প্রাণী অজৈব বস্তু থেকে খাদ্য তৈরি করতে পারে না; আগে উদ্ভিদ থাকতে হবে।",
        opt_bio_13_52_c: "বিয়োজক কাজ করে মৃতদেহ ও বর্জ্যে, আর মাংসাশী তৃণভোজীকে খায়।",
        opt_bio_13_52_d: "মাংসাশী অজৈব বস্তু খায় না এবং বিয়োজক প্রথমে অজৈব বস্তু ফেরায়, পরে উদ্ভিদ তা নেয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 291
      },
      proTipShortcut: "চক্রে সবসময় উদ্ভিদ আগে, বিয়োজক শেষে।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_53",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "পরিবেশ সংরক্ষণে জ্বালানি কাঠের পরিবর্তে কোন শক্তির ব্যবহার বাড়াতে হবে?",
    options: [
      { id: "opt_bio_13_53_a", text: "সৌরশক্তি", isCorrect: true },
      { id: "opt_bio_13_53_b", text: "কয়লা", isCorrect: false },
      { id: "opt_bio_13_53_c", text: "ডিজেল", isCorrect: false },
      { id: "opt_bio_13_53_d", text: "কাঠকয়লা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সৌরশক্তি।",
      coreConcept: "কাঠ পোড়ালে গাছ কমে ও CO₂ বাড়ে। তাই বইয়ে জ্বালানি হিসেবে কাঠের পরিবর্তে সৌরশক্তির ব্যবহার বাড়াতে বলা হয়েছে।",
      distractorAnalysis: {
        opt_bio_13_53_b: "কয়লা পোড়ালে CO₂ বাড়ে, যা গ্রিনহাউস ইফেক্ট বাড়ায়।",
        opt_bio_13_53_c: "ডিজেল পোড়ালেও গ্রিনহাউস গ্যাস তৈরি হয়।",
        opt_bio_13_53_d: "এটিও গাছ পুড়িয়ে তৈরি হয়, তাই বন ধ্বংস কমে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৬",
        pageNumber: 301
      },
      proTipShortcut: "কাঠ কম, সৌরশক্তি বেশি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_54",
    topicId: "top_ssc_biology_ch13_4",
    type: "MCQ",
    stem: "গ্রিনহাউস গ্যাস বেড়ে গেলে কোনটি ঘটবে?",
    options: [
      { id: "opt_bio_13_54_a", text: "উপকূল অঞ্চলের বিস্তার বাড়বে", isCorrect: false },
      { id: "opt_bio_13_54_b", text: "সমুদ্রের পানির উচ্চতা বাড়বে", isCorrect: true },
      { id: "opt_bio_13_54_c", text: "ঝড়-জলোচ্ছ্বাসের তীব্রতা কমবে", isCorrect: false },
      { id: "opt_bio_13_54_d", text: "বায়ুর তাপমাত্রা কমতে থাকবে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সমুদ্রের পানির উচ্চতা বাড়বে।",
      coreConcept: "গ্রিনহাউস গ্যাস বাড়লে বায়ুর তাপমাত্রা বাড়ে। ফলে সমুদ্রের পানির উচ্চতা বাড়ে, উপকূল তলিয়ে যায়, আবহাওয়া বদলায়, রোগবালাইয়ে ফসলের ক্ষতি হয় এবং ঝড়-জলোচ্ছ্বাসের তীব্রতা বাড়ে।",
      distractorAnalysis: {
        opt_bio_13_54_a: "পানির উচ্চতা বাড়লে উপকূল তলিয়ে যায়, বিস্তার বাড়ে না।",
        opt_bio_13_54_c: "বই অনুযায়ী তীব্রতা বাড়বে।",
        opt_bio_13_54_d: "গ্রিনহাউস গ্যাস বাড়লে বায়ুর তাপমাত্রা বাড়ে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৬",
        pageNumber: 300
      },
      proTipShortcut: "গ্যাস বাড়ে → তাপ বাড়ে → সমুদ্রের পানি বাড়ে।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------------------
  // Creative Questions (CQs: q_bio_13_55 to q_bio_13_60)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_13_55",
    topicId: "top_ssc_biology_ch13_3",
    type: "CQ_CREATIVE",
    stem: "একটি খাদ্যশৃঙ্খলে সবুজ ঘাসে সঞ্চিত শক্তির পরিমাণ ২০,০০০ জুল। শৃঙ্খলটি হলো:\nসবুজ ঘাস → ঘাসফড়িং → ব্যাঙ → সাপ।\nরবিন হিসাব করে দেখল, সাপ পর্যন্ত পৌঁছাতে শক্তি অনেক কমে গেছে। সে ভাবল, শৃঙ্খলটি আরও লম্বা হলে উপরের খাদক পর্যাপ্ত শক্তি পেত কি না।",
    options: null,
    explanation: {
      directAnswer: "গ) ঘাসফড়িং ২,০০০ J, ব্যাঙ ২০০ J, সাপ ২০ J। ঘ) প্রতি ধাপে প্রায় ৯০% শক্তি কমায় খাদ্যশিকল সাধারণত ৪ বা ৫ ধাপে সীমাবদ্ধ থাকে; আরও লম্বা হলে শক্তি প্রায় থাকে না।",
      coreConcept: "এক ট্রফিক লেভেলের প্রায় ১০% শক্তি পরের লেভেলে যায়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "সূর্যের নাম লিখলে ১।" },
      kha: { mark: 2, criteria: "বিপরীতমুখী না হওয়ার কথা ১, তাপ হিসেবে হারানোর কারণ ১।" },
      ga: { mark: 3, criteria: "তিনটি জীবের প্রতিটির সঠিক মানে ১ করে মোট ৩; শুধু ১০% নিয়ম লিখলে ১।" },
      gha: { mark: 4, criteria: "আরও উপরের লেভেলের হিসাব ১, পিরামিডের আকারের ব্যাখ্যা ১, ৪-৫ ধাপের সীমা ১, স্পষ্ট সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_56",
    topicId: "top_ssc_biology_ch13_3",
    type: "CQ_CREATIVE",
    stem: "শিক্ষক বোর্ডে একটি পিরামিডের চিত্র এঁকে দেখালেন যার ভিত্তিটি খুব চওড়া এবং চূড়াটি অত্যন্ত সূচালো। তিনি বললেন, “বাস্তুতন্ত্রে শক্তির প্রবাহ প্রকাশ করতে এই পিরামিড ব্যবহৃত হয়। সংখ্যা বা বায়োমাসের পিরামিড ক্ষেত্রবিশেষে উল্টানো হলেও শক্তির পিরামিড প্রকৃতিতে সর্বদা এমন খাড়াই থাকে।”",
    options: null,
    explanation: {
      directAnswer: "গ) ভূমি থেকে শীর্ষ পর্যন্ত শক্তি ১০০ → ১০ → ১ → ০.১ একক। ঘ) উপরের স্তর কেবল নিচের স্তরের অংশবিশেষ শক্তি পায়, তাই শক্তি পিরামিড কখনো উল্টাতে পারে না।",
      coreConcept: "শক্তি পিরামিডের ভূমিতে উৎপাদক এবং শীর্ষে চূড়ান্ত খাদক থাকে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "প্রতিটি পুষ্টিস্তরের শক্তির বিন্যাস ছক হিসেবে সংজ্ঞা দিলে ১।" },
      kha: { mark: 2, criteria: "বড়জোর ২% লিখলে ১, রাসায়নিক শক্তি হিসেবে জমার কথা ১।" },
      ga: { mark: 3, criteria: "চারটি লেভেল ঠিক সাজালে ১, শক্তির মান ১, কমার কারণ ১।" },
      gha: { mark: 4, criteria: "শক্তির উৎস কেবল নিচের স্তর ১, ১০% স্থানান্তর ও মান ১, সংখ্যার পিরামিডের সাথে তুলনা ১, সিদ্ধান্ত ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_57",
    topicId: "top_ssc_biology_ch13_3",
    type: "CQ_CREATIVE",
    stem: "একটি বন্যপ্রাণী অভয়ারণ্যে হরিণের তুলনায় বাঘের সংখ্যা খুবই কম। একদল দর্শনার্থী প্রশ্ন করল, “বনে যদি হরিণ হাজার হাজার থাকতে পারে, তবে বাঘের সংখ্যা কেন মাত্র গুটিকয়েক?” গাইড উত্তর দিলেন, “এটি কোনো আকস্মিক ঘটনা নয়, বরং প্রাকৃতিক খাদ্যশৃঙ্খল ও শক্তির রূপান্তরের কঠোর নিয়মের ফল।”",
    options: null,
    explanation: {
      directAnswer: "গ) উদ্ভিদ → হরিণ → বাঘ পথে প্রতি ধাপে প্রায় ১০% শক্তি যায়। ঘ) বাঘের স্তরে শক্তি কম ও চাহিদা বেশি, তাই বাঘের সংখ্যা স্বাভাবিকভাবেই কম; গাইডের বক্তব্য সঠিক।",
      coreConcept: "উপরের ট্রফিক লেভেলে শক্তি কম বলে সেখানে কম সংখ্যক প্রাণী টিকে থাকতে পারে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "শিকলের সবচেয়ে উপরের খাদক হিসেবে পরিচয় দিলে ১।" },
      kha: { mark: 2, criteria: "শ্বসন ও কাজে তাপ হিসেবে খরচ ১, অব্যবহৃত অংশের কথা ১।" },
      ga: { mark: 3, criteria: "সঠিক শৃঙ্খল ১, দুই ধাপে শক্তির স্থানান্তর ১, ১০% হিসাব বা উদাহরণ ১।" },
      gha: { mark: 4, criteria: "স্তরভিত্তিক শক্তির তুলনা ১, বাঘের বেশি চাহিদা ১, সংখ্যা বেশি বা শূন্য হলে পরিণতি ১, মতামত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_58",
    topicId: "top_ssc_biology_ch13_4",
    type: "CQ_CREATIVE",
    stem: "কৃষিবিদ ড. জামান লক্ষ্য করলেন তার পরীক্ষামূলক খামারের একটি জমিতে দীর্ঘদিন কোনো ডাল বা শিম জাতীয় ফসল চাষ না করায় এবং অতিরিক্ত রাসায়নিক প্রয়োগের ফলে মাটির স্বাভাবিক উর্বরতা কমে গেছে। তিনি জমিতে রাসায়নিক সার প্রয়োগ বন্ধ করে এক মৌসুম মসুর ও ছোলা চাষ করলেন। পরবর্তী মৌসুমে দেখা গেল জমিতে কোনো বাড়তি ইউরিয়া সার ছাড়াই ধানের বাম্পার ফলন হয়েছে।",
    options: null,
    explanation: {
      directAnswer: "গ) রাইজোবিয়াম মূলের গুটিতে বায়বীয় নাইট্রোজেন সংবন্ধন করেছে এবং ফসলের অবশেষ পচে তা মাটিতে মিশেছে। ঘ) উর্বরতা ধরে রাখতে শিমজাতীয় ফসল ও জৈব উপায় রাসায়নিক সারের চেয়ে টেকসই।",
      coreConcept: "শিমজাতীয় উদ্ভিদ ও রাইজোবিয়ামের মিউচুয়ালিজম মাটিতে নাইট্রোজেনের জোগান বাড়ায়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 298
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "চক্রাকার প্রবাহের কথা থাকলে ১।" },
      kha: { mark: 2, criteria: "বেশি পুষ্টিকর ১, কারণ (জীবের অবশেষ, বিয়োজন বা জীবাণু) ১।" },
      ga: { mark: 3, criteria: "রাইজোবিয়াম ও গুটি ১, নাইট্রোজেন সংবন্ধন ও আদান-প্রদান ১, মাটিতে যোগ হওয়া ও ধানের ফলন ১।" },
      gha: { mark: 4, criteria: "জৈব পদ্ধতির সুবিধা ১, রাসায়নিকের ক্ষতির তুলনা ১, সীমাবদ্ধতা ১, মূল্যায়ন ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_59",
    topicId: "top_ssc_biology_ch13_4",
    type: "CQ_CREATIVE",
    stem: "একটি বাস্তুতন্ত্রের শক্তি ও পুষ্টির প্রবাহ নিচের মতো:\n(i) সূর্য → P → Q → R\n(ii) P, Q ও R-এর মৃতদেহ → S → পুষ্টি ভান্ডার → P\n(iii) P, Q, R ও S—প্রতিটি থেকেই শ্বসনে শক্তিক্ষয় ঘটে।",
    options: null,
    explanation: {
      directAnswer: "গ) P উৎপাদক, Q তৃণভোজী, R মাংসাশী, S বিয়োজক; S মৃতদেহকে অজৈব বস্তুতে পরিণত করে পুষ্টি ভান্ডারে ফেরায়। ঘ) P শক্তির প্রবেশপথ, S পুষ্টির ফেরার পথ; দুটির একটি ছাড়াও বাস্তুতন্ত্র টেকে না, তাই উক্তিটি যথার্থ।",
      coreConcept: "শক্তি একমুখী চলে, আর পুষ্টি বিয়োজকের মাধ্যমে উৎপাদকে ফেরে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 292
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "নিজের খাদ্য নিজে তৈরির কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "চক্রাকার বনাম একমুখী ১, কারণ ব্যাখ্যা ১।" },
      ga: { mark: 3, criteria: "P, Q, R, S ঠিক শনাক্ত করলে দেড়, S-এর কাজ ধাপে ব্যাখ্যা করলে দেড়।" },
      gha: { mark: 4, criteria: "S না থাকার প্রভাব ১, P না থাকার প্রভাব ১, দুটির তুলনা ১, উক্তি সম্পর্কে সিদ্ধান্ত ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_60",
    topicId: "top_ssc_biology_ch13_4",
    type: "CQ_CREATIVE",
    stem: "শিল্প বিপ্লবের পর থেকে কয়লা, পেট্রোলিয়াম ও প্রাকৃতিক গ্যাসের ব্যবহার বহুগুণ বেড়েছে। একই সাথে অপরিকল্পিত নগরায়ণ ও শিল্পকারখানার জন্য নির্বিচারে বন উজাড় হচ্ছে। বিজ্ঞানীরা সতর্ক করেছেন, বায়ুমণ্ডলে CO₂ বাড়তে থাকায় মেরু অঞ্চলের বরফ গলছে এবং সমুদ্রপৃষ্ঠের উচ্চতা বাড়ছে।",
    options: null,
    explanation: {
      directAnswer: "গ) জ্বালানি দহনে CO₂ বেশি আসছে, আর বন উজাড়ে কম শোষিত হচ্ছে। ঘ) সৌরশক্তি, দ্বিগুণ বৃক্ষরোপণ, পরিকল্পিত নগরায়ণ, আইন মানা ও সচেতনতা একসাথে দরকার।",
      coreConcept: "গ্রিনহাউস গ্যাস বাড়লে বায়ুর তাপমাত্রা বাড়ে; একে গ্রিনহাউস ইফেক্ট বলে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৬",
        pageNumber: 300
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "গ্রিনহাউস গ্যাস বৃদ্ধি ও তাপমাত্রা বৃদ্ধি দুটিই উল্লেখ করলে ১।" },
      kha: { mark: 2, criteria: "CO₂-এর আদান-প্রদান ১, O₂-এর আদান-প্রদান ১।" },
      ga: { mark: 3, criteria: "জ্বালানি দহনের ভূমিকা ১, বন উজাড়ের ভূমিকা ১, তাপমাত্রা ও সমুদ্রপৃষ্ঠের সাথে সম্পর্ক ১।" },
      gha: { mark: 4, criteria: "নির্গমন কমানোর উপায় ১, শোষণ বাড়ানোর উপায় ১, আইন ও সচেতনতা ১, তুলনামূলক সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
