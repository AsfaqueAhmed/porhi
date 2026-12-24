import type { PrismaClient } from '@prisma/client';
import { seedMathChapter, type MathLesson } from './math-chapter-builder';
import { prepareMathQuestions } from './math-question-utils';
import { mathChapter3QuestionsBatch1 } from './seed-math-chapter-3-questions';
import { mathChapter3QuestionsBatch2 } from './seed-math-chapter-3-questions-batch2';
import { mathChapter3CqAnswers } from './seed-math-chapter-3-cq-answers';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter3AllQuestions = prepareMathQuestions(
  [...mathChapter3QuestionsBatch1, ...mathChapter3QuestionsBatch2],
  mathChapter3CqAnswers,
);

const lab = (tab: string) => `/uploads/interactive/algebraic-expression-lab.html#tab=${tab}`;

export const lessons: MathLesson[] = [
  {
    title: '৩.১ বর্গ সংবলিত সূত্রাবলি (Formulae of Squares)',
    titleBangla: 'দুই ও তিন পদের বর্গ এবং অনুসিদ্ধান্ত',
    learningGoal: 'বর্গের সূত্র ও অনুসিদ্ধান্ত প্রয়োগ করে সম্প্রসারণ, সরলীকরণ ও মান নির্ণয় করতে পারবে।',
    explanation: r`### ১. রাশি, চলক ও ধ্রুবক
সংখ্যা, অক্ষর ও প্রক্রিয়া চিহ্নের অর্থবোধক বিন্যাস **বীজগাণিতিক রাশি**, যেমন $2a + 3b - 4c$। যার মান নির্দিষ্ট তা ধ্রুবক, যার মান বদলাতে পারে তা চলক।

### ২. মূল সূত্র
| সূত্র | বিস্তৃতি |
| :--- | :--- |
| $(a + b)^{2}$ | $a^{2} + 2ab + b^{2}$ |
| $(a - b)^{2}$ | $a^{2} - 2ab + b^{2}$ |
| $a^{2} - b^{2}$ | $(a + b)(a - b)$ |
| $(x + a)(x + b)$ | $x^{2} + (a + b)x + ab$ |
| $(a + b + c)^{2}$ | $a^{2} + b^{2} + c^{2} + 2ab + 2bc + 2ca$ |

### ৩. অনুসিদ্ধান্ত
- $a^{2} + b^{2} = (a + b)^{2} - 2ab = (a - b)^{2} + 2ab$
- $(a + b)^{2} = (a - b)^{2} + 4ab$
- $2(a^{2} + b^{2}) = (a + b)^{2} + (a - b)^{2}$
- $ab = \left(\frac{a + b}{2}\right)^{2} - \left(\frac{a - b}{2}\right)^{2}$, তাই যেকোনো গুণফলকে দুটি বর্গের অন্তর রূপে লেখা যায়।

### ৪. পরীক্ষায় যেসব ভুল হয়
- **$(a + b)^{2} = a^{2} + b^{2}$ লেখা।** মধ্যপদ $2ab$ কখনো বাদ দিও না।
- বর্গমূল নেওয়ার সময় ঋণাত্মক মান ভুলে যাওয়া। $(x + y)^{2} = 100$ হলে $x + y = \pm 10$।
- তিন পদের বর্গে ঋণাত্মক পদের গুণফলের চিহ্ন ভুল করা।`,
    importantTerms: [
      { termBangla: 'বীজগাণিতিক সূত্র', termEnglish: 'Algebraic Formula', definition: 'প্রতীক দিয়ে প্রকাশিত সাধারণ নিয়ম বা সিদ্ধান্ত।' },
      { termBangla: 'চলক', termEnglish: 'Variable', definition: 'যে প্রতীকের মান নির্দিষ্ট নয়।' },
      { termBangla: 'ধ্রুবক', termEnglish: 'Constant', definition: 'যার মান নির্দিষ্ট থাকে।' },
    ],
    workedExample: {
      problem: r`$x - \frac{1}{x} = 3$ হলে $x^{4} + \frac{1}{x^{4}}$ এর মান নির্ণয় করো।`,
      stepByStepSolution: r`১. $x^{2} + \frac{1}{x^{2}} = \left(x - \frac{1}{x}\right)^{2} + 2 = 9 + 2 = 11$
২. $x^{4} + \frac{1}{x^{4}} = \left(x^{2} + \frac{1}{x^{2}}\right)^{2} - 2$
৩. $= 121 - 2 = 119$`,
    },
    memoryAid: 'প্রথমের বর্গ, দুই গুণ দুজন, শেষেরটার বর্গ।',
    interactiveWidgetUrl: lab('square'),
  },
  {
    title: '৩.২ ঘন সংবলিত সূত্রাবলি (Formulae of Cubes)',
    titleBangla: 'যোগ ও বিয়োগের ঘন, ঘনের যোগফল ও অন্তর',
    learningGoal: 'ঘনের সূত্র প্রয়োগ করে সম্প্রসারণ করতে এবং শর্ত থেকে ঘনরাশির মান বের করতে পারবে।',
    explanation: r`### ১. ঘনের সূত্র
| সূত্র | বিস্তৃতি |
| :--- | :--- |
| $(a + b)^{3}$ | $a^{3} + 3a^{2}b + 3ab^{2} + b^{3}$ |
| $(a - b)^{3}$ | $a^{3} - 3a^{2}b + 3ab^{2} - b^{3}$ |
| $a^{3} + b^{3}$ | $(a + b)(a^{2} - ab + b^{2})$ |
| $a^{3} - b^{3}$ | $(a - b)(a^{2} + ab + b^{2})$ |

### ২. অনুসিদ্ধান্ত
- $a^{3} + b^{3} = (a + b)^{3} - 3ab(a + b)$
- $a^{3} - b^{3} = (a - b)^{3} + 3ab(a - b)$

### ৩. $x$ ও $\frac{1}{x}$ এর ক্ষেত্রে ($x \neq 0$)
যেহেতু $x \times \frac{1}{x} = 1$, তাই $x^{3} + \frac{1}{x^{3}}$ পেতে যোগফলের ঘন থেকে যোগফলের তিন গুণ **বিয়োগ** করো। অন্তরের ক্ষেত্রে তিন গুণ **যোগ** করো।

### ৪. পরীক্ষায় যেসব ভুল হয়
- $(a + b)^{3}$ কে $a^{3} + b^{3}$ লেখা।
- $(a - b)^{3}$ এ চিহ্নের পালাবদল ভুল করা।
- $(2x)^{3} = 2x^{3}$ লেখা; সঠিক হলো $8x^{3}$।`,
    importantTerms: [
      { termBangla: 'ঘন', termEnglish: 'Cube', definition: 'কোনো রাশিকে তিনবার গুণ করলে যা পাওয়া যায়।' },
      { termBangla: 'অনুসিদ্ধান্ত', termEnglish: 'Corollary', definition: 'মূল সূত্র থেকে সরাসরি পাওয়া ফল।' },
      { termBangla: 'সহগ', termEnglish: 'Coefficient', definition: 'চলকের সাথে গুণ আকারে থাকা সংখ্যা বা রাশি।' },
    ],
    workedExample: {
      problem: r`$x + \frac{1}{x} = 3$ হলে $x^{3} + \frac{1}{x^{3}}$ এর মান নির্ণয় করো।`,
      stepByStepSolution: r`১. $x^{3} + \frac{1}{x^{3}} = \left(x + \frac{1}{x}\right)^{3} - 3 \cdot x \cdot \frac{1}{x}\left(x + \frac{1}{x}\right)$
২. $= 3^{3} - 3 \times 3$
৩. $= 27 - 9 = 18$`,
    },
    memoryAid: 'ঘনের সহগ 1-3-3-1; উৎপাদকে প্রথম চিহ্ন একই, পরের ab এর চিহ্ন উল্টো।',
    interactiveWidgetUrl: lab('cube'),
  },
  {
    title: '৩.৩ উৎপাদকে বিশ্লেষণ (Factorization)',
    titleBangla: 'সাধারণ উৎপাদক, সূত্র ও মধ্যপদ বিভক্তি',
    learningGoal: 'রাশির গঠন চিনে উপযুক্ত কৌশলে উৎপাদকে বিশ্লেষণ করতে পারবে।',
    explanation: r`### ১. উৎপাদক কী
কোনো রাশি দুই বা ততোধিক রাশির গুণফলের সমান হলে তাদের প্রত্যেকটি সেই রাশির **উৎপাদক**।

### ২. কৌশলগুলো
| কৌশল | কখন | উদাহরণ |
| :--- | :--- | :--- |
| সাধারণ উৎপাদক | সব পদে কিছু মিল আছে | $2x^{2} + 4x = 2x(x + 2)$ |
| পূর্ণবর্গ | প্রথম ও শেষ পদ বর্গ | $x^{2} + 6x + 9 = (x + 3)^{2}$ |
| বর্গের অন্তর | দুটি বর্গের বিয়োগ | $x^{2} - 16 = (x + 4)(x - 4)$ |
| মধ্যপদ বিভক্তি | দ্বিঘাত তিন পদ | $x^{2} + 5x + 6 = (x + 2)(x + 3)$ |
| ঘনের সূত্র | দুটি ঘনের যোগ বা অন্তর | $x^{3} - 8 = (x - 2)(x^{2} + 2x + 4)$ |

### ৩. মধ্যপদ বিভক্তি
$x^{2} + px + q$ এর জন্য এমন দুটি সংখ্যা খোঁজো যাদের যোগফল $p$, গুণফল $q$। $ax^{2} + bx + c$ এর জন্য যোগফল $b$ ও গুণফল $ac$।

### ৪. পরীক্ষায় যেসব ভুল হয়
- অর্ধেক বিশ্লেষণ করে থেমে যাওয়া, যেমন $x^{4} - 1$ কে $(x^{2} + 1)(x^{2} - 1)$ এ রেখে দেওয়া।
- সাধারণ উৎপাদক আগে না নেওয়া।
- ভগ্নাংশ সহগে একই রাশির ভিন্ন রূপকে আলাদা উত্তর ভাবা।`,
    importantTerms: [
      { termBangla: 'উৎপাদক', termEnglish: 'Factor', definition: 'যে রাশিগুলোর গুণফল প্রদত্ত রাশি।' },
      { termBangla: 'বহুপদী', termEnglish: 'Polynomial', definition: 'চলকের অঋণাত্মক পূর্ণ ঘাতবিশিষ্ট পদের সমষ্টি।' },
      { termBangla: 'মধ্যপদ বিভক্তিকরণ', termEnglish: 'Splitting the Middle Term', definition: 'মধ্যপদকে দুই ভাগে ভেঙে উৎপাদক বের করা।' },
    ],
    workedExample: {
      problem: r`$12x^{2} - 7x - 10$ কে উৎপাদকে বিশ্লেষণ করো।`,
      stepByStepSolution: r`১. $ac = 12 \times (-10) = -120$, যোগফল চাই $-7$; সংখ্যা দুটি $8$ ও $-15$।
২. $12x^{2} + 8x - 15x - 10$
৩. $= 4x(3x + 2) - 5(3x + 2)$
৪. $= (3x + 2)(4x - 5)$`,
    },
    memoryAid: 'আগে সাধারণ নাও, তারপর সূত্র খোঁজো, শেষে মধ্যপদ ভাঙো।',
    interactiveWidgetUrl: lab('factor'),
  },
  {
    title: '৩.৪ ভাগশেষ উপপাদ্য (Remainder Theorem)',
    titleBangla: 'ভাগশেষ, উৎপাদক উপপাদ্য ও শূন্যায়ন পদ্ধতি',
    learningGoal: 'ভাগ না করে ভাগশেষ বের করতে এবং উৎপাদক উপপাদ্য দিয়ে বহুপদী বিশ্লেষণ করতে পারবে।',
    explanation: r`### ১. ভাগের সম্পর্ক
ভাজ্য = ভাজক × ভাগফল + ভাগশেষ। $f(x)$ ধনাত্মক মাত্রার বহুপদী হলে
$f(x) = (x - a) \cdot h(x) + r$

### ২. ভাগশেষ উপপাদ্য
**দেওয়া আছে:** ধনাত্মক মাত্রার বহুপদী $f(x)$ ও ভাজক $x - a$। **প্রমাণ করতে হবে:** ভাগশেষ $f(a)$। **প্রমাণ:** ভাজকের মাত্রা 1, তাই ভাগশেষ $r$ একটি ধ্রুবক। উপরের অভেদে $x = a$ বসালে $f(a) = 0 \cdot h(a) + r = r$।

### ৩. ফলাফল
| ভাজক | ভাগশেষ | উৎপাদক হওয়ার শর্ত |
| :--- | :--- | :--- |
| $x - a$ | $f(a)$ | $f(a) = 0$ |
| $x + a$ | $f(-a)$ | $f(-a) = 0$ |
| $ax + b$, $a \neq 0$ | $f\left(-\frac{b}{a}\right)$ | $f\left(-\frac{b}{a}\right) = 0$ |

### ৪. শূন্যায়ন পদ্ধতি
ধ্রুবপদের উৎপাদকগুলো বসিয়ে দেখো কোনটিতে $f(x) = 0$ হয়। একটি উৎপাদক পেলে পদ সাজিয়ে সেটি বের করে নাও।

### ৫. পরীক্ষায় যেসব ভুল হয়
- $x + 2$ দ্বারা ভাগে $f(2)$ বসানো; সঠিক হলো $f(-2)$।
- ঋণাত্মক সংখ্যার ঘাতে চিহ্ন ভুল করা।
- বহুপদীতে কোনো ঘাত না থাকলে তার সহগ 0 ধরতে ভুলে যাওয়া।`,
    importantTerms: [
      { termBangla: 'ভাগশেষ উপপাদ্য', termEnglish: 'Remainder Theorem', definition: 'x − a দ্বারা ভাগ করলে ভাগশেষ f(a)।' },
      { termBangla: 'উৎপাদক উপপাদ্য', termEnglish: 'Factor Theorem', definition: 'x − a উৎপাদক হবে যদি ও কেবল যদি f(a) = 0।' },
      { termBangla: 'শূন্যায়ন পদ্ধতি', termEnglish: 'Vanishing Method', definition: 'যে মানে বহুপদী শূন্য হয় তা থেকে উৎপাদক বের করা।' },
    ],
    workedExample: {
      problem: r`$x^{3} - 7x - 6$ কে উৎপাদকে বিশ্লেষণ করো।`,
      stepByStepSolution: r`১. $f(-1) = -1 + 7 - 6 = 0$, তাই $x + 1$ একটি উৎপাদক।
২. $f(x) = x^{2}(x + 1) - x(x + 1) - 6(x + 1)$
৩. $= (x + 1)(x^{2} - x - 6)$
৪. $= (x + 1)(x - 3)(x + 2)$`,
    },
    memoryAid: 'ভাজক যেখানে শূন্য, সেখানেই মান বসাও।',
    interactiveWidgetUrl: lab('remainder'),
  },
  {
    title: '৩.৫ বাস্তব সমস্যায় বীজগাণিতিক সূত্র (Real-life Problems)',
    titleBangla: 'কাজ, নল, নৌকা, শতকরা ও মুনাফা',
    learningGoal: 'ভাষায় দেওয়া সমস্যাকে সমীকরণে রূপ দিয়ে সমাধান ও যাচাই করতে পারবে।',
    explanation: r`### ১. সমাধানের ধাপ
অজানা রাশি চিহ্নিত করো, চলক ধরো, শর্তকে সমীকরণে লেখো, সমাধান করো এবং উত্তর শর্তের সাথে মিলিয়ে দেখো।

### ২. দরকারি সূত্র
| বিষয় | সূত্র |
| :--- | :--- |
| দেয় টাকা | $A = qn$ (মাথাপিছু × লোক) |
| দূরত্ব | $d = vt$ |
| নৌকা | অনুকূলে $u + v$, প্রতিকূলে $u - v$ |
| চৌবাচ্চা | $Q(t) = Q_{0} \pm qt$ |
| শতকরা | $p = br$ |
| লাভ-ক্ষতি | $S = C(1 \pm r)$ |
| সরল মুনাফা | $I = Pnr$, $A = P(1 + nr)$ |
| চক্রবৃদ্ধি সবৃদ্ধিমূল | $C = P(1 + r)^{n}$ |

এখানে $r$ হলো শতকরা হারকে 100 দিয়ে ভাগ করা মান। নৌকার সূত্রে $u$ স্থির পানিতে নৌকার বেগ, $v$ স্রোতের বেগ।

### ৩. পরীক্ষায় যেসব ভুল হয়
- কাজের সমস্যায় দিন যোগ করা; যোগ করতে হয় এক দিনের কাজের অংশ।
- লোকসংখ্যা বা সময়ের ঋণাত্মক মূল গ্রহণ করা।
- সবৃদ্ধিমূল আর মুনাফা গুলিয়ে ফেলা।`,
    importantTerms: [
      { termBangla: 'ক্রয়মূল্য', termEnglish: 'Cost Price', definition: 'যে দামে জিনিস কেনা হয়।' },
      { termBangla: 'সবৃদ্ধিমূল', termEnglish: 'Amount', definition: 'মূলধন ও মুনাফার যোগফল।' },
      { termBangla: 'চক্রবৃদ্ধি মুনাফা', termEnglish: 'Compound Interest', definition: 'প্রতি মেয়াদের সবৃদ্ধিমূলের উপর পরের মেয়াদে হিসাব করা মুনাফা।' },
    ],
    workedExample: {
      problem: 'স্থির পানিতে নৌকার বেগ ঘণ্টায় 10 কি.মি. এবং স্রোতের বেগ ঘণ্টায় 2 কি.মি.। 36 কি.মি. দূরে গিয়ে ফিরে আসতে কত সময় লাগবে?',
      stepByStepSolution: r`১. অনুকূলে বেগ $10 + 2 = 12$, প্রতিকূলে $10 - 2 = 8$ কি.মি./ঘণ্টা।
২. যেতে সময় $\frac{36}{12} = 3$ ঘণ্টা।
৩. ফিরতে সময় $\frac{36}{8} = 4.5$ ঘণ্টা।
৪. মোট সময় $7.5$ ঘণ্টা।`,
    },
    memoryAid: 'ধরো, লেখো, কষো, মিলাও।',
    interactiveWidgetUrl: lab('apply'),
  },
];

export async function seedMathChapter3(prisma: PrismaClient) {
  await seedMathChapter(
    prisma,
    3,
    'তৃতীয় অধ্যায়: বীজগাণিতিক রাশি (Algebraic Expressions)',
    lessons,
    mathChapter3AllQuestions,
  );
}
