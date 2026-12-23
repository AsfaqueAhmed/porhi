import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter13QuestionsBatch1: QuestionData[] = [
  // -------------------------------------------------------------------------
  // Topic 13.1: বাস্তুতন্ত্রের ধারণা ও উপাদানসমূহ (MCQs: q_bio_13_01 to q_bio_13_12)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_13_01",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "কোন তিনটি প্রধান উপাদান মিলে একটি স্থানের বাস্তুতন্ত্র গড়ে ওঠে?",
    options: [
      { id: "opt_bio_13_01_a", text: "জীব সম্প্রদায়, জড় পদার্থ ও ভৌত পরিবেশ", isCorrect: true },
      { id: "opt_bio_13_01_b", text: "উৎপাদক, খাদক ও বিয়োজক", isCorrect: false },
      { id: "opt_bio_13_01_c", text: "অজৈব বস্তু, জৈব বস্তু ও হিউমাস", isCorrect: false },
      { id: "opt_bio_13_01_d", text: "মাটি, পানি ও বায়ুপ্রবাহ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জীব সম্প্রদায়, জড় পদার্থ ও ভৌত পরিবেশ।",
      coreConcept: "জীব সম্প্রদায়, পরিবেশের জড় পদার্থ এবং ভৌত পরিবেশ মিলে কোনো স্থানের বাস্তুতন্ত্র (Ecosystem) গড়ে ওঠে। এদের মধ্যে জীব উপাদান সবচেয়ে বৈচিত্র্যময়।",
      distractorAnalysis: {
        opt_bio_13_01_b: "এগুলো কেবল জীবজ উপাদানের তিনটি ভাগ; জড় ও ভৌত উপাদান বাদ পড়ে।",
        opt_bio_13_01_c: "এগুলো শুধু জড় উপাদানের অন্তর্ভুক্ত; হিউমাস নিজেই জৈব বস্তু।",
        opt_bio_13_01_d: "এগুলো পরিবেশের অংশ, কিন্তু এখানে কোনো জীব সম্প্রদায় নেই; জীব ছাড়া বাস্তুতন্ত্র হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.১",
        pageNumber: 284
      },
      proTipShortcut: "বাস্তুতন্ত্র = জড় + ভৌত + জীব। আর জীব = উৎপাদক + খাদক + বিয়োজক।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_02",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "নিচের কোনটি বাস্তুতন্ত্রের অজৈব (Inorganic) উপাদান?",
    options: [
      { id: "opt_bio_13_02_a", text: "মাটিতে জমা হিউমাস", isCorrect: false },
      { id: "opt_bio_13_02_b", text: "ক্যালসিয়াম ও পটাশিয়াম", isCorrect: true },
      { id: "opt_bio_13_02_c", text: "মৃত পাতা ও কঙ্কাল", isCorrect: false },
      { id: "opt_bio_13_02_d", text: "প্রাণীর বর্জ্য পদার্থ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্যালসিয়াম ও পটাশিয়াম।",
      coreConcept: "যেসব পদার্থ কোনো জীবদেহ থেকে আসেনি, বরং জীবের উদ্ভবের আগেই পরিবেশে ছিল, সেগুলো অজৈব উপাদান। যেমন ক্যালসিয়াম, পটাশিয়াম, লৌহ, নাইট্রোজেন, অক্সিজেন, কার্বন ডাই-অক্সাইড।",
      distractorAnalysis: {
        opt_bio_13_02_a: "হিউমাস জীবের বর্জ্য ও মৃতদেহ থেকে আসে, তাই এটি জৈব উপাদান।",
        opt_bio_13_02_c: "এগুলো জীবদেহ থেকে এসেছে, তাই জৈব উপাদান।",
        opt_bio_13_02_d: "বর্জ্য জীবদেহ থেকে আসে, তাই এটিও জৈব উপাদান।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.১",
        pageNumber: 285
      },
      proTipShortcut: "জীবদেহ থেকে এলে জৈব, না এলে অজৈব।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_03",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "ড্যাফনিয়া পুকুরের পানিতে ভাসমান একটি অতিক্ষুদ্র প্রাণী, যা ফাইটোপ্ল্যাংকটন খেয়ে বাঁচে। পুকুরের বাস্তুতন্ত্রে এটি কোন স্তরের জীব?",
    options: [
      { id: "opt_bio_13_03_a", text: "উৎপাদক স্তর", isCorrect: false },
      { id: "opt_bio_13_03_b", text: "প্রথম স্তরের খাদক", isCorrect: true },
      { id: "opt_bio_13_03_c", text: "দ্বিতীয় স্তরের খাদক", isCorrect: false },
      { id: "opt_bio_13_03_d", text: "বিয়োজক স্তর", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রথম স্তরের খাদক।",
      coreConcept: "ভাসমান ক্ষুদ্র প্রাণীদের জুপ্ল্যাংকটন বলে। এরা নিজেরা খাদ্য তৈরি করতে পারে না, সরাসরি উৎপাদক (ফাইটোপ্ল্যাংকটন) খায়; তাই এরা প্রথম স্তরের খাদক।",
      distractorAnalysis: {
        opt_bio_13_03_a: "ভলভক্স ও স্পাইরোগাইরা হলো উৎপাদক (ফাইটোপ্ল্যাংকটন)।",
        opt_bio_13_03_c: "ছোট মাছ ও ব্যাঙ যারা জুপ্ল্যাংকটন খায় তারা দ্বিতীয় স্তরের খাদক।",
        opt_bio_13_03_d: "পুকুরের তলদেশের কাদার ব্যাকটেরিয়া ও ছত্রাক হলো বিয়োজক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.২",
        pageNumber: 288
      },
      proTipShortcut: "জুপ্ল্যাংকটন = ভাসমান ক্ষুদ্র প্রাণী = ১ম স্তরের খাদক।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_04",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "বিয়োজককে 'পরিবর্তক' বলা হয় কেন?",
    options: [
      { id: "opt_bio_13_04_a", text: "সূর্যের আলোকশক্তিকে খাদ্যের রাসায়নিক শক্তিতে পরিণত করে বলে", isCorrect: false },
      { id: "opt_bio_13_04_b", text: "মৃতদেহ ও বর্জ্য ভেঙে উদ্ভিদের গ্রহণযোগ্য উপাদানে পরিণত করে বলে", isCorrect: true },
      { id: "opt_bio_13_04_c", text: "তৃণভোজী প্রাণীর দেহকে মাংসাশী প্রাণীর খাদ্যে পরিণত করে বলে", isCorrect: false },
      { id: "opt_bio_13_04_d", text: "নিজেরা এক খাদ্যস্তর থেকে আরেক খাদ্যস্তরে রূপান্তরিত হয় বলে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মৃতদেহ ও বর্জ্য ভেঙে উদ্ভিদের গ্রহণযোগ্য উপাদানে পরিণত করে বলে।",
      coreConcept: "ব্যাকটেরিয়া ও ছত্রাক উদ্ভিদ ও প্রাণীর বর্জ্য এবং মৃতদেহ থেকে খাদ্য নেয়। এতে বর্জ্য বিয়োজিত হয়ে মাটি বা পানিতে মেশে এবং উদ্ভিদ তা আবার খাদ্য উপাদান হিসেবে নিতে পারে।",
      distractorAnalysis: {
        opt_bio_13_04_a: "এটি উৎপাদক সবুজ উদ্ভিদের কাজ।",
        opt_bio_13_04_c: "তৃণভোজী থেকে মাংসাশীতে খাদ্য যায় সরাসরি ভক্ষণের মাধ্যমে, বিয়োজকের মাধ্যমে নয়।",
        opt_bio_13_04_d: "বিয়োজক নিজে স্তর বদলায় না; তারা পদার্থকে বদলায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.১",
        pageNumber: 286
      },
      proTipShortcut: "পরিবর্তক বদলায় পদার্থকে, নিজেকে নয়।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_05",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "পুকুরের পানিতে ভাসমান ক্ষুদ্র উদ্ভিদ, যারা সালোকসংশ্লেষণ করে খাদ্য তৈরি করে, তাদের কী বলে?",
    options: [
      { id: "opt_bio_13_05_a", text: "ফাইটোপ্ল্যাংকটন", isCorrect: true },
      { id: "opt_bio_13_05_b", text: "জুপ্ল্যাংকটন", isCorrect: false },
      { id: "opt_bio_13_05_c", text: "ম্যাক্রোফাইট", isCorrect: false },
      { id: "opt_bio_13_05_d", text: "বিয়োজক", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফাইটোপ্ল্যাংকটন।",
      coreConcept: "পানিতে ভাসমান ক্ষুদ্র জীবদের প্ল্যাংকটন বলে। উদ্ভিদ প্ল্যাংকটন হলো ফাইটোপ্ল্যাংকটন (উৎপাদক), আর প্রাণী প্ল্যাংকটন হলো জুপ্ল্যাংকটন (প্রথম স্তরের খাদক)।",
      distractorAnalysis: {
        opt_bio_13_05_b: "জুপ্ল্যাংকটন হলো ভাসমান ক্ষুদ্র প্রাণী; এরা খাদ্য তৈরি করতে পারে না।",
        opt_bio_13_05_c: "ম্যাক্রোফাইট খালি চোখে দেখা যায় এমন বড় জলজ উদ্ভিদ, ভাসমান অতিক্ষুদ্র জীব নয়।",
        opt_bio_13_05_d: "বিয়োজক হলো মৃতজীবী ছত্রাক ও ব্যাকটেরিয়া।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.২",
        pageNumber: 287
      },
      proTipShortcut: "ফাইটো = উদ্ভিদ, জু = প্রাণী।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_06",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "মানুষ একই সাথে উদ্ভিদ ও প্রাণী খায়। খাদ্যাভ্যাসের ভিত্তিতে মানুষকে কী বলা হয়?",
    options: [
      { id: "opt_bio_13_06_a", text: "তৃণভোজী (Herbivorous)", isCorrect: false },
      { id: "opt_bio_13_06_b", text: "মাংসাশী (Carnivorous)", isCorrect: false },
      { id: "opt_bio_13_06_c", text: "সর্বভুক (Omnivorous)", isCorrect: true },
      { id: "opt_bio_13_06_d", text: "আবর্জনাভুক (Scavenger)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সর্বভুক (Omnivorous)।",
      coreConcept: "বাস্তুতন্ত্রে কিছু প্রাণী একাই বিভিন্ন স্তরের খাদকের ভূমিকা রাখে। মানুষ শাকসবজি খেলে প্রথম স্তরের খাদক, আবার তৃণভোজী প্রাণী খেলে দ্বিতীয় স্তরের খাদক; তাই মানুষ সর্বভুক।",
      distractorAnalysis: {
        opt_bio_13_06_a: "তৃণভোজী কেবল উদ্ভিদ থেকে খাদ্য নেয়; মানুষ মাছ-মাংসও খায়।",
        opt_bio_13_06_b: "মাংসাশী কেবল প্রাণী খায়; মানুষ শস্য ও শাকসবজিও খায়।",
        opt_bio_13_06_d: "আবর্জনাভুক মৃত প্রাণীর মাংস বা আবর্জনা খায়; যেমন শকুন, কাক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.১",
        pageNumber: 286
      },
      proTipShortcut: "মানুষ = একাধিক স্তরের খাদক = সর্বভুক।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_07",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "বাস্তুতন্ত্রের ভৌত (Physical) উপাদান হিসেবে বিবেচিত হয় কোনটি?",
    options: [
      { id: "opt_bio_13_07_a", text: "নাইট্রোজেন ও ক্যালসিয়াম", isCorrect: false },
      { id: "opt_bio_13_07_b", text: "সূর্যালোকের পরিমাণ ও বায়ুর চাপ", isCorrect: true },
      { id: "opt_bio_13_07_c", text: "প্রাণীর পচনশীল মৃতদেহ", isCorrect: false },
      { id: "opt_bio_13_07_d", text: "শৈবাল ও ফাইটোপ্ল্যাংকটন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সূর্যালোকের পরিমাণ ও বায়ুর চাপ।",
      coreConcept: "সূর্যালোকের পরিমাণ, তাপমাত্রা, বায়ুতে জলীয় বাষ্পের পরিমাণ, বায়ুর চাপ ও বায়ুপ্রবাহ, গভীরতা ও উচ্চতা—এসব ভৌত উপাদান। এগুলো মিলে অঞ্চলের আবহাওয়া ও জলবায়ু গড়ে ওঠে।",
      distractorAnalysis: {
        opt_bio_13_07_a: "এগুলো অজৈব বস্তু, অর্থাৎ জড় উপাদান।",
        opt_bio_13_07_c: "এটি জৈব বস্তু, অর্থাৎ জড় উপাদান।",
        opt_bio_13_07_d: "এরা উৎপাদক, অর্থাৎ জীবজ উপাদান।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.১",
        pageNumber: 285
      },
      proTipShortcut: "ভৌত = আলো, বাতাস, তাপমাত্রা, আর্দ্রতা।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_08",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "রাসায়নিক বর্জ্যের কারণে একটি পুকুরের সব বিয়োজক মারা গেল। এর ফলে কী ঘটবে?",
    options: [
      { id: "opt_bio_13_08_a", text: "মৃতদেহ জমতে থাকবে এবং উৎপাদকের পুষ্টির জোগান কমবে", isCorrect: true },
      { id: "opt_bio_13_08_b", text: "ফাইটোপ্ল্যাংকটনের সংখ্যা ক্রমাগত বাড়তে থাকবে", isCorrect: false },
      { id: "opt_bio_13_08_c", text: "ছোট মাছ সরাসরি সৌরশক্তি দিয়ে খাদ্য তৈরি করবে", isCorrect: false },
      { id: "opt_bio_13_08_d", text: "খাদকের সংখ্যা কমলেও পুষ্টিপ্রবাহ আগের মতোই চলবে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মৃতদেহ জমতে থাকবে এবং উৎপাদকের পুষ্টির জোগান কমবে।",
      coreConcept: "পুকুরের বিয়োজক (ছত্রাক ও ব্যাকটেরিয়া) পচনে সাহায্য করে উৎপাদকের ব্যবহারযোগ্য জৈব ও অজৈব পদার্থ ফিরিয়ে দেয়। বিয়োজক না থাকলে এই ফেরার পথ বন্ধ হয়, উৎপাদক কমে এবং ধীরে ধীরে সব খাদক খাদ্যসংকটে পড়ে।",
      distractorAnalysis: {
        opt_bio_13_08_b: "পুষ্টি ফেরত না এলে উৎপাদকের বৃদ্ধি কমবে, বাড়বে না।",
        opt_bio_13_08_c: "প্রাণীর ক্লোরোফিল নেই; কোনো প্রাণীই নিজের খাদ্য তৈরি করতে পারে না।",
        opt_bio_13_08_d: "পুষ্টিপ্রবাহে মৃতদেহ থেকে পুষ্টি ফেরানোর কাজটি বিয়োজকের; সেটি থেমে গেলে প্রবাহ ভেঙে পড়ে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.২",
        pageNumber: 288
      },
      proTipShortcut: "বিয়োজক বন্ধ → পুষ্টির ফেরা বন্ধ → উৎপাদক কমে।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_09",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "পুকুরের বাস্তুতন্ত্রে 'বোয়াল মাছ' কোন স্তরের খাদক হিসেবে অবস্থান করে?",
    options: [
      { id: "opt_bio_13_09_a", text: "প্রথম স্তরের খাদক", isCorrect: false },
      { id: "opt_bio_13_09_b", text: "দ্বিতীয় স্তরের খাদক", isCorrect: false },
      { id: "opt_bio_13_09_c", text: "তৃতীয় বা সর্বোচ্চ স্তরের খাদক", isCorrect: true },
      { id: "opt_bio_13_09_d", text: "উৎপাদক", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: তৃতীয় বা সর্বোচ্চ স্তরের খাদক।",
      coreConcept: "শোল, বোয়াল, ভেটকির মতো বড় মাছ এবং বক ছোট মাছ, চিংড়ি ইত্যাদি দ্বিতীয় স্তরের খাদককে খায়। তাই পুকুরে এরা তৃতীয় স্তরের বা সর্বোচ্চ খাদক।",
      distractorAnalysis: {
        opt_bio_13_09_a: "১ম স্তরের খাদক হলো জুপ্ল্যাংকটন ও তৃণভোজী কীট।",
        opt_bio_13_09_b: "২য় স্তরের খাদক হলো পুঁটি বা মলা মাছ ও ব্যাঙ যা জুপ্ল্যাংকটন খায়।",
        opt_bio_13_09_d: "বোয়াল প্রাণী; এর ক্লোরোফিল নেই, তাই নিজের খাদ্য তৈরি করতে পারে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.২",
        pageNumber: 288
      },
      proTipShortcut: "শোল, বোয়াল, ভেটকি, বক = ৩য় স্তর।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_10",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "বাস্তুতন্ত্রের জীবজ উপাদানের মধ্যে কে সূর্যালোক ব্যবহার করে অজৈব পদার্থ থেকে খাদ্য তৈরি করে?",
    options: [
      { id: "opt_bio_13_10_a", text: "উৎপাদক", isCorrect: true },
      { id: "opt_bio_13_10_b", text: "১ম স্তরের খাদক", isCorrect: false },
      { id: "opt_bio_13_10_c", text: "বিয়োজক", isCorrect: false },
      { id: "opt_bio_13_10_d", text: "শীর্ষ খাদক", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: উৎপাদক।",
      coreConcept: "সবুজ উদ্ভিদ সূর্যালোকের উপস্থিতিতে বাতাসের CO₂ ও মাটির পানি থেকে সালোকসংশ্লেষণে শর্করা তৈরি করে। তাই এরা উৎপাদক বা স্বভোজী (Autotroph)।",
      distractorAnalysis: {
        opt_bio_13_10_b: "১ম স্তরের খাদক উৎপাদক খেয়ে পুষ্টি লাভ করে।",
        opt_bio_13_10_c: "বিয়োজক জৈব যৌগ ভেঙে খাদ্য গ্রহণ করে।",
        opt_bio_13_10_d: "শীর্ষ খাদক অন্যান্য প্রাণীকে শিকার করে খাদ্য পায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.১",
        pageNumber: 285
      },
      proTipShortcut: "সৌরশক্তি আবদ্ধকারী = উৎপাদক।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_11",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "পাঠ্যবই অনুযায়ী পুকুরের বাস্তুতন্ত্রে প্রথম স্তরের খাদক কোনটি?",
    options: [
      { id: "opt_bio_13_11_a", text: "শোল ও বোয়াল মাছ", isCorrect: false },
      { id: "opt_bio_13_11_b", text: "রুই ও কাতলা মাছ", isCorrect: true },
      { id: "opt_bio_13_11_c", text: "ভেটকি মাছ ও বক", isCorrect: false },
      { id: "opt_bio_13_11_d", text: "ছোট মাছ ও ব্যাঙ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: রুই ও কাতলা মাছ।",
      coreConcept: "ভাসমান ক্ষুদে পোকা, মশার শূককীট, জুপ্ল্যাংকটনের পাশাপাশি রুই ও কাতলা মাছও সরাসরি উৎপাদক খেয়ে বাঁচে। তাই এরা প্রথম স্তরের খাদক।",
      distractorAnalysis: {
        opt_bio_13_11_a: "এরা বড় মাংসাশী মাছ; তৃতীয় স্তরের বা সর্বোচ্চ খাদক।",
        opt_bio_13_11_c: "এরাও ছোট মাছ খায়, তাই তৃতীয় স্তরের খাদক।",
        opt_bio_13_11_d: "এরা প্রথম স্তরের খাদককে খায়, তাই দ্বিতীয় স্তরের খাদক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.২",
        pageNumber: 288
      },
      proTipShortcut: "মাছ মানেই মাংসাশী নয়: রুই-কাতলা ১ম স্তর, শোল-বোয়াল-ভেটকি ৩য় স্তর।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_12",
    topicId: "top_ssc_biology_ch13_1",
    type: "MCQ",
    stem: "বাস্তুতন্ত্রের জৈব বস্তু সচরাচর কী নামে পরিচিত?",
    options: [
      { id: "opt_bio_13_12_a", text: "অ্যাগার", isCorrect: false },
      { id: "opt_bio_13_12_b", text: "হিউমাস", isCorrect: true },
      { id: "opt_bio_13_12_c", text: "প্ল্যাংকটন", isCorrect: false },
      { id: "opt_bio_13_12_d", text: "লাইকেন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হিউমাস।",
      coreConcept: "উদ্ভিদ ও প্রাণীর বর্জ্য বা মৃতদেহ থেকে যেসব জড় বস্তু বাস্তুতন্ত্রে যোগ হয় তারা জৈব উপাদান, যা হিউমাস নামে পরিচিত। এতে উদ্ভিদ ও প্রাণীর কোষ, টিস্যু ও অঙ্গ থাকে এবং এটি উদ্ভিদের জন্য বেশি পুষ্টিকর।",
      distractorAnalysis: {
        opt_bio_13_12_a: "অ্যাগার জমাট বাঁধার উপাদান, যা টিস্যু কালচারের মাধ্যমে ব্যবহৃত হয়।",
        opt_bio_13_12_c: "প্ল্যাংকটন হলো পানিতে ভাসমান ক্ষুদ্র জীব, জড় বস্তু নয়।",
        opt_bio_13_12_d: "লাইকেন হলো শৈবাল ও ছত্রাকের সহাবস্থান।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.১",
        pageNumber: 285
      },
      proTipShortcut: "হিউমাস = জৈব বস্তু, কিন্তু জীব নয়; তাই জড় উপাদান।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------------------
  // Topic 13.2: পুষ্টি স্তর, খাদ্যশৃঙ্খল ও খাদ্যজাল (MCQs: q_bio_13_13 to q_bio_13_24)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_13_13",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "পরজীবী খাদ্যশিকলের বৈশিষ্ট্য কোনটি?",
    options: [
      { id: "opt_bio_13_13_a", text: "পরজীবী অধিকাংশ ক্ষেত্রে পোষকের চেয়ে ছোট", isCorrect: true },
      { id: "opt_bio_13_13_b", text: "প্রতি ধাপে খাদক শিকারের চেয়ে আকারে বড়", isCorrect: false },
      { id: "opt_bio_13_13_c", text: "প্রথম ধাপে সবসময় সবুজ উদ্ভিদ থাকে", isCorrect: false },
      { id: "opt_bio_13_13_d", text: "মৃতদেহ থেকে শুরু হয়ে ছত্রাকে যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পরজীবী অধিকাংশ ক্ষেত্রে পোষকের চেয়ে ছোট।",
      coreConcept: "পরজীবী উদ্ভিদ ও প্রাণী অধিকাংশ ক্ষেত্রে নিজের চেয়ে বড় পোষকদেহ থেকে খাদ্য নেয়। কখনো একটি পরজীবীর উপর আরও ক্ষুদ্র পরজীবী নির্ভর করে; যেমন মানুষ → মশা → ডেঙ্গু ভাইরাস।",
      distractorAnalysis: {
        opt_bio_13_13_b: "এটি শিকারজীবী খাদ্যশিকলের বৈশিষ্ট্য।",
        opt_bio_13_13_c: "পরজীবী শিকলের প্রথম ধাপে সবুজ উদ্ভিদ না-ও থাকতে পারে, তাই এটি অসম্পূর্ণ।",
        opt_bio_13_13_d: "এটি মৃতজীবী খাদ্যশিকল।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৩",
        pageNumber: 289
      },
      proTipShortcut: "পরজীবী শিকলে জীব ক্রমে ছোট, শিকারজীবী শিকলে ক্রমে বড়।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_14",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "নিচের কোন খাদ্যশিকলে কোনো উৎপাদক থাকে না?",
    options: [
      { id: "opt_bio_13_14_a", text: "শিকারজীবী খাদ্যশিকল", isCorrect: false },
      { id: "opt_bio_13_14_b", text: "মৃতজীবী খাদ্যশিকল", isCorrect: true },
      { id: "opt_bio_13_14_c", text: "মাঠের ঘাস থেকে শুরু শিকল", isCorrect: false },
      { id: "opt_bio_13_14_d", text: "পুকুরের শৈবাল থেকে শুরু শিকল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মৃতজীবী খাদ্যশিকল।",
      coreConcept: "মৃতজীবী খাদ্যশিকল জীবের মৃতদেহ থেকে শুরু হয় (মৃতদেহ → ছত্রাক → কেঁচো)। উৎপাদক না থাকায় এটি অসম্পূর্ণ এবং শিকারজীবী খাদ্যশিকলের উপর নির্ভরশীল।",
      distractorAnalysis: {
        opt_bio_13_14_a: "এটি উৎপাদক থেকেই শুরু হয়; যেমন ঘাস → ফড়িং → ব্যাঙ।",
        opt_bio_13_14_c: "এখানে ঘাসই উৎপাদক।",
        opt_bio_13_14_d: "এখানে শৈবালই উৎপাদক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৩",
        pageNumber: 289
      },
      proTipShortcut: "মৃতদেহাবশেষ → ছত্রাক → কেঁচো = মৃতজীবী শৃঙ্খল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_15",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "কোনটি শিকারজীবী খাদ্যশিকলের সঠিক ক্রম?",
    options: [
      { id: "opt_bio_13_15_a", text: "ঘাস → ব্যাঙ → ফড়িং → সাপ → গুঁইসাপ", isCorrect: false },
      { id: "opt_bio_13_15_b", text: "ঘাস → ফড়িং → ব্যাঙ → সাপ → গুঁইসাপ", isCorrect: true },
      { id: "opt_bio_13_15_c", text: "গুঁইসাপ → সাপ → ব্যাঙ → ফড়িং → ঘাস", isCorrect: false },
      { id: "opt_bio_13_15_d", text: "ঘাস → ফড়িং → সাপ → ব্যাঙ → গুঁইসাপ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ঘাস → ফড়িং → ব্যাঙ → সাপ → গুঁইসাপ।",
      coreConcept: "ঘাস উৎপাদক; ফড়িং প্রথম, ব্যাঙ দ্বিতীয়, সাপ তৃতীয় এবং গুঁইসাপ সর্বোচ্চ স্তরের খাদক। তীরচিহ্ন খাদ্যশক্তি কোন দিকে যাচ্ছে তা দেখায়।",
      distractorAnalysis: {
        opt_bio_13_15_a: "ব্যাঙ ঘাস খায় না; ঘাস খায় ফড়িং, আর ফড়িংকে খায় ব্যাঙ।",
        opt_bio_13_15_c: "এটি উল্টো ক্রম; তীরচিহ্ন যাকে খাওয়া হয় তার থেকে খাদকের দিকে যায়।",
        opt_bio_13_15_d: "সাপ ব্যাঙকে খায়, ব্যাঙ সাপকে নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৩",
        pageNumber: 288
      },
      proTipShortcut: "তীরের মাথা সবসময় খাদকের দিকে।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_16",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "তৃতীয় ট্রফিক লেভেলে কোন জীব অবস্থান করে?",
    options: [
      { id: "opt_bio_13_16_a", text: "উৎপাদক সবুজ উদ্ভিদ", isCorrect: false },
      { id: "opt_bio_13_16_b", text: "প্রথম স্তরের খাদক", isCorrect: false },
      { id: "opt_bio_13_16_c", text: "দ্বিতীয় স্তরের খাদক", isCorrect: true },
      { id: "opt_bio_13_16_d", text: "তৃতীয় স্তরের খাদক", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দ্বিতীয় স্তরের খাদক।",
      coreConcept: "উৎপাদক = ১ম ট্রফিক লেভেল, প্রথম স্তরের খাদক = ২য়, দ্বিতীয় স্তরের খাদক = ৩য়, তৃতীয় স্তরের খাদক = ৪র্থ।",
      distractorAnalysis: {
        opt_bio_13_16_a: "উৎপাদক প্রথম বা সর্বনিম্ন ট্রফিক লেভেল।",
        opt_bio_13_16_b: "তৃণভোজী বা প্রথম স্তরের খাদক দ্বিতীয় ট্রফিক লেভেলে থাকে।",
        opt_bio_13_16_d: "তৃতীয় স্তরের খাদক চতুর্থ ট্রফিক লেভেলে থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "ট্রফিক লেভেলের নম্বর = খাদক স্তরের নম্বর + ১।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_17",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "খাদ্যজাল কীভাবে তৈরি হয়?",
    options: [
      { id: "opt_bio_13_17_a", text: "একই খাদক বিভিন্ন স্তরে থেকে একাধিক শিকলকে যুক্ত করে", isCorrect: true },
      { id: "opt_bio_13_17_b", text: "একটি প্রাণী সারাজীবন কেবল একটি খাদ্যই গ্রহণ করে", isCorrect: false },
      { id: "opt_bio_13_17_c", text: "বিয়োজক উৎপাদককে সরাসরি খাদ্যে পরিণত করে", isCorrect: false },
      { id: "opt_bio_13_17_d", text: "শক্তি উপরের স্তর থেকে আবার নিচের স্তরে ফিরে আসে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: একই খাদক বিভিন্ন স্তরে থেকে একাধিক শিকলকে যুক্ত করে।",
      coreConcept: "বাস্তুতন্ত্রে একই খাদক বিভিন্ন স্তরে স্থান পেতে পারে। এভাবে কয়েকটি খাদ্যশিকল একত্রিত হয়ে জালের মতো গঠন তৈরি করে, একে খাদ্যজাল বলে।",
      distractorAnalysis: {
        opt_bio_13_17_b: "এমন হলে শিকলগুলো আলাদা থাকত, জাল তৈরি হতো না।",
        opt_bio_13_17_c: "বিয়োজক মৃতদেহ ও বর্জ্য ভাঙে; এতে জাল তৈরি হয় না।",
        opt_bio_13_17_d: "শক্তিপ্রবাহ একমুখী; এটি ফেরে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৩",
        pageNumber: 289
      },
      proTipShortcut: "একাধিক খাদ্যশৃঙ্খলের আন্তঃসংযোগ = খাদ্যজাল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_18",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "খাদ্যজালে একটি প্রজাতি কমে গেলেও বাস্তুতন্ত্র সহজে ভেঙে পড়ে না কেন?",
    options: [
      { id: "opt_bio_13_18_a", text: "খাদকের জন্য বিকল্প খাদ্য থাকে বলে", isCorrect: true },
      { id: "opt_bio_13_18_b", text: "খাদক নিজেই খাদ্য তৈরি করে বলে", isCorrect: false },
      { id: "opt_bio_13_18_c", text: "বিয়োজক উৎপাদকে পরিণত হয় বলে", isCorrect: false },
      { id: "opt_bio_13_18_d", text: "জালে কোনো মাংসাশী প্রাণী থাকে না বলে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: খাদকের জন্য বিকল্প খাদ্য থাকে বলে।",
      coreConcept: "খাদ্যজালে এক খাদক একাধিক খাদ্যের উপর নির্ভর করে। পুকুরের খাদ্যজালে জুপ্ল্যাংকটন কমলেও ছোট মাছ শৈবাল খেয়ে বাঁচতে পারে।",
      distractorAnalysis: {
        opt_bio_13_18_b: "খাদক পরভোজী; নিজের খাদ্য তৈরি করতে পারে না।",
        opt_bio_13_18_c: "বিয়োজক উৎপাদকে পরিণত হয় না; এরা মৃতদেহ ভাঙে।",
        opt_bio_13_18_d: "খাদ্যজালে মাংসাশী প্রাণী থাকে; যেমন বাজপাখি, সাপ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 290
      },
      proTipShortcut: "খাদ্যজাল = বিকল্প খাদ্য = বাস্তুতন্ত্রের স্থিতিশীলতা।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_19",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "“মানুষ → মশা → ডেঙ্গু ভাইরাস”—এটি কোন ধরনের খাদ্যশৃঙ্খলের উদাহরণ?",
    options: [
      { id: "opt_bio_13_19_a", text: "পরজীবী খাদ্যশৃঙ্খল", isCorrect: true },
      { id: "opt_bio_13_19_b", text: "শিকারজীবী খাদ্যশৃঙ্খল", isCorrect: false },
      { id: "opt_bio_13_19_c", text: "মৃতজীবী খাদ্যশৃঙ্খল", isCorrect: false },
      { id: "opt_bio_13_19_d", text: "স্বভোজী খাদ্যশিকল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পরজীবী খাদ্যশৃঙ্খল।",
      coreConcept: "মানুষ → মশা → ডেঙ্গু ভাইরাস শিকলে প্রতি ধাপে জীব ক্ষুদ্রতর হয় এবং শুরুতে কোনো সবুজ উদ্ভিদ নেই, তাই এটি অসম্পূর্ণ পরজীবী খাদ্যশিকল। স্ত্রী এডিস মশা রক্ত থেকে নিজে পুষ্টি নেয় না, ডিমের বিকাশে কাজে লাগায়।",
      distractorAnalysis: {
        opt_bio_13_19_b: "শিকারজীবী শৃঙ্খলে শিকারী সাধারণত শিকারের চেয়ে আকারে বড় হয়।",
        opt_bio_13_19_c: "মৃতজীবী শৃঙ্খল মৃতদেহ থেকে শুরু হয়।",
        opt_bio_13_19_d: "এমন কোনো খাদ্যশিকল বইয়ে নেই; তাছাড়া মানুষ, মশা বা ভাইরাস কেউই স্বভোজী নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৩",
        pageNumber: 289
      },
      proTipShortcut: "রক্ত মশার নিজের পুষ্টির জন্য নয়, ডিমের বিকাশের জন্য।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_20",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "একটি বন থেকে সব বাঘ হারিয়ে গেলে প্রথমে কোন পরিবর্তনটি ঘটার সম্ভাবনা সবচেয়ে বেশি?",
    options: [
      { id: "opt_bio_13_20_a", text: "হরিণ বাড়বে এবং গাছপালা কমতে থাকবে", isCorrect: true },
      { id: "opt_bio_13_20_b", text: "হরিণ কমবে এবং গাছপালা বাড়তে থাকবে", isCorrect: false },
      { id: "opt_bio_13_20_c", text: "হরিণ ও গাছপালা দুটোই একসাথে বাড়বে", isCorrect: false },
      { id: "opt_bio_13_20_d", text: "বনের খাদ্যজালে কোনো পরিবর্তন হবে না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হরিণ বাড়বে এবং গাছপালা কমতে থাকবে।",
      coreConcept: "বনের খাদ্যজালে বাঘ হরিণ খায়। বাঘ না থাকলে হরিণের সংখ্যা নিয়ন্ত্রণ করার কেউ থাকে না; হরিণ বেড়ে চারাগাছ খেয়ে ফেলে এবং উৎপাদক কমে যায়।",
      distractorAnalysis: {
        opt_bio_13_20_b: "শিকারি না থাকলে হরিণ কমে না, বাড়ে; তাই গাছপালার উপর চাপও বাড়ে।",
        opt_bio_13_20_c: "হরিণ বাড়লে চারাগাছ বেশি খাওয়া হয়, তাই দুটো একসাথে বাড়তে পারে না।",
        opt_bio_13_20_d: "খাদ্যজালের জীবগুলো পরস্পর নির্ভরশীল; একটি হারালে অন্যগুলোতে প্রভাব পড়ে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 291
      },
      proTipShortcut: "শীর্ষ শিকারী শূন্য → তৃণভোজী বিস্ফোরণ → উদ্ভিদ ধ্বংস।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_21",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "খাদ্যশিকলের তীরচিহ্ন (→) কী বোঝায়?",
    options: [
      { id: "opt_bio_13_21_a", text: "কোন জীব কোন জীবকে শিকার করে তাড়া করছে", isCorrect: false },
      { id: "opt_bio_13_21_b", text: "খাদ্যশক্তি কোন জীব থেকে কোন জীবে যাচ্ছে", isCorrect: true },
      { id: "opt_bio_13_21_c", text: "কোন জীবের পর কোন জীবের জন্ম হয়েছে", isCorrect: false },
      { id: "opt_bio_13_21_d", text: "কোন জীব কোন জীবের চেয়ে বেশি দ্রুত চলে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: খাদ্যশক্তি কোন জীব থেকে কোন জীবে যাচ্ছে।",
      coreConcept: "উৎপাদক থেকে শুরু করে বিভিন্ন স্তরের খাদকের মধ্যে খাদ্যশক্তির প্রবাহই খাদ্যশিকল। তাই তীরের মাথা থাকে যে খায় তার দিকে।",
      distractorAnalysis: {
        opt_bio_13_21_a: "তীর শিকারের দিকে নয়, খাদকের দিকে যায়।",
        opt_bio_13_21_c: "খাদ্যশিকল জন্মের ক্রম দেখায় না।",
        opt_bio_13_21_d: "খাদ্যশিকলের সাথে চলার গতির সম্পর্ক নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৩",
        pageNumber: 288
      },
      proTipShortcut: "উৎপাদক (T1) → খাদক (T2/T3/T4)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_22",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "“মৃতদেহ → ছত্রাক → কেঁচো”—এই খাদ্যশৃঙ্খলটির ক্ষেত্রে নিচের কোনটি সঠিক?",
    options: [
      { id: "opt_bio_13_22_a", text: "এটি একটি শিকারজীবী শৃঙ্খল", isCorrect: false },
      { id: "opt_bio_13_22_b", text: "এটি একটি মৃতজীবী খাদ্যশিকল", isCorrect: true },
      { id: "opt_bio_13_22_c", text: "এতে ছত্রাক হলো উৎপাদক", isCorrect: false },
      { id: "opt_bio_13_22_d", text: "এটি একটি সম্পূর্ণ খাদ্যশিকল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এটি একটি মৃতজীবী খাদ্যশিকল।",
      coreConcept: "মৃত জীবের দেহাবশেষ থেকে শুরু হয়ে পুষ্টি প্রবাহ বিয়োজক ও ক্ষুদ্র অপমার্জক প্রাণীতে অগ্রসর হওয়ায় এটি মৃতজীবী খাদ্যশৃঙ্খল।",
      distractorAnalysis: {
        opt_bio_13_22_a: "শিকারজীবী শৃঙ্খল সজীব উদ্ভিদ থেকে শুরু হয়।",
        opt_bio_13_22_c: "ছত্রাক ক্লোরোফিলবিহীন মৃতভোজী বিয়োজক, উৎপাদক নয়।",
        opt_bio_13_22_d: "উৎপাদক না থাকায় মৃতজীবী খাদ্যশিকল সবসময় অসম্পূর্ণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৩",
        pageNumber: 289
      },
      proTipShortcut: "মৃতদেহ থেকে শুরু = মৃতজীবী শৃঙ্খল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_23",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "“ঘাস → হরিণ → বাঘ” খাদ্যশিকলে হরিণ কোন ট্রফিক লেভেলে আছে?",
    options: [
      { id: "opt_bio_13_23_a", text: "প্রথম", isCorrect: false },
      { id: "opt_bio_13_23_b", text: "দ্বিতীয়", isCorrect: true },
      { id: "opt_bio_13_23_c", text: "তৃতীয়", isCorrect: false },
      { id: "opt_bio_13_23_d", text: "চতুর্থ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দ্বিতীয়।",
      coreConcept: "হরিণ তৃণভোজী, অর্থাৎ প্রথম স্তরের খাদক। প্রথম স্তরের খাদক দ্বিতীয় ট্রফিক লেভেলের প্রতিনিধি।",
      distractorAnalysis: {
        opt_bio_13_23_a: "প্রথম ট্রফিক লেভেলে আছে উৎপাদক ঘাস।",
        opt_bio_13_23_c: "তৃতীয় ট্রফিক লেভেলে আছে বাঘ।",
        opt_bio_13_23_d: "এই শিকলে মাত্র তিনটি ট্রফিক লেভেল আছে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      },
      proTipShortcut: "তৃণভোজী = ২য় ট্রফিক লেভেল।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_24",
    topicId: "top_ssc_biology_ch13_2",
    type: "MCQ",
    stem: "খাদ্যশিকল ও খাদ্যজালের মূল পার্থক্য কোনটি?",
    options: [
      { id: "opt_bio_13_24_a", text: "শিকল একটি একক ধারা, জাল অনেক শিকলের সমন্বয়", isCorrect: true },
      { id: "opt_bio_13_24_b", text: "শিকলে উৎপাদক থাকে, জালে কোনো উৎপাদক থাকে না", isCorrect: false },
      { id: "opt_bio_13_24_c", text: "শিকল জলজ পরিবেশে, জাল শুধু স্থলজ পরিবেশে হয়", isCorrect: false },
      { id: "opt_bio_13_24_d", text: "শিকলে শক্তি একমুখী, জালে শক্তি দুই দিকেই চলে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শিকল একটি একক ধারা, জাল অনেক শিকলের সমন্বয়।",
      coreConcept: "খাদ্যশিকলে শক্তি একটি ধারায় এক জীব থেকে আরেক জীবে যায়। একই খাদক একাধিক শিকলে থাকলে সেগুলো যুক্ত হয়ে খাদ্যজাল হয়; যেমন চিত্র ১৩.০৩-এর জালে পাঁচটি খাদ্যশিকল আছে।",
      distractorAnalysis: {
        opt_bio_13_24_b: "পুকুরের খাদ্যজালে শৈবালই উৎপাদক।",
        opt_bio_13_24_c: "স্থলজ ও জলজ উভয় পরিবেশেই খাদ্যজাল তৈরি হয়।",
        opt_bio_13_24_d: "দুই ক্ষেত্রেই শক্তিপ্রবাহ একমুখী।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৩",
        pageNumber: 289
      },
      proTipShortcut: "শৃঙ্খল = সোজা লাইন; জাল = বহু লাইনের নেটওয়ার্ক।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------------------
  // Creative Questions (CQs: q_bio_13_25 to q_bio_13_30)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_13_25",
    topicId: "top_ssc_biology_ch13_1",
    type: "CQ_CREATIVE",
    stem: "একটি বিদ্যালয়ের জীববিজ্ঞান ল্যাবের পাশে একটি পুরাতন পুকুর রয়েছে। শিক্ষক শিক্ষার্থীদের নিয়ে পুকুরটির পরিবেশ পর্যবেক্ষণ করলেন। শিক্ষার্থীরা দেখতে পেল পুকুরের পানিতে ভাসমান ক্ষুদ্র সবুজ কণা ছাড়াও শাপলা ও হাইড্রিলা রয়েছে। পানির নিচে ঝাঁকে ঝাঁকে ড্যাফনিয়া ও মশার লার্ভা ঘুরে বেড়াচ্ছে, যাদের পুঁটি ও ছোট ব্যাঙ খাচ্ছে। পুকুরটিতে কয়েকটি বড় বোয়াল মাছও রয়েছে এবং তলদেশে রয়েছে কালো কাদার স্তর।",
    options: null,
    explanation: {
      directAnswer: "গ) ফাইটোপ্ল্যাংকটন, শাপলা ও হাইড্রিলা উৎপাদক; ড্যাফনিয়া ও মশার লার্ভা ১ম, পুঁটি ও ব্যাঙ ২য়, বোয়াল ৩য় স্তরের খাদক। ঘ) বিয়োজক না থাকলে পুষ্টি ফেরে না, তাই উৎপাদক থেকে শুরু করে সব স্তর ভেঙে পড়ে।",
      coreConcept: "পুকুরের বাস্তুতন্ত্রে উৎপাদক, তিন স্তরের খাদক ও বিয়োজক পরস্পর নির্ভরশীল।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.২",
        pageNumber: 288
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "জড় ও জীব উপাদান এবং তাদের আন্তঃসম্পর্কের কথা থাকলে ১।" },
      kha: { mark: 2, criteria: "প্রতিটির পরিচয়ের সাথে বাস্তুতন্ত্রে ভূমিকা (উৎপাদক / প্রথম স্তরের খাদক) লিখলে ২; কেবল একটি লিখলে ১।" },
      ga: { mark: 3, criteria: "উদ্দীপকের জীবগুলো সঠিক স্তরে সাজালে ২, স্তরের কারণ বা খাদ্যশিকল দিলে আরও ১।" },
      gha: { mark: 4, criteria: "বিয়োজকের কাজ ১, পুষ্টি আটকে যাওয়া ও উৎপাদক কমা ১, উপরের স্তরে পর্যায়ক্রমিক প্রভাব ১, যুক্তিসহ সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_26",
    topicId: "top_ssc_biology_ch13_1",
    type: "CQ_CREATIVE",
    stem: "সীমান্ত একটি কাচের অ্যাকুয়ারিয়ামে কিছু জলজ উদ্ভিদ, পাথর ও পরিষ্কার পানি দিয়ে দুটি ছোট গোল্ডফিশ ছেড়ে দিল। কিন্তু কোনো প্রকার খাবার ও আলোর ব্যবস্থা না করায় কিছুদিন পর গোল্ডফিশ দুটি নিস্তেজ হয়ে পড়ল এবং অ্যাকুয়ারিয়ামের পানি ঘোলাটে হয়ে গেল। তার বড় ভাই এসে সেখানে একটি এয়ার পাম্প, কৃত্রিম আলো এবং ফিল্টার স্থাপন করে পরিমিত খাবার দেওয়া শুরু করলেন।",
    options: null,
    explanation: {
      directAnswer: "গ) আলো ও খাদ্যের অভাবে সালোকসংশ্লেষণ বন্ধ, অক্সিজেন কমে ও বর্জ্য জমে; তাই অ্যাকুয়ারিয়ামটি টেকেনি। ঘ) আলো, বায়ু, ফিল্টার ও খাবার ভারসাম্য ফিরিয়েছে, তবে তা মানুষের যত্নের উপর নির্ভরশীল কৃত্রিম বাস্তুতন্ত্র।",
      coreConcept: "বাস্তুতন্ত্র টিকতে হলে শক্তির উৎস, অক্সিজেন, খাদ্য ও বর্জ্য বিয়োজন—সবই চলতে হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.১",
        pageNumber: 285
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "হিউমাস যে জীবের বর্জ্য বা মৃতদেহ থেকে আসা জৈব উপাদান, তা লিখলে ১।" },
      kha: { mark: 2, criteria: "পদার্থ ভেঙে বদলানোর কথা ১, উদ্ভিদের গ্রহণযোগ্য উপাদান ফেরার কথা ১।" },
      ga: { mark: 3, criteria: "আলোর অভাব ও সালোকসংশ্লেষণ বন্ধ ১, অক্সিজেন বা খাদ্যের ঘাটতি ১, উদ্দীপকের ফলাফলের সাথে মেলানো ১।" },
      gha: { mark: 4, criteria: "আলো, বায়ু, ফিল্টার ও খাবারের কাজ ব্যাখ্যায় ২, উৎপাদক-খাদক সম্পর্ক ফেরা ১, সীমাবদ্ধতাসহ মূল্যায়ন ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_27",
    topicId: "top_ssc_biology_ch13_1",
    type: "CQ_CREATIVE",
    stem: "কৃষক করিম সাহেব তার ধানক্ষেতে অতিরিক্ত রাসায়নিক সার ও উচ্চমাত্রার কীটনাশক প্রয়োগ করলেন। এর ফলে ধানক্ষেতের ক্ষতিকর পোকার সাথে সাথে উপকারী ব্যাঙ, কেঁচো ও মাটির উপকারী ব্যাকটেরিয়া মরে গেল। কিছুদিন পর দেখা গেল ধানগাছের বৃদ্ধি থমকে গেছে এবং মাটির স্বাভাবিক উর্বরতা হ্রাস পেয়েছে।",
    options: null,
    explanation: {
      directAnswer: "গ) বিয়োজক ব্যাকটেরিয়া মরায় মৃতদেহ ও বর্জ্যের পুষ্টি অজৈব বস্তু হয়ে মাটিতে ফিরছে না। ঘ) ব্যাঙ ও পাখি রক্ষা, জৈব সার ও শিমজাতীয় ফসল ব্যবহারই টেকসই সমাধান।",
      coreConcept: "মাত্রাতিরিক্ত রাসায়নিক সার ও কীটনাশক উপকারী জীব মেরে পুষ্টিপ্রবাহ ভেঙে দেয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৬",
        pageNumber: 301
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "দুই ভাগ (অজৈব ও জৈব) লিখলে ১।" },
      kha: { mark: 2, criteria: "উদ্ভিদ ও প্রাণী দুই খাদ্যের কথা ১, একাধিক খাদকস্তরের উদাহরণ ১।" },
      ga: { mark: 3, criteria: "পুষ্টিচক্রে ব্যাকটেরিয়ার ভূমিকা ১, পুষ্টি না ফেরা ১, ধানগাছ ও মাটির অবস্থার সাথে সম্পর্ক ১।" },
      gha: { mark: 4, criteria: "পোকা দমনের জৈবিক উপায় ১, মাটির পুষ্টির জৈব উপায় ১, রাসায়নিকের সাথে তুলনা ১, সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_28",
    topicId: "top_ssc_biology_ch13_2",
    type: "CQ_CREATIVE",
    stem: "একটি বনভূমির চারটি খাদ্যশিকল লক্ষ করো:\n(i) ঘাস → হরিণ → বাঘ\n(ii) ঘাস → ঘাসফড়িং → ব্যাঙ → সাপ → গুঁইসাপ\n(iii) মৃত জীবদেহ → ছত্রাক → কেঁচো\n(iv) মানুষ → মশা → ডেঙ্গু ভাইরাস",
    options: null,
    explanation: {
      directAnswer: "গ) (ii) উৎপাদক থেকে শুরু সম্পূর্ণ শিকারজীবী শিকল; (iii) মৃতদেহ থেকে শুরু অসম্পূর্ণ মৃতজীবী শিকল। ঘ) অভিন্ন জীবের মাধ্যমে শিকলগুলো যুক্ত হয়ে জাল হয়, যা বিকল্প খাদ্য ও পুষ্টির ফেরা নিশ্চিত করে।",
      coreConcept: "শিকারজীবী, পরজীবী ও মৃতজীবী খাদ্যশিকল পরস্পর যুক্ত; শেষ দুটি শিকারজীবী শিকলের উপর নির্ভরশীল।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৩",
        pageNumber: 289
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "খাদ্যশিকলের স্তর হিসেবে সংজ্ঞা দিলে ১।" },
      kha: { mark: 2, criteria: "শুরুর বিন্দুর পার্থক্য ১, আকারের ধারা বা অসম্পূর্ণতার কারণ ১।" },
      ga: { mark: 3, criteria: "দুই শিকলের ধরন শনাক্ত ১, শুরু ও উৎপাদকের তুলনা ১, পূর্ণতা বা নির্ভরশীলতা ১।" },
      gha: { mark: 4, criteria: "উদ্দীপকের জীব দিয়ে অন্তত দুটি সংযোগ ২, বিকল্প খাদ্য বা সংখ্যা নিয়ন্ত্রণ ১, স্থায়িত্ব নিয়ে সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_29",
    topicId: "top_ssc_biology_ch13_2",
    type: "CQ_CREATIVE",
    stem: "সুন্দরবনের একটি অঞ্চলে চোরাকারবারীদের কারণে বাঘের সংখ্যা উদ্বেগজনক হারে কমে গেল। স্থানীয় বন কর্মকর্তারা লক্ষ্য করলেন পরবর্তী কয়েক বছরে বনে চিত্রা হরিণের সংখ্যা অস্বাভাবিক বৃদ্ধি পেয়েছে। ফলে বনের নতুন গজানো কচি চারাগাছ হরিণ খেয়ে সাবাড় করে ফেলছে এবং নতুন বন সৃষ্টি বাধাগ্রস্ত হচ্ছে।",
    options: null,
    explanation: {
      directAnswer: "গ) চারাগাছ (১ম ট্রফিক লেভেল) → চিত্রা হরিণ (২য়) → বাঘ (৩য়)। ঘ) বাঘ হরিণের সংখ্যা নিয়ন্ত্রণ করে উৎপাদক রক্ষা করে, তাই বনভূমির জন্য অপরিহার্য।",
      coreConcept: "সর্বোচ্চ খাদক নিচের স্তরের সংখ্যা নিয়ন্ত্রণ করে উৎপাদককে রক্ষা করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৪",
        pageNumber: 293
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "উৎপাদক থেকে খাদকে খাদ্যশক্তির প্রবাহের কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "কেবল উৎপাদক খাদ্য তৈরি করে ১, না থাকলে উপরের স্তরের পরিণতি ১।" },
      ga: { mark: 3, criteria: "সঠিক শৃঙ্খল ১, প্রতিটির ট্রফিক লেভেল ১, শক্তিপ্রবাহ বা বাঘ কমার প্রভাব ১।" },
      gha: { mark: 4, criteria: "হরিণ নিয়ন্ত্রণ ১, চারাগাছ ও বন রক্ষা ১, অন্য জীব বা পরিবেশে প্রভাব ১, মূল্যায়ন ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_30",
    topicId: "top_ssc_biology_ch13_2",
    type: "CQ_CREATIVE",
    stem: "একটি দ্বীপের ঘাসভূমিতে কেবল ঘাস, খরগোশ ও শিয়াল নিয়ে একটি সরল খাদ্যশৃঙ্খল সক্রিয় ছিল। কোনো এক অজানা ভাইরাসের সংক্রমণে দ্বীপের সকল খরগোশ মারা গেল। ফলে খাদ্যের অভাবে শিয়ালগুলোও বিলুপ্ত হয়ে গেল। পক্ষান্তরে পাশের বড় দ্বীপে খরগোশের পাশাপাশি ইঁদুর, পাখি, ব্যাঙ ও সাপ সমন্বিত একটি জটিল খাদ্যজাল সক্রিয় থাকায় সেখানে খরগোশ মরলেও শিয়াল অন্য প্রাণী খেয়ে টিকে থাকল।",
    options: null,
    explanation: {
      directAnswer: "গ) একটিমাত্র শৃঙ্খলে খরগোশ হারানোয় শিয়ালের শক্তির একমাত্র পথ বন্ধ হয়। ঘ) দ্বিতীয় দ্বীপে বিকল্প খাদ্যের পথ থাকায় খাদ্যজাল বাস্তুতন্ত্রকে টিকিয়ে রাখে; উক্তিটি যথার্থ।",
      coreConcept: "খাদ্যজালে বিকল্প খাদ্যের পথ থাকায় একটি প্রজাতির ক্ষতিতে পুরো বাস্তুতন্ত্র ভেঙে পড়ে না।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৩",
        pageNumber: 289
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "একাধিক খাদ্যশিকল যুক্ত হয়ে জালের গঠনের কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "শিকার করে খাওয়ার কারণ ১, আকার বাড়ার ধারা উদাহরণসহ ১।" },
      ga: { mark: 3, criteria: "একক শৃঙ্খল শনাক্ত ১, খরগোশ হারানোর প্রভাব ১, বিকল্প খাদ্যের অভাব ১।" },
      gha: { mark: 4, criteria: "দ্বিতীয় দ্বীপের একাধিক শৃঙ্খল ১, শিয়াল টিকে থাকার কারণ ১, দুই দ্বীপের তুলনা ১, উক্তি সম্পর্কে সিদ্ধান্ত ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
