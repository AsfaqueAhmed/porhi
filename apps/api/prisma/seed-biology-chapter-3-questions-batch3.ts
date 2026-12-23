import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter3QuestionsBatch3: QuestionData[] = [
  // =========================================================================
  // Topic 3.3: ক্ষত নিরাময়, কোষের আয়ুষ্কাল ও সাইটোকাইনেসিস [top_ssc_biology_ch3_3]
  // =========================================================================
  {
    id: "q_bio_3_57",
    topicId: "top_ssc_biology_ch3_3",
    type: "MCQ",
    stem: "মানবদেহের লোহিত রক্তকণিকা (Red Blood Cell) ধ্বংসপ্রাপ্ত হওয়ার পর কোন বিভাজনের মাধ্যমে প্রতিনিয়ত নতুন রক্তকোষ তৈরি হয়?",
    options: [
      { id: "opt_bio_3_57_a", text: "মাইটোসিস", isCorrect: true },
      { id: "opt_bio_3_57_b", text: "মিয়োসিস", isCorrect: false },
      { id: "opt_bio_3_57_c", text: "অ্যামাইটোসিস", isCorrect: false },
      { id: "opt_bio_3_57_d", text: "দ্বিতীয় মিয়োটিক বিভাজন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মাইটোসিস।",
      coreConcept: "পাঠ্যবই অনুযায়ী নির্দিষ্ট আয়ুর কোষ বিনষ্ট হলে মাইটোসিসের মাধ্যমে তা পূরণ হয় (পৃষ্ঠা ৫৮)। লোহিত রক্তকণিকা বাঁচে প্রায় ১২০ দিন; পরিণত কণিকা নিজে বিভাজিত হয় না, অস্থিমজ্জার কোষ মাইটোসিসে বিভাজিত হয়ে নতুন কণিকা জোগায়।",
      distractorAnalysis: {
        opt_bio_3_57_b: "মিয়োসিস কেবল শুক্রাণু ও ডিম্বাণু তৈরিতে ঘটে, রক্তকোষে নয়।",
        opt_bio_3_57_c: "অ্যামাইটোসিস সরল এককোষী জীবের বিভাজন; মানবদেহে রক্তকোষ এভাবে তৈরি হয় না।",
        opt_bio_3_57_d: "দ্বিতীয় মিয়োটিক বিভাজন জননকোষ তৈরির অংশ, রক্তকোষ তৈরির নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২",
        pageNumber: 58
      },
      proTipShortcut: "রক্তকোষের নিয়মিত প্রতিস্থাপন = মাইটোসিস!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_58",
    topicId: "top_ssc_biology_ch3_3",
    type: "MCQ",
    stem: "সাইটোকাইনেসিস না ঘটে যদি কেবল বারবার ক্যারিওকাইনেসিস সম্পন্ন হয়, তবে নিচের কোনটি ঘটবে?",
    options: [
      { id: "opt_bio_3_58_a", text: "কোষটি বহু নিউক্লিয়াসবিশিষ্ট হবে", isCorrect: true },
      { id: "opt_bio_3_58_b", text: "কোষটি অবিলম্বে মারা যাবে", isCorrect: false },
      { id: "opt_bio_3_58_c", text: "ক্রোমোজোম সংখ্যা অর্ধেক হয়ে যাবে", isCorrect: false },
      { id: "opt_bio_3_58_d", text: "কোষের নিউক্লিয়াস ধ্বংস হয়ে যাবে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কোষটি বহু নিউক্লিয়াসবিশিষ্ট হবে।",
      coreConcept: "নিউক্লিয়াস বিভাজিত হওয়ার পর যদি সাইটোপ্লাজম বিভক্ত না হয়, তবে একটিমাত্র কোষের সাইটোপ্লাজমে একাধিক নিউক্লিয়াস পুঞ্জীভূত হয়ে সিনোসাইটিক অবস্থা তৈরি হয়।",
      distractorAnalysis: {
        opt_bio_3_58_b: "কোষটি তৎক্ষণাৎ মারা যায় না, বরং বহুনিউক্লিয়াসযুক্ত হয়ে বেঁচে থাকতে পারে।",
        opt_bio_3_58_c: "ক্রোমোজোম সংখ্যা কমে না।",
        opt_bio_3_58_d: "নিউক্লিয়াস ধ্বংস হয় না, সংখ্যায় বাড়ে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 56
      },
      proTipShortcut: "শুধু নিউক্লিয়াস বিভাজন + নো সাইটোকাইনেসিস = বহুনিউক্লিয়াসবিশিষ্ট কোষ!"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_59",
    topicId: "top_ssc_biology_ch3_3",
    type: "MCQ",
    stem: "উদ্ভিদকোষের কোষপ্লেট পরবর্তীতে কোনটিতে রূপান্তরিত হয়?",
    options: [
      { id: "opt_bio_3_59_a", text: "কোষপ্রাচীর ও মধ্যপর্দায়", isCorrect: true },
      { id: "opt_bio_3_59_b", text: "প্লাজমামেমব্রেনে", isCorrect: false },
      { id: "opt_bio_3_59_c", text: "নিউক্লিয়ার মেমব্রেনে", isCorrect: false },
      { id: "opt_bio_3_59_d", text: "টোনোপ্লাস্টে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কোষপ্রাচীর ও মধ্যপর্দায়।",
      coreConcept: "কোষপ্লেটের ওপর সেলুলোজ, হেমি-সেলুলোজ ও পেকটিন জমা হয়ে স্থায়ী দৃঢ় কোষপ্রাচীর এবং দুটি অপত্য কোষের মাঝে মধ্যপর্দা সৃষ্টি করে (পৃষ্ঠা ৫৬)।",
      distractorAnalysis: {
        opt_bio_3_59_b: "প্লাজমামেমব্রেন কোষপ্রাচীরের নিচে অবস্থান করে।",
        opt_bio_3_59_c: "নিউক্লিয়ার পর্দা নিউক্লিয়াসকে ঘেরে।",
        opt_bio_3_59_d: "টোনোপ্লাস্ট হলো কোষগহ্বরের আবরণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 56
      },
      proTipShortcut: "কোষপ্লেট = নতুন কোষপ্রাচীরের ভিত্তিপ্রস্তর!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_60",
    topicId: "top_ssc_biology_ch3_3",
    type: "MCQ",
    stem: "সুতা দিয়ে ক্রোমোজোম মডেল নির্মাণের ক্ষেত্রে গিঁটটি কিসের প্রতীক হিসেবে কাজ করে?",
    options: [
      { id: "opt_bio_3_60_a", text: "সেন্ট্রোমিয়ার", isCorrect: true },
      { id: "opt_bio_3_60_b", text: "স্যাটেলাইট", isCorrect: false },
      { id: "opt_bio_3_60_c", text: "টেলোমিয়ার", isCorrect: false },
      { id: "opt_bio_3_60_d", text: "ক্রোমাটিড বাহু", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সেন্ট্রোমিয়ার।",
      coreConcept: "দলগত কাজে একই দৈর্ঘ্যের দুই টুকরা সুতা হলো একই ক্রোমোজোমের দুটি সিস্টার ক্রোমাটিডের মডেল, আর যেখানে এরা বাঁধা থাকে সেই গিঁটটি সেন্ট্রোমিয়ারের মডেল (পৃষ্ঠা ৫৬)।",
      distractorAnalysis: {
        opt_bio_3_60_b: "স্যাটেলাইট হলো ক্রোমোজোমের গৌণ কুঞ্চনের পরের অংশ।",
        opt_bio_3_60_c: "টেলোমিয়ার হলো প্রান্তভাগ।",
        opt_bio_3_60_d: "সুতার বিস্তৃত অংশগুলো ক্রোমাটিড বাহু নির্দেশ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 56
      },
      proTipShortcut: "সুতার গিঁট = সেন্ট্রোমিয়ার!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_61",
    topicId: "top_ssc_biology_ch3_3",
    type: "MCQ",
    stem: "প্রাণিকোষে সাইটোকাইনেসিসের সময় কোন অঞ্চল বরাবর খাঁজ তৈরি হয়?",
    options: [
      { id: "opt_bio_3_61_a", text: "স্পিন্ডল যন্ত্রের দুই মেরু বরাবর", isCorrect: false },
      { id: "opt_bio_3_61_b", text: "স্পিন্ডল যন্ত্রের বিষুবীয় অঞ্চল বরাবর", isCorrect: true },
      { id: "opt_bio_3_61_c", text: "নিউক্লিওলাসের কাছাকাছি", isCorrect: false },
      { id: "opt_bio_3_61_d", text: "সেন্ট্রিওলের ঠিক ওপর", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: স্পিন্ডল যন্ত্রের বিষুবীয় অঞ্চল বরাবর।",
      coreConcept: "প্রাণীর ক্ষেত্রে স্পিন্ডল যন্ত্রের বিষুবীয় অঞ্চল বরাবর কোষঝিল্লিটি গর্তের মতো ভেতরের দিকে ঢুকে যায় (পৃষ্ঠা ৫৬)।",
      distractorAnalysis: {
        opt_bio_3_61_a: "মেরু বরাবর খাঁজ ঢুকলে কোষ লম্বালম্বি চিড়ে যেত, বিষুবীয় তলে খাঁজ তৈরি হয়।",
        opt_bio_3_61_c: "নিউক্লিওলাস নিউক্লিয়াসের ভেতরে থাকে।",
        opt_bio_3_61_d: "সেন্ট্রিওল মেরুতে অবস্থান করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 56
      },
      proTipShortcut: "খাঁজ কাটে ঠিক কোমর বা বিষুবীয় অঞ্চলে।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_62",
    topicId: "top_ssc_biology_ch3_3",
    type: "MCQ",
    stem: "মাইটোসিসে একই ধরনের কোষ উৎপন্ন হওয়ায় জীবজগতে কোনটি বজায় থাকে?",
    options: [
      { id: "opt_bio_3_62_a", text: "গুণগত বৈশিষ্ট্যের স্থিতিশীলতা", isCorrect: true },
      { id: "opt_bio_3_62_b", text: "গ্যামেটের হ্যাপ্লয়েড অবস্থা", isCorrect: false },
      { id: "opt_bio_3_62_c", text: "জিনের নতুন নতুন বিন্যাস", isCorrect: false },
      { id: "opt_bio_3_62_d", text: "প্রতি বিভাজনে দ্বিগুণ ক্রোমোজোম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গুণগত বৈশিষ্ট্যের স্থিতিশীলতা।",
      coreConcept: "মাইটোসিসের ফলে একই ধরনের কোষের উৎপত্তি হওয়ায় জীবজগতের গুণগত বৈশিষ্ট্যের স্থিতিশীলতা বজায় থাকে (পৃষ্ঠা ৫৮)।",
      distractorAnalysis: {
        opt_bio_3_62_b: "গ্যামেটের হ্যাপ্লয়েড অবস্থা আসে মিয়োসিস থেকে।",
        opt_bio_3_62_c: "জিনের পুনর্বিন্যাস ঘটে মিয়োসিসে; মাইটোসিসে অপত্য কোষ মাতৃকোষের অনুরূপ হয়।",
        opt_bio_3_62_d: "মাইটোসিসে ক্রোমোজোম সংখ্যা দ্বিগুণ হয় না, মাতৃকোষের সমান থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২",
        pageNumber: 58
      },
      proTipShortcut: "মাইটোসিস = জিনগত ক্লোন ও গুণগত স্থিতিশীলতা।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_63",
    topicId: "top_ssc_biology_ch3_3",
    type: "CQ_CREATIVE",
    stem: "বিজ্ঞান ক্লাসে শিক্ষক বোর্ডে দুটি চিত্র আঁকলেন: চিত্র ১-এ দেখানো হয়েছে টেলোফেজের পর একটি উদ্ভিদকোষের মাঝখানে ক্ষুদ্র ভেসিকল মিলে আড়াআড়ি শক্ত দেয়াল তৈরি করছে। চিত্র ২-এ দেখানো হয়েছে একটি প্রাণিকোষের প্লাজমামেমব্রেন দুই পাশ থেকে গর্তের মতো ভেতরের দিকে খাঁজ তৈরি করে কোষটিকে দুভাগে ভাগ করছে।",
    options: null,
    explanation: {
      directAnswer: "গ: এন্ডোপ্লাজমিক জালিকার ক্ষুদ্র অংশ বিষুবীয় তলে জমে কোষপ্লেট তৈরি করে। ঘ: দুটিরই উদ্দেশ্য সাইটোপ্লাজম ভাগ করা; উদ্ভিদে কোষপ্লেট, প্রাণীতে কোষঝিল্লির খাঁজ, তাই উক্তিটি যথার্থ।",
      coreConcept: "উদ্ভিদ ও প্রাণিকোষের সাইটোকাইনেসিসের কাঠামোগত মেকানিজম এবং অঙ্গাণুর ভূমিকা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 56
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "সাইটোপ্লাজমের বিভাজন উল্লেখ করলে ১" },
      kha: { mark: 2, criteria: "শক্ত কোষপ্রাচীর ভেতরে ভাঁজ হতে পারে না ১; তাই কোষপ্লেট গঠনের ব্যাখ্যা ১" },
      ga: { mark: 3, criteria: "জালিকার অংশ জমা হওয়া ১; মিলিত হয়ে কোষপ্লেট ১; দুটি অপত্য কোষ ১" },
      gha: { mark: 4, criteria: "অভিন্ন উদ্দেশ্য ১; দুই কৌশলের পার্থক্য ২; যৌক্তিক সিদ্ধান্ত ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 3.5: জেনোপাস ব্যাঙের পলিপ্লয়েডি, আলু ও জেনেটিক বৈচিত্র্য [top_ssc_biology_ch3_5]
  // =========================================================================
  {
    id: "q_bio_3_64",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "পাঠ্যবই অনুযায়ী ব্যাঙের কোন প্রজাতির সম্পূর্ণ ক্রোমোজোম সেট দ্বিগুণ হয়ে Xenopus laevis প্রজাতির উৎপত্তি হয়েছে?",
    options: [
      { id: "opt_bio_3_64_a", text: "Xenopus tropicalis", isCorrect: true },
      { id: "opt_bio_3_64_b", text: "Rana tigrina", isCorrect: false },
      { id: "opt_bio_3_64_c", text: "Bufo melanostictus", isCorrect: false },
      { id: "opt_bio_3_64_d", text: "Hyla versicolor", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: Xenopus tropicalis।",
      coreConcept: "পাঠ্যবইয়ের পৃষ্ঠা ৬১ অনুসারে: ব্যাঙের একটি প্রজাতি Xenopus tropicalis-এর সম্পূর্ণ ক্রোমোজোম সেট দ্বিগুণ হয়ে Xenopus laevis প্রজাতির উৎপত্তি ঘটেছে।",
      distractorAnalysis: {
        opt_bio_3_64_b: "Rana tigrina হলো কোলা ব্যাঙের পুরোনো বৈজ্ঞানিক নাম।",
        opt_bio_3_64_c: "Bufo melanostictus হলো সাধারণ কুনো ব্যাঙ।",
        opt_bio_3_64_d: "Hyla হলো গেছো ব্যাঙ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 61
      },
      proTipShortcut: "Tropicalis (ছোট আদি) দ্বিগুণ হয়ে তৈরি হয়েছে Laevis (বড় নতুন)!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_65",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "দেহকোষে ক্রোমোজোম সেট বেড়ে যাওয়া একটি স্বাভাবিক ঘটনা—পাঠ্যবইয়ে এর উদাহরণ হিসেবে কোন উদ্ভিদের নাম আছে?",
    options: [
      { id: "opt_bio_3_65_a", text: "আলু (Potato)", isCorrect: true },
      { id: "opt_bio_3_65_b", text: "ধান", isCorrect: false },
      { id: "opt_bio_3_65_c", text: "মটরশুঁটি", isCorrect: false },
      { id: "opt_bio_3_65_d", text: "পাট", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আলু (Potato)।",
      coreConcept: "প্ল্যান্টি রাজ্যের বিভিন্ন সদস্যের (যেমন আলু) দেহকোষে ক্রোমোজোম সেট বৃদ্ধি একটি স্বাভাবিক ঘটনা, যার ফলে ফলন ও আকার তুলনামূলক বড় হয় (পৃষ্ঠা ৬১)।",
      distractorAnalysis: {
        opt_bio_3_65_b: "সাধারণ চাষের ধান ডিপ্লয়েড; বইয়ে এই উদাহরণে ধানের নাম নেই।",
        opt_bio_3_65_c: "মটরশুঁটি ডিপ্লয়েড উদ্ভিদ; এটি বংশগতির পরীক্ষার জন্য পরিচিত।",
        opt_bio_3_65_d: "পাট ডিপ্লয়েড আঁশ উৎপাদনকারী উদ্ভিদ; বইয়ে এই উদাহরণে এর নাম নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 61
      },
      proTipShortcut: "বড় আকারের পুষ্টিকর আলু = ক্রোমোজোম সেট বৃদ্ধির অনন্য দৃষ্টান্ত!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_66",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "যৌন প্রজননকারী জীবে জিনগত বৈচিত্র্য (Genetic Diversity) সৃষ্টির মূল চালিকাশক্তি কোনটি?",
    options: [
      { id: "opt_bio_3_66_a", text: "মাইটোসিসে অপত্য কোষ তৈরি", isCorrect: false },
      { id: "opt_bio_3_66_b", text: "মিয়োসিসের মাধ্যমে জিনের পুনর্বিন্যাস", isCorrect: true },
      { id: "opt_bio_3_66_c", text: "অ্যামাইটোসিস বিভাজন", isCorrect: false },
      { id: "opt_bio_3_66_d", text: "সাইটোকাইনেসিসের ক্লিভেজ খাঁজ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মিয়োসিসের মাধ্যমে জিনের পুনর্বিন্যাস।",
      coreConcept: "যৌন জনন করে এমন সকল জীবে মিয়োসিসের মাধ্যমে জিনের পুনর্বিন্যাস হয়ে জিনগত বৈচিত্র্য সৃষ্টি হয়ে থাকে (পৃষ্ঠা ৬১)।",
      distractorAnalysis: {
        opt_bio_3_66_a: "মাইটোসিস হুবহু ক্লোন কোষ তৈরি করে, বৈচিত্র্য আনে না।",
        opt_bio_3_66_c: "অ্যামাইটোসিস প্রত্যক্ষ বিভাজন, নতুন জিনগত সমাহার দেয় না।",
        opt_bio_3_66_d: "ক্লিভেজ খাঁজ কেবল সাইটোপ্লাজম আলাদা করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 61
      },
      proTipShortcut: "মিয়োসিস = জিনের পুনর্বিন্যাস = জীবজগতের বৈচিত্র্য!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_67",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "প্রকৃতিতে কোনো জীব প্রজাতির পরিবর্তিত পরিবেশে খাপ খাইয়ে টিকে থাকার সম্ভাবনা কিসের ওপর নির্ভর করে?",
    options: [
      { id: "opt_bio_3_67_a", text: "সদস্যদের জিনগত বৈচিত্র্যের ওপর", isCorrect: true },
      { id: "opt_bio_3_67_b", text: "সদস্যদের দেহের আকারের ওপর", isCorrect: false },
      { id: "opt_bio_3_67_c", text: "দেহকোষের মোট সংখ্যার ওপর", isCorrect: false },
      { id: "opt_bio_3_67_d", text: "সদস্যদের গড় বয়সের ওপর", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সদস্যদের জিনগত বৈচিত্র্যের ওপর।",
      coreConcept: "কোনো প্রজাতির টিকে থাকা মূলত নির্ভর করে তার সদস্য জীবের মধ্যে কতটা বৈচিত্র্য আছে। বৈচিত্র্য বেশি থাকলে প্রতিকূল পরিবেশে বেঁচে থাকার সম্ভাবনা বাড়ে (পৃষ্ঠা ৬১)।",
      distractorAnalysis: {
        opt_bio_3_67_b: "বড় দেহ মানেই পরিবর্তিত পরিবেশে টিকে থাকা নয়; প্রয়োজন খাপ খাওয়ানোর মতো বৈশিষ্ট্য।",
        opt_bio_3_67_c: "দেহকোষের সংখ্যা জীবের আকার বোঝায়, পরিবেশে খাপ খাওয়ানোর ক্ষমতা নয়।",
        opt_bio_3_67_d: "বয়স প্রজাতির জিনগত ভিন্নতা নির্দেশ করে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 61
      },
      proTipShortcut: "বেশি বৈচিত্র্য = বেশি অভিযোজন ক্ষমতা ও টিকে থাকা!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_68",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "যদি কোনো প্রজাতির জীবের মধ্যে জিনগত বৈচিত্র্য খুব কম থাকে, তবে বড় কোনো পরিবেশ বিপর্যয়ে কী ঘটতে পারে?",
    options: [
      { id: "opt_bio_3_68_a", text: "প্রজাতিটি আরও শক্তিশালী হবে", isCorrect: false },
      { id: "opt_bio_3_68_b", text: "পুরো প্রজাতিটি বিলুপ্ত হতে পারে", isCorrect: true },
      { id: "opt_bio_3_68_c", text: "জিনগত বৈচিত্র্য সাথে সাথে বেড়ে যাবে", isCorrect: false },
      { id: "opt_bio_3_68_d", text: "সবার ক্রোমোজোম সংখ্যা দ্বিগুণ হবে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পুরো প্রজাতিটি বিলুপ্ত হতে পারে।",
      coreConcept: "বৈচিত্র্য কম থাকলে নতুন কোনো প্রতিকূল পরিবেশে খাপ খাওয়ানোর মতো প্রতিরোধী বৈশিষ্ট্য কারও মধ্যেই থাকবে না, ফলে পুরো প্রজাতি বিলুপ্ত হয়ে যেতে পারে (পৃষ্ঠা ৬১)।",
      distractorAnalysis: {
        opt_bio_3_68_a: "বৈচিত্র্য কম থাকলে প্রজাতি দুর্বল ও ঝুঁকিপূর্ণ হয়, শক্তিশালী নয়।",
        opt_bio_3_68_c: "বৈচিত্র্য আসে মিয়োসিস ও যৌন জননের মাধ্যমে ধীরে ধীরে; বিপর্যয়ে হঠাৎ বাড়ে না।",
        opt_bio_3_68_d: "পরিবেশ বিপর্যয়ে সবার ক্রোমোজোম সেট আপনাআপনি দ্বিগুণ হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 61
      },
      proTipShortcut: "বৈচিত্র্যহীনতা = বিলুপ্তির ফাঁদ!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_69",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "জীবের টিকে থাকার ক্ষেত্রে বিশেষ সুবিধা দেয় বলেই কোন বিভাজন প্রক্রিয়াটি বিবর্তিত হয়ে জীবজগতে নিজের স্থান করে নিয়েছে?",
    options: [
      { id: "opt_bio_3_69_a", text: "অ্যামাইটোসিস", isCorrect: false },
      { id: "opt_bio_3_69_b", text: "মিয়োসিস", isCorrect: true },
      { id: "opt_bio_3_69_c", text: "দ্বি-বিভাজন", isCorrect: false },
      { id: "opt_bio_3_69_d", text: "মুকুলোদ্গম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মিয়োসিস।",
      coreConcept: "মিয়োসিস জিনগত বৈচিত্র্য সৃষ্টি করে প্রজাতির টিকে থাকার সম্ভাবনা বাড়ায়। এই সুবিধার কারণেই প্রক্রিয়াটি বিবর্তনের মাধ্যমে জীবজগতে প্রতিষ্ঠিত হয়েছে (পৃষ্ঠা ৬১)।",
      distractorAnalysis: {
        opt_bio_3_69_a: "অ্যামাইটোসিস আদিম সরল প্রক্রিয়া।",
        opt_bio_3_69_c: "দ্বি-বিভাজন ব্যাকটেরিয়ার দ্রুত বংশবৃদ্ধি রূপ।",
        opt_bio_3_69_d: "মুকুলোদ্গম ইস্ট ও হাইড্রার অযৌন জনন পদ্ধতি; এতে জিনের পুনর্বিন্যাস হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 61
      },
      proTipShortcut: "বিবর্তনের অন্যতম শ্রেষ্ঠ উপহার = মিয়োসিস!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_70",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "মানবদেহের শুক্রাণু ও ডিম্বাণুতে ক্রোমোজোম সংখ্যা যথাক্রমে কতটি?",
    options: [
      { id: "opt_bio_3_70_a", text: "২৩টি ও ২৩টি", isCorrect: true },
      { id: "opt_bio_3_70_b", text: "৪৬টি ও ৪৬টি", isCorrect: false },
      { id: "opt_bio_3_70_c", text: "২৩ জোড়া ও ২৩ জোড়া", isCorrect: false },
      { id: "opt_bio_3_70_d", text: "৪৪টি ও ২টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২৩টি ও ২৩টি।",
      coreConcept: "মানুষের দেহকোষে ক্রোমোজোম সংখ্যা ৪৬টি (২৩ জোড়া বা 2n)। মিয়োসিসের ফলে জননকোষে (শুক্রাণু ও ডিম্বাণু) ক্রোমোজোম সংখ্যা অর্ধেক অর্থাৎ ২৩টি (হ্যাপ্লয়েড বা n) হয়।",
      distractorAnalysis: {
        opt_bio_3_70_b: "৪৬টি হলো দেহকোষের ক্রোমোজোম সংখ্যা।",
        opt_bio_3_70_c: "২৩ জোড়া মানে ৪৬টি, যা জননকোষে থাকে না।",
        opt_bio_3_70_d: "৪৪টি অটোজোম ও ২টি সেক্স ক্রোমোজোম দেহকোষের বিন্যাস।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      },
      proTipShortcut: "মানুষের গ্যামেট = হ্যাপ্লয়েড ২৩টি ক্রোমোজোম!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_71",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "মিয়োসিস-১ এর অ্যানাফেজ-১ এ কোনটির পৃথকীকরণ ঘটে?",
    options: [
      { id: "opt_bio_3_71_a", text: "হোমোলোগাস ক্রোমোজোম জোড়া", isCorrect: true },
      { id: "opt_bio_3_71_b", text: "সেন্ট্রোমিয়ার দ্বিখণ্ডিত হয়ে সিস্টার ক্রোমাটিড", isCorrect: false },
      { id: "opt_bio_3_71_c", text: "কেবল নিউক্লিওলাস", isCorrect: false },
      { id: "opt_bio_3_71_d", text: "কোষপ্রাচীর", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হোমোলোগাস ক্রোমোজোম জোড়া।",
      coreConcept: "মিয়োসিস-১ এ হোমোলোগাস (সমসংস্থ) ক্রোমোজোম দুটি আলাদা হয়ে দুই মেরুতে যায়, সেন্ট্রোমিয়ার বিভাজিত হয় না। ফলে ক্রোমোজোম সংখ্যা অর্ধেক হয়ে যায়।",
      distractorAnalysis: {
        opt_bio_3_71_b: "সেন্ট্রোমিয়ার দ্বিখণ্ডিত হয়ে সিস্টার ক্রোমাটিড আলাদা হয় মিয়োসিস-২ ও মাইটোসিসে।",
        opt_bio_3_71_c: "নিউক্লিওলাস অ্যানাফেজে থাকে না।",
        opt_bio_3_71_d: "কোষপ্রাচীর সাইটোকাইনেসিসে সংশ্লিষ্ট।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩ (পরিপূরক)",
        pageNumber: 59
      },
      proTipShortcut: "মিয়োসিস-১ = জোড়া ক্রোমোজোমের পৃথকীকরণ (হ্রাস)!"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_72",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "মিয়োসিস না ঘটলে যৌন জননকারী জীবে কী ঘটত?",
    options: [
      { id: "opt_bio_3_72_a", text: "প্রতি প্রজন্মে ক্রোমোজোম সংখ্যা দ্বিগুণ হতো", isCorrect: true },
      { id: "opt_bio_3_72_b", text: "দেহকোষের সংখ্যাবৃদ্ধি বন্ধ হয়ে যেত", isCorrect: false },
      { id: "opt_bio_3_72_c", text: "জননকোষের ক্রোমোজোম সংখ্যা অর্ধেক হতো", isCorrect: false },
      { id: "opt_bio_3_72_d", text: "ক্ষতস্থান আর পূরণ হতো না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রতি প্রজন্মে ক্রোমোজোম সংখ্যা দ্বিগুণ হতো।",
      coreConcept: "মিয়োসিস না হলে 2n গ্যামেট + 2n গ্যামেট = 4n জাইগোট হতো এবং প্রতি প্রজন্মে ক্রোমোজোম দ্বিগুণ হতে থাকত। এতে বংশধরদের মধ্যে আমূল পরিবর্তন ঘটে যেত (পৃষ্ঠা ৬০)।",
      distractorAnalysis: {
        opt_bio_3_72_b: "দেহকোষের সংখ্যাবৃদ্ধি মাইটোসিসের কাজ; মিয়োসিস না হলেও তা চলত।",
        opt_bio_3_72_c: "মিয়োসিস হলেই জননকোষের ক্রোমোজোম সংখ্যা অর্ধেক হয়; না হলে তা দেহকোষের সমান থেকে যেত।",
        opt_bio_3_72_d: "ক্ষতপূরণ মাইটোসিসের কাজ, মিয়োসিসের নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      },
      proTipShortcut: "মিয়োসিস = প্রজাতির ক্রোমোজোমের পরম রক্ষাকবচ!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_73",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "হ্যাপ্লয়েড (n) এবং ডিপ্লয়েড (2n) অবস্থার সঠিক সম্পর্ক কোনটি?",
    options: [
      { id: "opt_bio_3_73_a", text: "শুক্রাণু (n) + ডিম্বাণু (n) = জাইগোট (2n)", isCorrect: true },
      { id: "opt_bio_3_73_b", text: "শুক্রাণু (2n) + ডিম্বাণু (2n) = জাইগোট (2n)", isCorrect: false },
      { id: "opt_bio_3_73_c", text: "শুক্রাণু (n) + ডিম্বাণু (2n) = জাইগোট (n)", isCorrect: false },
      { id: "opt_bio_3_73_d", text: "জাইগোট (n) থেকে দেহকোষ (2n)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শুক্রাণু (n) + ডিম্বাণু (n) = জাইগোট (2n)।",
      coreConcept: "দুটি হ্যাপ্লয়েড (n) গ্যামেটের মিলনের মাধ্যমে ডিপ্লয়েড (2n) জাইগোট তৈরি হয় (পৃষ্ঠা ৬০)।",
      distractorAnalysis: {
        opt_bio_3_73_b: "জননকোষ ডিপ্লয়েড থাকে না।",
        opt_bio_3_73_c: "অসম সেটের মিলন অস্বাভাবিক।",
        opt_bio_3_73_d: "জাইগোট সর্বদা ডিপ্লয়েড (2n)।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      },
      proTipShortcut: "n + n = 2n জীববিজ্ঞানের সর্বজনীন যৌন সূত্র!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_74",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "আলুর মতো উদ্ভিদের ফলন বৃদ্ধিতে মানুষ কেন পলিপ্লয়েড (ক্রোমোজোম সেট বৃদ্ধিপ্রাপ্ত) জাত নির্বাচন করে?",
    options: [
      { id: "opt_bio_3_74_a", text: "এরা আকারে তুলনামূলকভাবে বড় হয়", isCorrect: true },
      { id: "opt_bio_3_74_b", text: "এদের ক্রোমোজোম সংখ্যা কম থাকে", isCorrect: false },
      { id: "opt_bio_3_74_c", text: "এদের দেহকোষ হ্যাপ্লয়েড হয়", isCorrect: false },
      { id: "opt_bio_3_74_d", text: "এদের কোষে মাইটোসিস ঘটে না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এরা আকারে তুলনামূলকভাবে বড় হয়।",
      coreConcept: "পাঠ্যবইয়ের পৃষ্ঠা ৬১ অনুসারে: আমরা ইচ্ছাকৃতভাবে খাদ্য হিসেবে ব্যবহারের জন্য উদ্ভিদের এই জাত বেছে নিই, কারণ তা আকারে তুলনামূলক বড় হয় এবং খাদ্য চাহিদা মেটায়।",
      distractorAnalysis: {
        opt_bio_3_74_b: "এসব জাতে ক্রোমোজোম সেট কমে না, বরং বেড়ে যায়।",
        opt_bio_3_74_c: "হ্যাপ্লয়েড কোষে এক সেট ক্রোমোজোম থাকে; এখানে সেটের সংখ্যা স্বাভাবিকের চেয়ে বেশি।",
        opt_bio_3_74_d: "বৃদ্ধির জন্য এদের কোষেও স্বাভাবিকভাবে মাইটোসিস ঘটে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 61
      },
      proTipShortcut: "পলিপ্লয়েডি = ফল ও কন্দের বৃহৎ আকার ও উচ্চ উৎপাদন!"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_75",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "নিচের কোন উক্তিটি মিয়োসিস কোষ বিভাজনের ক্ষেত্রে মিথ্যা?",
    options: [
      { id: "opt_bio_3_75_a", text: "অপত্য কোষে ক্রোমোজোম সংখ্যা অর্ধেক হয়", isCorrect: false },
      { id: "opt_bio_3_75_b", text: "একটি মাতৃকোষ থেকে ৪টি হ্যাপ্লয়েড কোষ উৎপন্ন হয়", isCorrect: false },
      { id: "opt_bio_3_75_c", text: "দেহকোষের সংখ্যাবৃদ্ধির জন্য এই বিভাজন অপরিহার্য", isCorrect: true },
      { id: "opt_bio_3_75_d", text: "জিনের পুনর্বিন্যাস ঘটিয়ে বৈচিত্র্য সৃষ্টি করে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দেহকোষের সংখ্যাবৃদ্ধির জন্য এই বিভাজন অপরিহার্য।",
      coreConcept: "দেহকোষের সংখ্যাবৃদ্ধি ও ক্ষত নিরাময় মাইটোসিসের কাজ; মিয়োসিসের কাজ জননকোষ তৈরি ও প্রজাতির ক্রোমোজোম সংখ্যা বজায় রাখা।",
      distractorAnalysis: {
        opt_bio_3_75_a: "ক্রোমোজোম অর্ধেক হওয়া মিয়োসিসের সত্য তথ্য।",
        opt_bio_3_75_b: "৪টি হ্যাপ্লয়েড কোষ তৈরি হওয়া মিয়োসিসের সত্য তথ্য।",
        opt_bio_3_75_d: "জিনের পুনর্বিন্যাস মিয়োসিসের সত্য তথ্য।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 59
      },
      proTipShortcut: "দেহকোষ বৃদ্ধি = মাইটোসিস (মিয়োসিস নয়)!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_76",
    topicId: "top_ssc_biology_ch3_5",
    type: "CQ_CREATIVE",
    stem: "জাবিন একটি বিজ্ঞান সাময়িকীতে পড়ল, ব্যাঙের প্রজাতি Xenopus tropicalis-এর সম্পূর্ণ ক্রোমোজোম সেট দ্বিগুণ হয়ে আকারে বড় নতুন প্রজাতি Xenopus laevis-এর উৎপত্তি হয়েছে। প্রবন্ধে আরও লেখা ছিল, যৌন জননকারী জীবে মিয়োসিসের কারণেই সন্তান-সন্ততির মধ্যে নতুন বৈশিষ্ট্যের সমন্বয় দেখা যায়।",
    options: null,
    explanation: {
      directAnswer: "গ: ক্রোমোজোম সেট হঠাৎ দ্বিগুণ হয়ে X. tropicalis থেকে X. laevis এসেছে। ঘ: মিয়োসিসে জিনের পুনর্বিন্যাসে বৈচিত্র্য আসে, যা পরিবর্তিত পরিবেশে প্রজাতির টিকে থাকার সম্ভাবনা বাড়ায়।",
      coreConcept: "পলিপ্লয়েডি দ্বারা প্রজাতি সৃষ্টি এবং মিয়োসিস দ্বারা জেনেটিক রিকম্বিনেশন ও অভিযোজন ক্ষমতা বৃদ্ধি।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 61
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "একই প্রজাতির সদস্যদের জিনগত ভিন্নতা বললে ১" },
      kha: { mark: 2, criteria: "ক্রোমোজোম সংখ্যা অর্ধেক হওয়া ১; দুবার নিউক্লিয়াস বিভাজনের ব্যাখ্যা ১" },
      ga: { mark: 3, criteria: "সেট দ্বিগুণ হওয়া ১; দুই প্রজাতির সঠিক সম্পর্ক ১; নতুন প্রজাতির উদ্ভব ব্যাখ্যা ১" },
      gha: { mark: 4, criteria: "জিনের পুনর্বিন্যাস ও বৈচিত্র্য ১; কম ও বেশি বৈচিত্র্যের তুলনা ২; সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_77",
    topicId: "top_ssc_biology_ch3_5",
    type: "CQ_CREATIVE",
    stem: "বংশগতিবিদ ড. হাসান একটি সপুষ্পক উদ্ভিদের পরাগরেণু এবং মূলের অগ্রভাগের কোষ নিয়ে গবেষণা করছিলেন। তিনি দেখলেন, পরাগরেণুতে ক্রোমোজোম সংখ্যা ২৩ হলেও মূলের অগ্রভাগের কোষে ক্রোমোজোম সংখ্যা ৪৬।",
    options: null,
    explanation: {
      directAnswer: "গ: পরাগরেণু মিয়োসিসে তৈরি বলে n = ২৩, মূলের কোষ মাইটোসিসে তৈরি বলে 2n = ৪৬। ঘ: মাইটোসিস দেহ গড়ে, মিয়োসিস গ্যামেটে ক্রোমোজোম অর্ধেক করে; নিষেকে আবার ৪৬ হয়ে সমতা রক্ষা পায়।",
      coreConcept: "হ্যাপ্লয়েড গ্যামেট ও ডিপ্লয়েড দেহকোষের বিভাজন পার্থক্য এবং ক্রোমোজোম সমতা রক্ষা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "দুই সেট (2n) ক্রোমোজোম থাকার কথা লিখলে ১" },
      kha: { mark: 2, criteria: "মাইটোসিসের অনুরূপ সমবিভাজন ১; ক্রোমোজোম সংখ্যা অপরিবর্তিত থাকা ১" },
      ga: { mark: 3, criteria: "দুই কোষের বিভাজন শনাক্ত ১; ৪৬ ও ২৩ হওয়ার কারণ ২" },
      gha: { mark: 4, criteria: "মাইটোসিসের ভূমিকা ১; মিয়োসিসের ভূমিকা ১; নিষেকে ২৩ + ২৩ = ৪৬ ১; সমন্বিত সিদ্ধান্ত ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Textbook Exercise Questions (পৃষ্ঠা ৬২–৬৩) [top_ssc_biology_ch3_2 / ch3_5]
  // =========================================================================
  {
    id: "q_bio_3_78",
    topicId: "top_ssc_biology_ch3_2",
    type: "MCQ",
    stem: "পাঠ্যবই পৃষ্ঠা ৬২ (নমুনা প্রশ্ন ১): মাইটোসিস কোষ বিভাজনের কোন ধাপে নিউক্লিয়াস আকারে বড় হয়?",
    options: [
      { id: "opt_bio_3_78_a", text: "প্রোফেজ", isCorrect: true },
      { id: "opt_bio_3_78_b", text: "মেটাফেজ", isCorrect: false },
      { id: "opt_bio_3_78_c", text: "অ্যানাফেজ", isCorrect: false },
      { id: "opt_bio_3_78_d", text: "টেলোফেজ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রোফেজ।",
      coreConcept: "পাঠ্যবইয়ের পৃষ্ঠা ৫৩ ও ৬২ অনুসারে: প্রোফেজ হলো মাইটোসিসের প্রথম পর্যায়, এ পর্যায়ে কোষের নিউক্লিয়াস আকারে বড় হয়।",
      distractorAnalysis: {
        opt_bio_3_78_b: "মেটাফেজে নিউক্লিয়াস সম্পূর্ণ বিলুপ্ত থাকে।",
        opt_bio_3_78_c: "অ্যানাফেজে কোনো সুনির্দিষ্ট নিউক্লিয়াস থাকে না।",
        opt_bio_3_78_d: "টেলোফেজে দুটি ছোট অপত্য নিউক্লিয়াস নতুন তৈরি হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 62
      },
      proTipShortcut: "প্রোফেজ = নিউক্লিয়াস আকারে সবচেয়ে বড় হয়!"
    },
    difficulty: "EASY",
    boardSource: "পাঠ্যবই নমুনা প্রশ্ন ১",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_79",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "পাঠ্যবই পৃষ্ঠা ৬২ (নমুনা প্রশ্ন ২): মিয়োসিস কোষ বিভাজনে—\ni. ক্রোমোজোম সংখ্যার পরিবর্তন ঘটে\nii. হ্যাপ্লয়েড সংখ্যক গ্যামেট তৈরি হয়\niii. জীবের দৈহিক বৃদ্ধি ঘটে\nনিচের কোনটি সঠিক?",
    options: [
      { id: "opt_bio_3_79_a", text: "i ও ii", isCorrect: true },
      { id: "opt_bio_3_79_b", text: "i ও iii", isCorrect: false },
      { id: "opt_bio_3_79_c", text: "ii ও iii", isCorrect: false },
      { id: "opt_bio_3_79_d", text: "i, ii ও iii", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: i ও ii।",
      coreConcept: "মিয়োসিসে ক্রোমোজোম হ্রাস পেয়ে অর্ধেক হয় এবং হ্যাপ্লয়েড গ্যামেট তৈরি হয়। কিন্তু জীবের দৈহিক বৃদ্ধি ঘটে মাইটোসিসের মাধ্যমে (iii ভুল)।",
      distractorAnalysis: {
        opt_bio_3_79_b: "iii ভুল কারণ দৈহিক বৃদ্ধি মাইটোসিসের কাজ।",
        opt_bio_3_79_c: "iii ভুল থাকায় এটি গ্রহণযোগ্য নয়।",
        opt_bio_3_79_d: "iii ভুল থাকায় সবকটি সঠিক নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 62
      },
      proTipShortcut: "দৈহিক বৃদ্ধি = মাইটোসিস; গ্যামেট = মিয়োসিস।"
    },
    difficulty: "MEDIUM",
    boardSource: "পাঠ্যবই নমুনা প্রশ্ন ২",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_80",
    topicId: "top_ssc_biology_ch3_2",
    type: "MCQ",
    stem: "পাঠ্যবই পৃষ্ঠা ৬২ (নমুনা প্রশ্ন ৩): চিত্র-A তে ১টি মাতৃকোষ থেকে ২টি অপত্য কোষ তৈরি দেখানো হয়েছে। A চিত্রের কোষ বিভাজনে—\ni. মাতৃকোষ ও নতুন সৃষ্ট কোষ সমগুণ সম্পন্ন থাকে\nii. নতুন কোষে ক্রোমোজোম সংখ্যা মাতৃকোষের অর্ধেক থাকে\niii. ক্রোমোজোম মাত্র একবার বিভাজিত হয়\nনিচের কোনটি সঠিক?",
    options: [
      { id: "opt_bio_3_80_a", text: "i ও ii", isCorrect: false },
      { id: "opt_bio_3_80_b", text: "i ও iii", isCorrect: true },
      { id: "opt_bio_3_80_c", text: "ii ও iii", isCorrect: false },
      { id: "opt_bio_3_80_d", text: "i, ii ও iii", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: i ও iii।",
      coreConcept: "চিত্র A নির্দেশ করে মাইটোসিস কোষ বিভাজন। মাইটোসিসে মাতৃকোষ ও অপত্য কোষ সমগুণসম্পন্ন থাকে এবং ক্রোমোজোম একবার বিভাজিত হয়। ক্রোমোজোম অর্ধেক থাকে না (ii ভুল)।",
      distractorAnalysis: {
        opt_bio_3_80_a: "ii ভুল কারণ ক্রোমোজোম মাইটোসিসে অর্ধেক হয় না।",
        opt_bio_3_80_c: "ii ভুল।",
        opt_bio_3_80_d: "ii ভুল থাকায় i, ii ও iii সঠিক নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২ ও নমুনা প্রশ্ন",
        pageNumber: 62
      },
      proTipShortcut: "চিত্র A = মাইটোসিস = ১টি থেকে ২টি সমগুণ কোষ!"
    },
    difficulty: "MEDIUM",
    boardSource: "পাঠ্যবই নমুনা প্রশ্ন ৩",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_81",
    topicId: "top_ssc_biology_ch3_5",
    type: "MCQ",
    stem: "পাঠ্যবই পৃষ্ঠা ৬৩ (নমুনা প্রশ্ন ৪): B চিত্রের বিভাজন (১টি কোষ থেকে ৪টি অপত্য কোষ সৃষ্টি) A চিত্রের বিভাজন (মাইটোসিস) থেকে ব্যতিক্রম, কারণ—",
    options: [
      { id: "opt_bio_3_81_a", text: "B তে নিউক্লিয়াসের বিভাজন একবার হলেও A তে দুইবার ঘটে", isCorrect: false },
      { id: "opt_bio_3_81_b", text: "B জীবের গুণগত স্থিতিশীলতা বজায় রাখলেও A বৈচিত্র্য সৃষ্টি করে", isCorrect: false },
      { id: "opt_bio_3_81_c", text: "B দেহকোষে সংঘটিত হলেও A জনন মাতৃকোষে সংঘটিত হয়", isCorrect: false },
      { id: "opt_bio_3_81_d", text: "B তে সৃষ্ট অপত্য কোষের ক্রোমোজোম সংখ্যা A এর অর্ধেক", isCorrect: true }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: B তে সৃষ্ট অপত্য কোষের ক্রোমোজোম সংখ্যা A এর অর্ধেক।",
      coreConcept: "B নির্দেশ করে মিয়োসিস বিভাজন যেখানে ৪টি হ্যাপ্লয়েড (n) কোষ উৎপন্ন হয়। ফলে B এর ক্রোমোজোম সংখ্যা মাইটোসিসে সৃষ্ট A এর (2n) অর্ধেক হয়।",
      distractorAnalysis: {
        opt_bio_3_81_a: "ভুল, B তে (মিয়োসিস) নিউক্লিয়াস দুবার বিভক্ত হয়।",
        opt_bio_3_81_b: "ভুল, B (মিয়োসিস) বৈচিত্র্য আনে এবং A স্থিতিশীলতা রক্ষা করে।",
        opt_bio_3_81_c: "ভুল, B জনন মাতৃকোষে ঘটে এবং A দেহকোষে ঘটে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩ ও নমুনা প্রশ্ন",
        pageNumber: 63
      },
      proTipShortcut: "B (মিয়োসিস) এর ক্রোমোজোম = A (মাইটোসিস) এর ক্রোমোজোমের অর্ধেক!"
    },
    difficulty: "MEDIUM",
    boardSource: "পাঠ্যবই নমুনা প্রশ্ন ৪",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_82",
    topicId: "top_ssc_biology_ch3_2",
    type: "MCQ",
    stem: "মাইটোসিসের প্রোফেজে ক্রোমোজোমগুলো কুণ্ডলিত অবস্থায় থাকার কারণে কোনটি ঘটে?",
    options: [
      { id: "opt_bio_3_82_a", text: "এদের সংখ্যা গণনা করা যায় না", isCorrect: true },
      { id: "opt_bio_3_82_b", text: "এরা দুই মেরুতে পৌঁছে যায়", isCorrect: false },
      { id: "opt_bio_3_82_c", text: "এদের সেন্ট্রোমিয়ার বিভক্ত হয়ে যায়", isCorrect: false },
      { id: "opt_bio_3_82_d", text: "এরা বিষুবীয় অঞ্চলে সারিবদ্ধ হয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এদের সংখ্যা গণনা করা যায় না।",
      coreConcept: "প্রোফেজে ক্রোমোজোমগুলো কুণ্ডলিত অবস্থায় একে অন্যের সাথে জড়িয়ে থাকে, তাই এদের সংখ্যা গোনা যায় না (পৃষ্ঠা ৫৩)।",
      distractorAnalysis: {
        opt_bio_3_82_b: "মেরুতে পৌঁছানো অ্যানাফেজের শেষ দিকের ঘটনা।",
        opt_bio_3_82_c: "সেন্ট্রোমিয়ার পুরোপুরি বিভক্ত হয় অ্যানাফেজে; প্রোফেজে তা অবিভক্ত থাকে।",
        opt_bio_3_82_d: "বিষুবীয় অঞ্চলে সারিবদ্ধ হওয়া মেটাফেজের বৈশিষ্ট্য।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 53
      },
      proTipShortcut: "কুণ্ডলিত থাকে বলে প্রোফেজে ক্রোমোজোম গোনা অসম্ভব!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_83",
    topicId: "top_ssc_biology_ch3_2",
    type: "MCQ",
    stem: "টেলোফেজ দশার ক্ষেত্রে কোনটি ঘটে না?",
    options: [
      { id: "opt_bio_3_83_a", text: "নিউক্লিওলাসের পুনর্গঠন ঘটে", isCorrect: false },
      { id: "opt_bio_3_83_b", text: "নিউক্লিয়ার মেমব্রেন পুনরায় গঠিত হয়", isCorrect: false },
      { id: "opt_bio_3_83_c", text: "স্পিন্ডল তন্তু আরও দৃঢ় ও স্থায়ী হয়", isCorrect: true },
      { id: "opt_bio_3_83_d", text: "ক্রোমোজোমগুলো লম্বা ও সরু হতে থাকে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: স্পিন্ডল তন্তু আরও দৃঢ় ও স্থায়ী হয়।",
      coreConcept: "টেলোফেজ পর্যায়ে স্পিন্ডল যন্ত্রের কাঠামো ধীরে ধীরে ভেঙে পড়ে এবং এর তন্তুগুলো ক্রমান্বয়ে অদৃশ্য হয়ে যায় (পৃষ্ঠা ৫৬)।",
      distractorAnalysis: {
        opt_bio_3_83_a: "নিউক্লিওলাসের পুনর্গঠন সত্য ঘটনা।",
        opt_bio_3_83_b: "নিউক্লিয়ার মেমব্রেন সৃষ্টি সত্য ঘটনা।",
        opt_bio_3_83_d: "ক্রোমোজোম লম্বা ও সরু হওয়া সত্য ঘটনা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.২.১",
        pageNumber: 56
      },
      proTipShortcut: "টেলোফেজে স্পিন্ডল যন্ত্র ভেঙে গুঁড়িয়ে বিলুপ্ত হয়ে যায়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_84",
    topicId: "top_ssc_biology_ch3_5",
    type: "CQ_CREATIVE",
    stem: "একটি কৃষি গবেষণা কেন্দ্রে বিজ্ঞানীরা উন্নত জাতের আলু উদ্ভাবন করতে গিয়ে এর ক্রোমোজোম সেট দ্বিগুণ করলেন। দেখা গেল, উদ্ভাবিত আলুর কন্দ সাধারণ জাতের চেয়ে বড়। একজন কৃষিবিদ বললেন, “প্রকৃতিতে জেনোপাস ব্যাঙের ক্ষেত্রেও ক্রোমোজোম সেট বেড়ে নতুন প্রজাতির উদ্ভব ঘটেছে।”",
    options: null,
    explanation: {
      directAnswer: "গ: ক্রোমোজোম সেট বাড়লে ফসলের আকার বড় হয়, যা বাড়তি খাদ্যচাহিদা মেটাতে সহায়ক। ঘ: X. tropicalis থেকে X. laevis-এর উদ্ভব প্রমাণ করে, সেট দ্বিগুণ হয়ে নতুন প্রজাতি আসতে পারে; তবে নিয়মিত বৈচিত্র্যের উৎস মিয়োসিস।",
      coreConcept: "ক্রোমোজোম সংখ্যা দ্বিগুণ হয়ে নতুন প্রজাতির উদ্ভব এবং খাদ্য উৎপাদনে এর প্রয়োগ।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 61
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "জনন মাতৃকোষের কথা লিখলে ১" },
      kha: { mark: 2, criteria: "মিয়োসিসে ক্রোমোজোম অর্ধেক হওয়া ১; জাইগোটে সংখ্যা ঠিক রাখার যুক্তি ১" },
      ga: { mark: 3, criteria: "সেট বৃদ্ধিতে আকার বড় হওয়া ১; খাদ্যচাহিদা মেটানো ১; উদ্দীপকের সাথে সংযোগ ১" },
      gha: { mark: 4, criteria: "জেনোপাসের উদাহরণ ২; মিয়োসিসের সাথে তুলনা ১; যুক্তিসহ সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_CQ_05",
    topicId: "top_ssc_biology_ch3_5",
    type: "CQ_CREATIVE",
    stem: "বিজ্ঞান গবেষক ড. জামিল দুটি ভিন্ন জাতের আলু নিয়ে পরীক্ষা করলেন। প্রথম জাতটির দেহকোষে সাধারণ সংখ্যক ক্রোমোজোম বিদ্যমান, যার কন্দ আকারে মাঝারি। দ্বিতীয় জাতটিতে ক্রোমোজোম সেট সম্পূর্ণ দ্বিগুণ হয়ে নতুন পলিপ্লয়েড জাত সৃষ্টি হয়েছে, যার কন্দ আকারে প্রায় দ্বিগুণ এবং উৎপাদন ক্ষমতা অনেক বেশি। তিনি জানালেন, “প্রাণীজগতের ব্যাঙের প্রজাতিতেও এইরূপ ক্রোমোজোম সেট দ্বিগুণ হওয়ার প্রাকৃতিক প্রমাণ রয়েছে।”",
    options: null,
    explanation: {
      directAnswer: "গ: X. tropicalis-এর সম্পূর্ণ ক্রোমোজোম সেট দ্বিগুণ হয়ে X. laevis হয়েছে। ঘ: ক্রোমোজোম সেট বৃদ্ধি নতুন প্রজাতি ও উন্নত জাত দেয়; তবে 'অনন্য' নয়, কারণ মিয়োসিসও বৈচিত্র্যের বড় উৎস।",
      coreConcept: "ক্রোমোজোম সেট দ্বিগুণ হওয়া (পলিপ্লয়েডি), খাদ্য চাহিদা পূরণে এর উপযোগিতা এবং প্রজাতি সৃষ্টির মেকানিজম।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 61
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "দুইয়ের বেশি সম্পূর্ণ ক্রোমোজোম সেট থাকার কথা লিখলে ১" },
      kha: { mark: 2, criteria: "আকার বড় হওয়া ১; ফলন ও খাদ্যচাহিদার যুক্তি ১" },
      ga: { mark: 3, criteria: "দুই প্রজাতির নাম ও সম্পর্ক ১; সম্পূর্ণ সেট দ্বিগুণ হওয়া ১; আলুর সাথে মিল ১" },
      gha: { mark: 4, criteria: "নতুন প্রজাতি ১; উন্নত জাত ১; মিয়োসিসের বৈচিত্র্যের সাথে তুলনা ১; সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_3_CQ_06",
    topicId: "top_ssc_biology_ch3_5",
    type: "CQ_CREATIVE",
    stem: "যৌন প্রজননকারী জীবের ক্ষেত্রে দেখা যায় পিতা ও মাতা উভয়ের দেহকোষে ৪৬টি করে ক্রোমোজোম রয়েছে। কিন্তু তাদের মিলনে সৃষ্ট সন্তানের দেহকোষেও অবিকল ৪৬টি ক্রোমোজোমই পাওয়া যায়। অন্যদিকে একই পিতা-মাতার তিন সন্তানের মুখের গড়ন ও চুল ভিন্ন রূপ ধারণ করেছে।",
    options: null,
    explanation: {
      directAnswer: "গ: মিয়োসিসে গ্যামেটে ২৩টি এবং নিষেকে ২৩ + ২৩ = ৪৬টি ক্রোমোজোম হয়। ঘ: মিয়োসিসে জিনের পুনর্বিন্যাস হওয়ায় প্রতিটি গ্যামেট আলাদা, তাই ভাইবোনেরা ভিন্ন; উক্তিটি যথার্থ।",
      coreConcept: "মিয়োসিসের মাধ্যমে প্রজাতির ক্রোমোজোম সংখ্যা ধ্রুব রাখা এবং জেনেটিক বৈচিত্র্য নিশ্চিতকরণ।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "তৃতীয় অধ্যায়: কোষ বিভাজন · ৩.৩",
        pageNumber: 60
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "একই প্রজাতির সদস্যদের জিনগত ভিন্নতা বললে ১" },
      kha: { mark: 2, criteria: "গ্যামেটে ক্রোমোজোম অর্ধেক রাখার প্রয়োজন ১; মাইটোসিস হলে জাইগোটে দ্বিগুণ হওয়ার যুক্তি ১" },
      ga: { mark: 3, criteria: "মিয়োসিসে ২৩ ১; নিষেকে ৪৬ ১; সঠিক সমীকরণ ১" },
      gha: { mark: 4, criteria: "জিনের পুনর্বিন্যাস ১; ভিন্ন গ্যামেটের মিলন ১; মাইটোসিসের সাথে তুলনা ১; সিদ্ধান্ত ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
