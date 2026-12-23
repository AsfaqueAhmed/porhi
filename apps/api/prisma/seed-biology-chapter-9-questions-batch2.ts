import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter9QuestionsBatch2: QuestionData[] = [
  // ==========================================
  // TOPIC 1: মানবকঙ্কালের পরিচিতি ও ভূমিকা (top_ssc_biology_ch9_1)
  // ==========================================
  {
    id: "q_bio_9_31",
    topicId: "top_ssc_biology_ch9_1",
    type: "MCQ",
    stem: "মানবদেহের দীর্ঘতম এবং সবচেয়ে ভারী অস্থির নাম কী?",
    options: [
      { id: "opt_bio_9_31_a", text: "হিউমেরাস", isCorrect: false },
      { id: "opt_bio_9_31_b", text: "টিবিয়া", isCorrect: false },
      { id: "opt_bio_9_31_c", text: "ফিমার", isCorrect: true },
      { id: "opt_bio_9_31_d", text: "স্টার্নাম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফিমার।",
      coreConcept: "ঊরুতে অবস্থিত ফিমার হলো মানবদেহের দীর্ঘতম, বৃহত্তম ও সবচেয়ে শক্তিশালী অস্থি।",
      distractorAnalysis: {
        opt_bio_9_31_a: "হিউমেরাস ঊর্ধ্বাঙ্গের সবচেয়ে দীর্ঘ অস্থি, তবে ফিমারের চেয়ে ছোট।",
        opt_bio_9_31_b: "টিবিয়া পায়ের প্রধান ভারবাহী অস্থি, তবে ফিমারের নিচে থাকে।",
        opt_bio_9_31_d: "স্টার্নাম বুকের মাঝের চ্যাপ্টা অস্থি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · চিত্র ৯.০১",
        pageNumber: 192
      },
      proTipShortcut: "দেহের দীর্ঘতম হাড় = ঊরুর ফিমার (Femur)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_32",
    topicId: "top_ssc_biology_ch9_1",
    type: "MCQ",
    stem: "পূর্ণবয়স্ক মানুষের বক্ষপিঞ্জরে মোট কতটি পর্শুকা (Ribs) থাকে?",
    options: [
      { id: "opt_bio_9_32_a", text: "১২টি", isCorrect: false },
      { id: "opt_bio_9_32_b", text: "২৪টি", isCorrect: true },
      { id: "opt_bio_9_32_c", text: "৩৩টি", isCorrect: false },
      { id: "opt_bio_9_32_d", text: "১৪টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২৪টি।",
      coreConcept: "বক্ষপিঞ্জরে ১২ জোড়া অর্থাৎ ২৪টি পর্শুকা থাকে। এদের সব কটি সরাসরি স্টার্নামের সাথে যুক্ত নয়; শেষ দুই জোড়ার সামনের প্রান্ত মুক্ত।",
      distractorAnalysis: {
        opt_bio_9_32_a: "১২ জোড়া পর্শুকা থাকে, মোট সংখ্যা ২৪টি।",
        opt_bio_9_32_c: "৩৩টি হলো মেরুদণ্ডের কশেরুকার সংখ্যা।",
        opt_bio_9_32_d: "১৪টি হলো মুখমণ্ডলীয় অস্থির সংখ্যা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · চিত্র ৯.০১",
        pageNumber: 192
      },
      proTipShortcut: "পর্শুকা ১২ জোড়া = ২৪টি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_33",
    topicId: "top_ssc_biology_ch9_1",
    type: "MCQ",
    stem: "হাঁটুর সামনে বাটির মতো ছোট গোলাকার অস্থিটির নাম কী?",
    options: [
      { id: "opt_bio_9_33_a", text: "প্যাটেলা", isCorrect: true },
      { id: "opt_bio_9_33_b", text: "ফ্যালাঞ্জেস", isCorrect: false },
      { id: "opt_bio_9_33_c", text: "কার্পাল", isCorrect: false },
      { id: "opt_bio_9_33_d", text: "স্ক্যাপুলা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্যাটেলা।",
      coreConcept: "হাঁটুর সামনের বাটির মতো গোলাকার অস্থিকে প্যাটেলা (নি-ক্যাপ) বলা হয়, যা হাঁটু সন্ধির সুরক্ষায় কাজ করে।",
      distractorAnalysis: {
        opt_bio_9_33_b: "ফ্যালাঞ্জেস হলো আঙুলের ছোট ছোট অস্থি।",
        opt_bio_9_33_c: "কার্পাল হলো হাতের কবজির ৮টি ছোট অস্থি।",
        opt_bio_9_33_d: "স্ক্যাপুলা হলো কাঁধের পেছনের চ্যাপ্টা ডানা সদৃশ অস্থি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · চিত্র ৯.০১",
        pageNumber: 192
      },
      proTipShortcut: "হাঁটুর বাটি অস্থি = প্যাটেলা।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_34",
    topicId: "top_ssc_biology_ch9_1",
    type: "MCQ",
    stem: "অগ্রবাহুতে (Forearm) পাশাপাশি অবস্থানকারী দুটি অস্থির নাম কী কী?",
    options: [
      { id: "opt_bio_9_34_a", text: "হিউমেরাস ও ফিমার", isCorrect: false },
      { id: "opt_bio_9_34_b", text: "রেডিয়াস ও আলনা", isCorrect: true },
      { id: "opt_bio_9_34_c", text: "টিবিয়া ও ফিবুলা", isCorrect: false },
      { id: "opt_bio_9_34_d", text: "টার্সাল ও মেটাটার্সাল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রেডিয়াস ও আলনা।",
      coreConcept: "হাতের কনুই থেকে কবজি পর্যন্ত অগ্রবাহুর দুটি সমান্তরাল অস্থি হলো রেডিয়াস (বৃদ্ধাঙ্গুলির দিকে) ও আলনা (কনিষ্ঠাঙ্গুলির দিকে)।",
      distractorAnalysis: {
        opt_bio_9_34_a: "হিউমেরাস ও ফিমার যথাক্রমে বাহু ও ঊরুর একক দীর্ঘ অস্থি।",
        opt_bio_9_34_c: "টিবিয়া ও ফিবুলা পায়ের নিম্নাংশের দুটি অস্থি।",
        opt_bio_9_34_d: "টার্সাল ও মেটাটার্সাল পায়ের পাতার অস্থি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · চিত্র ৯.০১",
        pageNumber: 192
      },
      proTipShortcut: "হাতে রেডিয়াস-আলনা; পায়ে টিবিয়া-ফিবুলা।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_35",
    topicId: "top_ssc_biology_ch9_1",
    type: "MCQ",
    stem: "মানবদেহের শ্রোণিচক্র (Pelvic Girdle) কোন প্রধান অস্থিগুলোর সমন্বয়ে গঠিত?",
    options: [
      { id: "opt_bio_9_35_a", text: "স্ক্যাপুলা ও ক্ল্যাভিকল", isCorrect: false },
      { id: "opt_bio_9_35_b", text: "স্টার্নাম ও পর্শুকা", isCorrect: false },
      { id: "opt_bio_9_35_c", text: "ইলিয়াম, ইশ্চিয়াম ও পিউবিস", isCorrect: true },
      { id: "opt_bio_9_35_d", text: "ম্যাক্সিলা ও ম্যান্ডিবল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ইলিয়াম, ইশ্চিয়াম ও পিউবিস।",
      coreConcept: "শ্রোণিচক্র প্রতিটি পাশে ইলিয়াম, ইশ্চিয়াম ও পিউবিস একীভূত হয়ে নিতম্বাস্থি তৈরি করে এবং পেছনের স্যাক্রাম ও ককসিক্সের সাথে যুক্ত থাকে।",
      distractorAnalysis: {
        opt_bio_9_35_a: "স্ক্যাপুলা ও ক্ল্যাভিকল হলো বক্ষঅস্থিচক্রের (Pectoral Girdle) উপাদান।",
        opt_bio_9_35_b: "স্টার্নাম ও পর্শুকা বক্ষপিঞ্জরের উপাদান।",
        opt_bio_9_35_d: "ম্যাক্সিলা ও ম্যান্ডিবল চোয়ালের অস্থি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · চিত্র ৯.০১",
        pageNumber: 192
      },
      proTipShortcut: "শ্রোণিচক্রের ত্রয়ী = ইলিয়াম + ইশ্চিয়াম + পিউবিস।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // ==========================================
  // TOPIC 2: অস্থি ও তরুণাস্থির গঠন (top_ssc_biology_ch9_2)
  // ==========================================
  {
    id: "q_bio_9_36",
    topicId: "top_ssc_biology_ch9_2",
    type: "MCQ",
    stem: "অস্থিতে শতকরা কত ভাগ পানি থাকে?",
    options: [
      { id: "opt_bio_9_36_a", text: "১০-২০ ভাগ", isCorrect: false },
      { id: "opt_bio_9_36_b", text: "৪০-৫০ ভাগ", isCorrect: true },
      { id: "opt_bio_9_36_c", text: "৭০-৮০ ভাগ", isCorrect: false },
      { id: "opt_bio_9_36_d", text: "৯০-৯৫ ভাগ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৪০-৫০ ভাগ।",
      coreConcept: "পাঠ্যবইয়ের পৃষ্ঠা ১৯৪ অনুযায়ী অস্থিতে প্রায় ৪০-৫০ ভাগ পানি থাকে।",
      distractorAnalysis: {
        opt_bio_9_36_a: "১০-২০ ভাগ বইয়ে দেওয়া মানের অনেক কম।",
        opt_bio_9_36_c: "৭০-৮০ ভাগ পানি থাকে পেশির মতো কোমল কলায়, অস্থিতে নয়।",
        opt_bio_9_36_d: "৯০-৯৫ ভাগ পানি থাকে রক্তরসে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      },
      proTipShortcut: "অস্থিতে পানি = ৪০ থেকে ৫০ শতাংশ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_37",
    topicId: "top_ssc_biology_ch9_2",
    type: "MCQ",
    stem: "অস্থির অজৈব উপাদানের প্রধান খনিজ যৌগ কোনটি?",
    options: [
      { id: "opt_bio_9_37_a", text: "ক্যালসিয়াম ফসফেট", isCorrect: true },
      { id: "opt_bio_9_37_b", text: "সোডিয়াম ক্লোরাইড", isCorrect: false },
      { id: "opt_bio_9_37_c", text: "পটাশিয়াম সালফেট", isCorrect: false },
      { id: "opt_bio_9_37_d", text: "ম্যাগনেসিয়াম নাইট্রেট", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্যালসিয়াম ফসফেট।",
      coreConcept: "অস্থির কাঠিন্যের মূলে আছে ক্যালসিয়াম ও ফসফরাসের যৌগ, প্রধানত ক্যালসিয়াম ফসফেট। বইয়ে অস্থির উপাদান হিসেবে ফসফরাস, সোডিয়াম, পটাশিয়াম ও ক্যালসিয়ামের যৌগের কথা বলা আছে।",
      distractorAnalysis: {
        opt_bio_9_37_b: "সোডিয়াম ক্লোরাইড প্রধানত দেহরসে দ্রবীভূত ইলেক্ট্রোলাইট হিসেবে থাকে।",
        opt_bio_9_37_c: "অস্থিতে পটাশিয়ামের যৌগ অল্প পরিমাণে থাকে, এটি প্রধান খনিজ নয়।",
        opt_bio_9_37_d: "ম্যাগনেসিয়াম নাইট্রেট অস্থির গঠন উপাদান নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      },
      proTipShortcut: "হাড়ের মূল শক্ত উপাদান = ক্যালসিয়াম ফসফেট।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_38",
    topicId: "top_ssc_biology_ch9_2",
    type: "MCQ",
    stem: "শ্বাসনালি (Trachea) যাতে স্বাভাবিক শ্বাস-প্রশ্বাসে কখনো চুপসে না যায়, সেজন্য এর প্রাচীরে কোন ধরনের কলা বিদ্যমান?",
    options: [
      { id: "opt_bio_9_38_a", text: "কঠিন অস্থি", isCorrect: false },
      { id: "opt_bio_9_38_b", text: "তরুণাস্থির বলয়", isCorrect: true },
      { id: "opt_bio_9_38_c", text: "ঐচ্ছিক কঙ্কাল পেশি", isCorrect: false },
      { id: "opt_bio_9_38_d", text: "অ্যারেনকাইমা টিস্যু", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: তরুণাস্থির বলয়।",
      coreConcept: "শ্বাসনালির প্রাচীরে 'C' আকৃতির তরুণাস্থি বলয় বিদ্যমান, যা নালিটিকে খোলা রেখে অবিরত বায়ু চলাচলে সহায়তা করে।",
      distractorAnalysis: {
        opt_bio_9_38_a: "শক্ত অস্থির বলয় হলে শ্বাসনালি নমনীয় থাকত না, ঘাড় নাড়ানো কঠিন হতো।",
        opt_bio_9_38_c: "ঐচ্ছিক পেশি শ্বাসনালির উন্মুক্ততা নিশ্চিত করতে পারে না।",
        opt_bio_9_38_d: "অ্যারেনকাইমা হলো জলজ উদ্ভিদের বায়ুকুঠুরিপূর্ণ টিস্যু।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      },
      proTipShortcut: "শ্বাসনালির খোলা পাইপ = তরুণাস্থি (Cartilage) এর কাজ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_39",
    topicId: "top_ssc_biology_ch9_2",
    type: "MCQ",
    stem: "কানের পিনা (Pinna) ও নাকের অগ্রভাগে তরুণাস্থি থাকার প্রধান সুবিধা কোনটি?",
    options: [
      { id: "opt_bio_9_39_a", text: "লোহিত রক্তকণিকা তৈরি করা", isCorrect: false },
      { id: "opt_bio_9_39_b", text: "চাপে বেঁকেও আগের আকৃতিতে ফেরা", isCorrect: true },
      { id: "opt_bio_9_39_c", text: "ক্যালসিয়াম নিঃসরণ করে রক্ত জমাট বাঁধা", isCorrect: false },
      { id: "opt_bio_9_39_d", text: "দেহের সম্পূর্ণ ভার একাই বহন করা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: চাপে বেঁকেও আগের আকৃতিতে ফেরা।",
      coreConcept: "তরুণাস্থি নরম ও স্থিতিস্থাপক, তাই কানের পিনা বা নাকের অগ্রভাগ বেঁকে গেলেও ভাঙে না, আগের আকৃতিতে ফিরে আসে।",
      distractorAnalysis: {
        opt_bio_9_39_a: "লোহিত রক্তকণিকা অস্থিমজ্জায় তৈরি হয়, পিনায় নয়।",
        opt_bio_9_39_c: "তরুণাস্থি ক্যালসিয়াম নিঃসরণ করে না।",
        opt_bio_9_39_d: "পিনা বা নাক দেহের ভার বহন করে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      },
      proTipShortcut: "তরুণাস্থি = নমনীয় স্থিতিস্থাপক কুশন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // ==========================================
  // TOPIC 3: অস্থিসন্ধি ও সাইনোভিয়াল সন্ধি (top_ssc_biology_ch9_3)
  // ==========================================
  {
    id: "q_bio_9_40",
    topicId: "top_ssc_biology_ch9_3",
    type: "MCQ",
    stem: "দুইয়ের অধিক অস্থির সংযোগে গঠিত সাইনোভিয়াল অস্থিসন্ধিকে কী বলা হয়?",
    options: [
      { id: "opt_bio_9_40_a", text: "সরল সাইনোভিয়াল অস্থিসন্ধি", isCorrect: false },
      { id: "opt_bio_9_40_b", text: "জটিল সাইনোভিয়াল অস্থিসন্ধি", isCorrect: true },
      { id: "opt_bio_9_40_c", text: "নিশ্চল অস্থিসন্ধি", isCorrect: false },
      { id: "opt_bio_9_40_d", text: "সিউচার সন্ধি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জটিল সাইনোভিয়াল অস্থিসন্ধি।",
      coreConcept: "একটি অস্থিসন্ধিতে দুটি মাত্র অস্থির সংযোগ হলে সরল এবং যখন দুইয়ের অধিক অস্থি মিলিত হয় তখন জটিল সাইনোভিয়াল অস্থিসন্ধি বলে (যেমন হাঁটু সন্ধি)।",
      distractorAnalysis: {
        opt_bio_9_40_a: "সরল সাইনোভিয়াল সন্ধি কেবল দুটি অস্থির সংযোগে গঠিত হয়।",
        opt_bio_9_40_c: "নিশ্চল সন্ধি সাইনোভিয়াল নয়, এটি অনড়।",
        opt_bio_9_40_d: "সিউচার সন্ধি করোটির খাঁজকাটা নিশ্চল সন্ধি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 195
      },
      proTipShortcut: "২ অস্থি = সরল; >২ অস্থি = জটিল সাইনোভিয়াল।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_41",
    topicId: "top_ssc_biology_ch9_3",
    type: "MCQ",
    stem: "মেরুদণ্ডের কশেরুকাগুলোর মধ্যকার অস্থিসন্ধি কোন প্রকারের?",
    options: [
      { id: "opt_bio_9_41_a", text: "নিশ্চল অস্থিসন্ধি", isCorrect: false },
      { id: "opt_bio_9_41_b", text: "ঈষৎ সচল অস্থিসন্ধি", isCorrect: true },
      { id: "opt_bio_9_41_c", text: "বল ও কোটরসন্ধি", isCorrect: false },
      { id: "opt_bio_9_41_d", text: "কবজা সন্ধি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ঈষৎ সচল অস্থিসন্ধি।",
      coreConcept: "মেরুদণ্ডের কশেরুকাগুলোর সন্ধি সামান্য নাড়াচাড়া করতে পারে বিধায় আমরা দেহকে সামনে, পেছনে ও পাশে বাঁকাতে পারি। এটি ঈষৎ সচল সন্ধি।",
      distractorAnalysis: {
        opt_bio_9_41_a: "নিশ্চল সন্ধি একেবারেই নাড়ানো যায় না।",
        opt_bio_9_41_c: "বল ও কোটরসন্ধি কাঁধ ও ঊরুর সম্পূর্ণ সচল সন্ধি।",
        opt_bio_9_41_d: "কবজা সন্ধি কনুই ও হাঁটুর সন্ধি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 195
      },
      proTipShortcut: "মেরুদণ্ড ঈষৎ নড়ে = ঈষৎ সচল সন্ধি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_42",
    topicId: "top_ssc_biology_ch9_3",
    type: "MCQ",
    stem: "বল ও কোটরসন্ধির একটি প্রধান বৈশিষ্ট্য কোনটি?",
    options: [
      { id: "opt_bio_9_42_a", text: "কেবল একটি নির্দিষ্ট সমতলে নড়াচড়া করা", isCorrect: false },
      { id: "opt_bio_9_42_b", text: "অস্থি অনড় থাকা ও কোনো চলন না হওয়া", isCorrect: false },
      { id: "opt_bio_9_42_c", text: "অস্থিকে প্রায় সব দিকে নাড়ানো যাওয়া", isCorrect: true },
      { id: "opt_bio_9_42_d", text: "তরুণাস্থি ও সাইনোভিয়াল রস অনুপস্থিত থাকা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অস্থিকে প্রায় সব দিকে নাড়ানো যাওয়া।",
      coreConcept: "গোল মাথাটি কোটরে বসানো থাকে বলে অস্থি বাঁকানো, পাশে চালনা করা এবং প্রায় সব দিকে নাড়ানো যায়। উদাহরণ: কাঁধ ও ঊরুসন্ধি।",
      distractorAnalysis: {
        opt_bio_9_42_a: "এক সমতলে নড়াচড়া কবজা সন্ধির বৈশিষ্ট্য।",
        opt_bio_9_42_b: "অনড় থাকা নিশ্চল সন্ধির বৈশিষ্ট্য।",
        opt_bio_9_42_d: "বল ও কোটরসন্ধি আদর্শ সাইনোভিয়াল সন্ধি, এতে রস ও তরুণাস্থি বিদ্যমান থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 195
      },
      proTipShortcut: "বল ও কোটর = বহুমুখী ৩ডি সঞ্চালন।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // ==========================================
  // TOPIC 4: পেশিতন্ত্র ও চলন (top_ssc_biology_ch9_4)
  // ==========================================
  {
    id: "q_bio_9_43",
    topicId: "top_ssc_biology_ch9_4",
    type: "MCQ",
    stem: "হাতের কনুই সোজা (Extension) করার সময় কোন ঘটনাটি ঘটে?",
    options: [
      { id: "opt_bio_9_43_a", text: "বাইসেপস সংকুচিত হয় এবং ট্রাইসেপস শিথিল হয়", isCorrect: false },
      { id: "opt_bio_9_43_b", text: "ট্রাইসেপস সংকুচিত হয় এবং বাইসেপস শিথিল হয়", isCorrect: true },
      { id: "opt_bio_9_43_c", text: "উভয় পেশি একসাথে সংকুচিত হয়ে যায়", isCorrect: false },
      { id: "opt_bio_9_43_d", text: "রেডিয়াস ও আলনা হিউমেরাসের দিকে উঠে আসে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ট্রাইসেপস সংকুচিত হয় এবং বাইসেপস শিথিল হয়।",
      coreConcept: "কনুই সোজা করতে ট্রাইসেপস পেশি সংকুচিত হয়ে আলনাকে টেনে সোজা করে হিউমেরাসের সাথে এক সরলরেখায় নিয়ে আসে, এ সময় বাইসেপস শিথিল থাকে।",
      distractorAnalysis: {
        opt_bio_9_43_a: "এটি কনুই বাঁকা (Flexion) করার সময় ঘটে।",
        opt_bio_9_43_c: "উভয় পেশি একসাথে সংকুচিত হয় না।",
        opt_bio_9_43_d: "রেডিয়াস-আলনা হিউমেরাসের কাছে আসে হাত বাঁকার সময়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.১",
        pageNumber: 197
      },
      proTipShortcut: "সোজা হাত = ট্রাইসেপস সক্রিয় ও সংকুচিত।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_44",
    topicId: "top_ssc_biology_ch9_4",
    type: "MCQ",
    stem: "টেনডন ছিঁড়ে যাওয়ার সম্ভাবনা কম থাকার বৈজ্ঞানিক কারণ কী?",
    options: [
      { id: "opt_bio_9_44_a", text: "এটি নরম ও স্থিতিস্থাপক পীততন্তু দিয়ে গঠিত", isCorrect: false },
      { id: "opt_bio_9_44_b", text: "এটি সমান্তরাল শ্বেততন্তুর শক্ত আঁটি দিয়ে গঠিত", isCorrect: true },
      { id: "opt_bio_9_44_c", text: "এর তন্তুগুলো শাখান্বিত ও জালাকারে ছড়ানো", isCorrect: false },
      { id: "opt_bio_9_44_d", text: "এতে কোনো তন্তু থাকে না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এটি সমান্তরাল শ্বেততন্তুর শক্ত আঁটি দিয়ে গঠিত।",
      coreConcept: "টেনডনে শাখা-প্রশাখাবিহীন শ্বেততন্তু গুচ্ছাকারে ও সমান্তরালে আঁটি বেঁধে থাকে। তাই এটি চাপটানের (tensile strength) বিরুদ্ধে শক্ত প্রতিরোধ গড়ে এবং অস্থি বা পেশির তুলনায় এর ছেঁড়ার সম্ভাবনা কম।",
      distractorAnalysis: {
        opt_bio_9_44_a: "পীততন্তু বেশি থাকে লিগামেন্টে; টেনডন শ্বেততন্তুময় ও শক্ত।",
        opt_bio_9_44_c: "জালাকারে ছড়ানো তন্তু লিগামেন্টের বৈশিষ্ট্য; টেনডনের তন্তু শাখাহীন ও সমান্তরাল।",
        opt_bio_9_44_d: "টেনডন ঘন শ্বেত তন্তুময় যোজক টিস্যু, অর্থাৎ তন্তুই এর মূল উপাদান।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.২",
        pageNumber: 198
      },
      proTipShortcut: "টেনডনের শক্তি = সমান্তরাল শ্বেত কোলাজেন আঁটি।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_45",
    topicId: "top_ssc_biology_ch9_4",
    type: "MCQ",
    stem: "লিগামেন্ট বা অস্থিবন্ধনী মূলত কোন প্রোটিন তন্তু সমৃদ্ধ হওয়ায় অত্যন্ত স্থিতিস্থাপক?",
    options: [
      { id: "opt_bio_9_45_a", text: "ওসিন", isCorrect: false },
      { id: "opt_bio_9_45_b", text: "ইলাস্টিন", isCorrect: true },
      { id: "opt_bio_9_45_c", text: "কেরাটিন", isCorrect: false },
      { id: "opt_bio_9_45_d", text: "হিমোগ্লোবিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ইলাস্টিন।",
      coreConcept: "লিগামেন্টে পীতবর্ণের স্থিতিস্থাপক তন্তুর সংখ্যা বেশি থাকে এবং এই ইলাস্টিক তন্তুগুলো ইলাস্টিন নামক প্রোটিন দিয়ে গঠিত।",
      distractorAnalysis: {
        opt_bio_9_45_a: "ওসিন অস্থির ম্যাট্রিক্সের প্রোটিন।",
        opt_bio_9_45_c: "কেরাটিন নখ ও চুলের প্রোটিন।",
        opt_bio_9_45_d: "হিমোগ্লোবিন লোহিত রক্তকণিকার প্রোটিন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.২",
        pageNumber: 198
      },
      proTipShortcut: "লিগামেন্টের স্থিতিস্থাপকতা = ইলাস্টিন প্রোটিন।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_46",
    topicId: "top_ssc_biology_ch9_4",
    type: "MCQ",
    stem: "জরুরি পরিস্থিতিতে দ্রুত শক্তি জোগাতে মানবদেহের কঙ্কালপেশিতে কোন পদার্থ সঞ্চিত থাকে?",
    options: [
      { id: "opt_bio_9_46_a", text: "গ্লাইকোজেন", isCorrect: true },
      { id: "opt_bio_9_46_b", text: "সেলুলোজ", isCorrect: false },
      { id: "opt_bio_9_46_c", text: "স্টার্চ বা শ্বেতসার", isCorrect: false },
      { id: "opt_bio_9_46_d", text: "ইউরিক এসিড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গ্লাইকোজেন।",
      coreConcept: "পেশিতে গ্লাইকোজেন সঞ্চিত থাকে যা ভবিষ্যতে জরুরি প্রয়োজনে দ্রুত গ্লুকোজে রূপান্তরিত হয়ে শক্তির উৎস হিসেবে কাজ করে।",
      distractorAnalysis: {
        opt_bio_9_46_b: "সেলুলোজ উদ্ভিদের কোষপ্রাচীরের উপাদান।",
        opt_bio_9_46_c: "স্টার্চ উদ্ভিদের প্রধান সঞ্চিত খাদ্য।",
        opt_bio_9_46_d: "ইউরিক এসিড নাইট্রোজেনঘটিত রেচন বর্জ্য।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২",
        pageNumber: 196
      },
      proTipShortcut: "পেশির শক্তি ভাণ্ডার = গ্লাইকোজেন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // ==========================================
  // TOPIC 5: রোগসমূহ (top_ssc_biology_ch9_5)
  // ==========================================
  {
    id: "q_bio_9_47",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "অস্টিওপোরোসিস রোগের ক্ষেত্রে নিচের কোন লক্ষণটি সাধারণত দেখা যায় না?",
    options: [
      { id: "opt_bio_9_47_a", text: "অস্থি ভঙ্গুর হয়ে যাওয়া", isCorrect: false },
      { id: "opt_bio_9_47_b", text: "পেশির শক্তি কমে যাওয়া", isCorrect: false },
      { id: "opt_bio_9_47_c", text: "অস্থির ঘনত্ব ও পুরুত্ব বেড়ে যাওয়া", isCorrect: true },
      { id: "opt_bio_9_47_d", text: "পিঠের পেছনের অংশে ব্যথা অনুভব হওয়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অস্থির ঘনত্ব ও পুরুত্ব বেড়ে যাওয়া।",
      coreConcept: "অস্টিওপোরোসিসে অস্থির খনিজ কমে অস্থির ঘনত্ব ও পুরুত্ব হ্রাস পায় (বাড়ে না)।",
      distractorAnalysis: {
        opt_bio_9_47_a: "অস্থি ভঙ্গুর হওয়া অস্টিওপোরোসিসের মূল লক্ষণ।",
        opt_bio_9_47_b: "পেশির শক্তি হ্রাস পাওয়া এই রোগের লক্ষণ।",
        opt_bio_9_47_d: "পিঠের পেছনে ও হাড়ে ব্যথা অনুভব হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 199
      },
      proTipShortcut: "অস্টিওপোরোসিস = ঘনত্ব হ্রাস (কখনোই বৃদ্ধি নয়)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_48",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "অস্টিওপোরোসিস প্রতিরোধে খাদ্যতালিকায় নিচের কোন ধরনের খাবার অগ্রাধিকার দেওয়া উচিত?",
    options: [
      { id: "opt_bio_9_48_a", text: "ননিতোলা দুধ ও সবুজ শাকসবজি", isCorrect: true },
      { id: "opt_bio_9_48_b", text: "চর্বিযুক্ত অতিরিক্ত ভাজা মাংস", isCorrect: false },
      { id: "opt_bio_9_48_c", text: "অতিরিক্ত কোমল পানীয় ও চা-কফি", isCorrect: false },
      { id: "opt_bio_9_48_d", text: "কেবল বিশুদ্ধ পরিশোধিত চিনি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ননিতোলা দুধ ও সবুজ শাকসবজি।",
      coreConcept: "ননিতোলা দুধ ও দুগ্ধজাত খাদ্য, কমলার রস, সবুজ শাকসবজি এবং সয়াদ্রব্য ক্যালসিয়াম সমৃদ্ধ হওয়ায় হাড়ের সুরক্ষায় সহায়ক।",
      distractorAnalysis: {
        opt_bio_9_48_b: "অতিরিক্ত চর্বিযুক্ত খাবার ক্যালসিয়াম শোষণে বাধা দিতে পারে।",
        opt_bio_9_48_c: "কোমল পানীয়ের ফসফরিক এসিড ও ক্যাফেইন হাড় থেকে ক্যালসিয়াম ক্ষয় বাড়ায়।",
        opt_bio_9_48_d: "চিনিতে কোনো প্রয়োজনীয় খনিজ লবণ থাকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 199
      },
      proTipShortcut: "হাড়ের পুষ্টি = দুধ, শাকসবজি ও ক্যালসিয়াম।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_49",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "রিউমাটয়েড আর্থ্রাইটিস রোগটি মূলত দেহের কোন অংশে আক্রমণ করে?",
    options: [
      { id: "opt_bio_9_49_a", text: "অস্থিসন্ধি বা গিঁটে", isCorrect: true },
      { id: "opt_bio_9_49_b", text: "বৃক্কের নেফ্রনে", isCorrect: false },
      { id: "opt_bio_9_49_c", text: "ফুসফুসের অ্যালভিওলাইয়ে", isCorrect: false },
      { id: "opt_bio_9_49_d", text: "চোখের রেটিনায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অস্থিসন্ধি বা গিঁটে।",
      coreConcept: "আর্থ্রাইটিস হলো অস্থিসন্ধির প্রদাহজনিত ব্যাধি; এতে গিঁটে গিঁটে ব্যথা ও প্রদাহ হয়ে সন্ধি শক্ত হয়ে যায়।",
      distractorAnalysis: {
        opt_bio_9_49_b: "বৃক্কে প্রদাহ হলো নেফ্রাইটিস।",
        opt_bio_9_49_c: "ফুসফুসের প্রদাহ হলো নিউমোনিয়া।",
        opt_bio_9_49_d: "রেটিনার ক্ষতি হলো রেটিনোপ্যাথি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 200
      },
      proTipShortcut: "আর্থ্রাইটিস (Arthritis) = অস্থিসন্ধির প্রদাহ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_50",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "বাতের ব্যথায় আক্রান্ত রোগীদের ক্ষেত্রে কোন ধরনের জীবনযাপন ক্ষতিকর?",
    options: [
      { id: "opt_bio_9_50_a", text: "চিকিৎসকের পরামর্শে হালকা ব্যায়াম করা", isCorrect: false },
      { id: "opt_bio_9_50_b", text: "অতিরিক্ত শারীরিক পরিশ্রম ও ভারী বোঝা বহন করা", isCorrect: true },
      { id: "opt_bio_9_50_c", text: "সুষম ও আঁশযুক্ত খাদ্য গ্রহণ করা", isCorrect: false },
      { id: "opt_bio_9_50_d", text: "যন্ত্রণাদায়ক গিঁটে কুসুম গরম সেঁক দেওয়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অতিরিক্ত শারীরিক পরিশ্রম ও ভারী বোঝা বহন করা।",
      coreConcept: "অতিরিক্ত পরিশ্রম ও ভারী কাজ প্রদাহগ্রস্ত অস্থিসন্ধির ওপর তীব্র চাপ ফেলে এবং ক্ষতি বৃদ্ধি করে।",
      distractorAnalysis: {
        opt_bio_9_50_a: "হালকা ব্যায়াম সন্ধির নমনীয়তা ঠিক রাখতে উপকারী।",
        opt_bio_9_50_c: "সুষম খাদ্য সামগ্রিক স্বাস্থ্যের জন্য প্রয়োজনীয়।",
        opt_bio_9_50_d: "কুসুম গরম সেঁক রক্ত চলাচল বাড়িয়ে ব্যথা উপশমে সাহায্য করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 200
      },
      proTipShortcut: "বাতের রোগী ভারী কাজ এড়িয়ে চলবে।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_51",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "কোন ধরনের ওষুধ দীর্ঘদিন সেবনের ফলে অস্থিক্ষয় ত্বরান্বিত হয়ে অস্টিওপোরোসিসের আশঙ্কা বাড়ে?",
    options: [
      { id: "opt_bio_9_51_a", text: "প্যারাসিটামল", isCorrect: false },
      { id: "opt_bio_9_51_b", text: "স্টেরয়েডযুক্ত ওষুধ", isCorrect: true },
      { id: "opt_bio_9_51_c", text: "অ্যান্টাসিড", isCorrect: false },
      { id: "opt_bio_9_51_d", text: "ভিটামিন সি সাপ্লিমেন্ট", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: স্টেরয়েডযুক্ত ওষুধ।",
      coreConcept: "যেসব ব্যক্তি দীর্ঘদিন যাবত স্টেরয়েডযুক্ত ওষুধ সেবন করেন, তাদের অস্টিওপোরোসিস হওয়ার আশঙ্কা অনেক বেশি থাকে (পৃষ্ঠা ১৯৯)।",
      distractorAnalysis: {
        opt_bio_9_51_a: "প্যারাসিটামল স্বল্পমেয়াদি সাধারণ ব্যথানাশক।",
        opt_bio_9_51_c: "অ্যান্টাসিড পাকস্থলীর এসিডিটি কমায়।",
        opt_bio_9_51_d: "ভিটামিন সি রোগ প্রতিরোধ ক্ষমতা বাড়ায় ও কোলাজেন তৈরিতে সাহায্য করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 199
      },
      proTipShortcut: "দীর্ঘমেয়াদি স্টেরয়েড সেবন = হাড়ের ক্যালসিয়াম ক্ষয়।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_52",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "অস্টিওপোরোসিসের প্রাথমিক অবস্থা সম্পর্কে নিচের কোনটি সঠিক?",
    options: [
      { id: "opt_bio_9_52_a", text: "গিঁট ফুলে লাল ও গরম হয়ে যায়", isCorrect: false },
      { id: "opt_bio_9_52_b", text: "তেমন কোনো উপসর্গ দেখা দেয় না", isCorrect: true },
      { id: "opt_bio_9_52_c", text: "গলাব্যথার সাথে তীব্র জ্বর হয়", isCorrect: false },
      { id: "opt_bio_9_52_d", text: "অস্থির ঘনত্ব বেড়ে যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: তেমন কোনো উপসর্গ দেখা দেয় না।",
      coreConcept: "রোগের প্রাথমিক অবস্থায় তেমন কোনো উপসর্গ থাকে না। হঠাৎ সামান্য আঘাতে কোমর বা অন্য কোনো অঙ্গের হাড় ভাঙলে অনেক সময় রোগটি ধরা পড়ে (পৃষ্ঠা ১৯৯)।",
      distractorAnalysis: {
        opt_bio_9_52_a: "গিঁট ফোলা আর্থ্রাইটিসের লক্ষণ, অস্টিওপোরোসিসের নয়।",
        opt_bio_9_52_c: "গলাব্যথা ও জ্বরের পর গিঁটে ব্যথা বাতজ্বরের দিকে ইঙ্গিত করে।",
        opt_bio_9_52_d: "এ রোগে অস্থির ঘনত্ব বাড়ে না, কমতে থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 199
      },
      proTipShortcut: "অস্টিওপোরোসিসের প্রাথমিক অবস্থা = নীরব ও লক্ষণহীন।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_53",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "একজন প্রবীণ নারী চিকিৎসকের কাছে গিয়ে জানালেন সকালে ঘুম থেকে ওঠার পর তাঁর হাতের আঙুল ও হাঁটুর গিঁট প্রচণ্ড শক্ত হয়ে থাকে ও নড়ানো যায় না। তিনি কোন রোগে আক্রান্ত হতে পারেন?",
    options: [
      { id: "opt_bio_9_53_a", text: "অস্টিওপোরোসিস", isCorrect: false },
      { id: "opt_bio_9_53_b", text: "রিউমাটয়েড আর্থ্রাইটিস", isCorrect: true },
      { id: "opt_bio_9_53_c", text: "বাতজ্বর", isCorrect: false },
      { id: "opt_bio_9_53_d", text: "পোলিও", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রিউমাটয়েড আর্থ্রাইটিস।",
      coreConcept: "অস্থিসন্ধিগুলো শক্ত হয়ে যাওয়া, নাড়াতে নিদারুণ কষ্ট হওয়া এবং গিঁট ফুলে যাওয়া রিউমাটয়েড আর্থ্রাইটিসের বৈশিষ্ট্যমূলক লক্ষণ।",
      distractorAnalysis: {
        opt_bio_9_53_a: "অস্টিওপোরোসিসে হাড় ভঙ্গুর হয় কিন্তু সকালে গিঁটের আড়ষ্টতা থাকে না।",
        opt_bio_9_53_c: "বাতজ্বর সাধারণত শিশুদের গলায় স্ট্রেপ্টোকক্কাস সংক্রমণের পর হয়।",
        opt_bio_9_53_d: "পোলিও ভাইরাসজনিত পক্ষাঘাত রোগ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 200
      },
      proTipShortcut: "সকালে গিঁট শক্ত ও আড়ষ্ট = রিউমাটয়েড আর্থ্রাইটিস।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_54",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "অস্থির সুস্থতা রক্ষায় এবং অস্টিওপোরোসিস প্রতিরোধে নিয়মিত কোন অভ্যাসটি গড়ে তোলা আবশ্যক?",
    options: [
      { id: "opt_bio_9_54_a", text: "সারাদিন সম্পূর্ণ বিশ্রামে থাকা", isCorrect: false },
      { id: "opt_bio_9_54_b", text: "নিয়মিত ব্যায়াম ও সূর্যালোক গ্রহণ", isCorrect: true },
      { id: "opt_bio_9_54_c", text: "কেবল ব্যথানাশক ওষুধ খেয়ে সক্রিয় থাকা", isCorrect: false },
      { id: "opt_bio_9_54_d", text: "শাকসবজি ও ফলমূল বর্জন করা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: নিয়মিত ব্যায়াম ও সূর্যালোক গ্রহণ।",
      coreConcept: "নিয়মিত শারীরিক ব্যায়াম অস্থির ওপর চাপ দিয়ে খনিজ শোষণ বাড়ায় এবং সূর্যালোক ত্বকে ভিটামিন ডি তৈরি করে ক্যালসিয়াম শোষণে সাহায্য করে।",
      distractorAnalysis: {
        opt_bio_9_54_a: "অলস জীবনযাপন হাড়ের ক্ষয় বহুগুণ বৃদ্ধি করে।",
        opt_bio_9_54_c: "ব্যথানাশক ওষুধ রোগ প্রতিরোধ করে না, কেবল সাময়িক উপশম দেয়।",
        opt_bio_9_54_d: "শাকসবজি ও ফলমূলে প্রচুর ক্যালসিয়াম ও অ্যান্টিঅক্সিডেন্ট থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 200
      },
      proTipShortcut: "মজবুত হাড় = নিয়মিত শরীরচর্চা + সূর্যালোক।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // ==========================================
  // CREATIVE QUESTIONS (CQ_CREATIVE 7 to 12)
  // ==========================================
  {
    id: "q_bio_9_55",
    topicId: "top_ssc_biology_ch9_1",
    type: "CQ_CREATIVE",
    stem: "বিজ্ঞান প্রদর্শনীতে কঙ্কালের দুটি অংশ দেখানো হলো। অংশ A হলো দেহের অক্ষ বরাবর থাকা করোটি, মেরুদণ্ড ও বক্ষপিঞ্জর। অংশ B হলো হাত, পা, স্কন্ধচক্র ও শ্রোণিচক্র। প্রদর্শক বললেন, “অংশ A আমাদের গুরুত্বপূর্ণ অঙ্গ রক্ষা করে আর অংশ B আমাদের চলাফেরায় সাহায্য করে।”",
    options: null,
    explanation: {
      directAnswer: "অংশ A অক্ষীয় কঙ্কাল; মেরুদণ্ড ও বক্ষপিঞ্জরের গঠন সুষুম্নাকাণ্ড ও হৃৎপিণ্ডকে রক্ষা করে। অংশ B-এর অস্থি নিজে নড়ে না; পেশির টানে নড়ে, তাই চলন দুটির যৌথ ফল।",
      coreConcept: "অক্ষীয় কঙ্কাল দেহের সুরক্ষায় এবং উপাঙ্গীয় কঙ্কাল দৈহিক চলনে ভূমিকা রাখে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১",
        pageNumber: 192
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "১২৬টি লিখলে ১।" },
      kha: { mark: 2, criteria: "ম্যান্ডিবল সচল ও অন্যগুলো নিশ্চল লিখলে ১; চিবানো বা কথা বলার সাথে সম্পর্ক দেখালে ১।" },
      ga: { mark: 3, criteria: "অংশ A-কে অক্ষীয় কঙ্কাল হিসেবে চিহ্নিত করলে ১; মেরুদণ্ডের গঠন ও সুষুম্নাকাণ্ডের সুরক্ষা লিখলে ১; বক্ষপিঞ্জরের গঠন ও হৃৎপিণ্ডের সুরক্ষা লিখলে ১।" },
      gha: { mark: 4, criteria: "অংশ B-কে উপাঙ্গীয় কঙ্কাল হিসেবে চিহ্নিত করলে ১; পেশির টানে অস্থি নড়ার প্রক্রিয়া উদাহরণসহ লিখলে ২; একটি ছাড়া অন্যটি কেন অচল তা দেখিয়ে সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন ২০২৪",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_56",
    topicId: "top_ssc_biology_ch9_2",
    type: "CQ_CREATIVE",
    stem: "দশম শ্রেণির শিক্ষার্থী তামিম লক্ষ্য করল, তীব্র রোদে বাইরে খেলতে যাওয়া তার সহপাঠীদের তুলনায় যারা সারাদিন বদ্ধ ফ্ল্যাটে ভিডিও গেম খেলে, তাদের হাড়ের শক্তি তুলনামূলক কম। শিক্ষক ক্লাসে জানালেন, অস্থি গঠনের জন্য ক্যালসিয়ামের পাশাপাশি ত্বকে এক বিশেষ ভিটামিন সংশ্লেষিত হওয়া অত্যন্ত জরুরি।",
    options: null,
    explanation: {
      directAnswer: "সূর্যালোকে ত্বকের কোলেস্টেরল থেকে ভিটামিন ডি তৈরি হয়, যা অস্থি গঠনে লাগে; তাই ঘরবন্দিদের হাড় দুর্বল। অস্থি দৃঢ়তা ও ভারবহন, তরুণাস্থি নমনীয়তা ও ঘর্ষণরোধ নিশ্চিত করে।",
      coreConcept: "ত্বকের কোলেস্টেরল থেকে ভিটামিন ডি সংশ্লেষিত হয়ে অন্ত্রে ক্যালসিয়াম ও ফসফরাস শোষণ নিয়ন্ত্রণ করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "৬০% লিখলে ১।" },
      kha: { mark: 2, criteria: "তন্তুময় আবরণী হিসেবে সুরক্ষার কথা লিখলে ১; ব্যাপনে পুষ্টি সরবরাহের কথা লিখলে ১।" },
      ga: { mark: 3, criteria: "ত্বকের কোলেস্টেরল থেকে যকৃৎ ও বৃক্ক হয়ে ভিটামিন ডি তৈরির ধাপ লিখলে ২; ভিটামিন ডি ও ক্যালসিয়ামের সাথে হাড়ের শক্তির সম্পর্ক তামিমের পর্যবেক্ষণে প্রয়োগ করলে ১।" },
      gha: { mark: 4, criteria: "মাতৃকার পার্থক্যের সাথে দৃঢ়তার সম্পর্ক লিখলে ১; অস্থির ভারবহন বা রক্ষণে ভূমিকায় ১; তরুণাস্থির ঘর্ষণরোধ বা নমনীয়তার ভূমিকায় ১; দুটির পরিপূরক ভূমিকার সিদ্ধান্তে ১।" }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_57",
    topicId: "top_ssc_biology_ch9_3",
    type: "CQ_CREATIVE",
    stem: "একজন অর্থোপেডিক সার্জন এক্স-রে দেখে রোগীকে বললেন, “আপনার হাঁটু সন্ধির সাইনোভিয়াল রস শুকিয়ে যাওয়ায় দুটি অস্থির তরুণাস্থিময় প্রান্তের মাঝে সরাসরি ঘর্ষণ হচ্ছে। ফলে আপনি হাঁটতে গেলে প্রচণ্ড ব্যথা অনুভব করছেন।”",
    options: null,
    explanation: {
      directAnswer: "রোগীর হাঁটুর সাইনোভিয়াল রস কমে তরুণাস্থিতে সরাসরি ঘর্ষণ হচ্ছে। রস ঘর্ষণ কমায় বলে পেশির শক্তি চলনে লাগে, ঘর্ষণ কাটাতে নষ্ট হয় না।",
      coreConcept: "সাইনোভিয়াল রস ও আর্টিকুলার কার্টিলেজ যৌথভাবে সন্ধির ক্ষয় রোধ করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 195
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "সাইনোভিয়াল সন্ধির গহ্বরে থাকা ঘর্ষণরোধী তরল লিখলে ১।" },
      kha: { mark: 2, criteria: "দুটি অস্থি থাকলে সরল লিখলে ১; দুইয়ের অধিক থাকলে জটিল লিখলে ১।" },
      ga: { mark: 3, criteria: "অন্তত চারটি অংশের নাম লিখলে ১; অংশগুলোর গঠন বা কাজ লিখলে ১; রোগীর সমস্যা কোন অংশে তা মেলালে ১।" },
      gha: { mark: 4, criteria: "রস ঘর্ষণ কমায় এবং তাতে পেশির শক্তি কম লাগে, এ সম্পর্ক দেখালে ২; রোগীর ক্ষেত্রে রস কমার ফল বিশ্লেষণ করলে ১; তরুণাস্থির সহযোগী ভূমিকাসহ সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_58",
    topicId: "top_ssc_biology_ch9_4",
    type: "CQ_CREATIVE",
    stem: "রোবট তৈরির কর্মশালায় শিক্ষার্থীরা দেখল, রোবটের বাহু ভাঁজ ও সোজা করতে বিপরীত দিকের দুটি তার পালা করে টান দেয়। একটি তার টানলে অন্যটি ঢিলা থাকে। প্রশিক্ষক বললেন, “মানুষের বাহুতেও ঠিক একইভাবে দুটি পেশি কাজ করে।”",
    options: null,
    explanation: {
      directAnswer: "ট্রাইসেপসের সংকোচন ও বাইসেপসের শিথিলতায় কনুই সোজা হয়, ঠিক রোবটের পালা করে টানা দুটি তারের মতো। পেশির টান ছাড়া কঙ্কাল নড়তে পারে না, তবে কঙ্কাল কিছু কাজ পেশি ছাড়াও করে।",
      coreConcept: "পেশি কেবল সংকোচন করতে পারে, তাই বিপরীতমুখী পেশিজোড় চলন নিয়ন্ত্রণ করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.১",
        pageNumber: 197
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "পেশির শক্ত রজ্জুর মতো প্রান্ত, যা অস্থির সাথে যুক্ত থাকে, লিখলে ১।" },
      kha: { mark: 2, criteria: "তন্তু সারকোলেমায় যুক্ত হওয়ার কথা লিখলে ১; অ্যারিওলার টিস্যুর অবিচ্ছিন্ন যোগাযোগের কথা লিখলে ১।" },
      ga: { mark: 3, criteria: "রোবটের দুটি তারের সাথে ট্রাইসেপস ও বাইসেপসের মিল দেখালে ১; ট্রাইসেপস সংকুচিত ও বাইসেপস শিথিল হওয়ার কথা লিখলে ১; রেডিয়াস-আলনা হিউমেরাসের সাথে প্রায় সরলরেখায় আসা লিখলে ১।" },
      gha: { mark: 4, criteria: "পেশির টানে অস্থি নড়ার যুক্তি রোবটের তুলনাসহ দিলে ২; পেশি ছাড়াও কঙ্কাল করে এমন অন্তত একটি কাজ দেখালে ১; সীমাসহ স্পষ্ট সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_59",
    topicId: "top_ssc_biology_ch9_4",
    type: "CQ_CREATIVE",
    stem: "ব্যাডমিন্টন খেলার সময় হঠাৎ জাম্প করতে গিয়ে সোহানের পায়ের পেছনের অ্যাকিলিস টেনডনে তীব্র টান পড়ে এবং অন্যদিকে রাসেলের হাঁটুর লিগামেন্ট মচকে যায়। চিকিৎসক দুজনের চিকিৎসায় ভিন্ন ধরনের নির্দেশনা দিলেন।",
    options: null,
    explanation: {
      directAnswer: "সোহানের আঘাত টেনডনে (ঘন সমান্তরাল শ্বেততন্তু), রাসেলের লিগামেন্টে (জালাকার, পীততন্তু বেশি)। লিগামেন্ট হাড়কে জায়গায় রেখে অঙ্গকে নিরাপদে নড়তে দেয়।",
      coreConcept: "টেনডন শ্বেত তন্তুময় এবং কম স্থিতিস্থাপক; লিগামেন্ট পীত তন্তুময় এবং স্থিতিস্থাপক।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.২",
        pageNumber: 198
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ঘন শ্বেত তন্তুময় যোজক টিস্যু লিখলে ১।" },
      kha: { mark: 2, criteria: "ঘন টিস্যু বা কম রক্ত সরবরাহের কারণ লিখলে ১; মেরামত ধীর হওয়া বা পেশির টানে প্রান্ত সরে যাওয়ার ব্যাখ্যা দিলে ১।" },
      ga: { mark: 3, criteria: "সোহানের টেনডন ও রাসেলের লিগামেন্ট কী যুক্ত করে তা লিখলে ১; তন্তু, বিন্যাস ও স্থিতিস্থাপকতার অন্তত তিনটি পার্থক্যে ২।" },
      gha: { mark: 4, criteria: "অস্থি আটকে রেখে স্থানচ্যুতি রোধের কাজ লিখলে ১; পীততন্তুর স্থিতিস্থাপকতায় চলনের সুযোগ ব্যাখ্যা করলে ১; রাসেলের ক্ষেত্রে ফল বিশ্লেষণ করলে ১; যুক্তিসহ সিদ্ধান্তে ১।" }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_60",
    topicId: "top_ssc_biology_ch9_5",
    type: "CQ_CREATIVE",
    stem: "একটি স্বাস্থ্য সচেতনতা শিবিরে চিকিৎসক বললেন, “আমাদের এলাকায় বয়স্ক নারীদের মেনোপজের পর একটি অস্থিক্ষয় রোগের প্রকোপ বাড়ছে, এতে সামান্য আঘাতেই হাড় ভেঙে যায়। অথচ অল্প বয়স থেকেই সুষম খাদ্য ও ক্যালসিয়াম গ্রহণ এবং নিয়মিত ব্যায়াম করলে এ রোগ অনেকটাই প্রতিরোধ করা যায়।”",
    options: null,
    explanation: {
      directAnswer: "রোগটি অস্টিওপোরোসিস; পঞ্চাশোর্ধ্বদের দৈনিক ১২০০ মিলিগ্রাম ক্যালসিয়াম দরকার। সচেতনতা ও খাদ্যাভ্যাস ঝুঁকি অনেক কমায়, তবে মেনোপজ ও বয়সের মতো কারণ থাকায় পুরো নির্মূল করতে পারে না।",
      coreConcept: "ক্যালসিয়াম ও ইস্ট্রোজেন ঘাটতিতে হাড়ের ফাঁপা হওয়া এবং খাদ্যাভ্যাস ও ব্যায়ামের ভূমিকা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 199
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ঘনত্বমাপক যন্ত্র (বা DEXA স্ক্যান) লিখলে ১।" },
      kha: { mark: 2, criteria: "গিঁটের ব্যথা বা শক্ত ভাব কমার কথা লিখলে ১; রক্ত চলাচল বাড়া বা পেশি শিথিল হওয়ার কারণ দিলে ১।" },
      ga: { mark: 3, criteria: "রোগটি অস্টিওপোরোসিস হিসেবে শনাক্ত করলে ১; দৈনিক ১২০০ মিলিগ্রাম ও তার কারণ লিখলে ১; অন্তত তিনটি উপযুক্ত খাবার লিখলে ১।" },
      gha: { mark: 4, criteria: "খাদ্য, সূর্যালোক ও ব্যায়াম কীভাবে ঝুঁকি কমায় তা লিখলে ২; বয়স, মেনোপজ বা স্টেরয়েডের মতো অন্য কারণ দেখালে ১; ‘নির্মূল’ না ‘হ্রাস’, সে সিদ্ধান্ত যুক্তিসহ দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
