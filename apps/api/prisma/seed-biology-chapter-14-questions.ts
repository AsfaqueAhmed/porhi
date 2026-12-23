import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter14QuestionsBatch1: QuestionData[] = [
  // =========================================================================
  // Topic 14.1: জীবপ্রযুক্তির ধারণা, ইতিহাস ও পরিধি (top_ssc_biology_ch14_1)
  // =========================================================================
  {
    id: "q_bio_14_01",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "সর্বপ্রথম কত সালে এবং কোন বিজ্ঞানী 'Biotechnology' (বায়োটেকনোলজি) শব্দটি প্রবর্তন করেন?",
    options: [
      { id: "opt_bio_14_01_a", text: "১৮৬৩ সালে, গ্রেগর জোহান মেন্ডেল", isCorrect: false },
      { id: "opt_bio_14_01_b", text: "১৯১৯ সালে, কার্ল এরেকি", isCorrect: true },
      { id: "opt_bio_14_01_c", text: "১৯৫৩ সালে, জেমস ওয়াটসন", isCorrect: false },
      { id: "opt_bio_14_01_d", text: "১৯৬৪ সালে, জর্জ মোরেল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১৯১৯ সালে, কার্ল এরেকি।",
      coreConcept: "হাঙ্গেরীয় প্রকৌশলী কার্ল এরেকি (Karl Ereky) ১৯১৯ সালে Biology ও Technology শব্দ দুটি মিলিয়ে প্রথম Biotechnology শব্দটি প্রবর্তন করেন।",
      distractorAnalysis: {
        opt_bio_14_01_a: "১৮৬৩ সালে মেন্ডেল বংশগতির মৌলিক সূত্র আবিষ্কার করেন।",
        opt_bio_14_01_c: "১৯৫৩ সালে ওয়াটসন ও ক্রিক DNA ডাবল হেলিক্স আবিষ্কার করেন।",
        opt_bio_14_01_d: "১৯৬৪ সালে জর্জ মোরেল অর্কিডের মেরিস্টেম কালচার করেন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 307
      },
      proTipShortcut: "মেন্ডেল ১৮৬৩ → এরেকি ১৯১৯ → ওয়াটসন-ক্রিক ১৯৫৩।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_02",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "মানুষ আজ থেকে প্রায় কত বছর আগে গাঁজন (Fermentation) ও চোলাইকরণ প্রযুক্তি রপ্ত করেছিল?",
    options: [
      { id: "opt_bio_14_02_a", text: "প্রায় ১,০০০ বছর আগে", isCorrect: false },
      { id: "opt_bio_14_02_b", text: "প্রায় ৪,০০০ বছর আগে", isCorrect: false },
      { id: "opt_bio_14_02_c", text: "প্রায় ৮,০০০ বছর আগে", isCorrect: true },
      { id: "opt_bio_14_02_d", text: "প্রায় ২০,০০০ বছর আগে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রায় ৮,০০০ বছর আগে।",
      coreConcept: "সনাতন জীবপ্রযুক্তির সূচনা হিসেবে মানুষ প্রায় ৮০০০ বছর আগেই গাঁজন ও চোলাইকরণের প্রযুক্তি আয়ত্ত করেছিল।",
      distractorAnalysis: {
        opt_bio_14_02_a: "গাঁজনের ব্যবহার এর অনেক আগে থেকেই চলে আসছে।",
        opt_bio_14_02_b: "সংখ্যাটি প্রকৃত সময়ের অর্ধেক; গাঁজন তারও আগে শুরু হয়।",
        opt_bio_14_02_d: "বইয়ে এত পুরোনো সময়ের উল্লেখ নেই; বই অনুযায়ী সময়টি প্রায় ৮,০০০ বছর।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 307
      },
      proTipShortcut: "গাঁজন ও চোলাইকরণ = প্রায় ৮,০০০ বছর আগের জীবপ্রযুক্তি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_03",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "জীবপ্রযুক্তি (Biotechnology) জীববিজ্ঞানের কোন শাখার অন্তর্গত?",
    options: [
      { id: "opt_bio_14_03_a", text: "মৌলিক বা ভৌত শাখা", isCorrect: false },
      { id: "opt_bio_14_03_b", text: "ফলিত (Applied) শাখা", isCorrect: true },
      { id: "opt_bio_14_03_c", text: "শারীরস্থান শাখা", isCorrect: false },
      { id: "opt_bio_14_03_d", text: "হিস্টোলজি শাখা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফলিত (Applied) শাখা।",
      coreConcept: "জীববিজ্ঞান সম্পর্কিত মৌলিক জ্ঞানকে মানুষের বাস্তব সমস্যা সমাধানে প্রায়োগিক ব্যবহারের কৌশলই ফলিত বিজ্ঞান বা জীবপ্রযুক্তি।",
      distractorAnalysis: {
        opt_bio_14_03_a: "ভৌত বা মৌলিক শাখায় কেবল প্রাকৃতিক নিয়ম ও তত্ত্ব আলোচনা করা হয়।",
        opt_bio_14_03_c: "শারীরস্থান জীবের অভ্যন্তরীণ অঙ্গের গঠন পর্যালোচনা করে।",
        opt_bio_14_03_d: "হিস্টোলজি হলো টিস্যুর আণুবীক্ষণিক গঠন পাঠ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 305
      },
      proTipShortcut: "জীববিজ্ঞান + প্রযুক্তি = ফলিত জীববিজ্ঞান (Applied Biology)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_04",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "চিকিৎসায় ন্যানোটেকনোলজি (Nanotechnology) ব্যবহারের একটি বড় সুবিধা কোনটি?",
    options: [
      { id: "opt_bio_14_04_a", text: "সুস্থ কোষ ধ্বংস করে রোগ সারানো", isCorrect: false },
      { id: "opt_bio_14_04_b", text: "ওষুধ সরাসরি আক্রান্ত কোষে পৌঁছানো", isCorrect: true },
      { id: "opt_bio_14_04_c", text: "কালচার মাধ্যমকে জীবাণুমুক্ত করা", isCorrect: false },
      { id: "opt_bio_14_04_d", text: "ব্যাকটেরিয়ার প্লাজমিড নষ্ট করা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ওষুধ সরাসরি আক্রান্ত কোষে পৌঁছানো।",
      coreConcept: "ন্যানোটেকনোলজি দিয়ে ওষুধ নির্দিষ্ট আক্রান্ত কোষে পৌঁছে দেওয়া যায়, ফলে অন্য কোষের উপর প্রভাব কম পড়ে।",
      distractorAnalysis: {
        opt_bio_14_04_a: "উদ্দেশ্য ঠিক উল্টো: সুস্থ কোষকে বাঁচিয়ে কেবল আক্রান্ত কোষে ওষুধ দেওয়া।",
        opt_bio_14_04_c: "এ কাজটি অটোক্লেভ যন্ত্র দিয়ে করা হয়।",
        opt_bio_14_04_d: "প্লাজমিড জিন প্রকৌশলে বাহক হিসেবে লাগে; ন্যানোটেকনোলজির লক্ষ্য এটি নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 307
      },
      proTipShortcut: "ন্যানোটেকনোলজি = নির্দিষ্ট কোষে ওষুধ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.2: উদ্ভিদ টিস্যু কালচার প্রযুক্তি ও ধাপসমূহ (top_ssc_biology_ch14_2)
  // =========================================================================
  {
    id: "q_bio_14_05",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "উদ্ভিদ কোষের কোন অনন্য বৈশিষ্ট্যের ওপর ভিত্তি করে টিস্যু কালচার প্রযুক্তি প্রতিষ্ঠিত?",
    options: [
      { id: "opt_bio_14_05_a", text: "টোটিপোটেন্সি (Totipotency)", isCorrect: true },
      { id: "opt_bio_14_05_b", text: "প্লাজমোলাইসিস (Plasmolysis)", isCorrect: false },
      { id: "opt_bio_14_05_c", text: "অ্যামাইটোসিস (Amitosis)", isCorrect: false },
      { id: "opt_bio_14_05_d", text: "ইমবাইবিশন (Imbibition)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: টোটিপোটেন্সি (Totipotency)।",
      coreConcept: "উদ্ভিদের টোটিপোটেন্ট কোষ থেকে উপযুক্ত পুষ্টি ও পরিবেশে একটি পূর্ণাঙ্গ উদ্ভিদ জন্মাতে পারে; টিস্যু কালচার এই ক্ষমতার উপর দাঁড়িয়ে আছে।",
      distractorAnalysis: {
        opt_bio_14_05_b: "প্লাজমোলাইসিস হলো বহিঃঅভিস্রবণের ফলে প্রোটোপ্লাজম সংকুচিত হওয়া।",
        opt_bio_14_05_c: "অ্যামাইটোসিস হলো ব্যাকটেরিয়ার প্রত্যক্ষ কোষ বিভাজন।",
        opt_bio_14_05_d: "ইমবাইবিশন হলো কলয়েড জাতীয় শুষ্ক পদার্থ কর্তৃক তরল শোষণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২",
        pageNumber: 307
      },
      proTipShortcut: "Toti (সমগ্র) + potent (সক্ষম) = পুরো উদ্ভিদ গড়তে সক্ষম।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_06",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "টিস্যু কালচারের উদ্দেশ্যে মাতৃ উদ্ভিদ থেকে বিচ্ছিন্ন করা যেকোনো নির্বাচিত অংশকে কী বলে?",
    options: [
      { id: "opt_bio_14_06_a", text: "ক্যালাস", isCorrect: false },
      { id: "opt_bio_14_06_b", text: "এক্সপ্ল্যান্ট", isCorrect: true },
      { id: "opt_bio_14_06_c", text: "প্লাজমিড", isCorrect: false },
      { id: "opt_bio_14_06_d", text: "অণুচারা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এক্সপ্ল্যান্ট।",
      coreConcept: "টিস্যু কালচারের উদ্দেশ্যে উদ্ভিদের যে কোনো সজীব অংশ (যেমন শীর্ষমুকুল, পাতা, পর্ব ইত্যাদি) পৃথক করে মিডিয়ামে স্থাপন করা হয় তাকে এক্সপ্ল্যান্ট বলে।",
      distractorAnalysis: {
        opt_bio_14_06_a: "ক্যালাস হলো পুষ্টি মাধ্যমে এক্সপ্ল্যান্টের বিভাজনে সৃষ্ট অসংগঠিত টিস্যুমণ্ড।",
        opt_bio_14_06_c: "প্লাজমিড ব্যাকটেরিয়ার অতিরিক্ত বৃত্তাকার DNA।",
        opt_bio_14_06_d: "অণুচারা হলো ক্যালাস থেকে উৎপন্ন ক্ষুদ্র চারাগাছ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২",
        pageNumber: 308
      },
      proTipShortcut: "গাছ থেকে কেটে নেওয়া অংশ = এক্সপ্ল্যান্ট।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_07",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "অটোক্লেভ (Autoclave) যন্ত্রে কালচার মিডিয়াম নির্বীজন বা জীবাণুমুক্ত করার সঠিক শর্ত কোনটি?",
    options: [
      { id: "opt_bio_14_07_a", text: "১০০° সে., ১০ lb চাপ, ১০ মিনিট", isCorrect: false },
      { id: "opt_bio_14_07_b", text: "১২১° সে., ১৫ lb চাপ, ২০ মিনিট", isCorrect: true },
      { id: "opt_bio_14_07_c", text: "১৩৫° সে., ২৫ lb চাপ, ৪৫ মিনিট", isCorrect: false },
      { id: "opt_bio_14_07_d", text: "২৫° সে., ১৫ lb চাপ, ৬০ মিনিট", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১২১° সে., ১৫ lb চাপ, ২০ মিনিট।",
      coreConcept: "অটোক্লেভে ১২১° সেলসিয়াস তাপমাত্রায় এবং ১৫ পাউন্ড/বর্গইঞ্চি চাপে ২০ মিনিট রাখলে সব ধরনের ব্যাকটেরিয়া ও ছত্রাকের স্পোর ধ্বংস হয়ে মাধ্যমটি জীবাণুমুক্ত হয়।",
      distractorAnalysis: {
        opt_bio_14_07_a: "১০০° সেলসিয়াসে ব্যাকটেরিয়ার রেণু বা স্পোর নষ্ট হয় না।",
        opt_bio_14_07_c: "১৩৫° সে. অতিরিক্ত তাপ, এতে পুষ্টি মাধ্যমের ভিটামিন ও হরমোন নষ্ট হয়ে যায়।",
        opt_bio_14_07_d: "২৫° সে. হলো কক্ষ তাপমাত্রা, এতে জীবাণুমুক্তকরণ সম্ভব নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 308
      },
      proTipShortcut: "অটোক্লেভ ট্রায়াড মনে রাখো: ১২১°C · ১৫ lb · ২০ মিনিট।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_08",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "টিস্যু কালচারের পুষ্টি মাধ্যমে বারবার কোষ বিভাজনের ফলে সৃষ্ট অবয়বহীন অসংগঠিত টিস্যুপুঞ্জকে কী বলা হয়?",
    options: [
      { id: "opt_bio_14_08_a", text: "ক্যালাস (Callus)", isCorrect: true },
      { id: "opt_bio_14_08_b", text: "বিটপ (Shoot)", isCorrect: false },
      { id: "opt_bio_14_08_c", text: "মাইক্রোটিউবার", isCorrect: false },
      { id: "opt_bio_14_08_d", text: "মূলরোম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্যালাস (Callus)।",
      coreConcept: "পুষ্টি মাধ্যমে স্থাপিত এক্সপ্ল্যান্টের কোষ বারবার মাইটোসিস প্রক্রিয়ায় বিভাজিত হয়ে যে অবয়বহীন টিস্যুমণ্ড তৈরি করে তাকে ক্যালাস বলে।",
      distractorAnalysis: {
        opt_bio_14_08_b: "বিটপ হলো কাণ্ড ও পাতার সুগঠিত অংশ।",
        opt_bio_14_08_c: "মাইক্রোটিউবার হলো ল্যাবে উৎপাদিত ক্ষুদ্রাকৃতির আলুগুটি।",
        opt_bio_14_08_d: "মূলরোম উদ্ভিদের মূলের এককোষী রোম।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 308
      },
      proTipShortcut: "Callus = Undifferentiated mass of tissue (অবয়বহীন টিস্যুপুঞ্জ)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.3: কৃষি ও অর্থনীতিতে টিস্যু কালচারের গুরুত্ব (top_ssc_biology_ch14_3)
  // =========================================================================
  {
    id: "q_bio_14_09",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "১৯৫২ সালে বিজ্ঞানী মার্টিন কোন পদ্ধতিতে রোগমুক্ত ডালিয়া ও আলু গাছ উৎপাদন করেন?",
    options: [
      { id: "opt_bio_14_09_a", text: "জিন ক্লোনিং", isCorrect: false },
      { id: "opt_bio_14_09_b", text: "মেরিস্টেম কালচার", isCorrect: true },
      { id: "opt_bio_14_09_c", text: "সংকরায়ণ", isCorrect: false },
      { id: "opt_bio_14_09_d", text: "ট্রান্সফরমেশন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মেরিস্টেম কালচার।",
      coreConcept: "মেরিস্টেম অঞ্চলে সাধারণত ভাইরাস থাকে না। তাই এই অংশ কালচার করে মার্টিন ১৯৫২ সালে রোগমুক্ত ডালিয়া ও আলু গাছ পান।",
      distractorAnalysis: {
        opt_bio_14_09_a: "জিন ক্লোনিংয়ে কাঙ্ক্ষিত জিনের প্রতিলিপি বাড়ে; এতে রোগমুক্ত চারা পাওয়া যায় না।",
        opt_bio_14_09_c: "সংকরায়ণে দুই জাতের বৈশিষ্ট্য মেলে, কিন্তু গাছের ভাইরাস দূর হয় না।",
        opt_bio_14_09_d: "ট্রান্সফরমেশনে গ্রাহক কোষে রিকম্বিনেন্ট DNA প্রবেশ করানো হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 310
      },
      proTipShortcut: "মার্টিন (১৯৫২) = মেরিস্টেম কালচার = রোগমুক্ত ডালিয়া ও আলু।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 1 (Topic 14.1 / 14.2)
  {
    id: "q_bio_14_10",
    topicId: "top_ssc_biology_ch14_2",
    type: "CQ_CREATIVE",
    stem: "কৃষি গবেষণা ইনস্টিটিউটের বিজ্ঞানী ড. মাহফুজ উন্নত জাতের একটি আলুগাছ থেকে শীর্ষমুকুলের ক্ষুদ্র অংশ কেটে নিলেন। এরপর তিনি খনিজ পুষ্টি, ভিটামিন, ফাইটোহরমোন, সুক্রোজ ও অ্যাগার মিশিয়ে মাধ্যম প্রস্তুত করলেন এবং একটি বিশেষ যন্ত্রে নির্দিষ্ট তাপমাত্রা ও চাপে তা জীবাণুমুক্ত করলেন। নিয়ন্ত্রিত কক্ষে রাখার কয়েক সপ্তাহ পর মাধ্যমে অবয়বহীন টিস্যুমণ্ড সৃষ্টি হলো এবং পরে সেখান থেকে অসংখ্য সতেজ চারা পাওয়া গেল।",
    options: null,
    explanation: {
      directAnswer: "গ) পুষ্টি উপাদান ও অ্যাগার মিশিয়ে অটোক্লেভে ১২১° সেলসিয়াস, ১৫ lb/sq. inch চাপে ২০ মিনিট রেখে মাধ্যম জীবাণুমুক্ত করা হয়েছে। ঘ) রোগমুক্ত মানসম্মত বীজ আলু জোগাতে প্রযুক্তিটি প্রচলিত পদ্ধতির চেয়ে কার্যকর, তবে খরচ ও মাঠের পরিচর্যা বিবেচ্য।",
      coreConcept: "টোটিপোটেন্ট কোষ থাকায় ক্ষুদ্র এক্সপ্ল্যান্ট থেকে পুষ্টি মাধ্যমে ক্যালাস ও পরে অণুচারা পাওয়া যায়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 308
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "টিস্যু কালচারের জন্য পৃথক করা উদ্ভিদাংশ—এ কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "মেরিস্টেমে সাধারণত ভাইরাস না থাকার কথা ১, দ্রুত কোষ বিভাজনের কথা ১।" },
      ga: { mark: 3, criteria: "মাধ্যমের উপাদান ও অ্যাগারের কাজ ১, অটোক্লেভের নাম ও তিনটি শর্ত ১, জীবাণুমুক্ত করার কারণ ১।" },
      gha: { mark: 4, criteria: "প্রচলিত বীজের সমস্যা ১, রোগমুক্ত ও দ্রুত চারার সুবিধা ১, সীমাবদ্ধতা ১, স্পষ্ট সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল টেস্ট ২০২৬",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Continuing Topic 14.3 MCQs
  {
    id: "q_bio_14_11",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "১৯৬৪ সালে জর্জ মোরেল কোন উদ্ভিদের একটিমাত্র মেরিস্টেম থেকে বছরে প্রায় ৪০ হাজার চারা পাওয়া সম্ভব বলে দেখান?",
    options: [
      { id: "opt_bio_14_11_a", text: "চন্দ্রমল্লিকা", isCorrect: false },
      { id: "opt_bio_14_11_b", text: "সিম্বিডিয়াম অর্কিড", isCorrect: true },
      { id: "opt_bio_14_11_c", text: "জোজোবা", isCorrect: false },
      { id: "opt_bio_14_11_d", text: "তেল পাম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সিম্বিডিয়াম অর্কিড।",
      coreConcept: "জর্জ মোরেল (১৯৬৪) অর্কিডের সিম্বিডিয়াম প্রজাতিতে মেরিস্টেম কালচার করে বিপুল সংখ্যক চারা উৎপাদনের সাফল্য দেখান।",
      distractorAnalysis: {
        opt_bio_14_11_a: "চন্দ্রমল্লিকার একটি অঙ্গজ টুকরা থেকে বছরে প্রায় ৮৮ কোটি চারা পাওয়া যায়।",
        opt_bio_14_11_c: "জোজোবা তেলের জন্য পরিচিত; মোরেলের কাজ এটি নিয়ে ছিল না।",
        opt_bio_14_11_d: "তেল পামের টিস্যু কালচার মালয়েশিয়ার উদাহরণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 310
      },
      proTipShortcut: "জর্জ মোরেল (১৯৬৪) = অর্কিড (Cymbidium) = ৪০,০০০ চারা।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_12",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "উড়োজাহাজ ও রকেটের ইঞ্জিনে পিচ্ছিলকারক হিসেবে ব্যবহৃত স্পার্ম তিমির তেলের বিকল্প কোন উদ্ভিদের তেল?",
    options: [
      { id: "opt_bio_14_12_a", text: "তেল পামের তেল", isCorrect: false },
      { id: "opt_bio_14_12_b", text: "জোজোবার তেল", isCorrect: true },
      { id: "opt_bio_14_12_c", text: "সয়াবিনের তেল", isCorrect: false },
      { id: "opt_bio_14_12_d", text: "সরিষার তেল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জোজোবার তেল।",
      coreConcept: "মরু অঞ্চলের জোজোবা উদ্ভিদের তেল শুক্রাণু তিমির তেলের মতোই চরম তাপমাত্রা ও চাপ সহ্য করতে পারে, যা টিস্যু কালচারের মাধ্যমে দ্রুত বংশবৃদ্ধি করা হচ্ছে।",
      distractorAnalysis: {
        opt_bio_14_12_a: "তেল পামের চারা টিস্যু কালচারে হয়, তবে এর তেল মূলত খাদ্যে লাগে।",
        opt_bio_14_12_c: "সয়াবিন বইয়ে আগাছানাশক সহনশীল ফসলের উদাহরণ, তিমির তেলের বিকল্প নয়।",
        opt_bio_14_12_d: "সরিষার টিস্যু কালচার দেশে হয়েছে, কিন্তু এর তেল ভোজ্যতেল।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 310
      },
      proTipShortcut: "তিমির তেলের বিকল্প = জোজোবা।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.4: জিন প্রকৌশল, রিকম্বিনেন্ট DNA ও GMO (top_ssc_biology_ch14_4)
  // =========================================================================
  {
    id: "q_bio_14_13",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "নতুন বৈশিষ্ট্য সৃষ্টির জন্য কোনো জীবের DNA-এর কাঙ্ক্ষিত অংশ পৃথক করে অন্য জীবে স্থানান্তরের কৌশলকে কী বলে?",
    options: [
      { id: "opt_bio_14_13_a", text: "টিস্যু কালচার", isCorrect: false },
      { id: "opt_bio_14_13_b", text: "জিন প্রকৌশল", isCorrect: true },
      { id: "opt_bio_14_13_c", text: "অ্যামাইটোসিস", isCorrect: false },
      { id: "opt_bio_14_13_d", text: "প্লাজমোলাইসিস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জিন প্রকৌশল।",
      coreConcept: "কাঙ্ক্ষিত নতুন বৈশিষ্ট্য সৃষ্টির উদ্দেশ্যে কোনো জীবের DNA অণুর কাঙ্ক্ষিত খণ্ড অন্য জীবে স্থানান্তরকে জিন প্রকৌশল বা রিকম্বিনেন্ট DNA প্রযুক্তি বলে।",
      distractorAnalysis: {
        opt_bio_14_13_a: "টিস্যু কালচারে জিন খণ্ড স্থানান্তর করা হয় না, সম্পূর্ণ কোষ কালচার করা হয়।",
        opt_bio_14_13_c: "অ্যামাইটোসিস একধরনের সরল কোষ বিভাজন; এতে জিন স্থানান্তর হয় না।",
        opt_bio_14_13_d: "প্লাজমোলাইসিসে কোষ পানি হারায় এবং প্রোটোপ্লাজম সংকুচিত হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩",
        pageNumber: 311
      },
      proTipShortcut: "নির্দিষ্ট জিন পৃথক + ভিন্ন জীবে স্থানান্তর = জিন প্রকৌশল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_14",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "কোন জীবটিকে সুনির্দিষ্টভাবে 'ট্রান্সজেনিক জীব' (Transgenic organism) বলা যাবে?",
    options: [
      { id: "opt_bio_14_14_a", text: "নিজের জিনে মিউটেশন ঘটানো একটি গমগাছ", isCorrect: false },
      { id: "opt_bio_14_14_b", text: "অন্য প্রজাতি বা প্রকরণের জিন বহনকারী জীব", isCorrect: true },
      { id: "opt_bio_14_14_c", text: "শাখা কলম থেকে জন্মানো একটি আমগাছ", isCorrect: false },
      { id: "opt_bio_14_14_d", text: "টিস্যু কালচারে পাওয়া একটি অর্কিড চারা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অন্য প্রজাতি বা প্রকরণের জিন বহনকারী জীব।",
      coreConcept: "জিনোমে অন্য কোনো প্রজাতি বা প্রকরণ থেকে বহিরাগত নতুন জিন ঢুকিয়ে দেওয়া হলেই কেবল তাকে ট্রান্সজেনিক জীব বলা হয়।",
      distractorAnalysis: {
        opt_bio_14_14_a: "নিজের জিন বদলেছে, তাই এটি GMO; বাইরের জিন আসেনি বলে ট্রান্সজেনিক নয়।",
        opt_bio_14_14_c: "কলম হলো অঙ্গজ বংশবৃদ্ধি; এতে জিনের পরিবর্তন করা হয় না।",
        opt_bio_14_14_d: "টিস্যু কালচারের চারা মাতৃগাছের মতোই হয়; বাইরের কোনো জিন ঢোকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩",
        pageNumber: 312
      },
      proTipShortcut: "বাইরের জিন এলে ট্রান্সজেনিক; শুধু নিজের জিন বদলালে GMO।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_15",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "প্রচলিত প্রজননের তুলনায় জিন প্রকৌশলের একটি বড় সুবিধা কোনটি?",
    options: [
      { id: "opt_bio_14_15_a", text: "কোনো গবেষণাগার বা এনজাইমের দরকার হয় না", isCorrect: false },
      { id: "opt_bio_14_15_b", text: "কেবল কাঙ্ক্ষিত জিনটি স্থানান্তর করা যায়", isCorrect: true },
      { id: "opt_bio_14_15_c", text: "কাঙ্ক্ষিত জিনের সাথে আরও অনেক জিন চলে আসে", isCorrect: false },
      { id: "opt_bio_14_15_d", text: "জীবনিরাপত্তার নিয়ম মানতে হয় না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কেবল কাঙ্ক্ষিত জিনটি স্থানান্তর করা যায়।",
      coreConcept: "প্রচলিত প্রজনন একই বা কাছাকাছি প্রজাতির মধ্যে সীমাবদ্ধ এবং অনাকাঙ্ক্ষিত জিনও চলে আসে। জিন প্রকৌশলে নিকট বা দূরের যেকোনো প্রজাতি থেকে নির্দিষ্ট জিনটি আনা যায়।",
      distractorAnalysis: {
        opt_bio_14_15_a: "জিন প্রকৌশলে উন্নত গবেষণাগার এবং DNA কাটা-জোড়ার এনজাইম লাগে।",
        opt_bio_14_15_c: "এটি প্রচলিত প্রজননের সীমাবদ্ধতা, জিন প্রকৌশলের সুবিধা নয়।",
        opt_bio_14_15_d: "জিন প্রকৌশলে জীবনিরাপত্তার নিয়ম বরং কঠোরভাবে মানতে হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩ ও ১৪.৩.২",
        pageNumber: 315
      },
      proTipShortcut: "প্রজনন = অনেক জিন একসাথে; জিন প্রকৌশল = বাছাই করা জিন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_16",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "“সকল ট্রান্সজেনিক জীবই GMO, কিন্তু সকল GMO ট্রান্সজেনিক নয়”—এর কারণ কী?",
    options: [
      { id: "opt_bio_14_16_a", text: "ট্রান্সজেনিক জীবে জিনের কোনো পরিবর্তন হয় না, GMO-তে হয়", isCorrect: false },
      { id: "opt_bio_14_16_b", text: "জিনের যেকোনো পরিবর্তনে GMO, ট্রান্সজেনিকে বাইরের জিন লাগে", isCorrect: true },
      { id: "opt_bio_14_16_c", text: "GMO কেবল উদ্ভিদে হয়, ট্রান্সজেনিক কেবল প্রাণীতে হয়", isCorrect: false },
      { id: "opt_bio_14_16_d", text: "GMO প্রকৃতিতে জন্মায়, ট্রান্সজেনিক গবেষণাগারে জন্মায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জিনের যেকোনো পরিবর্তনে GMO, ট্রান্সজেনিকে বাইরের জিন লাগে।",
      coreConcept: "জিনের যেকোনো পরিবর্তনে উৎপন্ন জীব GMO। ট্রান্সজেনিক জীবে অন্য প্রজাতি বা প্রকরণের জিন থাকতে হয়, তাই ট্রান্সজেনিক হলো GMO-এর একটি অংশ।",
      distractorAnalysis: {
        opt_bio_14_16_a: "ট্রান্সজেনিক জীবে বাইরের জিন ঢোকে, অর্থাৎ জিনের পরিবর্তন অবশ্যই হয়।",
        opt_bio_14_16_c: "উদ্ভিদ, প্রাণী ও অণুজীব—সব ক্ষেত্রেই দুটিই হতে পারে।",
        opt_bio_14_16_d: "পার্থক্যটি জন্মস্থানে নয়; জিনটি নিজের, না বাইরের—সেখানে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩",
        pageNumber: 312
      },
      proTipShortcut: "বড় বৃত্ত GMO, তার ভিতরে ছোট বৃত্ত ট্রান্সজেনিক।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.5: রিকম্বিনেন্ট DNA তৈরির ধারাবাহিক ধাপ ও প্লাজমিড (top_ssc_biology_ch14_5)
  // =========================================================================
  {
    id: "q_bio_14_17",
    topicId: "top_ssc_biology_ch14_5",
    type: "MCQ",
    stem: "ব্যাকটেরিয়ার প্লাজমিড (Plasmid) কোনটি?",
    options: [
      { id: "opt_bio_14_17_a", text: "ক্রোমোজোমের সাথে যুক্ত একসূত্রক DNA", isCorrect: false },
      { id: "opt_bio_14_17_b", text: "ক্রোমোজোমের বাইরের বৃত্তাকার দ্বিসূত্রক DNA", isCorrect: true },
      { id: "opt_bio_14_17_c", text: "নিউক্লিয়াসের ঝিল্লিতে ঘেরা সূত্রাকার RNA", isCorrect: false },
      { id: "opt_bio_14_17_d", text: "প্রোটিন তৈরির কাজে লাগা রাইবোজোম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্রোমোজোমের বাইরের বৃত্তাকার দ্বিসূত্রক DNA।",
      coreConcept: "প্লাজমিড হলো ব্যাকটেরিয়ার মূল ক্রোমোজোমের বাইরে অবস্থিত স্ব-প্রতিলিপনক্ষম অতিরিক্ত বৃত্তাকার দ্বিতন্ত্রী DNA অণু।",
      distractorAnalysis: {
        opt_bio_14_17_a: "প্লাজমিড ক্রোমোজোম থেকে আলাদা এবং দ্বিসূত্রক।",
        opt_bio_14_17_c: "ব্যাকটেরিয়ায় সুগঠিত নিউক্লিয়াস নেই; আর প্লাজমিড RNA নয়, DNA।",
        opt_bio_14_17_d: "রাইবোজোম RNA ও প্রোটিনে গড়া কোষীয় অঙ্গাণু, প্লাজমিড নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 313
      },
      proTipShortcut: "প্লাজমিড = বাড়তি + বৃত্তাকার + নিজে সংখ্যায় বাড়ে।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_18",
    topicId: "top_ssc_biology_ch14_5",
    type: "MCQ",
    stem: "রিকম্বিনেন্ট DNA তৈরিতে নির্দিষ্ট ক্ষারক অনুক্রমে DNA কাটার জন্য কোন এনজাইমটি 'আণবিক কাঁচি' হিসেবে কাজ করে?",
    options: [
      { id: "opt_bio_14_18_a", text: "DNA লাইগেজ", isCorrect: false },
      { id: "opt_bio_14_18_b", text: "রেস্ট্রিকশন এনজাইম", isCorrect: true },
      { id: "opt_bio_14_18_c", text: "পেপসিন", isCorrect: false },
      { id: "opt_bio_14_18_d", text: "টায়ালিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রেস্ট্রিকশন এনজাইম।",
      coreConcept: "রেস্ট্রিকশন এনজাইম DNA-এর নির্দিষ্ট অনুক্রম চিনে ঠিক সেই জায়গায় কাটে, তাই একে আণবিক কাঁচি বলা যায়।",
      distractorAnalysis: {
        opt_bio_14_18_a: "DNA লাইগেজ হলো আণবিক আঠা, যা কাটার বদলে জোড়া লাগায়।",
        opt_bio_14_18_c: "পেপসিন পাকস্থলীতে আমিষ পরিপাক করে; DNA কাটে না।",
        opt_bio_14_18_d: "টায়ালিন লালায় থাকে এবং শর্করা পরিপাক করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 313
      },
      proTipShortcut: "কাঁচি = রেস্ট্রিকশন এনজাইম; আঠা = লাইগেজ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_19",
    topicId: "top_ssc_biology_ch14_5",
    type: "MCQ",
    stem: "কাটা প্লাজমিডের দুই প্রান্তে কাঙ্ক্ষিত জিন জোড়া লাগিয়ে রিকম্বিনেন্ট DNA প্লাজমিড তৈরিতে কোন এনজাইমটি ব্যবহৃত হয়?",
    options: [
      { id: "opt_bio_14_19_a", text: "DNA লাইগেজ", isCorrect: true },
      { id: "opt_bio_14_19_b", text: "রেস্ট্রিকশন এন্ডোনিউক্লিয়েজ", isCorrect: false },
      { id: "opt_bio_14_19_c", text: "RNA পলিমারেজ", isCorrect: false },
      { id: "opt_bio_14_19_d", text: "লাইপেজ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: DNA লাইগেজ।",
      coreConcept: "DNA লাইগেজ আঠার মতো কাজ করে দাতা DNA ও প্লাজমিডের কাটা প্রান্ত স্থায়ীভাবে জুড়ে দেয়; ফলে রিকম্বিনেন্ট DNA তৈরি হয়।",
      distractorAnalysis: {
        opt_bio_14_19_b: "রেস্ট্রিকশন এন্ডোনিউক্লিয়েজ DNA কাটার কাজ করে।",
        opt_bio_14_19_c: "RNA পলিমারেজ ট্রান্সক্রিপশনে RNA সংশ্লেষ করে।",
        opt_bio_14_19_d: "লাইপেজ চর্বি পরিপাককারী উৎসেচক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 313
      },
      proTipShortcut: "লাইগেজ লাগায়, রেস্ট্রিকশন এনজাইম কাটে।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 2 (Topic 14.4 / 14.5)
  {
    id: "q_bio_14_20",
    topicId: "top_ssc_biology_ch14_5",
    type: "CQ_CREATIVE",
    stem: "ডায়াবেটিস রোগীদের চিকিৎসার জন্য গবেষক দল মানব কোষ থেকে ইনসুলিন তৈরির জিন সংগ্রহ করলেন। এরপর তারা E. coli ব্যাকটেরিয়া থেকে একটি অতিরিক্ত বৃত্তাকার DNA অণু পৃথক করলেন। উভয় DNA-কে একটি “আণবিক কাঁচি” দিয়ে কেটে পরিপূরক প্রান্ত সৃষ্টি করা হলো এবং “আণবিক আঠা” দিয়ে জোড়া লাগিয়ে তৈরি করা হলো একটি হাইব্রিড DNA অণু। এই নতুন DNA-কে আবার ব্যাকটেরিয়া কোষে প্রবেশ করিয়ে অসংখ্য প্রতিলিপি প্রস্তুত করা হলো।",
    options: null,
    explanation: {
      directAnswer: "গ) জিন ও প্লাজমিড পৃথক → একই রেস্ট্রিকশন এনজাইমে কর্তন → লাইগেজে জোড়া → রিকম্বিনেন্ট প্লাজমিড। ঘ) মানুষের ইনসুলিনের মতো হওয়ায় এবং প্রচুর উৎপাদন করা যায় বলে এটি প্রাণীর ইনসুলিনের চেয়ে বেশি উপযোগী।",
      coreConcept: "রেস্ট্রিকশন এনজাইম, DNA লাইগেজ ও প্লাজমিড ব্যবহার করে রিকম্বিনেন্ট DNA তৈরি হয়; ট্রান্সফরমেশনের পর জিন ক্লোনিং ঘটে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 313
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ক্রোমোজোমের বাইরের বৃত্তাকার DNA ও স্ববিভাজন ক্ষমতা উল্লেখ করলে ১।" },
      kha: { mark: 2, criteria: "কাঁচির সাথে কাটার কাজের মিল ১, আঠার সাথে জোড়ার কাজের মিল ১।" },
      ga: { mark: 3, criteria: "DNA ও প্লাজমিড পৃথকীকরণ ১, একই এনজাইমে কর্তন ও গাঁথন প্রান্ত ১, লাইগেজে জোড়া ও রিকম্বিনেন্ট প্লাজমিড ১।" },
      gha: { mark: 4, criteria: "প্রাণীর ইনসুলিনের সীমাবদ্ধতা ১, মানব জিন থেকে তৈরির সুবিধা ১, উৎপাদনের পরিমাণ বা শর্ত ১, স্পষ্ট মূল্যায়ন ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন ২০২৬",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Continuing Topic 14.5 & 14.6 MCQs
  {
    id: "q_bio_14_21",
    topicId: "top_ssc_biology_ch14_5",
    type: "MCQ",
    stem: "রিকম্বিনেন্ট প্লাজমিডকে পোষক বা গ্রাহক ব্যাকটেরিয়া কোষে প্রবেশ করানোর পদ্ধতিকে কী বলে?",
    options: [
      { id: "opt_bio_14_21_a", text: "ট্রান্সলেশন", isCorrect: false },
      { id: "opt_bio_14_21_b", text: "ট্রান্সক্রিপশন", isCorrect: false },
      { id: "opt_bio_14_21_c", text: "ট্রান্সফরমেশন", isCorrect: true },
      { id: "opt_bio_14_21_d", text: "ট্রান্সলোকেশন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ট্রান্সফরমেশন।",
      coreConcept: "বহিরাগত রিকম্বিনেন্ট প্লাজমিড DNA গ্রাহক কোষে (যেমন E. coli) সফলভাবে প্রবেশ করানোর পদ্ধতিকে ট্রান্সফরমেশন বলে।",
      distractorAnalysis: {
        opt_bio_14_21_a: "ট্রান্সলেশন হলো mRNA থেকে প্রোটিন সংশ্লেষণ।",
        opt_bio_14_21_b: "ট্রান্সক্রিপশন হলো DNA থেকে mRNA তৈরি।",
        opt_bio_14_21_d: "ট্রান্সলোকেশন হলো উদ্ভিদে ফ্লোয়েম দিয়ে খাদ্য পরিবহন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 313
      },
      proTipShortcut: "প্লাজমিড কোষে প্রবেশ = ট্রান্সফরমেশন (Transformation)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.6: কৃষি, চিকিৎসা ও পরিবেশ সুরক্ষায় প্রয়োগ (top_ssc_biology_ch14_6)
  // =========================================================================
  {
    id: "q_bio_14_22",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "বিটি ফসলে (যেমন বিটি তুলা ও বিটি বেগুন) পোকা প্রতিরোধের জিনটি কোন ব্যাকটেরিয়া থেকে নেওয়া হয়েছে?",
    options: [
      { id: "opt_bio_14_22_a", text: "Escherichia coli", isCorrect: false },
      { id: "opt_bio_14_22_b", text: "Bacillus thuringiensis", isCorrect: true },
      { id: "opt_bio_14_22_c", text: "Pseudomonas", isCorrect: false },
      { id: "opt_bio_14_22_d", text: "Rhizobium", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: Bacillus thuringiensis।",
      coreConcept: "Bacillus thuringiensis (Bt) ব্যাকটেরিয়ার জিন ফসলে স্থানান্তর করলে ফসল নিজেই নির্দিষ্ট কিছু ক্ষতিকর পোকা প্রতিরোধ করতে পারে।",
      distractorAnalysis: {
        opt_bio_14_22_a: "E. coli প্রধানত প্লাজমিড বাহক ও ইনসুলিন উৎপাদনে ব্যবহৃত হয়।",
        opt_bio_14_22_c: "Pseudomonas-এর বিশেষ জাত তেল ও হাইড্রোকার্বন নষ্ট করে।",
        opt_bio_14_22_d: "Rhizobium শিমজাতীয় উদ্ভিদের মূলের গুটিতে নাইট্রোজেন সংবন্ধন করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 315
      },
      proTipShortcut: "Bt = Bacillus thuringiensis।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_23",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "জিন প্রকৌশলে বিটা-ক্যারোটিন যুক্ত করা ধানটি শিশুদের কোন ভিটামিনের ঘাটতি পূরণে সাহায্য করতে পারে?",
    options: [
      { id: "opt_bio_14_23_a", text: "ভিটামিন সি", isCorrect: false },
      { id: "opt_bio_14_23_b", text: "ভিটামিন এ", isCorrect: true },
      { id: "opt_bio_14_23_c", text: "ভিটামিন ডি", isCorrect: false },
      { id: "opt_bio_14_23_d", text: "ভিটামিন কে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ভিটামিন এ।",
      coreConcept: "দেহ বিটা-ক্যারোটিন থেকে ভিটামিন এ তৈরি করে। এর অভাবে রাতকানা হয়, তাই এই ধান (গোল্ডেন রাইস) পুষ্টিমান বাড়ানোর উদাহরণ।",
      distractorAnalysis: {
        opt_bio_14_23_a: "ভিটামিন সি-এর অভাবে স্কার্ভি হয়; বিটা-ক্যারোটিন থেকে এটি তৈরি হয় না।",
        opt_bio_14_23_c: "ভিটামিন ডি-এর অভাবে রিকেটস হয়; বিটা-ক্যারোটিনের সাথে সম্পর্ক নেই।",
        opt_bio_14_23_d: "ভিটামিন কে রক্ত জমাট বাঁধতে সাহায্য করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 316
      },
      proTipShortcut: "সোনালি রং = বিটা-ক্যারোটিন → ভিটামিন এ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_24",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "জিন প্রকৌশলে তৈরি কোন ব্যাকটেরিয়ার বিশেষ জাত তেল ও হাইড্রোকার্বন নষ্ট করে পরিবেশ দূষণমুক্ত করতে পারে?",
    options: [
      { id: "opt_bio_14_24_a", text: "Pseudomonas", isCorrect: true },
      { id: "opt_bio_14_24_b", text: "Rhizobium", isCorrect: false },
      { id: "opt_bio_14_24_c", text: "Lactobacillus", isCorrect: false },
      { id: "opt_bio_14_24_d", text: "Bacillus", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: Pseudomonas।",
      coreConcept: "জিন প্রকৌশলের মাধ্যমে উদ্ভাবিত বিশেষ জাতের Pseudomonas ব্যাকটেরিয়া তেল ও হাইড্রোকার্বন ভেঙে পরিবেশ দূষণমুক্ত করতে পারে।",
      distractorAnalysis: {
        opt_bio_14_24_b: "Rhizobium শুঁটি উদ্ভিদের মূলে নাইট্রোজেন সংবন্ধন করে।",
        opt_bio_14_24_c: "Lactobacillus দুধ থেকে দধি তৈরি করে।",
        opt_bio_14_24_d: "Bacillus thuringiensis থেকে পোকা প্রতিরোধের বিটি জিন নেওয়া হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 317
      },
      proTipShortcut: "তেল খাদক ব্যাকটেরিয়া = Pseudomonas (সিউডোমোনাস)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Questions 3, 4, 5, 6
  {
    id: "q_bio_14_25",
    topicId: "top_ssc_biology_ch14_6",
    type: "CQ_CREATIVE",
    stem: "উপকূলীয় অঞ্চলে লবণাক্ততার কারণে ধানের ফলন কমে যায় এবং পোকার আক্রমণে কীটনাশক কিনতে গিয়ে কৃষকদের অনেক খরচ হয়। একজন কৃষিবিজ্ঞানী জীবপ্রযুক্তি প্রয়োগ করে পরীক্ষামূলকভাবে এমন একটি ধান তৈরি করলেন, যা খরা ও লবণাক্ততা সহ্য করতে পারে এবং বিটি জিন থাকায় নির্দিষ্ট কিছু ক্ষতিকর পোকা প্রতিরোধ করতে পারে।",
    options: null,
    explanation: {
      directAnswer: "গ) জিন পৃথকীকরণ, কর্তন, প্লাজমিডে জোড়া, ধানের কোষে প্রবেশ ও শনাক্তকরণের মাধ্যমে ট্রান্সজেনিক ধান তৈরি হয়। ঘ) ফসলটি খাদ্যনিরাপত্তা বাড়াতে পারে, তবে বিষাক্ততা পরীক্ষা ও জীবনিরাপত্তার নিয়ম মেনে তবেই মাঠে ছাড়া উচিত।",
      coreConcept: "জিন প্রকৌশলে একই ফসলে প্রতিকূল পরিবেশ সহনশীলতা ও পোকা প্রতিরোধের জিন যুক্ত করা যায়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 315
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "তিনটি শব্দই সঠিক (Genetically Modified Organism) লিখলে ১।" },
      kha: { mark: 2, criteria: "Bacillus thuringiensis-এর জিনের কথা ১, মথ ও গুবরে বর্গের পোকা প্রতিরোধের কথা ১।" },
      ga: { mark: 3, criteria: "জিন ও প্লাজমিড পৃথকীকরণ ও কর্তন ১, লাইগেজে জোড়া লাগানো ১, ধানের কোষে প্রবেশ ও ট্রান্সজেনিক গাছ ১।" },
      gha: { mark: 4, criteria: "ফলন ও খাদ্যনিরাপত্তায় ভূমিকা ১, খরচ বা পরিবেশের সুবিধা ১, অন্তত দুটি ঝুঁকি ১, শর্তসহ সিদ্ধান্ত ১।" }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_26",
    topicId: "top_ssc_biology_ch14_3",
    type: "CQ_CREATIVE",
    stem: "ফুলের নার্সারি মালিক জনাব রফিক আগে অর্কিডের গোছা ভাগ করে চারা তৈরি করতেন। এতে বছরে অল্প কয়েকটি চারা পাওয়া যেত এবং অনেক চারা ভাইরাসে আক্রান্ত হয়ে মরে যেত। পরে তিনি একটি কৃষি বিশ্ববিদ্যালয়ের গবেষণাগার থেকে টিস্যু কালচার পদ্ধতিতে উৎপাদিত সিম্বিডিয়াম অর্কিডের কয়েক হাজার অণুচারা সংগ্রহ করে রোপণ করলেন এবং ফুল রপ্তানি করে লাভবান হলেন।",
    options: null,
    explanation: {
      directAnswer: "গ) মাতৃ উদ্ভিদ নির্বাচন → মাধ্যম তৈরি ও জীবাণুমুক্তকরণ → অণুচারা → মূল উৎপাদন → মাটিতে খাপ খাওয়ানো। ঘ) প্রশিক্ষণ ও স্বল্পমূল্যের গবেষণাগার থাকলে প্রযুক্তিটি বাংলাদেশের ফুল ও উদ্যান ফসলের বাজার অনেক বাড়াতে পারে।",
      coreConcept: "মেরিস্টেম কালচারে অল্প সময়ে রোগমুক্ত, একই গুণের অনেক চারা পাওয়া যায়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 310
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "একটি কোষ থেকে পূর্ণ উদ্ভিদ জন্মানোর ক্ষমতা—এ কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "কাচপাত্র ও বাইরের পরিবেশের পার্থক্য ১, ধীরে ধীরে অভ্যস্ত না করলে ক্ষতির কথা ১।" },
      ga: { mark: 3, criteria: "মাতৃ উদ্ভিদ ও এক্সপ্ল্যান্ট ১, মাধ্যম, জীবাণুমুক্তকরণ ও অণুচারা ১, মূল উৎপাদন ও মাটিতে স্থানান্তর ১।" },
      gha: { mark: 4, criteria: "উদ্দীপকের ফলাফল বা বইয়ের সংখ্যা ১, দেশের সফল ফসলের উদাহরণ ১, সীমাবদ্ধতা ১, সম্ভাবনা নিয়ে সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন ২০২৬",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_27",
    topicId: "top_ssc_biology_ch14_6",
    type: "CQ_CREATIVE",
    stem: "বঙ্গোপসাগরে একটি তেলবাহী জাহাজ দুর্ঘটনায় পড়ে বিপুল পরিমাণ জ্বালানি তেল ছড়িয়ে পড়ল। এতে জলজ প্রাণী ও উপকূলের ম্যানগ্রোভ বন হুমকির মুখে পড়ল। কর্তৃপক্ষ বাড়তি রাসায়নিক না ছড়িয়ে জিন প্রকৌশলে তৈরি বিশেষ একধরনের ব্যাকটেরিয়া ব্যবহার করল। কয়েক সপ্তাহের মধ্যে তেলের পরিমাণ অনেক কমে গেল।",
    options: null,
    explanation: {
      directAnswer: "গ) Pseudomonas-এর বিশেষ জাত এনজাইম দিয়ে তেলের হাইড্রোকার্বন ভেঙে কম ক্ষতিকর পদার্থে পরিণত করেছে। ঘ) জীবপ্রযুক্তি পরিবেশ রক্ষার শক্তিশালী উপায়, তবে জীবনিরাপত্তা নীতিমালা না মানলে নতুন সমস্যা হতে পারে।",
      coreConcept: "জিন প্রকৌশলে তৈরি Pseudomonas-এর বিশেষ জাত তেল ও হাইড্রোকার্বন ভেঙে দূষণ কমাতে পারে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 317
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "Pseudomonas বানান ঠিক রেখে লিখলে ১।" },
      kha: { mark: 2, criteria: "পরিবর্তিত ইস্ট থেকে উৎপাদনের কথা ১, হেপাটাইটিস বি-তে ব্যবহারের কথা ১।" },
      ga: { mark: 3, criteria: "ব্যাকটেরিয়া শনাক্তকরণ ১, এনজাইমে হাইড্রোকার্বন ভাঙা ১, উদ্দীপকে তেল কমার সাথে সম্পর্ক ১।" },
      gha: { mark: 4, criteria: "উদ্দীপক থেকে পরিবেশগত উপকার ১, আরেকটি উদাহরণ ১, পরিবর্তিত জীব ছাড়ার ঝুঁকি ১, নীতিমালার গুরুত্বসহ সিদ্ধান্ত ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন ২০২৬",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_28",
    topicId: "top_ssc_biology_ch14_1",
    type: "CQ_CREATIVE",
    stem: "জীববিজ্ঞান ক্লাসে শিক্ষক বোর্ডে মানব সভ্যতার দুটি মাইলফলক তুলে ধরলেন:\nঘটনা ১: প্রাচীন মানুষের দ্বারা প্রায় ৮০০০ বছর আগে শুরু হওয়া গাঁজন ও চোলাইকরণ প্রক্রিয়া।\nঘটনা ২: ১৯১৯ সালে কার্ল এরেকি কর্তৃক প্রবর্তিত জীবপ্রযুক্তি এবং সাম্প্রতিক পাটের জীবন রহস্য (জিনোম সিকোয়েন্স) উন্মোচনের বৈজ্ঞানিক সাফল্য।",
    options: null,
    explanation: {
      directAnswer: "গ) ঘটনা ১ অভিজ্ঞতানির্ভর প্রাচীন জীবপ্রযুক্তি, ঘটনা ২ জিনের জ্ঞাননির্ভর আধুনিক জীবপ্রযুক্তি। ঘ) জীবনরহস্যের তথ্য থেকে উন্নত জাত, পণ্য ও বাজার তৈরি করতে পারলে অর্থনীতিতে দীর্ঘমেয়াদি বড় ভূমিকা থাকবে।",
      coreConcept: "প্রাচীন জীবপ্রযুক্তি ছিল অভিজ্ঞতানির্ভর; আধুনিক জীবপ্রযুক্তি জিন ও DNA-এর জ্ঞানের উপর দাঁড়িয়ে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 307
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "বিজ্ঞানীর নাম ও সাল (১৯৫৩) দুটিই ঠিক হলে ১।" },
      kha: { mark: 2, criteria: "ফলিত শাখার অর্থ ১, জীবপ্রযুক্তিতে জ্ঞানের ব্যবহারিক প্রয়োগ ১।" },
      ga: { mark: 3, criteria: "ঘটনা ১-এর বৈশিষ্ট্য ১, ঘটনা ২-এর বৈশিষ্ট্য ১, দুটির স্পষ্ট তুলনা ১।" },
      gha: { mark: 4, criteria: "উন্নত জাত উদ্ভাবনের সুযোগ ১, কৃষক, শিল্প বা রপ্তানিতে প্রভাব ১, বাস্তবায়নের শর্ত ১, মূল্যায়ন ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন ২০২৬",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_29",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "ভেড়ার পশমের পরিমাণ ও গুণগত মান বাড়াতে ব্যাকটেরিয়ার কোন দুটি জিন ভেড়ায় স্থানান্তর করা হয়েছে?",
    options: [
      { id: "opt_bio_14_29_a", text: "Bt1 ও Bt2 জিন", isCorrect: false },
      { id: "opt_bio_14_29_b", text: "CysE ও CysM জিন", isCorrect: true },
      { id: "opt_bio_14_29_c", text: "ToMV ও TMV জিন", isCorrect: false },
      { id: "opt_bio_14_29_d", text: "Protein C ও Bt জিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: CysE ও CysM জিন।",
      coreConcept: "ব্যাকটেরিয়ার CysE এবং CysM জিন ভেড়ার জিনোমে স্থানান্তরের মাধ্যমে উন্নত মানের পশম ও পশমের পরিমাণ উল্লেখযোগ্যভাবে বৃদ্ধি করা সম্ভব হয়েছে।",
      distractorAnalysis: {
        opt_bio_14_29_a: "Bt জিন কীটের বিষাক্ত প্রোটিন তৈরির জন্য শস্যে ব্যবহৃত হয়।",
        opt_bio_14_29_c: "ToMV ও TMV হলো উদ্ভিদের ক্ষতিকর ভাইরাস।",
        opt_bio_14_29_d: "Protein C নিয়ে কাজ গরুর দুধের জন্য, আর Bt জিন ফসলের জন্য।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 316
      },
      proTipShortcut: "ভেড়ার পশম = CysE + CysM জিন।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_30",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "স্যামন মাছের বৃদ্ধি হরমোনের জিন স্থানান্তর করায় মাগুর, কমন কার্প, লইট্টা ও তেলাপিয়ার আকার প্রায় কত ভাগ বেড়েছে?",
    options: [
      { id: "opt_bio_14_30_a", text: "২০ ভাগ", isCorrect: false },
      { id: "opt_bio_14_30_b", text: "৪০ ভাগ", isCorrect: false },
      { id: "opt_bio_14_30_c", text: "৬০ ভাগ", isCorrect: true },
      { id: "opt_bio_14_30_d", text: "৮৮ ভাগ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৬০ ভাগ।",
      coreConcept: "স্যামন মাছের গ্রোথ হরমোন জিন রূপান্তরের ফলে মাগুর, কার্প ও তেলাপিয়া মাছের শারীরিক বৃদ্ধি প্রায় ৬০ ভাগ বাড়ানো সম্ভব হয়েছে।",
      distractorAnalysis: {
        opt_bio_14_30_a: "বইয়ের তথ্যের এক-তৃতীয়াংশ মাত্র; প্রকৃত বৃদ্ধি অনেক বেশি।",
        opt_bio_14_30_b: "সংখ্যাটি কম; ৪০ সংখ্যাটি (৪০ হাজার) অর্কিড চারার সাথে মনে রাখতে হয়।",
        opt_bio_14_30_d: "৮৮ সংখ্যাটি চন্দ্রমল্লিকার ৮৮ কোটি চারার, মাছের নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 316
      },
      proTipShortcut: "স্যামনের হরমোন জিন → মাছ প্রায় ৬০ ভাগ বড়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
