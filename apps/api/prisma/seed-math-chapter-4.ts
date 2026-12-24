import type { PrismaClient } from '@prisma/client';
import { mathChapter4CqAnswers } from './seed-math-chapter-4-cq-answers';
import { mathChapter4QuestionsBatch1 } from './seed-math-chapter-4-questions';
import { mathChapter4QuestionsBatch2 } from './seed-math-chapter-4-questions-batch2';
import { seedMathChapter, type MathLesson } from './math-chapter-builder';
import { prepareMathQuestions } from './math-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

const lab = (tab: string) => `/uploads/interactive/exponent-logarithm-lab.html#tab=${tab}`;

export const mathChapter4AllQuestions = prepareMathQuestions(
  [...mathChapter4QuestionsBatch1, ...mathChapter4QuestionsBatch2],
  mathChapter4CqAnswers,
);

export const lessons: MathLesson[] = [
  {
    title: '৪.১ সূচক ও সূচকের সূত্রাবলি (Exponents and Laws of Indices)',
    titleBangla: 'ঘাত কী, আর গুণ-ভাগে সূচক কীভাবে বদলায়',
    learningGoal: 'সূচকের সূত্র, শূন্য ও ঋণাত্মক সূচক প্রয়োগ করে রাশি সরল ও প্রমাণ করতে পারবে।',
    explanation: r`### ১. সূচক ও ভিত্তি
একই সংখ্যা $a$ কে $n$ বার গুণ করলে লেখা হয় $a^{n}$। এখানে $a$ হলো **ভিত্তি** আর $n$ হলো **সূচক** বা ঘাত। যেমন $3 \times 3 \times 3 \times 3 = 3^{4}$।

### ২. সূচকের সূত্র
ভিত্তিগুলো শূন্য নয় ধরে:

| সূত্র | রূপ | উদাহরণ |
| :--- | :--- | :--- |
| গুণ | $a^{m} \times a^{n} = a^{m+n}$ | $2^{3} \times 2^{2} = 2^{5}$ |
| ভাগ | $\dfrac{a^{m}}{a^{n}} = a^{m-n}$ | $\dfrac{5^{6}}{5^{4}} = 5^{2}$ |
| গুণফলের ঘাত | $(ab)^{n} = a^{n}b^{n}$ | $(2x)^{3} = 8x^{3}$ |
| ভাগফলের ঘাত | $\left(\dfrac{a}{b}\right)^{n} = \dfrac{a^{n}}{b^{n}}$ | $\left(\dfrac{2}{3}\right)^{2} = \dfrac{4}{9}$ |
| ঘাতের ঘাত | $(a^{m})^{n} = a^{mn}$ | $(7^{2})^{3} = 7^{6}$ |

### ৩. শূন্য ও ঋণাত্মক সূচক
$a \neq 0$ এবং $n$ স্বাভাবিক সংখ্যা হলে $a^{0} = 1$ এবং $a^{-n} = \dfrac{1}{a^{n}}$।

### ৪. পরীক্ষায় যেসব ভুল হয়
- $a^{m} \times a^{n}$ এ সূচক গুণ করে ফেলা। এখানে সূচক **যোগ** হয়।
- $a^{-2}$ কে ঋণাত্মক সংখ্যা ভাবা। $2^{-2} = \dfrac{1}{4}$, যা ধনাত্মক।
- $(a + b)^{n} = a^{n} + b^{n}$ লেখা। এটি সাধারণভাবে ভুল।
- $0^{0}$ কে 1 ধরা। $a^{0} = 1$ সূত্রে $a \neq 0$ শর্ত আছে।`,
    importantTerms: [
      { termBangla: 'ভিত্তি', termEnglish: 'Base', definition: 'যে সংখ্যা বা রাশিকে বারবার গুণ করা হয়।' },
      { termBangla: 'সূচক', termEnglish: 'Exponent / Index', definition: 'ভিত্তির ওপরে লেখা ঘাত।' },
      { termBangla: 'সূচকীয় রাশি', termEnglish: 'Exponential Expression', definition: 'ভিত্তি ও সূচক দিয়ে গঠিত রাশি।' },
    ],
    workedExample: {
      problem: r`সরল করো: $\dfrac{4^{3} \times 9^{2}}{2^{5} \times 3^{3}}$`,
      stepByStepSolution: r`১. মৌলিক ভিত্তিতে নাও: $4^{3} = 2^{6}$ এবং $9^{2} = 3^{4}$।
২. রাশিটি $= \dfrac{2^{6} \times 3^{4}}{2^{5} \times 3^{3}}$।
৩. ভাগের সূত্রে $2^{6-5} \times 3^{4-3}$।
৪. ফল $= 2 \times 3 = 6$।`,
    },
    memoryAid: 'গুণে যোগ, ভাগে বিয়োগ, ঘাতের ঘাতে গুণ।',
    interactiveWidgetUrl: lab('laws'),
  },
  {
    title: '৪.২ n তম মূল ও সূচকীয় সমীকরণ (nth Root and Exponential Equations)',
    titleBangla: 'ভগ্নাংশ সূচক মানেই মূল, আর ভিত্তি মিলিয়ে সমাধান',
    learningGoal: 'মূলকে ভগ্নাংশ সূচকে প্রকাশ করতে এবং ভিত্তি সমান করে সূচকীয় সমীকরণ সমাধান করতে পারবে।',
    explanation: r`### ১. n তম মূল
$a^{\frac{1}{2}} \times a^{\frac{1}{2}} = a^{1} = a$, তাই $a^{\frac{1}{2}} = \sqrt{a}$। একইভাবে $a > 0$ এবং $n$ স্বাভাবিক সংখ্যা ($n > 1$) হলে $a^{\frac{1}{n}} = \sqrt[n]{a}$।

### ২. মূলদ ভগ্নাংশ সূচক
$a > 0$ হলে $a^{\frac{m}{n}} = \sqrt[n]{a^{m}} = \left(\sqrt[n]{a}\right)^{m}$।

| রাশি | মূলের আকার | মান |
| :--- | :--- | :--- |
| $9^{\frac{1}{2}}$ | $\sqrt{9}$ | 3 |
| $8^{\frac{2}{3}}$ | $(\sqrt[3]{8})^{2}$ | 4 |
| $16^{-\frac{1}{4}}$ | $\dfrac{1}{\sqrt[4]{16}}$ | $\dfrac{1}{2}$ |

### ৩. সূচকীয় সমীকরণ
- $a > 0$, $a \neq 1$ হলে $a^{x} = a^{y}$ থেকে $x = y$।
- $a > 0$, $b > 0$, $x \neq 0$ হলে $a^{x} = b^{x}$ থেকে $a = b$।

প্রথমে দুই পক্ষকে একই ভিত্তিতে লেখো, তারপর সূচক সমান করো।

### ৪. পরীক্ষায় যেসব ভুল হয়
- $a^{\frac{1}{n}}$ কে $\dfrac{a}{n}$ ভাবা।
- ভিত্তি সমান না করেই সূচক সমান করা।
- $t = a^{x}$ ধরে দুটি মান পাওয়ার পর $x$ এর মান বের করতে ভুলে যাওয়া।`,
    importantTerms: [
      { termBangla: 'n তম মূল', termEnglish: 'nth Root', definition: 'যে সংখ্যার n তম ঘাত প্রদত্ত সংখ্যার সমান।' },
      { termBangla: 'মূলদ সূচক', termEnglish: 'Rational Exponent', definition: 'ভগ্নাংশ আকারে প্রকাশযোগ্য সূচক।' },
      { termBangla: 'সূচকীয় সমীকরণ', termEnglish: 'Exponential Equation', definition: 'যে সমীকরণে অজানা রাশি সূচকে থাকে।' },
    ],
    workedExample: {
      problem: r`সমাধান করো: $9^{x+1} = 27^{x-1}$`,
      stepByStepSolution: r`১. দুই পক্ষে ভিত্তি 3 নাও: $3^{2(x+1)} = 3^{3(x-1)}$।
২. ভিত্তি সমান, তাই $2x + 2 = 3x - 3$।
৩. সমাধান করে $x = 5$।
৪. যাচাই: $9^{6} = 3^{12}$ এবং $27^{4} = 3^{12}$।`,
    },
    memoryAid: 'ভগ্নাংশ সূচকে হর বলে কোন মূল, লব বলে কোন ঘাত।',
    interactiveWidgetUrl: lab('root'),
  },
  {
    title: '৪.৩ লগারিদম ও এর সূত্রাবলি (Logarithms and their Laws)',
    titleBangla: 'সূচকের উল্টো প্রশ্ন: ঘাতটা কত',
    learningGoal: 'সূচক ও লগের মধ্যে রূপান্তর করতে এবং লগের সূত্র প্রমাণ ও প্রয়োগ করতে পারবে।',
    explanation: r`### ১. লগারিদম কী
$a > 0$, $a \neq 1$ এবং $a^{x} = N$ হলে $x = \log_{a} N$। অর্থাৎ $2^{3} = 8$ আর $\log_{2} 8 = 3$ একই কথা।

$a^{x}$ সবসময় ধনাত্মক, তাই শুধু **ধনাত্মক** সংখ্যার বাস্তব লগ আছে।

### ২. লগের সূত্র
$a > 0$, $a \neq 1$, $b > 0$, $b \neq 1$, $M > 0$, $N > 0$ ধরে:

| নাম | সূত্র |
| :--- | :--- |
| শূন্য ও এক লগ | $\log_{a} 1 = 0$, $\log_{a} a = 1$ |
| গুণফলের লগ | $\log_{a}(MN) = \log_{a} M + \log_{a} N$ |
| ভাগফলের লগ | $\log_{a}\dfrac{M}{N} = \log_{a} M - \log_{a} N$ |
| ঘাতের লগ | $\log_{a} M^{r} = r\log_{a} M$ |
| ভিত্তি পরিবর্তন | $\log_{a} M = \log_{b} M \times \log_{a} b$ |

ভিত্তি পরিবর্তন থেকে পাওয়া যায় $\log_{a} b = \dfrac{1}{\log_{b} a}$।

### ৩. গুণফলের সূত্রের প্রমাণ
ধরি $\log_{a} M = x$ ও $\log_{a} N = y$। তাহলে $M = a^{x}$, $N = a^{y}$, তাই $MN = a^{x+y}$। লগের সংজ্ঞা থেকে $\log_{a}(MN) = x + y = \log_{a} M + \log_{a} N$।

### ৪. পরীক্ষায় যেসব ভুল হয়
- $\log(M + N) = \log M + \log N$ লেখা।
- $(\log_{a} M)^{r}$ আর $r\log_{a} M$ এক ভাবা।
- ভিত্তি হিসেবে ঋণাত্মক সংখ্যা বা 1 নেওয়া।`,
    importantTerms: [
      { termBangla: 'লগারিদম', termEnglish: 'Logarithm', definition: 'ভিত্তির যে ঘাত প্রদত্ত সংখ্যাটি দেয়।' },
      { termBangla: 'লগের ভিত্তি', termEnglish: 'Base of Logarithm', definition: 'যে ধনাত্মক সংখ্যা (1 নয়) এর সাপেক্ষে লগ নেওয়া হয়।' },
      { termBangla: 'ভিত্তি পরিবর্তন', termEnglish: 'Change of Base', definition: 'এক ভিত্তির লগকে অন্য ভিত্তির লগ দিয়ে প্রকাশ।' },
    ],
    workedExample: {
      problem: r`সরল করো: $\log_{3} 54 + \log_{3} 6 - \log_{3} 4$`,
      stepByStepSolution: r`১. যোগ মানে ভেতরে গুণ, বিয়োগ মানে ভাগ: $\log_{3}\dfrac{54 \times 6}{4}$।
২. $\dfrac{54 \times 6}{4} = 81$।
৩. $81 = 3^{4}$।
৪. তাই মান $= 4\log_{3} 3 = 4$।`,
    },
    memoryAid: 'লগ জিজ্ঞেস করে: ভিত্তির ওপর কত ঘাত দিলে সংখ্যাটি পাব?',
    interactiveWidgetUrl: lab('log'),
  },
  {
    title: '৪.৪ সংখ্যার বৈজ্ঞানিক বা আদর্শ রূপ (Scientific Form of Numbers)',
    titleBangla: 'খুব বড় আর খুব ছোট সংখ্যা ছোট করে লেখা',
    learningGoal: 'সংখ্যাকে বৈজ্ঞানিক রূপে ও বৈজ্ঞানিক রূপ থেকে দশমিকে লিখতে এবং হিসাব করতে পারবে।',
    explanation: r`### ১. বৈজ্ঞানিক রূপ
ধনাত্মক সংখ্যাকে $a \times 10^{n}$ আকারে লেখা হয়, যেখানে $1 \le a < 10$ এবং $n$ পূর্ণসংখ্যা।

### ২. দশমিক বিন্দু সরানোর নিয়ম
| সংখ্যা | বিন্দু কোন দিকে সরল | বৈজ্ঞানিক রূপ |
| :--- | :--- | :--- |
| 52000 | বামে 4 ঘর | $5.2 \times 10^{4}$ |
| 7.3 | সরাতে হয়নি | $7.3 \times 10^{0}$ |
| 0.00046 | ডানে 4 ঘর | $4.6 \times 10^{-4}$ |

বিন্দু বামে সরলে $n$ ধনাত্মক, ডানে সরলে $n$ ঋণাত্মক।

### ৩. গুণ ও ভাগ
$a$ অংশগুলো আলাদা গুণ বা ভাগ করো, আর $10$ এর ঘাতে সূচকের সূত্র লাগাও। শেষে $a$ যদি 10 বা তার বেশি, কিংবা 1 এর কম হয়, তবে আবার ঠিক করো।

### ৪. পরীক্ষায় যেসব ভুল হয়
- $35 \times 10^{3}$ কে বৈজ্ঞানিক রূপ ভাবা। সঠিক রূপ $3.5 \times 10^{4}$।
- ছোট সংখ্যায় সূচকের ঋণ চিহ্ন বাদ দেওয়া।
- যোগ করার সময় 10 এর ঘাত সমান না করা।`,
    importantTerms: [
      { termBangla: 'বৈজ্ঞানিক রূপ', termEnglish: 'Scientific Form', definition: 'a গুণ 10 এর n ঘাত আকার, যেখানে a অন্তত 1 ও 10 এর কম।' },
      { termBangla: 'আদর্শ রূপ', termEnglish: 'Standard Form', definition: 'বৈজ্ঞানিক রূপের আরেক নাম।' },
      { termBangla: 'পূর্ণসংখ্যা সূচক', termEnglish: 'Integer Exponent', definition: '10 এর ঘাত, যা ধনাত্মক, শূন্য বা ঋণাত্মক হতে পারে।' },
    ],
    workedExample: {
      problem: r`$(6 \times 10^{7}) \times (5 \times 10^{-3})$ এর মান বৈজ্ঞানিক রূপে লেখো।`,
      stepByStepSolution: r`১. আলাদা করে গুণ: $6 \times 5 = 30$।
২. $10^{7} \times 10^{-3} = 10^{4}$।
৩. পাওয়া গেল $30 \times 10^{4}$, কিন্তু 30 সংখ্যাটি 10 এর বড়।
৪. $30 = 3 \times 10$, তাই ফল $3 \times 10^{5}$।`,
    },
    memoryAid: 'বিন্দুর বামে থাকবে ঠিক একটি অশূন্য অঙ্ক।',
    interactiveWidgetUrl: lab('sci'),
  },
  {
    title: '৪.৫ সাধারণ ও স্বাভাবিক লগ: পূর্ণক ও অংশক (Characteristic and Mantissa)',
    titleBangla: '10 ভিত্তির লগের দুই ভাগ',
    learningGoal: 'সাধারণ লগের পূর্ণক ও অংশক নির্ণয় করতে এবং প্রদত্ত লগের মান থেকে হিসাব করতে পারবে।',
    explanation: r`### ১. দুই ধরনের লগ
- **সাধারণ লগ:** ভিত্তি 10, লেখা হয় $\log_{10} x$।
- **স্বাভাবিক লগ:** ভিত্তি $e = 2.71828\ldots$, লেখা হয় $\ln x$।

### ২. পূর্ণক ও অংশক
$N = a \times 10^{n}$ ($1 \le a < 10$) হলে $\log_{10} N = n + \log_{10} a$। এখানে $n$ হলো **পূর্ণক** আর $\log_{10} a$ হলো **অংশক**।

| সংখ্যা | বৈজ্ঞানিক রূপ | পূর্ণক |
| :--- | :--- | :--- |
| 4265 | $4.265 \times 10^{3}$ | $3$ |
| 4.265 | $4.265 \times 10^{0}$ | $0$ |
| 0.004265 | $4.265 \times 10^{-3}$ | $\bar{3}$ |

- পূর্ণ অংশে $m$টি অঙ্ক থাকলে পূর্ণক $m - 1$।
- 1 এর ছোট সংখ্যায় দশমিক বিন্দুর ঠিক পরে $k$টি শূন্য থাকলে পূর্ণক $-(k + 1)$।
- অংশক কখনো ঋণাত্মক নয় এবং 1 এর কম। তাই ঋণ চিহ্ন পূর্ণকের মাথায় বার দিয়ে লেখা হয়: $\bar{3}.62992 = -3 + 0.62992$।

### ৩. ক্যালকুলেটরের ঋণাত্মক ফল
ফল $-2.37008$ হলে লেখো $-3 + 0.62992 = \bar{3}.62992$।

### ৪. পরীক্ষায় যেসব ভুল হয়
- $-2.37008$ এর পূর্ণক $-2$ বলা। সঠিক পূর্ণক $-3$।
- $\bar{3}.6$ আর $-3.6$ এক ভাবা।
- পূর্ণ অংশের অঙ্কসংখ্যাকেই পূর্ণক ধরা।`,
    importantTerms: [
      { termBangla: 'পূর্ণক', termEnglish: 'Characteristic', definition: 'সাধারণ লগের পূর্ণসংখ্যা অংশ, যা অংশক বাদে থাকে।' },
      { termBangla: 'অংশক', termEnglish: 'Mantissa', definition: 'সাধারণ লগের অঋণাত্মক দশমিক অংশ, 1 এর কম।' },
      { termBangla: 'স্বাভাবিক লগ', termEnglish: 'Natural Logarithm', definition: 'e ভিত্তিক লগ।' },
    ],
    workedExample: {
      problem: r`$\log_{10} 2 = 0.30103$ ধরে $\log_{10} 0.008$ এর পূর্ণক ও অংশক নির্ণয় করো।`,
      stepByStepSolution: r`১. $0.008 = 8 \times 10^{-3} = 2^{3} \times 10^{-3}$।
২. $\log_{10} 0.008 = 3 \times 0.30103 - 3 = 0.90309 - 3$।
৩. অর্থাৎ $\bar{3}.90309$।
৪. পূর্ণক $-3$ এবং অংশক $0.90309$।`,
    },
    memoryAid: 'পূর্ণক আসে দশমিক বিন্দুর অবস্থান থেকে, অংশক আসে অঙ্কগুলো থেকে।',
    interactiveWidgetUrl: lab('char'),
  },
];

export async function seedMathChapter4(prisma: PrismaClient) {
  await seedMathChapter(
    prisma,
    4,
    'চতুর্থ অধ্যায়: সূচক ও লগারিদম (Exponents and Logarithms)',
    lessons,
    mathChapter4AllQuestions,
  );
}
