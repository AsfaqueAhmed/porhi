import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter6QuestionsBatch1: QuestionData[] = [
  {
    "id": "q_bio_6_01",
    "topicId": "top_ssc_biology_ch6_1",
    "type": "MCQ",
    "stem": "কলয়েডধর্মী শুষ্ক বা আধা-শুষ্ক পদার্থ কর্তৃক তরল পদার্থ শোষণের প্রক্রিয়াকে কী বলে?",
    "options": [
      {
        "id": "opt_bio_6_01_a",
        "text": "ইমবাইবিশন",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_01_b",
        "text": "ব্যাপন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_01_c",
        "text": "অভিস্রবণ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_01_d",
        "text": "প্রস্বেদন",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: ইমবাইবিশন।",
      "coreConcept": "সেলুলোজ, স্টার্চ ও জিলাটিন হাইড্রোফিলিক বা পানিপ্রিয় কলয়েড। শুকনা অবস্থায় এরা তরলের সংস্পর্শে এলে তা শুষে স্ফীত হয়; কোষপ্রাচীর ও প্রোটোপ্লাজমও এভাবে পানি নেয়।",
      "distractorAnalysis": {
        "opt_bio_6_01_b": "ব্যাপনে অণু বেশি ঘনত্বের এলাকা থেকে কম ঘনত্বের এলাকায় ছড়ায়; কলয়েডের শোষণ এর শর্ত নয়।",
        "opt_bio_6_01_c": "অভিস্রবণের জন্য বৈষম্যভেদ্য পর্দা ও দুটি ভিন্ন ঘনত্বের দ্রবণ প্রয়োজন।",
        "opt_bio_6_01_d": "প্রস্বেদন হলো উদ্ভিদের বায়বীয় অঙ্গ দিয়ে বাষ্পাকারে পানি বের হওয়া।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 127
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_02",
    "topicId": "top_ssc_biology_ch6_1",
    "type": "MCQ",
    "stem": "উদ্ভিদ মাটি থেকে মূলত কোন ধরনের পানি মূলরোমের সাহায্যে শোষণ করে?",
    "options": [
      {
        "id": "opt_bio_6_02_a",
        "text": "কৈশিক পানি",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_02_b",
        "text": "ভূগর্ভের গভীর পানি",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_02_c",
        "text": "নিষ্কাশিত মহাকর্ষীয় পানি",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_02_d",
        "text": "রাসায়নিকভাবে যুক্ত পানি",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: কৈশিক পানি।",
      "coreConcept": "মাটির কণার ফাঁকে আটকে থাকা কৈশিক পানিই (capillary water) মূলরোম শোষণ করে।",
      "distractorAnalysis": {
        "opt_bio_6_02_b": "ভূগর্ভস্থ গভীর পানি সাধারণ মূলের নাগালের বাইরে থাকে।",
        "opt_bio_6_02_c": "মহাকর্ষীয় পানি মাটির নিচে চুইয়ে চলে যায়, উদ্ভিদ তা পায় না।",
        "opt_bio_6_02_d": "রাসায়নিকভাবে যুক্ত পানি মাটির খনিজের সাথে আবদ্ধ থাকে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 129
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_03",
    "topicId": "top_ssc_biology_ch6_1",
    "type": "MCQ",
    "stem": "উদ্ভিদকোষের কোন অংশটি অভিস্রবণ প্রক্রিয়ায় বৈষম্যভেদ্য পর্দা (Selectively permeable) হিসেবে কাজ করে?",
    "options": [
      {
        "id": "opt_bio_6_03_a",
        "text": "কোষঝিল্লি",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_03_b",
        "text": "কোষপ্রাচীর",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_03_c",
        "text": "কিউটিকল",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_03_d",
        "text": "কোষরস",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: কোষঝিল্লি।",
      "coreConcept": "কোষঝিল্লি বৈষম্যভেদ্য: দ্রাবক পার হয়, কিন্তু সব দ্রাব অবাধে পার হতে পারে না। তাই কোষে অভিস্রবণ ঘটে।",
      "distractorAnalysis": {
        "opt_bio_6_03_b": "সেলুলোজের কোষপ্রাচীর ভেদ্য; দ্রাব ও দ্রাবক দুটিই পার হতে পারে।",
        "opt_bio_6_03_c": "কিউটিকল পাতার বাইরের আবরণ; এটি পানি বের হওয়া কমায়।",
        "opt_bio_6_03_d": "কোষরস হলো পানি ও দ্রবীভূত লবণ, কোনো পর্দা নয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 128
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_04",
    "topicId": "top_ssc_biology_ch6_1",
    "type": "MCQ",
    "stem": "পাতার মেসোফিল টিস্যুর পানির ঘাটতিযুক্ত কোষ পাশের কোষ থেকে পানি টেনে নেয় কিসের ফলে?",
    "options": [
      {
        "id": "opt_bio_6_04_a",
        "text": "ব্যাপন চাপ ঘাটতি",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_04_b",
        "text": "আপেক্ষিক আর্দ্রতা",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_04_c",
        "text": "বায়ুমণ্ডলীয় চাপ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_04_d",
        "text": "ক্যালোজ জমা হওয়া",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: ব্যাপন চাপ ঘাটতি।",
      "coreConcept": "একই বায়ুচাপে দ্রবণ ও দ্রাবকের ব্যাপন চাপের পার্থক্যই ব্যাপন চাপ ঘাটতি। প্রস্বেদনে পানি হারানো কোষে এই ঘাটতি তৈরি হয় বলে সে পাশের কোষ থেকে পানি টানে। পানি কম → ঘাটতি বেশি → টান বেশি।",
      "distractorAnalysis": {
        "opt_bio_6_04_b": "আপেক্ষিক আর্দ্রতা বায়ুর জলীয়বাষ্পের অনুপাত; এটি প্রস্বেদনের বাহ্যিক প্রভাবক।",
        "opt_bio_6_04_c": "বায়ুমণ্ডলীয় চাপ দুই পাশের কোষে একই থাকে, তাই পানি টানার কারণ হয় না।",
        "opt_bio_6_04_d": "ক্যালোজ শীতকালে সিভনলের রন্ধ্রে জমে খাদ্য চলাচল কমায়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 128
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_05",
    "topicId": "top_ssc_biology_ch6_1",
    "type": "MCQ",
    "stem": "উদ্ভিদের সক্রিয় শোষণকে (Active absorption) নিষ্ক্রিয় শোষণ থেকে কোন বৈশিষ্ট্য আলাদা করে?",
    "options": [
      {
        "id": "opt_bio_6_05_a",
        "text": "বিপাকীয় শক্তির প্রয়োজন হয়",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_05_b",
        "text": "কেবল পানি শোষিত হয়",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_05_c",
        "text": "মূলের কোনো ভূমিকা থাকে না",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_05_d",
        "text": "কেবল রাতের বেলায় ঘটে",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: বিপাকীয় শক্তির প্রয়োজন হয়।",
      "coreConcept": "সক্রিয় শোষণে খনিজ লবণ পরিবহনের জন্য কোষে উৎপন্ন বিপাকীয় শক্তি লাগে। নিষ্ক্রিয় শোষণে ইমবাইবিশন ও অভিস্রবণে লবণ ঢোকে, শক্তি লাগে না। সক্রিয় = শক্তি লাগে।",
      "distractorAnalysis": {
        "opt_bio_6_05_b": "সক্রিয় শোষণে খনিজ লবণ আয়নরূপে শোষিত হয়, শুধু পানি নয়।",
        "opt_bio_6_05_c": "দুই ধরনের শোষণই মূলের মাধ্যমে ঘটে।",
        "opt_bio_6_05_d": "দিন-রাতের কোনো শর্ত সক্রিয় শোষণের সংজ্ঞায় নেই।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 130
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_06",
    "topicId": "top_ssc_biology_ch6_1",
    "type": "MCQ",
    "stem": "উদ্ভিদ মাটি থেকে খনিজ লবণ কোন রূপে শোষণ করে?",
    "options": [
      {
        "id": "opt_bio_6_06_a",
        "text": "আয়ন হিসেবে",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_06_b",
        "text": "কঠিন লবণের দানা হিসেবে",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_06_c",
        "text": "গ্যাসীয় অণু হিসেবে",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_06_d",
        "text": "জৈব যৌগ হিসেবে",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: আয়ন হিসেবে।",
      "coreConcept": "মাটির পানিতে দ্রবীভূত লবণ আয়নে বিভক্ত থাকে, যেমন K⁺, NO₃⁻ ও Ca²⁺। মূলের অগ্রভাগের কোষ বিভাজন অঞ্চল প্রধানত এসব আয়ন শোষণ করে।",
      "distractorAnalysis": {
        "opt_bio_6_06_b": "কঠিন দানা মূলের কোষে ঢুকতে পারে না; আগে মাটির পানিতে দ্রবীভূত হতে হয়।",
        "opt_bio_6_06_c": "খনিজ লবণ মাটির পানিতে দ্রবীভূত থাকে, গ্যাস হিসেবে নয়।",
        "opt_bio_6_06_d": "উদ্ভিদ জৈব যৌগ নিজে তৈরি করে; মাটি থেকে নেয় অজৈব আয়ন।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 130
      }
    },
    "difficulty": "HARD",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_07",
    "topicId": "top_ssc_biology_ch6_1",
    "type": "MCQ",
    "stem": "কোষপ্রাচীর ও কোষান্তর্বর্তী স্থানের মধ্য দিয়ে পানির পরিবহন পথকে কী বলা হয়?",
    "options": [
      {
        "id": "opt_bio_6_07_a",
        "text": "অ্যাপোপ্লাস্ট পথ",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_07_b",
        "text": "সিমপ্লাস্ট পথ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_07_c",
        "text": "ফ্লোয়েম পথ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_07_d",
        "text": "সিভনল পথ",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: অ্যাপোপ্লাস্ট পথ।",
      "coreConcept": "নির্জীব কোষপ্রাচীর ও আন্তঃকোষীয় ফাঁক দিয়ে পানির অবাধ চলাচলকে অ্যাপোপ্লাস্ট বলে।",
      "distractorAnalysis": {
        "opt_bio_6_07_b": "সিমপ্লাস্ট পথে পানি কোষঝিল্লি পেরিয়ে সজীব কোষের ভেতর দিয়ে চলে।",
        "opt_bio_6_07_c": "ফ্লোয়েম পাতায় তৈরি খাদ্য পরিবহন করে, মূলরোম থেকে পানি নয়।",
        "opt_bio_6_07_d": "সিভনল ফ্লোয়েমের অংশ; এতে খাদ্য চলে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 129
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_08",
    "topicId": "top_ssc_biology_ch6_1",
    "type": "MCQ",
    "stem": "মূলরোম থেকে পানি এক কোষ থেকে পাশের কোষে যেতে যেতে কর্টেক্সে পৌঁছানোর পদ্ধতিকে কী বলে?",
    "options": [
      {
        "id": "opt_bio_6_08_a",
        "text": "কোষান্তর অভিস্রবণ",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_08_b",
        "text": "কিউটিকুলার প্রস্বেদন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_08_c",
        "text": "ফ্যাগোসাইটোসিস",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_08_d",
        "text": "সালোকসংশ্লেষণ",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: কোষান্তর অভিস্রবণ।",
      "coreConcept": "মূলরোমে ঢোকা পানি কোষ থেকে কোষে অভিস্রবণ (cell to cell osmosis) পদ্ধতিতে কর্টেক্স, অন্তঃত্বক ও পরিচক্র পেরিয়ে পরিবহন কলাগুচ্ছে পৌঁছায়।",
      "distractorAnalysis": {
        "opt_bio_6_08_b": "কিউটিকুলার প্রস্বেদনে কিউটিকল ভেদ করে পানি বাষ্পাকারে বের হয়।",
        "opt_bio_6_08_c": "ফ্যাগোসাইটোসিসে শ্বেত রক্তকোষ জীবাণু ভক্ষণ করে।",
        "opt_bio_6_08_d": "সালোকসংশ্লেষণে খাদ্য তৈরি হয়; এটি পানি চলার পদ্ধতি নয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 129
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_09",
    "topicId": "top_ssc_biology_ch6_2",
    "type": "MCQ",
    "stem": "উদ্ভিদের মোট প্রস্বেদনের শতকরা কত ভাগ পত্ররন্ধ্রের (Stomata) মাধ্যমে ঘটে?",
    "options": [
      {
        "id": "opt_bio_6_09_a",
        "text": "৯০% থেকে ৯৫%",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_09_b",
        "text": "৫০% থেকে ৬০%",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_09_c",
        "text": "১০% থেকে ২০%",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_09_d",
        "text": "১% থেকে ৩%",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: ৯০% থেকে ৯৫%।",
      "coreConcept": "মোট প্রস্বেদনের ৯০-৯৫% ঘটে পত্ররন্ধ্র দিয়ে। বাকি সামান্য অংশ কিউটিকল ও লেন্টিসেল দিয়ে ঘটে।",
      "distractorAnalysis": {
        "opt_bio_6_09_b": "৫০-৬০% অনেক কম মান, পত্ররন্ধ্রীয় প্রস্বেদন এর চেয়ে অনেক বেশি।",
        "opt_bio_6_09_c": "১০-২০% হলে পত্ররন্ধ্র প্রধান পথ হতো না; বাস্তবে এটিই প্রধান পথ।",
        "opt_bio_6_09_d": "অতি অল্প প্রস্বেদন হয় কিউটিকল ও লেন্টিসেল দিয়ে, পত্ররন্ধ্র দিয়ে নয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 133
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_10",
    "topicId": "top_ssc_biology_ch6_2",
    "type": "MCQ",
    "stem": "বিজ্ঞানী কার্টিস প্রস্বেদনকে কী নামে অভিহিত করেছিলেন?",
    "options": [
      {
        "id": "opt_bio_6_10_a",
        "text": "প্রয়োজনীয় ক্ষতি (Necessary Evil)",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_10_b",
        "text": "জীবনের তরল (Fluid of Life)",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_10_c",
        "text": "অপ্রয়োজনীয় ক্ষতি (Useless Loss)",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_10_d",
        "text": "শারীরবৃত্তীয় দুর্ঘটনা",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: প্রয়োজনীয় ক্ষতি (Necessary Evil)।",
      "coreConcept": "প্রস্বেদনে পানি হারালেও এর টানে পানি ও লবণ পাতায় ওঠে এবং পাতা ঠান্ডা থাকে। এই বিপরীতমুখী বৈশিষ্ট্যের জন্য কার্টিস একে প্রয়োজনীয় ক্ষতি বা অমঙ্গল বলেন।",
      "distractorAnalysis": {
        "opt_bio_6_10_b": "'জীবনের তরল' পানিকে বলা হয়।",
        "opt_bio_6_10_c": "কার্টিস প্রস্বেদনকে ক্ষতিকর বললেও অপ্রয়োজনীয় বলেননি।",
        "opt_bio_6_10_d": "প্রস্বেদন নিয়ন্ত্রিত ও স্বাভাবিক শারীরবৃত্তীয় প্রক্রিয়া, দুর্ঘটনা নয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 136
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_11",
    "topicId": "top_ssc_biology_ch6_2",
    "type": "MCQ",
    "stem": "আলোর উপস্থিতিতে প্রস্বেদনের হার বেড়ে যাওয়ার প্রধান কারণ কোনটি?",
    "options": [
      {
        "id": "opt_bio_6_11_a",
        "text": "পত্ররন্ধ্র খুলে যায়",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_11_b",
        "text": "পাতার কিউটিকল গলে যায়",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_11_c",
        "text": "মূলরোম শোষণ বন্ধ করে",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_11_d",
        "text": "বায়ুর আর্দ্রতা বেড়ে যায়",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: পত্ররন্ধ্র খুলে যায়।",
      "coreConcept": "আলোয় পত্ররন্ধ্র খোলে এবং পাতার তাপমাত্রাও বাড়ে, তাই প্রস্বেদন বাড়ে। অন্ধকারে পত্ররন্ধ্র বন্ধ থাকে।",
      "distractorAnalysis": {
        "opt_bio_6_11_b": "কিউটিকল আলোয় গলে না।",
        "opt_bio_6_11_c": "মূলের শোষণ বন্ধ হলে প্রস্বেদন বাড়ার বদলে কমত।",
        "opt_bio_6_11_d": "আর্দ্রতা বাড়লে প্রস্বেদন কমে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 134
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_12",
    "topicId": "top_ssc_biology_ch6_2",
    "type": "MCQ",
    "stem": "বায়ুমণ্ডলের আপেক্ষিক আর্দ্রতা বৃদ্ধি পেলে প্রস্বেদনের হারের কী পরিবর্তন ঘটে?",
    "options": [
      {
        "id": "opt_bio_6_12_a",
        "text": "হার কমে যায়",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_12_b",
        "text": "হার বেড়ে যায়",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_12_c",
        "text": "সম্পূর্ণ বন্ধ হয়ে যায়",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_12_d",
        "text": "কোনো পরিবর্তন হয় না",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: হার কমে যায়।",
      "coreConcept": "বাতাসে জলীয় বাষ্প বেশি থাকলে পাতার মেসোফিল ও বায়ুমণ্ডলের ব্যাপন চাপ ঘাটতি কমে যায়, ফলে প্রস্বেদন হ্রাস পায়।",
      "distractorAnalysis": {
        "opt_bio_6_12_b": "শুষ্ক বাতাসেই প্রস্বেদন বাড়ে, আর্দ্র বাতাসে নয়।",
        "opt_bio_6_12_c": "প্রস্বেদন সম্পূর্ণ বন্ধ হয় না, কেবল হার কমে।",
        "opt_bio_6_12_d": "আর্দ্রতা প্রস্বেদনের একটি অন্যতম প্রধান নিয়ন্ত্রক।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 134
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_13",
    "topicId": "top_ssc_biology_ch6_2",
    "type": "MCQ",
    "stem": "কাষ্ঠল উদ্ভিদের বাকল ফেটে সৃষ্ট লেন্স আকৃতির রন্ধ্রকে কী বলা হয়?",
    "options": [
      {
        "id": "opt_bio_6_13_a",
        "text": "লেন্টিসেল (Lenticel)",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_13_b",
        "text": "স্টোমাটা",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_13_c",
        "text": "হাইড্যাথোড",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_13_d",
        "text": "ভেসেল",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: লেন্টিসেল।",
      "coreConcept": "গৌণ বৃদ্ধি হলে কাণ্ডের বাকল ফেটে লেন্টিসেল নামক ছিদ্র হয়। এর ভেতর দিয়ে অল্প পানি বের হওয়াই লেন্টিকুলার প্রস্বেদন।",
      "distractorAnalysis": {
        "opt_bio_6_13_b": "স্টোমাটা প্রধানত কচি পাতা ও কচি কান্ডে থাকে।",
        "opt_bio_6_13_c": "হাইড্যাথোড পাতার কিনারায় থাকে এবং পানি তরল আকারে বের করে।",
        "opt_bio_6_13_d": "ভেসেল জাইলেমের পানি পরিবাহী নালি, বাকলের ছিদ্র নয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 133
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_14",
    "topicId": "top_ssc_biology_ch6_2",
    "type": "MCQ",
    "stem": "মাটিতে পানির ঘাটতির সময়ে পানি হারানো ঠেকাতে শীত মৌসুমে বহু উদ্ভিদে কী ঘটে?",
    "options": [
      {
        "id": "opt_bio_6_14_a",
        "text": "পাতা ঝরে যায়",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_14_b",
        "text": "নতুন পাতা গজায়",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_14_c",
        "text": "পত্ররন্ধ্র সংখ্যায় বাড়ে",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_14_d",
        "text": "মূল ঝরে যায়",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: পাতা ঝরে যায়।",
      "coreConcept": "মাটিতে পানি কম থাকলে শোষণ কমে, কিন্তু প্রস্বেদন চলতে থাকে। পাতা ঝরে গেলে প্রস্বেদনের তল কমে, তাই পানির ঘাটতি কমে।",
      "distractorAnalysis": {
        "opt_bio_6_14_b": "নতুন পাতা প্রস্বেদনের তল বাড়াত।",
        "opt_bio_6_14_c": "পত্ররন্ধ্র বাড়লে পানি হারানো আরও বাড়ত।",
        "opt_bio_6_14_d": "মূল না থাকলে উদ্ভিদ পানি শোষণই করতে পারত না।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 136
      }
    },
    "difficulty": "HARD",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_15",
    "topicId": "top_ssc_biology_ch6_2",
    "type": "MCQ",
    "stem": "পাতার বহিঃত্বকের উপরে ও নিচে যে কিউটিকল থাকে, তা কোন পদার্থে তৈরি?",
    "options": [
      {
        "id": "opt_bio_6_15_a",
        "text": "কিউটিন",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_15_b",
        "text": "স্টার্চ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_15_c",
        "text": "ক্যালোজ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_15_d",
        "text": "জিলাটিন",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: কিউটিন।",
      "coreConcept": "কিউটিনের আবরণকেই কিউটিকল বলে। এটি ভেদ করে সামান্য পানি বাষ্পাকারে বের হয়; একে কিউটিকুলার প্রস্বেদন বলে।",
      "distractorAnalysis": {
        "opt_bio_6_15_b": "স্টার্চ কোষের ভেতরের সঞ্চিত খাদ্য।",
        "opt_bio_6_15_c": "ক্যালোজ শীতকালে সিভনলের রন্ধ্রে জমে।",
        "opt_bio_6_15_d": "জিলাটিন একটি হাইড্রোফিলিক কলয়েড; পাতার আবরণে থাকে না।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 133
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_16",
    "topicId": "top_ssc_biology_ch6_2",
    "type": "MCQ",
    "stem": "বায়ুপ্রবাহ বাড়লে সাধারণত প্রস্বেদনের হার বাড়ে কেন?",
    "options": [
      {
        "id": "opt_bio_6_16_a",
        "text": "পাতার চারপাশের আর্দ্র বায়ু সরে যায়",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_16_b",
        "text": "বায়ু পাতার কিউটিকল পুরু করে দেয়",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_16_c",
        "text": "বায়ুর আপেক্ষিক আর্দ্রতা বেড়ে যায়",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_16_d",
        "text": "বায়ু মূলরোমে সরাসরি পানি ঢোকায়",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: পাতার চারপাশের আর্দ্র বায়ু সরে যায়।",
      "coreConcept": "প্রস্বেদনে পাতার চারপাশের বায়ু জলীয়বাষ্পে সম্পৃক্ত হলে হার কমে। বায়ুপ্রবাহ সেই বায়ু সরিয়ে শুষ্ক বায়ু আনে, তাই হার আবার বাড়ে।",
      "distractorAnalysis": {
        "opt_bio_6_16_b": "কিউটিকলের পুরুত্ব বায়ুপ্রবাহে সাথে সাথে বদলায় না।",
        "opt_bio_6_16_c": "আর্দ্রতা বাড়লে প্রস্বেদন কমে, বাড়ে না।",
        "opt_bio_6_16_d": "মূলরোম মাটির কৈশিক পানি শোষণ করে; বায়ু তা ঢোকায় না।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 134
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_17",
    "topicId": "top_ssc_biology_ch6_3",
    "type": "MCQ",
    "stem": "উদ্ভিদের মূল থেকে পাতা পর্যন্ত পানি ও খনিজ লবণের ঊর্ধ্বমুখী পরিবহনকে কী বলা হয়?",
    "options": [
      {
        "id": "opt_bio_6_17_a",
        "text": "কোষরসের আরোহণ (Ascent of sap)",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_17_b",
        "text": "ফ্লোয়েম পরিবহন (Translocation)",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_17_c",
        "text": "ইমবাইবিশন (Imbibition)",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_17_d",
        "text": "লেন্টিকুলার প্রস্বেদন",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: কোষরসের আরোহণ (Ascent of sap)।",
      "coreConcept": "মূলের শোষিত পানি ও খনিজ লবণ (কোষরস) জাইলেম দিয়ে পাতা পর্যন্ত ওঠাকে কোষরসের আরোহণ বলে; একে রসের উৎস্রোতও বলা হয়।",
      "distractorAnalysis": {
        "opt_bio_6_17_b": "ফ্লোয়েমে পাতায় তৈরি খাদ্য উপরে বা নিচে চলাচল করে।",
        "opt_bio_6_17_c": "ইমবাইবিশনে কলয়েড পদার্থ তরল শুষে নেয়।",
        "opt_bio_6_17_d": "লেন্টিকুলার প্রস্বেদনে বাকলের ছিদ্র দিয়ে পানি বাষ্প হয়ে বের হয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 131
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_18",
    "topicId": "top_ssc_biology_ch6_3",
    "type": "MCQ",
    "stem": "কোষের ভেতরের পানি ও তাতে দ্রবীভূত খনিজ লবণকে একত্রে কী বলে?",
    "options": [
      {
        "id": "opt_bio_6_18_a",
        "text": "কোষরস (Cell sap)",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_18_b",
        "text": "রক্তরস (Plasma)",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_18_c",
        "text": "লসিকা (Lymph)",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_18_d",
        "text": "কিউটিন (Cutin)",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: কোষরস (Cell sap)।",
      "coreConcept": "কোষের পানি ও দ্রবীভূত খনিজ লবণ মিলে কোষরস। এই কোষরসই মূল থেকে জাইলেম দিয়ে পাতায় ওঠে।",
      "distractorAnalysis": {
        "opt_bio_6_18_b": "রক্তরস প্রাণীর রক্তের তরল অংশ।",
        "opt_bio_6_18_c": "লসিকা প্রাণিদেহের লসিকাতন্ত্রের তরল।",
        "opt_bio_6_18_d": "কিউটিন পাতার কিউটিকলের উপাদান।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 131
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_19",
    "topicId": "top_ssc_biology_ch6_3",
    "type": "MCQ",
    "stem": "শীতকালে সিভনলের রন্ধ্র ছোট হয়ে খাদ্য চলাচলে বিঘ্ন ঘটে কোন পদার্থ জমার কারণে?",
    "options": [
      {
        "id": "opt_bio_6_19_a",
        "text": "ক্যালোজ",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_19_b",
        "text": "কিউটিন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_19_c",
        "text": "লিগনিন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_19_d",
        "text": "হেপারিন",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: ক্যালোজ।",
      "coreConcept": "শীতে সিভনলের চালুনির মতো রন্ধ্রে ক্যালোজ জমে, গ্রীষ্মে তা গলে যায়। তাই গ্রীষ্মে খাদ্য চলাচল বাড়ে।",
      "distractorAnalysis": {
        "opt_bio_6_19_b": "কিউটিন পাতার বাইরের কিউটিকলে থাকে।",
        "opt_bio_6_19_c": "লিগনিন জাইলেমের মতো শক্ত কোষের প্রাচীরে থাকে।",
        "opt_bio_6_19_d": "হেপারিন বেসোফিল থেকে নিঃসৃত হয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 132
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_20",
    "topicId": "top_ssc_biology_ch6_3",
    "type": "MCQ",
    "stem": "ফ্লোয়েম টিস্যুর কোন উপাদানটি প্রস্তুতকৃত খাদ্য পরিবহনের মূল নালী হিসেবে কাজ করে?",
    "options": [
      {
        "id": "opt_bio_6_20_a",
        "text": "সিভনল (Sieve tube)",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_20_b",
        "text": "ভেসেল",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_20_c",
        "text": "ট্রাকিড",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_20_d",
        "text": "জাইলেম ফাইবার",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: সিভনল।",
      "coreConcept": "সিভনলের প্রান্তপ্রাচীর স্থানে স্থানে বিলুপ্ত হয়ে চালুনির মতো হয়। এই রন্ধ্র দিয়ে তৈরি খাদ্য এক কোষ থেকে অন্য কোষে যায়।",
      "distractorAnalysis": {
        "opt_bio_6_20_b": "ভেসেল জাইলেমের মৃত পানি পরিবাহী কোষ।",
        "opt_bio_6_20_c": "ট্রাকিড জাইলেমের উপাদান।",
        "opt_bio_6_20_d": "জাইলেম ফাইবার উদ্ভিদে যান্ত্রিক দৃঢ়তা দেয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 132
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_21",
    "topicId": "top_ssc_biology_ch6_3",
    "type": "MCQ",
    "stem": "সালোকসংশ্লেষণে তৈরি খাদ্যের বাড়তি অংশ কোন উদ্ভিদের মূলে জমা থাকে?",
    "options": [
      {
        "id": "opt_bio_6_21_a",
        "text": "মিষ্টি আলু",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_21_b",
        "text": "গোল আলু",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_21_c",
        "text": "ঘৃতকুমারী",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_21_d",
        "text": "পেপেরোমিয়া",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: মিষ্টি আলু।",
      "coreConcept": "শ্বসনের পর অবশিষ্ট খাদ্য ফল ও বীজ ছাড়াও মূল (মিষ্টি আলু), কাণ্ড (গোল আলু) বা পাতায় (ঘৃতকুমারী) সঞ্চিত হয়।",
      "distractorAnalysis": {
        "opt_bio_6_21_b": "গোল আলুতে খাদ্য জমা থাকে কাণ্ডে।",
        "opt_bio_6_21_c": "ঘৃতকুমারীতে খাদ্য জমা থাকে পাতায়।",
        "opt_bio_6_21_d": "পেপেরোমিয়া রস উত্তোলনের পরীক্ষায় ব্যবহার করা হয়; মূলে খাদ্য জমানোর উদাহরণ নয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 132
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_22",
    "topicId": "top_ssc_biology_ch6_3",
    "type": "MCQ",
    "stem": "পরিণত সিভনলের কোষ সম্পর্কে কোনটি সঠিক?",
    "options": [
      {
        "id": "opt_bio_6_22_a",
        "text": "সজীব, কিন্তু কেন্দ্রিকাবিহীন",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_22_b",
        "text": "মৃত ও পুরু প্রাচীরযুক্ত",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_22_c",
        "text": "সজীব ও বড় কেন্দ্রিকাযুক্ত",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_22_d",
        "text": "মৃত ও চালুনির মতো রন্ধ্রহীন",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: সজীব, কিন্তু কেন্দ্রিকাবিহীন।",
      "coreConcept": "সিভনল পাতলা প্রাচীরযুক্ত সজীব কোষ, কিন্তু কেন্দ্রিকা নেই। একটির সাথে আরেকটি লম্বালম্বি যুক্ত হয়ে খাদ্য চলাচলের নালি গঠন করে।",
      "distractorAnalysis": {
        "opt_bio_6_22_b": "মৃত, পুরু প্রাচীরের নালি জাইলেমের ভেসেল।",
        "opt_bio_6_22_c": "সিভনলে কেন্দ্রিকা থাকে না।",
        "opt_bio_6_22_d": "সিভনল সজীব এবং এর অনুপ্রস্থ প্রাচীরে চালুনির মতো রন্ধ্র থাকে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 132
      }
    },
    "difficulty": "HARD",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_23",
    "topicId": "top_ssc_biology_ch6_3",
    "type": "MCQ",
    "stem": "লাল কালি মেশানো পানিতে মূলসহ পেপেরোমিয়া উদ্ভিদ কয়েক ঘণ্টা রাখলে কাণ্ডের কোন টিস্যু রঙিন দেখায়?",
    "options": [
      {
        "id": "opt_bio_6_23_a",
        "text": "জাইলেম টিস্যু",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_23_b",
        "text": "ফ্লোয়েম টিস্যু",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_23_c",
        "text": "কর্টেক্স টিস্যু",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_23_d",
        "text": "এপিডার্মিস",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: জাইলেম টিস্যু।",
      "coreConcept": "স্বচ্ছ কাণ্ডের ভেতর দিয়ে রঙিন পানি জাইলেম বেয়ে উঠতে দেখা যায়। এতে বোঝা যায়, পানি ও দ্রবীভূত লবণ জাইলেম দিয়ে ওঠে।",
      "distractorAnalysis": {
        "opt_bio_6_23_b": "ফ্লোয়েম খাদ্য পরিবহন করে, পানি পরিবহন নয়।",
        "opt_bio_6_23_c": "কর্টেক্স মূলরোম ও পরিবহন কলার মাঝের স্তর; কাণ্ড বেয়ে পানি তোলে না।",
        "opt_bio_6_23_d": "এপিডার্মিস বাইরের আবরণ; পানি উপরে তোলার নালি নয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 131
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_24",
    "topicId": "top_ssc_biology_ch6_3",
    "type": "MCQ",
    "stem": "পাঠ্যবই অনুযায়ী কোন তিনটির সম্মিলিত ফলে কোষরস জাইলেম দিয়ে পাতায় পৌঁছায়?",
    "options": [
      {
        "id": "opt_bio_6_24_a",
        "text": "প্রস্বেদন টান, কৈশিক শক্তি ও মূলজ চাপ",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_24_b",
        "text": "অভিকর্ষ বল, ঘর্ষণ বল ও বায়ুর চাপ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_24_c",
        "text": "নাড়িঘাত চাপ, রক্তচাপ ও কৈশিক শক্তি",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_24_d",
        "text": "ক্যালোজ জমা, সিভনল ও মূলজ চাপ",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: প্রস্বেদন টান, কৈশিক শক্তি ও মূলজ চাপ।",
      "coreConcept": "প্রস্বেদনে পাতায় টান সৃষ্টি হয়, সরু জাইলেম নালিতে কৈশিক শক্তি কাজ করে এবং মূল নিচ থেকে চাপ দেয়। এগুলোর ফলে কোষরস পাতায় পৌঁছায়।",
      "distractorAnalysis": {
        "opt_bio_6_24_b": "অভিকর্ষ ও ঘর্ষণ উপরে ওঠার বিপরীতে কাজ করে।",
        "opt_bio_6_24_c": "নাড়িঘাত চাপ ও রক্তচাপ প্রাণীর রক্তনালির বিষয়।",
        "opt_bio_6_24_d": "ক্যালোজ ও সিভনল ফ্লোয়েমের খাদ্য পরিবহনের সাথে যুক্ত।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 130
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_25",
    "topicId": "top_ssc_biology_ch6_1",
    "type": "CQ_CREATIVE",
    "stem": "রাকিব শুকনো কিশমিশ পানিতে ভিজিয়ে রেখে কিছুক্ষণ পর দেখল, সেগুলো ফুলে টসটসে হয়েছে। এরপর সে ফোলা কিশমিশগুলো ঘন চিনির দ্রবণে রাখল। কিছুক্ষণ পর সেগুলো আবার চুপসে গেল। শিক্ষক বললেন, “উদ্ভিদ মাটি থেকে পানি নেওয়ার সময়ও এই প্রক্রিয়াটি কাজে লাগায়।”",
    "options": null,
    "explanation": {
      "directAnswer": "কিশমিশ ফোলা ও চুপসানো দুটিই অভিস্রবণ; বাইরের দ্রবণের ঘনত্ব বদলানোয় পানির দিক উল্টে গেছে। এই প্রক্রিয়াতেই মাটির পানি মূলরোম হয়ে জাইলেমে পৌঁছায়।",
      "coreConcept": "অভিস্রবণে দ্রাবক কম ঘনত্বের দ্রবণ থেকে বেশি ঘনত্বের দ্রবণের দিকে যায়।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 128
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "কলয়েড পদার্থের তরল শোষণের সংজ্ঞা দিলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "প্রোটোপ্লাজমের ৯০ ভাগ পানি হওয়ার কথায় ১; পানির অভাবে প্রোটোপ্লাজম ও বিপাকের ক্ষতিতে ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "প্রক্রিয়াটি অভিস্রবণ শনাক্ত করলে ১; পানিতে ফোলার কারণে ১; চিনির দ্রবণে চুপসানোর কারণে ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "মূলরোমে কৈশিক পানি প্রবেশে ১; কোষান্তর অভিস্রবণে কর্টেক্স থেকে জাইলেমে যাওয়ায় ১; পাতায় পৌঁছানো ও ব্যবহারে ১; অভিস্রবণ না হলে কী হতো দেখিয়ে সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_26",
    "topicId": "top_ssc_biology_ch6_1",
    "type": "CQ_CREATIVE",
    "stem": "সালমা দুটি পেট্রিডিশে সমান আকারের আলুর টুকরা রাখল। প্রথমটিতে দিল বিশুদ্ধ পানি, দ্বিতীয়টিতে ঘন লবণ-পানি। এক ঘণ্টা পর প্রথম পাত্রের টুকরা শক্ত ও টানটান, দ্বিতীয় পাত্রের টুকরা নরম ও ছোট হয়ে গেল। তার বাবা বললেন, “এ কারণেই লোনা পানি ঢোকা জমিতে ধানের চারা শুকিয়ে যায়।”",
    "options": null,
    "explanation": {
      "directAnswer": "প্রথম পাত্রে পানি কোষে ঢুকেছে, দ্বিতীয় পাত্রে কোষ থেকে বেরিয়ে গেছে। লোনা মাটিতেও একই কারণে চারা পানি হারায়, তাই বাবার মন্তব্য সঠিক।",
      "coreConcept": "কোষঝিল্লির দুই পাশের ঘনত্বের পার্থক্য অনুযায়ী পানি কোষে ঢোকে বা কোষ থেকে বের হয়।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 128
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "দ্রাবক পার হতে দেয়, দ্রাবকে অবাধে নয়: এ কথা লিখলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "মাটির কণার ফাঁকের পানি হওয়ায় ১; মূলরোমের শোষণের উৎস হওয়ায় ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "প্রথম পাত্রে পানি ঢোকার ব্যাখ্যায় ১; দ্বিতীয় পাত্রে পানি বের হওয়ার ব্যাখ্যায় ১; ঘনত্বের তুলনায় ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "লোনা মাটির পানির ঘনত্ব বেশি হওয়ায় ১; মূলরোমে পানি না ঢোকায় ১; পানির অভাবের প্রভাবে ১; মন্তব্যের যথার্থতার সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_27",
    "topicId": "top_ssc_biology_ch6_2",
    "type": "CQ_CREATIVE",
    "stem": "টবে লাগানো একটি সতেজ চারার কয়েকটি পাতাসহ একটি ডাল স্বচ্ছ সেলোফেন ব্যাগে ঢুকিয়ে মুখ বায়ুরোধী করে বেঁধে রোদে রাখা হলো। এক ঘণ্টা পর ব্যাগের ভেতরের গায়ে পানির ফোঁটা জমতে দেখা গেল। শিক্ষক বললেন, “এই প্রক্রিয়া না থাকলে উঁচু গাছের পাতায় পানি পৌঁছানো কঠিন হতো।”",
    "options": null,
    "explanation": {
      "directAnswer": "ব্যাগের পানি পাতার প্রস্বেদন থেকে এসেছে। প্রস্বেদন টানে পানি ও লবণ পাতায় ওঠে এবং পাতা ঠান্ডা থাকে, তাই প্রক্রিয়াটি উদ্ভিদের জন্য অত্যাবশ্যক।",
      "coreConcept": "পাতার পত্ররন্ধ্র দিয়ে বের হওয়া জলীয়বাষ্প ব্যাগের গায়ে ঘনীভূত হয়; এটি প্রস্বেদনের প্রমাণ।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 133
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "বায়বীয় অঙ্গ দিয়ে বাষ্পাকারে পানি বের হওয়ার কথা লিখলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "অবস্থান বা উৎপত্তির পার্থক্যে ১; গঠন বা পানি বের হওয়ার পরিমাণের পার্থক্যে ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "প্রস্বেদন শনাক্ত করলে ১; পত্ররন্ধ্র দিয়ে বাষ্প বের হওয়ায় ১; ব্যাগে ঘনীভবন ও বায়ুরোধী রাখার যুক্তিতে ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "প্রস্বেদন টানে পানি পরিবহনে ১; খনিজ ও খাদ্য তৈরিতে ১; পাতা ঠান্ডা রাখায় ১; ক্ষতির দিক বিবেচনা করে সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_28",
    "topicId": "top_ssc_biology_ch6_2",
    "type": "CQ_CREATIVE",
    "stem": "গ্রীষ্মের এক শুষ্ক, বাতাসভরা দুপুরে দেখা গেল বাগানের চারাগুলো নেতিয়ে পড়েছে। বিকেলে রোদ ও বাতাস কমলে সেগুলো আবার সতেজ হয়ে উঠল। শিক্ষক বললেন, “যে প্রক্রিয়ায় চারাগুলো নেতিয়ে পড়েছে, তাকেই বিজ্ঞানী কার্টিস প্রয়োজনীয় ক্ষতি বলেছেন।”",
    "options": null,
    "explanation": {
      "directAnswer": "দুপুরে প্রস্বেদন শোষণের চেয়ে বেশি হওয়ায় চারা নেতিয়েছে, বিকেলে ভারসাম্য ফেরায় সতেজ হয়েছে। প্রক্রিয়াটি ক্ষতিকর হলেও উদ্ভিদের জন্য অপরিহার্য।",
      "coreConcept": "পানি শোষণের চেয়ে প্রস্বেদন বেশি হলে উদ্ভিদ নেতিয়ে পড়ে।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 134
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "বায়ুর জলীয়বাষ্প ও ধারণক্ষমতার আনুপাতিক হার লিখলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "বায়ু সম্পৃক্ত হওয়ার কথায় ১; বাষ্প গ্রহণের ক্ষমতা কমায় প্রস্বেদন কমার কথায় ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "দুপুরে তাপ, আলো ও বায়ুপ্রবাহের প্রভাবে ১; শোষণ-প্রস্বেদনের ভারসাম্যহীনতায় ১; বিকেলে ভারসাম্য ফেরায় ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "উপকারিতার দুটি যুক্তিতে ২; অপকারিতার যুক্তিতে ১; কার্টিসের নামকরণের যথার্থতার সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_29",
    "topicId": "top_ssc_biology_ch6_3",
    "type": "CQ_CREATIVE",
    "stem": "তানিয়া মূলসহ একটি পেপেরোমিয়া উদ্ভিদ লাল কালি মেশানো পানির বোতলে রাখল। কয়েক ঘণ্টা পর সে দেখল, স্বচ্ছ কাণ্ডের ভেতর দিয়ে লাল রঙের সরু রেখা পাতার শিরা পর্যন্ত উঠে গেছে। বোতলটি বাতাস ও আলোযুক্ত জায়গায় রাখলে রং আরও তাড়াতাড়ি ওঠে।",
    "options": null,
    "explanation": {
      "directAnswer": "লাল পানি জাইলেম দিয়ে উঠেছে। আলো ও বাতাসে প্রস্বেদন বাড়ায় টান বেড়েছে, তাই রং দ্রুত উঠেছে।",
      "coreConcept": "প্রস্বেদন টান, কৈশিক শক্তি ও মূলজ চাপে কোষরস জাইলেম দিয়ে উপরে ওঠে।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 131
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "কোষের পানি ও দ্রবীভূত লবণের কথা লিখলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "মূল ও পাতার দূরত্বের কথায় ১; বিক্রিয়াস্থলে পানি ও খাদ্য পৌঁছানোর প্রয়োজনে ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "টিস্যুটি জাইলেম শনাক্ত করলে ১; মূলরোম থেকে জাইলেমে পৌঁছানোর পথে ১; কাণ্ড হয়ে পাতায় পৌঁছানোয় ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "আলোর প্রভাবে ১; বায়ুপ্রবাহের প্রভাবে ১; প্রস্বেদন টান বাড়ার সাথে সম্পর্কে ১; অন্ধকার বা আর্দ্র পরিবেশের তুলনাসহ সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_30",
    "topicId": "top_ssc_biology_ch6_3",
    "type": "CQ_CREATIVE",
    "stem": "মালি একটি আমের চারার কাণ্ডের বাকল (ফ্লোয়েমসহ) গোল করে তুলে ফেললেন, কিন্তু ভেতরের কাঠ অক্ষত রইল। কয়েক সপ্তাহ পর দেখা গেল পাতা সবুজ আছে, কিন্তু কাটা অংশের উপরের দিক ফুলে উঠেছে। আরও কয়েক মাস পর চারাটি মরে গেল।",
    "options": null,
    "explanation": {
      "directAnswer": "কাঠের জাইলেম অক্ষত থাকায় পাতা প্রথমে সতেজ ছিল। ফ্লোয়েম না থাকায় খাদ্য মূলে পৌঁছায়নি, তাই মূল শক্তি না পেয়ে শেষে চারাটি মরে গেছে।",
      "coreConcept": "জাইলেম পানি ও লবণ উপরে তোলে, ফ্লোয়েমের সিভনল পাতায় তৈরি খাদ্য সব অঙ্গে পৌঁছায়।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 130
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "ফ্লোয়েমের খাদ্য পরিবহনকারী নালির মতো কোষ হওয়ার কথা লিখলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "শীতে রন্ধ্রে ক্যালোজ জমায় ১; গ্রীষ্মে ক্যালোজ গলে চলাচল বাড়ায় ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "পাতা সবুজ থাকার কারণ হিসেবে জাইলেম অক্ষত থাকায় ১; ফ্লোয়েম না থাকায় খাদ্য আটকে যাওয়ায় ১; কাটা অংশের উপরে ফোলায় ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "মূলে খাদ্য না পৌঁছানোয় ১; মূলের শক্তি ও শোষণ কমায় ১; পানি-লবণের অভাবে পাতা ও গাছের ক্ষতিতে ১; দুই টিস্যুর পারস্পরিক নির্ভরতার সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  }
];
