import { ContentStatus } from "@prisma/client";
import type { QuestionData } from "./seed-chapter-7-questions";

export const biologyChapter5QuestionsBatch1: QuestionData[] = [
  // -------------------------------------------------------------------------
  // TOPIC 5.1: উদ্ভিদের খনিজ পুষ্টি ও অভাবজনিত লক্ষণ (MCQs 01-12, CQs 01-03)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_01",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "উদ্ভিদের স্বাভাবিক বৃদ্ধির জন্য কতটি অজৈব খনিজ উপাদান অত্যাবশ্যকীয় (Essential elements)?",
    options: [
      { id: "opt_bio_5_01_a", text: "৯টি", isCorrect: false },
      { id: "opt_bio_5_01_b", text: "১৬টি", isCorrect: true },
      { id: "opt_bio_5_01_c", text: "২০টি", isCorrect: false },
      { id: "opt_bio_5_01_d", text: "৬০টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১৬টি।",
      coreConcept: "উদ্ভিদদেহে প্রায় ৬০টি অজৈব মৌল পাওয়া গেলেও কেবল ১৬টি উপাদান তাদের স্বাভাবিক জীবনচক্র ও বৃদ্ধির জন্য একান্ত অপরিহার্য।",
      distractorAnalysis: {
        opt_bio_5_01_a: "৯টি হলো ম্যাক্রোনিউট্রিয়েন্টের সংখ্যা; সঙ্গে ৭টি মাইক্রোনিউট্রিয়েন্ট যোগ করলে মোট ১৬টি হয়।",
        opt_bio_5_01_c: "২০টি হলো প্রোটিন গঠনকারী প্রাকৃতিক অ্যামাইনো এসিডের সংখ্যা।",
        opt_bio_5_01_d: "৬০টি হলো উদ্ভিদদেহে শনাক্তকৃত মোট অজৈব উপাদানের আনুমানিক সংখ্যা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 86
      },
      proTipShortcut: "মনে রাখো: ৬০টির মধ্যে ১৬টি অত্যাবশ্যকীয় (৯টি ম্যাক্রো + ৭টি মাইক্রো)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_02",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "নিচের কোন গ্রুপটির সবকটি উপাদানই উদ্ভিদের ম্যাক্রোনিউট্রিয়েন্ট (Macronutrients)?",
    options: [
      { id: "opt_bio_5_02_a", text: "N, K, P, Ca, Mg, C, H, O, S", isCorrect: true },
      { id: "opt_bio_5_02_b", text: "Zn, Mn, Mo, B, Cu, Cl, Fe", isCorrect: false },
      { id: "opt_bio_5_02_c", text: "N, P, K, Ca, Mg, S, Zn, Mn, Mo", isCorrect: false },
      { id: "opt_bio_5_02_d", text: "N, P, K, C, H, O, S, Ca, Fe", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: N, K, P, Ca, Mg, C, H, O, S।",
      coreConcept: "উদ্ভিদের স্বাভাবিক বৃদ্ধির জন্য যে ৯টি উপাদান বেশি পরিমাণে দরকার হয় সেগুলো ম্যাক্রোনিউট্রিয়েন্ট: N, K, P, Ca, Mg, C, H, O ও S।",
      distractorAnalysis: {
        opt_bio_5_02_b: "এই ৭টি উপাদান হলো মাইক্রোনিউট্রিয়েন্ট; অত্যন্ত সামান্য পরিমাণে লাগে।",
        opt_bio_5_02_c: "Zn, Mn ও Mo মাইক্রো উপাদান, তাই পুরো গ্রুপটি ম্যাক্রো নয়।",
        opt_bio_5_02_d: "লৌহ (Fe) মাইক্রো উপাদানের দলে পড়ে, তাই পুরো গ্রুপটি ম্যাক্রো নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 86
      },
      proTipShortcut: "মনে রাখো: C. HOPKNS CaMg = C, H, O, P, K, N, S, Ca, Mg (৯টি)। লৌহ (Fe) এতে নেই।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_03",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "ক্লোরোফিল অণুর কেন্দ্রীয় পরমাণু হিসেবে কোন খনিজ উপাদানটি থাকে?",
    options: [
      { id: "opt_bio_5_03_a", text: "লৌহ (Fe²⁺)", isCorrect: false },
      { id: "opt_bio_5_03_b", text: "ম্যাগনেসিয়াম (Mg²⁺)", isCorrect: true },
      { id: "opt_bio_5_03_c", text: "ক্যালসিয়াম (Ca²⁺)", isCorrect: false },
      { id: "opt_bio_5_03_d", text: "পটাশিয়াম (K⁺)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ম্যাগনেসিয়াম (Mg²⁺)।",
      coreConcept: "সবুজ বর্ণকণিকা ক্লোরোফিলের পোরফাইরিন বলয়ের কেন্দ্রস্থলে ম্যাগনেসিয়াম পরমাণু অবস্থান করে।",
      distractorAnalysis: {
        opt_bio_5_03_a: "লৌহ সাইটোক্রোম ও হিমোগ্লোবিনের কেন্দ্রে থাকে এবং ক্লোরোফিল সংশ্লেষে অনুঘটক হিসেবে কাজ করে।",
        opt_bio_5_03_c: "ক্যালসিয়াম কোষপ্রাচীরের মধ্যপর্দা গঠন করে।",
        opt_bio_5_03_d: "পটাশিয়াম কোষের অভিস্রবণ ও পত্ররন্ধ্র খোলা-বন্ধ নিয়ন্ত্রণ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 87
      },
      proTipShortcut: "রক্তের হিমোগ্লোবিনে থাকে Fe, আর উদ্ভিদের ক্লোরোফিলে থাকে Mg।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_04",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "মাটিতে নাইট্রোজেনের ঘাটতি হলে উদ্ভিদের পাতায় কোন লক্ষণটি প্রকাশ পায়?",
    options: [
      { id: "opt_bio_5_04_a", text: "পাতা বেগুনি বা তামাটে বর্ণ ধারণ করে", isCorrect: false },
      { id: "opt_bio_5_04_b", text: "ক্লোরোফিল কমে পাতা হলুদ হয়ে যায় (ক্লোরোসিস)", isCorrect: true },
      { id: "opt_bio_5_04_c", text: "পাতার কিনারা পুড়ে যাওয়ার মতো বাদামি হয়", isCorrect: false },
      { id: "opt_bio_5_04_d", text: "কাণ্ড খসখসে হয়ে ফেটে যায় ও পাতা বিকৃত হয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্লোরোফিল কমে পাতা হলুদ হয়ে যায় (ক্লোরোসিস)।",
      coreConcept: "নাইট্রোজেন ক্লোরোফিলের অত্যাবশ্যকীয় উপাদান। এর অভাবে ক্লোরোফিল সৃষ্টিতে বিঘ্ন ঘটে, পাতার সবুজ রং হালকা হতে হতে একসময় হলুদ হয়ে যায়। একে ক্লোরোসিস বলে।",
      distractorAnalysis: {
        opt_bio_5_04_a: "পাতা বেগুনি বা তামাটে হওয়া ফসফরাসের (P) অভাবজনিত লক্ষণ।",
        opt_bio_5_04_c: "পাতার কিনারা পুড়ে যাওয়ার মতো বাদামি হওয়া পটাশিয়ামের (K) অভাবজনিত লক্ষণ।",
        opt_bio_5_04_d: "কাণ্ড খসখসে হয়ে ফেটে যাওয়া ও কচি পাতা বিকৃত হওয়া বোরনের (B) অভাবজনিত লক্ষণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 88
      },
      proTipShortcut: "N = ক্লোরোসিস (হলুদ পাতা); P = Purple/তামাটে পাতা; K = কিনারা পোড়া বাদামি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_05",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "ফসফরাসের (P) অভাবে উদ্ভিদের পাতায় বিশেষ কোন পরিবর্তন লক্ষ্য করা যায়?",
    options: [
      { id: "opt_bio_5_05_a", text: "পাতা বেগুনি রং ধারণ করে", isCorrect: true },
      { id: "opt_bio_5_05_b", text: "পাতার কিনারা পুড়ে বাদামি হয়", isCorrect: false },
      { id: "opt_bio_5_05_c", text: "শীর্ষ থেকে টিস্যু মরতে থাকে", isCorrect: false },
      { id: "opt_bio_5_05_d", text: "কচি পাতা বিকৃত হয়ে যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পাতা বেগুনি রং ধারণ করে।",
      coreConcept: "ফসফরাসের অভাবে পাতা বেগুনি হয়ে যায়, পাতায় মৃত অঞ্চল সৃষ্টি হয়, পাতা-ফুল-ফল ঝরে যেতে পারে এবং উদ্ভিদ খর্বাকার হয়।",
      distractorAnalysis: {
        opt_bio_5_05_b: "কিনারায় পুড়ে যাওয়ার মতো বাদামি রং পটাশিয়ামের (K) অভাবজনিত লক্ষণ।",
        opt_bio_5_05_c: "মূল, কাণ্ড ও পাতার শীর্ষ থেকে টিস্যু মরা (ডাইব্যাক) সালফারের (S) অভাবে হয়।",
        opt_bio_5_05_d: "কচি পাতা বিকৃত হওয়া বোরনের (B) অভাবজনিত লক্ষণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 88
      },
      proTipShortcut: "P ফর Phosphorus, P ফর Purple (বেগুনি) পাতা।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_06",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "পাতার শীর্ষ ও কিনারা হলুদ হয়ে পরে বাদামি বা পুড়ে যাওয়ার মতো বর্ণ (Marginal scorch) হয় কোন উপাদানের অভাবে?",
    options: [
      { id: "opt_bio_5_06_a", text: "পটাশিয়াম (K)", isCorrect: true },
      { id: "opt_bio_5_06_b", text: "ম্যাগনেসিয়াম (Mg)", isCorrect: false },
      { id: "opt_bio_5_06_c", text: "লৌহ (Fe)", isCorrect: false },
      { id: "opt_bio_5_06_d", text: "নাইট্রোজেন (N)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পটাশিয়াম (K)।",
      coreConcept: "পটাশিয়ামের ঘাটতিতে পাতার প্রান্তিক কোষগুলো পানিশূন্য হয়ে মারা যায়, ফলে পাতার কিনারা ও শীর্ষ বাদামি পুড়ে যাওয়ার মতো রূপ নেয় এবং শীর্ষ মুকুল নষ্ট হয়।",
      distractorAnalysis: {
        opt_bio_5_06_b: "ম্যাগনেসিয়ামের অভাবে আন্তঃশিরা ক্লোরোসিস দেখা যায়।",
        opt_bio_5_06_c: "লৌহের অভাবে কচি পাতায় ক্লোরোসিস হয়।",
        opt_bio_5_06_d: "নাইট্রোজেনের অভাবে সমগ্র পাতা সমানভাবে হলুদ হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 88
      },
      proTipShortcut: "পটাশিয়াম = পাতার কিনারা পোড়া বাদামি (Marginal necrosis)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_07",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "উদ্ভিদের কাণ্ডের ডগা শুকিয়ে মরে যাওয়া বা ডাই-ব্যাক (Die-back) রোগ হয় কোনটির অভাবে?",
    options: [
      { id: "opt_bio_5_07_a", text: "সালফার (S)", isCorrect: true },
      { id: "opt_bio_5_07_b", text: "ফসফরাস (P)", isCorrect: false },
      { id: "opt_bio_5_07_c", text: "ক্যালসিয়াম (Ca)", isCorrect: false },
      { id: "opt_bio_5_07_d", text: "দস্তা (Zn)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সালফার (S)।",
      coreConcept: "সালফারের অভাবে মূল, কাণ্ড ও পাতার শীর্ষ থেকে শুরু করে পর্যায়ক্রমে টিস্যু মারা যেতে থাকে, একে ডাইব্যাক (dieback) বলে। কচি পাতায় বেশি ক্লোরোসিস হয়।",
      distractorAnalysis: {
        opt_bio_5_07_b: "ফসফরাস অভাবে পাতা বেগুনি হয়।",
        opt_bio_5_07_c: "ক্যালসিয়াম অভাবে কচি পাতা কুঁকড়ে যায়।",
        opt_bio_5_07_d: "দস্তার অভাবে ক্লোরোসিস হতে পারে, কিন্তু ডাইব্যাক সালফারের অভাবজনিত লক্ষণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 89
      },
      proTipShortcut: "সালফার (S) = Shoot Die-back (ডগার মৃত্যু)।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_08",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "কচি পাতার বৃদ্ধি ব্যাহত হওয়া, পাতা বিকৃত হওয়া এবং কান্ড ফেটে যাওয়া কোন উপাদানের ঘাটতি নির্দেশ করে?",
    options: [
      { id: "opt_bio_5_08_a", text: "বোরন (B)", isCorrect: true },
      { id: "opt_bio_5_08_b", text: "ক্লোরিন (Cl)", isCorrect: false },
      { id: "opt_bio_5_08_c", text: "পটাশিয়াম (K)", isCorrect: false },
      { id: "opt_bio_5_08_d", text: "নাইট্রোজেন (N)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বোরন (B)।",
      coreConcept: "বোরন কোষপ্রাচীরকে দৃঢ়তা দেয়। এর অভাবে বর্ধনশীল অগ্রভাগ মরে যায়, কচি পাতা বিকৃত হয়, কাণ্ড খসখসে হয়ে ফেটে যায় এবং ফুলের কুঁড়ির জন্ম ব্যাহত হয়।",
      distractorAnalysis: {
        opt_bio_5_08_b: "ক্লোরিন সুগারবিটের মূল ও কাণ্ডের বৃদ্ধির জন্য প্রয়োজন।",
        opt_bio_5_08_c: "পটাশিয়াম পত্ররন্ধ্র নিয়ন্ত্রণ করে।",
        opt_bio_5_08_d: "নাইট্রোজেন সার্বিক দৈহিক বৃদ্ধি নিয়ন্ত্রণ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 89
      },
      proTipShortcut: "বোরন (B) = বিকৃত পাতা ও কান্ড ফেটে যাওয়া।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_09",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "উদ্ভিদ মাটি থেকে নাইট্রোজেন কোন আয়ন রূপে শোষণ করে?",
    options: [
      { id: "opt_bio_5_09_a", text: "NO₃⁻ ও NH₄⁺", isCorrect: true },
      { id: "opt_bio_5_09_b", text: "NO₂⁻ ও N₃⁻", isCorrect: false },
      { id: "opt_bio_5_09_c", text: "আণবিক N₂ গ্যাস", isCorrect: false },
      { id: "opt_bio_5_09_d", text: "N₂O গ্যাস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: NO₃⁻ ও NH₄⁺।",
      coreConcept: "উদ্ভিদ বাতাস থেকে সরাসরি N₂ গ্যাস নিতে পারে না; মাটিস্থ দ্রবণ থেকে নাইট্রেট অ্যানায়ন ও অ্যামোনিয়াম ক্যাটায়ন রূপে মূল দিয়ে গ্রহণ করে।",
      distractorAnalysis: {
        opt_bio_5_09_b: "এগুলো উদ্ভিদের নাইট্রোজেন গ্রহণের স্বাভাবিক রূপ নয়।",
        opt_bio_5_09_c: "উদ্ভিদ সরাসরি বায়বীয় নাইট্রোজেন শোষণ করতে পারে না (লেগিউম জাতীয় মূলের নডিউলে ব্যাকটেরিয়া এটি সংবন্ধন করে)।",
        opt_bio_5_09_d: "নাইট্রাস অক্সাইড একটি গ্যাস, আয়ন নয়; উদ্ভিদ একে পুষ্টি হিসেবে নেয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 86
      },
      proTipShortcut: "উদ্ভিদের নাইট্রোজেন গ্রহণ = NO₃⁻ এবং NH₄⁺ আয়ন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_10",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "কোন উপাদানের অভাবে ফুল ফোটার সময় উদ্ভিদের কাণ্ড শুকিয়ে যায় এবং উদ্ভিদ হঠাৎ নেতিয়ে পড়ে?",
    options: [
      { id: "opt_bio_5_10_a", text: "ক্যালসিয়াম (Ca)", isCorrect: true },
      { id: "opt_bio_5_10_b", text: "ফসফরাস (P)", isCorrect: false },
      { id: "opt_bio_5_10_c", text: "লৌহ (Fe)", isCorrect: false },
      { id: "opt_bio_5_10_d", text: "ম্যাগনেসিয়াম (Mg)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্যালসিয়াম (Ca)।",
      coreConcept: "ক্যালসিয়ামের মাত্রা কমে গেলে বর্ধনশীল শীর্ষ অঞ্চল ও পাতার কিনারা মরে যায়, পাতা কুঁকড়ে যায়, ফুল ফোটার সময় কাণ্ড শুকিয়ে উদ্ভিদ হঠাৎ নেতিয়ে পড়ে।",
      distractorAnalysis: {
        opt_bio_5_10_b: "ফসফরাসের অভাবে পাতা বেগুনি হয় এবং উদ্ভিদ খর্বাকার হয়।",
        opt_bio_5_10_c: "লৌহের অভাবে কচি পাতার শিরার মধ্যবর্তী স্থান হালকা হয়; কাণ্ড দুর্বল ও ছোট হয়।",
        opt_bio_5_10_d: "ম্যাগনেসিয়ামের অভাবে শিরাগুলোর মধ্যবর্তী স্থানে অধিক হারে ক্লোরোসিস হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 89
      },
      proTipShortcut: "ফুল ফোটার সময় কাণ্ড শুকায় = Ca-এর অভাব।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_11",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "লৌহের (Fe) অভাবে উদ্ভিদের পাতায় কোন বিশেষ বৈশিষ্ট্যের ক্লোরোসিস দেখা দেয়?",
    options: [
      { id: "opt_bio_5_11_a", text: "কচি পাতার সরু শিরার মধ্যবর্তী স্থান প্রথমে হালকা হয়", isCorrect: true },
      { id: "opt_bio_5_11_b", text: "প্রথমে বয়স্ক পাতা হলুদ হয়ে ঝরে পড়ে", isCorrect: false },
      { id: "opt_bio_5_11_c", text: "পাতার ডগায় কালো ছোপ পড়ে", isCorrect: false },
      { id: "opt_bio_5_11_d", text: "পাতার উপরিভাগ সম্পূর্ণ নীলচে বেগুনি হয়ে যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কচি পাতার সরু শিরার মধ্যবর্তী স্থান প্রথমে হালকা হয়।",
      coreConcept: "লৌহের অভাবে প্রথমে কচি পাতার রং হালকা হয়। সরু শিরার মধ্যবর্তী স্থানেই এটি আগে দেখা যায়, পরে কখনো কখনো সম্পূর্ণ পাতা বিবর্ণ হয়।",
      distractorAnalysis: {
        opt_bio_5_11_b: "নাইট্রোজেনের অভাবে সাধারণত বয়স্ক পাতা আগে হলুদ হয়; লৌহের অভাবে আক্রান্ত হয় কচি পাতা।",
        opt_bio_5_11_c: "কালো ছোপ সাধারণত ছত্রাকের আক্রমণে হয়।",
        opt_bio_5_11_d: "পাতা বেগুনি হওয়া ফসফরাসের অভাবজনিত লক্ষণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 89
      },
      proTipShortcut: "Fe-এর অভাব = কচি পাতায়, শিরার ফাঁকে ফাঁকে ক্লোরোসিস।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_12",
    topicId: "top_ssc_biology_ch5_1",
    type: "MCQ",
    stem: "উদ্ভিদের পত্ররন্ধ্র (Stomata) খোলা ও বন্ধ হওয়া নিয়ন্ত্রণ করে কোন খনিজ আয়ন?",
    options: [
      { id: "opt_bio_5_12_a", text: "পটাশিয়াম আয়ন (K⁺)", isCorrect: true },
      { id: "opt_bio_5_12_b", text: "সোডিয়াম আয়ন (Na⁺)", isCorrect: false },
      { id: "opt_bio_5_12_c", text: "সালফেট আয়ন (SO₄²⁻)", isCorrect: false },
      { id: "opt_bio_5_12_d", text: "বোরন আয়ন (BO₃³⁻)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পটাশিয়াম আয়ন (K⁺)।",
      coreConcept: "রক্ষীকোষে K⁺ আয়নের প্রবেশ ও নির্গমন অভিস্রবণিক চাপ পরিবর্তন করে পত্ররন্ধ্র খোলা ও বন্ধ নিয়ন্ত্রণ করে।",
      distractorAnalysis: {
        opt_bio_5_12_b: "উদ্ভিদের ক্ষেত্রে সোডিয়াম অত্যাবশ্যকীয় প্রধান আয়ন নয়।",
        opt_bio_5_12_c: "সালফেট সালফারযুক্ত অ্যামাইনো এসিডের উপাদান।",
        opt_bio_5_12_d: "বোরন পরাগনালির বৃদ্ধি নিয়ন্ত্রণ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 87
      },
      proTipShortcut: "K⁺ পাম্প থিওরি = পত্ররন্ধ্র খোলা-বন্ধ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // TOPIC 5.1 CREATIVE QUESTIONS (CQs 01-03)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_cq_01",
    topicId: "top_ssc_biology_ch5_1",
    type: "CQ_CREATIVE",
    stem: "কৃষক জামিল সাহেব লক্ষ করলেন, তাঁর টমেটো ক্ষেতের গাছের পাতার সবুজ রং হালকা হতে হতে হলুদ হয়ে যাচ্ছে এবং গাছের বৃদ্ধি কমে গেছে। তাঁর প্রতিবেশী কাশেম সাহেবের জমিতে টমেটো গাছের বর্ধনশীল অগ্রভাগ মরে যাচ্ছে, কচি পাতা বিকৃত হচ্ছে এবং কাণ্ড খসখসে হয়ে ফেটে যাচ্ছে। উপজেলা কৃষি কর্মকর্তা পরীক্ষা করে বললেন, দুই জমিতে দুটি ভিন্ন অত্যাবশ্যকীয় উপাদানের ঘাটতি আছে এবং ঘাটতি থাকা উপাদানটি নির্দিষ্ট মাত্রায় সরবরাহ করতে হবে।",
    options: null,
    explanation: {
      directAnswer: "জামিল সাহেবের জমিতে নাইট্রোজেনের (N) এবং কাশেম সাহেবের জমিতে বোরনের (B) ঘাটতি আছে। কর্মকর্তার পরামর্শ যৌক্তিক, কারণ একটি অত্যাবশ্যকীয় উপাদানের কাজ অন্যটি দিয়ে হয় না।",
      coreConcept: "অত্যাবশ্যকীয় পুষ্টি উপাদানের অভাব উদ্ভিদের বিশেষ বিশেষ অঙ্গে সুস্পষ্ট রোগলক্ষণ তৈরি করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 88
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "বেশি পরিমাণে দরকার হয় এমন উপাদান, এ কথা লিখলে ১" },
      kha: { mark: 2, criteria: "ক্লোরোফিলের উপাদান হওয়ার কথা লিখলে ১; অভাবে সালোকসংশ্লেষণ বা খাদ্য প্রস্তুত ব্যাহত হওয়ার কারণ দেখালে ১" },
      ga: { mark: 3, criteria: "লক্ষণ থেকে ক্লোরোসিস ও নাইট্রোজেনের অভাব শনাক্ত করলে ১; ক্লোরোফিল সৃষ্টি ব্যাহত হওয়ার ব্যাখ্যায় ১; খাদ্য, শ্বসন ও বৃদ্ধির ওপর প্রভাবে ১" },
      gha: { mark: 4, criteria: "বোরনের অভাব শনাক্ত করলে ১; বোরনের কাজের সাথে লক্ষণ মেলালে ১; উপাদানটি নির্দিষ্টভাবে সরবরাহের যুক্তিতে ১; মাত্রার কথা উল্লেখসহ স্পষ্ট সিদ্ধান্তে ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_02",
    topicId: "top_ssc_biology_ch5_1",
    type: "CQ_CREATIVE",
    stem: "নবম শ্রেণির বিজ্ঞান ল্যাবরেটরিতে শিক্ষক তিনটি টবে একই বয়সের মরিচ গাছ রোপণ করলেন। টব-১ এ সকল পুষ্টি সমৃদ্ধ সুষম দ্রবণ দেওয়া হলো। টব-২ এর দ্রবণে পটাশিয়াম অনুপস্থিত রাখা হলো এবং টব-৩ এর দ্রবণে ফসফরাস বাদ রাখা হলো। কিছুদিন পর দেখা গেল টব-২ এর মরিচ গাছের পাতার কিনারা ও শীর্ষ পুড়ে যাওয়ার মতো বাদামি হয়ে গেছে। অপরদিকে টব-৩ এর উদ্ভিদের পাতা নীলচে-বেগুনি ও তামাটে বর্ণ ধারণ করে অকালে ঝরে পড়ছে।",
    options: null,
    explanation: {
      directAnswer: "টব-২ এ পটাশিয়ামের এবং টব-৩ এ ফসফরাসের অভাব। ফসফরাস DNA, RNA, NADP ও ATP-এর উপাদান বলে এর অভাবে গাছ খর্বাকার হয়, ফুল-ফল ঝরে ও ফলন কমে।",
      coreConcept: "পটাশিয়াম ও ফসফরাসের পৃথক অভাবজনিত লক্ষণ উদ্ভিদের অঙ্গসংস্থানে স্পষ্টভাবে প্রতিফলিত হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 88
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ক্লোরোফিল কমে পাতা হলুদ হওয়ার প্রক্রিয়া উল্লেখ করলে ১" },
      kha: { mark: 2, criteria: "লবণ আয়ন হিসেবে শোষিত হওয়ার কথায় ১; মূল দিয়ে শোষণ ও আয়নের উদাহরণে ১" },
      ga: { mark: 3, criteria: "পটাশিয়ামের অভাব শনাক্ত করলে ১; পটাশিয়ামের কাজ (পানি শোষণ, পত্ররন্ধ্র) লিখলে ১; কাজের সাথে কিনারা পোড়া লক্ষণ যুক্ত করলে ১" },
      gha: { mark: 4, criteria: "ফসফরাসের ভূমিকায় (DNA, RNA, NADP, ATP, মূল বর্ধন) ১; লক্ষণের সাথে সম্পর্ক দেখালে ১; ফলন ও আর্থিক ক্ষতির বিশ্লেষণে ১; আগেভাগে ব্যবস্থার সিদ্ধান্তে ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_03",
    topicId: "top_ssc_biology_ch5_1",
    type: "CQ_CREATIVE",
    stem: "শিক্ষক ক্লাসে বললেন, “উদ্ভিদে প্রায় ৬০টি অজৈব উপাদান শনাক্ত হলেও এর মধ্যে মাত্র ১৬টি অত্যাবশ্যকীয়। এর কোনো একটি না থাকলে উদ্ভিদের স্বাভাবিক বৃদ্ধি ও প্রজনন হয় না এবং একটির অভাব অন্যটি দিয়ে পূরণ করা যায় না।” একজন শিক্ষার্থী প্রশ্ন করল, “যেগুলো খুব সামান্য লাগে, সেগুলো না দিলেও তো চলে?”",
    options: null,
    explanation: {
      directAnswer: "অত্যাবশ্যকীয় হওয়ার শর্ত: অভাবে বৃদ্ধি ও প্রজনন ব্যাহত হয়, নির্দিষ্ট অভাবজনিত লক্ষণ দেখা দেয় এবং অন্য উপাদান দিয়ে পূরণ হয় না। ৯টি ম্যাক্রো ও ৭টি মাইক্রো পরিমাণে ভিন্ন হলেও গুরুত্বে সমান।",
      coreConcept: "অত্যাবশ্যকীয় পুষ্টি উপাদানের অনন্যতা এবং মাটি ও বায়বীয় উৎসের বিভাজন।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.১",
        pageNumber: 86
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "সংখ্যা ৭টি লিখলে ১" },
      kha: { mark: 2, criteria: "কার্বন ও অক্সিজেনের উৎস বায়ু লিখলে ১; হাইড্রোজেন ও অক্সিজেনের উৎস পানি লিখলে ১" },
      ga: { mark: 3, criteria: "প্রতিটি শর্ত উদাহরণসহ লিখলে ১ করে, মোট ৩" },
      gha: { mark: 4, criteria: "দুই ধরনের পার্থক্য কেবল পরিমাণে, এ কথায় ১; ম্যাক্রোর কাজের উদাহরণে ১; মাইক্রোর কাজের উদাহরণে ১; শিক্ষার্থীর ধারণা ভুল, এই সিদ্ধান্তে ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // TOPIC 5.2: প্রাণীর খাদ্য ও পুষ্টি উপাদান, আদর্শ খাদ্য পিরামিড (MCQs 13-24, CQs 04-06)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_13",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "প্রতি গ্রাম চর্বি বা স্নেহ পদার্থ সম্পূর্ণ জারণে মানবদেহে কত কিলোক্যালরি শক্তি উৎপন্ন হয়?",
    options: [
      { id: "opt_bio_5_13_a", text: "৪ কিলোক্যালরি", isCorrect: false },
      { id: "opt_bio_5_13_b", text: "৭ কিলোক্যালরি", isCorrect: false },
      { id: "opt_bio_5_13_c", text: "৯ কিলোক্যালরি", isCorrect: true },
      { id: "opt_bio_5_13_d", text: "১৭ কিলোক্যালরি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৯ কিলোক্যালরি।",
      coreConcept: "১ গ্রাম চর্বি থেকে ৯ কিলোক্যালরি (৯ × ৪.২ ≈ ৩৮ কিলোজুল) শক্তি পাওয়া যায়, যা শর্করা বা আমিষের দ্বিগুণেরও বেশি।",
      distractorAnalysis: {
        opt_bio_5_13_a: "৪ kcal হলো প্রতি গ্রাম শর্করা ও আমিষের শক্তিমূল্য।",
        opt_bio_5_13_b: "৭ kcal হলো প্রতি গ্রাম অ্যালকোহলের শক্তিমূল্য।",
        opt_bio_5_13_d: "১৭ সংখ্যাটি আসে কিলোজুলে: ১ গ্রাম শর্করা বা আমিষ থেকে প্রায় ১৭ kJ (৪ × ৪.২) শক্তি পাওয়া যায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 104
      },
      proTipShortcut: "শর্করা = ৪ kcal, আমিষ = ৪ kcal, চর্বি = ৯ kcal।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_14",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "আমিষে শতকরা কত ভাগ নাইট্রোজেন থাকে?",
    options: [
      { id: "opt_bio_5_14_a", text: "৪ ভাগ", isCorrect: false },
      { id: "opt_bio_5_14_b", text: "১৬ ভাগ", isCorrect: true },
      { id: "opt_bio_5_14_c", text: "৫০ ভাগ", isCorrect: false },
      { id: "opt_bio_5_14_d", text: "৬৫ ভাগ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১৬ ভাগ।",
      coreConcept: "আমিষ কার্বন, হাইড্রোজেন, অক্সিজেন ও নাইট্রোজেন দিয়ে গঠিত। এতে শতকরা ১৬ ভাগ নাইট্রোজেন থাকে, আর শরীরে নাইট্রোজেন জোগায় শুধু আমিষজাতীয় খাদ্য।",
      distractorAnalysis: {
        opt_bio_5_14_a: "৪ হলো ১ গ্রাম আমিষের খাদ্য ক্যালরির মান, নাইট্রোজেনের শতকরা হার নয়।",
        opt_bio_5_14_c: "৫০% মানবদেহে পানির নিম্নসীমা বোঝাতে ব্যবহৃত হয়, আমিষের নাইট্রোজেনের হার নয়।",
        opt_bio_5_14_d: "৬৫% মানবদেহে পানির ঊর্ধ্বসীমা বোঝাতে ব্যবহৃত হয়, আমিষের নাইট্রোজেনের হার নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 91
      },
      proTipShortcut: "আমিষ = একমাত্র N সরবরাহকারী খাদ্য উপাদান (১৬%)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_15",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "নিচের কোনটি পানিতে দ্রবণীয় ভিটামিন?",
    options: [
      { id: "opt_bio_5_15_a", text: "ভিটামিন A", isCorrect: false },
      { id: "opt_bio_5_15_b", text: "ভিটামিন D", isCorrect: false },
      { id: "opt_bio_5_15_c", text: "ভিটামিন C", isCorrect: true },
      { id: "opt_bio_5_15_d", text: "ভিটামিন K", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ভিটামিন C।",
      coreConcept: "ভিটামিন B-কমপ্লেক্স ও ভিটামিন C হলো পানিতে দ্রবণীয়; অপরদিকে ভিটামিন A, D, E, K হলো স্নেহ বা চর্বিতে দ্রবণীয়।",
      distractorAnalysis: {
        opt_bio_5_15_a: "ভিটামিন A চর্বিতে দ্রবণীয়।",
        opt_bio_5_15_b: "ভিটামিন D চর্বিতে দ্রবণীয়।",
        opt_bio_5_15_d: "ভিটামিন K চর্বিতে দ্রবণীয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 93
      },
      proTipShortcut: "পানিতে দ্রবণীয়: B ও C; চর্বিতে দ্রবণীয়: ADEK।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_16",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "উদ্ভিদজাত খাবারের অপাচ্য সেলুলোজ তন্তুকে পুষ্টিবিজ্ঞানের ভাষায় কী বলা হয়?",
    options: [
      { id: "opt_bio_5_16_a", text: "পেপটোন", isCorrect: false },
      { id: "opt_bio_5_16_b", text: "রাফেজ (Roughage)", isCorrect: true },
      { id: "opt_bio_5_16_c", text: "কাইম", isCorrect: false },
      { id: "opt_bio_5_16_d", text: "গ্লাইকোজেন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রাফেজ (Roughage)।",
      coreConcept: "শস্যদানার বহিরাবরণ, সবজি, ফলের খোসা ও শাঁসে থাকা আঁশকে রাফেজ বলে। এগুলো মূলত কোষপ্রাচীরের সেলুলোজ ও লিগনিন। মানুষ এগুলো হজম করতে পারে না, কিন্তু রাফেজ পানি শোষণ করে মলের পরিমাণ বাড়ায় ও মল নিষ্কাশনে সাহায্য করে।",
      distractorAnalysis: {
        opt_bio_5_16_a: "পেপটোন হলো আংশিক পরিপাককৃত আমিষের রূপ।",
        opt_bio_5_16_c: "কাইম হলো পাকস্থলীর অর্ধপাচিত অম্লীয় খাদ্যমণ্ড।",
        opt_bio_5_16_d: "গ্লাইকোজেন হলো প্রাণীর যকৃতে সঞ্চিত পলিস্যাকারাইড।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 95
      },
      proTipShortcut: "সেলুলোজ আঁশ = রাফেজ = কোষ্ঠকাঠিন্য দূরকারী।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_17",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "আদর্শ খাদ্য পিরামিডের (Balanced Food Pyramid) সবচেয়ে নিচের প্রশস্ত ভিত্তি স্তরে কোন খাদ্য উপাদান থাকে?",
    options: [
      { id: "opt_bio_5_17_a", text: "তেল ও ঘি (স্নেহ)", isCorrect: false },
      { id: "opt_bio_5_17_b", text: "মাছ ও মাংস (আমিষ)", isCorrect: false },
      { id: "opt_bio_5_17_c", text: "ভাত, রুটি ও আলু (শর্করা)", isCorrect: true },
      { id: "opt_bio_5_17_d", text: "শাকসবজি ও ফলমূল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ভাত, রুটি ও আলু (শর্করা)।",
      coreConcept: "আদর্শ খাদ্য পিরামিডে পরিমাণ অনুযায়ী খাদ্য সাজানো থাকে। সবচেয়ে নিচের চওড়া অংশে শর্করা, তার উপরে শাকসবজি ও ফলমূল, তার উপরে আমিষ এবং সবচেয়ে উপরে স্নেহ।",
      distractorAnalysis: {
        opt_bio_5_17_a: "তেল ও চর্বি থাকে পিরামিডের শীর্ষ স্তরে (সবচেয়ে কম পরিমাণ)।",
        opt_bio_5_17_b: "মাছ ও মাংস থাকে তৃতীয় স্তরে (পরিমিত পরিমাণ)।",
        opt_bio_5_17_d: "শাকসবজি ও ফলমূল থাকে দ্বিতীয় স্তরে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 95
      },
      proTipShortcut: "পিরামিডের তলা = শর্করা; চূড়া = তেল-চর্বি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_18",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "একসময় উদ্ভিজ্জ আমিষকে প্রাণিজ আমিষের চেয়ে কম পুষ্টিকর মনে করা হতো কেন?",
    options: [
      { id: "opt_bio_5_18_a", text: "এতে নাইট্রোজেন একেবারে থাকে না বলে", isCorrect: false },
      { id: "opt_bio_5_18_b", text: "এতে সব প্রয়োজনীয় অ্যামাইনো এসিড থাকে না ভাবা হতো বলে", isCorrect: true },
      { id: "opt_bio_5_18_c", text: "এটি পাকস্থলীতে পরিপাক হয় না বলে", isCorrect: false },
      { id: "opt_bio_5_18_d", text: "এতে চর্বির পরিমাণ অনেক বেশি বলে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এতে সব প্রয়োজনীয় অ্যামাইনো এসিড থাকে না ভাবা হতো বলে।",
      coreConcept: "ধারণা ছিল উদ্ভিজ্জ আমিষে প্রয়োজনীয় সব কয়টি অ্যামাইনো এসিড থাকে না। কিন্তু এখন জানা গেছে, অনেক উদ্ভিজ্জ আমিষ প্রাণিজ আমিষের মতোই সব অ্যামাইনো এসিড পর্যাপ্ত পরিমাণে ধারণ করে।",
      distractorAnalysis: {
        opt_bio_5_18_a: "সব আমিষেই নাইট্রোজেন থাকে (প্রায় ১৬%), উদ্ভিজ্জ আমিষেও থাকে।",
        opt_bio_5_18_c: "উদ্ভিজ্জ আমিষও পাকস্থলীতে পেপসিনের সাহায্যে পরিপাক শুরু করে।",
        opt_bio_5_18_d: "চর্বির পরিমাণ দিয়ে আমিষের পুষ্টিমান বিচার করা হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 91
      },
      proTipShortcut: "আমিষের মান বিচার হয় অ্যামাইনো এসিড দিয়ে।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_19",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "দুধের শর্করাকে কী বলা হয়?",
    options: [
      { id: "opt_bio_5_19_a", text: "সুক্রোজ", isCorrect: false },
      { id: "opt_bio_5_19_b", text: "ল্যাকটোজ", isCorrect: true },
      { id: "opt_bio_5_19_c", text: "ফ্রুক্টোজ", isCorrect: false },
      { id: "opt_bio_5_19_d", text: "মল্টোজ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ল্যাকটোজ।",
      coreConcept: "ল্যাকটোজ হলো দুধের ডাইস্যাকারাইড যা গ্লুকোজ ও গ্যালাকটোজের সমন্বয়ে গঠিত।",
      distractorAnalysis: {
        opt_bio_5_19_a: "সুক্রোজ হলো আখের চিনি (গ্লুকোজ + ফ্রুক্টোজ)।",
        opt_bio_5_19_c: "ফ্রুক্টোজ হলো ফলের মিষ্টি চিনি (মনোস্যাকারাইড)।",
        opt_bio_5_19_d: "মল্টোজ হলো অঙ্কুরিত বীজের চিনি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 92
      },
      proTipShortcut: "ল্যাকটিক / ল্যাকটোজ = দুধ সম্পর্কিত।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_20",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "উদ্ভিদ কোষে অতিরিক্ত গ্লুকোজ কোন পলিস্যাকারাইড রূপে সঞ্চিত থাকে?",
    options: [
      { id: "opt_bio_5_20_a", text: "গ্লাইকোজেন", isCorrect: false },
      { id: "opt_bio_5_20_b", text: "শ্বেতসার", isCorrect: true },
      { id: "opt_bio_5_20_c", text: "কাইটিন", isCorrect: false },
      { id: "opt_bio_5_20_d", text: "পেপটিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শ্বেতসার।",
      coreConcept: "উদ্ভিদের প্রধান সঞ্চিত খাদ্য হলো শ্বেতসার বা স্টার্চ; অপরদিকে প্রাণিদেহে সঞ্চিত খাদ্য হলো গ্লাইকোজেন।",
      distractorAnalysis: {
        opt_bio_5_20_a: "গ্লাইকোজেন প্রাণী ও ছত্রাকের সঞ্চিত খাদ্য।",
        opt_bio_5_20_c: "কাইটিন ছত্রাকের প্রাচীর ও আর্থ্রোপোডার বহিঃকঙ্কালে থাকে।",
        opt_bio_5_20_d: "পেপটিন ফলের জেলিতে ব্যবহৃত উপাদান।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 92
      },
      proTipShortcut: "উদ্ভিদে সঞ্চিত = স্টার্চ; প্রাণীতে সঞ্চিত = গ্লাইকোজেন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_21",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "কোষ্ঠকাঠিন্য দূর করতে এবং খাদ্যনালির ক্যানসারের আশঙ্কা কমাতে কোনটি সহায়ক?",
    options: [
      { id: "opt_bio_5_21_a", text: "অতিরিক্ত প্রাণিজ আমিষ", isCorrect: false },
      { id: "opt_bio_5_21_b", text: "আঁশযুক্ত শাকসবজি ও ফল", isCorrect: true },
      { id: "opt_bio_5_21_c", text: "সম্পৃক্ত চর্বি ও মাখন", isCorrect: false },
      { id: "opt_bio_5_21_d", text: "পরিশোধিত চিনি ও মিষ্টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আঁশযুক্ত শাকসবজি ও ফল।",
      coreConcept: "রাফেজ পানি শোষণ করে মলের পরিমাণ বাড়ায় এবং বৃহদন্ত্র থেকে মল নিষ্কাশনে সাহায্য করে। এটি বিষাক্ত বর্জ্য শোষণ করে, তাই খাদ্যনালির ক্যানসারের আশঙ্কা কমে বলে ধারণা করা হয়।",
      distractorAnalysis: {
        opt_bio_5_21_a: "প্রাণিজ আমিষে আঁশ থাকে না, তাই এটি মল নিষ্কাশনে সাহায্য করে না।",
        opt_bio_5_21_c: "চর্বিতে আঁশ নেই; অতিরিক্ত চর্বি স্থূলতা বাড়ায়।",
        opt_bio_5_21_d: "চিনি বিশুদ্ধ শর্করা, এতে কোনো আঁশ থাকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 95
      },
      proTipShortcut: "আঁশ = সহজ মলত্যাগ + স্থূলতা হ্রাস।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_22",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "গড়ে একজন পূর্ণবয়স্ক মানুষের দৈহিক ওজনের শতকরা কত ভাগ পানি?",
    options: [
      { id: "opt_bio_5_22_a", text: "১০–২০ ভাগ", isCorrect: false },
      { id: "opt_bio_5_22_b", text: "২০–৩০ ভাগ", isCorrect: false },
      { id: "opt_bio_5_22_c", text: "৫০–৬৫ ভাগ", isCorrect: true },
      { id: "opt_bio_5_22_d", text: "৮০–৯০ ভাগ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৫০–৬৫ ভাগ।",
      coreConcept: "দেহকোষের গঠন ও প্রতিপালন পানি ছাড়া সম্ভব নয়। গড়ে একজন পূর্ণবয়স্ক মানুষের দৈহিক ওজনের ৫০%–৬৫% পানি।",
      distractorAnalysis: {
        opt_bio_5_22_a: "১০–২০% হলো খাদ্য গ্রহণের মাধ্যমে পাওয়া শক্তির অংশ, দেহের পানির পরিমাণ নয়।",
        opt_bio_5_22_b: "২০–৩০% হলো শারীরিক শ্রমের সাথে সম্পর্কিত শক্তির অংশ, দেহের পানির পরিমাণ নয়।",
        opt_bio_5_22_d: "মানুষের দেহে এত বেশি পানি থাকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 94
      },
      proTipShortcut: "দেহের অর্ধেকের বেশি পানি: ৫০–৬৫%।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_23",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "নিচের কোন পদার্থটি খাদ্য সংরক্ষণে কখনোই ব্যবহার করা উচিত নয়?",
    options: [
      { id: "opt_bio_5_23_a", text: "সোডিয়াম ক্লোরাইড", isCorrect: false },
      { id: "opt_bio_5_23_b", text: "সোডিয়াম বেনজয়েট", isCorrect: false },
      { id: "opt_bio_5_23_c", text: "ফরমালিন", isCorrect: true },
      { id: "opt_bio_5_23_d", text: "সালফার ডাই-অক্সাইড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফরমালিন।",
      coreConcept: "ফরমালিন মাছের কোষের সাথে যৌগ তৈরি করে যা ধোয়া বা রান্নার পরও থেকে যায় এবং জটিল রোগ, এমনকি ক্যানসারের কারণ হতে পারে। তাই স্বাস্থ্যঝুঁকির কারণে এটি খাদ্যে নিষিদ্ধ।",
      distractorAnalysis: {
        opt_bio_5_23_a: "সোডিয়াম ক্লোরাইড বা খাবার লবণ একটি অনুমোদিত সংরক্ষক।",
        opt_bio_5_23_b: "সোডিয়াম বেনজয়েট অনুমোদিতভাবে খাদ্য সংরক্ষণে ব্যবহৃত হয়।",
        opt_bio_5_23_d: "সালফার ডাই-অক্সাইড অনুমোদিত সংরক্ষকের তালিকায় আছে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 108
      },
      proTipShortcut: "লবণ, বেনজয়েট, সরবেট = অনুমোদিত; ফরমালিন = কখনোই নয়।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_24",
    topicId: "top_ssc_biology_ch5_2",
    type: "MCQ",
    stem: "চাল ও ডাল একসাথে রান্না করে খেলে (যেমন খিচুড়ি) কী সুবিধা পাওয়া যায়?",
    options: [
      { id: "opt_bio_5_24_a", text: "শর্করার পরিমাণ শূন্য হয়ে যায়", isCorrect: false },
      { id: "opt_bio_5_24_b", text: "দুটির অ্যামাইনো এসিড একে অপরের ঘাটতি পূরণ করে", isCorrect: true },
      { id: "opt_bio_5_24_c", text: "স্নেহের ক্যালরি মান চারগুণ বৃদ্ধি পায়", isCorrect: false },
      { id: "opt_bio_5_24_d", text: "রান্নার ফলে ভিটামিন C-এর পরিমাণ বেড়ে যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দুটির অ্যামাইনো এসিড একে অপরের ঘাটতি পূরণ করে।",
      coreConcept: "চালের আমিষে লাইসিন কম এবং ডালের আমিষে মেথিওনিন কম থাকে। একসাথে খেলে একটির ঘাটতি অন্যটি পূরণ করে, ফলে আমিষের পুষ্টিমান বাড়ে।",
      distractorAnalysis: {
        opt_bio_5_24_a: "চাল প্রধান শর্করা উৎস, তাই শর্করা শূন্য হওয়ার সুযোগ নেই।",
        opt_bio_5_24_c: "স্নেহের প্রতি গ্রাম ৯ ক্যালরি স্থির থাকে।",
        opt_bio_5_24_d: "তাপে ভিটামিন C নষ্ট হয়, বাড়ে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 91
      },
      proTipShortcut: "চাল + ডাল = পরিপূরক আমিষ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // TOPIC 5.2 CREATIVE QUESTIONS (CQs 04-06)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_cq_04",
    topicId: "top_ssc_biology_ch5_2",
    type: "CQ_CREATIVE",
    stem: "দশম শ্রেণির শিক্ষার্থী রিয়াদ প্রতিদিন বার্গার, ফ্রেঞ্চ ফ্রাই ও কোমল পানীয় খায়। সে শাকসবজি ও ফলমূল একেবারেই খেতে চায় না। কয়েক মাস পর তার কোষ্ঠকাঠিন্য দেখা দিল এবং ওজন বাড়তে লাগল। পুষ্টিবিদ তাকে চার স্তরের একটি আদর্শ খাদ্য পিরামিড দেখিয়ে সেই অনুযায়ী খাবার বেছে নেওয়ার পরামর্শ দিলেন।",
    options: null,
    explanation: {
      directAnswer: "পিরামিডের নিচ থেকে উপরে: শর্করা, শাকসবজি ও ফল, আমিষ, স্নেহ। রিয়াদ শীর্ষ স্তরের খাবার বেশি ও আঁশযুক্ত খাবার একেবারে না খাওয়ায় সমস্যায় পড়েছে; পরামর্শ মানলে দুটি সমস্যাই কমবে।",
      coreConcept: "সুষম খাদ্যের প্রয়োজনীয়তা এবং খাদ্য আঁশের অভাবজনিত সমস্যা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 95
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "উদ্ভিদজাত খাদ্যের অপাচ্য আঁশ (সেলুলোজ ও লিগনিন) উল্লেখ করলে ১" },
      kha: { mark: 2, criteria: "১ গ্রামে ৯ কিলোক্যালরি লিখলে ১; শর্করা ও আমিষের ৪ কিলোক্যালরির সাথে তুলনায় ১" },
      ga: { mark: 3, criteria: "চারটি স্তর সঠিক ক্রমে লিখলে ২; প্রতিটির উদাহরণ ও পরিমাণের ধারণা দিলে ১" },
      gha: { mark: 4, criteria: "রিয়াদের খাদ্যের ত্রুটি শনাক্ত করলে ১; আঁশের অভাব ও কোষ্ঠকাঠিন্যের সম্পর্কে ১; অতিরিক্ত ক্যালরি ও ওজনের সম্পর্কে ১; পরামর্শের পক্ষে সিদ্ধান্তে ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_05",
    topicId: "top_ssc_biology_ch5_2",
    type: "CQ_CREATIVE",
    stem: "ডাক্তার সাহেব এক সেমিনারে বললেন, “খাদ্যের তিনটি উপাদান আমাদের শক্তি দেয়। প্রথমটি আমাদের প্রধান দৈনন্দিন জ্বালানি, দ্বিতীয়টি দেহের বৃদ্ধি ও ক্ষয়পূরণ ঘটায় এবং তৃতীয়টি ত্বকের নিচে জমা থাকে ও তাপ উৎপাদন করে। দ্বিতীয় উপাদানটিতে এমন কিছু অ্যামাইনো এসিড থাকে, যা দেহ নিজে তৈরি করতে পারে না।”",
    options: null,
    explanation: {
      directAnswer: "প্রথমটি শর্করা, দ্বিতীয়টি আমিষ এবং তৃতীয়টি স্নেহ। শর্করা দৈনন্দিন শক্তি ও স্নেহ সঞ্চিত শক্তি দেয়; যেকোনোটির ঘাটতি বা আধিক্য ক্ষতিকর, তাই ভারসাম্য দরকার।",
      coreConcept: "খাদ্যের প্রধান তিনটি জৈব উপাদানের শক্তিমূল্য ও অপরিহার্য অ্যামাইনো এসিডের তাৎপর্য।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 90
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "৪ খাদ্য ক্যালরি বা কিলোক্যালরি লিখলে ১ (একক ছাড়া নম্বর নেই)" },
      kha: { mark: 2, criteria: "দেহে তৈরি হয় না, এ কথায় ১; তাই খাদ্য থেকে নিতে হয়, এ কথায় ১" },
      ga: { mark: 3, criteria: "উপাদানটি আমিষ শনাক্ত করলে ১; প্রাণিজ আমিষের উৎস ও বৈশিষ্ট্যে ১; উদ্ভিজ্জ আমিষের উৎস ও বৈশিষ্ট্যে ১" },
      gha: { mark: 4, criteria: "শর্করার ভূমিকায় ১; স্নেহের ভূমিকায় ১; ঘাটতি বা আধিক্যের ফলে ১; ভারসাম্যের পক্ষে সিদ্ধান্তে ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_06",
    topicId: "top_ssc_biology_ch5_2",
    type: "CQ_CREATIVE",
    stem: "একটি পুষ্টি জরিপে দেখা গেল, একটি গ্রামের অধিকাংশ দরিদ্র পরিবার প্রায় শুধু ভাত ও সামান্য ভর্তা খায়; মাছ, দুধ বা ডিম খুব কম খাওয়া হয়। তবে কিছু পরিবার নিয়মিত চালের সাথে ডাল মিশিয়ে খিচুড়ি খায়। জরিপকারী বললেন, “শুধু ভাত খেলে আমিষের ঘাটতি থেকে যায়, কিন্তু চাল-ডালের মিশ্র খাদ্যে সেই ঘাটতি অনেকটা পূরণ হয় এবং খরচও কম।”",
    options: null,
    explanation: {
      directAnswer: "শুধু ভাতে শর্করা মেলে, কিন্তু আমিষ, ভিটামিন, খনিজ ও আঁশের ঘাটতি থাকে। চাল ও ডালের অ্যামাইনো এসিড একে অপরের ঘাটতি পূরণ করে বলে কম খরচে আমিষের চাহিদা অনেকটা মেটে।",
      coreConcept: "পরিপূরক প্রোটিন এবং অত্যাবশ্যকীয় অ্যামাইনো এসিডের সঠিক সমন্বয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.২",
        pageNumber: 91
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ল্যাকটোজ লিখলে ১" },
      kha: { mark: 2, criteria: "উৎসের পার্থক্যে ১; অ্যামাইনো এসিডের দিক থেকে পার্থক্যে ১" },
      ga: { mark: 3, criteria: "ভাতে প্রধানত শর্করা থাকে, এ কথায় ১; আমিষের ঘাটতি ও ফলে ১; ভিটামিন, খনিজ বা আঁশের ঘাটতি ও ফলে ১" },
      gha: { mark: 4, criteria: "ডাল উদ্ভিজ্জ আমিষের উৎস, এ কথায় ১; অ্যামাইনো এসিডের পরিপূরকতায় ১; কম খরচ বা সহজলভ্যতার যুক্তিতে ১; সীমাবদ্ধতাসহ সিদ্ধান্তে ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  }
];
