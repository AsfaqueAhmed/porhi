import { ContentStatus } from '@prisma/client';
import { chapter5Batch2Questions } from './seed-chapter-5-questions-batch2';
import { chapter5Batch3Questions } from './seed-chapter-5-questions-batch3';

export interface QuestionData {
  id: string;
  topicId: string;
  type: 'MCQ' | 'CQ_CREATIVE';
  stem: string;
  options: Array<{ id: string; text: string; isCorrect: boolean }> | null;
  explanation: {
    directAnswer: string;
    coreConcept: string;
    stepDerivation?: string;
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
  // Topic 5.1: চাপ (Pressure) [top_ssc_physics_ch5_1]
  {
    id: 'q_ch5_1_mcq_1',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'MCQ',
    stem: 'কোনো বস্তুর প্রতি একক ক্ষেত্রফলের ওপর লম্বভাবে প্রযুক্ত বলকে কী বলে?',
    options: [
      { id: 'opt_5_1_1a', text: 'চাপ (Pressure)', isCorrect: true },
      { id: 'opt_5_1_1b', text: 'ঘাত (Impulse)', isCorrect: false },
      { id: 'opt_5_1_1c', text: 'টান (Tension)', isCorrect: false },
      { id: 'opt_5_1_1d', text: 'প্লবতা (Buoyancy)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: চাপ (Pressure)।',
      coreConcept: 'কোনো পৃষ্ঠের একক ক্ষেত্রফলের ওপর লম্বভাবে প্রযুক্ত বলের মানকে চাপ বলে। গাণিতিকভাবে $P = \\frac{F}{A}$।',
      stepDerivation: 'যদি $A$ ক্ষেত্রফলের ওপর লম্বভাবে $F$ বল প্রযুক্ত হয়, তবে চাপ $P = \\frac{F}{A}$। যখন $A = 1\\text{ m}^2$, তখন $P = F$।',
      distractorAnalysis: {
        opt_5_1_1b: 'ঘাত হলো বল ও সময়ের গুণফল ($J = F \\Delta t$), ক্ষেত্রফলের অনুপাত নয়।',
        opt_5_1_1c: 'টান হলো দড়ি বা তার বরাবর প্রযুক্ত বল, একক ক্ষেত্রফলের বল নয়।',
        opt_5_1_1d: 'প্লবতা হলো তরল বা বায়বীয় পদার্থ কর্তৃক নিমজ্জিত বস্তুর ওপর প্রযুক্ত ঊর্ধ্বমুখী লব্ধি বল।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 129,
      },
      proTipShortcut: 'একক ক্ষেত্রফলে লম্ব বল = চাপ ($P = F/A$)।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_mcq_2',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'MCQ',
    stem: 'চাপের এসআই (SI) একক প্যাসকেল ($\\text{Pa}$)। $1\\text{ Pa}$ নিচের কোনটির সমান?',
    options: [
      { id: 'opt_5_1_2a', text: '$1\\text{ N/m}^2$', isCorrect: true },
      { id: 'opt_5_1_2b', text: '$1\\text{ N}\\cdot\\text{m}$', isCorrect: false },
      { id: 'opt_5_1_2c', text: '$1\\text{ N/m}$', isCorrect: false },
      { id: 'opt_5_1_2d', text: '$1\\text{ kg}\\cdot\\text{m/s}^2$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $1\\text{ N/m}^2$।',
      coreConcept: 'চাপ $P = \\frac{F}{A}$। বলের একক নিউটন ($\\text{N}$) এবং ক্ষেত্রফলের একক বর্গমিটার ($\\text{m}^2$) হওয়ায় চাপের SI একক $\\text{N/m}^2$ বা প্যাসকেল ($\\text{Pa}$)।',
      stepDerivation: `$1\\text{ m}^2$ ক্ষেত্রফলের ওপর লম্বভাবে $1\\text{ N}$ বল প্রযুক্ত হলে যে চাপ সৃষ্টি হয়, তাকে $1\\text{ Pa}$ বলে।
$$1\\text{ Pa} = \\frac{1\\text{ N}}{1\\text{ m}^2} = 1\\text{ N/m}^2$$`,
      distractorAnalysis: {
        opt_5_1_2b: '$\\text{N}\\cdot\\text{m}$ হলো কাজ বা শক্তির একক জুল ($\\text{J}$)।',
        opt_5_1_2c: '$\\text{N/m}$ হলো স্প্রিং ধ্রুবক বা পৃষ্ঠটানের একক, চাপের নয়।',
        opt_5_1_2d: '$\\text{kg}\\cdot\\text{m/s}^2$ হলো বলের একক নিউটনের মৌলিক রূপ।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 131,
      },
      proTipShortcut: '$1\\text{ Pa} = 1\\text{ N/m}^2 = 1\\text{ kg}\\cdot\\text{m}^{-1}\\text{s}^{-2}$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_mcq_3',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'MCQ',
    stem: 'চাপের (Pressure) সঠিক মাত্রা সমীকরণ কোনটি?',
    options: [
      { id: 'opt_5_1_3a', text: '$[ML^{-1}T^{-2}]$', isCorrect: true },
      { id: 'opt_5_1_3b', text: '$[MLT^{-2}]$', isCorrect: false },
      { id: 'opt_5_1_3c', text: '$[ML^2T^{-2}]$', isCorrect: false },
      { id: 'opt_5_1_3d', text: '$[ML^{-2}T^{-1}]$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $[ML^{-1}T^{-2}]$।',
      coreConcept: 'চাপ = বল / ক্ষেত্রফল। বলের মাত্রা $[MLT^{-2}]$ এবং ক্ষেত্রফলের মাত্রা $[L^2]$ ব্যবহার করে চাপের মাত্রা নির্ণয় করা হয়।',
      stepDerivation: '$$[P] = \\frac{[F]}{[A]} = \\frac{[MLT^{-2}]}{[L^2]} = [ML^{1-2}T^{-2}] = [ML^{-1}T^{-2}]$$',
      distractorAnalysis: {
        opt_5_1_3b: '$[MLT^{-2}]$ হলো বলের মাত্রা।',
        opt_5_1_3c: '$[ML^2T^{-2}]$ হলো কাজ বা শক্তির মাত্রা।',
        opt_5_1_3d: '$L$ এবং $T$-এর সূচক ভুলভাবে অদলবদল করা হয়েছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 129,
      },
      proTipShortcut: 'চাপ ও পীড়ন (Stress) উভয়ের মাত্রা একই: $[ML^{-1}T^{-2}]$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_mcq_4',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'MCQ',
    stem: 'ভৌত রাশি হিসেবে চাপ কোন শ্রেণির এবং কেন?',
    options: [
      { id: 'opt_5_1_4a', text: 'স্কেলার, কারণ চাপের নির্দিষ্ট কোনো দিক নেই', isCorrect: true },
      { id: 'opt_5_1_4b', text: 'ভেক্টর, কারণ বল একটি ভেক্টর রাশি', isCorrect: false },
      { id: 'opt_5_1_4c', text: 'ভেক্টর, কারণ চাপ সব সময় নিচের দিকে কাজ করে', isCorrect: false },
      { id: 'opt_5_1_4d', text: 'মৌলিক, কারণ এটি অন্য রাশির ওপর নির্ভর করে না', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: স্কেলার, কারণ চাপের নির্দিষ্ট কোনো দিক নেই।',
      coreConcept: 'সঠিকভাবে লিখলে সম্পর্কটি $\\vec{F} = P\\vec{A}$। এখানে ক্ষেত্রফলের দিক তলের ওপর বাইরের লম্ব বরাবর, আর $P$ একটি স্কেলার গুণক।',
      stepDerivation: 'তরল বা গ্যাসের ভেতরে কোনো বিন্দুতে ছোট একটি তল যেভাবেই ঘোরানো হোক, একক ক্ষেত্রফলের লম্ব বল একই থাকে। চাপের আলাদা কোনো দিক নেই, তাই এটি স্কেলার রাশি।',
      distractorAnalysis: {
        opt_5_1_4b: 'বল ভেক্টর হলেও ক্ষেত্রফলকেও ভেক্টর ধরা হয় ($\\vec{F} = P\\vec{A}$); তাই $P$ নিজে স্কেলার।',
        opt_5_1_4c: 'তরল ও গ্যাসে চাপ সব দিকেই সমানভাবে কাজ করে, শুধু নিচের দিকে নয়।',
        opt_5_1_4d: 'চাপ বল ও ক্ষেত্রফল থেকে পাওয়া যায়, তাই এটি লব্ধ রাশি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 129,
      },
      proTipShortcut: 'বল ভেক্টর, ক্ষেত্রফলও ভেক্টর; চাপ স্কেলার।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_mcq_5',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'MCQ',
    stem: 'প্রযুক্ত বল $F$ অপরিবর্তিত রেখে পৃষ্ঠের ক্ষেত্রফল অর্ধেক ($A/2$) করা হলে চাপের কী পরিবর্তন হবে?',
    options: [
      { id: 'opt_5_1_5a', text: 'চাপ দ্বিগুণ ($2P$) হবে', isCorrect: true },
      { id: 'opt_5_1_5b', text: 'চাপ অর্ধেক ($P/2$) হবে', isCorrect: false },
      { id: 'opt_5_1_5c', text: 'চাপ চারগুণ ($4P$) হবে', isCorrect: false },
      { id: 'opt_5_1_5d', text: 'চাপ অপরিবর্তিত থাকবে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: চাপ দ্বিগুণ ($2P$) হবে।',
      coreConcept: 'স্থির বলে চাপ ক্ষেত্রফলের ব্যস্তানুপাতিক ($P \\propto \\frac{1}{A}$)। ক্ষেত্রফল কমলে চাপ বাড়ে।',
      stepDerivation: `প্রাথমিক চাপ $P_1 = \\frac{F}{A}$।
নতুন ক্ষেত্রফল $A_2 = \\frac{A}{2}$ হলে:
$$P_2 = \\frac{F}{A_2} = \\frac{F}{A/2} = 2\\left(\\frac{F}{A}\\right) = 2P_1$$`,
      distractorAnalysis: {
        opt_5_1_5b: 'ক্ষেত্রফল দ্বিগুণ করলে চাপ অর্ধেক হতো।',
        opt_5_1_5c: 'ক্ষেত্রফল এক-চতুর্থাংশ করলে বা ব্যাসার্ধ অর্ধেক করলে বৃত্তাকার ক্ষেত্রফলের ক্ষেত্রে চাপ চারগুণ হয়।',
        opt_5_1_5d: 'ক্ষেত্রফল পরিবর্তনে চাপ স্থির থাকে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 129,
      },
      proTipShortcut: '$P \\propto \\frac{1}{A}$ $\\implies$ ক্ষেত্রফল $\\frac{1}{n}$ গুণ হলে চাপ $n$ গুণ হয়।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_mcq_6',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'MCQ',
    stem: 'ভোঁতা ছুরির তুলনায় ধারালো ছুরি দিয়ে ফল বা সবজি সহজে কাটা যায় কেন?',
    options: [
      { id: 'opt_5_1_6a', text: 'ধারালো প্রান্তের ক্ষেত্রফল কম, তাই একই বলে চাপ বেশি হয়', isCorrect: true },
      { id: 'opt_5_1_6b', text: 'ধারালো ছুরির ভর বেশি, তাই তার ওপর অভিকর্ষ বল বেশি হয়', isCorrect: false },
      { id: 'opt_5_1_6c', text: 'ধারালো প্রান্তে ঘর্ষণ থাকে না, তাই ছুরি পিছলে ঢুকে যায়', isCorrect: false },
      { id: 'opt_5_1_6d', text: 'ধারালো প্রান্তের ক্ষেত্রফল বেশি, তাই বল ছড়িয়ে পড়ে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ধারালো প্রান্তের ক্ষেত্রফল কম, তাই একই বলে চাপ বেশি হয়।',
      coreConcept: 'কাটা যাবে কি না তা প্রযুক্ত বলের চেয়ে চাপের ($P = F/A$) ওপর বেশি নির্ভর করে। ধারালো প্রান্তে $A$ খুব ছোট, তাই $P$ অনেক বড় হয়।',
      stepDerivation: 'ধরা যাক, একই বল $F = 20\\text{ N}$। ধারালো প্রান্তের ক্ষেত্রফল $10^{-6}\\text{ m}^2$ হলে $P = 2 \\times 10^7\\text{ Pa}$; ভোঁতা প্রান্তের $10^{-5}\\text{ m}^2$ হলে $P = 2 \\times 10^6\\text{ Pa}$। ধারালো ছুরির চাপ এখানে ১০ গুণ।',
      distractorAnalysis: {
        opt_5_1_6b: 'ছুরির ভরের সাথে কাটার সহজতার সম্পর্ক নেই; ধার দিতে গিয়ে বরং ভর সামান্য কমে।',
        opt_5_1_6c: 'ঘর্ষণ শূন্য হয় না; মূল কারণ উচ্চ চাপ।',
        opt_5_1_6d: 'ক্ষেত্রফল বেশি হলে চাপ কমে যায়, ফলে কাটা আরও কঠিন হতো।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 130,
      },
      proTipShortcut: 'পেরেক, আলপিন, ছুরির ধার: ক্ষেত্রফল কম, চাপ বেশি।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_mcq_7',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'MCQ',
    stem: 'একটি $4000\\text{ kg}$ ভরের হাতির চারটি পায়ের মোট ক্ষেত্রফল $0.4\\text{ m}^2$ এবং $50\\text{ kg}$ ভরের একজন ব্যক্তির স্টিলেটো হিলের তলার ক্ষেত্রফল $1\\text{ cm}^2$ ($10^{-4}\\text{ m}^2$)। এক হিলে ভর দিয়ে দাঁড়ালে হাতি ও ব্যক্তির চাপের অনুপাত কত?',
    options: [
      { id: 'opt_5_1_7a', text: 'ব্যক্তির হিলের চাপ হাতির পায়ের চাপের চেয়ে ৫০ গুণ বেশি ($1 : 50$)', isCorrect: true },
      { id: 'opt_5_1_7b', text: 'হাতির পায়ের চাপ ব্যক্তির হিলের চাপের চেয়ে ৫০ গুণ বেশি ($50 : 1$)', isCorrect: false },
      { id: 'opt_5_1_7c', text: 'উভয়ের চাপ সমান ($1 : 1$)', isCorrect: false },
      { id: 'opt_5_1_7d', text: 'ব্যক্তির হিলের চাপ হাতির পায়ের চাপের চেয়ে ৫ গুণ বেশি ($1 : 5$)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ব্যক্তির হিলের চাপ হাতির পায়ের চাপের চেয়ে ৫০ গুণ বেশি ($1 : 50$)।',
      coreConcept: 'ওজন কম হলেও সংস্পর্শ ক্ষেত্রফল অতি ক্ষুদ্র হলে চাপ বহুগুণ বেড়ে যায়।',
      stepDerivation: `হাতির চাপ:
$$P_{\\text{elephant}} = \\frac{4000 \\times 9.8}{0.4} = 10000 \\times 9.8\\text{ Pa}$$
ব্যক্তির হিলের চাপ ($A = 10^{-4}\\text{ m}^2$):
$$P_{\\text{person}} = \\frac{50 \\times 9.8}{10^{-4}} = 500000 \\times 9.8\\text{ Pa}$$
অনুপাত:
$$\\frac{P_{\\text{elephant}}}{P_{\\text{person}}} = \\frac{10000}{500000} = \\frac{1}{50}$$`,
      distractorAnalysis: {
        opt_5_1_7b: 'অনুপাত উল্টে দেওয়া হয়েছে।',
        opt_5_1_7c: 'ক্ষেত্রফল ভিন্ন হওয়ায় চাপ সমান নয়।',
        opt_5_1_7d: '$1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$ রূপান্তরের বদলে $10^{-3}\\text{ m}^2$ ধরলে ভুল ফল আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 130,
      },
      proTipShortcut: '$1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$; ক্ষেত্রফল $4000$ গুণ কম কিন্তু ওজন মাত্র $80$ গুণ কম, তাই চাপ $\\frac{4000}{80} = 50$ গুণ বেশি!',
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_mcq_8',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'MCQ',
    stem: 'নরম কাদায় যেন দেবে না যায়, সেজন্য ট্রাক্টরের পেছনের চাকা চওড়া করা হয়। এতে কী সুবিধা হয়?',
    options: [
      { id: 'opt_5_1_8a', text: 'মাটির সাথে স্পর্শের ক্ষেত্রফল বেড়ে চাপ কমে', isCorrect: true },
      { id: 'opt_5_1_8b', text: 'ট্রাক্টরের মোট ওজন কমে গিয়ে চাপ কমে', isCorrect: false },
      { id: 'opt_5_1_8c', text: 'চাকার ঘোরার বেগ বেড়ে কাদা সরে যায়', isCorrect: false },
      { id: 'opt_5_1_8d', text: 'চাকার নিচের মাটির ঘনত্ব অনেক কমে যায়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: মাটির সাথে স্পর্শের ক্ষেত্রফল বেড়ে চাপ কমে।',
      coreConcept: 'ওজন $W = mg$ নির্দিষ্ট থাকলে ক্ষেত্রফল $A$ বাড়ালে মাটিতে প্রযুক্ত চাপ $P = \\frac{W}{A}$ হ্রাস পায়, ফলে নরম মাটি ভেঙে চাকা দেবে যায় না।',
      distractorAnalysis: {
        opt_5_1_8b: 'চাকা চওড়া করলে ওজন কমে না, বরং সামান্য বাড়ে।',
        opt_5_1_8c: 'চাকার প্রস্থ ঘোরার বেগ ঠিক করে না; সেটি ইঞ্জিনের কাজ।',
        opt_5_1_8d: 'চাকার প্রস্থ মাটির ঘনত্ব কমায় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 129,
      },
      proTipShortcut: 'ভার একই রেখে ক্ষেত্রফল দ্বিগুণ করলে চাপ অর্ধেক।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_mcq_9',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'MCQ',
    stem: 'একটি ঘনকের প্রতিটি বাহুর দৈর্ঘ্য $20\\text{ cm}$ এবং ভর $16\\text{ kg}$। ঘনকটি সমতল টেবিলের ওপর রাখা হলে টেবিলের ওপর প্রযুক্ত চাপ কত প্যাসকেল হবে? ($g = 9.8\\text{ m/s}^2$)',
    options: [
      { id: 'opt_5_1_9a', text: '$3920\\text{ Pa}$', isCorrect: true },
      { id: 'opt_5_1_9b', text: '$784\\text{ Pa}$', isCorrect: false },
      { id: 'opt_5_1_9c', text: '$1960\\text{ Pa}$', isCorrect: false },
      { id: 'opt_5_1_9d', text: '$392\\text{ Pa}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $3920\\text{ Pa}$।',
      coreConcept: 'ঘনকের একটি তলের ক্ষেত্রফল $A = a^2$ এবং লম্ব বল $F = mg$। সুতরাং $P = \\frac{mg}{a^2}$।',
      stepDerivation: `বাহু $a = 20\\text{ cm} = 0.2\\text{ m}$।
সংস্পর্শ ক্ষেত্রফল $A = (0.2)^2 = 0.04\\text{ m}^2$।
বল $F = mg = 16 \\times 9.8 = 156.8\\text{ N}$।
চাপ:
$$P = \\frac{F}{A} = \\frac{156.8}{0.04} = 3920\\text{ Pa}$$`,
      distractorAnalysis: {
        opt_5_1_9b: 'ক্ষেত্রফলের বদলে বাহুর দৈর্ঘ্য $0.2$ দিয়ে ভাগ করলে $784$ আসে।',
        opt_5_1_9c: 'ক্ষেত্রফল $0.04\\text{ m}^2$-এর বদলে দুটি তলের $0.08\\text{ m}^2$ ধরলে $1960$ আসে।',
        opt_5_1_9d: 'ক্ষেত্রফল $0.4\\text{ m}^2$ ধরলে $392$ আসে; $(0.2)^2 = 0.04$, $0.4$ নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 130,
      },
      proTipShortcut: '$A = (0.2)^2 = 0.04\\text{ m}^2$, তাই $P = \\frac{156.8}{0.04} = 156.8 \\times 25 = 3920\\text{ Pa}$।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_cq_1',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: $60\\text{ kg}$ ভরের একজন শিক্ষার্থী জুতা পরে প্রথমে দুই পায়ে একটি নরম গদির ওপর দাঁড়াল। তার প্রতিটি জুতার তলার ক্ষেত্রফল $150\\text{ cm}^2$। এরপর সে এক পায়ে দাঁড়িয়ে দেখল গদিটি আগের চেয়ে বেশি দেবে গেছে। ($g = 9.8\\text{ m/s}^2$)',
    options: null,
    explanation: {
      directAnswer: 'গ. দুই পায়ে চাপ $19600\\text{ Pa}$। ঘ. এক পায়ে ক্ষেত্রফল অর্ধেক হওয়ায় চাপ দ্বিগুণ হয়ে $39200\\text{ Pa}$ হয়, তাই গদি বেশি দেবে যায়।',
      coreConcept: 'প্রযুক্ত ওজন স্থির থাকলে সংস্পর্শ ক্ষেত্রফল অর্ধেক হলে প্রযুক্ত চাপ দ্বিগুণ হয় ($P = \\frac{F}{A}$)।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 130,
      },
      proTipShortcut: '$1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$ রূপান্তর মনে রাখবে; এক পা = অর্ধেক ক্ষেত্রফল = দ্বিগুণ চাপ।',
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'একক ক্ষেত্রফল ও লম্বভাবে প্রযুক্ত বল, দুটি কথাই থাকলে ১।' },
      kha: { mark: 2, criteria: 'ধারালো প্রান্তের ক্ষেত্রফল কম বললে ১; $P = F/A$ অনুযায়ী চাপ বেশি হওয়ার যুক্তি দিলে আরও ১।' },
      ga: { mark: 3, criteria: 'ওজন $588\\text{ N}$ বের করলে ১; ক্ষেত্রফল $0.03\\text{ m}^2$-এ রূপান্তরে ১; এককসহ $19600\\text{ Pa}$-এ ১।' },
      gha: { mark: 4, criteria: 'বল অপরিবর্তিত থাকার কথায় ১; এক পায়ের চাপ $39200\\text{ Pa}$ নির্ণয়ে ১; দুই চাপের তুলনায় ১; কারণসহ সিদ্ধান্তে ১।' },
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_cq_2',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: একটি আয়তাকার সুষম কাঠের ব্লকের দৈর্ঘ্য $40\\text{ cm}$, প্রস্থ $20\\text{ cm}$ এবং উচ্চতা $10\\text{ cm}$। ব্লকটির ভর $4\\text{ kg}$। ব্লকটিকে টেবিলের ওপর তার যেকোনো তলের ওপর ভর দিয়ে রাখা যায়। ($g = 9.8\\text{ m/s}^2$)',
    options: null,
    explanation: {
      directAnswer: 'গ. সর্বনিম্ন চাপ $490\\text{ Pa}$। ঘ. সবচেয়ে ছোট তলে সর্বোচ্চ চাপ $1960\\text{ Pa}$; অনুপাত $4 : 1$।',
      coreConcept: 'একই বস্তুর ওজন $F = mg$ ধ্রুবক থাকায় বৃহত্তম তলে রাখলে সর্বনিম্ন চাপ এবং ক্ষুদ্রতম তলে রাখলে সর্বোচ্চ চাপ পাওয়া যায়।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 129,
      },
      proTipShortcut: '$P_{\\max}/P_{\\min} = A_{\\max}/A_{\\min} = (l \\times b)/(b \\times h) = l/h = 40/10 = 4:1$।',
    },
    cqRubric: {
      ka: { mark: 1, criteria: '$1\\text{ m}^2$ ক্ষেত্রফল ও লম্বভাবে $1\\text{ N}$ বলের উল্লেখে ১।' },
      kha: { mark: 2, criteria: 'চাপের নির্দিষ্ট দিক নেই বললে ১; $\\vec{F} = P\\vec{A}$ বা সব দিকে সমান চাপের যুক্তিতে ১।' },
      ga: { mark: 3, criteria: 'ওজন $39.2\\text{ N}$-এ ১; সবচেয়ে বড় তল বেছে $0.08\\text{ m}^2$ লিখলে ১; $490\\text{ Pa}$-এ ১।' },
      gha: { mark: 4, criteria: 'ছোট তলের ক্ষেত্রফল $0.02\\text{ m}^2$-এ ১; $1960\\text{ Pa}$-এ ১; অনুপাত $4:1$-এ ১; ব্যস্তানুপাতের যুক্তিসহ সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_1_cq_3',
    topicId: 'top_ssc_physics_ch5_1',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: $12000\\text{ kg}$ ভরের একটি পণ্যবাহী ট্রাকের মোট $6$টি চাকা আছে। প্রতিটি চাকার সাথে রাস্তার স্পর্শের ক্ষেত্রফল $0.04\\text{ m}^2$। একজন প্রকৌশলী জানালেন, রাস্তার ওপর চাপ $5.5 \\times 10^5\\text{ Pa}$-এর বেশি হলে পিচ ঢালাই নষ্ট হবে। ($g = 9.8\\text{ m/s}^2$)',
    options: null,
    explanation: {
      directAnswer: 'গ. ছয় চাকায় চাপ $4.9 \\times 10^5\\text{ Pa}$। ঘ. চার চাকায় চাপ $7.35 \\times 10^5\\text{ Pa}$, যা সীমা $5.5 \\times 10^5\\text{ Pa}$ ছাড়ায়; রাস্তা ক্ষতিগ্রস্ত হবে।',
      coreConcept: 'যানবাহনের মোট চাকার সংখ্যা কমলে মোট সংস্পর্শ ক্ষেত্রফল হ্রাস পায় এবং রাস্তার ওপর প্রযুক্ত চাপ $P = \\frac{mg}{nA}$ আনুপাতিক হারে বেড়ে যায়।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 129,
      },
      proTipShortcut: 'চাকার সংখ্যা $\\frac{2}{3}$ গুণ ($6 \\to 4$) হলে চাপ $\\frac{3}{2} = 1.5$ গুণ হয়।',
    },
    cqRubric: {
      ka: { mark: 1, criteria: '$ML^{-1}T^{-2}$ সঠিকভাবে লিখলে ১।' },
      kha: { mark: 2, criteria: 'শুয়ে পড়লে ক্ষেত্রফল বাড়ে বললে ১; ওজন একই থেকে চাপ কমার যুক্তিতে ১।' },
      ga: { mark: 3, criteria: 'ওজন $117600\\text{ N}$-এ ১; ক্ষেত্রফল $0.24\\text{ m}^2$-এ ১; $4.9 \\times 10^5\\text{ Pa}$-এ ১।' },
      gha: { mark: 4, criteria: 'ক্ষেত্রফল $0.16\\text{ m}^2$-এ ১; চাপ $7.35 \\times 10^5\\text{ Pa}$-এ ১; সীমার সাথে তুলনায় ১; ক্ষতির সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 5.2: ঘনত্ব (Density) [top_ssc_physics_ch5_2]
  {
    id: 'q_ch5_2_mcq_1',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'MCQ',
    stem: 'কোনো বস্তুর একক আয়তনের ভরকে কী বলে এবং এর এসআই (SI) একক কী?',
    options: [
      { id: 'opt_5_2_1a', text: 'ঘনত্ব, SI একক $\\text{kg/m}^3$', isCorrect: true },
      { id: 'opt_5_2_1b', text: 'আপেক্ষিক গুরুত্ব, SI একক $\\text{kg/m}^3$', isCorrect: false },
      { id: 'opt_5_2_1c', text: 'ঘনত্ব, SI একক $\\text{g/cm}^3$', isCorrect: false },
      { id: 'opt_5_2_1d', text: 'আপেক্ষিক ওজন, SI একক $\\text{N/m}^2$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ঘনত্ব, SI একক $\\text{kg/m}^3$।',
      coreConcept: 'একক আয়তনের ভরকে ঘনত্ব ($\\rho = \\frac{m}{V}$) বলে। ভরের SI একক $\\text{kg}$ এবং আয়তনের SI একক $\\text{m}^3$ হওয়ায় ঘনত্বের SI একক $\\text{kg/m}^3$।',
      stepDerivation: '$$\\rho = \\frac{m}{V} \\implies [\\text{unit}] = \\frac{\\text{kg}}{\\text{m}^3} = \\text{kg/m}^3$$',
      distractorAnalysis: {
        opt_5_2_1b: 'আপেক্ষিক গুরুত্ব দুটি ঘনত্বের অনুপাত হওয়ায় এর কোনো একক নেই।',
        opt_5_2_1c: '$\\text{g/cm}^3$ হলো CGS একক, SI একক নয়।',
        opt_5_2_1d: '$\\text{N/m}^2$ হলো চাপের একক।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 131,
      },
      proTipShortcut: 'ঘনত্বের মাত্রা $[ML^{-3}]$ ও SI একক $\\text{kg/m}^3$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_mcq_2',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'MCQ',
    stem: 'কেরোসিনের ঘনত্ব $0.8\\text{ g/cm}^3$। এসআই (SI) এককে এর মান কত?',
    options: [
      { id: 'opt_5_2_2a', text: '$800\\text{ kg/m}^3$', isCorrect: true },
      { id: 'opt_5_2_2b', text: '$80\\text{ kg/m}^3$', isCorrect: false },
      { id: 'opt_5_2_2c', text: '$8000\\text{ kg/m}^3$', isCorrect: false },
      { id: 'opt_5_2_2d', text: '$0.0008\\text{ kg/m}^3$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $800\\text{ kg/m}^3$।',
      coreConcept: '$1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$। তাই $\\text{g/cm}^3$ থেকে $\\text{kg/m}^3$-এ নিতে $1000$ দিয়ে গুণ করতে হয়।',
      stepDerivation: '$$0.8\\text{ g/cm}^3 = 0.8 \\times \\frac{10^{-3}\\text{ kg}}{(10^{-2}\\text{ m})^3} = 0.8 \\times 10^3\\text{ kg/m}^3 = 800\\text{ kg/m}^3$$',
      distractorAnalysis: {
        opt_5_2_2b: '$100$ দিয়ে গুণ করার ভুল ফলাফল।',
        opt_5_2_2c: '$10000$ দিয়ে গুণ করার ভুল ফলাফল।',
        opt_5_2_2d: 'গুণ করার বদলে ভাগ করার ভুল ফলাফল।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 136,
      },
      proTipShortcut: '$\\text{g/cm}^3 \\times 1000 = \\text{kg/m}^3$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_mcq_3',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'MCQ',
    stem: '$1\\text{ kg}$ পানিতে $0.25\\text{ kg}$ লবণ গুলে নেওয়ার পর দ্রবণের আয়তন হলো $1200\\text{ cc}$। লবণ-পানির ঘনত্ব কত?',
    options: [
      { id: 'opt_5_2_3a', text: '$1.04 \\times 10^3\\text{ kg/m}^3$', isCorrect: true },
      { id: 'opt_5_2_3b', text: '$0.83 \\times 10^3\\text{ kg/m}^3$', isCorrect: false },
      { id: 'opt_5_2_3c', text: '$1.25 \\times 10^3\\text{ kg/m}^3$', isCorrect: false },
      { id: 'opt_5_2_3d', text: '$0.96 \\times 10^3\\text{ kg/m}^3$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $1.04 \\times 10^3\\text{ kg/m}^3$।',
      coreConcept: 'দ্রবণের ঘনত্ব = (পানির ভর + লবণের ভর) ÷ দ্রবণের আয়তন।',
      stepDerivation: `$1200\\text{ cc} = 1200 \\times 10^{-6}\\text{ m}^3$।
$$\\rho = \\frac{1 + 0.25}{1200 \\times 10^{-6}} = 1.04 \\times 10^3\\text{ kg/m}^3$$`,
      distractorAnalysis: {
        opt_5_2_3b: 'লবণের ভর বাদ দিয়ে শুধু $1\\text{ kg}$ ধরলে $0.83 \\times 10^3$ আসে।',
        opt_5_2_3c: 'আয়তন $1000\\text{ cc}$ ধরলে $1.25 \\times 10^3$ আসে; দ্রবণের আয়তন $1200\\text{ cc}$।',
        opt_5_2_3d: 'ভরকে আয়তন দিয়ে ভাগ না করে উল্টো ভাগ করলে $0.96$ আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 131,
      },
      proTipShortcut: '$1\\text{ cc} = 1\\text{ cm}^3 = 10^{-6}\\text{ m}^3$',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_mcq_4',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'MCQ',
    stem: 'গ্রীষ্মের রোদে পুকুরের ওপরের পানি উষ্ণ হলেও নিচের পানি শীতল থাকে কেন?',
    options: [
      { id: 'opt_5_2_4a', text: 'উষ্ণ পানির ঘনত্ব কম বলে তা ওপরেই থেকে যায়', isCorrect: true },
      { id: 'opt_5_2_4b', text: 'উষ্ণ পানির ঘনত্ব বেশি বলে তা ওপরে উঠে আসে', isCorrect: false },
      { id: 'opt_5_2_4c', text: 'নিচের পানির চাপ বেশি বলে তা তাপ ছেড়ে দেয়', isCorrect: false },
      { id: 'opt_5_2_4d', text: 'নিচের পানির ভর কম বলে তা উত্তপ্ত হতে পারে না', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: উষ্ণ পানির ঘনত্ব কম বলে তা ওপরেই থেকে যায়।',
      coreConcept: 'তাপ এখানে ওপর থেকে আসে। ওপরের পানি গরম হয়ে প্রসারিত হয়, ঘনত্ব কমে, তাই তা ওপরেই ভেসে থাকে।',
      stepDerivation: 'চুলায় পাত্র গরম করলে উল্টো ঘটে: নিচের পানি গরম ও হালকা হয়ে ওপরে ওঠে, ওপরের শীতল পানি নিচে নামে (পরিচলন), তাই পুরো পানি গরম হয়। পুকুরে তাপ ওপরে পড়ে বলে এই চক্র তৈরি হয় না।',
      distractorAnalysis: {
        opt_5_2_4b: 'গরম করলে পানি প্রসারিত হয়, তাই ঘনত্ব বাড়ে না, কমে।',
        opt_5_2_4c: 'গভীরে চাপ বেশি ঠিকই, কিন্তু এ জন্য পানি শীতল থাকে না।',
        opt_5_2_4d: 'শীতল থাকার কারণ ভর নয়; ওপরের উষ্ণ পানি নিচে নামে না বলেই তাপ পৌঁছায় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 133,
      },
      proTipShortcut: 'নিচে তাপ দিলে পরিচলন চলে, ওপরে তাপ দিলে চলে না।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_mcq_5',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'MCQ',
    stem: 'একটি নিরেট বস্তুর ঘনত্ব $\\rho_b$ এবং তরলের ঘনত্ব $\\rho_l$। কোন শর্তে বস্তুটিকে তরলের ভেতর যেখানে রাখা হবে সেখানেই স্থির থাকবে?',
    options: [
      { id: 'opt_5_2_5a', text: '$\\rho_b = \\rho_l$', isCorrect: true },
      { id: 'opt_5_2_5b', text: '$\\rho_b < \\rho_l$', isCorrect: false },
      { id: 'opt_5_2_5c', text: '$\\rho_b > \\rho_l$', isCorrect: false },
      { id: 'opt_5_2_5d', text: '$\\rho_b = 2\\rho_l$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $\\rho_b = \\rho_l$।',
      coreConcept: 'বস্তু সম্পূর্ণ নিমজ্জিত অবস্থায় তার ওজন $W = V\\rho_b g$ এবং প্লবতা $F_b = V\\rho_l g$ সমান হলে লব্ধি বল শূন্য হয়।',
      stepDerivation: 'সাম্যাবস্থায় $W = F_b \\implies V\\rho_b g = V\\rho_l g \\implies \\rho_b = \\rho_l$। ফলে বস্তুটি তরলের ভেতর সম্পূর্ণ ডুবে ভাসতে থাকে।',
      distractorAnalysis: {
        opt_5_2_5b: '$\\rho_b < \\rho_l$ হলে বস্তুটি আংশিক নিমজ্জিত অবস্থায় ভেসে থাকে।',
        opt_5_2_5c: '$\\rho_b > \\rho_l$ হলে ওজন বেশি হওয়ায় বস্তু তলায় ডুবে যায়।',
        opt_5_2_5d: '$\\rho_b = 2\\rho_l$ হলে বস্তু ডুবে যাবে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 138,
      },
      proTipShortcut: '$\\rho_b < \\rho_l \\to$ আংশিক ভেসে থাকা; $\\rho_b = \\rho_l \\to$ সম্পূর্ণ নিমজ্জিত ভেসে থাকা; $\\rho_b > \\rho_l \\to$ ডুবে যাওয়া।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_mcq_6',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'MCQ',
    stem: 'বরফের ঘনত্ব $920\\text{ kg/m}^3$ এবং বিশুদ্ধ পানির ঘনত্ব $1000\\text{ kg/m}^3$। এক খণ্ড বরফ পানিতে ভাসলে তার মোট আয়তনের কত শতাংশ পানির নিচে নিমজ্জিত থাকবে?',
    options: [
      { id: 'opt_5_2_6a', text: '$92\\%$', isCorrect: true },
      { id: 'opt_5_2_6b', text: '$8\\%$', isCorrect: false },
      { id: 'opt_5_2_6c', text: '$50\\%$', isCorrect: false },
      { id: 'opt_5_2_6d', text: '$9.2\\%$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $92\\%$।',
      coreConcept: 'ভাসমান বস্তুর নিমজ্জিত আয়তনের ভগ্নাংশ বস্তু ও তরলের ঘনত্বের অনুপাতের সমান: $\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_b}{\\rho_l}$।',
      stepDerivation: '$$\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_{\\text{ice}}}{\\rho_{\\text{water}}} = \\frac{920}{1000} = 0.92 = 92\\%$$',
      distractorAnalysis: {
        opt_5_2_6b: '$8\\%$ হলো পানির ওপরে ভেসে থাকা অংশের শতকরা পরিমাণ ($100\\% - 92\\%$)।',
        opt_5_2_6c: 'এটি কেবল তখনই হতো যদি বরফের ঘনত্ব $500\\text{ kg/m}^3$ হতো।',
        opt_5_2_6d: 'দশমিকের হিসাবে $10$ গুণ ত্রুটি।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 139,
      },
      proTipShortcut: 'নিমজ্জিত অংশ $= \\frac{\\rho_b}{\\rho_l} \\times 100\\%$।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_mcq_7',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'MCQ',
    stem: 'ডেড সি-র পানির ঘনত্ব $1.24\\text{ kg/liter}$। সেখানে মানুষ হাত-পা না নেড়েই ভেসে থাকতে পারে কেন?',
    options: [
      { id: 'opt_5_2_7a', text: 'ওই পানির ঘনত্ব মানবদেহের ঘনত্বের চেয়ে বেশি', isCorrect: true },
      { id: 'opt_5_2_7b', text: 'ওই পানির ঘনত্ব মানবদেহের ঘনত্বের চেয়ে কম', isCorrect: false },
      { id: 'opt_5_2_7c', text: 'ওই সমুদ্রের ওপর বায়ুমণ্ডলের চাপ শূন্য থাকে', isCorrect: false },
      { id: 'opt_5_2_7d', text: 'ওই সমুদ্রের পানিতে মানবদেহের ভর কমে যায়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ওই পানির ঘনত্ব মানবদেহের ঘনত্বের চেয়ে বেশি।',
      coreConcept: 'মানবদেহের ঘনত্ব প্রায় $0.995\\text{ g/cc}$, আর ডেড সি-র পানির $1.24\\text{ g/cc}$। দেহের ঘনত্ব কম, তাই দেহ ভাসে।',
      stepDerivation: 'ডুবে থাকা অংশ $= \\frac{0.995}{1.24} \\times 100\\% \\approx 80\\%$। অর্থাৎ দেহের প্রায় পাঁচ ভাগের এক ভাগ পানির ওপরে থাকে।',
      distractorAnalysis: {
        opt_5_2_7b: 'তরলের ঘনত্ব কম হলে মানুষ ভাসত না, ডুবে যেত।',
        opt_5_2_7c: 'বায়ুমণ্ডলের চাপ কোথাও শূন্য নয়; ভাসার কারণও এটি নয়।',
        opt_5_2_7d: 'ভর বদলায় না। প্লবতার জন্য শুধু ওজন কম মনে হয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 132,
      },
      proTipShortcut: 'তরলের ঘনত্ব যত বেশি, বস্তু তত কম ডুবে ভাসে।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_mcq_8',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'MCQ',
    stem: 'নিরেট লোহার পেরেক পানিতে ডুবে যায়, কিন্তু লোহার তৈরি বিশাল জাহাজ পানিতে ভেসে থাকে কেন?',
    options: [
      { id: 'opt_5_2_8a', text: 'ফাঁপা জাহাজ নিজের ওজনের সমান পানি সরাতে পারে', isCorrect: true },
      { id: 'opt_5_2_8b', text: 'জাহাজের লোহার ঘনত্ব পেরেকের লোহার চেয়ে কম হয়', isCorrect: false },
      { id: 'opt_5_2_8c', text: 'জাহাজের ওজন পেরেকের ওজনের চেয়ে অনেক কম হয়', isCorrect: false },
      { id: 'opt_5_2_8d', text: 'জাহাজের ইঞ্জিন সব সময় ওপরের দিকে বল দেয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ফাঁপা জাহাজ নিজের ওজনের সমান পানি সরাতে পারে।',
      coreConcept: 'ভাসার শর্ত: অপসারিত পানির ওজন = বস্তুর ওজন। ফাঁপা বলে জাহাজের বাইরের আয়তন অনেক বড়, তাই আংশিক ডুবেই তা যথেষ্ট পানি সরাতে পারে।',
      stepDerivation: 'নিরেট পেরেক সম্পূর্ণ ডুবলেও মাত্র নিজের আয়তনের সমান পানি সরায়, যার ওজন পেরেকের ওজনের $\\frac{1}{7.8}$ ভাগ। তাই পেরেক ডোবে। জাহাজের মোট ভরকে বাইরের মোট আয়তন দিয়ে ভাগ করলে গড় ঘনত্ব পানির চেয়ে কম হয়।',
      distractorAnalysis: {
        opt_5_2_8b: 'দুটির উপাদান একই লোহা, ঘনত্বও একই ($7.80\\text{ g/cc}$)।',
        opt_5_2_8c: 'জাহাজের ওজন পেরেকের চেয়ে বহুগুণ বেশি।',
        opt_5_2_8d: 'ইঞ্জিন বন্ধ থাকলেও জাহাজ ভেসে থাকে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 138,
      },
      proTipShortcut: 'উপাদানের ঘনত্ব নয়, পুরো বস্তুর গড় ঘনত্ব দেখতে হয়।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_mcq_9',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'MCQ',
    stem: 'লোহার ঘনত্ব $7800\\text{ kg/m}^3$ এবং পারদের ঘনত্ব $13600\\text{ kg/m}^3$। $3.9\\text{ kg}$ ভরের একটি নিরেট লোহার খণ্ডের আয়তন কত এবং পারদে ছাড়লে কী ঘটবে?',
    options: [
      { id: 'opt_5_2_9a', text: 'আয়তন $5 \\times 10^{-4}\\text{ m}^3$ এবং পারদে ভেসে থাকবে', isCorrect: true },
      { id: 'opt_5_2_9b', text: 'আয়তন $5 \\times 10^{-4}\\text{ m}^3$ এবং পারদে ডুবে যাবে', isCorrect: false },
      { id: 'opt_5_2_9c', text: 'আয়তন $2 \\times 10^{-3}\\text{ m}^3$ এবং পারদে ভেসে থাকবে', isCorrect: false },
      { id: 'opt_5_2_9d', text: 'আয়তন $5 \\times 10^{-3}\\text{ m}^3$ এবং পারদে ডুবে যাবে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: আয়তন $5 \\times 10^{-4}\\text{ m}^3$ এবং পারদে ভেসে থাকবে।',
      coreConcept: 'আয়তন $V = \\frac{m}{\\rho}$ এবং যেহেতু লোহার ঘনত্ব ($7800$) পারদের ঘনত্বের ($13600$) চেয়ে কম, তাই লোহা পারদে ভাসবে।',
      stepDerivation: `$$V = \\frac{m}{\\rho} = \\frac{3.9\\text{ kg}}{7800\\text{ kg/m}^3} = 0.0005\\text{ m}^3 = 5 \\times 10^{-4}\\text{ m}^3$$
যেহেতু $\\rho_{\\text{iron}} (7800) < \\rho_{\\text{Hg}} (13600)$, তাই খণ্ডটি পারদে ভাসবে।`,
      distractorAnalysis: {
        opt_5_2_9b: 'আয়তন ঠিক আছে, কিন্তু লোহার ঘনত্ব পারদের চেয়ে কম, তাই লোহা পারদে ডোবে না।',
        opt_5_2_9c: 'উল্টো ভাগ ($7800 \\div 3.9 = 2000$) করলে $2$ সংখ্যাটি আসে; সঠিক ভাগ $\\frac{3.9}{7800} = 0.0005$।',
        opt_5_2_9d: 'আয়তন ১০ গুণ বেশি ধরা হয়েছে, ভাসার শর্তও ভুল।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 138,
      },
      proTipShortcut: '$3.9 / 7800 = 1 / 2000 = 5 \\times 10^{-4}\\text{ m}^3$; লোহা পানিতে ডুবলেও পারদে ভাসে!',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_cq_1',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: $0.2\\text{ m} \\times 0.1\\text{ m} \\times 0.05\\text{ m}$ মাপের একটি নিরেট ধাতব খণ্ডের ভর $7.8\\text{ kg}$। খণ্ডটিকে প্রথমে বিশুদ্ধ পানিতে (ঘনত্ব $1000\\text{ kg/m}^3$) এবং পরে পারদে (ঘনত্ব $13600\\text{ kg/m}^3$) ছেড়ে দেওয়া হলো।',
    options: null,
    explanation: {
      directAnswer: 'গ. ঘনত্ব $7800\\text{ kg/m}^3$। ঘ. পানিতে ডুবে যাবে; পারদে প্রায় $57.35\\%$ ডুবে ভাসবে।',
      coreConcept: 'বস্তুর ঘনত্ব তরলের ঘনত্বের চেয়ে বেশি হলে ডুবে যায় এবং কম হলে $\\frac{\\rho_b}{\\rho_l}$ অংশ নিমজ্জিত হয়ে ভাসে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 139,
      },
      proTipShortcut: 'নিমজ্জিত অংশ $= \\frac{7800}{13600} \\approx 57.35\\%$।',
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'একক আয়তন ও ভরের উল্লেখে ১।' },
      kha: { mark: 2, criteria: 'সমুদ্রের পানির ঘনত্ব বেশি বললে ১; তাই প্লবতা বেশি হওয়ার যুক্তিতে ১।' },
      ga: { mark: 3, criteria: 'আয়তন $10^{-3}\\text{ m}^3$-এ ১; সূত্রে মান বসালে ১; $7800\\text{ kg/m}^3$-এ ১।' },
      gha: { mark: 4, criteria: 'পানিতে ডোবার যুক্তিতে ১; পারদে ভাসার যুক্তিতে ১; ডুবন্ত অংশ $57.35\\%$-এ ১; সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_cq_2',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: $100\\text{ cm}^3$ আয়তনের একটি বরফখণ্ড (ঘনত্ব $0.92\\text{ g/cm}^3$) একটি গ্লাসের বিশুদ্ধ পানিতে (ঘনত্ব $1.00\\text{ g/cm}^3$) ভাসছে। একই রকম আরেকটি গ্লাসে $1.15\\text{ g/cm}^3$ ঘনত্বের লবণ-পানি রাখা আছে।',
    options: null,
    explanation: {
      directAnswer: 'গ. $8\\text{ cm}^3$ বরফ পানির ওপরে থাকবে। ঘ. প্রথম গ্লাসে পানির উচ্চতা একই থাকবে; লবণ-পানিতে বরফের $80\\%$ ডুববে।',
      coreConcept: 'ভাসমান বরফ নিজের ভরের সমান পানি সরায়, আর গলে ঠিক সেই ভরের পানিই তৈরি করে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 140,
      },
      proTipShortcut: 'মিঠাপানিতে ভাসমান বরফ গললে পানির তল বাড়ে না, কারণ $V_{\\text{melted}} = V_{\\text{sub}}$!',
    },
    cqRubric: {
      ka: { mark: 1, criteria: '$ML^{-3}$ সঠিকভাবে লিখলে ১।' },
      kha: { mark: 2, criteria: 'ঘনত্বের তুলনায় ভালো ডিম ডোবার কথায় ১; পচলে ঘনত্ব কমার কারণে ১।' },
      ga: { mark: 3, criteria: 'বরফের ভর $92\\text{ g}$-এ ১; ডুবন্ত আয়তন $92\\text{ cm}^3$-এ ১; ভাসমান $8\\text{ cm}^3$-এ ১।' },
      gha: { mark: 4, criteria: 'গলা পানির আয়তন $92\\text{ cm}^3$ দেখালে ১; উচ্চতা একই থাকার যুক্তিতে ১; লবণ-পানিতে $80\\%$-এ ১; কারণসহ সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch5_2_cq_3',
    topicId: 'top_ssc_physics_ch5_2',
    type: 'CQ_CREATIVE',
    stem: `উদ্দীপক: ল্যাবরেটরিতে একটি অজানা তরল $X$-এর আয়তন ও ভর মেপে নিচের তথ্য পাওয়া গেল।

| আয়তন (cm³) | 20 | 40 | 60 |
|---|---|---|---|
| ভর (g) | 25.2 | 50.4 | 75.6 |

জানা আছে, কেরোসিন, বিশুদ্ধ পানি ও গ্লিসারিনের ঘনত্ব যথাক্রমে $800$, $1000$ এবং $1260\\text{ kg/m}^3$।`,
    options: null,
    explanation: {
      directAnswer: 'গ. তরল $X$-এর ঘনত্ব $1260\\text{ kg/m}^3$, এটি গ্লিসারিন। ঘ. কেরোসিন ওপরে, গ্লিসারিন নিচে; বরফ দুই তরলের সংযোগতলে ভাসবে।',
      coreConcept: 'ভর-আয়তন অনুপাত $m/V$ একটি ধ্রুবক যা পদার্থের ঘনত্ব নির্দেশ করে এবং এর মাধ্যমে বিশুদ্ধ পদার্থ শনাক্ত করা যায়।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'পঞ্চম অধ্যায়: পদার্থের অবস্থা ও চাপ',
        pageNumber: 131,
      },
      proTipShortcut: '$m$-$V$ লেখচিত্রের ঢালই ঘনত্ব ($\\rho = \\frac{\\Delta m}{\\Delta V}$)।',
    },
    cqRubric: {
      ka: { mark: 1, criteria: '$10^{-6}\\text{ m}^3$ লিখলে ১।' },
      kha: { mark: 2, criteria: 'তাপমাত্রায় আয়তন বদলালেও ভর একই থাকে বললে ১; তাই ঘনত্ব বদলানোর যুক্তিতে ১।' },
      ga: { mark: 3, criteria: '$1.26\\text{ g/cm}^3$ নির্ণয়ে ১; $1260\\text{ kg/m}^3$-এ রূপান্তরে ১; গ্লিসারিন শনাক্ত করলে ১।' },
      gha: { mark: 4, criteria: 'দুই তরলের ঘনত্ব তুলনায় ১; কেরোসিন ওপরে থাকার যুক্তিতে ১; বরফ কেরোসিনে ডোবা ও গ্লিসারিনে ভাসার যুক্তিতে ১; চূড়ান্ত অবস্থানের সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];

export const chapter5Questions: QuestionData[] = [
  ...batch1Questions,
  ...chapter5Batch2Questions,
  ...chapter5Batch3Questions,
];
