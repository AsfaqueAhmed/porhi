import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter11QuestionsBatch3: QuestionData[] = [
  // -------------------------------------------------------------
  // Topic 11.1: প্রজননের ধারণা ও গুরুত্ব (MCQs 61 - 64)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_61",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "প্রজনন সম্পর্কে কোন কথাটি সঠিক?",
    options: [
      {
        id: "opt_bio_11_61_a",
        text: "প্রজনন না করলে জীব তখনই মারা যায়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_61_b",
        text: "প্রজনন না হলে প্রজাতি একসময় বিলুপ্ত হয়",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_61_c",
        text: "প্রজনন শুধু এককোষী জীবে ঘটে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_61_d",
        text: "প্রজননে জীবের আয়ু বেড়ে যায়",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রজনন না হলে প্রজাতি একসময় বিলুপ্ত হয়।",
      coreConcept: "শ্বসন বা রেচনের মতো প্রজনন একক জীবের তাৎক্ষণিক জীবনধারণের শর্ত নয়। প্রজনন না করেও একটি জীব পূর্ণায়ু বাঁচতে পারে, কিন্তু বংশধর না থাকলে প্রজাতি চিরতরে হারিয়ে যায়।",
      distractorAnalysis: {
        "opt_bio_11_61_a": "প্রজনন বন্ধ হলে একক জীবের তাৎক্ষণিক মৃত্যু হয় না।",
        "opt_bio_11_61_c": "প্রজনন এককোষী ও বহুকোষী সব জীবের সার্বজনীন বৈশিষ্ট্য।",
        "opt_bio_11_61_d": "প্রজনন নতুন জীব সৃষ্টি করে, নিজের আয়ু বাড়ায় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 233,
      },
      proTipShortcut: "জীবনের জন্য পুষ্টি, প্রজাতির জন্য প্রজনন।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_62",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "কোন জীবগুলোতে প্রধানত অযৌন প্রজনন দেখা যায়?",
    options: [
      {
        id: "opt_bio_11_62_a",
        text: "বানর ও মানুষ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_62_b",
        text: "ব্যাকটেরিয়া ও প্রোটোজোয়া",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_62_c",
        text: "পাখি ও সরীসৃপ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_62_d",
        text: "ব্যাঙ ও কুনোব্যাঙ",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ব্যাকটেরিয়া ও প্রোটোজোয়া।",
      coreConcept: "ব্যাকটেরিয়া ও প্রোটোজোয়ার মতো সরল জীবে দ্রুত অযৌন প্রজনন ঘটে। এতে কম সময় ও শক্তিতে অনেক বংশধর হয়।",
      distractorAnalysis: {
        "opt_bio_11_62_a": "স্তন্যপায়ী প্রাণীতে কেবল যৌন প্রজনন ঘটে।",
        "opt_bio_11_62_c": "পাখি ও সরীসৃপে যৌন প্রজনন বাধ্যতামূলক।",
        "opt_bio_11_62_d": "ব্যাঙে শুক্রাণু ও ডিম্বাণুর বহিঃনিষেক হয়, যা যৌন প্রজনন।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 234,
      },
      proTipShortcut: "সরল জীব: দ্রুত, বহু, প্রায় একই রকম বংশধর।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_63",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "দুটি হ্যাপ্লয়েড (n) জননকোষের মিলনে কী তৈরি হয়?",
    options: [
      {
        id: "opt_bio_11_63_a",
        text: "হ্যাপ্লয়েড রেণু (n)",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_63_b",
        text: "ডিপ্লয়েড জাইগোট (2n)",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_63_c",
        text: "ট্রিপ্লয়েড সস্য (3n)",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_63_d",
        text: "টেট্রাপ্লয়েড কোষ (4n)",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডিপ্লয়েড জাইগোট (2n)।",
      coreConcept: "পুং (n) ও স্ত্রী (n) জননকোষ মিলে ডিপ্লয়েড (2n) জাইগোট তৈরি করে। এটি নতুন জীবের প্রথম কোষ, যা পরে মাইটোসিসে বাড়ে।",
      distractorAnalysis: {
        "opt_bio_11_63_a": "রেণু মিয়োসিসে তৈরি হয়, মিলনে নয়।",
        "opt_bio_11_63_c": "সস্য হয় n ও 2n নিউক্লিয়াসের মিলনে।",
        "opt_bio_11_63_d": "n ও n মিলে 4n হয় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 233,
      },
      proTipShortcut: "n + n = 2n, জাইগোট।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_64",
    topicId: "top_ssc_biology_ch11_1",
    type: "MCQ",
    stem: "প্রজন্মের পর প্রজন্ম প্রজাতির ক্রোমোজোম সংখ্যা স্থির থাকে কীভাবে?",
    options: [
      {
        id: "opt_bio_11_64_a",
        text: "মিয়োসিসে অর্ধেক হয়ে নিষেকে পূর্ণ হয়",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_64_b",
        text: "মাইটোসিসে সংখ্যা বারবার দ্বিগুণ হয়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_64_c",
        text: "নিষেকের পর অর্ধেক ক্রোমোজোম নষ্ট হয়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_64_d",
        text: "জননকোষে মাতৃকোষের সমান সংখ্যা থাকে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মিয়োসিসে অর্ধেক হয়ে নিষেকে পূর্ণ হয়।",
      coreConcept: "মিয়োসিসে জননকোষে ক্রোমোজোম অর্ধেক ($n$) হয় এবং নিষেকের সময় দুই গ্যামেটের মিলনে পুনরায় দ্বিগুণ ($2n$) হয়। এই যুগলবন্দী প্রক্রিয়ায় ক্রোমোজোম সংখ্যা চিরকাল ধ্রুব থাকে।",
      distractorAnalysis: {
        "opt_bio_11_64_b": "মাইটোসিসে সংখ্যা দ্বিগুণ হয় না, সমান থাকে।",
        "opt_bio_11_64_c": "নিষেকের পর ক্রোমোজোম নষ্ট হয় না; আগে থেকেই জননকোষে অর্ধেক থাকে।",
        "opt_bio_11_64_d": "জননকোষে মাতৃকোষের অর্ধেক সংখ্যা থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 233,
      },
      proTipShortcut: "মিয়োসিস অর্ধেক করে, নিষেক পূর্ণ করে।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.2: একটি আদর্শ ফুল ও পুষ্পমঞ্জরি (MCQs 65 - 68)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_65",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "সবুজ বৃতির কাজ কোনটি?",
    options: [
      {
        id: "opt_bio_11_65_a",
        text: "মধু তৈরি করে পতঙ্গ ডাকা",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_65_b",
        text: "কুঁড়ি রক্ষা করা ও খাদ্য তৈরি করা",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_65_c",
        text: "পরাগরেণু গর্ভমুণ্ডে নেওয়া",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_65_d",
        text: "ডিম্বক ধারণ ও বীজ তৈরি করা",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কুঁড়ি রক্ষা করা ও খাদ্য তৈরি করা।",
      coreConcept: "বৃতি ফুলের সবচেয়ে বাইরের স্তবক। সবুজ হওয়ায় এটি খাদ্য তৈরি করে এবং কুঁড়ির ভেতরের কোমল অংশগুলোকে রোদ, বৃষ্টি ও পোকামাকড় থেকে রক্ষা করে।",
      distractorAnalysis: {
        "opt_bio_11_65_a": "মধু ও রং দিয়ে পতঙ্গ আকর্ষণ প্রধানত দলমণ্ডলের কাজ।",
        "opt_bio_11_65_c": "পরাগরেণু বহন করে পতঙ্গ, বায়ু, পানি বা প্রাণী।",
        "opt_bio_11_65_d": "ডিম্বক থাকে গর্ভাশয়ে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 234,
      },
      proTipShortcut: "সবুজ বৃতি = পাহারা ও খাদ্য তৈরি।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_66",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "স্ত্রীস্তবকের কোন অংশটি নিষেকের পর ফলে এবং কোন অংশটি বীজে পরিণত হয়?",
    options: [
      {
        id: "opt_bio_11_66_a",
        text: "ডিম্বক ফলে এবং গর্ভাশয় বীজে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_66_b",
        text: "গর্ভাশয় ফলে এবং ডিম্বক বীজে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_66_c",
        text: "গর্ভমুণ্ড ফলে এবং গর্ভদণ্ড বীজে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_66_d",
        text: "পুষ্পাক্ষ ফলে এবং বৃতি বীজে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গর্ভাশয় ফলে এবং ডিম্বক বীজে।",
      coreConcept: "নিষেকের পর উদ্দীপনার প্রভাবে সম্পূর্ণ গর্ভাশয় ফলে এবং এর ভেতরের ডিম্বকগুলো বীজে পরিণত হয়।",
      distractorAnalysis: {
        "opt_bio_11_66_a": "এটি বিপরীত তথ্য।",
        "opt_bio_11_66_c": "গর্ভমুণ্ড ও গর্ভদণ্ড নিষেকের পর সাধারণত শুকিয়ে ঝরে যায়।",
        "opt_bio_11_66_d": "বৃতি সাধারণত ঝরে পড়ে, কখনো বীজে পরিণত হয় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 242,
      },
      proTipShortcut: "মনে রাখো: গ-ফ (গর্ভাশয়=ফল), ডি-বি (ডিম্বক=বীজ)।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_67",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "ধুতুরা ও জবা ফুল কোন ধরনের ফুলের উদাহরণ?",
    options: [
      {
        id: "opt_bio_11_67_a",
        text: "সম্পূর্ণ ও উভলিঙ্গ ফুল",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_67_b",
        text: "অসম্পূর্ণ ও একলিঙ্গ ফুল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_67_c",
        text: "ক্লীব ফুল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_67_d",
        text: "অসম্পূর্ণ ও ক্লীব ফুল",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সম্পূর্ণ ও উভলিঙ্গ ফুল।",
      coreConcept: "ধুতুরা ও জবা ফুলে পুষ্পাক্ষ, বৃতি, দলমণ্ডল, পুংস্তবক ও স্ত্রীস্তবক পাঁচটি স্তবকই উপস্থিত থাকে এবং একই ফুলে পুং ও স্ত্রী দুই স্তবকই থাকে।",
      distractorAnalysis: {
        "opt_bio_11_67_b": "লাউ ও কুমড়া হলো অসম্পূর্ণ ও একলিঙ্গ।",
        "opt_bio_11_67_c": "ক্লীব ফুলে পুং বা স্ত্রী স্তবক থাকে না।",
        "opt_bio_11_67_d": "জবা বা ধুতুরা ক্লীব নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 234,
      },
      proTipShortcut: "জবা ও ধুতুরা = সম্পূর্ণ ও উভলিঙ্গ।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_68",
    topicId: "top_ssc_biology_ch11_2",
    type: "MCQ",
    stem: "মঞ্জরিদণ্ডের বৃদ্ধি অসীম হলে সেই পুষ্পমঞ্জরিকে কী বলে?",
    options: [
      {
        id: "opt_bio_11_68_a",
        text: "নিয়ত পুষ্পমঞ্জরি",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_68_b",
        text: "অনিয়ত পুষ্পমঞ্জরি",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_68_c",
        text: "নিয়ত মঞ্জরিপত্র",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_68_d",
        text: "একক ফুল",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অনিয়ত পুষ্পমঞ্জরি।",
      coreConcept: "অনিয়ত পুষ্পমঞ্জরিতে মঞ্জরিদণ্ড বাড়তেই থাকে। তাই পুরোনো ফুল থাকে গোড়ায়, নতুন ফুল মাথার দিকে।",
      distractorAnalysis: {
        "opt_bio_11_68_a": "নিয়ত পুষ্পমঞ্জরিতে শীর্ষে ফুল ফুটে বৃদ্ধি বন্ধ হয়ে যায়।",
        "opt_bio_11_68_c": "মঞ্জরির ধরন ঠিক হয় দণ্ডের বৃদ্ধি দিয়ে; এ নামে কোনো শ্রেণি নেই।",
        "opt_bio_11_68_d": "একটি বৃন্তে একটিমাত্র ফুল থাকলে তা পুষ্পমঞ্জরি নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 237,
      },
      proTipShortcut: "অসীম বৃদ্ধি = অনিয়ত (Racemose)।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.3: পরাগায়ন ও রূপতাত্ত্বিক অভিযোজন (MCQs 69 - 72)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_69",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "পাঠ্যপুস্তকে সরিষা ও ধুতুরা কোন পরাগায়নের উদাহরণ?",
    options: [
      {
        id: "opt_bio_11_69_a",
        text: "পর-পরাগায়ন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_69_b",
        text: "স্ব-পরাগায়ন",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_69_c",
        text: "পানিপরাগায়ন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_69_d",
        text: "প্রাণীপরাগায়ন",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: স্ব-পরাগায়ন।",
      coreConcept: "ধুতুরা ও সরিষা উভলিঙ্গ ফুল এবং একই ফুলে পুংকেশর ও গর্ভমুণ্ড কাছাকাছি অবস্থান করায় এতে স্ব-পরাগায়ন সম্পন্ন হয়।",
      distractorAnalysis: {
        "opt_bio_11_69_a": "পর-পরাগায়ন শিমুল ও পেঁপেতে ঘটে।",
        "opt_bio_11_69_c": "পানিপরাগায়ন ঘটে পাতাশেওলায়।",
        "opt_bio_11_69_d": "প্রাণীপরাগায়ন কদম, শিমুল ও কচুতে ঘটে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 237,
      },
      proTipShortcut: "সরিষা ও ধুতুরা = ক্লাসিক স্ব-পরাগায়ন।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_70",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "বায়ুপরাগী ফুল কেমন হয়?",
    options: [
      {
        id: "opt_bio_11_70_a",
        text: "বড়, রঙিন ও মধুযুক্ত",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_70_b",
        text: "হালকা, গন্ধহীন ও মধুহীন",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_70_c",
        text: "ক্ষুদ্র ও পানিতে ভাসমান",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_70_d",
        text: "সুগন্ধি ও আঠালো পরাগযুক্ত",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হালকা, গন্ধহীন ও মধুহীন।",
      coreConcept: "বায়ুপরাগী ফুল হালকা হয় এবং এতে মধুগ্রন্থি বা গন্ধ থাকে না, কারণ বাহক আকর্ষণের প্রয়োজন নেই। গর্ভমুণ্ড আঠালো ও শাখান্বিত, কখনো পালকের মতো; যেমন ধান।",
      distractorAnalysis: {
        "opt_bio_11_70_a": "এগুলো পতঙ্গপরাগী ফুলের বৈশিষ্ট্য।",
        "opt_bio_11_70_c": "এটি পাতাশেওলার মতো পানিপরাগী ফুলের বৈশিষ্ট্য।",
        "opt_bio_11_70_d": "সুগন্ধ ও আঠালো পরাগ পতঙ্গপরাগী ফুলে থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 239,
      },
      proTipShortcut: "বাতাস চোখে দেখে না, তাই রং-গন্ধের দরকার নেই।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_71",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "কদম, শিমুল ও কচুর পরাগায়ন কোন মাধ্যমে ঘটে বলে পাঠ্যপুস্তকে উল্লেখ আছে?",
    options: [
      {
        id: "opt_bio_11_71_a",
        text: "বায়ু",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_71_b",
        text: "পানি",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_71_c",
        text: "প্রাণী",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_71_d",
        text: "পতঙ্গ",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রাণী।",
      coreConcept: "কদম, শিমুল ও কচু প্রাণীপরাগী ফুলের উদাহরণ। এদের ফুল মোটামুটি বড় অথবা ছোট হলেও মঞ্জরিতে সাজানো থাকে, তাই পাখি, বাদুড় বা শামুকের মতো প্রাণী সহজে আসে।",
      distractorAnalysis: {
        "opt_bio_11_71_a": "বায়ুপরাগী ফুলের উদাহরণ ধান।",
        "opt_bio_11_71_b": "পানিপরাগী উদ্ভিদের উদাহরণ পাতাশেওলা।",
        "opt_bio_11_71_d": "পতঙ্গপরাগী ফুলের উদাহরণ জবা, কুমড়া ও সরিষা।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 239,
      },
      proTipShortcut: "কদম, শিমুল, কচু = প্রাণীপরাগী।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_72",
    topicId: "top_ssc_biology_ch11_3",
    type: "MCQ",
    stem: "পর-পরাগায়নের একটি অসুবিধা কোনটি?",
    options: [
      {
        id: "opt_bio_11_72_a",
        text: "নতুন কোনো বৈশিষ্ট্য আসে না",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_72_b",
        text: "বাহক লাগে ও পরাগের অপচয় বেশি",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_72_c",
        text: "বীজের অঙ্কুরোদ্‌গম কমে যায়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_72_d",
        text: "গাছ দুর্বল ও কম সহনশীল হয়",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বাহক লাগে ও পরাগের অপচয় বেশি।",
      coreConcept: "পর-পরাগায়নে বাতাস বা পতঙ্গ না থাকলে পরাগায়ন ব্যর্থ হতে পারে এবং বাতাসে প্রচুর পরাগরেণু নষ্ট হয়।",
      distractorAnalysis: {
        "opt_bio_11_72_a": "পর-পরাগায়নেই নতুন বৈশিষ্ট্য আসে।",
        "opt_bio_11_72_c": "পর-পরাগায়নে বীজের অঙ্কুরোদ্‌গমের হার বরং বাড়ে।",
        "opt_bio_11_72_d": "পর-পরাগায়নে গাছ সাধারণত বেশি সবল হয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 238,
      },
      proTipShortcut: "পর-পরাগায়নের খরচ = প্রচুর অপচয় ও অনিশ্চয়তা।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.4: গ্যামেটোফাইট ও উদ্ভিদের নিষেক (MCQs 73 - 76)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_73",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "পরাগরেণুর কোন কোষটি বেড়ে পরাগনালি গঠন করে?",
    options: [
      {
        id: "opt_bio_11_73_a",
        text: "জেনারেটিভ কোষ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_73_b",
        text: "নালিকোষ",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_73_c",
        text: "সহকারী কোষ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_73_d",
        text: "প্রতিপাদ কোষ",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: নালিকোষ।",
      coreConcept: "পরাগরেণুর নিউক্লিয়াস বিভক্ত হয়ে বড় নালিকোষ ও ছোট জেনারেটিভ কোষ তৈরি করে। নালিকোষ বেড়ে পরাগনালি হয়, যা পুং জননকোষকে ভ্রূণথলিতে পৌঁছে দেয়।",
      distractorAnalysis: {
        "opt_bio_11_73_a": "জেনারেটিভ কোষ থেকে দুটি পুং জননকোষ হয়।",
        "opt_bio_11_73_c": "সহকারী কোষ ভ্রূণথলিতে ডিম্বাণুর পাশে থাকে।",
        "opt_bio_11_73_d": "প্রতিপাদ কোষ ভ্রূণথলির বিপরীত মেরুতে থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 239,
      },
      proTipShortcut: "নালিকোষ → পরাগনালি; জেনারেটিভ কোষ → ২টি পুং জননকোষ।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_74",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "ভ্রূণথলির কেন্দ্রে দুটি মেরু নিউক্লিয়াস মিলে কী গঠন করে?",
    options: [
      {
        id: "opt_bio_11_74_a",
        text: "ডিম্বাণু",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_74_b",
        text: "সহকারী কোষ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_74_c",
        text: "গৌণ নিউক্লিয়াস",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_74_d",
        text: "প্রতিপাদ কোষ",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গৌণ নিউক্লিয়াস।",
      coreConcept: "উভয় মেরু থেকে আসা দুটি হ্যাপ্লয়েড নিউক্লিয়াস কেন্দ্রে মিলিত হয়ে ডিপ্লয়েড ($2n$) গৌণ নিউক্লিয়াস তৈরি করে।",
      distractorAnalysis: {
        "opt_bio_11_74_a": "ডিম্বাণু গর্ভযন্ত্রের হ্যাপ্লয়েড কোষ, কেন্দ্রে থাকে না।",
        "opt_bio_11_74_b": "সহকারী কোষ দুটি ডিম্বাণুর পাশে থাকে।",
        "opt_bio_11_74_d": "প্রতিপাদ কোষ তিনটি ডিম্বকমূলের দিকের মেরুতে থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 240,
      },
      proTipShortcut: "ভ্রূণথলির মাঝে দুটি নিউক্লিয়াস একসাথে = $2n$ গৌণ নিউক্লিয়াস।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_75",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "দ্বিনিষেকে দুটি পুং জননকোষ কীসের সঙ্গে মিলিত হয়?",
    options: [
      {
        id: "opt_bio_11_75_a",
        text: "ডিম্বাণু ও গৌণ নিউক্লিয়াসের সঙ্গে",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_75_b",
        text: "ডিম্বাণু ও সহকারী কোষের সঙ্গে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_75_c",
        text: "দুটি প্রতিপাদ কোষের সঙ্গে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_75_d",
        text: "দুটি পৃথক ডিম্বাণুর সঙ্গে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডিম্বাণু ও গৌণ নিউক্লিয়াসের সঙ্গে।",
      coreConcept: "একটি পুং জননকোষ ডিম্বাণুর সঙ্গে মিলে জাইগোট (2n) এবং অন্যটি গৌণ নিউক্লিয়াসের সঙ্গে মিলে সস্য (3n) তৈরি করে। দুটি মিলন প্রায় একই সময়ে ঘটে বলে একে দ্বিনিষেক বলে।",
      distractorAnalysis: {
        "opt_bio_11_75_b": "সহকারী কোষ নিষেকে মিলিত হয় না।",
        "opt_bio_11_75_c": "প্রতিপাদ কোষ পুং জননকোষের সঙ্গে মিলিত হয় না।",
        "opt_bio_11_75_d": "একটি ভ্রূণথলিতে একটিই ডিম্বাণু থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 241,
      },
      proTipShortcut: "দ্বিনিষেক = জাইগোট (2n) + সস্য (3n)।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_76",
    topicId: "top_ssc_biology_ch11_4",
    type: "MCQ",
    stem: "একটি ফুলের একাধিক আলাদা গর্ভাশয় থেকে তৈরি ফলকে কী বলে?",
    options: [
      {
        id: "opt_bio_11_76_a",
        text: "সরল ফল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_76_b",
        text: "গুচ্ছ ফল",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_76_c",
        text: "যৌগিক ফল",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_76_d",
        text: "প্রকৃত ফল",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গুচ্ছ ফল।",
      coreConcept: "একটি ফুলের কয়েকটি আলাদা গর্ভাশয়ের প্রতিটি ছোট ফলে পরিণত হয়ে গুচ্ছ আকারে থাকলে তাকে গুচ্ছ ফল বলে, যেমন আতা।",
      distractorAnalysis: {
        "opt_bio_11_76_a": "সরল ফল একটি মাত্র গর্ভাশয় থেকে তৈরি হয় (আম)।",
        "opt_bio_11_76_c": "যৌগিক ফল পুরো পুষ্পমঞ্জরি থেকে তৈরি হয় (কাঁঠাল)।",
        "opt_bio_11_76_d": "শুধু গর্ভাশয় থেকে হলে প্রকৃত ফল বলে; গর্ভাশয়ের সংখ্যা এখানে বিবেচ্য নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 243,
      },
      proTipShortcut: "আতা ও শরিফা = গুচ্ছ ফল।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.5: মানব প্রজননতন্ত্র ও ভ্রূণের বিকাশ (MCQs 77 - 80)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_77",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "প্রসবের পর মায়ের দেহে দুধ তৈরিতে প্রভাব ফেলে কোন গ্রন্থির হরমোন?",
    options: [
      {
        id: "opt_bio_11_77_a",
        text: "পিটুইটারি",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_77_b",
        text: "অগ্ন্যাশয়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_77_c",
        text: "লালাগ্রন্থি",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_77_d",
        text: "শুক্রাশয়",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পিটুইটারি।",
      coreConcept: "পিটুইটারির হরমোন জনন অঙ্গের বৃদ্ধি, স্তনগ্রন্থির বিকাশ ও দুধ ক্ষরণ এবং প্রসবের সময় জরায়ুর সংকোচনে ভূমিকা রাখে।",
      distractorAnalysis: {
        "opt_bio_11_77_b": "অগ্ন্যাশয়ের হরমোন রক্তের শর্করা নিয়ন্ত্রণ করে।",
        "opt_bio_11_77_c": "লালাগ্রন্থি হরমোন নয়, লালা ক্ষরণ করে।",
        "opt_bio_11_77_d": "শুক্রাশয় পুরুষের গ্রন্থি; এটি টেস্টোস্টেরন ক্ষরণ করে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 245,
      },
      proTipShortcut: "পিটুইটারি অন্য জনন গ্রন্থিকেও নিয়ন্ত্রণ করে।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_78",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "মানুষের স্বাভাবিক গর্ভাবস্থা প্রায় কত সপ্তাহ স্থায়ী হয়?",
    options: [
      {
        id: "opt_bio_11_78_a",
        text: "১২–১৪ সপ্তাহ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_78_b",
        text: "৩৮–৪০ সপ্তাহ",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_78_c",
        text: "২৪–২৮ সপ্তাহ",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_78_d",
        text: "৫০–৫২ সপ্তাহ",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৩৮–৪০ সপ্তাহ।",
      coreConcept: "সংস্থাপনের পর থেকে প্রসব পর্যন্ত সময়কে গর্ভাবস্থা বলে, যা সাধারণত ৩৮–৪০ সপ্তাহ।",
      distractorAnalysis: {
        "opt_bio_11_78_a": "১২ সপ্তাহের মধ্যে অমরা গঠন শেষ হয়, গর্ভাবস্থা নয়।",
        "opt_bio_11_78_c": "এ সময় ফিটাস এখনো বাড়ছে; এত আগে জন্ম হলে শিশু অপরিণত থাকে।",
        "opt_bio_11_78_d": "স্বাভাবিক গর্ভাবস্থা এক বছর হয় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 246,
      },
      proTipShortcut: "১২ সপ্তাহে অমরা, ৩৮–৪০ সপ্তাহে জন্ম।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_79",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "নিষেকের প্রায় ৭২ ঘণ্টা পর ১৬ কোষের ভ্রূণীয় অবস্থাকে কী বলে?",
    options: [
      {
        id: "opt_bio_11_79_a",
        text: "ব্লাস্টোসিস্ট",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_79_b",
        text: "মরুলা",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_79_c",
        text: "জাইগোট",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_79_d",
        text: "ফিটাস",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মরুলা।",
      coreConcept: "জাইগোট প্রায় ৩৬ ঘণ্টায় ২ কোষে এবং প্রায় ৭২ ঘণ্টায় ১৬ কোষে বিভক্ত হয়। এই ১৬ কোষের গোলাকার অবস্থাই মরুলা।",
      distractorAnalysis: {
        "opt_bio_11_79_a": "ব্লাস্টোসিস্ট মরুলার পরের অবস্থা।",
        "opt_bio_11_79_c": "জাইগোট মাত্র একটি কোষ।",
        "opt_bio_11_79_d": "ফিটাস বলা হয় প্রায় ৮ সপ্তাহ বয়সের ভ্রূণকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 248,
      },
      proTipShortcut: "৩৬ ঘণ্টা: ২ কোষ; ৭২ ঘণ্টা: ১৬ কোষ (মরুলা)।",
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_80",
    topicId: "top_ssc_biology_ch11_5",
    type: "MCQ",
    stem: "ভ্রূণকে অমরার সঙ্গে যুক্ত রাখে কোনটি?",
    options: [
      {
        id: "opt_bio_11_80_a",
        text: "ডিম্বনালি",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_80_b",
        text: "আম্বিলিকাল কর্ড",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_80_c",
        text: "মেরুরজ্জু",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_80_d",
        text: "অ্যামনিয়ন",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আম্বিলিকাল কর্ড।",
      coreConcept: "আম্বিলিকাল কর্ড বা নাড়ির রক্তনালি দিয়ে ভ্রূণ ও অমরার মধ্যে রক্ত চলাচল করে। এভাবে ভ্রূণ খাদ্য ও অক্সিজেন পায় এবং বর্জ্য ছাড়ে।",
      distractorAnalysis: {
        "opt_bio_11_80_a": "ডিম্বনালিতে নিষেক ঘটে; এটি মায়ের দেহের অংশ।",
        "opt_bio_11_80_c": "মেরুরজ্জু স্নায়ুতন্ত্রের অংশ।",
        "opt_bio_11_80_d": "অ্যামনিয়ন ভ্রূণকে ঘিরে থাকা আবরণী, এর ভেতরে তরল থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 247,
      },
      proTipShortcut: "অমরা + নাভিবন্ধু = ভ্রূণের জীবনরেখা।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 11.6: প্রজনন স্বাস্থ্য ও যৌনবাহিত রোগ (MCQs 81 - 84)
  // -------------------------------------------------------------
  {
    id: "q_bio_11_81",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "বয়ঃসন্ধিকালে মেয়েদের শারীরিক ও মানসিক পরিবর্তনের জন্য প্রধানত দায়ী কোন হরমোনদ্বয়?",
    options: [
      {
        id: "opt_bio_11_81_a",
        text: "ইনসুলিন ও গ্লুকাগন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_81_b",
        text: "ইস্ট্রোজেন ও প্রোজেস্টেরন",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_81_c",
        text: "টেস্টোস্টেরন ও অ্যাড্রেনালিন",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_81_d",
        text: "থাইরক্সিন ও প্যারাথরমোন",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ইস্ট্রোজেন ও প্রোজেস্টেরন।",
      coreConcept: "ডিম্বাশয় থেকে নিঃসৃত ইস্ট্রোজেন ও প্রোজেস্টেরন হরমোন মেয়েদের বয়ঃসন্ধিকালীন শারীরিক বৃদ্ধি, স্তনের বিকাশ ও ঋতুচক্র নিয়ন্ত্রণ করে।",
      distractorAnalysis: {
        "opt_bio_11_81_a": "ইনসুলিন ও গ্লুকাগন রক্তে গ্লুকোজের ভারসাম্য বজায় রাখে।",
        "opt_bio_11_81_c": "টেস্টোস্টেরন ছেলেদের প্রধান পুরুষ হরমোন।",
        "opt_bio_11_81_d": "থাইরক্সিন ও প্যারাথরমোন বিপাক ও ক্যালসিয়াম নিয়ন্ত্রণ করে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 245,
      },
      proTipShortcut: "মেয়েদের হরমোন = ইস্ট্রোজেন ও প্রোজেস্টেরন।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_82",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "এইডস সম্পর্কে কোন ধারণাটি ভুল?",
    options: [
      {
        id: "opt_bio_11_82_a",
        text: "সংক্রমিত রক্ত নিলে এটি ছড়াতে পারে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_82_b",
        text: "মা থেকে সন্তানে এটি যেতে পারে",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_82_c",
        text: "একই গ্লাসে পানি পান করলে এটি ছড়ায়",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_82_d",
        text: "ব্যবহৃত সুচের মাধ্যমে এটি ছড়াতে পারে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: একই গ্লাসে পানি পান করলে এটি ছড়ায়।",
      coreConcept: "HIV ছড়ায় সংক্রমিত রক্ত, অনিরাপদ যৌনমিলন, ব্যবহৃত সুচ এবং আক্রান্ত মায়ের মাধ্যমে। স্পর্শ, একসঙ্গে খাওয়া বা একই গ্লাস ব্যবহারে ছড়ায় না।",
      distractorAnalysis: {
        "opt_bio_11_82_a": "রক্ত পরিসঞ্চালনের মাধ্যমে HIV ছড়ায়, এটি সত্য তথ্য।",
        "opt_bio_11_82_b": "মা থেকে সন্তানে অমরা ও দুধের মাধ্যমে ছড়ায়, এটিও সত্য।",
        "opt_bio_11_82_d": "ব্যবহৃত সুচে লেগে থাকা রক্তে HIV থাকতে পারে, তাই এটি সঠিক তথ্য।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 249,
      },
      proTipShortcut: "আক্রান্ত ব্যক্তিকে এড়িয়ে নয়, সংক্রমণের পথ এড়িয়ে চলো।",
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_83",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "HIV সংক্রমণের পর প্রথম দিকে সাধারণত কী দেখা যায়?",
    options: [
      {
        id: "opt_bio_11_83_a",
        text: "সঙ্গে সঙ্গে সব লক্ষণ প্রকাশ পায়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_83_b",
        text: "কিছুদিন তেমন কোনো লক্ষণ থাকে না",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_83_c",
        text: "প্রথম দিনেই ওজন অনেক কমে যায়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_83_d",
        text: "শরীর নিজেই ভাইরাসটি দূর করে ফেলে",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কিছুদিন তেমন কোনো লক্ষণ থাকে না।",
      coreConcept: "HIV প্রবেশের পর অনেক দিন স্পষ্ট লক্ষণ নাও থাকতে পারে। প্রায় ছয় মাস পরে হালকা জ্বর হয়ে সেরে যেতে পারে। এ সময়ও ভাইরাস অন্যের দেহে ছড়াতে পারে।",
      distractorAnalysis: {
        "opt_bio_11_83_a": "লক্ষণ প্রকাশে সময় লাগে।",
        "opt_bio_11_83_c": "ওজন কমা পরে দেখা দেয়, প্রথম দিনে নয়।",
        "opt_bio_11_83_d": "দেহ নিজে HIV পুরোপুরি দূর করতে পারে না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 250,
      },
      proTipShortcut: "লক্ষণ নেই মানেই সংক্রমণ নেই, তা নয়।",
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_84",
    topicId: "top_ssc_biology_ch11_6",
    type: "MCQ",
    stem: "এইডসের ক্ষেত্রে প্রতিরোধকে সবচেয়ে বেশি গুরুত্ব দেওয়া হয় কেন?",
    options: [
      {
        id: "opt_bio_11_84_a",
        text: "এর পূর্ণ প্রতিকার এখনো নেই",
        isCorrect: true,
      },
      {
        id: "opt_bio_11_84_b",
        text: "এটি বাতাসে দ্রুত ছড়ায়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_84_c",
        text: "এটি শুধু শিশুদের হয়",
        isCorrect: false,
      },
      {
        id: "opt_bio_11_84_d",
        text: "এটি কেবল বংশগতভাবে হয়",
        isCorrect: false,
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এর পূর্ণ প্রতিকার এখনো নেই।",
      coreConcept: "HIV পুরোপুরি দূর করে রোগ প্রতিরোধক্ষমতা আগের মতো ফিরিয়ে আনার চিকিৎসা এখনো নেই। তাই নিরাপদ রক্ত, নতুন সিরিঞ্জ ও সচেতন জীবনযাপনই প্রধান সুরক্ষা।",
      distractorAnalysis: {
        "opt_bio_11_84_b": "HIV বাতাসে ছড়ায় না।",
        "opt_bio_11_84_c": "এটি যেকোনো বয়সে হতে পারে।",
        "opt_bio_11_84_d": "এটি ভাইরাসজনিত রোগ, জিনঘটিত বংশগত রোগ নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 249,
      },
      proTipShortcut: "প্রতিকার নেই, তাই প্রতিরোধই ভরসা।",
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // CREATIVE QUESTIONS (CQs 85 - 90) - 1 CQ per topic
  // -------------------------------------------------------------
  {
    id: "q_bio_11_85",
    topicId: "top_ssc_biology_ch11_1",
    type: "CQ_CREATIVE",
    stem: "জীববিজ্ঞান শিক্ষক ক্লাসে দুটি চার্ট প্রদর্শন করলেন। ১ম চার্টে দেখানো হলো, একটি ব্যাকটেরিয়া দ্বি-ভাজনের মাধ্যমে দ্রুত লক্ষ লক্ষ বংশধর তৈরি করছে। ২য় চার্টে দেখানো হলো, জনন মাতৃকোষের মিয়োসিসে পুং ও স্ত্রী জননকোষ তৈরি হচ্ছে এবং তারা মিলে জাইগোট গঠন করছে।",
    options: null,
    explanation: {
      directAnswer: "গ: ১ম চার্ট অযৌন ও ২য় চার্ট যৌন প্রজনন; পার্থক্য জননকোষ, মিয়োসিস ও বৈচিত্র্যে। ঘ: শুধু ১ম পদ্ধতি থাকলে বৈচিত্র্য খুব কম হতো, তাই পরিবেশ বদলালে বহু প্রজাতি বিলুপ্তির ঝুঁকিতে পড়ত।",
      coreConcept: "অযৌন ও যৌন প্রজননের কোষীয় কলাকৌশল এবং জীবজগতের ভারসাম্যে এদের তুলনামূলক প্রয়োজনীয়তা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.১",
        pageNumber: 233,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: একটি মাতৃকোষ ভাগ হয়ে দুটি অপত্য হওয়ার কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: জননকোষে ক্রোমোজোম অর্ধেক (n) হয়, তা বললে। ১ নম্বর: নিষেকে আবার 2n হয়ে প্রজাতির সংখ্যা ঠিক থাকে, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "প্রতিটি সঠিক পার্থক্যের জন্য ১ নম্বর করে মোট ৩ নম্বর; পদ্ধতির নাম না লিখলে সর্বোচ্চ ২।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: ১ম পদ্ধতিতে বৈচিত্র্যের অভাব দেখালে। ১ নম্বর: রোগ বা পরিবেশ পরিবর্তনের প্রভাব দেখালে। ১ নম্বর: অভিব্যক্তি ও জীববৈচিত্র্যে প্রভাব দেখালে। ১ নম্বর: ১ম পদ্ধতির সুবিধা বিবেচনা করে সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_86",
    topicId: "top_ssc_biology_ch11_2",
    type: "CQ_CREATIVE",
    stem: "বিজ্ঞান ক্লাসে শিক্ষক বোর্ডে একটি আদর্শ ফুলের লম্বচ্ছেদের চিত্র এঁকে এর চারটি প্রধান অংশ $A, B, C, D$ চিহ্নিত করলেন। তিনি বললেন, “$A$ হলো বাইরের সবুজ স্তর, $B$ রঙিন দলমণ্ডল, $C$ হলুদ পরাগরেণুযুক্ত দণ্ড এবং $D$ এর অভ্যন্তরে ডিম্বক অবস্থান করে।”",
    options: null,
    explanation: {
      directAnswer: "গ: D স্ত্রীস্তবক; এর অংশ গর্ভমুণ্ড, গর্ভদণ্ড ও গর্ভাশয় যথাক্রমে পরাগ গ্রহণ, পরাগনালির পথ ও ডিম্বক ধারণের কাজ করে। ঘ: C সরাসরি জননকোষ দেয়, B বাহক এনে সেই পরাগ পৌঁছাতে সাহায্য করে; পতঙ্গপরাগী ফুলে দুটি পরস্পরের পরিপূরক।",
      coreConcept: "ফুলের স্তবকসমূহের অবস্থান, শারীরবৃত্তীয় কাজ এবং প্রজননে এদের প্রত্যক্ষ ও পরোক্ষ গুরুত্ব।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.২",
        pageNumber: 235,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: বৃতির প্রতিটি খণ্ড কথাটি লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: সরাসরি প্রজননে অংশ নেওয়ার কথা বললে। ১ নম্বর: C থেকে পুং জননকোষ ও D থেকে ডিম্বাণু আসে, তা লিখলে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: D-কে স্ত্রীস্তবক শনাক্ত করলে। ১ নম্বর: তিনটি অংশ সঠিক ক্রমে (চিত্রে বা বর্ণনায়) দেখালে। ১ নম্বর: তিনটির কাজ লিখলে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: B-এর ভূমিকা লিখলে। ১ নম্বর: C-এর ভূমিকা লিখলে। ১ নম্বর: একটি ছাড়া অন্যটির কাজ কীভাবে ব্যাহত হয়, তা দেখালে। ১ নম্বর: বায়ুপরাগী ফুলের ব্যতিক্রম বিবেচনাসহ সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_87",
    topicId: "top_ssc_biology_ch11_3",
    type: "CQ_CREATIVE",
    stem: "একটি কৃষি খামারে দুটি আলাদা প্লটে সরিষা ও পেঁপে চাষ করা হলো। সরিষা গাছের ফুলগুলোতে কোনো বাহকের উপস্থিতি ছাড়াই প্রচুর বীজ গঠিত হলো। কিন্তু পেঁপে গাছের প্লটে শুধু স্ত্রী ফুলযুক্ত গাছ ছিল এবং আশেপাশে কোনো পুরুষ পেঁপে গাছ বা বাতাস-কীটপতঙ্গ না থাকায় কোনো ফুল থেকেই ফল তৈরি হলো না।",
    options: null,
    explanation: {
      directAnswer: "গ: সরিষা উভলিঙ্গ ও স্ব-পরাগী হওয়ায় বাহক ছাড়াই বীজ হয়েছে। ঘ: পেঁপে ক্ষেতে পুরুষ গাছ রাখা, পতঙ্গের পরিবেশ রক্ষা বা কৃত্রিম পরাগায়ন এবং বাছাই করা জাতের মধ্যে সংকরায়ণ প্রয়োজন।",
      coreConcept: "স্ব-পরাগায়ন ও পর-পরাগায়নের নির্ভরশীলতা এবং একলিঙ্গ উদ্ভিদে বাহক ও পুরুষ ফুলের অপরিহার্যতা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৩",
        pageNumber: 238,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: একই ফুলে বা একই গাছের দুটি ফুলে পরাগ সংযোগের কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: পেঁপের পুরুষ ও স্ত্রী ফুল সাধারণত আলাদা গাছে থাকে, তা বললে। ১ নম্বর: তাই অন্য গাছ থেকে পরাগ আসতে হয়, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: সরিষা ফুল উভলিঙ্গ, তা বললে। ১ নম্বর: একই ফুলে বা গাছে পরাগ সংযোগ ব্যাখ্যা করলে। ১ নম্বর: বাহক ছাড়াই বীজ হওয়ার ঘটনার সঙ্গে মেলালে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: ফল না হওয়ার কারণ শনাক্ত করলে। ২ নম্বর: ফলন নিশ্চিত করার অন্তত তিনটি কার্যকর পদক্ষেপ দিলে (দুটি হলে ১)। ১ নম্বর: নতুন জাত পাওয়ার উপায়সহ সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_88",
    topicId: "top_ssc_biology_ch11_4",
    type: "CQ_CREATIVE",
    stem: "একটি আবৃতবীজী উদ্ভিদের ডিম্বকে মিয়োসিস ও পরে মাইটোসিসের মাধ্যমে ৮ নিউক্লিয়াসবিশিষ্ট ভ্রূণথলি গঠিত হলো। পরাগায়নের পর পরাগনালি থেকে আসা দুটি পুং জননকোষের একটি ডিম্বাণুর সঙ্গে এবং অপরটি গৌণ নিউক্লিয়াসের সঙ্গে প্রায় একই সময়ে মিলিত হলো। নিষেকের পর ডিম্বকটি বীজে এবং গর্ভাশয় ফলে রূপ নিল।",
    options: null,
    explanation: {
      directAnswer: "গ: একটি হ্যাপ্লয়েড কোষের তিন দফা নিউক্লিয়াস বিভাজনে ৮টি নিউক্লিয়াস হয় এবং ৩ + ২ + ৩ ভাবে সাজে। ঘ: ধান, গম ও ভুট্টার সস্য এবং ফল-বীজ দ্বিনিষেকের ফল বলে উক্তিটি যথার্থ; তবে সব খাদ্যের উৎস সস্য নয়।",
      coreConcept: "আবৃতবীজী উদ্ভিদের দ্বিনিষেকের স্বকীয়তা, ট্রিপ্লয়েড শস্য গঠন এবং নিষেকের পরিণতি।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৪",
        pageNumber: 242,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: দুটি মেরু নিউক্লিয়াস (বা গৌণ নিউক্লিয়াস) ও একটি পুং জননকোষের মিলনের কথা লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: পরাগনালি পুং জননকোষ বহন করে, তা বললে। ১ নম্বর: পুং জননকোষ নিজে গর্ভদণ্ড পেরোতে পারে না, তাই নালি ছাড়া নিষেক হয় না, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: মিয়োসিসে চারটির একটি কোষ টিকে থাকার কথা লিখলে। ১ নম্বর: তিন দফা বিভাজনে ৮ নিউক্লিয়াস দেখালে। ১ নম্বর: ৩ + ২ + ৩ বিন্যাস নামসহ লিখলে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: দ্বিনিষেকের দুটি ফল লিখলে। ১ নম্বর: সস্যপ্রধান খাদ্যের উদাহরণ দিলে। ১ নম্বর: ফল, বীজ ও ভবিষ্যৎ ফসলের ভূমিকা দেখালে। ১ নম্বর: সীমাবদ্ধতা বলে সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_89",
    topicId: "top_ssc_biology_ch11_5",
    type: "CQ_CREATIVE",
    stem: "ডাক্তার রেশমা সুলতানা একজন গর্ভবতী নারীকে আল্ট্রাসনোগ্রাম রিপোর্ট দেখিয়ে বললেন, “আপনার গর্ভস্থ শিশুটি ভালোভাবে বাড়ছে। শিশুটির নাভি থেকে একটি নালি জরায়ুর প্রাচীরে থাকা অমরার সঙ্গে যুক্ত রয়েছে। এই অমরা আপনার রক্ত থেকে অক্সিজেন ও খাদ্য শিশুকে দিচ্ছে এবং শিশুর বর্জ্য আপনার রক্তে পাঠাচ্ছে। তবে আপনার ও শিশুর রক্ত সরাসরি মেশে না।”",
    options: null,
    explanation: {
      directAnswer: "গ: অমরা O₂ দিয়ে ও CO₂ সরিয়ে ফুসফুসের মতো এবং বিপাকীয় বর্জ্য মায়ের রক্তে পাঠিয়ে বৃক্কের মতো কাজ করে। ঘ: রক্ত না মিশে ব্যাপন হওয়ায় ভ্রূণ প্রয়োজনীয় পদার্থ পেয়েও মায়ের রক্তকোষ ও অনেক জীবাণু থেকে সুরক্ষিত থাকে; তবে এ সুরক্ষা সম্পূর্ণ নয়।",
      coreConcept: "ভ্রূণের বৃদ্ধি, অমরার পুষ্টি-শ্বসন-রেচন ও অন্তঃক্ষরা কার্যাবলী এবং নাভিবন্ধুর গঠন।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৫",
        pageNumber: 248,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: ভ্রূণ ও অমরার সংযোগকারী নালি কথাটি লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: প্রোজেস্টেরন জরায়ু ও অমরার বৃদ্ধি ঠিক রাখে, তা বললে। ১ নম্বর: এর অভাবে গর্ভাবস্থা ব্যাহত হতে পারে, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: ব্যাপনের কথা বললে। ১ নম্বর: O₂ ও CO₂ বিনিময় সঠিক দিকসহ লিখলে। ১ নম্বর: বর্জ্য মায়ের রক্তে গিয়ে বের হওয়ার কথা লিখলে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: মাঝের কোষস্তর ও ব্যাপন ব্যাখ্যা করলে। ১ নম্বর: ভ্রূণের প্রাপ্ত সুবিধা দেখালে। ১ নম্বর: রক্ত মিশলে সম্ভাব্য ক্ষতি দেখালে। ১ নম্বর: সুরক্ষার সীমা (যেমন HIV) বলে সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_11_90",
    topicId: "top_ssc_biology_ch11_6",
    type: "CQ_CREATIVE",
    stem: "একটি স্বাস্থ্য ক্যাম্পেইনে দুটি পোস্টার প্রদর্শিত হলো। পোস্টার-১ এ লেখা: “বাল্যবিবাহকে না বলি। ২০ বছরের আগে গর্ভধারণ মা ও শিশু উভয়ের জীবনের ঝুঁকি বাড়ায়।” পোস্টার-২ এ লেখা: “একটি ভাইরাস সংক্রমিত রক্ত, ব্যবহৃত সুচ, অনিরাপদ যৌনমিলন বা আক্রান্ত মায়ের মাধ্যমে ছড়ায় এবং দেহের রোগ প্রতিরোধক্ষমতা ধ্বংস করে।”",
    options: null,
    explanation: {
      directAnswer: "গ: অপরিণত বয়সে গর্ভধারণে মায়ের দেহ প্রস্তুত থাকে না, তাই মা ও শিশু দুজনেরই স্বাস্থ্যঝুঁকি বাড়ে এবং শিক্ষা ব্যাহত হয়। ঘ: পোস্টার-২ এর রোগ এইডস; প্রতিটি সংক্রমণপথ আলাদাভাবে বন্ধ করা এবং সঠিক সচেতনতাই কার্যকর প্রতিরোধ।",
      coreConcept: "বাল্যবিবাহ ও অপরিণত বয়সে গর্ভধারণ মা-শিশুর স্বাস্থ্যঝুঁকি বাড়ায়। HIV নির্দিষ্ট কয়েকটি পথে ছড়ায়, তাই পথগুলো বন্ধ করলে এইডস প্রতিরোধ করা যায়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "একাদশ অধ্যায়: জীবের প্রজনন · ১১.৬",
        pageNumber: 251,
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "১ নম্বর: Human Immunodeficiency Virus সঠিকভাবে লিখলে।",
      },
      kha: {
        mark: 2,
        criteria: "১ নম্বর: সিনড্রোম মানে একগুচ্ছ লক্ষণ, তা বললে। ১ নম্বর: HIV প্রতিরোধক্ষমতা কমানোয় নানা রোগের লক্ষণ একসঙ্গে দেখা দেয়, তা বোঝালে।",
      },
      ga: {
        mark: 3,
        criteria: "১ নম্বর: মায়ের স্বাস্থ্যঝুঁকি লিখলে। ১ নম্বর: ভ্রূণ বা শিশুর ঝুঁকি লিখলে। ১ নম্বর: শিক্ষা ও সামাজিক ক্ষতি লিখলে।",
      },
      gha: {
        mark: 4,
        criteria: "১ নম্বর: রোগটি এইডস ও কারণ HIV শনাক্ত করলে। ১ নম্বর: ব্যক্তিগত করণীয় লিখলে। ১ নম্বর: সামাজিক বা প্রাতিষ্ঠানিক করণীয় লিখলে। ১ নম্বর: প্রতিকার না থাকার যুক্তিসহ সিদ্ধান্ত দিলে।",
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
