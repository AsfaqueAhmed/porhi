import type { PrismaClient } from '@prisma/client';
import { type ChapterLesson } from './ssc-chapter-kit';
import { batch1, kit } from './seed-higher-math-chapter-7-questions';
import { batch2 } from './seed-higher-math-chapter-7-questions-batch2';
import { cqAnswers } from './seed-higher-math-chapter-7-cq-answers';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;
const lab = (tab: string) => `higher-math-series-lab.html#tab=${tab}`;

const lessons: ChapterLesson[] = [
  {
    title: '৭.১ অনুক্রম (Sequence)',
    titleBangla: 'নিয়ম মেনে সাজানো সংখ্যা',
    learningGoal: 'অনুক্রম ও সাধারণ পদ চিনতে, সাধারণ পদ থেকে যেকোনো পদ নির্ণয় করতে পারবে।',
    explanation: r`### ১. অনুক্রম কী
কতগুলো রাশি যখন একটি নিয়মে পরপর সাজানো হয়, যাতে প্রতিটি পদ আগের ও পরের পদের সাথে কীভাবে সম্পর্কিত তা জানা যায়, তখন তাকে **অনুক্রম** বলে। যেমন স্বাভাবিক সংখ্যা $n$ এর সাথে $n^2$ মিলিয়ে পাই $1, 4, 9, 16, \ldots$। এখানে $f(n) = n^2$ হলো **সাধারণ পদ**। পাঠ্যবইয়ে অনুক্রম বলতে অসীম অনুক্রমই ধরা হয়েছে।

### ২. সাধারণ পদের উদাহরণ
| অনুক্রম | সাধারণ পদ |
| :--- | :--- |
| $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \ldots$ | $\frac{1}{2^n}$ |
| $3, 1, -1, -3, \ldots$ | $5 - 2n$ |
| $1, \frac{2}{3}, \frac{3}{5}, \ldots$ | $\frac{n}{2n-1}$ |
| $\frac{1}{2}, \frac{1}{5}, \frac{1}{10}, \ldots$ | $\frac{1}{n^2+1}$ |

সাধারণ পদ জানা থাকলে আগের পদগুলো না লিখেই যেকোনো পদ পাওয়া যায়। $\{n^2\}$ লিখেও অনুক্রমটি বোঝানো হয়।

### ৩. পরীক্ষায় যেসব ভুল হয়
- পদের ক্রমিক $n$ আর পদের মান গুলিয়ে ফেলা।
- শুধু প্রথম পদে মিলিয়ে সাধারণ পদ ঠিক ধরে নেওয়া।
- $(-1)^n$ ও $(-1)^{n+1}$ এর চিহ্ন উল্টে ফেলা। জোড় ঘাতে মান $+1$, বিজোড় ঘাতে $-1$।`,
    importantTerms: [
      { termBangla: 'অনুক্রম', termEnglish: 'Sequence', definition: 'নিয়ম মেনে পরপর সাজানো রাশির তালিকা।' },
      { termBangla: 'পদ', termEnglish: 'Term', definition: 'অনুক্রমের প্রতিটি রাশি।' },
      { termBangla: 'সাধারণ পদ', termEnglish: 'General Term', definition: 'n এর মাধ্যমে যেকোনো পদ প্রকাশের রাশি।' },
    ],
    workedExample: {
      problem: r`$u_n = \frac{n}{n^2 + 1}$ হলে প্রথম তিনটি পদ ও দশম পদ লেখো।`,
      stepByStepSolution: r`১. $u_1 = \frac{1}{2}$।
২. $u_2 = \frac{2}{5}$।
৩. $u_3 = \frac{3}{10}$।
৪. $u_{10} = \frac{10}{101}$।`,
    },
    memoryAid: 'সাধারণ পদ হলো যন্ত্র: n ঢোকাও, পদ বের করো।',
    lab: lab('sequence'),
  },
  {
    title: '৭.২ অসীম ধারা ও আংশিক সমষ্টি (Infinite Series and Partial Sum)',
    titleBangla: 'যোগ যখন শেষ হয় না',
    learningGoal: 'অসীম ধারা চিনতে এবং আংশিক সমষ্টি দেখে ধারার সমষ্টি আছে কি না বিচার করতে পারবে।',
    explanation: r`### ১. ধারা
অনুক্রমের পদগুলো যোগ চিহ্ন দিয়ে যুক্ত করলে **ধারা** পাই। $u_1 + u_2 + u_3 + \ldots + u_n + \ldots$ একটি **অসীম ধারা**।

### ২. আংশিক সমষ্টি
অসীম সংখ্যক পদ একটি একটি করে যোগ করে শেষ করা যায় না। তাই প্রথম $n$ পদের সমষ্টি $S_n$ নিই এবং দেখি $n$ বাড়লে $S_n$ কী করে।

| ধারা | $S_n$ | আচরণ |
| :--- | :--- | :--- |
| $1 + 2 + 3 + \ldots$ | $\frac{n(n+1)}{2}$ | বাড়তেই থাকে |
| $1 - 1 + 1 - \ldots$ | $1$ বা $0$ | দোলে |

দুটি ক্ষেত্রেই $S_n$ কোনো নির্দিষ্ট সংখ্যায় স্থির হয় না, তাই সমষ্টি নেই। যেমন প্রথম ধারায় $S_{10} = 55$, আর $S_{1000} = 500500$।

### ৩. পরীক্ষায় যেসব ভুল হয়
- $1 - 1 + 1 - \ldots$ এর সমষ্টি 0 বা 1 লিখে ফেলা।
- অনুক্রম আর ধারা গুলিয়ে ফেলা।
- $u_n$ আর $S_n$ গুলিয়ে ফেলা। মনে রাখো $u_n = S_n - S_{n-1}$, যখন $n > 1$।`,
    importantTerms: [
      { termBangla: 'ধারা', termEnglish: 'Series', definition: 'অনুক্রমের পদগুলোর যোগরূপ।' },
      { termBangla: 'অসীম ধারা', termEnglish: 'Infinite Series', definition: 'যে ধারার পদসংখ্যা অসীম।' },
      { termBangla: 'আংশিক সমষ্টি', termEnglish: 'Partial Sum', definition: 'ধারার প্রথম n পদের যোগফল।' },
    ],
    workedExample: {
      problem: r`$1 + 3 + 5 + 7 + \ldots$ ধারার $S_n$ নির্ণয় করো। ধারাটির সমষ্টি আছে কি?`,
      stepByStepSolution: r`১. সমান্তর ধারা: $a = 1$, $d = 2$।
২. $S_n = \frac{n}{2}\{2 + 2(n-1)\} = n^2$।
৩. $S_{10} = 100$, $S_{100} = 10000$।
৪. $S_n$ বাড়তেই থাকে, তাই অসীম ধারাটির সমষ্টি নেই।`,
    },
    memoryAid: 'আংশিক সমষ্টি থামলে সমষ্টি আছে, না থামলে নেই।',
    lab: lab('partial'),
  },
  {
    title: '৭.৩ অসীম গুণোত্তর ধারার সমষ্টি (Sum of Infinite Geometric Series)',
    titleBangla: 'অসীম পদ, তবু সসীম যোগফল',
    learningGoal: 'অসীম গুণোত্তর ধারার সমষ্টি থাকার শর্ত ব্যাখ্যা করতে ও সমষ্টি নির্ণয় করতে পারবে।',
    explanation: r`### ১. আংশিক সমষ্টি
$a + ar + ar^2 + \ldots$ ধারায় $n$তম পদ $ar^{n-1}$। $r \ne 1$ হলে

$$S_n = \frac{a(1 - r^n)}{1 - r} = \frac{a}{1-r} - \frac{ar^n}{1-r}$$

$|r| < 1$ হলে $n$ বাড়লে $r^n$ শূন্যের কাছে যায়, তাই দ্বিতীয় অংশটি মিলিয়ে যায়:

$$S_\infty = \frac{a}{1-r}$$

### ২. কোন r এ কী হয়
| $r$ | সমষ্টি |
| :--- | :--- |
| $-1 < r < 1$ | আছে, $\frac{a}{1-r}$ |
| $r > 1$ বা $r < -1$ | নেই, পদ বাড়তেই থাকে |
| $r = 1$ | নেই, $S_n = na$ |
| $r = -1$ | নেই, $S_n$ দোলে |

(এখানে $a \ne 0$ ধরা হয়েছে।)

### ৩. পরীক্ষায় যেসব ভুল হয়
- শর্ত যাচাই না করেই সূত্র বসানো।
- ঋণাত্মক $r$ এ $1 - r$ কে $1 - |r|$ লেখা।
- $r = \frac{1}{2x+1}$ ধরনের ক্ষেত্রে শুধু ধনাত্মক দিকটি বিচার করা।`,
    importantTerms: [
      { termBangla: 'সাধারণ অনুপাত', termEnglish: 'Common Ratio', definition: 'কোনো পদকে ঠিক আগের পদ দিয়ে ভাগ করলে যে ভাগফল।' },
      { termBangla: 'অসীমতক সমষ্টি', termEnglish: 'Sum to Infinity', definition: 'আংশিক সমষ্টির প্রান্তীয় মান।' },
      { termBangla: 'প্রান্তীয় মান', termEnglish: 'Limiting Value', definition: 'n খুব বড় হলে রাশিটি যে মানের যত ইচ্ছা কাছে যায়।' },
    ],
    workedExample: {
      problem: r`$9 - 3 + 1 - \frac{1}{3} + \ldots$ এর অসীমতক সমষ্টি নির্ণয় করো।`,
      stepByStepSolution: r`১. $a = 9$, $r = \frac{-3}{9} = -\frac{1}{3}$।
২. $|r| < 1$, তাই সমষ্টি আছে।
৩. $S_\infty = \frac{9}{1 - (-\frac{1}{3})} = \frac{9}{4/3} = \frac{27}{4}$।`,
    },
    memoryAid: 'আগে r দেখো: এক এর ভিতরে হলে তবেই সূত্র।',
    lab: lab('geometric'),
  },
  {
    title: '৭.৪ পৌনঃপুনিক দশমিককে সাধারণ ভগ্নাংশে রূপান্তর (Recurring Decimals)',
    titleBangla: 'ঘুরতে থাকা অঙ্ক থেকে ভগ্নাংশ',
    learningGoal: 'আবৃত্ত দশমিককে অনন্ত গুণোত্তর ধারায় প্রকাশ করে সাধারণ ভগ্নাংশে রূপান্তর করতে পারবে।',
    explanation: r`### ১. দশমিকের ভিতরে ধারা
$0.\dot{5} = 0.555\ldots = 0.5 + 0.05 + 0.005 + \ldots$। এটি গুণোত্তর ধারা, $r = 0.1 < 1$, তাই সমষ্টি আছে: $\frac{0.5}{0.9} = \frac{5}{9}$।

যত অঙ্ক একসাথে ঘোরে, প্রতিটি পদ তত ঘর ডানে সরে।

### ২. অনুপাত ও হর
| দশমিক | $r$ | ভগ্নাংশ |
| :--- | :--- | :--- |
| $0.\dot{5}$ | $0.1$ | $\frac{5}{9}$ |
| $0.\dot{1}\dot{2}$ | $0.01$ | $\frac{4}{33}$ |
| $1.\dot{2}3\dot{1}$ | $0.001$ | $\frac{410}{333}$ |

না-ঘোরা অংশ থাকলে আগে আলাদা করি, তারপর ঘোরা অংশের সমষ্টি যোগ করি।

### ৩. পরীক্ষায় যেসব ভুল হয়
- পূর্ণ অংশ (যেমন $1.\dot{2}3\dot{1}$ এর 1) যোগ করতে ভুলে যাওয়া।
- $0.\dot{1}\dot{2}$ আর $0.1\dot{2}$ গুলিয়ে ফেলা।
- না-ঘোরা অঙ্কের জন্য প্রথম পদে দশমিকের ঘর ভুল করা।`,
    importantTerms: [
      { termBangla: 'পৌনঃপুনিক দশমিক', termEnglish: 'Recurring Decimal', definition: 'যে দশমিকের এক বা একাধিক অঙ্ক বারবার আসে।' },
      { termBangla: 'মূলদীয় ভগ্নাংশ', termEnglish: 'Rational Fraction', definition: 'দুটি পূর্ণসংখ্যার অনুপাত, হর শূন্য নয়।' },
      { termBangla: 'পৌনঃপুনিক বিন্দু', termEnglish: 'Recurring Dot', definition: 'আবৃত্ত অঙ্কের প্রথম ও শেষটির ওপরের বিন্দু।' },
    ],
    workedExample: {
      problem: r`$0.2\dot{7}$ কে সাধারণ ভগ্নাংশে প্রকাশ করো।`,
      stepByStepSolution: r`১. $0.2\dot{7} = 0.2 + (0.07 + 0.007 + \ldots)$।
২. বন্ধনীতে $a = 0.07$, $r = 0.1$; সমষ্টি $\frac{0.07}{0.9} = \frac{7}{90}$।
৩. $\frac{1}{5} + \frac{7}{90} = \frac{25}{90} = \frac{5}{18}$।`,
    },
    memoryAid: 'ঘোরা অঙ্কে 9, না-ঘোরা অঙ্কে 0 হরে বসে।',
    lab: lab('decimal'),
  },
];

export const topicsWithoutLab: number[] = [];

export const seedChapter = (prisma: PrismaClient) =>
  kit.seed(prisma, lessons, [...batch1, ...batch2], cqAnswers);
