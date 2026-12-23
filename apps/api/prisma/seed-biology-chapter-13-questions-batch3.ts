import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter13QuestionsBatch3: QuestionData[] = [
  // -------------------------------------------------------------------------
  // Topic 13.5: সহাবস্থান ও আন্তঃক্রিয়া (MCQs: q_bio_13_61 to q_bio_13_72)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_13_61",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "লাইকেন গঠিত হয় কোন দুটি জীবের সহাবস্থানে?",
    options: [
      { id: "opt_bio_13_61_a", text: "শৈবাল ও ছত্রাক", isCorrect: true },
      { id: "opt_bio_13_61_b", text: "ব্যাকটেরিয়া ও ভাইরাস", isCorrect: false },
      { id: "opt_bio_13_61_c", text: "ফার্ন ও মস", isCorrect: false },
      { id: "opt_bio_13_61_d", text: "ছত্রাক ও প্রোটোজোয়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শৈবাল ও ছত্রাক।",
      coreConcept: "লাইকেনে শৈবাল ক্লোরোফিলের সাহায্যে নিজের ও ছত্রাকের জন্য শর্করা তৈরি করে; ছত্রাক বাতাস থেকে জলীয় বাষ্প এবং উভয়ের জন্য খনিজ লবণ সংগ্রহ করে। উভয়ই উপকৃত হয়, তাই এটি মিউচুয়ালিজম।",
      distractorAnalysis: {
        opt_bio_13_61_b: "ব্যাকটেরিয়া ও ভাইরাসের মধ্যে কোনো সিম্বায়োটিক লাইকেন গঠিত হয় না।",
        opt_bio_13_61_c: "ফার্ন ও মস পৃথক অপুষ্পক উদ্ভিদ শ্রেণি।",
        opt_bio_13_61_d: "লাইকেনে শৈবাল ও ছত্রাকের মিলন ঘটে, প্রোটোজোয়ার নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 298
      },
      proTipShortcut: "Lichen = Algae (খাদ্য) + Fungi (আশ্রয় ও পানি)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_62",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "কমেনসালিজমে সহযোগী দুই জীবের কী হয়?",
    options: [
      { id: "opt_bio_13_62_a", text: "দুটিই একে অন্যের দ্বারা উপকৃত হয়", isCorrect: false },
      { id: "opt_bio_13_62_b", text: "একটি উপকৃত হয়, অন্যটির ক্ষতি হয় না", isCorrect: true },
      { id: "opt_bio_13_62_c", text: "একটি উপকৃত হয়, অন্যটির ক্ষতি হয়", isCorrect: false },
      { id: "opt_bio_13_62_d", text: "দুটিই কমবেশি ক্ষতিগ্রস্ত হয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: একটি উপকৃত হয়, অন্যটির ক্ষতি হয় না।",
      coreConcept: "কমেনসালিজমে সহযোগীদের একজন মাত্র উপকৃত হয়; অন্যজন উপকৃত না হলেও কখনো ক্ষতিগ্রস্ত হয় না। যেমন রোহিণী ও পরাশ্রয়ী উদ্ভিদ।",
      distractorAnalysis: {
        opt_bio_13_62_a: "এটি মিউচুয়ালিজম।",
        opt_bio_13_62_c: "এটি শোষণ (Exploitation)।",
        opt_bio_13_62_d: "সম্পদের জন্য প্রতিযোগিতায় এমন হতে পারে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 298
      },
      proTipShortcut: "মিউচুয়ালিজম (+, +); কমেনসালিজম (+, ০)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_63",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "পরাশ্রয়ী উদ্ভিদ (যেমন গাছের ডালে জন্মানো অর্কিড) বায়ু থেকে খাদ্য উপাদান নেয় এবং আশ্রয়দাতার ক্ষতি করে না। এটি কোন আন্তঃক্রিয়া?",
    options: [
      { id: "opt_bio_13_63_a", text: "মিউচুয়ালিজম", isCorrect: false },
      { id: "opt_bio_13_63_b", text: "কমেনসালিজম", isCorrect: true },
      { id: "opt_bio_13_63_c", text: "শোষণ", isCorrect: false },
      { id: "opt_bio_13_63_d", text: "অ্যান্টিবায়োসিস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কমেনসালিজম।",
      coreConcept: "পরাশ্রয়ী উদ্ভিদ আশ্রয়দাতার কাছ থেকে শুধু আশ্রয় পায়, খাদ্য নেয় না। একজন উপকৃত, অন্যজন অক্ষত; তাই এটি কমেনসালিজম।",
      distractorAnalysis: {
        opt_bio_13_63_a: "আশ্রয়দাতা গাছ এখানে কোনো উপকার পায় না।",
        opt_bio_13_63_c: "পরাশ্রয়ী উদ্ভিদ আশ্রয়দাতার খাদ্য নেয় না, তাই এটি শোষণ নয়।",
        opt_bio_13_63_d: "এখানে কোনো ক্ষতিকর রাসায়নিক পদার্থের ভূমিকা নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 298
      },
      proTipShortcut: "পরাশ্রয়ী = আশ্রয় নেয় (কমেনসালিজম); পরজীবী = খাদ্য নেয় (শোষণ)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_64",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "স্বর্ণলতা কোন চোষক অঙ্গের সাহায্যে আশ্রয়দাতা উদ্ভিদ থেকে খাদ্য সংগ্রহ করে?",
    options: [
      { id: "opt_bio_13_64_a", text: "নডিউল", isCorrect: false },
      { id: "opt_bio_13_64_b", text: "হস্টোরিয়া", isCorrect: true },
      { id: "opt_bio_13_64_c", text: "মূলরোম", isCorrect: false },
      { id: "opt_bio_13_64_d", text: "ক্যালাস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হস্টোরিয়া।",
      coreConcept: "স্বর্ণলতা হস্টোরিয়া (Haustoria) নামক চোষক অঙ্গ আশ্রয়দাতার কাণ্ডে ঢুকিয়ে খাদ্য শোষণ করে। তাই এটি ঋণাত্মক আন্তঃক্রিয়া শোষণের উদাহরণ।",
      distractorAnalysis: {
        opt_bio_13_64_a: "নডিউল হলো শিমজাতীয় উদ্ভিদের মূলের গুটি, যেখানে রাইজোবিয়াম থাকে।",
        opt_bio_13_64_c: "মূলরোম মাটি থেকে পানি ও খনিজ শোষণ করে।",
        opt_bio_13_64_d: "ক্যালাস হলো টিস্যু কালচারে তৈরি অবয়বহীন টিস্যুমণ্ড।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 299
      },
      proTipShortcut: "স্বর্ণলতা + হস্টোরিয়া = শোষণ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_65",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "একই কালচার প্লেটে পেনিসিলিয়াম ছত্রাকের কারণে ব্যাকটেরিয়ার বৃদ্ধি বন্ধ হলে তা কোন ধরনের আন্তঃক্রিয়া?",
    options: [
      { id: "opt_bio_13_65_a", text: "কমেনসালিজম", isCorrect: false },
      { id: "opt_bio_13_65_b", text: "অ্যান্টিবায়োসিস", isCorrect: true },
      { id: "opt_bio_13_65_c", text: "মিউচুয়ালিজম", isCorrect: false },
      { id: "opt_bio_13_65_d", text: "প্রতিযোগিতা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যান্টিবায়োসিস।",
      coreConcept: "একটি জীবের তৈরি জৈব রাসায়নিক পদার্থের কারণে অন্য জীবের বৃদ্ধি ও বিকাশ আংশিক বা সম্পূর্ণ বাধা পেলে বা মৃত্যু ঘটলে তাকে অ্যান্টিবায়োসিস বলে। অণুজীবজগতে এ সম্পর্ক বেশি দেখা যায়।",
      distractorAnalysis: {
        opt_bio_13_65_a: "কমেনসালিজমে কেউ ক্ষতিগ্রস্ত হয় না।",
        opt_bio_13_65_c: "মিউচুয়ালিজমে উভয় জীব উপকৃত হয়।",
        opt_bio_13_65_d: "প্রতিযোগিতায় খাদ্য বা বাসস্থানের জন্য লড়াই হয়, রাসায়নিক বিষক্রিয়া নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 299
      },
      proTipShortcut: "ছত্রাক নিঃসৃত অ্যান্টিবায়োটিক দ্বারা ব্যাকটেরিয়া ধ্বংস = Antibiosis।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_66",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "একই প্রজাতির দুটি বাঘ এলাকা ও খাদ্যের জন্য লড়াই করলে তাকে কী বলে?",
    options: [
      { id: "opt_bio_13_66_a", text: "অন্তঃপ্রজাতিক প্রতিযোগিতা", isCorrect: true },
      { id: "opt_bio_13_66_b", text: "আন্তঃপ্রজাতিক প্রতিযোগিতা", isCorrect: false },
      { id: "opt_bio_13_66_c", text: "অ্যান্টিবায়োসিস আন্তঃক্রিয়া", isCorrect: false },
      { id: "opt_bio_13_66_d", text: "শোষণমূলক আন্তঃক্রিয়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অন্তঃপ্রজাতিক প্রতিযোগিতা।",
      coreConcept: "আলো, পানি, খাদ্যের মতো সীমিত সম্পদের জন্য জীবের লড়াইকে প্রতিযোগিতা বলে। একই প্রজাতির মধ্যে হলে অন্তঃপ্রজাতিক, ভিন্ন প্রজাতির মধ্যে হলে আন্তঃপ্রজাতিক।",
      distractorAnalysis: {
        opt_bio_13_66_b: "এটি দুটি ভিন্ন প্রজাতির মধ্যে হয়; যেমন বাঘ ও চিতাবাঘ।",
        opt_bio_13_66_c: "এতে এক জীবের রাসায়নিক পদার্থ অন্যটির বৃদ্ধি বন্ধ করে।",
        opt_bio_13_66_d: "শোষণে এক জীব অন্যের অধিকার বা খাদ্য কেড়ে নেয়; যেমন স্বর্ণলতা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 299
      },
      proTipShortcut: "অন্তঃ = ভিতরে (একই প্রজাতি), আন্তঃ = মধ্যে (ভিন্ন প্রজাতি)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_67",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "শিমজাতীয় উদ্ভিদকে নাইট্রোজেন সরবরাহের বিনিময়ে রাইজোবিয়াম ব্যাকটেরিয়া কী পায়?",
    options: [
      { id: "opt_bio_13_67_a", text: "বায়বীয় নাইট্রোজেন", isCorrect: false },
      { id: "opt_bio_13_67_b", text: "শর্করাজাতীয় খাদ্য", isCorrect: true },
      { id: "opt_bio_13_67_c", text: "জলীয় বাষ্প", isCorrect: false },
      { id: "opt_bio_13_67_d", text: "ফুলের মধু", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শর্করাজাতীয় খাদ্য।",
      coreConcept: "রাইজোবিয়াম মূলের গুটিতে থেকে নাইট্রোজেন সংবন্ধন করে উদ্ভিদকে দেয়, বিনিময়ে উদ্ভিদের তৈরি শর্করা পায়। উভয়ই উপকৃত হয়, তাই এটি মিউচুয়ালিজম।",
      distractorAnalysis: {
        opt_bio_13_67_a: "নাইট্রোজেন ব্যাকটেরিয়া নিজেই বায়ু থেকে সংবন্ধন করে উদ্ভিদকে দেয়।",
        opt_bio_13_67_c: "জলীয় বাষ্প সংগ্রহের কথা বলা হয়েছে লাইকেনের ছত্রাকের ক্ষেত্রে।",
        opt_bio_13_67_d: "ফুলের মধু পায় মৌমাছি, পরাগায়নের বিনিময়ে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 298
      },
      proTipShortcut: "নাইট্রোজেনের বিনিময়ে শর্করা।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_68",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "উপকারকে (+), ক্ষতিকে (−) এবং প্রভাবহীনতাকে (0) দিয়ে লিখলে স্বর্ণলতা ও আশ্রয়দাতা উদ্ভিদের সম্পর্ক কোনটি?",
    options: [
      { id: "opt_bio_13_68_a", text: "(+, +)", isCorrect: false },
      { id: "opt_bio_13_68_b", text: "(+, 0)", isCorrect: false },
      { id: "opt_bio_13_68_c", text: "(+, -)", isCorrect: true },
      { id: "opt_bio_13_68_d", text: "(-, -)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: (+, -)।",
      coreConcept: "স্বর্ণলতা হস্টোরিয়া দিয়ে খাদ্য শোষণ করে উপকৃত হয় (+) এবং আশ্রয়দাতা উদ্ভিদ খাদ্য হারিয়ে ক্ষতিগ্রস্ত হয় (−)। এটি শোষণ (Exploitation)।",
      distractorAnalysis: {
        opt_bio_13_68_a: "(+, +) হলো মিউচুয়ালিজম।",
        opt_bio_13_68_b: "(+, ০) হলো কমেনসালিজম।",
        opt_bio_13_68_d: "(-, -) হলো প্রতিযোগিতা।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 299
      },
      proTipShortcut: "মিউচুয়ালিজম (+, +), কমেনসালিজম (+, 0), শোষণ (+, −)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_69",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "রোহিণী উদ্ভিদ বড় গাছকে আরোহণ করে উপরে উঠে বেশি আলো পায়, কিন্তু গাছটির ক্ষতি করে না। এটি কোনটির উদাহরণ?",
    options: [
      { id: "opt_bio_13_69_a", text: "কমেনসালিজম", isCorrect: true },
      { id: "opt_bio_13_69_b", text: "পরজীবিতা", isCorrect: false },
      { id: "opt_bio_13_69_c", text: "অ্যান্টিবায়োসিস", isCorrect: false },
      { id: "opt_bio_13_69_d", text: "মিউচুয়ালিজম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কমেনসালিজম।",
      coreConcept: "রোহিণী মূলের সাহায্যে নিজেকে মাটিতে আবদ্ধ রাখে এবং খাদ্যের জন্য আশ্রয়দাতার উপর নির্ভর করে না। একজন উপকৃত, অন্যজন অক্ষত—তাই কমেনসালিজম।",
      distractorAnalysis: {
        opt_bio_13_69_b: "গাছের কোনো ক্ষতি না করায় পরজীবিতা নয়।",
        opt_bio_13_69_c: "কোনো বিষাক্ত ক্ষরণ না থাকায় অ্যান্টিবায়োসিস নয়।",
        opt_bio_13_69_d: "গাছের কোনো প্রত্যক্ষ লাভ না হওয়ায় মিউচুয়ালিজম নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 298
      },
      proTipShortcut: "রোহিণী লতা = কমেনসালিজম।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_70",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "মৌমাছি ও ফুলের সম্পর্ক মিউচুয়ালিজম কেন?",
    options: [
      { id: "opt_bio_13_70_a", text: "মৌমাছি মধু পায়, ফুলের পরাগায়ন ঘটে", isCorrect: true },
      { id: "opt_bio_13_70_b", text: "মৌমাছি মধু পায়, ফুলের কোনো লাভ হয় না", isCorrect: false },
      { id: "opt_bio_13_70_c", text: "মৌমাছি মধু পায়, ফুল নষ্ট হয়ে যায়", isCorrect: false },
      { id: "opt_bio_13_70_d", text: "ফুল আশ্রয় দেয়, মৌমাছি মারা যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মৌমাছি মধু পায়, ফুলের পরাগায়ন ঘটে।",
      coreConcept: "মিউচুয়ালিজমে সহযোগীদের উভয়ই উপকৃত হয়। মৌমাছি ফুলের মধু সংগ্রহ করে, বিনিময়ে ফুলে ফুলে উড়ে পরাগায়ন ঘটায়।",
      distractorAnalysis: {
        opt_bio_13_70_b: "এমন হলে এটি কমেনসালিজম হতো; আসলে ফুলেরও পরাগায়ন হয়।",
        opt_bio_13_70_c: "এমন হলে এটি শোষণ হতো।",
        opt_bio_13_70_d: "এ সম্পর্কে কেউ ক্ষতিগ্রস্ত হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 297
      },
      proTipShortcut: "মৌমাছি + ফুল = পরাগায়ন + মধু = Mutualism (+, +)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_71",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "কোকিল নিজে বাসা না বানিয়ে কাকের বাসায় ডিম পাড়ে এবং কাককে দিয়ে ডিম ফোটায়। এটি কোন ধরনের আন্তঃক্রিয়া?",
    options: [
      { id: "opt_bio_13_71_a", text: "কমেনসালিজম", isCorrect: false },
      { id: "opt_bio_13_71_b", text: "মিউচুয়ালিজম", isCorrect: false },
      { id: "opt_bio_13_71_c", text: "শোষণ", isCorrect: true },
      { id: "opt_bio_13_71_d", text: "অ্যান্টিবায়োসিস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: শোষণ।",
      coreConcept: "শোষণে (Exploitation) একটি জীব অন্যকে প্রত্যক্ষ বা পরোক্ষভাবে অধিকার থেকে বঞ্চিত করে নিজে সুবিধা ভোগ করে। স্বর্ণলতা ও কোকিল—দুটিই বইয়ের উদাহরণ।",
      distractorAnalysis: {
        opt_bio_13_71_a: "কমেনসালিজমে অন্য পক্ষ ক্ষতিগ্রস্ত হয় না; এখানে কাকের শ্রম ও অধিকার কেড়ে নেওয়া হয়।",
        opt_bio_13_71_b: "কাক কোনো উপকার পায় না, তাই এটি মিউচুয়ালিজম নয়।",
        opt_bio_13_71_d: "এখানে কোনো রাসায়নিক পদার্থের ভূমিকা নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 299
      },
      proTipShortcut: "কোকিল ও স্বর্ণলতা = শোষণ।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_72",
    topicId: "top_ssc_biology_ch13_5",
    type: "MCQ",
    stem: "পেনিসিলিন অ্যান্টিবায়োটিক আবিষ্কার করেন কে?",
    options: [
      { id: "opt_bio_13_72_a", text: "আলেকজান্ডার ফ্লেমিং", isCorrect: true },
      { id: "opt_bio_13_72_b", text: "লুই পাস্তুর", isCorrect: false },
      { id: "opt_bio_13_72_c", text: "রবার্ট হুক", isCorrect: false },
      { id: "opt_bio_13_72_d", text: "এডওয়ার্ড জেনার", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আলেকজান্ডার ফ্লেমিং।",
      coreConcept: "আলেকজান্ডার ফ্লেমিং (1881–1955) পেনিসিলিন আবিষ্কার করেন। এর পেছনে ছিল একই কালচার প্লেটে রাখা ব্যাকটেরিয়ার উপর পেনিসিলিয়াম ছত্রাকের অ্যান্টিবায়োসিস।",
      distractorAnalysis: {
        opt_bio_13_72_b: "লুই পাস্তুর অ্যানথ্রাক্স ও জলাতঙ্কের টিকা আবিষ্কার করেন।",
        opt_bio_13_72_c: "রবার্ট হুক ১৬৬৫ সালে প্রথম কোষ পর্যবেক্ষণ করেন।",
        opt_bio_13_72_d: "এডওয়ার্ড জেনার গুটিবসন্তের টিকা আবিষ্কার করেন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 299
      },
      proTipShortcut: "পেনিসিলিয়াম → পেনিসিলিন → ফ্লেমিং।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------------------
  // Topic 13.6: জীববৈচিত্র্য ও পরিবেশ সংরক্ষণ (MCQs: q_bio_13_73 to q_bio_13_84)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_13_73",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "জীববৈচিত্র্যকে কয়টি ভাগে ভাগ করা যায়?",
    options: [
      { id: "opt_bio_13_73_a", text: "দুটি", isCorrect: false },
      { id: "opt_bio_13_73_b", text: "তিনটি", isCorrect: true },
      { id: "opt_bio_13_73_c", text: "চারটি", isCorrect: false },
      { id: "opt_bio_13_73_d", text: "পাঁচটি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: তিনটি।",
      coreConcept: "জীববৈচিত্র্য তিন প্রকার: প্রজাতিগত বৈচিত্র্য (Species diversity), বংশগতীয় বৈচিত্র্য (Genetical diversity) এবং বাস্তুতান্ত্রিক বৈচিত্র্য (Ecosystem diversity)।",
      distractorAnalysis: {
        opt_bio_13_73_a: "দুই ভাগে ভাগ করা হয় আন্তঃক্রিয়াকে (ধনাত্মক ও ঋণাত্মক)।",
        opt_bio_13_73_c: "বইয়ে চারটি নয়, তিনটি ভাগ বলা হয়েছে।",
        opt_bio_13_73_d: "বইয়ে পাঁচটি নয়, তিনটি ভাগ বলা হয়েছে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.১",
        pageNumber: 295
      },
      proTipShortcut: "প্রজাতিগত, বংশগতীয়, বাস্তুতান্ত্রিক।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_74",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "একই প্রজাতির ধানের কিছু জাত লবণাক্ততা সহ্য করতে পারে, কিছু পারে না। এটি কোন ধরনের বৈচিত্র্য?",
    options: [
      { id: "opt_bio_13_74_a", text: "বংশগতীয় বৈচিত্র্য", isCorrect: true },
      { id: "opt_bio_13_74_b", text: "প্রজাতিগত বৈচিত্র্য", isCorrect: false },
      { id: "opt_bio_13_74_c", text: "বাস্তুতান্ত্রিক বৈচিত্র্য", isCorrect: false },
      { id: "opt_bio_13_74_d", text: "ভৌত বৈচিত্র্য", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বংশগতীয় বৈচিত্র্য।",
      coreConcept: "একই প্রজাতির সদস্যদের গড়ন, আকার, রোগ-প্রতিরোধ ও প্রতিকূলতা সহ্য করার ক্ষমতার পার্থক্য তৈরি হয় জিন সংগঠনের সামান্য বৈচিত্র্যে। একে বংশগতীয় বৈচিত্র্য বলে।",
      distractorAnalysis: {
        opt_bio_13_74_b: "প্রজাতিগত বৈচিত্র্য হলো এক প্রজাতির সাথে অন্য প্রজাতির ভিন্নতা; এখানে প্রজাতি একটিই।",
        opt_bio_13_74_c: "এটি ভিন্ন ভিন্ন বাস্তুতন্ত্রে (বন, নদী, মরুভূমি) ভিন্ন জীব সম্প্রদায়ের বৈচিত্র্য।",
        opt_bio_13_74_d: "জীববৈচিত্র্যের এমন কোনো ভাগ নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.১",
        pageNumber: 295
      },
      proTipShortcut: "একই প্রজাতির ভিতরে ভিন্নতা = বংশগতীয়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_75",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "যুক্তরাষ্ট্রের চেসাপিক উপকূলের ঝিনুক একসময় কত দিনে গোটা এলাকার পানি পরিশুদ্ধ করতে পারত?",
    options: [
      { id: "opt_bio_13_75_a", text: "তিন দিনে", isCorrect: true },
      { id: "opt_bio_13_75_b", text: "সাত দিনে", isCorrect: false },
      { id: "opt_bio_13_75_c", text: "এক মাসে", isCorrect: false },
      { id: "opt_bio_13_75_d", text: "এক বছরে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: তিন দিনে।",
      coreConcept: "অসংখ্য ঝিনুক মাত্র তিন দিনে গোটা এলাকার পানি পরিশুদ্ধ করত। একসময় অপ্রয়োজনীয় ভাবা জীবও যে পরিবেশের জন্য কতটা দরকারি, এটি তার প্রমাণ।",
      distractorAnalysis: {
        opt_bio_13_75_b: "বইয়ে তিন দিনের কথা বলা হয়েছে।",
        opt_bio_13_75_c: "আসল সময় এর চেয়ে অনেক কম ছিল: তিন দিন।",
        opt_bio_13_75_d: "৯৯% ঝিনুক হারানোর পর এখন এক বছরেও পারে না; আগে লাগত তিন দিন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.১",
        pageNumber: 295
      },
      proTipShortcut: "ঝিনুক: আগে ৩ দিন, এখন এক বছরেও নয়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_76",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "চেসাপিক উপকূলের ঝিনুকের শতকরা কত ভাগ বিলুপ্ত হয়ে গেছে?",
    options: [
      { id: "opt_bio_13_76_a", text: "৫০ ভাগ", isCorrect: false },
      { id: "opt_bio_13_76_b", text: "৭৫ ভাগ", isCorrect: false },
      { id: "opt_bio_13_76_c", text: "৯৯ ভাগ", isCorrect: true },
      { id: "opt_bio_13_76_d", text: "৯০ ভাগ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৯৯ ভাগ।",
      coreConcept: "৯৯ ভাগ ঝিনুক বিলুপ্ত হওয়ায় বাকি ঝিনুক এক বছরেও পানি পরিশুদ্ধ করতে পারে না। ফলে পানি ক্রমশ কর্দমাক্ত হচ্ছে এবং পানিতে অক্সিজেন কমছে।",
      distractorAnalysis: {
        opt_bio_13_76_a: "ক্ষতি আরও অনেক বেশি; মাত্র ১ ভাগ ঝিনুক টিকে আছে।",
        opt_bio_13_76_b: "বইয়ে ৯৯ ভাগ বলা হয়েছে।",
        opt_bio_13_76_d: "৯০% হলো প্রতি ট্রফিক ধাপে শক্তি হ্রাসের হার; ঝিনুকের ক্ষেত্রে ৯৯%।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 296
      },
      proTipShortcut: "ঝিনুক বিলুপ্ত ৯৯ ভাগ, শক্তি হ্রাস ৯০%: গুলিয়ে ফেলো না।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_77",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "একজোড়া ইঁদুর বিনা বাধায় বংশবিস্তার করলে বছর শেষে ইঁদুরের সংখ্যা কত দাঁড়াবে?",
    options: [
      { id: "opt_bio_13_77_a", text: "৮৮০টি", isCorrect: true },
      { id: "opt_bio_13_77_b", text: "৯৯টি", isCorrect: false },
      { id: "opt_bio_13_77_c", text: "৩৬৫টি", isCorrect: false },
      { id: "opt_bio_13_77_d", text: "৫০০টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৮৮০টি।",
      coreConcept: "একজোড়া ইঁদুর বছর শেষে ৮৮০টিতে পৌঁছাতে পারে। পেঁচা, ঈগল, চিল ও বাজপাখি ইঁদুর খেয়ে এই সংখ্যা নিয়ন্ত্রণে রাখে।",
      distractorAnalysis: {
        opt_bio_13_77_b: "৯৯ সংখ্যাটি চেসাপিকের বিলুপ্ত ঝিনুকের শতকরা হার।",
        opt_bio_13_77_c: "দিনে একটি করে ধরলে এমন হতো; বইয়ের হিসাব ৮৮০।",
        opt_bio_13_77_d: "বইয়ের হিসাব এর চেয়ে বেশি: ৮৮০।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 296
      },
      proTipShortcut: "একজোড়া ইঁদুর → বছর শেষে ৮৮০।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_78",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "একটি পেঁচা দিনে কমপক্ষে কয়টি ইঁদুর খেয়ে হজম করতে পারে?",
    options: [
      { id: "opt_bio_13_78_a", text: "একটি", isCorrect: false },
      { id: "opt_bio_13_78_b", text: "দুটি", isCorrect: false },
      { id: "opt_bio_13_78_c", text: "দশটি", isCorrect: false },
      { id: "opt_bio_13_78_d", text: "তিনটি", isCorrect: true }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: তিনটি।",
      coreConcept: "একটি পেঁচা দিনে কমপক্ষে তিনটি ইঁদুর খেয়ে হজম করতে পারে। তাই পেঁচার মতো শিকারি পাখি ইঁদুরের সংখ্যা নিয়ন্ত্রণ করে ফসল রক্ষায় সাহায্য করে।",
      distractorAnalysis: {
        opt_bio_13_78_a: "বইয়ে কমপক্ষে তিনটির কথা বলা হয়েছে।",
        opt_bio_13_78_b: "বইয়ে কমপক্ষে তিনটির কথা বলা হয়েছে।",
        opt_bio_13_78_c: "বইয়ে এত বেশি বলা হয়নি; কমপক্ষে তিনটি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 296
      },
      proTipShortcut: "পেঁচা = দিনে কমপক্ষে ৩টি ইঁদুর।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_79",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "পাঠ্যবই অনুযায়ী প্রতিদিন যত গাছ কাটা হবে, তার বদলে কত গাছ লাগানোর ব্যবস্থা করতে হবে?",
    options: [
      { id: "opt_bio_13_79_a", text: "তার সমান", isCorrect: false },
      { id: "opt_bio_13_79_b", text: "তার দ্বিগুণ", isCorrect: true },
      { id: "opt_bio_13_79_c", text: "তার অর্ধেক", isCorrect: false },
      { id: "opt_bio_13_79_d", text: "তার তিন গুণ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: তার দ্বিগুণ।",
      coreConcept: "বৃক্ষরোপণকে মাস বা সপ্তাহে সীমাবদ্ধ না রেখে প্রতিদিন যত গাছ কাটা হবে তার দ্বিগুণ লাগাতে হবে। আর যেখানে যে ধরনের গাছ বাস্তুতন্ত্রের উপযোগী, সেখানে সেই গাছই লাগাতে হবে।",
      distractorAnalysis: {
        opt_bio_13_79_a: "সমান লাগালে গাছের সংখ্যা বাড়ে না; বইয়ে দ্বিগুণ বলা হয়েছে।",
        opt_bio_13_79_c: "অর্ধেক লাগালে গাছ কমতেই থাকবে।",
        opt_bio_13_79_d: "বইয়ে তিন গুণ নয়, দ্বিগুণ বলা হয়েছে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৬",
        pageNumber: 300
      },
      proTipShortcut: "কাটলে একটি, লাগাও দুটি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_80",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "মাত্রাতিরিক্ত রাসায়নিক সার ও কীটনাশক ব্যবহারের ফল কোনটি?",
    options: [
      { id: "opt_bio_13_80_a", text: "মাটির গুণাগুণ নষ্ট হয় ও উপকারী জীবাণু মরে", isCorrect: true },
      { id: "opt_bio_13_80_b", text: "মাটির হিউমাস ও উপকারী জীবাণু বেড়ে যায়", isCorrect: false },
      { id: "opt_bio_13_80_c", text: "শুধু ক্ষতিকর পোকা মরে, অন্য জীব নিরাপদ থাকে", isCorrect: false },
      { id: "opt_bio_13_80_d", text: "পুকুর ও নদীর বাস্তুতন্ত্র আরও সমৃদ্ধ হয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মাটির গুণাগুণ নষ্ট হয় ও উপকারী জীবাণু মরে।",
      coreConcept: "অতিরিক্ত রাসায়নিক সার ও কীটনাশক মাটির গুণাগুণ নষ্ট করে, উপকারী জীবাণু ও স্থলজ পোকামাকড় ধ্বংস করে এবং জলজ ও মাটির বাস্তুতন্ত্র নষ্ট করে। তাই জৈব সারের ব্যবহার বাড়াতে হবে।",
      distractorAnalysis: {
        opt_bio_13_80_b: "উল্টো ঘটে; উপকারী জীবাণু ও স্থলজ পোকামাকড় ধ্বংস হয়।",
        opt_bio_13_80_c: "কীটনাশকে ব্যাঙ, উপকারী পোকা ও জীবাণুও মারা যায়।",
        opt_bio_13_80_d: "বৃষ্টির পানিতে ধুয়ে জলজ বাস্তুতন্ত্রও নষ্ট হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৬",
        pageNumber: 301
      },
      proTipShortcut: "রাসায়নিক কমাও, জৈব সার বাড়াও।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_81",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "বাংলাদেশ জীববৈচিত্র্য আইন কোন সালের?",
    options: [
      { id: "opt_bio_13_81_a", text: "১৯৯৫", isCorrect: false },
      { id: "opt_bio_13_81_b", text: "২০১৭", isCorrect: true },
      { id: "opt_bio_13_81_c", text: "১৯৭২", isCorrect: false },
      { id: "opt_bio_13_81_d", text: "২০১০", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২০১৭।",
      coreConcept: "জীববৈচিত্র্য সংরক্ষণে তিনটি বিধানের কথা বইয়ে আছে: সংবিধানের ১৮(ক), বাংলাদেশ জীববৈচিত্র্য আইন ২০১৭ এবং বাংলাদেশ পরিবেশ সংরক্ষণ আইন ১৯৯৫।",
      distractorAnalysis: {
        opt_bio_13_81_a: "১৯৯৫ সালের আইনটি হলো বাংলাদেশ পরিবেশ সংরক্ষণ আইন।",
        opt_bio_13_81_c: "১৯৭২ সালে বাংলাদেশের সংবিধান গৃহীত হয়; এটি জীববৈচিত্র্য আইনের সাল নয়।",
        opt_bio_13_81_d: "এটি বইয়ে উল্লেখ করা কোনো পরিবেশ আইনের সাল নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৬",
        pageNumber: 301
      },
      proTipShortcut: "পরিবেশ সংরক্ষণ আইন আগে (১৯৯৫), জীববৈচিত্র্য আইন পরে (২০১৭)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_82",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "এখন পর্যন্ত প্রায় কত উদ্ভিদ-প্রজাতির বর্ণনা ও নামকরণ পাওয়া যায়?",
    options: [
      { id: "opt_bio_13_82_a", text: "চার লক্ষ", isCorrect: true },
      { id: "opt_bio_13_82_b", text: "তেরো লক্ষ", isCorrect: false },
      { id: "opt_bio_13_82_c", text: "এক লক্ষ", isCorrect: false },
      { id: "opt_bio_13_82_d", text: "সাত লক্ষ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: চার লক্ষ।",
      coreConcept: "এখন পর্যন্ত প্রায় তেরো লক্ষ প্রাণী-প্রজাতি এবং চার লক্ষের মতো উদ্ভিদ-প্রজাতির বর্ণনা ও নামকরণ পাওয়া যায়।",
      distractorAnalysis: {
        opt_bio_13_82_b: "তেরো লক্ষ হলো প্রাণী-প্রজাতির সংখ্যা।",
        opt_bio_13_82_c: "বইয়ের সংখ্যা এর চেয়ে বেশি: চার লক্ষের মতো।",
        opt_bio_13_82_d: "বইয়ে উদ্ভিদের ক্ষেত্রে চার লক্ষের মতো বলা হয়েছে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫",
        pageNumber: 294
      },
      proTipShortcut: "প্রাণী ১৩ লক্ষ, উদ্ভিদ ৪ লক্ষ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_83",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "মানুষ ও জীববৈচিত্র্যের সম্পর্ক নিয়ে কোনটি সঠিক?",
    options: [
      { id: "opt_bio_13_83_a", text: "জীববৈচিত্র্য না টিকলে মানুষ টিকতে পারবে না", isCorrect: true },
      { id: "opt_bio_13_83_b", text: "মানুষ না থাকলে জীববৈচিত্র্য টিকতে পারবে না", isCorrect: false },
      { id: "opt_bio_13_83_c", text: "একটি প্রজাতি হারালে পরিবেশে প্রভাব পড়ে না", isCorrect: false },
      { id: "opt_bio_13_83_d", text: "কিছু জীব পরিবেশের জন্য একেবারেই মূল্যহীন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জীববৈচিত্র্য না টিকলে মানুষ টিকতে পারবে না।",
      coreConcept: "মানবজাতির কল্যাণ ও অস্তিত্ব জীববৈচিত্র্যের উপর দাঁড়িয়ে আছে। মানুষ ছাড়া জীববৈচিত্র্য টিকতে পারে, কিন্তু জীববৈচিত্র্য ছাড়া মানুষ টিকতে পারে না।",
      distractorAnalysis: {
        opt_bio_13_83_b: "বই অনুযায়ী মানুষ ছাড়াই জীববৈচিত্র্য টিকে থাকতে পারবে।",
        opt_bio_13_83_c: "একটি বিশেষ প্রজাতির বিলুপ্তিও বিরাট বিপর্যয় আনতে পারে।",
        opt_bio_13_83_d: "পরিবেশে কোনো জীবই অবাঞ্ছিত বা মূল্যহীন নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৬",
        pageNumber: 300
      },
      proTipShortcut: "জীববৈচিত্র্য ছাড়া মানুষ নেই।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_84",
    topicId: "top_ssc_biology_ch13_6",
    type: "MCQ",
    stem: "ছোট পুকুর ও নদীর বাস্তুতন্ত্রে ভিন্ন ভিন্ন উদ্ভিদ ও প্রাণীর বসতি গড়ে ওঠে। এটি কোন ধরনের বৈচিত্র্য?",
    options: [
      { id: "opt_bio_13_84_a", text: "বাস্তুতান্ত্রিক বৈচিত্র্য", isCorrect: true },
      { id: "opt_bio_13_84_b", text: "বংশগতীয় বৈচিত্র্য", isCorrect: false },
      { id: "opt_bio_13_84_c", text: "প্রজাতিগত বৈচিত্র্য", isCorrect: false },
      { id: "opt_bio_13_84_d", text: "ভৌগোলিক বৈচিত্র্য", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: বাস্তুতান্ত্রিক বৈচিত্র্য।",
      coreConcept: "ভৌত, রাসায়নিক ও জৈবিক উপাদানের পরিবর্তনের সাথে খাপ খাওয়াতে গিয়ে ভিন্ন বাস্তুতন্ত্রে ভিন্ন জীব সম্প্রদায় গড়ে ওঠে। বন, হ্রদ, নদী, পাহাড়, সাগর, মরুভূমির এ ভিন্নতাই বাস্তুতান্ত্রিক বৈচিত্র্য।",
      distractorAnalysis: {
        opt_bio_13_84_b: "এটি একই প্রজাতির সদস্যদের জিনগত ভিন্নতা।",
        opt_bio_13_84_c: "এটি পৃথিবীর জীবের মোট প্রজাতির সংখ্যা ও প্রজাতিতে প্রজাতিতে ভিন্নতা বোঝায়; এখানে তুলনা দুটি বাস্তুতন্ত্রের।",
        opt_bio_13_84_d: "জীববৈচিত্র্যের এমন কোনো ভাগ বইয়ে নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.১",
        pageNumber: 295
      },
      proTipShortcut: "ভিন্ন বাস্তুতন্ত্র = ভিন্ন জীব সম্প্রদায়।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------------------
  // Creative Questions (CQs: q_bio_13_85 to q_bio_13_90)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_13_85",
    topicId: "top_ssc_biology_ch13_5",
    type: "CQ_CREATIVE",
    stem: "অনন্যা বাগানে একটি আম গাছের ডালে ফুলসহ একটি অর্কিড দেখল। অর্কিডটি সতেজ, আম গাছটিরও কোনো ক্ষতি হয়নি। কিন্তু পাশের একটি কুল গাছকে হলুদ রঙের সুতার মতো স্বর্ণলতা জড়িয়ে রেখেছে এবং গাছটির পাতা শুকিয়ে যাচ্ছে।",
    options: null,
    explanation: {
      directAnswer: "গ) আম গাছ ও অর্কিডের সম্পর্ক কমেনসালিজম (+, 0)। ঘ) অর্কিড আশ্রয়দাতার খাদ্য নেয় না, স্বর্ণলতা হস্টোরিয়া দিয়ে নেয়; তাই প্রথমটি ধনাত্মক, দ্বিতীয়টি ঋণাত্মক (শোষণ)।",
      coreConcept: "আশ্রয়দাতার ক্ষতি হচ্ছে কি না, সেটিই ঠিক করে আন্তঃক্রিয়া ধনাত্মক না ঋণাত্মক।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 298
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "সহাবস্থানকারী জীবের ক্রিয়া-বিক্রিয়া হিসেবে সংজ্ঞা দিলে ১।" },
      kha: { mark: 2, criteria: "খাদ্য তৈরি করতে না পারা ১, হস্টোরিয়া দিয়ে শোষণ ১।" },
      ga: { mark: 3, criteria: "কমেনসালিজম শনাক্ত ১, বৈশিষ্ট্য ১, উদ্দীপকের অর্কিড ও আম গাছে প্রয়োগ ১।" },
      gha: { mark: 4, criteria: "অর্কিডের বিশ্লেষণ ১, স্বর্ণলতার বিশ্লেষণ ১, স্পষ্ট তুলনা ১, ধনাত্মক-ঋণাত্মকের কারণসহ সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_86",
    topicId: "top_ssc_biology_ch13_5",
    type: "CQ_CREATIVE",
    stem: "বিজ্ঞান প্রদর্শনীর একটি স্টলে দুটি জীবন্ত নমুনা রাখা হয়েছে:\nনমুনা A: পাথরের ওপর জন্মানো লাইকেন (শৈবাল ও ছত্রাকের মিলন)।\nনমুনা B: একটি পেট্রিডিশে কালচার করা Penicillium ছত্রাক, যার আশেপাশে ব্যাকটেরিয়ার কোনো কলোনি নেই।",
    options: null,
    explanation: {
      directAnswer: "গ) ছত্রাক পানি ও খনিজ, শৈবাল শর্করা দেয়; সম্পর্কটি মিউচুয়ালিজম। ঘ) নমুনা B-এর অ্যান্টিবায়োসিস থেকেই পেনিসিলিন আবিষ্কার, যা ব্যাকটেরিয়াজনিত রোগের চিকিৎসা বদলে দিয়েছে।",
      coreConcept: "মিউচুয়ালিজমে উভয় জীব উপকৃত হয়; অ্যান্টিবায়োসিসে এক জীবের রাসায়নিক পদার্থে অন্যটির বৃদ্ধি বন্ধ হয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 299
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "জৈব রাসায়নিক পদার্থ ও বৃদ্ধি বাধার কথা থাকলে ১।" },
      kha: { mark: 2, criteria: "উপকারভোগীর পার্থক্য ১, দুটির উদাহরণ ১।" },
      ga: { mark: 3, criteria: "ছত্রাকের অবদান ১, শৈবালের অবদান ১, পারস্পরিক নির্ভরতা ও মিউচুয়ালিজম ১।" },
      gha: { mark: 4, criteria: "অ্যান্টিবায়োসিস শনাক্ত ও ব্যাখ্যা ১, ফ্লেমিং ও পেনিসিলিন ১, চিকিৎসায় ব্যবহার ১, তাৎপর্যের মূল্যায়ন ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_87",
    topicId: "top_ssc_biology_ch13_5",
    type: "CQ_CREATIVE",
    stem: "একটি বন্য অঞ্চলে খরার কারণে পানির জলাশয় কমে গেল। দেখা গেল অবশিষ্ট একমাত্র জলাশয়ের পানি পানের জন্য চিতাবাঘ ও হায়েনার দল মুখোমুখি অবস্থানে লড়াই করছে। অন্যদিকে একই জলাশয়ের পাশে একটি শিমুল গাছে মৌমাছি ফুলের মধু খাচ্ছে এবং ফুলের পরাগায়ন ঘটাচ্ছে।",
    options: null,
    explanation: {
      directAnswer: "গ) মৌমাছি মধু পায় ও ফুলের পরাগায়ন হয়; এটি মিউচুয়ালিজম। ঘ) পানির সংকটে আন্তঃ ও অন্তঃপ্রজাতিক প্রতিযোগিতা বাড়ে, ধনাত্মক সম্পর্কও দুর্বল হয়।",
      coreConcept: "সীমিত সম্পদ প্রতিযোগিতা বাড়ায়; সহযোগিতামূলক সম্পর্ক জীবকে টিকতে সাহায্য করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 299
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "একজনের উপকার ও অন্যজনের ক্ষতি না হওয়ার কথা থাকলে ১।" },
      kha: { mark: 2, criteria: "প্রতিটির সংজ্ঞায় আধা ও উদাহরণে আধা করে মোট ২।" },
      ga: { mark: 3, criteria: "মিউচুয়ালিজম শনাক্ত ১, দুই পক্ষের উপকার ১, গুরুত্ব ১।" },
      gha: { mark: 4, criteria: "প্রতিযোগিতার ধরন শনাক্ত ১, সংকট বাড়লে পরিবর্তন ১, মৌমাছি-ফুলের সম্পর্কে প্রভাব ১, সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_88",
    topicId: "top_ssc_biology_ch13_6",
    type: "CQ_CREATIVE",
    stem: "জীববিজ্ঞান ক্লাসে শিক্ষক বললেন, “সুন্দরবন কেবল রয়েল বেঙ্গল টাইগার ও চিত্রা হরিণের আবাসস্থলই নয়, এটি ঘূর্ণিঝড় ও জলোচ্ছ্বাসের সময় উপকূলকেও রক্ষা করে। অতিরিক্ত বৃক্ষ নিধন ও শিকারের কারণে এর বাস্তুতন্ত্র এখন সংকটের মুখে। তাই সরকার এর বিশেষ সুরক্ষার ঘোষণা দিয়েছে।”",
    options: null,
    explanation: {
      directAnswer: "গ) বৃক্ষ নিধন উৎপাদক ও শিকার উপরের স্তর কমিয়ে খাদ্যজাল দুর্বল করছে। ঘ) ঘোষণা যথেষ্ট নয়; আইন প্রয়োগ, উপযোগী গাছ, বিপন্ন প্রজাতির সংরক্ষণ ও সচেতনতা একসাথে দরকার।",
      coreConcept: "পরিবেশ সুরক্ষিত থাকলে জীববৈচিত্র্য টিকে থাকে; তার জন্য আইন ও মানুষের অংশগ্রহণ দুটিই লাগে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৬",
        pageNumber: 301
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "প্রাচুর্য ও ভিন্নতা দুটিই উল্লেখ করলে ১।" },
      kha: { mark: 2, criteria: "মানুষের নির্ভরতা ১, প্রজাতি বিলুপ্তির বিপর্যয় বা পারস্পরিক নির্ভরশীলতা ১।" },
      ga: { mark: 3, criteria: "বৃক্ষ নিধনের প্রভাব ১, শিকারের প্রভাব ১, খাদ্যজাল বা উপকূলের সাথে সম্পর্ক ১।" },
      gha: { mark: 4, criteria: "ঘোষণার সীমাবদ্ধতা ১, আইনের নামসহ প্রয়োগ ১, অন্তত দুটি বাস্তব পদক্ষেপ ১, সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_89",
    topicId: "top_ssc_biology_ch13_6",
    type: "CQ_CREATIVE",
    stem: "রসুলপুর গ্রামের লোকজন ব্যাঙ ধরে শহরে বিক্রি করত এবং অশুভ ভেবে পেঁচা তাড়িয়ে দিত। পোকা দমনে তারা জমিতে বেশি করে কীটনাশকও দিত। দুই বছর পর দেখা গেল, ধানক্ষেতে পোকা আর গোলাঘরে ইঁদুর এত বেড়েছে যে ফসলের বড় অংশ নষ্ট হচ্ছে।",
    options: null,
    explanation: {
      directAnswer: "গ) ব্যাঙ ও পেঁচা কমায় পোকা ও ইঁদুরের স্বাভাবিক নিয়ন্ত্রণ হারিয়ে গেছে। ঘ) ব্যাঙ, পেঁচা, ঝিনুক ও শকুনের উদাহরণ দেখায় কোনো জীবই অপ্রয়োজনীয় নয়; উক্তিটি যথার্থ।",
      coreConcept: "বাস্তুতন্ত্রের প্রতিটি জীবের ভূমিকা আছে; একটি প্রজাতি কমলে অন্যগুলোর সংখ্যা ও মানুষের ফসলে প্রভাব পড়ে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.২",
        pageNumber: 296
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "মৃত প্রাণী বা আবর্জনা খাওয়ার কথা লিখলে ১।" },
      kha: { mark: 2, criteria: "মৃতদেহ খেয়ে পরিষ্কার রাখা ১, রোগজীবাণু কমানো ১।" },
      ga: { mark: 3, criteria: "ব্যাঙ ও পোকার সম্পর্ক ১, পেঁচা ও ইঁদুরের সম্পর্ক ১, তথ্য বা খাদ্যশিকল দিয়ে প্রয়োগ ১।" },
      gha: { mark: 4, criteria: "উদ্দীপকের প্রমাণ ১, বইয়ের অন্তত একটি উদাহরণ ১, ক্ষতিকর জীব নিয়ে ভারসাম্যের আলোচনা ১, মূল্যায়ন ১।" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_13_90",
    topicId: "top_ssc_biology_ch13_6",
    type: "CQ_CREATIVE",
    stem: "বাংলাদেশ ধান গবেষণা ইনস্টিটিউট (BRRI) দেশের বিভিন্ন এলাকা থেকে ধানের সহস্রাধিক জাত সংগ্রহ করে সংরক্ষণ করেছে। বিজ্ঞানীরা এর কিছু জাতের জিন কাজে লাগিয়ে লবণাক্ততা ও খরা সহনশীল নতুন ধান উদ্ভাবন করেছেন, যা উপকূলের কৃষকের খাদ্যনিরাপত্তা বাড়াচ্ছে।",
    options: null,
    explanation: {
      directAnswer: "গ) একই প্রজাতির জাতগুলোর জিনগত ভিন্নতা, অর্থাৎ বংশগতীয় বৈচিত্র্য কাজে লাগানো হয়েছে। ঘ) পুরোনো জাত ভবিষ্যতের প্রয়োজনীয় জিনের ভান্ডার, তাই সংরক্ষণ অত্যন্ত জরুরি।",
      coreConcept: "বংশগতীয় বৈচিত্র্য প্রজাতিকে প্রতিকূল পরিবেশে টিকে থাকার ও নতুন জাত তৈরির সুযোগ দেয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "ত্রয়োদশ অধ্যায়: জীবের পরিবেশ · ১৩.৫.১",
        pageNumber: 295
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "একই প্রজাতি ও জিনের ভিন্নতা দুটিই উল্লেখ করলে ১।" },
      kha: { mark: 2, criteria: "তুলনার ভিত্তি (প্রজাতি বনাম বাস্তুতন্ত্র) ১, উদাহরণ ১।" },
      ga: { mark: 3, criteria: "বংশগতীয় বৈচিত্র্য শনাক্ত ১, জিনের ভূমিকা ১, ব্রি ধানের সাথে প্রয়োগ ১।" },
      gha: { mark: 4, criteria: "জলবায়ু ঝুঁকি ১, পুরোনো জাতের জিনের মূল্য ১, রোগ বা হারানোর ঝুঁকি ১, সিদ্ধান্ত ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
