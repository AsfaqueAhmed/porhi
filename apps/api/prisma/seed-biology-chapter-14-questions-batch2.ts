import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter14QuestionsBatch2: QuestionData[] = [
  // =========================================================================
  // Topic 14.1: জীবপ্রযুক্তির ধারণা ও ইতিহাস (top_ssc_biology_ch14_1)
  // =========================================================================
  {
    id: "q_bio_14_31",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "গ্রেগর জোহান মেন্ডেল কত সালে মটরশুঁটি উদ্ভিদে সংকরায়ণের মাধ্যমে বংশগতির মৌলিক সূত্র আবিষ্কার করেন?",
    options: [
      { id: "opt_bio_14_31_a", text: "১৮৬৩ সালে", isCorrect: true },
      { id: "opt_bio_14_31_b", text: "১৯১৯ সালে", isCorrect: false },
      { id: "opt_bio_14_31_c", text: "১৯৫৩ সালে", isCorrect: false },
      { id: "opt_bio_14_31_d", text: "১৯৬৯ সালে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১৮৬৩ সালে।",
      coreConcept: "১৮৬৩ সালে গ্রেগর জোহান মেন্ডেল বংশগতির মৌলিক সূত্রগুলো আবিষ্কারের পর থেকে জীবপ্রযুক্তি নতুনরূপে যাত্রা শুরু করে।",
      distractorAnalysis: {
        opt_bio_14_31_b: "১৯১৯ সালে কার্ল এরেকি বায়োটেকনোলজি শব্দটি প্রবর্তন করেন।",
        opt_bio_14_31_c: "১৯৫৩ সালে ওয়াটসন ও ক্রিক DNA মডেল দেন।",
        opt_bio_14_31_d: "১৯৬৯ সালে লোয়ি ও সিকেভিজ কোষের আধুনিক সংজ্ঞা দেন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 307
      },
      proTipShortcut: "মেন্ডেলের সূত্র আবিষ্কার = ১৮৬৩ সাল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_32",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "পাটের জীবনরহস্য (জিনোমের ক্ষার অনুক্রম) উন্মোচনের কাজটি কোন প্রকল্পের?",
    options: [
      { id: "opt_bio_14_32_a", text: "জুট জিনোম প্রকল্প", isCorrect: true },
      { id: "opt_bio_14_32_b", text: "হিউম্যান জিনোম প্রকল্প", isCorrect: false },
      { id: "opt_bio_14_32_c", text: "গোল্ডেন রাইস প্রকল্প", isCorrect: false },
      { id: "opt_bio_14_32_d", text: "বিটি বেগুন প্রকল্প", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জুট জিনোম প্রকল্প।",
      coreConcept: "বাংলাদেশের জুট জিনোম প্রকল্পে বিজ্ঞানীরা পাটের জীবনরহস্য উন্মোচন করেন, যা দেশের জীবপ্রযুক্তির বড় সাফল্য।",
      distractorAnalysis: {
        opt_bio_14_32_b: "এই প্রকল্পে মানুষের জিনোম পড়া হয়েছিল।",
        opt_bio_14_32_c: "এতে ধানে বিটা-ক্যারোটিন যুক্ত করা হয়; পাটের কাজ নয়।",
        opt_bio_14_32_d: "এতে বেগুনে Bt জিন দেওয়া হয়েছে; জিনোম পড়া হয়নি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · অধ্যায় সূচক",
        pageNumber: 305
      },
      proTipShortcut: "জুট = পাট; জিনোম = সম্পূর্ণ DNA তথ্য।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_33",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "Biotechnology শব্দের প্রবর্তক কার্ল এরেকি কোন দেশের প্রকৌশলী ছিলেন?",
    options: [
      { id: "opt_bio_14_33_a", text: "জার্মানি", isCorrect: false },
      { id: "opt_bio_14_33_b", text: "হাঙ্গেরি", isCorrect: true },
      { id: "opt_bio_14_33_c", text: "ফ্রান্স", isCorrect: false },
      { id: "opt_bio_14_33_d", text: "ইংল্যান্ড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হাঙ্গেরি।",
      coreConcept: "কার্ল এরেকি (Karl Ereky) ছিলেন একজন হাঙ্গেরীয় প্রকৌশলী যিনি ১৯১৯ সালে Biotechnology শব্দটি চালু করেন।",
      distractorAnalysis: {
        opt_bio_14_33_a: "কোষতত্ত্বের বিজ্ঞানী শ্লাইডেন ও শোয়ান ছিলেন জার্মানির।",
        opt_bio_14_33_c: "ফ্রান্সের বিজ্ঞানী ছিলেন জর্জ মোরেল ও লুই পাস্তুর।",
        opt_bio_14_33_d: "রবার্ট হুক ও ফ্রান্সিস ক্রিক ছিলেন ইংল্যান্ডের।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 307
      },
      proTipShortcut: "এরেকি → হাঙ্গেরি → ১৯১৯।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_34",
    topicId: "top_ssc_biology_ch14_1",
    type: "MCQ",
    stem: "নিচের কোনটি প্রাচীনকাল থেকে প্রচলিত জীবপ্রযুক্তির উদাহরণ?",
    options: [
      { id: "opt_bio_14_34_a", text: "গাঁজন ও চোলাইকরণ", isCorrect: true },
      { id: "opt_bio_14_34_b", text: "রিকম্বিনেন্ট DNA তৈরি", isCorrect: false },
      { id: "opt_bio_14_34_c", text: "প্লাজমিডে জিন ক্লোনিং", isCorrect: false },
      { id: "opt_bio_14_34_d", text: "ন্যানোটেকনোলজির ব্যবহার", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গাঁজন ও চোলাইকরণ।",
      coreConcept: "প্রায় ৮,০০০ বছর আগে মানুষ গাঁজন ও চোলাইকরণ রপ্ত করে। অণুজীবকে কাজে লাগানো হয় বলে এগুলোও জীবপ্রযুক্তি।",
      distractorAnalysis: {
        opt_bio_14_34_b: "এটি আধুনিক জীবপ্রযুক্তি; DNA-এর গঠন জানার পরে সম্ভব হয়েছে।",
        opt_bio_14_34_c: "জিন ক্লোনিং জিন প্রকৌশলের অংশ, প্রাচীন প্রযুক্তি নয়।",
        opt_bio_14_34_d: "ন্যানোটেকনোলজি সাম্প্রতিক কালের প্রযুক্তি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.১",
        pageNumber: 307
      },
      proTipShortcut: "পুরোনো জীবপ্রযুক্তি: গাঁজন; আধুনিক: টিস্যু কালচার, জিন প্রকৌশল।"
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
    id: "q_bio_14_35",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "টিস্যু কালচারের পুষ্টি মাধ্যমকে প্রায়-কঠিন (Semi-solid) রূপ দিতে নিচের কোন উপাদানটি মিশিয়ে জমাট বাঁধানো হয়?",
    options: [
      { id: "opt_bio_14_35_a", text: "অ্যাগার", isCorrect: true },
      { id: "opt_bio_14_35_b", text: "সুক্রোজ", isCorrect: false },
      { id: "opt_bio_14_35_c", text: "সেলুলোজ", isCorrect: false },
      { id: "opt_bio_14_35_d", text: "ভিটামিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যাগার।",
      coreConcept: "অ্যাগার মিশিয়ে কালচার মাধ্যমকে অর্ধকঠিন (Semi-solid) করা হয়, যাতে এক্সপ্ল্যান্ট স্থির থেকে পুষ্টি নিতে পারে।",
      distractorAnalysis: {
        opt_bio_14_35_b: "সুক্রোজ শক্তির উৎস হিসেবে মাধ্যমে থাকে; মাধ্যম জমায় না।",
        opt_bio_14_35_c: "সেলুলোজ উদ্ভিদ কোষপ্রাচীর গঠন করে।",
        opt_bio_14_35_d: "ভিটামিন কোষের বৃদ্ধিতে লাগে; মাধ্যম জমায় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 308
      },
      proTipShortcut: "জমাট বাঁধার উপাদান = অ্যাগার (Agar)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_36",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "টিস্যু কালচারের নিয়ন্ত্রিত কক্ষে উদ্ভিদের স্বাভাবিক বৃদ্ধির জন্য কাম্য তাপমাত্রা সাধারণত কত রাখা হয়?",
    options: [
      { id: "opt_bio_14_36_a", text: "১৫ ± ১° সেলসিয়াস", isCorrect: false },
      { id: "opt_bio_14_36_b", text: "২৫ ± ২° সেলসিয়াস", isCorrect: true },
      { id: "opt_bio_14_36_c", text: "৩৭ ± ১° সেলসিয়াস", isCorrect: false },
      { id: "opt_bio_14_36_d", text: "৫০ ± ২° সেলসিয়াস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২৫ ± ২° সেলসিয়াস।",
      coreConcept: "টিস্যু কালচারের বৃদ্ধি কক্ষে আলো ও ২৫±২° সেলসিয়াস তাপমাত্রা বজায় রাখা হয় যা উদ্ভিদ কোষের বিভাজনের জন্য সর্বোত্তম।",
      distractorAnalysis: {
        opt_bio_14_36_a: "১৫° সে. অতিরিক্ত শীতল, উদ্ভিদের বৃদ্ধি শ্লথ হয়ে যায়।",
        opt_bio_14_36_c: "৩৭° সে. মানবদেহের তাপমাত্রা ও ব্যাকটেরিয়ার বৃদ্ধির জন্য কাম্য, উদ্ভিদের জন্য ক্ষতিকর।",
        opt_bio_14_36_d: "৫০° সে. তাপমাত্রায় উদ্ভিদ কোষ প্রোটিন জমাট বেঁধে মারা যায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 308
      },
      proTipShortcut: "টিস্যু কালচার বৃদ্ধি কক্ষের কাম্য তাপমাত্রা = ২৫ ± ২°C।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_37",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "টিস্যু কালচারের চারাকে সরাসরি মাঠে না লাগিয়ে ছোট পাত্রের মাটিতে রেখে বাইরের পরিবেশে অভ্যস্ত করানোকে কী বলে?",
    options: [
      { id: "opt_bio_14_37_a", text: "জীবাণুমুক্তকরণ (Sterilization)", isCorrect: false },
      { id: "opt_bio_14_37_b", text: "খাপ খাওয়ানো (Acclimatization)", isCorrect: true },
      { id: "opt_bio_14_37_c", text: "রূপান্তর (Transformation)", isCorrect: false },
      { id: "opt_bio_14_37_d", text: "গাঁজন (Fermentation)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: খাপ খাওয়ানো (Acclimatization)।",
      coreConcept: "নিয়ন্ত্রিত ল্যাবের কোমল চারাকে প্রাকৃতিক আলো ও মাটির পরিবেশের সাথে খাপ খাইয়ে সহনশীল করার প্রক্রিয়াকে অ্যাক্লাইমেটাইজেশন বা হার্ডেনিং বলে।",
      distractorAnalysis: {
        opt_bio_14_37_a: "অটোক্লেভে তাপ ও চাপে মাধ্যম জীবাণুমুক্ত করা অন্য ধাপের কাজ।",
        opt_bio_14_37_c: "এতে গ্রাহক কোষে রিকম্বিনেন্ট DNA প্রবেশ করানো হয়; এটি জিন প্রকৌশলের ধাপ।",
        opt_bio_14_37_d: "গাঁজনে অণুজীব শর্করা ভাঙে; চারা রোপণের সাথে সম্পর্ক নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 309
      },
      proTipShortcut: "টেস্টটিউব → ছোট পাত্র → মাঠ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_38",
    topicId: "top_ssc_biology_ch14_2",
    type: "MCQ",
    stem: "ক্যালাস থেকে পাওয়া বিটপে মূল গজানোর জন্য মাধ্যমে কোন ফাইটোহরমোনের ভূমিকা প্রধান?",
    options: [
      { id: "opt_bio_14_38_a", text: "অক্সিন", isCorrect: true },
      { id: "opt_bio_14_38_b", text: "ইথিলিন", isCorrect: false },
      { id: "opt_bio_14_38_c", text: "অ্যাবসিসিক এসিড", isCorrect: false },
      { id: "opt_bio_14_38_d", text: "ফ্লোরিজেন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অক্সিন।",
      coreConcept: "অক্সিন মূল গজাতে সাহায্য করে। তাই বিটপকে মূল উৎপাদক মাধ্যমে স্থানান্তরের সময় অক্সিনের মাত্রা ঠিক রাখা হয়। (হরমোনের কাজ দশম অধ্যায়ে পড়েছ।)",
      distractorAnalysis: {
        opt_bio_14_38_b: "ইথিলিন ফল পাকানোর গ্যাসীয় হরমোন।",
        opt_bio_14_38_c: "অ্যাবসিসিক এসিড বৃদ্ধি রোধক স্ট্রেস হরমোন।",
        opt_bio_14_38_d: "ফ্লোরিজেন ফুল ফোটাতে সাহায্য করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.১",
        pageNumber: 308
      },
      proTipShortcut: "অক্সিন → মূল।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.3: কৃষি ও অর্থনীতিতে টিস্যু কালচারের গুরুত্ব (top_ssc_biology_ch14_3)
  // =========================================================================
  {
    id: "q_bio_14_39",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "থাইল্যান্ড টিস্যু কালচারে বছরে প্রায় কত অণুচারা উৎপাদন করে, যার অধিকাংশই অর্কিড?",
    options: [
      { id: "opt_bio_14_39_a", text: "৪০ হাজার", isCorrect: false },
      { id: "opt_bio_14_39_b", text: "৮৮ কোটি", isCorrect: false },
      { id: "opt_bio_14_39_c", text: "৫০ মিলিয়ন", isCorrect: true },
      { id: "opt_bio_14_39_d", text: "৫ মিলিয়ন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৫০ মিলিয়ন।",
      coreConcept: "থাইল্যান্ড টিস্যু কালচার পদ্ধতির মাধ্যমে এক বছরে প্রায় ৫০ মিলিয়ন (৫ কোটি) অণুচারা উৎপন্ন করে যার অধিকাংশই অর্কিড।",
      distractorAnalysis: {
        opt_bio_14_39_a: "৪০ হাজার হলো সিম্বিডিয়ামের একটি মেরিস্টেম থেকে বছরে পাওয়া চারা।",
        opt_bio_14_39_b: "৮৮ কোটি হলো চন্দ্রমল্লিকার একটি অঙ্গজ টুকরা থেকে বছরে পাওয়া চারা।",
        opt_bio_14_39_d: "সংখ্যাটি দশ ভাগের এক ভাগ; ৫০ মিলিয়ন মানে ৫ কোটি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 310
      },
      proTipShortcut: "থাইল্যান্ড = অর্কিড = ৫০ মিলিয়ন (৫ কোটি)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 3 (Topic 14.2 / 14.3)
  {
    id: "q_bio_14_40",
    topicId: "top_ssc_biology_ch14_3",
    type: "CQ_CREATIVE",
    stem: "একটি কৃষি খামারে দেখা গেল, আলু চাষে প্রতিবছর লেট ব্লাইট রোগ ও মোজাইক ভাইরাসের আক্রমণে চাষিরা ক্ষতির মুখে পড়ছেন। খামারের কৃষিবিদ টিস্যু কালচার গবেষণাগারে আলুর শীর্ষ মেরিস্টেম পুষ্টি মাধ্যমে কালচার করে শত শত রোগমুক্ত মাইক্রোটিউবার উৎপাদন করলেন। এগুলো বীজ আলু হিসেবে রোপণ করে কৃষকেরা আগের চেয়ে তিন গুণ ফলন পেলেন।",
    options: null,
    explanation: {
      directAnswer: "গ) মেরিস্টেম সংগ্রহ → মাধ্যম তৈরি ও জীবাণুমুক্তকরণ → অণুচারা → কাচপাত্রে মাইক্রোটিউবার। ঘ) রোগমুক্ত বীজের উৎস হিসেবে মাইক্রোটিউবার প্রচলিত বীজ আলুর চেয়ে ভালো, তবে মাঠের রোগ দমনও দরকার।",
      coreConcept: "মেরিস্টেম কালচার থেকে পাওয়া মাইক্রোটিউবার রোগমুক্ত বীজ আলুর উৎস।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 311
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "টিস্যু কালচারে তৈরি ও ক্ষুদ্র আলুকন্দ—দুটিই থাকলে ১।" },
      kha: { mark: 2, criteria: "মেরিস্টেমে সাধারণত ভাইরাস না থাকার কথা ১, তার কারণ ১।" },
      ga: { mark: 3, criteria: "মেরিস্টেম নির্বাচন ও মাধ্যম তৈরি ১, জীবাণুমুক্তকরণের শর্ত ১, অণুচারা থেকে মাইক্রোটিউবার উৎপাদন ১।" },
      gha: { mark: 4, criteria: "প্রচলিত বীজের রোগ ছড়ানোর সমস্যা ১, মাইক্রোটিউবারের সুবিধা ১, সীমাবদ্ধতা ১, উদ্দীপকসহ সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Continuing Topic 14.3 MCQs
  {
    id: "q_bio_14_41",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "টিস্যু কালচারের মাধ্যমে চন্দ্রমল্লিকার একটিমাত্র অঙ্গজ টুকরা থেকে বছরে প্রায় কতটি চারা উৎপাদন সম্ভব?",
    options: [
      { id: "opt_bio_14_41_a", text: "৪০ হাজার", isCorrect: false },
      { id: "opt_bio_14_41_b", text: "৫০ মিলিয়ন", isCorrect: false },
      { id: "opt_bio_14_41_c", text: "৮৮ কোটি", isCorrect: true },
      { id: "opt_bio_14_41_d", text: "৮,০০০", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৮৮ কোটি।",
      coreConcept: "চন্দ্রমল্লিকার একটি অঙ্গজ টুকরা থেকে টিস্যু কালচারে বছরে প্রায় ৮৮ কোটি চারা পাওয়া যায়।",
      distractorAnalysis: {
        opt_bio_14_41_a: "৪০ হাজার হলো সিম্বিডিয়াম অর্কিডের চারা সংখ্যা।",
        opt_bio_14_41_b: "এটি থাইল্যান্ডের এক বছরের মোট অণুচারা উৎপাদন।",
        opt_bio_14_41_d: "এই সংখ্যা গাঁজনের ইতিহাসের (প্রায় ৮,০০০ বছর) সাথে মেলে, চারার সাথে নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 310
      },
      proTipShortcut: "চন্দ্রমল্লিকা = ৮৮ কোটি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_42",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "কোন দেশে তেল পাম (Oil Palm)-এর বংশবৃদ্ধি টিস্যু কালচার পদ্ধতিতে করা হয়?",
    options: [
      { id: "opt_bio_14_42_a", text: "মালয়েশিয়া", isCorrect: true },
      { id: "opt_bio_14_42_b", text: "থাইল্যান্ড", isCorrect: false },
      { id: "opt_bio_14_42_c", text: "ফ্রান্স", isCorrect: false },
      { id: "opt_bio_14_42_d", text: "হাঙ্গেরি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মালয়েশিয়া।",
      coreConcept: "মালয়েশিয়ায় তেল পামের বংশবৃদ্ধি টিস্যু কালচার পদ্ধতিতে করা হয়।",
      distractorAnalysis: {
        opt_bio_14_42_b: "থাইল্যান্ড অর্কিডের অণুচারা উৎপাদনের জন্য উল্লেখযোগ্য।",
        opt_bio_14_42_c: "ফ্রান্সের জর্জ মোরেল সিম্বিডিয়াম অর্কিড নিয়ে কাজ করেন।",
        opt_bio_14_42_d: "হাঙ্গেরির কার্ল এরেকি Biotechnology শব্দটি দেন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 310
      },
      proTipShortcut: "তেল পাম = মালয়েশিয়া; অর্কিড = থাইল্যান্ড।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.4: জিন প্রকৌশল ও GMO (top_ssc_biology_ch14_4)
  // =========================================================================
  {
    id: "q_bio_14_43",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "কাঙ্ক্ষিত জিনের অসংখ্য হুবহু প্রতিলিপি তৈরি করাকে কী বলে?",
    options: [
      { id: "opt_bio_14_43_a", text: "জিন ক্লোনিং", isCorrect: true },
      { id: "opt_bio_14_43_b", text: "মেরিস্টেম কালচার", isCorrect: false },
      { id: "opt_bio_14_43_c", text: "সাইটোকাইনেসিস", isCorrect: false },
      { id: "opt_bio_14_43_d", text: "প্লাজমোলাইসিস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জিন ক্লোনিং।",
      coreConcept: "রিকম্বিনেন্ট DNA অণু যখন পোষক কোষে বারবার প্রতিলিপিত হয়ে কোটি কোটি জিন কপি তৈরি করে তখন তাকে জিন ক্লোনিং বলে।",
      distractorAnalysis: {
        opt_bio_14_43_b: "মেরিস্টেম কালচার হলো শীর্ষমুকুল থেকে চারা উৎপাদন।",
        opt_bio_14_43_c: "সাইটোকাইনেসিস হলো সাইটোপ্লাজমের বিভাজন।",
        opt_bio_14_43_d: "প্লাজমোলাইসিস হলো কোষের পানিশূন্যতা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩",
        pageNumber: 311
      },
      proTipShortcut: "কাঙ্ক্ষিত জিনের অসংখ্য প্রতিলিপি = জিন ক্লোনিং।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_44",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "জিনের পরিবর্তন শুধু গবেষণাগারে নয়, প্রকৃতিতেও লক্ষ-কোটি বছর ধরে ঘটছে। প্রকৃতির এই প্রক্রিয়াকে কী বলে?",
    options: [
      { id: "opt_bio_14_44_a", text: "জৈব অভিব্যক্তি", isCorrect: true },
      { id: "opt_bio_14_44_b", text: "জিন প্রকৌশল", isCorrect: false },
      { id: "opt_bio_14_44_c", text: "টিস্যু কালচার", isCorrect: false },
      { id: "opt_bio_14_44_d", text: "জিন ক্লোনিং", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জৈব অভিব্যক্তি।",
      coreConcept: "প্রকৃতিতে লক্ষ-কোটি বছর ধরে জিনের পরিবর্তনের মধ্য দিয়ে জীবের যে পরিবর্তন চলছে, তাকে জৈব অভিব্যক্তি বলে।",
      distractorAnalysis: {
        opt_bio_14_44_b: "জিন প্রকৌশলে মানুষ অল্প সময়ে নির্দিষ্ট জিন বদলায়; এটি প্রাকৃতিক নয়।",
        opt_bio_14_44_c: "টিস্যু কালচারে জিন বদলায় না, হুবহু একই রকম চারা হয়।",
        opt_bio_14_44_d: "জিন ক্লোনিংয়ে একটি জিনের প্রতিলিপি বাড়ে, গবেষণাগারে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩",
        pageNumber: 312
      },
      proTipShortcut: "প্রকৃতিতে লক্ষ-কোটি বছরের জিনগত পরিবর্তন = জৈব অভিব্যক্তি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_45",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "জিন প্রকৌশলে জীবনিরাপত্তা (Biosafety) নীতিমালা মানার প্রধান উদ্দেশ্য কোনটি?",
    options: [
      { id: "opt_bio_14_45_a", text: "GMO থেকে পরিবেশ ও মানুষের ক্ষতি এড়ানো", isCorrect: true },
      { id: "opt_bio_14_45_b", text: "প্রচলিত কৃষিকাজ সম্পূর্ণ বন্ধ করে দেওয়া", isCorrect: false },
      { id: "opt_bio_14_45_c", text: "রেস্ট্রিকশন এনজাইমের ব্যবহার নিষিদ্ধ করা", isCorrect: false },
      { id: "opt_bio_14_45_d", text: "GMO-এর উৎপাদন খরচ কমিয়ে আনা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: GMO থেকে পরিবেশ ও মানুষের ক্ষতি এড়ানো।",
      coreConcept: "GMO ছাড়ার আগে তা মানুষ, অন্য জীব ও পরিবেশের ক্ষতি করে কি না যাচাই করতে জীবনিরাপত্তার নিয়ম মানা হয়।",
      distractorAnalysis: {
        opt_bio_14_45_b: "নীতিমালা ঝুঁকি যাচাই করে; প্রচলিত কৃষি বন্ধ করা এর লক্ষ্য নয়।",
        opt_bio_14_45_c: "এই এনজাইম জিন প্রকৌশলের প্রয়োজনীয় হাতিয়ার; নিষিদ্ধ নয়।",
        opt_bio_14_45_d: "খরচ নয়, নিরাপত্তাই জীবনিরাপত্তা নীতিমালার বিষয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 313
      },
      proTipShortcut: "Bio (জীব) + safety (নিরাপত্তা)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_46",
    topicId: "top_ssc_biology_ch14_4",
    type: "MCQ",
    stem: "জিনের যেকোনো পরিবর্তনের ফলে উৎপন্ন জীবকে সাধারণভাবে কী বলা হয়?",
    options: [
      { id: "opt_bio_14_46_a", text: "GMO", isCorrect: true },
      { id: "opt_bio_14_46_b", text: "ট্রান্সজেনিক জীব", isCorrect: false },
      { id: "opt_bio_14_46_c", text: "এক্সপ্ল্যান্ট", isCorrect: false },
      { id: "opt_bio_14_46_d", text: "ক্যালাস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: GMO।",
      coreConcept: "মিউটেশনসহ যেকোনো উপায়ে জিনের পরিবর্তন ঘটলে উৎপন্ন জীবকে GMO (Genetically Modified Organism) বলে।",
      distractorAnalysis: {
        opt_bio_14_46_b: "ট্রান্সজেনিক হতে হলে অন্য প্রজাতি বা প্রকরণের জিন থাকতে হয়; যেকোনো পরিবর্তন হলেই হয় না।",
        opt_bio_14_46_c: "এক্সপ্ল্যান্ট টিস্যু কালচারের টিস্যুর টুকরা।",
        opt_bio_14_46_d: "ক্যালাস হলো অবয়বহীন টিস্যুমণ্ড; এতে জিন বদলানো শর্ত নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩",
        pageNumber: 312
      },
      proTipShortcut: "যেকোনো জিনগত পরিবর্তন = GMO।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.5: রিকম্বিনেন্ট DNA তৈরির ধারাবাহিক ধাপ (top_ssc_biology_ch14_5)
  // =========================================================================
  {
    id: "q_bio_14_47",
    topicId: "top_ssc_biology_ch14_5",
    type: "MCQ",
    stem: "রেস্ট্রিকশন এনজাইম দিয়ে কাটার পর DNA-এর যে একসূত্রক প্রান্ত অন্য পরিপূরক প্রান্তের সাথে জোড়া লাগতে পারে, তাকে কী বলে?",
    options: [
      { id: "opt_bio_14_47_a", text: "গাঁথন প্রান্ত (Sticky end)", isCorrect: true },
      { id: "opt_bio_14_47_b", text: "সেন্ট্রোমিয়ার (Centromere)", isCorrect: false },
      { id: "opt_bio_14_47_c", text: "ক্যালাস (Callus)", isCorrect: false },
      { id: "opt_bio_14_47_d", text: "এক্সপ্ল্যান্ট (Explant)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গাঁথন প্রান্ত (Sticky end)।",
      coreConcept: "রেস্ট্রিকশন এনজাইম DNA-এর দুই সূত্রকে আঁকাবাঁকাভাবে কাটলে একসূত্রক গাঁথন প্রান্ত বেরিয়ে থাকে, যা পরিপূরক প্রান্তের সাথে জোড়া বাঁধে।",
      distractorAnalysis: {
        opt_bio_14_47_b: "সেন্ট্রোমিয়ার ক্রোমোজোমের দুই ক্রোমাটিডের সংযোগস্থল।",
        opt_bio_14_47_c: "ক্যালাস টিস্যু কালচারের অবয়বহীন টিস্যুমণ্ড।",
        opt_bio_14_47_d: "এক্সপ্ল্যান্ট কালচারের জন্য নেওয়া উদ্ভিদাংশ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১ (চিত্র ১৪.০২)",
        pageNumber: 314
      },
      proTipShortcut: "গাঁথন প্রান্ত = জিপারের দাঁত: মিললে তবেই লাগে।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_48",
    topicId: "top_ssc_biology_ch14_5",
    type: "MCQ",
    stem: "মানুষের অন্ত্রে বাস করা কোন ব্যাকটেরিয়া জিন প্রকৌশলে সবচেয়ে বেশি ব্যবহৃত হয়েছে?",
    options: [
      { id: "opt_bio_14_48_a", text: "Escherichia coli", isCorrect: true },
      { id: "opt_bio_14_48_b", text: "Bacillus thuringiensis", isCorrect: false },
      { id: "opt_bio_14_48_c", text: "Pseudomonas", isCorrect: false },
      { id: "opt_bio_14_48_d", text: "Rhizobium", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: Escherichia coli।",
      coreConcept: "E. coli সম্পর্কে বিজ্ঞানীরা বিস্তারিত জানেন এবং এটি দ্রুত বাড়ে, তাই জিন প্রকৌশলে এর ব্যবহার সবচেয়ে বেশি।",
      distractorAnalysis: {
        opt_bio_14_48_b: "Bacillus thuringiensis থেকে বিটি জিন নেওয়া হয়।",
        opt_bio_14_48_c: "Pseudomonas-এর বিশেষ জাত তেল ও হাইড্রোকার্বন নষ্ট করতে ব্যবহৃত হয়।",
        opt_bio_14_48_d: "Rhizobium থাকে শিমজাতীয় উদ্ভিদের মূলের গুটিতে, মানুষের অন্ত্রে নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 312
      },
      proTipShortcut: "প্লাজমিডের সার্বজনীন উৎস = E. coli।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_49",
    topicId: "top_ssc_biology_ch14_5",
    type: "MCQ",
    stem: "রিকম্বিনেন্ট DNA প্রযুক্তির ধাপগুলোর সঠিক ক্রম কোনটি?",
    options: [
      { id: "opt_bio_14_49_a", text: "পৃথকীকরণ → কর্তন → জোড়া লাগানো → ট্রান্সফরমেশন → ক্লোনিং", isCorrect: true },
      { id: "opt_bio_14_49_b", text: "কর্তন → পৃথকীকরণ → ট্রান্সফরমেশন → জোড়া লাগানো → ক্লোনিং", isCorrect: false },
      { id: "opt_bio_14_49_c", text: "পৃথকীকরণ → জোড়া লাগানো → কর্তন → ক্লোনিং → ট্রান্সফরমেশন", isCorrect: false },
      { id: "opt_bio_14_49_d", text: "ট্রান্সফরমেশন → পৃথকীকরণ → কর্তন → জোড়া লাগানো → ক্লোনিং", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পৃথকীকরণ → কর্তন → জোড়া লাগানো → ট্রান্সফরমেশন → ক্লোনিং।",
      coreConcept: "প্রথমে DNA ও প্লাজমিড বের করতে হবে, তারপর কাঁচি দিয়ে কাটতে হবে, আঠা দিয়ে জোড়া লাগিয়ে রিকম্বিনেন্ট DNA তৈরি করে ট্রান্সফরমেশন ও ক্লোনিং করতে হয়।",
      distractorAnalysis: {
        opt_bio_14_49_b: "DNA পৃথক না করে কাটা যায় না, আর জোড়া লাগানোর পরেই ট্রান্সফরমেশন হয়।",
        opt_bio_14_49_c: "আগে না কাটলে জোড়া লাগানোর মতো প্রান্ত তৈরি হয় না।",
        opt_bio_14_49_d: "রিকম্বিনেন্ট DNA তৈরির আগে গ্রাহক কোষে ঢোকানোর মতো কিছু থাকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১ (চিত্র ১৪.০২)",
        pageNumber: 313
      },
      proTipShortcut: "ক্রম: পৃথকীকরণ → কর্তন → জোড়ন → ট্রান্সফরমেশন → ক্লোনিং।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 4 (Topic 14.5)
  {
    id: "q_bio_14_50",
    topicId: "top_ssc_biology_ch14_5",
    type: "CQ_CREATIVE",
    stem: "গবেষণাগারে বিজ্ঞানীরা একটি বিশেষ ফসল তৈরির উদ্যোগ নিলেন।\nধাপ ১: Bacillus thuringiensis ব্যাকটেরিয়া থেকে পোকা প্রতিরোধের “Bt জিন” পৃথক করা হলো।\nধাপ ২: ব্যাকটেরিয়ার প্লাজমিড ও Bt জিনবাহী DNA—উভয়কেই “X” এনজাইম দিয়ে কাটা হলো।\nধাপ ৩: “Y” এনজাইমের সাহায্যে কাটা প্রান্ত জোড়া লাগিয়ে একটি রিকম্বিনেন্ট প্লাজমিড তৈরি হলো।\nধাপ ৪: জিনটি উদ্ভিদের কোষে প্রবেশ করিয়ে পোকা প্রতিরোধী ট্রান্সজেনিক ফসল পাওয়া গেল।",
    options: null,
    explanation: {
      directAnswer: "গ) X রেস্ট্রিকশন এনজাইম (কাটে), Y DNA লাইগেজ (জোড়ে); কাজ বিপরীত হলেও পরিপূরক। ঘ) জীবনিরাপত্তার শর্ত মানলে বিটি ফসল কীটনাশকনির্ভর চাষের চেয়ে পরিবেশ ও জনস্বাস্থ্যের জন্য বেশি নিরাপদ।",
      coreConcept: "রেস্ট্রিকশন এনজাইম কাটে আর DNA লাইগেজ জোড়া লাগায়; দুটির মিলিত কাজে রিকম্বিনেন্ট DNA তৈরি হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.১",
        pageNumber: 313
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "নিজে নিজে প্রতিলিপি তৈরির কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "একই ধরনের পরিপূরক প্রান্ত তৈরির কথা ১, লাইগেজে জোড়া লাগার সুবিধা ১।" },
      ga: { mark: 3, criteria: "X ও Y শনাক্তকরণ ১, প্রতিটির কাজ ১, দুটির স্পষ্ট তুলনা ১।" },
      gha: { mark: 4, criteria: "কীটনাশক কমার পরিবেশগত সুবিধা ১, কৃষক বা ভোক্তার স্বাস্থ্য ১, সীমাবদ্ধতা ১, মূল্যায়ন ১।" }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // =========================================================================
  // Topic 14.6: কৃষি, চিকিৎসা ও পরিবেশ সুরক্ষায় প্রয়োগ (top_ssc_biology_ch14_6)
  // =========================================================================
  {
    id: "q_bio_14_51",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "জিন প্রকৌশলের মাধ্যমে কোন উদ্ভিদের রিং স্পট ভাইরাস (PRSV) প্রতিরোধী জাত উদ্ভাবন করা হয়েছে?",
    options: [
      { id: "opt_bio_14_51_a", text: "পেঁপে", isCorrect: true },
      { id: "opt_bio_14_51_b", text: "আলু", isCorrect: false },
      { id: "opt_bio_14_51_c", text: "তুলা", isCorrect: false },
      { id: "opt_bio_14_51_d", text: "বেগুন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পেঁপে।",
      coreConcept: "PRSV মানে Papaya Ring Spot Virus। জিন প্রকৌশলে এই ভাইরাস প্রতিরোধী পেঁপে উদ্ভাবিত হয়েছে।",
      distractorAnalysis: {
        opt_bio_14_51_b: "আলুতে লেট ব্লাইট রোগ প্রতিরোধী জাত উদ্ভাবনের গবেষণা চলছে।",
        opt_bio_14_51_c: "তুলায় পোকা প্রতিরোধের বিটি জিন ও আগাছানাশক সহনশীলতা যুক্ত হয়েছে।",
        opt_bio_14_51_d: "বেগুনে পোকা প্রতিরোধের বিটি জিন দেওয়া হয়েছে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 316
      },
      proTipShortcut: "PRSV-এর P = Papaya = পেঁপে।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_52",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "হেপাটাইটিস বি-এর ওষুধ ইন্টারফেরন (Interferon) কোন অণুজীবের জিন বদলে বাণিজ্যিকভাবে উৎপাদন করা হয়?",
    options: [
      { id: "opt_bio_14_52_a", text: "ইস্ট", isCorrect: true },
      { id: "opt_bio_14_52_b", text: "Rhizobium", isCorrect: false },
      { id: "opt_bio_14_52_c", text: "Pseudomonas", isCorrect: false },
      { id: "opt_bio_14_52_d", text: "Penicillium", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ইস্ট।",
      coreConcept: "জিনগতভাবে পরিবর্তিত ইস্ট থেকে বাণিজ্যিকভাবে ইন্টারফেরন উৎপাদন করা হয়, যা হেপাটাইটিস বি-এর চিকিৎসায় ব্যবহৃত ওষুধ (টিকা নয়)।",
      distractorAnalysis: {
        opt_bio_14_52_b: "Rhizobium নাইট্রোজেন সংবন্ধন করে; ইন্টারফেরনের উৎস হিসেবে ব্যবহৃত হয় না।",
        opt_bio_14_52_c: "Pseudomonas-এর বিশেষ জাত তেল ও হাইড্রোকার্বন দূর করতে লাগে।",
        opt_bio_14_52_d: "Penicillium থেকে অ্যান্টিবায়োটিক পেনিসিলিন পাওয়া যায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 317
      },
      proTipShortcut: "ইন্টারফেরন উৎপাদনকারী অণুজীব = ইস্ট (Yeast)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_53",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "বামনত্ব (Dwarfism)-এর চিকিৎসায় রিকম্বিনেন্ট DNA প্রযুক্তিতে উৎপাদিত কোন হরমোন ব্যবহৃত হয়?",
    options: [
      { id: "opt_bio_14_53_a", text: "ইনসুলিন", isCorrect: false },
      { id: "opt_bio_14_53_b", text: "মানব বৃদ্ধি হরমোন", isCorrect: true },
      { id: "opt_bio_14_53_c", text: "ইন্টারফেরন", isCorrect: false },
      { id: "opt_bio_14_53_d", text: "অক্সিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মানব বৃদ্ধি হরমোন।",
      coreConcept: "জেনেটিক্যালি পরিবর্তিত E. coli ও ইস্ট থেকে হিউম্যান গ্রোথ হরমোন তৈরি করে শিশুদের বামনত্ব ও স্বাভাবিক বৃদ্ধির সমস্যা নিরাময় করা হয়।",
      distractorAnalysis: {
        opt_bio_14_53_a: "ইনসুলিন রক্তের গ্লুকোজ কমিয়ে ডায়াবেটিস নিয়ন্ত্রণ করে।",
        opt_bio_14_53_c: "ইন্টারফেরন হেপাটাইটিস বি-এর ওষুধ; এটি বৃদ্ধির হরমোন নয়।",
        opt_bio_14_53_d: "অক্সিন উদ্ভিদের হরমোন; মানুষের বৃদ্ধিতে কাজ করে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 317
      },
      proTipShortcut: "বামনত্ব (Dwarfism) নিরাময় = হিউম্যান গ্রোথ হরমোন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_54",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "ভাইরাসজনিত রোগ, ক্যান্সার ও এইডসের চিকিৎসায় ব্যবহৃত জিন প্রকৌশলে তৈরি কলোনি উদ্দীপক উপাদান কোনটি?",
    options: [
      { id: "opt_bio_14_54_a", text: "GM-CSF", isCorrect: true },
      { id: "opt_bio_14_54_b", text: "ইন্টারফেরন", isCorrect: false },
      { id: "opt_bio_14_54_c", text: "ইনসুলিন", isCorrect: false },
      { id: "opt_bio_14_54_d", text: "Protein C", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: GM-CSF।",
      coreConcept: "GM-CSF-এর পুরো নাম Granulocyte Macrophage Colony Stimulating Factor। এটি শ্বেত রক্তকণিকা তৈরিতে উদ্দীপনা দেয়।",
      distractorAnalysis: {
        opt_bio_14_54_b: "ইন্টারফেরনও ওষুধ, কিন্তু এটি কলোনি উদ্দীপক উপাদান নয়; হেপাটাইটিস বি-তে ব্যবহৃত হয়।",
        opt_bio_14_54_c: "ইনসুলিন রক্তের গ্লুকোজ নিয়ন্ত্রণ করে; ডায়াবেটিসে লাগে।",
        opt_bio_14_54_d: "Protein C-এর জিন গরুতে স্থানান্তরের গবেষণা চলছে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 317
      },
      proTipShortcut: "CSF = Colony Stimulating Factor = কলোনি উদ্দীপক।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 5 (Topic 14.6)
  {
    id: "q_bio_14_55",
    topicId: "top_ssc_biology_ch14_6",
    type: "CQ_CREATIVE",
    stem: "শিশুদের রাতকানা রোগ কমাতে বিজ্ঞানীরা জিন প্রকৌশলে অন্য জীবের জিন ধানে যুক্ত করলেন। এতে চালের রং সোনালি হলুদ হলো এবং চালে বিটা-ক্যারোটিন জমা হলো। অন্যদিকে ডায়াবেটিস রোগীদের জন্য দেশেই E. coli ব্যাকটেরিয়ার সাহায্যে বাণিজ্যিকভাবে ইনসুলিন উৎপাদনের কারখানা স্থাপন করা হলো।",
    options: null,
    explanation: {
      directAnswer: "গ) ইনসুলিন জিন প্লাজমিডে জুড়ে E. coli-তে প্রবেশ করিয়ে, ক্লোন করে ও বিশুদ্ধ করে ইনসুলিন পাওয়া যায়। ঘ) ধানটি অপুষ্টি ঠেকাতে ও ইনসুলিন রোগ নিয়ন্ত্রণে সাহায্য করে; দুটি একসাথে জনস্বাস্থ্যে গুরুত্বপূর্ণ।",
      coreConcept: "জিন প্রকৌশলে ফসলের পুষ্টিমান বাড়ানো ও জীবনরক্ষাকারী ওষুধ উৎপাদন—দুটিই সম্ভব।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 316
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "ভিটামিন এ উল্লেখ করলে ১।" },
      kha: { mark: 2, criteria: "সাধারণ চালে বিটা-ক্যারোটিন না থাকার কথা ১, জিন যুক্ত করে তা তৈরির কথা ১।" },
      ga: { mark: 3, criteria: "পৃথকীকরণ ও কর্তন ১, জোড়া লাগানো ও ট্রান্সফরমেশন ১, ক্লোনিং ও ইনসুলিন সংগ্রহ ১।" },
      gha: { mark: 4, criteria: "বিটা-ক্যারোটিন যুক্ত ধানের গুরুত্ব ১, দেশে ইনসুলিন উৎপাদনের গুরুত্ব ১, সীমাবদ্ধতা বা শর্ত ১, দুটির মিলিত মূল্যায়ন ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Creative Question 6 (Topic 14.4 / 14.6)
  {
    id: "q_bio_14_56",
    topicId: "top_ssc_biology_ch14_4",
    type: "CQ_CREATIVE",
    stem: "কৃষি মেলায় দুটি ফসলের প্লট প্রদর্শিত হলো:\nপ্লট P: বিকিরণ প্রয়োগে নিজস্ব জিনে মিউটেশন ঘটিয়ে উদ্ভাবিত একটি সরিষার জাত।\nপ্লট Q: ক্ষতিকর পোকা থেকে রক্ষা পেতে Bacillus thuringiensis ব্যাকটেরিয়ার জিন যুক্ত করা বিটি বেগুন।\nএকজন দর্শনার্থী দাবি করলেন, দুটি ফসলই ট্রান্সজেনিক। কিন্তু উপস্থিত জীবপ্রযুক্তিবিদ বললেন, “দুটিই GMO, তবে ট্রান্সজেনিক কেবল একটি।”",
    options: null,
    explanation: {
      directAnswer: "গ) P-তে নিজের জিনে মিউটেশন, তাই GMO; Q-তে ব্যাকটেরিয়ার জিন, তাই GMO ও ট্রান্সজেনিক দুটিই। ঘ) জীবনিরাপত্তার নিয়ম মেনে চাষ করলে বিটি বেগুনের উপকার ঝুঁকির চেয়ে বেশি।",
      coreConcept: "জিনের যেকোনো পরিবর্তনে GMO হয়; অন্য প্রজাতি বা প্রকরণের জিন এলে তবেই ট্রান্সজেনিক।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩",
        pageNumber: 312
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "Bacillus thuringiensis-এর জিনযুক্ত বেগুন—এ কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "নতুন জিন থেকে নতুন প্রোটিন তৈরির কথা ১, ক্ষতি যাচাই বা জীবনিরাপত্তার কথা ১।" },
      ga: { mark: 3, criteria: "GMO ও ট্রান্সজেনিকের শর্ত ১, P-এর বিশ্লেষণ ১, Q-এর বিশ্লেষণ ও মন্তব্যের যথার্থতা ১।" },
      gha: { mark: 4, criteria: "কৃষকের উপকার ১, ভোক্তা বা পরিবেশের উপকার ১, অন্তত দুটি ঝুঁকি ১, তুলনা করে সিদ্ধান্ত ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন ২০২৬",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // Remaining MCQs
  {
    id: "q_bio_14_57",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "গরুর দুধে আমিষের পরিমাণ বাড়াতে কোন জিন স্থানান্তরের গবেষণা চলছে?",
    options: [
      { id: "opt_bio_14_57_a", text: "Protein C জিন", isCorrect: true },
      { id: "opt_bio_14_57_b", text: "ইনসুলিন জিন", isCorrect: false },
      { id: "opt_bio_14_57_c", text: "Bt জিন", isCorrect: false },
      { id: "opt_bio_14_57_d", text: "CysM জিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: Protein C জিন।",
      coreConcept: "দুধে আমিষের পরিমাণ বাড়াতে গরুতে Protein C জিন স্থানান্তরের গবেষণা চলছে; বই অনুযায়ী কাজটি এখনো গবেষণার পর্যায়ে।",
      distractorAnalysis: {
        opt_bio_14_57_b: "ইনসুলিন জিন ডায়াবেটিসের জন্য ব্যাকটেরিয়ায় ঢোকানো হয়।",
        opt_bio_14_57_c: "Bt জিন ফসলের পোকা দমনের জিন।",
        opt_bio_14_57_d: "CysM জিন ভেড়ার পশম বৃদ্ধির জিন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 316
      },
      proTipShortcut: "দুধে আমিষ বৃদ্ধি = Protein C জিন।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_58",
    topicId: "top_ssc_biology_ch14_6",
    type: "MCQ",
    stem: "নিচের কোন ফসলে আগাছানাশক সহনশীল জিন স্থানান্তর করা হয়েছে?",
    options: [
      { id: "opt_bio_14_58_a", text: "ক্যানোলা", isCorrect: true },
      { id: "opt_bio_14_58_b", text: "পেঁপে", isCorrect: false },
      { id: "opt_bio_14_58_c", text: "বেগুন", isCorrect: false },
      { id: "opt_bio_14_58_d", text: "পাট", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্যানোলা।",
      coreConcept: "ভুট্টা, তুলা, টমেটো, সয়াবিন ও ক্যানোলায় আগাছানাশক সহনশীল জিন স্থানান্তর করা হয়েছে; ফলে আগাছানাশকে শুধু আগাছা মরে।",
      distractorAnalysis: {
        opt_bio_14_58_b: "পেঁপেতে রিং স্পট ভাইরাস প্রতিরোধী জাত উদ্ভাবিত হয়েছে।",
        opt_bio_14_58_c: "বেগুনে পোকা প্রতিরোধের বিটি জিন দেওয়া হয়েছে।",
        opt_bio_14_58_d: "পাটের জীবনরহস্য উন্মোচিত হয়েছে; আগাছানাশক সহনশীল পাটের কথা বইয়ে নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.৩.২",
        pageNumber: 316
      },
      proTipShortcut: "আগাছানাশক সহনশীল: ভুট্টা, তুলা, টমেটো, সয়াবিন, ক্যানোলা।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_59",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "কোন ফুলের কোষ সাসপেনশন কালচার থেকে বাণিজ্যিকভাবে সুগন্ধি আতর তৈরি হচ্ছে?",
    options: [
      { id: "opt_bio_14_59_a", text: "চন্দ্রমল্লিকা", isCorrect: false },
      { id: "opt_bio_14_59_b", text: "জুঁই", isCorrect: true },
      { id: "opt_bio_14_59_c", text: "গ্লাডিওলাস", isCorrect: false },
      { id: "opt_bio_14_59_d", text: "অর্কিড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জুঁই।",
      coreConcept: "টিস্যু কালচারের কোষ সাসপেনশন পদ্ধতিতে জুঁই (Jasminum) ফুলের কোষ আবাদ করে সুগন্ধি আতর বাণিজ্যিকভাবে তৈরি করা হচ্ছে।",
      distractorAnalysis: {
        opt_bio_14_59_a: "চন্দ্রমল্লিকার টিস্যু কালচার হয় চারা উৎপাদনের জন্য।",
        opt_bio_14_59_c: "গ্লাডিওলাসের চারা উৎপাদনে টিস্যু কালচার লাগে, আতরে নয়।",
        opt_bio_14_59_d: "অর্কিডের অণুচারা উৎপাদন করা হয়; আতরের উদাহরণ নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 310
      },
      proTipShortcut: "সাসপেনশন কালচার থেকে সুগন্ধি আতর = জুঁই (Jasminum)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_14_60",
    topicId: "top_ssc_biology_ch14_3",
    type: "MCQ",
    stem: "বাংলাদেশে কোন দুটি ঔষধি উদ্ভিদের চারা টিস্যু কালচারে উৎপাদন করা হচ্ছে?",
    options: [
      { id: "opt_bio_14_60_a", text: "অশ্বগন্ধা ও সর্পগন্ধা", isCorrect: true },
      { id: "opt_bio_14_60_b", text: "জোজোবা ও তেল পাম", isCorrect: false },
      { id: "opt_bio_14_60_c", text: "জারবেরা ও কার্নেশান", isCorrect: false },
      { id: "opt_bio_14_60_d", text: "সরিষা ও বাদাম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অশ্বগন্ধা ও সর্পগন্ধা।",
      coreConcept: "বাংলাদেশে টিস্যু কালচারে ঔষধি উদ্ভিদ অশ্বগন্ধা ও সর্পগন্ধার চারা উৎপাদনে সাফল্য এসেছে।",
      distractorAnalysis: {
        opt_bio_14_60_b: "এ দুটি তেলের উদ্ভিদ, ঔষধি নয়।",
        opt_bio_14_60_c: "এ দুটি ফুলের উদ্ভিদ।",
        opt_bio_14_60_d: "এ দুটি তেলবীজ ফসল।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্দশ অধ্যায়: জীবপ্রযুক্তি · ১৪.২.২",
        pageNumber: 311
      },
      proTipShortcut: "নামে “গন্ধা” = ঔষধি জোড়া: অশ্বগন্ধা, সর্পগন্ধা।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
