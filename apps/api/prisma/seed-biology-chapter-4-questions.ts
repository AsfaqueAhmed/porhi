import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter4QuestionsBatch1: QuestionData[] = [
  // -------------------------------------------------------------------------
  // Topic 4.1: জীবনীশক্তি ও ATP-র ভূমিকা (q_bio_4_01 to 06)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_4_01",
    topicId: "top_ssc_biology_ch4_1",
    type: "MCQ",
    stem: "ATP-এর প্রান্তীয় ফসফেট বন্ধন আর্দ্রবিশ্লেষিত হলে প্রতি মোল থেকে কত কিলোক্যালরি শক্তি বিমুক্ত হয়?",
    options: [
      { id: "opt_bio_4_01_a", text: "৫.৩ kcal", isCorrect: false },
      { id: "opt_bio_4_01_b", text: "৭.৩ kcal", isCorrect: true },
      { id: "opt_bio_4_01_c", text: "৯.৩ kcal", isCorrect: false },
      { id: "opt_bio_4_01_d", text: "১২.৫ kcal", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৭.৩ kcal।",
      coreConcept: "ATP-এর প্রান্তীয় ফসফেটের উচ্চশক্তি সম্পন্ন বন্ধন ভেঙে ADP ও অজৈব ফসফেট তৈরি হলে ৭.৩ কিলোক্যালরি (৩০.৫৫ কিলোজুল) শক্তি বিমুক্ত হয়।",
      distractorAnalysis: {
        opt_bio_4_01_a: "পাঠ্যবইয়ের মান ৭.৩ kcal; ৫.৩ kcal তার চেয়ে কম।",
        opt_bio_4_01_c: "৯.৩ kcal ফ্যাট জারণের প্রতি গ্রামের শক্তির কাছাকাছি মান, ATP-র নয়।",
        opt_bio_4_01_d: "১২.৫ kcal বইয়ে দেওয়া ৭.৩ kcal-এর চেয়ে অনেক বেশি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.১",
        pageNumber: 66
      },
      proTipShortcut: "মনে রাখো: ATP-র শক্তি লাকি সেভেন পয়েন্ট থ্রি (7.3 kcal = 30.55 kJ)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_02",
    topicId: "top_ssc_biology_ch4_1",
    type: "MCQ",
    stem: "অ্যাডেনিন নামক নাইট্রোজেনঘটিত ক্ষারকের সাথে ৫-কার্বনবিশিষ্ট রাইবোজ সুগার যুক্ত হয়ে কোন যৌগটি গঠন করে?",
    options: [
      { id: "opt_bio_4_02_a", text: "অ্যাডিনোসিন", isCorrect: true },
      { id: "opt_bio_4_02_b", text: "অ্যাডিনাইলিক এসিড", isCorrect: false },
      { id: "opt_bio_4_02_c", text: "গুয়ানিন", isCorrect: false },
      { id: "opt_bio_4_02_d", text: "এটিপি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যাডিনোসিন।",
      coreConcept: "নাইট্রোজেনাস ক্ষারক অ্যাডেনিন এবং ৫-কার্বনবিশিষ্ট রাইবোজ সুগার যুক্ত হয়ে তৈরি হয় নিউক্লিওসাইড অ্যাডিনোসিন। এর সাথে ফসফেট যুক্ত হলে নিউক্লিওটাইড তৈরি হয়।",
      distractorAnalysis: {
        opt_bio_4_02_b: "অ্যাডিনোসিনের সাথে ফসফেট যুক্ত হলে অ্যাডিনাইলিক এসিড (AMP) গঠিত হয়।",
        opt_bio_4_02_c: "গুয়ানিন হলো একটি ভিন্ন নাইট্রোজেনঘটিত ক্ষারক।",
        opt_bio_4_02_d: "অ্যাডিনোসিনের সাথে ৩টি ফসফেট গ্রুপ যুক্ত হলে ATP গঠিত হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.১",
        pageNumber: 66
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_03",
    topicId: "top_ssc_biology_ch4_1",
    type: "MCQ",
    stem: "ADP-এর সাথে অজৈব ফসফেট ($P_i$) যুক্ত হয়ে ATP তৈরির জৈব রাসায়নিক প্রক্রিয়াকে কী বলে?",
    options: [
      { id: "opt_bio_4_03_a", text: "ডিফসফোরাইলেশন", isCorrect: false },
      { id: "opt_bio_4_03_b", text: "ফসফোরাইলেশন", isCorrect: true },
      { id: "opt_bio_4_03_c", text: "কার্বক্সিলেশন", isCorrect: false },
      { id: "opt_bio_4_03_d", text: "ডিকার্বক্সিলেশন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফসফোরাইলেশন।",
      coreConcept: "বহিঃস্থ শক্তি প্রয়োগ করে কোনো যৌগের সাথে ফসফেট যুক্ত করার প্রক্রিয়াকে ফসফোরাইলেশন বলে। বিপরীত প্রক্রিয়াটি ডিফসফোরাইলেশন।",
      distractorAnalysis: {
        opt_bio_4_03_a: "ডিফসফোরাইলেশন হলো ফসফেট অপসারিত হওয়া।",
        opt_bio_4_03_c: "কার্বক্সিলেশন হলো CO₂ যুক্ত হওয়া।",
        opt_bio_4_03_d: "ডিকার্বক্সিলেশন হলো CO₂ নির্গত হওয়া।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.১",
        pageNumber: 66
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_04",
    topicId: "top_ssc_biology_ch4_1",
    type: "MCQ",
    stem: "ATP-কে কেন কোষের জৈব মুদ্রা বা শক্তি মুদ্রা (Biological Coin / Energy Currency) বলা হয়?",
    options: [
      { id: "opt_bio_4_04_a", text: "এটি কোষে সব সময় অপরিবর্তিত থাকে", isCorrect: false },
      { id: "opt_bio_4_04_b", text: "এটি খাদ্য উপাদানের দ্রাবক হিসেবে কাজ করে", isCorrect: false },
      { id: "opt_bio_4_04_c", text: "এটি শক্তি জমা রাখে ও প্রয়োজনে সরবরাহ করে", isCorrect: true },
      { id: "opt_bio_4_04_d", text: "এটি কেবল কোষঝিল্লির গঠনে অংশ নেয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এটি শক্তি জমা রাখে ও প্রয়োজনে সরবরাহ করে।",
      coreConcept: "টাকা যেমন পকেটে রেখে যেকোনো প্রয়োজনে খরচ করা যায়, তেমনই কোষ খাদ্য জারণের শক্তি ATP-তে জমা রাখে এবং যে কোনো বিক্রিয়ায় তাৎক্ষণিক খরচ করে।",
      distractorAnalysis: {
        opt_bio_4_04_a: "ATP অপরিবর্তিত থাকে না, অনবরত ভেঙে ADP ও তৈরি হয়ে ATP-তে পরিণত হয় (ATP cycle)।",
        opt_bio_4_04_b: "পানি হলো সার্বজনীন দ্রাবক, ATP নয়।",
        opt_bio_4_04_d: "কোষঝিল্লি মূলত ফসফোলিপিড ও প্রোটিন দিয়ে গঠিত।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.১",
        pageNumber: 67
      }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_05",
    topicId: "top_ssc_biology_ch4_1",
    type: "MCQ",
    stem: "জীবদেহের শক্তি উৎপাদন, রূপান্তর এবং ব্যবহারের সার্বিক জৈবনিক প্রক্রিয়াকে জীববিজ্ঞানের কোন শাখায় আলোচনা করা হয়?",
    options: [
      { id: "opt_bio_4_05_a", text: "বায়োইনফরমেটিক্স", isCorrect: false },
      { id: "opt_bio_4_05_b", text: "বায়োএনার্জেটিক্স", isCorrect: true },
      { id: "opt_bio_4_05_c", text: "বায়োমেট্রিক্স", isCorrect: false },
      { id: "opt_bio_4_05_d", text: "বায়োটেকনোলজি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বায়োএনার্জেটিক্স।",
      coreConcept: "Bioenergetics হলো জীবপদার্থবিজ্ঞান ও শারীরতত্ত্বের সমন্বয়ে গঠিত শাখা যা জীবকোষের শক্তি রূপান্তর নিয়ে কাজ করে।",
      distractorAnalysis: {
        opt_bio_4_05_a: "বায়োইনফরমেটিক্স হলো জৈব তথ্য প্রক্রিয়াকরণ।",
        opt_bio_4_05_c: "বায়োমেট্রিক্স হলো জীবের শারীরিক বৈশিষ্ট্য পরিমাপ।",
        opt_bio_4_05_d: "বায়োটেকনোলজি হলো প্রযুক্তিগত জীবপ্রয়োগ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.১",
        pageNumber: 66
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_06",
    topicId: "top_ssc_biology_ch4_1",
    type: "CQ_CREATIVE",
    stem: "সাদিয়া লক্ষ্য করল তার ছোট ভাই ফুটবল খেলে এসে ক্লান্ত হয়ে হাঁপাচ্ছে। শিক্ষক বললেন, “আমাদের দেহের পেশি কোষ সচল রাখতে প্রতি মুহূর্তে এক বিশেষ রিচার্জেবল জৈব মুদ্রার ভাঙন ও গঠন ঘটে। ১ মোল এই অণু ভেঙে প্রায় ৭.৩ কিলোক্যালরি শক্তি মেলে যা খেলোয়াড়কে গতিশক্তি জোগায়।”",
    options: null,
    explanation: {
      directAnswer: "গ: অণুটি ATP; এটি শক্তি জমা রাখে, প্রয়োজনে সরবরাহ করে ও বারবার পুনর্গঠিত হয় বলে শক্তি মুদ্রা। ঘ: ATP চক্র বন্ধ হলে পেশি, স্নায়ু, পরিবহন ও বৃদ্ধিসহ সব শক্তিনির্ভর কাজ থেমে যাবে।",
      coreConcept: "ATP-এর প্রান্তীয় ফসফেট বন্ধন ভেঙে শক্তি উৎপন্ন হওয়া এবং খাদ্য জারণের শক্তিতে পুনরায় ADP রিচার্জ হয়ে ATP-তে পরিণত হওয়ার অবিরাম চক্র।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.১",
        pageNumber: 66
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "জৈব অণুর রাসায়নিক বন্ধন ভেঙে পাওয়া শক্তি—এ অর্থে লিখলে ১" },
      kha: { mark: 2, criteria: "ফসফেট যুক্ত হওয়া ও শক্তি লাগা ১; ফসফেট বিচ্ছিন্ন হওয়া ও শক্তি বের হওয়া ১" },
      ga: { mark: 3, criteria: "ATP শনাক্ত করে শক্তি জমা, প্রয়োজনে সরবরাহ ও পুনর্গঠন—প্রতিটি যুক্তিতে ১ করে ৩" },
      gha: { mark: 4, criteria: "ATP চক্রের বর্ণনা ১; পেশি ও অন্যান্য কাজে প্রভাব ২; উদ্দীপকসহ সিদ্ধান্ত ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // Topic 4.2: সালোকসংশ্লেষণ — আলোক ও আলোক নিরপেক্ষ পর্যায় (q_bio_4_07 to 12)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_4_07",
    topicId: "top_ssc_biology_ch4_2",
    type: "MCQ",
    stem: "সালোকসংশ্লেষণের সামগ্রিক রাসায়নিক সমীকরণে ১ অণু গ্লুকোজ তৈরির জন্য কত অণু পানি ($H_2O$) প্রয়োজন হয়?",
    options: [
      { id: "opt_bio_4_07_a", text: "৬ অণু", isCorrect: false },
      { id: "opt_bio_4_07_b", text: "১২ অণু", isCorrect: true },
      { id: "opt_bio_4_07_c", text: "১৮ অণু", isCorrect: false },
      { id: "opt_bio_4_07_d", text: "২৪ অণু", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১২ অণু।",
      coreConcept: "সালোকসংশ্লেষণের পূর্ণ সমীকরণ: 6CO₂ + 12H₂O + আলো → C₆H₁₂O₆ + 6H₂O + 6O₂। অর্থাৎ ১২ অণু পানি বিক্রিয়ক হিসেবে প্রবেশ করে এবং ৬ অণু পানি উপজাত হিসেবে উৎপন্ন হয়।",
      distractorAnalysis: {
        opt_bio_4_07_a: "৬ অণু হলো উৎপাদ হিসেবে তৈরি পানির সংখ্যা বা CO₂-এর অণু সংখ্যা।",
        opt_bio_4_07_c: "১৮ অণু পানি হলে সমীকরণের দুই পাশে H ও O পরমাণু মেলে না।",
        opt_bio_4_07_d: "২৪ হলো ১২ অণু পানিতে থাকা হাইড্রোজেন পরমাণুর সংখ্যা, পানির অণুর সংখ্যা নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.২",
        pageNumber: 67
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_08",
    topicId: "top_ssc_biology_ch4_2",
    type: "MCQ",
    stem: "কোন বিজ্ঞানী ১৯০৫ সালে সালোকসংশ্লেষণ প্রক্রিয়াকে আলোক নির্ভর ও আলোক নিরপেক্ষ—এই দুটি পর্যায়ে বিভক্ত করেন?",
    options: [
      { id: "opt_bio_4_08_a", text: "মেলভিন ক্যালভিন", isCorrect: false },
      { id: "opt_bio_4_08_b", text: "এফ. এফ. ব্ল্যাকম্যান", isCorrect: true },
      { id: "opt_bio_4_08_c", text: "হ্যান্স ক্রেবস", isCorrect: false },
      { id: "opt_bio_4_08_d", text: "এম. ডি. হ্যাচ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এফ. এফ. ব্ল্যাকম্যান।",
      coreConcept: "ব্রিটিশ উদ্ভিদ শারীরতত্ত্ববিদ ব্ল্যাকম্যান (Blackman) ১৯০৫ সালে সালোকসংশ্লেষণের আলোক ও অন্ধকার পর্যায় চিহ্নিত করেন।",
      distractorAnalysis: {
        opt_bio_4_08_a: "ক্যালভিন C₃ চক্র আবিষ্কার করেন।",
        opt_bio_4_08_c: "হ্যান্স ক্রেবস শ্বসনের ক্রেবস চক্র আবিষ্কার করেন।",
        opt_bio_4_08_d: "হ্যাচ ও স্ল্যাক C₄ গতিপথ আবিষ্কার করেন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.২",
        pageNumber: 68
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_09",
    topicId: "top_ssc_biology_ch4_2",
    type: "MCQ",
    stem: "সালোকসংশ্লেষণের আলোক নির্ভর পর্যায়ে পানির ফটোলাইসিসের ফলে কোনটি উৎপন্ন হয়?",
    options: [
      { id: "opt_bio_4_09_a", text: "গ্লুকোজ ও কার্বন ডাই-অক্সাইড", isCorrect: false },
      { id: "opt_bio_4_09_b", text: "অক্সিজেন, হাইড্রোজেন আয়ন ও ইলেকট্রন", isCorrect: true },
      { id: "opt_bio_4_09_c", text: "ল্যাকটিক এসিড ও পানি", isCorrect: false },
      { id: "opt_bio_4_09_d", text: "পাইরুভিক এসিড ও ATP", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অক্সিজেন, হাইড্রোজেন আয়ন ও ইলেকট্রন।",
      coreConcept: "সূর্যালোক ও ক্লোরোফিলের সহায়তায় পানি বিশ্লিষ্ট হওয়ার প্রক্রিয়াকে ফটোলাইসিস বলে: 2H₂O → 4H⁺ + 4e⁻ + O₂।",
      distractorAnalysis: {
        opt_bio_4_09_a: "গ্লুকোজ অন্ধকার পর্যায়ে উৎপন্ন হয়।",
        opt_bio_4_09_c: "ল্যাকটিক এসিড অবাত শ্বসনে তৈরি হয়।",
        opt_bio_4_09_d: "পাইরুভিক এসিড গ্লাইকোলাইসিসে তৈরি হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.২",
        pageNumber: 69
      }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_10",
    topicId: "top_ssc_biology_ch4_2",
    type: "MCQ",
    stem: "ক্লোরোপ্লাস্টের কোন নির্দিষ্ট অংশে সালোকসংশ্লেষণের 'আলোক নির্ভর পর্যায়' সংঘটিত হয়?",
    options: [
      { id: "opt_bio_4_10_a", text: "স্ট্রোমায় (Stroma)", isCorrect: false },
      { id: "opt_bio_4_10_b", text: "থাইলাকয়েড পর্দায় (Thylakoid membrane)", isCorrect: true },
      { id: "opt_bio_4_10_c", text: "বহিঃঝিল্লিতে", isCorrect: false },
      { id: "opt_bio_4_10_d", text: "মাইটোকন্ড্রিয়া ম্যাট্রিক্সে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: থাইলাকয়েড পর্দায় (Thylakoid membrane)।",
      coreConcept: "থাইলাকয়েড পর্দায় ক্লোরোফিল অণু ও ফটোসিস্টেমগুলো সন্নিবেশিত থাকে যা সৌর ফোটন শোষণ করে আলোক বিক্রিয়া সম্পন্ন করে।",
      distractorAnalysis: {
        opt_bio_4_10_a: "স্ট্রোমায় অন্ধকার পর্যায় বা ক্যালভিন চক্র ঘটে।",
        opt_bio_4_10_c: "বহিঃঝিল্লি কেবল সীমানা রক্ষা করে।",
        opt_bio_4_10_d: "মাইটোকন্ড্রিয়ায় শ্বসন ঘটে, সালোকসংশ্লেষণ নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.২",
        pageNumber: 70
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_11",
    topicId: "top_ssc_biology_ch4_2",
    type: "MCQ",
    stem: "সালোকসংশ্লেষণের আলোক পর্যায়ে উৎপন্ন কোন যৌগ দুটিকে একত্রে 'আত্তীকরণ শক্তি' (Assimilatory Power) বলা হয়?",
    options: [
      { id: "opt_bio_4_11_a", text: "ATP এবং ADP", isCorrect: false },
      { id: "opt_bio_4_11_b", text: "ATP এবং $NADPH + H^+$", isCorrect: true },
      { id: "opt_bio_4_11_c", text: "$NADP^+$ এবং গ্লুকোজ", isCorrect: false },
      { id: "opt_bio_4_11_d", text: "পানি এবং অক্সিজেন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ATP এবং NADPH + H⁺।",
      coreConcept: "আলোক বিক্রিয়ায় সৃষ্ট ATP রাসায়নিক শক্তি যোগায় এবং NADPH+H⁺ বিজারক হিসেবে অন্ধকার পর্যায়ে CO₂ বিজারণ ঘটিয়ে শর্করা তৈরি করে বিধায় এদের আত্তীকরণ শক্তি বলে।",
      distractorAnalysis: {
        opt_bio_4_11_a: "ADP হলো নিম্নশক্তির যৌগ।",
        opt_bio_4_11_c: "NADP⁺ হলো জারিত রূপ।",
        opt_bio_4_11_d: "পানি বিক্রিয়ক এবং অক্সিজেন উপজাত।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.২ (পরিপূরক)",
        pageNumber: 69
      }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_12",
    topicId: "top_ssc_biology_ch4_2",
    type: "CQ_CREATIVE",
    stem: "জীববিজ্ঞান ল্যাবে শিক্ষক একটি বিকারে সবুজ শৈবাল রেখে তার ওপর আলো ফেললেন। শিক্ষার্থীরা দেখল দ্রবণ থেকে অবিরাম গ্যাসের বুদবুদ উঠছে। শিক্ষক বললেন, “এই বিক্রিয়ার প্রথম পর্যায়টি ক্লোরোপ্লাস্টের ঝিল্লিতে সূর্যালোকের সাহায্যে সম্পন্ন হয়, যেখানে পানি ভেঙে একটি অপরিহার্য গ্যাস বায়ুমণ্ডলে মুক্ত হয় এবং উচ্চশক্তির দুটি যৌগ উৎপন্ন হয়।”",
    options: null,
    explanation: {
      directAnswer: "গ: প্রথম পর্যায়টি আলোকনির্ভর; এতে ফটোলাইসিসে O₂ এবং ফটোফসফোরাইলেশনে ATP ও NADPH তৈরি হয়। ঘ: ATP ও NADPH না থাকলে CO₂ বিজারিত হতো না, তাই শর্করাও হতো না।",
      coreConcept: "থাইলাকয়েডে পানির ফটোলাইসিস এবং ফটোফসফোরাইলেশন ও NADP⁺ বিজারণের মাধ্যমে আত্তীকরণ শক্তি তৈরি।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.২",
        pageNumber: 69
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "আলোকশক্তিতে ADP ও Pi থেকে ATP তৈরির কথা লিখলে ১" },
      kha: { mark: 2, criteria: "অক্সিজেনের উৎস পানি বললে ১; ফটোলাইসিস বা আইসোটোপ পরীক্ষার যুক্তিতে ১" },
      ga: { mark: 3, criteria: "ফোটন শোষণ ১; ফটোলাইসিস ও O₂ ১; ATP ও NADPH উৎপাদন ১" },
      gha: { mark: 4, criteria: "আত্তীকরণ শক্তি শনাক্ত ১; ATP-র ভূমিকা ১; NADPH-এর ভূমিকা ১; উদ্দীপকসহ সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // Topic 4.3: C3 ও C4 গতিপথ এবং প্রভাবকসমূহ (q_bio_4_13 to 18)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_4_13",
    topicId: "top_ssc_biology_ch4_3",
    type: "MCQ",
    stem: "ক্যালভিন চক্র বা $C_3$ গতিপথে কার্বন ডাই-অক্সাইড ($CO_2$) গ্রহণকারী প্রথম উপাদান কোনটি?",
    options: [
      { id: "opt_bio_4_13_a", text: "ফসফোএনল পাইরুভিক এসিড (PEP)", isCorrect: false },
      { id: "opt_bio_4_13_b", text: "রাইবুলোজ ১,৫-বিসফসফেট (RuBP)", isCorrect: true },
      { id: "opt_bio_4_13_c", text: "অক্সালোঅ্যাসিটিক এসিড (OAA)", isCorrect: false },
      { id: "opt_bio_4_13_d", text: "৩-ফসফোগ্লিসারিক এসিড (3-PGA)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রাইবুলোজ ১,৫-বিসফসফেট (RuBP)।",
      coreConcept: "৫-কার্বনবিশিষ্ট RuBP পরিবেশের CO₂ গ্যাস গ্রহণ করে রুবিস্কো এনজাইমের সহায়তায় অস্থায়ী কিটো এসিড তৈরি করে যা দ্রুত ভেঙে ৩-PGA তে পরিণত হয়।",
      distractorAnalysis: {
        opt_bio_4_13_a: "PEP হলো C₄ চক্রের প্রথম CO₂ গ্রাহক।",
        opt_bio_4_13_c: "OAA হলো C₄ চক্রের প্রথম স্থায়ী উৎপাদ।",
        opt_bio_4_13_d: "৩-PGA হলো C₃ চক্রের প্রথম স্থায়ী উৎপাদ, গ্রাহক নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩ (পরিপূরক)",
        pageNumber: 70
      }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_14",
    topicId: "top_ssc_biology_ch4_3",
    type: "MCQ",
    stem: "হ্যাচ ও স্ল্যাক চক্র বা $C_4$ গতিপথের প্রথম স্থায়ী পদার্থ কোনটি?",
    options: [
      { id: "opt_bio_4_14_a", text: "৩-ফসফোগ্লিসারিক এসিড (3-PGA)", isCorrect: false },
      { id: "opt_bio_4_14_b", text: "অক্সালোঅ্যাসিটিক এসিড (OAA)", isCorrect: true },
      { id: "opt_bio_4_14_c", text: "সাইট্রিক এসিড", isCorrect: false },
      { id: "opt_bio_4_14_d", text: "ম্যালিক এসিড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অক্সালোঅ্যাসিটিক এসিড (OAA)।",
      coreConcept: "C₄ উদ্ভিদে প্রথম স্থায়ী যৌগ ৪-কার্বনবিশিষ্ট অক্সালোঅ্যাসিটিক এসিড (Oxaloacetic acid)।",
      distractorAnalysis: {
        opt_bio_4_14_a: "৩-PGA হলো ৩-কার্বনবিশিষ্ট C₃ চক্রের প্রথম স্থায়ী উৎপাদ।",
        opt_bio_4_14_c: "সাইট্রিক এসিড ক্রেবস চক্রের উৎপাদ।",
        opt_bio_4_14_d: "ম্যালিক এসিড OAA বিজারিত হয়ে পরবর্তী ধাপে উৎপন্ন হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩",
        pageNumber: 70
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_15",
    topicId: "top_ssc_biology_ch4_3",
    type: "MCQ",
    stem: "নিচের কোন উদ্ভিদে হ্যাচ ও স্ল্যাক চক্র ($C_4$ গতিপথ) সংঘটিত হয়?",
    options: [
      { id: "opt_bio_4_15_a", text: "ধান ও গম", isCorrect: false },
      { id: "opt_bio_4_15_b", text: "ভুট্টা ও আখ", isCorrect: true },
      { id: "opt_bio_4_15_c", text: "আম ও জাম", isCorrect: false },
      { id: "opt_bio_4_15_d", text: "পাট ও সরিষা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ভুট্টা ও আখ।",
      coreConcept: "ভুট্টা, আখ, বিভিন্ন প্রজাতির ঘাস এবং আমারান্থাস হলো আদর্শ C₄ উদ্ভিদ যেখানে উচ্চ তাপমাত্রা ও আলোতেও সালোকসংশ্লেষণের হার বেশি থাকে।",
      distractorAnalysis: {
        opt_bio_4_15_a: "ধান ও গম C₃ উদ্ভিদ।",
        opt_bio_4_15_c: "আম ও জাম C₃ উদ্ভিদ।",
        opt_bio_4_15_d: "পাট ও সরিষা C₃ উদ্ভিদ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩",
        pageNumber: 70
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_16",
    topicId: "top_ssc_biology_ch4_3",
    type: "MCQ",
    stem: "সালোকসংশ্লেষণ প্রক্রিয়ার জন্য উপযুক্ত বা পরিমিত অনুকূল তাপমাত্রা কত?",
    options: [
      { id: "opt_bio_4_16_a", text: "১০° সে. থেকে ১৫° সে.", isCorrect: false },
      { id: "opt_bio_4_16_b", text: "২২° সে. থেকে ৩৫° সে.", isCorrect: true },
      { id: "opt_bio_4_16_c", text: "৪০° সে. থেকে ৫০° সে.", isCorrect: false },
      { id: "opt_bio_4_16_d", text: "৫০° সে. থেকে ৬০° সে.", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২২° সে. থেকে ৩৫° সে.।",
      coreConcept: "এনজাইমের সর্বোত্তম সক্রিয়তার জন্য সালোকসংশ্লেষণের অপটিমাম তাপমাত্রা হলো ২২°–৩৫° সেলসিয়াস।",
      distractorAnalysis: {
        opt_bio_4_16_a: "১০°-১৫° সে. তাপমাত্রায় এনজাইমের গতি কমে বিক্রিয়া শ্লথ হয়।",
        opt_bio_4_16_c: "৪০° সে.-এর উপরে এনজাইম নষ্ট (denature) হতে শুরু করে।",
        opt_bio_4_16_d: "৫০°-৬০° সে. তাপমাত্রায় প্রোটোপ্লাজম জমাট বেঁধে জীব মারা যায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩",
        pageNumber: 72
      }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_17",
    topicId: "top_ssc_biology_ch4_3",
    type: "MCQ",
    stem: "ক্লোরোফিল অণুর গঠন উপাদান হিসেবে নিচের কোন খনিজ উপাদানটি অপরিহার্য?",
    options: [
      { id: "opt_bio_4_17_a", text: "ক্যালসিয়াম", isCorrect: false },
      { id: "opt_bio_4_17_b", text: "ম্যাগনেসিয়াম", isCorrect: true },
      { id: "opt_bio_4_17_c", text: "সোডিয়াম", isCorrect: false },
      { id: "opt_bio_4_17_d", text: "ক্লোরিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ম্যাগনেসিয়াম।",
      coreConcept: "ক্লোরোফিলের প্রধান উপকরণ নাইট্রোজেন ও ম্যাগনেসিয়াম (পৃষ্ঠা ৭২)। ক্লোরোফিল অণুর কেন্দ্রে থাকে একটি ম্যাগনেসিয়াম আয়ন, আর তাকে ঘিরে থাকে নাইট্রোজেন।",
      distractorAnalysis: {
        opt_bio_4_17_a: "ক্যালসিয়াম মধ্যপর্দা তৈরিতে ব্যবহৃত হয়।",
        opt_bio_4_17_c: "সোডিয়াম উদ্ভিদের জন্য অপরিহার্য মুখ্য উপাদান নয়।",
        opt_bio_4_17_d: "ক্লোরিন পানির ফটোলাইসিসে প্রভাব ফেলে কিন্তু ক্লোরোফিলের কেন্দ্রে থাকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩",
        pageNumber: 72
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_18",
    topicId: "top_ssc_biology_ch4_3",
    type: "CQ_CREATIVE",
    stem: "কৃষি গবেষণা ইনস্টিটিউটের একজন বিজ্ঞানী লক্ষ্য করলেন, গ্রীষ্মের প্রখর রোদে ও উচ্চ তাপমাত্রায় ধান গাছের ফলন কমে গেলেও ভুট্টার জমিতে সালোকসংশ্লেষণের হার দারুণ বৃদ্ধি পায় এবং ভুট্টার পাতা বেশি পরিমাণে শর্করা জমা করে। ধান গাছে প্রথম উৎপন্ন স্থায়ী পদার্থ ৩ কার্বনের হলেও ভুট্টায় তা ৪ কার্বনবিশিষ্ট।",
    options: null,
    explanation: {
      directAnswer: "গ: ধান C₃ ও ভুট্টা C₄ উদ্ভিদ; পার্থক্য প্রথম স্থায়ী পদার্থ, গতিপথ ও হারে। ঘ: উষ্ণ ও প্রখর আলোয় C₄ উদ্ভিদের উৎপাদন বেশি, তাই খাদ্যনিরাপত্তায় এর সম্ভাবনা বড়; তবে প্রধান খাদ্য ধানও দরকার।",
      coreConcept: "C₄ উদ্ভিদে ফটোরেস্পিরেশন না থাকায় এবং PEP কার্বক্সিলেজ উচ্চ দক্ষতাসম্পন্ন হওয়ায় প্রখর রোদ ও গরমেও C₄ উদ্ভিদ বেশি কার্যকর।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩",
        pageNumber: 70
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "প্রথম স্থায়ী পদার্থ ৩-কার্বনবিশিষ্ট—উল্লেখ করলে ১" },
      kha: { mark: 2, criteria: "ক্লোরোফিল লাল ও নীল আলো শোষণ করে ১; সবুজ আলো প্রতিফলিত হওয়ায় শক্তি কম মেলে ১" },
      ga: { mark: 3, criteria: "ধান ও ভুট্টার প্রতিটি সঠিক পার্থক্যের জন্য ১ করে ৩" },
      gha: { mark: 4, criteria: "C₄-এর হার ও উৎপাদন বেশি ১; উচ্চ তাপমাত্রায় সুবিধা ১; C₃-এর সীমা ও গুরুত্ব ১; সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // Topic 4.4: শ্বসন — প্রকারভেদ ও অবাত শ্বসন (q_bio_4_19 to 24)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_4_19",
    topicId: "top_ssc_biology_ch4_4",
    type: "MCQ",
    stem: "শ্বসন প্রক্রিয়াকে জীবদেহের একটি অপচিতিমূলক (Catabolic) প্রক্রিয়া বলা হয় কেন?",
    options: [
      { id: "opt_bio_4_19_a", text: "সরল উপাদান যুক্ত হয়ে জটিল খাদ্য তৈরি হয়", isCorrect: false },
      { id: "opt_bio_4_19_b", text: "জটিল খাদ্য জারিত হয়ে সরল দ্রব্যে পরিণত হয়", isCorrect: true },
      { id: "opt_bio_4_19_c", text: "সূর্যালোক শোষিত হয়ে খাদ্যে জমা হয়", isCorrect: false },
      { id: "opt_bio_4_19_d", text: "প্রক্রিয়াটিতে কোনো শক্তি উৎপন্ন হয় না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জটিল খাদ্য জারিত হয়ে সরল দ্রব্যে পরিণত হয়।",
      coreConcept: "যে জৈবনিক বিক্রিয়ায় দেহের সঞ্চিত জটিল পদার্থ ভেঙে ওজন কমে যায় তাকে অপচিতিমূলক (destructive/catabolic) প্রক্রিয়া বলে।",
      distractorAnalysis: {
        opt_bio_4_19_a: "এটি উপচিতিমূলক বা অ্যানাবলিক প্রক্রিয়ার সংজ্ঞা (যেমন: সালোকসংশ্লেষণ)।",
        opt_bio_4_19_c: "শ্বসনে আলো শোষিত হয় না।",
        opt_bio_4_19_d: "শ্বসনে বিপুল ATP শক্তি উৎপন্ন হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪",
        pageNumber: 76
      }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_20",
    topicId: "top_ssc_biology_ch4_4",
    type: "MCQ",
    stem: "অবাত শ্বসনে ১ অণু গ্লুকোজের অসম্পূর্ণ জারণের ফলে নিট কত অণু ATP তৈরি হয়?",
    options: [
      { id: "opt_bio_4_20_a", text: "২টি", isCorrect: true },
      { id: "opt_bio_4_20_b", text: "৪টি", isCorrect: false },
      { id: "opt_bio_4_20_c", text: "৩৬টি", isCorrect: false },
      { id: "opt_bio_4_20_d", text: "৩৮টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২টি।",
      coreConcept: "অবাত শ্বসনে অক্সিজেন না থাকায় অক্সিডেটিভ ফসফোরাইলেশন চলে না। গ্লাইকোলাইসিসে ৪ অণু ATP তৈরি হয়ে ২ অণু খরচ হয়, তাই নিট পাওয়া যায় মাত্র ২ অণু ATP (পৃষ্ঠা ৭৯)।",
      distractorAnalysis: {
        opt_bio_4_20_b: "৪টি হলো মোট উৎপন্ন ATP (যার ২টি গ্লাইকোলাইসিসে প্রারম্ভে খরচ হয়)।",
        opt_bio_4_20_c: "৩৬টি আধুনিক সবাত শ্বসনের মান হিসেবে ধরা হয়।",
        opt_bio_4_20_d: "৩৮টি হলো সবাত শ্বসনের পূর্ণ উৎপাদ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪",
        pageNumber: 79
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_21",
    topicId: "top_ssc_biology_ch4_4",
    type: "MCQ",
    stem: "ইস্ট কোষে অবাত শ্বসনের ফলে পাইরুভিক এসিড বিজারিত হয়ে কোনটি উৎপন্ন হয়?",
    options: [
      { id: "opt_bio_4_21_a", text: "ল্যাকটিক এসিড ও পানি", isCorrect: false },
      { id: "opt_bio_4_21_b", text: "ইথাইল অ্যালকোহল ও কার্বন ডাই-অক্সাইড", isCorrect: true },
      { id: "opt_bio_4_21_c", text: "মিথাইল অ্যালকোহল ও অক্সিজেন", isCorrect: false },
      { id: "opt_bio_4_21_d", text: "অক্সালোঅ্যাসিটিক এসিড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ইথাইল অ্যালকোহল ও কার্বন ডাই-অক্সাইড।",
      coreConcept: "ইস্টের অ্যালকোহলিক গাঁজনে সমীকরণ: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + শক্তি (২ ATP)।",
      distractorAnalysis: {
        opt_bio_4_21_a: "ল্যাকটিক এসিড ব্যাকটেরিয়া ও মানুষের পেশিতে তৈরি হয়।",
        opt_bio_4_21_c: "মিথাইল অ্যালকোহল বা অক্সিজেন কোনোটিই অবাত শ্বসনের উৎপাদ নয়।",
        opt_bio_4_21_d: "অক্সালোঅ্যাসিটিক এসিড C₄ চক্রের যৌগ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪",
        pageNumber: 79
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_22",
    topicId: "top_ssc_biology_ch4_4",
    type: "MCQ",
    stem: "তীব্র শারীরিক ব্যায়াম বা দ্রুত দৌড়ের সময় মানবদেহের পেশিকোষে কোন এসিড জমা হয়ে পেশি ক্লান্ত হয়?",
    options: [
      { id: "opt_bio_4_22_a", text: "ম্যালিক এসিড", isCorrect: false },
      { id: "opt_bio_4_22_b", text: "সাইট্রিক এসিড", isCorrect: false },
      { id: "opt_bio_4_22_c", text: "ল্যাকটিক এসিড", isCorrect: true },
      { id: "opt_bio_4_22_d", text: "অক্সালিক এসিড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ল্যাকটিক এসিড।",
      coreConcept: "অক্সিজেনের সাময়িক ঘাটতিতে পেশিকোষে অবাত শ্বসন ঘটে এবং ল্যাকটিক এসিড ($C_3H_6O_3$) সঞ্চিত হয়ে পেশি অবসাদ ও ব্যথা তৈরি করে।",
      distractorAnalysis: {
        opt_bio_4_22_a: "ম্যালিক এসিড উদ্ভিদে পাওয়া যায়।",
        opt_bio_4_22_b: "সাইট্রিক এসিড লেবুজাতীয় ফলে ও ক্রেবস চক্রে থাকে।",
        opt_bio_4_22_d: "অক্সালিক এসিড কচু বা পালং শাকে থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪ (পরিপূরক)",
        pageNumber: 79
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_23",
    topicId: "top_ssc_biology_ch4_4",
    type: "MCQ",
    stem: "পাউরুটি ফোলাতে বেকারিতে কোন অণুজীবের অবাত শ্বসন কাজে লাগানো হয়?",
    options: [
      { id: "opt_bio_4_23_a", text: "পেনিসিলিয়াম ছত্রাক", isCorrect: false },
      { id: "opt_bio_4_23_b", text: "ইস্ট (Yeast)", isCorrect: true },
      { id: "opt_bio_4_23_c", text: "অ্যাগারিকাস", isCorrect: false },
      { id: "opt_bio_4_23_d", text: "স্পাইরোগাইরা শৈবাল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ইস্ট (Yeast)।",
      coreConcept: "ইস্টের অবাত শ্বসনে অ্যালকোহল ও CO₂ তৈরি হয়। এই CO₂ গ্যাসের চাপে রুটি ফুলে গিয়ে ভেতরে ফাঁপা হয় (পৃষ্ঠা ৮১)।",
      distractorAnalysis: {
        opt_bio_4_23_a: "পেনিসিলিয়াম থেকে অ্যান্টিবায়োটিক পেনিসিলিন পাওয়া যায়।",
        opt_bio_4_23_c: "অ্যাগারিকাস হলো মাশরুম।",
        opt_bio_4_23_d: "স্পাইরোগাইরা হলো জলজ শৈবাল।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪",
        pageNumber: 81
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_24",
    topicId: "top_ssc_biology_ch4_4",
    type: "CQ_CREATIVE",
    stem: "একটি বেকারিতে ময়দা, চিনি ও উষ্ণ পানিতে বিশেষ পাউডার (ইস্ট) মিশিয়ে খামির তৈরি করে ঢাকনা দিয়ে রাখা হলো। ১ ঘণ্টা পর খামিরটি ফুলে দ্বিগুণ আয়তন ধারণ করল। একই সময়ে একজন শ্রমিক ভারী বস্তা টানার পর হাত-পায়ের পেশিতে তীব্র ব্যথায় বসে পড়লেন।",
    options: null,
    explanation: {
      directAnswer: "গ: ইস্টের অবাত শ্বসনে তৈরি CO₂ খামির ফুলিয়েছে। ঘ: অক্সিজেনের ঘাটতিতে শ্রমিকের পেশিতে ল্যাকটিক এসিড তৈরি হয়েছে; বিশ্রামে অক্সিজেন পেয়ে তা অপসারিত হয় এবং সবাত শ্বসন ফিরে আসে।",
      coreConcept: "অবাত শ্বসনের দুই প্রধান রূপ: ইস্টের অ্যালকোহলিক গাঁজন এবং পেশিকোষের ল্যাকটিক এসিড গাঁজন।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪",
        pageNumber: 79
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "অক্সিজেনের অনুপস্থিতি উল্লেখ করলে ১" },
      kha: { mark: 2, criteria: "সবাতে সম্পূর্ণ জারণ ও ৩৮ ATP ১; অবাতে অসম্পূর্ণ জারণ ও ২ ATP ১" },
      ga: { mark: 3, criteria: "ইস্টের অবাত শ্বসন শনাক্ত ১; সঠিক সমীকরণ ১; CO₂-এর চাপে ফোলা ১" },
      gha: { mark: 4, criteria: "ল্যাকটিক এসিড তৈরির কারণ ২; বিশ্রামে অক্সিজেন সরবরাহ ও অপসারণ ১; সিদ্ধান্ত ১" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // Topic 4.5: সবাত শ্বসনের ধাপসমূহ ও শক্তির হিসাব (q_bio_4_25 to 30)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_4_25",
    topicId: "top_ssc_biology_ch4_5",
    type: "MCQ",
    stem: "সবাত শ্বসনের কোন ধাপটিতে কোনো মুক্ত অক্সিজেনের প্রয়োজন হয় না এবং এটি সাইটোপ্লাজমে সংঘটিত হয়?",
    options: [
      { id: "opt_bio_4_25_a", text: "গ্লাইকোলাইসিস", isCorrect: true },
      { id: "opt_bio_4_25_b", text: "অ্যাসিটাইল কো-এ সৃষ্টি", isCorrect: false },
      { id: "opt_bio_4_25_c", text: "ক্রেবস চক্র", isCorrect: false },
      { id: "opt_bio_4_25_d", text: "ইলেকট্রন প্রবাহ তন্ত্র", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গ্লাইকোলাইসিস।",
      coreConcept: "গ্লাইকোলাইসিস সবাত ও অবাত উভয় শ্বসনের সাধারণ প্রথম ধাপ, যা সাইটোপ্লাজমে অক্সিজেন ছাড়াই সম্পন্ন হয়।",
      distractorAnalysis: {
        opt_bio_4_25_b: "অ্যাসিটাইল কো-এ সৃষ্টির বিক্রিয়া মাইটোকন্ড্রিয়ার ম্যাট্রিক্সে ঘটে।",
        opt_bio_4_25_c: "ক্রেবস চক্র মাইটোকন্ড্রিয়ার ম্যাট্রিক্সে ঘটে।",
        opt_bio_4_25_d: "ইলেকট্রন প্রবাহ তন্ত্রে সরাসরি অক্সিজেনের প্রয়োজন হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫",
        pageNumber: 78
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_26",
    topicId: "top_ssc_biology_ch4_5",
    type: "MCQ",
    stem: "সবাত শ্বসনে ক্রেবস চক্রটি কোষের কোন অংশে সংঘটিত হয়?",
    options: [
      { id: "opt_bio_4_26_a", text: "সাইটোপ্লাজমে", isCorrect: false },
      { id: "opt_bio_4_26_b", text: "মাইটোকন্ড্রিয়ায়", isCorrect: true },
      { id: "opt_bio_4_26_c", text: "ক্লোরোপ্লাস্টে", isCorrect: false },
      { id: "opt_bio_4_26_d", text: "নিউক্লিওলাসে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মাইটোকন্ড্রিয়ায়।",
      coreConcept: "ক্রেবস চক্রের যাবতীয় ডিকার্বক্সিলেশন ও ডিহাইড্রোজিনেশন বিক্রিয়া মাইটোকন্ড্রিয়ার অভ্যন্তরীণ তরল ধাত্র বা ম্যাট্রিক্সে ঘটে।",
      distractorAnalysis: {
        opt_bio_4_26_a: "সাইটোপ্লাজমে গ্লাইকোলাইসিস ঘটে।",
        opt_bio_4_26_c: "গ্রানায় আলোক বিক্রিয়া ঘটে।",
        opt_bio_4_26_d: "নিউক্লিওলাসে রাইবোজোম তৈরি হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫",
        pageNumber: 78
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_27",
    topicId: "top_ssc_biology_ch4_5",
    type: "MCQ",
    stem: "সবাত শ্বসনে ইলেকট্রন প্রবাহ তন্ত্রের মাধ্যমে ১ অণু বিজারিত $NADH + H^+$ জারিত হলে কত অণু ATP তৈরি হয়?",
    options: [
      { id: "opt_bio_4_27_a", text: "১ অণু", isCorrect: false },
      { id: "opt_bio_4_27_b", text: "২ অণু", isCorrect: false },
      { id: "opt_bio_4_27_c", text: "৩ অণু", isCorrect: true },
      { id: "opt_bio_4_27_d", text: "৪ অণু", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৩ অণু।",
      coreConcept: "NCTB পাঠ্যবই অনুযায়ী ইলেকট্রন প্রবাহ তন্ত্রে ১ অণু NADH+H⁺ থেকে ৩টি ATP এবং ১ অণু FADH₂ থেকে ২টি ATP পাওয়া যায়।",
      distractorAnalysis: {
        opt_bio_4_27_a: "১টি ATP হলো ১টি GTP-র মান।",
        opt_bio_4_27_b: "২টি ATP হলো ১টি FADH₂-এর সমতুল্য।",
        opt_bio_4_27_d: "৪ অণু হলো ২ অণু FADH₂ থেকে পাওয়া ATP; ১ অণু NADH+H⁺ থেকে নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫",
        pageNumber: 79
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_28",
    topicId: "top_ssc_biology_ch4_5",
    type: "MCQ",
    stem: "১ অণু গ্লুকোজ সবাত শ্বসনে সম্পূর্ণরূপে জারিত হলে ক্রেবস চক্র থেকে সরাসরি ও পরোক্ষভাবে সর্বমোট কতটি ATP পাওয়া যায়?",
    options: [
      { id: "opt_bio_4_28_a", text: "৮টি", isCorrect: false },
      { id: "opt_bio_4_28_b", text: "৬টি", isCorrect: false },
      { id: "opt_bio_4_28_c", text: "২৪টি", isCorrect: true },
      { id: "opt_bio_4_28_d", text: "৩৮টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২৪টি।",
      coreConcept: "ক্রেবস চক্রে তৈরি হয়: ২ GTP (= ২ ATP) + ৬ NADH (= ১৮ ATP) + ২ FADH₂ (= ৪ ATP) = মোট ২৪টি ATP।",
      distractorAnalysis: {
        opt_bio_4_28_a: "৮টি ATP আসে গ্লাইকোলাইসিস থেকে।",
        opt_bio_4_28_b: "৬টি ATP আসে অ্যাসিটাইল কো-এ সৃষ্টি থেকে।",
        opt_bio_4_28_d: "৩৮টি হলো সবাত শ্বসনের সর্বমোট ATP।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫",
        pageNumber: 79
      }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_29",
    topicId: "top_ssc_biology_ch4_5",
    type: "MCQ",
    stem: "অঙ্কুরিত ছোলা বীজের শ্বসন পরীক্ষায় জীবন্ত বীজের ফ্লাস্কে রাখা থার্মোমিটারের পারদ স্তম্ভ উপরে ওঠে কেন?",
    options: [
      { id: "opt_bio_4_29_a", text: "বীজ পানি শোষণ করে ফুলে ওঠায়", isCorrect: false },
      { id: "opt_bio_4_29_b", text: "শ্বসনে তাপশক্তি নির্গত হওয়ায়", isCorrect: true },
      { id: "opt_bio_4_29_c", text: "বাতাস থেকে অক্সিজেন প্রবেশ করায়", isCorrect: false },
      { id: "opt_bio_4_29_d", text: "ফ্লাস্কের কাচ তাপ শোষণ করায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শ্বসনে তাপশক্তি নির্গত হওয়ায়।",
      coreConcept: "অঙ্কুরিত ছোলা সজীব, তাই এতে শ্বসন চলতে থাকে। শ্বসনে খাদ্যের শক্তির একটি অংশ তাপ হিসেবে বের হয় এবং থার্মোমিটারের তাপমাত্রা বাড়ে (পৃষ্ঠা ৮১)।",
      distractorAnalysis: {
        opt_bio_4_29_a: "পানি শোষণ তাপ বাড়ায় না।",
        opt_bio_4_29_c: "অক্সিজেন তাপ বৃদ্ধি করে না।",
        opt_bio_4_29_d: "থার্মোফ্লাস্ক তাপ অপরিবাহী।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫",
        pageNumber: 81
      }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_30",
    topicId: "top_ssc_biology_ch4_5",
    type: "CQ_CREATIVE",
    stem: "শিক্ষক বোর্ডে একটি ছক আঁকলেন:\n\nধাপ X (সাইটোপ্লাজম): ১ অণু গ্লুকোজ → ২ অণু যৌগ P + নিট ২টি ATP + ২ অণু যৌগ Q\n\nধাপ Y (মাইটোকন্ড্রিয়া): ২ অণু P → অ্যাসিটাইল কো-এ → ক্রেবস চক্র → মোট ৩০টি ATP-র সমতুল্য শক্তি\n\nশিক্ষক বললেন, “Q জারিত হলে আরও ৬টি ATP হয়। তাই পুরো প্রক্রিয়ায় মোট ৩৮টি ATP পাওয়া যায়।”",
    options: null,
    explanation: {
      directAnswer: "গ: X থেকে ৮টি এবং Y থেকে ৬ + ২৪ = ৩০টি, মোট ৩৮টি ATP। ঘ: মাইটোকন্ড্রিয়া না থাকলে গ্লাইকোলাইসিসের নিট ২টি ATP-ই পাওয়া যেত, অর্থাৎ শক্তি প্রায় ৯৫% কমে যেত।",
      coreConcept: "সবাত শ্বসনের ধারাবাহিক ধাপসমূহ এবং ১ অণু গ্লুকোজ থেকে ৩৮টি ATP উৎপাদনের সামগ্রিক হিসাব।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫",
        pageNumber: 78
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "গ্লুকোজ থেকে দুই অণু পাইরুভিক এসিড হওয়ার কথা লিখলে ১" },
      kha: { mark: 2, criteria: "প্রথম উৎপন্ন যৌগ সাইট্রিক এসিড বললে ১; চক্রাকারে ফিরে আসার ব্যাখ্যায় ১" },
      ga: { mark: 3, criteria: "X-এর ৮টি ১; অ্যাসিটাইল কো-এ-র ৬টি ১; ক্রেবস চক্রের ২৪টি ও মোট ৩৮ ১" },
      gha: { mark: 4, criteria: "মাইটোকন্ড্রিয়ার ধাপগুলো বন্ধ ১; NADH থেকে ATP না হওয়া ১; ৩৮ থেকে ২-এ নামার হিসাব ১; সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  }
];
