import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter10QuestionsBatch2: QuestionData[] = [
  // -------------------------------------------------------------
  // Topic 10.4: মানব মস্তিষ্ক ও তার বিভিন্ন অংশ (MCQs 31-40)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_31",
    topicId: "top_ssc_biology_ch10_4",
    type: "MCQ",
    stem: "বাম সেরিব্রাল হেমিস্ফিয়ার দেহের কোন অংশ নিয়ন্ত্রণ করে?",
    options: [
      { id: "opt_bio_10_31_a", text: "দেহের বাম অংশ", isCorrect: false },
      { id: "opt_bio_10_31_b", text: "দেহের ডান অংশ", isCorrect: true },
      { id: "opt_bio_10_31_c", text: "শুধু দেহের ওপরের অংশ", isCorrect: false },
      { id: "opt_bio_10_31_d", text: "শুধু ভেতরের অঙ্গগুলো", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: দেহের ডান অংশ।",
      coreConcept: "সেরিব্রামের বাম হেমিস্ফিয়ার দেহের ডান অংশ এবং ডান হেমিস্ফিয়ার দেহের বাম অংশ নিয়ন্ত্রণ করে। তাই মস্তিষ্কের বাম পাশে স্ট্রোক হলে সাধারণত দেহের ডান পাশ অবশ হয়।",
      distractorAnalysis: {
        opt_bio_10_31_a: "দেহের বাম অংশ নিয়ন্ত্রণ করে ডান হেমিস্ফিয়ার।",
        opt_bio_10_31_c: "হেমিস্ফিয়ার দুটির ভাগ ডান ও বাম অনুযায়ী, ওপর ও নিচ অনুযায়ী নয়।",
        opt_bio_10_31_d: "ভেতরের অনৈচ্ছিক অঙ্গ চলে মূলত স্বয়ংক্রিয় স্নায়ুতন্ত্রে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 212
      },
      proTipShortcut: "নিয়ন্ত্রণ আড়াআড়ি: বাম মস্তিষ্ক → ডান দেহ।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_32",
    topicId: "top_ssc_biology_ch10_4",
    type: "MCQ",
    stem: "মানব মস্তিষ্ক ত্রিস্তরবিশিষ্ট যে বিশেষ পর্দা দ্বারা আবৃত ও সুরক্ষিত থাকে, তার নাম কী?",
    options: [
      { id: "opt_bio_10_32_a", text: "মেনিনজেস", isCorrect: true },
      { id: "opt_bio_10_32_b", text: "পেরিকার্ডিয়াম", isCorrect: false },
      { id: "opt_bio_10_32_c", text: "প্লুরা", isCorrect: false },
      { id: "opt_bio_10_32_d", text: "পেরিটোনিয়াম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মেনিনজেস।",
      coreConcept: "মস্তিষ্ক মেনিনজেস (বইয়ের বানান: মেনেনজেস) নামক পর্দায় আবৃত থাকে। পর্দাটির তিনটি স্তর; স্তরগুলোর নাম বইয়ে নেই: ডুরা, অ্যারাকনয়েড ও পায়া ম্যাটার।",
      distractorAnalysis: {
        opt_bio_10_32_b: "পেরিকার্ডিয়াম হলো হৃৎপিণ্ডের দ্বিস্তরবিশিষ্ট আবরণী পর্দা।",
        opt_bio_10_32_c: "প্লুরা হলো ফুসফুসের আবরণী পর্দা।",
        opt_bio_10_32_d: "পেরিটোনিয়াম হলো উদর গহ্বরের অভ্যন্তরীণ আবরণী।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 213
      },
      proTipShortcut: "মস্তিষ্কের পর্দা মেনিনজেস, ফুসফুসের প্লুরা, হৃৎপিণ্ডের পেরিকার্ডিয়াম।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_33",
    topicId: "top_ssc_biology_ch10_4",
    type: "MCQ",
    stem: "চিন্তা, বুদ্ধি, স্মৃতি, কল্পনা এবং মানুষের ঐচ্ছিক পেশির সঞ্চালনের প্রধান নিয়ন্ত্রণ কেন্দ্র কোনটি?",
    options: [
      { id: "opt_bio_10_33_a", text: "সেরিব্রাম", isCorrect: true },
      { id: "opt_bio_10_33_b", text: "সেরিবেলাম", isCorrect: false },
      { id: "opt_bio_10_33_c", text: "মেডুলা অবলংগাটা", isCorrect: false },
      { id: "opt_bio_10_33_d", text: "পনস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সেরিব্রাম।",
      coreConcept: "সেরিব্রাম বা গুরুমস্তিষ্ক মস্তিষ্কের সবচেয়ে বড় অংশ। চিন্তা, চেতনা, জ্ঞান, স্মৃতি, ইচ্ছা, বাকশক্তি ও ঐচ্ছিক পেশির কাজ এটি নিয়ন্ত্রণ করে।",
      distractorAnalysis: {
        opt_bio_10_33_b: "সেরিবেলাম পেশির টান, ভারসাম্য ও চলনের সমন্বয় নিয়ন্ত্রণ করে।",
        opt_bio_10_33_c: "মেডুলা অনৈচ্ছিক হার্টবিট ও শ্বাসক্রিয়া চালায়।",
        opt_bio_10_33_d: "পনস মধ্যমস্তিষ্ক ও মেডুলার যোজক সেতু।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 213
      },
      proTipShortcut: "চিন্তা ও স্মৃতি = সেরিব্রাম; ভারসাম্য = সেরিবেলাম।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_34",
    topicId: "top_ssc_biology_ch10_4",
    type: "MCQ",
    stem: "সেরিব্রামের ডান ও বাম হেমিস্ফিয়ার যে একগুচ্ছ স্নায়ুতন্তু দিয়ে পরস্পর যুক্ত থাকে, তার নাম কী?",
    options: [
      { id: "opt_bio_10_34_a", text: "ভার্মিস", isCorrect: false },
      { id: "opt_bio_10_34_b", text: "কর্পাস ক্যালোসাম", isCorrect: true },
      { id: "opt_bio_10_34_c", text: "থ্যালামাস", isCorrect: false },
      { id: "opt_bio_10_34_d", text: "মেডুলা অবলংগাটা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কর্পাস ক্যালোসাম।",
      coreConcept: "দুই হেমিস্ফিয়ারের মাঝে খাঁজ থাকলেও একগুচ্ছ নিউরন এদের যুক্ত রাখে, যার নাম কর্পাস ক্যালোসাম।",
      distractorAnalysis: {
        opt_bio_10_34_a: "ভার্মিস হলো লঘুমস্তিষ্কের (সেরিবেলামের) দুই অংশকে যুক্তকারী যোজক।",
        opt_bio_10_34_c: "থ্যালামাস সেরিব্রামের নিচে অগ্রমস্তিষ্কের অংশ; দুই হেমিস্ফিয়ারের যোজক নয়।",
        opt_bio_10_34_d: "মেডুলা অবলংগাটা মস্তিষ্ককে সুষুম্নাকাণ্ডের সাথে যুক্ত করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 212
      },
      proTipShortcut: "সেরিব্রামের সেতু = কর্পাস ক্যালোসাম; সেরিবেলামের সেতু = ভার্মিস।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_35",
    topicId: "top_ssc_biology_ch10_4",
    type: "MCQ",
    stem: "ঘ্রাণ ব্যতীত সকল সংবেদী স্নায়ুর সংকেত গ্রহণ করে গুরুমস্তিষ্কে প্রেরক 'রিলে স্টেশন' (Relay Station) হিসেবে কাজ করে মস্তিষ্কের কোন অংশ?",
    options: [
      { id: "opt_bio_10_35_a", text: "থ্যালামাস", isCorrect: true },
      { id: "opt_bio_10_35_b", text: "হাইপোথ্যালামাস", isCorrect: false },
      { id: "opt_bio_10_35_c", text: "সেরিবেলাম", isCorrect: false },
      { id: "opt_bio_10_35_d", text: "পনস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: থ্যালামাস।",
      coreConcept: "থ্যালামাস ঘ্রাণ ছাড়া প্রায় সব সংবেদী সংকেত সেরিব্রামে পাঠায়, তাই একে রিলে স্টেশন বলা হয়। বইয়ের চিত্র ১০.০২-এ এর অবস্থান দেখানো আছে; কাজের বিবরণ অতিরিক্ত তথ্য।",
      distractorAnalysis: {
        opt_bio_10_35_b: "হাইপোথ্যালামাস শরীরের তাপমাত্রা, ক্ষুধা, তৃষ্ণা নিয়ন্ত্রণ ও হরমোন সমন্বয় করে।",
        opt_bio_10_35_c: "সেরিবেলাম ভারসাম্য রক্ষা করে।",
        opt_bio_10_35_d: "পনস সেরিবেলাম ও মেডুলা অবলংগাটার মধ্যে সংযোগ স্থাপন করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 213
      },
      proTipShortcut: "সংকেত পৌঁছে দেয় = থ্যালামাস।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_36",
    topicId: "top_ssc_biology_ch10_4",
    type: "MCQ",
    stem: "মানবদেহের অভ্যন্তরীণ তাপমাত্রা, ক্ষুধা, তৃষ্ণা, ঘুম এবং পিটুইটারি গ্রন্থির ক্ষরণ নিয়ন্ত্রণ করে মস্তিষ্কের কোন অঞ্চল?",
    options: [
      { id: "opt_bio_10_36_a", text: "হাইপোথ্যালামাস", isCorrect: true },
      { id: "opt_bio_10_36_b", text: "থ্যালামাস", isCorrect: false },
      { id: "opt_bio_10_36_c", text: "মধ্যমস্তিষ্ক", isCorrect: false },
      { id: "opt_bio_10_36_d", text: "মেডুলা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: হাইপোথ্যালামাস।",
      coreConcept: "হাইপোথ্যালামাস দেহের তাপমাত্রা, ক্ষুধা, তৃষ্ণা ও ঘুম নিয়ন্ত্রণ করে এবং পিটুইটারির ক্ষরণে প্রভাব ফেলে। বইয়ে শুধু এর অবস্থান দেখানো আছে (চিত্র ১০.০২ ও ১০.০৯); কাজের বিবরণ অতিরিক্ত তথ্য।",
      distractorAnalysis: {
        opt_bio_10_36_b: "থ্যালামাস সংবেদী সংকেত রিলে করে।",
        opt_bio_10_36_c: "মধ্যমস্তিষ্ক পেশির কাজের সমন্বয়, ভারসাম্য, দর্শন ও শ্রবণে ভূমিকা রাখে।",
        opt_bio_10_36_d: "মেডুলা হৃদস্পন্দন ও শ্বাসক্রিয়া পরিচালনা করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 213
      },
      proTipShortcut: "তাপমাত্রা, ক্ষুধা, তৃষ্ণা = হাইপোথ্যালামাস।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_37",
    topicId: "top_ssc_biology_ch10_4",
    type: "MCQ",
    stem: "হাঁটা, দৌড়ানো ও লাফানোর সময় দেহের পেশির টান, চলনের সমন্বয় ও ভারসাম্য নিয়ন্ত্রণের প্রধান অংশ কোনটি?",
    options: [
      { id: "opt_bio_10_37_a", text: "সেরিবেলাম", isCorrect: true },
      { id: "opt_bio_10_37_b", text: "সেরিব্রাম", isCorrect: false },
      { id: "opt_bio_10_37_c", text: "মেডুলা অবলংগাটা", isCorrect: false },
      { id: "opt_bio_10_37_d", text: "থ্যালামাস", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সেরিবেলাম।",
      coreConcept: "সেরিবেলাম পনসের পৃষ্ঠভাগে অবস্থিত এবং ডান ও বাম দুই অংশে বিভক্ত। এটি পেশির টান, চলনের সমন্বয়, ভারসাম্য এবং দৌড়ানো ও লাফানোর পেশির কাজ নিয়ন্ত্রণ করে।",
      distractorAnalysis: {
        opt_bio_10_37_b: "সেরিব্রাম চলার ইচ্ছা তৈরি করে, কিন্তু সুষম ভারসাম্য নিয়ন্ত্রণ করে সেরিবেলাম।",
        opt_bio_10_37_c: "মেডুলা ফুসফুস ও হৃৎপিণ্ড চালায়।",
        opt_bio_10_37_d: "থ্যালামাস সংবেদী সংকেত পাঠায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 214
      },
      proTipShortcut: "হাঁটতে টলে পড়া = সেরিবেলামে আঘাত।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_38",
    topicId: "top_ssc_biology_ch10_4",
    type: "MCQ",
    stem: "খাদ্য গলাধঃকরণ এবং হৃৎপিণ্ড ও ফুসফুসের কিছু কাজ নিয়ন্ত্রণ করে মস্তিষ্কের কোন অংশ?",
    options: [
      { id: "opt_bio_10_38_a", text: "মেডুলা অবলংগাটা", isCorrect: true },
      { id: "opt_bio_10_38_b", text: "সেরিব্রাম", isCorrect: false },
      { id: "opt_bio_10_38_c", text: "থ্যালামাস", isCorrect: false },
      { id: "opt_bio_10_38_d", text: "কর্পাস ক্যালোসাম", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মেডুলা অবলংগাটা।",
      coreConcept: "মেডুলা অবলংগাটা মস্তিষ্কের সবচেয়ে পেছনের অংশ, যা সুষুম্নাকাণ্ডের সাথে যুক্ত। এখান থেকে উৎপন্ন ৮ জোড়া করোটিক স্নায়ু গলাধঃকরণ, হৃৎপিণ্ড, ফুসফুস ও গলবিলের কিছু কাজ নিয়ন্ত্রণ করে।",
      distractorAnalysis: {
        opt_bio_10_38_b: "সেরিব্রাম ঐচ্ছিক চিন্তাশক্তি নিয়ন্ত্রণ করে।",
        opt_bio_10_38_c: "থ্যালামাস সংবেদী সংকেত রিলে করে।",
        opt_bio_10_38_d: "কর্পাস ক্যালোসাম মস্তিষ্কের দুই গোলার্ধকে যুক্ত করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 214
      },
      proTipShortcut: "হৃৎপিণ্ড, শ্বাস ও গেলা = মেডুলা।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_39",
    topicId: "top_ssc_biology_ch10_4",
    type: "MCQ",
    stem: "ধূসর ও শ্বেত পদার্থের অবস্থান সম্পর্কে কোনটি সঠিক?",
    options: [
      { id: "opt_bio_10_39_a", text: "সেরিব্রামে ধূসর বাইরে, সুষুম্নাকাণ্ডে ধূসর ভেতরে", isCorrect: true },
      { id: "opt_bio_10_39_b", text: "সেরিব্রামে শ্বেত বাইরে, সুষুম্নাকাণ্ডে শ্বেত ভেতরে", isCorrect: false },
      { id: "opt_bio_10_39_c", text: "সেরিব্রাম ও সুষুম্নাকাণ্ড উভয়েই ধূসর বাইরে", isCorrect: false },
      { id: "opt_bio_10_39_d", text: "সেরিব্রাম ও সুষুম্নাকাণ্ড উভয়েই শ্বেত বাইরে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সেরিব্রামে ধূসর বাইরে, সুষুম্নাকাণ্ডে ধূসর ভেতরে।",
      coreConcept: "ধূসর পদার্থ নিউরনের কোষদেহ আর শ্বেত পদার্থ মায়েলিনযুক্ত অ্যাক্সন দিয়ে গঠিত। সেরিব্রামের বাইরের কর্টেক্স ধূসর; সুষুম্নাকাণ্ডে বিন্যাসটি উল্টো, ভেতরে ধূসর।",
      distractorAnalysis: {
        opt_bio_10_39_b: "এটি বাস্তবের ঠিক উল্টো।",
        opt_bio_10_39_c: "সেরিব্রামে তা সত্য, কিন্তু সুষুম্নাকাণ্ডে ধূসর পদার্থ থাকে ভেতরে।",
        opt_bio_10_39_d: "সুষুম্নাকাণ্ডে তা সত্য, কিন্তু সেরিব্রামের বাইরের স্তর কর্টেক্স ধূসর।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 214
      },
      proTipShortcut: "সুষুম্নাকাণ্ড = মস্তিষ্কের উল্টো।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_40",
    topicId: "top_ssc_biology_ch10_4",
    type: "MCQ",
    stem: "অগ্র ও পশ্চাৎমস্তিষ্ককে সংযুক্ত করে এবং দর্শন ও শ্রবণে গুরুত্বপূর্ণ ভূমিকা রাখে মস্তিষ্কের কোন অংশ?",
    options: [
      { id: "opt_bio_10_40_a", text: "মধ্যমস্তিষ্ক", isCorrect: true },
      { id: "opt_bio_10_40_b", text: "সেরিবেলাম", isCorrect: false },
      { id: "opt_bio_10_40_c", text: "মেডুলা অবলংগাটা", isCorrect: false },
      { id: "opt_bio_10_40_d", text: "সুষুম্নাকাণ্ড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মধ্যমস্তিষ্ক।",
      coreConcept: "মধ্যমস্তিষ্ক পশ্চাৎমস্তিষ্কের ওপরের অংশ এবং অগ্র ও পশ্চাৎমস্তিষ্ককে যুক্ত করে। পেশির কাজের সমন্বয়, ভারসাম্য, দর্শন ও শ্রবণে এর ভূমিকা আছে।",
      distractorAnalysis: {
        opt_bio_10_40_b: "সেরিবেলাম পশ্চাৎমস্তিষ্কের অংশ; এর কাজ পেশির টান ও ভারসাম্য নিয়ন্ত্রণ।",
        opt_bio_10_40_c: "মেডুলা অবলংগাটা পশ্চাৎমস্তিষ্কের অংশ, যা সুষুম্নাকাণ্ডের সাথে যুক্ত।",
        opt_bio_10_40_d: "সুষুম্নাকাণ্ড মস্তিষ্কের অংশ নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 213
      },
      proTipShortcut: "চোখ ও কানের দ্রুত প্রতিবর্ত = মধ্যমস্তিষ্ক।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.4: CQs (Questions 41, 42)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_41",
    topicId: "top_ssc_biology_ch10_4",
    type: "CQ_CREATIVE",
    stem: "মহাসড়কে মোটরসাইকেল দুর্ঘটনায় হেলমেটবিহীন একজন চালকের মাথার পেছনের নিচের দিকে প্রচণ্ড আঘাত লাগল। হাসপাতালে নেওয়ার পর দেখা গেল তাঁর চেতনা অক্ষুণ্ণ রয়েছে এবং তিনি কথা বলতে পারছেন, কিন্তু উঠে দাঁড়াতে গেলে পা টলে পড়ে যাচ্ছেন এবং সোজা হয়ে হাঁটতে পারছেন না। চিকিৎসক সিটি স্ক্যান দেখে বললেন, “ভাগ্য ভালো যে তাঁর শ্বাস ও হৃদস্পন্দন কেন্দ্র অক্ষত আছে, কেবল শরীরের ভারসাম্য রক্ষার কেন্দ্রটি ক্ষতিগ্রস্ত হয়েছে।”",
    options: null,
    explanation: {
      directAnswer: "আঘাতে চালকটির সেরিবেলাম ক্ষতিগ্রস্ত হয়েছে, তাই ভারসাম্য ও চলনের সমন্বয় নষ্ট হয়েছে। মেডুলা অবলংগাটা শ্বাস ও হৃৎপিণ্ডের কাজের কেন্দ্র বলে সেটি গুরুতর ক্ষতিগ্রস্ত হলে মৃত্যুর আশঙ্কা অনেক বেশি হতো।",
      coreConcept: "সেরিবেলাম পেশির টান ও ভারসাম্য এবং মেডুলা অবলংগাটা হৃৎপিণ্ড ও ফুসফুসের কিছু কাজ নিয়ন্ত্রণ করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 214
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "মস্তিষ্কের আবরণী পর্দা হিসেবে লিখলে ১।" },
      kha: { mark: 2, criteria: "আঘাত শোষণের কথা ব্যাখ্যা করলে ১; পুষ্টি সরবরাহ বা বর্জ্য অপসারণ লিখলে ১।" },
      ga: { mark: 3, criteria: "আঘাতের স্থান থেকে সেরিবেলাম শনাক্ত করলে ১; গঠন বা কাজ লিখলে ১; সমন্বয়হীনতার সাথে টলে পড়ার সম্পর্ক দেখালে ১।" },
      gha: { mark: 4, criteria: "শ্বাস ও হৃদস্পন্দনের কেন্দ্রকে মেডুলা বললে ১; মেডুলার কাজ লিখলে ১; ক্ষতির ফল ধাপে ব্যাখ্যা করলে ১; সেরিবেলামের ক্ষতির সাথে তুলনা করে সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_42",
    topicId: "top_ssc_biology_ch10_4",
    type: "CQ_CREATIVE",
    stem: "মানব মস্তিষ্কের গঠন আলোচনা করতে গিয়ে শিক্ষক ব্ল্যাকবোর্ডে একটি মানব মস্তিষ্কের লম্বচ্ছেদের নকশা এঁকে তিনটি অংশ চিহ্নিত করলেন: 'X' হলো সবচেয়ে বড় ভাঁজযুক্ত অংশ যা ডান ও বাঁ দুটি গোলার্ধে বিভক্ত, 'Y' হলো সংবেদী স্নায়ুর প্রধান রিলে স্টেশন এবং 'Z' হলো মেরুদণ্ডের দিকে প্রসারিত বোঁটাসদৃশ অঞ্চল যা শ্বাসপ্রশ্বাস নিয়ন্ত্রণ করে।",
    options: null,
    explanation: {
      directAnswer: "X সেরিব্রাম, Y থ্যালামাস ও Z মেডুলা অবলংগাটা। বেঁচে থাকার জন্য Z তাৎক্ষণিকভাবে অপরিহার্য, আর পরিবেশ বোঝা ও ঠিক সাড়া দেওয়ার জন্য Y প্রয়োজন।",
      coreConcept: "সেরিব্রাম চিন্তা ও ইচ্ছার, থ্যালামাস সংবেদী সংকেত পৌঁছানোর এবং মেডুলা প্রাণরক্ষাকারী কাজের কেন্দ্র।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৪",
        pageNumber: 213
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "দুই হেমিস্ফিয়ারের সংযোগকারী স্নায়ুতন্তু লিখলে ১।" },
      kha: { mark: 2, criteria: "মস্তিষ্কের বিন্যাস ঠিক লিখলে ১; মেরুরজ্জুর বিন্যাস ঠিক লিখলে ১।" },
      ga: { mark: 3, criteria: "X-কে যুক্তিসহ সেরিব্রাম বললে ১; গঠনের অন্তত দুটি তথ্য লিখলে ১; অন্তত দুটি কাজ লিখলে ১।" },
      gha: { mark: 4, criteria: "Y ও Z ঠিক শনাক্ত করলে ১; দুটির কাজ লিখলে ১; ক্ষতির ফল তুলনা করলে ১; কার গুরুত্ব কীভাবে ভিন্ন, সে সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "HARD",
    boardSource: "ক্যাডেট কলেজ মডেল",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.5: প্রতিবর্তী ক্রিয়া ও প্রতিবর্তী চক্র (MCQs 43-52)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_43",
    topicId: "top_ssc_biology_ch10_5",
    type: "MCQ",
    stem: "যেসব উদ্দীপনার তাৎক্ষণিক প্রতিক্রিয়া মস্তিষ্ক দিয়ে না হয়ে সুষুম্নাকাণ্ড দিয়ে নিয়ন্ত্রিত হয়, তাকে কী বলে?",
    options: [
      { id: "opt_bio_10_43_a", text: "প্রতিবর্তী ক্রিয়া", isCorrect: true },
      { id: "opt_bio_10_43_b", text: "ঐচ্ছিক ক্রিয়া", isCorrect: false },
      { id: "opt_bio_10_43_c", text: "সামগ্রিক চলন", isCorrect: false },
      { id: "opt_bio_10_43_d", text: "হরমোনাল প্রভাব", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রতিবর্তী ক্রিয়া।",
      coreConcept: "প্রতিবর্তী ক্রিয়া আকস্মিক উদ্দীপনায় স্বয়ংক্রিয় প্রতিক্রিয়া। আমরা চাইলেও একে নিয়ন্ত্রণ করতে পারি না। এটি মূলত সুষুম্নাকাণ্ড নিয়ন্ত্রণ করে।",
      distractorAnalysis: {
        opt_bio_10_43_b: "ঐচ্ছিক ক্রিয়া মস্তিষ্কের চিন্তা ও ইচ্ছানুযায়ী ধীরে সম্পন্ন হয়।",
        opt_bio_10_43_c: "সামগ্রিক চলন হলো জীব বা কোষের এক স্থান থেকে অন্য স্থানে যাওয়া।",
        opt_bio_10_43_d: "হরমোন রক্তের মাধ্যমে ধীরে কাজ করে; এটি তাৎক্ষণিক স্নায়বিক প্রতিক্রিয়া নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 217
      },
      proTipShortcut: "আকস্মিক + স্বয়ংক্রিয় + সুষুম্নাকাণ্ড = প্রতিবর্তী ক্রিয়া।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_44",
    topicId: "top_ssc_biology_ch10_5",
    type: "MCQ",
    stem: "একটি আদর্শ প্রতিবর্তী চক্রের (Reflex Arc) মৌলিক উপাদানের সংখ্যা কয়টি?",
    options: [
      { id: "opt_bio_10_44_a", text: "৩টি", isCorrect: false },
      { id: "opt_bio_10_44_b", text: "৫টি", isCorrect: true },
      { id: "opt_bio_10_44_c", text: "৭টি", isCorrect: false },
      { id: "opt_bio_10_44_d", text: "৯টি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ৫টি।",
      coreConcept: "প্রতিবর্তী চক্রের পাঁচটি উপাদান: গ্রাহক অঙ্গ (ত্বক), সংবেদী নিউরন, সংযোগকারী বা রিলে নিউরন, আজ্ঞাবাহী নিউরন ও কারক অঙ্গ (পেশি)।",
      distractorAnalysis: {
        opt_bio_10_44_a: "৩টি নয়; কেবল সেন্সরি, সেন্ট্রাল ও মোটর ধরলে গ্রাহক ও কারক বাদ পড়ে যায়।",
        opt_bio_10_44_c: "৭টি নয়; বাড়তি কোনো পৃথক উপাদান নেই, মস্তিষ্ক এই চক্রের আবশ্যিক অংশ নয়।",
        opt_bio_10_44_d: "৯টি নয়; গ্রাহক থেকে কারক পর্যন্ত মোট পাঁচটি ধাপ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 217
      },
      proTipShortcut: "গ্রাহক → সংবেদী → সংযোগকারী → আজ্ঞাবাহী → কারক।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_45",
    topicId: "top_ssc_biology_ch10_5",
    type: "MCQ",
    stem: "প্রতিবর্তী চক্রে গ্রাহক অঙ্গ থেকে সংবেদী স্নায়ু তাড়না সুষুম্নাকাণ্ডে বহন করে নিয়ে যায় কোন নিউরন?",
    options: [
      { id: "opt_bio_10_45_a", text: "সংবেদী নিউরন", isCorrect: true },
      { id: "opt_bio_10_45_b", text: "আজ্ঞাবাহী নিউরন", isCorrect: false },
      { id: "opt_bio_10_45_c", text: "সংযোগকারী নিউরন", isCorrect: false },
      { id: "opt_bio_10_45_d", text: "সোয়ান কোষ", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সংবেদী নিউরন।",
      coreConcept: "সংবেদী বা অ্যাফারেন্ট নিউরন গ্রাহক অঙ্গ থেকে কেন্দ্রীয় স্নায়ুতন্ত্রের দিকে উদ্দীপনা বহন করে।",
      distractorAnalysis: {
        opt_bio_10_45_b: "আজ্ঞাবাহী বা মোটর নিউরন কেন্দ্রীয় স্নায়ুতন্ত্র থেকে পেশিতে নির্দেশ নেয়।",
        opt_bio_10_45_c: "সংযোগকারী নিউরন সুষুম্নাকাণ্ডের ভেতরে থেকে সংবেদী ও আজ্ঞাবাহী নিউরনকে যুক্ত করে।",
        opt_bio_10_45_d: "সোয়ান কোষ মায়েলিন তৈরি করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 217
      },
      proTipShortcut: "গ্রাহক থেকে সুষুম্নাকাণ্ডে আনে = সংবেদী নিউরন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_46",
    topicId: "top_ssc_biology_ch10_5",
    type: "MCQ",
    stem: "প্রতিবর্তী ক্রিয়ায় সুষুম্নাকাণ্ডের নির্দেশ পেয়ে অঙ্গটিকে তাৎক্ষণিকভাবে বিপদ থেকে সরিয়ে আনে কোন অংশ?",
    options: [
      { id: "opt_bio_10_46_a", text: "কারক অঙ্গ বা পেশি", isCorrect: true },
      { id: "opt_bio_10_46_b", text: "গ্রাহক অঙ্গ বা ত্বক", isCorrect: false },
      { id: "opt_bio_10_46_c", text: "সংবেদী নিউরন", isCorrect: false },
      { id: "opt_bio_10_46_d", text: "সংযোগকারী নিউরন", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: কারক অঙ্গ বা পেশি।",
      coreConcept: "মোটর নিউরনের সংকেত পেয়ে কারক অঙ্গ (সাধারণত পেশি বা গ্রন্থি) সংকুচিত হয়ে অঙ্গ প্রত্যাহার করে।",
      distractorAnalysis: {
        opt_bio_10_46_b: "গ্রাহক অঙ্গ উদ্দীপনা গ্রহণ করে মাত্র।",
        opt_bio_10_46_c: "সংবেদী নিউরন উদ্দীপনা বহন করে কেন্দ্রে নেয়।",
        opt_bio_10_46_d: "সংযোগকারী নিউরন কেবল সংকেত মোটর নিউরনে পৌঁছে দেয়; নিজে অঙ্গ নাড়ায় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 218
      },
      proTipShortcut: "কাজ সম্পাদন করে হাত সরায় = কারক পেশি (Effector)।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_47",
    topicId: "top_ssc_biology_ch10_5",
    type: "MCQ",
    stem: "আগুনে হাত লাগলে মানুষ হাত সরিয়ে নেওয়ার 'পরে' তীব্র যন্ত্রণা অনুভব করে কেন?",
    options: [
      { id: "opt_bio_10_47_a", text: "মস্তিষ্কে সংকেত পৌঁছাতে তুলনামূলক বেশি সময় লাগে", isCorrect: true },
      { id: "opt_bio_10_47_b", text: "সুষুম্নাকাণ্ড ব্যথার সংকেত স্থায়ীভাবে আটকে রাখে", isCorrect: false },
      { id: "opt_bio_10_47_c", text: "হাতের ত্বকে ব্যথা গ্রহণের কোনো গ্রাহক থাকে না", isCorrect: false },
      { id: "opt_bio_10_47_d", text: "মোটর নিউরন ব্যথার সংকেত মস্তিষ্কে বয়ে নেয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: মস্তিষ্কে সংকেত পৌঁছাতে তুলনামূলক বেশি সময় লাগে।",
      coreConcept: "প্রতিবর্তী চক্রের পথ ছোট এবং সুষুম্নাকাণ্ডেই সম্পন্ন হয়, তাই হাত আগে সরে। অনুভূতির সংকেত সুষুম্নাকাণ্ড হয়ে মস্তিষ্কে পৌঁছালে তবেই ব্যথা উপলব্ধি হয়।",
      distractorAnalysis: {
        opt_bio_10_47_b: "সংকেত আটকে থাকে না; সুষুম্নাকাণ্ড থেকে তা মস্তিষ্কেও যায়, তাই পরে ব্যথা টের পাওয়া যায়।",
        opt_bio_10_47_c: "ত্বকে ব্যথার গ্রাহক আছে বলেই উদ্দীপনা সৃষ্টি হয়।",
        opt_bio_10_47_d: "মোটর নিউরন কেন্দ্র থেকে পেশির দিকে নির্দেশ নেয়; অনুভূতি বহন করে সংবেদী নিউরন।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 217
      },
      proTipShortcut: "আগে সরে হাত (সুষুম্নাকাণ্ড), পরে টের পাই ব্যথা (মস্তিষ্ক)।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_48",
    topicId: "top_ssc_biology_ch10_5",
    type: "MCQ",
    stem: "সংবেদী নিউরন সুষুম্নাকাণ্ডের কোন মূল (Root) দিয়ে ধূসর পদার্থে প্রবেশ করে?",
    options: [
      { id: "opt_bio_10_48_a", text: "পৃষ্ঠীয় মূল (Dorsal root)", isCorrect: true },
      { id: "opt_bio_10_48_b", text: "সম্মুখ মূল (Ventral root)", isCorrect: false },
      { id: "opt_bio_10_48_c", text: "কেন্দ্রীয় নালি (Central canal)", isCorrect: false },
      { id: "opt_bio_10_48_d", text: "ফোরামেন ম্যাগনাম (Foramen magnum)", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পৃষ্ঠীয় মূল (Dorsal root)।",
      coreConcept: "সংবেদী স্নায়ুতন্তু সর্বদা সুষুম্নাকাণ্ডের পৃষ্ঠীয় মূল (Dorsal root) দিয়ে প্রবেশ করে এবং মোটর তন্তু সম্মুখ মূল দিয়ে বের হয়।",
      distractorAnalysis: {
        opt_bio_10_48_b: "সম্মুখ বা ভেন্ট্রাল রুট দিয়ে মোটর নিউরন পেশির দিকে বের হয়।",
        opt_bio_10_48_c: "কেন্দ্রীয় নালিতে তরল থাকে; এটি স্নায়ুতন্তুর প্রবেশপথ নয়।",
        opt_bio_10_48_d: "ফোরামেন ম্যাগনাম করোটির পেছনের ছিদ্র, যেখান থেকে মেরুরজ্জু শুরু হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 218
      },
      proTipShortcut: "Sensory = Dorsal (পৃষ্ঠীয়); Motor = Ventral (সম্মুখ)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_49",
    topicId: "top_ssc_biology_ch10_5",
    type: "MCQ",
    stem: "প্রতিবর্তী চক্রে সুষুম্নাকাণ্ডের ধূসর অংশে সংবেদী ও আজ্ঞাবাহী নিউরনের মধ্যে সংযোগ ঘটায় কোনটি?",
    options: [
      { id: "opt_bio_10_49_a", text: "সংযোগকারী নিউরন", isCorrect: true },
      { id: "opt_bio_10_49_b", text: "সংবেদী নিউরন", isCorrect: false },
      { id: "opt_bio_10_49_c", text: "আজ্ঞাবাহী নিউরন", isCorrect: false },
      { id: "opt_bio_10_49_d", text: "নিউরিলেমা", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: সংযোগকারী নিউরন।",
      coreConcept: "সংযোগকারী নিউরনকে মধ্যবর্তী বা রিলে নিউরনও বলে। এটি সংবেদী নিউরনের সংকেত তড়িৎ রাসায়নিক পদ্ধতিতে আজ্ঞাবাহী নিউরনের ডেনড্রাইটে পৌঁছে দেয়।",
      distractorAnalysis: {
        opt_bio_10_49_b: "সংবেদী নিউরন গ্রাহক থেকে সুষুম্নাকাণ্ডে সংকেত আনে।",
        opt_bio_10_49_c: "আজ্ঞাবাহী নিউরন সুষুম্নাকাণ্ড থেকে পেশিতে নির্দেশ নেয়।",
        opt_bio_10_49_d: "নিউরিলেমা অ্যাক্সনের পাতলা আবরণ, কোনো নিউরন নয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 217
      },
      proTipShortcut: "মাঝের সেতু = সংযোগকারী বা রিলে নিউরন।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_50",
    topicId: "top_ssc_biology_ch10_5",
    type: "MCQ",
    stem: "হাঁটুর নিচে টোকা দিলে পা নিজে থেকে সামনে ছিটকে ওঠে। এটি কোন ধরনের ঘটনা?",
    options: [
      { id: "opt_bio_10_50_a", text: "প্রতিবর্তী ক্রিয়া", isCorrect: true },
      { id: "opt_bio_10_50_b", text: "ঐচ্ছিক ক্রিয়া", isCorrect: false },
      { id: "opt_bio_10_50_c", text: "হরমোনের প্রভাব", isCorrect: false },
      { id: "opt_bio_10_50_d", text: "খিঁচুনি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: প্রতিবর্তী ক্রিয়া।",
      coreConcept: "টোকায় ঊরুর সামনের পেশিতে টান পড়ে, সেই সংকেত সুষুম্নাকাণ্ড হয়ে পেশিতে ফিরে এসে পা সামনে ছোড়ে। এটি প্রতিবর্তী ক্রিয়া, তাই চিকিৎসক স্নায়ুর সুস্থতা বুঝতে এটি পরীক্ষা করেন। (উদাহরণটি বইয়ের বাইরের।)",
      distractorAnalysis: {
        opt_bio_10_50_b: "পা তোলার জন্য ব্যক্তি আগে চিন্তা করে না, তাই এটি ঐচ্ছিক নয়।",
        opt_bio_10_50_c: "হরমোন রক্তের মাধ্যমে ধীরে কাজ করে; এত দ্রুত সাড়া দেয় না।",
        opt_bio_10_50_d: "খিঁচুনি মস্তিষ্কের অস্বাভাবিকতার লক্ষণ; সুস্থ মানুষেও হাঁটুর এ সাড়া দেখা যায়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 217
      },
      proTipShortcut: "চিন্তার আগেই সাড়া = প্রতিবর্তী ক্রিয়া।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_51",
    topicId: "top_ssc_biology_ch10_5",
    type: "MCQ",
    stem: "চোখে হঠাৎ টর্চের তীব্র আলো ফেললে চোখের তারা ছোট হয়ে যায় কেন?",
    options: [
      { id: "opt_bio_10_51_a", text: "আইরিশের গোলাকার পেশি সংকুচিত হয়", isCorrect: true },
      { id: "opt_bio_10_51_b", text: "রেটিনার নিউরন বিভাজিত হতে থাকে", isCorrect: false },
      { id: "opt_bio_10_51_c", text: "চোখে হরমোনের ক্ষরণ বন্ধ হয়ে যায়", isCorrect: false },
      { id: "opt_bio_10_51_d", text: "চোখের লেন্স সাময়িকভাবে সরে যায়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আইরিশের গোলাকার পেশি সংকুচিত হয়।",
      coreConcept: "আলোর তাড়না রেটিনা থেকে মস্তিষ্কে পৌঁছালে তার নির্দেশে আইরিশের বৃত্তাকার পেশি সংকুচিত হয়, ফলে চোখের তারা ছোট হয়। এটি স্বয়ংক্রিয় প্রতিক্রিয়া।",
      distractorAnalysis: {
        opt_bio_10_51_b: "নিউরন বিভাজিত হয় না; রেটিনা কেবল আলোর উদ্দীপনা গ্রহণ করে তাড়না পাঠায়।",
        opt_bio_10_51_c: "এটি স্নায়বিক সাড়া, হরমোনের নয়; হরমোন এত দ্রুত কাজ করে না।",
        opt_bio_10_51_d: "লেন্স সরে গিয়ে তারা ছোট হয় না; তারার আকার নিয়ন্ত্রণ করে আইরিশ।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 217
      },
      proTipShortcut: "তীব্র আলো → আইরিশের পেশি সংকোচন → তারা ছোট।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_52",
    topicId: "top_ssc_biology_ch10_5",
    type: "MCQ",
    stem: "কোনো হাতের সাথে যুক্ত মেরুরজ্জীয় স্নায়ুগুলোর সম্মুখ মূল (Ventral root) সম্পূর্ণ কেটে গেলে ওই হাতে কী ঘটবে?",
    options: [
      { id: "opt_bio_10_52_a", text: "অনুভূতি থাকবে, কিন্তু পেশি নাড়ানো যাবে না", isCorrect: true },
      { id: "opt_bio_10_52_b", text: "অনুভূতি থাকবে না, কিন্তু পেশি নাড়ানো যাবে", isCorrect: false },
      { id: "opt_bio_10_52_c", text: "অনুভূতি ও পেশির চলন দুটোই অক্ষত থাকবে", isCorrect: false },
      { id: "opt_bio_10_52_d", text: "চিন্তা ও স্মৃতিশক্তি একেবারে নষ্ট হয়ে যাবে", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অনুভূতি থাকবে, কিন্তু পেশি নাড়ানো যাবে না।",
      coreConcept: "সম্মুখ মূল দিয়ে আজ্ঞাবাহী (মোটর) তন্তু বের হয়, আর পৃষ্ঠীয় মূল দিয়ে সংবেদী তন্তু ঢোকে। তাই সম্মুখ মূল কাটলে অনুভূতি থাকে, কিন্তু পেশিতে নির্দেশ পৌঁছায় না।",
      distractorAnalysis: {
        opt_bio_10_52_b: "সংবেদী তন্তু থাকে পৃষ্ঠীয় মূলে; সেটি কাটলে এমন হতো।",
        opt_bio_10_52_c: "ভেন্ট্রাল রুট কেটে গেলে মোটর ক্রিয়া অক্ষত থাকা অসম্ভব।",
        opt_bio_10_52_d: "চিন্তা ও স্মৃতি নিয়ন্ত্রণ করে সেরিব্রাম; মেরুরজ্জুর স্নায়ুমূল কাটলে তা নষ্ট হয় না।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 218
      },
      proTipShortcut: "মোটর নষ্ট = নড়াচড়া বন্ধ; সেন্সরি নষ্ট = অনুভূতি বন্ধ।"
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.5: CQs (Questions 53, 54)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_53",
    topicId: "top_ssc_biology_ch10_5",
    type: "CQ_CREATIVE",
    stem: "রান্নাঘরে কাজ করার সময় অসাবধানতায় তিশার হাত একটি গরম কড়াইয়ে লাগল। চোখের পলকে সে হাত সরিয়ে নিল। হাত সরানোর পরমুহূর্তে সে তীব্র জ্বালাপোড়া অনুভব করল এবং কেঁদে উঠল।",
    options: null,
    explanation: {
      directAnswer: "তিশার হাত সরেছে প্রতিবর্তী ক্রিয়ায়: ত্বক → সংবেদী নিউরন → সুষুম্নাকাণ্ডের সংযোগকারী নিউরন → আজ্ঞাবাহী নিউরন → পেশি। মস্তিষ্কে সংকেত পৌঁছে বিশ্লেষিত হতে বেশি সময় লাগে, তাই ব্যথা টের পেয়েছে পরে।",
      coreConcept: "প্রতিবর্তী চক্রে পেশি তাৎক্ষণিক হাত সরিয়ে অঙ্গহানি বাঁচায় এবং পরে মস্তিষ্কে সংকেত গিয়ে ব্যথা তৈরি করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 217
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "সুষুম্নাকাণ্ড দ্বারা নিয়ন্ত্রিত স্বয়ংক্রিয় প্রতিক্রিয়া লিখলে ১।" },
      kha: { mark: 2, criteria: "পাঁচটি উপাদানের নাম লিখলে ১; ক্রম সঠিক হলে আরও ১।" },
      ga: { mark: 3, criteria: "ঘটনাটিকে প্রতিবর্তী ক্রিয়া বললে ১; সংবেদী → সংযোগকারী → আজ্ঞাবাহী পথ ঠিক লিখলে ১; ত্বককে গ্রাহক ও পেশিকে কারক হিসেবে উদ্দীপকের সাথে মেলালে ১।" },
      gha: { mark: 4, criteria: "হাত সরানোয় সুষুম্নাকাণ্ডের ভূমিকা লিখলে ১; ব্যথা উপলব্ধিতে মস্তিষ্কের ভূমিকা লিখলে ১; পথ ও সময়ের পার্থক্যের কারণ দিলে ১; আত্মরক্ষায় তাৎপর্যসহ সিদ্ধান্তে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_54",
    topicId: "top_ssc_biology_ch10_5",
    type: "CQ_CREATIVE",
    stem: "বিজ্ঞান ক্লাসে শিক্ষক প্রতিবর্তী চক্রের একটি প্রবাহচিত্র বোর্ডে আঁকলেন: [উদ্দীপক: পায়ে পেরেক ফোটা] → [অংশ ১] → [অংশ ২] → [সুষুম্নাকাণ্ড] → [অংশ ৩] → [অংশ ৪: সংকুচিত হয়ে পা তোলা]। তিনি বললেন, “এই চক্রের কোনো একটি উপাদান নিষ্ক্রিয় হলে দেহের স্বাভাবিক আত্মরক্ষা ব্যবস্থা ভেঙে পড়ে।”",
    options: null,
    explanation: {
      directAnswer: "অংশ ১ ত্বক (গ্রাহক), অংশ ২ সংবেদী নিউরন, অংশ ৩ আজ্ঞাবাহী নিউরন, অংশ ৪ পেশি (কারক)। অংশ ২ অকেজো হলে ব্যথার সংকেত সুষুম্নাকাণ্ড বা মস্তিষ্কে পৌঁছাবে না, তাই পা সরবে না, ব্যথাও টের পাওয়া যাবে না।",
      coreConcept: "প্রতিবর্তী চক্রের প্রতিটি উপাদান অক্ষত থাকলেই স্বয়ংক্রিয় আত্মরক্ষা সম্ভব।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৫",
        pageNumber: 217
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "নির্দেশে সাড়া দেওয়া পেশি বা গ্রন্থি লিখলে ১।" },
      kha: { mark: 2, criteria: "সাড়াটিকে প্রতিবর্তী ক্রিয়া বললে ১; স্নায়ুপথ ও সুষুম্নাকাণ্ডের সুস্থতা যাচাইয়ের উদ্দেশ্য লিখলে ১।" },
      ga: { mark: 3, criteria: "তিনটি অংশের প্রতিটি ঠিক শনাক্ত করে কাজ লিখলে ১ করে, মোট ৩।" },
      gha: { mark: 4, criteria: "অংশ ২-কে সংবেদী নিউরন বললে ১; প্রতিবর্তী সাড়া বন্ধ হওয়ার ধাপ লিখলে ১; ব্যথা না পাওয়া ও তার ঝুঁকি লিখলে ১; ইচ্ছাকৃত চলন থাকবে এমন পার্থক্য দেখিয়ে সিদ্ধান্তে ১।" }
    },
    difficulty: "HARD",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.6: মানব অন্তঃক্ষরা গ্রন্থি ও হরমোনসমূহ (Part 1: MCQs 55-58)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_55",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "আকারে সবচেয়ে ছোট হলেও মানবদেহের প্রধান হরমোন উৎপাদনকারী গ্রন্থি কোনটি?",
    options: [
      { id: "opt_bio_10_55_a", text: "পিটুইটারি", isCorrect: true },
      { id: "opt_bio_10_55_b", text: "থাইরয়েড", isCorrect: false },
      { id: "opt_bio_10_55_c", text: "অ্যাডরেনাল", isCorrect: false },
      { id: "opt_bio_10_55_d", text: "অগ্ন্যাশয়", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: পিটুইটারি।",
      coreConcept: "পিটুইটারি বা হাইপোফাইসিস মস্তিষ্কের নিচে অবস্থিত। এর হরমোনের সংখ্যা বেশি এবং অন্য গ্রন্থির ওপর প্রভাবও বেশি, তাই একে প্রধান বা প্রভু গ্রন্থি বলা হয়।",
      distractorAnalysis: {
        opt_bio_10_55_b: "থাইরয়েড বিপাক নিয়ন্ত্রণ করে, অন্যান্য গ্রন্থি নিয়ন্ত্রণ করে না।",
        opt_bio_10_55_c: "অ্যাডরেনাল সংকটকালীন হরমোন ক্ষরণ করে।",
        opt_bio_10_55_d: "অগ্ন্যাশয় একটি মিশ্র গ্রন্থি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 221
      },
      proTipShortcut: "সবচেয়ে ছোট, তবু সবার প্রধান = পিটুইটারি।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_56",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "শৈশবে পিটুইটারি গ্রন্থি থেকে গ্রোথ হরমোন (GH) অতিমাত্রায় নিঃসৃত হলে কোন শারীরিক অসংগতি সৃষ্টি হয়?",
    options: [
      { id: "opt_bio_10_56_a", text: "অতিকায়ত্ব", isCorrect: true },
      { id: "opt_bio_10_56_b", text: "বামনত্ব", isCorrect: false },
      { id: "opt_bio_10_56_c", text: "ক্রেটিনিজম", isCorrect: false },
      { id: "opt_bio_10_56_d", text: "গলগণ্ড", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: অতিকায়ত্ব।",
      coreConcept: "পিটুইটারির সোমাটোট্রপিক হরমোন দেহের বৃদ্ধি ঘটায়। শৈশবে এর ক্ষরণ অতিরিক্ত হলে দেহ অস্বাভাবিক লম্বা হয় (অতিকায়ত্ব), কম হলে খাটো থাকে (বামনত্ব)। রোগ দুটির নাম বইয়ে নেই, অতিরিক্ত তথ্য।",
      distractorAnalysis: {
        opt_bio_10_56_b: "গ্রোথ হরমোন কম ক্ষরিত হলে বামনত্ব (Dwarfism) ঘটে।",
        opt_bio_10_56_c: "ক্রেটিনিজম থাইরক্সিনের অভাবে শিশুদের ঘটে।",
        opt_bio_10_56_d: "গলগণ্ড খাবারে আয়োডিনের অভাবে থাইরয়েড গ্রন্থির বৃদ্ধি।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 221
      },
      proTipShortcut: "GH বেশি = জায়গান্টিজম (অতিকায়ত্ব); GH কম = বামনত্ব।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_57",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "থাইরয়েড গ্রন্থিতে থাইরক্সিন তৈরির জন্য খাদ্যের কোন উপাদানটি অপরিহার্য?",
    options: [
      { id: "opt_bio_10_57_a", text: "আয়োডিন", isCorrect: true },
      { id: "opt_bio_10_57_b", text: "আয়রন", isCorrect: false },
      { id: "opt_bio_10_57_c", text: "ক্যালসিয়াম", isCorrect: false },
      { id: "opt_bio_10_57_d", text: "জিঙ্ক", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: আয়োডিন।",
      coreConcept: "খাবারের আয়োডিন ব্যবহার করে থাইরয়েড গ্রন্থি থাইরয়েড হরমোন তৈরি করে। এই হরমোন স্বাভাবিক বৃদ্ধি ও বিপাকীয় কাজ নিয়ন্ত্রণ করে। সামুদ্রিক মাছ আয়োডিনের অন্যতম উৎস।",
      distractorAnalysis: {
        opt_bio_10_57_b: "আয়রন রক্তের হিমোগ্লোবিন তৈরির মূল খনিজ।",
        opt_bio_10_57_c: "ক্যালসিয়াম অস্থি গঠন ও পেশি সংকোচনের খনিজ।",
        opt_bio_10_57_d: "জিঙ্ক এনজাইম সক্রিয়তায় কাজ করে।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      },
      proTipShortcut: "আয়োডিন নেই → থাইরক্সিন নেই → গলগণ্ড।"
    },
    difficulty: "EASY",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_58",
    topicId: "top_ssc_biology_ch10_6",
    type: "MCQ",
    stem: "শৈশবে থাইরয়েড হরমোনের তীব্র ঘাটতিতে মানসিক ও দৈহিক বিকাশ বাধা পাওয়ার অবস্থাকে কী বলে?",
    options: [
      { id: "opt_bio_10_58_a", text: "ক্রেটিনিজম", isCorrect: true },
      { id: "opt_bio_10_58_b", text: "ডায়াবেটিস", isCorrect: false },
      { id: "opt_bio_10_58_c", text: "টিটেনি", isCorrect: false },
      { id: "opt_bio_10_58_d", text: "অ্যাক্রোমেগালি", isCorrect: false }
    ],
    explanation: {
      directAnswer: "সঠিক উত্তর: ক্রেটিনিজম।",
      coreConcept: "থাইরয়েড হরমোনের ঘাটতিতে শিশুর মানসিক বিকাশ বাধা পায়, চামড়া খসখসে ও মুখমণ্ডল গোলাকার হয় এবং বৃদ্ধি কমে যায়। এ অবস্থার চিকিৎসাবিজ্ঞানের নাম ক্রেটিনিজম (নামটি বইয়ে নেই)।",
      distractorAnalysis: {
        opt_bio_10_58_b: "ডায়াবেটিস ইনসুলিনের ঘাটতিতে হয়।",
        opt_bio_10_58_c: "টিটেনি প্যারাথরমোনের অভাবে রক্তে ক্যালসিয়াম কমে পেশির খিঁচুনি।",
        opt_bio_10_58_d: "অ্যাক্রোমেগালি প্রাপ্তবয়স্কদের অতিরিক্ত GH ক্ষরণে হয়।"
      },
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      },
      proTipShortcut: "শিশুদের থাইরক্সিনের অভাব = ক্রেটিনিজম (Cretinism)।"
    },
    difficulty: "MEDIUM",
    boardSource: "মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },

  // -------------------------------------------------------------
  // Topic 10.6: CQs (Questions 59, 60)
  // -------------------------------------------------------------
  {
    id: "q_bio_10_59",
    topicId: "top_ssc_biology_ch10_6",
    type: "CQ_CREATIVE",
    stem: "হাসপাতালে ১৫ বছর বয়সী এক কিশোরকে আনা হলো, যার উচ্চতা বয়সের তুলনায় অনেক কম এবং কয়েক বছর ধরে প্রায় বাড়েনি। একই দিনে ৪০ বছর বয়সী এক নারী এলেন, যাঁর গলার সামনের অংশ অস্বাভাবিক ফুলে গেছে। পরীক্ষা করে চিকিৎসক বললেন, “প্রথম রোগীর সমস্যাটি মস্তিষ্কের নিচের একটি প্রধান গ্রন্থির হরমোনের ঘাটতিজনিত। দ্বিতীয় রোগীর সমস্যা হয়েছে খাদ্যে একটি প্রয়োজনীয় উপাদানের অভাবে।”",
    options: null,
    explanation: {
      directAnswer: "কিশোরটির পিটুইটারি থেকে বৃদ্ধি হরমোন (সোমাটোট্রপিক) কম নিঃসৃত হওয়ায় দৈহিক বৃদ্ধি থেমে গেছে। নারীটির গলগণ্ড হয়েছে আয়োডিনের অভাবে; আয়োডিনযুক্ত লবণ এ রোগ প্রতিরোধের সহজ ও কার্যকর উপায়।",
      coreConcept: "পিটুইটারির বৃদ্ধি হরমোন দৈহিক বৃদ্ধি এবং আয়োডিননির্ভর থাইরয়েড হরমোন বিপাক ও বিকাশ নিয়ন্ত্রণ করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 222
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "নালিবিহীন এবং রক্তের মাধ্যমে পরিবহন, দুটিই লিখলে ১।" },
      kha: { mark: 2, criteria: "হরমোনের সংখ্যা বেশি লিখলে ১; অন্য গ্রন্থির ওপর প্রভাব লিখলে ১।" },
      ga: { mark: 3, criteria: "পিটুইটারি শনাক্ত করলে ১; সোমাটোট্রপিক বা বৃদ্ধি হরমোনের কাজ লিখলে ১; ঘাটতির সাথে অস্থির বৃদ্ধি থেমে যাওয়া মেলালে ১।" },
      gha: { mark: 4, criteria: "গলগণ্ড ও আয়োডিনের অভাব শনাক্ত করলে ১; আয়োডিন, থাইরক্সিন ও গ্রন্থি ফোলার সম্পর্ক দিলে ১; লবণ কেন উপযোগী তার যুক্তিতে ১; প্রতিরোধে গুরুত্ব নিয়ে সিদ্ধান্তে ১।" }
    },
    difficulty: "MEDIUM",
    boardSource: "সৃজনশীল মডেল প্রশ্ন",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  },
  {
    id: "q_bio_10_60",
    topicId: "top_ssc_biology_ch10_6",
    type: "CQ_CREATIVE",
    stem: "একটি সেমিনারে একজন পুষ্টিবিদ বললেন, “রক্তে ক্যালসিয়াম ও ফসফরাসের ভারসাম্য এবং দেহের বিপাকীয় কাজ ঠিক রাখা অত্যন্ত জরুরি। গলায় ট্রাকিয়ার ওপরের অংশে একটি গ্রন্থি এবং তার পেছনে চারটি ছোট গ্রন্থি আছে। এসব গ্রন্থির হরমোন আমাদের পেশি, হাড় ও বিপাক সুস্থ রাখে।”",
    options: null,
    explanation: {
      directAnswer: "গ্রন্থি দুটি থাইরয়েড ও প্যারাথাইরয়েড; ক্যালসিটোনিন রক্তে ক্যালসিয়াম কমায় ও প্যারাথরমোন বাড়ায়। থাইরক্সিন বিপাক, দৈহিক বৃদ্ধি ও মানসিক বিকাশ নিয়ন্ত্রণ করে বলে শৈশবে এর ঘাটতি সবচেয়ে ক্ষতিকর।",
      coreConcept: "থাইরয়েড ও প্যারাথাইরয়েড গ্রন্থির হরমোন বিপাক ও রক্তের ক্যালসিয়াম নিয়ন্ত্রণ করে।",
      textbookCitation: {
        bookTitle: "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        chapterName: "দশম অধ্যায়: সমন্বয় · ১০.৬",
        pageNumber: 221
      }
    },
    cqRubric: {
      ka: { mark: 1, criteria: "প্যারাথাইরয়েড গ্রন্থির নাম লিখলে ১।" },
      kha: { mark: 2, criteria: "মানসিক বিকাশে বাধা লিখলে ১; দৈহিক একটি লক্ষণ লিখলে ১।" },
      ga: { mark: 3, criteria: "গ্রন্থি দুটি শনাক্ত করলে ১; প্যারাথরমোনের ভূমিকা লিখলে ১; ক্যালসিটোনিনের বিপরীত ভূমিকা লিখলে ১।" },
      gha: { mark: 4, criteria: "হরমোনটিকে থাইরক্সিন বললে ১; দৈহিক বৃদ্ধি ও বিপাকে ভূমিকা লিখলে ১; মানসিক বিকাশে ভূমিকা লিখলে ১; ঘাটতির ফল বিচার করে সিদ্ধান্ত দিলে ১।" }
    },
    difficulty: "HARD",
    boardSource: "ক্যাডেট কলেজ মডেল",
    isVerified: true,
    status: ContentStatus.PUBLISHED,
    version: 1,
  }
];
