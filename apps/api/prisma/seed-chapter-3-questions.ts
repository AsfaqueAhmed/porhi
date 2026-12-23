import { ContentStatus } from '@prisma/client';
import { chapter3Batch2Questions } from './seed-chapter-3-questions-batch2';
import { chapter3Batch3Questions } from './seed-chapter-3-questions-batch3';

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
    id: 'q_ch3_1_mcq_1',
    topicId: 'top_ssc_physics_ch3_1',
    type: 'MCQ',
    stem: 'পদার্থের নিজস্ব স্থিতি বা গতির অবস্থা অপরিবর্তিত রাখার প্রবণতাকে জড়তা বলে। বস্তুর জড়তার প্রত্যক্ষ পরিমাপক কোনটি?',
    options: [
      { id: 'opt_3_1_1a', text: 'বস্তুর ভর ($m$)', isCorrect: true },
      { id: 'opt_3_1_1b', text: 'বস্তুর ওজন ($W$)', isCorrect: false },
      { id: 'opt_3_1_1c', text: 'বস্তুর বেগ ($v$)', isCorrect: false },
      { id: 'opt_3_1_1d', text: 'বস্তুর ক্ষেত্রফল ($A$)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বস্তুর ভর ($m$)।',
      coreConcept: 'ভর হলো বস্তুর জড়তার সরাসরি পরিমাপ। যে বস্তুর ভর যত বেশি, তার বর্তমান অবস্থার পরিবর্তন ঘটাতে তত বেশি বলের প্রয়োজন হয়, অর্থাৎ তার জড়তা তত বেশি।',
      stepDerivation: 'একই বল একটি হালকা ও একটি ভারী বস্তুর ওপর প্রয়োগ করলে ভারীটি কম বিচ্যুত হয়। অর্থাৎ ভর বাড়লে অবস্থা পরিবর্তনে বাধা, মানে জড়তাও বাড়ে। একই গতির সাইকেলের চেয়ে মালবোঝাই ট্রাক থামানো তাই অনেক কঠিন।',
      distractorAnalysis: {
        opt_3_1_1b: 'ওজন হলো পৃথিবীর আকর্ষণ বল ($W = mg$), যা অভিকর্ষজ ত্বরণের ওপর নির্ভর করে স্থানভেদে বদলায়, কিন্তু জড়তা ভরের ওপর নির্ভরশীল ও অপরিবর্তনীয়।',
        opt_3_1_1c: 'বেগ গতির পরিমাপ, কিন্তু স্থির বস্তুরও জড়তা থাকে।',
        opt_3_1_1d: 'ক্ষেত্রফলের সাথে জড়তার কোনো প্রত্যক্ষ সম্পর্ক নেই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 65,
      },
      proTipShortcut: 'ভর বাড়ে, জড়তাও বাড়ে। ওজন স্থানভেদে বদলায়, ভর বদলায় না।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_1_mcq_2',
    topicId: 'top_ssc_physics_ch3_1',
    type: 'MCQ',
    stem: 'থেমে থাকা বাস হঠাৎ সামনের দিকে চলতে শুরু করলে দাঁড়িয়ে থাকা যাত্রীরা পেছনের দিকে হেলে পড়েন কেন?',
    options: [
      { id: 'opt_3_1_2a', text: 'যাত্রীদের শরীরের উপরিভাগের স্থিতি জড়তার কারণে', isCorrect: true },
      { id: 'opt_3_1_2b', text: 'যাত্রীদের শরীরের গতি জড়তার কারণে', isCorrect: false },
      { id: 'opt_3_1_2c', text: 'বাসের ছাদ থেকে বায়ুর নিম্নমুখী চাপের কারণে', isCorrect: false },
      { id: 'opt_3_1_2d', text: 'বাসের ইঞ্জিনের ত্বরণ ঋণাত্মক হওয়ার কারণে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: যাত্রীদের শরীরের উপরিভাগের স্থিতি জড়তার কারণে।',
      coreConcept: 'বাস হঠাৎ চললে যাত্রীর মেঝের সংস্পর্শে থাকা পা ও নিম্নাংশ বাসের সাথে গতিশীল হয়, কিন্তু দেহের উপরিভাগ স্থিতি জড়তার জন্য আগের স্থির অবস্থানেই থাকতে চায়।',
      stepDerivation: 'পা বাসের মেঝের সঙ্গে লেগে থাকায় সামনে সরে যায়, কিন্তু দেহের উপরিভাগ আগের স্থির অবস্থাতেই থাকতে চায়। তাই যাত্রীরা পেছনের দিকে হেলে পড়েন।',
      distractorAnalysis: {
        opt_3_1_2b: 'গতি জড়তা কাজ করে যখন চলন্ত বাস হঠাৎ ব্রেক কষে।',
        opt_3_1_2c: 'ভেতরের বায়ুচাপ সুষম থাকে, এর কারণে হেলে পড়ে না।',
        opt_3_1_2d: 'বাসের ত্বরণ ছিল ধনাত্মক, ঋণাত্মক নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 65,
      },
      proTipShortcut: 'থেমে থাকা গাড়ি চললে $\\implies$ স্থিতি জড়তায় পেছনে হেলে পড়া। চলন্ত গাড়ি থামলে $\\implies$ গতি জড়তায় সামনে ঝোঁকা।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_1_mcq_3',
    topicId: 'top_ssc_physics_ch3_1',
    type: 'MCQ',
    stem: 'চলন্ত বাস থেকে নামার সময় একজন যাত্রীকে বাসের গতির দিকে কিছুক্ষণ দৌড়াতে হয় কেন?',
    options: [
      { id: 'opt_3_1_3a', text: 'গতি জড়তার কারণে সামনে আছাড় খাওয়া এড়াতে', isCorrect: true },
      { id: 'opt_3_1_3b', text: 'বাতাসের ঘর্ষণ প্রতিরোধ করতে', isCorrect: false },
      { id: 'opt_3_1_3c', text: 'অভিকর্ষজ ত্বরণের মান কমাতে', isCorrect: false },
      { id: 'opt_3_1_3d', text: 'শরীরের স্থিতি জড়তা বজায় রাখতে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: গতি জড়তার কারণে সামনে আছাড় খাওয়া এড়াতে।',
      coreConcept: 'বাসের আরোহীর পুরো শরীর বাসের বেগে গতিশীল থাকে। মাটিতে পা ফেলা মাত্র পা স্থির হয়ে গেলেও দেহের উপরিভাগ গতি জড়তার কারণে তীব্র বেগে সামনের দিকে এগিয়ে যেতে চায়।',
      stepDerivation: 'নামামাত্র দাঁড়িয়ে পড়লে পা থেমে যায়, কিন্তু শরীরের উপরের অংশ বাসের বেগেই সামনে এগোতে থাকে; ফলে যাত্রী হুমড়ি খেয়ে পড়েন। কিছু দূর দৌড়ালে পা ও শরীর একসঙ্গে ধীরে ধীরে থামতে পারে।',
      distractorAnalysis: {
        opt_3_1_3b: 'বাতাসের ঘর্ষণ এখানে খুবই কম; আসল কারণ শরীরের গতি জড়তা।',
        opt_3_1_3c: 'দৌড়ালে অভিকর্ষজ ত্বরণের মান বদলায় না।',
        opt_3_1_3d: 'যাত্রীর শরীর গতিশীল ছিল, স্থির ছিল না; তাই এখানে গতি জড়তাই কাজ করে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 65,
      },
      proTipShortcut: 'চলন্ত গাড়ি থেকে নামা বিপজ্জনক; গাড়ি পুরো থামার পরেই নামা উচিত।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_1_mcq_4',
    topicId: 'top_ssc_physics_ch3_1',
    type: 'MCQ',
    stem: 'নিউটনের প্রথম গতিসূত্র থেকে পদার্থবিজ্ঞানের কোন দুটি মৌলিক ধারণা পাওয়া যায়?',
    options: [
      { id: 'opt_3_1_4a', text: 'জড়তার ধারণা ও বলের গুণগত সংজ্ঞা', isCorrect: true },
      { id: 'opt_3_1_4b', text: 'বলের পরিমাণগত পরিমাপ ও ত্বরণ', isCorrect: false },
      { id: 'opt_3_1_4c', text: 'ক্রিয়া-প্রতিক্রিয়া ও ভরবেগের নিত্যতা', isCorrect: false },
      { id: 'opt_3_1_4d', text: 'মহাকর্ষ বল ও কাজ-শক্তি সম্পর্ক', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: জড়তার ধারণা এবং বলের গুণগত সংজ্ঞা।',
      coreConcept: 'নিউটনের ১ম সূত্র অনুযায়ী বাহ্যিক বল না দিলে বস্তু নিজ অবস্থায় থাকে (জড়তা), এবং যা প্রয়োগ করে বস্তুর অবস্থার পরিবর্তন করা যায় তা-ই বল (বলের গুণগত সংজ্ঞা)।',
      stepDerivation: '১ম সূত্র: "বাহ্যিক কোনো বল প্রয়োগ না করলে স্থির বস্তু চিরকাল স্থির থাকবে এবং গতিশীল বস্তু সমদ্রুতিতে সরলরেখায় চলতে থাকবে।" এখান থেকে বলের সংজ্ঞা ও জড়তার ধারণা আসে। বলের মান ($F = ma$) আসে ২য় সূত্র থেকে এবং ক্রিয়া-প্রতিক্রিয়া আসে ৩য় সূত্র থেকে।',
      distractorAnalysis: {
        opt_3_1_4b: 'বলের পরিমাণগত পরিমাপ ($F = ma$) নিউটনের দ্বিতীয় সূত্র থেকে আসে।',
        opt_3_1_4c: 'ক্রিয়া-প্রতিক্রিয়া নিউটনের তৃতীয় সূত্রের বিষয়।',
        opt_3_1_4d: 'মহাকর্ষ নিউটনের সার্বজনীন মহাকর্ষ সূত্রের বিষয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 67,
      },
      proTipShortcut: '১ম সূত্র $\\implies$ জড়তা ও বলের সংজ্ঞা। ২য় সূত্র $\\implies$ বলের পরিমাপ ($F=ma$)। ৩য় সূত্র $\\implies$ ক্রিয়া-প্রতিক্রিয়া।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_1_mcq_5',
    topicId: 'top_ssc_physics_ch3_1',
    type: 'MCQ',
    stem: 'বলের এসআই (SI) একক নিউটন ($\\text{N}$) মৌলিক এককসমূহের সাহায্যে কীভাবে প্রকাশিত হয় এবং এর মাত্রা সমীকরণ কোনটি?',
    options: [
      { id: 'opt_3_1_5a', text: '$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$ এবং $[MLT^{-2}]$', isCorrect: true },
      { id: 'opt_3_1_5b', text: '$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$ এবং $[ML^2T^{-2}]$', isCorrect: false },
      { id: 'opt_3_1_5c', text: '$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}$ এবং $[MLT^{-1}]$', isCorrect: false },
      { id: 'opt_3_1_5d', text: '$\\text{g}\\cdot\\text{cm}\\cdot\\text{s}^{-2}$ এবং $[MLT^{-1}]$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$ এবং $[MLT^{-2}]$।',
      coreConcept: 'বল $F = ma$। ভরের একক $\\text{kg}$ ও মাত্রা $[M]$; ত্বরণের একক $\\text{m/s}^2$ ও মাত্রা $[LT^{-2}]$।',
      stepDerivation: `একক: $1\\text{ N} = 1\\text{ kg} \\times 1\\text{ m/s}^2 = 1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$।
মাত্রা: $[F] = [m][a] = [M][LT^{-2}] = [MLT^{-2}]$।`,
      distractorAnalysis: {
        opt_3_1_5b: 'এটি কাজ বা শক্তির একক (জুল) ও মাত্রা সমীকরণ ($[ML^2T^{-2}]$)।',
        opt_3_1_5c: 'এটি ভরবেগের একক ও মাত্রা ($[MLT^{-1}]$)।',
        opt_3_1_5d: 'এটি সিজিএস একক ডাইন, এসআই নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 77,
      },
      proTipShortcut: '$F = ma \\implies \\text{kg} \\times \\text{m/s}^2 = \\text{N}$ এবং মাত্রা $[MLT^{-2}]$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_1_cq_1',
    topicId: 'top_ssc_physics_ch3_1',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: তাহসিন একটি ভারী কম্বল দড়িতে ঝুলিয়ে লাঠি দিয়ে জোরে আঘাত করল। সে দেখল, কম্বল থেকে প্রচুর ধূলিকণা নিচে ঝরে পড়ছে। এরপর সে চলন্ত বাসে দাঁড়িয়ে স্কুলে যাচ্ছিল। বাসটি হঠাৎ ব্রেক কষায় সে সামনের দিকে ঝুঁকে পড়ে সামান্য চোট পেল।',
    options: null,
    explanation: {
      directAnswer: 'গ. কম্বল আঘাতে সরে যায়, কিন্তু ধূলিকণা স্থিতি জড়তার কারণে আগের জায়গায় থাকতে চায়, তাই আলাদা হয়ে ঝরে পড়ে। ঘ. ব্রেকের বল বাস ও তাহসিনের পা থামায়, শরীরের উপরের অংশ গতি জড়তায় আগের বেগেই চলতে থাকে; তাই সে সামনে ঝোঁকে।',
      coreConcept: 'বস্তুর বর্তমান অবস্থা বজায় রাখার প্রবণতাই জড়তা। লাঠির আঘাতে স্থিতি জড়তা এবং বাসের ব্রেক করার ঘটনায় গতি জড়তা সক্রিয় থাকে।',
      stepDerivation: 'পূর্ণ সমাধান মডেল উত্তরে আছে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 64,
      },
      proTipShortcut: 'কম্বল নড়ে, ধুলো স্থির (স্থিতি জড়তা)। বাসের পা থামে, শরীর ছোটে (গতি জড়তা)।',
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'সংজ্ঞায় স্থির ও গতিশীল দুই অবস্থার কথা থাকলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'ভর বাড়লে জড়তা বাড়ে বললে ১; সমান বলে ভারী বস্তু কম বিচ্যুত হওয়ার যুক্তি দিলে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'স্থিতি জড়তা চিহ্নিত করলে ১; কাপড় গতিশীল ও ধূলিকণা স্থির থাকার ব্যাখ্যায় ১; আলাদা হয়ে পৃথিবীর আকর্ষণে পড়ার কথা লিখলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'সূত্র লিখলে ১; পা থেমে যাওয়ার ব্যাখ্যায় ১; উপরের অংশের গতি জড়তার ব্যাখ্যায় ১; যুক্তিসহ সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_2_mcq_1',
    topicId: 'top_ssc_physics_ch3_2',
    type: 'MCQ',
    stem: 'প্রকৃতির চারটি মৌলিক বলের মধ্যে সবচেয়ে শক্তিশালী বল কোনটি?',
    options: [
      { id: 'opt_3_2_1a', text: 'সবল নিউক্লীয় বল (Strong Nuclear Force)', isCorrect: true },
      { id: 'opt_3_2_1b', text: 'তড়িৎ চৌম্বক বল (Electromagnetic Force)', isCorrect: false },
      { id: 'opt_3_2_1c', text: 'দুর্বল নিউক্লীয় বল (Weak Nuclear Force)', isCorrect: false },
      { id: 'opt_3_2_1d', text: 'মহাকর্ষ বল (Gravitational Force)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সবল নিউক্লীয় বল (Strong Nuclear Force)।',
      coreConcept: 'চারটি মৌলিক বলের মধ্যে সবল নিউক্লীয় বল সবচেয়ে শক্তিশালী। এটি তড়িৎ চৌম্বক বলের চেয়েও প্রায় একশ গুণ শক্তিশালী এবং নিউক্লিয়াসের ভেতরে প্রোটন ও নিউট্রনকে আটকে রাখে।',
      stepDerivation: 'মহাকর্ষ বলকে $1$ ধরলে তড়িৎ চৌম্বক বল প্রায় $10^{36}$ গুণ শক্তিশালী। দুর্বল নিউক্লীয় বল তড়িৎ চৌম্বক বলের চেয়ে প্রায় ট্রিলিয়ন ($10^{12}$) গুণ দুর্বল। আর সবল নিউক্লীয় বল তড়িৎ চৌম্বক বলের প্রায় $100$ গুণ। তাই সবল নিউক্লীয় বলই সবচেয়ে শক্তিশালী।',
      distractorAnalysis: {
        opt_3_2_1b: 'তড়িৎ চৌম্বক বল সবল নিউক্লীয় বলের চেয়ে প্রায় ১০০ গুণ দুর্বল।',
        opt_3_2_1c: 'দুর্বল নিউক্লীয় বল তড়িৎ চৌম্বক বলের চেয়েও প্রায় $10^{12}$ গুণ দুর্বল।',
        opt_3_2_1d: 'মহাকর্ষ বল চারটির মধ্যে সবচেয়ে দুর্বল।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 69,
      },
      proTipShortcut: 'ক্রম: সবল নিউক্লীয় > তড়িৎ চৌম্বক > দুর্বল নিউক্লীয় > মহাকর্ষ।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_2_mcq_2',
    topicId: 'top_ssc_physics_ch3_2',
    type: 'MCQ',
    stem: 'মহাবিশ্বের গ্রহ, নক্ষত্র ও ছায়াপথসমূহকে তাদের কক্ষপথে ধরে রাখে কোন মৌলিক বল?',
    options: [
      { id: 'opt_3_2_2a', text: 'মহাকর্ষ বল (Gravitational Force)', isCorrect: true },
      { id: 'opt_3_2_2b', text: 'সবল নিউক্লীয় বল', isCorrect: false },
      { id: 'opt_3_2_2c', text: 'দুর্বল নিউক্লীয় বল', isCorrect: false },
      { id: 'opt_3_2_2d', text: 'চৌম্বক বিকর্ষণ বল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: মহাকর্ষ বল (Gravitational Force)।',
      coreConcept: 'মহাকর্ষ বল সবচেয়ে দুর্বল হলেও এর কোনো বিকর্ষণ নেই (সর্বদা আকর্ষণধর্মী) এবং এর পাল্লা অসীম। তাই মহাজাগতিক বিশাল ভরযুক্ত বস্তুদের মধ্যে এটিই একমাত্র কর্তৃত্বকারী বল।',
      stepDerivation: 'মহাবিশ্বের যেকোনো দুটি বস্তু ভরের কারণে পরস্পরকে আকর্ষণ করে ($F = G \\frac{m_1 m_2}{r^2}$)। সূর্য ও পৃথিবীর মধ্যকার এই মহাকর্ষ বলই পৃথিবীকে নির্দিষ্ট উপবৃত্তাকার কক্ষপথে আবর্তন করায়।',
      distractorAnalysis: {
        opt_3_2_2b: 'সবল নিউক্লীয় বলের পাল্লা নিউক্লিয়াসের ভেতর ($10^{-15}\\text{ m}$) সীমাবদ্ধ, মহাজাগতিক দূরত্বে এর মান শূন্য।',
        opt_3_2_2c: 'দুর্বল নিউক্লীয় বলের পাল্লা $10^{-18}\\text{ m}$, মহাজাগতিক স্কেলে কাজ করে না।',
        opt_3_2_2d: 'মহাজাগতিক বস্তুসমূহ সামগ্রিকভাবে তড়িৎ নিরপেক্ষ হওয়ায় সার্বিক চৌম্বক প্রভাব নগণ্য।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 68,
      },
      proTipShortcut: 'অসীম পাল্লা ও সর্বদা আকর্ষণ = মহাকর্ষ বল (যা গোটা মহাবিশ্বকে বেঁধে রাখে)।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_2_mcq_3',
    topicId: 'top_ssc_physics_ch3_2',
    type: 'MCQ',
    stem: 'তেজস্ক্রিয় নিউক্লিয়াস থেকে বিটা ($\\beta$) কণা ক্ষরণের জন্য প্রধানত কোন মৌলিক বল দায়ী?',
    options: [
      { id: 'opt_3_2_3a', text: 'দুর্বল নিউক্লীয় বল (Weak Nuclear Force)', isCorrect: true },
      { id: 'opt_3_2_3b', text: 'সবল নিউক্লীয় বল', isCorrect: false },
      { id: 'opt_3_2_3c', text: 'তড়িৎ চৌম্বক বল', isCorrect: false },
      { id: 'opt_3_2_3d', text: 'মহাকর্ষ বল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: দুর্বল নিউক্লীয় বল (Weak Nuclear Force)।',
      coreConcept: 'তেজস্ক্রিয় নিউক্লিয়াস থেকে যে বিটা রশ্মি বা ইলেকট্রন বের হয়, তার কারণ দুর্বল নিউক্লীয় বল।',
      stepDerivation: 'বিটা ক্ষয়ে নিউক্লিয়াসের একটি নিউট্রন প্রোটনে বদলে যায় এবং একটি ইলেকট্রন ($\\beta$ কণা) বেরিয়ে আসে। এই রূপান্তর ঘটায় দুর্বল নিউক্লীয় বল, যা মাত্র $10^{-18}\\text{ m}$ দূরত্বের মধ্যে কাজ করে।',
      distractorAnalysis: {
        opt_3_2_3b: 'সবল নিউক্লীয় বল প্রোটন ও নিউট্রনকে নিউক্লিয়াসে আটকে রাখে, বিটা রশ্মি বের করে না।',
        opt_3_2_3c: 'তড়িৎ চৌম্বক বল আধানের মধ্যে আকর্ষণ-বিকর্ষণ ঘটায়; বিটা ক্ষয়ের কারণ এটি নয়।',
        opt_3_2_3d: 'পরমাণুর জগতে মহাকর্ষ বল খুবই নগণ্য।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 68,
      },
      proTipShortcut: 'তেজস্ক্রিয় বিটা ক্ষয় ($\\beta$-decay) $\\implies$ দুর্বল নিউক্লীয় বল।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_2_mcq_4',
    topicId: 'top_ssc_physics_ch3_2',
    type: 'MCQ',
    stem: 'মেঝের ঘর্ষণ, দড়ির টান কিংবা হাত দিয়ে ঠেলা: দৈনন্দিন জীবনের এসব স্পর্শ বল মূলত কোন মৌলিক বলের রূপ?',
    options: [
      { id: 'opt_3_2_4a', text: 'তড়িৎ চৌম্বক বল (Electromagnetic Force)', isCorrect: true },
      { id: 'opt_3_2_4b', text: 'মহাকর্ষ বল', isCorrect: false },
      { id: 'opt_3_2_4c', text: 'সবল নিউক্লীয় বল', isCorrect: false },
      { id: 'opt_3_2_4d', text: 'দুর্বল নিউক্লীয় বল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: তড়িৎ চৌম্বক বল (Electromagnetic Force)।',
      coreConcept: 'পদার্থ পরমাণু দ্বারা গঠিত। দুটি বস্তু যখন পরস্পরের সংস্পর্শে আসে, তখন তাদের বহিঃস্থ ইলেকট্রন মেঘ একে অপরকে বিকর্ষণ করে। এই তড়িৎ বিকর্ষণ থেকেই সকল স্পর্শ বলের উৎপত্তি।',
      stepDerivation: 'ঘর্ষণ বল, স্থিতিস্থাপক টান বল, পেশিশক্তি, তলের লম্ব প্রতিক্রিয়া—সবকিছুই আণবিক স্তরে ইলেকট্রন ও প্রোটনের পারস্পরিক তড়িৎ চৌম্বক বলের সামগ্রিক বহিঃপ্রকাশ।',
      distractorAnalysis: {
        opt_3_2_4b: 'মহাকর্ষ বল স্পর্শ ছাড়া দূর থেকেও কাজ করে এবং আণবিক বন্ধন তৈরিতে কোনো ভূমিকা রাখে না।',
        opt_3_2_4c: 'সবল নিউক্লীয় বল কেবল নিউক্লিয়াসের অভ্যন্তরে কার্যকর থাকে।',
        opt_3_2_4d: 'দুর্বল নিউক্লীয় বল কেবল তেজস্ক্রিয় রূপান্তরে কাজ করে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 67,
      },
      proTipShortcut: 'দৈনন্দিন সকল স্পর্শ বল (ঘর্ষণ, টান, ধাক্কা) = তড়িৎ চৌম্বক বল।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_2_mcq_5',
    topicId: 'top_ssc_physics_ch3_2',
    type: 'MCQ',
    stem: 'সবল নিউক্লীয় বলের কার্যকর পাল্লা (Range) কত দূরত্বের মধ্যে সীমাবদ্ধ থাকে?',
    options: [
      { id: 'opt_3_2_5a', text: 'নিউক্লীয় দূরত্বের মধ্যে ($10^{-15}\\text{ m}$ বা $1\\text{ fm}$)', isCorrect: true },
      { id: 'opt_3_2_5b', text: 'অসীম দূরত্ব পর্যন্ত', isCorrect: false },
      { id: 'opt_3_2_5c', text: '$10^{-10}\\text{ m}$ (পরমাণুর ব্যাসার্ধ)', isCorrect: false },
      { id: 'opt_3_2_5d', text: '$10^{-18}\\text{ m}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: নিউক্লীয় দূরত্বের মধ্যে ($10^{-15}\\text{ m}$)।',
      coreConcept: 'সবল নিউক্লীয় বল প্রচণ্ড শক্তিশালী হওয়া সত্ত্বেও এর পাল্লা অত্যন্ত সীমিত। নিউক্লিয়াসের ব্যাসের চেয়ে সামান্য দূরত্ব বাড়লেই এর মান দ্রুত শূন্য হয়ে যায়।',
      stepDerivation: 'নিউক্লিয়াসের আকার প্রায় $1\\text{ fm} = 10^{-15}\\text{ m}$। এই পাল্লার ভেতরে প্রোটন-প্রোটন স্থিরতড়িৎ বিকর্ষণকে পরাস্ত করে সবল বল এদের একত্রে আঁকড়ে ধরে রাখে।',
      distractorAnalysis: {
        opt_3_2_5b: 'মহাকর্ষ ও তড়িৎ চৌম্বক বলের পাল্লা অসীম, সবল বলের নয়।',
        opt_3_2_5c: '$10^{-10}\\text{ m}$ পরমাণুর ব্যাস; এই দূরত্বে সবল বল সক্রিয় থাকে না।',
        opt_3_2_5d: '$10^{-18}\\text{ m}$ দুর্বল নিউক্লীয় বলের পাল্লা।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 69,
      },
      proTipShortcut: 'সবল নিউক্লীয় পাল্লা $= 10^{-15}\\text{ m}$; দুর্বল নিউক্লীয় পাল্লা $= 10^{-18}\\text{ m}$; মহাকর্ষ ও তড়িৎ চৌম্বক $=$ অসীম।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_2_cq_1',
    topicId: 'top_ssc_physics_ch3_2',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: শিক্ষক বললেন, "প্রকৃতির সব বলের মূলে আছে মাত্র চারটি মৌলিক বল।" তিনি দুটি উদাহরণ দিলেন। প্রথমত, নিউক্লিয়াসের ভেতরে $10^{-15}\\text{ m}$ দূরত্বে থাকা দুটি প্রোটন পরস্পরকে বিকর্ষণ করলেও ছিটকে যায় না। দ্বিতীয়ত, সূর্যের চারদিকে পৃথিবীসহ গ্রহগুলোকে ধরে রাখে আরেকটি মৌলিক বল।',
    options: null,
    explanation: {
      directAnswer: 'গ. সবল নিউক্লীয় বল প্রোটনের তড়িৎ চৌম্বক বিকর্ষণের চেয়ে প্রায় ১০০ গুণ শক্তিশালী, তাই নিউক্লিয়াস টিকে থাকে। ঘ. মহাকর্ষ সবচেয়ে দুর্বল হলেও এর পাল্লা অসীম, এটি শুধু আকর্ষণ করে এবং গ্রহ-নক্ষত্রের ভর বিপুল; তাই মহাজাগতিক দূরত্বে এটিই নিয়ন্ত্রক।',
      coreConcept: 'প্রকৃতির ৪টি মৌলিক বলের আপেক্ষিক ক্ষমতা ও পাল্লার তুলনামূলক বৈশিষ্ট্য।',
      stepDerivation: 'পূর্ণ সমাধান মডেল উত্তরে আছে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 68,
      },
      proTipShortcut: 'সবল বল জিতেছিল নিউক্লিয়াসে (১০০ গুণ শক্তিশালী); মহাকর্ষ জিতল মহাবিশ্বে (অসীম পাল্লা + কখনো প্রশমিত হয় না)।',
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'অন্য বল থেকে উৎপন্ন নয় এবং অন্য বলের মূল, এ ভাব থাকলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'তড়িৎ চৌম্বক বলের তুলনায় দুর্বল বললে ১; মহাকর্ষের সঙ্গে তুলনা বা পাল্লা উল্লেখ করলে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'তড়িৎ চৌম্বক বিকর্ষণ চিহ্নিত করলে ১; সবল নিউক্লীয় বল ও তার পাল্লা লিখলে ১; ১০০ গুণ শক্তির তুলনা থেকে সিদ্ধান্ত দিলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'মহাকর্ষ চিহ্নিত করলে ১; নিউক্লীয় বলের ক্ষুদ্র পাল্লার যুক্তিতে ১; তড়িৎ চৌম্বক বলের কাটাকাটির যুক্তিতে ১; বিপুল ভর ও অসীম পাল্লা থেকে সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_3_mcq_1',
    topicId: 'top_ssc_physics_ch3_3',
    type: 'MCQ',
    stem: 'কোনো বস্তুর ওপর একাধিক বল ক্রিয়াশীল থাকা সত্ত্বেও যদি বস্তুটি স্থির থাকে বা সমবেগে চলতে থাকে, তবে প্রযুক্ত বলসমূহকে কী বলা হয়?',
    options: [
      { id: 'opt_3_3_1a', text: 'সাম্য বল (Balanced Forces)', isCorrect: true },
      { id: 'opt_3_3_1b', text: 'অসাম্য বল (Unbalanced Forces)', isCorrect: false },
      { id: 'opt_3_3_1c', text: 'স্পর্শ বল', isCorrect: false },
      { id: 'opt_3_3_1d', text: 'ঘূর্ণন বল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সাম্য বল (Balanced Forces)।',
      coreConcept: 'যখন কোনো বস্তুর ওপর প্রযুক্ত একাধিক বলের লব্ধি শূন্য হয় ($\\sum \\vec{F} = 0$), তখন তাকে সাম্য বল বলে। এতে বস্তুর ত্বরণ শূন্য থাকে ($a = 0$)।',
      stepDerivation: 'নিউটনের দ্বিতীয় সূত্র মতে $\\sum \\vec{F} = m\\vec{a}$। যদি বলগুলো পরস্পরকে প্রশমিত করে লব্ধি শূন্য বানায়, তবে ত্বরণ $a = 0$ হয়। ফলে বস্তুটি স্থির থাকলে স্থিরই থাকে, অথবা গতিশীল থাকলে সুষম বেগে চলতে থাকে।',
      distractorAnalysis: {
        opt_3_3_1b: 'অসাম্য বলের লব্ধি শূন্য নয়, এটি সর্বদা ত্বরণ বা মন্দন সৃষ্টি করে।',
        opt_3_3_1c: 'স্পর্শ বল সাম্য বা অসাম্য উভয়ই হতে পারে।',
        opt_3_3_1d: 'ঘূর্ণন বল বস্তুকে ঘোরাতে উদ্যত করে, সাম্যাবস্থার সাধারণ সংজ্ঞা নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 69,
      },
      proTipShortcut: 'লব্ধি বল $= 0 \\implies$ ত্বরণ $= 0 \\implies$ সাম্য বল (Balanced Forces)।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_3_mcq_2',
    topicId: 'top_ssc_physics_ch3_3',
    type: 'MCQ',
    stem: 'একটি বস্তুর গতিতে ত্বরণ সৃষ্টি করতে নিচের কোন শর্তটি পূরণ হওয়া অপরিহার্য?',
    options: [
      { id: 'opt_3_3_2a', text: 'বস্তুর ওপর অশূন্য লব্ধি বল থাকতে হবে', isCorrect: true },
      { id: 'opt_3_3_2b', text: 'বস্তুর ওপর কেবল সাম্য বল থাকতে হবে', isCorrect: false },
      { id: 'opt_3_3_2c', text: 'বস্তুর আদিবেগ শূন্য হতে হবে', isCorrect: false },
      { id: 'opt_3_3_2d', text: 'বস্তুর ভর সময়ের সঙ্গে বাড়তে হবে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বস্তুর ওপর অশূন্য লব্ধি বল থাকতে হবে।',
      coreConcept: 'ত্বরণ হলো বেগের পরিবর্তনের হার। নিউটনের দ্বিতীয় সূত্র অনুযায়ী ত্বরণ সৃষ্টি হতে হলে অবশ্যই কার্যকর লব্ধি বল বা অসাম্য বল উপস্থিত থাকতে হবে ($a = \\frac{F_{\\text{net}}}{m}$)।',
      stepDerivation: 'যদি প্রযুক্ত সকল বলের ভেক্টর সমষ্টি শূন্য হয়, তবে ত্বরণ হওয়া অসম্ভব। তাই বেগের মান বা দিক বদলাতে হলে নিট বাহ্যিক অসাম্য বল বাধ্যতামূলক।',
      distractorAnalysis: {
        opt_3_3_2b: 'সাম্য বলে ত্বরণ শূন্য হয় ($a = 0$)।',
        opt_3_3_2c: 'আদিবেগ গতিশীল থাকা অবস্থাতেও বল প্রয়োগে ত্বরণ তৈরি করা যায়।',
        opt_3_3_2d: 'চিরায়ত পদার্থবিজ্ঞানে সাধারণ গতিতে বস্তুর ভর ধ্রুব থাকে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 69,
      },
      proTipShortcut: 'অসাম্য বল (Unbalanced Force) $\\implies$ ত্বরণ ($a \\neq 0$)।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_3_mcq_3',
    topicId: 'top_ssc_physics_ch3_3',
    type: 'MCQ',
    stem: 'রশি টানাটানি খেলায় রশির মাঝের চিহ্নটি স্থির ছিল। দল $A$ ডানদিকে $500\\text{ N}$ এবং দল $B$ বামদিকে $500\\text{ N}$ বল প্রয়োগ করলে চিহ্নটির কী হবে?',
    options: [
      { id: 'opt_3_3_3a', text: 'স্থির থাকবে', isCorrect: true },
      { id: 'opt_3_3_3b', text: 'ডানদিকে সমত্বরণে চলবে', isCorrect: false },
      { id: 'opt_3_3_3c', text: 'বামদিকে সমবেগে চলবে', isCorrect: false },
      { id: 'opt_3_3_3d', text: 'ডানদিকে সমবেগে চলবে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: স্থির থাকবে।',
      coreConcept: 'পরস্পর বিপরীতমুখী সমান মানের দুটি বলের ভেক্টর যোগফল শূন্য ($F_{\\text{net}} = 500 - 500 = 0\\text{ N}$)। এটি সাম্য বলের উদাহরণ।',
      stepDerivation: `ডানদিকের বল $+500\\text{ N}$ এবং বামদিকের বল $-500\\text{ N}$।
লব্ধি বল $F_{\\text{net}} = (+500) + (-500) = 0\\text{ N}$।
যেহেতু লব্ধি বল শূন্য, তাই নিউটনের প্রথম সূত্র অনুযায়ী স্থির মার্কারটি স্থিরই থাকবে।`,
      distractorAnalysis: {
        opt_3_3_3b: 'ডানদিকে ত্বরণের জন্য ডানদিকের বল বেশি হতে হতো।',
        opt_3_3_3c: 'স্থির বস্তু লব্ধি বল ছাড়া চলতে শুরু করে না।',
        opt_3_3_3d: 'লব্ধি বল শূন্য, তাই স্থির চিহ্নটি কোনো দিকেই চলতে শুরু করবে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 69,
      },
      proTipShortcut: 'বিপরীত দিকে সমান বল $\\implies$ লব্ধি $= 0 \\implies$ সাম্যাবস্থা।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_3_mcq_4',
    topicId: 'top_ssc_physics_ch3_3',
    type: 'MCQ',
    stem: 'একটি হালকা সুতা দিয়ে ছাদ থেকে ঝুলন্ত $3\\text{ kg}$ ভরের গোলকের ক্ষেত্রে সুতার টান বল ($T$) কত হবে? ($g = 9.8\\text{ m/s}^2$)',
    options: [
      { id: 'opt_3_3_4a', text: '$29.4\\text{ N}$ ঊর্ধ্বমুখী', isCorrect: true },
      { id: 'opt_3_3_4b', text: '$29.4\\text{ N}$ নিম্নমুখী', isCorrect: false },
      { id: 'opt_3_3_4c', text: '$0\\text{ N}$', isCorrect: false },
      { id: 'opt_3_3_4d', text: '$9.8\\text{ N}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $29.4\\text{ N}$ ঊর্ধ্বমুখী।',
      coreConcept: 'ঝুলন্ত গোলক স্থির থাকায় এর ওপর ঊর্ধ্বমুখী টান বল ($T$) এবং নিম্নমুখী ওজন বল ($W = mg$) সাম্যাবস্থা তৈরি করে ($T = W$)।',
      stepDerivation: `গোলকের ওজন $W = mg = 3 \\times 9.8 = 29.4\\text{ N}$ (খাড়া নিচের দিকে)।
যেহেতু গোলকটি স্থির রয়েছে, তাই উল্লম্ব লব্ধি বল $\\sum F_y = 0 \\implies T - W = 0 \\implies T = W = 29.4\\text{ N}$ (খাড়া উপরের দিকে)।`,
      distractorAnalysis: {
        opt_3_3_4b: 'নিম্নমুখী বল হলো পৃথিবীর আকর্ষণ বল (ওজন), কিন্তু সুতা গোলককে উপরের দিকে টানে।',
        opt_3_3_4c: 'টান শূন্য হলে গোলকটি মুক্তভাবে নিচে পড়ে যেত।',
        opt_3_3_4d: 'ভর ৩ কেজি দিয়ে গুণ না করলে এই ভ্রান্ত মান আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 69,
      },
      proTipShortcut: 'স্থির ঝুলন্ত বস্তুর সুতার টান $T = mg = 3 \\times 9.8 = 29.4\\text{ N}$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_3_cq_1',
    topicId: 'top_ssc_physics_ch3_3',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: একটি মসৃণ অনুভূমিক মেঝেতে $8\\text{ kg}$ ভরের একটি কাঠের ব্লক স্থির আছে। একই সরলরেখা বরাবর ব্লকটির ওপর ডানদিকে $30\\text{ N}$ এবং বামদিকে $14\\text{ N}$ বল একসঙ্গে প্রয়োগ করা হলো। মেঝের ঘর্ষণ নগণ্য।',
    options: null,
    explanation: {
      directAnswer: 'গ. লব্ধি বল $16\\text{ N}$, ডানদিকে। ঘ. বলগুলো অসাম্য, তাই ব্লকটি $2\\text{ m/s}^2$ ত্বরণে ডানদিকে চলবে; বামদিকে আরও $16\\text{ N}$ বল দিলে ত্বরণ শূন্য হবে।',
      coreConcept: 'একরেখীয় বিপরীতমুখী বলের লব্ধি $F_{\\text{net}} = F_1 - F_2$। লব্ধি বল অশূন্য হলে নিউটনের দ্বিতীয় সূত্রানুসারে ত্বরণ $a = \\frac{F_{\\text{net}}}{m}$ সৃষ্টি হয়।',
      stepDerivation: 'পূর্ণ সমাধান মডেল উত্তরে আছে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 69,
      },
      proTipShortcut: 'লব্ধি বল $= 30 - 14 = 16\\text{ N}$ ডানদিকে। ত্বরণ $a = \\frac{16}{8} = 2\\text{ m/s}^2$।',
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'লব্ধি শূন্য হওয়ার শর্ত উল্লেখ করলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'লব্ধি শূন্য লিখলে ১; $a = \\frac{F}{m}$ থেকে ত্বরণ শূন্য দেখালে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'দিক অনুযায়ী চিহ্ন নিলে ১; সঠিক মান ১৬ নিউটন বের করলে ১; দিক উল্লেখ করলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'অসাম্য বল চিহ্নিত করলে ১; ত্বরণ ২ মিটার/সেকেন্ড² বের করলে ১; সাম্যের জন্য ১৬ নিউটন বের করলে ১; সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_4_mcq_1',
    topicId: 'top_ssc_physics_ch3_4',
    type: 'MCQ',
    stem: 'একটি বস্তুর বেগ-সময় লেখচিত্রে দেখা গেল, $0$ থেকে $t_1$ পর্যন্ত বেগ ধ্রুব, $t_1$ থেকে $t_2$ পর্যন্ত বেগ সমহারে বাড়ে এবং $t_2$-এর পর বেগ আবার ধ্রুব। কোন সময়ে বস্তুটির ওপর লব্ধি বল কাজ করেছে?',
    options: [
      { id: 'opt_3_4_1a', text: 'কেবল $t_1$ থেকে $t_2$ পর্যন্ত', isCorrect: true },
      { id: 'opt_3_4_1b', text: 'কেবল $0$ থেকে $t_1$ পর্যন্ত', isCorrect: false },
      { id: 'opt_3_4_1c', text: 'কেবল $t_2$-এর পর', isCorrect: false },
      { id: 'opt_3_4_1d', text: 'পুরো সময় ধরে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: কেবল $t_1$ থেকে $t_2$ পর্যন্ত।',
      coreConcept: 'লব্ধি বল কাজ করলে বেগের পরিবর্তন হয়; বেগ অপরিবর্তিত থাকলে লব্ধি বল শূন্য।',
      stepDerivation: '$0 < t < t_1$ এবং $t > t_2$ সময়ে বেগ ধ্রুব, তাই $a = 0$ এবং $F = ma = 0$। $t_1 < t < t_2$ সময়ে বেগ সমহারে বাড়ে, তাই $a \\neq 0$; অর্থাৎ এ সময়ে লব্ধি বল কাজ করেছে।',
      distractorAnalysis: {
        opt_3_4_1b: 'এ সময়ে বেগ ধ্রুব, তাই ত্বরণ ও লব্ধি বল শূন্য।',
        opt_3_4_1c: '$t_2$-এর পর বেগ আর বদলায় না, তাই লব্ধি বল নেই।',
        opt_3_4_1d: 'বেগ ধ্রুব থাকার সময়গুলোতে লব্ধি বল থাকে না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 66,
      },
      proTipShortcut: 'বেগ-সময় লেখে রেখাটি অনুভূমিক হলে লব্ধি বল শূন্য, ঢালু হলে বল আছে।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_4_mcq_2',
    topicId: 'top_ssc_physics_ch3_4',
    type: 'MCQ',
    stem: 'বোলারের ছোড়া ক্রিকেট বলকে ব্যাটসম্যান ব্যাট দিয়ে আঘাত করে একই দ্রুতিতে অন্য দিকে পাঠালেন। এখানে ব্যাটের বল বলটির কোনটি বদলে দিয়েছে?',
    options: [
      { id: 'opt_3_4_2a', text: 'বেগের দিক', isCorrect: true },
      { id: 'opt_3_4_2b', text: 'বেগের মান', isCorrect: false },
      { id: 'opt_3_4_2c', text: 'বলটির ভর', isCorrect: false },
      { id: 'opt_3_4_2d', text: 'বলটির জড়তা', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: বেগের দিক।',
      coreConcept: 'বেগ ভেক্টর রাশি, তাই মান একই রেখে শুধু দিক বদলালেও বেগের পরিবর্তন হয়। এই পরিবর্তনের জন্যও বল লাগে।',
      stepDerivation: 'ব্যাটের আঘাতে খুব অল্প সময়ের জন্য বলটির ওপর বল কাজ করেছে। দ্রুতি একই থাকলেও দিক বদলেছে, তাই বেগ ও ভরবেগ দুটোই বদলেছে।',
      distractorAnalysis: {
        opt_3_4_2b: 'দ্রুতি একই আছে, তাই বেগের মান বদলায়নি।',
        opt_3_4_2c: 'বল প্রয়োগে বস্তুর ভর বদলায় না।',
        opt_3_4_2d: 'জড়তা ভরের ওপর নির্ভর করে; ভর একই থাকায় জড়তাও একই।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 76,
      },
      proTipShortcut: 'বল প্রয়োগে বেগের মান, দিক বা দুটোই বদলাতে পারে।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_4_mcq_3',
    topicId: 'top_ssc_physics_ch3_4',
    type: 'MCQ',
    stem: '$12\\text{ m/s}$ আদিবেগে চলমান একটি বস্তুর গতির বিপরীত দিকে $3\\text{ m/s}^2$ সমমন্দন সৃষ্টিকারী বল প্রয়োগ করা হলে কত সময় পর বস্তুটি থেমে যাবে?',
    options: [
      { id: 'opt_3_4_3a', text: '$4\\text{ s}$', isCorrect: true },
      { id: 'opt_3_4_3b', text: '$36\\text{ s}$', isCorrect: false },
      { id: 'opt_3_4_3c', text: '$3\\text{ s}$', isCorrect: false },
      { id: 'opt_3_4_3d', text: '$0.25\\text{ s}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $4\\text{ s}$।',
      coreConcept: 'গতির বিপরীতে বল প্রযুক্ত হলে সমমন্দন ঘটে এবং থামার সময় $t = \\frac{u}{a}$।',
      stepDerivation: `আদিবেগ $u = 12\\text{ m/s}$, শেষবেগ $v = 0$, মন্দন $a = 3\\text{ m/s}^2$।
আমরা জানি, $v = u - at$
$$0 = 12 - 3t \\implies 3t = 12 \\implies t = \\frac{12}{3} = 4\\text{ s}$$`,
      distractorAnalysis: {
        opt_3_4_3b: 'বেগকে মন্দন দিয়ে ভাগ না করে গুণ করলে ৩৬ আসে।',
        opt_3_4_3c: 'এটি মন্দনের মান, সময় নয়।',
        opt_3_4_3d: 'মন্দনকে বেগ দিয়ে ভাগ করলে এই ভুল মান আসে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 77,
      },
      proTipShortcut: 'থামার সময় $t = \\frac{u}{a} = \\frac{12}{3} = 4\\text{ s}$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_4_mcq_4',
    topicId: 'top_ssc_physics_ch3_4',
    type: 'MCQ',
    stem: 'একটি বস্তুর অবস্থান-সময় লেখচিত্রে $0$ থেকে $t_1$ পর্যন্ত রেখাটি অনুভূমিক, $t_1$ থেকে $t_2$ পর্যন্ত সুষম ঢালে ঊর্ধ্বমুখী সরলরেখা এবং $t_2$-এর পর আবার অনুভূমিক। বস্তুটির ওপর লব্ধি বল কখন কাজ করেছে?',
    options: [
      { id: 'opt_3_4_4a', text: 'শুধু $t_1$ ও $t_2$ মুহূর্তে', isCorrect: true },
      { id: 'opt_3_4_4b', text: '$t_1$ থেকে $t_2$ পর্যন্ত পুরো সময়', isCorrect: false },
      { id: 'opt_3_4_4c', text: '$0$ থেকে $t_1$ পর্যন্ত পুরো সময়', isCorrect: false },
      { id: 'opt_3_4_4d', text: 'কখনোই নয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: শুধু $t_1$ ও $t_2$ মুহূর্তে।',
      coreConcept: 'অবস্থান-সময় লেখের ঢাল হলো বেগ। যেখানে ঢাল বদলায়, সেখানেই বেগ বদলায় এবং সেখানেই বল কাজ করে।',
      stepDerivation: '$0$ থেকে $t_1$: ঢাল শূন্য, বস্তু স্থির। $t_1$ থেকে $t_2$: ঢাল ধ্রুব, বস্তু সমবেগে চলে। $t_2$-এর পর: ঢাল শূন্য, বস্তু আবার স্থির। বেগ বদলেছে শুধু $t_1$ ও $t_2$ মুহূর্তে, তাই শুধু ওই দুই মুহূর্তেই বল প্রযুক্ত হয়েছে।',
      distractorAnalysis: {
        opt_3_4_4b: 'এ সময়ে অবস্থান সমহারে বদলায়, অর্থাৎ বস্তু সমবেগে চলে; সমবেগে লব্ধি বল শূন্য।',
        opt_3_4_4c: 'এ সময়ে বস্তু স্থির, লব্ধি বল নেই।',
        opt_3_4_4d: '$t_1$-এ স্থির বস্তু চলতে শুরু করেছে আর $t_2$-তে থেমেছে; বল ছাড়া এ দুটি পরিবর্তন সম্ভব নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 66,
      },
      proTipShortcut: 'লেখচিত্রের অক্ষে অবস্থান আছে না বেগ আছে, আগে দেখে নাও।',
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_5_mcq_1',
    topicId: 'top_ssc_physics_ch3_5',
    type: 'MCQ',
    stem: 'কোনো বস্তুর ভর ($m$) ও বেগের ($v$) গুণফলকে ভরবেগ ($p$) বলে। এসআই পদ্ধতিতে ভরবেগের একক ও মাত্রা কোনটি?',
    options: [
      { id: 'opt_3_5_1a', text: '$\\text{kg}\\cdot\\text{m/s}$ এবং $[MLT^{-1}]$', isCorrect: true },
      { id: 'opt_3_5_1b', text: '$\\text{kg}\\cdot\\text{m/s}^2$ এবং $[MLT^{-2}]$', isCorrect: false },
      { id: 'opt_3_5_1c', text: '$\\text{N}\\cdot\\text{m}$ এবং $[ML^2T^{-2}]$', isCorrect: false },
      { id: 'opt_3_5_1d', text: '$\\text{J}\\cdot\\text{s}$ এবং $[ML^2T^{-1}]$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $\\text{kg}\\cdot\\text{m/s}$ এবং $[MLT^{-1}]$।',
      coreConcept: 'ভরবেগ $p = mv$। ভরের একক $\\text{kg}$ এবং বেগের একক $\\text{m/s}$, ফলে ভরবেগের একক $\\text{kg}\\cdot\\text{m/s}$। মাত্রা $[M][LT^{-1}] = [MLT^{-1}]$।',
      stepDerivation: 'ভরবেগ $p = mv$। একক: $\\text{kg} \\times \\text{m/s} = \\text{kg}\\cdot\\text{m/s}$। মাত্রা: $[p] = [M][LT^{-1}] = [MLT^{-1}]$।',
      distractorAnalysis: {
        opt_3_5_1b: 'এটি বলের একক (নিউটন) ও মাত্রা ($[MLT^{-2}]$)।',
        opt_3_5_1c: 'এটি টর্ক বা কাজের একক (জুল) ও মাত্রা।',
        opt_3_5_1d: 'এটি প্ল্যাঙ্কের ধ্রুবকের একক ও মাত্রা।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 71,
      },
      proTipShortcut: 'ভরবেগের মাত্রায় $T^{-1}$, বলের মাত্রায় $T^{-2}$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_5_mcq_2',
    topicId: 'top_ssc_physics_ch3_5',
    type: 'MCQ',
    stem: 'নিউটনের দ্বিতীয় গতিসূত্র অনুযায়ী বস্তুর ভরবেগের পরিবর্তনের হার—',
    options: [
      { id: 'opt_3_5_2a', text: 'প্রযুক্ত বলের সমানুপাতিক ও বলের দিকে', isCorrect: true },
      { id: 'opt_3_5_2b', text: 'প্রযুক্ত বলের ব্যস্তানুপাতিক ও বলের দিকে', isCorrect: false },
      { id: 'opt_3_5_2c', text: 'বস্তুর ওজনের সমানুপাতিক ও নিচের দিকে', isCorrect: false },
      { id: 'opt_3_5_2d', text: 'প্রযুক্ত বলের সমানুপাতিক ও বলের বিপরীতে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: প্রযুক্ত বলের সমানুপাতিক ও বলের দিকে।',
      coreConcept: 'দ্বিতীয় সূত্র: বস্তুর ভরবেগের পরিবর্তনের হার তার ওপর প্রযুক্ত বলের সমানুপাতিক এবং বল যেদিকে প্রয়োগ করা হয়, পরিবর্তনও সেদিকে ঘটে।',
      stepDerivation: `যদি $m$ ভরের বস্তুর আদিবেগ $u$ এবং $t$ সময় পর বল $F$ প্রযুক্ত হওয়ায় শেষবেগ $v$ হয়, তবে:
ভরবেগের পরিবর্তন $= mv - mu = m(v - u)$।
ভরবেগের পরিবর্তনের হার $= \\frac{m(v - u)}{t} = ma$।
সূত্রানুযায়ী $F \\propto ma \\implies F = kma$। এসআই এককে $k = 1$ ধরা হলে $F = ma$।`,
      distractorAnalysis: {
        opt_3_5_2b: 'বল বাড়লে ভরবেগের পরিবর্তনের হার বাড়ে, কমে না।',
        opt_3_5_2c: 'ভরবেগের পরিবর্তন যেদিকে বল কাজ করে সেদিকে হয়, সব সময় নিচের দিকে নয়।',
        opt_3_5_2d: 'পরিবর্তন ঘটে বলের দিকেই, বিপরীতে নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 76,
      },
      proTipShortcut: 'ভরবেগের পরিবর্তনের হার $= ma = F$। বল যেদিকে, ত্বরণ ও ভরবেগের পরিবর্তনও সেদিকে।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_5_mcq_3',
    topicId: 'top_ssc_physics_ch3_5',
    type: 'MCQ',
    stem: '$5\\text{ kg}$ ভরের একটি স্থির বস্তুর ওপর $20\\text{ N}$ বল $4\\text{ s}$ ধরে প্রয়োগ করা হলে বস্তুটির শেষবেগ কত হবে?',
    options: [
      { id: 'opt_3_5_3a', text: '$16\\text{ m/s}$', isCorrect: true },
      { id: 'opt_3_5_3b', text: '$4\\text{ m/s}$', isCorrect: false },
      { id: 'opt_3_5_3c', text: '$80\\text{ m/s}$', isCorrect: false },
      { id: 'opt_3_5_3d', text: '$20\\text{ m/s}$', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $16\\text{ m/s}$।',
      coreConcept: 'প্রথমে ত্বরণ $a = \\frac{F}{m}$ বের করে গতির সমীকরণ $v = u + at$ প্রয়োগ করতে হয়।',
      stepDerivation: `প্রদত্ত তথ্য:
ভর $m = 5\\text{ kg}$
বল $F = 20\\text{ N}$
সময় $t = 4\\text{ s}$
আদিবেগ $u = 0$
ত্বরণ $a = \\frac{F}{m} = \\frac{20}{5} = 4\\text{ m/s}^2$।
শেষবেগ $v = u + at = 0 + (4 \\times 4) = 16\\text{ m/s}$।
বিকল্পভাবে ভরবেগের পরিবর্তন: $F t = mv - mu \\implies 20 \\times 4 = 5v \\implies 80 = 5v \\implies v = 16\\text{ m/s}$।`,
      distractorAnalysis: {
        opt_3_5_3b: 'এটি ত্বরণের মান ($4\\text{ m/s}^2$), শেষবেগ নয়।',
        opt_3_5_3c: 'এটি $Ft = 80\\text{ kg m/s}$, অর্থাৎ ভরবেগের পরিবর্তন; একে ভর দিয়ে ভাগ করতে হবে।',
        opt_3_5_3d: 'এটি প্রযুক্ত বলের মান, বেগ নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 77,
      },
      proTipShortcut: 'ত্বরণ $a = \\frac{20}{5} = 4\\text{ m/s}^2$। ৪ সেকেন্ডে বেগ $= 4 \\times 4 = 16\\text{ m/s}$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_5_mcq_4',
    topicId: 'top_ssc_physics_ch3_5',
    type: 'MCQ',
    stem: '$1\\text{ N}$ বল বলতে কোনটি বোঝায়?',
    options: [
      { id: 'opt_3_5_1a', text: '$1\\text{ kg}$ ভরে $1\\text{ m/s}^2$ ত্বরণ সৃষ্টিকারী বল', isCorrect: true },
      { id: 'opt_3_5_1b', text: '$1\\text{ g}$ ভরে $1\\text{ cm/s}^2$ ত্বরণ সৃষ্টিকারী বল', isCorrect: false },
      { id: 'opt_3_5_1c', text: '$1\\text{ kg}$ ভরের ওপর পৃথিবীর আকর্ষণ বল', isCorrect: false },
      { id: 'opt_3_5_1d', text: '$1\\text{ kg}$ ভরকে $1\\text{ m/s}$ বেগে চালু রাখার বল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: $1\\text{ kg}$ ভরে $1\\text{ m/s}^2$ ত্বরণ সৃষ্টিকারী বল।',
      coreConcept: 'নিউটনের সমীকরণ $F = ma$ থেকে $m = 1\\text{ kg}$ এবং $a = 1\\text{ m/s}^2$ বসালে বলের মান হয় $1\\text{ N}$।',
      stepDerivation: '$$F = 1\\text{ kg} \\times 1\\text{ m/s}^2 = 1\\text{ kg}\\cdot\\text{m/s}^2 = 1\\text{ N}$$',
      distractorAnalysis: {
        opt_3_5_1b: 'গ্রাম ও সেন্টিমিটার এসআই একক নয়; এ বলটি নিউটনের চেয়ে অনেক ছোট।',
        opt_3_5_1c: '$1\\text{ kg}$ বস্তুর ওজন $9.8\\text{ N}$, $1\\text{ N}$ নয়।',
        opt_3_5_1d: 'সমবেগে চলতে লব্ধি বল লাগে না; নিউটনের সংজ্ঞায় ত্বরণ থাকে, বেগ নয়।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 77,
      },
      proTipShortcut: '$1\\text{ N} = 1\\text{ kg} \\times 1\\text{ m/s}^2$।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_5_mcq_5',
    topicId: 'top_ssc_physics_ch3_5',
    type: 'MCQ',
    stem: 'কোন কণার ভর নেই, কিন্তু ভরবেগ আছে?',
    options: [
      { id: 'opt_3_5_5a', text: 'ফোটন', isCorrect: true },
      { id: 'opt_3_5_5b', text: 'ইলেকট্রন', isCorrect: false },
      { id: 'opt_3_5_5c', text: 'প্রোটন', isCorrect: false },
      { id: 'opt_3_5_5d', text: 'নিউট্রন', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ফোটন।',
      coreConcept: 'আলোর কণা বা ফোটনের ভর নেই, তবু ভরবেগ আছে। তাই ভরবেগ শুধু ভর ও বেগের গুণফল নয়; এটি আরও মৌলিক একটি রাশি।',
      stepDerivation: 'সাধারণ বস্তুর জন্য $p = mv$ খাটে। ফোটনের ক্ষেত্রে $m = 0$ হলেও ভরবেগ শূন্য নয়, তাই এ সূত্র দিয়ে ফোটনের ভরবেগ বের করা যায় না।',
      distractorAnalysis: {
        opt_3_5_5b: 'ইলেকট্রনের ভর খুব কম হলেও শূন্য নয়।',
        opt_3_5_5c: 'প্রোটনের ভর আছে।',
        opt_3_5_5d: 'নিউট্রনের ভর আছে।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 71,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_5_mcq_6',
    topicId: 'top_ssc_physics_ch3_5',
    type: 'MCQ',
    stem: 'ক্রিকেট খেলায় তীব্র বেগে আসা বল ক্যাচ ধরার সময় ফিল্ডার হাত পেছনের দিকে টেনে নেন কেন?',
    options: [
      { id: 'opt_3_5_6a', text: 'থামার সময় বাড়িয়ে হাতে লাগা বল কমাতে', isCorrect: true },
      { id: 'opt_3_5_6b', text: 'বলটির ভরবেগের পরিবর্তন কমাতে', isCorrect: false },
      { id: 'opt_3_5_6c', text: 'বলটির গতিশক্তি বাড়াতে', isCorrect: false },
      { id: 'opt_3_5_6d', text: 'হাতের জড়তা বাড়াতে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: থামার সময় বাড়িয়ে হাতে লাগা বল কমাতে।',
      coreConcept: 'নিউটনের দ্বিতীয় সূত্র অনুযায়ী প্রযুক্ত বল $F = \\frac{\\Delta p}{\\Delta t}$। ভরবেগের নির্দিষ্ট পরিবর্তনের জন্য সময় $\\Delta t$ বৃদ্ধি পেলে হাতের ওপর প্রযুক্ত বল $F$ আনুপাতিক হারে কমে যায়।',
      stepDerivation: 'বলটি থামাতে ভরবেগের যে পরিবর্তন $\\Delta p$ দরকার, তা নির্দিষ্ট। $F = \\frac{\\Delta p}{t}$ অনুযায়ী থামার সময় $t$ দশ গুণ বাড়ালে বল দশ ভাগের এক ভাগ হয়। তাই হাত পেছনে টানলে হাতে কম ব্যথা লাগে।',
      distractorAnalysis: {
        opt_3_5_6b: 'বলটি থামলে ভরবেগের পরিবর্তন দুই ক্ষেত্রেই সমান; বদলায় শুধু সময়।',
        opt_3_5_6c: 'ক্যাচ ধরলে বলের গতিশক্তি কমে শূন্য হয়।',
        opt_3_5_6d: 'জড়তা ভরের ওপর নির্ভর করে; হাত টানলে ভর বদলায় না।',
      },
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 76,
      },
      proTipShortcut: 'হাত পেছনে টানা $\\implies$ সময় $\\Delta t$ বৃদ্ধি $\\implies$ আঘাত বল $F = \\frac{\\Delta p}{\\Delta t}$ হ্রাস।',
    },
    difficulty: 'EASY',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_5_cq_1',
    topicId: 'top_ssc_physics_ch3_5',
    type: 'CQ_CREATIVE',
    stem: 'উদ্দীপক: অনুভূমিক মেঝেতে স্থির থাকা $20\\text{ kg}$ ভরের একটি ট্রলির ওপর $80\\text{ N}$ অনুভূমিক বল প্রয়োগ করা হলো। মেঝে ও ট্রলির ঘর্ষণ বল $20\\text{ N}$। বলটি $5\\text{ s}$ ধরে কাজ করার পর সরিয়ে নেওয়া হলো।',
    options: null,
    explanation: {
      directAnswer: 'গ. ত্বরণ $3\\text{ m/s}^2$, $5\\text{ s}$ পরে বেগ $15\\text{ m/s}$। ঘ. ট্রলিটি সঙ্গে সঙ্গে থামে না; ঘর্ষণের কারণে আরও $15\\text{ s}$ চলে $112.5\\text{ m}$ দূরে গিয়ে থামে।',
      coreConcept: 'লব্ধি বল $F_{\\text{net}} = F_{\\text{applied}} - f_k$। ত্বরণ $a = \\frac{F_{\\text{net}}}{m}$। বল অপসারণের পর কেবল ঘর্ষণ বল কার্যকর থাকে যা বিপরীতমুখী মন্দন $a\' = \\frac{f_k}{m}$ সৃষ্টি করে এবং $v^2 = u^2 - 2a\'s$ দিয়ে থামার দূরত্ব বের করতে হয়।',
      stepDerivation: 'পূর্ণ সমাধান মডেল উত্তরে আছে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 77,
      },
      proTipShortcut: 'লব্ধি বল $= 80 - 20 = 60\\text{ N} \\implies a = 3\\text{ m/s}^2 \\implies v = 15\\text{ m/s}$। বল সরালে মন্দন $a\' = \\frac{20}{20} = 1\\text{ m/s}^2 \\implies s = \\frac{15^2}{2 \\times 1} = 112.5\\text{ m}$।',
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'ভর ও ত্বরণের একক মান দুটিই ঠিক থাকলে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'সমবেগে ত্বরণ ও লব্ধি শূন্য লিখলে ১; প্রযুক্ত বল ঘর্ষণের সমান ও বিপরীত লিখলে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'লব্ধি বল ৬০ নিউটন বের করলে ১; ত্বরণ বের করলে ১; বেগ বের করলে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'ঘর্ষণজনিত মন্দন বের করলে ১; থামার দূরত্ব বা সময়ের সূত্র প্রয়োগে ১; সঠিক মান ১১২.৫ মিটার পেলে ১; গতি জড়তাসহ সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_ch3_4_cq_1',
    topicId: 'top_ssc_physics_ch3_4',
    type: 'CQ_CREATIVE',
    stem: `উদ্দীপক: একটি সোজা রাস্তায় $1000\\text{ kg}$ ভরের একটি গাড়ির বেগ বিভিন্ন সময়ে মাপা হলো।

| সময় (s) | 0 | 10 | 20 | 30 | 35 |
|---|---|---|---|---|---|
| বেগ (m/s) | 0 | 20 | 20 | 20 | 0 |

প্রথম $10\\text{ s}$-এ বেগ সমহারে বেড়েছে, $30\\text{ s}$ থেকে $35\\text{ s}$ পর্যন্ত সমহারে কমেছে এবং মাঝের সময়ে একই ছিল।`,
    options: null,
    explanation: {
      directAnswer: 'গ. প্রথম $10\\text{ s}$-এ লব্ধি বল $2000\\text{ N}$। ঘ. তিন ধাপে লব্ধি বল যথাক্রমে $2000\\text{ N}$ (গতির দিকে), শূন্য এবং $4000\\text{ N}$ (গতির বিপরীতে); সবচেয়ে বেশি বল লেগেছে থামাতে।',
      coreConcept: 'বল কাজ করলে বেগ বদলায়। লব্ধি বল $F = ma$; বেগ বাড়লে বল গতির দিকে, কমলে বিপরীত দিকে, আর বেগ একই থাকলে লব্ধি বল শূন্য।',
      stepDerivation: 'পূর্ণ সমাধান মডেল উত্তরে আছে।',
      textbookCitation: {
        bookTitle: 'পদার্থবিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)',
        chapterName: 'তৃতীয় অধ্যায়: বল',
        pageNumber: 77,
      },
      proTipShortcut: 'আগে প্রতিটি ধাপের ত্বরণ বের করো, তারপর ভর দিয়ে গুণ করো।',
    },
    cqRubric: {
      ka: {
        mark: 1,
        criteria: 'স্থির বস্তুর গতি ও গতিশীল বস্তুর বেগ পরিবর্তন, দুটির উল্লেখে ১।',
      },
      kha: {
        mark: 2,
        criteria: 'বেগ ভেক্টর ও দিক বদলালে বেগ বদলায় লিখলে ১; উপযুক্ত উদাহরণে ১।',
      },
      ga: {
        mark: 3,
        criteria: 'ত্বরণের সূত্র ও মান বের করলে ১; বলের সূত্রে মান বসালে ১; এককসহ উত্তরে ১।',
      },
      gha: {
        mark: 4,
        criteria: 'তৃতীয় ধাপের মন্দন ও বল বের করলে ১; মাঝের ধাপে লব্ধি বল শূন্য কেন লিখলে ১; বলের দিকের সঙ্গে বেগের পরিবর্তন মেলালে ১; তুলনা করে সিদ্ধান্তে ১।',
      },
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];

export const chapter3Questions: QuestionData[] = [
  ...batch1Questions,
  ...chapter3Batch2Questions,
  ...chapter3Batch3Questions,
];
