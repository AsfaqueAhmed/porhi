import type { PrismaClient } from '@prisma/client';
import { seedMathChapter, type MathLesson } from './math-chapter-builder';
import { prepareMathQuestions } from './math-question-utils';
import { mathChapter13QuestionsBatch1 } from './seed-math-chapter-13-questions';
import { mathChapter13QuestionsBatch2 } from './seed-math-chapter-13-questions-batch2';
import { mathChapter13CqAnswers } from './seed-math-chapter-13-cq-answers';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter13AllQuestions = prepareMathQuestions(
  [...mathChapter13QuestionsBatch1, ...mathChapter13QuestionsBatch2],
  mathChapter13CqAnswers,
);

const lab = (tab: string) => `/uploads/interactive/finite-series-lab.html#tab=${tab}`;

export const lessons: MathLesson[] = [
  {
    title: '১৩.১ অনুক্রম, ধারা ও সমান্তর ধারার পদ (Sequence, Series and Arithmetic Term)',
    titleBangla: 'অনুক্রম আর ধারা কী, সমান্তর ধারার যেকোনো পদ কীভাবে পাই',
    learningGoal: 'অনুক্রম ও ধারার পার্থক্য বলতে পারবে এবং সমান্তর ধারার যেকোনো পদ ও পদ সংখ্যা বের করতে পারবে।',
    explanation: r`### ১. অনুক্রম ও ধারা
একটি নির্দিষ্ট নিয়মে পরপর সাজানো রাশিগুলো **অনুক্রম**, যেমন $2, 4, 6, 8, \ldots$ যার সাধারণ পদ $2n$। পদগুলো $+$ চিহ্ন দিয়ে যুক্ত করলে **ধারা**: $2 + 4 + 6 + 8 + \cdots$। পদ সংখ্যা নির্দিষ্ট হলে ধারাটি **সসীম**, না হলে **অনন্ত**।

### ২. সমান্তর ধারা
পাশাপাশি দুই পদের অন্তর সব জায়গায় সমান হলে ধারাটি সমান্তর। প্রথম পদ $a$, সাধারণ অন্তর $d$ = পরের পদ $-$ আগের পদ।

$$n \text{ তম পদ} = a + (n-1)d$$

### ৩. তিন রকম প্রশ্ন
| কী চাই | কী করবে | উদাহরণ $3 + 7 + 11 + \cdots$ |
| :--- | :--- | :--- |
| নির্দিষ্ট পদ | $n$ বসাও | 10 তম পদ $= 3 + 9 \times 4 = 39$ |
| কত তম পদ | সমীকরণ সমাধান করো | 47 হলো 12 তম পদ |
| কোনো সংখ্যা পদ কি না | দেখো $n$ স্বাভাবিক সংখ্যা হয় কি না | 50 পদ নয় |

### ৪. পরীক্ষায় যেসব ভুল হয়
- $a + nd$ লেখা। প্রথম পদে কোনো অন্তর যোগ হয় না, তাই $(n-1)d$।
- পদ ছোট হতে থাকলেও $d$ ধনাত্মক ধরা।
- $n$ ভগ্নাংশ পেয়েও সেটিকে পদ নম্বর বলা।`,
    importantTerms: [
      { termBangla: 'অনুক্রম', termEnglish: 'Sequence', definition: 'নির্দিষ্ট নিয়মে পরপর সাজানো রাশিগুলো।' },
      { termBangla: 'ধারা', termEnglish: 'Series', definition: 'অনুক্রমের পদগুলোর যোগ আকারে প্রকাশ।' },
      { termBangla: 'সাধারণ অন্তর', termEnglish: 'Common Difference', definition: 'সমান্তর ধারার পরের পদ থেকে আগের পদের বিয়োগফল।' },
    ],
    workedExample: {
      problem: r`$6 + 10 + 14 + \cdots$ ধারাটির কোন পদ 150?`,
      stepByStepSolution: r`১. $a = 6$, $d = 10 - 6 = 4$।
২. $n$ তম পদ ধরি 150: $6 + (n-1) \times 4 = 150$।
৩. $(n-1) \times 4 = 144$, তাই $n - 1 = 36$।
৪. $n = 37$; অর্থাৎ 37 তম পদ 150।`,
    },
    memoryAid: '“প্রথম পদে পৌঁছাতে লাফ লাগে না”, তাই n তম পদে লাফ n−1 টি।',
    interactiveWidgetUrl: lab('apterm'),
  },
  {
    title: '১৩.২ সমান্তর ধারার সমষ্টি (Sum of an Arithmetic Series)',
    titleBangla: 'অনেকগুলো পদ একবারে যোগ করার সূত্র',
    learningGoal: 'সমান্তর ধারার সমষ্টির সূত্র প্রতিপাদন করতে এবং বাস্তব সমস্যায় প্রয়োগ করতে পারবে।',
    explanation: r`### ১. জোড়া বানানোর কৌশল
ধারাটি সোজা ও উল্টো করে লিখে যোগ করলে প্রতিটি জোড়ার যোগফল হয় $a + p$ ($p$ = শেষ পদ)। জোড়া $n$টি, তাই $2S_n = n(a + p)$।

### ২. সূত্র
| কী জানা আছে | সূত্র |
| :--- | :--- |
| $a$, $p$, $n$ | $S_n = \frac{n}{2}(a + p)$ |
| $a$, $d$, $n$ | $S_n = \frac{n}{2}\{2a + (n-1)d\}$ |
| $1$ থেকে $n$ | $S_n = \frac{n(n+1)}{2}$ |

### ৩. পদ সংখ্যা বের করা
সমষ্টি দেওয়া থাকলে $n$ এর দ্বিঘাত সমীকরণ পাওয়া যায়। ঋণাত্মক বা ভগ্নাংশ মূল বাদ দাও। তবে $d$ ঋণাত্মক হলে কখনো দুটি ধনাত্মক মূলও হতে পারে, তখন দুটিই যাচাই করো।

### ৪. পরীক্ষায় যেসব ভুল হয়
- 2 দিয়ে ভাগ ভুলে যাওয়া।
- $n$ তম পদ আর প্রথম $n$ পদের সমষ্টি গুলিয়ে ফেলা।
- শেষ পদ দেওয়া থাকলে পদ সংখ্যা না বের করেই আন্দাজে ধরা।`,
    importantTerms: [
      { termBangla: 'সমষ্টি', termEnglish: 'Sum', definition: 'ধারার নির্দিষ্ট সংখ্যক পদের যোগফল।' },
      { termBangla: 'শেষ পদ', termEnglish: 'Last Term', definition: 'সসীম ধারার সর্বশেষ পদ।' },
      { termBangla: 'পদ সংখ্যা', termEnglish: 'Number of Terms', definition: 'ধারায় মোট কতটি পদ আছে।' },
    ],
    workedExample: {
      problem: r`$5 + 8 + 11 + \cdots$ ধারাটির প্রথম 20টি পদের সমষ্টি নির্ণয় করো।`,
      stepByStepSolution: r`১. $a = 5$, $d = 3$, $n = 20$।
২. $S_{20} = \frac{20}{2}\{2 \times 5 + 19 \times 3\}$।
৩. $= 10 \times 67 = 670$।`,
    },
    memoryAid: 'সমষ্টি = (প্রথম + শেষ) এর অর্ধেক × কতটি।',
    interactiveWidgetUrl: lab('apsum'),
  },
  {
    title: '১৩.৩ বর্গ ও ঘনের সমষ্টি (Sum of Squares and Cubes)',
    titleBangla: 'স্বাভাবিক সংখ্যার বর্গ ও ঘন যোগ করার সূত্র',
    learningGoal: 'প্রথম n টি স্বাভাবিক সংখ্যার বর্গ ও ঘনের সমষ্টির সূত্র প্রয়োগ করতে পারবে।',
    explanation: r`### ১. তিনটি দরকারি সূত্র
| ধারা | সমষ্টি | $n = 4$ হলে |
| :--- | :--- | :--- |
| $1 + 2 + \cdots + n$ | $\frac{n(n+1)}{2}$ | 10 |
| $1^{2} + 2^{2} + \cdots + n^{2}$ | $\frac{n(n+1)(2n+1)}{6}$ | 30 |
| $1^{3} + 2^{3} + \cdots + n^{3}$ | $\left\{\frac{n(n+1)}{2}\right\}^{2}$ | 100 |

লক্ষ করো, ঘনের সমষ্টি যোগফলের বর্গের সমান।

### ২. সূত্রটি কোথা থেকে আসে
বর্গের সূত্রের জন্য $r^{3} - (r-1)^{3} = 3r^{2} - 3r + 1$ অভেদে $r = 1, 2, \ldots, n$ বসিয়ে যোগ করা হয়। বাঁ পাশে মাঝের পদ কেটে গিয়ে থাকে $n^{3}$।

### ৩. মাঝখান থেকে শুরু হলে
$m^{2} + \cdots + n^{2}$ = (1 থেকে $n$) $-$ (1 থেকে $m-1$)।

### ৪. পরীক্ষায় যেসব ভুল হয়
- মাঝখান থেকে শুরু হলে $m$ পর্যন্ত বাদ দেওয়া; বাদ যাবে $m-1$ পর্যন্ত।
- $(1 + 2 + \cdots + n)^{2}$ কে বর্গের সমষ্টি ভাবা।
- জোড় সংখ্যার বর্গে $4$ সাধারণ না নিয়ে $2$ নেওয়া।`,
    importantTerms: [
      { termBangla: 'স্বাভাবিক সংখ্যা', termEnglish: 'Natural Number', definition: '1, 2, 3, ... এই গণনার সংখ্যা।' },
      { termBangla: 'বর্গের সমষ্টি', termEnglish: 'Sum of Squares', definition: 'ধারাবাহিক সংখ্যাগুলোর বর্গের যোগফল।' },
      { termBangla: 'ঘনের সমষ্টি', termEnglish: 'Sum of Cubes', definition: 'ধারাবাহিক সংখ্যাগুলোর ঘনের যোগফল।' },
    ],
    workedExample: {
      problem: r`$11^{2} + 12^{2} + \cdots + 20^{2}$ এর মান নির্ণয় করো।`,
      stepByStepSolution: r`১. 1 থেকে 20 পর্যন্ত বর্গের সমষ্টি $= \frac{20 \times 21 \times 41}{6} = 2870$।
২. 1 থেকে 10 পর্যন্ত $= \frac{10 \times 11 \times 21}{6} = 385$।
৩. নির্ণেয় মান $= 2870 - 385 = 2485$।`,
    },
    memoryAid: 'ঘনের যোগ = যোগের বর্গ।',
    interactiveWidgetUrl: lab('powers'),
  },
  {
    title: '১৩.৪ গুণোত্তর ধারার পদ (Terms of a Geometric Series)',
    titleBangla: 'সমান অনুপাতের ধারা ও তার যেকোনো পদ',
    learningGoal: 'গুণোত্তর ধারা চিনতে এবং সাধারণ পদ ব্যবহার করে যেকোনো পদ বের করতে পারবে।',
    explanation: r`### ১. গুণোত্তর ধারা
যেকোনো পদকে আগের পদ দিয়ে ভাগ করলে সব সময় একই মান পাওয়া গেলে ধারাটি গুণোত্তর। সেই মানটি **সাধারণ অনুপাত** $r$।

$$n \text{ তম পদ} = ar^{n-1}$$

### ২. অনুপাত দেখে ধারার চেহারা ($a > 0$ হলে)
| $r$ | পদগুলো | উদাহরণ |
| :--- | :--- | :--- |
| $r > 1$ | বাড়তে থাকে | $2 + 6 + 18 + \cdots$ |
| $0 < r < 1$ | ছোট হতে থাকে | $8 + 4 + 2 + \cdots$ |
| $r < 0$ | চিহ্ন পালা করে বদলায় | $3 - 6 + 12 - \cdots$ |

### ৩. দুটি পদ জানা থাকলে
$ar^{m-1}$ ও $ar^{n-1}$ ভাগ করলে $a$ কেটে যায়, থাকে $r^{n-m}$।

### ৪. পরীক্ষায় যেসব ভুল হয়
- অনুপাত উল্টো নেওয়া (আগের পদ ÷ পরের পদ)।
- ঘাত $n$ লেখা, অথচ হবে $n-1$।
- $(-2)^{4}$ আর $-2^{4}$ এক ভাবা।`,
    importantTerms: [
      { termBangla: 'গুণোত্তর ধারা', termEnglish: 'Geometric Series', definition: 'যে ধারায় পাশাপাশি পদের অনুপাত সমান।' },
      { termBangla: 'সাধারণ অনুপাত', termEnglish: 'Common Ratio', definition: 'পরের পদকে আগের পদ দিয়ে ভাগ করে পাওয়া স্থির মান।' },
      { termBangla: 'সাধারণ পদ', termEnglish: 'General Term', definition: 'n এর যে রাশিতে মান বসালে যেকোনো পদ পাওয়া যায়।' },
    ],
    workedExample: {
      problem: r`$4 + 12 + 36 + \cdots$ ধারাটির ষষ্ঠ পদ নির্ণয় করো।`,
      stepByStepSolution: r`১. $a = 4$, $r = \frac{12}{4} = 3$।
২. ষষ্ঠ পদ $= ar^{6-1} = 4 \times 3^{5}$।
৩. $= 4 \times 243 = 972$।`,
    },
    memoryAid: 'সমান্তরে যোগ করে লাফ, গুণোত্তরে গুণ করে লাফ।',
    interactiveWidgetUrl: lab('gpterm'),
  },
  {
    title: '১৩.৫ গুণোত্তর ধারার সমষ্টি (Sum of a Geometric Series)',
    titleBangla: 'গুণোত্তর ধারার প্রথম n টি পদ যোগ করা',
    learningGoal: 'গুণোত্তর ধারার সমষ্টির সূত্র প্রতিপাদন করতে এবং সমস্যা সমাধানে প্রয়োগ করতে পারবে।',
    explanation: r`### ১. সূত্র কোথা থেকে
$S_n = a + ar + \cdots + ar^{n-1}$ কে $r$ দিয়ে গুণ করে $rS_n$ লেখো। দুটি বিয়োগ করলে মাঝের পদগুলো কেটে যায়, থাকে $S_n(1 - r) = a(1 - r^{n})$।

### ২. কোন সূত্র কখন
| শর্ত | সমষ্টি |
| :--- | :--- |
| $r > 1$ | $\frac{a(r^{n}-1)}{r-1}$ |
| $r < 1$ | $\frac{a(1-r^{n})}{1-r}$ |
| $r = 1$ | $an$ |

প্রথম দুটি আসলে একই রাশি; ঋণাত্মক চিহ্ন কম রাখতে আলাদা করে লেখা হয়।

### ৩. পরীক্ষায় যেসব ভুল হয়
- $r^{n}$ এর জায়গায় $r^{n-1}$ বসানো।
- ঋণাত্মক $r$ কে বন্ধনী ছাড়া ঘাত করা।
- শেষ পদ দেওয়া থাকলে সেটিকেই পদ সংখ্যা ভাবা; আগে $ar^{n-1}$ = শেষ পদ থেকে $n$ বের করো।`,
    importantTerms: [
      { termBangla: 'সসীম ধারা', termEnglish: 'Finite Series', definition: 'যে ধারার পদ সংখ্যা নির্দিষ্ট।' },
      { termBangla: 'অনন্ত ধারা', termEnglish: 'Infinite Series', definition: 'যে ধারার পদ সংখ্যা শেষ হয় না।' },
      { termBangla: 'চক্রবৃদ্ধি', termEnglish: 'Compound Growth', definition: 'প্রতি ধাপে একই অনুপাতে বাড়া।' },
    ],
    workedExample: {
      problem: r`$5 + 10 + 20 + \cdots$ ধারাটির প্রথম 8টি পদের সমষ্টি নির্ণয় করো।`,
      stepByStepSolution: r`১. $a = 5$, $r = 2 > 1$, $n = 8$।
২. $S_8 = \frac{5(2^{8}-1)}{2-1}$।
৩. $= 5 \times 255 = 1275$।`,
    },
    memoryAid: 'r দিয়ে গুণ করো, বিয়োগ করো, মাঝেরটা উধাও।',
    interactiveWidgetUrl: lab('gpsum'),
  },
];

export async function seedMathChapter13(prisma: PrismaClient) {
  await seedMathChapter(prisma, 13, 'ত্রয়োদশ অধ্যায়: সসীম ধারা (Finite Series)', lessons, mathChapter13AllQuestions);
}
