import { ContentStatus } from "@prisma/client";
import type { QuestionData } from "./seed-chapter-7-questions";

export const biologyChapter5QuestionsBatch2: QuestionData[] = [
  // -------------------------------------------------------------------------
  // TOPIC 5.3: পুষ্টির অভাবজনিত রোগ, বিএমআই ও বিএমআর (MCQs 25-36, CQs 07-09)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_25",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "জেরোফথ্যালমিয়া রোগের সর্বনিম্ন মাত্রা কোনটি?",
    options: [
      { id: "opt_bio_5_25_a", text: "কর্নিয়া ঘোলাটে হওয়া", isCorrect: false },
      { id: "opt_bio_5_25_b", text: "চোখে ছানি পড়া", isCorrect: false },
      { id: "opt_bio_5_25_c", text: "রাতকানা", isCorrect: true },
      { id: "opt_bio_5_25_d", text: "বর্ণান্ধতা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রাতকানা।",
      coreConcept: "ভিটামিন A-এর অভাবে জেরোফথ্যালমিয়া হয়। এর সাত থেকে আটটি মাত্রা আছে; সর্বনিম্ন মাত্রা রাতকানা, যেখানে রড কোষ ক্ষতিগ্রস্ত হয়ে স্বল্প আলোতে দেখতে অসুবিধা হয়।",
      distractorAnalysis: {
        opt_bio_5_25_a: "রোগ বেড়ে গেলে কর্নিয়া ঘোলাটে হয়; এটি প্রাথমিক নয়, পরবর্তী অবস্থা।",
        opt_bio_5_25_b: "ছানি চোখের লেন্সের সমস্যা, জেরোফথ্যালমিয়ার মাত্রা নয়।",
        opt_bio_5_25_d: "বর্ণান্ধতা রং চিনতে না পারার বংশগত সমস্যা, ভিটামিন A-এর অভাবজনিত নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 100
      },
      proTipShortcut: "ভিটামিন A-এর অভাব: রাতকানা দিয়ে শুরু, কর্নিয়া ঘোলাটে হয়ে শেষ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_26",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "শিশুদের পায়ের হাড় ধনুকের মতো বেঁকে যাওয়া (Bow legs) কোন রোগের প্রধান লক্ষণ?",
    options: [
      { id: "opt_bio_5_26_a", text: "রিকেটস (Rickets)", isCorrect: true },
      { id: "opt_bio_5_26_b", text: "স্কার্ভি", isCorrect: false },
      { id: "opt_bio_5_26_c", text: "গলগণ্ড", isCorrect: false },
      { id: "opt_bio_5_26_d", text: "জেরোফথ্যালমিয়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রিকেটস (Rickets)।",
      coreConcept: "ভিটামিন D-এর অভাবে অন্ত্রে ক্যালসিয়াম ও ফসফরাস শোষণ ব্যাহত হয়। ফলে হাড় দুর্বল হয়, গিঁট ফুলে যায় এবং পায়ের হাড় বেঁকে যায়।",
      distractorAnalysis: {
        opt_bio_5_26_b: "স্কার্ভি ভিটামিন C-এর অভাবে মাড়ির রোগ, হাড় বাঁকার রোগ নয়।",
        opt_bio_5_26_c: "গলগণ্ড থাইরয়েড গ্রন্থির স্ফীতি।",
        opt_bio_5_26_d: "জেরোফথ্যালমিয়া চোখের কর্নিয়ার অন্ধত্ব।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 101
      },
      proTipShortcut: "হাড় বেঁকে যাওয়া = ভিটামিন D-এর অভাব = রিকেটস।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_27",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "খাবারে আয়োডিনের অভাবে গলার থাইরয়েড গ্রন্থি ফুলে বড় হয়ে যাওয়াকে কী বলা হয়?",
    options: [
      { id: "opt_bio_5_27_a", text: "অ্যানিমিয়া", isCorrect: false },
      { id: "opt_bio_5_27_b", text: "গয়টার বা গলগণ্ড", isCorrect: true },
      { id: "opt_bio_5_27_c", text: "রিকেটস", isCorrect: false },
      { id: "opt_bio_5_27_d", text: "বেরিবেরি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গয়টার বা গলগণ্ড।",
      coreConcept: "থাইরয়েড গ্রন্থি থেকে থাইরক্সিন হরমোন তৈরির জন্য আয়োডিন অপরিহার্য; আয়োডিন কমে গেলে গ্রন্থিটি অতিরিক্ত উদ্দীপিত হয়ে ফুলে ওঠে।",
      distractorAnalysis: {
        opt_bio_5_27_a: "অ্যানিমিয়া হলো রক্তে হিমোগ্লোবিনের ঘনত্ব কমে যাওয়া।",
        opt_bio_5_27_c: "রিকেটস ভিটামিন D-এর অভাবজনিত হাড়ের রোগ।",
        opt_bio_5_27_d: "বেরিবেরি ভিটামিন B₁-এর অভাবজনিত রোগ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 100
      },
      proTipShortcut: "আয়োডিন = থাইরয়েড গ্রন্থি = গলগণ্ড।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_28",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "দেহে ভিটামিন D তৈরির শেষ ধাপটি কোন অঙ্গে সংঘটিত হয়?",
    options: [
      { id: "opt_bio_5_28_a", text: "কিডনি", isCorrect: true },
      { id: "opt_bio_5_28_b", text: "ত্বক", isCorrect: false },
      { id: "opt_bio_5_28_c", text: "পাকস্থলী", isCorrect: false },
      { id: "opt_bio_5_28_d", text: "অগ্ন্যাশয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কিডনি।",
      coreConcept: "সূর্যের অতিবেগুনি রশ্মির প্রভাবে ত্বকে জমা কোলেস্টেরল থেকে ভিটামিন D তৈরি হয়, তবে এর শেষ ধাপটি ঘটে কিডনিতে।",
      distractorAnalysis: {
        opt_bio_5_28_b: "ত্বকে সূর্যের অতিবেগুনি রশ্মির প্রভাবে কোলেস্টেরল থেকে ভিটামিন D তৈরি শুরু হয়, শেষ হয় না।",
        opt_bio_5_28_c: "পাকস্থলীতে আমিষের পরিপাক শুরু হয়, ভিটামিন D তৈরি হয় না।",
        opt_bio_5_28_d: "অগ্ন্যাশয় পাচক রস, ইনসুলিন ও গ্লুকাগন নিঃসরণ করে, ভিটামিন D তৈরি করে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 101
      },
      proTipShortcut: "ত্বকে শুরু, কিডনিতে শেষ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_29",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "বাংলাদেশে সাধারণত কোন উপাদানের ঘাটতিজনিত রক্তশূন্যতা বেশি হয়?",
    options: [
      { id: "opt_bio_5_29_a", text: "লৌহ (Fe)", isCorrect: true },
      { id: "opt_bio_5_29_b", text: "ক্যালসিয়াম (Ca)", isCorrect: false },
      { id: "opt_bio_5_29_c", text: "ম্যাগনেসিয়াম (Mg)", isCorrect: false },
      { id: "opt_bio_5_29_d", text: "পটাশিয়াম (K)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: লৌহ (Fe)।",
      coreConcept: "রক্তশূন্যতায় রক্তে হিমোগ্লোবিনের ঘনত্ব স্বাভাবিকের চেয়ে কমে যায়। লৌহ, ফলিক অ্যাসিড বা ভিটামিন B₁₂-এর অভাবে এটি হতে পারে, তবে বাংলাদেশে লৌহের ঘাটতিজনিত রক্তস্বল্পতাই বেশি।",
      distractorAnalysis: {
        opt_bio_5_29_b: "ক্যালসিয়াম হাড় ও দাঁতের মূল উপাদান।",
        opt_bio_5_29_c: "ম্যাগনেসিয়াম এনজাইম সক্রিয়ক।",
        opt_bio_5_29_d: "পটাশিয়াম কোষের তরল ভারসাম্য রক্ষা করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 101
      },
      proTipShortcut: "Fe ঘাটতি = হিমোগ্লোবিন হ্রাস = রক্তশূন্যতা।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_30",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "বডি মাস ইনডেক্স (BMI) নির্ণয়ের সঠিক গাণিতিক সূত্র কোনটি?",
    options: [
      { id: "opt_bio_5_30_a", text: "ওজন (কেজি) ÷ উচ্চতা (মিটার)", isCorrect: false },
      { id: "opt_bio_5_30_b", text: "ওজন (কেজি) ÷ [উচ্চতা (মিটার)]²", isCorrect: true },
      { id: "opt_bio_5_30_c", text: "[উচ্চতা (মিটার)]² ÷ ওজন (কেজি)", isCorrect: false },
      { id: "opt_bio_5_30_d", text: "ওজন (গ্রাম) ÷ উচ্চতা (সেমি)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ওজন (কেজি) ÷ [উচ্চতা (মিটার)]²।",
      coreConcept: "BMI হলো ব্যক্তির শারীরিক ওজন (কিলোগ্রামে) এবং তার উচ্চতার (মিটারে) বর্গের অনুপাত।",
      distractorAnalysis: {
        opt_bio_5_30_a: "উচ্চতাকে বর্গ করা হয়নি, তাই ভুল।",
        opt_bio_5_30_c: "অনুপাতটি বিপরীত হয়ে গেছে।",
        opt_bio_5_30_d: "একক কিলোগ্রাম ও মিটারে হতে হবে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 106
      },
      proTipShortcut: "BMI = kg / m²।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_31",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "বিএমআই মানদণ্ড অনুযায়ী সুস্বাস্থ্যের আদর্শ মান কত?",
    options: [
      { id: "opt_bio_5_31_a", text: "১৫.০ – ১৮.৪", isCorrect: false },
      { id: "opt_bio_5_31_b", text: "১৮.৫ – ২৪.৯", isCorrect: true },
      { id: "opt_bio_5_31_c", text: "২৫.০ – ২৯.৯", isCorrect: false },
      { id: "opt_bio_5_31_d", text: "৩০.০ – ৩৪.৯", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১৮.৫ – ২৪.৯।",
      coreConcept: "BMI ১৮.৫ এর নিচে কম ওজন, ১৮.৫–২৪.৯ স্বাভাবিক সুস্বাস্থ্য, ২৫.০–২৯.৯ অতিরিক্ত ওজন এবং ৩০.০ বা বেশি হলে স্থূলতা নির্দেশ করে।",
      distractorAnalysis: {
        opt_bio_5_31_a: "এটি কম ওজন বা আন্ডারওয়েটের মান।",
        opt_bio_5_31_c: "এটি ওভারওয়েট বা অতিরিক্ত ওজনের মান।",
        opt_bio_5_31_d: "এটি প্রথম শ্রেণির স্থূলতার মান।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 106
      },
      proTipShortcut: "আদর্শ স্বাস্থ্য BMI = ১৮.৫ থেকে ২৪.৯।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_32",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "এক কিশোরের ওজন ৪৮ কেজি এবং উচ্চতা ১৫০ সেমি (১.৫ মিটার)। তার BMI কত?",
    options: [
      { id: "opt_bio_5_32_a", text: "৩২.০০", isCorrect: false },
      { id: "opt_bio_5_32_b", text: "২১.৩৩", isCorrect: true },
      { id: "opt_bio_5_32_c", text: "১৬.০০", isCorrect: false },
      { id: "opt_bio_5_32_d", text: "৭২.০০", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২১.৩৩।",
      coreConcept: "BMI = ৪৮ ÷ (১.৫ × ১.৫) = ৪৮ ÷ ২.২৫ = ২১.৩৩ kg/m²।",
      distractorAnalysis: {
        opt_bio_5_32_a: "উচ্চতাকে বর্গ না করে শুধু ১.৫ দিয়ে ভাগ করলে ৩২ আসে, যা ভুল।",
        opt_bio_5_32_c: "১.৫-এর বর্গের বদলে দ্বিগুণ (৩) দিয়ে ভাগ করলে ১৬ আসে, যা ভুল।",
        opt_bio_5_32_d: "ভাগের বদলে ৪৮-কে ১.৫ দিয়ে গুণ করলে ৭২ আসে, যা ভুল।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 106
      },
      proTipShortcut: "৪৮ / ২.২৫ = ২১.৩৩ (আদর্শ মানের অন্তর্ভুক্ত)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_33",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "পূর্ণ বিশ্রামরত অবস্থায় মানবশরীরে ব্যবহৃত শক্তির পরিমাণ কোনটি দিয়ে নির্দেশ করা হয়?",
    options: [
      { id: "opt_bio_5_33_a", text: "BMI", isCorrect: false },
      { id: "opt_bio_5_33_b", text: "BMR", isCorrect: true },
      { id: "opt_bio_5_33_c", text: "ATP", isCorrect: false },
      { id: "opt_bio_5_33_d", text: "pH", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: BMR।",
      coreConcept: "মৌল বিপাকীয় হার বা BMR হলো জাগ্রত কিন্তু পূর্ণ বিশ্রামরত অবস্থায় অঙ্গাণুসমূহের কাজ চালু রাখতে প্রয়োজনীয় ন্যূনতম শক্তির মান।",
      distractorAnalysis: {
        opt_bio_5_33_a: "BMI মানবদেহের গড়ন ও চর্বির সূচক, শক্তির পরিমাণ নয়।",
        opt_bio_5_33_c: "ATP হলো জৈব রাসায়নিক শক্তির অণু।",
        opt_bio_5_33_d: "pH অম্লতা বা ক্ষারকত্ব মাপে, শক্তি নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 105
      },
      proTipShortcut: "BMR = Basal Metabolic Rate; বিশ্রামেও শ্বাস-প্রশ্বাস ও হৃৎস্পন্দনের শক্তি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_34",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "হ্যারিস-বেনেডিক্ট সমীকরণ অনুযায়ী নারীদের BMR নির্ণয়ের সঠিক সূত্র কোনটি?",
    options: [
      { id: "opt_bio_5_34_a", text: "BMR = ৬৬ + (১৩.৭ × W) + (৫ × H) - (৬.৮ × A)", isCorrect: false },
      { id: "opt_bio_5_34_b", text: "BMR = ৬৫৫ + (৯.৬ × W) + (১.৮ × H) - (৪.৭ × A)", isCorrect: true },
      { id: "opt_bio_5_34_c", text: "BMR = ৬৫৫ + (১৩.৭ × W) + (১.৮ × H) - (৬.৮ × A)", isCorrect: false },
      { id: "opt_bio_5_34_d", text: "BMR = ৬৬ + (৯.৬ × W) + (৫ × H) - (৪.৭ × A)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: BMR = ৬৫৫ + (৯.৬ × W) + (১.৮ × H) - (৪.৭ × A)।",
      coreConcept: "মেয়েদের বিএমআর = ৬৫৫ + (৯.৬ × ওজন কেজি) + (১.৮ × উচ্চতা সেমি) − (৪.৭ × বয়স বছর)।",
      distractorAnalysis: {
        opt_bio_5_34_a: "এটি পুরুষদের BMR সূত্র।",
        opt_bio_5_34_c: "পুরুষ ও নারীর সূত্রের মিশ্রণে তৈরি ভুল সমীকরণ।",
        opt_bio_5_34_d: "ভুল সমীকরণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 105
      },
      proTipShortcut: "ছেলে: ৬৬ দিয়ে শুরু; মেয়ে: ৬৫৫ দিয়ে শুরু। উচ্চতা সেমিতে বসাতে হয়।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_35",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "একজন ব্যক্তির BMR ১৪০০ কিলোক্যালরি। তিনি পরিশ্রমী এবং সপ্তাহে ২-৩ দিন প্রচুর খেলাধুলা করেন (গুণক ১.৫৫)। তার দৈনিক ক্যালরি চাহিদা কত?",
    options: [
      { id: "opt_bio_5_35_a", text: "১৬৮০ kcal", isCorrect: false },
      { id: "opt_bio_5_35_b", text: "১৯২৫ kcal", isCorrect: false },
      { id: "opt_bio_5_35_c", text: "২১৭০ kcal", isCorrect: true },
      { id: "opt_bio_5_35_d", text: "২৪১৫ kcal", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২১৭০ kcal।",
      coreConcept: "দৈনিক শক্তির চাহিদা = BMR × ১.৫৫ = ১৪০০ × ১.৫৫ = ২১৭০ kcal।",
      distractorAnalysis: {
        opt_bio_5_35_a: "১৪০০ × ১.২ = ১৬৮০ (পরিশ্রমহীন ব্যক্তির চাহিদা)।",
        opt_bio_5_35_b: "১৪০০ × ১.৩৭৫ = ১৯২৫ (হালকা পরিশ্রমীর চাহিদা)।",
        opt_bio_5_35_d: "১৪০০ × ১.৭২৫ = ২৪১৫; এটি প্রতিদিন প্রচুর খেলাধুলা করা ব্যক্তির চাহিদা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 105
      },
      proTipShortcut: "দৈনিক ক্যালরি = BMR × সক্রিয়তার গুণক।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_36",
    topicId: "top_ssc_biology_ch5_3",
    type: "MCQ",
    stem: "কোনো ব্যক্তির BMI মান ৩২.৫ হলে তিনি কোন শ্রেণিতে অন্তর্ভুক্ত হবেন?",
    options: [
      { id: "opt_bio_5_36_a", text: "সুস্বাস্থ্যের আদর্শ মান", isCorrect: false },
      { id: "opt_bio_5_36_b", text: "অতিরিক্ত ওজন", isCorrect: false },
      { id: "opt_bio_5_36_c", text: "মোটা হওয়ার প্রথম স্তর", isCorrect: true },
      { id: "opt_bio_5_36_d", text: "মোটা হওয়ার দ্বিতীয় স্তর", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মোটা হওয়ার প্রথম স্তর।",
      coreConcept: "বিএমআই ৩০–৩৪.৯ হলে তা মোটা হওয়ার প্রথম স্তর। এ অবস্থায় বেছে খাদ্যগ্রহণ ও ব্যায়াম করা প্রয়োজন।",
      distractorAnalysis: {
        opt_bio_5_36_a: "সুস্বাস্থ্যের আদর্শ মান ১৮.৫–২৪.৯।",
        opt_bio_5_36_b: "অতিরিক্ত ওজনের পরিসর ২৫–২৯.৯।",
        opt_bio_5_36_d: "মোটা হওয়ার দ্বিতীয় স্তর ৩৫–৩৯.৯।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 106
      },
      proTipShortcut: "৩০–৩৪.৯ প্রথম স্তর, ৩৫–৩৯.৯ দ্বিতীয় স্তর, ৪০-এর উপরে অতিরিক্ত মোটাত্ব।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // TOPIC 5.3 CREATIVE QUESTIONS (CQs 07-09)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_cq_07",
    topicId: "top_ssc_biology_ch5_3",
    type: "CQ_CREATIVE",
    stem: "সাদাফের বয়স ১৬ বছর, উচ্চতা ১.৬০ মিটার এবং ওজন ৮০ কেজি। সে শরীরচর্চা করে না, অধিকাংশ সময় কম্পিউটার গেম খেলে কাটায়। কিছুদিন ধরে সন্ধ্যার পর স্বল্প আলোতে সে ঝাপসা দেখে। তার ছোট ভাই আবিরের পায়ের হাড় বেঁকে গেছে এবং গিঁটগুলো ফোলা। ডাক্তার বললেন, সাদাফের ওজন বেশি এবং দুই ভাইয়ের শরীরে দুটি ভিন্ন ভিটামিনের ঘাটতি আছে।",
    options: null,
    explanation: {
      directAnswer: "সাদাফের BMI ৩১.২৫, অর্থাৎ মোটা হওয়ার প্রথম স্তর; তার ভিটামিন A-এর অভাবে রাতকানা হয়েছে। আবিরের ভিটামিন D-এর অভাবে রিকেটস হয়েছে। সুষম খাদ্য, শরীরচর্চা ও রোদ দুজনের প্রতিকারের মূল পথ।",
      coreConcept: "ভিটামিন ঘাটতিজনিত রোগ (স্কার্ভি ও রিকেটস) এবং BMI মূল্যায়ন।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 100
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "Body Mass Index এবং দেহের গড়ন ও চর্বির সূচক উল্লেখ করলে ১" },
      kha: { mark: 2, criteria: "অতিবেগুনি রশ্মিতে ত্বকের কোলেস্টেরল থেকে তৈরির কথায় ১; শেষ ধাপ কিডনিতে বা রোদ না পেলে ঘাটতির কথায় ১" },
      ga: { mark: 3, criteria: "সূত্র লিখলে ১; সঠিক মান ৩১.২৫ পেলে ১; মোটা হওয়ার প্রথম স্তর ও করণীয় লিখলে ১" },
      gha: { mark: 4, criteria: "সাদাফের রাতকানা ও ভিটামিন A শনাক্তে ১; আবিরের রিকেটস ও ভিটামিন D শনাক্তে ১; খাদ্য ও জীবনযাত্রার নির্দিষ্ট পরিবর্তনে ১; যুক্তিসহ সিদ্ধান্তে ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_08",
    topicId: "top_ssc_biology_ch5_3",
    type: "CQ_CREATIVE",
    stem: "উত্তরবঙ্গের একটি প্রত্যন্ত অঞ্চলে দেখা গেল, বহু মানুষের গলার সামনের অংশ অস্বাভাবিক ফুলে গেছে। চিকিৎসকদের একটি দল জানতে পারলেন, এলাকাটি সমুদ্র থেকে অনেক দূরে, সেখানকার মাটিতে আয়োডিন কম এবং লোকজন আয়োডিনবিহীন খোলা লবণ খায়; সামুদ্রিক মাছও তারা প্রায় পায় না।",
    options: null,
    explanation: {
      directAnswer: "আয়োডিনের অভাবে এলাকায় গয়টার বা গলগণ্ড ছড়িয়েছে। আয়োডিনযুক্ত লবণ ও সামুদ্রিক মাছের জোগান, সচেতনতা এবং রোগীর চিকিৎসা একসাথে করলে রোগটি প্রতিরোধ করা যায়।",
      coreConcept: "খাদ্যে আয়োডিনের ঘাটতি এবং থাইরয়েড গ্রন্থির হরমোন সংকটের ফলাফল।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 100
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "থাইরয়েড গ্রন্থি লিখলে ১" },
      kha: { mark: 2, criteria: "টিউমার, ক্যানসার বা প্রদাহেও থাইরয়েড ফুলতে পারে, এ কথায় ১; সেগুলো গয়টার নয়, এ কথায় ১" },
      ga: { mark: 3, criteria: "রোগ ও আয়োডিনের অভাব শনাক্তে ১; মাটি ও সমুদ্র থেকে দূরত্বের কারণে ১; খোলা লবণ ও সামুদ্রিক মাছের অভাবের কারণে ১" },
      gha: { mark: 4, criteria: "ব্যক্তিগত পদক্ষেপে ১; সরকারি পদক্ষেপে ১; পদক্ষেপগুলো কেন কাজ করবে তার যুক্তিতে ১; কোনটি বেশি কার্যকর সেই সিদ্ধান্তে ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_09",
    topicId: "top_ssc_biology_ch5_3",
    type: "CQ_CREATIVE",
    stem: "রাহাত সাহেব একজন ব্যাংকার। তাঁর বয়স ৪০ বছর, ওজন ৭০ কেজি এবং উচ্চতা ১৭০ সেমি। তিনি পরিশ্রমী নন (গুণক ১.২)। তাঁর স্ত্রী শায়লা বেগমের বয়স ৩৫ বছর, ওজন ৬০ কেজি এবং উচ্চতা ১৬০ সেমি। তিনি পরিশ্রমী এবং সপ্তাহে ২-৩ দিন প্রচুর খেলাধুলা করেন (গুণক ১.৫৫)। দুজনেই জানতে চান, ওজন ঠিক রাখতে দিনে কত ক্যালরি দরকার।",
    options: null,
    explanation: {
      directAnswer: "রাহাত সাহেবের BMR ১৬০৩ এবং দৈনিক চাহিদা প্রায় ১৯২৪ কিলোক্যালরি; শায়লা বেগমের চাহিদা প্রায় ২০৯৯ কিলোক্যালরি। দুজনের BMI (২৪.২২ ও ২৩.৪৪) আদর্শ সীমায়।",
      coreConcept: "BMR ও দৈনন্দিন শারীরিক পরিশ্রমের ওপর ভিত্তি করে ক্যালরি ব্যবস্থাপনার গুরুত্ব।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৩",
        pageNumber: 105
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "পূর্ণ বিশ্রামরত অবস্থায় ব্যবহৃত শক্তি, এ কথায় ১" },
      kha: { mark: 2, criteria: "পেশির সংকোচন-প্রসারণে শক্তি খরচের কথায় ১; পরিশ্রম অনুযায়ী গুণক বা চাহিদা বাড়ার কথায় ১" },
      ga: { mark: 3, criteria: "ছেলেদের সঠিক সূত্রে ১; BMR ১৬০৩ পেলে ১; ১.২ দিয়ে গুণ করে ১৯২৩.৬ পেলে ১" },
      gha: { mark: 4, criteria: "দুজনের BMI ঠিক হলে ১; শায়লার ক্যালরি চাহিদা হিসাব করলে ১; অবস্থার তুলনায় ১; খাদ্য ব্যবস্থাপনার সিদ্ধান্তে ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // TOPIC 5.4: মানব পরিপাকতন্ত্র ও খাদ্য পরিপাক ক্রিয়া (MCQs 37-48, CQs 10-12)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_37",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "একজন প্রাপ্তবয়স্ক মানুষের মোট কয়টি ছেদন দাঁত (Canine) থাকে?",
    options: [
      { id: "opt_bio_5_37_a", text: "২টি", isCorrect: false },
      { id: "opt_bio_5_37_b", text: "৪টি", isCorrect: true },
      { id: "opt_bio_5_37_c", text: "৮টি", isCorrect: false },
      { id: "opt_bio_5_37_d", text: "১২টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৪টি।",
      coreConcept: "প্রতিটি প্রাপ্তবয়স্ক মানুষের ৮টি কর্তন, ৪টি ছেদন, ৮টি অগ্রপেষণ, ৮টি পেষণ এবং ০-৪টি আক্কেল দাঁত থাকে।",
      distractorAnalysis: {
        opt_bio_5_37_a: "২টি হলো প্রতি চোয়ালের ছেদন দাঁতের সংখ্যা।",
        opt_bio_5_37_c: "৮টি হলো কর্তন বা অগ্রপেষণ দাঁতের মোট সংখ্যা।",
        opt_bio_5_37_d: "আক্কেল দাঁতসহ পেষণ দাঁতের সর্বোচ্চ সংখ্যা ১২টি (৮ + ৪)।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 112
      },
      proTipShortcut: "৮-৪-৮-৮ এবং আক্কেল ০-৪: মোট ২৮-৩২টি।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_38",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "মানবদেহের দাঁতের সবচেয়ে কঠিন ও মজবুত বহিরাবরণী স্তরের নাম কী?",
    options: [
      { id: "opt_bio_5_38_a", text: "ডেন্টিন", isCorrect: false },
      { id: "opt_bio_5_38_b", text: "দন্তমজ্জা", isCorrect: false },
      { id: "opt_bio_5_38_c", text: "এনামেল", isCorrect: true },
      { id: "opt_bio_5_38_d", text: "সিমেন্ট", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এনামেল।",
      coreConcept: "দাঁতের মুকুট অংশে ডেন্টিনের উপরিভাগে এনামেল নামক কঠিন উপাদান থাকে। এনামেল ও ডেন্টিন ক্যালসিয়াম ফসফেট, ক্যালসিয়াম কার্বনেট ও ফ্লোরাইড দিয়ে তৈরি।",
      distractorAnalysis: {
        opt_bio_5_38_a: "ডেন্টিন শক্ত, কিন্তু এটি এনামেলের নিচে থাকে।",
        opt_bio_5_38_b: "দন্তমজ্জা রক্তজালক ও স্নায়ুযুক্ত নরম অংশ।",
        opt_bio_5_38_d: "সিমেন্ট ডেন্টিনের মূল অংশকে আবৃত রাখে এবং দাঁতকে মাড়ির সাথে আটকে রাখে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 112
      },
      proTipShortcut: "দেহের সবচেয়ে শক্ত পদার্থ = দাঁতের এনামেল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_39",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "লালারসের টায়ালিন এনজাইম কোনটিকে মলটোজে পরিণত করে?",
    options: [
      { id: "opt_bio_5_39_a", text: "সেলুলোজ", isCorrect: false },
      { id: "opt_bio_5_39_b", text: "শ্বেতসার", isCorrect: true },
      { id: "opt_bio_5_39_c", text: "আমিষ", isCorrect: false },
      { id: "opt_bio_5_39_d", text: "চর্বি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শ্বেতসার।",
      coreConcept: "টায়ালিন বা স্যালাইভারি অ্যামাইলেজ মুখগহ্বরে শ্বেতসারকে মলটোজে পরিণত করে। মুখে আমিষ বা স্নেহের কোনো রাসায়নিক পরিবর্তন হয় না।",
      distractorAnalysis: {
        opt_bio_5_39_a: "মানুষের দেহে সেলুলোজ পরিপাককারী সেলুলেজ এনজাইম নেই।",
        opt_bio_5_39_c: "মুখে আমিষ পরিপাক হয় না।",
        opt_bio_5_39_d: "মুখে চর্বি পরিপাককারী কোনো এনজাইম সক্রিয় থাকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 116
      },
      proTipShortcut: "টায়ালিন: শ্বেতসার → মলটোজ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_40",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "পৌষ্টিকনালির পেশির পর্যায়ক্রমিক সংকোচন ও প্রসারণে খাদ্যদ্রব্যের সামনের দিকে অগ্রসর হওয়াকে কী বলে?",
    options: [
      { id: "opt_bio_5_40_a", text: "অসমোসিস", isCorrect: false },
      { id: "opt_bio_5_40_b", text: "পেরিস্টালসিস", isCorrect: true },
      { id: "opt_bio_5_40_c", text: "ইমালসিফিকেশন", isCorrect: false },
      { id: "opt_bio_5_40_d", text: "ডিঅ্যামিনেশন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পেরিস্টালসিস।",
      coreConcept: "পেরিস্টালসিস প্রক্রিয়ায় খাদ্য মুখগহ্বর থেকে অন্ননালির মধ্য দিয়ে পাকস্থলীতে পৌঁছায়। অন্ননালিতে খাদ্যের কোনো পরিপাক ঘটে না।",
      distractorAnalysis: {
        opt_bio_5_40_a: "অসমোসিস হলো অভিস্রবণ।",
        opt_bio_5_40_c: "ইমালসিফিকেশন হলো পিত্তলবণ দ্বারা চর্বির কণা তৈরি।",
        opt_bio_5_40_d: "ডিঅ্যামিনেশন হলো অ্যামাইনো এসিডের রূপান্তর।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 116
      },
      proTipShortcut: "খাদ্যনালির পেশির ঢেউ = পেরিস্টালসিস।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_41",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "পাকস্থলীতে খাদ্য চূর্ণবিচূর্ণ হয়ে যে অম্লীয় ঘন অর্ধপাচিত খাদ্যমণ্ড তৈরি হয় তাকে কী বলে?",
    options: [
      { id: "opt_bio_5_41_a", text: "বোলুস (Bolus)", isCorrect: false },
      { id: "opt_bio_5_41_b", text: "কাইম (Chyme)", isCorrect: true },
      { id: "opt_bio_5_41_c", text: "কাইল (Chyle)", isCorrect: false },
      { id: "opt_bio_5_41_d", text: "পেপটোন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কাইম (Chyme)।",
      coreConcept: "পাকস্থলীর পেশির মন্থন ও গ্যাস্ট্রিক জুসের ক্রিয়ায় খাদ্য ঘন স্যুপ বা লেই সদৃশ কাইমে পরিণত হয়।",
      distractorAnalysis: {
        opt_bio_5_41_a: "বোলুস হলো মুখবিবরে চিবানো খাদ্যপিণ্ড যা গিলে ফেলা হয়।",
        opt_bio_5_41_c: "কাইল হলো ক্ষুদ্রান্ত্রের ক্ষারীয় তরল খাদ্যসার।",
        opt_bio_5_41_d: "পেপটোন হলো আংশিক পরিপাককৃত আমিষ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 116
      },
      proTipShortcut: "পাকস্থলীর খাদ্যমণ্ড = Chyme (কাইম)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_42",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "পাকস্থলীর গ্যাস্ট্রিক জুসের হাইড্রোক্লোরিক এসিডের (HCl) প্রধান শারীরবৃত্তীয় কাজ কোনটি?",
    options: [
      { id: "opt_bio_5_42_a", text: "চর্বিকে ফ্যাটি এসিডে পরিণত করা", isCorrect: false },
      { id: "opt_bio_5_42_b", text: "পেপসিনোজেনকে সক্রিয় পেপসিনে পরিণত করা", isCorrect: true },
      { id: "opt_bio_5_42_c", text: "স্টার্চকে সরাসরি গ্লুকোজে ভাঙা", isCorrect: false },
      { id: "opt_bio_5_42_d", text: "আমিষকে সরাসরি অ্যামাইনো এসিডে ভাঙা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পেপসিনোজেনকে সক্রিয় পেপসিনে পরিণত করা।",
      coreConcept: "HCl অনিষ্টকারী ব্যাকটেরিয়া মারে, নিষ্ক্রিয় পেপসিনোজেনকে সক্রিয় পেপসিনে পরিণত করে এবং পেপসিনের কাজের জন্য অম্লীয় পরিবেশ সৃষ্টি করে।",
      distractorAnalysis: {
        opt_bio_5_42_a: "চর্বি পরিপাকে লাইপেস দরকার, HCl নয়।",
        opt_bio_5_42_c: "শ্বেতসার পরিপাকে অ্যামাইলেজ দরকার, HCl নয়।",
        opt_bio_5_42_d: "আমিষ ভাঙে পেপসিন, HCl নয়; আর পেপসিনের উৎপাদ পলিপেপটাইড।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 116
      },
      proTipShortcut: "HCl = নিষ্ক্রিয় পেপসিনোজেন → সক্রিয় পেপসিন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_43",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "পাকস্থলীতে পেপসিন এনজাইম আমিষকে ভেঙে কোন যৌগে পরিণত করে?",
    options: [
      { id: "opt_bio_5_43_a", text: "ফ্যাটি এসিড", isCorrect: false },
      { id: "opt_bio_5_43_b", text: "পলিপেপটাইড", isCorrect: true },
      { id: "opt_bio_5_43_c", text: "গ্লুকোজ", isCorrect: false },
      { id: "opt_bio_5_43_d", text: "গ্লিসারল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পলিপেপটাইড।",
      coreConcept: "পেপসিন আমিষকে ভেঙে দুই বা ততোধিক অ্যামাইনো এসিড দিয়ে তৈরি যৌগ পলিপেপটাইডে পরিণত করে। পরে ক্ষুদ্রান্ত্রে ট্রিপসিন একে অ্যামাইনো এসিড ও সরল পেপটাইডে ভাঙে।",
      distractorAnalysis: {
        opt_bio_5_43_a: "ফ্যাটি এসিড স্নেহপদার্থ ভাঙার উৎপাদ।",
        opt_bio_5_43_c: "গ্লুকোজ শর্করা পরিপাকের উৎপাদ।",
        opt_bio_5_43_d: "গ্লিসারল স্নেহপদার্থ ভাঙার উৎপাদ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 116
      },
      proTipShortcut: "পাকস্থলী: আমিষ → পলিপেপটাইড; ক্ষুদ্রান্ত্র: পলিপেপটাইড → অ্যামাইনো এসিড।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_44",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "মানব শিশুর অস্থায়ী দাঁত বা দুধদাঁতের সংখ্যা কত?",
    options: [
      { id: "opt_bio_5_44_a", text: "১৪টি", isCorrect: false },
      { id: "opt_bio_5_44_b", text: "২০টি", isCorrect: true },
      { id: "opt_bio_5_44_c", text: "২৮টি", isCorrect: false },
      { id: "opt_bio_5_44_d", text: "৩২টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২০টি।",
      coreConcept: "মানব শিশুর ২০টি দুধদাঁত থাকে। এগুলো পড়ে গিয়ে ১৮ বছরের মধ্যে মোট ২৮-৩২টি স্থায়ী দাঁত ওঠে।",
      distractorAnalysis: {
        opt_bio_5_44_a: "১৪টি হলো প্রতি চোয়ালে স্থায়ী দাঁতের ন্যূনতম সংখ্যা।",
        opt_bio_5_44_c: "২৮টি হলো আক্কেল দাঁত ছাড়া স্থায়ী দাঁতের সংখ্যা।",
        opt_bio_5_44_d: "৩২টি হলো আক্কেল দাঁতসহ স্থায়ী দাঁতের সর্বোচ্চ সংখ্যা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 111
      },
      proTipShortcut: "দুধদাঁত ২০, স্থায়ী দাঁত ২৮-৩২।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_45",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "ক্ষুদ্রান্ত্রের কোন অংশে পিত্তনালি ও অগ্ন্যাশয় নালি এসে মিলিত হয়?",
    options: [
      { id: "opt_bio_5_45_a", text: "ডিওডেনাম", isCorrect: true },
      { id: "opt_bio_5_45_b", text: "জেজুনাম", isCorrect: false },
      { id: "opt_bio_5_45_c", text: "ইলিয়াম", isCorrect: false },
      { id: "opt_bio_5_45_d", text: "সিকাম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডিওডেনাম।",
      coreConcept: "ক্ষুদ্রান্ত্রের তিনটি অংশ: ডিওডেনাম, জেজুনাম ও ইলিয়াম। ডিওডেনামে পিত্তনালি ও অগ্ন্যাশয় নালির মাধ্যমে পিত্তরস ও অগ্ন্যাশয় রস এসে পৌঁছায়।",
      distractorAnalysis: {
        opt_bio_5_45_b: "জেজুনাম ক্ষুদ্রান্ত্রের মাঝের অংশ; এখানে নালি দুটি আসে না।",
        opt_bio_5_45_c: "ইলিয়াম ক্ষুদ্রান্ত্রের শেষ অংশ, যেখানে প্রধানত শোষণ ঘটে।",
        opt_bio_5_45_d: "সিকাম বৃহদন্ত্রের অংশ; এর সাথে অ্যাপেনডিক্স যুক্ত থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 113
      },
      proTipShortcut: "ক্ষুদ্রান্ত্র = ডিওডেনাম → জেজুনাম → ইলিয়াম (DJI)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_46",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "অগ্ন্যাশয় রসের কোন এনজাইম পলিপেপটাইডকে ভেঙে অ্যামাইনো এসিড ও সরল পেপটাইডে পরিণত করে?",
    options: [
      { id: "opt_bio_5_46_a", text: "পেপসিন", isCorrect: false },
      { id: "opt_bio_5_46_b", text: "ট্রিপসিন", isCorrect: true },
      { id: "opt_bio_5_46_c", text: "টায়ালিন", isCorrect: false },
      { id: "opt_bio_5_46_d", text: "ল্যাকটেজ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ট্রিপসিন।",
      coreConcept: "আংশিক পরিপাককৃত আমিষ (পলিপেপটাইড) ক্ষুদ্রান্ত্রে ট্রিপসিনের সাহায্যে ভেঙে অ্যামাইনো এসিড ও সরল পেপটাইডে পরিণত হয়।",
      distractorAnalysis: {
        opt_bio_5_46_a: "পেপসিন অম্লীয় মাধ্যমে পাকস্থলীতে কাজ করে।",
        opt_bio_5_46_c: "টায়ালিন মুখের শর্করা এনজাইম।",
        opt_bio_5_46_d: "ল্যাকটেজ দুধের চিনি ল্যাকটোজ পরিপাক করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 117
      },
      proTipShortcut: "পাকস্থলীর অম্লীয় পেপসিন; ক্ষুদ্রান্ত্রের ক্ষারীয় ট্রিপসিন।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_47",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "স্নেহ বা চর্বি পরিপাকের ফলে সর্বশেষ কোন সরল উপাদানদ্বয় উৎপন্ন হয়?",
    options: [
      { id: "opt_bio_5_47_a", text: "গ্লুকোজ ও অ্যামাইনো এসিড", isCorrect: false },
      { id: "opt_bio_5_47_b", text: "ফ্যাটি এসিড ও গ্লিসারল", isCorrect: true },
      { id: "opt_bio_5_47_c", text: "ফ্রুক্টোজ ও ল্যাকটোজ", isCorrect: false },
      { id: "opt_bio_5_47_d", text: "পেপটন ও পলিপেপটাইড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফ্যাটি এসিড ও গ্লিসারল।",
      coreConcept: "পিত্ত-লবণের সংস্পর্শে স্নেহপদার্থ ক্ষুদ্র দানায় পরিণত হয়, এরপর লাইপেজ এগুলোকে ভেঙে ফ্যাটি এসিড ও গ্লিসারলে পরিণত করে।",
      distractorAnalysis: {
        opt_bio_5_47_a: "গ্লুকোজ শর্করা থেকে এবং অ্যামাইনো এসিড আমিষ থেকে উৎপন্ন হয়।",
        opt_bio_5_47_c: "ফ্রুক্টোজ ও ল্যাকটোজ শর্করার রূপ।",
        opt_bio_5_47_d: "পলিপেপটাইড আমিষ পরিপাকের অন্তর্বর্তী উৎপাদ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 117
      },
      proTipShortcut: "চর্বি → ফ্যাটি এসিড + গ্লিসারল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_48",
    topicId: "top_ssc_biology_ch5_4",
    type: "MCQ",
    stem: "পাকস্থলীতে শর্করা ও স্নেহজাতীয় খাদ্যের পরিপাক সাধারণত হয় না কেন?",
    options: [
      { id: "opt_bio_5_48_a", text: "পাকস্থলীতে কোনো এনজাইম নিঃসৃত হয় না বলে", isCorrect: false },
      { id: "opt_bio_5_48_b", text: "এদের জন্য নির্দিষ্ট এনজাইম গ্যাস্ট্রিক রসে নেই বলে", isCorrect: true },
      { id: "opt_bio_5_48_c", text: "খাদ্য পাকস্থলীতে একেবারেই থাকে না বলে", isCorrect: false },
      { id: "opt_bio_5_48_d", text: "এরা আগেই মুখে সম্পূর্ণ হজম হয়ে যায় বলে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এদের জন্য নির্দিষ্ট এনজাইম গ্যাস্ট্রিক রসে নেই বলে।",
      coreConcept: "গ্যাস্ট্রিক রসে শর্করা ও স্নেহ পরিপাকের নির্দিষ্ট এনজাইম থাকে না। এখানে প্রধানত পেপসিনের সাহায্যে আমিষের পরিপাক শুরু হয়।",
      distractorAnalysis: {
        opt_bio_5_48_a: "পাকস্থলীতে পেপসিন কাজ করে, যা আমিষ ভাঙে।",
        opt_bio_5_48_c: "খাদ্য পাকস্থলীতে থেকে মণ্ডে পরিণত হয়, তারপর ক্ষুদ্রান্ত্রে যায়।",
        opt_bio_5_48_d: "মুখে কেবল শ্বেতসারের আংশিক পরিপাক হয়; স্নেহের কোনো পরিবর্তন হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 116
      },
      proTipShortcut: "পাকস্থলী = আমিষ পরিপাকের শুরু।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // TOPIC 5.4 CREATIVE QUESTIONS (CQs 10-12)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_cq_10",
    topicId: "top_ssc_biology_ch5_4",
    type: "CQ_CREATIVE",
    stem: "রাকিব দুপুরে ভাত, ডিম ও আলুভর্তা খেল। পৌষ্টিকনালির বিভিন্ন অংশে এই খাবারের কী পরিবর্তন হয়, শিক্ষক তা প্রবাহচিত্রে দেখালেন। তিনি বললেন, “মুখে ভাতের আংশিক পরিবর্তন ঘটলেও ডিমের রাসায়নিক পরিবর্তন শুরু হয় পাকস্থলীতে। এরপর ক্ষুদ্রান্ত্রে অগ্ন্যাশয় রস, পিত্তরস ও আন্ত্রিক রসের উপস্থিতিতে সব খাদ্যের পরিপাক সম্পন্ন হয়।”",
    options: null,
    explanation: {
      directAnswer: "ডিমের আমিষ পাকস্থলীতে পেপসিনের ক্রিয়ায় পলিপেপটাইডে পরিণত হয়। শর্করা, আমিষ ও স্নেহ তিনটিরই পরিপাক ক্ষুদ্রান্ত্রে সম্পূর্ণ হয় এবং সেখানেই শোষণ ঘটে।",
      coreConcept: "পৌষ্টিকনালির বিভিন্ন অংশে খাদ্য উপাদানের সুনির্দিষ্ট ও সুশৃঙ্খল রাসায়নিক পরিপাক ক্রিয়া।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 116
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "এনজাইমের সাহায্যে জটিল খাদ্য সরল, দ্রবণীয় ও শোষণযোগ্য হওয়ার কথায় ১" },
      kha: { mark: 2, criteria: "পেশির পর্যায়ক্রমিক সংকোচন-প্রসারণে ১; খাদ্য সামনের দিকে যাওয়ার ফলে ১" },
      ga: { mark: 3, criteria: "HCl-এর কাজে ১; পেপসিনের বিক্রিয়ায় ১; মণ্ড বা কাইম তৈরিতে ১" },
      gha: { mark: 4, criteria: "মুখ ও পাকস্থলীর সীমাবদ্ধতায় ১; ক্ষুদ্রান্ত্রে তিন উপাদানের পরিপাকে ১; শোষণে ভিলাইয়ের ভূমিকায় ১; উক্তির পক্ষে সিদ্ধান্তে ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_11",
    topicId: "top_ssc_biology_ch5_4",
    type: "CQ_CREATIVE",
    stem: "শিক্ষক পরিপাকতন্ত্রের মডেল দেখিয়ে বললেন, “থলির মতো এই অঙ্গে একটি তীব্র এসিড তৈরি হয়, কিন্তু অঙ্গটির ভেতরের শ্লেষ্মার (মিউকাস) স্তর একে সুরক্ষিত রাখে। এখানে তৈরি অম্লীয় খাদ্যমণ্ড ক্ষুদ্রান্ত্রে ঢুকলে দুটি গ্রন্থির রস এসে অম্লভাব প্রশমিত করে এবং নতুন একদল এনজাইমের কাজের পরিবেশ তৈরি করে।”",
    options: null,
    explanation: {
      directAnswer: "অঙ্গটি পাকস্থলী, এসিডটি HCl এবং গ্রন্থি দুটি যকৃৎ ও অগ্ন্যাশয়। এদের রস মণ্ডকে ক্ষারীয় করে, স্নেহকে ক্ষুদ্র দানায় ভাঙে এবং তিন ধরনের খাদ্যের এনজাইম জোগায়।",
      coreConcept: "পাকস্থলীর অম্লীয় পরিবেশ, কাইম গঠন এবং ডিওডেনামে ক্ষারীয় রসে খাদ্য পরিপাক রূপান্তর।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 116
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "পাকস্থলীতে তৈরি স্যুপের মতো মিশ্র মণ্ড উল্লেখ করলে ১" },
      kha: { mark: 2, criteria: "শ্লেষ্মার আবরণের কথায় ১; পেপসিন নিষ্ক্রিয় পেপসিনোজেনরূপে ক্ষরিত হওয়ার বা এসিড সরাসরি প্রাচীরে না লাগার কথায় ১" },
      ga: { mark: 3, criteria: "অঙ্গটি পাকস্থলী শনাক্তে ১; পেশির সংকোচনে মণ্ড তৈরিতে ১; HCl ও পেপসিনের রাসায়নিক কাজে ১" },
      gha: { mark: 4, criteria: "গ্রন্থি দুটি শনাক্তে ১; পিত্তরসের কাজে ১; অগ্ন্যাশয় রসের এনজাইমের কাজে ১; দুটির সমন্বয়ের সিদ্ধান্তে ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_12",
    topicId: "top_ssc_biology_ch5_4",
    type: "CQ_CREATIVE",
    stem: "আসিফ তেলে ভাজা মোগলাই পরোটা খাওয়ার পর শিক্ষককে জিজ্ঞাসা করল, “স্যার, পরোটার তেল তো মুখে বা পাকস্থলীতে পরিপাক হলো না, তাহলে এটি কোথায় পরিপাক হয়?” শিক্ষক বললেন, “প্রথমে একটি গ্রন্থির রস তেলকে সাবানের ফেনার মতো ক্ষুদ্র দানায় পরিণত করে, এরপর একটি এনজাইম সেই দানাকে ভেঙে দুটি শোষণযোগ্য অণুতে পরিণত করে।”",
    options: null,
    explanation: {
      directAnswer: "স্নেহের পরিপাক ক্ষুদ্রান্ত্রে হয়: পিত্ত-লবণ একে ক্ষুদ্র দানায় ভাঙে, লাইপেজ দানাকে ফ্যাটি এসিড ও গ্লিসারলে পরিণত করে। পিত্তনালি বন্ধ হলে স্নেহের পরিপাক ও শোষণ মারাত্মক কমে যাবে।",
      coreConcept: "লিপিড পরিপাকে পিত্তলবণ ও লাইপেসের সুনির্দিষ্ট শারীরবৃত্তীয় সমন্বয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৪",
        pageNumber: 117
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "পিত্ত-লবণের প্রভাবে স্নেহের ক্ষুদ্র দানায় পরিণত হওয়া উল্লেখ করলে ১" },
      kha: { mark: 2, criteria: "পিত্তরসে এনজাইম নেই কিন্তু ক্ষারীয় পরিবেশ করে, এ কথায় ১; স্নেহকে ক্ষুদ্র দানায় পরিণত করার কথায় ১" },
      ga: { mark: 3, criteria: "স্থান ও পিত্ত-লবণের কাজে ১; লাইপেজের কাজে ১; সঠিক সমীকরণে ১" },
      gha: { mark: 4, criteria: "পিত্ত ডিওডেনামে না আসার কথায় ১; পরিপাক ব্যাহত হওয়ার কারণে ১; শোষণ ও ভিটামিনের ওপর প্রভাবে ১; পরিণতির সিদ্ধান্তে ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  }
];
