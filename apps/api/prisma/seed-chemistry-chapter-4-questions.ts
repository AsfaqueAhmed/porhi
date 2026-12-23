import { ContentStatus } from '@prisma/client';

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

const BOOK = 'রসায়ন (নবম-দশম শ্রেণি, NCTB 2026)';

export const chemistryChapter4QuestionsBatch1: QuestionData[] = [
  // Topic 4.1: পর্যায় সারণির পটভূমি ও ত্রয়ী সূত্র [top_ssc_chemistry_ch4_1]
  {
    id: 'q_chem_4_01',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'MCQ',
    stem: '১৭৮৯ সালে বিজ্ঞানী ল্যাভয়সিয়ে মৌলসমূহকে কয়টি শ্রেণিতে ভাগ করেছিলেন?',
    options: [
      { id: 'opt_chem_4_01_a', text: '২টি (ধাতু ও অধাতু)', isCorrect: true },
      { id: 'opt_chem_4_01_b', text: '৩টি (ধাতু, অধাতু ও অপধাতু)', isCorrect: false },
      { id: 'opt_chem_4_01_c', text: '৪টি (কঠিন, তরল, গ্যাসীয় ও প্লাজমা)', isCorrect: false },
      { id: 'opt_chem_4_01_d', text: '৮টি (অষ্টক শ্রেণি)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ২টি (ধাতু ও অধাতু)।',
      coreConcept: '১৭৮৯ সালে ল্যাভয়সিয়ে মৌলগুলোকে ধাতু ও অধাতু এই দুই ভাগে ভাগ করেছিলেন।',
      stepDerivation: 'ল্যাভয়সিয়ে অক্সিজেন, নাইট্রোজেন, হাইড্রোজেন, ফসফরাস, মার্কারি, জিংক, সালফার ইত্যাদি মৌলকে ধাতু ও অধাতু এই দুই ভাগে ভাগ করেন। তাঁর তালিকায় মোট ৩৩টি মৌল ছিল। এখান থেকেই মৌলকে ভাগ করে সাজানোর চিন্তা শুরু হয়।',
      distractorAnalysis: {
        opt_chem_4_01_b: 'অপধাতুর ধারণা অনেক পরে প্রতিষ্ঠিত হয়; ল্যাভয়সিয়ে অপধাতু শ্রেণি তৈরি করেননি।',
        opt_chem_4_01_c: 'পদার্থের ভৌত অবস্থার ভিত্তিতে ল্যাভয়সিয়ে মৌলের শ্রেণিবিন্যাস করেননি।',
        opt_chem_4_01_d: 'অষ্টক সূত্র দেন নিউল্যান্ড, ১৮৬৪ সালে; সেটি ধাতু-অধাতু শ্রেণিবিভাগ নয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 61,
      },
      proTipShortcut: 'মনে রাখো: ল্যাভয়সিয়ে = ২ শ্রেণি (ধাতু + অধাতু)।',
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_02',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'MCQ',
    stem: 'বিজ্ঞানী ডোবেরাইনার কত সালে ত্রয়ী সূত্র প্রকাশ করেন?',
    options: [
      { id: 'opt_chem_4_02_a', text: '১৭৮৯ সালে', isCorrect: false },
      { id: 'opt_chem_4_02_b', text: '১৮২৯ সালে', isCorrect: true },
      { id: 'opt_chem_4_02_c', text: '১৮৬৪ সালে', isCorrect: false },
      { id: 'opt_chem_4_02_d', text: '১৮৬৯ সালে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ১৮২৯ সালে।',
      coreConcept: '১৮২৯ সালে ডোবেরাইনার পারমাণবিক ভরের ভিত্তিতে ত্রয়ী সূত্র দেন।',
      stepDerivation: 'ডোবেরাইনার লক্ষ করেন, তিনটি করে মৌল একই রকমের ধর্ম দেখায় এবং দ্বিতীয়টির পারমাণবিক ভর প্রথম ও তৃতীয়টির ভরের যোগফলের অর্ধেকের কাছাকাছি। তাঁর চিহ্নিত প্রথম ত্রয়ী ছিল ক্লোরিন, ব্রোমিন ও আয়োডিন।',
      distractorAnalysis: {
        opt_chem_4_02_a: '১৭৮৯ সালে ল্যাভয়সিয়ে ধাতু ও অধাতুর শ্রেণিবিন্যাস করেছিলেন।',
        opt_chem_4_02_c: '১৮৬৪ সালে নিউল্যান্ড অষ্টক সূত্র প্রদান করেছিলেন।',
        opt_chem_4_02_d: '১৮৬৯ সালে মেন্ডেলিফ পর্যায় সারণি ও পর্যায় সূত্র প্রকাশ করেন।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 61,
      },
    },
    difficulty: 'EASY',
    boardSource: 'রাজশাহী বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_03',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'MCQ',
    stem: 'ডোবেরাইনারের ত্রয়ী সূত্র অনুযায়ী কোনটি সঠিক?',
    options: [
      { id: 'opt_chem_4_03_a', text: '১ম ও ২য় মৌলের ভরের যোগফল ৩য় মৌলের ভরের সমান', isCorrect: false },
      { id: 'opt_chem_4_03_b', text: '২য় মৌলের ভর ১ম ও ৩য় মৌলের ভরের গড়ের কাছাকাছি', isCorrect: true },
      { id: 'opt_chem_4_03_c', text: 'প্রতি অষ্টম মৌলের পারমাণবিক ভর পরস্পর সমান', isCorrect: false },
      { id: 'opt_chem_4_03_d', text: 'তিনটি মৌলের পারমাণবিক ভর পরস্পর প্রায় সমান', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ২য় মৌলের ভর ১ম ও ৩য় মৌলের ভরের গড়ের কাছাকাছি।',
      coreConcept: 'ত্রয়ী সূত্রের গাণিতিক রূপ: $M_2 \\approx \\frac{M_1 + M_3}{2}$',
      stepDerivation: 'Cl = 35.5 ও I = 127 হলে গড় $\\frac{35.5 + 127}{2} = 81.25$, যা মাঝের মৌল Br-এর ভর 80-এর কাছাকাছি।',
      distractorAnalysis: {
        opt_chem_4_03_a: 'Li (7) ও Na (23)-এর যোগফল 30, কিন্তু K-এর ভর 39। তাই এটি সূত্র নয়।',
        opt_chem_4_03_c: 'অষ্টম মৌলে ধর্মের মিলের কথা নিউল্যান্ডের অষ্টক সূত্রে আছে; ভর সমান হওয়ার কথা কোথাও নেই।',
        opt_chem_4_03_d: 'ত্রয়ীর মৌলগুলোর ভর সমান নয়; যেমন Cl 35.5, Br 80 ও I 127।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 61,
      },
      proTipShortcut: 'ত্রয়ী মানেই দুই পাশের গড়, তিনটির গড় নয়।',
    },
    difficulty: 'EASY',
    boardSource: 'কুমিল্লা বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_04',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'MCQ',
    stem: 'নিচের কোন তিনটি মৌল ক্ষার ধাতুর ত্রয়ী গঠন করে?',
    options: [
      { id: 'opt_chem_4_04_a', text: 'Li, Na, K', isCorrect: true },
      { id: 'opt_chem_4_04_b', text: 'Be, Mg, Ca', isCorrect: false },
      { id: 'opt_chem_4_04_c', text: 'F, Cl, Br', isCorrect: false },
      { id: 'opt_chem_4_04_d', text: 'Cu, Ag, Au', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: Li, Na, K।',
      coreConcept: 'লিথিয়াম (Li=7), সোডিয়াম (Na=23) ও পটাশিয়াম (K=39) হলো আদর্শ ক্ষার ধাতু ত্রয়ী।',
      stepDerivation: '$\\frac{7 + 39}{2} = 23$, যা Na-এর পারমাণবিক ভরের সমান। তিনটিই গ্রুপ ১-এর ক্ষার ধাতু, তাই ধর্মও একই রকম।',
      distractorAnalysis: {
        opt_chem_4_04_b: 'Be, Mg ও Ca মৃৎক্ষার ধাতু, ক্ষার ধাতু নয়।',
        opt_chem_4_04_c: 'F, Cl ও Br হ্যালোজেন, ক্ষার ধাতু নয়; এদের F ও Br-এর গড় (49.5) Cl-এর ভরের (35.5) কাছাকাছিও নয়।',
        opt_chem_4_04_d: 'Cu, Ag ও Au মুদ্রা ধাতু, ক্ষার ধাতু নয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 61,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'চট্টগ্রাম বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_05',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'MCQ',
    stem: '১৮৬৪ সালে জন নিউল্যান্ড মৌলসমূহকে তাদের কোন বৈশিষ্ট্যের ক্রমানুসারে সাজিয়ে অষ্টক সূত্র দিয়েছিলেন?',
    options: [
      { id: 'opt_chem_4_05_a', text: 'ক্রমবর্ধমান পারমাণবিক সংখ্যা', isCorrect: false },
      { id: 'opt_chem_4_05_b', text: 'ক্রমবর্ধমান পারমাণবিক ভর', isCorrect: true },
      { id: 'opt_chem_4_05_c', text: 'যোজ্যতা ইলেকট্রন সংখ্যা', isCorrect: false },
      { id: 'opt_chem_4_05_d', text: 'তড়িৎ ঋণাত্মকতার মান', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ক্রমবর্ধমান পারমাণবিক ভর।',
      coreConcept: 'নিউল্যান্ড মৌলগুলোকে পারমাণবিক ভরের ছোট থেকে বড় ক্রমে সাজিয়েছিলেন।',
      stepDerivation: 'এভাবে সাজালে যেকোনো একটি মৌলের ধর্ম তার অষ্টম মৌলের ধর্মের সাথে মিলে যায়। যেমন Li-কে ১ ধরে গুনলে অষ্টম মৌল Na।',
      distractorAnalysis: {
        opt_chem_4_05_a: 'পারমাণবিক সংখ্যা অনুযায়ী সাজানোর প্রস্তাব দেন মোসলে, ১৯১৩ সালে।',
        opt_chem_4_05_c: 'ইলেকট্রনই আবিষ্কৃত হয় ১৮৯৭ সালে, তাই নিউল্যান্ডের সময়ে যোজ্যতা ইলেকট্রনের ধারণা ছিল না।',
        opt_chem_4_05_d: 'তড়িৎ ঋণাত্মকতার স্কেল তৈরি হয় বিশ শতকে, পাউলিংয়ের হাতে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 61,
      },
    },
    difficulty: 'EASY',
    boardSource: 'যশোর বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_06',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'MCQ',
    stem: 'মেন্ডেলিফ কত সালে তাঁর ঐতিহাসিক পর্যায় সূত্র প্রকাশ করেন?',
    options: [
      { id: 'opt_chem_4_06_a', text: '১৮২৯ সালে', isCorrect: false },
      { id: 'opt_chem_4_06_b', text: '১৮৬৪ সালে', isCorrect: false },
      { id: 'opt_chem_4_06_c', text: '১৮৬৯ সালে', isCorrect: true },
      { id: 'opt_chem_4_06_d', text: '১৯১৩ সালে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ১৮৬৯ সালে।',
      coreConcept: '১৮৬৯ সালে রাশিয়ান বিজ্ঞানী মেন্ডেলিফ পর্যায় সূত্র দেন।',
      stepDerivation: 'তাঁর সূত্র: মৌলসমূহের ভৌত ও রাসায়নিক ধর্মাবলি তাদের পারমাণবিক ভর বৃদ্ধির সাথে পর্যায়ক্রমে আবর্তিত হয়। এ সূত্রে তিনি ৬৩টি মৌলকে ১২টি সারি ও ৮টি কলামে সাজান।',
      distractorAnalysis: {
        opt_chem_4_06_a: '১৮২৯ সালে ডোবেরাইনার ত্রয়ী সূত্র দিয়েছিলেন।',
        opt_chem_4_06_b: '১৮৬৪ সালে নিউল্যান্ড অষ্টক সূত্র দিয়েছিলেন।',
        opt_chem_4_06_d: '১৯১৩ সালে মোসলে পারমাণবিক সংখ্যা অনুযায়ী মৌল সাজানোর প্রস্তাব দেন।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 61,
      },
    },
    difficulty: 'EASY',
    boardSource: 'বরিশাল বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_07',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'MCQ',
    stem: 'মেন্ডেলিফ তাঁর পর্যায় সারণিতে কতটি আবিষ্কৃত ও কতটি অনাবিষ্কৃত মৌলের স্থান রেখেছিলেন?',
    options: [
      { id: 'opt_chem_4_07_a', text: '৬৩টি আবিষ্কৃত ও ৪টি অনাবিষ্কৃত', isCorrect: true },
      { id: 'opt_chem_4_07_b', text: '৩৩টি আবিষ্কৃত ও ৪টি অনাবিষ্কৃত', isCorrect: false },
      { id: 'opt_chem_4_07_c', text: '৯৮টি আবিষ্কৃত ও ২০টি অনাবিষ্কৃত', isCorrect: false },
      { id: 'opt_chem_4_07_d', text: '৬৭টি আবিষ্কৃত ও ৪টি অনাবিষ্কৃত', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ৬৩টি আবিষ্কৃত ও ৪টি অনাবিষ্কৃত।',
      coreConcept: 'মেন্ডেলিফ ৬৩টি আবিষ্কৃত ও ৪টি অনাবিষ্কৃত মৌল নিয়ে পর্যায় সারণি তৈরি করেন।',
      stepDerivation: 'ধর্মের মিল রাখতে গিয়ে কিছু ঘর ফাঁকা থেকে যায়। তিনি ধরে নেন সেখানে অনাবিষ্কৃত মৌল বসবে। তাই মোট স্থান 63 + 4 = 67টি।',
      distractorAnalysis: {
        opt_chem_4_07_b: '৩৩টি মৌল নিয়ে কাজ শুরু করেছিলেন ল্যাভয়সিয়ে।',
        opt_chem_4_07_c: '৯৮ ও ২০ হলো বর্তমানে প্রাকৃতিক ও কৃত্রিম মৌলের সংখ্যা।',
        opt_chem_4_07_d: '৬৭ হলো ফাঁকা ঘরসহ মোট সংখ্যা, আবিষ্কৃত মৌলের সংখ্যা নয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 64,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'দিনাজপুর বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_08',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'MCQ',
    stem: 'মেন্ডেলিফ যে অনাবিষ্কৃত মৌলকে “একা-সিলিকন” নাম দিয়েছিলেন, সেটি পরে কোন মৌল হিসেবে আবিষ্কৃত হয়?',
    options: [
      { id: 'opt_chem_4_08_a', text: 'স্ক্যানডিয়াম (Sc)', isCorrect: false },
      { id: 'opt_chem_4_08_b', text: 'গ্যালিয়াম (Ga)', isCorrect: false },
      { id: 'opt_chem_4_08_c', text: 'জার্মেনিয়াম (Ge)', isCorrect: true },
      { id: 'opt_chem_4_08_d', text: 'টাইটানিয়াম (Ti)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: জার্মেনিয়াম (Ge)।',
      coreConcept: '“একা” অর্থ এক ঘর পরে। একা-সিলিকন হলো একই গ্রুপে সিলিকনের পরের মৌল, অর্থাৎ জার্মেনিয়াম (Ge)।',
      stepDerivation: '১৮৮৬ সালে উইঙ্কলার জার্মেনিয়াম আবিষ্কার করেন। এর পারমাণবিক ভর, ঘনত্ব ও ক্লোরাইডের সংকেত (GeCl₄) মেন্ডেলিফের ভবিষ্যদ্বাণীর সাথে প্রায় মিলে যায়।',
      distractorAnalysis: {
        opt_chem_4_08_a: 'একা-বোরন হলো স্ক্যানডিয়াম (Sc)।',
        opt_chem_4_08_b: 'একা-অ্যালুমিনিয়াম হলো গ্যালিয়াম (Ga)।',
        opt_chem_4_08_d: 'টাইটানিয়াম আগেই আবিষ্কৃত ছিল এবং মেন্ডেলিফের সারণিতে ছিল।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 61,
      },
      proTipShortcut: 'একা-বোরন = Sc, একা-অ্যালুমিনিয়াম = Ga, একা-সিলিকন = Ge।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'ময়মনসিংহ বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_09',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'MCQ',
    stem: 'মোসলে কোন পরীক্ষার ফলের ভিত্তিতে পারমাণবিক সংখ্যা অনুযায়ী মৌল সাজানোর প্রস্তাব দেন?',
    options: [
      { id: 'opt_chem_4_09_a', text: 'আলফা কণা বিচ্ছুরণ পরীক্ষা', isCorrect: false },
      { id: 'opt_chem_4_09_b', text: 'ক্যাথোড রশ্মির বিচ্যুতি পরীক্ষা', isCorrect: false },
      { id: 'opt_chem_4_09_c', text: 'মৌলের এক্স-রে বর্ণালি পরীক্ষা', isCorrect: true },
      { id: 'opt_chem_4_09_d', text: 'তেজস্ক্রিয় ক্ষয়ের হার পরীক্ষা', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: মৌলের এক্স-রে বর্ণালি পরীক্ষা।',
      coreConcept: 'মোসলে দেখেন, মৌলের এক্স-রের কম্পাঙ্ক পারমাণবিক সংখ্যার সাথে নিয়মিতভাবে বাড়ে।',
      stepDerivation: 'মোসলের সমীকরণ: $\\sqrt{\\nu} = a(Z - b)$, এখানে ν এক্স-রের কম্পাঙ্ক ও Z পারমাণবিক সংখ্যা। কম্পাঙ্ক নির্ভর করে Z-এর ওপর, ভরের ওপর নয়। তাই তিনি ১৯১৩ সালে পারমাণবিক ভরের বদলে পারমাণবিক সংখ্যা ব্যবহারের প্রস্তাব দেন।',
      distractorAnalysis: {
        opt_chem_4_09_a: 'আলফা কণা বিচ্ছুরণ পরীক্ষা থেকে রাদারফোর্ড নিউক্লিয়াসের ধারণা দেন।',
        opt_chem_4_09_b: 'ক্যাথোড রশ্মির পরীক্ষা থেকে থমসন ইলেকট্রন শনাক্ত করেন।',
        opt_chem_4_09_d: 'তেজস্ক্রিয়তা নিয়ে কাজ করেন বেকেরেল ও কুরি দম্পতি।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 64,
      },
    },
    difficulty: 'HARD',
    boardSource: 'ঢাকা বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_10',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'CQ_CREATIVE',
    stem: 'শ্রেণিকক্ষে শিক্ষক বোর্ডে একই রকম রাসায়নিক ধর্মের তিনটি মৌল A, B ও C লিখলেন। পারমাণবিক ভরের ক্রমে সাজালে B মাঝে পড়ে। A-এর পারমাণবিক ভর 40 এবং C-এর পারমাণবিক ভর 137। এরপর তিনি বললেন, একজন বিজ্ঞানী পারমাণবিক ভরের ভিত্তিতে এবং পরে আরেকজন বিজ্ঞানী পারমাণবিক সংখ্যার ভিত্তিতে পর্যায় সূত্র দিয়েছিলেন।',
    options: null,
    explanation: {
      directAnswer: 'ত্রয়ী সূত্র অনুযায়ী B-এর পারমাণবিক ভর 88.5, অর্থাৎ B হলো স্ট্রনসিয়াম (Sr)। পারমাণবিক সংখ্যাভিত্তিক সূত্রটি বেশি গ্রহণযোগ্য, কারণ এতে Ar ও K-এর মতো জোড়ার ক্রমের ত্রুটি থাকে না।',
      coreConcept: 'ডোবেরাইনারের ত্রয়ী সূত্রের প্রয়োগ এবং মেন্ডেলিফ ও মোসলের পর্যায় সূত্রের তুলনা।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 61,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'একই রকম ধর্মের তিনটি মৌল এবং দ্বিতীয়টির ভর অন্য দুটির গড়ের কাছাকাছি, দুটি কথাই লিখলে ১।' },
      kha: { mark: 2, criteria: 'অষ্টম মৌলে ধর্ম না মেলার কথা লিখলে ১; ভারী মৌল বা অনাবিষ্কৃত মৌলের জায়গা না থাকার কারণ ব্যাখ্যা করলে আরও ১।' },
      ga: { mark: 3, criteria: 'ত্রয়ী সূত্রের সমীকরণ লিখলে ১; মান বসিয়ে 88.5 পেলে ১; B-কে Sr হিসেবে যুক্তিসহ শনাক্ত করলে ১।' },
      gha: { mark: 4, criteria: 'দুটি সূত্র সঠিকভাবে লিখলে ১; ভরভিত্তিক সূত্রের ত্রুটি উদাহরণসহ দেখালে ১; পারমাণবিক সংখ্যা দিয়ে সমাধান দেখালে ১; স্পষ্ট সিদ্ধান্ত দিলে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'সৃজনশীল মডেল প্রশ্ন (ঢাকা বোর্ড আদর্শ)',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_11',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'CQ_CREATIVE',
    stem: 'মেন্ডেলিফ ১৮৬৯ সালে তখন পর্যন্ত আবিষ্কৃত ৬৩টি মৌল নিয়ে একটি পর্যায় সারণি তৈরি করেন। সারণিতে কিছু ঘর ফাঁকা রেখে তিনি সেখানে কোন ধরনের মৌল বসবে তার ভবিষ্যদ্বাণী করেন। এর একটির নাম দেন “একা-অ্যালুমিনিয়াম” এবং আরেকটির “একা-সিলিকন”। কয়েক বছর পরে বিজ্ঞানী বোয়াবোদ্রঁ ও উইঙ্কলার যথাক্রমে মৌল দুটি আবিষ্কার করেন এবং দেখা যায়, এদের ধর্ম মেন্ডেলিফের ভবিষ্যদ্বাণীর সাথে প্রায় মিলে গেছে।',
    options: null,
    explanation: {
      directAnswer: 'একা-অ্যালুমিনিয়াম হলো গ্যালিয়াম (Ga: পর্যায় ৪, গ্রুপ ১৩) এবং একা-সিলিকন হলো জার্মেনিয়াম (Ge: পর্যায় ৪, গ্রুপ ১৪)। ভবিষ্যদ্বাণী সত্য হওয়াই মেন্ডেলিফের সারণির বড় সাফল্য, যদিও সারণিতে কিছু ত্রুটিও ছিল।',
      coreConcept: 'মেন্ডেলিফের পর্যায় সূত্র, ফাঁকা ঘর ও অনাবিষ্কৃত মৌলের ভবিষ্যদ্বাণী।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 61,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'সূত্রে “পারমাণবিক ভর” ও “পর্যায়ক্রমে আবর্তিত” কথা দুটি থাকলে ১।' },
      kha: { mark: 2, criteria: 'ধর্মের মিল রাখার কথা লিখলে ১; অনাবিষ্কৃত মৌলের জন্য জায়গা রাখার কথা লিখলে ১।' },
      ga: { mark: 3, criteria: 'দুটি মৌলের নাম ও প্রতীক সঠিক হলে ১; ইলেকট্রন বিন্যাস থেকে Ga-এর অবস্থান দেখালে ১; Ge-এর অবস্থান দেখালে ১।' },
      gha: { mark: 4, criteria: 'সারণির অন্য সাফল্য উল্লেখে ১; উদ্দীপকের দুটি মৌল দিয়ে ভবিষ্যদ্বাণীর সত্যতা দেখালে ১; ত্রুটি উল্লেখে ১; যুক্তিসহ সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'রাজশাহী বোর্ড স্ট্যান্ডার্ড মডেল',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_12',
    topicId: 'top_ssc_chemistry_ch4_1',
    type: 'CQ_CREATIVE',
    stem: 'শিক্ষক বললেন, “পারমাণবিক ভরের ক্রমে মৌল সাজালে কিছু জোড়ায় সমস্যা হয়। যেমন আর্গনের (Ar) ভর 40 এবং পটাশিয়ামের (K) ভর 39, তবু আর্গনকে আগে বসাতে হয়। একইভাবে টেলুরিয়ামকে (Te, ভর 127.6) আয়োডিনের (I, ভর 126.9) আগে বসাতে হয়।” ১৯১৩ সালে এক বিজ্ঞানীর প্রস্তাবে এসব সমস্যার সমাধান হয়।',
    options: null,
    explanation: {
      directAnswer: 'পারমাণবিক সংখ্যা অনুযায়ী Ar (18) স্বাভাবিকভাবেই K (19)-এর আগে বসে। তাই পারমাণবিক ভর নয়, পারমাণবিক সংখ্যাই পর্যায় সারণিতে মৌল সাজানোর প্রকৃত ভিত্তি।',
      coreConcept: 'পারমাণবিক ভরভিত্তিক সারণির ত্রুটি এবং মোসলের প্রস্তাবে তার সমাধান।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.১',
        pageNumber: 64,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'সূত্রে “পারমাণবিক সংখ্যা” ও “পর্যায়ক্রমে আবর্তিত” কথা দুটি থাকলে ১।' },
      kha: { mark: 2, criteria: 'আইসোটোপের ভর ভিন্ন কিন্তু ধর্ম একই, এটি লিখলে ১; ভরের ক্রমে একাধিক জায়গা লাগার সমস্যা বোঝালে ১।' },
      ga: { mark: 3, criteria: 'ভরের ক্রমে কী সমস্যা হয় তা লিখলে ১; পারমাণবিক সংখ্যায় সঠিক ক্রম দেখালে ১; ইলেকট্রন বিন্যাস থেকে গ্রুপ মিলিয়ে দেখালে ১।' },
      gha: { mark: 4, criteria: 'ভরের সীমাবদ্ধতা দেখালে ১; উদ্দীপকের দুই জোড়ায় পারমাণবিক সংখ্যার সমাধান দেখালে ১; ইলেকট্রন বিন্যাসের সাথে সম্পর্ক দেখালে ১; সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'চট্টগ্রাম বোর্ড স্ট্যান্ডার্ড মডেল',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // Topic 4.2: আধুনিক পর্যায় সারণির বৈশিষ্ট্য [top_ssc_chemistry_ch4_2]
  {
    id: 'q_chem_4_13',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'MCQ',
    stem: 'আধুনিক পর্যায় সারণিতে কয়টি পর্যায় ও কয়টি গ্রুপ রয়েছে?',
    options: [
      { id: 'opt_chem_4_13_a', text: '৭টি পর্যায় ও ১৮টি গ্রুপ', isCorrect: true },
      { id: 'opt_chem_4_13_b', text: '৮টি পর্যায় ও ১৮টি গ্রুপ', isCorrect: false },
      { id: 'opt_chem_4_13_c', text: '৭টি পর্যায় ও ৮টি গ্রুপ', isCorrect: false },
      { id: 'opt_chem_4_13_d', text: '৬টি পর্যায় ও ১৬টি গ্রুপ', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ৭টি পর্যায় ও ১৮টি গ্রুপ।',
      coreConcept: 'পর্যায় হলো আনুভূমিক সারি এবং গ্রুপ হলো খাড়া কলাম।',
      stepDerivation: 'সারণিতে বাম থেকে ডানে বিস্তৃত সারি ৭টি এবং ওপর থেকে নিচে খাড়া কলাম ১৮টি। প্রতিটি পর্যায় গ্রুপ ১ থেকে শুরু হয়ে গ্রুপ ১৮ পর্যন্ত বিস্তৃত।',
      distractorAnalysis: {
        opt_chem_4_13_b: 'পর্যায় ৮টি নয়, ৭টি; সর্বশেষ মৌল Og পর্যায় ৭-এ।',
        opt_chem_4_13_c: '৮টি খাড়া কলাম ছিল মেন্ডেলিফের সারণিতে; আধুনিক সারণিতে গ্রুপ ১৮টি।',
        opt_chem_4_13_d: 'পর্যায় ৬-এর পরেও পর্যায় ৭ আছে এবং গ্রুপ ১৬-এর পরে গ্রুপ ১৭ ও ১৮ আছে।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.২',
        pageNumber: 65,
      },
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_14',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'MCQ',
    stem: 'পর্যায় সারণির পর্যায় ১-এ কোন মৌলগুলো আছে?',
    options: [
      { id: 'opt_chem_4_14_a', text: 'শুধু H ও He', isCorrect: true },
      { id: 'opt_chem_4_14_b', text: 'Li থেকে Ne পর্যন্ত', isCorrect: false },
      { id: 'opt_chem_4_14_c', text: 'K থেকে Kr পর্যন্ত', isCorrect: false },
      { id: 'opt_chem_4_14_d', text: 'H, He, Li ও Be', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: শুধু H ও He।',
      coreConcept: '১ম পর্যায়টি হলো অতি সংক্ষিপ্ত পর্যায়, যাতে কেবল হাইড্রোজেন (₁H) ও হিলিয়াম (₂He) এই ২টি মৌল থাকে।',
      stepDerivation: '১ম প্রধান শক্তিস্তরে কেবল 1s অরবিটাল থাকায় এর সর্বোচ্চ ধারণক্ষমতা ২টি ইলেকট্রন, তাই মৌল সংখ্যাও মাত্র ২টি।',
      distractorAnalysis: {
        opt_chem_4_14_b: 'Li থেকে Ne পর্যন্ত ৮টি মৌল পর্যায় ২-এ।',
        opt_chem_4_14_c: 'K থেকে Kr পর্যন্ত ১৮টি মৌল পর্যায় ৪-এ।',
        opt_chem_4_14_d: 'Li ও Be-এর বাইরের শক্তিস্তর 2, তাই এরা পর্যায় ২-এর মৌল।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.২',
        pageNumber: 65,
      },
    },
    difficulty: 'EASY',
    boardSource: 'কুমিল্লা বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_15',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'MCQ',
    stem: '১৮টি করে মৌল থাকায় কোন দুটি পর্যায়কে “দীর্ঘ পর্যায়” বলা হয়?',
    options: [
      { id: 'opt_chem_4_15_a', text: 'পর্যায় ২ ও ৩', isCorrect: false },
      { id: 'opt_chem_4_15_b', text: 'পর্যায় ৪ ও ৫', isCorrect: true },
      { id: 'opt_chem_4_15_c', text: 'পর্যায় ৬ ও ৭', isCorrect: false },
      { id: 'opt_chem_4_15_d', text: 'পর্যায় ১ ও ২', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পর্যায় ৪ ও ৫।',
      coreConcept: 'পর্যায় ৪ ও ৫-এর প্রতিটিতে ১৮টি করে মৌল থাকায় এদেরকে যথাক্রমে প্রথম ও দ্বিতীয় দীর্ঘ পর্যায় বলা হয়।',
      stepDerivation: 'পর্যায় ৪-এ পটাশিয়াম (₁₉K) থেকে ক্রিপ্টন (₃₆Kr) পর্যন্ত ১৮টি এবং পর্যায় ৫-এ রুবিডিয়াম (₃₇Rb) থেকে জেনন (₅₄Xe) পর্যন্ত ১৮টি মৌল বিদ্যমান।',
      distractorAnalysis: {
        opt_chem_4_15_a: 'পর্যায় ২ ও ৩ হলো সংক্ষিপ্ত পর্যায় (৮টি করে মৌল)।',
        opt_chem_4_15_c: 'পর্যায় ৬ ও ৭ হলো অতি দীর্ঘ পর্যায় (৩২টি করে মৌল)।',
        opt_chem_4_15_d: 'পর্যায় ১ হলো অতি সংক্ষিপ্ত পর্যায় (২টি মৌল)।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.২',
        pageNumber: 65,
      },
    },
    difficulty: 'EASY',
    boardSource: 'যশোর বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_16',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'MCQ',
    stem: 'ল্যান্থানাইড ও অ্যাকটিনাইড সারিসহ গ্রুপ ৩-এ মোট কতটি মৌল রয়েছে?',
    options: [
      { id: 'opt_chem_4_16_a', text: '৪টি মৌল', isCorrect: false },
      { id: 'opt_chem_4_16_b', text: '১৮টি মৌল', isCorrect: false },
      { id: 'opt_chem_4_16_c', text: '৩২টি মৌল', isCorrect: true },
      { id: 'opt_chem_4_16_d', text: '১৪টি মৌল', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ৩২টি মৌল।',
      coreConcept: 'গ্রুপ ৩ হলো সবচেয়ে বড় গ্রুপ; এতে Sc, Y এবং ল্যান্থানাইড (১৫টি) ও অ্যাকটিনাইড (১৫টি) মিলিয়ে মোট ৩২টি মৌল রয়েছে।',
      stepDerivation: 'Sc ১টি, Y ১টি, ল্যান্থানাইড ১৫টি ও অ্যাকটিনাইড ১৫টি: 1 + 1 + 15 + 15 = 32।',
      distractorAnalysis: {
        opt_chem_4_16_a: 'গ্রুপ ৪ থেকে ১২ পর্যন্ত প্রতিটিতে ৪টি করে মৌল থাকে।',
        opt_chem_4_16_b: '১৮টি মৌল থাকে পর্যায় ৪ ও ৫-এ, কোনো গ্রুপে নয়।',
        opt_chem_4_16_d: '১৪ হলো f উপস্তরের সর্বোচ্চ ইলেকট্রন সংখ্যা, গ্রুপ ৩-এর মৌলের সংখ্যা নয়।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.২',
        pageNumber: 65,
      },
      proTipShortcut: 'গ্রুপ ৩ = ৩২টি মৌল (সবচেয়ে বেশি মৌল ধারণকারী গ্রুপ)।',
    },
    difficulty: 'HARD',
    boardSource: 'সিলেট বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_17',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'MCQ',
    stem: 'পর্যায় সারণিতে ল্যান্থানাইড সারির মৌলগুলোর পারমাণবিক সংখ্যা কত থেকে কত?',
    options: [
      { id: 'opt_chem_4_17_a', text: '৫৭ থেকে ৭১', isCorrect: true },
      { id: 'opt_chem_4_17_b', text: '৮৯ থেকে ১০৩', isCorrect: false },
      { id: 'opt_chem_4_17_c', text: '৫৫ থেকে ৮৬', isCorrect: false },
      { id: 'opt_chem_4_17_d', text: '২১ থেকে ৩০', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ৫৭ থেকে ৭১।',
      coreConcept: 'ল্যান্থানাম (₅₇La) থেকে লুটেসিয়াম (₇₁Lu) পর্যন্ত মোট ১৫টি মৌল ল্যান্থানাইড সারিভুক্ত।',
      stepDerivation: '71 − 57 + 1 = 15। এই ১৫টি মৌল পর্যায় ৬ ও গ্রুপ ৩-এর অংশ।',
      distractorAnalysis: {
        opt_chem_4_17_b: '৮৯ থেকে ১০৩ পর্যন্ত মৌলগুলো অ্যাকটিনাইড সারির।',
        opt_chem_4_17_c: '৫৫ থেকে ৮৬ পর্যন্ত পুরো পর্যায় ৬; ল্যান্থানাইড তার একটি অংশ মাত্র।',
        opt_chem_4_17_d: '২১ থেকে ৩০ (Sc থেকে Zn) পর্যায় ৪-এর d-ব্লক মৌল।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.২',
        pageNumber: 65,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'বরিশাল বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_18',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'MCQ',
    stem: 'পর্যায় সারণির গ্রুপ ৪ থেকে গ্রুপ ১২ পর্যন্ত প্রতিটি গ্রুপে কতটি করে মৌল অবস্থান করে?',
    options: [
      { id: 'opt_chem_4_18_a', text: '২টি করে', isCorrect: false },
      { id: 'opt_chem_4_18_b', text: '৪টি করে', isCorrect: true },
      { id: 'opt_chem_4_18_c', text: '৬টি করে', isCorrect: false },
      { id: 'opt_chem_4_18_d', text: '৮টি করে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ৪টি করে।',
      coreConcept: 'গ্রুপ ৪ থেকে ১২ পর্যন্ত প্রতিটিতে পর্যায় ৪, ৫, ৬ ও ৭-এর ১টি করে মোট ৪টি মৌল থাকে।',
      stepDerivation: 'পর্যায় ১, ২ ও ৩-এ d উপস্তরে ইলেকট্রন ঢোকে না, তাই গ্রুপ ৪ থেকে ১২ শুরু হয় পর্যায় ৪ থেকে। পর্যায় ৪, ৫, ৬ ও ৭ থেকে একটি করে মোট ৪টি মৌল প্রতিটি গ্রুপে থাকে।',
      distractorAnalysis: {
        opt_chem_4_18_a: 'কোনো গ্রুপেই মাত্র ২টি মৌল নেই; ২টি মৌল আছে পর্যায় ১-এ।',
        opt_chem_4_18_c: '৬টি করে মৌল থাকে গ্রুপ ১৩ থেকে ১৭ পর্যন্ত।',
        opt_chem_4_18_d: '৮টি করে মৌল কোনো গ্রুপে থাকে না।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.২',
        pageNumber: 65,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'দিনাজপুর বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_19',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'MCQ',
    stem: 'এ পর্যন্ত আবিষ্কৃত ১১৮টি মৌলের মধ্যে কতটি প্রকৃতিতে পাওয়া যায়?',
    options: [
      { id: 'opt_chem_4_29_a', text: '৯২টি', isCorrect: false },
      { id: 'opt_chem_4_29_b', text: '৯৮টি', isCorrect: true },
      { id: 'opt_chem_4_29_c', text: '১০৫টি', isCorrect: false },
      { id: 'opt_chem_4_29_d', text: '১১৮টি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ৯৮টি।',
      coreConcept: '১১৮টি মৌলের মধ্যে ৯৮টি প্রকৃতিতে পাওয়া যায়, বাকিগুলো গবেষণাগারে তৈরি।',
      stepDerivation: 'পাঠ্যবইয়ের তৃতীয় অধ্যায়ে সংখ্যাটি দেওয়া আছে। কৃত্রিম মৌল 118 − 98 = 20টি। চতুর্থ অধ্যায়েও বলা হয়েছে, বেশির ভাগ মৌল প্রকৃতিতে পাওয়া যায় এবং কিছু মৌল ল্যাবরেটরিতে তৈরি।',
      distractorAnalysis: {
        opt_chem_4_29_a: '৯২ হলো ইউরেনিয়ামের পারমাণবিক সংখ্যা। পাঠ্যবইয়ে প্রকৃতিতে পাওয়া মৌলের সংখ্যা দেওয়া আছে ৯৮।',
        opt_chem_4_29_c: '১০৫টি নয়; পাঠ্যবই অনুযায়ী কৃত্রিম মৌল ২০টি, তাই প্রাকৃতিক মৌল 118 − 20 = 98টি।',
        opt_chem_4_29_d: '১১৮টি হলো আবিষ্কৃত মোট মৌল; এর সব প্রকৃতিতে পাওয়া যায় না।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'তৃতীয় অধ্যায়: পদার্থের গঠন · ৩.১',
        pageNumber: 37,
      },
    },
    difficulty: 'EASY',
    boardSource: 'ময়মনসিংহ বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_20',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'MCQ',
    stem: 'পর্যায় ৭-এর শেষ মৌল কোনটি?',
    options: [
      { id: 'opt_chem_4_20_a', text: 'ওগানেসন (Og, 118)', isCorrect: true },
      { id: 'opt_chem_4_20_b', text: 'টেনেসিন (Ts, 117)', isCorrect: false },
      { id: 'opt_chem_4_20_c', text: 'রেডন (Rn, 86)', isCorrect: false },
      { id: 'opt_chem_4_20_d', text: 'ফ্রানসিয়াম (Fr, 87)', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ওগানেসন (Og, 118)।',
      coreConcept: 'পর্যায় সারণির সর্বশেষ ১১৮তম মৌল হলো ওগানেসন (Og), যা ৭ম পর্যায় ও ১৮ নং গ্রুপে অবস্থিত।',
      stepDerivation: 'পর্যায় ৭ শুরু হয় ফ্রানসিয়াম (87) দিয়ে এবং শেষ হয় ওগানেসন (118) দিয়ে। Og গ্রুপ ১৮-তে থাকায় একে নিষ্ক্রিয় গ্যাসের তালিকায় রাখা হয়। এটি ল্যাবরেটরিতে তৈরি।',
      distractorAnalysis: {
        opt_chem_4_20_b: 'টেনেসিন (Ts) হলো ১১৭ নং মৌল (হ্যালোজেন গ্রুপ)।',
        opt_chem_4_20_c: 'রেডন (Rn) হলো ৬ষ্ঠ পর্যায়ের শেষ মৌল।',
        opt_chem_4_20_d: 'ফ্রানসিয়াম (Fr) হলো ৭ম পর্যায়ের প্রথম মৌল।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.২',
        pageNumber: 63,
      },
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_21',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'MCQ',
    stem: 'ল্যান্থানাইড ও অ্যাকটিনাইড সারিকে মূল সারণির নিচে আলাদা রাখা হয় কেন?',
    options: [
      { id: 'opt_chem_4_21_a', text: 'এদের কোনো নির্দিষ্ট পর্যায় ও গ্রুপ নেই বলে', isCorrect: false },
      { id: 'opt_chem_4_21_b', text: 'সারণিকে সুন্দর ও গোছানোভাবে দেখানোর জন্য', isCorrect: true },
      { id: 'opt_chem_4_21_c', text: 'এরা সবাই কৃত্রিমভাবে তৈরি মৌল বলে', isCorrect: false },
      { id: 'opt_chem_4_21_d', text: 'এরা মূল সারণির মৌলের পরে আবিষ্কৃত বলে', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সারণিকে সুন্দর ও গোছানোভাবে দেখানোর জন্য।',
      coreConcept: 'মূল ছকে বসালে গ্রুপ ৩-এর একেকটি ঘরে ১৫টি করে মৌল দিতে হতো।',
      stepDerivation: 'এতে সারণি অনেক চওড়া ও এলোমেলো দেখাত। তাই এদের নিচে দুটি আলাদা সারিতে রাখা হয়েছে, যদিও এরা পর্যায় ৬ ও ৭-এরই মৌল।',
      distractorAnalysis: {
        opt_chem_4_21_a: 'এদের নির্দিষ্ট অবস্থান আছে: পর্যায় ৬ ও ৭ এবং গ্রুপ ৩।',
        opt_chem_4_21_c: 'Ce, Th, U সহ অনেকগুলোই প্রকৃতিতে পাওয়া যায়।',
        opt_chem_4_21_d: 'কবে আবিষ্কৃত হয়েছে, তার ওপর সারণিতে অবস্থান নির্ভর করে না।',
      },
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.৫',
        pageNumber: 70,
      },
    },
    difficulty: 'MEDIUM',
    boardSource: 'রাজশাহী বোর্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_22',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'CQ_CREATIVE',
    stem: 'শিক্ষক পর্যায় সারণির পোস্টার দেখিয়ে বললেন, “এখানে ১১৮টি মৌলকে ৭টি পর্যায় ও ১৮টি গ্রুপে সাজানো হয়েছে। তবে নিচে আলাদা দুটি সারি দেখতে পাচ্ছ।” তানভীর জিজ্ঞেস করল, “স্যার, ওই দুই সারির মৌলগুলো কি মূল সারণির অংশ নয়? তাহলে নিচে কেন?”',
    options: null,
    explanation: {
      directAnswer: 'পর্যায় ৬ ও ৭-এর প্রতিটিতে ৩২টি মৌল আছে, যার মধ্যে নিচে দেখানো ১৫টি করে মৌলও পড়ে। এরা মূল সারণিরই অংশ; শুধু সারণিকে সুন্দর ও ব্যবহারযোগ্য রাখতে নিচে দেখানো হয়।',
      coreConcept: 'আধুনিক পর্যায় সারণির গঠন এবং ল্যান্থানাইড ও অ্যাকটিনাইড সারির অবস্থান।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.২',
        pageNumber: 65,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '৭টি পর্যায় ও ১৮টি গ্রুপ, দুটিই লিখলে ১।' },
      kha: { mark: 2, criteria: 'মৌলের সংখ্যা মাত্র ২টি লিখলে ১; প্রথম শক্তিস্তরে সর্বোচ্চ ২টি ইলেকট্রন ধরে, এ কারণ দিলে ১।' },
      ga: { mark: 3, criteria: 'দুটি পর্যায়ের বিস্তার লিখলে ১; ব্লকভিত্তিক সংখ্যা ছকে দেখালে ১; যোগফল 32 মিলিয়ে দেখালে ১।' },
      gha: { mark: 4, criteria: 'এদের প্রকৃত পর্যায় ও গ্রুপ লিখলে ১; আলাদা রাখার কারণ লিখলে ১; আলাদা রাখার অসুবিধা বা বিপক্ষ যুক্তি লিখলে ১; তানভীরের প্রশ্নের স্পষ্ট উত্তর দিলে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'সৃজনশীল মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_23',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'CQ_CREATIVE',
    stem: `পর্যায় সারণির তিনটি অংশ:
- সারি X: K (19) থেকে Kr (36)
- সারি Y: Cs (55) থেকে Rn (86)
- স্তম্ভ Z: He, Ne, Ar, Kr, Xe, Rn, Og`,
    options: null,
    explanation: {
      directAnswer: 'X-এ ১৮টি ও Y-এ ৩২টি মৌল; পার্থক্য ১৪টি আসে 4f উপস্তর পূরণ হওয়া থেকে। Z-এর মৌলগুলোর বাইরের স্তর পূর্ণ থাকায় এরা সাধারণত যৌগ গঠন করে না, তাই নিষ্ক্রিয় গ্যাস।',
      coreConcept: 'পর্যায়ে মৌলের সংখ্যার সাথে উপস্তরের ধারণক্ষমতার সম্পর্ক এবং নিষ্ক্রিয় গ্যাসের বৈশিষ্ট্য।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.২',
        pageNumber: 65,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '৯৮টি লিখলে ১।' },
      kha: { mark: 2, criteria: 'Sc ও Y ছাড়াও দুই সারির মৌল গ্রুপ ৩-এ পড়ে, তা লিখলে ১; 1 + 1 + 15 + 15 = 32 দেখালে ১।' },
      ga: { mark: 3, criteria: 'X ও Y-এর মৌলের সংখ্যা হিসাব করলে ১; কোন কোন উপস্তর পূরণ হয় তা লিখলে ১; ১৪টির পার্থক্যের কারণ 4f দেখালে ১।' },
      gha: { mark: 4, criteria: 'Z-কে গ্রুপ ১৮ হিসেবে শনাক্ত করলে ১; বাইরের স্তরের বিন্যাস দেখালে ১; ইলেকট্রন আদান-প্রদান ও ভাগাভাগি না করার কারণ লিখলে ১; নামকরণের সিদ্ধান্তে ১।' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'দিনাজপুর বোর্ড স্ট্যান্ডার্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_4_24',
    topicId: 'top_ssc_chemistry_ch4_2',
    type: 'CQ_CREATIVE',
    stem: `শিক্ষক বোর্ডে লিখলেন:

| গ্রুপ | মৌলের সংখ্যা |
|---|---|
| ১ | ৭ |
| ২ | ৬ |
| ৩ | ৩২ |
| ৪ থেকে ১২ | প্রতিটিতে ৪ |
| ১৩ থেকে ১৭ | প্রতিটিতে ৬ |

এরপর তিনি শিক্ষার্থীদের বিভিন্ন গ্রুপে মৌলের সংখ্যা সমান না হওয়ার কারণ খুঁজতে বললেন।`,
    options: null,
    explanation: {
      directAnswer: 'গ্রুপ ১-এ হাইড্রোজেন থাকায় সেখানে গ্রুপ ২-এর চেয়ে একটি মৌল বেশি। কোন পর্যায় থেকে s, p, d বা f উপস্তর পূরণ শুরু হয়, তার ওপরই প্রতিটি গ্রুপে মৌলের সংখ্যা নির্ভর করে।',
      coreConcept: 'উপস্তর পূরণের ক্রম এবং গ্রুপে মৌলের সংখ্যা।',
      textbookCitation: {
        bookTitle: BOOK,
        chapterName: 'চতুর্থ অধ্যায়: পর্যায় সারণি · ৪.২',
        pageNumber: 65,
      },
    },
    cqRubric: {
      ka: { mark: 1, criteria: 'পারমাণবিক সংখ্যা 89 থেকে 103 এবং ১৫টি, দুটিই লিখলে ১।' },
      kha: { mark: 2, criteria: 'গ্রুপগুলো পর্যায় ৪ থেকে শুরু হওয়ার কথা লিখলে ১; d উপস্তরের কারণ দিলে ১।' },
      ga: { mark: 3, criteria: 'দুই গ্রুপের মৌলের তালিকা দিলে ১; পর্যায় ১-এ কেবল H থাকার কথা লিখলে ১; He গ্রুপ ২-এ না থাকার কারণ লিখলে ১।' },
      gha: { mark: 4, criteria: 's, p, d ও f-ব্লকের গ্রুপ চিহ্নিত করলে ১; প্রতিটি কোন পর্যায়ে শুরু তা দেখালে ১; ছকের সংখ্যার সাথে মেলালে ১; সিদ্ধান্তে ১।' },
    },
    difficulty: 'HARD',
    boardSource: 'যশোর বোর্ড স্ট্যান্ডার্ড',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
