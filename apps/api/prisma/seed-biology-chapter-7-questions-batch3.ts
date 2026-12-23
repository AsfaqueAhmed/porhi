import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter7QuestionsBatch3: QuestionData[] = [
  {
    id: "q_bio_7_61",
    topicId: "top_ssc_biology_ch7_1",
    type: "MCQ",
    stem: "নিচের কোন উদ্ভিদে লেন্টিসেল অনুপস্থিত থাকে?",
    options: [
      {
        id: "opt_bio_7_61_a",
        text: "আম গাছ",
        isCorrect: false
      },
      {
        id: "opt_bio_7_61_b",
        text: "জাম গাছ",
        isCorrect: false
      },
      {
        id: "opt_bio_7_61_c",
        text: "ধান গাছ",
        isCorrect: true
      },
      {
        id: "opt_bio_7_61_d",
        text: "মেহগনি গাছ",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ধান গাছ।",
      coreConcept: "লেন্টিসেল থাকে পরিণত কাষ্ঠল কাণ্ডের বাকলে। ধান একবীজপত্রী বিরুৎ; এর কাণ্ডে বাকল তৈরি হয় না, তাই লেন্টিসেলও থাকে না।",
      distractorAnalysis: {
        opt_bio_7_61_a: "আম একটি বহুবর্ষজীবী কাষ্ঠল উদ্ভিদ যাতে প্রচুর লেন্টিসেল থাকে।",
        opt_bio_7_61_b: "জাম গাছে স্পষ্ট লেন্টিসেল থাকে।",
        opt_bio_7_61_d: "মেহগনি বৃক্ষে পুরু বাকল ও লেন্টিসেল বিদ্যমান।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 162
      },
      proTipShortcut: "লেন্টিসেল থাকে কাষ্ঠল বৃক্ষে, ঘাস বা বিরুৎ উদ্ভিদে নেই।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_62",
    topicId: "top_ssc_biology_ch7_1",
    type: "MCQ",
    stem: "পত্ররন্ধ্রের রক্ষীকোষের ভেতরের অবতল প্রাচীর পুরু হওয়ার মূল শারীরবৃত্তীয় তাৎপর্য কোনটি?",
    options: [
      {
        id: "opt_bio_7_62_a",
        text: "কোষ দুটি স্ফীত হলে রন্ধ্রটি সহজে উন্মুক্ত হয়",
        isCorrect: true
      },
      {
        id: "opt_bio_7_62_b",
        text: "কোষ দুটিকে চিরতরে বন্ধ রাখে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_62_c",
        text: "পানি বাষ্পীভবন পুরোপুরি বন্ধ করে দেয়",
        isCorrect: false
      },
      {
        id: "opt_bio_7_62_d",
        text: "ক্লোরোপ্লাস্টকে সুরক্ষিত রাখে",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কোষ দুটি স্ফীত হলে রন্ধ্রটি সহজে উন্মুক্ত হয়।",
      coreConcept: "পানি প্রবেশে পাতলা বাইরের প্রাচীর বাইরে প্রসারিত হয়, ফলে পুরু ভেতরের প্রাচীরটি বাইরের দিকে টান খেয়ে বেঁকে যায় এবং মাঝখানের রন্ধ্রটি খুলে যায়।",
      distractorAnalysis: {
        opt_bio_7_62_b: "রন্ধ্র চিরতরে বন্ধ থাকে না, আলোতে নিয়মিত খোলে।",
        opt_bio_7_62_c: "রন্ধ্র খোলাই হয় প্রস্বেদন ও গ্যাস বিনিময়ের সুবিধার্থে।",
        opt_bio_7_62_d: "ক্লোরোপ্লাস্টের সুরক্ষায় প্রাচীরের অসম পুরুত্ব সরাসরি সংশ্লিষ্ট নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 162
      },
      proTipShortcut: "অসম প্রাচীর পুরুত্বই পত্ররন্ধ্র খোলার মূল যান্ত্রিক চাবিকাঠি।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_63",
    topicId: "top_ssc_biology_ch7_1",
    type: "MCQ",
    stem: "সম্পূর্ণ নিমজ্জিত জলজ উদ্ভিদের ক্ষেত্রে গ্যাসীয় বিনিময় কীভাবে ঘটে?",
    options: [
      {
        id: "opt_bio_7_63_a",
        text: "কেবল কাণ্ডের লেন্টিসেল দ্বারা",
        isCorrect: false
      },
      {
        id: "opt_bio_7_63_b",
        text: "ত্বক দিয়ে দ্রবীভূত গ্যাসের ব্যাপনে",
        isCorrect: true
      },
      {
        id: "opt_bio_7_63_c",
        text: "পত্ররন্ধ্র দিয়ে বাতাসের সাথে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_63_d",
        text: "কোনো গ্যাসীয় বিনিময় ঘটে না",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ত্বক দিয়ে দ্রবীভূত গ্যাসের ব্যাপনে।",
      coreConcept: "নিমজ্জিত উদ্ভিদে কিউটিকল ও কার্যকরী পত্ররন্ধ্র থাকে না; এদের পাতলা বহিত্বকীয় কোষের মাধ্যমে পানিতে দ্রবীভূত $O_2$ ও $CO_2$-এর ব্যাপন ঘটে।",
      distractorAnalysis: {
        opt_bio_7_63_a: "জলজ উদ্ভিদে কাষ্ঠল কাণ্ড ও লেন্টিসেল থাকে না।",
        opt_bio_7_63_c: "নিমজ্জিত উদ্ভিদে কার্যকরী পত্ররন্ধ্র থাকে না।",
        opt_bio_7_63_d: "সব সজীব উদ্ভিদেরই বেঁচে থাকার জন্য গ্যাসীয় বিনিময় অপরিহার্য।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 162
      },
      proTipShortcut: "নিমজ্জিত জলজ উদ্ভিদ = বহিত্বক দিয়ে ব্যাপন।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_64",
    topicId: "top_ssc_biology_ch7_1",
    type: "MCQ",
    stem: "উদ্ভিদের মেসোফিল কোষে বায়ুমণ্ডল থেকে গ্যাস প্রবেশের গতিমুখ মূলত কিসের ওপর নির্ভর করে?",
    options: [
      {
        id: "opt_bio_7_64_a",
        text: "মাটির খনিজ লবণের ঘনত্বের ওপর",
        isCorrect: false
      },
      {
        id: "opt_bio_7_64_b",
        text: "গ্যাসের ঘনত্বের পার্থক্যের ওপর",
        isCorrect: true
      },
      {
        id: "opt_bio_7_64_c",
        text: "উদ্ভিদের উচ্চতার ওপর",
        isCorrect: false
      },
      {
        id: "opt_bio_7_64_d",
        text: "মূলরোমের দৈর্ঘ্যের ওপর",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গ্যাসের ঘনত্বের পার্থক্যের ওপর।",
      coreConcept: "ব্যাপন সর্বদা উচ্চ ঘনত্বের স্থান থেকে নিম্ন ঘনত্বের স্থানে ঘটে। পাতা বা বায়ুমণ্ডলে যে গ্যাসের ঘনত্ব বেশি থাকে, তা কম ঘনত্বের অঞ্চলের দিকে ব্যাপিত হয়।",
      distractorAnalysis: {
        opt_bio_7_64_a: "খনিজ লবণ মূল দিয়ে গৃহীত হয়, পাতার গ্যাস ব্যাপন নির্ধারণ করে না।",
        opt_bio_7_64_c: "উদ্ভিদের উচ্চতা ব্যাপনের দিক নিয়ন্ত্রণ করে না।",
        opt_bio_7_64_d: "মূলরোম মাটির সাথে সম্পর্কিত, পাতার মেসোফিলের সাথে নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 162
      },
      proTipShortcut: "ব্যাপনের দিক = উচ্চ ঘনত্ব → নিম্ন ঘনত্ব।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_65",
    topicId: "top_ssc_biology_ch7_1",
    type: "MCQ",
    stem: "স্থলজ বিষমপৃষ্ঠ (Dorsiventral) পাতার ক্ষেত্রে পত্ররন্ধ্র প্রধানত কোথায় বেশি থাকে?",
    options: [
      {
        id: "opt_bio_7_65_a",
        text: "পাতার ঊর্ধ্বত্বকে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_65_b",
        text: "পাতার নিম্নত্বকে",
        isCorrect: true
      },
      {
        id: "opt_bio_7_65_c",
        text: "পাতার বোঁটায়",
        isCorrect: false
      },
      {
        id: "opt_bio_7_65_d",
        text: "পত্রশীর্ষে",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পাতার নিম্নত্বকে।",
      coreConcept: "অধিকাংশ দ্বিবীজপত্রী বিষমপৃষ্ঠ পাতার নিম্নত্বকে প্রচুর পত্ররন্ধ্র থাকে, যা অতিরিক্ত প্রস্বেদন রোধ করে কার্যকর গ্যাসীয় বিনিময় নিশ্চিত করে।",
      distractorAnalysis: {
        opt_bio_7_65_a: "ভাসমান জলজ পাতার ঊর্ধ্বত্বকে থাকে, বিষমপৃষ্ঠ স্থলজ পাতার নিম্নত্বকে বেশি থাকে।",
        opt_bio_7_65_c: "পাতার বোঁটায় পত্ররন্ধ্র নগণ্য।",
        opt_bio_7_65_d: "পত্রশীর্ষে হাইডাথোড থাকতে পারে, পত্ররন্ধ্র বেশি থাকে নিম্নত্বকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 162
      },
      proTipShortcut: "স্থলজ পাতা = নিম্নত্বকে বেশি পত্ররন্ধ্র (প্রস্বেদন বাঁচাতে)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_66",
    topicId: "top_ssc_biology_ch7_2",
    type: "MCQ",
    stem: "স্বরযন্ত্রের (Larynx) উপরিভাগে অবস্থিত তরুণাস্থিময় উপজিহ্বা বা ঢাকনাকে কী বলে?",
    options: [
      {
        id: "opt_bio_7_66_a",
        text: "গলবিল",
        isCorrect: false
      },
      {
        id: "opt_bio_7_66_b",
        text: "এপিগ্লটিস",
        isCorrect: true
      },
      {
        id: "opt_bio_7_66_c",
        text: "ভোকাল কর্ড",
        isCorrect: false
      },
      {
        id: "opt_bio_7_66_d",
        text: "আলাজিহ্বা",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এপিগ্লটিস।",
      coreConcept: "এপিগ্লটিস হলো একটি স্থিতিস্থাপক তরুণাস্থিময় উপজিহ্বা যা খাদ্য গিলার সময় স্বরযন্ত্রের প্রবেশমুখ ঢেকে রাখে।",
      distractorAnalysis: {
        opt_bio_7_66_a: "গলবিল হলো মুখগহ্বরের পেছনের নালি।",
        opt_bio_7_66_c: "ভোকাল কর্ড স্বরযন্ত্রের ভেতরের শব্দ উৎপাদক পর্দা।",
        opt_bio_7_66_d: "আলাজিহ্বা (Soft palate) খাদ্য গেলার সময় নাসাপথের পশ্চাৎপথ বন্ধ করে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 164
      },
      proTipShortcut: "স্বরযন্ত্রের ঢাকনা = এপিগ্লটিস।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_67",
    topicId: "top_ssc_biology_ch7_2",
    type: "MCQ",
    stem: "ফুসফুসের অভ্যন্তরে ব্রঙ্কাস বারবার সূক্ষ্ম শাখায় বিভক্ত হয়ে যে জটিল বৃক্ষের মতো কাঠামো গঠন করে তাকে কী বলে?",
    options: [
      {
        id: "opt_bio_7_67_a",
        text: "ব্রঙ্কিয়াল ট্রি",
        isCorrect: true
      },
      {
        id: "opt_bio_7_67_b",
        text: "ট্রাকিয়াল রিং",
        isCorrect: false
      },
      {
        id: "opt_bio_7_67_c",
        text: "মেসেন্টারি",
        isCorrect: false
      },
      {
        id: "opt_bio_7_67_d",
        text: "লিম্ফ্যাটিক ডাক্ট",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ব্রঙ্কিয়াল ট্রি।",
      coreConcept: "ফুসফুসে ব্রঙ্কাস ক্রমান্বয়ে সেকেন্ডারি, টারশিয়ারি ব্রঙ্কাস ও অসংখ্য ব্রঙ্কিওলে বিভক্ত হয়ে উল্টানো গাছের ডালপালার মতো বিন্যাস তৈরি করে, যাকে ব্রঙ্কিয়াল ট্রি বলে।",
      distractorAnalysis: {
        opt_bio_7_67_b: "ট্রাকিয়াল রিং ট্রাকিয়ার C-আকৃতির তরুণাস্থি বলয়।",
        opt_bio_7_67_c: "মেসেন্টারি অন্ত্রকে ঝুলিয়ে রাখা পর্দা।",
        opt_bio_7_67_d: "লিম্ফ্যাটিক ডাক্ট লসিকাতন্ত্রের নালি।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 165
      },
      proTipShortcut: "ব্রঙ্কাসের ডালপালা = ব্রঙ্কিয়াল ট্রি।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_68",
    topicId: "top_ssc_biology_ch7_2",
    type: "MCQ",
    stem: "ডান ফুসফুসে মোট কতটি সেকেন্ডারি ব্রঙ্কাস প্রবেশ করে?",
    options: [
      {
        id: "opt_bio_7_68_a",
        text: "১টি",
        isCorrect: false
      },
      {
        id: "opt_bio_7_68_b",
        text: "২টি",
        isCorrect: false
      },
      {
        id: "opt_bio_7_68_c",
        text: "৩টি",
        isCorrect: true
      },
      {
        id: "opt_bio_7_68_d",
        text: "৪টি",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৩টি।",
      coreConcept: "ডান ফুসফুস ৩টি লোবে বিভক্ত হওয়ায় ডান ব্রঙ্কাসও ৩টি সেকেন্ডারি বা লোবার ব্রঙ্কাসে বিভক্ত হয়ে প্রতিটি লোবে একটি করে প্রবেশ করে।",
      distractorAnalysis: {
        opt_bio_7_68_a: "১টি হলো প্রাথমিক ডান প্রধান ব্রঙ্কাস।",
        opt_bio_7_68_b: "বাম ফুসফুসে ২টি লোব থাকায় সেখানে ২টি সেকেন্ডারি ব্রঙ্কাস প্রবেশ করে।",
        opt_bio_7_68_d: "মানুষের ফুসফুসে ৪টি লোব বিশিষ্ট ব্রঙ্কাস থাকে না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 165
      },
      proTipShortcut: "ডান ফুসফুসে ৩ লোব → ৩টি শাখা ব্রঙ্কাস।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_69",
    topicId: "top_ssc_biology_ch7_2",
    type: "MCQ",
    stem: "মানবদেহের মধ্যচ্ছদা বা ডায়াফ্রামের সংকোচন নিয়ন্ত্রণকারী স্নায়ুর নাম কী?",
    options: [
      {
        id: "opt_bio_7_69_a",
        text: "ভেগাস স্নায়ু",
        isCorrect: false
      },
      {
        id: "opt_bio_7_69_b",
        text: "ফ্রেনিক স্নায়ু",
        isCorrect: true
      },
      {
        id: "opt_bio_7_69_c",
        text: "অপটিক স্নায়ু",
        isCorrect: false
      },
      {
        id: "opt_bio_7_69_d",
        text: "অডিটরি স্নায়ু",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফ্রেনিক স্নায়ু।",
      coreConcept: "গ্রীবাদেশীয় সুষুম্না স্নায়ু (C3–C5) থেকে উৎপন্ন ফ্রেনিক স্নায়ু ডায়াফ্রামে উদ্দীপনা পৌঁছায়। এর উদ্দীপনায় ডায়াফ্রাম সংকুচিত হয় এবং প্রশ্বাস ঘটে।",
      distractorAnalysis: {
        opt_bio_7_69_a: "ভেগাস স্নায়ু হৃদস্পন্দন ও পরিপাকতন্ত্রে সংকেত পাঠায়।",
        opt_bio_7_69_c: "অপটিক স্নায়ু দৃষ্টির সংবেদী স্নায়ু।",
        opt_bio_7_69_d: "অডিটরি স্নায়ু শ্রবণ ও ভারসাম্যের স্নায়ু।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 166
      },
      proTipShortcut: "ডায়াফ্রাম পেশির স্নায়ু = ফ্রেনিক স্নায়ু।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_70",
    topicId: "top_ssc_biology_ch7_2",
    type: "MCQ",
    stem: "ট্রাকিয়ার ভেতরের সিলিয়াযুক্ত আবরণী কলার প্রধান কাজ কোনটি?",
    options: [
      {
        id: "opt_bio_7_70_a",
        text: "শব্দ বা ধ্বনি তৈরি করা",
        isCorrect: false
      },
      {
        id: "opt_bio_7_70_b",
        text: "শ্লেষ্মা ও ধূলিকণা বাইরে ঠেলে দেওয়া",
        isCorrect: true
      },
      {
        id: "opt_bio_7_70_c",
        text: "রক্তে অক্সিজেন ব্যাপিত হতে দেওয়া",
        isCorrect: false
      },
      {
        id: "opt_bio_7_70_d",
        text: "হিমোগ্লোবিন সংশ্লেষণ করা",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শ্লেষ্মা ও ধূলিকণা বাইরে ঠেলে দেওয়া।",
      coreConcept: "ট্রাকিয়ার সিলিয়াগুলো অনবরত ওপরের দিকে ছন্দময় স্পন্দনে কাঁপতে থাকে, ফলে শ্লেষ্মায় আটকানো ধূলিকণা গলবিলে চলে আসে এবং মানুষ কাশির মাধ্যমে তা বের করে দেয়।",
      distractorAnalysis: {
        opt_bio_7_70_a: "ধ্বনি তৈরি করে ল্যারিংসের ভোকাল কর্ড।",
        opt_bio_7_70_c: "অক্সিজেন ব্যাপিত হয় ফুসফুসের অ্যালভিওলাইতে।",
        opt_bio_7_70_d: "হিমোগ্লোবিন তৈরি হয় অস্থিমজ্জায়, বিকাশমান লোহিত কণিকার ভেতরে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 165
      },
      proTipShortcut: "ট্রাকিয়ার সিলিয়া = শ্বাসনালির ঝাড়ুদার।"
    },
    difficulty: "MEDIUM",
    boardSource: "ক্যাডেট কলেজ",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_71",
    topicId: "top_ssc_biology_ch7_3",
    type: "MCQ",
    stem: "স্বাভাবিক সুস্থ মানুষের নিঃশ্বাস বা শ্বাসত্যাগের সময় ইন্টারকোস্টাল পেশির অবস্থা কেমন থাকে?",
    options: [
      {
        id: "opt_bio_7_71_a",
        text: "তীব্র সংকুচিত থাকে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_71_b",
        text: "শিথিল অবস্থায় ফিরে আসে",
        isCorrect: true
      },
      {
        id: "opt_bio_7_71_c",
        text: "আরও প্রসারিত হয়ে টান টান থাকে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_71_d",
        text: "কোনো পরিবর্তন হয় না",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শিথিল অবস্থায় ফিরে আসে।",
      coreConcept: "স্বাভাবিক নিঃশ্বাস একটি প্যাসিভ বা নিষ্ক্রিয় প্রক্রিয়া; ইন্টারকোস্টাল পেশি শিথিল হলে পাঁজরাস্থি নিজস্ব ওজনে নিচে নেমে আসে।",
      distractorAnalysis: {
        opt_bio_7_71_a: "পেশি সংকোচন প্রশ্বাসের সময় ঘটে।",
        opt_bio_7_71_c: "নিঃশ্বাসে পেশি টান টান থাকে না, শিথিল হয়; ফলে পাঁজর নেমে আসে।",
        opt_bio_7_71_d: "প্রশ্বাসে পেশি সংকুচিত ও নিঃশ্বাসে শিথিল হয়, তাই অবস্থা বদলায়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 166
      },
      proTipShortcut: "নিঃশ্বাস = পেশির রিলাক্সেশন (শিথিলতা)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_72",
    topicId: "top_ssc_biology_ch7_3",
    type: "MCQ",
    stem: "উচ্চ পর্বতশৃঙ্গে উঠলে পর্বতারোহীদের শ্বাসকষ্ট ও শ্বাসক্রিয়ার হার দ্রুত বৃদ্ধির প্রধান কারণ কোনটি?",
    options: [
      {
        id: "opt_bio_7_72_a",
        text: "বায়ুর তাপমাত্রা অনেক বেড়ে যাওয়া",
        isCorrect: false
      },
      {
        id: "opt_bio_7_72_b",
        text: "অক্সিজেনের আংশিক চাপ কমে যাওয়া",
        isCorrect: true
      },
      {
        id: "opt_bio_7_72_c",
        text: "ফুসফুস স্থায়ীভাবে সংকুচিত হওয়া",
        isCorrect: false
      },
      {
        id: "opt_bio_7_72_d",
        text: "দেহে রক্ত চলাচল কমে যাওয়া",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অক্সিজেনের আংশিক চাপ কমে যাওয়া।",
      coreConcept: "উচ্চতায় বায়ুমণ্ডল পাতলা হওয়ায় বাতাসের সামগ্রিক চাপ ও অক্সিজেনের আংশিক চাপ কমে যায়। ফলে রক্তে অক্সিজেন ব্যাপন কমে হাইপোক্সিয়া সৃষ্টি হয় এবং শ্বাস দ্রুত হয়।",
      distractorAnalysis: {
        opt_bio_7_72_a: "পাহাড়ে তাপমাত্রা অনেক কম থাকে (ঠাণ্ডা), বেশি নয়।",
        opt_bio_7_72_c: "ফুসফুস নষ্ট হয় না, কম অক্সিজেনে কাজ করতে হিমশিম খায়।",
        opt_bio_7_72_d: "উচ্চতায় রক্ত চলাচল কমে না; বরং হৃৎস্পন্দন বেড়ে যায়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 166
      },
      proTipShortcut: "উচ্চতা বৃদ্ধি → বায়ুর চাপ হ্রাস → $pO_2$ হ্রাস → শ্বাসকষ্ট।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_73",
    topicId: "top_ssc_biology_ch7_3",
    type: "MCQ",
    stem: "রক্তের কোন উপাদানের ঘনত্বের প্রতি মস্তিষ্কের শ্বসনকেন্দ্র (মেডুলা) সবচেয়ে বেশি সংবেদনশীল?",
    options: [
      {
        id: "opt_bio_7_73_a",
        text: "অক্সিজেন ($O_2$)",
        isCorrect: false
      },
      {
        id: "opt_bio_7_73_b",
        text: "কার্বন ডাই-অক্সাইড ($CO_2$)",
        isCorrect: true
      },
      {
        id: "opt_bio_7_73_c",
        text: "নাইট্রোজেন ($N_2$)",
        isCorrect: false
      },
      {
        id: "opt_bio_7_73_d",
        text: "গ্লুকোজ",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কার্বন ডাই-অক্সাইড ($CO_2$)।",
      coreConcept: "রক্তে $CO_2$ ও $H^+$ আয়ন বাড়লে রক্ত অম্লীয় হয়। মেডুলার কেমোরিসেপ্টর এই পরিবর্তনের প্রতি অত্যন্ত সংবেদনশীল হওয়ায় তাৎক্ষণিক শ্বাসক্রিয়ার হার বাড়িয়ে $CO_2$ বের করে দেয়।",
      distractorAnalysis: {
        opt_bio_7_73_a: "অক্সিজেনের প্রতি সংবেদনশীলতা অপেক্ষাকৃত গৌণ।",
        opt_bio_7_73_c: "নাইট্রোজেন গ্যাস রক্তে নিষ্ক্রিয় থাকে।",
        opt_bio_7_73_d: "গ্লুকোজ নিয়ন্ত্রণ করে অগ্ন্যাশয়ের ইনসুলিন।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 166
      },
      proTipShortcut: "শ্বাসক্রিয়ার প্রধান তাগিদদাতা = রক্তে $CO_2$ এর বৃদ্ধি।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_74",
    topicId: "top_ssc_biology_ch7_3",
    type: "MCQ",
    stem: "বিশ্রামরত অবস্থায় সুস্থ নবজাতক শিশুর প্রতি মিনিটে স্বাভাবিক শ্বাসক্রিয়ার হার প্রায় কত?",
    options: [
      {
        id: "opt_bio_7_74_a",
        text: "১০–১২ বার",
        isCorrect: false
      },
      {
        id: "opt_bio_7_74_b",
        text: "১৪–১৮ বার",
        isCorrect: false
      },
      {
        id: "opt_bio_7_74_c",
        text: "৩০–৬০ বার",
        isCorrect: true
      },
      {
        id: "opt_bio_7_74_d",
        text: "৮০–৯০ বার",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৩০–৬০ বার।",
      coreConcept: "নবজাতকের বিপাকীয় হার প্রাপ্তবয়স্কদের চেয়ে বেশি এবং ফুসফুস ছোট। তাই বিশ্রামে তাদের শ্বাসের হার মিনিটে প্রায় ৩০ থেকে ৬০ বার; বয়স বাড়ার সাথে সাথে হার কমে।",
      distractorAnalysis: {
        opt_bio_7_74_a: "১০–১২ বার প্রাপ্তবয়স্কদেরও নিচের অস্বাভাবিক হার।",
        opt_bio_7_74_b: "১৪–১৮ বার সুস্থ প্রাপ্তবয়স্ক মানুষের হার।",
        opt_bio_7_74_d: "৮০–৯০ বার নবজাতকের জন্যও অস্বাভাবিক দ্রুত।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 166
      },
      proTipShortcut: "শ্বাসহার: প্রাপ্তবয়স্ক ১৪–১৮ বার, নবজাতক ৩০–৬০ বার।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_75",
    topicId: "top_ssc_biology_ch7_3",
    type: "MCQ",
    stem: "মুখে মুখ লাগিয়ে কৃত্রিম শ্বাস দিলে রোগী উদ্ধারকারীর যে নিঃশ্বাসের বাতাস পায়, তাতে অক্সিজেন থাকে প্রায় কত শতাংশ?",
    options: [
      {
        id: "opt_bio_7_75_a",
        text: "০%",
        isCorrect: false
      },
      {
        id: "opt_bio_7_75_b",
        text: "১৬%",
        isCorrect: true
      },
      {
        id: "opt_bio_7_75_c",
        text: "১০০%",
        isCorrect: false
      },
      {
        id: "opt_bio_7_75_d",
        text: "৫০%",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১৬%।",
      coreConcept: "মানুষের নিঃশ্বাসের বাতাসে প্রায় ১৬% অক্সিজেন অবশিষ্ট থাকে। তাই উদ্ধারকারীর নিঃশ্বাসের বাতাস রোগীর ফুসফুসে প্রবেশ করালে তা রক্তের হিমোগ্লোবিনকে বাঁচিয়ে রাখতে যথেষ্ট।",
      distractorAnalysis: {
        opt_bio_7_75_a: "নিঃশ্বাসের বাতাসে অক্সিজেন শূন্য হয় না; প্রশ্বাসের প্রায় ২১% থেকে কমে প্রায় ১৬% হয়।",
        opt_bio_7_75_c: "১০০% অক্সিজেন কেবল মেডিকেল সিলিন্ডারে থাকে।",
        opt_bio_7_75_d: "বায়ুমণ্ডলেই অক্সিজেন প্রায় ২১%, তাই নিঃশ্বাসে ৫০% থাকতে পারে না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 166
      },
      proTipShortcut: "অক্সিজেন: প্রশ্বাসে প্রায় ২১%, নিঃশ্বাসে প্রায় ১৬%।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_76",
    topicId: "top_ssc_biology_ch7_4",
    type: "MCQ",
    stem: "প্রাপ্তবয়স্ক একজন সুস্থ মানুষের উভয় ফুসফুসের অ্যালভিওলাই সমূহের সম্মিলিত মোট ব্যাপন ক্ষেত্রফল প্রায় কত?",
    options: [
      {
        id: "opt_bio_7_76_a",
        text: "১–২ বর্গমিটার",
        isCorrect: false
      },
      {
        id: "opt_bio_7_76_b",
        text: "১০–১৫ বর্গমিটার",
        isCorrect: false
      },
      {
        id: "opt_bio_7_76_c",
        text: "৭০–৮০ বর্গমিটার",
        isCorrect: true
      },
      {
        id: "opt_bio_7_76_d",
        text: "৫০০ বর্গমিটার",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৭০–৮০ বর্গমিটার।",
      coreConcept: "ফুসফুসের কোটি কোটি অ্যালভিওলাই একসাথে বিছিয়ে দিলে প্রায় ৭০–৮০ বর্গমিটার জায়গা জুড়ে থাকবে। এত বড় তলের কারণেই অল্প সময়ে প্রচুর গ্যাস ব্যাপিত হতে পারে।",
      distractorAnalysis: {
        opt_bio_7_76_a: "১.৫–২ বর্গমিটার মানুষের বহিত্বকের ক্ষেত্রফল।",
        opt_bio_7_76_b: "১০–১৫ বর্গমিটার অ্যালভিওলাইয়ের তুলনায় অত্যন্ত কম।",
        opt_bio_7_76_d: "৫০০ বর্গমিটার অবাস্তব অত্যধিক মান।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 166
      },
      proTipShortcut: "অ্যালভিওলাই ক্ষেত্রফল = ৭০–৮০ বর্গমিটার (বিশাল ব্যাপন তল)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_77",
    topicId: "top_ssc_biology_ch7_4",
    type: "MCQ",
    stem: "অ্যালভিওলাস ও রক্ত কৈশিক নালির মধ্যকার ব্যাপন ঝিল্লির বেধ অত্যন্ত পাতলা হওয়ায় গ্যাসীয় বিনিময়ে কী সুবিধা হয়?",
    options: [
      {
        id: "opt_bio_7_77_a",
        text: "$O_2$ ও $CO_2$ দ্রুত ব্যাপিত হয়",
        isCorrect: true
      },
      {
        id: "opt_bio_7_77_b",
        text: "লোহিত কণিকা বাতাসে বেরিয়ে আসে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_77_c",
        text: "গ্যাসীয় বিনিময় ধীর হয়ে যায়",
        isCorrect: false
      },
      {
        id: "opt_bio_7_77_d",
        text: "ফুসফুস ভারী হয়ে যায়",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: $O_2$ ও $CO_2$ দ্রুত ব্যাপিত হয়।",
      coreConcept: "অ্যালভিওলাস ও কৈশিক নালি দুটোরই প্রাচীর পাতলা। তাই গ্যাসের অণুকে অল্প পথ পাড়ি দিতে হয় এবং ব্যাপন খুব দ্রুত ঘটে।",
      distractorAnalysis: {
        opt_bio_7_77_b: "সুস্থ শ্বসন ঝিল্লি ভেদ করে রক্তকণিকা বের হয় না।",
        opt_bio_7_77_c: "প্রাচীর পাতলা হলে ব্যাপনের পথ ছোট হয়, তাই বিনিময় ধীর নয়, দ্রুত হয়।",
        opt_bio_7_77_d: "ঝিল্লি পাতলা হলে ফুসফুস হালকা ও স্থিতিস্থাপক থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 166
      },
      proTipShortcut: "পথ যত ছোট, ব্যাপন তত দ্রুত।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_78",
    topicId: "top_ssc_biology_ch7_4",
    type: "MCQ",
    stem: "১০০ মিলিলিটার সুস্থ ধমনি রক্তে স্বাভাবিক হিমোগ্লোবিন সর্বোচ্চ প্রায় কতটুকু অক্সিজেন বহন করতে পারে?",
    options: [
      {
        id: "opt_bio_7_78_a",
        text: "২ মিলিলিটার",
        isCorrect: false
      },
      {
        id: "opt_bio_7_78_b",
        text: "১৯–২০ মিলিলিটার",
        isCorrect: true
      },
      {
        id: "opt_bio_7_78_c",
        text: "৫০ মিলিলিটার",
        isCorrect: false
      },
      {
        id: "opt_bio_7_78_d",
        text: "১০০ মিলিলিটার",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১৯–২০ মিলিলিটার।",
      coreConcept: "১০০ মিলি রক্তে প্রায় ১৫ গ্রাম হিমোগ্লোবিন থাকে। প্রতি গ্রাম হিমোগ্লোবিন ১.৩৪ মিলি $O_2$ বাঁধে, ফলে মোট প্রায় ১৯–২০ মিলি অক্সিজেন পরিবাহিত হয়।",
      distractorAnalysis: {
        opt_bio_7_78_a: "২ মিলি হলো ভৌত দ্রবণের সামান্য অংশ।",
        opt_bio_7_78_c: "৫০ মিলি স্বাভাবিক রক্তের ক্ষমতার বাইরে।",
        opt_bio_7_78_d: "১০০ মিলি রক্তে ১০০ মিলি গ্যাস থাকা শারীরবৃত্তীয়ভাবে অসম্ভব।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 167
      },
      proTipShortcut: "১০০ মিলি রক্ত $\\approx$ ২০ মিলি $O_2$ বাহক।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_79",
    topicId: "top_ssc_biology_ch7_4",
    type: "MCQ",
    stem: "টিস্যু কোষে গিয়ে অক্সিহিমোগ্লোবিন বিয়োজিত হয়ে মুক্ত অক্সিজেন ত্যাগ করার মূল উদ্দীপক কোনটি?",
    options: [
      {
        id: "opt_bio_7_79_a",
        text: "কোষে $O_2$-এর কম আংশিক চাপ",
        isCorrect: true
      },
      {
        id: "opt_bio_7_79_b",
        text: "কোষের কম তাপমাত্রা",
        isCorrect: false
      },
      {
        id: "opt_bio_7_79_c",
        text: "কোষে রক্তপ্রবাহ বন্ধ হওয়া",
        isCorrect: false
      },
      {
        id: "opt_bio_7_79_d",
        text: "কোষে $CO_2$-এর অভাব",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কোষে $O_2$-এর কম আংশিক চাপ।",
      coreConcept: "কোষে শ্বসনে অক্সিজেন খরচ হয় বলে সেখানে $pO_2$ কম (প্রায় ৪০ mmHg) এবং $CO_2$ বেশি থাকে। তাই অক্সিহিমোগ্লোবিন ভেঙে অক্সিজেন মুক্ত হয় ও ব্যাপনে কোষে যায়।",
      distractorAnalysis: {
        opt_bio_7_79_b: "তাপমাত্রা বৃদ্ধি বরং অক্সিজেন ছাড়তে সাহায্য করে।",
        opt_bio_7_79_c: "রক্ত প্রবাহ সচল থাকে।",
        opt_bio_7_79_d: "কোষে শ্বসনের ফলে $CO_2$ বরং বেশি থাকে, যা অক্সিজেন ছাড়তে সাহায্য করে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 167
      },
      proTipShortcut: "কোষে কম $pO_2$ → অক্সিহিমোগ্লোবিন বিয়োজন → অক্সিজেন সরবরাহ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_80",
    topicId: "top_ssc_biology_ch7_4",
    type: "MCQ",
    stem: "ফুসফুসে পৌঁছে রক্তের বাইকার্বনেট থেকে $CO_2$ কীভাবে মুক্ত হয়?",
    options: [
      {
        id: "opt_bio_7_80_a",
        text: "কার্বনিক এসিড হয়ে ভেঙে $CO_2$ ও পানি দেয়",
        isCorrect: true
      },
      {
        id: "opt_bio_7_80_b",
        text: "হিমোগ্লোবিনের লৌহের সাথে যুক্ত হয়ে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_80_c",
        text: "গ্লুকোজের সাথে জারিত হয়ে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_80_d",
        text: "রক্তরসের প্রোটিনের সাথে যুক্ত হয়ে",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কার্বনিক এসিড হয়ে ভেঙে $CO_2$ ও পানি দেয়।",
      coreConcept: "ফুসফুসে $pCO_2$ কম থাকায় $H^+ + HCO_3^- \\rightleftharpoons H_2CO_3 \\rightleftharpoons H_2O + CO_2$ বিক্রিয়াটি বাম থেকে ডানে ঘটে এবং মুক্ত $CO_2$ অ্যালভিওলাসে ব্যাপিত হয়।",
      distractorAnalysis: {
        opt_bio_7_80_b: "হিমোগ্লোবিনের লৌহের সাথে যুক্ত হয় অক্সিজেন, বাইকার্বনেট নয়।",
        opt_bio_7_80_c: "গ্লুকোজের জারণে কোষে $CO_2$ তৈরি হয়; ফুসফুসে বাইকার্বনেট এভাবে ভাঙে না।",
        opt_bio_7_80_d: "প্রোটিনের সাথে যুক্ত হলে $CO_2$ মুক্ত হতো না, বরং আটকে থাকত।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 168
      },
      proTipShortcut: "ফুসফুসে: বাইকার্বনেট → $H_2CO_3$ → $CO_2$ (নিঃশ্বাসে ত্যাগ)।"
    },
    difficulty: "HARD",
    boardSource: "ক্যাডেট কলেজ",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_81",
    topicId: "top_ssc_biology_ch7_5",
    type: "MCQ",
    stem: "হাঁপানি (Asthma) রোগীর তাৎক্ষণিক তীব্র শ্বাসকষ্ট দূর করতে ব্যবহৃত ইনহেলারে কোন ধরনের ওষুধ থাকে?",
    options: [
      {
        id: "opt_bio_7_81_a",
        text: "ব্রঙ্কোডাইলেটর",
        isCorrect: true
      },
      {
        id: "opt_bio_7_81_b",
        text: "ঘুমের ওষুধ",
        isCorrect: false
      },
      {
        id: "opt_bio_7_81_c",
        text: "অ্যান্টিবায়োটিক",
        isCorrect: false
      },
      {
        id: "opt_bio_7_81_d",
        text: "প্যারাসিটামল",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ব্রঙ্কোডাইলেটর।",
      coreConcept: "ইনহেলারের ব্রঙ্কোডাইলেটর ওষুধ (যেমন সালবিউটামল) সরাসরি ফুসফুসে পৌঁছে কয়েক মিনিটের মধ্যে স্প্যাজম হওয়া পেশিকে প্রসারিত করে শ্বাসপ্রশ্বাস স্বাভাবিক করে।",
      distractorAnalysis: {
        opt_bio_7_81_b: "ঘুমের ওষুধ শ্বাসক্রিয়া আরও কমিয়ে দিতে পারে, শ্বাসনালি খোলে না।",
        opt_bio_7_81_c: "অ্যান্টিবায়োটিক ব্যাকটেরিয়া মারে; অ্যাজমা জীবাণুঘটিত নয়।",
        opt_bio_7_81_d: "প্যারাসিটামল জ্বর ও ব্যথা কমায়, শ্বাসনালি খোলে না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 170
      },
      proTipShortcut: "ইনহেলার = ব্রঙ্কোডাইলেটর (শ্বাসনালি প্রসারক)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_82",
    topicId: "top_ssc_biology_ch7_5",
    type: "MCQ",
    stem: "নিচের কোন রোগটি বায়ুবাহিত ড্রপলেটের মাধ্যমে সরাসরি এক ব্যক্তি থেকে অন্য ব্যক্তিতে সংক্রমিত হতে পারে?",
    options: [
      {
        id: "opt_bio_7_82_a",
        text: "হাঁপানি বা অ্যাজমা",
        isCorrect: false
      },
      {
        id: "opt_bio_7_82_b",
        text: "যক্ষ্মা",
        isCorrect: true
      },
      {
        id: "opt_bio_7_82_c",
        text: "ফুসফুসের ক্যান্সার",
        isCorrect: false
      },
      {
        id: "opt_bio_7_82_d",
        text: "ধূমপানজনিত কাশি",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: যক্ষ্মা (Tuberculosis)।",
      coreConcept: "যক্ষ্মা একটি বায়ুবাহিত সংক্রামক রোগ। রোগীর কাশি, হাঁচি বা কফের সাথে জীবাণু বাতাসে ছড়ায় এবং প্রশ্বাসের সাথে সুস্থ মানুষের দেহে ঢোকে।",
      distractorAnalysis: {
        opt_bio_7_82_a: "হাঁপানি সংক্রামক নয়, অ্যালার্জিজনিত।",
        opt_bio_7_82_c: "ক্যান্সার কোনো ছোঁয়াচে বা জীবাণুঘটিত রোগ নয়।",
        opt_bio_7_82_d: "এটি ধোঁয়ায় শ্বাসনালির ক্ষতির কারণে হয়, জীবাণু দিয়ে ছড়ায় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩",
        pageNumber: 172
      },
      proTipShortcut: "যক্ষ্মা = বায়ুবাহিত সংক্রামক ব্যাকটেরিয়া।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_83",
    topicId: "top_ssc_biology_ch7_5",
    type: "MCQ",
    stem: "ফুসফুসের ক্যান্সারের প্রাথমিক নির্ণয় ও শনাক্তকরণে কোন পরীক্ষাটি সর্বাধিক প্রচলিত?",
    options: [
      {
        id: "opt_bio_7_83_a",
        text: "বুকের এক্স-রে ও সিটি স্ক্যান",
        isCorrect: true
      },
      {
        id: "opt_bio_7_83_b",
        text: "রক্তের গ্লুকোজ পরীক্ষা",
        isCorrect: false
      },
      {
        id: "opt_bio_7_83_c",
        text: "ইসিজি (ECG)",
        isCorrect: false
      },
      {
        id: "opt_bio_7_83_d",
        text: "মূত্রের রুটিন পরীক্ষা",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বুকের এক্স-রে ও সিটি স্ক্যান।",
      coreConcept: "ফুসফুসের ক্যান্সার শনাক্তে প্রাথমিকভাবে থুতু বা শ্লেষ্মা, বুকের এক্স-রে, সিটি স্ক্যান ও এমআরআই করা হয়। চূড়ান্তভাবে নিশ্চিত হতে সাইটো বা হিস্টোপ্যাথলজি পরীক্ষা লাগে।",
      distractorAnalysis: {
        opt_bio_7_83_b: "রক্তের গ্লুকোজ ডায়াবেটিসের পরীক্ষা।",
        opt_bio_7_83_c: "ইসিজি হৃদপিণ্ডের বৈদ্যুতিক তরঙ্গের পরীক্ষা।",
        opt_bio_7_83_d: "মূত্র পরীক্ষা বৃক্কের কার্যকারিতা দেখে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩",
        pageNumber: 174
      },
      proTipShortcut: "ফুসফুসের টিউমার নির্ণয় = বুকের এক্স-রে ও সিটি স্ক্যান।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_84",
    topicId: "top_ssc_biology_ch7_5",
    type: "MCQ",
    stem: "শিশুদের যক্ষ্মা প্রতিরোধে বিসিজি (BCG) টিকা শরীরের কোন অংশে প্রয়োগ করা হয়?",
    options: [
      {
        id: "opt_bio_7_84_a",
        text: "বাম বাহুর উপরের চামড়ায়",
        isCorrect: true
      },
      {
        id: "opt_bio_7_84_b",
        text: "মুখে খাওয়ার তরল হিসেবে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_84_c",
        text: "পায়ের গোড়ালির পেশিতে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_84_d",
        text: "পেটের ত্বকের নিচে",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বাম বাহুর উপরের চামড়ায়।",
      coreConcept: "বিসিজি টিকা জন্মের পর নবজাতকের বাম বাহুর উপরিভাগের চামড়ার মধ্যে (Intradermal) দেওয়া হয়। কয়েক সপ্তাহ পর সেখানে একটি ছোট দাগ বা ক্ষত চিহ্ন সৃষ্টি হয় যা স্থায়ী থাকে।",
      distractorAnalysis: {
        opt_bio_7_84_b: "মুখে খাওয়ার টিকা হলো পোলিও ও রোটাভাইরাস।",
        opt_bio_7_84_c: "পায়ের মাংসে বিসিজি দেওয়া হয় না।",
        opt_bio_7_84_d: "পেটের ত্বকে রেবিস বা ইনসুলিন দেওয়া হতে পারে, বিসিজি নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 173
      },
      proTipShortcut: "বিসিজি টিকা = বাম বাহুর চামড়ায়।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_85",
    topicId: "top_ssc_biology_ch7_1",
    type: "CQ_CREATIVE",
    stem: "মরু অঞ্চলের কোনো কোনো উদ্ভিদের পত্ররন্ধ্র পাতার ত্বকের গভীর গর্তে ডুবে থাকে। আবার শাপলার ভাসমান পাতায় পত্ররন্ধ্র থাকে শুধু উপরের ত্বকে, নিচের ত্বকে থাকে না। শিক্ষক বললেন, “পত্ররন্ধ্র দিয়ে শুধু গ্যাস নয়, জলীয় বাষ্পও বের হয়। তাই পরিবেশ অনুযায়ী এর অবস্থান বদলায়।”",
    options: null,
    explanation: {
      directAnswer: "ডুবে থাকা পত্ররন্ধ্রের গর্তে আর্দ্র বায়ু জমে বলে কম পানি হারিয়েও গ্যাসীয় বিনিময় চলে। শাপলার পাতার উপরের দিক বায়ুর সংস্পর্শে থাকে, তাই সেখানেই পত্ররন্ধ্র কাজে লাগে।",
      coreConcept: "মরুজ উদ্ভিদ (নিমজ্জিত রন্ধ্র) বনাম জলজ উদ্ভিদে পত্ররন্ধ্রের গঠন ও অভিযোজন।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 162
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "পাতার গ্যাসীয় বিনিময়ের প্রধান পথ হিসেবে পত্ররন্ধ্র লিখলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "কচি অংশে পত্ররন্ধ্র ও পরিণত কাণ্ডে লেন্টিসেল, এই পার্থক্যে ১; বাকল তৈরি হওয়ার কারণ দিলে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "গর্তে থাকলে শুষ্ক বাতাসের প্রবাহ কম লাগে ১; বাষ্প জমে পানি হারানো কমে ১; ব্যাপনে CO₂ ও O₂ তবু চলে ১।"
      },
      gha: {
        mark: 4,
        criteria: "ভাসমান পাতার দুই পৃষ্ঠের পরিবেশ ১, উপরের পত্ররন্ধ্রের সুবিধা ১, নিচে থাকলে অসুবিধা ১, মরু উদ্ভিদের সাথে তুলনা করে সিদ্ধান্ত ১।"
      },
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_86",
    topicId: "top_ssc_biology_ch7_2",
    type: "CQ_CREATIVE",
    stem: "একটি সড়ক দুর্ঘটনায় মারাত্মক আহত এক ব্যক্তির গলায় তীব্র আঘাত লাগায় তার স্বরতন্ত্রী (ভোকাল কর্ড) ক্ষতিগ্রস্ত হয় এবং তিনি আর কথা বলতে পারছিলেন না। ডাক্তার জানালেন তার শ্বাসনালির উপরিভাগের তরুণাস্থি বক্সটি ক্ষতিগ্রস্ত হলেও ভাগ্যক্রমে নিচের C-আকৃতির তরুণাস্থিময় নালিটি অক্ষত থাকায় ফুসফুসে বাতাস চলাচল বন্ধ হয়নি।",
    options: null,
    explanation: {
      directAnswer: "তরুণাস্থির বলয়যুক্ত ট্রাকিয়া খোলা থাকায় আহত ব্যক্তির ফুসফুসে বায়ু পৌঁছেছে, শুধু কণ্ঠস্বর নষ্ট হয়েছে। নাসাপথ থেকে ব্রংকাস পর্যন্ত লোম, শ্লেষ্মা, উপজিহ্বা ও পক্ষ্মল ঝিল্লি ধাপে ধাপে ফুসফুসকে রক্ষা করে।",
      coreConcept: "স্বরযন্ত্রে ধ্বনি উৎপাদন মেকানিক্স এবং শ্বাসনালির গঠনগত দৃঢ়তা ও সুরক্ষা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 164
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "স্বরযন্ত্রের অবস্থান (গলবিলের নিচে ও শ্বাসনালির উপরে) লিখলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "ভোকাল কর্ডের অবস্থান বললে ১; নিঃশ্বাসের বায়ুতে কেঁপে শব্দ হয় বললে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "অক্ষত নালিকে ট্রাকিয়া হিসেবে শনাক্ত ১; বলয়ের কারণে খোলা থাকা ১; বায়ু ব্রংকাস হয়ে ফুসফুসে পৌঁছানো ও প্রাণরক্ষা ১।"
      },
      gha: {
        mark: 4,
        criteria: "নাসাপথের কাজ ১, উপজিহ্বা ও আলাজিহ্বার কাজ ১, ট্রাকিয়া ও ব্রংকাসের পক্ষ্মল ঝিল্লির কাজ ১, আহত ব্যক্তির ক্ষেত্রে প্রয়োগ করে সিদ্ধান্ত ১।"
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_87",
    topicId: "top_ssc_biology_ch7_3",
    type: "CQ_CREATIVE",
    stem: "একটি মেডিকেল মহড়ায় দেখানো হলো, বিদ্যুৎস্পৃষ্ট হয়ে এক ব্যক্তির শ্বাসক্রিয়া বন্ধ হয়ে গেছে। উদ্ধারকারী তাকে চিৎ করে শুইয়ে বুকের মাঝখানে নির্দিষ্ট ছন্দে চাপ দিচ্ছেন এবং মাঝে মাঝে মুখে মুখ লাগিয়ে ফুঁ দিয়ে বাতাস দিচ্ছেন। কিছুক্ষণ পর রোগীর মধ্যচ্ছদা নিজে থেকেই ওঠানামা শুরু করে এবং তিনি শ্বাস ফিরে পান। প্রশিক্ষক জানালেন, নিঃশ্বাসের বাতাসেও প্রায় ১৬% অক্সিজেন থাকে।",
    options: null,
    explanation: {
      directAnswer: "ফুঁ দেওয়া বাতাস বাইরের বেশি চাপে ফুসফুস ফুলিয়ে দেয়, আর স্বাভাবিক শ্বাসে ভেতরের চাপ কমে বায়ু ঢোকে। মধ্যচ্ছদা ও পাঁজরের পেশি আবার স্নায়ুর উদ্দীপনা পেলে শ্বাসক্রিয়া নিজে থেকে চলে।",
      coreConcept: "শ্বাসক্রিয়া মেকানিক্স, বক্ষগহ্বরের কৃত্রিম চাপ সৃষ্টি এবং মস্তিষ্কের মেডুলা অবলংগাটার ভূমিকা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 166
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "বক্ষ ও উদরগহ্বর পৃথককারী পেশিময় পর্দা হিসেবে মধ্যচ্ছদার নাম লিখলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "৩–৪ মিনিটের বেশি অক্সিজেন ছাড়া বাঁচা যায় না বললে ১; কোষে শক্তি উৎপাদন বন্ধ হওয়ার কারণ দিলে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "ফুঁ দেওয়া বাতাসের চাপ বেশি হওয়া ১; ফুসফুস ও বক্ষগহ্বর প্রসারিত হওয়া ১; ফুঁ থামালে বায়ু বের হওয়া ১।"
      },
      gha: {
        mark: 4,
        criteria: "মধ্যচ্ছদার সংকোচন ও শিথিলতা ১, পাঁজরের পেশির ভূমিকা ১, স্নায়ুর উদ্দীপনার ভূমিকা ১, কৃত্রিম ও স্বাভাবিক শ্বাসের তুলনা করে সিদ্ধান্ত ১।"
      },
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_88",
    topicId: "top_ssc_biology_ch7_4",
    type: "CQ_CREATIVE",
    stem: "রক্ত পরীক্ষার রিপোর্টে দেখা গেল আনিস সাহেবের হিমোগ্লোবিনের মাত্রা মাত্র ৭ g/dL (স্বাভাবিক মান ১৩–১৫ g/dL)। তিনি সামান্য হাঁটাহাঁটি করলেই চরম ক্লান্ত হয়ে পড়েন এবং ঘন ঘন দীর্ঘশ্বাস নিতে থাকেন। ডাক্তার তাকে আয়রন সমৃদ্ধ খাদ্য এবং চিকিৎসা ব্যবস্থাপত্র দিয়ে বললেন, “হিমোগ্লোবিন কমে যাওয়ায় আপনার কোষগুলোতে প্রয়োজনীয় জ্বালানি পুড়তে পারছে না।”",
    options: null,
    explanation: {
      directAnswer: "হিমোগ্লোবিন অর্ধেকে নেমে যাওয়ায় আনিস সাহেবের কোষে কম অক্সিজেন পৌঁছায়, তাই ক্লান্তি ও ঘন শ্বাস। CO₂ রক্তরস ও লোহিত কণিকা দুই পথেই বাহিত হয় বলে তার প্রধান সমস্যা CO₂ নয়, O₂ পরিবহনে।",
      coreConcept: "অক্সিজেন পরিবহনে হিমোগ্লোবিনের অপরিহার্যতা, অক্সিহিমোগ্লোবিন গঠন এবং শারীরিক ক্লান্তি।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 167
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "লৌহ বা আয়রন লিখলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "কোষে আংশিক O₂ কম থাকার কথা বললে ১; বন্ধন হালকা ও যৌগ অস্থায়ী বলে ভেঙে যায় বললে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "হিমোগ্লোবিন কমার সাথে O₂ পরিবহনের সম্পর্ক ১; শক্তি কমে ক্লান্তি ১; ঘাটতি মেটাতে ঘন ঘন শ্বাস ১।"
      },
      gha: {
        mark: 4,
        criteria: "রক্তরসের ভূমিকা ১, লোহিত কণিকার ভূমিকা ১, ফুসফুসে CO₂ মুক্ত হওয়া ১, আনিস সাহেবের ক্ষেত্রে প্রয়োগ করে সিদ্ধান্ত ১।"
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_89",
    topicId: "top_ssc_biology_ch7_5",
    type: "CQ_CREATIVE",
    stem: "দশম শ্রেণির শিক্ষার্থী সোহেল ফুলের বাগানে বেড়াতে গিয়ে পরাগরেণুর সংস্পর্শে আসামাত্রই তার তীব্র কাশি ও শ্বাসকষ্ট শুরু হলো। তার বুক থেকে বাঁশির মতো সাঁই সাঁই শব্দ হচ্ছিল এবং সে বসে সামনের দিকে ঝুঁকে শ্বাস নিতে বাধ্য হলো। সহপাঠী দ্রুত তার পকেট থেকে ইনহেলার বের করে দিতেই সোহেল মুখে দুটি পাফ নিল এবং কিছুক্ষণ পর তার শ্বাসপ্রশ্বাস স্বাভাবিক হলো।",
    options: null,
    explanation: {
      directAnswer: "রেণুর প্রতি দেহের অতিরিক্ত প্রতিক্রিয়ায় সোহেলের শ্বাসনালি সরু হয়ে অ্যাজমার লক্ষণ দেখা দেয়। ইনহেলার নালি প্রশস্ত করে সাময়িক আরাম দেয়; দীর্ঘমেয়াদে সুস্থ থাকতে কারণগুলো এড়ানো জরুরি।",
      coreConcept: "হাঁপানি রোগের কারণ (অ্যালার্জেন), লক্ষণ (বাঁশির শব্দ/হুইজিং), ইনহেলারের কার্যকারিতা ও সচেতনতা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 169
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "অ্যাজমার বাংলা নাম হাঁপানি লিখলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "ধুলা ও রেণু অ্যাজমার উদ্দীপক বললে ১; সংস্পর্শে এলে শ্বাসনালি সরু হয়ে শ্বাসকষ্ট হয় বললে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "রেণুর প্রতি অতিরিক্ত প্রতিক্রিয়া ১; শ্বাসনালি সরু হওয়া ও শ্লেষ্মা জমা ১; শব্দ ও শ্বাসকষ্টের সাথে সম্পর্ক ১।"
      },
      gha: {
        mark: 4,
        criteria: "ইনহেলারের কাজ ১, এটি সাময়িক উপশম, নিরাময় নয় ১, অন্তত তিনটি প্রতিরোধ ব্যবস্থা ১, সোহেলের জন্য যুক্তিসহ সিদ্ধান্ত ১।"
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_90",
    topicId: "top_ssc_biology_ch7_5",
    type: "CQ_CREATIVE",
    stem: "হাসপাতালের বক্ষব্যাধি বিভাগে দুজন রোগী ভর্তি হলেন।\n\n**রোগী-১:** বয়স ৩৫; এক মাস ধরে কাশি, কাশির সাথে রক্ত, সন্ধ্যায় জ্বর ও রাতে ঘাম হয়। কফ পরীক্ষায় Mycobacterium tuberculosis জীবাণু পাওয়া গেছে।\n\n**রোগী-২:** বয়স ৬০; ৪০ বছরের ধূমপায়ী। কয়েক মাস ধরে শুকনো কাশি, দ্রুত ১৫ কেজি ওজন কমেছে, কণ্ঠস্বর ভেঙে গেছে। এক্স-রেতে ফুসফুসে টিউমারের ছায়া দেখা গেছে।",
    options: null,
    explanation: {
      directAnswer: "রোগী-১ যক্ষ্মায় আক্রান্ত; পুরো মেয়াদের ওষুধ ও সংক্রমণ রোধ জরুরি। রোগী-২-এর ফুসফুসের ক্যান্সারের প্রধান কারণ দীর্ঘ ধূমপান। প্রথমটি জীবাণুঘটিত ও সংক্রামক, দ্বিতীয়টি নয়।",
      coreConcept: "যক্ষ্মা বনাম ফুসফুসের ক্যান্সারের কারণ, লক্ষণ, ডটস চিকিৎসা পদ্ধতি এবং তামাকের ভয়াবহতা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩",
        pageNumber: 173
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "যক্ষ্মার জীবাণুর নাম Mycobacterium tuberculosis লিখলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "জীবাণু পুরোপুরি মরে না ও রোগ ফিরে আসে বললে ১; ওষুধের কার্যকারিতা কমা বা অন্যের মধ্যে ছড়ানোর ঝুঁকি বললে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "লক্ষণ ও কফ পরীক্ষা মিলিয়ে যক্ষ্মা শনাক্ত ১; চিকিৎসা ১; রোগ ছড়ানো রোধের ব্যবস্থা ১।"
      },
      gha: {
        mark: 4,
        criteria: "রোগ শনাক্ত ১, দুই রোগের কারণ ও সংক্রমণের তুলনা ১, ধূমপানের ভূমিকা ১, প্রতিরোধ বিষয়ে তুলনামূলক সিদ্ধান্ত ১।"
      },
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
