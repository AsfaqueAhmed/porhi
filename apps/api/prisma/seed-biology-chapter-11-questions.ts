import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter11QuestionsBatch1: QuestionData[] = [
  // -------------------------------------------------------------
  // Topic 11.1: প্রজননের ধারণা ও গুরুত্ব (MCQs 01 - 04)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_01",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "যে শারীরবৃত্তীয় প্রক্রিয়ার মাধ্যমে জীব নিজের অনুরূপ নতুন বংশধর সৃষ্টি করে বংশধারা টিকিয়ে রাখে, তাকে কী বলে?",
    options: [
      { id: "opt_bio_11_01_a", text: "শ্বসন", isCorrect: false },
      { id: "opt_bio_11_01_b", text: "প্রজনন", isCorrect: true },
      { id: "opt_bio_11_01_c", text: "রেচন", isCorrect: false },
      { id: "opt_bio_11_01_d", text: "অভিস্রবণ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রজনন।",
      coreConcept: "প্রজনন (Reproduction) হলো জীবের সেই অনন্য জৈবিক প্রক্রিয়া যার মাধ্যমে জীব নিজ প্রজাতিকে বিলুপ্তির হাত থেকে রক্ষা করে বংশধারা বজায় রাখে।",
      distractorAnalysis: {
        opt_bio_11_01_a: "শ্বসন হলো খাদ্য জারিত করে জৈবশক্তি (ATP) উৎপাদনের প্রক্রিয়া।",
        opt_bio_11_01_c: "রেচন হলো নাইট্রোজেনঘটিত বিপাকীয় বর্জ্য পদার্থ দেহ থেকে নিষ্কাশন প্রক্রিয়া।",
        opt_bio_11_01_d: "অভিস্রবণ হলো বৈষম্যভেদ্য পর্দার মধ্য দিয়ে দ্রাবকের উচ্চ ঘনত্ব থেকে নিম্ন ঘনত্বের দিকে গমন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 233
      },
      proTipShortcut: "প্রজনন জীবের একক অস্তিত্বের চেয়ে প্রজাতির দীর্ঘমেয়াদী অস্তিত্বের জন্য অপরিহার্য।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_11_02",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "অযৌন প্রজননের মাধ্যমে সৃষ্ট নতুন বংশধরের প্রধান বৈশিষ্ট্য কোনটি?",
    options: [
      {
        id: "opt_bio_11_02_a",
        text: "নতুন জিনগত প্রকরণ সৃষ্টি হয়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_02_b",
        text: "অপত্য জীব জনকের প্রায় হুবহু অনুরূপ হয়",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_02_c",
        text: "প্রতিকূল পরিবেশে টিকে থাকার ক্ষমতা বহুগুণ বাড়ে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_02_d",
        text: "শুক্রাণু ও ডিম্বাণুর মিলন আবশ্যক",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অপত্য জীব জনকের প্রায় হুবহু অনুরূপ হয়।",
      coreConcept: "অযৌন প্রজননে জননকোষের মিলন ঘটে না এবং অপত্য একটি জনক থেকেই আসে। তাই মিউটেশন না হলে অপত্য জিনগতভাবে জনকের প্রায় হুবহু অনুরূপ হয়।",
      distractorAnalysis: {
        "opt_bio_11_02_a": "নতুন জিনগত প্রকরণ কেবল যৌন প্রজননে মিয়োসিস বিভাজনের ফলে ঘটে।",
        "opt_bio_11_02_c": "জিনগত বৈচিত্র্য না থাকায় অযৌন বংশধরের পরিবেশীয় সহনশীলতা ও অভিযোজন ক্ষমতা কম থাকে।",
        "opt_bio_11_02_d": "শুক্রাণু ও ডিম্বাণুর মিলন যৌন প্রজননের বৈশিষ্ট্য, অযৌন প্রজননে কোনো গ্যামেট লাগে না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 234,
      },
      proTipShortcut: "অযৌন প্রজনন: জননকোষের মিলন নেই, তাই নতুন বৈশিষ্ট্যও খুব কম।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_03",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "যৌন প্রজননকারী জীবের জননকোষে ক্রোমোজোম সংখ্যা অর্ধেক হয় কোন বিভাজনের ফলে?",
    options: [
      {
        id: "opt_bio_11_03_a",
        text: "অ্যামাইটোসিস",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_03_b",
        text: "মাইটোসিস",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_03_c",
        text: "মিয়োসিস",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_03_d",
        text: "দ্বি-ভাজন",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মিয়োসিস।",
      coreConcept: "মিয়োসিস বিভাজনে জনন মাতৃকোষ ($2n$) থেকে হ্যাপ্লয়েড ($n$) জননকোষ তৈরি হয়। ফলে নিষেকের পর জাইগোটে পুনরায় প্রজাতির সুনির্দিষ্ট ডিপ্লয়েড ($2n$) ক্রোমোজোম সংখ্যা পুনঃপ্রতিষ্ঠিত হয়।",
      distractorAnalysis: {
        "opt_bio_11_03_a": "অ্যামাইটোসিস সরল প্রত্যক্ষ বিভাজন, এতে জননকোষ তৈরি হয় না।",
        "opt_bio_11_03_b": "মাইটোসিসে অপত্য কোষের ক্রোমোজোম সংখ্যা মাতৃকোষের সমান থাকে।",
        "opt_bio_11_03_d": "দ্বি-ভাজন হলো এককোষী জীবের অযৌন বিভাজন পদ্ধতি।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 233,
      },
      proTipShortcut: "মিয়োসিস জননকোষে ক্রোমোজোম অর্ধেক না করলে প্রতি প্রজন্মে ক্রোমোজোম দ্বিগুণ হয়ে যেত!",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_04",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "প্রজনন কীভাবে কোনো প্রজাতিকে বিলুপ্তি থেকে রক্ষা করে?",
    options: [
      {
        id: "opt_bio_11_04_a",
        text: "প্রতিটি জীবের আয়ু অনেক বাড়িয়ে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_04_b",
        text: "মৃতদের স্থান নতুন বংশধর দিয়ে পূরণ করে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_04_c",
        text: "দেহের বিপাক ক্রিয়া বন্ধ রেখে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_04_d",
        text: "দেহের ক্ষয়প্রাপ্ত কোষ মেরামত করে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মৃতদের স্থান নতুন বংশধর দিয়ে পূরণ করে।",
      coreConcept: "সকল জীব মরণশীল। প্রজনন প্রক্রিয়ায় নতুন সন্তান জন্ম না নিলে একপর্যায়ে পুরো প্রজাতির সব সদস্য মারা গিয়ে প্রজাতিটি পৃথিবী থেকে বিলুপ্ত হয়ে যেত।",
      distractorAnalysis: {
        "opt_bio_11_04_a": "প্রজনন একক জীবের আয়ু বৃদ্ধি করে না, বরং প্রজাতির বিস্তার ঘটায়।",
        "opt_bio_11_04_c": "বিপাক বন্ধ হলে জীব বাঁচে না; প্রজননের সঙ্গে এর সম্পর্ক নেই।",
        "opt_bio_11_04_d": "কোষের ক্ষয়পূরণ হয় দেহকোষের মাইটোসিসে, এতে নতুন জীব জন্মায় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 233,
      },
      proTipShortcut: "ব্যক্তির মৃত্যু অনিবার্য, কিন্তু প্রজননের মাধ্যমে প্রজাতি অমর।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.2: একটি আদর্শ ফুল ও পুষ্পমঞ্জরি (MCQs 05 - 08)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_05",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "একটি আদর্শ ফুলের প্রজননের জন্য সরাসরি অত্যাবশ্যকীয় স্তবক কোন দুটি?",
    options: [
      {
        id: "opt_bio_11_05_a",
        text: "বৃতি ও দলমণ্ডল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_05_b",
        text: "পুষ্পাক্ষ ও বৃতি",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_05_c",
        text: "পুংস্তবক ও স্ত্রীস্তবক",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_05_d",
        text: "দলমণ্ডল ও পুংস্তবক",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পুংস্তবক ও স্ত্রীস্তবক।",
      coreConcept: "পুংস্তবক (পরাগরেণু উৎপাদনকারী) এবং স্ত্রীস্তবক (ডিম্বাণু ধারণকারী) সরাসরি জননকোষ তৈরি ও নিষেকের মাধ্যমে নতুন বংশধর সৃষ্টি করে বিধায় এদের অত্যাবশ্যকীয় স্তবক বলে।",
      distractorAnalysis: {
        "opt_bio_11_05_a": "বৃতি ও দলমণ্ডল হলো সাহায্যকারী স্তবক (Accessory whorls)।",
        "opt_bio_11_05_b": "পুষ্পাক্ষ হলো ফুল ধারণকারী অক্ষ এবং বৃতি বাইরের রক্ষাকারী আবরণ।",
        "opt_bio_11_05_d": "দলমণ্ডল পরাগায়নে সাহায্য করে, তবে সরাসরি জননকোষ উৎপাদন করে না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 234,
      },
      proTipShortcut: "অত্যাবশ্যকীয় = যাদের ছাড়া প্রজনন একেবারেই অসম্ভব (পুং ও স্ত্রী স্তবক)।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_06",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "স্ত্রীস্তবকের গর্ভপত্রের সবচেয়ে স্ফীত নিচের অংশটির নাম কী যার ভেতরে ডিম্বক অবস্থান করে?",
    options: [
      { id: "opt_bio_11_06_a", text: "গর্ভদণ্ড", isCorrect: false },
      { id: "opt_bio_11_06_b", text: "গর্ভাশয়", isCorrect: true },
      { id: "opt_bio_11_06_c", text: "গর্ভমুণ্ড", isCorrect: false },
      { id: "opt_bio_11_06_d", text: "পুষ্পাক্ষ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গর্ভাশয়।",
      coreConcept: "গর্ভপত্র তিনটি অংশে গঠিত: গোড়ার স্ফীত অংশ গর্ভাশয় (Ovary), মাঝে সরু গর্ভদণ্ড (Style) এবং মাথায় আঠালো গর্ভমুণ্ড (Stigma)। গর্ভাশয়ে ডিম্বক সাজানো থাকে।",
      distractorAnalysis: {
        opt_bio_11_06_a: "গর্ভদণ্ড হলো গর্ভাশয় ও গর্ভমুণ্ডের সংযোগকারী সরু নলাকার অংশ।",
        opt_bio_11_06_c: "গর্ভমুণ্ড হলো স্ত্রীস্তবকের শীর্ষস্থ আঠালো অংশ যা পরাগরেণু গ্রহণ করে।",
        opt_bio_11_06_d: "পুষ্পাক্ষ হলো বোঁটার ওপরের স্ফীত অংশ যার ওপর ফুলের সমস্ত স্তবক সজ্জিত থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 236
      },
      proTipShortcut: "গর্ভাশয় = Ovary = ডিম্বকের সুরক্ষিত ঘর।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_11_07",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "লাউ ও কুমড়ার ফুল কোন প্রকৃতির?",
    options: [
      {
        id: "opt_bio_11_07_a",
        text: "সম্পূর্ণ ও উভলিঙ্গ ফুল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_07_b",
        text: "অসম্পূর্ণ ও একলিঙ্গ ফুল",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_07_c",
        text: "ক্লীব ফুল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_07_d",
        text: "সম্পূর্ণ ও ক্লীব ফুল",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অসম্পূর্ণ ও একলিঙ্গ ফুল।",
      coreConcept: "লাউ ও কুমড়া ফুলে পুংস্তবক ও স্ত্রীস্তবকের যেকোনো একটি উপস্থিত থাকে (হয় পুরুষ ফুল নতুবা স্ত্রী ফুল)। ফলে এতে ৫টি স্তবক সম্পূর্ণ থাকে না, তাই এটি অসম্পূর্ণ ও একলিঙ্গ ফুল।",
      distractorAnalysis: {
        "opt_bio_11_07_a": "জবা ও ধুতুরা হলো সম্পূর্ণ ও উভলিঙ্গ ফুল।",
        "opt_bio_11_07_c": "ক্লীব ফুলে কোনো পুং বা স্ত্রী স্তবকই থাকে না।",
        "opt_bio_11_07_d": "ক্লীব ফুল কখনো সম্পূর্ণ ফুল হতে পারে না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 234,
      },
      proTipShortcut: "লাউ-কুমড়ায় আলাদা পুরুষ ও স্ত্রী ফুল ফোটে = একলিঙ্গ ও অসম্পূর্ণ।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_08",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "অনিয়ত পুষ্পমঞ্জরির (Racemose inflorescence) প্রধান বৈশিষ্ট্য কোনটি?",
    options: [
      { id: "opt_bio_11_08_a", text: "মঞ্জরিদণ্ডের শীর্ষে ফুল ফুটে বৃদ্ধি থেমে যায়", isCorrect: false },
      { id: "opt_bio_11_08_b", text: "মঞ্জরিদণ্ডের বৃদ্ধি অসীম এবং নিচ থেকে ফুল ফোটা শুরু হয়", isCorrect: true },
      { id: "opt_bio_11_08_c", text: "একটি মাত্র ফুল উৎপন্ন হয়", isCorrect: false },
      { id: "opt_bio_11_08_d", text: "কোনো ফুলই ফোটে না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মঞ্জরিদণ্ডের বৃদ্ধি অসীম এবং নিচ থেকে ফুল ফোটা শুরু হয়।",
      coreConcept: "অনিয়ত পুষ্পমঞ্জরিতে (যেমন সরিষা) শীর্ষমুকুলটি ক্রমাগত বাড়তে থাকে এবং পার্শ্বীয় ফুলগুলো ক্রমান্বয়ে ফুটতে থাকে।",
      distractorAnalysis: {
        opt_bio_11_08_a: "শীর্ষে ফুল ফুটে বৃদ্ধি থেমে যাওয়া নিয়ত (Cymose) পুষ্পমঞ্জরির বৈশিষ্ট্য।",
        opt_bio_11_08_c: "পুষ্পমঞ্জরি মানেই একাধিক ফুলের নির্দিষ্ট সজ্জারীতি।",
        opt_bio_11_08_d: "ফুল ফোটা পুষ্পমঞ্জরির প্রধান কাজ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 237
      },
      proTipShortcut: "অনিয়ত = যার বৃদ্ধি নিয়ন্ত্রিত নয় বা চলতেই থাকে (সরিষা)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------
  // Topic 11.3: পরাগায়ন ও রূপতাত্ত্বিক অভিযোজন (MCQs 09 - 12)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_09",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "স্ব-পরাগায়নের ক্ষেত্রে নিচের কোন তথ্যটি সঠিক?",
    options: [
      {
        id: "opt_bio_11_09_a",
        text: "নতুন বৈশিষ্ট্যের জিনগত সংমিশ্রণ ঘটে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_09_b",
        text: "প্রজাতির বৈশিষ্ট্যের বিশুদ্ধতা সংরক্ষিত থাকে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_09_c",
        text: "পরাগরেণুর অপচয় অনেক বেশি হয়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_09_d",
        text: "বাহকের ওপর নির্ভরতা বাড়ে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রজাতির বৈশিষ্ট্যের বিশুদ্ধতা সংরক্ষিত থাকে।",
      coreConcept: "স্ব-পরাগায়নে একই ফুল বা একই গাছের ফুলের মধ্যে পরাগায়ন ঘটায় বাইরে থেকে কোনো নতুন জিন প্রবেশ করতে পারে না, ফলে জনিতৃর বৈশিষ্ট্য হুবহু সংরক্ষিত থাকে।",
      distractorAnalysis: {
        "opt_bio_11_09_a": "নতুন বৈশিষ্ট্যের সংমিশ্রণ কেবল পর-পরাগায়নে ঘটে।",
        "opt_bio_11_09_c": "স্ব-পরাগায়নে পরাগরেণুর অপচয় অত্যন্ত কম হয়।",
        "opt_bio_11_09_d": "স্ব-পরাগায়নে বাহকের প্রয়োজন কম; বাহকনির্ভরতা পর-পরাগায়নের বৈশিষ্ট্য।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 237,
      },
      proTipShortcut: "স্ব-পরাগায়ন = নো এক্সটারনাল জিন = বিশুদ্ধতা বজায় থাকে।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_10",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "বায়ুপরাগী ফুলের অন্যতম প্রধান বৈশিষ্ট্য কোনটি?",
    options: [
      {
        id: "opt_bio_11_10_a",
        text: "ফুল সুগন্ধি ও মধুযুক্ত",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_10_b",
        text: "গর্ভমুণ্ড আঠালো, শাখান্বিত ও পালকের মতো",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_10_c",
        text: "পাপড়ি বড় ও গাঢ় রঙিন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_10_d",
        text: "পরাগরেণু ভারী ও চটচটে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গর্ভমুণ্ড আঠালো, শাখান্বিত ও পালকের মতো।",
      coreConcept: "বায়ুপরাগী ফুলে (যেমন ধান) গর্ভমুণ্ড পালকের মতো বিস্তৃত থাকে যাতে বাতাসে ভাসমান অতি হালকা পরাগরেণুগুলো সহজে জালে আটকা পড়ে।",
      distractorAnalysis: {
        "opt_bio_11_10_a": "গন্ধ ও মধু পতঙ্গপরাগী ফুলের বৈশিষ্ট্য।",
        "opt_bio_11_10_c": "বায়ুপরাগী ফুলের পাপড়ি ক্ষুদ্র, বর্ণহীন ও অপ্রদর্শনী হয়।",
        "opt_bio_11_10_d": "বায়ুপরাগী ফুলের পরাগরেণু শুষ্ক, মসৃণ ও অত্যন্ত হালকা হয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 239,
      },
      proTipShortcut: "বাতাস থেকে পরাগরেণু ছাঁকতে পালকের মতো গর্ভমুণ্ড দরকার।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_11",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "পাতাশেওলার (Vallisneria) পরাগায়নের মাধ্যম ও স্ত্রীপুষ্পের বৃন্তের প্রকৃতি কোনটি?",
    options: [
      {
        id: "opt_bio_11_11_a",
        text: "পতঙ্গ; বৃন্ত খাটো ও মোটা",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_11_b",
        text: "পানি; বৃন্ত লম্বা ও সরু",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_11_c",
        text: "বায়ু; বৃন্ত শাখান্বিত",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_11_d",
        text: "প্রাণী; বৃন্ত শক্ত ও কাষ্ঠল",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পানি; বৃন্ত লম্বা ও সরু।",
      coreConcept: "পাতাশেওলা পানিপরাগী। এর স্ত্রীপুষ্পের বৃন্ত লম্বা হওয়ায় ফুলটি পানির ওপর উঠে আসে। ছোট বৃন্তের পুংপুষ্প পরিণত হয়ে আলাদা হয় এবং ভেসে স্ত্রীপুষ্পের কাছে পৌঁছায়।",
      distractorAnalysis: {
        "opt_bio_11_11_a": "পাতাশেওলা জলজ উদ্ভিদ, এর পরাগায়নে পতঙ্গ লাগে না।",
        "opt_bio_11_11_c": "বায়ুপরাগায়ন ধানের মতো উদ্ভিদে হয়, পাতাশেওলায় নয়।",
        "opt_bio_11_11_d": "প্রাণীপরাগায়ন কদম, শিমুল ও কচুতে দেখা যায়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 239,
      },
      proTipShortcut: "পাতাশেওলা: স্ত্রীপুষ্পের বৃন্ত লম্বা, পুংপুষ্পের বৃন্ত ছোট।",
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_12",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "পর-পরাগায়নের ক্ষেত্রে প্রজাতির টিকে থাকার জন্য সবচেয়ে গুরুত্বপূর্ণ সুবিধা কোনটি?",
    options: [
      {
        id: "opt_bio_11_12_a",
        text: "কোনো বাহক প্রয়োজন হয় না",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_12_b",
        text: "নতুন বৈশিষ্ট্যের সবল বংশধর জন্মায়",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_12_c",
        text: "পরাগরেণুর অপচয় একেবারেই হয় না",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_12_d",
        text: "জাতের বিশুদ্ধতা অটুট থাকে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: নতুন বৈশিষ্ট্যের সবল বংশধর জন্মায়।",
      coreConcept: "পর-পরাগায়নে দুটি ভিন্ন উদ্ভিদের বৈশিষ্ট্য একত্রিত হওয়ায় জিনগত প্রকরণ আসে, ফলে উৎপন্ন বীজগুলো অধিক জীবনীশক্তিসম্পন্ন হয় এবং বৈরী পরিবেশ সহ্য করতে পারে।",
      distractorAnalysis: {
        "opt_bio_11_12_a": "পর-পরাগায়নে পতঙ্গ, বায়ু, পানি বা প্রাণীর মতো বাহক দরকার।",
        "opt_bio_11_12_c": "পর-পরাগায়নে প্রচুর পরাগরেণু অপচয় হয়।",
        "opt_bio_11_12_d": "ভিন্ন গাছের বৈশিষ্ট্য মেশায় জাতের বিশুদ্ধতা নষ্ট হতে পারে; বিশুদ্ধতা থাকে স্ব-পরাগায়নে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 238,
      },
      proTipShortcut: "ক্রস পলিনেশন = হাইব্রিড ভিগর ও উন্নত প্রতিরোধ ক্ষমতা।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.4: গ্যামেটোফাইট ও উদ্ভিদের নিষেক (MCQs 13 - 16)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_13",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "পরাগরেণুর জেনারেটিভ কোষ মাইটোসিসে বিভক্ত হয়ে কয়টি পুং জননকোষ তৈরি করে?",
    options: [
      {
        id: "opt_bio_11_13_a",
        text: "১টি",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_13_b",
        text: "২টি",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_13_c",
        text: "৩টি",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_13_d",
        text: "৪টি",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২টি।",
      coreConcept: "জেনারেটিভ কোষ একবার মাইটোসিসে বিভক্ত হয়ে দুটি পুং জননকোষ তৈরি করে। এ বিভাজন পরাগরেণুতে বা পরাগনালিতে হতে পারে। দুটি জননকোষই দ্বিনিষেকে অংশ নেয়।",
      distractorAnalysis: {
        "opt_bio_11_13_a": "একটি কোষ বিভক্ত হলে অন্তত দুটি কোষ হয়; দ্বিনিষেকের জন্যও দুটি পুং জননকোষ দরকার।",
        "opt_bio_11_13_c": "৩টি প্রতিপাদ কোষ থাকে ভ্রূণথলিতে, পরাগরেণুতে নয়।",
        "opt_bio_11_13_d": "৪টি পরাগরেণু হয় পরাগ মাতৃকোষের মিয়োসিসে, জেনারেটিভ কোষ থেকে নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 239,
      },
      proTipShortcut: "দ্বিনিষেকের জন্য ২টি পুং জননকোষ প্রয়োজন।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_14",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "কোনটি ভ্রূণথলির গর্ভযন্ত্রের অংশ নয়?",
    options: [
      {
        id: "opt_bio_11_14_a",
        text: "ডিম্বাণু",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_14_b",
        text: "ডিম্বাণুর এক পাশের সহকারী কোষ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_14_c",
        text: "ডিম্বকমূলের দিকের প্রতিপাদ কোষ",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_14_d",
        text: "ডিম্বাণুর অন্য পাশের সহকারী কোষ",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডিম্বকমূলের দিকের প্রতিপাদ কোষ।",
      coreConcept: "গর্ভযন্ত্রে থাকে ১টি ডিম্বাণু ও ২টি সহকারী কোষ (Synergids), সবই ডিম্বকরন্ধ্রের দিকে। বিপরীত মেরুর তিনটি কোষ হলো প্রতিপাদ কোষ।",
      distractorAnalysis: {
        "opt_bio_11_14_a": "ডিম্বাণু গর্ভযন্ত্রের প্রধান কেন্দ্রীয় কোষ।",
        "opt_bio_11_14_b": "দুটি সহকারী কোষের একটি; এটি গর্ভযন্ত্রেরই অংশ।",
        "opt_bio_11_14_d": "দ্বিতীয় সহকারী কোষটিও গর্ভযন্ত্রের অংশ।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 240,
      },
      proTipShortcut: "গর্ভযন্ত্র = ১ ডিম্বাণু + ২ সহকারী কোষ।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_15",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "দ্বিনিষেকে পুং জননকোষ (n) ও গৌণ নিউক্লিয়াসের (2n) মিলনে কী উৎপন্ন হয়?",
    options: [
      {
        id: "opt_bio_11_15_a",
        text: "ডিপ্লয়েড জাইগোট (2n)",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_15_b",
        text: "ট্রিপ্লয়েড সস্য (3n)",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_15_c",
        text: "হ্যাপ্লয়েড রেণু (n)",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_15_d",
        text: "টেট্রাপ্লয়েড ভ্রূণ (4n)",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ট্রিপ্লয়েড সস্য (3n)।",
      coreConcept: "একটি পুং জননকোষ (n) ও গৌণ নিউক্লিয়াস (2n) মিলে সস্যের প্রথম কোষ (3n) তৈরি করে। এ সস্য ভ্রূণকে খাদ্য জোগায়।",
      distractorAnalysis: {
        "opt_bio_11_15_a": "জাইগোট হয় পুং জননকোষ (n) ও ডিম্বাণুর (n) মিলনে।",
        "opt_bio_11_15_c": "রেণু মিলনের ফল নয়, মিয়োসিসের ফল।",
        "opt_bio_11_15_d": "n ও 2n মিললে 4n হয় না; ভ্রূণ হয় 2n জাইগোট থেকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 241,
      },
      proTipShortcut: "n + 2n = 3n, অর্থাৎ সস্য।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_16",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "নিষেকের পর ফুলের ডিম্বকটি কীসে রূপান্তরিত হয়?",
    options: [
      {
        id: "opt_bio_11_16_a",
        text: "ফল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_16_b",
        text: "বীজ",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_16_c",
        text: "ফলত্বক",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_16_d",
        text: "পুষ্পাক্ষ",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বীজ।",
      coreConcept: "নিষেক-পরবর্তী পরিবর্তনের ফলে পুরো গর্ভাশয় ফলে এবং ভেতরের ডিম্বকটি বীজে রূপান্তরিত হয়।",
      distractorAnalysis: {
        "opt_bio_11_16_a": "গর্ভাশয় রূপান্তরিত হয়ে ফলে পরিণত হয়।",
        "opt_bio_11_16_c": "গর্ভাশয়ের প্রাচীর পরিবর্তিত হয়ে ফলত্বক গঠন করে।",
        "opt_bio_11_16_d": "পুষ্পাক্ষ নিষেকের অংশ নয়, ফলের গোড়ার অক্ষ।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 242,
      },
      proTipShortcut: "গর্ভাশয় = ফল, ডিম্বক = বীজ।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.5: মানব প্রজননতন্ত্র ও ভ্রূণের বিকাশ (MCQs 17 - 20)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_17",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "অ্যাড্রেনাল গ্রন্থির হরমোনের একটি কাজ কোনটি?",
    options: [
      {
        id: "opt_bio_11_17_a",
        text: "যৌনাঙ্গের বৃদ্ধি ও যৌনলক্ষণ প্রকাশে সহায়তা করা",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_17_b",
        text: "ডিম্বাণুকে ডিম্বনালিতে নিষিক্ত করা",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_17_c",
        text: "ভ্রূণকে জরায়ুর প্রাচীরে আটকে রাখা",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_17_d",
        text: "মায়ের রক্ত ভ্রূণের দেহে পাঠানো",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: যৌনাঙ্গের বৃদ্ধি ও যৌনলক্ষণ প্রকাশে সহায়তা করা।",
      coreConcept: "অ্যাড্রেনাল গ্রন্থির হরমোন যৌনাঙ্গের বৃদ্ধি এবং যৌনলক্ষণ প্রকাশে সাহায্য করে। পিটুইটারি, থাইরয়েড, শুক্রাশয় ও ডিম্বাশয়ের হরমোনও প্রজননে ভূমিকা রাখে।",
      distractorAnalysis: {
        "opt_bio_11_17_b": "ডিম্বাণুকে নিষিক্ত করে শুক্রাণু, কোনো হরমোন নয়।",
        "opt_bio_11_17_c": "ভ্রূণ নিজেই জরায়ুর প্রাচীরে সংস্থাপিত হয়; গর্ভাবস্থা রক্ষায় প্রধান ভূমিকা প্রোজেস্টেরনের।",
        "opt_bio_11_17_d": "মা ও ভ্রূণের রক্ত সরাসরি মেশে না; পদার্থ বিনিময় হয় অমরায়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 245,
      },
      proTipShortcut: "প্রজননে জড়িত গ্রন্থি: পিটুইটারি, থাইরয়েড, অ্যাড্রেনাল, শুক্রাশয়, ডিম্বাশয়, অমরা।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_18",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "মানুষের নিষেক সাধারণত কোথায় ঘটে?",
    options: [
      {
        id: "opt_bio_11_18_a",
        text: "ডিম্বাশয়ে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_18_b",
        text: "ডিম্বনালিতে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_18_c",
        text: "জরায়ুতে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_18_d",
        text: "যোনিতে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডিম্বনালিতে।",
      coreConcept: "ডিম্বাশয় থেকে বের হয়ে ডিম্বাণু ডিম্বনালিতে আসে এবং সেখানে একটি শুক্রাণু তাকে নিষিক্ত করে। এরপর জাইগোট বিভক্ত হতে হতে জরায়ুর দিকে এগোয়।",
      distractorAnalysis: {
        "opt_bio_11_18_a": "ডিম্বাশয় ডিম্বাণু উৎপাদন করে, সেখানে নিষেক ঘটে না।",
        "opt_bio_11_18_c": "জরায়ুতে নিষেক নয়, পরে ভ্রূণ সংস্থাপন ঘটে।",
        "opt_bio_11_18_d": "শুক্রাণু এ পথ পেরিয়ে ডিম্বনালিতে যায়, তবে নিষেক এখানে হয় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 246,
      },
      proTipShortcut: "নিষেক ডিম্বনালিতে, সংস্থাপন জরায়ুতে।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_19",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "জরায়ুর প্রাচীরে ভ্রূণের সংযুক্ত হওয়াকে কী বলা হয়?",
    options: [
      {
        id: "opt_bio_11_19_a",
        text: "ক্লিভেজ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_19_b",
        text: "ভ্রূণ সংস্থাপন",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_19_c",
        text: "মরুলা",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_19_d",
        text: "প্রসব",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ভ্রূণ সংস্থাপন।",
      coreConcept: "ব্লাস্টোসিস্ট অবস্থায় ভ্রূণ জরায়ুতে পৌঁছায় এবং ৪–৫ দিনের মধ্যে জরায়ুর প্রাচীরে সংযুক্ত হয়। একে ভ্রূণ সংস্থাপন (Implantation) বা গর্ভধারণ বলে।",
      distractorAnalysis: {
        "opt_bio_11_19_a": "ক্লিভেজ হলো জাইগোটের দ্রুত মাইটোসিস বিভাজন।",
        "opt_bio_11_19_c": "মরুলা হলো ক্লিভেজে তৈরি কোষপিণ্ড, কোনো প্রক্রিয়া নয়।",
        "opt_bio_11_19_d": "প্রসব হলো গর্ভকাল শেষে শিশুর জন্ম নেওয়ার প্রক্রিয়া।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 246,
      },
      proTipShortcut: "সংস্থাপন হলেই গর্ভাবস্থার শুরু।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_20",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "অমরা সম্পর্কে কোন তথ্যটি সঠিক?",
    options: [
      {
        id: "opt_bio_11_20_a",
        text: "মায়ের রক্ত ভ্রূণের রক্তনালিতে সরাসরি ঢোকে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_20_b",
        text: "রক্ত না মিশিয়ে ব্যাপনে পদার্থ বিনিময় করে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_20_c",
        text: "এটি কোনো হরমোন তৈরি করতে পারে না",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_20_d",
        text: "জন্মের পরও মায়ের দেহে স্থায়ী থাকে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রক্ত না মিশিয়ে ব্যাপনে পদার্থ বিনিময় করে।",
      coreConcept: "অমরায় মা ও ভ্রূণের রক্ত কাছাকাছি আসে, কিন্তু সরাসরি মেশে না। ব্যাপনের মাধ্যমে অক্সিজেন ও খাদ্য ভ্রূণে যায় এবং কার্বন ডাই-অক্সাইড ও বর্জ্য মায়ের রক্তে আসে।",
      distractorAnalysis: {
        "opt_bio_11_20_a": "রক্ত সরাসরি মিশলে ভিন্ন রক্তগ্রুপের কারণে ভ্রূণের মৃত্যু হতে পারত।",
        "opt_bio_11_20_c": "অমরা প্রোজেস্টেরন ও গোনাডোট্রপিন ক্ষরণ করে।",
        "opt_bio_11_20_d": "অমরা অস্থায়ী অঙ্গ, প্রসবের সময় বের হয়ে যায়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 247,
      },
      proTipShortcut: "অমরা: ফুসফুসের মতো গ্যাস, বৃক্কের মতো বর্জ্য বিনিময়।",
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.6: প্রজনন স্বাস্থ্য ও যৌনবাহিত রোগ (MCQs 21 - 24)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_21",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "বয়ঃসন্ধিকাল বলতে কোন সময়কে বোঝায়?",
    options: [
      {
        id: "opt_bio_11_21_a",
        text: "শৈশব ও বাল্যকালের সন্ধিকাল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_21_b",
        text: "কৈশোর ও তারুণ্যের সন্ধিকাল",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_21_c",
        text: "যৌবন ও প্রৌঢ়ত্বের সন্ধিকাল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_21_d",
        text: "প্রৌঢ়ত্ব ও বার্ধক্যের সন্ধিকাল",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কৈশোর ও তারুণ্যের সন্ধিকাল।",
      coreConcept: "কৈশোর ও তারুণ্যের সন্ধিকালই বয়ঃসন্ধিকাল। এ সময় হরমোনের প্রভাবে দৈহিক ও মানসিক পরিবর্তন ঘটে। এর ১–২ বছর পর প্রজনন ক্ষমতা আসে।",
      distractorAnalysis: {
        "opt_bio_11_21_a": "শৈশব ও বাল্যকাল বয়ঃসন্ধির আগের ধাপ।",
        "opt_bio_11_21_c": "যৌবনের আগেই বয়ঃসন্ধিকাল পার হয়।",
        "opt_bio_11_21_d": "এ সময়ের দিকে মেয়েদের রজনিবৃত্তি ঘটে, বয়ঃসন্ধি নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 245,
      },
      proTipShortcut: "বয়ঃসন্ধির পরিবর্তন স্বাভাবিক, এটি কোনো রোগ নয়।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_22",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "HIV মানবদেহের কোন কোষের ক্ষতি করে রোগ প্রতিরোধক্ষমতা কমায়?",
    options: [
      {
        id: "opt_bio_11_22_a",
        text: "লোহিত রক্তকোষ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_22_b",
        text: "শ্বেত রক্তকোষ",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_22_c",
        text: "অণুচক্রিকা",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_22_d",
        text: "স্নায়ুকোষ",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শ্বেত রক্তকোষ।",
      coreConcept: "HIV শ্বেত রক্তকোষের (বিশেষ করে CD4 কোষ) ক্ষতি করে এবং অ্যান্টিবডি তৈরি কমায়। এতে রোগ প্রতিরোধক্ষমতা কমে গিয়ে সাধারণ সংক্রমণও মারাত্মক হয়।",
      distractorAnalysis: {
        "opt_bio_11_22_a": "লোহিত রক্তকোষ অক্সিজেন বহন করে; HIV-এর মূল লক্ষ্য এটি নয়।",
        "opt_bio_11_22_c": "অণুচক্রিকা রক্ত জমাট বাঁধায়; রোগ প্রতিরোধে মূল কাজ করে না।",
        "opt_bio_11_22_d": "স্নায়ুকোষ সংকেত বহন করে; অ্যান্টিবডি তৈরির সঙ্গে সরাসরি যুক্ত নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 249,
      },
      proTipShortcut: "এইচআইভি শরীরের প্রতিরক্ষা বাহিনীকে (T-কোষ) সমূলে ধ্বংস করে।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_23",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "কোন জীবাণুর সংক্রমণে এইডস হয়?",
    options: [
      {
        id: "opt_bio_11_23_a",
        text: "একটি ব্যাকটেরিয়া",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_23_b",
        text: "একটি ভাইরাস",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_23_c",
        text: "একটি ছত্রাক",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_23_d",
        text: "একটি প্রোটোজোয়া",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: একটি ভাইরাস।",
      coreConcept: "এইডসের কারণ HIV বা Human Immunodeficiency Virus। এর ভেতরে RNA ও রিভার্স ট্রান্সক্রিপ্টেজ এনজাইম থাকে।",
      distractorAnalysis: {
        "opt_bio_11_23_a": "এইডস ব্যাকটেরিয়াজনিত রোগ নয়, তাই অ্যান্টিবায়োটিকে এটি সারে না।",
        "opt_bio_11_23_c": "ছত্রাক কিছু ত্বকের রোগ ঘটায়, এইডস নয়।",
        "opt_bio_11_23_d": "প্রোটোজোয়ার উদাহরণ ম্যালেরিয়ার জীবাণু; এটি এইডস ঘটায় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 249,
      },
      proTipShortcut: "HIV হলো ভাইরাস, AIDS হলো তার ফলে হওয়া রোগ।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_24",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "২০ বছরের আগে মেয়েদের গর্ভধারণ ঝুঁকিপূর্ণ হওয়ার প্রধান কারণ কোনটি?",
    options: [
      {
        id: "opt_bio_11_24_a",
        text: "দেহের বৃদ্ধি ও প্রস্তুতি অসম্পূর্ণ থাকে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_24_b",
        text: "এ বয়সে ডিম্বাণু কখনো তৈরি হয় না",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_24_c",
        text: "এ বয়সে অমরা গঠিত হতে পারে না",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_24_d",
        text: "এ বয়সে ঋতুস্রাব চিরতরে বন্ধ থাকে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দেহের বৃদ্ধি ও প্রস্তুতি অসম্পূর্ণ থাকে।",
      coreConcept: "২০ বছরের আগে অনেক মেয়ের দেহ গর্ভধারণের জন্য পুরোপুরি প্রস্তুত থাকে না। এতে মা ও শিশু দুজনেরই স্বাস্থ্যঝুঁকি বাড়ে। তাই বাল্যবিবাহ ক্ষতিকর।",
      distractorAnalysis: {
        "opt_bio_11_24_b": "বয়ঃসন্ধির পরই ডিম্বাণু তৈরি হতে পারে; সমস্যাটি দেহের প্রস্তুতির।",
        "opt_bio_11_24_c": "গর্ভধারণ হলে অমরা গঠিত হয়; ঝুঁকি অন্য কারণে।",
        "opt_bio_11_24_d": "ঋতুস্রাব বয়ঃসন্ধিতে শুরু হয় এবং ৪০–৫০ বছর পর্যন্ত চলে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 246,
      },
      proTipShortcut: "বাল্যবিবাহ মা ও শিশু উভয়ের ঝুঁকি বাড়ায়।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // CREATIVE QUESTIONS (CQs 25 - 30) - 1 CQ per topic
  // -------------------------------------------------------------
  {
    id: "q_bio_11_25",
    topicId: "top_ssc_biology_ch11_1",
    type: "CQ_CREATIVE",
    stem: "জীববিজ্ঞান ক্লাসে শিক্ষক বললেন, “জীবজগতের কোটি কোটি প্রজাতির দীর্ঘ স্থায়িত্বের পেছনে দুটি ভিন্ন প্রজনন কৌশল কার্যকর রয়েছে। কৌশল-A পদ্ধতিতে অপত্য জীবের মধ্যে কোনো নতুন রূপ বা প্রকরণ দেখা যায় না, পক্ষান্তরে কৌশল-B পদ্ধতিতে ভিন্ন দুটি জননকোষের মিলনে সৃষ্ট জীব পরিবর্তিত পরিবেশের সাথে চমৎকারভাবে খাপ খাইয়ে নিতে পারে।”",
    options: null,
    explanation: {
      directAnswer: "গ: কৌশল-A অযৌন এবং কৌশল-B যৌন প্রজনন; দুটির পার্থক্য জননকোষের মিলন, অপত্যের বৈশিষ্ট্য এবং সময়-শক্তির ব্যয়ে। ঘ: পরিবর্তনশীল পরিবেশে দীর্ঘ মেয়াদে টিকে থাকতে কৌশল-B বেশি কার্যকর, কারণ এটি জিনগত বৈচিত্র্য আনে।",
      coreConcept: "অযৌন ও যৌন প্রজননের পার্থক্যের ভিত্তি হলো গ্যামেটের সংশ্লিষ্টতা এবং জিনগত প্রকরণ সৃষ্টির ক্ষমতা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 233,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: প্রজননের সংজ্ঞায় ‘নিজের মতো অপত্য জীব সৃষ্টি’ কথাটি থাকলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: প্রতিটি জীবের মৃত্যু অনিবার্য, তা বললে। ১ নম্বর: নতুন বংশধর এসে প্রজাতির ধারা বজায় রাখে, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: A = অযৌন ও B = যৌন প্রজনন শনাক্ত করলে। ২ নম্বর: উদ্দীপকের সূত্র ধরে অন্তত তিনটি সঠিক পার্থক্য দিলে (দুটি দিলে ১)।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: B কৌশলে বৈচিত্র্যের উৎস বললে। ১ নম্বর: বৈচিত্র্য কীভাবে প্রতিকূল পরিবেশে টিকতে সাহায্য করে, তা দেখালে। ১ নম্বর: A কৌশলের সুবিধা ও সীমাবদ্ধতার সঙ্গে তুলনা করলে। ১ নম্বর: যুক্তিসহ স্পষ্ট সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_26",
    topicId: "top_ssc_biology_ch11_2",
    type: "CQ_CREATIVE",
    stem: "বিজ্ঞান ল্যাবরেটরিতে রফিক জবা ফুলের বিভিন্ন স্তবক আলাদা করে টেবিলের ওপর সাজাল। সে দেখল, বাইরে সবুজ পাতার মতো কিছু অংশ আছে, তার ভেতরে লাল রঙের পাঁচটি পাপড়ি এবং অসংখ্য হলুদ থলিযুক্ত পুংকেশর। মাঝখানে আছে একটি লম্বা দণ্ড, যার গোড়া ফোলা ও মাথায় পাঁচটি আঠালো অংশ রয়েছে।",
    options: null,
    explanation: {
      directAnswer: "গ: ফোলা গোড়া গর্ভাশয়, লম্বা দণ্ড গর্ভদণ্ড এবং আঠালো মাথা গর্ভমুণ্ড; এরা যথাক্রমে ডিম্বক ধারণ, পরাগনালির পথ তৈরি ও পরাগরেণু গ্রহণ করে। ঘ: রঙিন পাপড়ি না থাকলে পতঙ্গ কম আসত, তাই পর-পরাগায়ন ও বৈচিত্র্য কমত; তবে উভলিঙ্গ হওয়ায় স্ব-পরাগায়নের সুযোগ থাকত।",
      coreConcept: "একটি আদর্শ ফুলের পাঁচটি স্তবকের গাঠনিক বিন্যাস এবং প্রজননে এদের প্রত্যক্ষ ও পরোক্ষ ভূমিকা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 235,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: পাঁচটি স্তবকের সবগুলো থাকার কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: পুংস্তবকে পুং জননকোষ ও স্ত্রীস্তবকে ডিম্বাণু তৈরি হয়, তা বললে। ১ নম্বর: এদের একটি না থাকলে নিষেক সম্ভব নয়, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: ফোলা গোড়া, লম্বা দণ্ড ও আঠালো মাথা থেকে তিনটি অংশ শনাক্ত করলে। ২ নম্বর: তিনটি অংশের সঠিক কাজ লিখলে (দুটি ঠিক হলে ১)।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: রঙিন পাপড়ির কাজ বললে। ১ নম্বর: বাহক কমে পর-পরাগায়ন কমার কথা দেখালে। ১ নম্বর: ফল, বীজ ও বৈচিত্র্যে এর প্রভাব দেখালে। ১ নম্বর: জবা উভলিঙ্গ, এ বিবেচনাসহ সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_27",
    topicId: "top_ssc_biology_ch11_3",
    type: "CQ_CREATIVE",
    stem: "কৃষিবিদ হাবিব লক্ষ্য করলেন তার সরিষা ক্ষেতে প্রচুর মৌমাছি ও প্রজাপতি উড়ে বেড়ায় এবং সরিষা ফুলে একই ফুলের পরাগরেণু গর্ভমুণ্ডে পতিত হয়ে বীজ তৈরি হয়। অন্যদিকে পাশের ধানক্ষেতে তিনি দেখলেন ধানের ফুলগুলো খুবই ছোট, গন্ধহীন ও বর্ণহীন, কিন্তু তাদের গর্ভমুণ্ড পালকের মতো বাতাসের দোলায় কাঁপছে।",
    options: null,
    explanation: {
      directAnswer: "গ: সরিষায় একই ফুলে স্ব-পরাগায়ন ঘটেছে; আবার রঙিন, মধু ও সুগন্ধযুক্ত হওয়ায় এটি পতঙ্গপরাগী। ঘ: জাতের বিশুদ্ধতা ও নিশ্চিত বীজের জন্য স্ব-পরাগায়ন, আর নতুন জাতের জন্য নিয়ন্ত্রিত পর-পরাগায়ন ভালো।",
      coreConcept: "একই ফুলে বা একই গাছের দুটি ফুলে পরাগ সংযোগ হলে স্ব-পরাগায়ন। বায়ু বা পতঙ্গ হলো বাহক; বাহক দেখে একা স্ব বা পর-পরাগায়ন ঠিক করা যায় না।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 238,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: পরাগধানী থেকে গর্ভমুণ্ডে পরাগরেণু স্থানান্তরের কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: ধান বায়ুপরাগী এবং বাতাসে ভাসা পরাগ ধরতে হয়, তা বললে। ১ নম্বর: পালকের মতো গঠনে পরাগ আটকানোর তল বাড়ে, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: উদ্দীপকের সরিষায় স্ব-পরাগায়ন শনাক্ত করে কারণ দেখালে। ২ নম্বর: পতঙ্গপরাগী ফুলের অন্তত তিনটি বৈশিষ্ট্য কাজসহ লিখলে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: স্ব-পরাগায়নের সুবিধা ও অসুবিধা লিখলে। ১ নম্বর: পর-পরাগায়নের সুবিধা ও অসুবিধা লিখলে। ১ নম্বর: সরিষা ও ধানের সঙ্গে মিলিয়ে দেখালে। ১ নম্বর: উদ্দেশ্য অনুযায়ী কোনটি উপযোগী, সেই সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_28",
    topicId: "top_ssc_biology_ch11_4",
    type: "CQ_CREATIVE",
    stem: "একটি সপুষ্পক উদ্ভিদের ডিম্বকে স্ত্রী জনন মাতৃকোষের মিয়োসিসে চারটি কোষ তৈরি হলো, যার একটি টিকে রইল। টিকে থাকা কোষটির নিউক্লিয়াস পরপর তিনবার বিভক্ত হয়ে ৮ নিউক্লিয়াসবিশিষ্ট একটি থলি গঠন করল। পরে পরাগনালি থেকে আসা দুটি পুং জননকোষের একটি ডিম্বাণুর সঙ্গে এবং অপরটি গৌণ নিউক্লিয়াসের সঙ্গে মিলিত হলো। কিছুদিন পর ডিম্বকটি বীজে এবং গর্ভাশয়টি ফলে পরিণত হলো।",
    options: null,
    explanation: {
      directAnswer: "গ: ৮ নিউক্লিয়াসের থলিটি ভ্রূণথলি; এতে ডিম্বকরন্ধ্রের দিকে গর্ভযন্ত্র (৩), কেন্দ্রে মেরু নিউক্লিয়াস মিলে গৌণ নিউক্লিয়াস (২) ও বিপরীত মেরুতে প্রতিপাদ কোষ (৩) থাকে। ঘ: নিষেকের পর ডিম্বক বীজে ও গর্ভাশয় ফলে পরিণত হওয়ায় ভ্রূণ খাদ্য ও সুরক্ষা পায়।",
      coreConcept: "৮ নিউক্লিয়াসবিশিষ্ট ভ্রূণথলির গঠন, ত্রিমিলন এবং ট্রিপ্লয়েড শস্য কোষের সৃষ্টি।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 241,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: ডিম্বাণু ও গৌণ নিউক্লিয়াস, দুটির সঙ্গেই পুং জননকোষের মিলনের কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: গৌণ নিউক্লিয়াস (2n) ও পুং জননকোষ (n) মিলনের কথা বললে। ১ নম্বর: যোগফল 3n দেখালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: থলিটিকে ভ্রূণথলি হিসেবে শনাক্ত করলে। ২ নম্বর: দুই মেরু ও কেন্দ্রে ৩ + ২ + ৩ বিন্যাস নামসহ বর্ণনা করলে।",
      },
      gha: {
        mark: 4,
        criteria: "২ নম্বর: ডিম্বক ও গর্ভাশয়ের অন্তত চারটি অংশের সঠিক রূপান্তর লিখলে (দুটি হলে ১)। ১ নম্বর: ভ্রূণের জন্য এর উপকারিতা দেখালে। ১ নম্বর: উদ্দীপকের সঙ্গে মিলিয়ে সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_29",
    topicId: "top_ssc_biology_ch11_5",
    type: "CQ_CREATIVE",
    stem: "গর্ভবতী সুমাইয়া বেগমের গর্ভধারণের ৩য় মাসে আল্ট্রাসনোগ্রাম করে ডাক্তার দেখলেন, ভ্রূণটি জরায়ুতে ঠিকভাবে যুক্ত রয়েছে। ডাক্তার বুঝিয়ে বললেন, “ভ্রূণের কিছু কোষ ও আপনার জরায়ুর ভেতরের স্তরের কিছু কোষ মিলে একটি বিশেষ অঙ্গ তৈরি হয়েছে। একটি নালির মাধ্যমে ভ্রূণ এর সঙ্গে যুক্ত। ভ্রূণের পুষ্টি, শ্বাসকার্য ও বর্জ্য অপসারণ এই অঙ্গের মাধ্যমেই হচ্ছে।”",
    options: null,
    explanation: {
      directAnswer: "গ: অঙ্গটি অমরা; ভ্রূণ সংস্থাপনের পর ভ্রূণ ও জরায়ুর কোষ মিলে ১২ সপ্তাহের মধ্যে এটি গঠিত হয়। ঘ: অমরা খাদ্য, O₂-CO₂ বিনিময়, বর্জ্য অপসারণ ও হরমোন ক্ষরণ করে বলে উক্তিটি যথার্থ; তবে এটি অস্থায়ী এবং খাদ্য হজম করে না।",
      coreConcept: "অমরার গঠন, কার্যপ্রণালী এবং ভ্রূণের জৈবিক সুরক্ষায় এর অপরিহার্য ভূমিকা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 248,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: ভ্রূণের জরায়ুর প্রাচীরে সংযুক্ত হওয়ার কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: ভ্রূণের নিজস্ব রক্তসংবহন ও মায়ের রক্তের মাঝে অমরার কোষস্তর থাকার কথা বললে। ১ নম্বর: ব্যাপনে পদার্থ বিনিময় হয়, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: অঙ্গটিকে অমরা হিসেবে শনাক্ত করলে। ২ নম্বর: সংস্থাপন, দুই উৎসের কোষ, ১২ সপ্তাহ ও আম্বিলিকাল কর্ড উল্লেখ করে গঠন বর্ণনা করলে।",
      },
      gha: {
        mark: 4,
        criteria: "২ নম্বর: পুষ্টি, শ্বসন, রেচন ও হরমোন ক্ষরণ, এ চার কাজ ব্যাখ্যা করলে (দুটি হলে ১)। ১ নম্বর: ‘বিকল্প’ কথাটির সীমা দেখালে। ১ নম্বর: যুক্তিসহ রায় দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_30",
    topicId: "top_ssc_biology_ch11_6",
    type: "CQ_CREATIVE",
    stem: "স্বাস্থ্যকেন্দ্রে দুজন এলেন। ১৩ বছর বয়সী রাফি জানাল, কয়েক মাস ধরে তার গলার স্বর ভারী হচ্ছে, গোঁফের রেখা দেখা দিচ্ছে এবং সে মাঝেমধ্যে অস্বস্তি বোধ করে। অপরদিকে রোগী-Y এক মাসের বেশি সময় ধরে জ্বর ও শুকনা কাশিতে ভুগছেন এবং দ্রুত ওজন হারাচ্ছেন। রক্ত পরীক্ষায় দেখা গেল, তাঁর CD4 শ্বেত রক্তকোষের সংখ্যা আশঙ্কাজনকভাবে কমে গেছে।",
    options: null,
    explanation: {
      directAnswer: "গ: রাফির বয়ঃসন্ধিকাল চলছে; শুক্রাশয়ের টেস্টোস্টেরনসহ হরমোনের প্রভাবে তার স্বর ও গোঁফ-দাড়ির পরিবর্তন স্বাভাবিক। ঘ: রোগী-Y এইডসে আক্রান্ত; এটি নিরাময়যোগ্য নয়, তাই সংক্রমণের পথ বন্ধ করাই প্রধান উপায়।",
      coreConcept: "বয়ঃসন্ধিকালের পরিবর্তন স্বাভাবিক ও হরমোননির্ভর। এইডস হয় HIV-এর কারণে, যা শ্বেত রক্তকোষ ধ্বংস করে দেহের রোগ প্রতিরোধক্ষমতা কমিয়ে দেয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 251,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: কৈশোর ও তারুণ্যের সন্ধিকাল কথাটি লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: HIV শ্বেত রক্তকোষ নষ্ট করে, তা বললে। ১ নম্বর: অ্যান্টিবডি কমায় সাধারণ সংক্রমণও মারাত্মক হয়, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: রাফির বয়ঃসন্ধিকাল শনাক্ত করলে। ১ নম্বর: টেস্টোস্টেরনের ভূমিকা বললে। ১ নম্বর: উদ্দীপকের লক্ষণ ব্যাখ্যা করে এটি স্বাভাবিক, তা বোঝালে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: লক্ষণ ও CD4 থেকে এইডস শনাক্ত করলে। ১ নম্বর: সংক্রমণের অন্তত তিনটি পথ লিখলে। ১ নম্বর: প্রতিটি পথের সঙ্গে মিলিয়ে প্রতিরোধের উপায় দিলে। ১ নম্বর: প্রতিকার নেই বলে প্রতিরোধই প্রধান, এ সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
