import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter10QuestionsBatch1: QuestionData[] = [
  // -------------------------------------------------------------
  // Topic 10.1: উদ্ভিদে সমন্বয় ও ফাইটোহরমোন (MCQs 01-08)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_01",
    topicId: "top_ssc_biology_ch10_1",
    type: "MCQ",
    stem: "ভ্রূণমুকুলাবরণীর (Coleoptile) ওপর আলোর প্রভাব লক্ষ করে চার্লস ডারউইন প্রথম কোন ফাইটোহরমোন আবিষ্কার করেন?",
    options: [
      { id: "opt_bio_10_01_a", text: "অক্সিন (Auxin)", isCorrect: true },
      { id: "opt_bio_10_1_b", text: "জিবেরেলিন (Gibberellin)", isCorrect: false },
      { id: "opt_bio_10_01_c", text: "সাইটোকাইনিন (Cytokinin)", isCorrect: false },
      { id: "opt_bio_10_01_d", text: "অ্যাবসিসিক অ্যাসিড (ABA)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অক্সিন (Auxin)।",
      coreConcept: "ডারউইন দেখেন, একপাশ থেকে আলো পড়লে ভ্রূণমুকুলাবরণী আলোর দিকে বেঁকে যায়, কিন্তু অন্ধকারে খাড়াভাবে বাড়ে। এর জন্য দায়ী অগ্রভাগের রাসায়নিক পদার্থটিই অক্সিন। নামটি পরে দেন কোল ও হ্যাগেন স্মিট।",
      distractorAnalysis: {
        opt_bio_10_1_b: "জিবেরেলিন ১৯২৬ সালে জাপানি বিজ্ঞানী কুরোসাওয়া ধানের বাকানি রোগ সৃষ্টিকারী ছত্রাকে আবিষ্কার করেন।",
        opt_bio_10_01_c: "সাইটোকাইনিন পাওয়া যায় ফল, শস্য ও ডাবের পানিতে; এটি কোষ বিভাজন উদ্দীপিত করে।",
        opt_bio_10_01_d: "অ্যাবসিসিক অ্যাসিড হলো বৃদ্ধিরোধক স্ট্রেস হরমোন যা স্টোমাটা বন্ধ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.১",
        pageNumber: 207
      },
      proTipShortcut: "আলোর দিকে বাঁকা + ভ্রূণমুকুলাবরণী = ডারউইন ও অক্সিন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_02",
    topicId: "top_ssc_biology_ch10_1",
    type: "MCQ",
    stem: "প্রধান ফাইটোহরমোনগুলোর মধ্যে কোনটি গ্যাসীয় এবং ফল পাকাতে সাহায্য করে?",
    options: [
      { id: "opt_bio_10_02_a", text: "ইথিলিন (Ethylene)", isCorrect: true },
      { id: "opt_bio_10_02_b", text: "অক্সিন (Auxin)", isCorrect: false },
      { id: "opt_bio_10_02_c", text: "জিবেরেলিন (Gibberellin)", isCorrect: false },
      { id: "opt_bio_10_02_d", text: "ফ্লোরিজেন (Florigen)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ইথিলিন (Ethylene)।",
      coreConcept: "ইথিলিন (C₂H₄) গ্যাসীয় ফাইটোহরমোন। এটি ফল পাকায়, বীজ ও মুকুলের সুপ্তাবস্থা ভাঙে এবং পাতা, ফুল ও ফল ঝরে পড়া ত্বরান্বিত করে।",
      distractorAnalysis: {
        opt_bio_10_02_b: "অক্সিন (যেমন IAA) গ্যাস নয়; এটি বরং ফলের অকাল ঝরে পড়া বন্ধ করে।",
        opt_bio_10_02_c: "জিবেরেলিন গ্যাস নয়; এর মূল কাজ পর্বমধ্য লম্বা করা ও বীজের সুপ্তাবস্থা কমানো।",
        opt_bio_10_02_d: "ফ্লোরিজেন ফুল ফোটানোর অনুমিত (পসটুলেটেড) হরমোন; ফল পাকায় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.১",
        pageNumber: 207
      },
      proTipShortcut: "গ্যাস + ফল পাকা = ইথিলিন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_03",
    topicId: "top_ssc_biology_ch10_1",
    type: "MCQ",
    stem: "কোন ফাইটোহরমোনের প্রভাবে উদ্ভিদের কাণ্ডের পর্বমধ্য (Internode) দ্রুত দীর্ঘায়িত হয়ে খাটো উদ্ভিদ অস্বাভাবিক লম্বা হয়?",
    options: [
      { id: "opt_bio_10_03_a", text: "সাইটোকাইনিন", isCorrect: false },
      { id: "opt_bio_10_03_b", text: "জিবেরেলিন", isCorrect: true },
      { id: "opt_bio_10_03_c", text: "অ্যাবসিসিক অ্যাসিড", isCorrect: false },
      { id: "opt_bio_10_03_d", text: "ভার্নালিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জিবেরেলিন।",
      coreConcept: "জিবেরেলিন উদ্ভিদের পর্বমধ্যের দৈর্ঘ্য বৃদ্ধি করে খাটো উদ্ভিদকে দ্রুত লম্বা করে এবং বীজের সুপ্তাবস্থা দূর করে।",
      distractorAnalysis: {
        opt_bio_10_03_a: "সাইটোকাইনিন কোষ বিভাজন দ্রুত করে এবং অঙ্গের বার্ধক্য পিছিয়ে দেয়।",
        opt_bio_10_03_c: "অ্যাবসিসিক অ্যাসিড সাধারণত বৃদ্ধি থামায় ও সুপ্তাবস্থা বজায় রাখে।",
        opt_bio_10_03_d: "ভার্নালিন শৈত্য উদ্দীপনায় ফুল ফোটাতে সাহায্য করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.১",
        pageNumber: 207
      },
      proTipShortcut: "জিবেরেলিন = পর্বমধ্য লম্বা; খাটো গাছও লম্বা হয়ে যায়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_04",
    topicId: "top_ssc_biology_ch10_1",
    type: "MCQ",
    stem: "খরার সময় উদ্ভিদের পানির অপচয় রোধে স্টোমাটা (পত্ররন্ধ্র) বন্ধ করে কোন হরমোন স্ট্রেস রেসপন্স তৈরি করে?",
    options: [
      { id: "opt_bio_10_04_a", text: "অ্যাবসিসিক অ্যাসিড", isCorrect: true },
      { id: "opt_bio_10_04_b", text: "অক্সিন", isCorrect: false },
      { id: "opt_bio_10_04_c", text: "সাইটোকাইনিন", isCorrect: false },
      { id: "opt_bio_10_04_d", text: "ইথিলিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যাবসিসিক অ্যাসিড।",
      coreConcept: "অ্যাবসিসিক অ্যাসিড (ABA) খরার সময় পত্ররন্ধ্র বন্ধ করে প্রস্বেদন কমায়, তাই একে স্ট্রেস হরমোন বলা হয়। পাঠ্যবইয়ে হরমোনটির শুধু নাম আছে; পত্ররন্ধ্রের কাজটি অতিরিক্ত তথ্য।",
      distractorAnalysis: {
        opt_bio_10_04_b: "অক্সিন কোষের বৃদ্ধি বাড়ায় ও কাণ্ডকে আলোর দিকে বাঁকায়।",
        opt_bio_10_04_c: "সাইটোকাইনিন কোষ বিভাজন বাড়ায় ও বার্ধক্য রোধ করে।",
        opt_bio_10_04_d: "ইথিলিন গ্যাসীয় আকারে ফল পাকানো ও পাতা মোচনে ভূমিকা রাখে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.১",
        pageNumber: 206
      },
      proTipShortcut: "খরা ও পানির সংকট = অ্যাবসিসিক অ্যাসিড।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_05",
    topicId: "top_ssc_biology_ch10_1",
    type: "MCQ",
    stem: "কোন ফাইটোহরমোন অক্সিনের সাথে মিলে কোষ বিভাজন উদ্দীপিত করে এবং অঙ্গের বার্ধক্য বিলম্বিত করে?",
    options: [
      { id: "opt_bio_10_05_a", text: "অক্সিন", isCorrect: false },
      { id: "opt_bio_10_05_b", text: "সাইটোকাইনিন", isCorrect: true },
      { id: "opt_bio_10_05_c", text: "ইথিলিন", isCorrect: false },
      { id: "opt_bio_10_05_d", text: "অ্যাবসিসিক অ্যাসিড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সাইটোকাইনিন।",
      coreConcept: "সাইটোকাইনিন বিভিন্ন ঘনত্বে অক্সিনের সাথে যুক্ত হয়ে কোষ বিভাজন উদ্দীপিত করে, বীজ ও অঙ্গের সুপ্তাবস্থা ভাঙে এবং বার্ধক্য বিলম্বিত করে। এর প্রভাবে সাইটোকাইনেসিস ঘটে।",
      distractorAnalysis: {
        opt_bio_10_05_a: "অক্সিন সহযোগী মাত্র; একা এটি বার্ধক্য বিলম্বের জন্য পরিচিত নয়, বরং কোষের দৈর্ঘ্য বাড়ায় ও মূল গজায়।",
        opt_bio_10_05_c: "ইথিলিন ফল পাকায় ও দ্রুত পাতা ঝরায়।",
        opt_bio_10_05_d: "অ্যাবসিসিক অ্যাসিড বৃদ্ধি রোধ করে সুপ্তাবস্থা সৃষ্টি করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.১",
        pageNumber: 207
      },
      proTipShortcut: "সাইটো = কোষ বিভাজন (Cytokinesis) এবং সবুজ সতেজ রাখা।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_06",
    topicId: "top_ssc_biology_ch10_1",
    type: "MCQ",
    stem: "পাতায় উৎপন্ন হয়ে পত্রমূলে স্থানান্তরিত হয় এবং পত্রমুকুলকে পুষ্পমুকুলে রূপান্তরিত করে বলে ধারণা করা হয় কোন হরমোনকে?",
    options: [
      { id: "opt_bio_10_06_a", text: "ফ্লোরিজেন", isCorrect: true },
      { id: "opt_bio_10_06_b", text: "ইথিলিন", isCorrect: false },
      { id: "opt_bio_10_06_c", text: "অক্সিন", isCorrect: false },
      { id: "opt_bio_10_06_d", text: "সাইটোকাইনিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফ্লোরিজেন।",
      coreConcept: "ফ্লোরিজেন ও ভার্নালিন হলো পসটুলেটেড হরমোন, অর্থাৎ এদের আলাদা বা শনাক্ত করা যায়নি। ধারণা করা হয়, ফ্লোরিজেন পাতায় তৈরি হয়ে পত্রমূলে যায় ও পত্রমুকুলকে পুষ্পমুকুলে পরিণত করে।",
      distractorAnalysis: {
        opt_bio_10_06_b: "ইথিলিন ফল পাকানোর হরমোন।",
        opt_bio_10_06_c: "অক্সিন কাণ্ডের শীর্ষ ও মূলের বৃদ্ধিতে কাজ করে।",
        opt_bio_10_06_d: "সাইটোকাইনিন কোষ বিভাজনে কাজ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.১",
        pageNumber: 206
      },
      proTipShortcut: "Flower = Florigen (ফুল ফোটাতে ফ্লোরিজেন)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_07",
    topicId: "top_ssc_biology_ch10_1",
    type: "MCQ",
    stem: "শাখা কলমে দ্রুত মূল গজাতে এবং ক্ষতস্থান নিরাময়ে নিচের কোনটির প্রয়োগ সবচেয়ে ফলপ্রসূ?",
    options: [
      { id: "opt_bio_10_07_a", text: "কৃত্রিম অক্সিন", isCorrect: true },
      { id: "opt_bio_10_07_b", text: "অ্যাবসিসিক অ্যাসিড", isCorrect: false },
      { id: "opt_bio_10_07_c", text: "ইথিলিন গ্যাস", isCorrect: false },
      { id: "opt_bio_10_07_d", text: "ফ্লোরিজেন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কৃত্রিম অক্সিন।",
      coreConcept: "অক্সিন ও অন্যান্য কৃত্রিম হরমোন শাখা কলমে মূল গজাতে সাহায্য করে। IAA ক্যাম্বিয়ামের কার্যকারিতা বাড়িয়ে ক্যালাস তৈরি করে, এতে ক্ষতস্থান পূরণ হয়।",
      distractorAnalysis: {
        opt_bio_10_07_b: "অ্যাবসিসিক অ্যাসিড মূলের বৃদ্ধি দমন করে সুপ্তাবস্থা বাড়াবে।",
        opt_bio_10_07_c: "ইথিলিন পাতা ও কুঁড়ি ঝরিয়ে দেবে।",
        opt_bio_10_07_d: "ফ্লোরিজেন কেবল ফুল ফোটাতে ভূমিকা রাখে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.১",
        pageNumber: 208
      },
      proTipShortcut: "কলমে মূল গজানো ও ক্ষত পূরণ = অক্সিন।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_08",
    topicId: "top_ssc_biology_ch10_1",
    type: "MCQ",
    stem: "ডারউইনের আবিষ্কৃত উদ্ভিদ হরমোনটিকে পরে ‘অক্সিন’ নামে অভিহিত করেন কারা?",
    options: [
      { id: "opt_bio_10_08_a", text: "কোল ও হ্যাগেন স্মিট", isCorrect: true },
      { id: "opt_bio_10_08_b", text: "ওয়াটসন ও ক্রিক", isCorrect: false },
      { id: "opt_bio_10_08_c", text: "সিঙ্গার ও নিকলসন", isCorrect: false },
      { id: "opt_bio_10_08_d", text: "মারগুলিস ও হুইটেকার", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কোল ও হ্যাগেন স্মিট।",
      coreConcept: "অক্সিন প্রথম আবিষ্কার করেন চার্লস ডারউইন। পরে কোল (Kogl) ও হ্যাগেন স্মিট (Haagen Smit) এর নাম দেন অক্সিন।",
      distractorAnalysis: {
        opt_bio_10_08_b: "ওয়াটসন ও ক্রিক DNA-এর দ্বিসূত্রক মডেল দেন।",
        opt_bio_10_08_c: "সিঙ্গার ও নিকলসন কোষঝিল্লির ফ্লুইড মোজাইক মডেলের জন্য পরিচিত।",
        opt_bio_10_08_d: "মারগুলিস ও হুইটেকার জীবজগতের পাঁচ রাজ্য শ্রেণিবিন্যাসের সাথে যুক্ত।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.১",
        pageNumber: 207
      },
      proTipShortcut: "আবিষ্কার ডারউইন, নামকরণ কোল ও হ্যাগেন স্মিট।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.1: CQs (Questions 09, 10)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_09",
    topicId: "top_ssc_biology_ch10_1",
    type: "CQ_CREATIVE",
    stem: "কৃষি গবেষণাগারে বৈজ্ঞানিক কর্মকর্তা দুটি ভিন্ন টবের চারা উদ্ভিদের ওপর দুটি রাসায়নিক পদার্থ 'P' ও 'Q' স্প্রে করলেন। কয়েকদিন পর দেখা গেল, 'P' প্রয়োগকৃত খাটো উদ্ভিদটির কাণ্ডের পর্বমধ্য অস্বাভাবিক লম্বা হয়ে গেছে এবং সুপ্ত বীজ দ্রুত অঙ্কুরিত হয়েছে। অপরদিকে 'Q' প্রয়োগকৃত ফলগুলো সময়ের পূর্বেই চমৎকারভাবে পেকে সুবাস ছড়াচ্ছে।",
    options: null,
    explanation: {
      directAnswer: "P হলো জিবেরেলিন, যা পর্বমধ্য লম্বা করে ও বীজের সুপ্তাবস্থা কমায়। Q হলো ইথিলিন; ফল একসাথে পাকানো ও বাজারজাত করায় এটি লাভজনক, তবে অপরিণত ফলে বা অতিরিক্ত ব্যবহার ক্ষতিকর, তাই নিয়ন্ত্রণ দরকার।",
      coreConcept: "পর্বমধ্যের বৃদ্ধি ও বীজের সুপ্তাবস্থা কমাতে জিবেরেলিন এবং ফল পাকাতে গ্যাসীয় ইথিলিন কাজ করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.১",
        pageNumber: 207
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "উদ্ভিদদেহে উৎপন্ন জৈব রাসায়নিক পদার্থ এবং বৃদ্ধি ও বিকাশ নিয়ন্ত্রণ, দুটিই লিখলে ১।" },
      kha: { mark: 2, criteria: "প্রতিকূল অবস্থায় (খরা) হরমোনটির ক্ষরণ বাড়ে লিখলে ১; পত্ররন্ধ্র বন্ধ করে পানি বাঁচানোর যুক্তি দিলে আরও ১।" },
      ga: { mark: 3, criteria: "P-কে জিবেরেলিন হিসেবে যুক্তিসহ শনাক্ত করলে ১; উৎস বা বৈশিষ্ট্য লিখলে ১; পর্বমধ্য বৃদ্ধি ও সুপ্তাবস্থা কমানোর কাজ উদ্দীপকের ফলের সাথে মেলালে ১।" },
      gha: { mark: 4, criteria: "Q-কে ইথিলিন শনাক্ত করলে ১; অন্তত দুটি অর্থনৈতিক সুবিধা লিখলে ১; অপব্যবহারের ক্ষতি ও রোধের উপায় লিখলে ১; সুবিধা ও ঝুঁকি তুলনা করে সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_10",
    topicId: "top_ssc_biology_ch10_1",
    type: "CQ_CREATIVE",
    stem: "দশম শ্রেণির শিক্ষার্থী তামিম লক্ষ্য করল তার বাগানের একটি ডালিয়া গাছে শীতের শুরুতে প্রচুর ফুল ফুটলেও একই বাগানের চন্দ্রমল্লিকা গাছে আলো কমানোর পর ফুল আসল। তামিম শিক্ষককে জিজ্ঞেস করলে শিক্ষক বললেন, “উদ্ভিদের ফুল ফোটা ও সমন্বয়ে কেবল হরমোন নয়, নির্দিষ্ট আলো-আঁধারের দৈর্ঘ্য ও একটি বিশেষ ফাইটোহরমোন সম্মিলিতভাবে কাজ করে।”",
    options: null,
    explanation: {
      directAnswer: "ডালিয়ার ফুল ফোটায় পাতায় উৎপন্ন ফ্লোরিজেন পত্রমূলে গিয়ে পত্রমুকুলকে পুষ্পমুকুলে রূপান্তর করে বলে ধারণা করা হয়। উদ্ভিদের সমন্বয় কোনো একটি হরমোনের একক কাজ নয়, বরং বৃদ্ধিসহায়ক ও বৃদ্ধিরোধক হরমোনের ভারসাম্যের ফল।",
      coreConcept: "ছোটদিনের উদ্ভিদে উপযুক্ত আলো-অন্ধকারের ছন্দে ফুল ফোটে; ফ্লোরিজেন এতে ভূমিকা রাখে বলে ধারণা করা হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.১",
        pageNumber: 206
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "অনুমিত হরমোন এবং ফুল ফোটাতে সাহায্য, দুটিই লিখলে ১।" },
      kha: { mark: 2, criteria: "একপাশের আলো ও অন্ধকারে বৃদ্ধির পার্থক্য লিখলে ১; অগ্রভাগের রাসায়নিক পদার্থের সিদ্ধান্ত লিখলে ১।" },
      ga: { mark: 3, criteria: "ডালিয়াকে ছোটদিনের উদ্ভিদ ও হরমোনটিকে ফ্লোরিজেন হিসেবে শনাক্ত করলে ১; পাতা → পত্রমূল → পুষ্পমুকুল পথটি লিখলে ১; শীতের ছোট দিনের সাথে সম্পর্ক দেখালে ১।" },
      gha: { mark: 4, criteria: "দুই বা ততোধিক হরমোনের সম্মিলিত বা বিপরীত কাজ লিখলে ২ (প্রতিটি সঠিক জোড়ায় ১); পরিবেশের সংকেত বা উদ্দীপকের গাছের সাথে মেলালে ১; যুক্তিসহ সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "HARD",
    boardSource: "ক্যাডেট কলেজ মডেল",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.2: উদ্ভিদের চলন ও আলো-অভিকর্ষীয় প্রভাব (MCQs 11-16)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_11",
    topicId: "top_ssc_biology_ch10_2",
    type: "MCQ",
    stem: "উদ্ভিদের কাণ্ডের অগ্রভাগ সূর্যালোকের উৎসের দিকে বক্রভাবে বৃদ্ধি পাওয়াকে কোন ধরনের চলন বলে?",
    options: [
      { id: "opt_bio_10_11_a", text: "পজিটিভ ফটোট্রপিজম", isCorrect: true },
      { id: "opt_bio_10_11_b", text: "নেগেটিভ ফটোট্রপিজম", isCorrect: false },
      { id: "opt_bio_10_11_c", text: "পজিটিভ জিওট্রপিজম", isCorrect: false },
      { id: "opt_bio_10_11_d", text: "নেগেটিভ জিওট্রপিজম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পজিটিভ ফটোট্রপিজম।",
      coreConcept: "কাণ্ড আলোর দিকে বাড়ে বলে তা পজিটিভ ফটোট্রপিক; মূল আলোর বিপরীতে বাড়ে বলে নেগেটিভ ফটোট্রপিক।",
      distractorAnalysis: {
        opt_bio_10_11_b: "আলোর বিপরীত দিকে চলন হলো নেগেটিভ ফটোট্রপিজম; মূলে তা দেখা যায়।",
        opt_bio_10_11_c: "অভিকর্ষের দিকে চলন মূলের বৈশিষ্ট্য; এখানে উদ্দীপক আলো, অভিকর্ষ নয়।",
        opt_bio_10_11_d: "এটি অভিকর্ষের বিপরীত দিকে চলন। কাণ্ডে তা ঘটে, কিন্তু প্রশ্নের উদ্দীপক আলো।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.২",
        pageNumber: 209
      },
      proTipShortcut: "কাণ্ড আলোর দিকে যায় = পজিটিভ ফটোট্রপিক।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_12",
    topicId: "top_ssc_biology_ch10_2",
    type: "MCQ",
    stem: "একটি চারাগাছের টব মাটিতে আনুভূমিকভাবে শুইয়ে রাখলেও কয়েকদিন পর মূল মাটির নিচের দিকে বেঁকে প্রবেশ করে। এটি কোন চলনের নিদর্শন?",
    options: [
      { id: "opt_bio_10_12_a", text: "পজিটিভ জিওট্রপিজম", isCorrect: true },
      { id: "opt_bio_10_12_b", text: "নেগেটিভ জিওট্রপিজম", isCorrect: false },
      { id: "opt_bio_10_12_c", text: "পজিটিভ ফটোট্রপিজম", isCorrect: false },
      { id: "opt_bio_10_12_d", text: "কেমোট্রপিজম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পজিটিভ জিওট্রপিজম।",
      coreConcept: "ভ্রূণমূলের অগ্রাংশ অভিকর্ষ অনুভব করতে পারে, একে অভিকর্ষ উপলব্ধি (Geoperception) বলে। তাই টব শোয়ালেও মূল অভিকর্ষের দিকে, অর্থাৎ নিচে বেঁকে যায়।",
      distractorAnalysis: {
        opt_bio_10_12_b: "কাণ্ড অভিকর্ষের বিপরীতে উপরের দিকে ওঠে, তাই কাণ্ড হলো নেগেটিভ জিওট্রপিক।",
        opt_bio_10_12_c: "পজিটিভ ফটোট্রপিজম আলোর দিকে চলন; তা কাণ্ডে ঘটে, মূলে নয়।",
        opt_bio_10_12_d: "কেমোট্রপিজম রাসায়নিক উদ্দীপকের সাপেক্ষে চলন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.২",
        pageNumber: 208
      },
      proTipShortcut: "মূল নিচে = পজিটিভ জিওট্রপিজম; কাণ্ড ওপরে = নেগেটিভ জিওট্রপিজম।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_13",
    topicId: "top_ssc_biology_ch10_2",
    type: "MCQ",
    stem: "পরাগায়নের পর পরাগনালিকা গর্ভমুণ্ড ও গর্ভদণ্ড ভেদ করে ডিম্বকের রাসায়নিক পদার্থের আকর্ষণে অগ্রসর হওয়া কোন চলন?",
    options: [
      { id: "opt_bio_10_13_a", text: "ফটোট্রপিজম", isCorrect: false },
      { id: "opt_bio_10_13_b", text: "কেমোট্রপিজম", isCorrect: true },
      { id: "opt_bio_10_13_c", text: "গ্র্যাভিট্রপিজম", isCorrect: false },
      { id: "opt_bio_10_13_d", text: "হাইড্রোট্রপিজম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কেমোট্রপিজম।",
      coreConcept: "গর্ভাশয় ও ডিম্বক থেকে আসা রাসায়নিক পদার্থের দিকে পরাগনালিকা বাড়ে, তাই এটি রাসায়নিক উদ্দীপকজনিত চলন বা কেমোট্রপিজম। (নামটি পাঠ্যবইয়ের এ অধ্যায়ে নেই, অতিরিক্ত তথ্য।)",
      distractorAnalysis: {
        opt_bio_10_13_a: "ফটোট্রপিজম আলোর প্রতি সাড়া দেয়।",
        opt_bio_10_13_c: "গ্র্যাভিট্রপিজম অভিকর্ষের প্রতি সাড়া দেয়।",
        opt_bio_10_13_d: "হাইড্রোট্রপিজম পানির উৎসের প্রতি সাড়া দেয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.২",
        pageNumber: 209
      },
      proTipShortcut: "রাসায়নিকের টান = কেমোট্রপিজম।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_14",
    topicId: "top_ssc_biology_ch10_2",
    type: "MCQ",
    stem: "নিচের কোন উদ্ভিদটির পুষ্পায়নে দৈনিক গড়ে ৮–১২ ঘণ্টা আলো প্রয়োজন?",
    options: [
      { id: "opt_bio_10_14_a", text: "চন্দ্রমল্লিকা", isCorrect: true },
      { id: "opt_bio_10_14_b", text: "লেটুস", isCorrect: false },
      { id: "opt_bio_10_14_c", text: "ঝিঙা", isCorrect: false },
      { id: "opt_bio_10_14_d", text: "শসা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: চন্দ্রমল্লিকা।",
      coreConcept: "চন্দ্রমল্লিকা ও ডালিয়া ছোটদিনের উদ্ভিদ। দীর্ঘ আলো এদের ফুল ফোটায় ব্যাঘাত ঘটায়, তাই শীতের ছোট দিনে ফুল ফোটে।",
      distractorAnalysis: {
        opt_bio_10_14_b: "লেটুস বড়দিনের উদ্ভিদ; পুষ্পায়নে দৈনিক ১২–১৬ ঘণ্টা আলো লাগে।",
        opt_bio_10_14_c: "ঝিঙা বড়দিনের উদ্ভিদ; পুষ্পায়নে দৈনিক ১২–১৬ ঘণ্টা আলো লাগে।",
        opt_bio_10_14_d: "শসা আলোক নিরপেক্ষ উদ্ভিদ; দিনের দৈর্ঘ্য এর পুষ্পায়নে প্রভাব ফেলে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.২",
        pageNumber: 208
      },
      proTipShortcut: "ছোটদিন: চন্দ্রমল্লিকা, ডালিয়া; বড়দিন: লেটুস, ঝিঙা; নিরপেক্ষ: শসা, সূর্যমুখী।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_15",
    topicId: "top_ssc_biology_ch10_2",
    type: "MCQ",
    stem: "ফটোট্রপিক চলনের সময় কাণ্ডের অগ্রভাগে উৎপন্ন অক্সিন আলোর উপস্থিতিতে কোন অংশে বেশি ঘনমাত্রায় জমা হয়?",
    options: [
      { id: "opt_bio_10_15_a", text: "আলোকিত পাশে", isCorrect: false },
      { id: "opt_bio_10_15_b", text: "ছায়াযুক্ত পাশে", isCorrect: true },
      { id: "opt_bio_10_15_c", text: "মূলের ডগায়", isCorrect: false },
      { id: "opt_bio_10_15_d", text: "পত্ররন্ধ্রে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ছায়াযুক্ত পাশে।",
      coreConcept: "আলোকিত পাশের অক্সিন অন্ধকার পাশে সরে যায়, তাই সেদিকের কোষ দ্রুত বাড়ে। দুই পাশের এই অসম বৃদ্ধিতে কাণ্ড আলোর দিকে বেঁকে যায়।",
      distractorAnalysis: {
        opt_bio_10_15_a: "আলোকিত পাশে অক্সিনের ঘনত্ব কমে যায়, তাই সেদিকের বৃদ্ধিও কম হয়।",
        opt_bio_10_15_c: "একপাশের আলোতে কাণ্ডের অগ্রভাগের দুই পাশেই অক্সিনের তারতম্য হয়; বাঁকার কারণ মূলের ডগায় অক্সিন জমা নয়।",
        opt_bio_10_15_d: "পত্ররন্ধ্রে অক্সিন জমার সাথে কাণ্ড বাঁকার সম্পর্ক নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.২",
        pageNumber: 208
      },
      proTipShortcut: "অক্সিন জমে ছায়ায়, কাণ্ড বাঁকে আলোয়।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_16",
    topicId: "top_ssc_biology_ch10_2",
    type: "MCQ",
    stem: "আলোক নিরপেক্ষ উদ্ভিদের (Day neutral plant) ক্ষেত্রে কোনটি সত্য?",
    options: [
      { id: "opt_bio_10_16_a", text: "দিনের দৈর্ঘ্য পুষ্পায়নে প্রভাব ফেলে না", isCorrect: true },
      { id: "opt_bio_10_16_b", text: "দৈনিক ১২–১৬ ঘণ্টা আলো না পেলে ফুল হয় না", isCorrect: false },
      { id: "opt_bio_10_16_c", text: "দীর্ঘ আলো পেলে ফুল ফোটায় ব্যাঘাত ঘটে", isCorrect: false },
      { id: "opt_bio_10_16_d", text: "ফুল ফোটাতে একেবারেই আলো লাগে না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দিনের দৈর্ঘ্য পুষ্পায়নে প্রভাব ফেলে না।",
      coreConcept: "আলোক নিরপেক্ষ উদ্ভিদের পুষ্পায়ন দিনের দৈর্ঘ্যের ওপর নির্ভর করে না। উদাহরণ: শসা, সূর্যমুখী।",
      distractorAnalysis: {
        opt_bio_10_16_b: "দৈনিক ১২–১৬ ঘণ্টা আলো লাগে বড়দিনের উদ্ভিদের, যেমন লেটুস।",
        opt_bio_10_16_c: "দীর্ঘ আলোয় ফুল ফোটা ব্যাহত হয় ছোটদিনের উদ্ভিদের, যেমন চন্দ্রমল্লিকা।",
        opt_bio_10_16_d: "‘নিরপেক্ষ’ মানে দিনের দৈর্ঘ্যের ওপর নির্ভর না করা; খাদ্য তৈরির জন্য আলো এদেরও লাগে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.২",
        pageNumber: 208
      },
      proTipShortcut: "নিরপেক্ষ = দিনের দৈর্ঘ্য নিয়ে বাছবিচার নেই (শসা, সূর্যমুখী)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.2: CQs (Questions 17, 18)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_17",
    topicId: "top_ssc_biology_ch10_2",
    type: "CQ_CREATIVE",
    stem: "বিজ্ঞান প্রদর্শনীর জন্য রাফি একটি আবদ্ধ কাঠের বাক্সের একপাশে একটি ছোট ছিদ্র রেখে ভেতরে একটি টবে রোপিত কচি সূর্যমুখী চারা রাখল। কয়েকদিন পর বাক্সের ঢাকনা খুলে দেখা গেল চারাটির কাণ্ডটি বাঁকা হয়ে ছিদ্রের আলোর দিকে ঝুঁকে গেছে। রাফির বন্ধু বলল, “এভাবে আলো ছাড়াও পৃথিবীর টান ও পানির খোঁজে উদ্ভিদের অঙ্গের ভিন্নমুখী চলন ঘটে থাকে।”",
    options: null,
    explanation: {
      directAnswer: "চারাটির ছায়াযুক্ত পাশে অক্সিন বেশি জমায় সেদিকের কোষ দ্রুত বেড়েছে, তাই কাণ্ড আলোর দিকে বেঁকেছে (পজিটিভ ফটোট্রপিজম)। আলো, অভিকর্ষ ও পানিমুখী চলন মিলে উদ্ভিদকে আলো, পানি ও দৃঢ় অবস্থান দেয়।",
      coreConcept: "একপার্শ্বীয় আলোতে অক্সিন অসমভাবে বণ্টিত হয়ে ফটোট্রপিক বক্রচলন ঘটায়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.২",
        pageNumber: 209
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "উদ্দীপকের দিক এবং বেঁকে বৃদ্ধি পাওয়া, দুটিই থাকলে ১।" },
      kha: { mark: 2, criteria: "কাণ্ডের দিক ও নাম ঠিক লিখলে ১; মূলের দিক ও নাম ঠিক লিখলে ১।" },
      ga: { mark: 3, criteria: "ঘটনাটিকে পজিটিভ ফটোট্রপিজম বললে ১; অন্ধকার পাশে অক্সিন জমার কথা লিখলে ১; অসম কোষ বৃদ্ধিতে আলোর দিকে বাঁকা ব্যাখ্যা করলে ১।" },
      gha: { mark: 4, criteria: "আলো, অভিকর্ষ ও পানিমুখী চলনের গুরুত্ব ব্যাখ্যা করলে ৩ (প্রতিটিতে ১); এরা পরস্পরের পরিপূরক, এ সিদ্ধান্ত যুক্তিসহ দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_18",
    topicId: "top_ssc_biology_ch10_2",
    type: "CQ_CREATIVE",
    stem: "একটি কৃষি খামারের গ্রিনহাউসে তিন ধরনের ফসলের পুষ্পায়ন পরীক্ষা করা হলো। ফসল X-এ ফুল আসে দৈনিক প্রায় ১০ ঘণ্টা আলোয়, ফসল Y-এ ফুল আসে দৈনিক প্রায় ১৪ ঘণ্টা আলোয়, আর ফসল Z-এ দুই অবস্থাতেই ফুল আসে। শীতকালে কৃত্রিম আলো বন্ধ রাখায় দেখা গেল, X-এ ফুল ফুটলেও Y-এ কোনো ফুল ফুটছে না।",
    options: null,
    explanation: {
      directAnswer: "X ছোটদিনের, Y বড়দিনের এবং Z আলোক নিরপেক্ষ উদ্ভিদ। কৃত্রিম আলো বা অন্ধকারের ব্যবস্থা করে দিনের দৈর্ঘ্য বদলালে অসময়ে ফসল ফলানো সম্ভব, তবে খরচ ও ফসল নির্বাচন বিবেচনা করতে হয়।",
      coreConcept: "উদ্ভিদের পুষ্পায়ন দিনের দৈর্ঘ্যের ওপর নির্ভর করে তিন ধরনের হয়: ছোটদিন, বড়দিন ও আলোক নিরপেক্ষ।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.২",
        pageNumber: 208
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "আলো-অন্ধকারের দৈর্ঘ্য ও পুষ্পায়নের সম্পর্ক লিখলে ১।" },
      kha: { mark: 2, criteria: "উদ্দীপকের দিকের ওপর নির্ভর করে না লিখলে ১; বৃদ্ধিজনিত নয় বা সাময়িক, এ যুক্তি দিলে ১।" },
      ga: { mark: 3, criteria: "তিনটি ফসলের শ্রেণি ঠিক শনাক্ত করলে ২ (দুটি ঠিক হলে ১); শীতের দিনের দৈর্ঘ্য দিয়ে X ও Y-এর ফলের কারণ দেখালে ১।" },
      gha: { mark: 4, criteria: "Y ও X-এর জন্য আলো বাড়ানো বা কমানোর উপায় লিখলে ২; সুবিধা লিখলে ১; সীমাবদ্ধতা বিবেচনা করে সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.3: মানব স্নায়ুতন্ত্র, নিউরনের গঠন ও সিন্যাপস (MCQs 19-28)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_19",
    topicId: "top_ssc_biology_ch10_3",
    type: "MCQ",
    stem: "স্নায়ুতন্ত্রের গঠনগত ও কার্যকরী মৌলিক একক কোনটি?",
    options: [
      { id: "opt_bio_10_19_a", text: "নিউরন", isCorrect: true },
      { id: "opt_bio_10_19_b", text: "নেফ্রন", isCorrect: false },
      { id: "opt_bio_10_19_c", text: "সিন্যাপস", isCorrect: false },
      { id: "opt_bio_10_19_d", text: "মায়েলিন শিথ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: নিউরন।",
      coreConcept: "নিউরনই স্নায়ুতন্ত্রের গঠন ও কাজের একক। অসংখ্য নিউরনের সমন্বয়ে স্নায়ুটিস্যু গঠিত; মানুষের মস্তিষ্কেই প্রায় ১০০ বিলিয়ন নিউরন আছে।",
      distractorAnalysis: {
        opt_bio_10_19_b: "নেফ্রন হলো বৃক্কের গঠন ও কাজের একক।",
        opt_bio_10_19_c: "সিন্যাপস হলো দুটি নিউরনের মধ্যবর্তী সংযোগস্থল।",
        opt_bio_10_19_d: "মায়েলিন শিথ হলো অ্যাক্সনের চর্বিজাতীয় আবরণী।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 215
      },
      proTipShortcut: "স্নায়ুর একক নিউরন, বৃক্কের একক নেফ্রন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_20",
    topicId: "top_ssc_biology_ch10_3",
    type: "MCQ",
    stem: "পরিণত নিউরন সাধারণত বিভাজিত হয় না। এর সবচেয়ে প্রচলিত ব্যাখ্যা কোনটি?",
    options: [
      { id: "opt_bio_10_20_a", text: "এতে নিউক্লিয়াস থাকে না", isCorrect: false },
      { id: "opt_bio_10_20_b", text: "এর সেন্ট্রিওল নিষ্ক্রিয় থাকে", isCorrect: true },
      { id: "opt_bio_10_20_c", text: "এতে মাইটোকন্ড্রিয়া থাকে না", isCorrect: false },
      { id: "opt_bio_10_20_d", text: "এর কোষপ্রাচীর খুব পুরু", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এর সেন্ট্রিওল নিষ্ক্রিয় থাকে।",
      coreConcept: "প্রাণিকোষ বিভাজনে সেন্ট্রিওল স্পিন্ডল তন্তু গঠনে অংশ নেয়। পরিণত নিউরনে সেন্ট্রিওল নিষ্ক্রিয় থাকায় কোষটি আর বিভাজিত হয় না। (পাঠ্যবইয়ের এ অধ্যায়ে সেন্ট্রিওলের কথা নেই, এটি অতিরিক্ত তথ্য।)",
      distractorAnalysis: {
        opt_bio_10_20_a: "নিউরনে একটি স্পষ্ট ও বৃহৎ নিউক্লিয়াস বিদ্যমান।",
        opt_bio_10_20_c: "নিউরনে বিপাকীয় শক্তির জন্য প্রচুর মাইটোকন্ড্রিয়া থাকে।",
        opt_bio_10_20_d: "প্রাণিকোষে (নিউরনে) কোষপ্রাচীর থাকেই না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 215
      },
      proTipShortcut: "নিউরন নষ্ট হলে সহজে নতুন হয় না, কারণ এটি আর বিভাজিত হয় না।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_21",
    topicId: "top_ssc_biology_ch10_3",
    type: "MCQ",
    stem: "ডেনড্রন থেকে বের হওয়া যে শাখা অন্য নিউরন থেকে স্নায়ু তাড়না গ্রহণ করে, তাকে কী বলে?",
    options: [
      { id: "opt_bio_10_21_a", text: "অ্যাক্সন", isCorrect: false },
      { id: "opt_bio_10_21_b", text: "ডেনড্রাইট", isCorrect: true },
      { id: "opt_bio_10_21_c", text: "মায়েলিন শিথ", isCorrect: false },
      { id: "opt_bio_10_21_d", text: "সিন্যাপটিক নব", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ডেনড্রাইট।",
      coreConcept: "কোষদেহের চারদিকের শাখাযুক্ত ছোট প্রলম্বিত অংশ ডেনড্রন, আর ডেনড্রনের শাখা ডেনড্রাইট। ডেনড্রাইট অন্য নিউরন থেকে তাড়না গ্রহণ করে; অ্যাক্সন তাড়না দূরে পাঠায়।",
      distractorAnalysis: {
        opt_bio_10_21_a: "অ্যাক্সন হলো একক দীর্ঘ তন্তু যা সংকেত দূরে পাঠায়।",
        opt_bio_10_21_c: "মায়েলিন শিথ হলো অ্যাক্সনের অন্তরণ আবরণী।",
        opt_bio_10_21_d: "সিন্যাপটিক নব অ্যাক্সন প্রান্তের স্ফীত অংশ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 215
      },
      proTipShortcut: "ডেনড্রাইট নেয়, অ্যাক্সন পাঠায়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_22",
    topicId: "top_ssc_biology_ch10_3",
    type: "MCQ",
    stem: "অ্যাক্সনের মায়েলিন শিথের নির্দিষ্ট ব্যবধানে অবস্থিত অনাবৃত খাঁজ বা বিরতিকে কী বলা হয়?",
    options: [
      { id: "opt_bio_10_22_a", text: "র‍্যানভিয়ারের পর্ব", isCorrect: true },
      { id: "opt_bio_10_22_b", text: "অ্যাক্সন হিলক", isCorrect: false },
      { id: "opt_bio_10_22_c", text: "নিসল দানা", isCorrect: false },
      { id: "opt_bio_10_22_d", text: "সিন্যাপসের ফাঁক", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: র‍্যানভিয়ারের পর্ব।",
      coreConcept: "মায়েলিন স্তর অবিচ্ছিন্ন নয়। নির্দিষ্ট দূরত্ব পরপর যে মায়েলিনবিহীন অংশে নিউরিলেমা অ্যাক্সনকে সরাসরি স্পর্শ করে, সেটিই র‍্যানভিয়ারের পর্ব।",
      distractorAnalysis: {
        opt_bio_10_22_b: "অ্যাক্সন হিলক হলো কোষদেহের যেখান থেকে অ্যাক্সনের উৎপত্তি হয়।",
        opt_bio_10_22_c: "নিসল দানা কোষদেহে প্রোটিন সংশ্লেষণকারী সাইটোপ্লাজমীয় উপাদান।",
        opt_bio_10_22_d: "সিন্যাপসের ফাঁক থাকে দুটি নিউরনের মাঝখানে, একই অ্যাক্সনের মায়েলিনের মাঝে নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 216
      },
      proTipShortcut: "মায়েলিনের বিরতি = র‍্যানভিয়ারের পর্ব।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_23",
    topicId: "top_ssc_biology_ch10_3",
    type: "MCQ",
    stem: "একটি নিউরনের অ্যাক্সন টারমিনাল ও পরবর্তী নিউরনের ডেনড্রাইটের মাঝের সূক্ষ্ম ফাঁকা সংযোগস্থলকে কী বলে?",
    options: [
      { id: "opt_bio_10_23_a", text: "সিন্যাপস", isCorrect: true },
      { id: "opt_bio_10_23_b", text: "মেনিনজেস", isCorrect: false },
      { id: "opt_bio_10_23_c", text: "কর্পাস ক্যালোসাম", isCorrect: false },
      { id: "opt_bio_10_23_d", text: "সেন্ট্রোসোম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সিন্যাপস।",
      coreConcept: "দুটি নিউরন সরাসরি জোড়া লাগানো থাকে না। এদের মাঝের সূক্ষ্ম ফাঁকা সন্ধিস্থলই সিন্যাপস; তাড়না এটি পার হয় তড়িৎ রাসায়নিক পদ্ধতিতে।",
      distractorAnalysis: {
        opt_bio_10_23_b: "মেনিনজেস হলো মস্তিষ্কের ত্রিস্তরীয় আবরণী।",
        opt_bio_10_23_c: "কর্পাস ক্যালোসাম গুরুমস্তিষ্কের দুই গোলার্ধকে যুক্ত করে।",
        opt_bio_10_23_d: "সেন্ট্রোসোম কোষ অঙ্গাণু।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 216
      },
      proTipShortcut: "দুই নিউরনের মাঝের সন্ধি = সিন্যাপস।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_24",
    topicId: "top_ssc_biology_ch10_3",
    type: "MCQ",
    stem: "নিচের কোনটি একটি নিউরোট্রান্সমিটার, যা সিন্যাপসে স্নায়ু তাড়না পারাপারে কাজ করে?",
    options: [
      { id: "opt_bio_10_24_a", text: "অ্যাসিটাইলকোলিন", isCorrect: true },
      { id: "opt_bio_10_24_b", text: "হিমোগ্লোবিন", isCorrect: false },
      { id: "opt_bio_10_24_c", text: "পেপসিন", isCorrect: false },
      { id: "opt_bio_10_24_d", text: "ইনসুলিন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যাসিটাইলকোলিন।",
      coreConcept: "সিন্যাপসে থাকা রাসায়নিক তরলকে পাঠ্যবইয়ে নিউরোহিউমার বলা হয়েছে। অ্যাসিটাইলকোলিন এমন একটি নিউরোট্রান্সমিটার; নামটি বইয়ে নেই, তবে জেনে রাখা ভালো।",
      distractorAnalysis: {
        opt_bio_10_24_b: "হিমোগ্লোবিন রক্তের লোহিত কণিকায় অক্সিজেন পরিবহনকারী প্রোটিন।",
        opt_bio_10_24_c: "পেপসিন পাকস্থলীর প্রোটিন পরিপাককারী এনজাইম।",
        opt_bio_10_24_d: "ইনসুলিন অগ্ন্যাশয় নিঃসৃত হরমোন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 216
      },
      proTipShortcut: "সিন্যাপসের বার্তাবাহক রাসায়নিক = নিউরোহিউমার বা নিউরোট্রান্সমিটার।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_25",
    topicId: "top_ssc_biology_ch10_3",
    type: "MCQ",
    stem: "সিন্যাপসের মধ্য দিয়ে স্নায়ু তাড়না সর্বদা এক দিকে প্রবাহিত হয় কেন?",
    options: [
      { id: "opt_bio_10_25_a", text: "বার্তাবাহক রাসায়নিক শুধু অ্যাক্সন প্রান্ত থেকে বের হয়", isCorrect: true },
      { id: "opt_bio_10_25_b", text: "ডেনড্রাইটের দৈর্ঘ্য অ্যাক্সনের চেয়ে অনেক কম হয়", isCorrect: false },
      { id: "opt_bio_10_25_c", text: "অ্যাক্সনের কোষদেহ সব তাড়না শোষণ করে নেয়", isCorrect: false },
      { id: "opt_bio_10_25_d", text: "মায়েলিন শিথ উল্টো দিকের প্রবাহ আটকে দেয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বার্তাবাহক রাসায়নিক শুধু অ্যাক্সন প্রান্ত থেকে বের হয়।",
      coreConcept: "নিউরোট্রান্সমিটারের থলি থাকে অ্যাক্সন প্রান্তে, আর তার গ্রাহক থাকে পরের কোষের ঝিল্লিতে। তাই তাড়না অ্যাক্সন থেকে ডেনড্রাইটের দিকে যায়, উল্টো দিকে নয়।",
      distractorAnalysis: {
        opt_bio_10_25_b: "প্রবর্ধকের দৈর্ঘ্যের সাথে সিন্যাপসে প্রবাহের দিকের সম্পর্ক নেই।",
        opt_bio_10_25_c: "কোষদেহ তাড়না শোষণ করে শেষ করে দেয় না, বরং অ্যাক্সনে পৌঁছে দেয়।",
        opt_bio_10_25_d: "মায়েলিন অ্যাক্সনকে অন্তরিত রাখে; সিন্যাপসে মায়েলিন থাকে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 216
      },
      proTipShortcut: "থলি এক পাশে, গ্রাহক অন্য পাশে, তাই পথও একমুখী।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_26",
    topicId: "top_ssc_biology_ch10_3",
    type: "MCQ",
    stem: "মানবদেহে মস্তিষ্ক থেকে কত জোড়া করোটি স্নায়ু (Cranial nerves) উৎপন্ন হয়?",
    options: [
      { id: "opt_bio_10_26_a", text: "১০ জোড়া", isCorrect: false },
      { id: "opt_bio_10_26_b", text: "১২ জোড়া", isCorrect: true },
      { id: "opt_bio_10_26_c", text: "৩১ জোড়া", isCorrect: false },
      { id: "opt_bio_10_26_d", text: "৩৩ জোড়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১২ জোড়া।",
      coreConcept: "মস্তিষ্ক থেকে ১২ জোড়া করোটিক স্নায়ু বের হয়; এর ৮ জোড়া উৎপন্ন হয় মেডুলা অবলংগাটা থেকে। মেরুরজ্জু থেকে বের হয় ৩১ জোড়া মেরুরজ্জীয় স্নায়ু।",
      distractorAnalysis: {
        opt_bio_10_26_a: "মানুষে করোটিক স্নায়ু ১০ জোড়া নয়; মাছ ও ব্যাঙে সাধারণত ১০ জোড়া থাকে।",
        opt_bio_10_26_c: "৩১ জোড়া হলো সুষুম্না স্নায়ু (Spinal nerves)।",
        opt_bio_10_26_d: "৩৩টি হলো মানুষের কশেরুকা (Vertebrae), স্নায়ু নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 218
      },
      proTipShortcut: "করোটি স্নায়ু ১২ জোড়া (২৪টি), সুষুম্না স্নায়ু ৩১ জোড়া (৬২টি)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_27",
    topicId: "top_ssc_biology_ch10_3",
    type: "MCQ",
    stem: "মেরুরজ্জু বা সুষুম্নাকাণ্ড থেকে কত জোড়া স্নায়ু বের হয়?",
    options: [
      { id: "opt_bio_10_27_a", text: "১২ জোড়া", isCorrect: false },
      { id: "opt_bio_10_27_b", text: "৩১ জোড়া", isCorrect: true },
      { id: "opt_bio_10_27_c", text: "২৩ জোড়া", isCorrect: false },
      { id: "opt_bio_10_27_d", text: "৪৬ জোড়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৩১ জোড়া।",
      coreConcept: "দুই কশেরুকার মাঝের ছিদ্র দিয়ে মেরুরজ্জু থেকে ৩১ জোড়া মেরুরজ্জীয় স্নায়ু বের হয়। এগুলো মিশ্র প্রকৃতির, অর্থাৎ সংবেদী ও মোটর দুই ধরনের তন্তুই থাকে।",
      distractorAnalysis: {
        opt_bio_10_27_a: "১২ জোড়া হলো করোটি স্নায়ু।",
        opt_bio_10_27_c: "২৩ জোড়া হলো মানুষের দেহকোষের ক্রোমোজোম সংখ্যা।",
        opt_bio_10_27_d: "৪৬ জোড়া কোনো স্নায়ুর সংখ্যা নয়; মানুষের মোট ক্রোমোজোম ৪৬টি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 218
      },
      proTipShortcut: "সুষুম্না স্নায়ু ৩১ জোড়া।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_28",
    topicId: "top_ssc_biology_ch10_3",
    type: "MCQ",
    stem: "হৃৎপিণ্ড, অন্ত্র, পাকস্থলী ও অগ্ন্যাশয়ের মতো যেসব অঙ্গের ওপর আমাদের ইচ্ছার নিয়ন্ত্রণ নেই, সেগুলো পরিচালনা করে কোনটি?",
    options: [
      { id: "opt_bio_10_28_a", text: "সুষুম্না স্নায়ুতন্ত্র", isCorrect: false },
      { id: "opt_bio_10_28_b", text: "ঐচ্ছিক স্নায়ুতন্ত্র", isCorrect: false },
      { id: "opt_bio_10_28_c", text: "স্বয়ংক্রিয় স্নায়ুতন্ত্র", isCorrect: true },
      { id: "opt_bio_10_28_d", text: "সেরিব্রাল কর্টেক্স", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: স্বয়ংক্রিয় স্নায়ুতন্ত্র।",
      coreConcept: "স্বয়ংক্রিয় স্নায়ুতন্ত্র প্রান্তীয় স্নায়ুতন্ত্রের অংশ। এর দুটি ভাগ: সিমপ্যাথেটিক ও প্যারাসিমপ্যাথেটিক। দেহের ভেতরের অনৈচ্ছিক অঙ্গের কাজ এটি পরিচালনা করে।",
      distractorAnalysis: {
        opt_bio_10_28_a: "সুষুম্না স্নায়ু মূলত হাত-পা ও দেহের বাকি অংশের চলন ও অনুভূতির সাথে যুক্ত।",
        opt_bio_10_28_b: "ঐচ্ছিক স্নায়ুতন্ত্র কঙ্কাল পেশির ইচ্ছাধীন সঞ্চালন চালায়।",
        opt_bio_10_28_d: "সেরিব্রাল কর্টেক্স চিন্তা, স্মৃতি ও ঐচ্ছিক পেশির কাজ নিয়ন্ত্রণ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 218
      },
      proTipShortcut: "ইচ্ছার বাইরে চলে = স্বয়ংক্রিয় স্নায়ুতন্ত্র।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.3: CQs (Questions 29, 30)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_29",
    topicId: "top_ssc_biology_ch10_3",
    type: "CQ_CREATIVE",
    stem: "জীববিজ্ঞান ক্লাসে শিক্ষক স্লাইডে একটি কোষ দেখিয়ে বললেন, “মানবদেহের দীর্ঘতম কোষগুলো এই ধরনের। পরিণত অবস্থায় এগুলো সাধারণত বিভাজিত হয় না। এর কোষদেহ থেকে বের হওয়া একটি দীর্ঘ তন্তুর চারদিকে স্নেহ পদার্থের স্তর আছে, যা কিছু দূর পরপর বিচ্ছিন্ন থাকে।”",
    options: null,
    explanation: {
      directAnswer: "কোষটি নিউরন; এর কোষদেহ, ডেনড্রন-ডেনড্রাইট ও মায়েলিনে ঢাকা অ্যাক্সন আছে। মায়েলিন ও র‍্যানভিয়ারের পর্ব একসাথে থাকায় তাড়না দ্রুত ও অপচয় ছাড়া দূরে পৌঁছায়।",
      coreConcept: "নিউরনের গঠন এবং মায়েলিন ও র‍্যানভিয়ারের পর্বের কারণে তাড়না দ্রুত পরিবাহিত হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 215
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "গঠন ও কাজের একক লিখলে ১।" },
      kha: { mark: 2, criteria: "প্রতিটি সঠিক পার্থক্যে ১, মোট ২।" },
      ga: { mark: 3, criteria: "কোষটিকে নিউরন হিসেবে শনাক্ত করলে ১; পরিচ্ছন্ন চিত্রে বা বর্ণনায় অন্তত চারটি অংশ ঠিক চিহ্নিত করলে ২।" },
      gha: { mark: 4, criteria: "মায়েলিন ও র‍্যানভিয়ারের পর্ব শনাক্ত করলে ১; মায়েলিনের কাজ লিখলে ১; পর্বে তাড়না লাফিয়ে চলা ও দ্রুত হওয়ার ব্যাখ্যায় ১; দুটির যৌথ প্রয়োজন নিয়ে সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_30",
    topicId: "top_ssc_biology_ch10_3",
    type: "CQ_CREATIVE",
    stem: "ইলেকট্রন মাইক্রোস্কোপে পাশাপাশি দুটি নিউরনের ছবি দেখার সময় লক্ষ করা গেল, প্রথম নিউরনের শেষ প্রান্তের গোলাকার থলি থেকে এক ধরনের তরল রাসায়নিক পদার্থ বের হয়ে ক্ষুদ্র ফাঁকা স্থান পার হচ্ছে এবং পরের নিউরনের শাখায় পৌঁছাচ্ছে। শিক্ষক বললেন, “এই সংযোগস্থলের কারণেই স্নায়ু তাড়না উল্টো পথে ফিরে আসে না।”",
    options: null,
    explanation: {
      directAnswer: "সংযোগস্থলটি সিন্যাপস; সেখানে তাড়না তড়িৎ → রাসায়নিক → তড়িৎ রূপে পার হয়। বার্তাবাহক রাসায়নিকের থলি এক পাশে ও গ্রাহক অন্য পাশে থাকায় সিন্যাপস একমুখী ভালভের মতো কাজ করে।",
      coreConcept: "সিন্যাপসে তাড়না তড়িৎ রাসায়নিক পদ্ধতিতে এক দিকে পরিবাহিত হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৩",
        pageNumber: 216
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "দুই নিউরনের সংযোগস্থল এবং মাঝে ফাঁক থাকার কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "সংজ্ঞায় রাসায়নিক পদার্থ ও তাড়না পারাপারের কথা থাকলে ১; একটি সঠিক উদাহরণে ১।" },
      ga: { mark: 3, criteria: "সংযোগস্থলকে সিন্যাপস বললে ১; রাসায়নিক নিঃসরণ ও ফাঁক পার হওয়া লিখলে ১; গ্রাহকে যুক্ত হয়ে নতুন তাড়না সৃষ্টি লিখলে ১।" },
      gha: { mark: 4, criteria: "থলি ও গ্রাহকের অবস্থান দিয়ে একমুখিতা ব্যাখ্যা করলে ২; একমুখিতার সুবিধা লিখলে ১; তুলনাটির যথার্থতা নিয়ে যুক্তিসহ সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "HARD",
    boardSource: "ক্যাডেট কলেজ মডেল",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
