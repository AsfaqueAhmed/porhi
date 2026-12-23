import { ContentStatus } from '@prisma/client';
import { chapter4Batch2Questions } from './seed-chapter-4-questions-batch2';
import { chapter4Batch3Questions } from './seed-chapter-4-questions-batch3';

export interface QuestionData {
  id: string;
  topicId: string;
  type: 'MCQ' | 'CQ_CREATIVE';
  stem: string;
  options: Array<{ id: string; text: string; isCorrect: boolean }> | null;
  explanation: {
    directAnswer: string;
    coreConcept: string;
    stepDerivation: string;
    distractorAnalysis?: Record<string, string>;
    textbookCitation?: {
      bookTitle: string;
      chapterName: string;
      pageNumber?: number;
    };
    proTipShortcut?: string;
  };
  cqRubric?: {
    ka: { mark: number; criteria: string };
    kha: { mark: number; criteria: string };
    ga: { mark: number; criteria: string };
    gha: { mark: number; criteria: string };
  } | null;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  boardSource?: string;
  isVerified: boolean;
  status: ContentStatus;
  version: number;
}

const batch1Questions: QuestionData[] = [
  {
    id: 'q_ch4_1_mcq_1',
    topicId: 'top_ssc_physics_ch4_1',
    type: 'MCQ',
    stem: 'একটি বল কোনো চলন্ত বস্তুর ওপর ঋণাত্মক কাজ করল। এর অর্থ কী?',
    options: [
      { id: 'opt_4_1_1a', text: 'বস্তুটি থেকে শক্তি সরিয়ে নেওয়া হয়েছে', isCorrect: true },
      { id: 'opt_4_1_1b', text: 'বস্তুটিকে শক্তি দেওয়া হয়েছে', isCorrect: false },
      { id: 'opt_4_1_1c', text: 'বস্তুটির শক্তির কোনো পরিবর্তন হয়নি', isCorrect: false },
      { id: 'opt_4_1_1d', text: 'বস্তুটির ভর কমে গেছে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বস্তুটি থেকে শক্তি সরিয়ে নেওয়া হয়েছে।',
      coreConcept: 'ধনাত্মক কাজ মানে বস্তুকে শক্তি দেওয়া, ঋণাত্মক কাজ মানে বস্তু থেকে শক্তি সরিয়ে নেওয়া।',
      stepDerivation: 'বল আর সরণ বিপরীত দিকে হলে $W = F(-s) = -Fs$, অর্থাৎ কাজ ঋণাত্মক। যেমন মেঝেতে গড়ানো বলের ওপর ঘর্ষণ বল ঋণাত্মক কাজ করে; বলের গতিশক্তি কমে এবং সেই শক্তি তাপে পরিণত হয়।',
      distractorAnalysis: {
        opt_4_1_1b: 'ধনাত্মক কাজ করলে বস্তু শক্তি পায়; ঋণাত্মক কাজে উল্টোটি ঘটে।',
        opt_4_1_1c: 'শক্তি না বদলালে কাজ শূন্য হতো।',
        opt_4_1_1d: 'কাজের চিহ্ন ভর নিয়ে কিছু বলে না; ভর একই থাকে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 102,
      },
      proTipShortcut: 'ধনাত্মক কাজ = শক্তি জমা, ঋণাত্মক কাজ = শক্তি তোলা।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_1_mcq_2',
    topicId: 'top_ssc_physics_ch4_1',
    type: 'MCQ',
    stem: 'পৃথিবীর চারদিকে চাঁদের কক্ষপথকে বৃত্তাকার ধরলে চাঁদের ওপর পৃথিবীর মহাকর্ষ বলের কাজ শূন্য হয় কেন?',
    options: [
      { id: 'opt_4_1_2a', text: 'বল সব সময় সরণের ওপর লম্ব', isCorrect: true },
      { id: 'opt_4_1_2b', text: 'মহাশূন্যে মহাকর্ষ বল শূন্য', isCorrect: false },
      { id: 'opt_4_1_2c', text: 'চাঁদের গতিশক্তি ক্রমাগত কমে', isCorrect: false },
      { id: 'opt_4_1_2d', text: 'মহাশূন্যে ঘর্ষণ বল খুব বেশি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বল সব সময় সরণের ওপর লম্ব।',
      coreConcept: 'কাজ হতে হলে বলের দিকে সরণ হতে হয়। বল সরণের ওপর লম্ব হলে বলের দিকে সরণ শূন্য, তাই কাজও শূন্য।',
      stepDerivation: 'মহাকর্ষ বল কাজ করে বৃত্তের কেন্দ্রের দিকে, আর চাঁদ প্রতি মুহূর্তে চলে বৃত্তের স্পর্শক বরাবর। দুটি দিক পরস্পর লম্ব। বলের দিকে চাঁদ একটুও এগোয় না, তাই $W = F \\times 0 = 0$।',
      distractorAnalysis: {
        opt_4_1_2b: 'মহাকর্ষের পাল্লা অসীম; এই বলই চাঁদকে কক্ষপথে ধরে রাখে।',
        opt_4_1_2c: 'কাজ শূন্য বলেই চাঁদের গতিশক্তি একই থাকে, কমে না।',
        opt_4_1_2d: 'মহাশূন্যে বাতাস প্রায় নেই, তাই ঘর্ষণও প্রায় নেই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 100,
      },
      proTipShortcut: 'বল আর গতি লম্ব হলে দিক বদলায়, শক্তি বদলায় না।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_1_mcq_3',
    topicId: 'top_ssc_physics_ch4_1',
    type: 'MCQ',
    stem: 'একজন ব্যক্তি $10\\text{ kg}$ ভরের একটি বাক্স হাতে নিয়ে সমতল মেঝেতে $15\\text{ m}$ হেঁটে গেলেন। বাক্সটির ওপর অভিকর্ষ বলের কাজ কত?',
    options: [
      { id: 'opt_4_1_3a', text: '$0\\text{ J}$', isCorrect: true },
      { id: 'opt_4_1_3b', text: '$150\\text{ J}$', isCorrect: false },
      { id: 'opt_4_1_3c', text: '$1470\\text{ J}$', isCorrect: false },
      { id: 'opt_4_1_3d', text: '$98\\text{ J}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $0\\text{ J}$।',
      coreConcept: 'অভিকর্ষ বল খাড়া নিচের দিকে কাজ করে, আর বাক্সের সরণ অনুভূমিক।',
      stepDerivation: 'অভিকর্ষ বল $= mg = 10 \\times 9.8 = 98\\text{ N}$, নিচের দিকে। বাক্সটি নিচে বা ওপরে যায়নি, তাই বলের দিকে সরণ $0$। অতএব $W = 98 \\times 0 = 0\\text{ J}$।',
      distractorAnalysis: {
        opt_4_1_3b: 'ভর ও দূরত্ব সরাসরি গুণ করা হয়েছে; এটি কাজের সূত্র নয়।',
        opt_4_1_3c: 'বাক্সটি খাড়া $15\\text{ m}$ ওপরে তুললে $mgh = 1470\\text{ J}$ কাজ লাগত।',
        opt_4_1_3d: '$98\\text{ N}$ বাক্সের ওজন, কাজ নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 100,
      },
      proTipShortcut: 'মাথায় বা হাতে বোঝা নিয়ে অনুভূমিক রাস্তায় হাঁটলে অভিকর্ষের বিরুদ্ধে কৃতকাজ সর্বদা $0\\text{ J}$।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_1_mcq_4',
    topicId: 'top_ssc_physics_ch4_1',
    type: 'MCQ',
    stem: '$50\\text{ kg}$ ভরের একজন শিক্ষার্থী $15\\text{ cm}$ উঁচু ২০টি সিঁড়ি বেয়ে ওপরে উঠল। অভিকর্ষ বলের বিরুদ্ধে সে কত কাজ করল? ($g = 9.8\\text{ m/s}^2$)',
    options: [
      { id: 'opt_4_1_4a', text: '$1470\\text{ J}$', isCorrect: true },
      { id: 'opt_4_1_4b', text: '$7350\\text{ J}$', isCorrect: false },
      { id: 'opt_4_1_4c', text: '$1500\\text{ J}$', isCorrect: false },
      { id: 'opt_4_1_4d', text: '$150\\text{ J}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $1470\\text{ J}$।',
      coreConcept: 'সিঁড়ি বেয়ে ওঠার সময় কৃতকাজ শুধুমাত্র উল্লম্ব উচ্চতার ($h$) ওপর নির্ভর করে। $W = mgh$।',
      stepDerivation: `মোট সিঁড়ির সংখ্যা $n = 20$
প্রতিটি সিঁড়ির উচ্চতা $= 15\\text{ cm} = 0.15\\text{ m}$
মোট উল্লম্ব উচ্চতা $h = 20 \\times 0.15 = 3.0\\text{ m}$
ভর $m = 50\\text{ kg}$, $g = 9.8\\text{ m/s}^2$
$$W = mgh = 50 \\times 9.8 \\times 3.0 = 1470\\text{ J}$$`,
      distractorAnalysis: {
        opt_4_1_4b: 'মোট উচ্চতা $3\\text{ m}$-এর জায়গায় $15\\text{ m}$ বসালে এ মান আসে।',
        opt_4_1_4c: '$g = 10\\text{ m/s}^2$ ধরলে এ মান আসে; প্রশ্নে $9.8\\text{ m/s}^2$ দেওয়া আছে।',
        opt_4_1_4d: '$g$ দিয়ে গুণ করা হয়নি: $50 \\times 3 = 150$।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 101,
      },
      proTipShortcut: 'আগে সব সিঁড়ির মোট উচ্চতা মিটারে বের করো, তারপর ওজন দিয়ে গুণ করো।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_1_mcq_5',
    topicId: 'top_ssc_physics_ch4_1',
    type: 'MCQ',
    stem: 'কাজের মাত্রা সমীকরণ এবং এসআই একক যথাক্রমে কোনটি?',
    options: [
      { id: 'opt_4_1_5a', text: '$[ML^2T^{-2}]$ এবং জুল (J)', isCorrect: true },
      { id: 'opt_4_1_5b', text: '$[MLT^{-2}]$ এবং নিউটন (N)', isCorrect: false },
      { id: 'opt_4_1_5c', text: '$[ML^2T^{-3}]$ এবং ওয়াট (W)', isCorrect: false },
      { id: 'opt_4_1_5d', text: '$[MLT^{-1}]$ এবং নিউটন-সেকেন্ড (N·s)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $[ML^2T^{-2}]$ এবং জুল (J)।',
      coreConcept: 'কাজ = বল × সরণ। বলের মাত্রা $[MLT^{-2}]$ এবং সরণের মাত্রা $[L]$। সুতরাং কাজের মাত্রা $[MLT^{-2}] \\times [L] = [ML^2T^{-2}]$।',
      stepDerivation: `কাজ $W = F \\times s$
একক: $\\text{N} \\times \\text{m} = \\text{kg}\\cdot\\text{m/s}^2 \\times \\text{m} = \\text{kg}\\cdot\\text{m}^2\\text{s}^{-2} = \\text{Joule (J)}$।
মাত্রা: $[W] = [F][s] = [MLT^{-2}][L] = [ML^2T^{-2}]$।`,
      distractorAnalysis: {
        opt_4_1_5b: 'এটি বলের মাত্রা ($[MLT^{-2}]$) এবং একক (নিউটন)।',
        opt_4_1_5c: 'এটি ক্ষমতার মাত্রা ($[ML^2T^{-3}]$) এবং একক (ওয়াট)।',
        opt_4_1_5d: 'এটি ভরবেগের মাত্রা ($[MLT^{-1}]$) এবং একক (N·s)।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 100,
      },
      proTipShortcut: 'কাজ ও শক্তির মাত্রা হুবহু অভিন্ন: $[ML^2T^{-2}]$, একক জুল ($1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$)।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_1_cq_1',
    topicId: 'top_ssc_physics_ch4_1',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: $50\\text{ kg}$ ভরের সাকিব $30\\text{ kg}$ ভরের একটি চালের বস্তা কাঁধে নিয়ে $25\\text{ cm}$ উঁচু ২০টি সিঁড়ি বেয়ে ছাদে উঠল। ছাদে সে বস্তাটি একটি ট্রলিতে রেখে অনুভূমিকভাবে ঠেলে সমবেগে $15\\text{ m}$ দূরের একটি ঘরে নিয়ে গেল। ট্রলির ওপর মোট ঘর্ষণ বল ছিল $10\\text{ N}$। ($g = 9.8\\text{ m/s}^2$)',
    options: null,
    explanation: {
      directAnswer: 'গ. ছাদে উঠতে কাজ $3920\\text{ J}$। ঘ. ট্রলি ঠেলার সময় অভিকর্ষ বলের বিরুদ্ধে কাজ $0$, ঘর্ষণ বলের বিরুদ্ধে কাজ $150\\text{ J}$।',
      coreConcept: 'কাজ = বল × বলের দিকে সরণ। ওপরে উঠতে অভিকর্ষের বিরুদ্ধে কাজ $mgh$। অনুভূমিক সরণে অভিকর্ষ বলের কাজ শূন্য, কিন্তু ঘর্ষণের বিরুদ্ধে কাজ করতে হয়।',
      stepDerivation: 'পূর্ণ সমাধান মডেল উত্তরে আছে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 100,
      },
      proTipShortcut: 'ওপরে উঠলে অভিকর্ষ, অনুভূমিকে গেলে ঘর্ষণ: কোন বলের কথা বলা হচ্ছে আগে দেখো।',
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'বল ও বলের দিকে সরণ দুটিই উল্লেখ করলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'কাজের শর্ত হিসেবে সরণের কথা লিখলে ১; সরণ শূন্য বলে কাজ শূন্য দেখালে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'মোট ভর ও মোট উচ্চতা ঠিকভাবে বের করলে ১; ওজন বা mgh সূত্র লিখে মান বসালে ১; এককসহ 3920 J লিখলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'অভিকর্ষ ও সরণ লম্ব হওয়ায় কাজ শূন্য দেখালে ১; ঘর্ষণের বিরুদ্ধে 150 J বের করলে ১; শক্তি তাপে রূপান্তরের কথা লিখলে ১; তুলনা করে সিদ্ধান্ত দিলে ১।',
      },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_2_mcq_1',
    topicId: 'top_ssc_physics_ch4_2',
    type: 'MCQ',
    stem: 'কোনো বস্তুর ওপর প্রযুক্ত লব্ধি বলের কাজ কোনটির সমান?',
    options: [
      { id: 'opt_4_2_1a', text: 'গতিশক্তির পরিবর্তন', isCorrect: true },
      { id: 'opt_4_2_1b', text: 'ভরবেগের পরিবর্তন', isCorrect: false },
      { id: 'opt_4_2_1c', text: 'ত্বরণের পরিবর্তন', isCorrect: false },
      { id: 'opt_4_2_1d', text: 'ভরের পরিবর্তন', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: গতিশক্তির পরিবর্তন।',
      coreConcept: '$\\frac{1}{2}mv^2 = \\frac{1}{2}mu^2 + W$, অর্থাৎ যতটুকু কাজ করা হয় গতিশক্তি ততটুকুই বাড়ে।',
      stepDerivation: `$$W = Fs = (ma)s = m(as)$$
গতির ৩য় সমীকরণ $v^2 = u^2 + 2as \\implies as = \\frac{v^2 - u^2}{2}$।
$$W = m \\left( \\frac{v^2 - u^2}{2} \\right) = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2 = E_{kf} - E_{ki} = \\Delta E_k$$`,
      distractorAnalysis: {
        opt_4_2_1b: 'ভরবেগের পরিবর্তন হলো বল ও সময়ের গুণফল ($Ft$); কাজ হলো বল ও সরণের গুণফল।',
        opt_4_2_1c: 'ত্বরণ বলের ওপর নির্ভর করে, কাজের পরিমাপ নয়।',
        opt_4_2_1d: 'কাজ করলে বস্তুর ভর বদলায় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 104,
      },
      proTipShortcut: 'কৃতকাজ = গতিশক্তির পরিবর্তন: $W = \\Delta E_k = \\frac{1}{2}m(v^2 - u^2)$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_2_mcq_2',
    topicId: 'top_ssc_physics_ch4_2',
    type: 'MCQ',
    stem: 'কয়লা, বায়ুপ্রবাহ ও জলবিদ্যুৎ: এসব শক্তির মূল উৎস কোনটি?',
    options: [
      { id: 'opt_4_2_2a', text: 'সূর্য', isCorrect: true },
      { id: 'opt_4_2_2b', text: 'পৃথিবীর ভেতরের তাপ', isCorrect: false },
      { id: 'opt_4_2_2c', text: 'সমুদ্রের পানি', isCorrect: false },
      { id: 'opt_4_2_2d', text: 'চাঁদের আকর্ষণ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সূর্য।',
      coreConcept: 'গাছপালা সূর্যের আলো দিয়ে খাদ্য তৈরি করে; সেই গাছপালাই লক্ষ-কোটি বছরে কয়লা হয়েছে। সূর্যের তাপেই বাতাস বয় ও বৃষ্টি হয়।',
      stepDerivation: `সূর্য $\\to$ সালোকসংশ্লেষণ $\\to$ উদ্ভিজ্জ পদার্থ $\\to$ ভূগর্ভে চাপ ও তাপে কোটি কোটি বছর পর কয়লা/পেট্রোলিয়াম।
সূর্য $\\to$ বায়ুমণ্ডলের অসমান উত্তাপ $\\to$ বায়ুপ্রবাহ (বায়ুশক্তি) $\\to$ পানিচক্র $\\to$ বৃষ্টিপাত $\\to$ জলবিদ্যুৎ।`,
      distractorAnalysis: {
        opt_4_2_2b: 'এটি ভূতাপীয় শক্তির উৎস, কয়লা বা বায়ুপ্রবাহের নয়।',
        opt_4_2_2c: 'সমুদ্রের পানি বাষ্প হয় সূর্যের তাপে; পানি নিজে উৎস নয়।',
        opt_4_2_2d: 'চাঁদের আকর্ষণে জোয়ার-ভাটা হয়, কয়লা বা বায়ুপ্রবাহ তৈরি হয় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 112,
      },
      proTipShortcut: 'সৌরশক্তিই পৃথিবীর চালিকাশক্তি—জীবাশ্ম, বায়ু, জলবিদ্যুৎ সবেরই আদি উৎস সূর্য।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_2_mcq_3',
    topicId: 'top_ssc_physics_ch4_2',
    type: 'MCQ',
    stem: 'একটি বৈদ্যুতিক হিটার $2000\\text{ W}$ ক্ষমতাসম্পন্ন। হিটারটি ১ ঘণ্টা চললে তা কত জুল তড়িৎ শক্তিকে তাপ শক্তিতে রূপান্তর করবে?',
    options: [
      { id: 'opt_4_2_3a', text: '$7.2 \\times 10^6\\text{ J}$', isCorrect: true },
      { id: 'opt_4_2_3b', text: '$2.0 \\times 10^3\\text{ J}$', isCorrect: false },
      { id: 'opt_4_2_3c', text: '$1.2 \\times 10^5\\text{ J}$', isCorrect: false },
      { id: 'opt_4_2_3d', text: '$3.6 \\times 10^6\\text{ J}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $7.2 \\times 10^6\\text{ J}$।',
      coreConcept: 'ব্যয়িত শক্তি $E = P \\times t$। সময়কে সর্বদা সেকেন্ড এককে রূপান্তর করতে হবে। $1\\text{ hour} = 3600\\text{ s}$।',
      stepDerivation: `ক্ষমতা $P = 2000\\text{ W}$
সময় $t = 1\\text{ h} = 3600\\text{ s}$
ব্যয়িত শক্তি:
$$E = P \\times t = 2000 \\times 3600 = 7,200,000\\text{ J} = 7.2 \\times 10^6\\text{ J} = 7.2\\text{ MJ}$$`,
      distractorAnalysis: {
        opt_4_2_3b: 'এটি মাত্র $1\\text{ s}$-এর শক্তি।',
        opt_4_2_3c: 'ঘণ্টাকে মিনিটে নিয়ে ($2000 \\times 60$) থেমে গেলে এ মান আসে; সেকেন্ড লাগবে।',
        opt_4_2_3d: '$1000\\text{ W}$-এর হিটার $1\\text{ h}$ চললে এ মান হতো।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 120,
      },
      proTipShortcut: 'সময় সব সময় সেকেন্ডে নাও: $1\\text{ h} = 3600\\text{ s}$।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_2_mcq_4',
    topicId: 'top_ssc_physics_ch4_2',
    type: 'MCQ',
    stem: 'মোবাইল ফোনের ব্যাটারি চার্জ দেওয়ার সময় শক্তির কোন রূপান্তর ঘটে?',
    options: [
      { id: 'opt_4_2_4a', text: 'তড়িৎ শক্তি থেকে রাসায়নিক শক্তি', isCorrect: true },
      { id: 'opt_4_2_4b', text: 'রাসায়নিক শক্তি থেকে তড়িৎ শক্তি', isCorrect: false },
      { id: 'opt_4_2_4c', text: 'তড়িৎ শক্তি থেকে যান্ত্রিক শক্তি', isCorrect: false },
      { id: 'opt_4_2_4d', text: 'তাপশক্তি থেকে রাসায়নিক শক্তি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: তড়িৎ শক্তি থেকে রাসায়নিক শক্তি।',
      coreConcept: 'চার্জ দিলে তড়িৎ শক্তি ব্যাটারিতে রাসায়নিক শক্তি হিসেবে জমা হয়।',
      stepDerivation: 'চার্জ দেওয়ার সময় বিদ্যুৎ ব্যাটারির ভেতর রাসায়নিক পরিবর্তন ঘটায়। ফোন চালানোর সময় উল্টো ঘটনা ঘটে, জমা রাসায়নিক শক্তি আবার তড়িৎ শক্তি হয়।',
      distractorAnalysis: {
        opt_4_2_4b: 'এটি ঘটে ব্যাটারি ব্যবহারের সময়, চার্জ দেওয়ার সময় নয়।',
        opt_4_2_4c: 'এটি ঘটে মোটর বা বৈদ্যুতিক পাখায়।',
        opt_4_2_4d: 'চার্জারে দেওয়া হয় তড়িৎ শক্তি, তাপশক্তি নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 116,
      },
      proTipShortcut: 'চার্জে জমা (রাসায়নিক), ব্যবহারে খরচ (তড়িৎ)।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_2_mcq_5',
    topicId: 'top_ssc_physics_ch4_2',
    type: 'MCQ',
    stem: 'ব্যাটারি দিয়ে টর্চ জ্বালালে ব্যাটারির ভেতরে শক্তির কোন রূপান্তর ঘটে?',
    options: [
      { id: 'opt_4_2_5a', text: 'রাসায়নিক শক্তি থেকে তড়িৎ শক্তি', isCorrect: true },
      { id: 'opt_4_2_5b', text: 'নিউক্লীয় শক্তি থেকে তড়িৎ শক্তি', isCorrect: false },
      { id: 'opt_4_2_5c', text: 'গতিশক্তি থেকে তড়িৎ শক্তি', isCorrect: false },
      { id: 'opt_4_2_5d', text: 'তাপশক্তি থেকে তড়িৎ শক্তি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: রাসায়নিক শক্তি থেকে তড়িৎ শক্তি।',
      coreConcept: 'ব্যাটারিতে রাসায়নিক শক্তি জমা থাকে; বর্তনী পূর্ণ হলে তা তড়িৎ শক্তিতে রূপান্তরিত হয়।',
      stepDerivation: 'ব্যাটারি: রাসায়নিক শক্তি $\\to$ তড়িৎ শক্তি। এরপর বাল্বে: তড়িৎ শক্তি $\\to$ আলোক শক্তি ও তাপশক্তি।',
      distractorAnalysis: {
        opt_4_2_5b: 'এটি ঘটে নিউক্লিয়ার বিদ্যুৎকেন্দ্রে।',
        opt_4_2_5c: 'এটি ঘটে জেনারেটরে।',
        opt_4_2_5d: 'এটি সরাসরি ঘটে থার্মোকাপলে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 116,
      },
      proTipShortcut: 'ব্যাটারি ছাড়লে রাসায়নিক $\\to$ তড়িৎ; চার্জ দিলে তড়িৎ $\\to$ রাসায়নিক।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_2_cq_1',
    topicId: 'top_ssc_physics_ch4_2',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: একটি পাহাড়ি নদীতে বাঁধ দিয়ে জলবিদ্যুৎকেন্দ্র তৈরি করা হয়েছে। প্রতি সেকেন্ডে $2000\\text{ kg}$ পানি $50\\text{ m}$ উঁচু থেকে নেমে টারবাইন ঘোরায়। একই এলাকায় একটি সৌরবিদ্যুৎকেন্দ্রও আছে, যা শুধু দিনের বেলা বিদ্যুৎ দেয়। ($g = 9.8\\text{ m/s}^2$)',
    options: null,
    explanation: {
      directAnswer: 'গ. প্রতি সেকেন্ডে সর্বাধিক $9.8 \\times 10^5\\text{ J}$ শক্তি পাওয়া যায়। ঘ. জলবিদ্যুৎ রাতেও পাওয়া যায়, কিন্তু বাঁধে পরিবেশের ক্ষতি বেশি; সৌরবিদ্যুতে ক্ষতি কম, কিন্তু সূর্য না থাকলে বিদ্যুৎ নেই। তাই দুটি মিলিয়ে ব্যবহার ভালো।',
      coreConcept: 'উঁচুতে জমা পানির বিভব শক্তি $mgh$ নামার সময় গতিশক্তি হয়, টারবাইনে যান্ত্রিক শক্তি এবং জেনারেটরে তড়িৎ শক্তি হয়।',
      stepDerivation: 'পূর্ণ সমাধান মডেল উত্তরে আছে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 111,
      },
      proTipShortcut: 'তুলনার প্রশ্নে একই মানদণ্ডে (পরিবেশ, নির্ভরতা, জায়গা) দুটিকে মেলাও।',
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'কাজ করার সামর্থ্য লিখলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'ধনাত্মক কাজে শক্তি পাওয়ার কথা লিখলে ১; ঋণাত্মক কাজে শক্তি কমার কথা লিখলে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'বিভব শক্তির সূত্র লিখলে ১; মান ঠিকভাবে বসালে ১; এককসহ 9.8 × 10^5 J লিখলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'দুটির মিল দেখালে ১; জলবিদ্যুতের সুবিধা ও বাঁধের ক্ষতি লিখলে ১; সৌরবিদ্যুতের সুবিধা ও সীমাবদ্ধতা লিখলে ১; যুক্তিসহ মতামত দিলে ১।',
      },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_3_mcq_1',
    topicId: 'top_ssc_physics_ch4_3',
    type: 'MCQ',
    stem: 'একটি গতিশীল বস্তুর বেগ আগের ৩ গুণ করা হলে তার গতিশক্তি আগের কত গুণ হবে?',
    options: [
      { id: 'opt_4_3_1a', text: '৯ গুণ', isCorrect: true },
      { id: 'opt_4_3_1b', text: '৩ গুণ', isCorrect: false },
      { id: 'opt_4_3_1c', text: '৬ গুণ', isCorrect: false },
      { id: 'opt_4_3_1d', text: '২৭ গুণ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ৯ গুণ।',
      coreConcept: 'গতিশক্তি বেগের বর্গের সমানুপাতিক ($E_k \\propto v^2$)। অতএব বেগ ৩ গুণ হলে গতিশক্তি $3^2 = 9$ গুণ হবে।',
      stepDerivation: `আদি গতিশক্তি $E_{k1} = \\frac{1}{2}mv^2$
নতুন বেগ $v' = 3v$
নতুন গতিশক্তি $E_{k2} = \\frac{1}{2}m(3v)^2 = \\frac{1}{2}m(9v^2) = 9 \\times \\left( \\frac{1}{2}mv^2 \\right) = 9E_{k1}$`,
      distractorAnalysis: {
        opt_4_3_1b: 'বেগের বর্গ নেওয়া হয়নি; ভরবেগ হলে ৩ গুণ হতো।',
        opt_4_3_1c: 'বেগের বর্গ না নিয়ে ২ দিয়ে গুণ করা হয়েছে।',
        opt_4_3_1d: 'বেগের ঘন নেওয়া হয়েছে; সূত্রে আছে বর্গ।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 104,
      },
      proTipShortcut: 'বেগ যত গুণ, গতিশক্তি তার বর্গ গুণ।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_3_mcq_2',
    topicId: 'top_ssc_physics_ch4_3',
    type: 'MCQ',
    stem: 'একটি বস্তুর ভর $m$ এবং রৈখিক ভরবেগ $p$ হলে তার গতিশক্তি ($E_k$) প্রকাশের সঠিক সমীকরণ কোনটি?',
    options: [
      { id: 'opt_4_3_2a', text: '$E_k = \\frac{p^2}{2m}$', isCorrect: true },
      { id: 'opt_4_3_2b', text: '$E_k = \\frac{p}{2m}$', isCorrect: false },
      { id: 'opt_4_3_2c', text: '$E_k = \\frac{2p^2}{m}$', isCorrect: false },
      { id: 'opt_4_3_2d', text: '$E_k = 2mp^2$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $E_k = \\frac{p^2}{2m}$।',
      coreConcept: 'ভরবেগ $p = mv \\implies v = \\frac{p}{m}$। গতিশক্তির সূত্রে বেগের মান বসালে $E_k = \\frac{p^2}{2m}$ পাওয়া যায়।',
      stepDerivation: '$$E_k = \\frac{1}{2}mv^2 = \\frac{1}{2}m \\left(\\frac{p}{m}\\right)^2 = \\frac{1}{2}m \\frac{p^2}{m^2} = \\frac{p^2}{2m}$$',
      distractorAnalysis: {
        opt_4_3_2b: 'ভরবেগের বর্গ নেওয়া হয়নি।',
        opt_4_3_2c: 'লব ও হরের $2$ উল্টে গেছে।',
        opt_4_3_2d: 'ভর হরে থাকার কথা, এখানে গুণ করা হয়েছে; এর এককও জুল হয় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 104,
      },
      proTipShortcut: '$v = \\frac{p}{m}$ বসালেই সূত্রটি পাওয়া যায়, মুখস্থ লাগে না।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_3_mcq_3',
    topicId: 'top_ssc_physics_ch4_3',
    type: 'MCQ',
    stem: 'সমান গতিশক্তিসম্পন্ন একটি হালকা বস্তু ($m_1$) এবং একটি ভারী বস্তুর ($m_2 > m_1$) মধ্যে কার ভরবেগ বেশি হবে?',
    options: [
      { id: 'opt_4_3_3a', text: 'ভারী বস্তুর ভরবেগ বেশি হবে', isCorrect: true },
      { id: 'opt_4_3_3b', text: 'হালকা বস্তুর ভরবেগ বেশি হবে', isCorrect: false },
      { id: 'opt_4_3_3c', text: 'উভয়ের ভরবেগ সমান হবে', isCorrect: false },
      { id: 'opt_4_3_3d', text: 'কোনোটির ভরবেগ থাকবে না', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ভারী বস্তুর ভরবেগ বেশি হবে।',
      coreConcept: '$p = \\sqrt{2mE_k}$। যেহেতু গতিশক্তি $E_k$ ধ্রুবক, তাই $p \\propto \\sqrt{m}$। যার ভর বেশি তার ভরবেগও বেশি।',
      stepDerivation: `$$\\frac{p_2}{p_1} = \\sqrt{\\frac{2m_2E_k}{2m_1E_k}} = \\sqrt{\\frac{m_2}{m_1}}$$
$m_2 > m_1$, তাই $p_2 > p_1$।`,
      distractorAnalysis: {
        opt_4_3_3b: 'এটি হতো যদি দুটির বেগ দেখে বিচার করা হতো; হালকাটির বেগ বেশি, কিন্তু ভরবেগ কম।',
        opt_4_3_3c: 'গতিশক্তি সমান, ভর আলাদা; তাই $\\sqrt{2mE_k}$ সমান হতে পারে না।',
        opt_4_3_3d: 'গতিশক্তি আছে মানে বস্তু চলছে, তাই ভরবেগও আছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 104,
      },
      proTipShortcut: 'গতিশক্তি সমান হলে $p \\propto \\sqrt{m}$ (ভারীর ভরবেগ বেশি)। ভরবেগ সমান হলে $E_k \\propto 1/m$ (হালকার গতিশক্তি বেশি)।',
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_3_mcq_4',
    topicId: 'top_ssc_physics_ch4_3',
    type: 'MCQ',
    stem: 'একটি স্প্রিংয়ের স্প্রিং ধ্রুবক $k = 400\\text{ N/m}$। স্প্রিংটিকে স্বাভাবিক অবস্থা থেকে $0.1\\text{ m}$ সংকুচিত করলে এতে কত বিভব শক্তি সঞ্চিত হবে?',
    options: [
      { id: 'opt_4_3_4a', text: '$2.0\\text{ J}$', isCorrect: true },
      { id: 'opt_4_3_4b', text: '$4.0\\text{ J}$', isCorrect: false },
      { id: 'opt_4_3_4c', text: '$20\\text{ J}$', isCorrect: false },
      { id: 'opt_4_3_4d', text: '$40\\text{ J}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $2.0\\text{ J}$।',
      coreConcept: 'স্প্রিংয়ের স্থিতিস্থাপক বিভব শক্তি $E_p = \\frac{1}{2}kx^2$।',
      stepDerivation: `স্প্রিং ধ্রুবক $k = 400\\text{ N/m}$
সংকোচন $x = 0.1\\text{ m}$
$$E_p = \\frac{1}{2}kx^2 = \\frac{1}{2} \\times 400 \\times (0.1)^2 = 200 \\times 0.01 = 2.0\\text{ J}$$`,
      distractorAnalysis: {
        opt_4_3_4b: '$\\frac{1}{2}$ বাদ পড়েছে: $kx^2 = 4\\text{ J}$।',
        opt_4_3_4c: '$x$-এর বর্গ নেওয়া হয়নি: $\\frac{1}{2}kx = 20$।',
        opt_4_3_4d: '$kx = 40\\text{ N}$ হলো বল, শক্তি নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 107,
      },
      proTipShortcut: '$\\frac{1}{2}$ আর বর্গ, দুটিই মনে রাখো।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_3_mcq_5',
    topicId: 'top_ssc_physics_ch4_3',
    type: 'MCQ',
    stem: '$1200\\text{ kg}$ ভরের একটি প্রাইভেট কারের বেগ $20\\text{ m/s}$ থেকে বৃদ্ধি করে $40\\text{ m/s}$ করতে মোট কত কাজ করতে হবে?',
    options: [
      { id: 'opt_4_3_5a', text: '$7.2 \\times 10^5\\text{ J}$', isCorrect: true },
      { id: 'opt_4_3_5b', text: '$2.4 \\times 10^5\\text{ J}$', isCorrect: false },
      { id: 'opt_4_3_5c', text: '$9.6 \\times 10^5\\text{ J}$', isCorrect: false },
      { id: 'opt_4_3_5d', text: '$4.8 \\times 10^5\\text{ J}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $7.2 \\times 10^5\\text{ J}$।',
      coreConcept: 'কাজ-শক্তি উপপাদ্য অনুসারে কৃতকাজ গতিশক্তির পরিবর্তনের সমান: $W = \\Delta E_k = \\frac{1}{2}m(v^2 - u^2)$।',
      stepDerivation: `আদি গতিশক্তি $E_{k1} = \\frac{1}{2} \\times 1200 \\times 20^2 = 600 \\times 400 = 240,000\\text{ J} = 240\\text{ kJ}$
শেষ গতিশক্তি $E_{k2} = \\frac{1}{2} \\times 1200 \\times 40^2 = 600 \\times 1600 = 960,000\\text{ J} = 960\\text{ kJ}$
$$W = E_{k2} - E_{k1} = 960\\text{ kJ} - 240\\text{ kJ} = 720\\text{ kJ} = 7.2 \\times 10^5\\text{ J}$$`,
      distractorAnalysis: {
        opt_4_3_5b: 'বেগ দুটি আগে বিয়োগ করে বর্গ নিলে এ মান আসে; নিতে হবে $v^2 - u^2$।',
        opt_4_3_5c: 'এটি শেষ গতিশক্তি; আদি গতিশক্তি বাদ দেওয়া হয়নি।',
        opt_4_3_5d: '$\\frac{1}{2}$ বাদ দিয়ে $m(v - u)^2$ করলে এ মান আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 104,
      },
      proTipShortcut: '$W = \\frac{1}{2}m(v^2 - u^2) \\ne \\frac{1}{2}m(v - u)^2$। বেগের বর্গের বিয়োগফল নিতে হবে।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_3_mcq_6',
    topicId: 'top_ssc_physics_ch4_3',
    type: 'MCQ',
    stem: 'ধনুক টেনে তীর ছুড়লে শক্তি কোন ক্রমে রূপান্তরিত হয়?',
    options: [
      { id: 'opt_4_3_6a', text: 'পেশির শক্তি $\\to$ বিভব শক্তি $\\to$ গতিশক্তি', isCorrect: true },
      { id: 'opt_4_3_6b', text: 'গতিশক্তি $\\to$ বিভব শক্তি $\\to$ তাপশক্তি', isCorrect: false },
      { id: 'opt_4_3_6c', text: 'বিভব শক্তি $\\to$ তড়িৎ শক্তি $\\to$ গতিশক্তি', isCorrect: false },
      { id: 'opt_4_3_6d', text: 'পেশির শক্তি $\\to$ গতিশক্তি $\\to$ বিভব শক্তি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পেশির শক্তি $\\to$ বিভব শক্তি $\\to$ গতিশক্তি।',
      coreConcept: 'ধনুক বাঁকালে তার আকৃতি বদলায়, তাই তাতে বিভব শক্তি জমে। ছেড়ে দিলে সেটি তীরের গতিশক্তি হয়।',
      stepDerivation: 'হাতের পেশি ধনুকের ওপর কাজ করে, সেই কাজ বিভব শক্তি হিসেবে জমা হয়। ছিলা ছেড়ে দিলে ধনুক তীরের ওপর কাজ করে, তীর গতিশক্তি নিয়ে ছুটে যায়।',
      distractorAnalysis: {
        opt_4_3_6b: 'শুরুতে তীর স্থির, তাই গতিশক্তি দিয়ে শুরু হতে পারে না।',
        opt_4_3_6c: 'ধনুক ও তীরে তড়িৎ শক্তির কোনো ভূমিকা নেই।',
        opt_4_3_6d: 'ক্রম উল্টো: আগে ধনুকে বিভব শক্তি জমে, পরে তীর গতিশক্তি পায়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 106,
      },
      proTipShortcut: 'টানলে বিভব শক্তি জমা হয়, ছাড়লে গতিশক্তিতে ছোটে।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_3_cq_1',
    topicId: 'top_ssc_physics_ch4_3',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: একটি খেলনা পিস্তলের স্প্রিংয়ের স্প্রিং ধ্রুবক $800\\text{ N/m}$। স্প্রিংটিকে $5\\text{ cm}$ সংকুচিত করে তার মুখে $20\\text{ g}$ ভরের একটি প্লাস্টিকের গুলি রাখা হলো। ট্রিগার চাপলে গুলিটি অনুভূমিকভাবে বের হয়ে গেল। ঘর্ষণ ও বাতাসের বাধা নগণ্য।',
    options: null,
    explanation: {
      directAnswer: 'গ. স্প্রিংয়ে জমা বিভব শক্তি $1\\text{ J}$। ঘ. গুলি $10\\text{ m/s}$ বেগে বের হয়; সংকোচন দ্বিগুণ করলে শক্তি চার গুণ ও বেগ দ্বিগুণ হবে।',
      coreConcept: 'সংকুচিত স্প্রিংয়ের বিভব শক্তি $\\frac{1}{2}kx^2$ ছাড়ার পর গুলির গতিশক্তি $\\frac{1}{2}mv^2$ হয়।',
      stepDerivation: 'পূর্ণ সমাধান মডেল উত্তরে আছে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 107,
      },
      proTipShortcut: '$\\frac{1}{2}kx^2 = \\frac{1}{2}mv^2$ থেকে $v = x\\sqrt{\\frac{k}{m}}$।',
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'অবস্থা বা অবস্থানের কারণে জমা শক্তি লিখলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'গতিশক্তির সূত্র উল্লেখ করলে ১; ভর ও বেগের বর্গ দিয়ে কারণ ব্যাখ্যা করলে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'সংকোচন মিটারে নিলে ১; সূত্রে মান বসালে ১; এককসহ 1 J লিখলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'বিভব শক্তি = গতিশক্তি সমীকরণ লিখলে ১; বেগ 10 m/s বের করলে ১; দ্বিগুণ সংকোচনে শক্তি 4 J ও বেগ 20 m/s বের করলে ১; সম্পর্ক ব্যাখ্যা করে সিদ্ধান্ত দিলে ১।',
      },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_4_mcq_1',
    topicId: 'top_ssc_physics_ch4_4',
    type: 'MCQ',
    stem: '$40\\text{ m}$ উঁচু স্থান থেকে একটি বস্তুকে মুক্তভাবে নিচে ছেড়ে দেওয়া হলো। ভূমি থেকে কত উচ্চতায় বস্তুটির গতিশক্তি বিভব শক্তির সমান হবে?',
    options: [
      { id: 'opt_4_4_1a', text: '$20\\text{ m}$', isCorrect: true },
      { id: 'opt_4_4_1b', text: '$10\\text{ m}$', isCorrect: false },
      { id: 'opt_4_4_1c', text: '$30\\text{ m}$', isCorrect: false },
      { id: 'opt_4_4_1d', text: '$15\\text{ m}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $20\\text{ m}$।',
      coreConcept: 'মুক্ত পতনে শীর্ষবিন্দুর মোট শক্তি $E = mgH$। ভূমি থেকে $h$ উচ্চতায় গতিশক্তি $E_k = mg(H - h)$ এবং বিভব শক্তি $E_p = mgh$। $E_k = E_p \\implies h = H/2$।',
      stepDerivation: `$$E_k = E_p$$
$$mg(H - h) = mgh$$
$$H - h = h \\implies 2h = H \\implies h = \\frac{H}{2}$$
এখানে $H = 40\\text{ m}$ $\\implies h = \\frac{40}{2} = 20\\text{ m}$।`,
      distractorAnalysis: {
        opt_4_4_1b: '$10\\text{ m}$ উচ্চতায় গতিশক্তি বিভব শক্তির তিন গুণ।',
        opt_4_4_1c: '$30\\text{ m}$ উচ্চতায় বিভব শক্তি গতিশক্তির তিন গুণ।',
        opt_4_4_1d: '$15\\text{ m}$ উচ্চতায় বিভব ও গতিশক্তির অনুপাত $15 : 25$, সমান নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 109,
      },
      proTipShortcut: '$E_k = E_p$ হবে ঠিক মাঝামাঝি উচ্চতায়: $h = \\frac{H}{2} = \\frac{40}{2} = 20\\text{ m}$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_4_mcq_2',
    topicId: 'top_ssc_physics_ch4_4',
    type: 'MCQ',
    stem: '$60\\text{ m}$ উচ্চতা থেকে একটি পাথর খসে পড়ল। ভূমি থেকে কত উচ্চতায় এর গতিশক্তি বিভব শক্তির দ্বিগুণ ($E_k = 2E_p$) হবে?',
    options: [
      { id: 'opt_4_4_2a', text: '$20\\text{ m}$', isCorrect: true },
      { id: 'opt_4_4_2b', text: '$40\\text{ m}$', isCorrect: false },
      { id: 'opt_4_4_2c', text: '$30\\text{ m}$', isCorrect: false },
      { id: 'opt_4_4_2d', text: '$15\\text{ m}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $20\\text{ m}$।',
      coreConcept: 'যদি $E_k = n E_p$ হয়, তবে ভূমি থেকে উচ্চতা $h = \\frac{H}{n + 1}$। এখানে $n = 2$ এবং $H = 60\\text{ m}$।',
      stepDerivation: `ভূমি থেকে উচ্চতা $h$ হলে পতন দূরত্ব $x = H - h$।
$$E_k = mg(H - h), \\quad E_p = mgh$$
শর্তানুসারে:
$$mg(H - h) = 2(mgh)$$
$$H - h = 2h \\implies 3h = H \\implies h = \\frac{H}{3}$$
$$h = \\frac{60\\text{ m}}{3} = 20\\text{ m}$$`,
      distractorAnalysis: {
        opt_4_4_2b: '$40\\text{ m}$ হলো শীর্ষ থেকে পতনের দূরত্ব ($x = 60 - 20 = 40\\text{ m}$), ভূমি থেকে উচ্চতা নয়।',
        opt_4_4_2c: '$30\\text{ m}$ মাঝামাঝি বিন্দু যেখানে $E_k = E_p$।',
        opt_4_4_2d: '$15\\text{ m}$ হলো $H/4$ ($E_k = 3E_p$ এর শর্ত)।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 109,
      },
      proTipShortcut: 'সহজ সূত্র: $E_k = n E_p \\implies h = \\frac{H}{n + 1}$। এখানে $h = \\frac{60}{2 + 1} = 20\\text{ m}$।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_4_mcq_3',
    topicId: 'top_ssc_physics_ch4_4',
    type: 'MCQ',
    stem: 'বাতাসের বাধা না থাকলে পড়ন্ত বস্তুর মোট যান্ত্রিক শক্তি ($E$) বনাম সময় ($t$) লেখচিত্র কেমন হবে?',
    options: [
      { id: 'opt_4_4_3a', text: 'সময় অক্ষের সমান্তরাল সরলরেখা', isCorrect: true },
      { id: 'opt_4_4_3b', text: 'মূলবিন্দুগামী ঊর্ধ্বমুখী সরলরেখা', isCorrect: false },
      { id: 'opt_4_4_3c', text: 'মূলবিন্দুগামী ঊর্ধ্বমুখী বক্ররেখা', isCorrect: false },
      { id: 'opt_4_4_3d', text: 'নিচের দিকে নামা বক্ররেখা', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সময় অক্ষের সমান্তরাল সরলরেখা।',
      coreConcept: 'শক্তির নিত্যতা নীতি অনুসারে বায়ুর বাধা না থাকলে মুক্ত পতনে প্রতি মুহূর্তে বিভব শক্তি গতিশক্তিতে রূপান্তরিত হলেও মোট শক্তি ($E = E_k + E_p$) সবসময় ধ্রুবক থাকে।',
      stepDerivation: 'প্রতি মুহূর্তে বিভব শক্তি যতটুকু কমে, গতিশক্তি ততটুকু বাড়ে। তাই $E = E_k + E_p = mgH$ সব সময় একই। মান না বদলালে লেখচিত্র সময় অক্ষের সমান্তরাল হয়।',
      distractorAnalysis: {
        opt_4_4_3b: 'এটি পড়ন্ত বস্তুর বেগ-সময় লেখচিত্র।',
        opt_4_4_3c: 'এটি গতিশক্তি-সময় লেখচিত্র; মোট শক্তি বাড়ে না।',
        opt_4_4_3d: 'এটি বিভব শক্তি-সময় লেখচিত্র; মোট শক্তি কমে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 114,
      },
      proTipShortcut: 'যা বদলায় না, তার লেখচিত্র অনুভূমিক।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_4_mcq_4',
    topicId: 'top_ssc_physics_ch4_4',
    type: 'MCQ',
    stem: '$2\\text{ kg}$ ভরের একটি পাথর $50\\text{ m}$ উঁচু দালানের ছাদ থেকে নিচে ফেলে দেওয়া হলো। ভূমি স্পর্শ করার ঠিক পূর্বমুহূর্তে পাথরটির গতিশক্তি কত হবে? ($g = 9.8\\text{ m/s}^2$)',
    options: [
      { id: 'opt_4_4_4a', text: '$980\\text{ J}$', isCorrect: true },
      { id: 'opt_4_4_4b', text: '$490\\text{ J}$', isCorrect: false },
      { id: 'opt_4_4_4c', text: '$1960\\text{ J}$', isCorrect: false },
      { id: 'opt_4_4_4d', text: '$100\\text{ J}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $980\\text{ J}$।',
      coreConcept: 'ভূমি স্পর্শের ঠিক পূর্বমুহূর্তে উচ্চতা $h \\to 0$, ফলে বিভব শক্তি সম্পূর্ণ শূন্য হয়ে যায় এবং শীর্ষের আদি বিভব শক্তি পুরোটাই গতিশক্তিতে রূপান্তরিত হয়। $E_k = mgH$।',
      stepDerivation: `$$E_{k(\\text{ground})} = E_{p(\\text{top})} = mgH$$
$$E_k = 2 \\times 9.8 \\times 50 = 980\\text{ J}$$`,
      distractorAnalysis: {
        opt_4_4_4b: 'ভর $1\\text{ kg}$ ধরলে, বা $\\frac{1}{2}$ দিয়ে গুণ করলে এ মান আসে।',
        opt_4_4_4c: 'ভর দুবার গুণ করা হয়েছে; সূত্রটি $mgh$।',
        opt_4_4_4d: '$g$ বাদ দিয়ে শুধু $2 \\times 50$ করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 108,
      },
      proTipShortcut: 'ভূমিতে গতিশক্তি = শীর্ষে বিভব শক্তি: $E_k = mgH = 2 \\times 9.8 \\times 50 = 980\\text{ J}$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_4_mcq_5',
    topicId: 'top_ssc_physics_ch4_4',
    type: 'MCQ',
    stem: 'দুলতে থাকা একটি পেন্ডুলামের সবচেয়ে উঁচু ও সবচেয়ে নিচু অবস্থানে শক্তি কোন রূপে থাকে? (নিচু অবস্থানের বিভব শক্তি শূন্য ধরো)',
    options: [
      { id: 'opt_4_4_5a', text: 'উঁচুতে বিভব শক্তি, নিচুতে গতিশক্তি', isCorrect: true },
      { id: 'opt_4_4_5b', text: 'উঁচুতে গতিশক্তি, নিচুতে বিভব শক্তি', isCorrect: false },
      { id: 'opt_4_4_5c', text: 'দুই অবস্থানেই শুধু গতিশক্তি', isCorrect: false },
      { id: 'opt_4_4_5d', text: 'দুই অবস্থানেই শুধু বিভব শক্তি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: উঁচুতে বিভব শক্তি, নিচুতে গতিশক্তি।',
      coreConcept: 'সবচেয়ে উঁচুতে $v = 0$ ও উচ্চতা সবচেয়ে বেশি; সবচেয়ে নিচুতে উচ্চতা শূন্য ও বেগ সবচেয়ে বেশি।',
      stepDerivation: 'উঁচু অবস্থান: $E_k = 0$, $E = mgh$। নিচু অবস্থান: $E_p = 0$, $E = \\frac{1}{2}mv^2$। মাঝের অবস্থানে দুটিই থাকে, যোগফল একই।',
      distractorAnalysis: {
        opt_4_4_5b: 'উল্টো: উঁচুতে পাথরটি মুহূর্তের জন্য থামে, তাই সেখানে গতিশক্তি শূন্য।',
        opt_4_4_5c: 'উঁচু অবস্থানে $v = 0$, তাই গতিশক্তি থাকে না।',
        opt_4_4_5d: 'নিচু অবস্থানে বেগ সবচেয়ে বেশি, শক্তি তখন গতিশক্তি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 114,
      },
      proTipShortcut: 'উঁচুতে জমা, নিচুতে ছোটা।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_4_mcq_6',
    topicId: 'top_ssc_physics_ch4_4',
    type: 'MCQ',
    stem: 'একটি বস্তু খাড়া ওপরের দিকে নিক্ষেপ করা হলো। নিক্ষেপের মুহূর্তে এর গতিশক্তি $400\\text{ J}$ হলে সর্বোচ্চ উচ্চতায় এর বিভব শক্তি কত হবে? (বায়ুর ঘর্ষণ নগণ্য)',
    options: [
      { id: 'opt_4_4_6a', text: '$400\\text{ J}$', isCorrect: true },
      { id: 'opt_4_4_6b', text: '$0\\text{ J}$', isCorrect: false },
      { id: 'opt_4_4_6c', text: '$200\\text{ J}$', isCorrect: false },
      { id: 'opt_4_4_6d', text: '$800\\text{ J}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $400\\text{ J}$।',
      coreConcept: 'নিক্ষেপের মুহূর্তে বস্তুটির সমস্ত শক্তি ছিল গতিশক্তি ($400\\text{ J}$)। সর্বোচ্চ উচ্চতায় বেগ শূন্য হওয়ায় সম্পূর্ণ গতিশক্তি বিভব শক্তিতে রূপান্তরিত হয়।',
      stepDerivation: `নিক্ষেপের মুহূর্তে মোট শক্তি $E = E_k + E_p = 400 + 0 = 400\\text{ J}$।
সর্বোচ্চ উচ্চতায় বেগ $v = 0 \\implies E_k = 0$।
শক্তির নিত্যতা নীতি অনুসারে:
$$E_{\\text{top}} = E_{\\text{bottom}} \\implies E_p + 0 = 400\\text{ J} \\implies E_p = 400\\text{ J}$$`,
      distractorAnalysis: {
        opt_4_4_6b: 'সর্বোচ্চ উচ্চতায় গতিশক্তি শূন্য হয়, বিভব শক্তি নয়।',
        opt_4_4_6c: 'অর্ধেক উচ্চতায় বিভব শক্তি $200\\text{ J}$ হতো।',
        opt_4_4_6d: 'শক্তি সৃষ্টি হতে পারে না, দ্বিগুণ হওয়া অসম্ভব।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 109,
      },
      proTipShortcut: 'সর্বোচ্চ উচ্চতায় বিভব শক্তি = ভূমিতে নিক্ষেপের গতিশক্তি ($E_p = E_k = 400\\text{ J}$)।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch4_4_cq_1',
    topicId: 'top_ssc_physics_ch4_4',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: $60\\text{ m}$ উঁচু একটি ভবনের ছাদের $A$ বিন্দু থেকে $5\\text{ kg}$ ভরের একটি গোলক স্থির অবস্থা থেকে ছেড়ে দেওয়া হলো। গোলকটি ছাদ থেকে $20\\text{ m}$ নিচে $B$ বিন্দু পার হয়ে ভূমির ঠিক ওপরে $C$ বিন্দুতে পৌঁছায়। বাতাসের বাধা নগণ্য। ($g = 9.8\\text{ m/s}^2$)',
    options: null,
    explanation: {
      directAnswer: 'গ. $B$ বিন্দুতে বিভব শক্তি $1960\\text{ J}$ ও গতিশক্তি $980\\text{ J}$। ঘ. $A$, $B$ ও $C$ তিন বিন্দুতেই মোট শক্তি $2940\\text{ J}$, তাই যান্ত্রিক শক্তি অপরিবর্তিত।',
      coreConcept: 'পড়ার সময় বিভব শক্তি গতিশক্তিতে রূপান্তরিত হয়, কিন্তু যোগফল $mgH$ একই থাকে।',
      stepDerivation: 'পূর্ণ সমাধান মডেল উত্তরে আছে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'চতুর্থ অধ্যায়: কাজ, ক্ষমতা ও শক্তি',
        pageNumber: 109,
      },
      proTipShortcut: 'বিভব শক্তিতে বসে ভূমি থেকে উচ্চতা, গতিশক্তিতে লাগে পড়ার দূরত্ব।',
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'সৃষ্টি-ধ্বংস নেই ও রূপ বদলায়, দুটি কথা থাকলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'আঘাতের আগে গতিশক্তির কথা লিখলে ১; শব্দ ও তাপে রূপান্তরের কথা লিখলে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'ভূমি থেকে উচ্চতা 40 m নিলে ১; বিভব শক্তি 1960 J বের করলে ১; গতিশক্তি 980 J বের করলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'A বিন্দুর মোট শক্তি বের করলে ১; B বিন্দুর মোট শক্তি বের করলে ১; C বিন্দুর মোট শক্তি বের করলে ১; তুলনা করে সিদ্ধান্ত দিলে ১।',
      },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];

export const chapter4Questions: QuestionData[] = [
  ...batch1Questions,
  ...chapter4Batch2Questions,
  ...chapter4Batch3Questions,
];
