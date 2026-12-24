import type { PrismaClient } from '@prisma/client';
import { seedMathChapter, type MathLesson } from './math-chapter-builder';
import { mathChapter11QuestionsBatch1 } from './seed-math-chapter-11-questions';
import { mathChapter11QuestionsBatch2 } from './seed-math-chapter-11-questions-batch2';
import { mathChapter11CqAnswers } from './seed-math-chapter-11-cq-answers';
import { prepareMathQuestions } from './math-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter11AllQuestions = prepareMathQuestions(
  [...mathChapter11QuestionsBatch1, ...mathChapter11QuestionsBatch2],
  mathChapter11CqAnswers,
);

const lab = (tab: string) => `/uploads/interactive/ratio-proportion-lab.html#tab=${tab}`;

export const lessons: MathLesson[] = [
  {
    title: '১১.১ অনুপাত, সমানুপাত ও ক্রমিক সমানুপাতী (Ratio and Proportion)',
    titleBangla: 'দুই রাশির তুলনা থেকে ক্রমিক সমানুপাত',
    learningGoal: 'অনুপাত ও সমানুপাত ব্যাখ্যা করতে এবং চতুর্থ, তৃতীয় ও মধ্যসমানুপাতী নির্ণয় করতে পারবে।',
    explanation: r`### ১. অনুপাত
একই জাতের দুটি রাশিকে **একই এককে** নিয়ে একটি অন্যটির কত গুণ বা কত অংশ, তা-ই অনুপাত: $p : q = \frac{p}{q}$ ($q \ne 0$)। $p$ হলো **পূর্ব রাশি**, $q$ হলো **উত্তর রাশি**। অনুপাতের কোনো একক নেই।

### ২. সমানুপাত
দুটি অনুপাত সমান হলে সমানুপাত হয়: $a : b = c : d$, অর্থাৎ $ad = bc$। এখানে $d$ হলো $a$, $b$, $c$ এর **চতুর্থ সমানুপাতী**। প্রতিটি অনুপাতের রাশি দুটি এক জাতের হলেই চলে; চারটি রাশির এক জাতের হওয়া লাগে না।

### ৩. ক্রমিক সমানুপাতী
$a : b = b : c$ হলে $a$, $b$, $c$ ক্রমিক সমানুপাতী। এক্ষেত্রে তিনটি রাশিই এক জাতের হবে।

| নাম | সম্পর্ক | সূত্র |
| :--- | :--- | :--- |
| মধ্যসমানুপাতী $b$ (ধনাত্মক) | $b^{2} = ac$ | $b = \sqrt{ac}$ |
| তৃতীয় সমানুপাতী $c$ | $a : b = b : c$ | $c = \frac{b^{2}}{a}$ |
| চতুর্থ সমানুপাতী $d$ | $a : b = c : d$ | $d = \frac{bc}{a}$ |

### ৪. পরীক্ষায় যেসব ভুল হয়
- একক না মিলিয়ে অনুপাত লেখা, যেমন মিটার আর সেন্টিমিটার সরাসরি ভাগ করা।
- অনুপাতের ক্রম উল্টে ফেলা: $2 : 3$ আর $3 : 2$ এক নয়।
- দুই পদে একই সংখ্যা **যোগ** করলে অনুপাত বদলে যায়; গুণ বা ভাগ করলে বদলায় না।`,
    importantTerms: [
      { termBangla: 'অনুপাত', termEnglish: 'Ratio', definition: 'একই এককের দুই সমজাতীয় রাশির ভাগফল।' },
      { termBangla: 'সমানুপাত', termEnglish: 'Proportion', definition: 'দুটি অনুপাতের সমতা।' },
      { termBangla: 'মধ্যসমানুপাতী', termEnglish: 'Mean Proportional', definition: 'ক্রমিক সমানুপাতের মাঝের রাশি।' },
    ],
    workedExample: {
      problem: r`(ক) 1.5 মিটার ও 90 সেন্টিমিটারের অনুপাত কত? (খ) 5 ও 45 এর ধনাত্মক মধ্যসমানুপাতী কত?`,
      stepByStepSolution: r`১. একক মিলাই: 1.5 মিটার = 150 সেন্টিমিটার।
২. অনুপাত $150 : 90 = 5 : 3$।
৩. মধ্যসমানুপাতী $b$ হলে $b^{2} = 5 \times 45 = 225$।
৪. $b$ ধনাত্মক, তাই $b = 15$।`,
    },
    memoryAid: 'মাঝের রাশির বর্গ = দুই পাশের গুণফল ($b^{2} = ac$)।',
    interactiveWidgetUrl: lab('ratio'),
  },
  {
    title: '১১.২ অনুপাতের রূপান্তর (Transformation of Ratios)',
    titleBangla: 'ব্যস্তকরণ, একান্তরকরণ, যোজন ও বিয়োজন',
    learningGoal: 'সমানুপাতের রূপান্তর বিধিগুলো প্রমাণ করতে ও প্রয়োগ করতে পারবে।',
    explanation: r`### ১. ছয়টি বিধি
এখানে রাশিগুলো ধনাত্মক এবং $a : b = c : d$।

| বিধি | ফল |
| :--- | :--- |
| ব্যস্তকরণ | $b : a = d : c$ |
| একান্তরকরণ | $a : c = b : d$ |
| যোজন | $\frac{a+b}{b} = \frac{c+d}{d}$ |
| বিয়োজন | $\frac{a-b}{b} = \frac{c-d}{d}$ |
| যোজন-বিয়োজন | $\frac{a+b}{a-b} = \frac{c+d}{c-d}$, $a \ne b$ |

ষষ্ঠ বিধি: $\frac{a}{b} = \frac{c}{d} = \frac{e}{f}$ হলে প্রতিটি অনুপাত $= \frac{a+c+e}{b+d+f}$।

### ২. প্রমাণের মূল কৌশল
যোজনে দুই পক্ষে 1 যোগ, বিয়োজনে দুই পক্ষ থেকে 1 বিয়োগ। যোজনের ফলকে বিয়োজনের ফল দিয়ে ভাগ করলে যোজন-বিয়োজন পাওয়া যায়।

### ৩. পরীক্ষায় যেসব ভুল হয়
- $a = b$ হলে যোজন-বিয়োজনে হর শূন্য হয়, তাই শর্তটি লিখতে হবে।
- এক পক্ষে যোজন-বিয়োজন করে অন্য পক্ষে না করা।
- একান্তরকরণে চারটি রাশি এক জাতের না হলে নতুন অনুপাতের অর্থ থাকে না।`,
    importantTerms: [
      { termBangla: 'ব্যস্তকরণ', termEnglish: 'Invertendo', definition: 'দুই অনুপাতকেই উল্টে লেখা।' },
      { termBangla: 'একান্তরকরণ', termEnglish: 'Alternendo', definition: 'মাঝের দুই রাশির স্থান বদল।' },
      { termBangla: 'যোজন-বিয়োজন', termEnglish: 'Componendo-Dividendo', definition: 'যোগফল ও বিয়োগফলের অনুপাত নেওয়া।' },
    ],
    workedExample: {
      problem: r`$x : y = 5 : 2$ হলে $(3x + 2y) : (3x - 2y)$ নির্ণয় করো।`,
      stepByStepSolution: r`১. $\frac{x}{y} = \frac{5}{2}$, তাই $\frac{3x}{2y} = \frac{15}{4}$।
২. যোজন-বিয়োজন করি: $\frac{3x+2y}{3x-2y} = \frac{15+4}{15-4}$।
৩. উত্তর $19 : 11$।`,
    },
    memoryAid: 'যোজন = 1 যোগ, বিয়োজন = 1 বিয়োগ, দুটি ভাগ দিলে যোজন-বিয়োজন।',
    interactiveWidgetUrl: lab('rules'),
  },
  {
    title: '১১.৩ সমানুপাত দিয়ে প্রমাণ ও সমীকরণ সমাধান (Proofs and Equations)',
    titleBangla: 'k ধরা ও যোজন-বিয়োজনের প্রয়োগ',
    learningGoal: 'সমানুপাতের ধর্ম ব্যবহার করে অভেদ প্রমাণ ও সমীকরণ সমাধান করতে পারবে।',
    explanation: r`### ১. $k$ ধরার পদ্ধতি
$\frac{a}{b} = \frac{c}{d} = k$ ধরলে $a = bk$, $c = dk$। এবার দুই পক্ষে বসিয়ে সরল করে দেখাও যে একই ফল আসে। ক্রমিক সমানুপাতে $\frac{a}{b} = \frac{b}{c} = k$ হলে $b = ck$, $a = ck^{2}$।

### ২. কোন সমস্যায় কী করবে
| প্রশ্নের চেহারা | কৌশল |
| :--- | :--- |
| অনেকগুলো অনুপাত সমান | প্রতিটি $= k$ ধরো |
| যোগ ও বিয়োগ লব-হরে | যোজন-বিয়োজন |
| বর্গমূল আছে | আগে মূল আলাদা, পরে বর্গ |
| ক্রমিক সমানুপাতী | $b^{2} = ac$ বসাও |

### ৩. সমীকরণ সমাধানের পরে
বর্গ করলে বাড়তি মূল আসতে পারে। তাই পাওয়া মান মূল সমীকরণে বসিয়ে দেখো: হর শূন্য হয় কি না, বর্গমূলের ভেতর ঋণাত্মক হয় কি না।

### ৪. পরীক্ষায় যেসব ভুল হয়
- উভয় পক্ষকে $x$ দিয়ে ভাগ করে $x = 0$ সমাধানটি হারিয়ে ফেলা।
- যে রাশি দিয়ে ভাগ করছ তা শূন্য হতে পারে কি না না দেখা।
- $\sqrt{\frac{p}{q}}$ সরাতে শুধু এক পক্ষ বর্গ করা।`,
    importantTerms: [
      { termBangla: 'সমানুপাতিক ধ্রুবক', termEnglish: 'Constant of Proportionality', definition: 'সমান অনুপাতগুলোর সাধারণ মান k।' },
      { termBangla: 'অভেদ', termEnglish: 'Identity', definition: 'যে সমতা চলকের সব অনুমোদিত মানে সত্য।' },
      { termBangla: 'বাড়তি মূল', termEnglish: 'Extraneous Root', definition: 'হিসাবে আসে কিন্তু মূল সমীকরণ মেটায় না এমন মান।' },
    ],
    workedExample: {
      problem: r`সমাধান করো: $\frac{\sqrt{x+4} + \sqrt{x-4}}{\sqrt{x+4} - \sqrt{x-4}} = 2$, যেখানে $x \ge 4$।`,
      stepByStepSolution: r`১. যোজন-বিয়োজন: $\frac{2\sqrt{x+4}}{2\sqrt{x-4}} = \frac{2+1}{2-1} = 3$।
২. বর্গ করি: $\frac{x+4}{x-4} = 9$।
৩. $x + 4 = 9x - 36$, তাই $x = 5$।
৪. যাচাই: $\frac{3+1}{3-1} = 2$, ঠিক আছে।`,
    },
    memoryAid: 'অনেক ভগ্নাংশ দেখলে k, যোগ-বিয়োগের জোড়া দেখলে যোজন-বিয়োজন।',
    interactiveWidgetUrl: lab('solve'),
  },
  {
    title: '১১.৪ ধারাবাহিক অনুপাত (Continued Ratio)',
    titleBangla: 'দুই বা বেশি অনুপাতকে এক সারিতে আনা',
    learningGoal: 'দুটি অনুপাত থেকে ধারাবাহিক অনুপাত গঠন করে বাস্তব সমস্যা সমাধান করতে পারবে।',
    explanation: r`### ১. ধারণা
$A : B$ ও $B : C$ কে একসাথে $A : B : C$ লেখা যায়। শর্ত: প্রথম অনুপাতের **উত্তর রাশি** আর দ্বিতীয়টির **পূর্ব রাশি** সমান হতে হবে। সমান না হলে তাদের ল.সা.গু. বানাও।

### ২. উদাহরণ
$A : B = 3 : 4$ এবং $B : C = 6 : 11$। 4 ও 6 এর ল.সা.গু. 12।
| অনুপাত | গুণক | নতুন রূপ |
| :--- | :--- | :--- |
| $3 : 4$ | 3 | $9 : 12$ |
| $6 : 11$ | 2 | $12 : 22$ |

সুতরাং $A : B : C = 9 : 12 : 22$।

### ৩. শতকরা পরিবর্তন
বর্গের বাহু 10% বাড়লে ক্ষেত্রফল $1.1 \times 1.1 = 1.21$ গুণ, অর্থাৎ 21% বাড়ে।

### ৪. পরীক্ষায় যেসব ভুল হয়
- মাঝের রাশি সমান না করেই $3 : 4 : 11$ লিখে ফেলা।
- একটি অনুপাতের শুধু এক পদকে গুণ করা।
- দৈর্ঘ্য ও প্রস্থের শতকরা পরিবর্তন সরাসরি যোগ করা।`,
    importantTerms: [
      { termBangla: 'ধারাবাহিক অনুপাত', termEnglish: 'Continued Ratio', definition: 'তিন বা বেশি রাশির অনুপাত একসাথে।' },
      { termBangla: 'ল.সা.গু.', termEnglish: 'LCM', definition: 'লঘিষ্ঠ সাধারণ গুণিতক।' },
      { termBangla: 'শতকরা বৃদ্ধি', termEnglish: 'Percentage Increase', definition: 'বৃদ্ধিকে আদি মানের শতাংশে প্রকাশ।' },
    ],
    workedExample: {
      problem: r`$A : B = 5 : 6$ এবং $B : C = 8 : 9$ হলে $A : B : C$ কত?`,
      stepByStepSolution: r`১. 6 ও 8 এর ল.সা.গু. 24।
২. $5 : 6 = 20 : 24$।
৩. $8 : 9 = 24 : 27$।
৪. $A : B : C = 20 : 24 : 27$।`,
    },
    memoryAid: 'মাঝের বন্ধু B কে আগে দুই জায়গায় সমান করো।',
    interactiveWidgetUrl: lab('chain'),
  },
  {
    title: '১১.৫ সমানুপাতিক ভাগ (Proportional Division)',
    titleBangla: 'কোনো রাশিকে নির্দিষ্ট অনুপাতে ভাগ করা',
    learningGoal: 'টাকা, পরিমাপ ইত্যাদি নির্দিষ্ট অনুপাতে ভাগ করতে এবং বাস্তব সমস্যা সমাধান করতে পারবে।',
    explanation: r`### ১. নিয়ম
$S$ কে $a : b : c$ অনুপাতে ভাগ করলে মোট ভাগ $a + b + c$।
| অংশ | পরিমাণ |
| :--- | :--- |
| প্রথম | $\frac{Sa}{a+b+c}$ |
| দ্বিতীয় | $\frac{Sb}{a+b+c}$ |
| তৃতীয় | $\frac{Sc}{a+b+c}$ |

চারটি বা তার বেশি অংশেও একই নিয়ম।

### ২. ভগ্নাংশের অনুপাত
$\frac{1}{2} : \frac{2}{3}$ এর মতো থাকলে হরগুলোর ল.সা.গু. দিয়ে গুণ করে পূর্ণসংখ্যা বানাও: $3 : 4$।

### ৩. জমির দৈর্ঘ্য-প্রস্থ
দুই আয়তের দৈর্ঘ্যের অনুপাত $p : q$ ও প্রস্থের অনুপাত $m : n$ হলে ক্ষেত্রফলের অনুপাত $pm : qn$।

### ৪. পরীক্ষায় যেসব ভুল হয়
- মোট ভাগ না নিয়ে সরাসরি $S$ কে $a$ দিয়ে ভাগ করা।
- দলে কয়েকজন থাকলে জনপ্রতি হারকে লোকসংখ্যা দিয়ে গুণ করতে ভুলে যাওয়া।
- অংশগুলো যোগ করে $S$ পাওয়া যায় কি না যাচাই না করা।`,
    importantTerms: [
      { termBangla: 'সমানুপাতিক ভাগ', termEnglish: 'Proportional Division', definition: 'নির্দিষ্ট অনুপাতে কোনো রাশি ভাগ করা।' },
      { termBangla: 'আনুপাতিক অংশ', termEnglish: 'Proportional Share', definition: 'মোট রাশির যে ভাগ একজন পায়।' },
      { termBangla: 'হেক্টর', termEnglish: 'Hectare', definition: '10000 বর্গমিটার ক্ষেত্রফল।' },
    ],
    workedExample: {
      problem: r`3900 টাকা তিনজনের মধ্যে $3 : 4 : 6$ অনুপাতে ভাগ করো।`,
      stepByStepSolution: r`১. মোট ভাগ $3 + 4 + 6 = 13$।
২. এক ভাগ $= 3900 \div 13 = 300$ টাকা।
৩. অংশ: 900, 1200 ও 1800 টাকা।
৪. যাচাই: $900 + 1200 + 1800 = 3900$।`,
    },
    memoryAid: 'আগে ভাগ গোনো, তারপর এক ভাগের দাম, শেষে গুণ।',
    interactiveWidgetUrl: lab('share'),
  },
];

export async function seedMathChapter11(prisma: PrismaClient) {
  await seedMathChapter(
    prisma,
    11,
    'একাদশ অধ্যায়: বীজগাণিতিক অনুপাত ও সমানুপাত (Algebraic Ratio and Proportion)',
    lessons,
    mathChapter11AllQuestions,
  );
}
