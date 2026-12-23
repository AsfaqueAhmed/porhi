import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter4QuestionsBatch3: QuestionData[] = [
  // -------------------------------------------------------------------------
  // Topic 4.1: জীবনীশক্তি ও ATP-র ভূমিকা (q_bio_4_61 to 66)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_4_61",
    topicId: "top_ssc_biology_ch4_1",
    type: "MCQ",
    stem: "ATP অণুর প্রতিটি ফসফেট মূলকের সাথে অন্য ফসফেট মূলক কোন ধরনের বন্ধন দ্বারা যুক্ত থাকে?",
    options: [
      { id: "opt_bio_4_61_a", text: "পেপটাইড বন্ধন", isCorrect: false },
      { id: "opt_bio_4_61_b", text: "উচ্চশক্তির ফসফেট বন্ধন", isCorrect: true },
      { id: "opt_bio_4_61_c", text: "গ্লাইকোসিডিক বন্ধন", isCorrect: false },
      { id: "opt_bio_4_61_d", text: "আয়নিক বন্ধন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: উচ্চশক্তির ফসফেট বন্ধন।",
      coreConcept: "ফসফেট মূলকগুলোর মধ্যকার অ্যানহাইড্রাইড বন্ধন (Phosphoanhydride bond) প্রচুর শক্তি ধারণ করে, যা ভাঙলে প্রায় ৭.৩ kcal শক্তি বিমুক্ত হয়।",
      distractorAnalysis: {
        opt_bio_4_61_a: "পেপটাইড বন্ধন অ্যামাইনো এসিডের মধ্যে প্রোটিনে থাকে।",
        opt_bio_4_61_c: "গ্লাইকোসিডিক বন্ধন শর্করার মনোস্যাকারাইড যুক্ত করে।",
        opt_bio_4_61_d: "আয়নিক বন্ধন অজৈব লবণে থাকে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.১ (পরিপূরক)",
        pageNumber: 66
      }
    },
    difficulty: "HARD",
    boardSource: "ক্যাডেট কলেজ মডেল ২০২৩",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_62",
    topicId: "top_ssc_biology_ch4_1",
    type: "MCQ",
    stem: "একটি সজীব কোষে শক্তি সঞ্চয়ের সময় কোন রূপান্তরটি সঠিক?",
    options: [
      { id: "opt_bio_4_62_a", text: "ATP → ADP + Pi + শক্তি", isCorrect: false },
      { id: "opt_bio_4_62_b", text: "ADP + Pi + শক্তি → ATP", isCorrect: true },
      { id: "opt_bio_4_62_c", text: "AMP → অ্যাডিনোসিন + Pi", isCorrect: false },
      { id: "opt_bio_4_62_d", text: "ATP → AMP + ২Pi + শক্তি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ADP + Pi + শক্তি → ATP।",
      coreConcept: "শক্তি সঞ্চয় মানে ফসফোরাইলেশন—খাদ্য জারণ বা সূর্যালোকের শক্তি ব্যবহার করে ADP-এর সাথে ফসফেট জুড়ে ATP তৈরি হওয়া।",
      distractorAnalysis: {
        opt_bio_4_62_a: "এতে শক্তি বের হয়; এটি ডিফসফোরাইলেশন।",
        opt_bio_4_62_c: "এতে ফসফেট বিচ্ছিন্ন হয়, শক্তি জমা হয় না।",
        opt_bio_4_62_d: "ফসফেট বিচ্ছিন্ন হওয়ায় এতেও শক্তি বের হয়, জমা হয় না।"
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
    id: "q_bio_4_63",
    topicId: "top_ssc_biology_ch4_1",
    type: "MCQ",
    stem: "জীবদেহের স্নায়বিক উদ্দীপনা পরিবহন এবং বৃক্কে সক্রিয় আয়ন শোষণে কোন রাসায়নিক শক্তি সরাসরি ব্যবহৃত হয়?",
    options: [
      { id: "opt_bio_4_63_a", text: "গ্লুকোজের স্থৈতিক শক্তি", isCorrect: false },
      { id: "opt_bio_4_63_b", text: "ATP অণুর ফসফেট ভাঙার শক্তি", isCorrect: true },
      { id: "opt_bio_4_63_c", text: "সূর্যের আলোক শক্তি", isCorrect: false },
      { id: "opt_bio_4_63_d", text: "লিপিডের শক্তি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ATP অণুর ফসফেট ভাঙার শক্তি।",
      coreConcept: "কোষের সোডিয়াম-পটাশিয়াম পাম্প এবং সক্রিয় পরিবহন সরাসরি ATP-র আর্দ্রবিশ্লেষণ থেকে শক্তি গ্রহণ করে।",
      distractorAnalysis: {
        opt_bio_4_63_a: "গ্লুকোজ সরাসরি পাম্পে ব্যবহৃত হয় না, প্রথমে ATP তৈরি করতে হয়।",
        opt_bio_4_63_c: "সূর্যের আলো প্রাণিকোষে সরাসরি ব্যবহার অযোগ্য।",
        opt_bio_4_63_d: "লিপিড সঞ্চিত রূপ।"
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
    id: "q_bio_4_64",
    topicId: "top_ssc_biology_ch4_1",
    type: "MCQ",
    stem: "ATP সম্পর্কে নিচের কোন উক্তিটি সঠিক?",
    options: [
      { id: "opt_bio_4_64_a", text: "এটি কেবল উদ্ভিদকোষে তৈরি হয়", isCorrect: false },
      { id: "opt_bio_4_64_b", text: "এটি উদ্ভিদ ও প্রাণী উভয়ের কোষে শক্তি জোগায়", isCorrect: true },
      { id: "opt_bio_4_64_c", text: "একবার ভাঙলে এটি আর তৈরি হয় না", isCorrect: false },
      { id: "opt_bio_4_64_d", text: "এটি তৈরি হতে বাইরের শক্তি লাগে না", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: এটি উদ্ভিদ ও প্রাণী উভয়ের কোষে শক্তি জোগায়।",
      coreConcept: "উদ্ভিদ ও প্রাণী উভয় জীবকোষেই ATP তৈরি ও খরচ হয় সার্বজনীন শক্তি মুদ্রা হিসেবে।",
      distractorAnalysis: {
        opt_bio_4_64_a: "প্রাণিকোষের মাইটোকন্ড্রিয়াতেও বিপুল ATP উৎপন্ন হয়।",
        opt_bio_4_64_c: "ADP থেকে অনবরত ATP রিচার্জ হয়।",
        opt_bio_4_64_d: "ফসফোরাইলেশনে শক্তি আবশ্যক।"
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
    id: "q_bio_4_65",
    topicId: "top_ssc_biology_ch4_1",
    type: "MCQ",
    stem: "জীবকোষে খাদ্য জারণের মাধ্যমে শক্তি মুক্ত হওয়া কোন বিক্রিয়া পরিবারের অন্তর্ভুক্ত?",
    options: [
      { id: "opt_bio_4_65_a", text: "তাপহারী ও সংশ্লেষণমূলক", isCorrect: false },
      { id: "opt_bio_4_65_b", text: "জারণ-বিজারণ (Redox) ও তাপোৎপাদী", isCorrect: true },
      { id: "opt_bio_4_65_c", text: "আলোক সংযোজন", isCorrect: false },
      { id: "opt_bio_4_65_d", text: "পলিমার গঠন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জারণ-বিজারণ (Redox) ও তাপোৎপাদী।",
      coreConcept: "খাদ্য জারণে গ্লুকোজ জারিত হয়ে কার্বন ডাই-অক্সাইড তৈরি করে এবং অক্সিজেন বিজারিত হয়ে পানি তৈরি করে; একই সাথে শক্তি নির্গত হয়।",
      distractorAnalysis: {
        opt_bio_4_65_a: "তাপহারী হলো সালোকসংশ্লেষণ।",
        opt_bio_4_65_c: "আলোক সংযোজন কেবল উদ্ভিদের সালোকসংশ্লেষণে ঘটে।",
        opt_bio_4_65_d: "শ্বসন জটিল অণুকে ভাঙে, পলিমার গড়ে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.১",
        pageNumber: 76
      }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_66",
    topicId: "top_ssc_biology_ch4_1",
    type: "CQ_CREATIVE",
    stem: "ল্যাবে দুটি দ্রবণ তৈরি করা হলো। দ্রবণ A-তে আছে অ্যাডেনিন ও রাইবোজ সুগার যুক্ত হয়ে গঠিত একটি যৌগ। দ্রবণ B-তে বিশেষ এনজাইমের উপস্থিতিতে ও বাইরে থেকে শক্তি জুগিয়ে দ্রবণ A-এর যৌগটির সাথে একে একে তিনটি ফসফেট গ্রুপ যুক্ত করা হলো। দেখা গেল, B-এর যৌগটি পেশিতন্তুতে প্রয়োগ করলে পেশিতন্তু সংকুচিত হয়।",
    options: null,
    explanation: {
      directAnswer: "গ: B-তে অ্যাডিনোসিনের সাথে ধাপে ধাপে ফসফেট যুক্ত হয়ে AMP, ADP ও শেষে ATP হয়েছে। ঘ: পেশি সংকোচন ও সক্রিয় পরিবহনের শক্তি আসে সরাসরি ATP ভেঙে; তাই ATP অপরিহার্য।",
      coreConcept: "অ্যাডেনিন ও রাইবোজ থেকে অ্যাডিনোসিন এবং ফসফোরাইলেশনের মাধ্যমে ATP সৃষ্টি ও পেশি সংকোচনে এর মেকানিক্যাল ব্যবহার।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.১",
        pageNumber: 66
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "অ্যাডেনিন লিখলে ১" },
      kha: { mark: 2, criteria: "ফসফেটের উপস্থিতির পার্থক্য ১; শক্তি বহনের পার্থক্য ১" },
      ga: { mark: 3, criteria: "ফসফোরাইলেশন শনাক্ত ১; ধাপগুলোর সঠিক সমীকরণ ১; বাইরের শক্তির ভূমিকা ১" },
      gha: { mark: 4, criteria: "পেশি সংকোচন ১; সক্রিয় পরিবহন ১; ADP থেকে পুনর্গঠন ১; সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // Topic 4.2: সালোকসংশ্লেষণ — দুই পর্যায় (q_bio_4_67 to 72)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_4_67",
    topicId: "top_ssc_biology_ch4_2",
    type: "MCQ",
    stem: "সালোকসংশ্লেষণ কোন ধরনের রাসায়নিক প্রক্রিয়া?",
    options: [
      { id: "opt_bio_4_67_a", text: "প্রতিস্থাপন প্রক্রিয়া", isCorrect: false },
      { id: "opt_bio_4_67_b", text: "জারণ-বিজারণ প্রক্রিয়া", isCorrect: true },
      { id: "opt_bio_4_67_c", text: "দহন প্রক্রিয়া", isCorrect: false },
      { id: "opt_bio_4_67_d", text: "প্রশমন প্রক্রিয়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: জারণ-বিজারণ প্রক্রিয়া।",
      coreConcept: "সালোকসংশ্লেষণে পানি ($H_2O$) জারিত হয়ে অক্সিজেন ($O_2$) তৈরি করে এবং কার্বন ডাই-অক্সাইড ($CO_2$) বিজারিত হয়ে গ্লুকোজ তৈরি করে।",
      distractorAnalysis: {
        opt_bio_4_67_a: "এখানে একটি মৌল অন্যটিকে সরাসরি প্রতিস্থাপন করে না।",
        opt_bio_4_67_c: "দহনে জ্বালানি পুড়ে তাপ বের হয়; সালোকসংশ্লেষণে শক্তি শোষিত হয়ে খাদ্যে জমা হয়।",
        opt_bio_4_67_d: "প্রশমন হলো এসিড ও ক্ষারের বিক্রিয়া; সালোকসংশ্লেষণে তা ঘটে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.২",
        pageNumber: 68
      }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_68",
    topicId: "top_ssc_biology_ch4_2",
    type: "MCQ",
    stem: "সালোকসংশ্লেষণের আলোক পর্যায়ে উৎপন্ন ইলেকট্রন ($e^-$) কোন যৌগকে বিজারিত করে?",
    options: [
      { id: "opt_bio_4_68_a", text: "গ্লুকোজকে", isCorrect: false },
      { id: "opt_bio_4_68_b", text: "$NADP^+$ কে", isCorrect: true },
      { id: "opt_bio_4_68_c", text: "পানিকে", isCorrect: false },
      { id: "opt_bio_4_68_d", text: "অক্সিজেনকে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: NADP⁺ কে।",
      coreConcept: "পানি থেকে বিমুক্ত ইলেকট্রন ও প্রোটন গ্রহণ করে NADP⁺ বিজারিত হয়ে উচ্চশক্তির NADPH + H⁺ তৈরি করে।",
      distractorAnalysis: {
        opt_bio_4_68_a: "গ্লুকোজ অন্ধকার পর্যায়ে উৎপন্ন হয়।",
        opt_bio_4_68_c: "পানি জারিত হয়ে ইলেকট্রন দান করে।",
        opt_bio_4_68_d: "অক্সিজেন এখানে পানির জারণে তৈরি উপজাত হিসেবে বের হয়ে যায়; ইলেকট্রন গ্রহণ করে NADP⁺।"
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
    id: "q_bio_4_69",
    topicId: "top_ssc_biology_ch4_2",
    type: "MCQ",
    stem: "সালোকসংশ্লেষণের সামগ্রিক বিক্রিয়ায় উপজাত (By-product) হিসেবে কোন দুটি পদার্থ উৎপন্ন হয়?",
    options: [
      { id: "opt_bio_4_69_a", text: "কার্বন ডাই-অক্সাইড ও আলো", isCorrect: false },
      { id: "opt_bio_4_69_b", text: "পানি ($H_2O$) এবং অক্সিজেন ($O_2$)", isCorrect: true },
      { id: "opt_bio_4_69_c", text: "ল্যাকটিক এসিড ও নাইট্রোজেন", isCorrect: false },
      { id: "opt_bio_4_69_d", text: "মিথেন ও হাইড্রোজেন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পানি (H₂O) এবং অক্সিজেন (O₂)।",
      coreConcept: "সমীকরণ অনুযায়ী প্রধান উৎপাদ গ্লুকোজ ($C_6H_{12}O_6$) এবং উপজাত হিসেবে ৬ অণু পানি ও ৬ অণু অক্সিজেন উৎপন্ন হয়।",
      distractorAnalysis: {
        opt_bio_4_69_a: "CO₂ হলো বিক্রিয়ক কাঁচামাল।",
        opt_bio_4_69_c: "ল্যাকটিক এসিড অবাত শ্বসনে হয়।",
        opt_bio_4_69_d: "মিথেন ও হাইড্রোজেন জৈব গ্যাসে থাকে।"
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
    id: "q_bio_4_70",
    topicId: "top_ssc_biology_ch4_2",
    type: "MCQ",
    stem: "পাতার কোন টিস্যুর কোষে সর্বাধিক পরিমাণ ক্লোরোপ্লাস্ট অবস্থান করায় সালোকসংশ্লেষণ সবচেয়ে বেশি হয়?",
    options: [
      { id: "opt_bio_4_70_a", text: "ঊর্ধ্বত্বক", isCorrect: false },
      { id: "opt_bio_4_70_b", text: "মেসোফিল টিস্যু", isCorrect: true },
      { id: "opt_bio_4_70_c", text: "জাইলেম ভেসেল", isCorrect: false },
      { id: "opt_bio_4_70_d", text: "ফ্লোয়েম সিভনল", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মেসোফিল টিস্যু।",
      coreConcept: "পাতার ঊর্ধ্বত্বক ও নিম্নত্বকের মধ্যবর্তী মেসোফিল প্যারেনকাইমায় প্রচুর ক্লোরোপ্লাস্ট থাকায় এটি সালোকসংশ্লেষণের মূল কেন্দ্র।",
      distractorAnalysis: {
        opt_bio_4_70_a: "ত্বকীয় কোষে সাধারণত ক্লোরোপ্লাস্ট থাকে না (রক্ষীকোষ ছাড়া)।",
        opt_bio_4_70_c: "জাইলেম ভেসেল মৃত পরিবহন নালী।",
        opt_bio_4_70_d: "সিভনল খাদ্য পরিবহন করে, তৈরি করে না।"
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
    id: "q_bio_4_71",
    topicId: "top_ssc_biology_ch4_2",
    type: "MCQ",
    stem: "আলোক নির্ভর পর্যায়ে ক্লোরোফিল কর্তৃক আলোক শক্তি শোষণের সঠিক ক্রম কোনটি?",
    options: [
      { id: "opt_bio_4_71_a", text: "ফোটন শোষণ → ক্লোরোফিল সক্রিয় → ATP তৈরি", isCorrect: true },
      { id: "opt_bio_4_71_b", text: "ফটোফসফোরাইলেশন → ফোটন শোষণ → গ্লুকোজ তৈরি", isCorrect: false },
      { id: "opt_bio_4_71_c", text: "অক্সিজেন শোষণ → ক্লোরোফিল উত্তেজিত → পানি তৈরি", isCorrect: false },
      { id: "opt_bio_4_71_d", text: "ক্যালভিন চক্র → ফটোলাইসিস → ফোটন শোষণ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ফোটন শোষণ → ক্লোরোফিল সক্রিয় → ATP তৈরি।",
      coreConcept: "ক্লোরোফিল ফোটন কণা শোষণ করে উত্তেজিত হয়, উচ্চশক্তির ইলেকট্রন বিমুক্ত করে এবং ইলেকট্রন প্রবাহের মাধ্যমে ATP উৎপন্ন করে।",
      distractorAnalysis: {
        opt_bio_4_71_b: "ফোটন শোষণ ছাড়া ফটোফসফোরাইলেশন শুরু হতে পারে না।",
        opt_bio_4_71_c: "সালোকসংশ্লেষণে অক্সিজেন শোষিত হয় না বরং নির্গত হয়।",
        opt_bio_4_71_d: "ক্যালভিন চক্র সবার শেষে ঘটে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.২",
        pageNumber: 69
      }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_72",
    topicId: "top_ssc_biology_ch4_2",
    type: "CQ_CREATIVE",
    stem: "একটি সতেজ টবের গাছকে ৪৮ ঘণ্টা অন্ধকার ঘরে রাখা হলো। এরপর তার একটি পাতার মাঝামাঝি অংশের উভয় দিক কালো কাগজে ঢেকে ক্লিপ দিয়ে আটকে গাছটিকে ৬-৭ ঘণ্টা সূর্যালোকে রাখা হলো। পাতাটি ছিঁড়ে পানিতে সিদ্ধ করে, অ্যালকোহলে ক্লোরোফিলমুক্ত করে ও ধুয়ে আয়োডিন দ্রবণে ডোবানো হলো। দেখা গেল, কালো কাগজে ঢাকা অংশ নীল হয়নি, কিন্তু অনাবৃত অংশ গাঢ় নীল-কালো হয়েছে।",
    options: null,
    explanation: {
      directAnswer: "গ: অনাবৃত অংশে আলো পাওয়ায় শ্বেতসার তৈরি হয়েছে, যা আয়োডিনের সাথে নীল-কালো বর্ণ দেয়। ঘ: সূর্যালোক বন্ধ হলে খাদ্য ও অক্সিজেনের জোগান থেমে গিয়ে জীবজগৎ বিলুপ্তির মুখে পড়বে।",
      coreConcept: "আলোর উপস্থিতিতে শ্বেতসার বা স্টার্চ তৈরি হয়ে আয়োডিনের সাথে গাঢ় নীল বর্ণ দেখায়; অন্ধকারে শ্বেতসার তৈরি না হওয়ায় আয়োডিন বিক্রিয়া দেয় না।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.২",
        pageNumber: 74
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "সমীকরণটি সমতাসহ সঠিক লিখলে ১" },
      kha: { mark: 2, criteria: "শ্বেতসারবিহীন করার উদ্দেশ্য ১; না করলে ফল ভুল হওয়ার যুক্তি ১" },
      ga: { mark: 3, criteria: "আলো পাওয়ায় শর্করা ও শ্বেতসার তৈরি ১; আয়োডিনের বিক্রিয়া ১; ঢাকা অংশের সাথে তুলনা ১" },
      gha: { mark: 4, criteria: "খাদ্য উৎপাদন বন্ধ ১; O₂ ও CO₂-এর ভারসাম্য নষ্ট ১; খাদ্যশৃঙ্খলের বিপর্যয় ১; সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // Topic 4.3: C3 ও C4 গতিপথ এবং প্রভাবকসমূহ (q_bio_4_73 to 78)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_4_73",
    topicId: "top_ssc_biology_ch4_3",
    type: "MCQ",
    stem: "ক্যালভিন চক্র বা $C_3$ গতিপথ আবিষ্কারের জন্য মেলভিন ক্যালভিন কত সালে নোবেল পুরস্কার লাভ করেন?",
    options: [
      { id: "opt_bio_4_73_a", text: "১৯৫৩ সালে", isCorrect: false },
      { id: "opt_bio_4_73_b", text: "১৯৬১ সালে", isCorrect: true },
      { id: "opt_bio_4_73_c", text: "১৯৬৬ সালে", isCorrect: false },
      { id: "opt_bio_4_73_d", text: "১৯৬৯ সালে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ১৯৬১ সালে।",
      coreConcept: "ক্যালভিন তাঁর সহকর্মী বেনসন ও ব্যাশামের সাথে CO₂ আত্তীকরণের এই গতিপথ আবিষ্কার করেন এবং এর জন্য ১৯৬১ সালে নোবেল পুরস্কার পান (পৃষ্ঠা ৭০)।",
      distractorAnalysis: {
        opt_bio_4_73_a: "১৯৫৩ সালে হ্যান্স ক্রেবস ক্রেবস চক্রের জন্য নোবেল পান।",
        opt_bio_4_73_c: "১৯৬৬ সালে হ্যাচ ও স্ল্যাক C₄ চক্র আবিষ্কার করেন।",
        opt_bio_4_73_d: "১৯৬৯ সালে লোয়ি ও সিকেভিজ কোষের আধুনিক সংজ্ঞা দেন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩",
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
    id: "q_bio_4_74",
    topicId: "top_ssc_biology_ch4_3",
    type: "MCQ",
    stem: "পাঠ্যবই অনুযায়ী বায়ুমণ্ডলে কার্বন ডাই-অক্সাইডের স্বাভাবিক পরিমাণ শতকরা প্রায় কত ভাগ?",
    options: [
      { id: "opt_bio_4_74_a", text: "০.০৩ ভাগ", isCorrect: true },
      { id: "opt_bio_4_74_b", text: "০.৩ ভাগ", isCorrect: false },
      { id: "opt_bio_4_74_c", text: "১ ভাগ", isCorrect: false },
      { id: "opt_bio_4_74_d", text: "২০.৯৫ ভাগ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ০.০৩ ভাগ।",
      coreConcept: "বায়ুমণ্ডলে CO₂ আছে ০.০৩ ভাগ (আরও নির্দিষ্টভাবে ০.০৩৩ ভাগ), কিন্তু উদ্ভিদ শতকরা ১ ভাগ পর্যন্ত ব্যবহার করতে পারে। তাই CO₂ বাড়লে একটি সীমা পর্যন্ত সালোকসংশ্লেষণও বাড়ে।",
      distractorAnalysis: {
        opt_bio_4_74_b: "০.৩ ভাগ হলো পানিতে থাকা CO₂-এর পরিমাণ।",
        opt_bio_4_74_c: "উদ্ভিদ শতকরা ১ ভাগ পর্যন্ত CO₂ ব্যবহার করতে পারে; এটি বায়ুর স্বাভাবিক মাত্রা নয়।",
        opt_bio_4_74_d: "২০.৯৫ ভাগ হলো বায়ুতে অক্সিজেনের পরিমাণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩",
        pageNumber: 71
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_75",
    topicId: "top_ssc_biology_ch4_3",
    type: "MCQ",
    stem: "নিচের কোন তরঙ্গদৈর্ঘ্যের আলোতে ক্লোরোফিল কর্তৃক আলোক শোষণ ও সালোকসংশ্লেষণের হার সর্বোচ্চ হয়?",
    options: [
      { id: "opt_bio_4_75_a", text: "৫০০ nm থেকে ৫৫০ nm (সবুজ আলো)", isCorrect: false },
      { id: "opt_bio_4_75_b", text: "৪০০ nm থেকে ৪৮০ nm এবং ৬৮০ nm (নীল ও লাল আলো)", isCorrect: true },
      { id: "opt_bio_4_75_c", text: "৭৫০ nm থেকে ৮৫০ nm (অবলোহিত আলো)", isCorrect: false },
      { id: "opt_bio_4_75_d", text: "২০০ nm থেকে ৩০০ nm (অতিবেগুনি আলো)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৪০০ nm থেকে ৪৮০ nm এবং ৬৮০ nm (নীল ও লাল আলো)।",
      coreConcept: "দৃশ্যমান বর্ণালির নীল (৪০০-৪৮০ nm) ও লাল (৬৮০ nm) আলোতে সালোকসংশ্লেষণের কার্যবর্ণালি (Action spectrum) সর্বোচ্চ চূড়া প্রদর্শন করে।",
      distractorAnalysis: {
        opt_bio_4_75_a: "সবুজ আলো প্রায় শোষিতই হয় না।",
        opt_bio_4_75_c: "অবলোহিত আলো দৃশ্যমান নয়।",
        opt_bio_4_75_d: "অতিবেগুনি আলো কোষের ক্ষতি করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩",
        pageNumber: 71
      }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_76",
    topicId: "top_ssc_biology_ch4_3",
    type: "MCQ",
    stem: "পাতার কোষে প্রস্তুতকৃত শর্করা যদি দ্রুত ফ্লোয়েম দিয়ে পরিবাহিত না হয়ে পাতায় জমা হতে থাকে, তবে সালোকসংশ্লেষণের হারের কী পরিবর্তন ঘটে?",
    options: [
      { id: "opt_bio_4_76_a", text: "সালোকসংশ্লেষণের হার দ্রুত বৃদ্ধি পায়", isCorrect: false },
      { id: "opt_bio_4_76_b", text: "সালোকসংশ্লেষণের হার কমে যায়", isCorrect: true },
      { id: "opt_bio_4_76_c", text: "হারের কোনো পরিবর্তন হয় না", isCorrect: false },
      { id: "opt_bio_4_76_d", text: "উদ্ভিদ তাৎক্ষণিকভাবে মরে যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সালোকসংশ্লেষণের হার কমে যায়।",
      coreConcept: "সালোকসংশ্লেষণ চলার সময় শর্করার পরিবহন কম হলে তা পাতায় জমে যায় এবং প্রক্রিয়াটির গতি মন্থর হয়। বিকেলে পাতায় বেশি শর্করা জমে বলে তখন হার কমে (পৃষ্ঠা ৭২)।",
      distractorAnalysis: {
        opt_bio_4_76_a: "উৎপাদ জমা হলে বিক্রিয়া শ্লথ হয়, বাড়ে না।",
        opt_bio_4_76_c: "উৎপাদের ঘনত্বের প্রভাব অনস্বীকার্য।",
        opt_bio_4_76_d: "তাৎক্ষণিক মৃত্যু ঘটে না।"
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
    id: "q_bio_4_77",
    topicId: "top_ssc_biology_ch4_3",
    type: "MCQ",
    stem: "সবুজ উদ্ভিদের সালোকসংশ্লেষণ বন্ধ হয়ে গেলে বায়ুমণ্ডলে কোন গ্যাসটির মারাত্মক বৃদ্ধি ঘটবে?",
    options: [
      { id: "opt_bio_4_77_a", text: "অক্সিজেন", isCorrect: false },
      { id: "opt_bio_4_77_b", text: "কার্বন ডাই-অক্সাইড", isCorrect: true },
      { id: "opt_bio_4_77_c", text: "হিলিয়াম", isCorrect: false },
      { id: "opt_bio_4_77_d", text: "ওজোন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কার্বন ডাই-অক্সাইড।",
      coreConcept: "সব জীব শ্বসনে CO₂ ত্যাগ করে, আর সবুজ উদ্ভিদ সালোকসংশ্লেষণে তা গ্রহণ করে O₂ ছাড়ে। সালোকসংশ্লেষণ বন্ধ হলে বায়ুতে CO₂ বাড়বে ও O₂ কমবে (পৃষ্ঠা ৭৩)।",
      distractorAnalysis: {
        opt_bio_4_77_a: "অক্সিজেনের মাত্রা আশঙ্কাজনকভাবে কমে যাবে।",
        opt_bio_4_77_c: "হিলিয়াম নিষ্ক্রিয় গ্যাস।",
        opt_bio_4_77_d: "অক্সিজেন না থাকলে ওজোনস্তরও ধ্বংস হবে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩",
        pageNumber: 73
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_78",
    topicId: "top_ssc_biology_ch4_3",
    type: "CQ_CREATIVE",
    stem: "একটি কাচের ফানেলের ভেতর সতেজ হাইড্রিলা রেখে বিকারে পানি দেওয়া হলো। ফানেলের মুখে একটি টেস্টটিউব উল্টো করে রাখা হলো। টেস্টটিউবে বুদবুদ জমতে থাকায় পানি নিচে নেমে এল। দ্রবণটিতে সামান্য সোডিয়াম বাইকার্বনেট ($NaHCO_3$) যোগ করায় বুদবুদের সংখ্যা প্রতি মিনিটে ৩০ থেকে বেড়ে ৬০টিতে পৌঁছাল।",
    options: null,
    explanation: {
      directAnswer: "গ: জমা গ্যাসে নিভু নিভু কাঠি ধরলে তা দপ করে জ্বলে উঠলে গ্যাসটি অক্সিজেন। ঘ: ৫° সেলসিয়াসে এনজাইমের সক্রিয়তা কমে যাওয়ায় বুদবুদের সংখ্যা অনেক কমে যাবে।",
      coreConcept: "সোডিয়াম বাইকার্বনেট পানিতে দ্রবীভূত হয়ে CO₂ গ্যাসের সরবরাহ বাড়িয়ে দেয়, যা সালোকসংশ্লেষণের গতি দ্বিগুণ করে দেয়।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৩ (পরিপূরক)",
        pageNumber: 71
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "বুদবুদ সরাসরি টেস্টটিউবে জমার কথা লিখলে ১" },
      kha: { mark: 2, criteria: "CO₂-এর জোগান বাড়া ১; সালোকসংশ্লেষণের হার বাড়ার ব্যাখ্যা ১" },
      ga: { mark: 3, criteria: "গ্যাস সংগ্রহ ১; কাঠি পরীক্ষা ১; পর্যবেক্ষণ ও সিদ্ধান্ত ১" },
      gha: { mark: 4, criteria: "নিম্ন তাপমাত্রা প্রভাবক ১; এনজাইমের সক্রিয়তা কমা ১; বুদবুদ কমা ১; ২২°-৩৫°-এর সাথে তুলনা করে সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // Topic 4.4: শ্বসন — প্রকারভেদ ও অবাত শ্বসন (q_bio_4_79 to 84)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_4_79",
    topicId: "top_ssc_biology_ch4_4",
    type: "MCQ",
    stem: "ল্যাকটিক এসিড তৈরি হয় এমন অবাত শ্বসনে নিচের কোনটি উৎপন্ন হয় না?",
    options: [
      { id: "opt_bio_4_79_a", text: "কার্বন ডাই-অক্সাইড", isCorrect: true },
      { id: "opt_bio_4_79_b", text: "ল্যাকটিক এসিড", isCorrect: false },
      { id: "opt_bio_4_79_c", text: "ATP", isCorrect: false },
      { id: "opt_bio_4_79_d", text: "তাপশক্তি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কার্বন ডাই-অক্সাইড।",
      coreConcept: "ল্যাকটিক এসিড গাঁজনে গ্লুকোজ (৬ কার্বন) সরাসরি দুই অণু ল্যাকটিক এসিডে (৩ কার্বন) বিজারিত হয়; কোনো কার্বন বিমুক্ত হয় না বিধায় এখানে কোনো CO₂ তৈরি হয় না।",
      distractorAnalysis: {
        opt_bio_4_79_b: "ল্যাকটিক এসিড মূল উৎপাদ।",
        opt_bio_4_79_c: "২ অণু ATP উৎপন্ন হয়।",
        opt_bio_4_79_d: "তাপশক্তি সামান্য নির্গত হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪",
        pageNumber: 79
      }
    },
    difficulty: "HARD",
    boardSource: "ক্যাডেট কলেজ মডেল ২০২২",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_80",
    topicId: "top_ssc_biology_ch4_4",
    type: "MCQ",
    stem: "সবাত শ্বসনে ১ মোল গ্লুকোজ সম্পূর্ণ জারিত হলে কত কিলোক্যালরি (kcal) শক্তি উৎপন্ন হয়?",
    options: [
      { id: "opt_bio_4_80_a", text: "৫৬ kcal", isCorrect: false },
      { id: "opt_bio_4_80_b", text: "১৮০ kcal", isCorrect: false },
      { id: "opt_bio_4_80_c", text: "৬৮৬ kcal", isCorrect: true },
      { id: "opt_bio_4_80_d", text: "১২৫০ kcal", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৬৮৬ kcal।",
      coreConcept: "পাঠ্যবইয়ের সমীকরণ অনুযায়ী প্রতি মোল গ্লুকোজের সবাত শ্বসনে ৬৮৬ kcal শক্তি উৎপন্ন হয় (পৃষ্ঠা ৭৬)। এর একটি অংশ ৩৮টি ATP-তে জমা হয়, বাকিটা তাপ হিসেবে বের হয়।",
      distractorAnalysis: {
        opt_bio_4_80_a: "৫৬ kcal পাওয়া যায় অবাত শ্বসনে (পৃষ্ঠা ৭৭)।",
        opt_bio_4_80_b: "১৮০ হলো গ্লুকোজের আণবিক ভর; শক্তির পরিমাণ নয়।",
        opt_bio_4_80_d: "১২৫০ kcal প্রকৃত মান ৬৮৬ kcal-এর প্রায় দ্বিগুণ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪",
        pageNumber: 76
      }
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_81",
    topicId: "top_ssc_biology_ch4_4",
    type: "MCQ",
    stem: "ফল বা শর্করার দ্রবণ থেকে ভিনেগার (অ্যাসিটিক এসিড) তৈরিতে কোন ব্যাকটেরিয়া ভূমিকা রাখে?",
    options: [
      { id: "opt_bio_4_81_a", text: "অ্যাসিটোব্যাকটার", isCorrect: true },
      { id: "opt_bio_4_81_b", text: "ল্যাকটোব্যাসিলাস", isCorrect: false },
      { id: "opt_bio_4_81_c", text: "ই কোলাই", isCorrect: false },
      { id: "opt_bio_4_81_d", text: "রাইজোবিয়াম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অ্যাসিটোব্যাকটার।",
      coreConcept: "ইস্ট দ্বারা তৈরি অ্যালকোহলকে অ্যাসিটোব্যাকটার ব্যাকটেরিয়া জারিত করে এসিটিক এসিড বা ভিনেগারে পরিণত করে।",
      distractorAnalysis: {
        opt_bio_4_81_b: "ল্যাকটোব্যাসিলাস দই তৈরি করে।",
        opt_bio_4_81_c: "ই কোলাই মানব অন্ত্রে থাকে।",
        opt_bio_4_81_d: "রাইজোবিয়াম নাইট্রোজেন সংবন্ধন করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪ (পরিপূরক)",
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
    id: "q_bio_4_82",
    topicId: "top_ssc_biology_ch4_4",
    type: "MCQ",
    stem: "কিছু ব্যাকটেরিয়া অক্সিজেনের উপস্থিতিতে বাঁচতে পারে না। এদের শক্তি উৎপাদনের একমাত্র উপায় কোনটি?",
    options: [
      { id: "opt_bio_4_82_a", text: "অবাত শ্বসন", isCorrect: true },
      { id: "opt_bio_4_82_b", text: "সালোকসংশ্লেষণ", isCorrect: false },
      { id: "opt_bio_4_82_c", text: "সবাত শ্বসন", isCorrect: false },
      { id: "opt_bio_4_82_d", text: "প্রস্বেদন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অবাত শ্বসন।",
      coreConcept: "অক্সিজেনে বাঁচতে না পারা ব্যাকটেরিয়া কেবল অবাত শ্বসনেই শক্তি পায়। এ প্রক্রিয়ায় তৈরি ইথাইল অ্যালকোহল শিল্পে ব্যবহৃত হয় (পৃষ্ঠা ৮১)।",
      distractorAnalysis: {
        opt_bio_4_82_b: "সালোকসংশ্লেষণে খাদ্য তৈরি হয়; শ্বসনের মতো খাদ্য ভেঙে কোষের কাজে শক্তি দেয় না।",
        opt_bio_4_82_c: "সবাত শ্বসনে অক্সিজেন লাগে, যা এসব ব্যাকটেরিয়ার জন্য ক্ষতিকর।",
        opt_bio_4_82_d: "প্রস্বেদন হলো উদ্ভিদ থেকে বাষ্পাকারে পানি বের হওয়া; এতে শক্তি উৎপন্ন হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪",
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
    id: "q_bio_4_83",
    topicId: "top_ssc_biology_ch4_4",
    type: "MCQ",
    stem: "অবাত শ্বসনে গ্লুকোজ সম্পূর্ণ জারিত না হওয়ার মূল কারণ কোনটি?",
    options: [
      { id: "opt_bio_4_83_a", text: "কোষে গ্লুকোজের ঘাটতি", isCorrect: false },
      { id: "opt_bio_4_83_b", text: "অক্সিজেনের অনুপস্থিতি", isCorrect: true },
      { id: "opt_bio_4_83_c", text: "কোষের তাপমাত্রা কম থাকা", isCorrect: false },
      { id: "opt_bio_4_83_d", text: "কোষপ্রাচীর অতি পুরু হওয়া", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অক্সিজেনের অনুপস্থিতি।",
      coreConcept: "অক্সিজেন না থাকলে অক্সিডেটিভ ফসফোরাইলেশন চলে না। তখন পাইরুভিক এসিড জারিত না হয়ে বিজারিত হয় এবং অ্যালকোহল বা ল্যাকটিক এসিডে পরিণত হয় (পৃষ্ঠা ৭৯)।",
      distractorAnalysis: {
        opt_bio_4_83_a: "গ্লুকোজ উপস্থিত থাকে।",
        opt_bio_4_83_c: "তাপমাত্রা স্বাভাবিক থাকলেও অবাত শ্বসন ঘটে।",
        opt_bio_4_83_d: "কোষপ্রাচীরের সাথে এর সম্পর্ক নেই।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪",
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
    id: "q_bio_4_84",
    topicId: "top_ssc_biology_ch4_4",
    type: "CQ_CREATIVE",
    stem: "একটি পাত্রে চিনির দ্রবণ ও ইস্ট মিশিয়ে নল দিয়ে একটি চুনের পানির টেস্টটিউবের সাথে যুক্ত করা হলো। কিছুক্ষণ পর দেখা গেল দ্রবণ থেকে গ্যাস নির্গত হয়ে চুনের পানিকে ঘোলা করল। একই সময়ে অপর একটি টেস্টটিউবে দুধ রেখে তাতে এক চামচ টক দই মেশানো হলো এবং কয়েক ঘণ্টা পর পুরো দুধ দইয়ে রূপান্তরিত হলো কিন্তু কোনো গ্যাস বের হলো না।",
    options: null,
    explanation: {
      directAnswer: "গ: ইস্টের অবাত শ্বসনে তৈরি CO₂ চুনের পানি ঘোলা করেছে। ঘ: প্রথম প্রক্রিয়া রুটি ও অ্যালকোহল শিল্পে, দ্বিতীয়টি দই ও পনির তৈরিতে কাজে লাগে।",
      coreConcept: "অবাত শ্বসনের দুই প্রধান রূপভেদের রাসায়নিক সমীকরণ এবং উৎপাদ পার্থক্যের তুলনামূলক আলোচনা।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৪",
        pageNumber: 79
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "কার্বন ডাই-অক্সাইড লিখলে ১" },
      kha: { mark: 2, criteria: "ল্যাকটিক এসিড তৈরি হওয়া ১; CO₂ ছাড়া সমীকরণ ১" },
      ga: { mark: 3, criteria: "অ্যালকোহলিক গাঁজন শনাক্ত ১; সমীকরণ ১; চুনের পানি ঘোলার কারণ ১" },
      gha: { mark: 4, criteria: "প্রথম প্রক্রিয়ার প্রয়োগ ১; দ্বিতীয় প্রক্রিয়ার প্রয়োগ ১; দুটির তুলনা ১; সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },

  // -------------------------------------------------------------------------
  // Topic 4.5: সবাত শ্বসনের ধাপসমূহ ও শক্তির হিসাব (q_bio_4_85 to 90)
  // -------------------------------------------------------------------------
  {
    id: "q_bio_4_85",
    topicId: "top_ssc_biology_ch4_5",
    type: "MCQ",
    stem: "গ্লাইকোলাইসিস পর্যায়টি আবিষ্কারক তিন বিজ্ঞানীর নামের আদ্যক্ষর অনুসারে কোন পথ নামে পরিচিত?",
    options: [
      { id: "opt_bio_4_85_a", text: "EMP পাথওয়ে", isCorrect: true },
      { id: "opt_bio_4_85_b", text: "TCA সাইকেল", isCorrect: false },
      { id: "opt_bio_4_85_c", text: "হিল বিক্রিয়া", isCorrect: false },
      { id: "opt_bio_4_85_d", text: "রুবিস্কো পাথওয়ে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: EMP পাথওয়ে।",
      coreConcept: "জার্মান বিজ্ঞানী গুস্তাভ এমবডেন, অটো মেয়ারহফ এবং জ্যাকুব পারনাস ১৯৩০-এর দশকে গ্লাইকোলাইসিসের পূর্ণ ধাপ আবিষ্কার করেন।",
      distractorAnalysis: {
        opt_bio_4_85_b: "TCA সাইকেল হলো ক্রেবস চক্র।",
        opt_bio_4_85_c: "হিল বিক্রিয়া হলো পানির ফটোলাইসিস।",
        opt_bio_4_85_d: "রুবিস্কো এনজাইম C₃ চক্রে কাজ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫ (পরিপূরক)",
        pageNumber: 78
      }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_86",
    topicId: "top_ssc_biology_ch4_5",
    type: "MCQ",
    stem: "১ অণু গ্লুকোজের সবাত শ্বসনে অ্যাসিটাইল কো-এ সৃষ্টির ধাপে মোট কত অণু NADH + H⁺ উৎপন্ন হয়?",
    options: [
      { id: "opt_bio_4_86_a", text: "১ অণু", isCorrect: false },
      { id: "opt_bio_4_86_b", text: "২ অণু", isCorrect: true },
      { id: "opt_bio_4_86_c", text: "৪ অণু", isCorrect: false },
      { id: "opt_bio_4_86_d", text: "৬ অণু", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২ অণু।",
      coreConcept: "গ্লাইকোলাইসিসে তৈরি ২ অণু পাইরুভিক এসিড জারিত হয়ে ২ অণু অ্যাসিটাইল কো-এ তৈরি করে এবং একই সাথে ২ অণু NADH + H⁺ উৎপন্ন হয়।",
      distractorAnalysis: {
        opt_bio_4_86_a: "১ অণু হলো ১ পাইরুভিক এসিডের ক্ষেত্রে।",
        opt_bio_4_86_c: "২ অণু পাইরুভিক এসিডের প্রতিটি থেকে ১ অণু করে হয়, ২ অণু করে নয়।",
        opt_bio_4_86_d: "৬ অণু ক্রেবস চক্রে তৈরি হয়।"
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
    id: "q_bio_4_87",
    topicId: "top_ssc_biology_ch4_5",
    type: "MCQ",
    stem: "সবাত শ্বসনের ক্রেবস চক্রে ১ অণু গ্লুকোজের জন্য মোট কয় অণু কার্বন ডাই-অক্সাইড ($CO_2$) নির্গত হয়?",
    options: [
      { id: "opt_bio_4_87_a", text: "২ অণু", isCorrect: false },
      { id: "opt_bio_4_87_b", text: "৪ অণু", isCorrect: true },
      { id: "opt_bio_4_87_c", text: "৬ অণু", isCorrect: false },
      { id: "opt_bio_4_87_d", text: "৮ অণু", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৪ অণু।",
      coreConcept: "প্রতিটি অ্যাসিটাইল কো-এ চক্রে জারিত হয়ে ২টি করে CO₂ দেয়। সুতরাং ২ অণু অ্যাসিটাইল কো-এ থেকে মোট ৪ অণু CO₂ নির্গত হয়। (অন্য ২টি অ্যাসিটাইল কো-এ তৈরির ধাপে নির্গত হয়, মোট ৬টি)।",
      distractorAnalysis: {
        opt_bio_4_87_a: "২ অণু অ্যাসিটাইল কো-এ সৃষ্টি ধাপে নির্গত হয়।",
        opt_bio_4_87_c: "৬ অণু হলো সর্বমোট নির্গত CO₂।",
        opt_bio_4_87_d: "১ অণু গ্লুকোজে মাত্র ৬টি কার্বন আছে, তাই ৮ অণু CO₂ হতে পারে না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫",
        pageNumber: 78
      }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_88",
    topicId: "top_ssc_biology_ch4_5",
    type: "MCQ",
    stem: "সবাত শ্বসনে ইলেকট্রন প্রবাহ তন্ত্রে ইলেকট্রনের সর্বশেষ গ্রাহক (Terminal Electron Acceptor) কোনটি?",
    options: [
      { id: "opt_bio_4_88_a", text: "কার্বন ডাই-অক্সাইড", isCorrect: false },
      { id: "opt_bio_4_88_b", text: "আণবিক অক্সিজেন ($O_2$)", isCorrect: true },
      { id: "opt_bio_4_88_c", text: "সাইটোক্রোম", isCorrect: false },
      { id: "opt_bio_4_88_d", text: "পানি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আণবিক অক্সিজেন (O₂)।",
      coreConcept: "ইলেকট্রন পরিবহন চেইনের শেষে অক্সিজেন ইলেকট্রন ও প্রোটন গ্রহণ করে পানি ($H_2O$) গঠন করে। তাই অক্সিজেন হলো চূড়ান্ত ইলেকট্রন গ্রহীতা।",
      distractorAnalysis: {
        opt_bio_4_88_a: "CO₂ একটি বর্জ্য উৎপাদ হিসেবে বের হয়ে যায়।",
        opt_bio_4_88_c: "সাইটোক্রোম অন্তর্বর্তী ইলেকট্রন বাহক।",
        opt_bio_4_88_d: "পানি হলো বিক্রিয়ার উৎপাদ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫ (পরিপূরক)",
        pageNumber: 78
      }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_89",
    topicId: "top_ssc_biology_ch4_5",
    type: "MCQ",
    stem: "শ্বসন প্রক্রিয়ার সর্বোত্তম অনুকূল তাপমাত্রা কত?",
    options: [
      { id: "opt_bio_4_89_a", text: "০° সে. থেকে ১০° সে.", isCorrect: false },
      { id: "opt_bio_4_89_b", text: "২০° সে. থেকে ৪৫° সে.", isCorrect: true },
      { id: "opt_bio_4_89_c", text: "৫০° সে. থেকে ৬০° সে.", isCorrect: false },
      { id: "opt_bio_4_89_d", text: "৭০° সে. থেকে ৮০° সে.", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ২০° সে. থেকে ৪৫° সে.।",
      coreConcept: "পাঠ্যবই অনুযায়ী শ্বসনের উত্তম তাপমাত্রা ২০° থেকে ৪৫° সেলসিয়াস। ২০°-এর নিচে ও ৪৫°-এর উপরে শ্বসনের হার কমে যায় (পৃষ্ঠা ৮০)।",
      distractorAnalysis: {
        opt_bio_4_89_a: "০°-১০° সে. তাপমাত্রায় এনজাইম নিষ্ক্রিয় থাকে।",
        opt_bio_4_89_c: "৫০°-৬০° সে. তাপমাত্রায় প্রোটিন নষ্ট হয়ে জীবকোষ মারা যায়।",
        opt_bio_4_89_d: "৭০°-৮০° সে. অত্যন্ত ধ্বংসাত্মক।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫",
        pageNumber: 80
      }
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  },
  {
    id: "q_bio_4_90",
    topicId: "top_ssc_biology_ch4_5",
    type: "CQ_CREATIVE",
    stem: "একটি সারণিতে ১ অণু গ্লুকোজের সবাত শ্বসনের হিসাব দুই ভাগে দেখানো হলো:\n\nপর্যায় ১ (সাইটোপ্লাজম): গ্লুকোজ → ২ অণু পাইরুভিক এসিড + নিট ২ ATP + ২ NADH+H⁺\n\nপর্যায় ২ (মাইটোকন্ড্রিয়া): অ্যাসিটাইল কো-এ সৃষ্টি ও ক্রেবস চক্র → ৮ NADH+H⁺ + ২ FADH₂ + ২ GTP\n\nশিক্ষক বললেন, “ইলেকট্রন প্রবাহতন্ত্র মাইটোকন্ড্রিয়ার ভেতরের ঝিল্লির ভাঁজ বা ক্রিস্টিতে কাজ করে এবং এর কারণেই মোট ৩৮টি ATP পাওয়া যায়।”",
    options: null,
    explanation: {
      directAnswer: "গ: পর্যায় ১ থেকে ৮টি, পর্যায় ২ থেকে ৩০টি; মোট ৩৮টি ATP। ঘ: ক্রিস্টি নষ্ট হলে ইলেকট্রন প্রবাহতন্ত্রের ৩৪টি ATP তৈরি হতো না; সর্বোচ্চ ৪টি সরাসরি ATP থাকত, বাস্তবে আরও কমে নিট ২টিতে নামত।",
      coreConcept: "সবাত শ্বসনে মাইটোকন্ড্রিয়ার কেন্দ্রীয় ভূমিকা এবং সাইটোপ্লাজম ও মাইটোকন্ড্রিয়ায় সংঘটিত ধাপগুলোর শক্তির নিখুঁত সমীকরণ।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "চতুর্থ অধ্যায়: জীবনীশক্তি · ৪.৫",
        pageNumber: 79
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "NADH ও FADH₂ জারণের শক্তিতে ATP তৈরির কথা লিখলে ১" },
      kha: { mark: 2, criteria: "শেষ ইলেকট্রন গ্রাহক ১; অক্সিজেন না থাকলে প্রবাহ থামার ব্যাখ্যা ১" },
      ga: { mark: 3, criteria: "পর্যায় ১-এর ৮টি ১; পর্যায় ২-এর ৩০টি ১; রূপান্তর হার ও মোট ৩৮ ১" },
      gha: { mark: 4, criteria: "ক্রিস্টিতে প্রবাহতন্ত্র থাকা ১; ৩৪টি ATP হারানো ১; পরবর্তী ধাপ থামা ও অবাত শ্বসন ১; কোষের পরিণতি ও সিদ্ধান্ত ১" }
    },
    difficulty: "HARD",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1
  }
];
