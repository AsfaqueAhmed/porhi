import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

const BOOK = 'রসায়ন (নবম-দশম শ্রেণি, NCTB 2026)';

export const chemistryChapter7QuestionsBatch2: QuestionData[] = [
  // =========================================================================
  // Topic 7.3: জারণ-বিজারণ ও নন-রেডক্স বিক্রিয়া [top_ssc_chemistry_ch7_3]
  // =========================================================================
  {
    id: 'q_chem_7_25',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'MCQ',
    stem: 'ইলেকট্রনীয় ধারণা অনুযায়ী জারণ কোনটি?',
    options: [
      { id: 'opt_chem_7_25_a', text: 'ইলেকট্রন গ্রহণ', isCorrect: false },
      { id: 'opt_chem_7_25_b', text: 'ইলেকট্রন ত্যাগ', isCorrect: true },
      { id: 'opt_chem_7_25_c', text: 'ধনাত্মক চার্জ কমা', isCorrect: false },
      { id: 'opt_chem_7_25_d', text: 'জারণ সংখ্যা কমা', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: ইলেকট্রন ত্যাগ।',
      coreConcept: 'ইলেকট্রন ত্যাগ = জারণ; ইলেকট্রন গ্রহণ = বিজারণ।',
      stepDerivation: 'Na → Na⁺ + e⁻ বিক্রিয়ায় Na একটি ইলেকট্রন ত্যাগ করে, ফলে জারণ সংখ্যা 0 থেকে +1 হয়। আবার Fe²⁺ → Fe³⁺ + e⁻ বিক্রিয়ায় ধনাত্মক চার্জ 2 থেকে 3 হয়। দুটিই জারণ।',
      distractorAnalysis: {
        opt_chem_7_25_a: 'ইলেকট্রন গ্রহণ হলো বিজারণ।',
        opt_chem_7_25_c: 'ইলেকট্রন ত্যাগে ধনাত্মক চার্জ বাড়ে; কমলে তা বিজারণ।',
        opt_chem_7_25_d: 'জারণে জারণ সংখ্যা বাড়ে; কমলে তা বিজারণ।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 148 },
      proTipShortcut: 'জারণে জারণ সংখ্যা বাড়ে, বিজারণে কমে।',
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড ২০২২',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_26',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'MCQ',
    stem: '2FeCl₂ + Cl₂ → 2FeCl₃ বিক্রিয়ায় বিজারক কোনটি?',
    options: [
      { id: 'opt_chem_7_26_a', text: 'Cl₂', isCorrect: false },
      { id: 'opt_chem_7_26_b', text: 'FeCl₂', isCorrect: true },
      { id: 'opt_chem_7_26_c', text: 'FeCl₃', isCorrect: false },
      { id: 'opt_chem_7_26_d', text: 'Fe³⁺', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: FeCl₂।',
      coreConcept: 'যে বিক্রিয়ক ইলেকট্রন ত্যাগ করে সেটি বিজারক।',
      stepDerivation: 'জারণ: 2Fe²⁺ → 2Fe³⁺ + 2e⁻ (Fe-এর জারণ সংখ্যা +2 থেকে +3)। বিজারণ: Cl₂ + 2e⁻ → 2Cl⁻ (Cl-এর জারণ সংখ্যা 0 থেকে −1)। FeCl₂-এর Fe²⁺ ইলেকট্রন দিয়েছে, তাই FeCl₂ বিজারক এবং Cl₂ জারক।',
      distractorAnalysis: {
        opt_chem_7_26_a: 'Cl₂ ইলেকট্রন গ্রহণ করে নিজে বিজারিত হয়, তাই এটি জারক।',
        opt_chem_7_26_c: 'FeCl₃ উৎপাদ; জারক ও বিজারক বিক্রিয়কের মধ্যেই থাকে।',
        opt_chem_7_26_d: 'Fe³⁺ জারণের পর তৈরি আয়ন, বিক্রিয়ক নয়।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 152 },
      proTipShortcut: 'যার জারণ সংখ্যা বাড়ে সে বিজারক।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'রাজশাহী বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_27',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'MCQ',
    stem: 'নিচের কোনটি নন-রেডক্স বিক্রিয়া?',
    options: [
      { id: 'opt_chem_7_27_a', text: 'Zn + H₂SO₄ → ZnSO₄ + H₂', isCorrect: false },
      { id: 'opt_chem_7_27_b', text: 'AgNO₃ + NaCl → AgCl + NaNO₃', isCorrect: true },
      { id: 'opt_chem_7_27_c', text: '2Na + Cl₂ → 2NaCl', isCorrect: false },
      { id: 'opt_chem_7_27_d', text: 'C + O₂ → CO₂', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: AgNO₃ + NaCl → AgCl + NaNO₃।',
      coreConcept: 'নন-রেডক্স বিক্রিয়ায় ইলেকট্রন আদান-প্রদান হয় না, তাই কারও জারণ সংখ্যা বদলায় না।',
      stepDerivation: 'NaCl(aq) + AgNO₃(aq) → AgCl(s)↓ + NaNO₃(aq)। দুই পাশেই Ag +1, N +5, O −2, Na +1 ও Cl −1। শুধু Ag⁺ ও Cl⁻ মিলে অদ্রবণীয় AgCl হয়েছে। তাই এটি নন-রেডক্স (অধঃক্ষেপণ) বিক্রিয়া।',
      distractorAnalysis: {
        opt_chem_7_27_a: 'Zn 0 থেকে +2 এবং H +1 থেকে 0 হয়, তাই রেডক্স।',
        opt_chem_7_27_c: 'Na 0 থেকে +1 এবং Cl 0 থেকে −1 হয়, তাই রেডক্স।',
        opt_chem_7_27_d: 'C 0 থেকে +4 এবং O 0 থেকে −2 হয়, তাই রেডক্স।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 155 },
      proTipShortcut: 'কোনো পাশে মুক্ত মৌল থাকলে আগে রেডক্স সন্দেহ করো।',
    },
    difficulty: 'EASY',
    boardSource: 'যশোর বোর্ড ২০২২',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_28',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'MCQ',
    stem: 'তীব্র এসিড ও তীব্র ক্ষারের প্রশমন বিক্রিয়ার প্রকৃত সমীকরণ কোনটি?',
    options: [
      { id: 'opt_chem_7_28_a', text: 'Na⁺ + Cl⁻ → NaCl', isCorrect: false },
      { id: 'opt_chem_7_28_b', text: 'H⁺ + OH⁻ → H₂O', isCorrect: true },
      { id: 'opt_chem_7_28_c', text: '2H₂ + O₂ → 2H₂O', isCorrect: false },
      { id: 'opt_chem_7_28_d', text: 'H₂O → H⁺ + OH⁻', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: H⁺ + OH⁻ → H₂O।',
      coreConcept: 'এসিডের H⁺ ও ক্ষারের OH⁻ মিলে পানি হয়; বাকি আয়নগুলো দর্শক।',
      stepDerivation: 'H⁺ + Cl⁻ + Na⁺ + OH⁻ → Na⁺ + Cl⁻ + H₂O। দুই পাশ থেকে দর্শক আয়ন Na⁺ ও Cl⁻ বাদ দিলে থাকে H⁺ + OH⁻ → H₂O; ΔH = −57.34 kJ।',
      distractorAnalysis: {
        opt_chem_7_28_a: 'Na⁺ ও Cl⁻ দর্শক আয়ন; দ্রবণে আয়ন হিসেবেই থাকে, বিক্রিয়া করে না।',
        opt_chem_7_28_c: 'এটি হাইড্রোজেনের দহন, প্রশমন নয়।',
        opt_chem_7_28_d: 'এটি প্রশমনের উল্টো; এতে পানি ভেঙে আয়ন হয়।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 154 },
      proTipShortcut: 'দুই পাশে একই থাকা আয়ন বাদ দাও; যা থাকে তাই প্রকৃত সমীকরণ।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'কুমিল্লা বোর্ড ২০২৩',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_29',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'MCQ',
    stem: 'নিচের কোনটি আর্দ্র বিশ্লেষণ বিক্রিয়া?',
    options: [
      { id: 'opt_chem_7_29_a', text: 'CuSO₄ + 5H₂O → CuSO₄·5H₂O', isCorrect: false },
      { id: 'opt_chem_7_29_b', text: 'SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl', isCorrect: true },
      { id: 'opt_chem_7_29_c', text: 'CaCl₂ + 6H₂O → CaCl₂·6H₂O', isCorrect: false },
      { id: 'opt_chem_7_29_d', text: '2H₂O → 2H₂ + O₂', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl।',
      coreConcept: 'আর্দ্র বিশ্লেষণে পানি বিক্রিয়ক হিসেবে অন্য যৌগের সাথে বিক্রিয়া করে নতুন যৌগ তৈরি করে।',
      stepDerivation: 'SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl বিক্রিয়ায় পানির অণু ভেঙে OH অংশ Si-এর সাথে এবং H অংশ Cl-এর সাথে যুক্ত হয়। ফলে দুটি নতুন যৌগ হয়।',
      distractorAnalysis: {
        opt_chem_7_29_a: 'পানির অণু অটুট অবস্থায় কেলাসে যুক্ত হয়, তাই এটি পানিযোজন।',
        opt_chem_7_29_c: 'এটিও পানিযোজন; ৬ অণু পানি কেলাস পানি হিসেবে থাকে।',
        opt_chem_7_29_d: 'এটি পানির তড়িৎবিশ্লেষণ বা বিয়োজন; অন্য কোনো যৌগ বিক্রিয়ায় নেই।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.৩', pageNumber: 156 },
      proTipShortcut: 'পানি ভাঙলে আর্দ্র বিশ্লেষণ; পানি অটুট থেকে জুড়লে পানিযোজন।',
    },
    difficulty: 'HARD',
    boardSource: 'দিনাজপুর বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_30',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'MCQ',
    stem: 'CuSO₄·5H₂O যৌগে যুক্ত ৫ অণু পানিকে কী বলে?',
    options: [
      { id: 'opt_chem_7_30_a', text: 'ভারী পানি', isCorrect: false },
      { id: 'opt_chem_7_30_b', text: 'কেলাস পানি', isCorrect: true },
      { id: 'opt_chem_7_30_c', text: 'খর পানি', isCorrect: false },
      { id: 'opt_chem_7_30_d', text: 'পাতিত পানি', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: কেলাস পানি।',
      coreConcept: 'কেলাস গঠনের সময় আয়নিক যৌগের সাথে যে কয়টি পানির অণু যুক্ত হয় তাদের কেলাস পানি বলে।',
      stepDerivation: 'CuSO₄ + 5H₂O → CuSO₄·5H₂O। প্রতি অণু CuSO₄-এর সাথে ৫ অণু পানি যুক্ত হয়ে পেন্টা হাইড্রেট কপার সালফেট বা তুঁতে হয়। বিক্রিয়াটির নাম পানিযোজন; এতে ইলেকট্রন আদান-প্রদান হয় না।',
      distractorAnalysis: {
        opt_chem_7_30_a: 'ভারী পানি হলো D₂O, যাতে হাইড্রোজেনের আইসোটোপ ডিউটেরিয়াম থাকে।',
        opt_chem_7_30_c: 'খর পানিতে Ca²⁺ ও Mg²⁺ লবণ দ্রবীভূত থাকে।',
        opt_chem_7_30_d: 'পাতিত পানি পাতন করে পাওয়া বিশুদ্ধ তরল পানি।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.৩', pageNumber: 156 },
      proTipShortcut: 'সংকেতে “·nH₂O” থাকলে তা কেলাস পানি।',
    },
    difficulty: 'EASY',
    boardSource: 'বরিশাল বোর্ড ২০২৩',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_31',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'MCQ',
    stem: 'H₂S + Cl₂ → 2HCl + S বিক্রিয়ায় কোনটি জারিত হয়েছে?',
    options: [
      { id: 'opt_chem_7_31_a', text: 'Cl₂', isCorrect: false },
      { id: 'opt_chem_7_31_b', text: 'H₂S', isCorrect: true },
      { id: 'opt_chem_7_31_c', text: 'HCl', isCorrect: false },
      { id: 'opt_chem_7_31_d', text: 'S', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: H₂S।',
      coreConcept: 'যে বিক্রিয়কের কোনো মৌলের জারণ সংখ্যা বাড়ে সেটি জারিত হয়।',
      stepDerivation: 'H₂S-এ S: (+1) × 2 + x = 0, তাই x = −2। উৎপাদে মুক্ত S-এর জারণ সংখ্যা 0। −2 থেকে 0 হওয়া মানে বৃদ্ধি, অর্থাৎ S²⁻ → S + 2e⁻। তাই H₂S জারিত হয়েছে এবং এটি বিজারক।',
      distractorAnalysis: {
        opt_chem_7_31_a: 'Cl-এর জারণ সংখ্যা 0 থেকে −1 হয়েছে, অর্থাৎ Cl₂ বিজারিত হয়েছে।',
        opt_chem_7_31_c: 'HCl উৎপাদ; জারিত হয় বিক্রিয়ক।',
        opt_chem_7_31_d: 'S জারণের পর পাওয়া উৎপাদ, বিক্রিয়ক নয়।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 148 },
      proTipShortcut: 'সংখ্যারেখায় −2 থেকে 0 মানে ডানে যাওয়া, অর্থাৎ বৃদ্ধি বা জারণ।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'চট্টগ্রাম বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_32',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'MCQ',
    stem: '1000 atm চাপ ও 200°C তাপমাত্রায় O₂-এর উপস্থিতিতে ইথিলিনের অসংখ্য অণু যুক্ত হয়ে পলিথিন হয়। এটি কোন ধরনের বিক্রিয়া?',
    options: [
      { id: 'opt_chem_7_32_a', text: 'সমাণুকরণ', isCorrect: false },
      { id: 'opt_chem_7_32_b', text: 'পলিমারকরণ', isCorrect: true },
      { id: 'opt_chem_7_32_c', text: 'আর্দ্র বিশ্লেষণ', isCorrect: false },
      { id: 'opt_chem_7_32_d', text: 'পানিযোজন', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: পলিমারকরণ।',
      coreConcept: 'অসংখ্য ছোট মনোমার অণু যুক্ত হয়ে বৃহৎ পলিমার অণু গঠন করাই পলিমারকরণ।',
      stepDerivation: 'n(CH₂=CH₂) → (–CH₂–CH₂–)ₙ। ইথিলিন মনোমার এবং পলিথিন পলিমার। O₂ এখানে প্রভাবক, আর n দিয়ে ইথিলিনের অসংখ্য অণুর সংখ্যা বোঝায়।',
      distractorAnalysis: {
        opt_chem_7_32_a: 'সমাণুকরণে একটি অণুই পুনর্বিন্যস্ত হয়; আণবিক সংকেত একই থাকে।',
        opt_chem_7_32_c: 'এখানে পানি বিক্রিয়ক নয়।',
        opt_chem_7_32_d: 'এখানে কোনো কেলাসে পানি যুক্ত হয় না।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.৩', pageNumber: 157 },
      proTipShortcut: 'মনোমার → পলিমার হলে পলিমারকরণ।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_33',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'MCQ',
    stem: 'অ্যামোনিয়াম সায়ানেটকে তাপ দিলে ইউরিয়া হয়। এটি কোন ধরনের বিক্রিয়া?',
    options: [
      { id: 'opt_chem_7_33_a', text: 'প্রতিস্থাপন', isCorrect: false },
      { id: 'opt_chem_7_33_b', text: 'সমাণুকরণ', isCorrect: true },
      { id: 'opt_chem_7_33_c', text: 'দহন', isCorrect: false },
      { id: 'opt_chem_7_33_d', text: 'বিয়োজন', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: সমাণুকরণ।',
      coreConcept: 'একই আণবিক সংকেতের এক সমাণু থেকে আরেক সমাণু তৈরি হওয়াই সমাণুকরণ।',
      stepDerivation: 'NH₄CNO → H₂N–CO–NH₂ (তাপে)। দুটিরই আণবিক সংকেত H₄N₂CO, কিন্তু গঠন ভিন্ন। কোনো পরমাণু যোগ বা বাদ যায়নি, শুধু বিন্যাস বদলেছে।',
      distractorAnalysis: {
        opt_chem_7_33_a: 'এক মৌল অন্য মৌলকে সরায়নি।',
        opt_chem_7_33_c: 'অক্সিজেনে পোড়ানো হয়নি।',
        opt_chem_7_33_d: 'যৌগটি ভেঙে একাধিক পদার্থ হয়নি; উৎপাদ একটিই।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.৩', pageNumber: 157 },
      proTipShortcut: 'পরমাণু একই, সাজানো ভিন্ন: সমাণুকরণ।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'ময়মনসিংহ বোর্ড ২০২৩',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_34',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'CQ_CREATIVE',
    stem: `শিক্ষক ক্লাসে বললেন, “জারণ ও বিজারণ কখনো আলাদাভাবে ঘটতে পারে না; এরা যুগপৎ ঘটে।” তিনি বোর্ডে দুটি বিক্রিয়া লিখলেন:

বিক্রিয়া-১: Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)

বিক্রিয়া-২: HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)`,
    options: null,
    explanation: {
      directAnswer: 'বিক্রিয়া-১-এ Zn ২টি ইলেকট্রন ত্যাগ করে এবং Cu²⁺ সেই ২টিই গ্রহণ করে, তাই জারণ ও বিজারণ একসঙ্গে ঘটে। শিক্ষকের উক্তি সঠিক। বিক্রিয়া-২ নন-রেডক্স প্রশমন।',
      coreConcept: 'ইলেকট্রন ত্যাগ ও গ্রহণ একে অন্যের ওপর নির্ভরশীল, তাই জারণ-বিজারণ যুগপৎ ঘটে।',
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 151 },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '“যে বিক্রিয়ক ইলেকট্রন ত্যাগ করে” উল্লেখ করলে ১' },
      kha: { mark: 2, criteria: 'H, Cl, Na, O-এর জারণ সংখ্যা দুই পাশে দেখালে ১; পরিবর্তন নেই বলে নন-রেডক্স বললে ১' },
      ga: { mark: 3, criteria: 'জারণ অর্ধবিক্রিয়া ১; বিজারণ অর্ধবিক্রিয়া ১; যোগ করে মূল আয়নিক সমীকরণ ১' },
      gha: { mark: 4, criteria: 'ইলেকট্রন ত্যাগের বিশ্লেষণ ১; গ্রহণের বিশ্লেষণ ১; একটি ছাড়া অন্যটি না ঘটার যুক্তি ১; উক্তির যথার্থতা ১' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'ঢাকা বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_35',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'CQ_CREATIVE',
    stem: `পরীক্ষাগারে দুটি টেস্টটিউবে নিচের পরীক্ষা করা হলো।

**টেস্টটিউব-A:** বর্ণহীন AgNO₃ দ্রবণে সামান্য NaCl দ্রবণ যোগ করতেই সাদা অধঃক্ষেপ পড়ল।

**টেস্টটিউব-B:** হালকা সবুজ FeCl₂ দ্রবণে ক্লোরিন গ্যাস চালনা করায় দ্রবণটি হলদে-বাদামি হলো।`,
    options: null,
    explanation: {
      directAnswer: 'A-তে Ag⁺ ও Cl⁻ মিলে অদ্রবণীয় AgCl হয়েছে; এটি নন-রেডক্স অধঃক্ষেপণ। B-তে Fe-এর জারণ সংখ্যা +2 থেকে +3 হয়েছে; FeCl₂ বিজারক, Cl₂ জারক, তাই এটি রেডক্স।',
      coreConcept: 'অধঃক্ষেপণে সাধারণত শুধু আয়ন মিলিত হয়; রেডক্সে জারণ সংখ্যা বদলায়।',
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 155 },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '“দ্রবণে উপস্থিত” ও “বিক্রিয়ায় অংশ নেয় না” উল্লেখ করলে ১' },
      kha: { mark: 2, criteria: 'অধঃক্ষেপণে আয়ন মিলে অদ্রবণীয় যৌগ হওয়া ১; জারণ সংখ্যা অপরিবর্তিত থাকা ১' },
      ga: { mark: 3, criteria: 'অধঃক্ষেপ AgCl শনাক্ত ১; পূর্ণ সমীকরণ ১; দর্শক আয়ন বাদ দিয়ে প্রকৃত সমীকরণ ১' },
      gha: { mark: 4, criteria: 'সমতাকৃত সমীকরণ ১; Fe ও Cl-এর জারণ সংখ্যা নির্ণয় ১; অর্ধবিক্রিয়া ১; জারক-বিজারক চিহ্নিত করে সিদ্ধান্ত ১' },
    },
    difficulty: 'HARD',
    boardSource: 'যশোর বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_36',
    topicId: 'top_ssc_chemistry_ch7_3',
    type: 'CQ_CREATIVE',
    stem: `নিচের বিক্রিয়া দুটি দেখো:

(i) SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl

(ii) CuSO₄ + 5H₂O → CuSO₄·5H₂O

নাবিল বলল, “দুটি বিক্রিয়াতেই পানি যুক্ত হয়েছে, তাই দুটিই একই ধরনের বিক্রিয়া।”`,
    options: null,
    explanation: {
      directAnswer: '(i)-এ পানির অণু ভেঙে নতুন যৌগ হয়েছে, তাই আর্দ্র বিশ্লেষণ। (ii)-এ পানির অণু অটুট থেকে কেলাসে যুক্ত হয়েছে, তাই পানিযোজন। নাবিলের কথা সঠিক নয়।',
      coreConcept: 'আর্দ্র বিশ্লেষণে পানি ভাঙে; পানিযোজনে পানির অণু অটুট থেকে কেলাস পানি হয়।',
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.৩', pageNumber: 156 },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '“কেলাস গঠনের জন্য যুক্ত” ও “পানির অণু” উল্লেখ করলে ১' },
      kha: { mark: 2, criteria: 'নীল থেকে সাদা হওয়া ও পানি চলে যাওয়া ১; সমীকরণ ১' },
      ga: { mark: 3, criteria: 'পানি বিক্রিয়ক হিসেবে কাজ করে ১; OH ও H অংশ কোথায় যায় ১; নতুন যৌগ দুটি উল্লেখ করে সিদ্ধান্ত ১' },
      gha: { mark: 4, criteria: 'দুই বিক্রিয়ার ধরন শনাক্ত ১; পানির অণুর পরিণতির তুলনা ১; আরও অন্তত একটি পার্থক্য ১; নাবিলের কথা ভুল এই সিদ্ধান্ত ১' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'দিনাজপুর বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  // =========================================================================
  // Topic 7.4: জারণ সংখ্যা নির্ণয় [top_ssc_chemistry_ch7_4]
  // =========================================================================
  {
    id: 'q_chem_7_37',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'MCQ',
    stem: 'মুক্ত মৌল যেমন Fe, O₂ বা Cl₂-এ পরমাণুর জারণ সংখ্যা কত?',
    options: [
      { id: 'opt_chem_7_37_a', text: '+1', isCorrect: false },
      { id: 'opt_chem_7_37_b', text: '−1', isCorrect: false },
      { id: 'opt_chem_7_37_c', text: '0', isCorrect: true },
      { id: 'opt_chem_7_37_d', text: '+2', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: 0।',
      coreConcept: 'নিরপেক্ষ পরমাণু বা মুক্ত মৌলের জারণ সংখ্যা শূন্য।',
      stepDerivation: 'জারণ সংখ্যা ইলেকট্রন ছাড়া বা নেওয়ার প্রবণতা বোঝায়। Fe ধাতু বা O₂, Cl₂ অণুতে ভিন্ন কোনো মৌল নেই, তাই কেউ কাউকে ইলেকট্রন দেয় না। এজন্য জারণ সংখ্যা 0।',
      distractorAnalysis: {
        opt_chem_7_37_a: '+1 হলো যৌগে ক্ষার ধাতুর (যেমন NaCl-এ Na) জারণ সংখ্যা।',
        opt_chem_7_37_b: '−1 হলো ধাতব হ্যালাইডে হ্যালোজেনের জারণ সংখ্যা।',
        opt_chem_7_37_d: '+2 হলো যৌগে মৃৎক্ষার ধাতুর (যেমন CaO-তে Ca) জারণ সংখ্যা।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 148 },
      proTipShortcut: 'একা মৌল = 0। যৌগে গেলে তবেই + বা −।',
    },
    difficulty: 'EASY',
    boardSource: 'ঢাকা বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_38',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'MCQ',
    stem: 'H₂SO₄ যৌগে S-এর জারণ সংখ্যা কত?',
    options: [
      { id: 'opt_chem_7_38_a', text: '+2', isCorrect: false },
      { id: 'opt_chem_7_38_b', text: '+4', isCorrect: false },
      { id: 'opt_chem_7_38_c', text: '+6', isCorrect: true },
      { id: 'opt_chem_7_38_d', text: '−2', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: +6।',
      coreConcept: 'নিরপেক্ষ যৌগে সব পরমাণুর জারণ সংখ্যার যোগফল শূন্য।',
      stepDerivation: `ধরি, S-এর জারণ সংখ্যা x। H = +1, O = −2।

(+1) × 2 + x + (−2) × 4 = 0

বা, 2 + x − 8 = 0

সুতরাং x = +6।`,
      distractorAnalysis: {
        opt_chem_7_38_a: '+2 ধরলে যোগফল হয় 2 + 2 − 8 = −4, শূন্য নয়।',
        opt_chem_7_38_b: '+4 হলো H₂SO₃-এ S-এর জারণ সংখ্যা।',
        opt_chem_7_38_d: '−2 হলো H₂S-এ S-এর জারণ সংখ্যা।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 150 },
      proTipShortcut: '৪টি O দেয় −8, 2টি H দেয় +2; বাকি +6 S-এর।',
    },
    difficulty: 'EASY',
    boardSource: 'রাজশাহী বোর্ড ২০২৩',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_39',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'MCQ',
    stem: 'KMnO₄ যৌগে Mn-এর জারণ সংখ্যা কত?',
    options: [
      { id: 'opt_chem_7_39_a', text: '+2', isCorrect: false },
      { id: 'opt_chem_7_39_b', text: '+5', isCorrect: false },
      { id: 'opt_chem_7_39_c', text: '+6', isCorrect: false },
      { id: 'opt_chem_7_39_d', text: '+7', isCorrect: true },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: +7।',
      coreConcept: 'যৌগে K = +1 ও O = −2; মোট যোগফল শূন্য।',
      stepDerivation: `ধরি, Mn-এর জারণ সংখ্যা x।

(+1) × 1 + x + (−2) × 4 = 0

বা, 1 + x − 8 = 0

সুতরাং x = +7।`,
      distractorAnalysis: {
        opt_chem_7_39_a: '+2 হলো Mn²⁺ আয়নে (যেমন MnSO₄) Mn-এর জারণ সংখ্যা।',
        opt_chem_7_39_b: '+5 ধরলে যোগফল হয় 1 + 5 − 8 = −2, শূন্য নয়।',
        opt_chem_7_39_c: '+6 হলো K₂MnO₄-এ Mn-এর জারণ সংখ্যা।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 150 },
      proTipShortcut: 'K-এর +1 বাদ দিতে ভুলো না: 8 − 1 = 7।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'কুমিল্লা বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_40',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'MCQ',
    stem: 'K₂Cr₂O₇ যৌগে প্রতিটি Cr পরমাণুর জারণ সংখ্যা কত?',
    options: [
      { id: 'opt_chem_7_40_a', text: '+3', isCorrect: false },
      { id: 'opt_chem_7_40_b', text: '+5', isCorrect: false },
      { id: 'opt_chem_7_40_c', text: '+6', isCorrect: true },
      { id: 'opt_chem_7_40_d', text: '+12', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: +6।',
      coreConcept: 'একই মৌলের একাধিক পরমাণু থাকলে x-কে পরমাণুর সংখ্যা দিয়ে গুণ করতে হয়।',
      stepDerivation: `ধরি, Cr-এর জারণ সংখ্যা x।

(+1) × 2 + x × 2 + (−2) × 7 = 0

বা, 2 + 2x − 14 = 0

বা, 2x = 12

সুতরাং x = +6।`,
      distractorAnalysis: {
        opt_chem_7_40_a: '+3 হলো Cr³⁺ আয়নে Cr-এর জারণ সংখ্যা।',
        opt_chem_7_40_b: '+5 ধরলে যোগফল হয় 2 + 10 − 14 = −2, শূন্য নয়।',
        opt_chem_7_40_d: '+12 হলো দুটি Cr-এর মোট; প্রতিটির জন্য 2 দিয়ে ভাগ করতে হবে।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 150 },
      proTipShortcut: '2x = +12 পেয়ে থেমো না; 2 দিয়ে ভাগ করো।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'চট্টগ্রাম বোর্ড ২০২৩',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_41',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'MCQ',
    stem: 'H₂O₂ যৌগে O-এর জারণ সংখ্যা কত?',
    options: [
      { id: 'opt_chem_7_41_a', text: '−2', isCorrect: false },
      { id: 'opt_chem_7_41_b', text: '−1', isCorrect: true },
      { id: 'opt_chem_7_41_c', text: '+1', isCorrect: false },
      { id: 'opt_chem_7_41_d', text: '−½', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: −1।',
      coreConcept: 'পার-অক্সাইডে অক্সিজেনের জারণ সংখ্যা −1।',
      stepDerivation: `ধরি, O-এর জারণ সংখ্যা x। H = +1।

(+1) × 2 + x × 2 = 0

বা, 2x = −2

সুতরাং x = −1।`,
      distractorAnalysis: {
        opt_chem_7_41_a: '−2 হলো সাধারণ অক্সাইডে, যেমন H₂O-তে O-এর জারণ সংখ্যা।',
        opt_chem_7_41_c: '+1 হলো H₂O₂-তে H-এর জারণ সংখ্যা।',
        opt_chem_7_41_d: '−½ হলো সুপার-অক্সাইডে, যেমন KO₂-তে O-এর জারণ সংখ্যা।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 149 },
      proTipShortcut: 'অক্সাইড −2, পার-অক্সাইড −1, সুপার-অক্সাইড −½।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'দিনাজপুর বোর্ড ২০২২',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_42',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'MCQ',
    stem: 'সোডিয়াম হাইড্রাইড (NaH) যৌগে H-এর জারণ সংখ্যা কত?',
    options: [
      { id: 'opt_chem_7_42_a', text: '+1', isCorrect: false },
      { id: 'opt_chem_7_42_b', text: '−1', isCorrect: true },
      { id: 'opt_chem_7_42_c', text: '0', isCorrect: false },
      { id: 'opt_chem_7_42_d', text: '−2', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: −1।',
      coreConcept: 'ধাতব হাইড্রাইডে হাইড্রোজেনের জারণ সংখ্যা −1।',
      stepDerivation: `Na ক্ষার ধাতু, তাই যৌগে সব সময় +1।

(+1) + x = 0

সুতরাং x = −1।

LiH ও LiAlH₄-এও একই কারণে H-এর জারণ সংখ্যা −1।`,
      distractorAnalysis: {
        opt_chem_7_42_a: '+1 হলো অধিকাংশ যৌগে, যেমন HCl বা H₂O-তে H-এর জারণ সংখ্যা।',
        opt_chem_7_42_c: '0 হলো H₂ অণুতে H-এর জারণ সংখ্যা।',
        opt_chem_7_42_d: 'H একটি ইলেকট্রনই গ্রহণ করতে পারে, তাই −2 হয় না।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 149 },
      proTipShortcut: 'ধাতু + H = হাইড্রাইড, H = −1।',
    },
    difficulty: 'HARD',
    boardSource: 'বরিশাল বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_43',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'MCQ',
    stem: 'পটাশিয়াম সুপার-অক্সাইড (KO₂) যৌগে O-এর জারণ সংখ্যা কত?',
    options: [
      { id: 'opt_chem_7_43_a', text: '−2', isCorrect: false },
      { id: 'opt_chem_7_43_b', text: '−1', isCorrect: false },
      { id: 'opt_chem_7_43_c', text: '−½', isCorrect: true },
      { id: 'opt_chem_7_43_d', text: '+½', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: −½।',
      coreConcept: 'সুপার-অক্সাইডে অক্সিজেনের জারণ সংখ্যা −½; জারণ সংখ্যা ভগ্নাংশও হতে পারে।',
      stepDerivation: `ধরি, O-এর জারণ সংখ্যা x। K = +1।

(+1) + x × 2 = 0

বা, 2x = −1

সুতরাং x = −½।`,
      distractorAnalysis: {
        opt_chem_7_43_a: '−2 হলো সাধারণ অক্সাইডে, যেমন K₂O-তে O-এর জারণ সংখ্যা।',
        opt_chem_7_43_b: '−1 হলো পার-অক্সাইডে, যেমন K₂O₂-তে O-এর জারণ সংখ্যা।',
        opt_chem_7_43_d: 'K = +1, তাই O-এর মান ধনাত্মক হলে যোগফল শূন্য হতো না।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 149 },
      proTipShortcut: 'একটিমাত্র K-এর +1 দুটি O ভাগ করে নেয়: −½ করে।',
    },
    difficulty: 'HARD',
    boardSource: 'মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_44',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'MCQ',
    stem: 'যোজনী ও জারণ সংখ্যার পার্থক্য হিসেবে কোনটি সঠিক?',
    options: [
      { id: 'opt_chem_7_44_a', text: 'যোজনীতে + বা − চিহ্ন থাকে, জারণ সংখ্যায় থাকে না', isCorrect: false },
      { id: 'opt_chem_7_44_b', text: 'জারণ সংখ্যা ভগ্নাংশ হতে পারে, যোজনী পারে না', isCorrect: true },
      { id: 'opt_chem_7_44_c', text: 'যোজনী ভগ্নাংশ হতে পারে, জারণ সংখ্যা পারে না', isCorrect: false },
      { id: 'opt_chem_7_44_d', text: 'জারণ সংখ্যা কখনো শূন্য হয় না, যোজনী হয়', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: জারণ সংখ্যা ভগ্নাংশ হতে পারে, যোজনী পারে না।',
      coreConcept: 'যোজনী যুক্ত হওয়ার সামর্থ্য, চিহ্নহীন পূর্ণসংখ্যা; জারণ সংখ্যা চিহ্নসহ চার্জ সংখ্যা।',
      stepDerivation: 'KO₂-তে O-এর জারণ সংখ্যা −½, অর্থাৎ ভগ্নাংশ। কিন্তু যোজনী ধনাত্মক বা ঋণাত্মক হয় না এবং সব সময় পূর্ণসংখ্যা। নিষ্ক্রিয় গ্যাসের যোজনী শূন্য।',
      distractorAnalysis: {
        opt_chem_7_44_a: 'উল্টো কথা: চিহ্ন থাকে জারণ সংখ্যায়, যোজনীতে নয়।',
        opt_chem_7_44_c: 'যোজনী সব সময় পূর্ণসংখ্যা; ভগ্নাংশ হয় জারণ সংখ্যা।',
        opt_chem_7_44_d: 'মুক্ত মৌলের জারণ সংখ্যা শূন্য হয়।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 150 },
      proTipShortcut: 'যোজনী: চিহ্ন নেই, ভগ্নাংশ নেই। জারণ সংখ্যা: দুটিই সম্ভব।',
    },
    difficulty: 'EASY',
    boardSource: 'ময়মনসিংহ বোর্ড ২০২১',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_45',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'MCQ',
    stem: 'HNO₃ যৌগে N-এর জারণ সংখ্যা কত?',
    options: [
      { id: 'opt_chem_7_45_a', text: '+3', isCorrect: false },
      { id: 'opt_chem_7_45_b', text: '+4', isCorrect: false },
      { id: 'opt_chem_7_45_c', text: '+5', isCorrect: true },
      { id: 'opt_chem_7_45_d', text: '−3', isCorrect: false },
    ],
    explanation: {
      directAnswer: 'সঠিক উত্তর: +5।',
      coreConcept: 'যৌগে H = +1 ও O = −2 ধরে মোট যোগফল শূন্য করতে হয়।',
      stepDerivation: `ধরি, N-এর জারণ সংখ্যা x।

(+1) + x + (−2) × 3 = 0

বা, 1 + x − 6 = 0

সুতরাং x = +5।`,
      distractorAnalysis: {
        opt_chem_7_45_a: '+3 হলো HNO₂-এ N-এর জারণ সংখ্যা।',
        opt_chem_7_45_b: '+4 হলো NO₂-এ N-এর জারণ সংখ্যা।',
        opt_chem_7_45_d: '−3 হলো NH₃-এ N-এর জারণ সংখ্যা।',
      },
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 150 },
      proTipShortcut: '৩টি O দেয় −6, H দেয় +1; বাকি +5 N-এর।',
    },
    difficulty: 'MEDIUM',
    boardSource: 'সিলেট বোর্ড ২০২২',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_46',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'CQ_CREATIVE',
    stem: `শিক্ষক ক্লাসে তিনটি যৌগের সংকেত লিখলেন:

যৌগ-A: KMnO₄

যৌগ-B: K₂Cr₂O₇

যৌগ-C: H₂O₂

তিনি বললেন, “যৌগে মৌলের জারণ সংখ্যা জানলে যৌগটি জারক না বিজারক হিসেবে কাজ করবে, তা বোঝা সহজ হয়।”`,
    options: null,
    explanation: {
      directAnswer: 'KMnO₄-এ Mn = +7 এবং K₂Cr₂O₇-এ Cr = +6। H₂O₂-এ O–O বন্ধন থাকায় O-এর জারণ সংখ্যা −1, যা সাধারণ অক্সাইডের −2 থেকে আলাদা।',
      coreConcept: 'নিরপেক্ষ যৌগে জারণ সংখ্যার যোগফল শূন্য; পার-অক্সাইডে O-এর জারণ সংখ্যা −1।',
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 149 },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '“চিহ্নযুক্ত সংখ্যা” ও “ইলেকট্রন ছাড়া বা গ্রহণের প্রবণতা” উল্লেখ করলে ১' },
      kha: { mark: 2, criteria: 'প্রতিটি সঠিক পার্থক্যের জন্য ১ করে, মোট ২' },
      ga: { mark: 3, criteria: 'সমীকরণ গঠন ১; Mn = +7 নির্ণয় ১; Cr = +6 নির্ণয় ১' },
      gha: { mark: 4, criteria: 'H₂O₂-এ O-এর জারণ সংখ্যা হিসাব ১; H₂O-এর সাথে তুলনা ১; O–O বন্ধনের ভূমিকা ১; সিদ্ধান্ত ১' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'ঢাকা বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_47',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'CQ_CREATIVE',
    stem: 'ডাইক্রোমেট একটি যৌগমূলক, যার সংকেত Cr₂O₇²⁻। অন্যদিকে হাইড্রোজেনের দুটি যৌগ হলো HCl ও NaH। এক শিক্ষার্থী হিসাব করে দেখল, একই মৌল হাইড্রোজেনের জারণ সংখ্যা এ দুটি যৌগে বিপরীত চিহ্নের।',
    options: null,
    explanation: {
      directAnswer: 'Cr₂O₇²⁻-এ Cr-এর জারণ সংখ্যা +6। HCl-এ Cl বেশি তড়িৎ ঋণাত্মক বলে H = +1, আর NaH-এ H বেশি তড়িৎ ঋণাত্মক বলে H = −1।',
      coreConcept: 'আয়নে জারণ সংখ্যার যোগফল আয়নের চার্জের সমান; ধাতব হাইড্রাইডে H-এর জারণ সংখ্যা −1।',
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 149 },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '“একাধিক পরমাণু”, “চার্জযুক্ত” ও “একক আয়নের মতো আচরণ” উল্লেখ করলে ১' },
      kha: { mark: 2, criteria: 'মুক্ত মৌলে সব পরমাণু একই বললে ১; ইলেকট্রন আদান-প্রদান নেই বলে শূন্য বললে ১' },
      ga: { mark: 3, criteria: 'যোগফল = −2 ধরা ১; সমীকরণ সমাধান ১; +6 উত্তর ১' },
      gha: { mark: 4, criteria: 'দুই যৌগে H-এর জারণ সংখ্যা হিসাব ১; HCl-এ কারণ ১; NaH-এ কারণ ১; সিদ্ধান্ত ১' },
    },
    difficulty: 'HARD',
    boardSource: 'কুমিল্লা বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: 'q_chem_7_48',
    topicId: 'top_ssc_chemistry_ch7_4',
    type: 'CQ_CREATIVE',
    stem: `নাইট্রোজেনের তিনটি যৌগ দেওয়া হলো:

(i) HNO₃

(ii) NO₂

(iii) NH₃

শিক্ষক বললেন, “একই মৌলের জারণ সংখ্যা বিভিন্ন যৌগে বিভিন্ন হতে পারে।”`,
    options: null,
    explanation: {
      directAnswer: 'N-এর জারণ সংখ্যা HNO₃-এ +5, NO₂-এ +4 এবং NH₃-এ −3। তিন যৌগে তিন রকম মান হওয়ায় শিক্ষকের উক্তিটি সঠিক।',
      coreConcept: 'যোগফলের নিয়মে জারণ সংখ্যা নির্ণয়; সঙ্গী মৌল বদলালে জারণ সংখ্যাও বদলায়।',
      textbookCitation: { bookTitle: BOOK, chapterName: 'সপ্তম অধ্যায়: রাসায়নিক বিক্রিয়া · ৭.২', pageNumber: 150 },
    },
    cqRubric: {
      ka: { mark: 1, criteria: '“বিভিন্ন যৌগে ভিন্ন ভিন্ন জারণ সংখ্যা” উল্লেখ করলে ১' },
      kha: { mark: 2, criteria: 'বাইরের স্তরে ৭টি ইলেকট্রন থাকা ১; ধাতু থেকে ১টি ইলেকট্রন নিয়ে −1 হওয়া ১' },
      ga: { mark: 3, criteria: 'যোগফল শূন্য ধরে সমীকরণ গঠন ১; HNO₃-এ N = +5 নির্ণয় ১; NO₂-এ N = +4 নির্ণয় ১' },
      gha: { mark: 4, criteria: 'NH₃-এ −3 হিসাব ১; ঋণাত্মক হওয়ার কারণ ১; তিন যৌগের মান তুলনা ১; উক্তি সঠিক এই সিদ্ধান্ত ১' },
    },
    difficulty: 'MEDIUM',
    boardSource: 'বরিশাল বোর্ড মডেল প্রশ্ন',
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
];
