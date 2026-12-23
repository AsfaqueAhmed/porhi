import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter9QuestionsBatch1: QuestionData[] = [
  // ==========================================
  // TOPIC 1: মানবকঙ্কালের পরিচিতি ও ভূমিকা (top_ssc_biology_ch9_1)
  // ==========================================
  {
    id: "q_bio_9_01",
    topicId: "top_ssc_biology_ch9_1",
    type: "MCQ",
    stem: "একজন পূর্ণবয়স্ক সুস্থ মানুষের কঙ্কালে মোট কতটি অস্থি থাকে?",
    options: [
      { id: "opt_bio_9_01_a", text: "২০৬টি", isCorrect: true },
      { id: "opt_bio_9_01_b", text: "৩০০টি", isCorrect: false },
      { id: "opt_bio_9_01_c", text: "১২৬টি", isCorrect: false },
      { id: "opt_bio_9_01_d", text: "৮০টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২০৬টি।",
      coreConcept: "পূর্ণবয়স্ক মানুষের কঙ্কাল লম্বা, ছোট, চ্যাপ্টা ও অসম আকৃতির মোট ২০৬টি অস্থি দিয়ে গঠিত।",
      distractorAnalysis: {
        opt_bio_9_01_b: "শিশুর কঙ্কালে অস্থি সংখ্যা প্রায় ৩০০টি থাকে, যা পরবর্তীতে পরস্পরের সাথে জোড়া লেগে কমে যায়।",
        opt_bio_9_01_c: "১২৬টি হলো উপাঙ্গীয় কঙ্কালের (হাত, পা ও অস্থিচক্র) মোট অস্থির সংখ্যা।",
        opt_bio_9_01_d: "৮০টি হলো কেন্দ্রীয় অক্ষীয় কঙ্কালের (করোটি, মেরুদণ্ড ও বক্ষপিঞ্জর) অস্থির সংখ্যা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১",
        pageNumber: 192
      },
      proTipShortcut: "মনে রাখো: পূর্ণবয়স্কে ২০৬, আর অক্ষে ৮০ এবং উপাঙ্গে ১২৬ (৮০ + ১২৬ = ২০৬)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_02",
    topicId: "top_ssc_biology_ch9_1",
    type: "MCQ",
    stem: "নিচের কোনটি মানবদেহের বহিঃকঙ্কালের (Exoskeleton) অন্তর্ভুক্ত?",
    options: [
      { id: "opt_bio_9_02_a", text: "হিউমেরাস ও ফিমার", isCorrect: false },
      { id: "opt_bio_9_02_b", text: "নখ, চুল ও লোম", isCorrect: true },
      { id: "opt_bio_9_02_c", text: "স্টার্নাম ও পর্শুকা", isCorrect: false },
      { id: "opt_bio_9_02_d", text: "কানের তরুণাস্থি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: নখ, চুল ও লোম।",
      coreConcept: "কঙ্কালের যে অংশগুলো দেহের বাইরে অবস্থান করে এবং দৃশ্যমান, তাকে বহিঃকঙ্কাল বলে; যেমন নখ, চুল ও লোম।",
      distractorAnalysis: {
        opt_bio_9_02_a: "হিউমেরাস ও ফিমার হলো অন্তঃকঙ্কালের দীর্ঘ অস্থি।",
        opt_bio_9_02_c: "স্টার্নাম ও পর্শুকা বক্ষপিঞ্জরের অভ্যন্তরীণ অন্তঃকঙ্কালীয় অস্থি।",
        opt_bio_9_02_d: "কানের তরুণাস্থি অন্তঃকঙ্কালের অংশ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১",
        pageNumber: 193
      },
      proTipShortcut: "বাইরে যা দেখা যায় ও কাটা যায় (নখ, চুল) = বহিঃকঙ্কাল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_03",
    topicId: "top_ssc_biology_ch9_1",
    type: "MCQ",
    stem: "মানবদেহের লোহিত রক্তকণিকা (Red Blood Cell) প্রধানত কঙ্কালের কোন অংশ থেকে উৎপন্ন হয়?",
    options: [
      { id: "opt_bio_9_03_a", text: "পেরিঅস্টিয়াম আবরণী", isCorrect: false },
      { id: "opt_bio_9_03_b", text: "লাল অস্থিমজ্জা", isCorrect: true },
      { id: "opt_bio_9_03_c", text: "তরুণাস্থির ল্যাকিউনি", isCorrect: false },
      { id: "opt_bio_9_03_d", text: "সাইনোভিয়াল গহ্বর", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: লাল অস্থিমজ্জা।",
      coreConcept: "অস্থির ভেতরের অস্থিমজ্জা থেকে লোহিত রক্তকণিকা উৎপন্ন হয়। এটি কঙ্কালের পাঁচটি কাজের একটি (পৃষ্ঠা ১৯৩)।",
      distractorAnalysis: {
        opt_bio_9_03_a: "পেরিঅস্টিয়াম হলো অস্থির বহিঃস্থ তন্তুময় আবরণী।",
        opt_bio_9_03_c: "ল্যাকিউনি হলো তরুণাস্থির ভেতরের গহ্বর যা কন্ড্রোসাইট ধারণ করে।",
        opt_bio_9_03_d: "সাইনোভিয়াল গহ্বর অস্থিসন্ধিতে সাইনোভিয়াল রস ধারণ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.১",
        pageNumber: 193
      },
      proTipShortcut: "রক্তকণিকার জন্মশালা = অস্থির ভেতরের মজ্জা (Bone marrow)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_04",
    topicId: "top_ssc_biology_ch9_1",
    type: "MCQ",
    stem: "মানবদেহের মেরুদণ্ড কতটি কশেরুকা (Vertebrae) নিয়ে গঠিত?",
    options: [
      { id: "opt_bio_9_04_a", text: "১২টি", isCorrect: false },
      { id: "opt_bio_9_04_b", text: "২৪টি", isCorrect: false },
      { id: "opt_bio_9_04_c", text: "৩৩টি", isCorrect: true },
      { id: "opt_bio_9_04_d", text: "২০৬টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৩৩টি।",
      coreConcept: "মানব মেরুদণ্ড ৩৩টি কশেরুকা নিয়ে গঠিত। পূর্ণবয়স্কে নিচের দিকের স্যাক্রাম (৫টি) ও ককসিক্স (৪টি) জোড়া লেগে দুটি অস্থি হয়, তাই ২০৬টি অস্থির হিসাবে মেরুদণ্ডকে ২৬টি ধরা হয়।",
      distractorAnalysis: {
        opt_bio_9_04_a: "১২টি হলো শুধু বক্ষদেশীয় কশেরুকার সংখ্যা।",
        opt_bio_9_04_b: "২৪টি হলো মোট পর্শুকার (রিবস) সংখ্যা।",
        opt_bio_9_04_d: "২০৬টি হলো সম্পূর্ণ কঙ্কালের মোট অস্থির সংখ্যা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · চিত্র ৯.০১",
        pageNumber: 192
      },
      proTipShortcut: "মেরুদণ্ডের কশেরুকা সংখ্যা = ৩৩টি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_05",
    topicId: "top_ssc_biology_ch9_1",
    type: "MCQ",
    stem: "মুখমণ্ডলের একমাত্র নাড়াচাড়া করা যায় এমন অস্থি কোনটি?",
    options: [
      { id: "opt_bio_9_05_a", text: "ম্যাক্সিলা", isCorrect: false },
      { id: "opt_bio_9_05_b", text: "ম্যান্ডিবল", isCorrect: true },
      { id: "opt_bio_9_05_c", text: "স্টার্নাম", isCorrect: false },
      { id: "opt_bio_9_05_d", text: "ক্ল্যাভিকল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ম্যান্ডিবল।",
      coreConcept: "ম্যান্ডিবল হলো নিচের চোয়ালের অস্থি যা চর্বণ ও কথা বলার সুবিধার্থে সচল ও নাড়াচাড়া করা যায়।",
      distractorAnalysis: {
        opt_bio_9_05_a: "ম্যাক্সিলা হলো উপরের চোয়ালের অনড় অস্থি।",
        opt_bio_9_05_c: "স্টার্নাম হলো বুকের সামনের চ্যাপ্টা অস্থি।",
        opt_bio_9_05_d: "ক্ল্যাভিকল হলো বক্ষঅস্থিচক্রের কণ্ঠাস্থি বা বিউটি বোন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · চিত্র ৯.০১",
        pageNumber: 192
      },
      proTipShortcut: "মুখের নিচের চোয়াল যা নড়ে = ম্যান্ডিবল (Mandible)।"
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
    id: "q_bio_9_06",
    topicId: "top_ssc_biology_ch9_2",
    type: "MCQ",
    stem: "জীবিত অস্থিকোষের কঠিন অংশের কত শতাংশ অজৈব যৌগ দ্বারা গঠিত?",
    options: [
      { id: "opt_bio_9_06_a", text: "৪০%", isCorrect: false },
      { id: "opt_bio_9_06_b", text: "৫০%", isCorrect: false },
      { id: "opt_bio_9_06_c", text: "৬০%", isCorrect: true },
      { id: "opt_bio_9_06_d", text: "৭০%", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৬০%।",
      coreConcept: "জীবিত অস্থিকোষে ৪০% জৈব এবং ৬০% অজৈব যৌগিক পদার্থ নিয়ে গঠিত।",
      distractorAnalysis: {
        opt_bio_9_06_a: "৪০% হলো অস্থির জৈব যৌগের পরিমাণ।",
        opt_bio_9_06_b: "৫০% হলো অস্থির পানির সর্বোচ্চ শতকরা হার (৪০-৫০ ভাগ)।",
        opt_bio_9_06_d: "বইয়ে অজৈব অংশ ৬০% দেওয়া আছে; ৭০% হলে জৈব অংশ হতো ৩০%, যা সঠিক নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      },
      proTipShortcut: "অস্থির কঠিন অংশ: জৈব ৪০% : অজৈব ৬০%।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_07",
    topicId: "top_ssc_biology_ch9_2",
    type: "MCQ",
    stem: "তরুণাস্থির কোষগুলো থেকে নিঃসৃত শক্ত, ঈষদচ্ছ ও হালকা নীল বর্ণের রাসায়নিক বস্তুর নাম কী?",
    options: [
      { id: "opt_bio_9_07_a", text: "ওসিন (Ossein)", isCorrect: false },
      { id: "opt_bio_9_07_b", text: "কন্ড্রিন (Chondrin)", isCorrect: true },
      { id: "opt_bio_9_07_c", text: "ইলাস্টিন (Elastin)", isCorrect: false },
      { id: "opt_bio_9_07_d", text: "কেরাটিন (Keratin)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কন্ড্রিন (Chondrin)।",
      coreConcept: "তরুণাস্থি কোষগুলো থেকে কন্ড্রিন নামক রাসায়নিক বস্তু বের হয় এবং এর বর্ণ হালকা নীল হয়।",
      distractorAnalysis: {
        opt_bio_9_07_a: "ওসিন হলো অস্থির ম্যাট্রিক্সে থাকা জৈব প্রোটিন।",
        opt_bio_9_07_c: "ইলাস্টিন হলো লিগামেন্টের পীতবর্ণের স্থিতিস্থাপক তন্তুর প্রোটিন।",
        opt_bio_9_07_d: "কেরাটিন নখ ও চুলে বিদ্যমান প্রোটিন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      },
      proTipShortcut: "তরুণাস্থি (Cartilage) এর ম্যাট্রিক্স = কন্ড্রিন (Chondrin)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_08",
    topicId: "top_ssc_biology_ch9_2",
    type: "MCQ",
    stem: "তরুণাস্থির বহির্ভাগে আবৃত তন্তুময় যোজক কলার আবরণের নাম কী?",
    options: [
      { id: "opt_bio_9_08_a", text: "পেরিঅস্টিয়াম", isCorrect: false },
      { id: "opt_bio_9_08_b", text: "পেরিকন্ড্রিয়াম", isCorrect: true },
      { id: "opt_bio_9_08_c", text: "সারকোলেমা", isCorrect: false },
      { id: "opt_bio_9_08_d", text: "পেরিকার্ডিয়াম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পেরিকন্ড্রিয়াম।",
      coreConcept: "সব তরুণাস্থি একটি তন্তুময় যোজক কলা নির্মিত আবরণী দিয়ে পরিবেষ্টিত থাকে, যাকে পেরিকন্ড্রিয়াম বলে।",
      distractorAnalysis: {
        opt_bio_9_08_a: "পেরিঅস্টিয়াম হলো অস্থির বহিঃআবরণ।",
        opt_bio_9_08_c: "সারকোলেমা হলো পেশিতন্তুর ঝিল্লি।",
        opt_bio_9_08_d: "পেরিকার্ডিয়াম হলো হৃৎপিণ্ডের দ্বিস্তরবিশিষ্ট পর্দা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      },
      proTipShortcut: "অস্থির আবরণী = পেরিঅস্টিয়াম; তরুণাস্থির আবরণী = পেরিকন্ড্রিয়াম।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_09",
    topicId: "top_ssc_biology_ch9_2",
    type: "MCQ",
    stem: "সূর্যের আলোর প্রভাবে ত্বকের কোন উপাদানটির রাসায়নিক পরিবর্তন থেকে ভিটামিন ডি তৈরির সূচনা হয়?",
    options: [
      { id: "opt_bio_9_09_a", text: "গ্লুকোজ", isCorrect: false },
      { id: "opt_bio_9_09_b", text: "কোলেস্টেরল", isCorrect: true },
      { id: "opt_bio_9_09_c", text: "মেলানিন", isCorrect: false },
      { id: "opt_bio_9_09_d", text: "হিমোগ্লোবিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কোলেস্টেরল।",
      coreConcept: "সূর্যের আলো ত্বকে অবস্থিত কোলেস্টেরলের এমন রাসায়নিক পরিবর্তন ঘটায়, যা যকৃৎ এবং বৃক্কে ধারাবাহিক পরিবর্তনের পর ভিটামিন D সংশ্লেষণ করে।",
      distractorAnalysis: {
        opt_bio_9_09_a: "গ্লুকোজ কোষীয় শ্বসনে শক্তি উৎপাদনে ভাঙে।",
        opt_bio_9_09_c: "মেলানিন ত্বকের বর্ণ নির্ধারণকারী রঞ্জক পদার্থ।",
        opt_bio_9_09_d: "হিমোগ্লোবিন লোহিত রক্তকণিকায় থাকা অক্সিজেন পরিবহনকারী প্রোটিন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      },
      proTipShortcut: "ত্বকের কোলেস্টেরল + রোদ = ভিটামিন ডি।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_10",
    topicId: "top_ssc_biology_ch9_2",
    type: "MCQ",
    stem: "তরুণাস্থির মাতৃকায় কন্ড্রিনের মাঝে যে গহ্বর দেখা যায়, তাকে কী বলে?",
    options: [
      { id: "opt_bio_9_10_a", text: "হেভারসিয়ান নালি", isCorrect: false },
      { id: "opt_bio_9_10_b", text: "ল্যাকিউনি বা ক্যাপসুল", isCorrect: true },
      { id: "opt_bio_9_10_c", text: "সাইনোভিয়াল গহ্বর", isCorrect: false },
      { id: "opt_bio_9_10_d", text: "মজ্জা গহ্বর", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ল্যাকিউনি বা ক্যাপসুল।",
      coreConcept: "কন্ড্রিনের মাঝে যে গহ্বরগুলো দেখা যায়, সেগুলোকে ক্যাপসুল বা ল্যাকিউনি (Lacunae) বলে। এর ভেতর কন্ড্রোব্লাস্ট বা কন্ড্রোসাইট থাকে।",
      distractorAnalysis: {
        opt_bio_9_10_a: "হেভারসিয়ান নালি অস্থির সূক্ষ্ম গঠনে রক্তনালি বহন করে।",
        opt_bio_9_10_c: "সাইনোভিয়াল গহ্বর অস্থিসন্ধির দুটি অস্থির মধ্যবর্তী ফাঁকা স্থান।",
        opt_bio_9_10_d: "মজ্জা গহ্বর দীর্ঘ অস্থির কেন্দ্রে মজ্জা ধারণ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      },
      proTipShortcut: "তরুণাস্থির কোষঘর = ল্যাকিউনি (Lacunae)।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // ==========================================
  // TOPIC 3: অস্থিসন্ধি ও সাইনোভিয়াল সন্ধি (top_ssc_biology_ch9_3)
  // ==========================================
  {
    id: "q_bio_9_11",
    topicId: "top_ssc_biology_ch9_3",
    type: "MCQ",
    stem: "নিচের কোন অস্থিসন্ধিটি সম্পূর্ণ নিশ্চল (Fixed Joint)?",
    options: [
      { id: "opt_bio_9_11_a", text: "করোটিকা অস্থিসন্ধি", isCorrect: true },
      { id: "opt_bio_9_11_b", text: "মেরুদণ্ডের কশেরুকা সন্ধি", isCorrect: false },
      { id: "opt_bio_9_11_c", text: "কনুইয়ের সন্ধি", isCorrect: false },
      { id: "opt_bio_9_11_d", text: "ঊরুসন্ধি (Hip joint)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: করোটিকা অস্থিসন্ধি।",
      coreConcept: "করোটিকার অস্থিগুলোর সন্ধি নাড়ানো যায় না, তাই এটি নিশ্চল অস্থিসন্ধি। মেরুদণ্ডের সন্ধিতে সামান্য নড়াচড়া হয় বলেই আমরা দেহ সামনে, পিছনে ও পাশে বাঁকাতে পারি; তাই সেটি সম্পূর্ণ নিশ্চল নয়।",
      distractorAnalysis: {
        opt_bio_9_11_b: "মেরুদণ্ডের কশেরুকা সন্ধি হলো ঈষৎ সচল সন্ধি।",
        opt_bio_9_11_c: "কনুইয়ের সন্ধি হলো পূর্ণ সচল কবজা সন্ধি।",
        opt_bio_9_11_d: "ঊরুসন্ধি হলো পূর্ণ সচল বল ও কোটরসন্ধি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 195
      },
      proTipShortcut: "খুলির করোটিকা সন্ধি অনড় = নিশ্চল সন্ধি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_12",
    topicId: "top_ssc_biology_ch9_3",
    type: "MCQ",
    stem: "সাইনোভিয়াল অস্থিসন্ধিতে তরুণাস্থি এবং সাইনোভিয়াল রসের প্রধান শারীরবৃত্তীয় ভূমিকা কোনটি?",
    options: [
      { id: "opt_bio_9_12_a", text: "অস্থিতে রক্ত উৎপাদন বৃদ্ধি করা", isCorrect: false },
      { id: "opt_bio_9_12_b", text: "ঘর্ষণ ও ক্ষয় কমিয়ে নড়াচড়া সহজ করা", isCorrect: true },
      { id: "opt_bio_9_12_c", text: "ক্যালসিয়াম নিঃসরণ করে অস্থি ধ্বংস করা", isCorrect: false },
      { id: "opt_bio_9_12_d", text: "পেশিকে অস্থির সাথে স্থায়ীভাবে জোড়া লাগানো", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ঘর্ষণ ও ক্ষয় কমিয়ে নড়াচড়া সহজ করা।",
      coreConcept: "অস্থিসন্ধিতে সাইনোভিয়াল রস ও তরুণাস্থি থাকায় অস্থিতে অস্থিতে ঘর্ষণ ও ক্ষয় হ্রাস পায় এবং নড়াচড়ায় কম শক্তি ব্যয় হয়।",
      distractorAnalysis: {
        opt_bio_9_12_a: "রক্ত উৎপাদন অস্থিমজ্জার কাজ, সাইনোভিয়াল রসের নয়।",
        opt_bio_9_12_c: "সাইনোভিয়াল রস অস্থি ধ্বংস করে না, বরং ক্ষয় থেকে বাঁচায়।",
        opt_bio_9_12_d: "পেশিকে অস্থির সাথে জোড়া লাগায় টেনডন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 195
      },
      proTipShortcut: "সাইনোভিয়াল রস = লুব্রিকেন্ট (ঘর্ষণরোধী পিচ্ছিল রস)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_13",
    topicId: "top_ssc_biology_ch9_3",
    type: "MCQ",
    stem: "কাঁধের স্কন্ধসন্ধি এবং নিতম্বের ঊরুসন্ধি কোন ধরনের সাইনোভিয়াল সন্ধির উদাহরণ?",
    options: [
      { id: "opt_bio_9_13_a", text: "কবজা সন্ধি", isCorrect: false },
      { id: "opt_bio_9_13_b", text: "বল ও কোটরসন্ধি", isCorrect: true },
      { id: "opt_bio_9_13_c", text: "নিশ্চল অস্থিসন্ধি", isCorrect: false },
      { id: "opt_bio_9_13_d", text: "ঈষৎ সচল অস্থিসন্ধি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বল ও কোটরসন্ধি।",
      coreConcept: "বল ও কোটরসন্ধিতে একটি অস্থির মাথার মতো গোল অংশ অন্য অস্থির কোটরে নিবিষ্ট থাকে; যেমন কাঁধ ও ঊরুসন্ধি।",
      distractorAnalysis: {
        opt_bio_9_13_a: "কবজা সন্ধি থাকে কনুই, জানু ও আঙুলে; তা কেবল এক দিকে নড়ে।",
        opt_bio_9_13_c: "নিশ্চল সন্ধি থাকে করোটিকায়।",
        opt_bio_9_13_d: "ঈষৎ সচল সন্ধি থাকে মেরুদণ্ডে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 195
      },
      proTipShortcut: "কাঁধ ও ঊরুসন্ধি সব দিকে ঘোরে = বল ও কোটরসন্ধি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_14",
    topicId: "top_ssc_biology_ch9_3",
    type: "MCQ",
    stem: "হাতের কনুই এবং পায়ের জানু বা হাঁটুতে কোন ধরনের অস্থিসন্ধি দেখা যায়?",
    options: [
      { id: "opt_bio_9_14_a", text: "বল ও কোটরসন্ধি", isCorrect: false },
      { id: "opt_bio_9_14_b", text: "কবজা সন্ধি", isCorrect: true },
      { id: "opt_bio_9_14_c", text: "সিউচার সন্ধি", isCorrect: false },
      { id: "opt_bio_9_14_d", text: "পিভট সন্ধি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কবজা সন্ধি।",
      coreConcept: "দরজার পাল্লার মতো কেবল একদিকে নাড়ানো যায় এমন সন্ধি হলো কবজা সন্ধি; যেমন কনুই ও হাঁটু।",
      distractorAnalysis: {
        opt_bio_9_14_a: "বল ও কোটরসন্ধি সব দিকে ঘোরানো যায়।",
        opt_bio_9_14_c: "সিউচার সন্ধি অনড় থাকে।",
        opt_bio_9_14_d: "পিভট সন্ধি অক্ষ বরাবর ঘোরে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 196
      },
      proTipShortcut: "দরজার কবজা = কনুই ও হাঁটু (একদিকে চলন)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // ==========================================
  // TOPIC 4: পেশিতন্ত্র ও অস্থি-পেশির ক্রিয়া (top_ssc_biology_ch9_4)
  // ==========================================
  {
    id: "q_bio_9_15",
    topicId: "top_ssc_biology_ch9_4",
    type: "MCQ",
    stem: "মানুষের বাহুর কনুই বাঁকা (Flexion) করতে নিচের কোন পেশিজোড়ের ক্রিয়া ঘটে?",
    options: [
      { id: "opt_bio_9_15_a", text: "বাইসেপস সংকুচিত ও ট্রাইসেপস শিথিল হয়", isCorrect: true },
      { id: "opt_bio_9_15_b", text: "ট্রাইসেপস সংকুচিত ও বাইসেপস শিথিল হয়", isCorrect: false },
      { id: "opt_bio_9_15_c", text: "উভয় পেশি একসাথে সংকুচিত হয়", isCorrect: false },
      { id: "opt_bio_9_15_d", text: "উভয় পেশি একসাথে সম্পূর্ণ প্রসারিত হয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বাইসেপস সংকুচিত ও ট্রাইসেপস শিথিল হয়।",
      coreConcept: "কনুই বাঁকা করতে ইচ্ছাধীন স্নায়ুর তাড়নায় বাইসেপস পেশি সংকুচিত হয় এবং ট্রাইসেপস পেশি শিথিল হয়ে প্রসারিত হয়। ফলে রেডিয়াস ও আলনা হিউমেরাসের কাছে আসে।",
      distractorAnalysis: {
        opt_bio_9_15_b: "ট্রাইসেপস সংকুচিত ও বাইসেপস শিথিল হলে কনুই সোজা (Extension) হয়।",
        opt_bio_9_15_c: "দুই পেশি একসাথে সমানভাবে সংকুচিত হলে টান কাটাকাটি হয়ে কনুই এক জায়গায় আটকে থাকে, বাঁকা হয় না।",
        opt_bio_9_15_d: "উভয় পেশি শিথিল থাকলে কোনো যান্ত্রিক টান সৃষ্টি হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.১",
        pageNumber: 197
      },
      proTipShortcut: "কনুই বাঁকা = বাইসেপস টানটান সংকুচিত; কনুই সোজা = ট্রাইসেপস টানটান সংকুচিত।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_16",
    topicId: "top_ssc_biology_ch9_4",
    type: "MCQ",
    stem: "মাংসপেশির প্রান্তভাগ শক্ত রজ্জুর মতো হয়ে অস্থির গায়ের সাথে সংযুক্তকারী অংশের নাম কী?",
    options: [
      { id: "opt_bio_9_16_a", text: "লিগামেন্ট", isCorrect: false },
      { id: "opt_bio_9_16_b", text: "টেনডন", isCorrect: true },
      { id: "opt_bio_9_16_c", text: "পেরিঅস্টিয়াম", isCorrect: false },
      { id: "opt_bio_9_16_d", text: "ল্যাকিউনি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: টেনডন।",
      coreConcept: "মাংসপেশির প্রান্তভাগ দড়ি বা রজ্জুর মতো শক্ত হয়ে অস্থির গায়ের সাথে সংযুক্ত হয়, এই শক্ত প্রান্তকে টেনডন (Tendon) বলে।",
      distractorAnalysis: {
        opt_bio_9_16_a: "লিগামেন্ট একটি অস্থির সাথে অন্য অস্থিকে সংযুক্ত করে।",
        opt_bio_9_16_c: "পেরিঅস্টিয়াম হলো অস্থির বাইরের পর্দা।",
        opt_bio_9_16_d: "ল্যাকিউনি হলো তরুণাস্থির কোষ প্রকোষ্ঠ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.২",
        pageNumber: 197
      },
      proTipShortcut: "পেশি + অস্থি = টেনডন (Tendon); অস্থি + অস্থি = লিগামেন্ট (Ligament)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_17",
    topicId: "top_ssc_biology_ch9_4",
    type: "MCQ",
    stem: "টেনডন ও লিগামেন্টের প্রধান গঠনগত পার্থক্যের ক্ষেত্রে কোনটি সঠিক?",
    options: [
      { id: "opt_bio_9_17_a", text: "টেনডন শাখান্বিত জালকাকার কিন্তু লিগামেন্ট সমান্তরাল বান্ডিল", isCorrect: false },
      { id: "opt_bio_9_17_b", text: "টেনডনের স্থিতিস্থাপকতা বেশি কিন্তু লিগামেন্টের স্থিতিস্থাপকতা নগণ্য", isCorrect: false },
      { id: "opt_bio_9_17_c", text: "টেনডনে ঘন শ্বেততন্তু থাকে এবং লিগামেন্টে পীত স্থিতিস্থাপক তন্তু বেশি থাকে", isCorrect: true },
      { id: "opt_bio_9_17_d", text: "টেনডন অস্থির সাথে অস্থি জোড়া লাগায় আর লিগামেন্ট পেশির সাথে অস্থি জোড়া লাগায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: টেনডনে ঘন শ্বেততন্তু থাকে এবং লিগামেন্টে পীত স্থিতিস্থাপক তন্তু বেশি থাকে।",
      coreConcept: "টেনডন ঘন শ্বেত তন্তুময় যোজক টিস্যু দ্বারা গঠিত এবং এর স্থিতিস্থাপকতা কম; লিগামেন্টে পীতবর্ণের স্থিতিস্থাপক তন্তুর সংখ্যা বেশি থাকায় এর স্থিতিস্থাপকতা বেশি।",
      distractorAnalysis: {
        opt_bio_9_17_a: "টেনডন সমান্তরাল আঁটি বা বান্ডিল তৈরি করে, লিগামেন্ট জালকের মতো ছড়ানো।",
        opt_bio_9_17_b: "উল্টো বলা হয়েছে; টেনডন কম স্থিতিস্থাপক, লিগামেন্ট বেশি স্থিতিস্থাপক।",
        opt_bio_9_17_d: "টেনডন পেশি-অস্থি সংযোগ করে এবং লিগামেন্ট অস্থি-অস্থি সংযোগ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.২",
        pageNumber: 198
      },
      proTipShortcut: "টেনডন = শ্বেত কোলাজেন (দৃঢ়); লিগামেন্ট = পীত ইলাস্টিন (স্থিতিস্থাপক)।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_18",
    topicId: "top_ssc_biology_ch9_4",
    type: "MCQ",
    stem: "টেনডন তন্তুগুলো পেশিতন্তুর কোন অংশের সাথে অবিচ্ছেদ্যভাবে সংযোজিত থাকে?",
    options: [
      { id: "opt_bio_9_18_a", text: "সারকোলেমা", isCorrect: true },
      { id: "opt_bio_9_18_b", text: "মাইটোকন্ড্রিয়া", isCorrect: false },
      { id: "opt_bio_9_18_c", text: "মায়োফাইব্রিল", isCorrect: false },
      { id: "opt_bio_9_18_d", text: "পেরিঅস্টিয়াম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সারকোলেমা।",
      coreConcept: "পেশি এবং টেনডনের সংযোগস্থলে টেনডন তন্তুগুলো পেশিতন্তুর সারকোলেমায় (Sarcolemma) সংযোজিত হয়।",
      distractorAnalysis: {
        opt_bio_9_18_b: "মাইটোকন্ড্রিয়া পেশির শক্তি উৎপাদনকারী অঙ্গাণু।",
        opt_bio_9_18_c: "মায়োফাইব্রিল পেশিতন্তুর ভেতরের সংকোচনশীল তন্তু।",
        opt_bio_9_18_d: "পেরিঅস্টিয়াম হলো অস্থির আবরণী, পেশিতন্তুর নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.২",
        pageNumber: 198
      },
      proTipShortcut: "পেশির ঝিল্লি সারকোলেমাতেই টেনডন তন্তু আটকে থাকে।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // ==========================================
  // TOPIC 5: কঙ্কাল ও পেশি সংক্রান্ত রোগসমূহ (top_ssc_biology_ch9_5)
  // ==========================================
  {
    id: "q_bio_9_19",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "অস্টিওপোরোসিস (Osteoporosis) প্রধানত কোন খনিজের অভাবজনিত রোগ?",
    options: [
      { id: "opt_bio_9_19_a", text: "আয়োডিন", isCorrect: false },
      { id: "opt_bio_9_19_b", text: "ক্যালসিয়াম", isCorrect: true },
      { id: "opt_bio_9_19_c", text: "লৌহ", isCorrect: false },
      { id: "opt_bio_9_19_d", text: "সোডিয়াম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্যালসিয়াম।",
      coreConcept: "অস্টিওপোরোসিস ক্যালসিয়ামের অভাবজনিত একটি রোগ, যাতে অস্থির ঘনত্ব কমে হাড় ভঙ্গুর হয়ে যায়।",
      distractorAnalysis: {
        opt_bio_9_19_a: "আয়োডিনের অভাবে গলগণ্ড রোগ হয়।",
        opt_bio_9_19_c: "লৌহের অভাবে রক্তশূন্যতা বা অ্যানিমিয়া হয়।",
        opt_bio_9_19_d: "সোডিয়ামের ঘাটতিতে স্নায়বিক ও ইলেক্ট্রোলাইট ভারসাম্যহীনতা ঘটে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 199
      },
      proTipShortcut: "অস্টিওপোরোসিস = হাড়ের ক্যালসিয়াম কমে ছিদ্রযুক্ত হওয়া।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_20",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "পাঠ্যবই অনুযায়ী অস্টিওপোরোসিসের প্রতিকারে পঞ্চাশোর্ধ্ব পুরুষ ও নারীদের দৈনিক কত মিলিগ্রাম ক্যালসিয়াম গ্রহণ করা উচিত?",
    options: [
      { id: "opt_bio_9_20_a", text: "৫০০ মিলিগ্রাম", isCorrect: false },
      { id: "opt_bio_9_20_b", text: "৮০০ মিলিগ্রাম", isCorrect: false },
      { id: "opt_bio_9_20_c", text: "১২০০ মিলিগ্রাম", isCorrect: true },
      { id: "opt_bio_9_20_d", text: "২০০০ মিলিগ্রাম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১২০০ মিলিগ্রাম।",
      coreConcept: "পাঠ্যবইয়ের পৃষ্ঠা ১৯৯ অনুযায়ী পঞ্চাশোর্ধ্ব পুরুষ ও নারীদের দৈনিক ১২০০ মিলিগ্রাম (বা চিকিৎসক নির্দেশিত) ক্যালসিয়াম গ্রহণ করা প্রয়োজন।",
      distractorAnalysis: {
        opt_bio_9_20_a: "৫০০ মিলিগ্রাম পঞ্চাশোর্ধ্ব ব্যক্তির চাহিদার অর্ধেকেরও কম।",
        opt_bio_9_20_b: "৮০০ মিলিগ্রাম বইয়ে দেওয়া পরিমাণের চেয়ে ৪০০ মিলিগ্রাম কম।",
        opt_bio_9_20_d: "২০০০ মিলিগ্রাম বইয়ে দেওয়া পরিমাণের চেয়ে অনেক বেশি; অতিরিক্ত ক্যালসিয়ামও ক্ষতিকর হতে পারে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 199
      },
      proTipShortcut: "৫০+ বয়সীদের ক্যালসিয়াম লক্ষ্যমাত্রা = দৈনিক ১২০০ মিলিগ্রাম।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_21",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "অস্থির খনিজ পদার্থের ঘনত্ব মেপে অস্টিওপোরোসিস রোগ শনাক্ত করতে কোন পরীক্ষা/যন্ত্র ব্যবহৃত হয়?",
    options: [
      { id: "opt_bio_9_21_a", text: "ইসিজি (ECG)", isCorrect: false },
      { id: "opt_bio_9_21_b", text: "ঘনত্বমাপক যন্ত্র", isCorrect: true },
      { id: "opt_bio_9_21_c", text: "এন্ডোস্কোপি", isCorrect: false },
      { id: "opt_bio_9_21_d", text: "স্ফিগমোম্যানোমিটার", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ঘনত্বমাপক যন্ত্র।",
      coreConcept: "ঘনত্বমাপক যন্ত্র দিয়ে অস্থির খনিজ পদার্থের ঘনত্ব মেপে অস্টিওপোরোসিস নির্ণয় করা হয়। চিকিৎসাক্ষেত্রে বহুল ব্যবহৃত এমন একটি পরীক্ষার নাম DEXA স্ক্যান।",
      distractorAnalysis: {
        opt_bio_9_21_a: "ইসিজি হৃৎপিণ্ডের বৈদ্যুতিক সক্রিয়তা পরিমাপ করে।",
        opt_bio_9_21_c: "এন্ডোস্কোপি ফাঁপা অঙ্গের অভ্যন্তরীণ দৃশ্য দেখার পরীক্ষা।",
        opt_bio_9_21_d: "স্ফিগমোম্যানোমিটার রক্তচাপ মাপার যন্ত্র।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 199
      },
      proTipShortcut: "অস্থির খনিজ পরিমাপ = ঘনত্বমাপক যন্ত্র (DEXA)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_22",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "কম বয়সী ছেলেমেয়েদের গিঁটে ব্যথা বা যন্ত্রণা হওয়া নিচের কোন রোগের লক্ষণ হতে পারে?",
    options: [
      { id: "opt_bio_9_22_a", text: "অস্টিওপোরোসিস", isCorrect: false },
      { id: "opt_bio_9_22_b", text: "বাতজ্বর", isCorrect: true },
      { id: "opt_bio_9_22_c", text: "রিকেটস", isCorrect: false },
      { id: "opt_bio_9_22_d", text: "স্কার্ভি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বাতজ্বর।",
      coreConcept: "কম বয়সী ছেলেমেয়েদের বেলায় গিঁটে ব্যথা বা যন্ত্রণা হওয়া রিউমেটিক ফিভার বা বাতজ্বর রোগের লক্ষণ হতে পারে (পাঠ্যবই পৃষ্ঠা ২০০)।",
      distractorAnalysis: {
        opt_bio_9_22_a: "অস্টিওপোরোসিস প্রধানত বয়স্কদের রোগ।",
        opt_bio_9_22_c: "রিকেটস ভিটামিন ডি এর অভাবে শিশুদের হাড় বাঁকা হওয়ার রোগ।",
        opt_bio_9_22_d: "স্কার্ভি ভিটামিন সি এর অভাবে মাড়ি থেকে রক্ত পড়ার রোগ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 200
      },
      proTipShortcut: "অল্পবয়সীদের গিঁটে ব্যথা = বাতজ্বর (Rheumatic fever)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_23",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "রিউমাটয়েড আর্থ্রাইটিস রোগীর যন্ত্রণাদায়ক গিঁটের ব্যথা উপশমে নিচের কোন ব্যবস্থাটি সহায়ক?",
    options: [
      { id: "opt_bio_9_23_a", text: "বরফঠান্ডা পানি ঢালা", isCorrect: false },
      { id: "opt_bio_9_23_b", text: "কুসুম গরম সেঁক নেওয়া", isCorrect: true },
      { id: "opt_bio_9_23_c", text: "ভারী ওজন তোলা", isCorrect: false },
      { id: "opt_bio_9_23_d", text: "ক্যালসিয়াম জাতীয় খাদ্য বর্জন করা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কুসুম গরম সেঁক নেওয়া।",
      coreConcept: "রিউমাটয়েড আর্থ্রাইটিস বয়স্কদের পুরোপুরি সারে না, তবে যন্ত্রণাদায়ক গিঁটে কুসুম গরম সেঁক, হালকা ব্যায়াম, ভারী কাজ থেকে বিরত থাকা ও চিকিৎসকের দেওয়া ওষুধে উপশম হয় (পৃষ্ঠা ২০০)।",
      distractorAnalysis: {
        opt_bio_9_23_a: "পাঠ্যবইয়ে কুসুম গরম সেঁকের কথা বলা হয়েছে, বরফঠান্ডা পানির নয়।",
        opt_bio_9_23_c: "ভারী কাজ বা ওজন উত্তোলন বাতের রোগীর গিঁটকে আরও ক্ষতিগ্রস্ত করে।",
        opt_bio_9_23_d: "ক্যালসিয়াম বর্জন করলে হাড় আরও দুর্বল হয়ে পড়বে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 200
      },
      proTipShortcut: "বাতের গিঁটে আরাম পেতে = কুসুম গরম সেঁক।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_24",
    topicId: "top_ssc_biology_ch9_5",
    type: "MCQ",
    stem: "নারীদের জীবনের কোন পর্যায়ের পর অস্থির ঘনত্ব ও পুরুত্ব কমতে থাকে?",
    options: [
      { id: "opt_bio_9_24_a", text: "বয়ঃসন্ধি", isCorrect: false },
      { id: "opt_bio_9_24_b", text: "মেনোপজ", isCorrect: true },
      { id: "opt_bio_9_24_c", text: "শৈশব", isCorrect: false },
      { id: "opt_bio_9_24_d", text: "যৌবনের শুরু", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মেনোপজ।",
      coreConcept: "নারীদের মেনোপজ অর্থাৎ চিরতরে মাসিক বন্ধ হয়ে যাওয়ার পর ইস্ট্রোজেন হরমোনের অভাবে অস্থির ঘনত্ব ও পুরুত্ব দ্রুত কমতে থাকে।",
      distractorAnalysis: {
        opt_bio_9_24_a: "বয়ঃসন্ধিতে অস্থির বৃদ্ধি ঘটে, ঘনত্ব কমে না।",
        opt_bio_9_24_c: "শৈশবে অস্থি গঠনের হার ক্ষয়ের হারের চেয়ে বেশি।",
        opt_bio_9_24_d: "যৌবনের শুরুতে অস্থির ঘনত্ব সবচেয়ে বেশি থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 199
      },
      proTipShortcut: "মেনোপজ পরবর্তী নারী = অস্টিওপোরোসিসের সর্বোচ্চ ঝুঁকিতে।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // ==========================================
  // CREATIVE QUESTIONS (CQ_CREATIVE 1 to 6)
  // ==========================================
  {
    id: "q_bio_9_25",
    topicId: "top_ssc_biology_ch9_1",
    type: "CQ_CREATIVE",
    stem: "শ্রেণিকক্ষে জীববিজ্ঞান শিক্ষক মানবদেহের কঙ্কাল মডেল প্রদর্শন করে বললেন, “আমাদের দেহ ২০৬টি অস্থির সুদৃঢ় কাঠামো দ্বারা গঠিত। এর কেন্দ্রীয় অংশে করোটি, মেরুদণ্ড ও বক্ষপিঞ্জর মস্তিষ্ক, সুষুম্নাকাণ্ড ও হৃৎপিণ্ডকে সুরক্ষিত রাখে। অপরদিকে উপাঙ্গীয় অংশ আমাদের নানাবিধ অঙ্গ সঞ্চালন ও চলাচলে প্রত্যক্ষভাবে সহায়তা করে।”",
    options: null,
    explanation: {
      directAnswer: "কেন্দ্রীয় অংশ (করোটি, মেরুদণ্ড, বক্ষপিঞ্জর) যথাক্রমে মস্তিষ্ক, মেরুরজ্জু এবং হৃৎপিণ্ড-ফুসফুসকে রক্ষা করে। কঙ্কালের কাজ শুধু কাঠামো গঠন নয়; রক্ষণ, চলন, লোহিত রক্তকণিকা উৎপাদন ও খনিজ সঞ্চয়ও এর কাজ।",
      coreConcept: "কঙ্কাল কাঠামো অভ্যন্তরীণ কোমল অঙ্গের বর্ম এবং লোকোমোশনের সক্রিয় মেকানিক্যাল ফ্রেম হিসেবে কাজ করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১",
        pageNumber: 192
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "সংজ্ঞায় কাঠামো বা আকৃতি দান, অঙ্গ রক্ষা ও চলনে সহায়তার উল্লেখ থাকলে ১।" },
      kha: { mark: 2, criteria: "বাইরে ও ভেতরে অবস্থানের পার্থক্য লিখলে ১; দুটিরই সঠিক উদাহরণ বা উপাদান দিলে আরও ১।" },
      ga: { mark: 3, criteria: "কেন্দ্রীয় অংশকে করোটি, মেরুদণ্ড ও বক্ষপিঞ্জর হিসেবে চিহ্নিত করলে ১; তিনটির গঠন লিখলে ১; প্রতিটির সাথে সুরক্ষিত অঙ্গ সঠিকভাবে মেলালে ১।" },
      gha: { mark: 4, criteria: "উদ্দীপকের রক্ষণ ও চলনের কাজ ব্যাখ্যা করলে ২; লোহিত রক্তকণিকা উৎপাদন ও খনিজ সঞ্চয় ব্যাখ্যা করলে ১; উক্তিটি যথার্থ কি না সে সিদ্ধান্ত যুক্তিসহ দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন ২০২৪",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_26",
    topicId: "top_ssc_biology_ch9_2",
    type: "CQ_CREATIVE",
    stem: "জীববিজ্ঞান ল্যাবে নবম শ্রেণির শিক্ষার্থীরা দুটি নমুনা টিস্যু পর্যবেক্ষণ করল। নমুনা X হলো অত্যন্ত দৃঢ় ও অনমনীয়, যার ম্যাট্রিক্সে প্রচুর ক্যালসিয়াম ও ফসফরাস লবণ বিদ্যমান। নমুনা Y হলো কিছুটা নরম ও স্থিতিস্থাপক, যার বহির্ভাগে পেরিকন্ড্রিয়াম আবরণী এবং ম্যাট্রিক্সে কন্ড্রিন রয়েছে।",
    options: null,
    explanation: {
      directAnswer: "X অস্থি ও Y তরুণাস্থি; মাতৃকা, দৃঢ়তা, আবরণী ও কোষে এরা আলাদা। তরুণাস্থি নমনীয় বলেই অস্থিপ্রান্ত, কানের পিনা ও শ্বাসনালিতে অপরিহার্য।",
      coreConcept: "অস্থি ও তরুণাস্থি উভয়ই যোজক কলার রূপান্তরিত রূপ হলেও তাদের ম্যাট্রিক্স ও দৃঢ়তায় সুনির্দিষ্ট পার্থক্য রয়েছে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 194
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "তরুণাস্থি কোষ থেকে নিঃসৃত বস্তু বা তরুণাস্থির মাতৃকার উপাদান হিসেবে লিখলে ১।" },
      kha: { mark: 2, criteria: "সূর্যালোকে ত্বকের কোলেস্টেরল থেকে ভিটামিন ডি তৈরির কথা লিখলে ১; ভিটামিন ডি-এর সাথে অস্থির বৃদ্ধি বা ক্যালসিয়ামের সম্পর্ক দেখালে ১।" },
      ga: { mark: 3, criteria: "X-কে অস্থি ও Y-কে তরুণাস্থি হিসেবে কারণসহ শনাক্ত করলে ১; অন্তত চারটি সঠিক পার্থক্য লিখলে ২ (দুটি লিখলে ১)।" },
      gha: { mark: 4, criteria: "Y-এর স্থিতিস্থাপক গঠনের সাথে কাজের সম্পর্ক দেখালে ১; অন্তত দুটি অঙ্গে ভূমিকা ব্যাখ্যা করলে ২; তরুণাস্থি না থাকলে কী হতো তা দেখিয়ে সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_27",
    topicId: "top_ssc_biology_ch9_3",
    type: "CQ_CREATIVE",
    stem: "নাফিস ফুটবল খেলতে গিয়ে লক্ষ্য করল, সে তার পা সকল দিকে ঘোরাতে পারলেও হাঁটুর নিচের অংশ কেবল সামনের দিকে সোজা ও পেছনের দিকে ভাঁজ করতে পারে। বিজ্ঞান শিক্ষক তাকে জানালেন, মানবদেহে বিভিন্ন অস্থিসন্ধির গঠনগত বৈচিত্র্যের কারণেই চলনের পরিসরে এই পার্থক্য ঘটে।",
    options: null,
    explanation: {
      directAnswer: "ঊরুসন্ধি বল ও কোটরসন্ধি, তাই পা সব দিকে নড়ে; হাঁটু কবজা সন্ধি, তাই এক দিকে নড়ে। দুটিই সাইনোভিয়াল সন্ধি; রস ও তরুণাস্থি ঘর্ষণ কমায়, লিগামেন্ট ও ক্যাপসুল অস্থিকে জায়গায় রাখে।",
      coreConcept: "বল ও কোটরসন্ধিতে ত্রিমাত্রিক বহুমুখী চলন এবং কবজা সন্ধিতে একমুখী দ্বিমাত্রিক চলন ঘটে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.১.২",
        pageNumber: 195
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "দুই বা ততোধিক অস্থির সংযোগস্থল লিখলে ১।" },
      kha: { mark: 2, criteria: "সন্ধিটি অনড় বা নাড়ানো যায় না লিখলে ১; অস্থি শক্তভাবে আটকে থাকা বা গহ্বর না থাকার কারণ দিলে ১।" },
      ga: { mark: 3, criteria: "ঊরুসন্ধিকে বল ও কোটরসন্ধি এবং হাঁটুকে কবজা সন্ধি হিসেবে চিহ্নিত করলে ১; গঠনের পার্থক্যে ১; গঠনের সাথে নাফিসের দেখা চলনের সম্পর্ক দেখালে ১।" },
      gha: { mark: 4, criteria: "তরুণাস্থি, রস, ক্যাপসুল ও লিগামেন্টের অন্তত তিনটির কাজ লিখলে ২; রস কমলে কী হতো তা বিশ্লেষণ করলে ১; সম্মিলিত ভূমিকার সিদ্ধান্ত নাফিসের চলনের সাথে মেলালে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_28",
    topicId: "top_ssc_biology_ch9_4",
    type: "CQ_CREATIVE",
    stem: "সৃজন ডাম্বেল নিয়ে ব্যায়াম করার সময় খেয়াল করল, যখন সে হাত ভাঁজ করে ডাম্বেল বুকের কাছে আনে তখন বাহুর উপরের সম্মুখ পেশি ফুলে ওঠে। আবার যখন হাত নিচের দিকে সোজা করে, তখন পেছনের দিকের পেশি টানটান হয় এবং আগের পেশিটি নরম হয়ে যায়।",
    options: null,
    explanation: {
      directAnswer: "হাত ভাঁজে বাইসেপস সংকুচিত ও ট্রাইসেপস শিথিল, সোজা করতে তার উল্টো। টেনডনের সমান্তরাল শ্বেততন্তু পেশির টান অপচয় না করে অস্থিতে পৌঁছে দেয়।",
      coreConcept: "পেশি কেবল টানতে পারে, ধাক্কা দিতে পারে না; তাই জোড়ায় জোড়ায় বিপরীতমুখী পেশি কঙ্কাল নাড়াতে কাজ করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.১",
        pageNumber: 197
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "একটি সংকুচিত হলে অন্যটি শিথিল হওয়া অথবা বিপরীত দিকে কাজ করার কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "পেশি শুধু টানতে পারে, ঠেলতে পারে না লিখলে ১; বিপরীত চলনের জন্য দ্বিতীয় পেশির প্রয়োজন উদাহরণসহ দেখালে ১।" },
      ga: { mark: 3, criteria: "বাইসেপস ও ট্রাইসেপস চিহ্নিত করলে ১; ভাঁজ করার সময় দুই পেশির অবস্থা ও অস্থির চলন লিখলে ১; সোজা করার সময়ের অবস্থা লিখলে ১।" },
      gha: { mark: 4, criteria: "টেনডনের শ্বেততন্তু ও সমান্তরাল বিন্যাস লিখলে ১; পেশি ও অস্থির সাথে সংযোগ ব্যাখ্যা করলে ১; কম স্থিতিস্থাপকতার সুবিধা বিশ্লেষণ করলে ১; ডাম্বেল তোলার সাথে মিলিয়ে সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_29",
    topicId: "top_ssc_biology_ch9_4",
    type: "CQ_CREATIVE",
    stem: "ক্রীড়াবিদ অনিক দৌড়াতে গিয়ে পায়ের গোড়ালিতে তীব্র মোচড় খেল। চিকিৎসক পরীক্ষা করে বললেন, “তোমার এক অস্থির সাথে অন্য অস্থির সংযোগকারী বন্ধনীটি ক্ষতিগ্রস্ত হয়েছে, তবে সৌভাগ্যবশত পেশির সাথে অস্থির সংযোগকারী রজ্জুটি অক্ষত আছে।”",
    options: null,
    explanation: {
      directAnswer: "আঘাতপ্রাপ্ত অংশ লিগামেন্ট (অস্থি-অস্থি, স্থিতিস্থাপক) এবং অক্ষত অংশ টেনডন (পেশি-অস্থি, কম স্থিতিস্থাপক)। লিগামেন্ট ছিঁড়লে সন্ধি অস্থিতিশীল হয়ে চলন ও ভারবহন ব্যাহত হয়।",
      coreConcept: "টেনডন পেশি-অস্থি সংযোগকারী কোলাজেন তন্তু এবং লিগামেন্ট অস্থি-অস্থি সংযোগকারী ইলাস্টিন তন্তু।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.২.২",
        pageNumber: 198
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "অস্থির সাথে অস্থি যুক্তকারী বন্ধনী লিখলে ১।" },
      kha: { mark: 2, criteria: "পেশির টান অস্থিতে পৌঁছে দেওয়ার কাজ লিখলে ১; কম স্থিতিস্থাপকতায় টান নষ্ট না হওয়ার যুক্তি দিলে ১।" },
      ga: { mark: 3, criteria: "দুটি অংশ সঠিকভাবে শনাক্ত করলে ১; অন্তত চারটি পার্থক্য লিখলে ২ (দুটি লিখলে ১)।" },
      gha: { mark: 4, criteria: "লিগামেন্টের স্বাভাবিক কাজ লিখলে ১; অস্থি স্থানচ্যুতি ও ভারবহনের সমস্যা ব্যাখ্যা করলে ১; টেনডন অক্ষত থাকলেও চলন কেন ব্যাহত হতো তা বিশ্লেষণ করলে ১; যুক্তিসহ সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_9_30",
    topicId: "top_ssc_biology_ch9_5",
    type: "CQ_CREATIVE",
    stem: "৫৫ বছর বয়সী ফাতেমা বেগম প্রায়ই পিঠে ও কোমরে তীব্র ব্যথা অনুভব করেন। সম্প্রতি বাথরুমে সামান্য পিছলে পড়ে যাওয়ায় তাঁর কোমরের হাড় ভেঙে যায়। অন্যদিকে তাঁর বড় বোন ৬০ বছর বয়সী সালেহা বেগমের হাতের ও পায়ের বিভিন্ন গিঁট ফুলে গেছে এবং সকালে ঘুম থেকে উঠলে গিঁট শক্ত হয়ে তীব্র যন্ত্রণা করে।",
    options: null,
    explanation: {
      directAnswer: "ফাতেমা বেগমের রোগ অস্টিওপোরোসিস, ঘনত্বমাপক যন্ত্রে নির্ণয় হয় এবং দৈনিক ১২০০ মিলিগ্রাম ক্যালসিয়াম প্রয়োজন। সালেহা বেগমের রোগ রিউমাটয়েড আর্থ্রাইটিস, যা পুরোপুরি সারে না তবে নিয়ম মানলে উপশম হয়।",
      coreConcept: "ক্যালসিয়াম ঘাটতিজনিত অস্থিক্ষয় হলো অস্টিওপোরোসিস এবং অস্থিসন্ধির প্রদাহজনিত রোগ হলো আর্থ্রাইটিস।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "নবম অধ্যায়: দৃঢ়তা প্রদান ও চলন · ৯.৩",
        pageNumber: 199
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ক্যালসিয়ামের অভাব এবং অস্থির ঘনত্ব কমা বা ভঙ্গুর হওয়া উল্লেখ করলে ১।" },
      kha: { mark: 2, criteria: "মেনোপজের পর অস্থির ঘনত্ব ও পুরুত্ব কমার কথা লিখলে ১; ইস্ট্রোজেন কমা বা গঠনের চেয়ে ক্ষয় বেশি হওয়ার কারণ দিলে ১।" },
      ga: { mark: 3, criteria: "উপসর্গ থেকে অস্টিওপোরোসিস শনাক্ত করলে ১; ঘনত্বমাপক যন্ত্রে নির্ণয় লিখলে ১; ১২০০ মিলিগ্রাম ক্যালসিয়াম ও অন্তত দুটি উপযুক্ত খাবার লিখলে ১।" },
      gha: { mark: 4, criteria: "উপসর্গ দেখে রিউমাটয়েড আর্থ্রাইটিস শনাক্ত করলে ১; অন্তত তিনটি উপশমের ব্যবস্থা কারণসহ লিখলে ২; রোগ পুরোপুরি না সারা ও চিকিৎসকের পরামর্শের গুরুত্ব ধরে মূল্যায়ন করলে ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
