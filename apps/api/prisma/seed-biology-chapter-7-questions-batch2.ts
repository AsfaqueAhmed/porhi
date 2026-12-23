import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter7QuestionsBatch2: QuestionData[] = [
  {
    id: "q_bio_7_31",
    topicId: "top_ssc_biology_ch7_1",
    type: "MCQ",
    stem: "রাতের বেলা ঘন গাছপালায় ঘেরা ঘরে বা গাছের নিচে ঘুমালে মানুষের শ্বাসকষ্ট হতে পারে কেন?",
    options: [
      {
        id: "opt_bio_7_31_a",
        text: "উদ্ভিদ রাতে বিষাক্ত মিথেন গ্যাস তৈরি করে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_31_b",
        text: "উদ্ভিদ রাতে শ্বসনে শুধু CO₂ ত্যাগ করে",
        isCorrect: true
      },
      {
        id: "opt_bio_7_31_c",
        text: "উদ্ভিদ রাতে প্রচুর জলীয় বাষ্প ত্যাগ করে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_31_d",
        text: "উদ্ভিদের ক্লোরোপ্লাস্ট রাতে ধ্বংস হয়ে যায়",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রাতে সালোকসংশ্লেষণ হয় না; উদ্ভিদ শ্বসনে অক্সিজেন নেয় ও কার্বন ডাই-অক্সাইড ত্যাগ করে।",
      coreConcept: "রাতে আলোর অভাবে সালোকসংশ্লেষণের আলোক পর্যায় বন্ধ থাকে, তাই অক্সিজেন উৎপন্ন হয় না। কিন্তু শ্বসন দিন-রাত ২৪ ঘণ্টাই চলে। ফলে বড় গাছের নিচে রাতে অক্সিজেন কমে ও কার্বন ডাই-অক্সাইড বাড়ে।",
      distractorAnalysis: {
        opt_bio_7_31_a: "উদ্ভিদ স্বাভাবিক শ্বসনে মিথেন তৈরি করে না, $CO_2$ উৎপন্ন করে।",
        opt_bio_7_31_c: "রাতে অধিকাংশ পত্ররন্ধ্র বন্ধ থাকায় প্রস্বেদন কমে যায়; আর জলীয় বাষ্প শ্বাসকষ্টের কারণও নয়।",
        opt_bio_7_31_d: "ক্লোরোপ্লাস্ট অক্ষত থাকে; আলো না থাকায় শুধু সালোকসংশ্লেষণের আলোক পর্যায় বন্ধ থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১",
        pageNumber: 162
      },
      proTipShortcut: "রাতে: আলো নেই → সালোকসংশ্লেষণ নেই → শুধু শ্বসন ($O_2$ শোষণ, $CO_2$ নির্গমন)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_32",
    topicId: "top_ssc_biology_ch7_1",
    type: "MCQ",
    stem: "পত্ররন্ধ্রের রক্ষীকোষের স্ফীতি ও শিথিলতা মূলত কোনটির ওপর নির্ভরশীল?",
    options: [
      {
        id: "opt_bio_7_32_a",
        text: "কোষে পানির প্রবেশ ও নির্গমন",
        isCorrect: true
      },
      {
        id: "opt_bio_7_32_b",
        text: "পাতার কিউটিকলের পুরুত্ব",
        isCorrect: false
      },
      {
        id: "opt_bio_7_32_c",
        text: "জাইলেমের ট্রাকিডের ব্যাস",
        isCorrect: false
      },
      {
        id: "opt_bio_7_32_d",
        text: "মূলরোমের সংখ্যা",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কোষে পানির প্রবেশ ও নির্গমন।",
      coreConcept: "রক্ষীকোষে চিনি বা দ্রাব্য ঘনত্ব বাড়লে পানি প্রবেশ করে স্ফীত হয় এবং রন্ধ্র খোলে; পানি বেরিয়ে গেলে কোষ শিথিল হয়ে রন্ধ্র বন্ধ হয়।",
      distractorAnalysis: {
        opt_bio_7_32_b: "কিউটিকল বাষ্পীভবন কমায়, রক্ষীকোষের তাৎক্ষণিক চলন নিয়ন্ত্রণ করে না।",
        opt_bio_7_32_c: "ট্রাকিড পানি পরিবহনের পথ, রন্ধ্র নিয়ন্ত্রক নয়।",
        opt_bio_7_32_d: "মূলরোম মাটি থেকে পানি শোষণ করে, রন্ধ্রের স্ফীতির সরাসরি নিয়ন্ত্রক নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 162
      },
      proTipShortcut: "রক্ষীকোষে পানি প্রবেশ = স্ফীতি = রন্ধ্র উন্মুক্ত।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_33",
    topicId: "top_ssc_biology_ch7_1",
    type: "MCQ",
    stem: "কাষ্ঠল উদ্ভিদের লেন্টিসেল সম্পর্কে কোন উক্তিটি সত্য?",
    options: [
      {
        id: "opt_bio_7_33_a",
        text: "এটি রাতে বন্ধ থাকে এবং দিনে খোলে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_33_b",
        text: "এটি কাণ্ডের বাকলে অবস্থিত একটি স্থায়ী খোলা ছিদ্র",
        isCorrect: true
      },
      {
        id: "opt_bio_7_33_c",
        text: "এতে একজোড়া অর্ধচন্দ্রাকার রক্ষীকোষ থাকে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_33_d",
        text: "এটি কেবল একবীজপত্রী বিরুৎ উদ্ভিদে দেখা যায়",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এটি কাণ্ডের বাকলে অবস্থিত একটি স্থায়ী খোলা ছিদ্র।",
      coreConcept: "লেন্টিসেলের কোনো রক্ষীকোষ নেই, ফলে এটি দিন-রাত সর্বদা উন্মুক্ত থাকে এবং এর মাধ্যমে মৃদু গ্যাসীয় ব্যাপন ও প্রস্বেদন ঘটে।",
      distractorAnalysis: {
        opt_bio_7_33_a: "লেন্টিসেল সর্বদা খোলা থাকে, বন্ধ হতে পারে না।",
        opt_bio_7_33_c: "রক্ষীকোষ কেবল পত্ররন্ধ্রে থাকে, লেন্টিসেলে থাকে না।",
        opt_bio_7_33_d: "লেন্টিসেল পরিণত কাষ্ঠল দ্বিবীজপত্রী উদ্ভিদে তৈরি হয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 162
      },
      proTipShortcut: "লেন্টিসেল = কাণ্ডের স্থায়ী খোলা রন্ধ্র (রক্ষীকোষহীন)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_34",
    topicId: "top_ssc_biology_ch7_1",
    type: "MCQ",
    stem: "পাতার সাধারণ এপিডার্মিস কোষে নিচের কোন অঙ্গাণুটি অনুপস্থিত হলেও রক্ষীকোষে সুস্পষ্টভাবে বিদ্যমান?",
    options: [
      {
        id: "opt_bio_7_34_a",
        text: "কোষপ্রাচীর",
        isCorrect: false
      },
      {
        id: "opt_bio_7_34_b",
        text: "মাইটোকন্ড্রিয়া",
        isCorrect: false
      },
      {
        id: "opt_bio_7_34_c",
        text: "ক্লোরোপ্লাস্ট",
        isCorrect: true
      },
      {
        id: "opt_bio_7_34_d",
        text: "কোষঝিল্লি",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্লোরোপ্লাস্ট।",
      coreConcept: "পাতার বহিত্বকীয় কোষে বর্ণহীন প্লাস্টিড থাকলেও সবুজ ক্লোরোপ্লাস্ট থাকে না; কিন্তু রক্ষীকোষে প্রচুর ক্লোরোপ্লাস্ট থাকে যা খাদ্য ও চিনি তৈরি করে রন্ধ্র খোলে।",
      distractorAnalysis: {
        opt_bio_7_34_a: "সকল উদ্ভিদকোষেই সেলুলোজ নির্মিত কোষপ্রাচীর থাকে।",
        opt_bio_7_34_b: "সব সজীব উদ্ভিদকোষেই মাইটোকন্ড্রিয়া থাকে।",
        opt_bio_7_34_d: "কোষঝিল্লি প্রতিটি সজীব প্রোটোপ্লাজমকে ঘিরে রাখে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 162
      },
      proTipShortcut: "রক্ষীকোষের বিশেষ অস্ত্র = ক্লোরোপ্লাস্ট।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_35",
    topicId: "top_ssc_biology_ch7_1",
    type: "MCQ",
    stem: "ভোরবেলা ও গোধূলির মৃদু আলোতে উদ্ভিদে গ্যাসীয় বিনিময়ের ক্ষেত্রে কোনটি ঘটে?",
    options: [
      {
        id: "opt_bio_7_35_a",
        text: "সালোকসংশ্লেষণ ও শ্বসনের হার প্রায় সমান থাকে",
        isCorrect: true
      },
      {
        id: "opt_bio_7_35_b",
        text: "উদ্ভিদ কেবল অতিরিক্ত অক্সিজেন বাইরে ত্যাগ করে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_35_c",
        text: "উদ্ভিদ কেবল কার্বন ডাই-অক্সাইড গ্রহণ করে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_35_d",
        text: "শ্বসন প্রক্রিয়া পুরোপুরি বন্ধ থাকে",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সালোকসংশ্লেষণ ও শ্বসনের হার প্রায় সমান থাকে।",
      coreConcept: "ভোর ও গোধূলিতে আলোর তীব্রতা কম থাকায় সালোকসংশ্লেষণের হার শ্বসনের হারের সমান হয় (ক্ষতিপূরণ বিন্দু), ফলে নেট গ্যাসীয় বিনিময় শূন্যের কাছাকাছি হয়।",
      distractorAnalysis: {
        opt_bio_7_35_b: "মৃদু আলোতে সালোকসংশ্লেষণের অতিরিক্ত $O_2$ তৈরি হয় না।",
        opt_bio_7_35_c: "শ্বসনে উৎপন্ন $CO_2$ নিজেই সালোকসংশ্লেষণে ব্যবহৃত হয়।",
        opt_bio_7_35_d: "শ্বসন দিন-রাত সর্বদা চলে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 162
      },
      proTipShortcut: "ভোর ও গোধূলি = সালোকসংশ্লেষণ হার $\\approx$ শ্বসন হার।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_36",
    topicId: "top_ssc_biology_ch7_2",
    type: "MCQ",
    stem: "নাসাপথের কোন অংশ প্রশ্বাসের বাতাসের ধূলিকণা ও জীবাণু আটকে দেয়?",
    options: [
      {
        id: "opt_bio_7_36_a",
        text: "রোম ও মিউকাস ঝিল্লি",
        isCorrect: true
      },
      {
        id: "opt_bio_7_36_b",
        text: "অস্থির কঠিন আবরণ",
        isCorrect: false
      },
      {
        id: "opt_bio_7_36_c",
        text: "রক্তের অণুচক্রিকা",
        isCorrect: false
      },
      {
        id: "opt_bio_7_36_d",
        text: "রক্তের হিমোগ্লোবিন",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রোম ও মিউকাস ঝিল্লি।",
      coreConcept: "নাসাপথের সামনের অংশে লোম এবং পেছনের অংশে শ্লেষ্মা প্রস্তুতকারী ঝিল্লি থাকে। এরা ধূলিকণা ও জীবাণু আটকায় এবং ফুসফুসে যাওয়ার আগে বাতাসকে কিছুটা গরম ও আর্দ্র করে।",
      distractorAnalysis: {
        opt_bio_7_36_b: "অস্থি কেবল নাসাপথের কাঠামো তৈরি করে, ছাঁকনের কাজ করে না।",
        opt_bio_7_36_c: "অণুচক্রিকা রক্ত জমাট বাঁধতে সাহায্য করে।",
        opt_bio_7_36_d: "হিমোগ্লোবিন রক্তের লোহিত কণিকায় অক্সিজেন পরিবহন করে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 164
      },
      proTipShortcut: "নাসাপথ = প্রাকৃতিক এয়ার ফিল্টার (রোম + মিউকাস)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_37",
    topicId: "top_ssc_biology_ch7_2",
    type: "MCQ",
    stem: "খাদ্য ও বায়ু চলাচলের সাধারণ সংযোগস্থল কোনটি?",
    options: [
      {
        id: "opt_bio_7_37_a",
        text: "গলবিল (Pharynx)",
        isCorrect: true
      },
      {
        id: "opt_bio_7_37_b",
        text: "ট্রাকিয়া (Trachea)",
        isCorrect: false
      },
      {
        id: "opt_bio_7_37_c",
        text: "ব্রঙ্কাস (Bronchus)",
        isCorrect: false
      },
      {
        id: "opt_bio_7_37_d",
        text: "অ্যালভিওলাস (Alveolus)",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গলবিল (Pharynx)।",
      coreConcept: "গলবিল হলো মুখগহ্বর ও নাসাপথের পেছনে অবস্থিত সাধারণ পথ যা দিয়ে খাদ্য অন্ননালিতে এবং বায়ু শ্বাসনালিতে যায়।",
      distractorAnalysis: {
        opt_bio_7_37_b: "ট্রাকিয়া কেবল বায়ু পরিবহনের পথ।",
        opt_bio_7_37_c: "ব্রঙ্কাস ফুসফুসে বাতাস পৌঁছে দেয়।",
        opt_bio_7_37_d: "অ্যালভিওলাস ফুসফুসের গ্যাস বিনিময়কারী থলি।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 164
      },
      proTipShortcut: "খাদ্য ও বাতাসের জংশন = গলবিল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_38",
    topicId: "top_ssc_biology_ch7_2",
    type: "MCQ",
    stem: "ট্রাকিয়ার তরুণাস্থি বলয়গুলো পেছনের অংশে অসম্পূর্ণ বা C-আকৃতির হওয়ার প্রধান শারীরবৃত্তীয় সুবিধা কী?",
    options: [
      {
        id: "opt_bio_7_38_a",
        text: "অন্ননালি দিয়ে খাদ্য সহজে নামতে পারে",
        isCorrect: true
      },
      {
        id: "opt_bio_7_38_b",
        text: "ফুসফুস সহজে ওঠানামা করতে পারে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_38_c",
        text: "ভোকাল কর্ড সহজে স্পন্দিত হতে পারে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_38_d",
        text: "শ্বাসনালিতে রক্ত চলাচল বেড়ে যায়",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অন্ননালি দিয়ে খাদ্য সহজে নামতে পারে।",
      coreConcept: "ট্রাকিয়ার ঠিক পেছনে অন্ননালি থাকে। পেছনের অংশ নরম পেশি দিয়ে গঠিত হওয়ায় খাবার গিলার সময় অন্ননালি প্রসারিত হতে পারে কিন্তু শ্বাসনালি চুপসে যায় না।",
      distractorAnalysis: {
        opt_bio_7_38_b: "ফুসফুস বক্ষগহ্বরে থাকে, ট্রাকিয়ার তরুণাস্থির সাথে সরাসরি ওঠানামা করে না।",
        opt_bio_7_38_c: "ভোকাল কর্ড স্বরযন্ত্রে থাকে, ট্রাকিয়ার রিংয়ের সাথে সম্পর্কিত নয়।",
        opt_bio_7_38_d: "রক্ত চলাচলের সাথে তরুণাস্থির C-আকৃতির সংযোগ নেই।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 165
      },
      proTipShortcut: "ট্রাকিয়ার পেছনে অন্ননালি → প্রসারণের জন্য C-রিং।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_39",
    topicId: "top_ssc_biology_ch7_2",
    type: "MCQ",
    stem: "প্লুরা পর্দার দুই স্তরের মধ্যবর্তী তরলের নাম কী এবং এর কাজ কী?",
    options: [
      {
        id: "opt_bio_7_39_a",
        text: "সেরাস রস; ফুসফুসের ঘর্ষণ কমায়",
        isCorrect: true
      },
      {
        id: "opt_bio_7_39_b",
        text: "সাইনোভিয়াল রস; অস্থিসন্ধিকে পিচ্ছিল করে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_39_c",
        text: "সেরিব্রোস্পাইনাল ফ্লুইড; মস্তিষ্ককে পুষ্টি দেয়",
        isCorrect: false
      },
      {
        id: "opt_bio_7_39_d",
        text: "পিত্তরস; চর্বি পরিপাক করে",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সেরাস রস; ফুসফুসের ঘর্ষণ কমায়।",
      coreConcept: "প্লুরার দুই স্তরের মাঝে সেরাস ফ্লুইড থাকে যা শ্বাসপ্রশ্বাসের সময় ফুসফুস ও বক্ষপিঞ্জরের ঘর্ষণ রোধ করে।",
      distractorAnalysis: {
        opt_bio_7_39_b: "সাইনোভিয়াল রস সাইনোভিয়াল অস্থিসন্ধিতে থাকে।",
        opt_bio_7_39_c: "সেরিব্রোস্পাইনাল ফ্লুইড (CSF) মস্তিষ্ক ও সুষুম্নাকাণ্ডে থাকে।",
        opt_bio_7_39_d: "পিত্তরস যকৃত তৈরি করে এবং পিত্তথলিতে থাকে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 166
      },
      proTipShortcut: "প্লুরা রস = সেরাস রস = ফুসফুসের ঘর্ষণনাশক।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_40",
    topicId: "top_ssc_biology_ch7_2",
    type: "MCQ",
    stem: "মানুষের বাম ফুসফুসে খণ্ড বা লোব সংখ্যা ২টি হওয়ার শারীরবৃত্তীয় কারণ কোনটি?",
    options: [
      {
        id: "opt_bio_7_40_a",
        text: "হৃৎপিণ্ড কিছুটা বাম দিকে থাকে বলে",
        isCorrect: true
      },
      {
        id: "opt_bio_7_40_b",
        text: "বাম ফুসফুস কম অক্সিজেন গ্রহণ করে বলে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_40_c",
        text: "বাম ফুসফুসে অ্যালভিওলাই নেই বলে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_40_d",
        text: "বাম ব্রঙ্কাস শাখাহীন থাকে বলে",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হৃৎপিণ্ড কিছুটা বাম দিকে থাকে বলে।",
      coreConcept: "হৃদপিণ্ড বুকের মাঝখানে থেকে কিছুটা বাম দিকে হেলে অবস্থান করায় বাম ফুসফুসের জন্য জায়গা কম থাকে, ফলে এটি মাত্র ২টি লোবে গঠিত হয়।",
      distractorAnalysis: {
        opt_bio_7_40_b: "উভয় ফুসফুসই সক্রিয়ভাবে গ্যাসীয় বিনিময় করে।",
        opt_bio_7_40_c: "বাম ফুসফুসে কোটি কোটি অ্যালভিওলাই থাকে।",
        opt_bio_7_40_d: "বাম ব্রঙ্কাস ২টি শাখায় বিভক্ত হয়ে লোবদ্বয়ে প্রবেশ করে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 166
      },
      proTipShortcut: "বাম ফুসফুস ছোট = কারণ সেখানে হার্ট থাকে।"
    },
    difficulty: "EASY",
    boardSource: "ক্যাডেট কলেজ",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_41",
    topicId: "top_ssc_biology_ch7_3",
    type: "MCQ",
    stem: "প্রশ্বাস বা শ্বাসগ্রহণের সময় বক্ষপিঞ্জরের পাঁজরাস্থিসমূহ কোন দিকে সঞ্চালিত হয়?",
    options: [
      {
        id: "opt_bio_7_41_a",
        text: "নিচের ও ভেতরের দিকে নেমে আসে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_41_b",
        text: "উপরের ও বাইরের দিকে উত্থিত হয়",
        isCorrect: true
      },
      {
        id: "opt_bio_7_41_c",
        text: "একপাশে বাঁকা হয়ে যায়",
        isCorrect: false
      },
      {
        id: "opt_bio_7_41_d",
        text: "স্থির অবস্থায় অনড় থাকে",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: উপরের ও বাইরের দিকে উত্থিত হয়।",
      coreConcept: "ইন্টারকোস্টাল পেশির সংকোচনে পাঁজরাস্থি ও স্টার্নাম উপরের এবং বাইরের দিকে ওঠে, যা বক্ষগহ্বরের পার্শ্বীয় ও অগ্র-পশ্চাৎ ব্যাস বৃদ্ধি করে।",
      distractorAnalysis: {
        opt_bio_7_41_a: "নিচের ও ভেতরের দিকে নেমে আসা নিঃশ্বাসে ঘটে।",
        opt_bio_7_41_c: "পাঁজরাস্থি সুষমভাবে উভয়পাশে একই সাথে ওঠে।",
        opt_bio_7_41_d: "শ্বাসক্রিয়ায় পাঁজরাস্থি অবিরাম ওঠানামা করে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 166
      },
      proTipShortcut: "প্রশ্বাস: পাঁজর উপরে ও বাইরে → বুক ফুলে ওঠে।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_42",
    topicId: "top_ssc_biology_ch7_3",
    type: "MCQ",
    stem: "শ্বাসক্রিয়ায় বক্ষগহ্বরের উলম্ব (Vertical) ব্যাস বৃদ্ধির প্রধান চালিকাশক্তি কোনটি?",
    options: [
      {
        id: "opt_bio_7_42_a",
        text: "ফুসফুসের পেশির সংকোচন",
        isCorrect: false
      },
      {
        id: "opt_bio_7_42_b",
        text: "ডায়াফ্রামের সংকোচন",
        isCorrect: true
      },
      {
        id: "opt_bio_7_42_c",
        text: "অন্ননালির সংকোচন",
        isCorrect: false
      },
      {
        id: "opt_bio_7_42_d",
        text: "স্বরযন্ত্রের ওঠানামা",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডায়াফ্রামের সংকোচন।",
      coreConcept: "ডায়াফ্রামের পেশি সংকুচিত হয়ে উদরের দিকে নেমে গেলে বক্ষগহ্বরের দৈর্ঘ্য বা উলম্ব ব্যাস সর্বাধিক বৃদ্ধি পায়।",
      distractorAnalysis: {
        opt_bio_7_42_a: "ফুসফুসের নিজস্ব পেশি নেই; এটি বক্ষগহ্বরের আয়তন বাড়লে প্রসারিত হয়।",
        opt_bio_7_42_c: "অন্ননালি পরিপাক নালি, শ্বাসক্রিয়া চালনা করে না।",
        opt_bio_7_42_d: "স্বরযন্ত্র খাদ্য গেলার সময় ওঠানামা করে, এতে বক্ষগহ্বরের আয়তন বদলায় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 166
      },
      proTipShortcut: "উলম্ব ব্যাস বৃদ্ধি = ডায়াফ্রামের অবদান।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_43",
    topicId: "top_ssc_biology_ch7_3",
    type: "MCQ",
    stem: "তীব্র শারীরিক পরিশ্রম বা দৌড়ানোর পর শ্বাসক্রিয়ার হার দ্রুত বৃদ্ধি পায় কেন?",
    options: [
      {
        id: "opt_bio_7_43_a",
        text: "O₂-এর চাহিদা ও রক্তে CO₂ বেড়ে যায়",
        isCorrect: true
      },
      {
        id: "opt_bio_7_43_b",
        text: "ফুসফুসের আকার ছোট হয়ে যায়",
        isCorrect: false
      },
      {
        id: "opt_bio_7_43_c",
        text: "ডায়াফ্রাম সাময়িকভাবে অবশ হয়ে পড়ে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_43_d",
        text: "রক্তের হিমোগ্লোবিন নষ্ট হয়ে যায়",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: O₂-এর চাহিদা ও রক্তে CO₂ বেড়ে যায়।",
      coreConcept: "অধিক পরিশ্রমের সময় পেশিকোষে শ্বসন বেড়ে যায়, ফলে প্রচুর $CO_2$ রক্তে মেশে। রক্তে $CO_2$ বাড়লে মস্তিষ্কের মেডুলা অবলংগাটা উদ্দীপিত হয়ে শ্বাসক্রিয়ার হার বাড়িয়ে দেয়।",
      distractorAnalysis: {
        opt_bio_7_43_b: "ফুসফুসের আকার ছোট হয় না, বরং গভীর শ্বাস নেয়।",
        opt_bio_7_43_c: "ডায়াফ্রাম আরও দ্রুত সংকুচিত ও শিথিল হয়।",
        opt_bio_7_43_d: "হিমোগ্লোবিন অক্ষত থাকে এবং দ্রুত অক্সিজেন সরবরাহ করে।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 166
      },
      proTipShortcut: "রক্তে $CO_2$ বৃদ্ধি → মেডুলা উদ্দীপনা → দ্রুত শ্বাস।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_44",
    topicId: "top_ssc_biology_ch7_3",
    type: "MCQ",
    stem: "মানুষের নিঃশ্বাসে নির্গত বাতাসে কার্বন ডাই-অক্সাইডের স্বাভাবিক শতকরা পরিমাণ প্রায় কত?",
    options: [
      {
        id: "opt_bio_7_44_a",
        text: "০.০৪%",
        isCorrect: false
      },
      {
        id: "opt_bio_7_44_b",
        text: "৪%",
        isCorrect: true
      },
      {
        id: "opt_bio_7_44_c",
        text: "১৬%",
        isCorrect: false
      },
      {
        id: "opt_bio_7_44_d",
        text: "২১%",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৪%।",
      coreConcept: "প্রশ্বাসের বাতাসে $CO_2$ থাকে মাত্র প্রায় ০.০৪%, কিন্তু ফুসফুসে গ্যাসীয় বিনিময়ের ফলে নিঃশ্বাসের বাতাসে $CO_2$-এর পরিমাণ বেড়ে প্রায় ৪% (প্রায় ১০০ গুণ) হয়।",
      distractorAnalysis: {
        opt_bio_7_44_a: "০.০৪% হলো বায়ুমণ্ডলের বা প্রশ্বাসের বাতাসের $CO_2$ হার।",
        opt_bio_7_44_c: "১৬% হলো নিঃশ্বাসের বাতাসে অবশিষ্ট অক্সিজেনের পরিমাণ।",
        opt_bio_7_44_d: "২১% হলো বায়ুমণ্ডলের বা প্রশ্বাসের বাতাসের অক্সিজেনের পরিমাণ।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 169
      },
      proTipShortcut: "$CO_2$: প্রশ্বাসে ০.০৪%, নিঃশ্বাসে ৪%। $O_2$: প্রশ্বাসে ২১%, নিঃশ্বাসে ১৬%।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_45",
    topicId: "top_ssc_biology_ch7_3",
    type: "MCQ",
    stem: "ফুসফুসে বাতাস প্রবেশের কারণ হিসেবে কোনটি সঠিক? (তাপমাত্রা স্থির)",
    options: [
      {
        id: "opt_bio_7_45_a",
        text: "বক্ষগহ্বরের আয়তন বাড়ে, ভেতরের চাপ কমে",
        isCorrect: true
      },
      {
        id: "opt_bio_7_45_b",
        text: "বক্ষগহ্বরের আয়তন বাড়ে, ভেতরের চাপও বাড়ে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_45_c",
        text: "বক্ষগহ্বরের আয়তন কমে, ভেতরের চাপ বাড়ে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_45_d",
        text: "আয়তন বাড়ে, কিন্তু চাপ অপরিবর্তিত থাকে",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বক্ষগহ্বরের আয়তন বাড়ে, ভেতরের চাপ কমে।",
      coreConcept: "গ্যাসের ক্ষেত্রে $P \\propto 1/V$। বক্ষগহ্বর প্রসারিত হলে ফুসফুসের ভেতরের চাপ ঋণাত্মক হয়, ফলে বাইরে থেকে বাতাস ভেতরে প্রবেশ করে।",
      distractorAnalysis: {
        opt_bio_7_45_b: "তাপমাত্রা স্থির থাকলে আয়তন বাড়লে চাপ কমে, বাড়ে না।",
        opt_bio_7_45_c: "আয়তন কমে চাপ বাড়লে বাতাস বেরিয়ে যায়; এটি নিঃশ্বাসে ঘটে।",
        opt_bio_7_45_d: "চাপের পার্থক্য তৈরি না হলে বাতাস ভেতরে ঢুকত না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 166
      },
      proTipShortcut: "আয়তন বাড়ে → চাপ কমে → বাতাস ঢোকে (প্রশ্বাস)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_46",
    topicId: "top_ssc_biology_ch7_4",
    type: "MCQ",
    stem: "অ্যালভিওলাসের বায়ুতে অক্সিজেনের আংশিক চাপ ($pO_2$) কত থাকে?",
    options: [
      {
        id: "opt_bio_7_46_a",
        text: "৪০ mmHg",
        isCorrect: false
      },
      {
        id: "opt_bio_7_46_b",
        text: "৪৫ mmHg",
        isCorrect: false
      },
      {
        id: "opt_bio_7_46_c",
        text: "১০৪ mmHg",
        isCorrect: true
      },
      {
        id: "opt_bio_7_46_d",
        text: "১৬০ mmHg",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১০৪ mmHg।",
      coreConcept: "অ্যালভিওলাসের বায়ুতে অক্সিজেনের আংশিক চাপ থাকে প্রায় ১০৪ mmHg এবং ফুসফুসীয় কৈশিক নালির রক্তে থাকে ৪০ mmHg। এই চাপের পার্থক্যে অক্সিজেন ব্যাপিত হয়ে রক্তে আসে।",
      distractorAnalysis: {
        opt_bio_7_46_a: "৪০ mmHg হলো অনক্সিজেনযুক্ত রক্তে $pO_2$ এবং অ্যালভিওলাসে $pCO_2$।",
        opt_bio_7_46_b: "৪৫ mmHg হলো কৈশিক নালির রক্তে কার্বন ডাই-অক্সাইডের আংশিক চাপ ($pCO_2$)।",
        opt_bio_7_46_d: "১৬০ mmHg হলো উন্মুক্ত বায়ুমণ্ডলে অক্সিজেনের আংশিক চাপ।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 167
      },
      proTipShortcut: "অ্যালভিওলাসে $pO_2 = 104\\text{ mmHg}$, রক্তে $pO_2 = 40\\text{ mmHg}$।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_47",
    topicId: "top_ssc_biology_ch7_4",
    type: "MCQ",
    stem: "হিমোগ্লোবিনের সাথে অক্সিজেনের সংযোজন কোন ধরণের বন্ধন নির্দেশ করে?",
    options: [
      {
        id: "opt_bio_7_47_a",
        text: "অত্যন্ত দৃঢ় স্থায়ী সমযোজী বন্ধন",
        isCorrect: false
      },
      {
        id: "opt_bio_7_47_b",
        text: "হালকা ও অস্থায়ী রাসায়নিক বন্ধন",
        isCorrect: true
      },
      {
        id: "opt_bio_7_47_c",
        text: "শক্তিশালী আয়নিক বন্ধন",
        isCorrect: false
      },
      {
        id: "opt_bio_7_47_d",
        text: "স্থায়ী ধাতব বন্ধন",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হালকা ও অস্থায়ী রাসায়নিক বন্ধন।",
      coreConcept: "$Hb + 4O_2 \\rightleftharpoons Hb(O_2)_4$ একটি উভমুখী শিথিল বিক্রিয়া, যাতে ফুসফুসে অক্সিজেন যুক্ত হয় এবং কোষে গিয়ে সহজেই বিয়োজিত হয়ে মুক্ত হতে পারে।",
      distractorAnalysis: {
        opt_bio_7_47_a: "বন্ধন স্থায়ী হলে অক্সিজেন কোষে গিয়ে মুক্ত হতে পারত না।",
        opt_bio_7_47_c: "এটি কোনো স্থির-তড়িৎ আয়নিক বন্ধন নয়।",
        opt_bio_7_47_d: "ধাতব বন্ধন ধাতুর কেলাসে পরমাণুগুলোকে ধরে রাখে; হিমোগ্লোবিনে এমন বন্ধন হয় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 167
      },
      proTipShortcut: "অক্সিহিমোগ্লোবিন = উভমুখী ও অস্থায়ী যৌগ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_48",
    topicId: "top_ssc_biology_ch7_4",
    type: "MCQ",
    stem: "রক্তের রক্তরসে (Plasma) কার্বন ডাই-অক্সাইড প্রধানত কোন বাইকার্বনেট লবণ হিসেবে পরিবাহিত হয়?",
    options: [
      {
        id: "opt_bio_7_48_a",
        text: "সোডিয়াম বাইকার্বনেট ($NaHCO_3$)",
        isCorrect: true
      },
      {
        id: "opt_bio_7_48_b",
        text: "পটাসিয়াম বাইকার্বনেট ($KHCO_3$)",
        isCorrect: false
      },
      {
        id: "opt_bio_7_48_c",
        text: "ক্যালসিয়াম বাইকার্বনেট",
        isCorrect: false
      },
      {
        id: "opt_bio_7_48_d",
        text: "অ্যামোনিয়াম বাইকার্বনেট",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সোডিয়াম বাইকার্বনেট ($NaHCO_3$)।",
      coreConcept: "রক্তরসে সোডিয়াম আয়নের ঘনত্ব বেশি থাকায় বাইকার্বনেট আয়ন সোডিয়ামের সাথে যুক্ত হয়ে সোডিয়াম বাইকার্বনেট গঠন করে।",
      distractorAnalysis: {
        opt_bio_7_48_b: "পটাসিয়াম বাইকার্বনেট লোহিত রক্তকণিকার অভ্যন্তরে গঠিত হয়।",
        opt_bio_7_48_c: "রক্তে ক্যালসিয়াম বাইকার্বনেট প্রধান বাহক নয়।",
        opt_bio_7_48_d: "অ্যামোনিয়াম বাইকার্বনেট রক্তে তৈরি হয় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 168
      },
      proTipShortcut: "প্লাজমা = সোডিয়াম বাইকার্বনেট ($NaHCO_3$); লোহিত কণিকা = পটাসিয়াম বাইকার্বনেট ($KHCO_3$)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_49",
    topicId: "top_ssc_biology_ch7_4",
    type: "MCQ",
    stem: "লোহিত রক্তকণিকার (RBC) অভ্যন্তরে কার্বন ডাই-অক্সাইড প্রধানত কোন বাইকার্বনেট লবণ হিসেবে বাহিত হয়?",
    options: [
      {
        id: "opt_bio_7_49_a",
        text: "সোডিয়াম বাইকার্বনেট",
        isCorrect: false
      },
      {
        id: "opt_bio_7_49_b",
        text: "পটাসিয়াম বাইকার্বনেট ($KHCO_3$)",
        isCorrect: true
      },
      {
        id: "opt_bio_7_49_c",
        text: "ম্যাগনেসিয়াম বাইকার্বনেট",
        isCorrect: false
      },
      {
        id: "opt_bio_7_49_d",
        text: "আয়রন বাইকার্বনেট",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পটাসিয়াম বাইকার্বনেট ($KHCO_3$)।",
      coreConcept: "লোহিত রক্তকণিকার ভেতরে পটাসিয়াম আয়নের ঘনত্ব বেশি থাকে, ফলে উৎপন্ন বাইকার্বনেট আয়ন পটাসিয়ামের সাথে যুক্ত হয়ে $KHCO_3$ তৈরি করে।",
      distractorAnalysis: {
        opt_bio_7_49_a: "সোডিয়াম বাইকার্বনেট রক্তরসে (প্লাজমায়) তৈরি হয়।",
        opt_bio_7_49_c: "ম্যাগনেসিয়াম বাইকার্বনেট রক্তে প্রধান গ্যাস বাহক নয়।",
        opt_bio_7_49_d: "আয়রন হিমোগ্লোবিনে থাকে কিন্তু আয়রন বাইকার্বনেট গঠিত হয় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 168
      },
      proTipShortcut: "লোহিত কণিকায় K বেশি → $KHCO_3$।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_50",
    topicId: "top_ssc_biology_ch7_4",
    type: "MCQ",
    stem: "কার্বামিনো-হিমোগ্লোবিন তৈরিতে কার্বন ডাই-অক্সাইড হিমোগ্লোবিনের কোন অংশের সাথে সরাসরি যুক্ত হয়?",
    options: [
      {
        id: "opt_bio_7_50_a",
        text: "লৌহ বা হিম অংশের সাথে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_50_b",
        text: "গ্লোবিনের অ্যামিনো গ্রুপের সাথে",
        isCorrect: true
      },
      {
        id: "opt_bio_7_50_c",
        text: "গ্লোবিনের কার্বোক্সিল গ্রুপের সাথে",
        isCorrect: false
      },
      {
        id: "opt_bio_7_50_d",
        text: "ফসফেট গ্রুপের সাথে",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: গ্লোবিনের অ্যামিনো গ্রুপের সাথে।",
      coreConcept: "$Hb-NH_2 + CO_2 \\rightleftharpoons Hb-NHCOOH$; কার্বন ডাই-অক্সাইড প্রোটিনের মুক্ত অ্যামিনো গ্রুপের সাথে যুক্ত হয়ে কার্বামিনো যৌগ গঠন করে।",
      distractorAnalysis: {
        opt_bio_7_50_a: "অক্সিজেন যুক্ত হয় লৌহ বা হিম অংশের সাথে।",
        opt_bio_7_50_c: "কার্বোক্সিল গ্রুপের সাথে $CO_2$ যুক্ত হয় না।",
        opt_bio_7_50_d: "হিমোগ্লোবিনে কোনো ফসফেট গ্রুপ গ্যাস বাহক হিসেবে থাকে না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 168
      },
      proTipShortcut: "অক্সিজেন ধরে হিম (Fe), কার্বন ডাই-অক্সাইড ধরে গ্লোবিন ($-NH_2$)।"
    },
    difficulty: "HARD",
    boardSource: "ক্যাডেট কলেজ",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_51",
    topicId: "top_ssc_biology_ch7_5",
    type: "MCQ",
    stem: "ব্রঙ্কাইটিস (Bronchitis) রোগের প্রধান রোগলক্ষণ কোনটি?",
    options: [
      {
        id: "opt_bio_7_51_a",
        text: "কাশি, বুকে ব্যথা ও কফ",
        isCorrect: true
      },
      {
        id: "opt_bio_7_51_b",
        text: "শরীরে লাল ফুসকুড়ি ওঠা",
        isCorrect: false
      },
      {
        id: "opt_bio_7_51_c",
        text: "হাঁটু ও কনুই ফুলে যাওয়া",
        isCorrect: false
      },
      {
        id: "opt_bio_7_51_d",
        text: "রক্তচাপ খুব কমে যাওয়া",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কাশি, বুকে ব্যথা ও কফ।",
      coreConcept: "শ্বাসনালির ভেতরের ঝিল্লির প্রদাহকে ব্রংকাইটিস বলে। এতে কাশি, বুকে ব্যথা, শ্বাসকষ্ট হয় ও কফ বের হয়। ধূমপান, দূষণ, স্যাঁতসেঁতে পরিবেশ ও ঠান্ডা এর কারণ।",
      distractorAnalysis: {
        opt_bio_7_51_b: "লাল ফুসকুড়ি হাম বা চর্মরোগের লক্ষণ।",
        opt_bio_7_51_c: "অস্থিসন্ধি ফুলে যাওয়া বাতজ্বর বা আর্থ্রাইটিসের লক্ষণ।",
        opt_bio_7_51_d: "রক্তচাপ হ্রাস শ্বাসনালির প্রদাহের সরাসরি লক্ষণ নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩",
        pageNumber: 171
      },
      proTipShortcut: "ব্রঙ্কাইটিস = ব্রঙ্কাসের প্রদাহ + কফযুক্ত কাশি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_52",
    topicId: "top_ssc_biology_ch7_5",
    type: "MCQ",
    stem: "নিউমোনিয়া রোগে আক্রান্ত রোগীর ফুসফুসে শারীরবৃত্তীয় কী পরিবর্তন ঘটে?",
    options: [
      {
        id: "opt_bio_7_52_a",
        text: "ফুসফুসে তরল ও শ্লেষ্মা জমে",
        isCorrect: true
      },
      {
        id: "opt_bio_7_52_b",
        text: "ফুসফুসের রক্তনালি ছিঁড়ে যায়",
        isCorrect: false
      },
      {
        id: "opt_bio_7_52_c",
        text: "প্লুরার তরল শুকিয়ে যায়",
        isCorrect: false
      },
      {
        id: "opt_bio_7_52_d",
        text: "ট্রাকিয়ার তরুণাস্থি ক্ষয়ে যায়",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফুসফুসে তরল ও শ্লেষ্মা জমে।",
      coreConcept: "নিউমোনিয়ায় জীবাণুর আক্রমণে ফুসফুসে প্রদাহ হয় এবং শ্লেষ্মাজাতীয় তরল জমে। এতে বায়ুথলিতে বাতাসের জায়গা কমে যায়, গ্যাসীয় বিনিময় বাধা পায় এবং কাশি ও শ্বাসকষ্ট হয়।",
      distractorAnalysis: {
        opt_bio_7_52_b: "রক্তনালি ছিঁড়ে যাওয়া মারাত্মক আঘাতে হতে পারে, নিউমোনিয়ার স্বাভাবিক প্রক্রিয়া নয়।",
        opt_bio_7_52_c: "প্লুরার তরল শুকিয়ে যাওয়া নিউমোনিয়ার লক্ষণ নয়; বরং সেখানে তরল জমতে পারে।",
        opt_bio_7_52_d: "নিউমোনিয়া ফুসফুসের রোগ; এতে ট্রাকিয়ার তরুণাস্থির ক্ষয় হয় না।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩",
        pageNumber: 172
      },
      proTipShortcut: "নিউমোনিয়া = ফুসফুসে তরল ও শ্লেষ্মা।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_53",
    topicId: "top_ssc_biology_ch7_5",
    type: "MCQ",
    stem: "যক্ষ্মা (Tuberculosis) নির্ণয়ে রোগীর কফে কোন ধরনের দণ্ডাকৃতির ব্যাকটেরিয়া শনাক্ত করা হয়?",
    options: [
      {
        id: "opt_bio_7_53_a",
        text: "এসিড-ফাস্ট ব্যাসিলাস (AFB)",
        isCorrect: true
      },
      {
        id: "opt_bio_7_53_b",
        text: "গ্রাম-নেগেটিভ স্পাইরিলাম",
        isCorrect: false
      },
      {
        id: "opt_bio_7_53_c",
        text: "স্টেফাইলোকক্কাস",
        isCorrect: false
      },
      {
        id: "opt_bio_7_53_d",
        text: "ভিব্রিও কমা আকৃতির ব্যাকটেরিয়া",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এসিড-ফাস্ট ব্যাসিলাস (AFB)।",
      coreConcept: "মাইকোব্যাকটেরিয়াম টিউবারকিউলোসিস একটি এসিড-ফাস্ট ব্যাসিলাস (দণ্ডাকৃতির) ব্যাকটেরিয়া। কফের AFB স্টেইনিং করে এটি মাইক্রোস্কোপে শনাক্ত করা হয়।",
      distractorAnalysis: {
        opt_bio_7_53_b: "স্পাইরিলাম সর্পিল আকৃতির ব্যাকটেরিয়া, দণ্ডাকৃতির নয়।",
        opt_bio_7_53_c: "স্টেফাইলোকক্কাস গোল গোল গুচ্ছাকারের ত্বক সংক্রমণের ব্যাকটেরিয়া।",
        opt_bio_7_53_d: "ভিব্রিও কলেরার কমা আকৃতির ব্যাকটেরিয়া।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 173
      },
      proTipShortcut: "যক্ষ্মার কফ পরীক্ষা = AFB টেস্ট।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_54",
    topicId: "top_ssc_biology_ch7_5",
    type: "MCQ",
    stem: "ধূমপান ছাড়া আর কোনটি ফুসফুসের ক্যান্সারের কারণ হতে পারে?",
    options: [
      {
        id: "opt_bio_7_54_a",
        text: "অ্যাসবেস্টস ও আর্সেনিক",
        isCorrect: true
      },
      {
        id: "opt_bio_7_54_b",
        text: "আয়োডিনের অভাব",
        isCorrect: false
      },
      {
        id: "opt_bio_7_54_c",
        text: "এডিস মশার কামড়",
        isCorrect: false
      },
      {
        id: "opt_bio_7_54_d",
        text: "কলেরার জীবাণু",
        isCorrect: false
      },
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যাসবেস্টস ও আর্সেনিক।",
      coreConcept: "ফুসফুসের ক্যান্সারের প্রধান কারণ ধূমপান। এ ছাড়া বায়ুদূষণ এবং অ্যাসবেস্টস, আর্সেনিক, ক্রোমিয়াম, নিকেল ও কঠিন ধাতুর গুঁড়ার সংস্পর্শেও এ রোগ হতে পারে।",
      distractorAnalysis: {
        opt_bio_7_54_b: "আয়োডিনের অভাবে গলগণ্ড হয়।",
        opt_bio_7_54_c: "এডিস মশা ডেঙ্গু ভাইরাস ছড়ায়।",
        opt_bio_7_54_d: "কলেরার জীবাণু অন্ত্রে সংক্রমণ ঘটায়, ফুসফুসের ক্যান্সার নয়।",
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩",
        pageNumber: 174
      },
      proTipShortcut: "মনে রাখো: ধূমপান + দূষণ + অ্যাসবেস্টস, আর্সেনিক, ক্রোমিয়াম, নিকেল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_55",
    topicId: "top_ssc_biology_ch7_1",
    type: "CQ_CREATIVE",
    stem: "অনন্যা একটি কাঁচের জারে একটি সতেজ টবযুক্ত গাছ রেখে মুখটি বায়ুরোধী কর্ক দিয়ে বন্ধ করে ২৪ ঘণ্টা পর্যবেক্ষণ করল। সে লক্ষ্য করল দুপুর ১২টায় জারের বায়ুতে অক্সিজেনের মাত্রা বৃদ্ধি পেয়েছে, কিন্তু মধ্যরাত ২টায় পরীক্ষা করে দেখল জারের বায়ুতে অক্সিজেনের ঘনত্ব কমে গিয়ে কার্বন ডাই-অক্সাইডের ঘনত্ব বৃদ্ধি পেয়েছে।",
    options: null,
    explanation: {
      directAnswer: "দুপুরে সালোকসংশ্লেষণের হার শ্বসনের চেয়ে বেশি হওয়ায় জারে অক্সিজেন বেড়েছে। রাতে শুধু শ্বসন চলায় অক্সিজেন কমে কার্বন ডাই-অক্সাইড বেড়েছে; তবে দিনে উৎপন্ন অক্সিজেন বেশি বলে উদ্ভিদ বায়ুমণ্ডলের ভারসাম্য রক্ষা করে।",
      coreConcept: "উদ্ভিদে আলোর উপস্থিতিতে সালোকসংশ্লেষণ ও শ্বসনের তুলনামূলক হার এবং অন্ধকার দশায় গ্যাস বিনিময়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.১",
        pageNumber: 162
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "পত্ররন্ধ্রের সংজ্ঞায় পাতার ত্বকের ছিদ্র ও গ্যাস চলাচলের কথা থাকলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "ব্যাপনের নিয়ম (বেশি থেকে কম ঘনত্ব) বললে ১; উদ্ভিদে O₂ ও CO₂ চলাচলের উদাহরণ দিলে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "দুপুরে সালোকসংশ্লেষণ চলার কথা ও সমীকরণ ১; শ্বসনের চেয়ে হার বেশি হওয়ার কথা ১; বদ্ধ জারে O₂ জমার ব্যাখ্যা ১।"
      },
      gha: {
        mark: 4,
        criteria: "মধ্যরাতে সালোকসংশ্লেষণ বন্ধ ও শ্বসন চালু থাকা ১, দুই গ্যাসের পরিবর্তনের কারণ ১, দিন-রাতের হিসাব মিলিয়ে উদ্ভিদের ভূমিকা ১, পরিবেশ রক্ষা বিষয়ে সিদ্ধান্ত ১।"
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_56",
    topicId: "top_ssc_biology_ch7_2",
    type: "CQ_CREATIVE",
    stem: "জীববিজ্ঞান পরীক্ষাগারে শিক্ষক মডেল দেখিয়ে বললেন, “শ্বসনতন্ত্রের 'P' অঙ্গটি স্বরযন্ত্র থেকে বক্ষগহ্বর পর্যন্ত বিস্তৃত এবং এর দেয়ালে বিশেষ তরুণাস্থি রিং রয়েছে যা বায়ুহীন অবস্থাতেও নালিকে উন্মুক্ত রাখে। এটি বক্ষগহ্বরে দুটি শাখায় ভাগ হয়ে হৃদপিণ্ডের দুপাশে অবস্থিত 'Q' অঙ্গে প্রবেশ করেছে। 'Q' অঙ্গটির কার্যকরী একক কোটি কোটি বায়ুথলি দ্বারা গঠিত।”",
    options: null,
    explanation: {
      directAnswer: "'P' ট্রাকিয়া; তরুণাস্থির বলয় একে খোলা রাখে ও পক্ষ্মল ঝিল্লি বায়ু পরিষ্কার করে। 'Q' ফুসফুস; অসংখ্য পাতলা বায়ুথলি বিশাল তল তৈরি করে বলে অল্প সময়ে প্রচুর গ্যাস বিনিময় হয়।",
      coreConcept: "মানব শ্বাসনালির গঠন, তরুণাস্থি রিংয়ের কাজ এবং ফুসফুসের আণুবীক্ষণিক গঠন।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 165
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "ব্রংকাসের সংজ্ঞায় শ্বাসনালির বিভাজিত শাখা ও ফুসফুসে প্রবেশের কথা থাকলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "দুই ভাঁজের পর্দা ও মাঝের তরলের কথা বললে ১; ঘর্ষণ কমার কারণ দিলে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "'P'-কে ট্রাকিয়া হিসেবে শনাক্ত ১; গঠন ১; বায়ু পরিবহনে সেই গঠনের সুবিধা ১।"
      },
      gha: {
        mark: 4,
        criteria: "'Q' ও এর একক শনাক্ত ১, সংখ্যা ও আকৃতিতে তল বাড়া ১, পাতলা প্রাচীর ও কৈশিক নালির ভূমিকা ১, একটি বড় থলির সাথে তুলনা করে সিদ্ধান্ত ১।"
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_57",
    topicId: "top_ssc_biology_ch7_3",
    type: "CQ_CREATIVE",
    stem: "একজন অ্যাথলেট ১০০ মিটার স্প্রিন্ট শেষ করার পর দ্রুত ও গভীরভাবে হাঁপাতে লাগলেন। এসময় তার বুকের পাঁজরাস্থিগুলো খুব দ্রুত ওঠানামা করছিল এবং পেট ও বুকের মধ্যবর্তী বিভাজক পর্দাটি তীব্রভাবে সংকুচিত ও শিথিল হচ্ছিল। কিছুক্ষণ বিশ্রামের পর তার শ্বাসপ্রশ্বাসের ছন্দ পুনরায় স্বাভাবিক (মিনিটে ১৬ বার) হয়ে এল।",
    options: null,
    explanation: {
      directAnswer: "দৌড়ের সময় মধ্যচ্ছদা দ্রুত সংকুচিত ও শিথিল হয়ে বক্ষগহ্বরের আয়তন বারবার বদলায়, তাই বেশি বায়ু যাওয়া-আসা করে। পেশির O₂ চাহিদা ও CO₂ বাড়ায় স্নায়ু শ্বাসের হার বাড়ায়; বিশ্রামে চাহিদা কমলে হার স্বাভাবিক হয়।",
      coreConcept: "শ্বাসক্রিয়া নিয়ন্ত্রণকারী স্নায়ুকেন্দ্র এবং ডায়াফ্রাম ও পর্শুকার পেশির চাপ-আয়তন পরিবর্তন।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 166
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "মধ্যচ্ছদার সংজ্ঞায় বক্ষ ও উদরগহ্বরের মাঝের পেশিবহুল পর্দার কথা থাকলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "আয়তন বেড়ে চাপ কমার কথা বললে ১; বাইরের বেশি চাপের বায়ু ভেতরে ঢোকার কথা বললে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "পর্দাটিকে মধ্যচ্ছদা হিসেবে শনাক্ত ১; সংকোচন ও শিথিলতায় অবস্থান ও আয়তনের পরিবর্তন ১; দৌড়ের পর তা দ্রুত হওয়ার ব্যাখ্যা ১।"
      },
      gha: {
        mark: 4,
        criteria: "দৌড়ে শক্তির চাহিদা ও শ্বসন বাড়া ১, O₂ কমা ও CO₂ বাড়ার সাথে স্নায়ুর উদ্দীপনা ১, বিশ্রামে উল্টো পরিবর্তন ১, নিয়ন্ত্রণের গুরুত্ব নিয়ে সিদ্ধান্ত ১।"
      },
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_58",
    topicId: "top_ssc_biology_ch7_4",
    type: "CQ_CREATIVE",
    stem: "জীববিজ্ঞান ক্লাসে শিক্ষক দুটি চিত্র দেখালেন।\n\n**চিত্র-X:** ফুসফুসের একটি অ্যালভিওলাস ও তার গায়ের কৈশিক নালি। অ্যালভিওলাসে অক্সিজেনের চাপ ১০৪ mmHg ও কার্বন ডাই-অক্সাইডের চাপ ৪০ mmHg; কৈশিক নালিতে আসা রক্তে এ দুটি যথাক্রমে ৪০ mmHg ও ৪৫ mmHg।\n\n**চিত্র-Y:** রক্তে অক্সিজেন ও কার্বন ডাই-অক্সাইড পরিবহনের বিভিন্ন রূপ।",
    options: null,
    explanation: {
      directAnswer: "চিত্র-X অনুযায়ী অক্সিজেন অ্যালভিওলাস থেকে রক্তে (১০৪ → ৪০) এবং কার্বন ডাই-অক্সাইড রক্ত থেকে অ্যালভিওলাসে (৪৫ → ৪০) যায়। চিত্র-Y-তে অক্সিজেন হিমোগ্লোবিনে, কার্বন ডাই-অক্সাইড মূলত বাইকার্বনেট রূপে বাহিত হয়।",
      coreConcept: "আংশিক চাপের পার্থক্যে গ্যাসীয় ব্যাপন এবং রক্তে $O_2$ ও $CO_2$ পরিবহনের জৈব-রাসায়নিক রূপসমূহ।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২",
        pageNumber: 167
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "অ্যালভিওলাসের সংজ্ঞায় অণুক্লোম শাখার প্রান্তের বায়ুথলি ও গ্যাসীয় বিনিময়ের কথা থাকলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "অক্সিজেন হিমোগ্লোবিনে যুক্ত হয়ে বাহিত হয় বললে ১; রক্তরসে খুব সামান্য দ্রবীভূত হয় বলে হিমোগ্লোবিন অপরিহার্য, এ কথা বললে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "ব্যাপনের নীতি ১; চাপের মান ব্যবহার করে O₂-এর দিক ১; চাপের মান ব্যবহার করে CO₂-এর দিক ১।"
      },
      gha: {
        mark: 4,
        criteria: "O₂ পরিবহনের রূপ ১, CO₂ পরিবহনের রূপ ১, দুই গ্যাসের পার্থক্য ও মিল ১, বন্ধনের অস্থায়িত্বের গুরুত্বসহ সিদ্ধান্ত ১।"
      },
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_59",
    topicId: "top_ssc_biology_ch7_4",
    type: "CQ_CREATIVE",
    stem: "বদ্ধ ঘরে কয়লার চুলা জ্বালিয়ে ঘুমানোর কারণে একটি পরিবারের সবাইকে সকালে সংজ্ঞাহীন অবস্থায় উদ্ধার করা হলো। হাসপাতালে চিকিৎসক জানালেন, বদ্ধ ঘরে অক্সিজেন কমে গিয়েছিল এবং কয়লা থেকে তৈরি কার্বন মনোক্সাইড (CO) গ্যাস রক্তের হিমোগ্লোবিনের সাথে অক্সিজেনের চেয়ে প্রায় ২০০ গুণ বেশি দৃঢ়ভাবে যুক্ত হয়েছিল।",
    options: null,
    explanation: {
      directAnswer: "স্বাভাবিক অবস্থায় হিমোগ্লোবিন ফুসফুসে অক্সিজেন নিয়ে কোষে ছেড়ে দেয়। কার্বন মনোক্সাইড হিমোগ্লোবিন দখল করায় ও ঘরে অক্সিজেন কমায় কোষে অক্সিজেন পৌঁছায়নি, তাই পরিবারটি সংজ্ঞা হারায়।",
      coreConcept: "হিমোগ্লোবিনের অক্সিজেন পরিবহন মেকানিক্স বনাম বিষাক্ত গ্যাসের সাথে অপরিবর্তনীয় বিক্রিয়া।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.২ (সম্পূরক তথ্য, বইয়ে সরাসরি নেই)",
        pageNumber: 167
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "হিমোগ্লোবিনের অবস্থান হিসেবে লোহিত রক্তকণিকা লিখলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "রক্তরসে সামান্য দ্রবীভূত হয় বললে ১; বেশির ভাগ হিমোগ্লোবিনে যুক্ত হয়, এই কারণ দিলে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "ফুসফুসে অক্সিহিমোগ্লোবিন গঠন ১; কৈশিক নালিতে অক্সিজেন মুক্ত হওয়া ১; কোষ পর্যন্ত পৌঁছানোর পথ ১।"
      },
      gha: {
        mark: 4,
        criteria: "CO ও হিমোগ্লোবিনের দৃঢ় বন্ধনের প্রভাব ১, ঘরে O₂ কমার প্রভাব ১, কোষ ও মস্তিষ্কের ওপর ফল ১, প্রতিরোধের উপায়সহ সিদ্ধান্ত ১।"
      },
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_7_60",
    topicId: "top_ssc_biology_ch7_5",
    type: "CQ_CREATIVE",
    stem: "জনাব রফিক (৫৫) বিগত ৩০ বছর ধরে দৈনিক ২০টি করে সিগারেট খান। সম্প্রতি তার দীর্ঘদিনের কাশি সারছে না, কফে রক্ত যাচ্ছে, ওজন দ্রুত হ্রাস পেয়েছে এবং কণ্ঠস্বর কর্কশ হয়ে গেছে। এক্স-রে ও ব্রঙ্কোস্কোপি করে ডাক্তার তার ডান ফুসফুসে অনিয়ন্ত্রিত ম্যালিগন্যান্ট কোষের বিস্তার দেখতে পেলেন।",
    options: null,
    explanation: {
      directAnswer: "দীর্ঘ কাশি, কফে রক্ত, ওজন হ্রাস, ভাঙা কণ্ঠস্বর ও ধূমপানের ইতিহাস ফুসফুসের ক্যান্সার নির্দেশ করে; কোষ পরীক্ষা তা নিশ্চিত করে। ধূমপান কোষের ক্ষতি করে ও বিনিময় তল কমায়, তাই ধূমপান বর্জনই প্রধান প্রতিরোধ।",
      coreConcept: "ধূমপানের ক্ষতিকর রাসায়নিক উপাদান (কার্সিনোজেন), ফুসফুসের ক্যান্সার ও ব্রঙ্কাইটিসের লক্ষণ ও প্রতিকার।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "সপ্তম অধ্যায়: গ্যাসীয় বিনিময় · ৭.৩",
        pageNumber: 174
      },
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: "দায়ী প্রধান কারণ হিসেবে ধূমপান লিখলে ১।"
      },
      kha: {
        mark: 2,
        criteria: "ব্রংকাইটিসের প্রদাহ ও কারণের উল্লেখে ১; অন্তত দুটি কারণ কীভাবে শ্বাসনালির ক্ষতি করে তা বললে আরও ১।"
      },
      ga: {
        mark: 3,
        criteria: "রোগ শনাক্ত ১; উদ্দীপকের অন্তত তিনটি লক্ষণ মেলানো ১; পরীক্ষার ফলের ব্যাখ্যা ১।"
      },
      gha: {
        mark: 4,
        criteria: "শ্বাসনালির ওপর প্রভাব ১, ক্যান্সার সৃষ্টিতে ভূমিকা ১, গ্যাসীয় বিনিময় কমার ব্যাখ্যা ১, জনাব রফিকের ক্ষেত্রে প্রয়োগ ও সিদ্ধান্ত ১।"
      },
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
