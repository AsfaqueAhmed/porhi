import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter11QuestionsBatch2: QuestionData[] = [
  // -------------------------------------------------------------
  // Topic 11.1: প্রজননের ধারণা ও গুরুত্ব (MCQs 31 - 34)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_31",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "প্রজননের মৌলিক জৈবিক উদ্দেশ্য নিচের কোনটি?",
    options: [
      {
        id: "opt_bio_11_31_a",
        text: "দেহের ক্ষয়পূরণ করা",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_31_b",
        text: "প্রজাতির ধারাবাহিকতা রক্ষা",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_31_c",
        text: "দেহের রক্তচাপ নিয়ন্ত্রণ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_31_d",
        text: "এনজাইম উৎপাদন বৃদ্ধি",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রজাতির ধারাবাহিকতা রক্ষা।",
      coreConcept: "প্রজননের মূল লক্ষ্য হলো প্রজাতিকে বিলুপ্তির হাত থেকে রক্ষা করে পৃথিবীতে এর ধারাবাহিক অস্তিত্ব অক্ষুণ্ণ রাখা।",
      distractorAnalysis: {
        "opt_bio_11_31_a": "দেহের ক্ষয়পূরণ করে মাইটোসিস কোষ বিভাজন।",
        "opt_bio_11_31_c": "রক্তচাপ নিয়ন্ত্রণ করে সংবহনতন্ত্র ও হরমোন।",
        "opt_bio_11_31_d": "এনজাইম সংশ্লেষণ কোষের বিপাকীয় কাজের অংশ।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 233,
      },
      proTipShortcut: "প্রজনন = প্রজাতির অমরত্ব।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_32",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "কোন ধরনের প্রজননে অপত্যের মধ্যে নতুন বৈশিষ্ট্য সাধারণত আসে না?",
    options: [
      {
        id: "opt_bio_11_32_a",
        text: "যৌন প্রজনন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_32_b",
        text: "অযৌন প্রজনন",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_32_c",
        text: "সংকরায়ন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_32_d",
        text: "পর-পরাগায়ন",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অযৌন প্রজনন।",
      coreConcept: "অযৌন প্রজননে দুই জনকের জিন মেশে না বলে অপত্য জনকের প্রায় হুবহু হয়। কেবল মিউটেশন হলে সামান্য পার্থক্য আসতে পারে।",
      distractorAnalysis: {
        "opt_bio_11_32_a": "যৌন প্রজননে মিয়োসিসের ফলে প্রচুর জিনগত প্রকরণ সৃষ্টি হয়।",
        "opt_bio_11_32_c": "সংকরায়নে দুই ভিন্ন জাতের সংমিশ্রণে নতুন প্রকরণ আসে।",
        "opt_bio_11_32_d": "পর-পরাগায়নে দুটি ভিন্ন গাছের মিলন ঘটায় নতুন বৈশিষ্ট্যের সমাবেশ ঘটে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 234,
      },
      proTipShortcut: "অযৌন প্রজনন মানেই জিনগত কার্বন কপি বা ক্লোন।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_33",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "যৌন প্রজননের সবচেয়ে বড় বিবর্তনীয় গুরুত্ব কোনটি?",
    options: [
      {
        id: "opt_bio_11_33_a",
        text: "কম সময়ে অনেক বংশধর তৈরি করে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_33_b",
        text: "জননকোষের কোনো অপচয় ঘটে না",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_33_c",
        text: "বৈচিত্র্য এনে টিকে থাকার সুযোগ বাড়ায়",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_33_d",
        text: "অপত্যকে জনকের হুবহু অনুরূপ রাখে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বৈচিত্র্য এনে টিকে থাকার সুযোগ বাড়ায়।",
      coreConcept: "যৌন প্রজননে জিনের পুনর্বিন্যাসের ফলে জীবদেহে এমন সব নতুন বৈশিষ্ট্য তৈরি হয় যা প্রতিকূল পরিবর্তনশীল পরিবেশে জীবকে টিকে থাকতে সহায়তা করে।",
      distractorAnalysis: {
        "opt_bio_11_33_a": "কম সময়ে দ্রুত বংশবৃদ্ধি অযৌন প্রজননের সুবিধা।",
        "opt_bio_11_33_b": "যৌন প্রজননে প্রচুর জননকোষ অপচয় হয়।",
        "opt_bio_11_33_d": "হুবহু অপত্য হয় অযৌন প্রজননে; এতে অভিযোজনের সুযোগ কমে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 234,
      },
      proTipShortcut: "যৌন প্রজনন = ভ্যারিয়েশন = প্রাকৃতিক নির্বাচনে জয়ের চাবিকাঠি।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_34",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "সপুষ্পক উদ্ভিদের যৌন প্রজননের প্রধান অঙ্গ কোনটি?",
    options: [
      { id: "opt_bio_11_34_a", text: "মূল", isCorrect: false },
      { id: "opt_bio_11_34_b", text: "পাতা", isCorrect: false },
      { id: "opt_bio_11_34_c", text: "ফুল", isCorrect: true },
      { id: "opt_bio_11_34_d", text: "কাণ্ড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফুল।",
      coreConcept: "ফুল হলো উদ্ভিদের প্রজননের জন্য বিশেষভাবে রূপান্তরিত বিটপ, যা পুং ও স্ত্রী জননকোষ ধারণ করে যৌন প্রজনন সম্পন্ন করে।",
      distractorAnalysis: {
        opt_bio_11_34_a: "মূল পানি ও খনিজ লবণ শোষণ করে এবং গাছকে মাটিতে দৃঢ়ভাবে আটকে রাখে।",
        opt_bio_11_34_b: "পাতা সালোকসংশ্লেষণ প্রক্রিয়ায় খাদ্য তৈরি করে।",
        opt_bio_11_34_d: "কাণ্ড পাতা, ফুল ও ফল বহন করে এবং রস পরিবহন করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 234
      },
      proTipShortcut: "ফুল = উদ্ভিদের প্রধান প্রজনন অঙ্গ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------
  // Topic 11.2: একটি আদর্শ ফুল ও পুষ্পমঞ্জরি (MCQs 35 - 38)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_35",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "ফুলের বৃত্যাংশগুলো পরস্পর আলাদা থাকলে সেই বৃতিকে কী বলে?",
    options: [
      {
        id: "opt_bio_11_35_a",
        text: "যুক্তবৃতি",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_35_b",
        text: "বিযুক্তবৃতি",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_35_c",
        text: "যুক্তদল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_35_d",
        text: "বিযুক্তদল",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বিযুক্তবৃতি।",
      coreConcept: "বৃত্যাংশগুলো আলাদা থাকলে বিযুক্তবৃতি এবং জোড়া থাকলে যুক্তবৃতি বলে। একইভাবে পাপড়ির ক্ষেত্রে বিযুক্তদল ও যুক্তদল বলা হয়।",
      distractorAnalysis: {
        "opt_bio_11_35_a": "যুক্তবৃতিতে বৃত্যংশগুলো পরস্পরের সাথে যুক্ত থাকে।",
        "opt_bio_11_35_c": "যুক্তদল দলমণ্ডলের পাপড়ি জোড়া লাগলে বলা হয়।",
        "opt_bio_11_35_d": "বিযুক্তদল বলা হয় পাপড়ি আলাদা থাকলে; এখানে প্রশ্ন বৃতি নিয়ে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 234,
      },
      proTipShortcut: "বৃতি হলে ‘বৃতি’, পাপড়ি হলে ‘দল’।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_36",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "পুংকেশরের পুংদণ্ডের (Filament) শীর্ষে অবস্থিত স্ফীত থলিকে কী বলে?",
    options: [
      {
        id: "opt_bio_11_36_a",
        text: "পরাগধানী",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_36_b",
        text: "গর্ভমুণ্ড",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_36_c",
        text: "ডিম্বক",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_36_d",
        text: "যোজনী",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পরাগধানী।",
      coreConcept: "পুংকেশরের মাথায় থাকা থলির মতো অংশ হলো পরাগধানী যার ভেতরে পরাগরেণু উৎপন্ন ও সঞ্চিত হয়।",
      distractorAnalysis: {
        "opt_bio_11_36_b": "গর্ভমুণ্ড হলো স্ত্রীস্তবকের শীর্ষভাগ।",
        "opt_bio_11_36_c": "ডিম্বক হলো গর্ভাশয়ের ভেতরের বীজকোষ।",
        "opt_bio_11_36_d": "যোজনী পুংদণ্ড ও পরাগধানীকে যুক্ত রাখে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 235,
      },
      proTipShortcut: "পরাগধানী = পরাগরেণুর ভাণ্ডার।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_37",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "যে ফুলে পুংস্তবক ও স্ত্রীস্তবক কোনোটিই থাকে না, তাকে কী বলা হয়?",
    options: [
      {
        id: "opt_bio_11_37_a",
        text: "উভলিঙ্গ ফুল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_37_b",
        text: "একলিঙ্গ ফুল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_37_c",
        text: "ক্লীব ফুল",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_37_d",
        text: "সম্পূর্ণ ফুল",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্লীব ফুল।",
      coreConcept: "কোনো ফুলে যদি পুং ও স্ত্রী অত্যাবশ্যকীয় কোনো স্তবকই না থাকে, তবে তাকে ক্লীব ফুল বা নিরপেক্ষ ফুল বলে।",
      distractorAnalysis: {
        "opt_bio_11_37_a": "উভলিঙ্গ ফুলে দুটি স্তবকই উপস্থিত থাকে।",
        "opt_bio_11_37_b": "একলিঙ্গ ফুলে যেকোনো একটি স্তবক উপস্থিত থাকে।",
        "opt_bio_11_37_d": "সম্পূর্ণ ফুলে ৫টি স্তবকই বিদ্যমান থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 234,
      },
      proTipShortcut: "ক্লীব = কোনো জনন স্তবক নেই।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_38",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "নিয়ত পুষ্পমঞ্জরির (Cymose) ক্ষেত্রে নিচের কোনটি সত্য?",
    options: [
      {
        id: "opt_bio_11_38_a",
        text: "মঞ্জরিদণ্ড অবিরত বাড়তে থাকে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_38_b",
        text: "শীর্ষে ফুল ফুটে দণ্ডের বৃদ্ধি থামে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_38_c",
        text: "সবচেয়ে পুরোনো ফুল গোড়ায় থাকে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_38_d",
        text: "দণ্ডে কেবল একটি ফুল থাকে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শীর্ষে ফুল ফুটে দণ্ডের বৃদ্ধি থামে।",
      coreConcept: "নিয়ত পুষ্পমঞ্জরিতে মঞ্জরিদণ্ডের মাথায় ফুল ফোটে বলে দণ্ডটির বৃদ্ধি থেমে যায়। তাই পুরোনো ফুল থাকে ওপরে, নতুন ফুল নিচে।",
      distractorAnalysis: {
        "opt_bio_11_38_a": "অবিরত বাড়তে থাকা অনিয়ত পুষ্পমঞ্জরির বৈশিষ্ট্য।",
        "opt_bio_11_38_c": "গোড়ায় পুরোনো ফুল থাকে অনিয়ত মঞ্জরিতে।",
        "opt_bio_11_38_d": "পুষ্পমঞ্জরি মানেই দণ্ডে একাধিক ফুলের বিন্যাস।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 237,
      },
      proTipShortcut: "নিয়ত = বৃদ্ধি সীমিত; অনিয়ত = বৃদ্ধি চলতে থাকে।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.3: পরাগায়ন ও রূপতাত্ত্বিক অভিযোজন (MCQs 39 - 42)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_39",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "পতঙ্গপরাগী ফুলের পরাগরেণু ও গর্ভমুণ্ড আঠালো হওয়ার সুবিধা কী?",
    options: [
      {
        id: "opt_bio_11_39_a",
        text: "বাতাসে অনেক দূর উড়তে পারে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_39_b",
        text: "পতঙ্গের গায়ে সহজে আটকে যায়",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_39_c",
        text: "পানিতে সহজে ভেসে থাকে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_39_d",
        text: "পরাগরেণু রোদে শুকিয়ে যায় না",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পতঙ্গের গায়ে সহজে আটকে যায়।",
      coreConcept: "আঠালো পরাগরেণু পতঙ্গের গায়ে লেগে অন্য ফুলে যায় এবং আঠালো গর্ভমুণ্ডে আটকে থাকে। এভাবে পতঙ্গপরাগায়ন সহজ হয়।",
      distractorAnalysis: {
        "opt_bio_11_39_a": "বাতাসে ওড়ার জন্য পরাগরেণু হালকা হয়; আঠালো হলে সুবিধা হয় না।",
        "opt_bio_11_39_c": "পানিতে ভাসার সঙ্গে আঠালো হওয়ার সম্পর্ক নেই; পানিপরাগী ফুল ক্ষুদ্র ও হালকা।",
        "opt_bio_11_39_d": "আঠালো ভাবের মূল কাজ পতঙ্গের মাধ্যমে বহন, রোদ থেকে সুরক্ষা নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 238,
      },
      proTipShortcut: "আঠালো পরাগ = পতঙ্গবাহিত; হালকা পরাগ = বায়ুবাহিত।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_40",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "নিচের কোনটি পাঠ্যপুস্তকে পর-পরাগায়নের উদাহরণ?",
    options: [
      {
        id: "opt_bio_11_40_a",
        text: "ধানের একই গাছের দুই ফুল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_40_b",
        text: "নিজের পরাগে নিষিক্ত ধুতুরা",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_40_c",
        text: "আলাদা গাছে ফুল হওয়া পেঁপে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_40_d",
        text: "একই ফুলে পরাগ পড়া সরিষা",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আলাদা গাছে ফুল হওয়া পেঁপে।",
      coreConcept: "পেঁপের পুরুষ ও স্ত্রী ফুল সাধারণত আলাদা গাছে হয়, তাই এক গাছের পরাগ অন্য গাছে যেতে হয়। এটি পর-পরাগায়ন। শিমুলেও পর-পরাগায়ন ঘটে।",
      distractorAnalysis: {
        "opt_bio_11_40_a": "একই গাছের দুটি ফুলে পরাগ সংযোগও স্ব-পরাগায়ন।",
        "opt_bio_11_40_b": "ধুতুরা পাঠ্যবইয়ে স্ব-পরাগায়নের উদাহরণ।",
        "opt_bio_11_40_d": "একই ফুলে পরাগ সংযোগ হলে তা স্ব-পরাগায়ন।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 238,
      },
      proTipShortcut: "পেঁপে ও শিমুল = পর-পরাগায়ন।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_41",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "প্রাণিপরাগী ফুলের প্রধান বৈশিষ্ট্য কোনটি?",
    options: [
      {
        id: "opt_bio_11_41_a",
        text: "ফুল অত্যন্ত ক্ষুদ্র ও বর্ণহীন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_41_b",
        text: "ফুল মোটামুটি বড় বা মঞ্জরিতে সাজানো",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_41_c",
        text: "গর্ভমুণ্ড পালকের মতো ও শাখান্বিত",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_41_d",
        text: "পুংপুষ্প পানিতে ভেসে বেড়ায়",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফুল মোটামুটি বড় বা মঞ্জরিতে সাজানো।",
      coreConcept: "প্রাণিপরাগী ফুলে (যেমন কদম, শিমুল, কচু) ফুল বড় বা পুষ্পমঞ্জরিতে একত্রিত থাকে যেন দূর থেকে পাখি, বাদুড় বা প্রাণীর চোখে পড়ে।",
      distractorAnalysis: {
        "opt_bio_11_41_a": "ক্ষুদ্র ও বর্ণহীন ফুল হলো বায়ুপরাগী ফুল।",
        "opt_bio_11_41_c": "পালকের মতো গর্ভমুণ্ড ধানের মতো বায়ুপরাগী ফুলে থাকে।",
        "opt_bio_11_41_d": "ভাসমান পুংপুষ্প পাতাশেওলার মতো পানিপরাগী উদ্ভিদে দেখা যায়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 239,
      },
      proTipShortcut: "প্রাণিপরাগী = বড় সাইজ ও তীব্র আকর্ষণ (কদম, শিমুল)।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_42",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "বহু প্রজন্ম ধরে শুধু স্ব-পরাগায়ন হলে উদ্ভিদে কী ঘটে?",
    options: [
      {
        id: "opt_bio_11_42_a",
        text: "নতুন বৈশিষ্ট্য দ্রুত বাড়তে থাকে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_42_b",
        text: "পরিবেশে মানিয়ে নেওয়ার ক্ষমতা কমে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_42_c",
        text: "পরাগরেণু তৈরি বন্ধ হয়ে যায়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_42_d",
        text: "জাতের বৈশিষ্ট্য দ্রুত বদলে যায়",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পরিবেশে মানিয়ে নেওয়ার ক্ষমতা কমে।",
      coreConcept: "স্ব-পরাগায়নে নতুন জিনের সমাবেশ কম হয়, তাই বৈচিত্র্য কমে। ফলে বংশধরের অভিযোজন ক্ষমতা কমতে থাকে এবং প্রজাতি বিলুপ্তির ঝুঁকিতে পড়তে পারে।",
      distractorAnalysis: {
        "opt_bio_11_42_a": "বাইরের জিন না আসায় নতুন বৈশিষ্ট্য বরং কম আসে।",
        "opt_bio_11_42_c": "পরাগরেণু তৈরি স্বাভাবিক থাকে।",
        "opt_bio_11_42_d": "স্ব-পরাগায়নে জাতের বৈশিষ্ট্য প্রায় অপরিবর্তিত থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 237,
      },
      proTipShortcut: "স্ব-পরাগায়নের দুর্বলতা = জীবনীশক্তি হ্রাস।",
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.4: গ্যামেটোফাইট ও উদ্ভিদের নিষেক (MCQs 43 - 46)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_43",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "পরাগরেণুর বাইরের ত্বকটির নাম কী?",
    options: [
      {
        id: "opt_bio_11_43_a",
        text: "অন্তঃত্বক",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_43_b",
        text: "বহিঃত্বক",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_43_c",
        text: "বীজত্বক",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_43_d",
        text: "ফলত্বক",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বহিঃত্বক।",
      coreConcept: "পরাগরেণুর দুটি ত্বক থাকে: বাইরে বহিঃত্বক (Exine) এবং ভেতরে পাতলা অন্তঃত্বক (Intine)।",
      distractorAnalysis: {
        "opt_bio_11_43_a": "অন্তঃত্বক ভেতরের পাতলা স্তর, এটিই পরাগনালি গঠনে বেড়ে ওঠে।",
        "opt_bio_11_43_c": "বীজত্বক বীজের আবরণ, ডিম্বকের ত্বক থেকে তৈরি হয়।",
        "opt_bio_11_43_d": "ফলত্বক গর্ভাশয়ের প্রাচীর থেকে তৈরি হয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 239,
      },
      proTipShortcut: "বহিঃত্বক বাইরে, অন্তঃত্বক ভেতরে।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_44",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "ডিম্বকে একটি ডিপ্লয়েড কোষের মিয়োসিসে তৈরি ৪টি কোষের কয়টি টিকে থেকে ভ্রূণথলি গঠন করে?",
    options: [
      {
        id: "opt_bio_11_44_a",
        text: "১টি",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_44_b",
        text: "২টি",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_44_c",
        text: "৩টি",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_44_d",
        text: "৪টি",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১টি।",
      coreConcept: "ডিম্বকরন্ধ্রের কাছের একটি কোষ মিয়োসিসে চারটি হ্যাপ্লয়েড কোষ দেয়। ওপরের তিনটি নষ্ট হয় এবং সবচেয়ে নিচেরটি বেড়ে ভ্রূণথলি গঠন করে।",
      distractorAnalysis: {
        "opt_bio_11_44_b": "তিনটি কোষ নষ্ট হয়, তাই দুটি টিকে থাকে না।",
        "opt_bio_11_44_c": "৩টি নষ্ট হয়ে যায়, টিকে থাকে না।",
        "opt_bio_11_44_d": "পরাগ মাতৃকোষের ক্ষেত্রে চারটিই পরাগরেণু হয়; ডিম্বকে তা হয় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 240,
      },
      proTipShortcut: "৪টির ৩টি নষ্ট, ১টি থেকে ভ্রূণথলি।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_45",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "চালতা ও আপেল কোন প্রকৃতির ফল?",
    options: [
      {
        id: "opt_bio_11_45_a",
        text: "প্রকৃত ফল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_45_b",
        text: "অপ্রকৃত ফল",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_45_c",
        text: "যৌগিক ফল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_45_d",
        text: "গুচ্ছ ফল",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অপ্রকৃত ফল।",
      coreConcept: "গর্ভাশয়ের সঙ্গে ফুলের অন্য অংশও ফলের অংশ হলে তাকে অপ্রকৃত ফল বলে। চালতায় মাংসল বৃত্যাংশ ফলকে ঘিরে থাকে, আর আপেলের খাওয়ার অংশের বেশির ভাগ গর্ভাশয়ের বাইরের।",
      distractorAnalysis: {
        "opt_bio_11_45_a": "আম ও জাম কেবল গর্ভাশয় থেকে তৈরি হয় বলে প্রকৃত ফল।",
        "opt_bio_11_45_c": "যৌগিক ফল পুরো পুষ্পমঞ্জরি থেকে হয়, যেমন কাঁঠাল।",
        "opt_bio_11_45_d": "গুচ্ছ ফল একটি ফুলের কয়েকটি আলাদা গর্ভাশয় থেকে হয়, যেমন আতা।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 243,
      },
      proTipShortcut: "আম, জাম প্রকৃত; আপেল, চালতা অপ্রকৃত।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_46",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "একটি পুষ্পমঞ্জরির সব ফুল মিলে একটি ফলে পরিণত হলে তাকে কী বলে?",
    options: [
      {
        id: "opt_bio_11_46_a",
        text: "সরল ফল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_46_b",
        text: "গুচ্ছ ফল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_46_c",
        text: "যৌগিক ফল",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_46_d",
        text: "প্রকৃত ফল",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: যৌগিক ফল।",
      coreConcept: "একটি পুষ্পমঞ্জরির সবকটি ফুল একত্রে মিশে যখন একটি ফলে পরিণত হয় তাকে যৌগিক ফল বলে (যেমন কাঁঠাল ও আনারস)।",
      distractorAnalysis: {
        "opt_bio_11_46_a": "সরল ফল একটি ফুলের একটি গর্ভাশয় থেকে হয়, যেমন আম।",
        "opt_bio_11_46_b": "গুচ্ছ ফল একটি ফুলের একাধিক মুক্ত গর্ভাশয় থেকে তৈরি হয় (আতা)।",
        "opt_bio_11_46_d": "প্রকৃত ফল বলা হয় শুধু গর্ভাশয় থেকে ফল হলে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 243,
      },
      proTipShortcut: "কাঁঠাল ও আনারস = যৌগিক ফল।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.5: মানব প্রজননতন্ত্র ও ভ্রূণের বিকাশ (MCQs 47 - 50)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_47",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "পুরুষের গৌণ যৌন বৈশিষ্ট্যের প্রকাশ ও শুক্রাণু উৎপাদন নিয়ন্ত্রণে প্রধান ভূমিকা পালন করে কোন হরমোন?",
    options: [
      {
        id: "opt_bio_11_47_a",
        text: "ইস্ট্রোজেন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_47_b",
        text: "প্রোজেস্টেরন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_47_c",
        text: "টেস্টোস্টেরন",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_47_d",
        text: "ইনসুলিন",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: টেস্টোস্টেরন।",
      coreConcept: "শুক্রাশয় থেকে টেস্টোস্টেরন ক্ষরিত হয়। এটি শুক্রাণু তৈরি, দাড়ি-গোঁফ গজানো ও গলার স্বর পরিবর্তনে ভূমিকা রাখে।",
      distractorAnalysis: {
        "opt_bio_11_47_a": "ইস্ট্রোজেন নারীদেহের প্রধান যৌন হরমোন।",
        "opt_bio_11_47_b": "প্রোজেস্টেরন গর্ভধারণ বজায় রাখতে সাহায্য করে।",
        "opt_bio_11_47_d": "ইনসুলিন রক্তের গ্লুকোজের মাত্রা নিয়ন্ত্রণ করে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 245,
      },
      proTipShortcut: "পুরুষ হরমোন = টেস্টোস্টেরন।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_48",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "বেশির ভাগ স্থলজ প্রাণীতে কোন ধরনের নিষেক ঘটে?",
    options: [
      {
        id: "opt_bio_11_48_a",
        text: "বহিঃনিষেক",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_48_b",
        text: "অন্তঃনিষেক",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_48_c",
        text: "দ্বিনিষেক",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_48_d",
        text: "স্ব-নিষেক",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অন্তঃনিষেক।",
      coreConcept: "স্থলজ প্রাণীর নিষেক সাধারণত স্ত্রী প্রাণীর দেহের ভেতরে ঘটে, একে অন্তঃনিষেক বলে। এতে জননকোষ শুকিয়ে যায় না। মাছ ও ব্যাঙে দেহের বাইরে পানিতে বহিঃনিষেক হয়; হাঙ্গর ব্যতিক্রম।",
      distractorAnalysis: {
        "opt_bio_11_48_a": "বহিঃনিষেক সাধারণত মাছ ও ব্যাঙের মতো জলে জনন করা প্রাণীতে ঘটে।",
        "opt_bio_11_48_c": "দ্বিনিষেক সপুষ্পক উদ্ভিদের বৈশিষ্ট্য।",
        "opt_bio_11_48_d": "বেশির ভাগ স্থলজ প্রাণী একলিঙ্গ, তাই নিজের জননকোষে নিষেক হয় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 244,
      },
      proTipShortcut: "মাছ-ব্যাঙ বাইরে, স্থলজ প্রাণী ভেতরে; ব্যতিক্রম হাঙ্গর।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_49",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "কোন অবস্থায় ভ্রূণ জরায়ুতে পৌঁছে তার প্রাচীরে সংস্থাপিত হয়?",
    options: [
      {
        id: "opt_bio_11_49_a",
        text: "মরুলা",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_49_b",
        text: "ব্লাস্টোসিস্ট",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_49_c",
        text: "জাইগোট",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_49_d",
        text: "ফিটাস",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ব্লাস্টোসিস্ট।",
      coreConcept: "ক্লিভেজে তৈরি মরুলা আরও বিভক্ত হয়ে ব্লাস্টোসিস্ট হয়। এ অবস্থায় ভ্রূণ জরায়ুতে পৌঁছে তার প্রাচীরে সংযুক্ত হয়।",
      distractorAnalysis: {
        "opt_bio_11_49_a": "মরুলা প্রায় ১৬ কোষের আগের অবস্থা; তখনো ভ্রূণ ডিম্বনালির পথে থাকে।",
        "opt_bio_11_49_c": "জাইগোট ডিম্বনালিতে তৈরি এক কোষের প্রথম অবস্থা।",
        "opt_bio_11_49_d": "প্রায় ৮ সপ্তাহের ভ্রূণকে ফিটাস বলে, তখন সংস্থাপন অনেক আগেই শেষ।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 246,
      },
      proTipShortcut: "জাইগোট → মরুলা → ব্লাস্টোসিস্ট → সংস্থাপন।",
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_50",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "অমরা থেকে ক্ষরিত কোন হরমোন গর্ভাবস্থা বজায় রাখতে সাহায্য করে?",
    options: [
      {
        id: "opt_bio_11_50_a",
        text: "প্রোজেস্টেরন",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_50_b",
        text: "টেস্টোস্টেরন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_50_c",
        text: "থাইরক্সিন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_50_d",
        text: "ইনসুলিন",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রোজেস্টেরন।",
      coreConcept: "অমরা থেকে গোনাডোট্রপিন ও প্রোজেস্টেরন ক্ষরিত হয়। প্রোজেস্টেরন জরায়ু ও অমরার বৃদ্ধি ঠিক রেখে গর্ভাবস্থা বজায় রাখে।",
      distractorAnalysis: {
        "opt_bio_11_50_b": "টেস্টোস্টেরন শুক্রাশয়ের হরমোন।",
        "opt_bio_11_50_c": "থাইরক্সিন থাইরয়েড গ্রন্থির হরমোন, এটি বৃদ্ধি ও বিপাক নিয়ন্ত্রণ করে।",
        "opt_bio_11_50_d": "ইনসুলিন অগ্ন্যাশয় থেকে আসে এবং রক্তের শর্করা কমায়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 245,
      },
      proTipShortcut: "প্রোজেস্টেরন = গর্ভাবস্থা রক্ষাকারী হরমোন।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.6: প্রজনন স্বাস্থ্য ও যৌনবাহিত রোগ (MCQs 51 - 54)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_51",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "সাধারণত কত বছর বয়সে নারীর ঋতুস্রাব চিরতরে বন্ধ হয় (মেনোপজ)?",
    options: [
      {
        id: "opt_bio_11_51_a",
        text: "৪০ থেকে ৫০ বছরে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_51_b",
        text: "১৮ থেকে ২৫ বছরে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_51_c",
        text: "২৫ থেকে ৩৫ বছরে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_51_d",
        text: "৬৫ থেকে ৭৫ বছরে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৪০ থেকে ৫০ বছরে।",
      coreConcept: "মেয়েদের ঋতুস্রাব বয়ঃসন্ধিতে শুরু হয়ে সাধারণত ৪০–৫০ বছর বয়স পর্যন্ত চলে। এরপর তা স্থায়ীভাবে বন্ধ হওয়াকে মেনোপজ বা রজনিবৃত্তি বলে। গর্ভাবস্থায় ঋতুস্রাব সাময়িকভাবে বন্ধ থাকে।",
      distractorAnalysis: {
        "opt_bio_11_51_b": "এ বয়সে ঋতুচক্র স্বাভাবিকভাবে চলে।",
        "opt_bio_11_51_c": "এ বয়সেও নারীর প্রজনন ক্ষমতা সাধারণত বজায় থাকে।",
        "opt_bio_11_51_d": "এর অনেক আগেই সাধারণত ঋতুস্রাব বন্ধ হয়ে যায়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 246,
      },
      proTipShortcut: "গর্ভাবস্থায় বন্ধ থাকা সাময়িক, মেনোপজে বন্ধ হওয়া স্থায়ী।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_52",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "কোনটির মাধ্যমে HIV ছড়াতে পারে?",
    options: [
      {
        id: "opt_bio_11_52_a",
        text: "আক্রান্ত ব্যক্তির সঙ্গে হাত মেলানো",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_52_b",
        text: "আক্রান্ত ব্যক্তির ব্যবহৃত সিরিঞ্জ ব্যবহার",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_52_c",
        text: "আক্রান্ত ব্যক্তির সঙ্গে একসঙ্গে খাওয়া",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_52_d",
        text: "আক্রান্ত ব্যক্তিকে কামড়ানো মশার কামড়",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আক্রান্ত ব্যক্তির ব্যবহৃত সিরিঞ্জ ব্যবহার।",
      coreConcept: "ব্যবহৃত সিরিঞ্জে লেগে থাকা রক্তের সঙ্গে HIV সরাসরি অন্যের রক্তে ঢুকতে পারে। সংক্রমিত রক্ত, অনিরাপদ যৌনমিলন এবং মা থেকে সন্তানেও এটি ছড়ায়।",
      distractorAnalysis: {
        "opt_bio_11_52_a": "হাত মেলানো বা সামাজিক সংস্পর্শে HIV ছড়ায় না।",
        "opt_bio_11_52_c": "লালা বা খাবারের মাধ্যমে HIV ছড়ায় না।",
        "opt_bio_11_52_d": "HIV মশার দেহে টিকে বংশবৃদ্ধি করে না, তাই মশার কামড়ে ছড়ায় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 249,
      },
      proTipShortcut: "এক সিরিঞ্জ একবারই: রক্তের সংযোগই HIV সংক্রমণের পথ।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_53",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "এইডস রোগের সম্ভাব্য লক্ষণ কোনটি?",
    options: [
      {
        id: "opt_bio_11_53_a",
        text: "কয়েক ঘণ্টার মধ্যে দৃষ্টিশক্তি হারানো",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_53_b",
        text: "এক মাসের বেশি জ্বর ও দ্রুত ওজন কমা",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_53_c",
        text: "গলা ফুলে গলগণ্ড দেখা দেওয়া",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_53_d",
        text: "রক্তে শর্করা স্থায়ীভাবে বেড়ে যাওয়া",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এক মাসের বেশি জ্বর ও দ্রুত ওজন কমা।",
      coreConcept: "এইডসে দ্রুত ওজন কমা, এক মাসের বেশি জ্বর, দীর্ঘদিন পাতলা পায়খানা ও শুকনা কাশি দেখা দিতে পারে। এসব লক্ষণ অন্য রোগেও হয়, তাই রক্ত পরীক্ষা ছাড়া নিশ্চিত হওয়া যায় না।",
      distractorAnalysis: {
        "opt_bio_11_53_a": "এটি এইডসের সাধারণ লক্ষণ নয়।",
        "opt_bio_11_53_c": "গলগণ্ড সাধারণত আয়োডিনের অভাবে হয়।",
        "opt_bio_11_53_d": "রক্তে শর্করা বেড়ে থাকা ডায়াবেটিসের লক্ষণ।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 250,
      },
      proTipShortcut: "লক্ষণ দেখে সন্দেহ, রক্ত পরীক্ষায় নিশ্চিত।",
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_54",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "HIV আক্রান্ত মা থেকে শিশুর দেহে ভাইরাসটি কীভাবে যেতে পারে?",
    options: [
      {
        id: "opt_bio_11_54_a",
        text: "মায়ের কোলে থাকলে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_54_b",
        text: "বুকের দুধের মাধ্যমে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_54_c",
        text: "মায়ের হাতে খাবার খেলে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_54_d",
        text: "মায়ের কাপড় ব্যবহার করলে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বুকের দুধের মাধ্যমে।",
      coreConcept: "আক্রান্ত মায়ের কাছ থেকে গর্ভাবস্থায় ভ্রূণে এবং পরে বুকের দুধের মাধ্যমে শিশুতে HIV যেতে পারে। তাই আক্রান্ত মায়ের চিকিৎসকের তত্ত্বাবধানে থাকা জরুরি।",
      distractorAnalysis: {
        "opt_bio_11_54_a": "কোলে থাকা বা স্পর্শে HIV ছড়ায় না।",
        "opt_bio_11_54_c": "খাবার বা হাতের স্পর্শে HIV ছড়ায় না।",
        "opt_bio_11_54_d": "কাপড়ের মাধ্যমে HIV ছড়ায় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 249,
      },
      proTipShortcut: "মা থেকে সন্তানে: গর্ভে এবং বুকের দুধে।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // CREATIVE QUESTIONS (CQs 55 - 60) - 1 CQ per topic
  // -------------------------------------------------------------
  {
    id: "q_bio_11_55",
    topicId: "top_ssc_biology_ch11_1",
    type: "CQ_CREATIVE",
    stem: "কৃষি বিজ্ঞানী ড. জামান আলুর টিউবার ও আখের কাণ্ড কেটে জমিতে রোপণ করলেন এবং দেখলেন কয়েক দিনের মধ্যেই অসংখ্য নতুন সুস্থ গাছ গজিয়ে উঠেছে। তবে তিনি লক্ষ্য করলেন, তীব্র খরা ও নতুন ছত্রাকের আক্রমণে এই পুরো ক্ষেতের গাছগুলো একইভাবে ক্ষতিগ্রস্ত হলো। তিনি বললেন, “যদি এই গাছগুলো যৌন জনন প্রক্রিয়ার মাধ্যমে উদ্ভাবিত হতো, তবে কিছু গাছ হয়তো এই আক্রমণ প্রতিরোধ করতে পারত।”",
    options: null,
    explanation: {
      directAnswer: "গ: আলু ও আখে অঙ্গজ (অযৌন) প্রজনন হয়েছে; এতে দ্রুত ও জনকের মতো গাছ মেলে, কিন্তু বৈচিত্র্য আসে না। ঘ: উক্তিটি যথার্থ; সব গাছ জিনগতভাবে প্রায় একই হওয়ায় সবাই একইভাবে সংবেদনশীল ছিল।",
      coreConcept: "অযৌন প্রজননে জিনগত অভিন্নতার কারণে মহামারী ঝুঁকি এবং যৌন প্রজননের জিনগত বৈচিত্র্যের মাধ্যমে বেঁচে থাকার সুবিধা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 234,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: পুং ও স্ত্রী জননকোষের মিলনে নতুন জীব সৃষ্টির কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: একটি জনক থেকে মিয়োসিস ও নিষেক ছাড়া অপত্য হয়, তা বললে। ১ নম্বর: তাই জিনগতভাবে জনকের অনুরূপ, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: অঙ্গজ (অযৌন) প্রজনন শনাক্ত করলে। ১ নম্বর: অন্তত দুটি সুবিধা লিখলে। ১ নম্বর: উদ্দীপকের ক্ষতির সঙ্গে মিলিয়ে অসুবিধা লিখলে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: সব গাছের জিনগত মিলের কারণ বললে। ১ নম্বর: সমান সংবেদনশীলতা ও সমান ক্ষতির সম্পর্ক দেখালে। ১ নম্বর: যৌন জননে কেন কিছু গাছ টিকতে পারত, তা বোঝালে। ১ নম্বর: খরা ও ছত্রাকের ভূমিকাসহ রায় দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_56",
    topicId: "top_ssc_biology_ch11_2",
    type: "CQ_CREATIVE",
    stem: "একটি বাগানে দুটি ভিন্ন উদ্ভিদ রোপণ করা হলো। উদ্ভিদ-P এর ফুলে পুষ্পাক্ষ, সবুজ বৃতি, আকর্ষণীয় সাদা পাপড়ি, পুংকেশর ও গর্ভকেশর সবই বিদ্যমান। অপরপক্ষে উদ্ভিদ-Q এর কোনো কোনো ফুলে কেবল পুংকেশর থাকে, আবার কোনো ফুলে কেবল গর্ভকেশর থাকে; কোনো ফুলেই দুটি একসাথে দেখা যায় না।",
    options: null,
    explanation: {
      directAnswer: "গ: P-এর সাহায্যকারী স্তবক পুষ্পাক্ষ, বৃতি ও দলমণ্ডল; অত্যাবশ্যকীয় স্তবক পুংস্তবক ও স্ত্রীস্তবক। ঘ: ফল ধারণের নিশ্চয়তায় P এগিয়ে, আর নতুন বৈশিষ্ট্য সৃষ্টির সম্ভাবনায় Q এগিয়ে।",
      coreConcept: "স্তবকের উপস্থিতি ও অনুপস্থিতির ভিত্তিতে ফুলের শ্রেণিবিন্যাস এবং উদ্ভিদের প্রজননগত প্রভাব।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 237,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: স্তবকগুলোকে ধারণ করার কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: পাঁচ স্তবকের কোনোটি না থাকলে ফুল অসম্পূর্ণ, তা বললে। ১ নম্বর: Q-এর প্রতিটি ফুলে একটি জনন স্তবক নেই, তা দেখালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: সাহায্যকারী ও অত্যাবশ্যকীয় স্তবক আলাদা করলে। ২ নম্বর: স্তবকগুলোর গঠন সঠিকভাবে লিখলে (অর্ধেক ঠিক হলে ১)।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: P উভলিঙ্গ ও Q একলিঙ্গ শনাক্ত করলে। ১ নম্বর: ফল ধারণের নিশ্চয়তা তুলনা করলে। ১ নম্বর: বৈচিত্র্য ও অভিযোজন তুলনা করলে। ১ নম্বর: শর্তসহ সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_57",
    topicId: "top_ssc_biology_ch11_3",
    type: "CQ_CREATIVE",
    stem: "একটি বিজ্ঞান মেলায় দুটি মডেল প্রদর্শন করা হলো। প্রথম মডেলে একটি বড় লাল জবা ফুল, যার পাপড়ির গোড়ায় মিষ্টি রস রয়েছে এবং আঠালো পরাগরেণু প্রজাপতির গায়ে লেগে আছে। দ্বিতীয় মডেলে একটি জলাশয়ে লম্বা বৃন্তযুক্ত একটি স্ত্রী ফুল পানির ওপরে ভেসে আছে। কয়েকটি ক্ষুদ্র পুরুষ ফুল গাছ থেকে আলাদা হয়ে পানিতে ভেসে এসে স্ত্রী ফুলটিকে স্পর্শ করছে।",
    options: null,
    explanation: {
      directAnswer: "গ: ২য় মডেল পানিপরাগী পাতাশেওলা; ক্ষুদ্র পুরুষ ফুল আলাদা হয়ে ভেসে লম্বা বৃন্তের স্ত্রী ফুলে পৌঁছায়। ঘ: দুটি মডেলই নিজ পরিবেশে কার্যকর; পতঙ্গপরাগায়ন বেশি লক্ষ্যভেদী, পানিপরাগায়ন জলজ পরিবেশে উপযোগী।",
      coreConcept: "পরাগায়নের বিভিন্ন মাধ্যম (পতঙ্গ ও পানি) এবং জলজ ও স্থলজ উদ্ভিদের বিশেষ অভিযোজন কৌশল।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 239,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: একই প্রজাতির দুটি ভিন্ন গাছের ফুলের মধ্যে পরাগ সংযোগের কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: রং ও গন্ধ পতঙ্গকে আকর্ষণ করে, তা বললে। ১ নম্বর: এতে পরাগ এক ফুল থেকে অন্য ফুলে যায়, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: পাতাশেওলা বা পানিপরাগী ফুল শনাক্ত করলে। ২ নম্বর: পুরুষ ও স্ত্রী ফুলের বৈশিষ্ট্য এবং মিলনের ধাপ উদ্দীপকের সঙ্গে মিলিয়ে লিখলে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: ১ম মডেলের বাহকের সুবিধা-সীমা লিখলে। ১ নম্বর: ২য় মডেলের বাহকের সুবিধা-সীমা লিখলে। ১ নম্বর: পরিবেশের সঙ্গে সম্পর্ক দেখালে। ১ নম্বর: তুলনামূলক সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_58",
    topicId: "top_ssc_biology_ch11_4",
    type: "CQ_CREATIVE",
    stem: "আম গাছের ফুল ফোটার পর পরাগায়ন ঘটল। গর্ভমুণ্ডে পরাগরেণু অঙ্কুরিত হয়ে নালিকা তৈরি করল যা গর্ভদণ্ড ভেদ করে ডিম্বকে প্রবেশ করল। সেখানে গিয়ে পরাগনালিকা থেকে দুটি পুং জননকোষ মুক্ত হলো। একটি পুং জননকোষ ডিম্বাণুর সাথে মিলিত হয়ে গঠন করল $X$, এবং অপর পুং জননকোষটি কেন্দ্রীয় গৌণ নিউক্লিয়াসের সাথে মিলিত হয়ে গঠন করল $Y$। কিছু দিন পর গর্ভাশয়টি একটি রসালো সুমিষ্ট আমে পরিণত হলো।",
    options: null,
    explanation: {
      directAnswer: "গ: X হলো জাইগোট (n + n = 2n) এবং Y হলো সস্য কোষ (2n + n = 3n)। ঘ: আমে শুধু গর্ভাশয় ফলে পরিণত হওয়ায় এটি প্রকৃত ফল; আপেল ও চালতায় ফুলের অন্য অংশও ফল গঠনে যোগ দেয় বলে এরা অপ্রকৃত।",
      coreConcept: "সপুষ্পক উদ্ভিদের দ্বিনিষেক, ত্রিমিলন এবং ফল ও বীজের বিকাশ।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 242,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: শুধু গর্ভাশয় থেকে ফল হওয়ার কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: ডিম্বাণুর নিষেকে ভ্রূণ হয়, তা বললে। ১ নম্বর: গৌণ নিউক্লিয়াসের নিষেকে সস্য হয়ে ভ্রূণকে খাদ্য দেয়, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: X জাইগোট ও Y সস্য শনাক্ত করলে। ১ নম্বর: X-এর সঠিক সমীকরণ (2n) দিলে। ১ নম্বর: Y-এর সঠিক সমীকরণ (3n) দিলে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: প্রকৃত ও অপ্রকৃত ফলের ভিত্তি বললে। ১ নম্বর: আম কেন প্রকৃত, উদ্দীপক থেকে দেখালে। ১ নম্বর: আপেল ও চালতায় অন্য অংশের ভূমিকা বললে। ১ নম্বর: যুক্তিসহ সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_59",
    topicId: "top_ssc_biology_ch11_5",
    type: "CQ_CREATIVE",
    stem: "মানব প্রজননের একটি অ্যানিমেশনে দেখা গেল, ডিম্বাশয় থেকে নির্গত ডিম্বাণু ডিম্বনালিতে শুক্রাণু দ্বারা নিষিক্ত হয়ে একটি কোষে পরিণত হলো। এরপর কোষটি বারবার বিভাজিত হয়ে মরুলা ও ব্লাস্টোসিস্ট গঠন করে জরায়ুর প্রাচীরে যুক্ত হলো। কয়েক সপ্তাহ পর সেখানে রক্তনালিসমৃদ্ধ একটি অঙ্গ গড়ে উঠল, যা একটি নালির মাধ্যমে ভ্রূণের নাভির সঙ্গে যুক্ত।",
    options: null,
    explanation: {
      directAnswer: "গ: জাইগোট → ক্লিভেজ → মরুলা → ব্লাস্টোসিস্ট → জরায়ুর প্রাচীরে ভ্রূণ সংস্থাপন। ঘ: রক্তনালিসমৃদ্ধ অঙ্গটি অমরা; এটি ব্যাপনে O₂-CO₂ বিনিময়, খাদ্য সরবরাহ ও বর্জ্য অপসারণ করে বলে ভ্রূণের জন্য অপরিহার্য।",
      coreConcept: "মানব প্রজনন শারীরতত্ত্ব, ব্লাস্টোসিস্ট রোপণ এবং অমরার বহুমুখী ভ্রূণীয় সুরক্ষা কার্যক্রম।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 247,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: প্রায় ১৬ কোষের গোলাকার ভ্রূণ কথাটি লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: একটি শুক্রাণু ঢোকার পর ডিম্বাণুতে অন্য শুক্রাণু ঢুকতে পারে না, তা বললে। ১ নম্বর: এতে ক্রোমোজোম সংখ্যা ঠিক (২n) থাকে, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: ডিম্বনালিতে নিষেক ও ক্লিভেজ উল্লেখ করলে। ১ নম্বর: মরুলা ও ব্লাস্টোসিস্ট ক্রমে লিখলে। ১ নম্বর: জরায়ুতে সংস্থাপন লিখলে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: অঙ্গটিকে অমরা হিসেবে শনাক্ত করলে। ২ নম্বর: শ্বসন, খাদ্য ও বর্জ্য অপসারণ, তিনটি কাজ ব্যাখ্যা করলে (দুটি হলে ১)। ১ নম্বর: অমরা ব্যাহত হলে কী হতো, তা বলে সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_60",
    topicId: "top_ssc_biology_ch11_6",
    type: "CQ_CREATIVE",
    stem: "একটি স্বাস্থ্য সচেতনতা সেমিনারে চিকিৎসক বললেন, “বয়ঃসন্ধিকালে কিছু গ্রন্থির রাসায়নিক পদার্থের প্রভাবে ছেলে-মেয়েদের শরীর ও মনে দ্রুত পরিবর্তন আসে। এতে ভয় বা লজ্জার কিছু নেই। তবে এ বয়সে সঠিক তথ্য না জানলে ঝুঁকি বাড়ে। যেমন, একটি ভাইরাস শ্বেত রক্তকোষ ধ্বংস করে দেহের রোগ প্রতিরোধক্ষমতাই নষ্ট করে দেয়, অথচ এখনো এর কোনো পূর্ণ প্রতিকার নেই।”",
    options: null,
    explanation: {
      directAnswer: "গ: রাসায়নিক পদার্থগুলো হরমোন; পিটুইটারি, শুক্রাশয় ও ডিম্বাশয়ের হরমোনে বয়ঃসন্ধির পরিবর্তন আসে। ঘ: ভাইরাসটি HIV; প্রতিকার না থাকায় সঠিক তথ্য, নিরাপদ রক্ত-সুচ ও দায়িত্বশীল জীবনযাপনই তরুণদের প্রধান সুরক্ষা।",
      coreConcept: "হরমোনের প্রভাবে বয়ঃসন্ধিকালের দৈহিক ও মানসিক পরিবর্তন ঘটে। HIV-এর পূর্ণ প্রতিকার না থাকায় সঠিক তথ্যভিত্তিক প্রতিরোধই প্রধান উপায়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 250,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: Acquired Immune Deficiency Syndrome সঠিকভাবে লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: দেহের বৃদ্ধি ও মায়ের স্বাস্থ্যের ঝুঁকি বললে। ১ নম্বর: ভ্রূণ বা নবজাতকের ঝুঁকি বা শিক্ষার ক্ষতি বললে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: রাসায়নিক পদার্থকে হরমোন হিসেবে শনাক্ত করলে। ২ নম্বর: ছেলে ও মেয়ে উভয়ের হরমোন, উৎস ও প্রভাব মিলিয়ে লিখলে (একটি হলে ১)।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: HIV ও এইডস শনাক্ত করলে। ১ নম্বর: ব্যক্তিগত পর্যায়ের করণীয় লিখলে। ১ নম্বর: পরিবার, বিদ্যালয় ও সমাজের করণীয় লিখলে। ১ নম্বর: ভুল ধারণা ও বৈষম্য দূর করার কথাসহ সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
