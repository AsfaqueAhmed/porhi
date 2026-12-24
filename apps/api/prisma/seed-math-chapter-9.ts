import type { PrismaClient } from '@prisma/client';
import { seedMathChapter, type MathLesson } from './math-chapter-builder';
import { prepareMathQuestions } from './math-question-utils';
import { mathChapter9QuestionsBatch1 } from './seed-math-chapter-9-questions';
import { mathChapter9QuestionsBatch2 } from './seed-math-chapter-9-questions-batch2';
import { mathChapter9CqAnswers } from './seed-math-chapter-9-cq-answers';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter9AllQuestions = prepareMathQuestions(
  [...mathChapter9QuestionsBatch1, ...mathChapter9QuestionsBatch2],
  mathChapter9CqAnswers,
);

const lab = (tab: string) => `/uploads/interactive/trigonometric-ratio-lab.html#tab=${tab}`;

const lessons: MathLesson[] = [
  {
    title: '৯.১ সূক্ষ্মকোণের ত্রিকোণমিতিক অনুপাত (Trigonometric Ratios)',
    titleBangla: 'বাহুর নাম, ছয়টি অনুপাত ও তাদের ধ্রুবতা',
    learningGoal: 'সমকোণী ত্রিভুজের বাহু চিনে ছয়টি ত্রিকোণমিতিক অনুপাত লিখতে ও নির্ণয় করতে পারবে।',
    explanation: r`### ১. বাহুর নাম
সমকোণের সামনের বাহু **অতিভুজ**, এটিই বৃহত্তম। বাকি দুই বাহুর নাম ঠিক হয় কোন সূক্ষ্মকোণ নিয়ে ভাবছ তার ওপর।
- **বিপরীত বাহু:** কোণটির সামনের বাহু
- **সন্নিহিত বাহু:** কোণটি তৈরি করা বাহু (অতিভুজ ছাড়া)

### ২. অনুপাত ধ্রুব কেন
$\theta$ কোণের এক বাহুর যেকোনো বিন্দু থেকে অন্য বাহুতে লম্ব টানলে যত ত্রিভুজ পাওয়া যায়, সবগুলো সদৃশ। তাই বাহুর অনুপাত বিন্দুর অবস্থানে বদলায় না, শুধু $\theta$ এর ওপর নির্ভর করে।

### ৩. ছয়টি অনুপাত
| অনুপাত | মান | উল্টো অনুপাত |
| :--- | :--- | :--- |
| $\sin\theta$ | বিপরীত ÷ অতিভুজ | $\cosec\theta$ |
| $\cos\theta$ | সন্নিহিত ÷ অতিভুজ | $\sec\theta$ |
| $\tan\theta$ | বিপরীত ÷ সন্নিহিত | $\cot\theta$ |

### ৪. পরীক্ষায় যেসব ভুল হয়
- **“$\sin\theta$ মানে sin গুণ $\theta$।”** ভুল। এটি $\theta$ কোণের একটি অনুপাতের নাম।
- কোণ বদলালেও বিপরীত ও সন্নিহিত বাহু আগেরটাই রাখা।
- পিথাগোরাস না করে দুই বাহু যোগ করে অতিভুজ ধরা।`,
    importantTerms: [
      { termBangla: 'অতিভুজ', termEnglish: 'Hypotenuse', definition: 'সমকোণের বিপরীত বাহু।' },
      { termBangla: 'বিপরীত বাহু', termEnglish: 'Opposite Side', definition: 'বিবেচ্য সূক্ষ্মকোণের সামনের বাহু।' },
      { termBangla: 'সন্নিহিত বাহু', termEnglish: 'Adjacent Side', definition: 'বিবেচ্য কোণ তৈরিকারী বাহু, অতিভুজ বাদে।' },
    ],
    workedExample: {
      problem: r`$\theta$ সূক্ষ্মকোণ এবং $\sin\theta = \frac{20}{29}$ হলে $\cos\theta$ ও $\tan\theta$ নির্ণয় করো।`,
      stepByStepSolution: r`১. বিপরীত বাহু $20k$, অতিভুজ $29k$ ধরি, $k > 0$।
২. সন্নিহিত বাহু $= \sqrt{(29k)^2 - (20k)^2} = 21k$।
৩. $\cos\theta = \frac{21}{29}$
৪. $\tan\theta = \frac{20}{21}$`,
    },
    memoryAid: 'sin এ বিপরীত, cos এ সন্নিহিত, দুটিরই হরে অতিভুজ; tan এ অতিভুজ নেই।',
    interactiveWidgetUrl: lab('ratio'),
  },
  {
    title: '৯.২ অনুপাতের সম্পর্ক ও অভেদাবলি (Trigonometric Identities)',
    titleBangla: 'তিনটি মূল অভেদ ও প্রমাণ',
    learningGoal: 'অনুপাতগুলোর সম্পর্ক ও তিনটি অভেদ প্রমাণ করে গাণিতিক সমস্যায় প্রয়োগ করতে পারবে।',
    explanation: r`### ১. সম্পর্ক
$\tan\theta = \frac{\sin\theta}{\cos\theta}$ এবং $\cot\theta = \frac{\cos\theta}{\sin\theta}$।

### ২. তিনটি অভেদ
$\theta$ সূক্ষ্মকোণ। প্রতিটি অভেদ আসে পিথাগোরাসের উপপাদ্য থেকে।
| অভেদ | অন্য রূপ |
| :--- | :--- |
| $\sin^2\theta + \cos^2\theta = 1$ | $1 - \sin^2\theta = \cos^2\theta$ |
| $\sec^2\theta - \tan^2\theta = 1$ | $\tan^2\theta = \sec^2\theta - 1$ |
| $\cosec^2\theta - \cot^2\theta = 1$ | $\cot^2\theta = \cosec^2\theta - 1$ |

প্রথমটির প্রমাণ: অতিভুজ $h$, বিপরীত $p$, সন্নিহিত $b$ হলে $p^2 + b^2 = h^2$। দুই পক্ষকে $h^2$ দিয়ে ভাগ করলে $\sin^2\theta + \cos^2\theta = 1$।

$\sin^2\theta$ মানে $(\sin\theta)^2$।

### ৩. প্রমাণ করার কৌশল
- জটিল পক্ষ থেকে শুরু করো।
- দরকার হলে সব কিছু $\sin$ ও $\cos$ এ লেখো।
- $\sec\theta + \tan\theta$ থাকলে মনে রাখো, $\sec\theta - \tan\theta$ এর সাথে এর গুণফল 1।

### ৪. পরীক্ষায় যেসব ভুল হয়
- **“$\sin\theta + \cos\theta = 1$।”** ভুল। অভেদটি বর্গের।
- $\sqrt{1 - \sin^2\theta} = 1 - \sin\theta$ লেখা।
- প্রমাণে দুই পক্ষ সমান ধরে নিয়েই শুরু করা।`,
    importantTerms: [
      { termBangla: 'অভেদ', termEnglish: 'Identity', definition: 'যে সমতা চলকের সব গ্রহণযোগ্য মানে সত্য।' },
      { termBangla: 'বিপরীত অনুপাত', termEnglish: 'Reciprocal Ratio', definition: 'যে দুটি অনুপাতের গুণফল 1।' },
      { termBangla: 'অনুবন্ধী রাশি', termEnglish: 'Conjugate', definition: 'মাঝের চিহ্ন বদলে পাওয়া রাশি, যেমন a + b এর জন্য a - b।' },
    ],
    workedExample: {
      problem: r`প্রমাণ করো যে $\frac{\sin A}{1 + \cos A} + \frac{1 + \cos A}{\sin A} = 2\cosec A$, যেখানে $A$ সূক্ষ্মকোণ।`,
      stepByStepSolution: r`১. বামপক্ষ $= \frac{\sin^2 A + (1 + \cos A)^2}{\sin A(1 + \cos A)}$
২. লব $= \sin^2 A + \cos^2 A + 2\cos A + 1 = 2(1 + \cos A)$
৩. $(1 + \cos A)$ কেটে পাই $\frac{2}{\sin A}$
৪. $= 2\cosec A =$ ডানপক্ষ (প্রমাণিত)`,
    },
    memoryAid: 'এক থাকে তিন জোড়ায়: sin–cos যোগ করো, sec–tan বিয়োগ করো, cosec–cot বিয়োগ করো।',
    interactiveWidgetUrl: lab('identity'),
  },
  {
    title: '৯.৩ ৩০°, ৪৫° ও ৬০° কোণের অনুপাত (Ratios of Special Angles)',
    titleBangla: 'জ্যামিতিকভাবে মান বের করা ও ব্যবহার',
    learningGoal: 'জ্যামিতিক পদ্ধতিতে 30, 45 ও 60 ডিগ্রি কোণের অনুপাত বের করে রাশির মান নির্ণয় করতে পারবে।',
    explanation: r`### ১. $30^\circ$ ও $60^\circ$
বাহু $2a$ এমন সমবাহু ত্রিভুজের শীর্ষ থেকে লম্ব টানলে ত্রিভুজটি দুটি সর্বসম অংশে ভাগ হয়। প্রতিটি অংশের কোণ $30^\circ, 60^\circ, 90^\circ$ এবং বাহু $a$, $\sqrt{3}a$, $2a$।

### ২. $45^\circ$
সমকোণী ত্রিভুজের একটি কোণ $45^\circ$ হলে অন্যটিও $45^\circ$। লম্ব বাহু দুটি $a$, $a$ হলে অতিভুজ $\sqrt{2}a$।

### ৩. মান-সারণি
| অনুপাত | $30^\circ$ | $45^\circ$ | $60^\circ$ |
| :--- | :--- | :--- | :--- |
| $\sin$ | $\frac{1}{2}$ | $\frac{1}{\sqrt{2}}$ | $\frac{\sqrt{3}}{2}$ |
| $\cos$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{\sqrt{2}}$ | $\frac{1}{2}$ |
| $\tan$ | $\frac{1}{\sqrt{3}}$ | $1$ | $\sqrt{3}$ |

$\cosec$, $\sec$, $\cot$ হলো যথাক্রমে এগুলোর উল্টো।

### ৪. পরীক্ষায় যেসব ভুল হয়
- $\sin 30^\circ$ ও $\sin 60^\circ$ এর মান গুলিয়ে ফেলা।
- $\sin 60^\circ = 2\sin 30^\circ$ ভাবা। কোণ দ্বিগুণ হলে অনুপাত দ্বিগুণ হয় না।
- বর্গ বসাতে ভুলে যাওয়া।`,
    importantTerms: [
      { termBangla: 'বিশেষ কোণ', termEnglish: 'Special Angle', definition: 'যে কোণের অনুপাতের প্রকৃত মান জ্যামিতি থেকে পাওয়া যায়।' },
      { termBangla: 'সমবাহু ত্রিভুজ', termEnglish: 'Equilateral Triangle', definition: 'যার তিন বাহু সমান এবং প্রতিটি কোণ 60 ডিগ্রি।' },
      { termBangla: 'সমদ্বিবাহু সমকোণী ত্রিভুজ', termEnglish: 'Isosceles Right Triangle', definition: 'সমকোণী ত্রিভুজ যার লম্ব বাহু দুটি সমান।' },
    ],
    workedExample: {
      problem: r`মান নির্ণয় করো: $3\tan^2 30^\circ + 4\cos^2 30^\circ - \sec^2 45^\circ$`,
      stepByStepSolution: r`১. $\tan^2 30^\circ = \frac{1}{3}$, $\cos^2 30^\circ = \frac{3}{4}$, $\sec^2 45^\circ = 2$
২. $3 \times \frac{1}{3} + 4 \times \frac{3}{4} - 2$
৩. $= 1 + 3 - 2 = 2$`,
    },
    memoryAid: 'sin এর মান 30, 45, 60 তে: 1, 2, 3 এর বর্গমূলকে 2 দিয়ে ভাগ; cos একই মান উল্টো ক্রমে।',
    interactiveWidgetUrl: lab('special'),
  },
  {
    title: '৯.৪ পূরক কোণ এবং ০° ও ৯০° (Complementary Angles)',
    titleBangla: 'পূরক কোণের সূত্র ও প্রান্তীয় কোণের মান',
    learningGoal: 'পূরক কোণের অনুপাত ব্যবহার করতে এবং 0 ও 90 ডিগ্রির সংজ্ঞায়িত ও অসংজ্ঞায়িত মান চিনতে পারবে।',
    explanation: r`### ১. পূরক কোণ
দুটি সূক্ষ্মকোণের যোগফল $90^\circ$ হলে তারা পরস্পরের **পূরক**। সমকোণী ত্রিভুজে এক সূক্ষ্মকোণ $\theta$ হলে অন্যটি $90^\circ - \theta$। এই কোণে যেতেই বিপরীত ও সন্নিহিত বাহু জায়গা বদলায়।

| $90^\circ - \theta$ এর অনুপাত | সমান হয় |
| :--- | :--- |
| $\sin(90^\circ - \theta)$ | $\cos\theta$ |
| $\cos(90^\circ - \theta)$ | $\sin\theta$ |
| $\tan(90^\circ - \theta)$ | $\cot\theta$ |
| $\sec(90^\circ - \theta)$ | $\cosec\theta$ |

### ২. $0^\circ$ ও $90^\circ$
কোণ $0^\circ$ এর দিকে গেলে বিপরীত বাহু শূন্যের দিকে যায়; $90^\circ$ এর দিকে গেলে সন্নিহিত বাহু শূন্যের দিকে যায়। তাই ধরা হয়:
- $\sin 0^\circ = 0$, $\cos 0^\circ = 1$, $\tan 0^\circ = 0$, $\sec 0^\circ = 1$
- $\sin 90^\circ = 1$, $\cos 90^\circ = 0$, $\cot 90^\circ = 0$, $\cosec 90^\circ = 1$

**অসংজ্ঞায়িত:** $\cot 0^\circ$, $\cosec 0^\circ$, $\tan 90^\circ$, $\sec 90^\circ$, কারণ হর শূন্য হয়।

### ৩. পরীক্ষায় যেসব ভুল হয়
- **“$\tan 90^\circ = 0$।”** ভুল। এটি সংজ্ঞায়িত নয়।
- $\sin(90^\circ - \theta) = 1 - \sin\theta$ লেখা।
- পূরক কোণ নিয়েও অনুপাতের নাম না বদলানো।`,
    importantTerms: [
      { termBangla: 'পূরক কোণ', termEnglish: 'Complementary Angle', definition: 'যে দুই কোণের যোগফল 90 ডিগ্রি।' },
      { termBangla: 'অসংজ্ঞায়িত', termEnglish: 'Undefined', definition: 'যে রাশির কোনো মান নেই, যেমন হর শূন্য হলে।' },
      { termBangla: 'সূক্ষ্মকোণ', termEnglish: 'Acute Angle', definition: '0 ডিগ্রির বড় ও 90 ডিগ্রির ছোট কোণ।' },
    ],
    workedExample: {
      problem: r`মান নির্ণয় করো: $\frac{\cos 40^\circ}{\sin 50^\circ} + \tan 10^\circ\tan 80^\circ$`,
      stepByStepSolution: r`১. $\sin 50^\circ = \cos 40^\circ$, তাই প্রথম পদ 1
২. $\tan 80^\circ = \cot 10^\circ$, তাই দ্বিতীয় পদ 1
৩. যোগফল $= 2$`,
    },
    memoryAid: 'পূরক কোণে “co” যোগ হয় বা উঠে যায়: sin ↔ cosine, tan ↔ cotangent, sec ↔ cosecant।',
    interactiveWidgetUrl: lab('complement'),
  },
  {
    title: '৯.৫ কোণ নির্ণয় ও ত্রিকোণমিতিক সমীকরণ (Trigonometric Equations)',
    titleBangla: 'অনুপাতের মান থেকে কোণ বের করা',
    learningGoal: 'বিশেষ কোণের মান ও অভেদ ব্যবহার করে ত্রিকোণমিতিক সমীকরণ সমাধান করতে পারবে।',
    explanation: r`### ১. মান থেকে কোণ
$\sin\theta = \frac{1}{2}$ এবং $\theta$ সূক্ষ্মকোণ হলে $\theta = 30^\circ$। আগে অনুপাতটিকে একা করো, তারপর সারণি মিলাও।

### ২. সমীকরণের ধাপ
| ধাপ | কাজ |
| :--- | :--- |
| ১ | অভেদ দিয়ে এক ধরনের অনুপাতে আনো |
| ২ | উৎপাদকে ভাঙো |
| ৩ | প্রতিটি উৎপাদক শূন্য ধরো |
| ৪ | প্রদত্ত কোণের সীমার বাইরের মান বাদ দাও |

### ৩. দুই কোণ একসাথে
$\sin(A + B)$ ও $\cos(A - B)$ এর মান দেওয়া থাকলে আগে $A + B$ ও $A - B$ বের করো, তারপর যোগ-বিয়োগ করো।

### ৪. পরীক্ষায় যেসব ভুল হয়
- সাধারণ উৎপাদক কেটে দিয়ে একটি সমাধান হারানো।
- “সূক্ষ্মকোণ” বলা থাকলেও $0^\circ$ বা $90^\circ$ রাখা।
- $\sin 2A = 1$ থেকে $\sin A = \frac{1}{2}$ লেখা।`,
    importantTerms: [
      { termBangla: 'ত্রিকোণমিতিক সমীকরণ', termEnglish: 'Trigonometric Equation', definition: 'অজানা কোণের অনুপাতযুক্ত সমীকরণ, যা কিছু নির্দিষ্ট কোণে সত্য।' },
      { termBangla: 'সমাধান', termEnglish: 'Solution', definition: 'কোণের যে মানে সমীকরণটি সত্য হয়।' },
      { termBangla: 'কোণের সীমা', termEnglish: 'Range of Angle', definition: 'প্রশ্নে কোণের যে ব্যবধান অনুমোদিত।' },
    ],
    workedExample: {
      problem: r`সমাধান করো: $2\sin^2\theta - 3\sin\theta + 1 = 0$, যেখানে $\theta$ সূক্ষ্মকোণ।`,
      stepByStepSolution: r`১. $(2\sin\theta - 1)(\sin\theta - 1) = 0$
২. $\sin\theta = \frac{1}{2}$ অথবা $\sin\theta = 1$
৩. $\sin\theta = 1$ হলে $\theta = 90^\circ$, যা সূক্ষ্মকোণ নয়
৪. অতএব $\theta = 30^\circ$`,
    },
    memoryAid: 'এক অনুপাত, উৎপাদক, তারপর সীমা যাচাই।',
    interactiveWidgetUrl: lab('equation'),
  },
];

export async function seedMathChapter9(prisma: PrismaClient) {
  await seedMathChapter(
    prisma,
    9,
    'নবম অধ্যায়: ত্রিকোণমিতিক অনুপাত (Trigonometric Ratios)',
    lessons,
    mathChapter9AllQuestions,
  );
}
