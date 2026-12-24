import { PrismaClient, ContentStatus } from '@prisma/client';
import { sscMathSubject } from './seed-math-chapter-1';
import { mathChapter2QuestionsBatch1 } from './seed-math-chapter-2-questions';
import { mathChapter2QuestionsBatch2 } from './seed-math-chapter-2-questions-batch2';
import { mathChapter2CqAnswers } from './seed-math-chapter-2-cq-answers';
import { prepareMathQuestions, upsertMathQuestions } from './math-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter2AllQuestions = prepareMathQuestions(
  [...mathChapter2QuestionsBatch1, ...mathChapter2QuestionsBatch2],
  mathChapter2CqAnswers,
);

const lab = (tab: string) => `/uploads/interactive/set-function-lab.html#tab=${tab}`;

const lessons = [
  {
    title: '২.১ সেট ও সেট প্রকাশের পদ্ধতি (Set and its Description)',
    titleBangla: 'সেট কী, কীভাবে লেখে, কত রকমের',
    learningGoal: 'সেটকে তালিকা ও সেট গঠন পদ্ধতিতে প্রকাশ করতে এবং সসীম, অসীম ও ফাঁকা সেট চিনতে পারবে।',
    explanation: r`### ১. সেট কী
বাস্তব বা চিন্তাজগতের **সুসংজ্ঞায়িত** বস্তুর সংগ্রহই সেট। সেটের নাম দেওয়া হয় বড় হাতের অক্ষরে ($A$, $B$, $X$)। সেটের প্রতিটি বস্তু তার **উপাদান**।
- $a$ সেট $B$ এর উপাদান হলে $a \in B$
- উপাদান না হলে $c \notin B$

### ২. প্রকাশের দুই পদ্ধতি
| পদ্ধতি | কীভাবে লেখে | উদাহরণ |
| :--- | :--- | :--- |
| তালিকা পদ্ধতি | সব উপাদান দ্বিতীয় বন্ধনীতে, কমা দিয়ে | $\{2, 4, 6\}$ |
| সেট গঠন পদ্ধতি | উপাদান চেনার শর্ত | $\{x : x \text{ জোড় সংখ্যা এবং } 0 < x < 8\}$ |

এখানে “:” মানে “যেন”।

### ৩. সেটের ধরন
- **সসীম সেট:** উপাদান গুনে শেষ করা যায়, যেমন $\{3, 6, 9, \ldots, 60\}$।
- **অসীম সেট:** গোনা শেষ হয় না, যেমন $N = \{1, 2, 3, \ldots\}$।
- **ফাঁকা সেট:** কোনো উপাদান নেই, প্রতীক $\varnothing$ বা $\{\}$।

### ৪. পরীক্ষায় যেসব ভুল হয়
- **“$\{0\}$ ফাঁকা সেট।”** ভুল। এতে একটি উপাদান 0 আছে।
- একই উপাদান দুবার লেখা। $\{3, 5, 5\}$ আর $\{3, 5\}$ একই সেট।
- শর্তে $<$ ও $\le$ গুলিয়ে ফেলে প্রান্তের সংখ্যা ভুল নেওয়া।
- স্বাভাবিক সংখ্যার শর্তে 0 বা ঋণাত্মক সংখ্যা ঢোকানো।`,
    importantTerms: [
      { termBangla: 'সেট', termEnglish: 'Set', definition: 'সুসংজ্ঞায়িত বস্তুর সংগ্রহ।' },
      { termBangla: 'উপাদান', termEnglish: 'Element', definition: 'সেটের প্রতিটি সদস্য।' },
      { termBangla: 'ফাঁকা সেট', termEnglish: 'Empty Set', definition: 'যে সেটের কোনো উপাদান নেই।' },
    ],
    workedExample: {
      problem: r`$P = \{x \in N : x \text{ বিজোড় এবং } x^{2} < 50\}$ সেটটি তালিকা পদ্ধতিতে লেখো।`,
      stepByStepSolution: r`১. বিজোড় স্বাভাবিক সংখ্যা: 1, 3, 5, 7, 9, ...
২. বর্গ: 1, 9, 25, 49, 81, ...
৩. 50 এর কম বর্গ হয় 1, 3, 5, 7 এর জন্য; $9^{2} = 81$ বাদ।
৪. $P = \{1, 3, 5, 7\}$, এটি সসীম সেট।`,
    },
    memoryAid: 'তালিকা বলে “কে কে আছে”, গঠন পদ্ধতি বলে “কারা থাকতে পারে”।',
    interactiveWidgetUrl: lab('build'),
  },
  {
    title: '২.২ উপসেট, শক্তি সেট ও সেট প্রক্রিয়া (Subsets and Set Operations)',
    titleBangla: 'উপসেট, সংযোগ, ছেদ, অন্তর, পূরক ও ভেনচিত্র',
    learningGoal: 'উপসেট ও শক্তি সেট গঠন করতে, সেট প্রক্রিয়া করতে এবং ভেনচিত্র দিয়ে সমস্যা সমাধান করতে পারবে।',
    explanation: r`### ১. উপসেট
$B$ এর সব উপাদান $A$ তে থাকলে $B \subseteq A$। $\varnothing$ সব সেটের উপসেট, আর প্রতিটি সেট নিজের উপসেট। $B$ তে $A$ এর চেয়ে কম উপাদান থাকলে সেটি **প্রকৃত উপসেট**, $B \subset A$।

সেটে $n$টি উপাদান থাকলে উপসেট $2^{n}$টি, প্রকৃত উপসেট $2^{n} - 1$টি। সব উপসেট নিয়ে গঠিত সেটই **শক্তি সেট** $P(A)$।

দুটি সেটের উপাদান হুবহু একই হলে তারা **সমান**।

### ২. সেট প্রক্রিয়া
$A = \{1, 2, 3\}$, $B = \{3, 4\}$ এবং $U = \{1, 2, 3, 4, 5\}$ হলে:
| প্রক্রিয়া | অর্থ | ফল |
| :--- | :--- | :--- |
| $A \cup B$ | যেকোনো একটিতে আছে | $\{1, 2, 3, 4\}$ |
| $A \cap B$ | দুটিতেই আছে | $\{3\}$ |
| $A \setminus B$ | $A$ তে আছে, $B$ তে নেই | $\{1, 2\}$ |
| $A'$ বা $A^{c}$ | $U$ তে আছে, $A$ তে নেই | $\{4, 5\}$ |

$U$ হলো **সার্বিক সেট**। $A \cap B = \varnothing$ হলে সেট দুটি **নিশ্ছেদ**।

### ৩. ভেনচিত্রে গণনা
দুটি বৃত্ত আয়তক্ষেত্রকে চারটি অংশে ভাগ করে: শুধু $A$, উভয়, শুধু $B$, কোনোটিই নয়। আগে “উভয়” অংশে সংখ্যা বসাও, তারপর বাকিগুলো।

### ৪. পরীক্ষায় যেসব ভুল হয়
- উভয় দলের সদস্যদের দুবার গোনা।
- $A \setminus B$ আর $B \setminus A$ একই ভাবা।
- প্রকৃত উপসেট গোনার সময় সেটটি নিজেকে ধরা।
- শক্তি সেটে $\varnothing$ লিখতে ভুলে যাওয়া।`,
    importantTerms: [
      { termBangla: 'শক্তি সেট', termEnglish: 'Power Set', definition: 'কোনো সেটের সব উপসেট নিয়ে গঠিত সেট।' },
      { termBangla: 'পূরক সেট', termEnglish: 'Complement of a Set', definition: 'সার্বিক সেটের যে উপাদানগুলো প্রদত্ত সেটে নেই।' },
      { termBangla: 'নিশ্ছেদ সেট', termEnglish: 'Disjoint Sets', definition: 'যে দুটি সেটের কোনো সাধারণ উপাদান নেই।' },
    ],
    workedExample: {
      problem: '60 জন শিক্ষার্থীর মধ্যে 38 জন ফুটবল, 30 জন ক্রিকেট এবং 14 জন দুটিই পছন্দ করে। কতজন কোনোটিই পছন্দ করে না?',
      stepByStepSolution: r`১. উভয় অংশ: 14 জন।
২. শুধু ফুটবল: $38 - 14 = 24$ জন।
৩. শুধু ক্রিকেট: $30 - 14 = 16$ জন।
৪. অন্তত একটি: $24 + 14 + 16 = 54$ জন।
৫. কোনোটিই নয়: $60 - 54 = 6$ জন।`,
    },
    memoryAid: 'সংযোগে সবাই, ছেদে দুই পাড়ার লোক, অন্তরে বাদ, পূরকে বাইরের লোক।',
    interactiveWidgetUrl: lab('venn'),
  },
  {
    title: '২.৩ ক্রমজোড় ও কার্তেসীয় গুণজ (Ordered Pair and Cartesian Product)',
    titleBangla: 'জোড়ায় কে আগে, আর সব জোড়ার সেট',
    learningGoal: 'ক্রমজোড়ের সমতা থেকে মান বের করতে এবং দুটি সেটের কার্তেসীয় গুণজ গঠন করতে পারবে।',
    explanation: r`### ১. ক্রমজোড়
কোন উপাদান প্রথম আর কোনটি দ্বিতীয় তা নির্দিষ্ট করে লেখা জোড়াই **ক্রমজোড়** $(x, y)$।

$(x, y) = (a, b)$ হবে কেবল যখন $x = a$ **এবং** $y = b$।

### ২. কার্তেসীয় গুণজ
$A \times B = \{(x, y) : x \in A \text{ এবং } y \in B\}$, পড়া হয় “$A$ ক্রস $B$”।

$A = \{1, 2\}$, $B = \{5, 6, 7\}$ হলে:
| প্রথম পদ | 5 এর সাথে | 6 এর সাথে | 7 এর সাথে |
| :--- | :--- | :--- | :--- |
| 1 | $(1, 5)$ | $(1, 6)$ | $(1, 7)$ |
| 2 | $(2, 5)$ | $(2, 6)$ | $(2, 7)$ |

$A$ তে $m$টি ও $B$ তে $n$টি উপাদান থাকলে $A \times B$ তে $m \times n$টি ক্রমজোড়।

### ৩. পরীক্ষায় যেসব ভুল হয়
- **“$A \times B = B \times A$।”** সাধারণত ভুল, জোড়ার ভেতরের ক্রম উল্টে যায়।
- $(x, y)$ কে $\{x, y\}$ লেখা।
- উপাদান সংখ্যা গুণ না করে যোগ করা।
- $(A \cap B) \times C$ তে বন্ধনীর কাজ আগে না করা।`,
    importantTerms: [
      { termBangla: 'ক্রমজোড়', termEnglish: 'Ordered Pair', definition: 'যে জোড়ায় উপাদান দুটির স্থান নির্দিষ্ট।' },
      { termBangla: 'কার্তেসীয় গুণজ', termEnglish: 'Cartesian Product', definition: 'দুটি সেটের উপাদান দিয়ে গঠিত সব ক্রমজোড়ের সেট।' },
      { termBangla: 'প্রথম পদ', termEnglish: 'First Element', definition: 'ক্রমজোড়ের বাম দিকের উপাদান।' },
    ],
    workedExample: {
      problem: r`$(x + 2y, 7) = (8, 2x + y)$ হলে $(x, y)$ নির্ণয় করো।`,
      stepByStepSolution: r`১. পদ মিলিয়ে $x + 2y = 8$ এবং $2x + y = 7$।
২. দ্বিতীয়টি থেকে $y = 7 - 2x$।
৩. প্রথমটিতে বসিয়ে $x + 14 - 4x = 8$, বা $x = 2$।
৪. $y = 7 - 4 = 3$, অতএব $(x, y) = (2, 3)$।`,
    },
    memoryAid: 'ক্রস চিহ্নের বাঁয়ের সেট জোড়ার বাঁয়ে, ডানের সেট ডানে।',
    interactiveWidgetUrl: lab('product'),
  },
  {
    title: '২.৪ অন্বয় ও ফাংশন (Relation and Function)',
    titleBangla: 'সম্পর্ক, ফাংশন, ডোমেন ও রেঞ্জ',
    learningGoal: 'অন্বয় গঠন করতে, ফাংশন চিনতে, ফাংশনের মান বের করতে এবং ডোমেন ও রেঞ্জ নির্ণয় করতে পারবে।',
    explanation: r`### ১. অন্বয়
$A \times B$ এর অশূন্য উপসেট $R$ কে $A$ থেকে $B$ তে একটি **অন্বয়** বলে: $R \subseteq A \times B$। $(x, y) \in R$ হলে লেখা হয় $x R y$।

### ২. ফাংশন
$x$ এর প্রতিটি মানের জন্য $y$ এর **একটিই** মান পাওয়া গেলে $y$ কে $x$ এর ফাংশন বলে। লেখা হয় $y = f(x)$। $x$ **স্বাধীন চলক**, $y$ **অধীন চলক**।

| অন্বয় | ফাংশন? | কারণ |
| :--- | :--- | :--- |
| $\{(1, 4), (2, 5)\}$ | হ্যাঁ | প্রতিটি $x$ এর একটি $y$ |
| $\{(1, 4), (2, 4)\}$ | হ্যাঁ | ভিন্ন $x$ এর একই $y$ চলে |
| $\{(1, 4), (1, 5)\}$ | না | 1 এর দুটি মান |

### ৩. ডোমেন ও রেঞ্জ
ক্রমজোড়গুলোর **প্রথম পদের** সেট ডোমেন (ডোম $R$), **দ্বিতীয় পদের** সেট রেঞ্জ (রেঞ্জ $R$)।

### ৪. পরীক্ষায় যেসব ভুল হয়
- ডোমেন ও রেঞ্জ অদলবদল করা।
- ঋণাত্মক মান বসানোর সময় বন্ধনী না দেওয়া: $(-3)^{2} = 9$।
- $y$ এর মান প্রদত্ত সেটে আছে কি না না দেখেই জোড়া লেখা।
- হর শূন্য হয় এমন $x$ কে ডোমেনে রাখা।`,
    importantTerms: [
      { termBangla: 'অন্বয়', termEnglish: 'Relation', definition: 'কার্তেসীয় গুণজের অশূন্য উপসেট।' },
      { termBangla: 'ডোমেন', termEnglish: 'Domain', definition: 'অন্বয়ের ক্রমজোড়গুলোর প্রথম পদের সেট।' },
      { termBangla: 'রেঞ্জ', termEnglish: 'Range', definition: 'অন্বয়ের ক্রমজোড়গুলোর দ্বিতীয় পদের সেট।' },
    ],
    workedExample: {
      problem: r`$A = \{1, 2, 3, 4\}$ এবং $R = \{(x, y) : x \in A, y \in A, y = x + 2\}$ হলে $R$, ডোম $R$ ও রেঞ্জ $R$ লেখো।`,
      stepByStepSolution: r`১. $x = 1, 2, 3, 4$ এর জন্য $y = 3, 4, 5, 6$।
২. 5 ও 6 সেট $A$ তে নেই।
৩. $R = \{(1, 3), (2, 4)\}$।
৪. ডোম $R = \{1, 2\}$, রেঞ্জ $R = \{3, 4\}$।`,
    },
    memoryAid: 'এক প্রশ্নের এক উত্তর হলে ফাংশন। ডোমেন আগে, রেঞ্জ পরে।',
    interactiveWidgetUrl: lab('function'),
  },
  {
    title: '২.৫ ফাংশনের লেখচিত্র (Graph of a Function)',
    titleBangla: 'ছক কাগজে বিন্দু বসিয়ে ছবি',
    learningGoal: 'বিন্দুর স্থানাঙ্ক লিখতে ও স্থাপন করতে এবং ভুজ-কোটির তালিকা থেকে ফাংশনের লেখচিত্র আঁকতে পারবে।',
    explanation: r`### ১. অক্ষ ও স্থানাঙ্ক
পরস্পর লম্ব দুটি রেখা: আনুভূমিকটি $x$-অক্ষ ($XOX'$), উল্লম্বটি $y$-অক্ষ ($YOY'$), ছেদবিন্দু **মূলবিন্দু** $O$।

বিন্দু $P(x, y)$ তে $x$ হলো **ভুজ**, $y$ হলো **কোটি**।
| অবস্থান | স্থানাঙ্কের রূপ |
| :--- | :--- |
| মূলবিন্দু | $(0, 0)$ |
| $x$-অক্ষের উপর | $(x, 0)$ |
| $y$-অক্ষের উপর | $(0, y)$ |

ডানে ও উপরে ধনাত্মক, বাঁয়ে ও নিচে ঋণাত্মক।

### ২. লেখচিত্র আঁকার ধাপ
1. ডোমেন থেকে $x$ এর কয়েকটি মান নাও।
2. প্রতিটির জন্য $y$ বের করে তালিকা করো।
3. ক্রমজোড়গুলো ছক কাগজে বসাও।
4. বিন্দুগুলো যোগ করো। সরলরেখা হবে না বক্ররেখা, তা ফাংশনের ওপর নির্ভর করে।

### ৩. পরীক্ষায় যেসব ভুল হয়
- আগে কোটি পরে ভুজ বসানো।
- ঋণাত্মক ভুজ ডান দিকে গোনা।
- দুই অক্ষে কত ঘরে 1 একক তা না লেখা।
- $y = x^{2}$ এর বিন্দুগুলো স্কেল দিয়ে সোজা যোগ করা; এটি বক্ররেখা।`,
    importantTerms: [
      { termBangla: 'ভুজ', termEnglish: 'Abscissa', definition: 'বিন্দুর x স্থানাঙ্ক।' },
      { termBangla: 'কোটি', termEnglish: 'Ordinate', definition: 'বিন্দুর y স্থানাঙ্ক।' },
      { termBangla: 'মূলবিন্দু', termEnglish: 'Origin', definition: 'দুই অক্ষের ছেদবিন্দু।' },
    ],
    workedExample: {
      problem: r`$y = x + 2$ এর লেখচিত্র আঁকো, যেখানে $-2 \le x \le 2$।`,
      stepByStepSolution: r`১. $x = -2, -1, 0, 1, 2$ নিই।
২. $y = 0, 1, 2, 3, 4$।
৩. $(-2, 0)$, $(-1, 1)$, $(0, 2)$, $(1, 3)$, $(2, 4)$ বিন্দু বসাই।
৪. বিন্দুগুলো যোগ করলে $(-2, 0)$ থেকে $(2, 4)$ পর্যন্ত একটি সরলরেখাংশ পাওয়া যায়।`,
    },
    memoryAid: 'আগে পাশে হাঁটো (ভুজ), তারপর উপরে-নিচে ওঠো (কোটি)।',
    interactiveWidgetUrl: lab('graph'),
  },
];

export async function seedMathChapter2(prisma: PrismaClient) {
  console.log('📐 Seeding SSC Math Chapter 2 (সেট ও ফাংশন / Set and Function)...');

  await prisma.subject.upsert({
    where: { code: sscMathSubject.code },
    update: sscMathSubject,
    create: sscMathSubject,
  });

  const chapterData = {
    subjectId: sscMathSubject.id,
    orderIndex: 2,
    titleBangla: 'দ্বিতীয় অধ্যায়: সেট ও ফাংশন (Set and Function)',
  };
  const chapter = await prisma.chapter.upsert({
    where: { id: 'chap_ssc_math_ch2' },
    update: chapterData,
    create: { id: 'chap_ssc_math_ch2', ...chapterData },
  });

  for (const [index, { title, ...lesson }] of lessons.entries()) {
    const n = index + 1;
    const topicData = { chapterId: chapter.id, orderIndex: n, titleBangla: title };
    await prisma.topic.upsert({
      where: { id: `top_ssc_math_ch2_${n}` },
      update: topicData,
      create: { id: `top_ssc_math_ch2_${n}`, ...topicData },
    });
    const lessonData = {
      topicId: `top_ssc_math_ch2_${n}`,
      ...lesson,
      status: ContentStatus.PUBLISHED,
      version: 1,
    };
    await prisma.lesson.upsert({
      where: { id: `les_ssc_math_ch2_${n}` },
      update: lessonData,
      create: { id: `les_ssc_math_ch2_${n}`, ...lessonData },
    });
  }

  await upsertMathQuestions(prisma, mathChapter2AllQuestions);
}
