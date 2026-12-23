import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter10QuestionsBatch3: QuestionData[] = [
  // -------------------------------------------------------------
  // Topic 10.6: মানব অন্তঃক্ষরা গ্রন্থি ও হরমোনসমূহ (Part 2: MCQs 61-70)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_61",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "অগ্ন্যাশয়ের আইলেটস অফ ল্যাংগারহ্যানসের কোন কোষ থেকে রক্তে গ্লুকোজ হ্রাসকারী হরমোন 'ইনসুলিন' নিঃসৃত হয়?",
    options: [
      { id: "opt_bio_10_61_a", text: "আলফা কোষ", isCorrect: false },
      { id: "opt_bio_10_61_b", text: "বিটা কোষ", isCorrect: true },
      { id: "opt_bio_10_61_c", text: "ডেল্টা কোষ", isCorrect: false },
      { id: "opt_bio_10_61_d", text: "অ্যাসিনাস কোষ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বিটা কোষ।",
      coreConcept: "আইলেটস অফ ল্যাংগারহ্যানস থেকে ইনসুলিন ও গ্লুকাগন নিঃসৃত হয়ে রক্তের গ্লুকোজ নিয়ন্ত্রণ করে। এর মধ্যে বিটা কোষ ইনসুলিন তৈরি করে। (কোষের নাম বইয়ে নেই, অতিরিক্ত তথ্য।)",
      distractorAnalysis: {
        opt_bio_10_61_a: "আলফা কোষ থেকে নিঃসৃত হয় গ্লুকাগন, যা রক্তে গ্লুকোজ বৃদ্ধি করে।",
        opt_bio_10_61_c: "ডেল্টা কোষ সোমাটোস্ট্যাটিন নিঃসৃত করে।",
        opt_bio_10_61_d: "অ্যাসিনাস হলো অগ্ন্যাশয়ের বহিঃক্ষরা অংশ যা পরিপাক রস তৈরি করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      },
      proTipShortcut: "বিটা = ইনসুলিন (কমায়), আলফা = গ্লুকাগন (বাড়ায়)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_62",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "উপবাস বা অনাহারের সময় রক্তে গ্লুকোজের মাত্রা কমে গেলে যকৃতের গ্লাইকোজেন ভেঙে রক্তে গ্লুকোজ সরবরাহ বৃদ্ধি করে কোন হরমোন?",
    options: [
      { id: "opt_bio_10_62_a", text: "গ্লুকাগন", isCorrect: true },
      { id: "opt_bio_10_62_b", text: "ইনসুলিন", isCorrect: false },
      { id: "opt_bio_10_62_c", text: "অক্সিটোসিন", isCorrect: false },
      { id: "opt_bio_10_62_d", text: "ক্যালসিটোনিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গ্লুকাগন।",
      coreConcept: "গ্লুকাগন আইলেটস অফ ল্যাংগারহ্যানসের আলফা কোষ থেকে আসে এবং যকৃতের গ্লাইকোজেন ভেঙে গ্লুকোজ রক্তে ছাড়তে সাহায্য করে। ইনসুলিন এর উল্টো কাজ করে।",
      distractorAnalysis: {
        opt_bio_10_62_b: "ইনসুলিন রক্তে গ্লুকোজ কমায়, বাড়ায় না।",
        opt_bio_10_62_c: "অক্সিটোসিন প্রসবকালে জরায়ু সংকোচন ঘটায়।",
        opt_bio_10_62_d: "ক্যালসিটোনিন রক্তে ক্যালসিয়াম কমায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      },
      proTipShortcut: "গ্লুকোজ কমে গেলে গ্লুকাগন এসে বাড়ায়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_63",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "ভয়, রাগ বা বিপদের মুহূর্তে কঠিন মানসিক ও শারীরিক চাপ সামলাতে দেহকে দ্রুত প্রস্তুত করে কোন হরমোন?",
    options: [
      { id: "opt_bio_10_63_a", text: "অ্যাডরেনালিন", isCorrect: true },
      { id: "opt_bio_10_63_b", text: "থাইরক্সিন", isCorrect: false },
      { id: "opt_bio_10_63_c", text: "প্রজেস্টেরন", isCorrect: false },
      { id: "opt_bio_10_63_d", text: "ইনসুলিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যাডরেনালিন।",
      coreConcept: "অ্যাডরেনাল গ্রন্থি কঠিন মানসিক ও শারীরিক চাপ থেকে পরিত্রাণে সাহায্য করে। এর হরমোন অ্যাডরেনালিন হৃৎস্পন্দন ও রক্তে গ্লুকোজ বাড়িয়ে দেহকে জরুরি সাড়ার জন্য তৈরি করে।",
      distractorAnalysis: {
        opt_bio_10_63_b: "থাইরক্সিন দীর্ঘমেয়াদী মৌল বিপাক নিয়ন্ত্রণ করে।",
        opt_bio_10_63_c: "প্রজেস্টেরন গর্ভাবস্থা বজায় রাখে।",
        opt_bio_10_63_d: "ইনসুলিন খাবার হজমের পর গ্লুকোজ সঞ্চয় করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 221
      },
      proTipShortcut: "বিপদে লড়ো বা পালাও = অ্যাডরেনালিন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_64",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "পুরুষের শুক্রাশয় থেকে নিঃসৃত প্রধান যৌন হরমোন কোনটি যা দাড়ি-গোঁফ গজানো ও পেশিবহুল দেহ গঠনে ভূমিকা রাখে?",
    options: [
      { id: "opt_bio_10_64_a", text: "টেস্টোস্টেরন", isCorrect: true },
      { id: "opt_bio_10_64_b", text: "ইস্ট্রোজেন", isCorrect: false },
      { id: "opt_bio_10_64_c", text: "প্রজেস্টেরন", isCorrect: false },
      { id: "opt_bio_10_64_d", text: "প্রোল্যাকটিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: টেস্টোস্টেরন।",
      coreConcept: "টেস্টোস্টেরন হলো প্রধান পুরুষ অ্যান্ড্রোজেন যা শুক্রাণু তৈরি ও পুরুষের সেকেন্ডারি যৌন লক্ষণ বিকাশ ঘটায়।",
      distractorAnalysis: {
        opt_bio_10_64_b: "ইস্ট্রোজেন নারীর প্রধান যৌন হরমোন।",
        opt_bio_10_64_c: "প্রজেস্টেরন নারীর ডিম্বাশয় নিঃসৃত গর্ভধারণ হরমোন।",
        opt_bio_10_64_d: "প্রোল্যাকটিন স্তনগ্রন্থিতে দুগ্ধক্ষরণকারী পিটুইটারি হরমোন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      },
      proTipShortcut: "শুক্রাশয়ের হরমোন = টেস্টোস্টেরন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_65",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "নারীর ডিম্বাশয় থেকে নিঃসৃত কোন হরমোনটি জরায়ুর প্রাচীরকে ভ্রূণ রোপণের উপযোগী করে এবং গর্ভাবস্থাকে সুরক্ষা দেয়?",
    options: [
      { id: "opt_bio_10_65_a", text: "প্রজেস্টেরন", isCorrect: true },
      { id: "opt_bio_10_65_b", text: "টেস্টোস্টেরন", isCorrect: false },
      { id: "opt_bio_10_65_c", text: "অ্যাডরেনালিন", isCorrect: false },
      { id: "opt_bio_10_65_d", text: "থাইরক্সিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রজেস্টেরন।",
      coreConcept: "ডিম্বাশয় থেকে নিঃসৃত প্রজেস্টেরন জরায়ুর প্রাচীরকে ভ্রূণ ধারণের উপযোগী করে ও গর্ভাবস্থা রক্ষা করে। পাঠ্যবইয়ের এ অধ্যায়ে স্ত্রী হরমোন হিসেবে শুধু ইস্ট্রোজেনের কথা আছে; প্রজেস্টেরন আসে প্রজনন অধ্যায়ে।",
      distractorAnalysis: {
        opt_bio_10_65_b: "টেস্টোস্টেরন পুরুষ হরমোন।",
        opt_bio_10_65_c: "অ্যাডরেনালিন জরুরি অবস্থার হরমোন।",
        opt_bio_10_65_d: "থাইরক্সিন বিপাকীয় হরমোন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      },
      proTipShortcut: "গর্ভাবস্থা রক্ষা = প্রজেস্টেরন (Pregnancy hormone)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_66",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "সুস্থ মানুষের রক্তে স্বাভাবিক অবস্থায় খালি পেটে গ্লুকোজের পরিমাণ প্রতি লিটারে কত মিলিমোল থাকা বাঞ্ছনীয়?",
    options: [
      { id: "opt_bio_10_66_a", text: "৪.০ থেকে ৬.০ mmol/L", isCorrect: true },
      { id: "opt_bio_10_66_b", text: "৮.০ থেকে ১১.০ mmol/L", isCorrect: false },
      { id: "opt_bio_10_66_c", text: "১.০ থেকে ২.৫ mmol/L", isCorrect: false },
      { id: "opt_bio_10_66_d", text: "১৫.০ থেকে ২০.০ mmol/L", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৪.০ থেকে ৬.০ mmol/L।",
      coreConcept: "সুস্থ মানুষের খালি পেটে রক্তের গ্লুকোজ সাধারণত প্রায় ৪–৬ mmol/L থাকে। ৭.০ বা তার বেশি হলে ডায়াবেটিস সন্দেহ করা হয়। (সংখ্যাগুলো বইয়ের এ অধ্যায়ে নেই, অতিরিক্ত তথ্য।)",
      distractorAnalysis: {
        opt_bio_10_66_b: "খালি পেটে ৭.০-এর বেশি হলেই ডায়াবেটিস সন্দেহ করা হয়; ৮–১১ স্বাভাবিক নয়।",
        opt_bio_10_66_c: "এত কম গ্লুকোজে হাইপোগ্লাইসেমিয়া হয়; রোগী অজ্ঞান হতে পারে।",
        opt_bio_10_66_d: "১৫.০ থেকে ২০.০ অনিয়ন্ত্রিত জটিল ডায়াবেটিসের মাত্রা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      },
      proTipShortcut: "স্বাভাবিক রক্তে গ্লুকোজ = ৪ থেকে ৬ mmol/L।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_67",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "ইনসুলিনের প্রভাবে রক্তের অতিরিক্ত গ্লুকোজ যকৃৎ ও পেশিতে কোন রূপে সঞ্চিত হয়?",
    options: [
      { id: "opt_bio_10_67_a", text: "গ্লাইকোজেন", isCorrect: true },
      { id: "opt_bio_10_67_b", text: "স্টার্চ", isCorrect: false },
      { id: "opt_bio_10_67_c", text: "সেলুলোজ", isCorrect: false },
      { id: "opt_bio_10_67_d", text: "সুক্রোজ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গ্লাইকোজেন।",
      coreConcept: "ইনসুলিন গ্লাইকোজেনেসিস প্রক্রিয়ায় অতিরিক্ত গ্লুকোজকে প্রাণীদেহের সঞ্চিত শর্করা গ্লাইকোজেনে রূপান্তর করে।",
      distractorAnalysis: {
        opt_bio_10_67_b: "স্টার্চ উদ্ভিদের সঞ্চিত শর্করা, প্রাণীতে তৈরি হয় না।",
        opt_bio_10_67_c: "সেলুলোজ উদ্ভিদ কোষপ্রাচীর গঠন করে।",
        opt_bio_10_67_d: "সুক্রোজ উদ্ভিদের পরিবহন ডাইস্যাকারাইড।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      },
      proTipShortcut: "প্রাণীদেহের সঞ্চিত গ্লুকোজ = গ্লাইকোজেন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_68",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "অ্যাডরেনাল বা সুপ্রারেনাল গ্রন্থি মানবদেহের কোন প্রধান অঙ্গের উপরে টুপির মতো অবস্থান করে?",
    options: [
      { id: "opt_bio_10_68_a", text: "বৃক্ক", isCorrect: true },
      { id: "opt_bio_10_68_b", text: "যকৃৎ", isCorrect: false },
      { id: "opt_bio_10_68_c", text: "হৃৎপিণ্ড", isCorrect: false },
      { id: "opt_bio_10_68_d", text: "ফুসফুস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বৃক্ক।",
      coreConcept: "অ্যাডরেনাল গ্রন্থি প্রতিটি বৃক্কের ওপরে টুপির মতো বসানো থাকে, তাই একে সুপ্রারেনাল গ্রন্থিও বলে।",
      distractorAnalysis: {
        opt_bio_10_68_b: "যকৃৎ পেটের ডানপাশে থাকে, এর উপর সুপ্রারেনাল গ্রন্থি থাকে না।",
        opt_bio_10_68_c: "হৃৎপিণ্ডের ওপরের দিকে থাকে থাইমাস, অ্যাডরেনাল নয়।",
        opt_bio_10_68_d: "ফুসফুসের ওপর কোনো গ্রন্থি থাকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 221
      },
      proTipShortcut: "সুপ্রা = ওপরে, রেনাল = বৃক্কের।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_69",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "অগ্ন্যাশয়কে কেন একটি 'মিশ্র গ্রন্থি' (Mixed Gland) বলা হয়?",
    options: [
      { id: "opt_bio_10_69_a", text: "এতে নালিযুক্ত ও নালিবিহীন দুই অংশই আছে", isCorrect: true },
      { id: "opt_bio_10_69_b", text: "এটি অম্ল ও ক্ষার দুটি একসাথে মেশায় বলে", isCorrect: false },
      { id: "opt_bio_10_69_c", text: "এটি রক্ত ও লসিকা দুটোই তৈরি করে বলে", isCorrect: false },
      { id: "opt_bio_10_69_d", text: "এটি স্নায়ু ও পেশি দিয়ে সমানভাবে গঠিত", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এতে নালিযুক্ত ও নালিবিহীন দুই অংশই আছে।",
      coreConcept: "অগ্ন্যাশয়ের একটি অংশ নালির মাধ্যমে পরিপাক এনজাইম ক্ষরণ করে (বহিঃক্ষরা), আর আইলেটস অফ ল্যাংগারহ্যানস নালি ছাড়াই রক্তে ইনসুলিন ও গ্লুকাগন ছাড়ে (অন্তঃক্ষরা)।",
      distractorAnalysis: {
        opt_bio_10_69_b: "তরল মিশ্রণ দিয়ে মিশ্র গ্রন্থি সংজ্ঞায়িত হয় না।",
        opt_bio_10_69_c: "অগ্ন্যাশয় রক্ত বা লসিকা তৈরি করে না।",
        opt_bio_10_69_d: "অগ্ন্যাশয় গ্রন্থি টিস্যু দিয়ে তৈরি; মিশ্র বলা হয় ক্ষরণের ধরনের জন্য।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      },
      proTipShortcut: "এনজাইম + হরমোন = মিশ্র গ্রন্থি অগ্ন্যাশয়।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_70",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "পিটুইটারি গ্রন্থির পশ্চাৎ খণ্ড থেকে নিঃসৃত কোন হরমোন বৃক্কে পানির পুনঃশোষণ নিয়ন্ত্রণ করে মূত্রের ঘনত্ব বাড়ায়?",
    options: [
      { id: "opt_bio_10_70_a", text: "অ্যান্টি-ডাইইউরেটিক হরমোন (ADH)", isCorrect: true },
      { id: "opt_bio_10_70_b", text: "সোমাটোট্রপিক হরমোন (STH)", isCorrect: false },
      { id: "opt_bio_10_70_c", text: "থাইরয়েড উদ্দীপক হরমোন (TSH)", isCorrect: false },
      { id: "opt_bio_10_70_d", text: "গোনাডোট্রপিক হরমোন (GTH)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যান্টি-ডাইইউরেটিক হরমোন (ADH)।",
      coreConcept: "ADH বৃক্কে পানির পুনঃশোষণ বাড়ায়, ফলে মূত্র ঘন হয়। এর অভাবে প্রচুর পাতলা মূত্র হয় (ডায়াবেটিস ইনসিপিডাস)। (পাঠ্যবইয়ের এ অধ্যায়ে ADH-এর উল্লেখ নেই, অতিরিক্ত তথ্য।)",
      distractorAnalysis: {
        opt_bio_10_70_b: "সোমাটোট্রপিক হরমোন দেহের বৃদ্ধি ঘটায়।",
        opt_bio_10_70_c: "TSH থাইরয়েডকে নিয়ন্ত্রণ করে।",
        opt_bio_10_70_d: "গোনাডোট্রপিক হরমোন জনন অঙ্গের গ্রন্থিকে প্রভাবিত করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 221
      },
      proTipShortcut: "পানির পুনঃশোষণ ও অ্যান্টি-ডাইইউরেটিক = ADH।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.6: CQs (Questions 71, 72)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_71",
    topicId: "top_ssc_biology_ch10_6",
    type: "CQ_CREATIVE",
    stem: "অগ্ন্যাশয়ের একটি বিশেষ কোষগুচ্ছ থেকে দুটি বিপরীতধর্মী হরমোন নিঃসৃত হয়ে রক্তের গ্লুকোজ স্বাভাবিক সীমায় রাখে। কোনো কারণে এর একটি হরমোন তৈরির কোষ নষ্ট হয়ে গেলে রক্তে গ্লুকোজ স্থায়ীভাবে বেড়ে যায় এবং প্রস্রাবের সাথে বের হতে থাকে।",
    options: null,
    explanation: {
      directAnswer: "কোষগুচ্ছটি আইলেটস অফ ল্যাংগারহ্যানস; ইনসুলিন রক্তে গ্লুকোজ কমায় ও গ্লুকাগন বাড়ায়। ইনসুলিনের অভাবে দীর্ঘদিন গ্লুকোজ বেশি থাকলে চোখ, পা, বৃক্ক, স্নায়ু ও হৃৎপিণ্ড ক্ষতিগ্রস্ত হয়।",
      coreConcept: "ইনসুলিন ও গ্লুকাগন বিপরীতভাবে কাজ করে রক্তের গ্লুকোজ স্থিতিশীল রাখে; ইনসুলিনের অভাবে ডায়াবেটিস হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "৪–৬ mmol/L লিখলে ১।" },
      kha: { mark: 2, criteria: "বহিঃক্ষরা অংশের কাজ লিখলে ১; অন্তঃক্ষরা অংশের কাজ লিখলে ১।" },
      ga: { mark: 3, criteria: "ইনসুলিন ও গ্লুকাগন শনাক্ত করলে ১; ইনসুলিনের কাজ লিখলে ১; গ্লুকাগনের বিপরীত কাজ ও ভারসাম্য দেখালে ১।" },
      gha: { mark: 4, criteria: "অবস্থাটিকে ইনসুলিনের অভাবে ডায়াবেটিস বললে ১; অন্তত তিনটি অঙ্গ বা তন্ত্রের ক্ষতি কারণসহ লিখলে ২; ক্ষতির মূল কারণ বা নিয়ন্ত্রণের গুরুত্ব নিয়ে সিদ্ধান্তে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_72",
    topicId: "top_ssc_biology_ch10_6",
    type: "CQ_CREATIVE",
    stem: "রাস্তায় হঠাৎ একটি হিংস্র কুকুরের মুখোমুখি হয়ে রিয়াদ ভয় পেয়ে গেল। মুহূর্তে তার হৃৎস্পন্দন দ্রুত হলো, চোখের তারা বড় হলো এবং সে দৌড়ে নিরাপদ জায়গায় চলে গেল। বন্ধু সিয়াম বলল, “তোমার বৃক্কের ওপরের একটি গ্রন্থির হরমোন এই জরুরি অবস্থায় তোমাকে শক্তি জুগিয়েছে।”",
    options: null,
    explanation: {
      directAnswer: "হরমোনটি অ্যাডরেনাল গ্রন্থির অ্যাডরেনালিন, যা হৃৎস্পন্দন, শ্বাস ও রক্তের গ্লুকোজ বাড়িয়ে রিয়াদকে দৌড়ের জন্য প্রস্তুত করেছে। স্নায়ুতন্ত্র দ্রুত সংকেত ও সিদ্ধান্ত দেয় আর হরমোন সাড়াকে জোরালো ও দীর্ঘস্থায়ী করে; আত্মরক্ষা দুটির যৌথ ফল।",
      coreConcept: "অ্যাডরেনালিন জরুরি অবস্থায় Fight or Flight প্রতিক্রিয়া পরিচালনা করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 221
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "অ্যাডরেনালিন লিখলে ১।" },
      kha: { mark: 2, criteria: "প্রতিটি সঠিক পার্থক্যে ১, মোট ২।" },
      ga: { mark: 3, criteria: "অ্যাডরেনাল ও অ্যাডরেনালিন শনাক্ত করলে ১; অন্তত দুটি পরিবর্তন লিখলে ১; পরিবর্তনগুলো দৌড় ও সতর্কতার সাথে মেলালে ১।" },
      gha: { mark: 4, criteria: "স্নায়ুতন্ত্রের ভূমিকা উদ্দীপকের আলোকে লিখলে ১; হরমোনের ভূমিকা লিখলে ১; দুটির গতি, বাহক বা স্থায়িত্ব তুলনা করলে ১; যৌথ কাজের প্রয়োজন নিয়ে সিদ্ধান্তে ১।" }
    },
    difficulty: "HARD",
    boardSource: "ক্যাডেট কলেজ মডেল",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.7: স্নায়বিক ও হরমোনজনিত ব্যাধি (MCQs 73-86)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_73",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "মস্তিষ্কে কোন রাসায়নিক পদার্থ তৈরির কোষগুলো ধীরে ধীরে নষ্ট হলে পারকিনসন রোগ দেখা দেয়?",
    options: [
      { id: "opt_bio_10_73_a", text: "ডোপামিন", isCorrect: true },
      { id: "opt_bio_10_73_b", text: "অ্যাসিটাইলকোলিন", isCorrect: false },
      { id: "opt_bio_10_73_c", text: "ইনসুলিন", isCorrect: false },
      { id: "opt_bio_10_73_d", text: "থাইরক্সিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডোপামিন।",
      coreConcept: "ডোপামিন পেশির নড়াচড়ায় সাহায্য করে। ডোপামিন তৈরির কোষ নষ্ট হলে স্নায়ুকোষ পেশিতে সংবেদন পাঠাতে পারে না, ফলে পেশি কার্যকারিতা হারায়।",
      distractorAnalysis: {
        opt_bio_10_73_b: "অ্যাসিটাইলকোলিন সাধারণ সিন্যাপটিক উদ্দীপনা পরিবহন করে।",
        opt_bio_10_73_c: "ইনসুলিন রক্তের শর্করা কমায়।",
        opt_bio_10_73_d: "থাইরক্সিন বিপাক নিয়ন্ত্রণ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 226
      },
      proTipShortcut: "পারকিনসন = ডোপামিনের অভাব (Dopamine deficiency)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_74",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "পঞ্চাশোর্ধ্ব এক ব্যক্তির হাত কাঁপে, পেশিতে টান পড়ে, মুখ অনড় থাকে এবং হাঁটা শুরু করতে অসুবিধা হয়। কয়েক মাসে লক্ষণ ধীরে ধীরে বেড়েছে। রোগটি কী?",
    options: [
      { id: "opt_bio_10_74_a", text: "পারকিনসন রোগ", isCorrect: true },
      { id: "opt_bio_10_74_b", text: "এপিলেপসি", isCorrect: false },
      { id: "opt_bio_10_74_c", text: "ডায়াবেটিস", isCorrect: false },
      { id: "opt_bio_10_74_d", text: "প্যারালাইসিস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পারকিনসন রোগ।",
      coreConcept: "পারকিনসন রোগ ধীরে ধীরে প্রকট হয় এবং সাধারণত ৫০ বছরের পরে দেখা দেয়। হাত-পা কাঁপা, চোখের পাতার কাঁপুনি, গিলতে কষ্ট, কোষ্ঠকাঠিন্য ও চলাফেরায় সমস্যা এর লক্ষণ।",
      distractorAnalysis: {
        opt_bio_10_74_b: "এপিলেপসিতে হঠাৎ খিঁচুনি হয়; ধীরে ধীরে বাড়তে থাকা কাঁপুনি নয়।",
        opt_bio_10_74_c: "ডায়াবেটিসে ঘন ঘন প্রস্রাব, পিপাসা ও ওজন কমা দেখা যায়।",
        opt_bio_10_74_d: "প্যারালাইসিসে পেশি নাড়ানোর ক্ষমতাই থাকে না; কাঁপুনি এর মূল লক্ষণ নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 226
      },
      proTipShortcut: "ধীরে বাড়া কাঁপুনি = পারকিনসন; হঠাৎ খিঁচুনি = এপিলেপসি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_75",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "মস্তিষ্কের নিউরনগুলোতে আকস্মিক ও অস্বাভাবিক অতিরিক্ত মাত্রার বৈদ্যুতিক তরঙ্গের (Electrical discharge) সৃষ্টির কারণে কোন রোগটি হয়?",
    options: [
      { id: "opt_bio_10_75_a", text: "এপিলেপসি", isCorrect: true },
      { id: "opt_bio_10_75_b", text: "গলগণ্ড", isCorrect: false },
      { id: "opt_bio_10_75_c", text: "বামনত্ব", isCorrect: false },
      { id: "opt_bio_10_75_d", text: "ডায়াবেটিস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এপিলেপসি।",
      coreConcept: "এপিলেপসি বা মৃগীরোগে মস্তিষ্কের অস্বাভাবিক বৈদ্যুতিক সক্রিয়তায় শরীরে খিঁচুনি বা কাঁপুনি হয়, অনেক ক্ষেত্রে রোগী অজ্ঞান হয়ে পড়ে। এর মূল কারণ এখনও সম্পূর্ণ জানা যায়নি।",
      distractorAnalysis: {
        opt_bio_10_75_b: "গলগণ্ড আয়োডিনের অভাবে হয়।",
        opt_bio_10_75_c: "বামনত্ব পিটুইটারির হরমোন ঘাটতি।",
        opt_bio_10_75_d: "ডায়াবেটিস ইনসুলিনের সমস্যাজনিত রোগ, মস্তিষ্কের বৈদ্যুতিক গোলযোগ নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 225
      },
      proTipShortcut: "হঠাৎ খিঁচুনি ও অজ্ঞান = এপিলেপসি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_76",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "এপিলেপসি বা মৃগীরোগীর হঠাৎ খিঁচুনির আক্রমণ হলে তাৎক্ষণিকভাবে নিচের কোন কাজটি করা উচিত?",
    options: [
      { id: "opt_bio_10_76_a", text: "নিরাপদ স্থানে একপাশে কাত করে শোয়ানো", isCorrect: true },
      { id: "opt_bio_10_76_b", text: "দাঁতের ফাঁকে চামচ বা কাঠি ঢুকিয়ে দেওয়া", isCorrect: false },
      { id: "opt_bio_10_76_c", text: "জ্ঞান ফেরাতে নাকে জুতা বা চামড়া ধরা", isCorrect: false },
      { id: "opt_bio_10_76_d", text: "হাত-পা শক্ত করে চেপে ধরে কাঁপুনি থামানো", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: নিরাপদ স্থানে একপাশে কাত করে শোয়ানো।",
      coreConcept: "কাত করে শোয়ালে লালা বা ফেনা বাইরে বেরিয়ে যায়, শ্বাসনালিতে ঢোকে না। আশেপাশের আগুন, পানি ও ধারালো বস্তু সরাতে হবে। খিঁচুনি পাঁচ মিনিটের বেশি চললে দ্রুত হাসপাতালে নিতে হবে।",
      distractorAnalysis: {
        opt_bio_10_76_b: "মুখে কিছু ঢোকালে দাঁত বা শ্বাসনালি ক্ষতিগ্রস্ত হতে পারে।",
        opt_bio_10_76_c: "জুতা বা চামড়া শোঁকানোর কোনো বৈজ্ঞানিক ভিত্তি নেই; এতে শ্বাস নিতে বাধা ও দেরি হয়।",
        opt_bio_10_76_d: "জোর করে চেপে ধরলে হাড় ভেঙে যেতে পারে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 225
      },
      proTipShortcut: "কাত করো, পথ খোলা রাখো, মুখে কিছু দিও না।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_77",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "মস্তিষ্কের রক্তনালিতে রক্ত জমাট বেঁধে (থ্রম্বোসিস) রক্তপ্রবাহ সম্পূর্ণ অবরুদ্ধ হয়ে যে স্ট্রোক ঘটে, তাকে কী বলে?",
    options: [
      { id: "opt_bio_10_77_a", text: "ইস্কেমিক স্ট্রোক", isCorrect: true },
      { id: "opt_bio_10_77_b", text: "হেমোরেজিক স্ট্রোক", isCorrect: false },
      { id: "opt_bio_10_77_c", text: "হার্ট অ্যাটাক", isCorrect: false },
      { id: "opt_bio_10_77_d", text: "মায়োকার্ডাইটিস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ইস্কেমিক স্ট্রোক।",
      coreConcept: "স্ট্রোক দুইভাবে হয়: রক্তনালি ফেটে মস্তিষ্কে রক্তক্ষরণ, অথবা রক্তনালির ভেতরে রক্ত জমাট বেঁধে চলাচল বাধাগ্রস্ত হওয়া। দ্বিতীয়টির নাম ইস্কেমিক স্ট্রোক। রক্তক্ষরণজনিত স্ট্রোক বেশি মারাত্মক।",
      distractorAnalysis: {
        opt_bio_10_77_b: "হেমোরেজিক স্ট্রোকে রক্তনালি ফেটে মস্তিষ্কে রক্তক্ষরণ হয়, রক্ত জমাট বেঁধে পথ বন্ধ হয় না।",
        opt_bio_10_77_c: "হার্ট অ্যাটাক হৃৎপিণ্ডের করোনারি ধমনির অসুখ, মস্তিষ্কের নয়।",
        opt_bio_10_77_d: "মায়োকার্ডাইটিস হৃৎপেশির প্রদাহ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 224
      },
      proTipShortcut: "জমাট বাঁধা = ইস্কেমিক; রক্তক্ষরণ = হেমোরেজিক।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_78",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "আন্তর্জাতিকভাবে স্ট্রোকের জরুরি লক্ষণ সহজে মনে রাখার সংক্ষিপ্ত রূপ 'FAST'-এর 'S' দ্বারা কী বোঝায়?",
    options: [
      { id: "opt_bio_10_78_a", text: "কথা জড়িয়ে যাওয়া (Speech)", isCorrect: true },
      { id: "opt_bio_10_78_b", text: "ঘুমের ব্যাঘাত (Sleep)", isCorrect: false },
      { id: "opt_bio_10_78_c", text: "ত্বকে ফুসকুড়ি (Skin)", isCorrect: false },
      { id: "opt_bio_10_78_d", text: "পেটে ব্যথা (Stomach)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কথা জড়িয়ে যাওয়া (Speech)।",
      coreConcept: "FAST = Face (মুখ বেঁকে যাওয়া), Arm (হাত অবশ), Speech (কথা জড়ানো), Time (দ্রুত হাসপাতালে নেওয়া)। সূত্রটি বইয়ে নেই, তবে মুখ বেঁকে যাওয়া ও কথা জড়িয়ে যাওয়ার লক্ষণ বইয়ে আছে।",
      distractorAnalysis: {
        opt_bio_10_78_b: "ঘুমের ব্যাঘাত FAST-এর অংশ নয়; এটি স্ট্রোকের জরুরি লক্ষণও নয়।",
        opt_bio_10_78_c: "ত্বকের ফুসকুড়ি অ্যালার্জির লক্ষণ।",
        opt_bio_10_78_d: "পেটে ব্যথা সাধারণত পরিপাকতন্ত্রের সমস্যা নির্দেশ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 224
      },
      proTipShortcut: "F = Face, A = Arm, S = Speech, T = Time।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_79",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "টাইপ-১ ডায়াবেটিসের ক্ষেত্রে কোনটি সঠিক?",
    options: [
      { id: "opt_bio_10_79_a", text: "রোগীর দেহে একেবারেই ইনসুলিন তৈরি হয় না", isCorrect: true },
      { id: "opt_bio_10_79_b", text: "রোগীর দেহে অতিরিক্ত ইনসুলিন তৈরি হয়", isCorrect: false },
      { id: "opt_bio_10_79_c", text: "আক্রান্তের সংস্পর্শে এলে রোগটি ছড়ায়", isCorrect: false },
      { id: "opt_bio_10_79_d", text: "চিকিৎসায় রোগটি সম্পূর্ণ সেরে যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রোগীর দেহে একেবারেই ইনসুলিন তৈরি হয় না।",
      coreConcept: "টাইপ-১ রোগীর দেহে একেবারেই ইনসুলিন তৈরি হয় না, তাই নিয়মিত ইনজেকশনের মাধ্যমে ইনসুলিন নিতে হয়। টাইপ-২ রোগীর দেহে আংশিক ইনসুলিন তৈরি হয়।",
      distractorAnalysis: {
        opt_bio_10_79_b: "অতিরিক্ত ইনসুলিনে গ্লুকোজ কমে যেত; ডায়াবেটিসে গ্লুকোজ বাড়ে।",
        opt_bio_10_79_c: "ডায়াবেটিস সংক্রামক বা ছোঁয়াচে রোগ নয়।",
        opt_bio_10_79_d: "ডায়াবেটিস একেবারে সারানো যায় না, তবে নিয়ন্ত্রণে রাখা যায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 222
      },
      proTipShortcut: "টাইপ-১ = ইনসুলিন নেই; টাইপ-২ = আংশিক আছে।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_80",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "ডাক্তারদের মতে ডায়াবেটিস নিয়ন্ত্রণে যে তিনটি ‘D’ মেনে চলা অত্যাবশ্যক, সেগুলো কী?",
    options: [
      { id: "opt_bio_10_80_a", text: "Discipline, Diet ও Drug", isCorrect: true },
      { id: "opt_bio_10_80_b", text: "Doctor, Diet ও Drink", isCorrect: false },
      { id: "opt_bio_10_80_c", text: "Discipline, Dream ও Drug", isCorrect: false },
      { id: "opt_bio_10_80_d", text: "Diet, Donation ও Doctor", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: Discipline, Diet ও Drug।",
      coreConcept: "তিনটি D হলো Discipline (শৃঙ্খলা), Diet (খাদ্য নিয়ন্ত্রণ) ও Drug (ডাক্তারের পরামর্শে ওষুধ সেবন)।",
      distractorAnalysis: {
        opt_bio_10_80_b: "ডাক্তারের পরামর্শ জরুরি হলেও ‘Doctor’ ও ‘Drink’ তিন D-এর অংশ নয়; শৃঙ্খলা ও ওষুধ বাদ পড়েছে।",
        opt_bio_10_80_c: "এখানে সবচেয়ে গুরুত্বপূর্ণ ‘Diet’ বা খাদ্য নিয়ন্ত্রণ বাদ পড়েছে।",
        opt_bio_10_80_d: "এখানে শৃঙ্খলা (Discipline) ও ওষুধ (Drug) বাদ পড়েছে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 223
      },
      proTipShortcut: "৩D = শৃঙ্খলা + খাদ্য + ওষুধ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_81",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "কোন উপাদানের অভাবে গলগণ্ড বা গয়টার রোগ হয়, যা সমুদ্র থেকে দূরের এলাকায় বেশি দেখা যায়?",
    options: [
      { id: "opt_bio_10_81_a", text: "আয়োডিন", isCorrect: true },
      { id: "opt_bio_10_81_b", text: "সোডিয়াম", isCorrect: false },
      { id: "opt_bio_10_81_c", text: "ক্যালসিয়াম", isCorrect: false },
      { id: "opt_bio_10_81_d", text: "পটাশিয়াম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আয়োডিন।",
      coreConcept: "আয়োডিনের অভাবে থাইরয়েড হরমোন উৎপাদন ব্যাহত হয় এবং গ্রন্থিটি ফুলে গলগণ্ড হয়। সমুদ্র থেকে দূরের এলাকা, যেমন হিমালয়ের পাদদেশের নেপাল ও বাংলাদেশের উত্তরবঙ্গে এ রোগী বেশি।",
      distractorAnalysis: {
        opt_bio_10_81_b: "সোডিয়াম স্নায়ু সংকেত ও রক্তচাপ রক্ষা করে।",
        opt_bio_10_81_c: "ক্যালসিয়ামের অভাবে রিকেটস ও টিটেনি হয়।",
        opt_bio_10_81_d: "পটাশিয়াম কোষের ভেতরের প্রধান ক্যাটায়ন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 222
      },
      proTipShortcut: "আয়োডিনযুক্ত লবণ ও সামুদ্রিক মাছ = গলগণ্ড প্রতিরোধ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_82",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "ডায়াবেটিস রোগীর ক্ষতস্থান সহজে শুকাতে চায় না কেন?",
    options: [
      { id: "opt_bio_10_82_a", text: "রক্তে গ্লুকোজ বেশি থাকায় সংক্রমণ সহজে সারে না", isCorrect: true },
      { id: "opt_bio_10_82_b", text: "দেহের সব লোহিত রক্তকণিকা নষ্ট হয়ে যায়", isCorrect: false },
      { id: "opt_bio_10_82_c", text: "রক্ত জমাট বাঁধার সব উপাদান ফুরিয়ে যায়", isCorrect: false },
      { id: "opt_bio_10_82_d", text: "অগ্ন্যাশয় থেকে জীবাণু ক্ষতস্থানে চলে আসে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রক্তে গ্লুকোজ বেশি থাকায় সংক্রমণ সহজে সারে না।",
      coreConcept: "ক্ষত সহজে না শুকানো ডায়াবেটিসের একটি লক্ষণ। দীর্ঘদিন বেশি গ্লুকোজ থাকলে সূক্ষ্ম রক্তনালির সঞ্চালন ও শ্বেত রক্তকণিকার কার্যক্ষমতা কমে, জীবাণুও সহজে বাড়ে।",
      distractorAnalysis: {
        opt_bio_10_82_b: "ডায়াবেটিসে সব লোহিত কণিকা নষ্ট হয় না।",
        opt_bio_10_82_c: "ডায়াবেটিসে রক্ত জমাট বাঁধার উপাদান ফুরিয়ে যায় না।",
        opt_bio_10_82_d: "অগ্ন্যাশয় জীবাণুর উৎস নয়; সমস্যাটি ইনসুলিন ও গ্লুকোজের।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 223
      },
      proTipShortcut: "ডায়াবেটিসে পায়ের যত্ন নেওয়া তাই এত জরুরি।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_83",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "টাইপ-২ ডায়াবেটিস সম্পর্কে কোনটি সঠিক?",
    options: [
      { id: "opt_bio_10_83_a", text: "দেহে আংশিক ইনসুলিন তৈরি হয়", isCorrect: true },
      { id: "opt_bio_10_83_b", text: "দেহে একেবারেই ইনসুলিন তৈরি হয় না", isCorrect: false },
      { id: "opt_bio_10_83_c", text: "এ রোগ কেবল শিশুদের হয়", isCorrect: false },
      { id: "opt_bio_10_83_d", text: "এতে কখনো ইনসুলিন লাগে না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দেহে আংশিক ইনসুলিন তৈরি হয়।",
      coreConcept: "টাইপ-২ রোগীর দেহে আংশিকভাবে ইনসুলিন তৈরি হয়; ওষুধ অগ্ন্যাশয়ের কোষকে ইনসুলিন তৈরিতে সাহায্য করে। এ রোগে দেহকোষ ইনসুলিনে ঠিকমতো সাড়াও দেয় না (অতিরিক্ত তথ্য)।",
      distractorAnalysis: {
        opt_bio_10_83_b: "একেবারে ইনসুলিন তৈরি না হওয়া টাইপ-১-এর বৈশিষ্ট্য।",
        opt_bio_10_83_c: "ছোট-বড় সব বয়সেই ডায়াবেটিস হতে পারে।",
        opt_bio_10_83_d: "কোনো পর্যায়ে ইনসুলিনের স্থায়ী ঘাটতি হলে টাইপ-২ রোগীরও ইনসুলিন ছাড়া উপায় থাকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 222
      },
      proTipShortcut: "টাইপ-২ = আংশিক ইনসুলিন, প্রথমে ওষুধ, পরে ইনসুলিনও লাগতে পারে।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_84",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "স্ট্রোক কোন অঙ্গের রোগ এবং রোগীর জন্য প্রথম করণীয় কী?",
    options: [
      { id: "opt_bio_10_84_a", text: "মস্তিষ্কের; দ্রুত হাসপাতালে নেওয়া", isCorrect: true },
      { id: "opt_bio_10_84_b", text: "হৃৎপিণ্ডের; দ্রুত হাসপাতালে নেওয়া", isCorrect: false },
      { id: "opt_bio_10_84_c", text: "মস্তিষ্কের; কয়েক দিন বাড়িতে বিশ্রাম", isCorrect: false },
      { id: "opt_bio_10_84_d", text: "হৃৎপিণ্ডের; বুকে গরম সেঁক দেওয়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মস্তিষ্কের; দ্রুত হাসপাতালে নেওয়া।",
      coreConcept: "মস্তিষ্কে রক্ত সরবরাহে ব্যাঘাত ঘটলে স্ট্রোক হয়। যত তাড়াতাড়ি হাসপাতালে নেওয়া যায়, স্থায়ী ক্ষতি তত কম হওয়ার সম্ভাবনা।",
      distractorAnalysis: {
        opt_bio_10_84_b: "করণীয়টি ঠিক, কিন্তু স্ট্রোক হৃৎপিণ্ডে হয় না; এটি বহুল প্রচলিত ভুল ধারণা।",
        opt_bio_10_84_c: "বাড়িতে অপেক্ষা করলে মস্তিষ্কের ক্ষতি বাড়ে; অন্তত কয়েক দিন হাসপাতালে পর্যবেক্ষণ দরকার।",
        opt_bio_10_84_d: "স্ট্রোক হৃৎপিণ্ডের রোগ নয় এবং সেঁকে এর চিকিৎসা হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 224
      },
      proTipShortcut: "স্ট্রোক = মস্তিষ্ক, হার্ট অ্যাটাক = হৃৎপিণ্ড।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_85",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "পারকিনসন রোগীকে অনেকটা সুস্থ রাখতে কোনটি সহায়ক?",
    options: [
      { id: "opt_bio_10_85_a", text: "নিয়মিত ফিজিওথেরাপি ও সুশৃঙ্খল জীবন", isCorrect: true },
      { id: "opt_bio_10_85_b", text: "প্রতিদিন অ্যান্টিবায়োটিক সেবন করা", isCorrect: false },
      { id: "opt_bio_10_85_c", text: "নিয়মিত ইনসুলিন ইনজেকশন নেওয়া", isCorrect: false },
      { id: "opt_bio_10_85_d", text: "রোগীকে সবার থেকে আলাদা করে রাখা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: নিয়মিত ফিজিওথেরাপি ও সুশৃঙ্খল জীবন।",
      coreConcept: "ডাক্তারের পরামর্শে নিয়মিত ফিজিওথেরাপি, পরিমিত খাদ্য ও সুশৃঙ্খল জীবনযাপনে রোগী অনেকটা সুস্থ থাকে। ডোপামিন বাড়ানোর ওষুধও ব্যবহৃত হয় (অতিরিক্ত তথ্য)।",
      distractorAnalysis: {
        opt_bio_10_85_b: "অ্যান্টিবায়োটিক ব্যাকটেরিয়ার সংক্রমণে কাজ করে; পারকিনসন সংক্রমণজনিত রোগ নয়।",
        opt_bio_10_85_c: "ইনসুলিন লাগে ডায়াবেটিসে, পারকিনসনে নয়।",
        opt_bio_10_85_d: "পারকিনসন ছোঁয়াচে নয়; আলাদা রাখার প্রয়োজন নেই, বরং সহায়তা দরকার।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 226
      },
      proTipShortcut: "পুরোপুরি সারে না, তবে নিয়ন্ত্রণে রাখা যায়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_86",
    topicId: "top_ssc_biology_ch10_7",
    type: "MCQ",
    stem: "নিচের কোনটি ডায়াবেটিসের লক্ষণ নয়?",
    options: [
      { id: "opt_bio_10_86_a", text: "ঘন ঘন প্রস্রাব হওয়া", isCorrect: false },
      { id: "opt_bio_10_86_b", text: "অধিক পিপাসা লাগা", isCorrect: false },
      { id: "opt_bio_10_86_c", text: "দ্রুত উচ্চতা বেড়ে যাওয়া", isCorrect: true },
      { id: "opt_bio_10_86_d", text: "ওজন কমতে থাকা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দ্রুত উচ্চতা বেড়ে যাওয়া।",
      coreConcept: "দ্রুত উচ্চতা বাড়া পিটুইটারির বৃদ্ধি হরমোনের আধিক্যের ফল। ডায়াবেটিসের লক্ষণ হলো ঘন ঘন প্রস্রাব, পিপাসা, ক্ষুধা বৃদ্ধি, ওজন কমা, দুর্বলতা, চোখে কম দেখা ও ক্ষত না শুকানো।",
      distractorAnalysis: {
        opt_bio_10_86_a: "রক্তের বাড়তি গ্লুকোজ মূত্রের সাথে বের হয় বলে ঘন ঘন প্রস্রাব হয়।",
        opt_bio_10_86_b: "প্রস্রাবে প্রচুর পানি বেরিয়ে যায় বলে পিপাসা বাড়ে।",
        opt_bio_10_86_d: "কোষ গ্লুকোজ কাজে লাগাতে পারে না বলে পর্যাপ্ত খেয়েও ওজন কমে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 223
      },
      proTipShortcut: "ডায়াবেটিসে ঘন ঘন প্রস্রাব ও ওজন হ্রাস পায়, শরীর লম্বা হয় না!"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.7: CQs (Questions 87, 88, 89, 90)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_87",
    topicId: "top_ssc_biology_ch10_7",
    type: "CQ_CREATIVE",
    stem: "৫৫ বছর বয়সী শওকত সাহেব কয়েক মাস ধরে লক্ষ করছেন, তাঁর হাত কাঁপে এবং কোনো কিছু ধরে রাখতে কষ্ট হয়। চেয়ার থেকে উঠতে ও হাঁটা শুরু করতেও অসুবিধা হয়। অন্যদিকে তাঁর সমবয়সী প্রতিবেশী জহির সাহেব সকালে হঠাৎ দেখলেন, তাঁর মুখ একপাশে বেঁকে গেছে, কথা জড়িয়ে যাচ্ছে এবং ডান হাত ও পা অবশ হয়ে গেছে। তাঁর উচ্চ রক্তচাপ ছিল।",
    options: null,
    explanation: {
      directAnswer: "শওকত সাহেবের পারকিনসন রোগ হয়েছে, কারণ মস্তিষ্কে ডোপামিন তৈরির কোষ ধীরে ধীরে নষ্ট হচ্ছে। জহির সাহেবের স্ট্রোক হয়েছে; দ্রুত হাসপাতালে নিলে মস্তিষ্কের স্থায়ী ক্ষতি ও প্যারালাইসিস কমানোর সম্ভাবনা বাড়ে।",
      coreConcept: "পারকিনসন রোগে ডোপামিন তৈরির কোষ নষ্ট হয়; স্ট্রোকে মস্তিষ্কে রক্ত সরবরাহ ব্যাহত হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 226
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ডোপামিন লিখলে ১।" },
      kha: { mark: 2, criteria: "রক্তনালি ফাটা ও জমাট বাঁধার পার্থক্য লিখলে ১; কারণ, তীব্রতা বা ফলের তথ্য দিলে ১।" },
      ga: { mark: 3, criteria: "রোগটিকে যুক্তিসহ পারকিনসন বললে ১; ডোপামিনের ঘাটতির কারণ লিখলে ১; লক্ষণগুলো পেশি নিয়ন্ত্রণের সাথে মেলালে ১।" },
      gha: { mark: 4, criteria: "লক্ষণ মিলিয়ে স্ট্রোক শনাক্ত করলে ১; কোষ নষ্ট হওয়ার সাথে সময়ের সম্পর্ক দিলে ১; হাসপাতালে পরীক্ষা ও চিকিৎসার যুক্তি দিলে ১; দ্রুততার গুরুত্ব নিয়ে সিদ্ধান্তে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_88",
    topicId: "top_ssc_biology_ch10_7",
    type: "CQ_CREATIVE",
    stem: "স্কুলমাঠে খেলার সময় নবম শ্রেণির শিক্ষার্থী ফাহিম হঠাৎ অজ্ঞান হয়ে মাটিতে লুটিয়ে পড়ল। তার শরীরে খিঁচুনি শুরু হলো এবং মুখ দিয়ে ফেনা বের হতে থাকল। কয়েকজন সহপাঠী ভিড় করল, একজন তাকে জুতা শোঁকাতে গেল। বিজ্ঞান শিক্ষক সবাইকে সরিয়ে দিয়ে ফাহিমকে একপাশে কাত করে শুইয়ে দিলেন। কিছুক্ষণ পর খিঁচুনি থামলে সে ধীরে ধীরে চোখ মেলল।",
    options: null,
    explanation: {
      directAnswer: "ফাহিমের এপিলেপসি বা মৃগীরোগের খিঁচুনি হয়েছে। কাত করে শোয়ানোয় শ্বাসনালি খোলা থেকেছে, তাই শিক্ষকের কাজ সঠিক। জুতা শোঁকানো ভিত্তিহীন ও ক্ষতিকর; সচেতনতা ও প্রাথমিক চিকিৎসার প্রশিক্ষণে এ কুসংস্কার দূর করা যায়।",
      coreConcept: "এপিলেপসি মস্তিষ্কের রোগ; খিঁচুনির সময় রোগীকে নিরাপদে কাত করে শোয়ানো জরুরি।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 225
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "মস্তিষ্কের রোগ ও খিঁচুনি, দুটিই লিখলে ১।" },
      kha: { mark: 2, criteria: "মস্তিষ্কজনিত কারণ উল্লেখ করলে ১; সংস্পর্শে ছড়ায় না, এ যুক্তি দিলে ১।" },
      ga: { mark: 3, criteria: "এপিলেপসি শনাক্ত করলে ১; কাত করে শোয়ানোর কারণ (শ্বাসনালি পরিষ্কার রাখা) লিখলে ১; ভিড় সরানো বা জোর না করার যুক্তি দিলে ১।" },
      gha: { mark: 4, criteria: "ধারণাটির ভিত্তি নেই বললে ১; অন্তত দুটি ক্ষতি লিখলে ১; অন্তত দুটি সচেতনতামূলক পদক্ষেপ লিখলে ১; কোনটি কার্যকর তা নিয়ে সিদ্ধান্তে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_89",
    topicId: "top_ssc_biology_ch10_7",
    type: "CQ_CREATIVE",
    stem: "৫০ বছর বয়সী আসলাম সাহেব প্রচুর খাওয়ার পরও দিন দিন রোগা হয়ে যাচ্ছেন। রাতে ঘন ঘন প্রস্রাব হয়, পানি খেলেও পিপাসা মেটে না। পায়ের একটি ছোট কাটা এক মাসেও শুকায়নি। পরীক্ষায় তাঁর খালি পেটে রক্তের গ্লুকোজ পাওয়া গেল ১০.৮ mmol/L। ডাক্তার বললেন, “এ রোগ পুরোপুরি সারে না, তবে তিনটি ‘D’ মেনে চললে নিয়ন্ত্রণে রেখে স্বাভাবিক জীবনযাপন করতে পারবেন।”",
    options: null,
    explanation: {
      directAnswer: "আসলাম সাহেবের ডায়াবেটিস হয়েছে; ইনসুলিনের অভাবে রক্তে গ্লুকোজ বেড়ে তাঁর সব লক্ষণ দেখা দিয়েছে। Discipline, Diet ও Drug একসাথে মানলে রোগ নিয়ন্ত্রণে থাকে; কোনো একটি একা যথেষ্ট নয়।",
      coreConcept: "ইনসুলিনের ঘাটতিতে ডায়াবেটিস হয়; নিয়ন্ত্রণের তিন D হলো Discipline, Diet ও Drug।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 223
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "তিনটির নামই ঠিক লিখলে ১।" },
      kha: { mark: 2, criteria: "রক্ত সঞ্চালন কমার কারণ লিখলে ১; সংক্রমণ বা রোগ প্রতিরোধ কমার কারণ লিখলে ১।" },
      ga: { mark: 3, criteria: "গ্লুকোজের মান দেখিয়ে ডায়াবেটিস শনাক্ত করলে ১; ইনসুলিনের কাজ লিখলে ১; অন্তত দুটি লক্ষণের কারণ মেলালে ১।" },
      gha: { mark: 4, criteria: "তিনটি D-এর প্রয়োগ আসলাম সাহেবের ক্ষেত্রে লিখলে ২ (দুটি হলে ১); একটি বাদ পড়ার ফল লিখলে ১; নিয়ন্ত্রণ সম্ভব কিন্তু নিরাময় নয়, এ সিদ্ধান্ত যুক্তিসহ দিলে ১।" }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_90",
    topicId: "top_ssc_biology_ch10_7",
    type: "CQ_CREATIVE",
    stem: "দেশের একটি দূরবর্তী পাহাড়ি অঞ্চলে জরিপ চালিয়ে দেখা গেল, বহু মানুষের গলার সামনের গ্রন্থি অস্বাভাবিক ফুলে গেছে। অনেক শিশুর মানসিক বিকাশ বাধাগ্রস্ত এবং উচ্চতাও বয়সের তুলনায় কম। জনস্বাস্থ্য বিশেষজ্ঞরা বললেন, “এ অঞ্চলের মাটি, পানি ও খাবারে একটি প্রয়োজনীয় উপাদান খুব কম। এখানে সামুদ্রিক মাছও তেমন পৌঁছায় না।”",
    options: null,
    explanation: {
      directAnswer: "উপাদানটি আয়োডিন; এর অভাবে থাইরক্সিন কমলে পিটুইটারির TSH বেড়ে থাইরয়েড গ্রন্থি ফুলে যায়। আয়োডিনযুক্ত লবণ পুরো জনগোষ্ঠীর জন্য সবচেয়ে সহজ প্রতিরোধ, তবে সংরক্ষণ, তদারকি ও আক্রান্তদের চিকিৎসাও দরকার।",
      coreConcept: "আয়োডিনের অভাবে থাইরয়েড হরমোন কম তৈরি হয়, ফলে গলগণ্ড ও শিশুর বিকাশে বাধা দেখা দেয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৭",
        pageNumber: 222
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "আয়োডিন লিখলে ১।" },
      kha: { mark: 2, criteria: "কারণ বা মানসিক বিকাশে বাধা লিখলে ১; অন্তত একটি দৈহিক বৈশিষ্ট্য লিখলে ১।" },
      ga: { mark: 3, criteria: "আয়োডিনের অভাব ও থাইরয়েড শনাক্ত করলে ১; থাইরক্সিন কমার কথা লিখলে ১; TSH-এর উদ্দীপনায় গ্রন্থি বড় হওয়া ব্যাখ্যা করলে ১।" },
      gha: { mark: 4, criteria: "আয়োডিনের অভাব দূর করার যুক্তি দিলে ১; লবণ বেছে নেওয়ার অন্তত দুটি কারণ লিখলে ১; সীমাবদ্ধতা বা শর্ত লিখলে ১; প্রতিরোধ ও চিকিৎসা আলাদা করে সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "HARD",
    boardSource: "ক্যাডেট কলেজ মডেল",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
