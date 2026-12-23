import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter14QuestionsBatch3: QuestionData[] = [
  // =========================================================================
  // Topic 14.1: জীবপ্রযুক্তির ধারণা ও ইতিহাস (top_ssc_biology_ch14_1)
  // =========================================================================
  {
    id: "q_bio_14_61",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "ওয়াটসন ও ক্রিক কত সালে DNA-এর ডাবল হেলিক্স (Double Helix) মডেল দেন?",
    options: [
      { id: "opt_bio_14_61_a", text: "১৮৬৩ সালে", isCorrect: false },
      { id: "opt_bio_14_61_b", text: "১৯১৯ সালে", isCorrect: false },
      { id: "opt_bio_14_61_c", text: "১৯৫৩ সালে", isCorrect: true },
      { id: "opt_bio_14_61_d", text: "১৯৬৯ সালে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১৯৫৩ সালে।",
      coreConcept: "১৯৫৩ সালে জেমস ওয়াটসন এবং ফ্রান্সিস ক্রিক DNA-এর দ্বি-সূত্রক সর্পিল গঠন আবিষ্কার করে আণবিক জীববিজ্ঞানের ভিত্তি স্থাপন করেন।",
      distractorAnalysis: {
        opt_bio_14_61_a: "১৮৬৩ সালে মেন্ডেল সূত্র আবিষ্কার করেন।",
        opt_bio_14_61_b: "১৯১৯ সালে কার্ল এরেকি বায়োটেকনোলজি শব্দ দেন।",
        opt_bio_14_61_d: "১৯৬৯ সালে লোয়ি-সিকেভিজ আধুনিক কোষের সংজ্ঞা দেন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 307
      },
      proTipShortcut: "Watson & Crick DNA Helix = ১৯৫৩ সাল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_62",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "জীবপ্রযুক্তি (Biotechnology) শব্দটির 'Technology' অংশের অর্থ কী?",
    options: [
      { id: "opt_bio_14_62_a", text: "জীব সম্পর্কিত জ্ঞান", isCorrect: false },
      { id: "opt_bio_14_62_b", text: "প্রযুক্তি বা প্রায়োগিক কৌশল", isCorrect: true },
      { id: "opt_bio_14_62_c", text: "কোষের রাসায়নিক গঠন", isCorrect: false },
      { id: "opt_bio_14_62_d", text: "বংশগতির নিয়মাবলি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রযুক্তি বা প্রায়োগিক কৌশল।",
      coreConcept: "Biology অর্থ জীব সম্পর্কিত জ্ঞান, আর Technology অর্থ প্রযুক্তি। দুটি মিলে Biotechnology বা জীবপ্রযুক্তি।",
      distractorAnalysis: {
        opt_bio_14_62_a: "এটি Biology অংশের অর্থ।",
        opt_bio_14_62_c: "শব্দটির কোনো অংশের অর্থ এটি নয়; এটি জীবরসায়নের আলোচ্য বিষয়।",
        opt_bio_14_62_d: "এটি বংশগতিবিদ্যার আলোচ্য বিষয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 307
      },
      proTipShortcut: "Bio = জীব; Technology = ব্যবহারিক প্রযুক্তি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_63",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "আধুনিক জীবপ্রযুক্তিতে কৃষির উন্নয়নে প্রধানত কোন দুটি পদ্ধতি ব্যবহৃত হচ্ছে?",
    options: [
      { id: "opt_bio_14_63_a", text: "টিস্যু কালচার ও জিন প্রকৌশল", isCorrect: true },
      { id: "opt_bio_14_63_b", text: "গাঁজন ও চোলাইকরণ", isCorrect: false },
      { id: "opt_bio_14_63_c", text: "শাখা কলম ও জোড় কলম", isCorrect: false },
      { id: "opt_bio_14_63_d", text: "ব্যাপন ও অভিস্রবণ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: টিস্যু কালচার ও জিন প্রকৌশল।",
      coreConcept: "আধুনিক জীবপ্রযুক্তির দুটি মূল স্তম্ভ হলো উদ্ভিদ টিস্যু কালচার (Tissue culture) এবং জিন প্রকৌশল (Genetic engineering)।",
      distractorAnalysis: {
        opt_bio_14_63_b: "এগুলো প্রায় ৮,০০০ বছর আগের প্রাচীন প্রযুক্তি।",
        opt_bio_14_63_c: "কলম অঙ্গজ বংশবৃদ্ধির প্রচলিত পদ্ধতি।",
        opt_bio_14_63_d: "ব্যাপন ও অভিস্রবণ ভৌত প্রক্রিয়া, প্রযুক্তি নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 307
      },
      proTipShortcut: "আধুনিক জীবপ্রযুক্তির জোড়া স্তম্ভ = টিস্যু কালচার + জিন প্রকৌশল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_64",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "“পাটের জীবনরহস্য উন্মোচন” বলতে কী বোঝায়?",
    options: [
      { id: "opt_bio_14_64_a", text: "পাটের DNA-এর ক্ষার অনুক্রম নির্ণয়", isCorrect: true },
      { id: "opt_bio_14_64_b", text: "টিস্যু কালচারে পাটের চারা উৎপাদন", isCorrect: false },
      { id: "opt_bio_14_64_c", text: "পাটে বিটি জিন স্থানান্তর করা", isCorrect: false },
      { id: "opt_bio_14_64_d", text: "পাটের নতুন প্রজাতি সৃষ্টি করা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পাটের DNA-এর ক্ষার অনুক্রম নির্ণয়।",
      coreConcept: "কোনো জীবের জিনোমের ক্ষারগুলোর ক্রম জানাকে জীবনরহস্য উন্মোচন বলে। এই তথ্য দিয়ে কাঙ্ক্ষিত জিন চিনে উন্নত জাত তৈরির পথ খোলে।",
      distractorAnalysis: {
        opt_bio_14_64_b: "চারা উৎপাদন করতে জিনোমের পুরো তথ্য জানা লাগে না।",
        opt_bio_14_64_c: "এটি জিন প্রকৌশলের কাজ; জীবনরহস্য জানা এর আগের ধাপ।",
        opt_bio_14_64_d: "জিনোম পড়া মানে তথ্য জানা; নতুন প্রজাতি তৈরি নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · অধ্যায় সূচক",
        pageNumber: 305
      },
      proTipShortcut: "জীবনরহস্য = জিনোমের “অক্ষর” পড়া।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.2: টিস্যু কালচার প্রযুক্তি ও ধাপসমূহ (top_ssc_biology_ch14_2)
  // =========================================================================
  {
    id: "q_bio_14_65",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "রোগমুক্ত চারা পেতে এক্সপ্ল্যান্ট হিসেবে উদ্ভিদের কোন অংশ সবচেয়ে উপযোগী?",
    options: [
      { id: "opt_bio_14_65_a", text: "পুরোনো কাণ্ডের বাকল", isCorrect: false },
      { id: "opt_bio_14_65_b", text: "শীর্ষমুকুলের মেরিস্টেম", isCorrect: true },
      { id: "opt_bio_14_65_c", text: "ঝরে পড়া শুকনো পাতা", isCorrect: false },
      { id: "opt_bio_14_65_d", text: "পরিণত কাষ্ঠল জাইলেম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শীর্ষমুকুলের মেরিস্টেম।",
      coreConcept: "মেরিস্টেমের কোষ দ্রুত বিভাজিত হয় এবং এতে সাধারণত ভাইরাস থাকে না, তাই রোগমুক্ত চারা পাওয়ার সম্ভাবনা বেশি।",
      distractorAnalysis: {
        opt_bio_14_65_a: "বাকলের বাইরের কোষগুলো মৃত; এগুলো বিভাজিত হয়ে ক্যালাস গড়তে পারে না।",
        opt_bio_14_65_c: "শুকনো পাতার কোষ মৃত, তাই কালচারে বাড়ে না।",
        opt_bio_14_65_d: "জাইলেমের ভেসেল ও ট্রাকিড মৃত কোষ; এদের বিভাজন ক্ষমতা নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 310
      },
      proTipShortcut: "আদর্শ এক্সপ্ল্যান্ট = শীর্ষ বা পার্শ্বমুকুলের মেরিস্টেম।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_66",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "টিস্যু কালচার মাধ্যমে মূল ও বিটপের সৃষ্টি নিয়ন্ত্রণ করে প্রধানত কোন দুটি ফাইটোহরমোন?",
    options: [
      { id: "opt_bio_14_66_a", text: "অক্সিন ও সাইটোকাইনিন", isCorrect: true },
      { id: "opt_bio_14_66_b", text: "ইথিলিন ও অ্যাবসিসিক এসিড", isCorrect: false },
      { id: "opt_bio_14_66_c", text: "ইনসুলিন ও গ্লুকাগন", isCorrect: false },
      { id: "opt_bio_14_66_d", text: "ফ্লোরিজেন ও ভার্নালিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অক্সিন ও সাইটোকাইনিন।",
      coreConcept: "মাধ্যমে ফাইটোহরমোন মেশানো হয়। অক্সিন মূল এবং সাইটোকাইনিন কোষ বিভাজন ও বিটপ সৃষ্টিতে সাহায্য করে।",
      distractorAnalysis: {
        opt_bio_14_66_b: "ইথিলিন ফল পাকায় এবং অ্যাবসিসিক এসিড বৃদ্ধি কমায়।",
        opt_bio_14_66_c: "এগুলো প্রাণীর হরমোন; রক্তের গ্লুকোজ নিয়ন্ত্রণ করে।",
        opt_bio_14_66_d: "এগুলো ফুল ফোটার সাথে সম্পর্কিত।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 308
      },
      proTipShortcut: "টিস্যু কালচার ফাইটোহরমোন = অক্সিন + সাইটোকাইনিন।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_67",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "টিস্যু কালচার মিডিয়ামে শক্তির প্রধান উৎস হিসেবে নিচের কোন কার্বোহাইড্রেটটি যোগ করা হয়?",
    options: [
      { id: "opt_bio_14_67_a", text: "সুক্রোজ", isCorrect: true },
      { id: "opt_bio_14_67_b", text: "সেলুলোজ", isCorrect: false },
      { id: "opt_bio_14_67_c", text: "কাইটিন", isCorrect: false },
      { id: "opt_bio_14_67_d", text: "গ্লাইকোজেন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সুক্রোজ।",
      coreConcept: "কাচপাত্রের ছোট টিস্যু নিজে যথেষ্ট খাদ্য তৈরি করতে পারে না, তাই মাধ্যমে শক্তির উৎস হিসেবে সুক্রোজ দেওয়া হয়।",
      distractorAnalysis: {
        opt_bio_14_67_b: "সেলুলোজ জটিল অদ্রবণীয় পলিস্যাকারাইড যা কোষ সহজে শোষণ করতে পারে না।",
        opt_bio_14_67_c: "কাইটিন ছত্রাক কোষপ্রাচীর ও পোকামাকড়ের খোলসে থাকে।",
        opt_bio_14_67_d: "গ্লাইকোজেন প্রাণীদেহের সঞ্চিত খাদ্য।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 308
      },
      proTipShortcut: "টিস্যু কালচার মিডিয়ামের শর্করা = সুক্রোজ (Sucrose)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_68",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "পাত্রের মাটিতে লাগানোর আগে টিস্যু কালচারের চারার মূল থেকে কোন উপাদানটি ধুয়ে ফেলতে হয়?",
    options: [
      { id: "opt_bio_14_68_a", text: "অ্যাগার", isCorrect: true },
      { id: "opt_bio_14_68_b", text: "ক্লোরোফিল", isCorrect: false },
      { id: "opt_bio_14_68_c", text: "কিউটিকল", isCorrect: false },
      { id: "opt_bio_14_68_d", text: "ক্যালাস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যাগার।",
      coreConcept: "মূলযুক্ত চারা সাবধানে পানিতে ধুয়ে অ্যাগারমুক্ত করা হয়, তারপর ছোট পাত্রের মাটিতে লাগানো হয়।",
      distractorAnalysis: {
        opt_bio_14_68_b: "ক্লোরোফিল পাতার কোষের ভিতরে থাকে, মূলে লেগে থাকে না।",
        opt_bio_14_68_c: "কিউটিকল পাতার নিজস্ব মোমের আবরণ; ধুয়ে ফেলা হয় না।",
        opt_bio_14_68_d: "মূলযুক্ত চারা হওয়ার আগেই ক্যালাসের ধাপ পেরিয়ে যায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 309
      },
      proTipShortcut: "টবে লাগানোর আগে শিকড় ধোয়া = অ্যাগারমুক্তকরণ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 7 (Topic 14.1 / 14.2)
  {
    id: "q_bio_14_69",
    topicId: "top_ssc_biology_ch14_2",
    type: "CQ_CREATIVE",
    stem: "গবেষণাগারে শিক্ষক শিক্ষার্থীদের দুটি পাত্র দেখালেন:\nপাত্র M: অর্ধকঠিন পুষ্টি মাধ্যমে রাখা একটি অবয়বহীন নরম টিস্যুপুঞ্জ।\nপাত্র N: মূল উৎপাদক মাধ্যমে গজিয়ে ওঠা পাতা ও মূলযুক্ত পূর্ণাঙ্গ চারা।\nশিক্ষক বললেন, “M হলো এক্সপ্ল্যান্টের কোষ বিভাজনের ফল, আর M থেকেই ধাপে ধাপে N পাওয়া গেছে।”",
    options: null,
    explanation: {
      directAnswer: "গ) M (ক্যালাস) ভাগ করে হরমোনযুক্ত মাধ্যমে বিটপ এবং মূল উৎপাদক মাধ্যমে মূল গজিয়ে N (অণুচারা) পাওয়া যায়। ঘ) কাচপাত্রের চারা বাইরের পরিবেশে অভ্যস্ত নয়, তাই মাঠে লাগানোর আগে খাপ খাওয়ানো অপরিহার্য।",
      coreConcept: "ক্যালাস থেকে বিটপ, বিটপে মূল, তারপর মাটিতে খাপ খাওয়ানো—এভাবেই অণুচারা মাঠের গাছ হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 308
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "অবয়বহীন টিস্যুমণ্ড ও কোষ বিভাজন উল্লেখ করলে ১।" },
      kha: { mark: 2, criteria: "মাধ্যম অর্ধকঠিন করার কথা ১, এক্সপ্ল্যান্ট স্থির থেকে পুষ্টি নেওয়ার কথা ১।" },
      ga: { mark: 3, criteria: "M ও N শনাক্তকরণ ১, ক্যালাস থেকে বিটপ তৈরি ১, মূল উৎপাদক মাধ্যমে মূল গজানো ১।" },
      gha: { mark: 4, criteria: "কাচপাত্র ও মাঠের পরিবেশের পার্থক্য ১, অ্যাগার ধোয়ার কারণ ১, ধীরে অভ্যস্ত করার ফল ১, অপরিহার্যতার সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.3: কৃষি ও অর্থনীতিতে টিস্যু কালচার (top_ssc_biology_ch14_3)
  // =========================================================================
  {
    id: "q_bio_14_70",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "যেসব উদ্ভিদের ভ্রূণে শস্যকলা (Endosperm) থাকে না, সেসবের চারা পাওয়ার উপায় কোনটি?",
    options: [
      { id: "opt_bio_14_70_a", text: "ভ্রূণ কালচার", isCorrect: true },
      { id: "opt_bio_14_70_b", text: "বীজ সরাসরি মাটিতে বপন", isCorrect: false },
      { id: "opt_bio_14_70_c", text: "প্লাজমিড ব্যবহার", isCorrect: false },
      { id: "opt_bio_14_70_d", text: "ট্রান্সফরমেশন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ভ্রূণ কালচার।",
      coreConcept: "শস্যকলা ভ্রূণের খাদ্য জোগায়। তা না থাকলে ভ্রূণকে কৃত্রিম পুষ্টি মাধ্যমে কালচার করে চারা পাওয়া যায়।",
      distractorAnalysis: {
        opt_bio_14_70_b: "শস্যকলা না থাকায় ভ্রূণ খাদ্য পায় না, তাই স্বাভাবিকভাবে বাড়তে পারে না।",
        opt_bio_14_70_c: "প্লাজমিড জিন বহনে লাগে; ভ্রূণকে পুষ্টি দেয় না।",
        opt_bio_14_70_d: "এতে গ্রাহক কোষে রিকম্বিনেন্ট DNA ঢোকানো হয়; ভ্রূণের খাদ্যের সমস্যা মেটে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 310
      },
      proTipShortcut: "শস্যকলা নেই → পুষ্টি মাধ্যম সেই খাবার দেয়।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_71",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "আলুর মাইক্রোটিউবার (Microtuber) কী?",
    options: [
      { id: "opt_bio_14_71_a", text: "টিস্যু কালচারে তৈরি ক্ষুদ্র আলুকন্দ", isCorrect: true },
      { id: "opt_bio_14_71_b", text: "জিন বদলে তৈরি বিশেষ বড় আলু", isCorrect: false },
      { id: "opt_bio_14_71_c", text: "আলুগাছের ভাইরাস আক্রান্ত মূল", isCorrect: false },
      { id: "opt_bio_14_71_d", text: "আলুর অবয়বহীন টিস্যুমণ্ড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: টিস্যু কালচারে তৈরি ক্ষুদ্র আলুকন্দ।",
      coreConcept: "বাংলাদেশে টিস্যু কালচারে আলুর রোগমুক্ত চারা ও মাইক্রোটিউবার উৎপাদন করা হয়েছে; এগুলো ক্ষুদ্র আলুকন্দ, যা বীজ আলু হিসেবে কাজে লাগে।",
      distractorAnalysis: {
        opt_bio_14_71_b: "মাইক্রো মানে ক্ষুদ্র; আর টিস্যু কালচারে জিন বদলানো হয় না।",
        opt_bio_14_71_c: "মাইক্রোটিউবার রোগাক্রান্ত অংশ নয়; রোগমুক্ত বীজ আলু পেতেই এটি তৈরি হয়।",
        opt_bio_14_71_d: "অবয়বহীন টিস্যুমণ্ড হলো ক্যালাস।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 311
      },
      proTipShortcut: "মাইক্রো (ক্ষুদ্র) + টিউবার (কন্দ)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_72",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "জোজোবা (Jojoba) প্রাকৃতিকভাবে কোথায় জন্মায়?",
    options: [
      { id: "opt_bio_14_72_a", text: "অ্যারিজোনা ও ক্যালিফোর্নিয়ার মরুভূমিতে", isCorrect: true },
      { id: "opt_bio_14_72_b", text: "মালয়েশিয়ার তেল পাম বাগানে", isCorrect: false },
      { id: "opt_bio_14_72_c", text: "থাইল্যান্ডের আর্দ্র বনাঞ্চলে", isCorrect: false },
      { id: "opt_bio_14_72_d", text: "সুন্দরবনের ম্যানগ্রোভ বনে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যারিজোনা ও ক্যালিফোর্নিয়ার মরুভূমিতে।",
      coreConcept: "জোজোবা অ্যারিজোনা ও ক্যালিফোর্নিয়ার মরুভূমির উদ্ভিদ। টিস্যু কালচারের সাহায্যে একে ভারতের জলবায়ুতেও জন্মানোর উপযোগী করা হয়েছে।",
      distractorAnalysis: {
        opt_bio_14_72_b: "মালয়েশিয়া তেল পামের টিস্যু কালচারের জন্য পরিচিত।",
        opt_bio_14_72_c: "থাইল্যান্ড অর্কিড উৎপাদনের উদাহরণ; জোজোবা শুষ্ক মরু অঞ্চলের উদ্ভিদ।",
        opt_bio_14_72_d: "ম্যানগ্রোভ লবণাক্ত ও ভেজা মাটির বন, মরুভূমি নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 311
      },
      proTipShortcut: "জোজোবা = মরুভূমি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 8 (Topic 14.3 / 14.4)
  {
    id: "q_bio_14_73",
    topicId: "top_ssc_biology_ch14_3",
    type: "CQ_CREATIVE",
    stem: "উড়োজাহাজ ও রকেটের ইঞ্জিনে পিচ্ছিলকারক হিসেবে আগে স্পার্ম তিমির তেল ব্যবহার করা হতো। এ জন্য তিমি নিধন করায় প্রাণীটি বিপন্ন হয়ে পড়ে। বিজ্ঞানীরা ক্যালিফোর্নিয়ার মরুভূমির একটি উদ্ভিদ “Z” চিহ্নিত করলেন, যার তেল একই কাজে ব্যবহার করা যায়। প্রাকৃতিক উপায়ে এর বংশবৃদ্ধি ধীর হওয়ায় তারা টিস্যু কালচারে অল্প সময়ে অনেক চারা তৈরি করলেন এবং উদ্ভিদটিকে ভারতের জলবায়ুতেও জন্মানোর উপযোগী করে তুললেন।",
    options: null,
    explanation: {
      directAnswer: "গ) জোজোবার এক্সপ্ল্যান্ট জীবাণুমুক্ত মাধ্যমে কালচার করে অণুচারা, পরে মূল উৎপাদন ও মাটিতে খাপ খাওয়ানো হয়। ঘ) বিকল্প তেল সহজলভ্য করে প্রযুক্তিটি তিমি সংরক্ষণ ও শিল্প দুটিরই সহায়ক, তবে আইনও দরকার।",
      coreConcept: "টিস্যু কালচার জোজোবার মতো মূল্যবান উদ্ভিদের দ্রুত বংশবৃদ্ধি ও নতুন এলাকায় চাষ সম্ভব করেছে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 311
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "জোজোবা (Jojoba) লিখলে ১।" },
      kha: { mark: 2, criteria: "প্রাকৃতিক বংশবৃদ্ধির সীমাবদ্ধতা ১, টিস্যু কালচারে দ্রুত অনেক চারা পাওয়ার কথা ১।" },
      ga: { mark: 3, criteria: "এক্সপ্ল্যান্ট ও মাধ্যম ১, জীবাণুমুক্ত কালচার ও অণুচারা ১, মূল উৎপাদন ও খাপ খাওয়ানো ১।" },
      gha: { mark: 4, criteria: "তিমি নিধনের কারণ ১, বিকল্প তেলের ভূমিকা ১, টিস্যু কালচারের অবদান ১, সীমাবদ্ধতাসহ সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন ২০২৬",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.4: জিন প্রকৌশল ও GMO (top_ssc_biology_ch14_4)
  // =========================================================================
  {
    id: "q_bio_14_74",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "জিন প্রকৌশলের আরেক নাম কোনটি?",
    options: [
      { id: "opt_bio_14_74_a", text: "রিকম্বিনেন্ট DNA প্রযুক্তি", isCorrect: true },
      { id: "opt_bio_14_74_b", text: "মেরিস্টেম কালচার প্রযুক্তি", isCorrect: false },
      { id: "opt_bio_14_74_c", text: "প্রচলিত উদ্ভিদ প্রজনন", isCorrect: false },
      { id: "opt_bio_14_74_d", text: "কোষ সাসপেনশন কালচার", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রিকম্বিনেন্ট DNA প্রযুক্তি।",
      coreConcept: "জিন প্রকৌশল মূলত রিকম্বিনেন্ট DNA তৈরি ও জিন স্থানান্তরের ওপর নির্ভরশীল হওয়ায় একে রিকম্বিনেন্ট DNA প্রযুক্তিও বলা হয়।",
      distractorAnalysis: {
        opt_bio_14_74_b: "এটি টিস্যু কালচারের একটি পদ্ধতি; এতে DNA কেটে জোড়া হয় না।",
        opt_bio_14_74_c: "প্রজননে দুই উদ্ভিদের মিলনে জিন মেশে; নির্দিষ্ট জিন কেটে বসানো হয় না।",
        opt_bio_14_74_d: "এতে তরল মাধ্যমে আলাদা কোষ জন্মানো হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩",
        pageNumber: 311
      },
      proTipShortcut: "জিন প্রকৌশল = রিকম্বিনেন্ট DNA প্রযুক্তি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_75",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "প্রচলিত উদ্ভিদ প্রজননের একটি সীমাবদ্ধতা কোনটি?",
    options: [
      { id: "opt_bio_14_75_a", text: "কাঙ্ক্ষিত জিনের সাথে অনাকাঙ্ক্ষিত জিনও আসে", isCorrect: true },
      { id: "opt_bio_14_75_b", text: "দূরের প্রজাতির জিনও সহজেই চলে আসে", isCorrect: false },
      { id: "opt_bio_14_75_c", text: "কঠোর জীবনিরাপত্তা নীতিমালা মানতে হয়", isCorrect: false },
      { id: "opt_bio_14_75_d", text: "রেস্ট্রিকশন এনজাইম খুব বেশি লাগে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কাঙ্ক্ষিত জিনের সাথে অনাকাঙ্ক্ষিত জিনও আসে।",
      coreConcept: "সনাতন সংকরায়ণে বংশ পরম্পরায় অপ্রয়োজনীয় ক্ষতিকর জিন যুক্ত হয়ে যায় যা দূর করা কষ্টসাধ্য ও দীর্ঘ সময়সাপেক্ষ।",
      distractorAnalysis: {
        opt_bio_14_75_b: "উল্টো: প্রচলিত প্রজনন একই বা কাছাকাছি প্রজাতির মধ্যে সীমাবদ্ধ।",
        opt_bio_14_75_c: "জীবনিরাপত্তার কঠোর নিয়ম জিন প্রকৌশলের ক্ষেত্রে প্রযোজ্য।",
        opt_bio_14_75_d: "প্রচলিত প্রজননে এই এনজাইম ব্যবহারই করা হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩ ও ১৪.৩.২",
        pageNumber: 315
      },
      proTipShortcut: "প্রচলিত প্রজননের দুর্বলতা = অনাকাঙ্ক্ষিত জিন + দীর্ঘ সময়।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_76",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "একজন বিজ্ঞানী তেজস্ক্রিয় গামা রশ্মি প্রয়োগ করে ধানের নিজস্ব জিনে মিউটেশন ঘটিয়ে একটি খাটো জাত তৈরি করলেন। জীবপ্রযুক্তির পরিভাষায় এই ধানটি কী?",
    options: [
      { id: "opt_bio_14_76_a", text: "GMO, কিন্তু ট্রান্সজেনিক নয়", isCorrect: true },
      { id: "opt_bio_14_76_b", text: "ট্রান্সজেনিক, কিন্তু GMO নয়", isCorrect: false },
      { id: "opt_bio_14_76_c", text: "GMO বা ট্রান্সজেনিক কোনোটিই নয়", isCorrect: false },
      { id: "opt_bio_14_76_d", text: "একই সাথে GMO ও ট্রান্সজেনিক", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: GMO, কিন্তু ট্রান্সজেনিক নয়।",
      coreConcept: "জিনের কৃত্রিম পরিবর্তনে GMO হয়, তবে বাইরে থেকে কোনো ভিন্ন প্রজাতির নতুন জিন না ঢোকানোয় এটি ট্রান্সজেনিক নয়।",
      distractorAnalysis: {
        opt_bio_14_76_b: "ট্রান্সজেনিক সব জীবই GMO; তাই এমন হওয়া সম্ভব নয়।",
        opt_bio_14_76_c: "জিনে মিউটেশন ঘটানো হয়েছে, তাই এটি অবশ্যই GMO।",
        opt_bio_14_76_d: "বাইরের কোনো জিন ঢোকেনি, তাই ট্রান্সজেনিক বলা যাবে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩",
        pageNumber: 312
      },
      proTipShortcut: "নিজের জিনে বদল = GMO; বাইরের জিন = ট্রান্সজেনিক।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.5: রিকম্বিনেন্ট DNA তৈরির ধারাবাহিক ধাপ (top_ssc_biology_ch14_5)
  // =========================================================================
  {
    id: "q_bio_14_77",
    topicId: "top_ssc_biology_ch14_5",
    type: "MCQ",
    stem: "প্লাজমিড ও দাতা DNA-কে একই রেস্ট্রিকশন এনজাইম দিয়ে কাটা হয় কেন?",
    options: [
      { id: "opt_bio_14_77_a", text: "দুটির কাটা প্রান্ত যাতে পরস্পরের পরিপূরক হয়", isCorrect: true },
      { id: "opt_bio_14_77_b", text: "ব্যাকটেরিয়ার কোষপ্রাচীর যাতে শক্ত হয়", isCorrect: false },
      { id: "opt_bio_14_77_c", text: "লাইগেজ এনজাইম যাতে নিষ্ক্রিয় থাকে", isCorrect: false },
      { id: "opt_bio_14_77_d", text: "প্লাজমিড যাতে ক্রোমোজোমে মিশে যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দুটির কাটা প্রান্ত যাতে পরস্পরের পরিপূরক হয়।",
      coreConcept: "একই এনজাইম একই অনুক্রমে কাটে, তাই দুই DNA-তেই একই ধরনের গাঁথন প্রান্ত হয়। প্রান্তগুলো পরিপূরক হওয়ায় লাইগেজ সহজে জুড়তে পারে।",
      distractorAnalysis: {
        opt_bio_14_77_b: "এনজাইমটি DNA-এর উপর কাজ করে, কোষপ্রাচীরের উপর নয়।",
        opt_bio_14_77_c: "লাইগেজকে বরং পরের ধাপে প্রান্ত দুটি জুড়তে হয়।",
        opt_bio_14_77_d: "প্লাজমিড ক্রোমোজোমের বাইরে থেকেই কাঙ্ক্ষিত জিন বহন করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১ (চিত্র ১৪.০২)",
        pageNumber: 313
      },
      proTipShortcut: "একই কাঁচি → মিলে যাওয়া দাঁত → সহজ জোড়া।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_78",
    topicId: "top_ssc_biology_ch14_5",
    type: "MCQ",
    stem: "রিকম্বিনেন্ট DNA গ্রহণ করে নতুন বৈশিষ্ট্য প্রকাশ করা গ্রাহক কোষ বা জীবকে কী বলে?",
    options: [
      { id: "opt_bio_14_78_a", text: "ট্রান্সজেনিক", isCorrect: true },
      { id: "opt_bio_14_78_b", text: "টোটিপোটেন্ট", isCorrect: false },
      { id: "opt_bio_14_78_c", text: "এক্সপ্ল্যান্ট", isCorrect: false },
      { id: "opt_bio_14_78_d", text: "অণুচারা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ট্রান্সজেনিক।",
      coreConcept: "ট্রান্সফরমেশনের মাধ্যমে রিকম্বিনেন্ট DNA গ্রাহক কোষে ঢুকলে সেই কোষ বাইরের জিন বহন করে, তাই তাকে ট্রান্সজেনিক বলে।",
      distractorAnalysis: {
        opt_bio_14_78_b: "টোটিপোটেন্ট মানে একটি কোষ থেকে পূর্ণ জীব গড়ার ক্ষমতা।",
        opt_bio_14_78_c: "এক্সপ্ল্যান্ট কালচারের জন্য কেটে নেওয়া উদ্ভিদাংশ।",
        opt_bio_14_78_d: "অণুচারা টিস্যু কালচারে পাওয়া ক্ষুদ্র চারা; তাতে বাইরের জিন থাকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 313
      },
      proTipShortcut: "ট্রান্সফরমেশনের ফল = ট্রান্সজেনিক।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_79",
    topicId: "top_ssc_biology_ch14_5",
    type: "MCQ",
    stem: "একটি রিকম্বিনেন্ট প্লাজমিডে কোন দুটি অংশ থাকে?",
    options: [
      { id: "opt_bio_14_79_a", text: "প্লাজমিড DNA ও কাঙ্ক্ষিত জিন", isCorrect: true },
      { id: "opt_bio_14_79_b", text: "প্লাজমিড DNA ও রেস্ট্রিকশন এনজাইম", isCorrect: false },
      { id: "opt_bio_14_79_c", text: "কাঙ্ক্ষিত জিন ও অ্যাগার", isCorrect: false },
      { id: "opt_bio_14_79_d", text: "ব্যাকটেরিয়ার ক্রোমোজোম ও রাইবোজোম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্লাজমিড DNA ও কাঙ্ক্ষিত জিন।",
      coreConcept: "কাটা প্লাজমিডের সাথে দাতার কাঙ্ক্ষিত জিনটি DNA লাইগেজ দিয়ে যুক্ত করলেই যৌথভাবে তৈরি হয় রিকম্বিনেন্ট প্লাজমিড।",
      distractorAnalysis: {
        opt_bio_14_79_b: "এনজাইম DNA কাটে, কিন্তু রিকম্বিনেন্ট DNA-এর অংশ হয়ে থাকে না।",
        opt_bio_14_79_c: "অ্যাগার টিস্যু কালচার মাধ্যমের উপাদান।",
        opt_bio_14_79_d: "প্লাজমিড ক্রোমোজোম থেকে আলাদা; রাইবোজোম DNA নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 313
      },
      proTipShortcut: "রিকম্বিনেন্ট প্লাজমিড = প্লাজমিড ভেক্টর + কাঙ্ক্ষিত জিন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 9 (Topic 14.5 / 14.6)
  {
    id: "q_bio_14_80",
    topicId: "top_ssc_biology_ch14_5",
    type: "CQ_CREATIVE",
    stem: "শিক্ষক বোর্ডে রিকম্বিনেন্ট DNA প্রযুক্তির রেখাচিত্র এঁকে বললেন, “দাতা কোষের DNA এবং E. coli ব্যাকটেরিয়ার বৃত্তাকার প্লাজমিডকে এনজাইম-১ দিয়ে কেটে পরিপূরক প্রান্ত সৃষ্টি করা হয়। এরপর এনজাইম-২ দিয়ে জোড়া লাগিয়ে পাওয়া নতুন অণুটিকে গ্রাহক কোষে প্রবেশ করানো হয়। এতে তৈরি হয় কাঙ্ক্ষিত প্রোটিন উৎপাদনকারী ট্রান্সজেনিক ব্যাকটেরিয়া।”",
    options: null,
    explanation: {
      directAnswer: "গ) এনজাইম-১ রেস্ট্রিকশন এনজাইম (কেটে গাঁথন প্রান্ত তৈরি করে), এনজাইম-২ DNA লাইগেজ (জোড়া লাগায়)। ঘ) বিশুদ্ধকরণ ও জীবনিরাপত্তা নিশ্চিত করলে পদ্ধতিটি জীবনরক্ষাকারী ওষুধ উৎপাদনের অন্যতম সেরা উপায়।",
      coreConcept: "রেস্ট্রিকশন এনজাইম ও লাইগেজের কাজে রিকম্বিনেন্ট প্লাজমিড হয়; ট্রান্সফরমেশনের পর ব্যাকটেরিয়া কাঙ্ক্ষিত প্রোটিন তৈরি করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 314
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "গ্রাহক কোষে রিকম্বিনেন্ট DNA প্রবেশের কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "আকারে ছোট, জিন বসানো যায়, নিজে বিভাজিত হয়—এর যেকোনো দুটি বৈশিষ্ট্য ব্যাখ্যা করলে ২।" },
      ga: { mark: 3, criteria: "দুটি এনজাইম শনাক্তকরণ ১, প্রতিটির কাজ ১, সঠিক চিত্র বা চিত্রের ধারা ১।" },
      gha: { mark: 4, criteria: "অন্তত দুটি ওষুধের উদাহরণ ১, দ্রুত ও বেশি উৎপাদনের যুক্তি ১, সীমাবদ্ধতা ১, মূল্যায়ন ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.6: কৃষি, চিকিৎসা ও পরিবেশ সুরক্ষায় প্রয়োগ (top_ssc_biology_ch14_6)
  // =========================================================================
  {
    id: "q_bio_14_81",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "বিটি ফসল প্রধানত কোন দুই বর্গের ক্ষতিকর পোকা প্রতিরোধ করতে পারে?",
    options: [
      { id: "opt_bio_14_81_a", text: "Lepidoptera ও Coleoptera", isCorrect: true },
      { id: "opt_bio_14_81_b", text: "Diptera ও Hymenoptera", isCorrect: false },
      { id: "opt_bio_14_81_c", text: "Orthoptera ও Odonata", isCorrect: false },
      { id: "opt_bio_14_81_d", text: "Hemiptera ও Isoptera", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: Lepidoptera ও Coleoptera।",
      coreConcept: "বিটি ফসল লেপিডোপটেরা (মথ) ও কলিওপটেরা (গুবরে পোকা) বর্গের ক্ষতিকর পোকা প্রতিরোধ করে; সব ধরনের পোকা নয়।",
      distractorAnalysis: {
        opt_bio_14_81_b: "এ দুটি মশা-মাছি এবং মৌমাছি-পিঁপড়ার বর্গ।",
        opt_bio_14_81_c: "এ দুটি ঘাসফড়িং ও গঙ্গাফড়িংয়ের বর্গ।",
        opt_bio_14_81_d: "এ দুটি ছারপোকা-জাবপোকা ও উইপোকার সাথে সম্পর্কিত।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 315
      },
      proTipShortcut: "বিটি: মথ আর গুবরে।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_82",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "পাঠ্যবই অনুযায়ী আলুর লেট ব্লাইট (Late blight) কোন জীবের আক্রমণে হয়?",
    options: [
      { id: "opt_bio_14_82_a", text: "ছত্রাক", isCorrect: true },
      { id: "opt_bio_14_82_b", text: "ভাইরাস", isCorrect: false },
      { id: "opt_bio_14_82_c", text: "ব্যাকটেরিয়া", isCorrect: false },
      { id: "opt_bio_14_82_d", text: "কৃমি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ছত্রাক।",
      coreConcept: "লেট ব্লাইট ছত্রাকঘটিত রোগ হিসেবে পরিচিত; এটি প্রতিরোধী আলুর জাত উদ্ভাবনের গবেষণা চলছে।",
      distractorAnalysis: {
        opt_bio_14_82_b: "আলুর মোজাইক রোগ ভাইরাসে হয়, লেট ব্লাইট ছত্রাকে।",
        opt_bio_14_82_c: "ব্যাকটেরিয়াল উইল্ট ব্যাকটেরিয়া ঘটিত রোগ।",
        opt_bio_14_82_d: "কৃমি বা নেমাটোড মূলের গিট তৈরি করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 316
      },
      proTipShortcut: "আলুর লেট ব্লাইট = ছত্রাকঘটিত মারাত্মক রোগ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_83",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "টমেটো মোজাইক ভাইরাস (ToMV) ও টোবাকো মোজাইক ভাইরাস (TMV) প্রতিরোধী উদ্ভিদ তৈরিতে কোন জিন স্থানান্তর করা হয়?",
    options: [
      { id: "opt_bio_14_83_a", text: "ভাইরাসের কোট প্রোটিন জিন", isCorrect: true },
      { id: "opt_bio_14_83_b", text: "Bacillus-এর বিটি জিন", isCorrect: false },
      { id: "opt_bio_14_83_c", text: "গরুর Protein C জিন", isCorrect: false },
      { id: "opt_bio_14_83_d", text: "স্যামনের হরমোন জিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ভাইরাসের কোট প্রোটিন জিন।",
      coreConcept: "ভাইরাসের বহিরাবরণী বা কোট প্রোটিনের জিন স্থানান্তর করে উদ্ভিদে ভাইরাস প্রতিরোধী ক্ষমতা সঞ্চার করা হয়।",
      distractorAnalysis: {
        opt_bio_14_83_b: "বিটি জিন পোকা প্রতিরোধ করে, ভাইরাস নয়।",
        opt_bio_14_83_c: "Protein C জিন গরুর দুধের আমিষ বাড়ানোর গবেষণায় লাগে।",
        opt_bio_14_83_d: "এই জিন মাছের আকার বাড়াতে ব্যবহৃত হয়েছে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 315
      },
      proTipShortcut: "ToMV ও TMV প্রতিরোধ = ভাইরাল Coat Protein জিন।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_84",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "রক্তস্বল্পতা কমানোর লক্ষ্যে জিন প্রকৌশলে ধানে কোন খনিজ যুক্ত করার চেষ্টা চলছে?",
    options: [
      { id: "opt_bio_14_84_a", text: "লৌহ", isCorrect: true },
      { id: "opt_bio_14_84_b", text: "সোডিয়াম", isCorrect: false },
      { id: "opt_bio_14_84_c", text: "ক্যালসিয়াম", isCorrect: false },
      { id: "opt_bio_14_84_d", text: "আয়োডিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: লৌহ।",
      coreConcept: "রক্তস্বল্পতা দূর করতে ধানে লৌহ বা আয়রন যোগ করার জিন প্রকৌশল প্রচেষ্টা অব্যাহত রয়েছে।",
      distractorAnalysis: {
        opt_bio_14_84_b: "সোডিয়ামের অভাবে রক্তস্বল্পতা হয় না; বেশি সোডিয়াম রক্তচাপ বাড়ায়।",
        opt_bio_14_84_c: "ক্যালসিয়াম হাড় ও দাঁত গঠনে লাগে।",
        opt_bio_14_84_d: "আয়োডিন গলগণ্ড প্রতিরোধ করে, রক্তস্বল্পতা নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 316
      },
      proTipShortcut: "ধানে রক্তস্বল্পতা রোধে সংযোজিত খনিজ = আয়রন (Iron)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 10 (Topic 14.6)
  {
    id: "q_bio_14_85",
    topicId: "top_ssc_biology_ch14_6",
    type: "CQ_CREATIVE",
    stem: "একটি বিজ্ঞান সম্মেলনে দুটি গবেষণাপত্র উপস্থাপিত হলো:\nগবেষণাপত্র ১: পেট্রোলিয়াম শোধনাগারের হাইড্রোকার্বনযুক্ত বর্জ্য জিন প্রকৌশলে তৈরি ব্যাকটেরিয়া দিয়ে দূষণমুক্ত করা।\nগবেষণাপত্র ২: ভেড়ার মাংস ও পশম বাড়াতে মানব বৃদ্ধি হরমোনের জিন এবং ব্যাকটেরিয়ার দুটি জিন (CysE ও CysM) ভেড়ায় স্থানান্তর।",
    options: null,
    explanation: {
      directAnswer: "গ) Pseudomonas-এর বিশেষ জাত এনজাইম দিয়ে হাইড্রোকার্বন ভেঙে বর্জ্য কম ক্ষতিকর করে। ঘ) প্রাণীর জিন পরিবর্তন উপকারী হতে পারে, কিন্তু প্রাণীর কষ্ট ও মানুষের নিরাপত্তা উপেক্ষা করে গ্রহণযোগ্য নয়।",
      coreConcept: "জিন প্রকৌশল পরিবেশের দূষণ কমাতে এবং প্রাণীর উৎপাদন বাড়াতে কাজে লাগে; নিরাপত্তা ও প্রাণীর কল্যাণও দেখতে হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 317
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "Pseudomonas উল্লেখ করলে ১।" },
      kha: { mark: 2, criteria: "পশমের পরিমাণ ও মান বাড়ানোর উদ্দেশ্য ১, জিন দুটির উৎস বা কাজ ১।" },
      ga: { mark: 3, criteria: "হাইড্রোকার্বনের ক্ষতি ১, এনজাইমে ভাঙার প্রক্রিয়া ১, দূষণ কমার ফল ১।" },
      gha: { mark: 4, criteria: "উৎপাদন বাড়ানোর প্রয়োজনীয়তা ১, নৈতিক দিক ১, জীবনিরাপত্তার দিক ১, ভারসাম্যপূর্ণ সিদ্ধান্ত ১।" }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 11 (Topic 14.2 / 14.6)
  {
    id: "q_bio_14_86",
    topicId: "top_ssc_biology_ch14_2",
    type: "CQ_CREATIVE",
    stem: "কৃষি সম্প্রসারণ কর্মকর্তা জনাব আরিফ কৃষকদের দুটি জীবপ্রযুক্তির কথা বললেন:\nপদ্ধতি ক: কাচপাত্রে জীবাণুমুক্ত পুষ্টি মাধ্যমে ক্যালাস ও অণুচারা তৈরি করে রোগমুক্ত কলা ও আলুর চারা উৎপাদন।\nপদ্ধতি খ: এমন বেগুনগাছ তৈরি, যাতে মাটির একটি ব্যাকটেরিয়ার জিন থাকায় নির্দিষ্ট ক্ষতিকর পোকা দমনে কীটনাশক কম লাগে।",
    options: null,
    explanation: {
      directAnswer: "গ) মাতৃ উদ্ভিদ নির্বাচন, মাধ্যম তৈরি, জীবাণুমুক্ত কালচার, মূল উৎপাদন ও মাঠে স্থানান্তর—এই ধাপে রোগমুক্ত চারা হয়। ঘ) রোগ ও পোকা দুই সমস্যারই সমাধান করে বলে দুটি পদ্ধতি একসাথে বেশি কার্যকর।",
      coreConcept: "টিস্যু কালচার রোগমুক্ত চারা দেয়, আর জিন প্রকৌশল পোকা প্রতিরোধী ফসল দেয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 308
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "টিস্যু কালচারের জন্য পৃথক করা উদ্ভিদাংশ লিখলে ১।" },
      kha: { mark: 2, criteria: "নির্দিষ্ট পোকার উপর প্রোটিনের কাজের কথা ১, মানুষের দেহে হজম হওয়া বা নিরাপত্তা পরীক্ষার কথা ১।" },
      ga: { mark: 3, criteria: "এক্সপ্ল্যান্ট ও মাধ্যম ১, জীবাণুমুক্তকরণ, ক্যালাস ও অণুচারা ১, মূল উৎপাদন ও মাঠে স্থানান্তর ১।" },
      gha: { mark: 4, criteria: "পদ্ধতি ক-এর অবদান ১, পদ্ধতি খ-এর অবদান ১, সীমাবদ্ধতা ১, মিলিত মূল্যায়ন ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন ২০২৬",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 12 (Comprehensive Board Review CQ)
  {
    id: "q_bio_14_87",
    topicId: "top_ssc_biology_ch14_6",
    type: "CQ_CREATIVE",
    stem: "একজন ডায়াবেটিস রোগী চিকিৎসকের কাছে জানতে চাইলেন, “যে ইনসুলিন দেওয়া হয় তা কোথা থেকে আসে?” চিকিৎসক বললেন, “আগে গরু ও শূকরের অগ্ন্যাশয় থেকে ইনসুলিন সংগ্রহ করা হতো, যাতে কারও কারও অ্যালার্জি হতো। এখন মানুষের ইনসুলিন তৈরির জিন E. coli ব্যাকটেরিয়া ও ইস্ট কোষে প্রবেশ করিয়ে মানুষের ইনসুলিনই তৈরি করা হয়।”",
    options: null,
    explanation: {
      directAnswer: "গ) একই রেস্ট্রিকশন এনজাইমে কেটে, লাইগেজে জুড়ে রিকম্বিনেন্ট প্লাজমিড করা হয় এবং তা E. coli-তে ঢোকানো হয়। ঘ) ইন্টারফেরন, মানব বৃদ্ধি হরমোন ও GM-CSF-এর মতো ওষুধ তৈরি করে জিন প্রকৌশল চিকিৎসায় গুরুত্বপূর্ণ ভূমিকা রাখছে।",
      coreConcept: "মানুষের ইনসুলিনের জিন E. coli বা ইস্টে স্থানান্তর করে বাণিজ্যিকভাবে ইনসুলিন উৎপাদন করা হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 317
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "১৯১৯ সাল লিখলে ১।" },
      kha: { mark: 2, criteria: "প্রাণী ও মানুষের ইনসুলিনের গঠনের পার্থক্য ১, অ্যালার্জির ঝুঁকি কমার কথা ১।" },
      ga: { mark: 3, criteria: "জিন ও প্লাজমিড পৃথকীকরণ ও কর্তন ১, লাইগেজে জোড়া ও ট্রান্সফরমেশন ১, সঠিক চিত্র বা চিত্রের ধারা ১।" },
      gha: { mark: 4, criteria: "অন্তত দুটি ওষুধ ও রোগ ১, উৎপাদনের সুবিধা ১, সীমাবদ্ধতা ১, মূল্যায়ন ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Final 3 MCQs
  {
    id: "q_bio_14_88",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "মানুষের ইনসুলিনের জিন কোন দুটি অণুজীবে স্থানান্তর করে বাণিজ্যিকভাবে ইনসুলিন উৎপাদন করা হয়?",
    options: [
      { id: "opt_bio_14_88_a", text: "E. coli ও ইস্ট", isCorrect: true },
      { id: "opt_bio_14_88_b", text: "Pseudomonas ও Penicillium", isCorrect: false },
      { id: "opt_bio_14_88_c", text: "Rhizobium ও ইস্ট", isCorrect: false },
      { id: "opt_bio_14_88_d", text: "E. coli ও Bacillus", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: E. coli ও ইস্ট।",
      coreConcept: "মানবদেহের ইনসুলিন তৈরির জিন ব্যবহার করে জেনেটিকভাবে পরিবর্তিত E. coli ব্যাকটেরিয়া এবং ইস্ট থেকে বাণিজ্যিকভাবে খাঁটি ইনসুলিন তৈরি হচ্ছে।",
      distractorAnalysis: {
        opt_bio_14_88_b: "প্রথমটি তেল নষ্ট করে, দ্বিতীয়টি থেকে পেনিসিলিন পাওয়া যায়।",
        opt_bio_14_88_c: "ইস্ট ঠিক আছে, কিন্তু Rhizobium নাইট্রোজেন সংবন্ধন করে; ইনসুলিনের জন্য ব্যবহৃত হয় না।",
        opt_bio_14_88_d: "E. coli ঠিক আছে, কিন্তু Bacillus thuringiensis বিটি জিনের উৎস।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 317
      },
      proTipShortcut: "রিকম্বিনেন্ট ইনসুলিন কারখানা = E. coli ব্যাকটেরিয়া ও ইস্ট।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_89",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "স্যামন মাছের বৃদ্ধি হরমোনের জিন স্থানান্তর করে নিচের কোন মাছগুলোর আকার বাড়ানো হয়েছে?",
    options: [
      { id: "opt_bio_14_89_a", text: "মাগুর, লইট্টা ও তেলাপিয়া", isCorrect: true },
      { id: "opt_bio_14_89_b", text: "রুই, কাতলা ও মৃগেল", isCorrect: false },
      { id: "opt_bio_14_89_c", text: "শোল, বোয়াল ও ভেটকি", isCorrect: false },
      { id: "opt_bio_14_89_d", text: "ইলিশ, রূপচাঁদা ও চিংড়ি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মাগুর, লইট্টা ও তেলাপিয়া।",
      coreConcept: "মাগুর, কমন কার্প, লইট্টা ও তেলাপিয়ায় স্যামনের বৃদ্ধি হরমোনের জিন স্থানান্তর করায় এদের আকার প্রায় ৬০ ভাগ বেড়েছে।",
      distractorAnalysis: {
        opt_bio_14_89_b: "এই তিনটি দেশি বড় মাছের কথা বইয়ের তালিকায় নেই।",
        opt_bio_14_89_c: "এগুলো পুকুরের তৃতীয় স্তরের খাদকের উদাহরণ (ত্রয়োদশ অধ্যায়)।",
        opt_bio_14_89_d: "এগুলো বইয়ের তালিকায় নেই; চিংড়ি তো মাছই নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 316
      },
      proTipShortcut: "তালিকা: মাগুর, কমন কার্প, লইট্টা, তেলাপিয়া।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_90",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "প্রচলিত প্রজননে বাধ্যতামূলক নয়, কিন্তু জিন প্রকৌশলে তৈরি উদ্ভিদে করতে হয়—এমন পরীক্ষা কোনটি?",
    options: [
      { id: "opt_bio_14_90_a", text: "বিষাক্ততা (Toxicity) পরীক্ষা", isCorrect: true },
      { id: "opt_bio_14_90_b", text: "অঙ্কুরোদ্গমের হার পরীক্ষা", isCorrect: false },
      { id: "opt_bio_14_90_c", text: "ফলনের পরিমাণ পরীক্ষা", isCorrect: false },
      { id: "opt_bio_14_90_d", text: "গাছের উচ্চতা পরীক্ষা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বিষাক্ততা (Toxicity) পরীক্ষা।",
      coreConcept: "জিন প্রকৌশলে তৈরি উদ্ভিদে বিষাক্ততা আছে কি না পরীক্ষা করা এবং জীবনিরাপত্তার নিয়ম মানা আবশ্যক।",
      distractorAnalysis: {
        opt_bio_14_90_b: "বীজের মান জানতে সব ধরনের জাতেই এটি করা হয়।",
        opt_bio_14_90_c: "নতুন যেকোনো জাতের ফলন মাপা হয়; এটি জিন প্রকৌশলের বিশেষ শর্ত নয়।",
        opt_bio_14_90_d: "উচ্চতা জাতের একটি বৈশিষ্ট্যমাত্র; নিরাপত্তার শর্ত নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩ ও ১৪.৩.২",
        pageNumber: 315
      },
      proTipShortcut: "GMO → আগে বিষাক্ততা পরীক্ষা, পরে মাঠে।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
