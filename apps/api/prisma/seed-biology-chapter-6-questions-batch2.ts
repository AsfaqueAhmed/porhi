import { ContentStatus } from '@prisma/client';
import type { QuestionData } from './seed-chapter-7-questions';

export const biologyChapter6QuestionsBatch2: QuestionData[] = [
  {
    "id": "q_bio_6_31",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "রক্ত কোন ধরনের টিস্যু?",
    "options": [
      {
        "id": "opt_bio_6_31_a",
        "text": "তরল যোজক টিস্যু",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_31_b",
        "text": "আবরণী টিস্যু",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_31_c",
        "text": "অনৈচ্ছিক পেশি টিস্যু",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_31_d",
        "text": "স্নায়ু টিস্যু",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: তরল যোজক টিস্যু।",
      "coreConcept": "রক্তরস নামক তরল ধাত্রে রক্তকোষ ভাসমান থাকে, তাই রক্ত এক ধরনের তরল যোজক টিস্যু।",
      "distractorAnalysis": {
        "opt_bio_6_31_b": "আবরণী টিস্যু দেহের বা অঙ্গের তল ঢেকে রাখে।",
        "opt_bio_6_31_c": "পেশি টিস্যু সংকোচন-প্রসারণ করে।",
        "opt_bio_6_31_d": "স্নায়ু টিস্যু উদ্দীপনা পরিবহন করে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 137
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_32",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "রক্তের প্রকৃতি কেমন?",
    "options": [
      {
        "id": "opt_bio_6_32_a",
        "text": "মৃদু ক্ষারীয় ও লবণাক্ত",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_32_b",
        "text": "তীব্র অম্লীয় ও লবণাক্ত",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_32_c",
        "text": "সম্পূর্ণ নিরপেক্ষ ও লবণহীন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_32_d",
        "text": "তীব্র ক্ষারীয় ও লবণহীন",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: মৃদু ক্ষারীয় ও লবণাক্ত।",
      "coreConcept": "রক্ত অস্বচ্ছ, মৃদু ক্ষারীয় ও লবণাক্ত তরল; এর pH সাধারণত ৭.৪-এর কাছাকাছি।",
      "distractorAnalysis": {
        "opt_bio_6_32_b": "তীব্র অম্লীয় পরিবেশ পাকস্থলীতে থাকে, রক্তে নয়।",
        "opt_bio_6_32_c": "রক্তে নানা খনিজ লবণ দ্রবীভূত থাকে এবং এটি পুরোপুরি নিরপেক্ষ নয়।",
        "opt_bio_6_32_d": "রক্ত ক্ষারীয় হলেও মৃদু, আর এতে লবণ থাকে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 137
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_33",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "রক্তে রক্তরস (প্লাজমা) ও রক্তকণিকার শতকরা অনুপাত কত?",
    "options": [
      {
        "id": "opt_bio_6_33_a",
        "text": "৫৫% রক্তরস এবং ৪৫% রক্তকণিকা",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_33_b",
        "text": "৪৫% রক্তরস এবং ৫৫% রক্তকণিকা",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_33_c",
        "text": "৭০% রক্তরস এবং ৩০% রক্তকণিকা",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_33_d",
        "text": "৮০% রক্তরস এবং ২০% রক্তকণিকা",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: ৫৫% রক্তরস এবং ৪৫% রক্তকণিকা।",
      "coreConcept": "রক্তের শতকরা প্রায় ৫৫ ভাগ রক্তরস; বাকি প্রায় ৪৫ ভাগ রক্তকোষ।",
      "distractorAnalysis": {
        "opt_bio_6_33_b": "এখানে অনুপাতটি উল্টো দেওয়া; তরল অংশই কিছুটা বেশি।",
        "opt_bio_6_33_c": "রক্তরস প্রায় ৫৫ ভাগ, ৭০ ভাগ নয়।",
        "opt_bio_6_33_d": "রক্তরস ৮০ ভাগ হলে রক্তকোষ অস্বাভাবিক কম হতো।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 137
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_34",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "মানবদেহে পরিণত লোহিত রক্তকণিকার (RBC) গড় আয়ু কত দিন?",
    "options": [
      {
        "id": "opt_bio_6_34_a",
        "text": "প্রায় ১২০ দিন",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_34_b",
        "text": "প্রায় ১৫ দিন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_34_c",
        "text": "প্রায় ৫ দিন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_34_d",
        "text": "প্রায় ৩৬৫ দিন",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: প্রায় ১২০ দিন।",
      "coreConcept": "লোহিত রক্তকোষ লাল অস্থিমজ্জায় তৈরি হয় এবং গড়ে ১২০ দিন বাঁচে। প্রতি মুহূর্তে যত নষ্ট হয়, প্রায় ততই তৈরি হয়।",
      "distractorAnalysis": {
        "opt_bio_6_34_b": "১-১৫ দিন হলো শ্বেত রক্তকণিকার গড় আয়ু।",
        "opt_bio_6_34_c": "৫-১০ দিন হলো অণুচক্রিকার গড় আয়ু।",
        "opt_bio_6_34_d": "লোহিত রক্তকোষ এক বছর বাঁচে না; গড় আয়ু প্রায় চার মাস।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 138
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_35",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "নিচের কোন রক্তকণিকায় পরিণত অবস্থায় কোনো নিউক্লিয়াস থাকে না?",
    "options": [
      {
        "id": "opt_bio_6_35_a",
        "text": "লোহিত রক্তকণিকা ও অণুচক্রিকা",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_35_b",
        "text": "শ্বেত রক্তকণিকা ও অণুচক্রিকা",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_35_c",
        "text": "লিম্ফোসাইট ও মনোসাইট",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_35_d",
        "text": "ইওসিনোফিল ও বেসোফিল",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: লোহিত রক্তকণিকা ও অণুচক্রিকা।",
      "coreConcept": "মানুষের পরিণত লোহিত রক্তকণিকায় ও অণুচক্রিকায় নিউক্লিয়াস নেই; কেবল শ্বেত রক্তকণিকায় আছে।",
      "distractorAnalysis": {
        "opt_bio_6_35_b": "শ্বেত রক্তকণিকায় নিউক্লিয়াস থাকে, অণুচক্রিকায় থাকে না।",
        "opt_bio_6_35_c": "লিম্ফোসাইট ও মনোসাইটে বৃহৎ নিউক্লিয়াস থাকে।",
        "opt_bio_6_35_d": "ইওসিনোফিল ও বেসোফিলে খণ্ডিত নিউক্লিয়াস বিদ্যমান।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 138
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_36",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "শ্বেত রক্তকণিকার কোন কোষটি রক্তনালীর ভেতরে রক্ত জমাট বাঁধা রোধে হেপারিন ক্ষরণ করে?",
    "options": [
      {
        "id": "opt_bio_6_36_a",
        "text": "বেসোফিল (Basophil)",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_36_b",
        "text": "নিউট্রোফিল",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_36_c",
        "text": "ইওসিনোফিল",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_36_d",
        "text": "লিম্ফোসাইট",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: বেসোফিল।",
      "coreConcept": "বেসোফিল হেপারিন নিঃসরণ করে রক্তবাহিকার ভেতরে রক্ত জমাট বাঁধতে বাধা দেয়; হিস্টামিনও নিঃসরণ করে।",
      "distractorAnalysis": {
        "opt_bio_6_36_b": "নিউট্রোফিল ফ্যাগোসাইটোসিসে জীবাণু ভক্ষণ করে।",
        "opt_bio_6_36_c": "ইওসিনোফিল হিস্টামিন নিঃসরণ করে অ্যালার্জি প্রতিরোধে অংশ নেয়, হেপারিন নয়।",
        "opt_bio_6_36_d": "লিম্ফোসাইট অ্যান্টিবডি প্রস্তুত করে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 140
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_37",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "অণুচক্রিকার প্রধান কাজ কোনটি?",
    "options": [
      {
        "id": "opt_bio_6_37_a",
        "text": "রক্ত তঞ্চনে সাহায্য করা",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_37_b",
        "text": "অক্সিজেন পরিবহন করা",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_37_c",
        "text": "অ্যান্টিবডি তৈরি করা",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_37_d",
        "text": "হরমোন তৈরি করা",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: রক্ত তঞ্চনে সাহায্য করা।",
      "coreConcept": "রক্তবাহিকা কেটে গেলে অণুচক্রিকা সক্রিয় হয়ে থ্রম্বোপ্লাস্টিন তৈরি করে, যা থেকে তঞ্চন শুরু হয়।",
      "distractorAnalysis": {
        "opt_bio_6_37_b": "অক্সিজেন পরিবহন করে লোহিত রক্তকোষের হিমোগ্লোবিন।",
        "opt_bio_6_37_c": "অ্যান্টিবডি তৈরি করে লিম্ফোসাইট।",
        "opt_bio_6_37_d": "হরমোন তৈরি হয় নালিবিহীন গ্রন্থিতে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 140
      }
    },
    "difficulty": "HARD",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_38",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "রক্ত তঞ্চনের সময় কোন পদার্থ প্রোথ্রম্বিনকে থ্রম্বিনে পরিণত করে?",
    "options": [
      {
        "id": "opt_bio_6_38_a",
        "text": "থ্রম্বোপ্লাস্টিন",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_38_b",
        "text": "ফাইব্রিনোজেন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_38_c",
        "text": "হেপারিন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_38_d",
        "text": "হিমোগ্লোবিন",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: থ্রম্বোপ্লাস্টিন।",
      "coreConcept": "কাটা স্থানের অণুচক্রিকা থ্রম্বোপ্লাস্টিন তৈরি করে, যা প্রোথ্রম্বিনকে থ্রম্বিনে পরিণত করে। প্রক্রিয়াটিতে ভিটামিন K ও ক্যালসিয়াম আয়নও জড়িত।",
      "distractorAnalysis": {
        "opt_bio_6_38_b": "ফাইব্রিনোজেন পরের ধাপে থ্রম্বিনের প্রভাবে ফাইব্রিন হয়।",
        "opt_bio_6_38_c": "হেপারিন জমাট বাঁধতে বাধা দেয়।",
        "opt_bio_6_38_d": "হিমোগ্লোবিন অক্সিজেন ও কার্বন ডাই-অক্সাইড পরিবহন করে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 141
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_39",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "রক্ত তঞ্চনকালে দ্রবণীয় ফাইব্রিনোজেনকে অদ্রবণীয় কোন জালকে রূপান্তর করা হয়?",
    "options": [
      {
        "id": "opt_bio_6_39_a",
        "text": "ফাইব্রিন (Fibrin) জালক",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_39_b",
        "text": "গ্লোবিউলিন জালক",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_39_c",
        "text": "অ্যালবুমিন জালক",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_39_d",
        "text": "কোলাজেন জালক",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: ফাইব্রিন জালক।",
      "coreConcept": "থ্রম্বিন এনজাইম ফাইব্রিনোজেনকে সুতার মতো অদ্রবণীয় ফাইব্রিনে পরিণত করে যা রক্তকণিকাকে আটকে ক্লট বানায়।",
      "distractorAnalysis": {
        "opt_bio_6_39_b": "গ্লোবিউলিন অ্যান্টিবডি তৈরিতে যুক্ত প্লাজমা প্রোটিন।",
        "opt_bio_6_39_c": "অ্যালবুমিন কলয়েডীয় চাপ ধরে রাখে।",
        "opt_bio_6_39_d": "কোলাজেন যোজক টিস্যুর তন্তু; তঞ্চনে ফাইব্রিনোজেন থেকে তৈরি হয় না।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 141
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_40",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "পূর্ণবয়স্ক মানুষের প্রতি ঘনমিলিমিটার রক্তে লোহিত রক্তকোষের সংখ্যা প্রায় কত?",
    "options": [
      {
        "id": "opt_bio_6_40_a",
        "text": "৫০ লক্ষ",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_40_b",
        "text": "৫ লক্ষ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_40_c",
        "text": "আড়াই লক্ষ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_40_d",
        "text": "৪-১০ হাজার",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: ৫০ লক্ষ।",
      "coreConcept": "লোহিত রক্তকোষ সবচেয়ে বেশি, প্রতি ঘনমিলিমিটারে প্রায় ৫০ লক্ষ; শ্বেত রক্তকোষের প্রায় ৫০০ গুণ।",
      "distractorAnalysis": {
        "opt_bio_6_40_b": "৫ লক্ষ স্বাভাবিক সংখ্যার দশ ভাগের এক ভাগ মাত্র।",
        "opt_bio_6_40_c": "আড়াই লক্ষ হলো অণুচক্রিকার সংখ্যা।",
        "opt_bio_6_40_d": "৪-১০ হাজার হলো শ্বেত রক্তকোষের সংখ্যা।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 138
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_41",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "মানবদেহে রোগ প্রতিরোধকারী সুনির্দিষ্ট অ্যান্টিবডি তৈরি করে কোন রক্তকণিকা?",
    "options": [
      {
        "id": "opt_bio_6_41_a",
        "text": "লিম্ফোসাইট (Lymphocyte)",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_41_b",
        "text": "লোহিত কণিকা",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_41_c",
        "text": "অণুচক্রিকা",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_41_d",
        "text": "ইওসিনোফিল",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: লিম্ফোসাইট।",
      "coreConcept": "অদানাদার শ্বেতকণিকা লিম্ফোসাইট জীবাণু ধ্বংসে অ্যান্টিবডি তৈরি করে দীর্ঘমেয়াদী অনাক্রম্যতা দেয়।",
      "distractorAnalysis": {
        "opt_bio_6_41_b": "লোহিত কণিকা গ্যাস পরিবহন করে, অ্যান্টিবডি তৈরি করে না।",
        "opt_bio_6_41_c": "অণুচক্রিকা রক্ত জমাট বাঁধায় অংশ নেয়।",
        "opt_bio_6_41_d": "ইওসিনোফিল অ্যালার্জি ও কৃমি দমনে অংশ নেয়।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 140
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_42",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "MCQ",
    "stem": "লসিকাতন্ত্র কী নিয়ে গঠিত?",
    "options": [
      {
        "id": "opt_bio_6_42_a",
        "text": "লসিকা ও লসিকানালি",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_42_b",
        "text": "হৃৎপিণ্ড ও ধমনি",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_42_c",
        "text": "শিরা ও কৈশিকনালি",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_42_d",
        "text": "জাইলেম ও ফ্লোয়েম",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: লসিকা ও লসিকানালি।",
      "coreConcept": "পরিবহনতন্ত্রের দুটি অংশ: রক্ত সংবহনতন্ত্র (হৃৎপিণ্ড, ধমনি, শিরা, কৈশিকনালি) ও লসিকাতন্ত্র (লসিকা, লসিকানালি বা ল্যাকটিয়েলনালি)।",
      "distractorAnalysis": {
        "opt_bio_6_42_b": "হৃৎপিণ্ড ও ধমনি রক্ত সংবহনতন্ত্রের অংশ।",
        "opt_bio_6_42_c": "শিরা ও কৈশিকনালি রক্ত সংবহনতন্ত্রের অংশ।",
        "opt_bio_6_42_d": "জাইলেম ও ফ্লোয়েম উদ্ভিদের পরিবহন টিস্যু।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 137
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_43",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "কোন বিজ্ঞানী ১৯০১ সালে মানুষের রক্তের শ্রেণিবিন্যাস করে A, B, AB ও O গ্রুপের নামকরণ করেন?",
    "options": [
      {
        "id": "opt_bio_6_43_a",
        "text": "কার্ল ল্যান্ডস্টেইনার",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_43_b",
        "text": "উইলিয়াম হার্ভে",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_43_c",
        "text": "আলেকজান্ডার ফ্লেমিং",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_43_d",
        "text": "এডওয়ার্ড জেনার",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: কার্ল ল্যান্ডস্টেইনার।",
      "coreConcept": "কার্ল ল্যান্ডস্টেইনার লোহিত রক্তকোষের অ্যান্টিজেনের ভিত্তিতে ১৯০১ সালে এই শ্রেণিবিন্যাস করেন।",
      "distractorAnalysis": {
        "opt_bio_6_43_b": "উইলিয়াম হার্ভে রক্ত সংবহনের ব্যাখ্যা দেন, রক্তের গ্রুপের নয়।",
        "opt_bio_6_43_c": "আলেকজান্ডার ফ্লেমিং পেনিসিলিন আবিষ্কার করেন।",
        "opt_bio_6_43_d": "এডওয়ার্ড জেনার গুটিবসন্তের টিকা আবিষ্কার করেন।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 142
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_44",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "কোন রক্তের গ্রুপের রক্তরসে anti-a কিংবা anti-b কোনো ধরনের অ্যান্টিবডিই থাকে না?",
    "options": [
      {
        "id": "opt_bio_6_44_a",
        "text": "গ্রুপ AB",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_44_b",
        "text": "গ্রুপ O",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_44_c",
        "text": "গ্রুপ A",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_44_d",
        "text": "গ্রুপ B",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: গ্রুপ AB।",
      "coreConcept": "AB গ্রুপের লোহিত কণিকায় A ও B উভয় অ্যান্টিজেন থাকে, ফলে রক্তরসে কোনো অ্যান্টিবডি থাকে না।",
      "distractorAnalysis": {
        "opt_bio_6_44_b": "গ্রুপ O-তে anti-a এবং anti-b দুটি অ্যান্টিবডিই উপস্থিত থাকে।",
        "opt_bio_6_44_c": "গ্রুপ A-তে anti-b অ্যান্টিবডি থাকে।",
        "opt_bio_6_44_d": "গ্রুপ B-তে anti-a অ্যান্টিবডি থাকে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 142
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_45",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "কোন রক্তের গ্রুপের লোহিত রক্তকণিকায় কোনো ধরনের অ্যান্টিজেন (A বা B) থাকে না?",
    "options": [
      {
        "id": "opt_bio_6_45_a",
        "text": "গ্রুপ O",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_45_b",
        "text": "গ্রুপ AB",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_45_c",
        "text": "গ্রুপ A",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_45_d",
        "text": "গ্রুপ B",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: গ্রুপ O।",
      "coreConcept": "O গ্রুপের রক্তে কোনো A বা B অ্যান্টিজেন নেই, তাই একে যে কাউকে দিলে অ্যান্টিজেন বিক্রিয়া হয় না।",
      "distractorAnalysis": {
        "opt_bio_6_45_b": "AB গ্রুপে উভয় অ্যান্টিজেনই থাকে।",
        "opt_bio_6_45_c": "A গ্রুপে অ্যান্টিজেন A থাকে।",
        "opt_bio_6_45_d": "B গ্রুপে অ্যান্টিজেন B থাকে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 142
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_46",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "ABO ও Rh দুটিই বিবেচনা করলে কোন গ্রুপের রক্ত সব গ্রুপের গ্রহীতাকে দেওয়া যায়?",
    "options": [
      {
        "id": "opt_bio_6_46_a",
        "text": "O−",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_46_b",
        "text": "O+",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_46_c",
        "text": "AB+",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_46_d",
        "text": "A−",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: O−।",
      "coreConcept": "O− রক্তে A, B বা Rh অ্যান্টিজেন নেই। তবু অন্য গৌণ অ্যান্টিজেনের জন্য রক্ত দেওয়ার আগে ক্রস ম্যাচিং বাধ্যতামূলক।",
      "distractorAnalysis": {
        "opt_bio_6_46_b": "O+ রক্তে Rh অ্যান্টিজেন থাকে, তাই Rh নেগেটিভ গ্রহীতাকে দেওয়া যায় না।",
        "opt_bio_6_46_c": "AB+ রক্ত কেবল AB+ গ্রহীতাকে দেওয়া যায়।",
        "opt_bio_6_46_d": "A− রক্তে A অ্যান্টিজেন থাকে, তাই B বা O গ্রহীতাকে দেওয়া যায় না।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 143
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_47",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "ABO ও Rh দুটিই বিবেচনা করলে কোন গ্রুপের ব্যক্তি সব গ্রুপের রক্ত নিতে পারে?",
    "options": [
      {
        "id": "opt_bio_6_47_a",
        "text": "AB+",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_47_b",
        "text": "AB−",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_47_c",
        "text": "O+",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_47_d",
        "text": "B+",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: AB+।",
      "coreConcept": "AB+ ব্যক্তির রক্তরসে a বা b অ্যান্টিবডি নেই এবং রক্তকোষে Rh অ্যান্টিজেন আছে, তাই সব গ্রুপের রক্ত মেলে।",
      "distractorAnalysis": {
        "opt_bio_6_47_b": "AB− ব্যক্তি Rh পজিটিভ রক্ত নিতে পারে না।",
        "opt_bio_6_47_c": "O+ ব্যক্তির রক্তরসে a ও b দুই অ্যান্টিবডিই থাকে, তাই কেবল O গ্রুপের রক্ত নিতে পারে।",
        "opt_bio_6_47_d": "B+ ব্যক্তির রক্তরসে a অ্যান্টিবডি থাকে, তাই A বা AB রক্ত নিতে পারে না।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 143
      }
    },
    "difficulty": "HARD",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_48",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "রেসাস (Rh) ফ্যাক্টর আসলে কী?",
    "options": [
      {
        "id": "opt_bio_6_48_a",
        "text": "এক ধরনের অ্যান্টিজেন",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_48_b",
        "text": "এক ধরনের অ্যান্টিবডি",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_48_c",
        "text": "এক ধরনের হরমোন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_48_d",
        "text": "এক ধরনের এনজাইম",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: এক ধরনের অ্যান্টিজেন।",
      "coreConcept": "রেসাস ফ্যাক্টর এক ধরনের অ্যান্টিজেন। এটি থাকলে রক্ত Rh পজিটিভ, না থাকলে Rh নেগেটিভ।",
      "distractorAnalysis": {
        "opt_bio_6_48_b": "অ্যান্টিবডি থাকে রক্তরসে; Rh ফ্যাক্টর থাকে লোহিত রক্তকোষে।",
        "opt_bio_6_48_c": "হরমোন নালিবিহীন গ্রন্থির নিঃসরণ।",
        "opt_bio_6_48_d": "এনজাইম বিক্রিয়ার গতি বাড়ায়; রক্তের গ্রুপ নির্ধারণ করে না।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 144
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_49",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "A− গ্রুপের একজন রোগী কোন গ্রুপের রক্ত নিতে পারবে?",
    "options": [
      {
        "id": "opt_bio_6_49_a",
        "text": "A− ও O−",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_49_b",
        "text": "A+ ও O+",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_49_c",
        "text": "A− ও AB−",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_49_d",
        "text": "B− ও O−",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: A− ও O−।",
      "coreConcept": "রোগীর রক্তরসে b অ্যান্টিবডি আছে, তাই B অ্যান্টিজেনযুক্ত রক্ত চলবে না। Rh নেগেটিভ বলে পজিটিভ রক্তও চলবে না। বাকি থাকে A− ও O−।",
      "distractorAnalysis": {
        "opt_bio_6_49_b": "A+ ও O+ রক্তে Rh অ্যান্টিজেন আছে, যা নেগেটিভ গ্রহীতাকে দেওয়া যায় না।",
        "opt_bio_6_49_c": "AB− রক্তে B অ্যান্টিজেন আছে, আর রোগীর রক্তরসে b অ্যান্টিবডি আছে।",
        "opt_bio_6_49_d": "B− রক্তের B অ্যান্টিজেন রোগীর b অ্যান্টিবডির সাথে বিক্রিয়া করবে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 144
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_50",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "ভুল গ্রুপের রক্ত সঞ্চালন করলে কোন জটিলতা দেখা দিতে পারে?",
    "options": [
      {
        "id": "opt_bio_6_50_a",
        "text": "রক্তকোষ জমাট বেঁধে যাওয়া",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_50_b",
        "text": "পাতার ক্লোরোসিস হওয়া",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_50_c",
        "text": "থাইরয়েড গ্রন্থি ফুলে যাওয়া",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_50_d",
        "text": "চোখের রড কোষ নষ্ট হওয়া",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: রক্তকোষ জমাট বেঁধে যাওয়া।",
      "coreConcept": "দাতার অ্যান্টিজেন গ্রহীতার অ্যান্টিবডির সাথে বিক্রিয়া করলে রক্তকোষ জমাট বাঁধে ও বিশ্লিষ্ট হয়, জন্ডিস হতে পারে এবং প্রস্রাবের সাথে হিমোগ্লোবিন বের হয়।",
      "distractorAnalysis": {
        "opt_bio_6_50_b": "ক্লোরোসিস উদ্ভিদের পাতার সমস্যা।",
        "opt_bio_6_50_c": "থাইরয়েড ফোলে মূলত আয়োডিনের অভাবে।",
        "opt_bio_6_50_d": "রড কোষ ক্ষতিগ্রস্ত হয় ভিটামিন A-এর অভাবে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 145
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_51",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "রক্ত পরিসঞ্চালনের পূর্বে দাতা ও গ্রহীতার রক্তের কোন পরীক্ষাটি বাধ্যতামূলক?",
    "options": [
      {
        "id": "opt_bio_6_51_a",
        "text": "ক্রস ম্যাচিং",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_51_b",
        "text": "ইসিজি",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_51_c",
        "text": "এন্ডোস্কপি",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_51_d",
        "text": "বিএমআই নির্ণয়",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: ক্রস ম্যাচিং।",
      "coreConcept": "ABO গ্রুপিং ও Rh টাইপিংয়ের পাশাপাশি ক্রস ম্যাচিং বাধ্যতামূলক, যাতে গৌণ গ্রুপের কারণে জটিলতা না হয়। দাতার রক্তে এইডস বা হেপাটাইটিসের জীবাণু আছে কি না, তা দেখতে স্ক্রিনিংও করা হয়।",
      "distractorAnalysis": {
        "opt_bio_6_51_b": "ইসিজি হৃদপিণ্ডের বৈদ্যুতিক কার্যকলাপ রেকর্ড করে।",
        "opt_bio_6_51_c": "এন্ডোস্কোপি পরিপাকনালীর ভেতরের দৃশ্য দেখার পরীক্ষা।",
        "opt_bio_6_51_d": "বিএমআই দেহের গড়নের সূচক; রক্তের মিল যাচাই করে না।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 144
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_52",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "B গ্রুপের কোনো রোগী নিচের কোন গ্রুপের রক্ত নিরাপদে গ্রহণ করতে পারবে?",
    "options": [
      {
        "id": "opt_bio_6_52_a",
        "text": "B এবং O গ্রুপ",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_52_b",
        "text": "A এবং AB গ্রুপ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_52_c",
        "text": "কেবল AB গ্রুপ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_52_d",
        "text": "A এবং B গ্রুপ",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: B এবং O গ্রুপ।",
      "coreConcept": "B গ্রুপের রক্তরসে a অ্যান্টিবডি থাকে। তাই A অ্যান্টিজেনযুক্ত A বা AB রক্ত নেওয়া যায় না; B ও O রক্ত নেওয়া যায়।",
      "distractorAnalysis": {
        "opt_bio_6_52_b": "A এবং AB রক্তে অ্যান্টিজেন A থাকে যা গ্রহীতার anti-a দ্বারা আক্রান্ত হবে।",
        "opt_bio_6_52_c": "AB গ্রুপ থেকে B গ্রুপ রক্ত নিতে পারে না।",
        "opt_bio_6_52_d": "A গ্রুপের রক্ত B রোগীর জন্য ক্ষতিকর।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 144
      }
    },
    "difficulty": "EASY",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_53",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "একজন সুস্থ মানুষ একবারে কত মিলিলিটার রক্ত দিলে তেমন কোনো অসুবিধা হয় না?",
    "options": [
      {
        "id": "opt_bio_6_53_a",
        "text": "৪৫০ মিলিলিটার",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_53_b",
        "text": "৪৫ মিলিলিটার",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_53_c",
        "text": "২০০০ মিলিলিটার",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_53_d",
        "text": "৪৫০০ মিলিলিটার",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: ৪৫০ মিলিলিটার।",
      "coreConcept": "৪৫০ মিলিলিটার রক্ত দিলে তেমন অসুবিধা হয় না, কারণ দেহ প্রতি সেকেন্ডে প্রায় ২০ লক্ষ লোহিত রক্তকোষ তৈরি করতে পারে।",
      "distractorAnalysis": {
        "opt_bio_6_53_b": "৪৫ মিলিলিটার রক্তদানের প্রচলিত পরিমাণের তুলনায় অনেক কম।",
        "opt_bio_6_53_c": "২০০০ মিলিলিটার রক্ত একসাথে হারানো বিপজ্জনক।",
        "opt_bio_6_53_d": "৪৫০০ মিলিলিটার দেহের প্রায় সব রক্তের সমান।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 145
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_54",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "MCQ",
    "stem": "একজন সুস্থ ব্যক্তি কত দিন পর পর রক্ত দিলে সাধারণত অসুবিধা হয় না?",
    "options": [
      {
        "id": "opt_bio_6_54_a",
        "text": "চার মাস",
        "isCorrect": true
      },
      {
        "id": "opt_bio_6_54_b",
        "text": "চার দিন",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_54_c",
        "text": "দুই সপ্তাহ",
        "isCorrect": false
      },
      {
        "id": "opt_bio_6_54_d",
        "text": "এক সপ্তাহ",
        "isCorrect": false
      }
    ],
    "explanation": {
      "directAnswer": "সঠিক উত্তর: চার মাস।",
      "coreConcept": "সুস্থ ব্যক্তি চার মাস পর পর রক্ত দিতে পারেন। লোহিত রক্তকোষের গড় আয়ুও প্রায় চার মাস (১২০ দিন)।",
      "distractorAnalysis": {
        "opt_bio_6_54_b": "চার দিনে দেহ হারানো লোহিত রক্তকোষ পূরণ করতে পারে না।",
        "opt_bio_6_54_c": "দুই সপ্তাহ যথেষ্ট সময় নয়।",
        "opt_bio_6_54_d": "এক সপ্তাহ পর পর রক্ত দিলে রক্তশূন্যতার ঝুঁকি থাকে।"
      },
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 145
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_55",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "CQ_CREATIVE",
    "stem": "নিলয়ের রক্ত পরীক্ষায় দেখা গেল, প্রতি ঘনমিলিমিটার রক্তে লোহিত রক্তকোষের সংখ্যা ৩৫ লক্ষ এবং হিমোগ্লোবিনও স্বাভাবিকের চেয়ে কম। সে অল্প পরিশ্রমে হাঁপিয়ে ওঠে এবং সব সময় দুর্বল লাগে। ডাক্তার কারণ পরীক্ষা করে তাকে লৌহসমৃদ্ধ খাবার খেতে বললেন।",
    "options": null,
    "explanation": {
      "directAnswer": "নিলয়ের রক্তশূন্যতা হয়েছে; লোহিত রক্তকোষ ও হিমোগ্লোবিন কমায় কোষে অক্সিজেন কম পৌঁছায়। লৌহসমৃদ্ধ খাবার হিমোগ্লোবিন তৈরিতে সাহায্য করবে, তাই পরামর্শ যথার্থ।",
      "coreConcept": "লোহিত রক্তকোষের হিমোগ্লোবিন অক্সিহিমোগ্লোবিনরূপে অক্সিজেন পরিবহন করে।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 139
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "লোহিত রক্তকোষের রঞ্জক পদার্থ লিখলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "আকার, নিউক্লিয়াস বা হিমোগ্লোবিনের একটি পার্থক্যে ১; আয়ু, সংখ্যা বা কাজের আরেকটি পার্থক্যে ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "স্বাভাবিক সংখ্যার (৫০ লক্ষ) সাথে তুলনায় ১; রক্তশূন্যতা শনাক্ত করলে ১; অক্সিজেন কম পৌঁছানোর সাথে লক্ষণ মেলালে ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "লৌহ ও হিমোগ্লোবিনের সম্পর্কে ১; খাবারের উদাহরণে ১; কারণ পরীক্ষার গুরুত্বে ১; পরামর্শের যথার্থতার সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_56",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "CQ_CREATIVE",
    "stem": "সাদিকের আঙুল কেটে গিয়ে ক্ষতস্থানে জীবাণু ঢুকল। দুই দিন জায়গাটি ফুলে সামান্য পুঁজ হলো, তারপর ধীরে ধীরে সেরে গেল। শিক্ষক বললেন, “রক্তের এক ধরনের কোষ আকার বদলে জীবাণুর কাছে পৌঁছে লড়াই করেছে।”",
    "options": null,
    "explanation": {
      "directAnswer": "শ্বেত রক্তকোষ কৈশিক জালিকার প্রাচীর ভেদ করে ক্ষতে পৌঁছে ফ্যাগোসাইটোসিসে জীবাণু ধ্বংস করেছে। নিউট্রোফিল, মনোসাইট, লিম্ফোসাইট, ইওসিনোফিল ও বেসোফিল মিলে দেহের প্রতিরক্ষা গড়ে।",
      "coreConcept": "শ্বেত রক্তকোষ ফ্যাগোসাইটোসিস ও অ্যান্টিবডি তৈরির মাধ্যমে দেহ রক্ষা করে।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 139
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "জীবাণু ভক্ষণ করে ধ্বংস করার প্রক্রিয়া লিখলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "হেপারিন নিঃসরণের কথায় ১; রক্তবাহিকার ভেতরে জমাট বাঁধায় বাধার কথায় ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "কোষটি শ্বেত রক্তকোষ শনাক্ত করলে ১; প্রাচীর ভেদ করে ক্ষতে পৌঁছানোয় ১; ফ্যাগোসাইটোসিসের ধাপে ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "অদানাদার দুই কোষের কাজে ১; দানাদার কোষের কাজে ১; দুই দলের কাজের তুলনায় ১; সমন্বিত প্রতিরক্ষার সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_57",
    "topicId": "top_ssc_biology_ch6_4",
    "type": "CQ_CREATIVE",
    "stem": "সড়ক দুর্ঘটনায় আহত এক পথচারীর হাত কেটে রক্ত পড়ছিল। পরিষ্কার কাপড় দিয়ে চেপে ধরার কিছুক্ষণ পর রক্ত জমাট বেঁধে রক্তপাত বন্ধ হলো। একই দুর্ঘটনায় আহত আরেকজনের ছোট একটি কাটা থেকেও রক্তপাত সহজে বন্ধ হচ্ছিল না; পরীক্ষায় দেখা গেল তাঁর রক্তে অণুচক্রিকা অনেক কম।",
    "options": null,
    "explanation": {
      "directAnswer": "প্রথম ব্যক্তির ক্ষতে থ্রম্বোপ্লাস্টিন, থ্রম্বিন ও ফাইব্রিনের ধাপে রক্ত জমাট বেঁধেছে। দ্বিতীয় ব্যক্তির অণুচক্রিকা কম হওয়ায় প্রথম ধাপই ঠিকমতো শুরু হয়নি, তাই তাঁর ঝুঁকি বেশি।",
      "coreConcept": "অণুচক্রিকা থেকে শুরু হওয়া ধারাবাহিক বিক্রিয়ায় ফাইব্রিন জালক তৈরি হয়ে রক্ত জমাট বাঁধে।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 141
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "রক্ত জমাট বাঁধার প্রক্রিয়া উল্লেখ করলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "রক্তের বর্ণহীন তরল অংশ ও পরিমাণে ১; খাদ্য, হরমোন বা বর্জ্য পরিবহনের কাজে ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "থ্রম্বোপ্লাস্টিন তৈরির ধাপে ১; প্রোথ্রম্বিন থেকে থ্রম্বিনে ১; ফাইব্রিনোজেন থেকে ফাইব্রিন জালকে ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "অণুচক্রিকার স্বাভাবিক সংখ্যা ও ভূমিকায় ১; কম হলে তঞ্চন ব্যাহত হওয়ায় ১; রক্তক্ষরণের ঝুঁকিতে ১; দ্রুত চিকিৎসার সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_58",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "CQ_CREATIVE",
    "stem": "জরুরি অপারেশনের আগে তানভীরের রক্ত পরীক্ষায় দেখা গেল, তার রক্তরসে b অ্যান্টিবডি এবং লোহিত রক্তকোষে A অ্যান্টিজেন আছে। তার বন্ধু কবিরের রক্তকোষে A বা B কোনো অ্যান্টিজেনই পাওয়া যায়নি। কবির তানভীরকে রক্ত দিতে চাইল।",
    "options": null,
    "explanation": {
      "directAnswer": "তানভীরের রক্তের গ্রুপ A, কবিরের O। O গ্রুপে A বা B অ্যান্টিজেন নেই বলে ABO অনুযায়ী কবির তানভীরকে রক্ত দিতে পারেন, তবে Rh মিল ও ক্রস ম্যাচিং লাগবে।",
      "coreConcept": "লোহিত রক্তকোষের অ্যান্টিজেন ও রক্তরসের অ্যান্টিবডি দেখে ABO গ্রুপ নির্ণয় করা হয়।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 143
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "কার্ল ল্যান্ডস্টেইনারের নাম লিখলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "AB গ্রুপে অ্যান্টিবডি না থাকায় ১; তাই যেকোনো ABO গ্রুপের রক্ত নিতে পারায় ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "তানভীরের গ্রুপ A যুক্তিসহ নির্ণয়ে ১; কবিরের গ্রুপ O যুক্তিসহ নির্ণয়ে ১; অ্যান্টিজেন-অ্যান্টিবডির সম্পর্কে ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "কবিরের রক্তে অ্যান্টিজেন না থাকায় বিক্রিয়া না হওয়ায় ১; Rh মেলানোর কথায় ১; ক্রস ম্যাচিং ও স্ক্রিনিংয়ে ১; শর্তসহ স্পষ্ট সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "সৃজনশীল মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_59",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "CQ_CREATIVE",
    "stem": "রিফাতের রক্তের গ্রুপ B+ এবং তার বোন রিনার B−। দুর্ঘটনায় রিনার রক্তের প্রয়োজন হলে রিফাত রক্ত দিতে চাইল, কিন্তু ডাক্তার রাজি হলেন না। কয়েক মাস পর রিফাতের রক্তের দরকার হলে ডাক্তার পরীক্ষা করে রিনার রক্ত তাকে দেওয়া যাবে বললেন।",
    "options": null,
    "explanation": {
      "directAnswer": "রিফাতের রক্তে Rh অ্যান্টিজেন আছে, রিনার নেই; তাই রিফাত রিনাকে দিতে পারে না, কিন্তু রিনা রিফাতকে দিতে পারে। ডাক্তারের দুটি সিদ্ধান্তই সঠিক।",
      "coreConcept": "Rh অ্যান্টিজেনযুক্ত রক্ত Rh নেগেটিভ গ্রহীতাকে দেওয়া যায় না, কিন্তু নেগেটিভ রক্ত পজিটিভ গ্রহীতাকে দেওয়া যায়।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 144
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "Rh ফ্যাক্টর এক ধরনের অ্যান্টিজেন লিখলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "ভুল গ্রুপে অ্যান্টিজেন-অ্যান্টিবডি বিক্রিয়ায় ১; রক্তকোষ জমাট বাঁধা বা জন্ডিসের মতো ফলে ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "দুজনের ABO গ্রুপ একই হওয়ায় ১; রিফাতের রক্তে Rh অ্যান্টিজেন থাকায় ১; নেগেটিভ গ্রহীতার বিপদে ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "রিনার রক্তে Rh অ্যান্টিজেন না থাকায় ১; B গ্রুপ মেলায় ১; ক্রস ম্যাচিংয়ের প্রয়োজনে ১; দুই সিদ্ধান্ত তুলনা করে মতামতে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  },
  {
    "id": "q_bio_6_60",
    "topicId": "top_ssc_biology_ch6_5",
    "type": "CQ_CREATIVE",
    "stem": "হাসপাতালে এক মুমূর্ষু রোগীকে তাৎক্ষণিকভাবে রক্ত দিতে গিয়ে ডাক্তার বললেন, “রক্তের গ্রুপ জানা থাকলেও ক্রস-ম্যাচিং ও স্ক্রিনিং টেস্ট ছাড়া এক ফোঁটা রক্তও সঞ্চালন করা চরম ঝুঁকিপূর্ণ।”",
    "options": null,
    "explanation": {
      "directAnswer": "ক্রস ম্যাচিং গৌণ গ্রুপের অমিল ধরে এবং স্ক্রিনিং রক্তবাহিত রোগ ঠেকায়। রক্তের বিকল্প নেই, তাই নিয়ম মেনে স্বেচ্ছায় রক্তদান সবার সামাজিক দায়িত্ব।",
      "coreConcept": "নিরাপদ রক্ত সঞ্চালনে গ্রুপিং, Rh টাইপিং, ক্রস ম্যাচিং ও স্ক্রিনিং দরকার।",
      "textbookCitation": {
        "bookTitle": "জীববিজ্ঞান (নবম-দশম শ্রেণি, NCTB 2026)",
        "chapterName": "ষষ্ঠ অধ্যায়: জীবে পরিবহন",
        "pageNumber": 144
      }
    },
    "cqRubric": {
      "ka": {
        "mark": 1,
        "criteria": "সব ABO গ্রুপকে রক্ত দিতে পারা O গ্রুপের কথা লিখলে ১"
      },
      "kha": {
        "mark": 2,
        "criteria": "অ্যান্টিজেন-অ্যান্টিবডি বিক্রিয়ায় ১; রক্তকোষ জমাট বাঁধা ও বিশ্লিষ্ট হওয়ায় ১"
      },
      "ga": {
        "mark": 3,
        "criteria": "গৌণ গ্রুপ থাকার কথায় ১; ক্রস ম্যাচিংয়ে অমিল ধরা পড়ায় ১; উদ্দীপকের রোগীর নিরাপত্তার সাথে মেলালে ১"
      },
      "gha": {
        "mark": 4,
        "criteria": "রক্তের বিকল্প না থাকায় ১; রক্তদানে দাতার ক্ষতি না হওয়ার তথ্যে ১; পরীক্ষা ও নিরাপত্তার নিয়মে ১; নাগরিক দায়িত্ব নিয়ে সিদ্ধান্তে ১"
      }
    },
    "difficulty": "MEDIUM",
    "boardSource": "সৃজনশীল মডেল প্রশ্ন",
    "isVerified": true,
    status: ContentStatus.PUBLISHED,
    "version": 1
  }
];
