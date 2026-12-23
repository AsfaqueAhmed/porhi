import { ContentStatus } from "@prisma/client";
import type { QuestionData } from "./seed-chapter-7-questions";

export const biologyChapter5QuestionsBatch3: QuestionData[] = [
  // -------------------------------------------------------------------------
  // TOPIC 5.5: পরিপাক গ্রন্থি ও তাদের শারীরবৃত্তীয় ভূমিকা (MCQs 49-60, CQs 13-15)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_49",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "মানবদেহের সবচেয়ে বড় এবং গুরুত্বপূর্ণ গ্রন্থি কোনটি?",
    options: [
      { id: "opt_bio_5_49_a", text: "অগ্ন্যাশয়", isCorrect: false },
      { id: "opt_bio_5_49_b", text: "যকৃৎ (Liver)", isCorrect: true },
      { id: "opt_bio_5_49_c", text: "থাইরয়েড গ্রন্থি", isCorrect: false },
      { id: "opt_bio_5_49_d", text: "প্যারোটিড গ্রন্থি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: যকৃৎ (Liver)।",
      coreConcept: "যকৃৎ মানবদেহের সবচেয়ে বড় গ্রন্থি। এটি মধ্যচ্ছদার নিচে, পাকস্থলীর ডান পাশে থাকে; রং লালচে খয়েরি।",
      distractorAnalysis: {
        opt_bio_5_49_a: "অগ্ন্যাশয় পাকস্থলীর পিছনে অবস্থিত একটি মিশ্রগ্রন্থি; এটি যকৃতের চেয়ে অনেক ছোট।",
        opt_bio_5_49_c: "থাইরয়েড গলার একটি ছোট অন্তঃক্ষরা গ্রন্থি।",
        opt_bio_5_49_d: "প্যারোটিড হলো কানের সামনে ও নিচে থাকা লালাগ্রন্থি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 114
      },
      proTipShortcut: "দেহের বৃহত্তম অঙ্গ ত্বক; কিন্তু বৃহত্তম গ্রন্থি হলো যকৃৎ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_50",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "মানবদেহের কোন অঙ্গকে 'রসায়ন গবেষণাগার' বলা হয়?",
    options: [
      { id: "opt_bio_5_50_a", text: "বৃক্ক বা কিডনি", isCorrect: false },
      { id: "opt_bio_5_50_b", text: "যকৃৎ (Liver)", isCorrect: true },
      { id: "opt_bio_5_50_c", text: "হৃৎপিণ্ড", isCorrect: false },
      { id: "opt_bio_5_50_d", text: "প্লীহা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: যকৃৎ (Liver)।",
      coreConcept: "যকৃতে বিভিন্ন রকম জৈব রাসায়নিক বিক্রিয়া ঘটে: পিত্তরস তৈরি, উদ্বৃত্ত গ্লুকোজকে গ্লাইকোজেনে রূপান্তর, অতিরিক্ত অ্যামাইনো এসিড থেকে ইউরিয়া ইত্যাদি তৈরি। তাই একে রসায়ন গবেষণাগার বলা হয়।",
      distractorAnalysis: {
        opt_bio_5_50_a: "বৃক্ক হলো প্রধান রেচন অঙ্গ যা রক্ত পরিশ্রুত করে মূত্র তৈরি করে।",
        opt_bio_5_50_c: "হৃৎপিণ্ড রক্তসংবহনের পাম্প অঙ্গ।",
        opt_bio_5_50_d: "প্লীহা রক্ত ও লসিকা সম্পর্কিত অঙ্গ; একে রসায়ন গবেষণাগার বলা হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 114
      },
      proTipShortcut: "রসায়ন গবেষণাগার = যকৃৎ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_51",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "যকৃৎ উদ্বৃত্ত গ্লুকোজ নিজদেহে কোন রূপে সঞ্চয় করে?",
    options: [
      { id: "opt_bio_5_51_a", text: "শ্বেতসার", isCorrect: false },
      { id: "opt_bio_5_51_b", text: "গ্লাইকোজেন", isCorrect: true },
      { id: "opt_bio_5_51_c", text: "সেলুলোজ", isCorrect: false },
      { id: "opt_bio_5_51_d", text: "ইউরিয়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গ্লাইকোজেন।",
      coreConcept: "যকৃৎ উদ্বৃত্ত গ্লুকোজকে গ্লাইকোজেনরূপে সঞ্চয় করে। রক্তে গ্লুকোজ কমে গেলে এই গ্লাইকোজেনের কিছুটা আবার গ্লুকোজে পরিণত হয়ে রক্তে মেশে।",
      distractorAnalysis: {
        opt_bio_5_51_a: "শ্বেতসার উদ্ভিদের সঞ্চিত শর্করা।",
        opt_bio_5_51_c: "সেলুলোজ উদ্ভিদের কোষপ্রাচীরের উপাদান; মানুষ এটি তৈরি বা হজম করে না।",
        opt_bio_5_51_d: "ইউরিয়া অতিরিক্ত অ্যামাইনো এসিড থেকে তৈরি নাইট্রোজেনঘটিত বর্জ্য।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 115
      },
      proTipShortcut: "প্রাণীতে সঞ্চিত শর্করা = গ্লাইকোজেন।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_52",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "পিত্তরসে নিচের কোনটি থাকে না?",
    options: [
      { id: "opt_bio_5_52_a", text: "পিত্ত-লবণ", isCorrect: false },
      { id: "opt_bio_5_52_b", text: "এনজাইম", isCorrect: true },
      { id: "opt_bio_5_52_c", text: "কোলেস্টেরল", isCorrect: false },
      { id: "opt_bio_5_52_d", text: "খনিজ লবণ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এনজাইম।",
      coreConcept: "পিত্তরসে পানি, পিত্ত-লবণ, কোলেস্টেরল ও খনিজ লবণ থাকে, কিন্তু কোনো উৎসেচক বা এনজাইম থাকে না। তাই এটি পরিপাকে পরোক্ষভাবে অংশ নেয়।",
      distractorAnalysis: {
        opt_bio_5_52_a: "পিত্ত-লবণ পিত্তরসের অন্যতম প্রধান উপাদান; এটি স্নেহকে ক্ষুদ্র দানায় ভাঙে।",
        opt_bio_5_52_c: "কোলেস্টেরল পিত্তরসের একটি প্রধান উপাদান।",
        opt_bio_5_52_d: "খনিজ লবণ পিত্তরসের একটি প্রধান উপাদান।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 114
      },
      proTipShortcut: "পিত্তরস = এনজাইম ছাড়া সহায়ক।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_53",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "অগ্ন্যাশয়কে কেন একটি মিশ্র গ্রন্থি (Mixed Gland) বলা হয়?",
    options: [
      { id: "opt_bio_5_53_a", text: "এটি কেবল এনজাইম ক্ষরণ করে", isCorrect: false },
      { id: "opt_bio_5_53_b", text: "এটি এনজাইম ও হরমোন দুটোই নিঃসরণ করে", isCorrect: true },
      { id: "opt_bio_5_53_c", text: "এটি পাকস্থলীর পিছনে আড়াআড়ি থাকে", isCorrect: false },
      { id: "opt_bio_5_53_d", text: "এটি রক্ত ও লসিকা দুটোই বহন করে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এটি এনজাইম ও হরমোন দুটোই নিঃসরণ করে।",
      coreConcept: "অগ্ন্যাশয় বহিঃক্ষরা গ্রন্থির মতো নালির মাধ্যমে পাচক এনজাইম এবং অন্তঃক্ষরা গ্রন্থির মতো সরাসরি রক্তে হরমোন (ইনসুলিন ও গ্লুকাগন) নিঃসরণ করে।",
      distractorAnalysis: {
        opt_bio_5_53_a: "এটি হরমোনও ক্ষরণ করে।",
        opt_bio_5_53_c: "অবস্থানের জন্য নয়, কাজের ধরনের জন্য মিশ্রগ্রন্থি বলা হয়।",
        opt_bio_5_53_d: "রক্ত-লসিকা পরিবহনের সাথে মিশ্র গ্রন্থির সম্পর্ক নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 115
      },
      proTipShortcut: "এনজাইম + হরমোন ক্ষরণকারী = মিশ্র গ্রন্থি (অগ্ন্যাশয়)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_54",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "অগ্ন্যাশয়ের আইলেটস অব ল্যাঙ্গারহ্যান্সের বিটা (β) কোষ থেকে কোন হরমোন নিঃসৃত হয়?",
    options: [
      { id: "opt_bio_5_54_a", text: "গ্লুকাগন", isCorrect: false },
      { id: "opt_bio_5_54_b", text: "ইনসুলিন (Insulin)", isCorrect: true },
      { id: "opt_bio_5_54_c", text: "সোমাটোস্ট্যাটিন", isCorrect: false },
      { id: "opt_bio_5_54_d", text: "থাইরক্সিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ইনসুলিন (Insulin)।",
      coreConcept: "বিটা কোষ ইনসুলিন তৈরি করে যা কোষের গ্লুকোজ গ্রহণ বাড়ায় এবং রক্তে গ্লুকোজের মাত্রা কমিয়ে স্বাভাবিক রাখে।",
      distractorAnalysis: {
        opt_bio_5_54_a: "গ্লুকাগন ক্ষরিত হয় আলফা কোষ থেকে।",
        opt_bio_5_54_c: "সোমাটোস্ট্যাটিন ক্ষরিত হয় ডেল্টা কোষ থেকে।",
        opt_bio_5_54_d: "থাইরক্সিন থাইরয়েড গ্রন্থি থেকে নিঃসৃত হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 115
      },
      proTipShortcut: "বিটা কোষ = ইনসুলিন (রক্তে গ্লুকোজ কমায়)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_55",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "রক্তে গ্লুকোজের মাত্রা স্বাভাবিকের চেয়ে কমে গেলে অগ্ন্যাশয়ের কোন হরমোনটি যকৃতের গ্লাইকোজেনকে ভেঙে গ্লুকোজে পরিণত করে?",
    options: [
      { id: "opt_bio_5_55_a", text: "ইনসুলিন", isCorrect: false },
      { id: "opt_bio_5_55_b", text: "গ্লুকাগন (Glucagon)", isCorrect: true },
      { id: "opt_bio_5_55_c", text: "পেপসিন", isCorrect: false },
      { id: "opt_bio_5_55_d", text: "বিলিরুবিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গ্লুকাগন (Glucagon)।",
      coreConcept: "আলফা কোষ থেকে নিঃসৃত গ্লুকাগন যকৃতে সঞ্চিত গ্লাইকোজেনকে গ্লুকোজে ভেঙে রক্তে ছেড়ে দেয়, ফলে রক্তের গ্লুকোজ বাড়ে।",
      distractorAnalysis: {
        opt_bio_5_55_a: "ইনসুলিন রক্তের গ্লুকোজ কমায়।",
        opt_bio_5_55_c: "পেপসিন পাচক এনজাইম, হরমোন নয়।",
        opt_bio_5_55_d: "বিলিরুবিন পিত্তরঞ্জক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 115
      },
      proTipShortcut: "ইনসুলিন গ্লুকোজ কমায়, গ্লুকাগন গ্লুকোজ বাড়ায়।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_56",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "ইনসুলিন হরমোনের ঘাটতি হলে মানবদেহে কোন রোগ হয়?",
    options: [
      { id: "opt_bio_5_56_a", text: "গলগণ্ড", isCorrect: false },
      { id: "opt_bio_5_56_b", text: "ডায়াবেটিস", isCorrect: true },
      { id: "opt_bio_5_56_c", text: "রিকেটস", isCorrect: false },
      { id: "opt_bio_5_56_d", text: "জন্ডিস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডায়াবেটিস।",
      coreConcept: "ইনসুলিন না থাকলে রক্তে গ্লুকোজ অতিরিক্ত বেড়ে যায় এবং মূত্রের সাথে গ্লুকোজ নির্গত হতে থাকে, একে ডায়াবেটিস মেলাইটাস বলে।",
      distractorAnalysis: {
        opt_bio_5_56_a: "গলগণ্ড আয়োডিনের ঘাটতিতে হয়।",
        opt_bio_5_56_c: "রিকেটস ভিটামিন ডি এর ঘাটতিতে হয়।",
        opt_bio_5_56_d: "জন্ডিস পিত্তরঞ্জক বিলিরুবিন বেড়ে গেলে হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 115
      },
      proTipShortcut: "ইনসুলিন অভাব = ডায়াবেটিস মেলাইটাস।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_57",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "পিত্তরসের বর্ণ ও স্বাদ কেমন?",
    options: [
      { id: "opt_bio_5_57_a", text: "লালচে খয়েরি ও মিষ্টি", isCorrect: false },
      { id: "opt_bio_5_57_b", text: "গাঢ় সবুজ ও তিক্ত", isCorrect: true },
      { id: "opt_bio_5_57_c", text: "বর্ণহীন ও টক", isCorrect: false },
      { id: "opt_bio_5_57_d", text: "সাদা ও লবণাক্ত", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গাঢ় সবুজ ও তিক্ত।",
      coreConcept: "পিত্তরস গাঢ় সবুজ বর্ণের, তিক্ত স্বাদবিশিষ্ট এবং ক্ষারীয় গুণসম্পন্ন। এটি যকৃতে তৈরি হয় এবং পিত্তথলিতে জমা থাকে।",
      distractorAnalysis: {
        opt_bio_5_57_a: "লালচে খয়েরি হলো যকৃতের রং, পিত্তরসের নয়।",
        opt_bio_5_57_c: "টক বা অম্লীয় হলো গ্যাস্ট্রিক রস; পিত্তরস ক্ষারীয়।",
        opt_bio_5_57_d: "পিত্তরস সাদা বা লবণাক্ত নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 114
      },
      proTipShortcut: "পিত্ত = সবুজ, তিতা, ক্ষারীয়।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_58",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "চোয়ালের নিচে অবস্থিত লালাগ্রন্থি-জোড়ার নাম কী?",
    options: [
      { id: "opt_bio_5_58_a", text: "প্যারোটিড", isCorrect: false },
      { id: "opt_bio_5_58_b", text: "সাব-ম্যাক্সিলারি", isCorrect: true },
      { id: "opt_bio_5_58_c", text: "সাব-লিঙ্গুয়াল", isCorrect: false },
      { id: "opt_bio_5_58_d", text: "গ্যাস্ট্রিক", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সাব-ম্যাক্সিলারি।",
      coreConcept: "মানুষের তিন জোড়া লালাগ্রন্থি আছে: প্যারোটিড (কানের সামনে ও নিচে), সাব-ম্যাক্সিলারি (চোয়ালের নিচে) এবং সাব-লিঙ্গুয়াল (চিবুকের নিচে)।",
      distractorAnalysis: {
        opt_bio_5_58_a: "প্যারোটিড গ্রন্থি দুই কানের সামনে ও নিচে থাকে।",
        opt_bio_5_58_c: "সাব-লিঙ্গুয়াল গ্রন্থি চিবুকের নিচে থাকে।",
        opt_bio_5_58_d: "গ্যাস্ট্রিকগ্রন্থি পাকস্থলীর প্রাচীরে থাকে, এটি লালাগ্রন্থি নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 114
      },
      proTipShortcut: "কান-প্যারোটিড, চোয়াল-ম্যাক্সিলারি, চিবুক-লিঙ্গুয়াল।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_59",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "যকৃতের সবচেয়ে বড় খণ্ড কোনটি?",
    options: [
      { id: "opt_bio_5_59_a", text: "বাম খণ্ড", isCorrect: false },
      { id: "opt_bio_5_59_b", text: "ডান খণ্ড", isCorrect: true },
      { id: "opt_bio_5_59_c", text: "কডেট খণ্ড", isCorrect: false },
      { id: "opt_bio_5_59_d", text: "কোয়াড্রেট খণ্ড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডান খণ্ড।",
      coreConcept: "যকৃৎ চারটি অসম্পূর্ণ খণ্ড নিয়ে গঠিত এবং এর ডান খণ্ডটি বাম খণ্ডের চেয়ে বড়। যকৃতের নিচে পিত্তথলি সংলগ্ন থাকে।",
      distractorAnalysis: {
        opt_bio_5_59_a: "বাম খণ্ড অপেক্ষাকৃত ছোট।",
        opt_bio_5_59_c: "কডেট খণ্ড পৃষ্ঠীয় ক্ষুদ্র খণ্ড।",
        opt_bio_5_59_d: "কোয়াড্রেট খণ্ড নিচের চতুষ্কোণাকার অংশ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 114
      },
      proTipShortcut: "যকৃতের ডান খণ্ড = বৃহত্তম।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_60",
    topicId: "top_ssc_biology_ch5_5",
    type: "MCQ",
    stem: "নিচের কোন এনজাইমগুলো আন্ত্রিক রসে থাকে?",
    options: [
      { id: "opt_bio_5_60_a", text: "পেপসিন, ট্রিপসিন ও টায়ালিন", isCorrect: false },
      { id: "opt_bio_5_60_b", text: "মলটেজ, ল্যাকটেজ ও সুক্রেজ", isCorrect: true },
      { id: "opt_bio_5_60_c", text: "পেপসিন, লাইপেজ ও টায়ালিন", isCorrect: false },
      { id: "opt_bio_5_60_d", text: "পেপসিন, রেনিন ও সুক্রেজ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মলটেজ, ল্যাকটেজ ও সুক্রেজ।",
      coreConcept: "আন্ত্রিক রসে আন্ত্রিক অ্যামাইলেজ, লাইপেজ, মলটেজ, ল্যাকটেজ ও সুক্রেজ থাকে, যেগুলো শর্করা ও স্নেহের পরিপাক সম্পূর্ণ করে।",
      distractorAnalysis: {
        opt_bio_5_60_a: "পেপসিন পাকস্থলীর, ট্রিপসিন অগ্ন্যাশয়ের এবং টায়ালিন লালার এনজাইম।",
        opt_bio_5_60_c: "লাইপেজ আন্ত্রিক রসে থাকলেও পেপসিন ও টায়ালিন থাকে না।",
        opt_bio_5_60_d: "সুক্রেজ আন্ত্রিক রসে থাকলেও পেপসিন ও রেনিন পাকস্থলীর এনজাইম।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 117
      },
      proTipShortcut: "মলটেজ-ল্যাকটেজ-সুক্রেজ: তিনটিই শর্করাভাঙা আন্ত্রিক এনজাইম।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // TOPIC 5.5 CREATIVE QUESTIONS (CQs 13-15)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_cq_13",
    topicId: "top_ssc_biology_ch5_5",
    type: "CQ_CREATIVE",
    stem: "জাহিদ সাহেব কিছুদিন ধরে অতিরিক্ত তৃষ্ণা, ঘন ঘন প্রস্রাব ও দুর্বলতা অনুভব করছেন। পরীক্ষায় দেখা গেল, তাঁর রক্তে গ্লুকোজের মাত্রা স্বাভাবিকের চেয়ে অনেক বেশি। ডাক্তার বললেন, “আপনার পাকস্থলীর পিছনে আড়াআড়িভাবে থাকা মিশ্রগ্রন্থিটি পর্যাপ্ত হরমোন তৈরি করতে পারছে না। তাই যকৃতে উদ্বৃত্ত গ্লুকোজ জমা হচ্ছে না।”",
    options: null,
    explanation: {
      directAnswer: "গ্রন্থিটি অগ্ন্যাশয়; ইনসুলিনের ঘাটতিতে জাহিদ সাহেবের ডায়াবেটিস হয়েছে। অগ্ন্যাশয় এনজাইম দিয়ে পরিপাক এবং ইনসুলিন-গ্লুকাগন দিয়ে রক্তের গ্লুকোজ নিয়ন্ত্রণ করে।",
      coreConcept: "অগ্ন্যাশয়ের অন্তঃক্ষরা ভূমিকা, ইনসুলিন নিঃসরণ এবং গ্লুকোজ বিপাকে যকৃতের সাথে আন্তঃক্রিয়া।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 115
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "বহিঃক্ষরা ও অন্তঃক্ষরা দুই ধরনের কাজ করার কথায় ১" },
      kha: { mark: 2, criteria: "গ্লুকোজ বাড়লে ইনসুলিন নিঃসরণের কথায় ১; উদ্বৃত্ত গ্লুকোজ গ্লাইকোজেনরূপে জমা হওয়ার কথায় ১" },
      ga: { mark: 3, criteria: "অগ্ন্যাশয় শনাক্ত ও রসের পথ লিখলে ১; ট্রিপসিন ও লাইপেজের কাজে ১; অ্যামাইলেজের কাজে ১" },
      gha: { mark: 4, criteria: "ইনসুলিনের ভূমিকায় ১; গ্লুকাগনের ভূমিকায় ১; অম্ল-ক্ষার ও পানির সাম্যতার কথায় ১; জাহিদ সাহেবের উদাহরণসহ সিদ্ধান্তে ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_14",
    topicId: "top_ssc_biology_ch5_5",
    type: "CQ_CREATIVE",
    stem: "শিক্ষক একটি চার্ট দেখিয়ে বললেন, “লালচে খয়েরি রঙের এই অঙ্গটি মানবদেহের সবচেয়ে বড় গ্রন্থি। একে ‘রসায়ন গবেষণাগার’ বলা হয়। এটি পিত্তরস তৈরি করে, উদ্বৃত্ত গ্লুকোজ জমা রাখে এবং অতিরিক্ত অ্যামাইনো এসিডকে বর্জ্যে পরিণত করে। এর কাজ ব্যাহত হলে পুরো দেহ ক্ষতিগ্রস্ত হয়।”",
    options: null,
    explanation: {
      directAnswer: "অঙ্গটি যকৃৎ। এটি অতিরিক্ত অ্যামাইনো এসিডকে ইউরিয়া, ইউরিক এসিড ও অ্যামোনিয়ারূপে বর্জ্যে পরিণত করে এবং গ্লাইকোজেন সঞ্চয় ও মুক্ত করে রক্তের গ্লুকোজ ঠিক রাখে।",
      coreConcept: "যকৃতের বহুবিধ সঞ্চয়ী ও বিপাকীয় ভূমিকা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 114
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ডান খণ্ড লিখলে ১" },
      kha: { mark: 2, criteria: "বিভিন্ন জৈব রাসায়নিক বিক্রিয়া ঘটার কথায় ১; অন্তত দুটি বিক্রিয়ার উদাহরণে ১" },
      ga: { mark: 3, criteria: "যকৃৎ শনাক্তে ১; অতিরিক্ত অ্যামাইনো এসিড থেকে বর্জ্য তৈরিতে ১; বর্জ্যগুলোর নাম ও দেহ থেকে বের হওয়ার কথায় ১" },
      gha: { mark: 4, criteria: "গ্লাইকোজেন সঞ্চয়ে ১; প্রয়োজনে গ্লুকোজে ফেরানোর কথায় ১; নাইট্রোজেনঘটিত বর্জ্য সামলানোর কথায় ১; যকৃৎ অচল হলে পরিণতিসহ সিদ্ধান্তে ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_15",
    topicId: "top_ssc_biology_ch5_5",
    type: "CQ_CREATIVE",
    stem: "পরিপাকতন্ত্রের দুটি প্রধান সহযোগী গ্রন্থি A ও B। A গ্রন্থিটি কোনো পাচক এনজাইম তৈরি না করেও চর্বি পরিপাক ও ক্ষারীয় মাধ্যম সৃষ্টিতে কেন্দ্রীয় ভূমিকা পালন করে। অপরদিকে B গ্রন্থিটি এমন একটি রস ক্ষরণ করে যাতে শর্করা, আমিষ ও চর্বি তিনটিরই পরিপাককারী উৎসেচক বিদ্যমান থাকে।",
    options: null,
    explanation: {
      directAnswer: "A হলো যকৃৎ এবং B হলো অগ্ন্যাশয়। A-এর পিত্ত-লবণ ও B-এর লাইপেজ একসাথে কাজ না করলে স্নেহের পরিপাক হয় না; তাই দুটির সুস্থতা ছাড়া পুষ্টি ব্যাহত হয়।",
      coreConcept: "যকৃৎ ও অগ্ন্যাশয়ের সমন্বিত পাচক ভূমিকা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৫",
        pageNumber: 115
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "পিত্তথলি বা পিত্তাশয় লিখলে ১" },
      kha: { mark: 2, criteria: "স্নেহকে ক্ষুদ্র দানায় পরিণত করার কথায় ১; এতে লাইপেজের কাজ সহজ হওয়ার কথায় ১" },
      ga: { mark: 3, criteria: "তিনটি এনজাইমের প্রতিটির নাম, খাদ্য উপাদান ও উৎপাদ ঠিক হলে ১ করে" },
      gha: { mark: 4, criteria: "A-এর অসুস্থতার ফলে ১; B-এর অসুস্থতার ফলে ১; দুটির পারস্পরিক নির্ভরতায় ১; পুষ্টির ওপর প্রভাবের সিদ্ধান্তে ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // TOPIC 5.6: খাদ্য শোষণ, আত্তীকরণ ও পরিপাকতন্ত্রের রোগসমূহ (MCQs 61-72, CQs 16-18)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_61",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "ক্ষুদ্রান্ত্রের অন্তঃপ্রাচীরের আঙুলের মতো প্রক্ষেপিত যে অংশগুলো খাদ্য শোষণ করে তাদের কী বলে?",
    options: [
      { id: "opt_bio_5_61_a", text: "সিলিয়া", isCorrect: false },
      { id: "opt_bio_5_61_b", text: "ভিলাই", isCorrect: true },
      { id: "opt_bio_5_61_c", text: "অ্যাপেনডিক্স", isCorrect: false },
      { id: "opt_bio_5_61_d", text: "লোবিউল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ভিলাই।",
      coreConcept: "ভিলাই (একবচনে ভিলাস) রক্তজালকসমৃদ্ধ আঙুলের মতো প্রক্ষেপণ। ভাঁজে ভাঁজে থাকায় ইলিয়ামের প্রাচীরগাত্রের আয়তন বাড়ে, ফলে শোষণ ব্যাপকভাবে চলে।",
      distractorAnalysis: {
        opt_bio_5_61_a: "সিলিয়া শ্বাসনালি ও ফেলোপিয়ান নালির চুলের মতো চলনশীল অঙ্গাণু।",
        opt_bio_5_61_c: "অ্যাপেনডিক্স বৃহদন্ত্রের সিকামের সাথে যুক্ত থলে; খাদ্য শোষণ করে না।",
        opt_bio_5_61_d: "লোবিউল হলো যকৃতের গঠন-একক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 117
      },
      proTipShortcut: "ক্ষুদ্রান্ত্রের শোষক আঙুল = ভিলাই (Villi)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_62",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "ভিলাসের মাঝখানে অবস্থিত কোন লসিকা নালি স্নেহপদার্থের কণা শোষণ করে?",
    options: [
      { id: "opt_bio_5_62_a", text: "ল্যাকটিয়াল", isCorrect: true },
      { id: "opt_bio_5_62_b", text: "হেপাটিক শিরা", isCorrect: false },
      { id: "opt_bio_5_62_c", text: "ক্যারোটিড ধমনি", isCorrect: false },
      { id: "opt_bio_5_62_d", text: "পিত্তনালি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ল্যাকটিয়াল।",
      coreConcept: "ভিলাইর কেন্দ্রে ল্যাকটিয়াল নামক লসিকা নালি থাকে যা চর্বি পরিপাকের উৎপাদ—ফ্যাটি এসিড ও গ্লিসারল শোষণ করে দুগ্ধের মতো রূপ নেয়।",
      distractorAnalysis: {
        opt_bio_5_62_b: "হেপাটিক শিরা যকৃৎ সম্পর্কিত রক্তনালি, লসিকা নালি নয়।",
        opt_bio_5_62_c: "ক্যারোটিড ধমনি মস্তিষ্কে রক্ত নেয়।",
        opt_bio_5_62_d: "পিত্তনালি পিত্তরস বহন করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 117
      },
      proTipShortcut: "ভিলাইর লসিকা নালি = ল্যাকটিয়াল = চর্বি শোষণ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_63",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "সরল শর্করা গ্লুকোজ এবং আমিষের অ্যামাইনো এসিড কোন সংবহন নালির মাধ্যমে প্রথমে যকৃতে পরিবাহিত হয়?",
    options: [
      { id: "opt_bio_5_63_a", text: "বক্ষীয় লসিকা নালি", isCorrect: false },
      { id: "opt_bio_5_63_b", text: "হেপাটিক পোর্টাল শিরা", isCorrect: true },
      { id: "opt_bio_5_63_c", text: "ফুসফুসীয় ধমনি", isCorrect: false },
      { id: "opt_bio_5_63_d", text: "রেনাল শিরা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হেপাটিক পোর্টাল শিরা।",
      coreConcept: "ভিলাইয়ের কৈশিক নালিগুলো যুক্ত হয়ে যে শিরা গঠন করে তা শোষিত রক্ত যকৃতে নিয়ে আসে। পাঠ্যবইয়ে (পৃ. ১১৭) একে হেপাটিক শিরা লেখা হয়েছে; এর সুনির্দিষ্ট নাম হেপাটিক পোর্টাল শিরা।",
      distractorAnalysis: {
        opt_bio_5_63_a: "বক্ষীয় লসিকা নালি দিয়ে চর্বি সাধারণ সংবহনে যায়।",
        opt_bio_5_63_c: "ফুসফুসীয় ধমনি ফুসফুসে রক্ত নেয়।",
        opt_bio_5_63_d: "রেনাল শিরা কিডনি থেকে রক্ত আনে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 117
      },
      proTipShortcut: "অন্ত্র থেকে যকৃৎ = হেপাটিক পোর্টাল শিরা।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_64",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "শোষিত সরল খাদ্য উপাদান জীবকোষে গৃহীত হয়ে কোষের প্রোটোপ্লাজমে রূপান্তরিত বা অঙ্গীভূত হওয়াকে কী বলে?",
    options: [
      { id: "opt_bio_5_64_a", text: "ইমালসিফিকেশন", isCorrect: false },
      { id: "opt_bio_5_64_b", text: "আত্তীকরণ (Assimilation)", isCorrect: true },
      { id: "opt_bio_5_64_c", text: "নিষ্কাশন", isCorrect: false },
      { id: "opt_bio_5_64_d", text: "পেরিস্টালসিস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আত্তীকরণ (Assimilation)।",
      coreConcept: "রক্তের মাধ্যমে বাহিত খাদ্য উপাদান কোষের জীবন্ত প্রোটোপ্লাজম ও এনজাইম তৈরিতে একীভূত হওয়ার গঠনমূলক প্রক্রিয়াকে আত্তীকরণ বলে।",
      distractorAnalysis: {
        opt_bio_5_64_a: "ইমালসিফিকেশন চর্বির কণা তৈরি।",
        opt_bio_5_64_c: "নিষ্কাশন বর্জ্য বের করা।",
        opt_bio_5_64_d: "পেরিস্টালসিস পেশির আন্দোলন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 118
      },
      proTipShortcut: "কোষের প্রোটোপ্লাজমে অঙ্গীভূত হওয়া = আত্তীকরণ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_65",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "বৃহদান্ত্রের মূল শারীরবৃত্তীয় কাজ কোনটি?",
    options: [
      { id: "opt_bio_5_65_a", text: "আমিষ ও স্নেহ সম্পূর্ণ পরিপাক করা", isCorrect: false },
      { id: "opt_bio_5_65_b", text: "অপাচ্য অংশ থেকে পানি ও লবণ শোষণ", isCorrect: true },
      { id: "opt_bio_5_65_c", text: "পিত্তরস ও অগ্ন্যাশয় রস নিঃসরণ", isCorrect: false },
      { id: "opt_bio_5_65_d", text: "ইনসুলিন হরমোন তৈরি করা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অপাচ্য অংশ থেকে পানি ও লবণ শোষণ।",
      coreConcept: "কোলনে কোনো রাসায়নিক পরিপাক ঘটে না। বৃহদন্ত্র খাদ্যের অসার অংশ থেকে পানি ও লবণ শোষণ করে রক্তে পাঠায়, ফলে উচ্ছিষ্ট ঘন হয়ে মলে পরিণত হয় এবং মলাশয়ে জমা থাকে।",
      distractorAnalysis: {
        opt_bio_5_65_a: "পরিপাক ক্ষুদ্রান্ত্রেই শেষ হয়ে যায়।",
        opt_bio_5_65_c: "পিত্তরস ও অগ্ন্যাশয় রস ডিওডেনামে ক্ষরিত হয়।",
        opt_bio_5_65_d: "ইনসুলিন অগ্ন্যাশয় তৈরি করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 118
      },
      proTipShortcut: "বৃহদন্ত্র = পানি শোষণ + মল তৈরি + মল জমা।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_66",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "পেপটিক আলসারের অন্যতম প্রধান কারণ কোন ব্যাকটেরিয়া?",
    options: [
      { id: "opt_bio_5_66_a", text: "Escherichia coli", isCorrect: false },
      { id: "opt_bio_5_66_b", text: "Helicobacter pylori", isCorrect: true },
      { id: "opt_bio_5_66_c", text: "Salmonella typhi", isCorrect: false },
      { id: "opt_bio_5_66_d", text: "Vibrio cholerae", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: Helicobacter pylori।",
      coreConcept: "রবিন ওয়ারেন ও ব্যারি মার্শালের গবেষণায় জানা যায় পেপটিক আলসারের অন্যতম প্রধান কারণ Helicobacter pylori। এজন্য তাঁরা ২০০৫ সালে চিকিৎসাবিজ্ঞানে নোবেল পুরস্কার পান।",
      distractorAnalysis: {
        opt_bio_5_66_a: "E. coli অন্ত্রের স্বাভাবিক বাসিন্দা (কিছু স্ট্রেন ডায়রিয়া ঘটায়)।",
        opt_bio_5_66_c: "Salmonella typhi টাইফয়েড জ্বর সৃষ্টি করে।",
        opt_bio_5_66_d: "Vibrio cholerae কলেরা রোগ সৃষ্টি করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 120
      },
      proTipShortcut: "পেপটিক আলসার → H. pylori → নোবেল ২০০৫।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_67",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "নাভির চারদিকে ব্যথা শুরু হয়ে কয়েক ঘণ্টার মধ্যে তলপেটের ডান দিকে সরে যাওয়া কোন রোগের লক্ষণ?",
    options: [
      { id: "opt_bio_5_67_a", text: "পেপটিক আলসার", isCorrect: false },
      { id: "opt_bio_5_67_b", text: "অ্যাপেনডিসাইটিস", isCorrect: true },
      { id: "opt_bio_5_67_c", text: "আমাশয়", isCorrect: false },
      { id: "opt_bio_5_67_d", text: "কোষ্ঠকাঠিন্য", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যাপেনডিসাইটিস।",
      coreConcept: "পেটের ডান দিকের নিচে সিকামের সাথে যুক্ত অ্যাপেনডিক্সের সংক্রমণে অ্যাপেনডিসাইটিস হয়। প্রথমে নাভির চারদিকে, পরে তলপেটের ডান দিকে ব্যথা হয়; সাথে ক্ষুধামন্দা, বমি ও কোষ্ঠকাঠিন্য থাকতে পারে।",
      distractorAnalysis: {
        opt_bio_5_67_a: "পেপটিক আলসারে নাভির একটু উপরে, পেটের মাঝ বরাবর একঘেয়ে ব্যথা হয়।",
        opt_bio_5_67_c: "আমাশয়ে ঘন ঘন শ্লেষ্মাযুক্ত মলত্যাগ ও পেটব্যথা হয়; ব্যথা এভাবে সরে যায় না।",
        opt_bio_5_67_d: "কোষ্ঠকাঠিন্যে শক্ত পায়খানা বা দুই দিনের বেশি পায়খানা না হওয়া প্রধান লক্ষণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 120
      },
      proTipShortcut: "নাভি → তলপেটের ডান দিক = অ্যাপেনডিসাইটিস।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_68",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "অ্যাপেনডিসাইটিসের লক্ষণ দেখা দিলে কোন ব্যবস্থাটি সবচেয়ে যুক্তিযুক্ত?",
    options: [
      { id: "opt_bio_5_68_a", text: "ব্যথার ওষুধ খেয়ে কয়েক দিন অপেক্ষা করা", isCorrect: false },
      { id: "opt_bio_5_68_b", text: "দ্রুত ডাক্তার দেখানো ও প্রয়োজনে অস্ত্রোপচার", isCorrect: true },
      { id: "opt_bio_5_68_c", text: "কৃমিনাশক ওষুধ সেবন করা", isCorrect: false },
      { id: "opt_bio_5_68_d", text: "বেশি করে খাবার স্যালাইন খাওয়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দ্রুত ডাক্তার দেখানো ও প্রয়োজনে অস্ত্রোপচার।",
      coreConcept: "রোগীকে যত তাড়াতাড়ি সম্ভব ডাক্তার দেখাতে হবে এবং প্রয়োজনে শল্যচিকিৎসার মাধ্যমে অ্যাপেনডিক্স অপসারণ করতে হবে। দেরি হলে এটি ফেটে যেতে পারে।",
      distractorAnalysis: {
        opt_bio_5_68_a: "অপেক্ষা করলে অ্যাপেনডিক্স ফেটে গিয়ে মৃত্যু পর্যন্ত হতে পারে।",
        opt_bio_5_68_c: "কৃমিনাশক ওষুধ অ্যাপেনডিক্সের সংক্রমণ সারায় না।",
        opt_bio_5_68_d: "খাবার স্যালাইন ডায়রিয়ায় পানি ও লবণের ঘাটতি পূরণ করে, অ্যাপেনডিসাইটিস সারায় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 120
      },
      proTipShortcut: "অ্যাপেনডিসাইটিস = দেরি নয়, হাসপাতাল।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_69",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "দিনে অন্তত কতবার পাতলা পায়খানা হলে ডায়রিয়া হয়েছে বলে মনে করতে হবে?",
    options: [
      { id: "opt_bio_5_69_a", text: "৩ বার", isCorrect: true },
      { id: "opt_bio_5_69_b", text: "১ বার", isCorrect: false },
      { id: "opt_bio_5_69_c", text: "৭ বার", isCorrect: false },
      { id: "opt_bio_5_69_d", text: "১০ বার", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৩ বার।",
      coreConcept: "দিনে অন্তত তিনবার পাতলা পায়খানা হলে ডায়রিয়া হয়েছে বলে মনে করতে হবে। এতে দেহ থেকে পানি ও লবণ বেরিয়ে যায়, তাই দ্রুত খাবার স্যালাইন শুরু করতে হয়।",
      distractorAnalysis: {
        opt_bio_5_69_b: "একবার পাতলা পায়খানা হলেই ডায়রিয়া ধরা হয় না।",
        opt_bio_5_69_c: "৭ বার হওয়া পর্যন্ত অপেক্ষা করলে বিপজ্জনক পানিশূন্যতা হতে পারে; সীমা ৩ বার।",
        opt_bio_5_69_d: "১০ বার গুরুতর অবস্থা; শনাক্তের ন্যূনতম সীমা ৩ বার।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 121
      },
      proTipShortcut: "ডায়রিয়া = দিনে ≥ ৩ বার পাতলা পায়খানা।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_70",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "পেপটিক আলসার নির্ণয়ে কোন পরীক্ষাটি করা হয়?",
    options: [
      { id: "opt_bio_5_70_a", text: "মলে কৃমির ডিম পরীক্ষা", isCorrect: false },
      { id: "opt_bio_5_70_b", text: "এন্ডোস্কপি", isCorrect: true },
      { id: "opt_bio_5_70_c", text: "রক্তে গ্লুকোজ পরীক্ষা", isCorrect: false },
      { id: "opt_bio_5_70_d", text: "বিএমআই নির্ণয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এন্ডোস্কপি।",
      coreConcept: "এন্ডোস্কপি বা বেরিয়াম এক্স-রের মাধ্যমে পাকস্থলী ও ডিওডেনামের ক্ষত দেখে পেপটিক আলসার নির্ণয় করা যায়।",
      distractorAnalysis: {
        opt_bio_5_70_a: "মলে কৃমির ডিম দেখে কৃমিজনিত রোগ শনাক্ত হয়।",
        opt_bio_5_70_c: "রক্তে গ্লুকোজ পরীক্ষা ডায়াবেটিস শনাক্তে লাগে।",
        opt_bio_5_70_d: "বিএমআই ওজনের অবস্থা বোঝায়, আলসার নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 120
      },
      proTipShortcut: "আলসার নির্ণয় = এন্ডোস্কপি বা বেরিয়াম এক্স-রে।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_71",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "আমাশয়ের জন্য দায়ী প্রোটোজোয়া কোনটি?",
    options: [
      { id: "opt_bio_5_71_a", text: "Entamoeba histolytica", isCorrect: true },
      { id: "opt_bio_5_71_b", text: "Shigella", isCorrect: false },
      { id: "opt_bio_5_71_c", text: "Helicobacter pylori", isCorrect: false },
      { id: "opt_bio_5_71_d", text: "রোটা ভাইরাস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: Entamoeba histolytica।",
      coreConcept: "Entamoeba histolytica নামক প্রোটোজোয়া এবং Shigella নামক ব্যাকটেরিয়ার সংক্রমণে আমাশয় হয়। এতে ঘন ঘন শ্লেষ্মাযুক্ত মলত্যাগ ও পেটব্যথা হয়, কখনো রক্তও যায়।",
      distractorAnalysis: {
        opt_bio_5_71_b: "Shigella আমাশয় ঘটালেও এটি ব্যাকটেরিয়া, প্রোটোজোয়া নয়।",
        opt_bio_5_71_c: "Helicobacter pylori ব্যাকটেরিয়া; এটি পেপটিক আলসারের জন্য দায়ী।",
        opt_bio_5_71_d: "রোটা ভাইরাস ডায়রিয়ার অন্যতম কারণ, আমাশয়ের প্রোটোজোয়া নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 119
      },
      proTipShortcut: "Entamoeba = প্রোটোজোয়া; Shigella = ব্যাকটেরিয়া।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_72",
    topicId: "top_ssc_biology_ch5_6",
    type: "MCQ",
    stem: "মানুষের অন্ত্রে পরজীবী হিসেবে বাস করে রক্তাল্পতা ঘটাতে পারে কোনগুলো?",
    options: [
      { id: "opt_bio_5_72_a", text: "গোলকৃমি ও সুতাকৃমি", isCorrect: true },
      { id: "opt_bio_5_72_b", text: "মশা ও মাছি", isCorrect: false },
      { id: "opt_bio_5_72_c", text: "কেঁচো ও শামুক", isCorrect: false },
      { id: "opt_bio_5_72_d", text: "ইস্ট ও শৈবাল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গোলকৃমি ও সুতাকৃমি।",
      coreConcept: "গোলকৃমি, সুতাকৃমি ও ফিতাকৃমি মানুষের অন্ত্রে পরজীবী হিসেবে বাস করে। এতে পেটব্যথা, দুর্বলতা, অরুচি, ফ্যাকাশে চেহারা ও রক্তাল্পতা দেখা দেয়।",
      distractorAnalysis: {
        opt_bio_5_72_b: "মাছি খাদ্য দূষিত করে কৃমি ছড়াতে পারে, কিন্তু এরা অন্ত্রে বাস করে না।",
        opt_bio_5_72_c: "কেঁচো ও শামুক মুক্তজীবী, মানুষের অন্ত্রের পরজীবী নয়।",
        opt_bio_5_72_d: "ইস্ট ছত্রাক এবং শৈবাল উদ্ভিদসদৃশ জীব; এরা কৃমির মতো অন্ত্রের পরজীবী নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 121
      },
      proTipShortcut: "অন্ত্রের কৃমি = পুষ্টিহীনতা ও রক্তশূন্যতা।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // TOPIC 5.6 CREATIVE QUESTIONS (CQs 16-18)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_5_cq_16",
    topicId: "top_ssc_biology_ch5_6",
    type: "CQ_CREATIVE",
    stem: "তানভীরের বয়স ১৭ বছর। সে অনিয়মিত সময়ে হোটেলের ভাজাপোড়া ও মসলাযুক্ত খাবার খায়, প্রচুর কফি পান করে এবং পরীক্ষা নিয়ে সব সময় উৎকণ্ঠায় থাকে। কিছুদিন ধরে নাভির একটু উপরে একঘেয়ে ব্যথা হচ্ছে, খালি পেটে ব্যথা বাড়ে। ডাক্তার এন্ডোস্কপি করে বললেন, তার পেপটিক আলসার হয়েছে এবং তাকে নির্দিষ্ট ডোজে ওষুধ ও খাদ্যাভ্যাস বদলানোর পরামর্শ দিলেন।",
    options: null,
    explanation: {
      directAnswer: "অনিয়মিত খাওয়া, ভাজাপোড়া-মসলা, কফি ও উৎকণ্ঠা তানভীরের আলসারের নিয়ামক, আর প্রধান কারণ H. pylori। তাই শুধু খাদ্যাভ্যাস নয়, সঠিক ডোজে অ্যান্টিবায়োটিকও দরকার।",
      coreConcept: "গ্যাস্ট্রাইটিস ও পেপটিক আলসারের কারণ, লক্ষণ, জটিলতা ও প্রতিরোধ।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 120
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "Helicobacter pylori লিখলে ১" },
      kha: { mark: 2, criteria: "খালি পেটে খাদ্য না থাকায় এসিডের কথায় ১; ক্ষতে সরাসরি এসিড লেগে ব্যথার কথায় ১" },
      ga: { mark: 3, criteria: "অনিয়মিত খাদ্যগ্রহণ ও অম্লের আধিক্যে ১; ভাজাপোড়া-মসলা, কফি ও উৎকণ্ঠায় ১; H. pylori-র ভূমিকায় ১" },
      gha: { mark: 4, criteria: "নিয়মিত সহজপাচ্য খাবারের গুরুত্বে ১; উত্তেজক ও গুরুপাক খাদ্য বর্জনে ১; সঠিক ডোজে অ্যান্টিবায়োটিকের যুক্তিতে ১; দুটিই একসাথে দরকার, এই সিদ্ধান্তে ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_17",
    topicId: "top_ssc_biology_ch5_6",
    type: "CQ_CREATIVE",
    stem: "মধ্যরাতে সজলের নাভির চারদিকে ব্যথা শুরু হলো। ভোরের দিকে ব্যথা তলপেটের ডান দিকে সরে গিয়ে তীব্র আকার ধারণ করল। সাথে ক্ষুধামন্দা ও কয়েকবার বমি হলো। প্রতিবেশী একজন ব্যথার ওষুধ খেয়ে দু-এক দিন দেখতে বললেন, কিন্তু পরিবার দেরি না করে তাকে হাসপাতালে নিয়ে গেল। সার্জন জরুরি অস্ত্রোপচারের সিদ্ধান্ত নিলেন।",
    options: null,
    explanation: {
      directAnswer: "সজলের অ্যাপেনডিসাইটিস হয়েছে। দেরি করলে সংক্রমিত অ্যাপেনডিক্স ফেটে মৃত্যু পর্যন্ত হতে পারে, তাই পরিবারের দ্রুত হাসপাতালে নেওয়ার সিদ্ধান্ত সঠিক।",
      coreConcept: "অ্যাপেন্ডিসাইটিসের ক্লাসিক উপসর্গ, জরুরি অস্ত্রোপচারের গুরুত্ব এবং সম্ভাব্য জীবনঘাতী জটিলতা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 120
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "বৃহদন্ত্রের সিকাম লিখলে ১" },
      kha: { mark: 2, criteria: "সংক্রমণ মারাত্মক হলে ফেটে যাওয়ার কথায় ১; ফলে মৃত্যুঝুঁকির কথায় ১" },
      ga: { mark: 3, criteria: "রোগ শনাক্তে ১; ব্যথার স্থান বদলের মিল দেখালে ১; ক্ষুধামন্দা ও বমির মিল দেখালে ১" },
      gha: { mark: 4, criteria: "অ্যাপেনডিক্সের সংক্রমণের ধাপ লিখলে ১; ফেটে যাওয়ার পরিণতিতে ১; প্রতিবেশীর পরামর্শের ঝুঁকি বিচারে ১; পরিবারের সিদ্ধান্ত সঠিক, এই মূল্যায়নে ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_5_cq_18",
    topicId: "top_ssc_biology_ch5_6",
    type: "CQ_CREATIVE",
    stem: "জীববিজ্ঞান শিক্ষক ক্লাসে প্রজেক্টরে ক্ষুদ্রান্ত্রের অভ্যন্তরীণ স্তরের একটি বিশেষ চিত্র দেখালেন। সেখানে দেখা গেল আঙুলের মতো অসংখ্য সূক্ষ্ম প্রবর্ধক রয়েছে। শিক্ষক বললেন, “এই অংশটি আমাদের পরিপাককৃত পুষ্টি উপাদান শোষণের মূল কেন্দ্র। এর কেন্দ্রে একটি বিশেষ লসিকা নালি থাকে এবং তাকে ঘিরে থাকে রক্তজালিকা। শর্করা ও প্রোটিনের উপাদান রক্তে গেলেও লিপিড বা চর্বির উপাদান যায় এই লসিকা নালির মাধ্যমে।”",
    options: null,
    explanation: {
      directAnswer: "অংশটি ভিলাই; মাঝখানে ল্যাকটিয়াল ও চারপাশে কৈশিক জালিকা। গ্লুকোজ ও অ্যামাইনো এসিড পানিতে দ্রবণীয় বলে রক্তে গিয়ে আগে যকৃতে পৌঁছায়, স্নেহ যায় লসিকা পথে।",
      coreConcept: "ভিলাইর গঠন, পুষ্টি উপাদান শোষণের দ্বি-মুখী পথ (রক্তজালক বনাম ল্যাকটিয়াল) এবং আত্তীকরণ।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "পঞ্চম অধ্যায়: খাদ্য, পুষ্টি এবং পরিপাক · ৫.৬",
        pageNumber: 117
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ভিলাসের মাঝখানের লসিকা নালি, এ কথায় ১" },
      kha: { mark: 2, criteria: "শোষিত খাদ্য প্রোটোপ্লাজমে পরিণত হওয়ার কথায় ১; গঠনমূলক প্রক্রিয়া বা ক্ষয়পূরণ-বৃদ্ধির কথায় ১" },
      ga: { mark: 3, criteria: "আঙুলের মতো প্রক্ষেপণ ও অবস্থানে ১; কৈশিক জালিকা ও ল্যাকটিয়ালের বিন্যাসে ১; গঠনের সাথে শোষণের সম্পর্কে ১" },
      gha: { mark: 4, criteria: "শর্করা ও আমিষের পথ লিখলে ১; স্নেহের পথ লিখলে ১; পথ ভিন্ন হওয়ার কারণে ১; গুরুত্বসহ সিদ্ধান্তে ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  }
];
