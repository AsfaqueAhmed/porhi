import { PrismaClient, ContentStatus } from '@prisma/client';
import { mathChapter1QuestionsBatch1 } from './seed-math-chapter-1-questions';
import { mathChapter1QuestionsBatch2 } from './seed-math-chapter-1-questions-batch2';
import { mathChapter1CqAnswers } from './seed-math-chapter-1-cq-answers';
import { prepareMathQuestions, upsertMathQuestions } from './math-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const sscMathSubject = {
  id: 'sub_ssc_math',
  code: 'ssc_math',
  nameBangla: 'গণিত',
  classLevel: 'CLASS_9_10',
  program: 'SSC',
  syllabusYear: 2026,
  isReady: true,
};

export const mathChapter1AllQuestions = prepareMathQuestions(
  [...mathChapter1QuestionsBatch1, ...mathChapter1QuestionsBatch2],
  mathChapter1CqAnswers,
);

const lab = (tab: string) => `/uploads/interactive/real-number-lab.html#tab=${tab}`;

const lessons = [
  {
    title: '১.১ বাস্তব সংখ্যার শ্রেণিবিন্যাস (Classification of Real Numbers)',
    titleBangla: 'বাস্তব সংখ্যার পরিবার: কোন সংখ্যা কোন দলে',
    learningGoal: 'যে কোনো সংখ্যাকে স্বাভাবিক, পূর্ণ, ভগ্নাংশ, মূলদ বা অমূলদ হিসেবে কারণসহ চিনতে পারবে।',
    explanation: r`### ১. সংখ্যার দলগুলো
- **স্বাভাবিক সংখ্যা:** $1, 2, 3, \ldots$। এদের মধ্যে **মৌলিক** সংখ্যার উৎপাদক কেবল দুটি, **যৌগিক** সংখ্যার দুটির বেশি। 1 কোনোটিই নয়।
- **সহমৌলিক:** দুটি সংখ্যার গ.সা.গু. 1 হলে।
- **পূর্ণসংখ্যা:** $\ldots, -2, -1, 0, 1, 2, \ldots$
- **মূলদ সংখ্যা:** $\dfrac{p}{q}$ আকারে লেখা যায়, যেখানে $p$, $q$ পূর্ণসংখ্যা ও $q \neq 0$।
- **অমূলদ সংখ্যা:** ওই আকারে লেখা যায় না, যেমন $\sqrt{2}$, $\sqrt{3}$।
- **বাস্তব সংখ্যা:** সব মূলদ ও অমূলদ সংখ্যা মিলে।

### ২. দশমিক রূপ দেখে চেনা
| দশমিক রূপ | উদাহরণ | সংখ্যার ধরন |
| :--- | :--- | :--- |
| সসীম | $0.52$ | মূলদ |
| অসীম আবৃত্ত | $1.333\ldots$ | মূলদ |
| অসীম অনাবৃত্ত | $1.41421\ldots$ | অমূলদ |

### ৩. চিহ্ন অনুযায়ী
- **ধনাত্মক:** শূন্যের চেয়ে বড়। **ঋণাত্মক:** শূন্যের চেয়ে ছোট।
- **অঋণাত্মক:** শূন্য ও সব ধনাত্মক সংখ্যা।

### ৪. পরীক্ষায় যেসব ভুল হয়
- **“মূল চিহ্ন মানেই অমূলদ।”** ভুল। $\sqrt{16} = 4$ মূলদ।
- **“1 মৌলিক সংখ্যা।”** ভুল। 1 মৌলিকও নয়, যৌগিকও নয়।
- **“0 ধনাত্মক।”** ভুল। 0 ধনাত্মক বা ঋণাত্মক কোনোটিই নয়।
- **“$\dfrac{22}{7}$ অমূলদ।”** ভুল। এটি দুটি পূর্ণসংখ্যার অনুপাত।`,
    importantTerms: [
      { termBangla: 'মূলদ সংখ্যা', termEnglish: 'Rational Number', definition: 'দুটি পূর্ণসংখ্যার অনুপাতে (হর শূন্য নয়) প্রকাশযোগ্য সংখ্যা।' },
      { termBangla: 'অমূলদ সংখ্যা', termEnglish: 'Irrational Number', definition: 'যে বাস্তব সংখ্যা দুটি পূর্ণসংখ্যার অনুপাতে প্রকাশ করা যায় না।' },
      { termBangla: 'সহমৌলিক', termEnglish: 'Co-prime', definition: 'যে দুটি স্বাভাবিক সংখ্যার গ.সা.গু. 1।' },
    ],
    workedExample: {
      problem: r`$-3$, $\sqrt{25}$, $\sqrt{10}$ ও $\dfrac{8}{3}$ কোন কোন দলে পড়ে?`,
      stepByStepSolution: r`১. $-3$: ঋণাত্মক পূর্ণসংখ্যা, তাই মূলদ।
২. $\sqrt{25} = 5$: স্বাভাবিক, মৌলিক, পূর্ণসংখ্যা ও মূলদ।
৩. $\sqrt{10}$: 10 পূর্ণবর্গ নয়, তাই অমূলদ।
৪. $\dfrac{8}{3}$: অপ্রকৃত ভগ্নাংশ, মূলদ।
চারটিই বাস্তব সংখ্যা।`,
    },
    memoryAid: 'ভেতর থেকে বাইরে: স্বাভাবিক → পূর্ণ → মূলদ → বাস্তব। অমূলদ থাকে মূলদের পাশে, বাস্তবের ভেতরে।',
    interactiveWidgetUrl: lab('classify'),
  },
  {
    title: '১.২ অমূলদ সংখ্যা ও বাস্তব সংখ্যার বিধি',
    titleBangla: 'যোগ-গুণের বিধি, অসমতা ও অমূলদ প্রমাণ',
    learningGoal: 'বাস্তব সংখ্যার বিধিগুলো প্রয়োগ করতে, অমূলদতা প্রমাণ করতে এবং দুটি সংখ্যার মাঝে সংখ্যা বের করতে পারবে।',
    explanation: r`### ১. যোগ ও গুণের বিধি
| বিধি | যোগে | গুণে |
| :--- | :--- | :--- |
| বিনিময় | $a+b = b+a$ | $ab = ba$ |
| সংযোগ | $(a+b)+c = a+(b+c)$ | $(ab)c = a(bc)$ |
| অভেদক | $a+0 = a$ | $a \cdot 1 = a$ |
| বিপরীতক | $a+(-a) = 0$ | $a \cdot \dfrac{1}{a} = 1$, যখন $a \neq 0$ |

**বণ্টন বিধি:** $a(b+c) = ab+ac$।

### ২. অসমতার বিধি
- $a < b$ হলে $a+c < b+c$।
- $a < b$ ও $c > 0$ হলে $ac < bc$।
- $a < b$ ও $c < 0$ হলে $ac > bc$, অর্থাৎ দিক উল্টে যায়।

### ৩. অমূলদ প্রমাণের ধারা
1. সংখ্যাটিকে মূলদ ধরো: $\dfrac{p}{q}$, যেখানে $p$, $q$ সহমৌলিক স্বাভাবিক সংখ্যা ও $q > 1$।
2. বর্গ করো, তারপর উভয়পক্ষকে $q$ দিয়ে গুণ করো।
3. এক পক্ষ পূর্ণসংখ্যা, অন্য পক্ষ নয়: অসংগতি।
4. তাই সংখ্যাটি অমূলদ।

### ৪. পরীক্ষায় যেসব ভুল হয়
- ঋণাত্মক সংখ্যা দিয়ে গুণ বা ভাগের পর অসমতার দিক না উল্টানো।
- প্রমাণে “$p$, $q$ সহমৌলিক এবং $q > 1$” শর্তটি না লেখা।
- **“দুটি অমূলদের গুণফল অমূলদ।”** সব সময় নয়: $\sqrt{2} \times \sqrt{2} = 2$।`,
    importantTerms: [
      { termBangla: 'বিনিময় বিধি', termEnglish: 'Commutative Law', definition: 'যোগ বা গুণে সংখ্যার ক্রম বদলালেও ফল একই থাকে।' },
      { termBangla: 'সংযোগ বিধি', termEnglish: 'Associative Law', definition: 'যোগ বা গুণে দল বাঁধার ক্রম বদলালেও ফল একই থাকে।' },
      { termBangla: 'বণ্টন বিধি', termEnglish: 'Distributive Law', definition: 'বন্ধনীর বাইরের গুণক ভেতরের প্রতিটি পদে গুণ হয়।' },
    ],
    workedExample: {
      problem: r`প্রমাণ করো যে, $\sqrt{3}$ অমূলদ সংখ্যা।`,
      stepByStepSolution: r`১. $1 < 3 < 4$, তাই $1 < \sqrt{3} < 2$; এটি পূর্ণসংখ্যা নয়।
২. ধরি $\sqrt{3} = \dfrac{p}{q}$, যেখানে $p$, $q$ সহমৌলিক ও $q > 1$।
৩. বর্গ করে $3 = \dfrac{p^{2}}{q^{2}}$, অতএব $3q = \dfrac{p^{2}}{q}$।
৪. $3q$ পূর্ণসংখ্যা, কিন্তু $\dfrac{p^{2}}{q}$ পূর্ণসংখ্যা নয়।
৫. অসংগতি, তাই $\sqrt{3}$ অমূলদ।`,
    },
    memoryAid: 'প্রমাণের চার ধাপ: ধরো, বর্গ করো, গুণ করো, অসংগতি দেখাও।',
    interactiveWidgetUrl: lab('order'),
  },
  {
    title: '১.৩ আবৃত্ত দশমিক ও সাধারণ ভগ্নাংশ',
    titleBangla: 'ভগ্নাংশ থেকে আবৃত্ত দশমিক, আবার ভগ্নাংশ',
    learningGoal: 'ভগ্নাংশকে দশমিকে এবং আবৃত্ত দশমিককে সাধারণ ভগ্নাংশে রূপান্তর করতে পারবে।',
    explanation: r`### ১. আবৃত্ত দশমিক
যে অঙ্ক বা অঙ্কগুলো বারবার আসে তা **আবৃত্ত অংশ**। একটি অঙ্ক হলে তার ওপর, একাধিক হলে প্রথম ও শেষ অঙ্কের ওপর বিন্দু বসে: $2.555\ldots = 2.\dot{5}$, $3.124124\ldots = 3.\dot{1}2\dot{4}$।
- **বিশুদ্ধ আবৃত্ত:** দশমিকের পর কেবল আবৃত্ত অঙ্ক, যেমন $1.\dot{3}$।
- **মিশ্র আবৃত্ত:** আবৃত্ত অংশের আগে অন্য অঙ্কও আছে, যেমন $4.23\dot{5}$।

### ২. সসীম হবে, না আবৃত্ত
লঘিষ্ঠ আকারে হরের মৌলিক উৎপাদক কেবল 2 ও 5 হলে সসীম, অন্য কিছু থাকলে আবৃত্ত।

### ৩. ভগ্নাংশে রূপান্তরের নিয়ম
**লব** = বিন্দু বাদ দিয়ে পুরো সংখ্যা − অনাবৃত্ত অংশের সংখ্যা।
**হর** = আবৃত্ত অঙ্ক যতটি ততটি 9, তার ডানে দশমিকের পরের অনাবৃত্ত অঙ্ক যতটি ততটি 0।

| দশমিক | লব | হর | ভগ্নাংশ |
| :--- | :--- | :--- | :--- |
| $0.\dot{7}$ | $7$ | $9$ | $\dfrac{7}{9}$ |
| $0.\dot{1}\dot{8}$ | $18$ | $99$ | $\dfrac{2}{11}$ |
| $0.8\dot{3}$ | $83-8$ | $90$ | $\dfrac{5}{6}$ |

### ৪. পরীক্ষায় যেসব ভুল হয়
- লব থেকে অনাবৃত্ত অংশ বিয়োগ করতে ভুলে যাওয়া।
- হরে 9 ও 0 এর সংখ্যা উল্টে ফেলা।
- **$0.\dot{3}$ ও $0.3$ এক ভাবা।** প্রথমটি $\dfrac{1}{3}$, দ্বিতীয়টি $\dfrac{3}{10}$।`,
    importantTerms: [
      { termBangla: 'আবৃত্ত অংশ', termEnglish: 'Recurring Part', definition: 'দশমিকের যে অঙ্ক বা অঙ্কগুচ্ছ বারবার আসে।' },
      { termBangla: 'পৌনঃপুনিক বিন্দু', termEnglish: 'Recurring Dot', definition: 'আবৃত্ত অংশ বোঝাতে অঙ্কের ওপর দেওয়া বিন্দু।' },
      { termBangla: 'অনাবৃত্ত অংশ', termEnglish: 'Non-recurring Part', definition: 'দশমিকের পরে যে অঙ্কগুলো পুনরাবৃত্ত হয় না।' },
    ],
    workedExample: {
      problem: r`$1.2\dot{3}\dot{4}$ কে সাধারণ ভগ্নাংশে প্রকাশ করো।`,
      stepByStepSolution: r`১. বিন্দু বাদ দিয়ে সংখ্যা 1234, অনাবৃত্ত অংশ 12।
২. লব $= 1234 - 12 = 1222$।
৩. আবৃত্ত অঙ্ক 2টি, দশমিকের পর অনাবৃত্ত অঙ্ক 1টি, তাই হর 990।
৪. $\dfrac{1222}{990} = \dfrac{611}{495} = 1\dfrac{116}{495}$।`,
    },
    memoryAid: 'আবৃত্তে নয় (9), অনাবৃত্তে শূন্য (0); লবে পুরো থেকে অনাবৃত্ত বাদ।',
    interactiveWidgetUrl: lab('convert'),
  },
  {
    title: '১.৪ আবৃত্ত দশমিকের যোগ, বিয়োগ, গুণ ও ভাগ',
    titleBangla: 'সদৃশ আবৃত্ত দশমিক ও চার প্রক্রিয়া',
    learningGoal: 'আবৃত্ত দশমিক সদৃশ করে যোগ-বিয়োগ এবং ভগ্নাংশে বদলে গুণ-ভাগ করতে পারবে।',
    explanation: r`### ১. সদৃশ ও অসদৃশ
অনাবৃত্ত অঙ্কের সংখ্যা সমান এবং আবৃত্ত অঙ্কের সংখ্যাও সমান হলে **সদৃশ**, না হলে **অসদৃশ**।

### ২. সদৃশ করার নিয়ম
- অনাবৃত্ত অঙ্ক: সবচেয়ে বেশি যেটিতে আছে, তার সমান।
- আবৃত্ত অঙ্ক: আবৃত্ত অঙ্কসংখ্যাগুলোর ল.সা.গু.।

| আসল রূপ | সদৃশ রূপ |
| :--- | :--- |
| $3.\dot{7}$ | $3.7\dot{7}\dot{7}$ |
| $1.2\dot{4}\dot{5}$ | $1.2\dot{4}\dot{5}$ |

### ৩. যোগ ও বিয়োগ
সদৃশ করে সসীম দশমিকের মতো যোগ বা বিয়োগ করো। আবৃত্ত অংশের সবচেয়ে বাম ঘরে যা হাতে থাকে, তা যোগে ডান প্রান্তে **যোগ** হয়, বিয়োগে ডান প্রান্ত থেকে **বিয়োগ** হয়।

### ৪. গুণ ও ভাগ
সাধারণ ভগ্নাংশে বদলাও, গুণ বা ভাগ করো, তারপর ফলকে দশমিকে লেখো।

### ৫. পরীক্ষায় যেসব ভুল হয়
- সদৃশ না করেই যোগ-বিয়োগ করা।
- হাতের 1 ডান প্রান্তে যোগ বা বিয়োগ না করা।
- **“গুণফলও সব সময় আবৃত্ত হবে।”** ভুল। $0.\dot{3} \times 3 = 1$।`,
    importantTerms: [
      { termBangla: 'সদৃশ আবৃত্ত দশমিক', termEnglish: 'Similar Recurring Decimals', definition: 'অনাবৃত্ত ও আবৃত্ত দুই অংশেই অঙ্কসংখ্যা সমান।' },
      { termBangla: 'অসদৃশ আবৃত্ত দশমিক', termEnglish: 'Dissimilar Recurring Decimals', definition: 'কোনো অংশের অঙ্কসংখ্যা অসমান।' },
      { termBangla: 'ল.সা.গু.', termEnglish: 'LCM', definition: 'লঘিষ্ঠ সাধারণ গুণিতক; সদৃশ করতে আবৃত্ত অঙ্কসংখ্যার জন্য লাগে।' },
    ],
    workedExample: {
      problem: r`$2.\dot{4}$ ও $0.1\dot{3}\dot{6}$ যোগ করো।`,
      stepByStepSolution: r`১. অনাবৃত্ত অঙ্ক হবে 1টি, আবৃত্ত অঙ্ক 1 ও 2 এর ল.সা.গু. 2টি।
২. $2.\dot{4} = 2.4\dot{4}\dot{4}$ এবং $0.1\dot{3}\dot{6} = 0.1\dot{3}\dot{6}$।
৩. যোগফল $2.5\dot{8}\dot{0}$; আবৃত্ত অংশের বাম ঘরে হাতে কিছু নেই।
৪. যাচাই: $\dfrac{22}{9} + \dfrac{3}{22} = \dfrac{511}{198} = 2.5\dot{8}\dot{0}$।`,
    },
    memoryAid: 'যোগ-বিয়োগে সদৃশ, গুণ-ভাগে ভগ্নাংশ।',
    interactiveWidgetUrl: lab('arith'),
  },
  {
    title: '১.৫ অসীম দশমিক ভগ্নাংশ ও আসন্ন মান',
    titleBangla: 'বর্গমূল, নির্দিষ্ট স্থান পর্যন্ত মান ও আসন্ন মান',
    learningGoal: 'অসীম অনাবৃত্ত দশমিক চিনতে এবং নির্দিষ্ট দশমিক স্থান পর্যন্ত মান ও আসন্ন মান আলাদা করে লিখতে পারবে।',
    explanation: r`### ১. অসীম অনাবৃত্ত দশমিক
দশমিকের অঙ্ক শেষ হয় না, আবার কোনো অংশ পুনরাবৃত্তও হয় না, যেমন $\sqrt{2} = 1.4142135\ldots$। ভাগ প্রক্রিয়ায় যত স্থান ইচ্ছা মান বের করা যায়।

### ২. মান বনাম আসন্ন মান
- **নির্দিষ্ট স্থান পর্যন্ত মান:** সেই স্থান পর্যন্ত অঙ্কগুলো হুবহু লেখো।
- **আসন্ন মান:** পরের অঙ্ক 5, 6, 7, 8 বা 9 হলে শেষ অঙ্কে 1 যোগ করো; 0 থেকে 4 হলে অপরিবর্তিত রাখো।

### ৩. উদাহরণ: $2.718281\ldots$
| দশমিক স্থান | মান | আসন্ন মান |
| :--- | :--- | :--- |
| 1 | 2.7 | 2.7 |
| 2 | 2.71 | 2.72 |
| 3 | 2.718 | 2.718 |
| 4 | 2.7182 | 2.7183 |

### ৪. পরীক্ষায় যেসব ভুল হয়
- “মান” চাইলে আসন্ন মান লেখা, বা উল্টোটা।
- আসন্ন মানের জন্য এক স্থান বেশি না বের করা।
- ধাপে ধাপে বারবার আসন্ন করা। সব সময় মূল সংখ্যার ঠিক পরের অঙ্কটি দেখো।`,
    importantTerms: [
      { termBangla: 'অসীম অনাবৃত্ত দশমিক', termEnglish: 'Non-terminating Non-recurring Decimal', definition: 'যে দশমিকের অঙ্ক শেষ হয় না এবং পুনরাবৃত্তও হয় না।' },
      { termBangla: 'আসন্ন মান', termEnglish: 'Approximate Value', definition: 'পরের অঙ্ক দেখে শেষ স্থান ঠিক করে নেওয়া কাছাকাছি মান।' },
      { termBangla: 'বর্গমূল', termEnglish: 'Square Root', definition: 'যে অঋণাত্মক সংখ্যার বর্গ করলে প্রদত্ত সংখ্যাটি পাওয়া যায়।' },
    ],
    workedExample: {
      problem: r`$\sqrt{11}$ এর তিন দশমিক স্থান পর্যন্ত আসন্ন মান নির্ণয় করো।`,
      stepByStepSolution: r`১. ভাগ প্রক্রিয়ায় চার দশমিক স্থান পর্যন্ত বের করি: $\sqrt{11} = 3.3166\ldots$
২. চতুর্থ অঙ্ক 6, যা 5 এর বেশি।
৩. তৃতীয় অঙ্ক 6 এর সঙ্গে 1 যোগ হয়ে 7।
৪. আসন্ন মান $3.317$।`,
    },
    memoryAid: 'পাঁচ বা বেশি হলে এক বাড়ে, পাঁচের কম হলে যেমন ছিল তেমন।',
    interactiveWidgetUrl: lab('approx'),
  },
];

export async function seedMathChapter1(prisma: PrismaClient) {
  console.log('📐 Seeding SSC Math Chapter 1 (বাস্তব সংখ্যা / Real Numbers)...');

  await prisma.subject.upsert({
    where: { code: sscMathSubject.code },
    update: sscMathSubject,
    create: sscMathSubject,
  });

  const chapterData = {
    subjectId: sscMathSubject.id,
    orderIndex: 1,
    titleBangla: 'প্রথম অধ্যায়: বাস্তব সংখ্যা (Real Numbers)',
  };
  const chapter = await prisma.chapter.upsert({
    where: { id: 'chap_ssc_math_ch1' },
    update: chapterData,
    create: { id: 'chap_ssc_math_ch1', ...chapterData },
  });

  for (const [index, { title, ...lesson }] of lessons.entries()) {
    const n = index + 1;
    const topicData = { chapterId: chapter.id, orderIndex: n, titleBangla: title };
    await prisma.topic.upsert({
      where: { id: `top_ssc_math_ch1_${n}` },
      update: topicData,
      create: { id: `top_ssc_math_ch1_${n}`, ...topicData },
    });
    const lessonData = {
      topicId: `top_ssc_math_ch1_${n}`,
      ...lesson,
      status: ContentStatus.PUBLISHED,
      version: 1,
    };
    await prisma.lesson.upsert({
      where: { id: `les_ssc_math_ch1_${n}` },
      update: lessonData,
      create: { id: `les_ssc_math_ch1_${n}`, ...lessonData },
    });
  }

  await upsertMathQuestions(prisma, mathChapter1AllQuestions);
}
