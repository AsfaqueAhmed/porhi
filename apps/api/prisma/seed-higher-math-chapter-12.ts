import type { PrismaClient } from '@prisma/client';
import { type ChapterLesson } from './ssc-chapter-kit';
import { kit, batch1 } from './seed-higher-math-chapter-12-questions';
import { batch2 } from './seed-higher-math-chapter-12-questions-batch2';
import { cqAnswers } from './seed-higher-math-chapter-12-cq-answers';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

const lab = (tab: string) => `higher-math-vector-lab.html#tab=${tab}`;

const lessons: ChapterLesson[] = [
  {
    title: '১২.১ স্কেলার ও ভেক্টর রাশি, সমান ও বিপরীত ভেক্টর (Scalar and Vector)',
    titleBangla: 'মান আর দিক: দিক নির্দেশক রেখাংশ',
    learningGoal: 'স্কেলার ও ভেক্টর রাশি আলাদা করতে এবং দুটি ভেক্টর সমান, সমান্তরাল না বিপরীত তা বিচার করতে পারবে।',
    explanation: r`### ১. দুই ধরনের রাশি
যে রাশি শুধু একক সহ পরিমাণ (বা $+$, $-$ চিহ্নসহ পরিমাণ) দিয়ে পুরো বোঝানো যায়, তা **স্কেলার**। যে রাশি বোঝাতে পরিমাণ ও দিক দুটিই লাগে, তা **ভেক্টর**।

| স্কেলার | ভেক্টর |
| :--- | :--- |
| দৈর্ঘ্য, ভর, আয়তন | সরণ, বেগ |
| দ্রুতি, তাপমাত্রা | ত্বরণ, বল, ওজন |

কেউ প্রথমে 4 মি. ও পরে 5 মি. গেলে, দিক না জানলে শুরুর বিন্দু থেকে তার দূরত্ব বলা যায় না। এজন্যই দিক দরকার।

### ২. দিক নির্দেশক রেখাংশ
রেখাংশের এক প্রান্তকে **আদিবিন্দু** $A$ ও অপর প্রান্তকে **অন্তবিন্দু** $B$ ধরলে পাই $\overrightarrow{AB}$। এর মান $|\overrightarrow{AB}| = AB$, দিক $A$ থেকে $B$ এর দিকে। ভেক্টরটি যে অসীম সরলরেখার অংশ, তা তার **ধারক**। এক অক্ষরে লিখলে নিচে দাগ দিই: $\underline{u} = \overrightarrow{AB}$।

### ৩. সমান ও বিপরীত ভেক্টর
| শর্ত | সমান ($\underline{u} = \underline{v}$) | বিপরীত ($\underline{v} = -\underline{u}$) |
| :--- | :--- | :--- |
| দৈর্ঘ্য | সমান | সমান |
| ধারক | অভিন্ন বা সমান্তরাল | অভিন্ন বা সমান্তরাল |
| দিক | একই | উল্টো |

আদিবিন্দু এক হওয়া শর্ত নয়। তাই যেকোনো বিন্দু থেকে প্রদত্ত ভেক্টরের সমান একটি ভেক্টর টানা যায়। $\underline{u} = \overrightarrow{AB}$ হলে $-\underline{u} = \overrightarrow{BA}$।

### ৪. পরীক্ষায় যেসব ভুল হয়
- শুধু দৈর্ঘ্য সমান দেখে দুটি ভেক্টরকে সমান বলা; দিক ও ধারকও মিলতে হবে।
- $\overrightarrow{AB}$ ও $\overrightarrow{BA}$ কে একই ভাবা।
- সমান্তরাল হলেই সমমুখী ভাবা; উল্টোমুখীও হতে পারে।`,
    importantTerms: [
      { termBangla: 'স্কেলার রাশি', termEnglish: 'Scalar quantity', definition: 'যে রাশি শুধু পরিমাণ দিয়ে পুরো প্রকাশ করা যায়।' },
      { termBangla: 'ভেক্টর রাশি', termEnglish: 'Vector quantity', definition: 'যে রাশি প্রকাশ করতে পরিমাণ ও দিক দুটিই লাগে।' },
      { termBangla: 'ধারক রেখা', termEnglish: 'Support', definition: 'ভেক্টরটি যে অসীম সরলরেখার অংশ।' },
      { termBangla: 'বিপরীত ভেক্টর', termEnglish: 'Opposite vector', definition: 'সমান দৈর্ঘ্য ও সমান্তরাল বা অভিন্ন ধারকের উল্টোমুখী ভেক্টর।' },
    ],
    workedExample: {
      problem: r`$ABCD$ সামান্তরিকে $\overrightarrow{AB} = \underline{u}$। $\overrightarrow{DC}$ ও $\overrightarrow{CD}$ কে $\underline{u}$ দিয়ে লেখো।`,
      stepByStepSolution: r`**ধাপ ১:** সামান্তরিকের বিপরীত বাহু সমান ও সমান্তরাল, তাই $DC = AB$ এবং $DC \parallel AB$।

**ধাপ ২:** $D$ থেকে $C$ এর দিক আর $A$ থেকে $B$ এর দিক একই। তাই $\overrightarrow{DC} = \underline{u}$।

**ধাপ ৩:** $\overrightarrow{CD}$ উল্টোমুখী, তাই $\overrightarrow{CD} = -\underline{u}$।`,
    },
    memoryAid: 'সমান ভেক্টর: মাপ এক, পথ সমান্তরাল, মুখ এক। মুখ উল্টালে বিপরীত।',
    lab: lab('equal'),
  },
  {
    title: '১২.২ ভেক্টরের যোগ ও বিয়োগ (Addition and Subtraction of Vectors)',
    titleBangla: 'ত্রিভুজবিধি, সামান্তরিক বিধি ও শূন্য ভেক্টর',
    learningGoal: 'ত্রিভুজবিধি ও সামান্তরিক বিধি দিয়ে ভেক্টর যোগ-বিয়োগ করতে এবং যোগের বিধিগুলো ব্যবহার করতে পারবে।',
    explanation: r`### ১. যোগ: ত্রিভুজবিধি
$\underline{u}$ এর অন্তবিন্দু থেকে $\underline{v}$ আঁকো। তখন $\underline{u}$ এর আদিবিন্দু থেকে $\underline{v}$ এর অন্তবিন্দু পর্যন্ত ভেক্টরই $\underline{u} + \underline{v}$:

$$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$$

কারণ $A$ থেকে $B$ হয়ে $C$ তে গেলে মোট সরণ $A$ থেকে $C$।

### ২. সামান্তরিক বিধি
দুটি ভেক্টর একই বিন্দু থেকে সন্নিহিত বাহু হলে, ওই বিন্দুগামী কর্ণই যোগফল। সামান্তরিকের বিপরীত বাহু সমান বলে $\underline{v}$ কে সরিয়ে ত্রিভুজবিধিই পাওয়া যায়। যোগফলকে **লব্ধি** বলে।

### ৩. বিয়োগ
$\underline{u} - \underline{v} = \underline{u} + (-\underline{v})$। একই আদিবিন্দু হলে:

$$\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{CB}$$

কারণ $\overrightarrow{AC} + \overrightarrow{CB} = \overrightarrow{AB}$।

### ৪. শূন্য ভেক্টর ও যোগের বিধি
$\overrightarrow{AB} + \overrightarrow{BA} = \overrightarrow{AA} = \underline{0}$। শূন্য ভেক্টরের মান শূন্য, নির্দিষ্ট দিক বা ধারক নেই।

| বিধি | রূপ |
| :--- | :--- |
| বিনিময় | $\underline{u} + \underline{v} = \underline{v} + \underline{u}$ |
| সংযোগ | $(\underline{u} + \underline{v}) + \underline{w} = \underline{u} + (\underline{v} + \underline{w})$ |
| বর্জন | $\underline{u} + \underline{v} = \underline{u} + \underline{w}$ হলে $\underline{v} = \underline{w}$ |

ত্রিভুজের তিন বাহু একই ক্রমে নিলে যোগফল $\underline{0}$, কারণ যাত্রা শুরুর বিন্দুতেই শেষ হয়।

### ৫. পরীক্ষায় যেসব ভুল হয়
- $|\underline{u} + \underline{v}| = |\underline{u}| + |\underline{v}|$ লেখা; এটি শুধু সমমুখী হলে খাটে।
- বিয়োগে ক্রম উল্টানো: $\overrightarrow{AB} - \overrightarrow{AC}$ হলো $\overrightarrow{CB}$, $\overrightarrow{BC}$ নয়।
- সমান্তরাল ভেক্টরে সামান্তরিক বিধি লাগানো। তখন সামান্তরিকই হয় না; ত্রিভুজবিধি সব ক্ষেত্রে খাটে।`,
    importantTerms: [
      { termBangla: 'লব্ধি', termEnglish: 'Resultant', definition: 'দুই বা ততোধিক ভেক্টরের যোগফল।' },
      { termBangla: 'শূন্য ভেক্টর', termEnglish: 'Zero vector', definition: 'যার মান শূন্য এবং দিক নির্ণয় করা যায় না।' },
      { termBangla: 'বিনিময় বিধি', termEnglish: 'Commutative law', definition: 'যোগের ক্রম বদলালে যোগফল বদলায় না।' },
      { termBangla: 'সংযোগ বিধি', termEnglish: 'Associative law', definition: 'তিনটি ভেক্টর যেভাবেই দল করে যোগ করা হোক, ফল একই।' },
    ],
    workedExample: {
      problem: r`একটি নৌকা পূর্ব দিকে 3 কি.মি. গিয়ে তারপর উত্তর দিকে 4 কি.মি. গেল। লব্ধি সরণের মান কত?`,
      stepByStepSolution: r`**ধাপ ১:** ত্রিভুজবিধিতে লব্ধি $= \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$।

**ধাপ ২:** পূর্ব ও উত্তর পরস্পর লম্ব, তাই $\angle ABC = 90^{\circ}$।

**ধাপ ৩:** $AC = \sqrt{3^{2} + 4^{2}} = 5$ কি.মি.। মোট হাঁটা পথ 7 কি.মি. হলেও সরণ 5 কি.মি.।`,
    },
    memoryAid: 'যোগে মাঝের অক্ষর কাটো: AB + BC = AC। বিয়োগে শেষ দুই মাথা উল্টো করে জোড়ো: AB − AC = CB।',
    lab: lab('add'),
  },
  {
    title: '১২.৩ স্কেলার গুণিতক ও একক ভেক্টর (Scalar Multiple of a Vector)',
    titleBangla: 'ভেক্টরকে সংখ্যা দিয়ে গুণ',
    learningGoal: 'ভেক্টরের স্কেলার গুণিতক ও একক ভেক্টর ব্যাখ্যা করতে এবং বণ্টন সূত্র দিয়ে রাশি সরল করতে পারবে।',
    explanation: r`### ১. $m\underline{u}$ কী
$m$ বাস্তব সংখ্যা হলে $m\underline{u}$ এর দৈর্ঘ্য $|m||\underline{u}|$ এবং ধারক $\underline{u}$ এর ধারকের সাথে অভিন্ন (বা সমান্তরাল টানলে সমান্তরাল)।

| $m$ এর মান | $m\underline{u}$ |
| :--- | :--- |
| $m > 0$ | একই দিকে |
| $m < 0$ | উল্টো দিকে |
| $m = 0$ | শূন্য ভেক্টর |

তাই $AB \parallel CD$ হলে $\overrightarrow{AB} = m\overrightarrow{CD}$, যেখানে $|m| = \frac{AB}{CD}$।

### ২. বিধি ও বণ্টন সূত্র
- $m(n\underline{u}) = n(m\underline{u}) = (mn)\underline{u}$
- $(m + n)\underline{u} = m\underline{u} + n\underline{u}$
- $m(\underline{u} + \underline{v}) = m\underline{u} + m\underline{v}$

দ্বিতীয় সূত্রটি খাটে, কারণ একই রেখায় $m|\underline{u}|$ ও $n|\underline{u}|$ দৈর্ঘ্য চিহ্নসহ জোড়া লাগে। তৃতীয়টি খাটে সদৃশ ত্রিভুজের কারণে: দুই বাহু $m$ গুণ হলে তৃতীয় বাহুও $m$ গুণ হয়।

### ৩. একক ভেক্টর ও সমরেখতা
দৈর্ঘ্য 1 একক হলে **একক ভেক্টর**। $\underline{a} \neq \underline{0}$ হলে $\hat{a} = \frac{1}{|\underline{a}|}\underline{a}$ হলো $\underline{a}$ এর দিকের একক ভেক্টর। $A \neq B$ হলে, $A$, $B$, $C$ সমরেখ হবে যদি এবং কেবল যদি $\overrightarrow{AC}$, $\overrightarrow{AB}$ এর সাংখ্য গুণিতক হয়।

### ৪. পরীক্ষায় যেসব ভুল হয়
- $m < 0$ হলে দৈর্ঘ্য ঋণাত্মক লেখা; দৈর্ঘ্য $|m|$ গুণ, চিহ্ন শুধু দিক বদলায়।
- একক ভেক্টরে $|\underline{a}|$ দিয়ে গুণ করা; করতে হবে ভাগ।
- শূন্য ভেক্টরের একক ভেক্টর বের করতে যাওয়া।`,
    importantTerms: [
      { termBangla: 'স্কেলার গুণিতক', termEnglish: 'Scalar multiple', definition: 'বাস্তব সংখ্যা দিয়ে ভেক্টরকে গুণ করলে যে ভেক্টর পাওয়া যায়।' },
      { termBangla: 'একক ভেক্টর', termEnglish: 'Unit vector', definition: 'যে ভেক্টরের দৈর্ঘ্য 1 একক।' },
      { termBangla: 'সদৃশ ভেক্টর', termEnglish: 'Similar vectors', definition: 'ধারক অভিন্ন বা সমান্তরাল এবং দিক একই এমন ভেক্টর।' },
      { termBangla: 'সমরেখ বিন্দু', termEnglish: 'Collinear points', definition: 'একই সরলরেখায় অবস্থিত বিন্দু।' },
    ],
    workedExample: {
      problem: r`$|\underline{a}| = 5$। $-3\underline{a}$ এর দৈর্ঘ্য ও দিক বলো এবং $\underline{a}$ এর দিকের একক ভেক্টর লেখো।`,
      stepByStepSolution: r`**ধাপ ১:** $|-3\underline{a}| = |-3| \times 5 = 15$ একক।

**ধাপ ২:** গুণক ঋণাত্মক, তাই $-3\underline{a}$ এর দিক $\underline{a}$ এর উল্টো।

**ধাপ ৩:** একক ভেক্টর $\hat{a} = \frac{1}{5}\underline{a}$।`,
    },
    memoryAid: 'মান গুণ হয় |m| দিয়ে, দিক ঠিক করে m এর চিহ্ন।',
    lab: lab('scalar'),
  },
  {
    title: '১২.৪ অবস্থান ভেক্টর (Position Vector)',
    titleBangla: 'মূলবিন্দু থেকে বিন্দুর ঠিকানা',
    learningGoal: 'অবস্থান ভেক্টর দিয়ে যেকোনো দুই বিন্দুর সংযোজক ভেক্টর ও মধ্যবিন্দুর অবস্থান ভেক্টর নির্ণয় করতে পারবে।',
    explanation: r`### ১. ধারণা
সমতলে একটি নির্দিষ্ট বিন্দু $O$ কে **মূলবিন্দু** ধরি। $\overrightarrow{OP}$ হলো $O$ সাপেক্ষে $P$ বিন্দুর **অবস্থান ভেক্টর**।

### ২. দুই বিন্দুর সংযোজক ভেক্টর
$\overrightarrow{OA} = \underline{a}$, $\overrightarrow{OB} = \underline{b}$ হলে ত্রিভুজবিধিতে $\underline{a} + \overrightarrow{AB} = \underline{b}$, তাই

$$\overrightarrow{AB} = \underline{b} - \underline{a}$$

অর্থাৎ অন্তবিন্দুর অবস্থান ভেক্টর থেকে আদিবিন্দুর অবস্থান ভেক্টর বাদ।

| বিন্দু | অবস্থান ভেক্টর |
| :--- | :--- |
| $AB$ এর মধ্যবিন্দু | $\frac{1}{2}(\underline{a} + \underline{b})$ |
| সামান্তরিক $ABCD$ এর চতুর্থ শীর্ষ $D$ | $\underline{a} + \underline{c} - \underline{b}$ |

মধ্যবিন্দু $M$ এর জন্য: $\overrightarrow{OM} = \underline{a} + \frac{1}{2}(\underline{b} - \underline{a})$, কারণ $A$ থেকে অর্ধেক পথ যেতে হয়।

### ৩. মূলবিন্দু বদলালে
অন্য মূলবিন্দু নিলে একই বিন্দুর অবস্থান ভেক্টর বদলাতে পারে, কিন্তু $\overrightarrow{AB}$ বদলায় না। তাই একটি সমস্যায় সব বিন্দুর জন্য একই মূলবিন্দু ধরতে হয়।

### ৪. পরীক্ষায় যেসব ভুল হয়
- $\overrightarrow{AB} = \underline{a} - \underline{b}$ লেখা।
- মধ্যবিন্দুতে $\frac{1}{2}(\underline{b} - \underline{a})$ লেখা; এটি $\overrightarrow{AM}$, অবস্থান ভেক্টর নয়।
- এক সমাধানে দুই রকম মূলবিন্দু ধরা।`,
    importantTerms: [
      { termBangla: 'মূলবিন্দু', termEnglish: 'Origin', definition: 'যে নির্দিষ্ট বিন্দুর সাপেক্ষে অবস্থান ভেক্টর মাপা হয়।' },
      { termBangla: 'অবস্থান ভেক্টর', termEnglish: 'Position vector', definition: 'মূলবিন্দু থেকে কোনো বিন্দু পর্যন্ত ভেক্টর।' },
      { termBangla: 'মধ্যবিন্দু', termEnglish: 'Midpoint', definition: 'যে বিন্দু রেখাংশকে সমান দুই ভাগ করে।' },
    ],
    workedExample: {
      problem: r`$A$, $B$, $C$ এর অবস্থান ভেক্টর $\underline{a}$, $\underline{b}$, $\underline{c}$। $BC$ এর মধ্যবিন্দু $D$ হলে $\overrightarrow{AD}$ কত?`,
      stepByStepSolution: r`**ধাপ ১:** $D$ এর অবস্থান ভেক্টর $\frac{1}{2}(\underline{b} + \underline{c})$।

**ধাপ ২:** $\overrightarrow{AD} =$ অন্তবিন্দু $-$ আদিবিন্দু $= \frac{1}{2}(\underline{b} + \underline{c}) - \underline{a}$।

**ধাপ ৩:** অতএব $\overrightarrow{AD} = \frac{1}{2}(\underline{b} + \underline{c} - 2\underline{a})$।`,
    },
    memoryAid: 'AB ভেক্টর = শেষ বিয়োগ শুরু।',
    lab: lab('position'),
  },
  {
    title: '১২.৫ ভেক্টরের সাহায্যে জ্যামিতিক প্রমাণ (Geometry by Vectors)',
    titleBangla: 'সমান্তরাল ও অর্ধেক প্রমাণের কৌশল',
    learningGoal: 'ভেক্টর পদ্ধতিতে ত্রিভুজ, সামান্তরিক, ট্রাপিজিয়াম ও চতুর্ভুজের ধর্ম প্রমাণ করতে পারবে।',
    explanation: r`### ১. ভেক্টর সমীকরণ থেকে জ্যামিতি
$\overrightarrow{PQ} = m\overrightarrow{RS}$ পেলে জানা যায় দুটি কথা: ধারক সমান্তরাল বা অভিন্ন, আর $PQ = |m| \times RS$। ধারক আলাদা হলে তারা সমান্তরাল।

### ২. মধ্যবিন্দু উপপাদ্য
$\triangle ABC$ এ $AB$, $AC$ এর মধ্যবিন্দু $D$, $E$ হলে $\overrightarrow{DE} = \overrightarrow{AE} - \overrightarrow{AD} = \frac{1}{2}(\overrightarrow{AC} - \overrightarrow{AB}) = \frac{1}{2}\overrightarrow{BC}$। তাই $DE \parallel BC$ এবং $DE$ হলো $BC$ এর অর্ধেক।

### ৩. আরও ফলাফল
| চিত্র | ভেক্টর পদ্ধতিতে ফল |
| :--- | :--- |
| সামান্তরিক | কর্ণদ্বয় পরস্পরকে সমদ্বিখণ্ডিত করে |
| যেকোনো চতুর্ভুজ | বাহুগুলোর মধ্যবিন্দু যোগ করলে সামান্তরিক হয় |
| ট্রাপিজিয়াম | অসমান্তরাল বাহুর মধ্যবিন্দুর সংযোজক = সমান্তরাল বাহুর যোগফলের অর্ধেক |
| ট্রাপিজিয়াম | কর্ণের মধ্যবিন্দুর সংযোজক = সমান্তরাল বাহুর বিয়োগফলের অর্ধেক |

### ৪. প্রমাণের ধাপ
প্রথমে জানা বাহুগুলোকে ভেক্টর ধরো। তারপর যে ভেক্টর চাই, তাকে জানা পথ ধরে যোগ করে লেখো। শেষে সরল করে দেখো কোন ভেক্টরের গুণিতক হলো। পথ যেটাই নাও, আদি ও অন্তবিন্দু এক থাকলে ফল এক।

### ৫. পরীক্ষায় যেসব ভুল হয়
- ভেক্টর সমীকরণ থেকে সরাসরি দৈর্ঘ্য যোগ করা, দিক না দেখে।
- ধারক আলাদা কি না না বলে "সমান্তরাল" লেখা।
- ট্রাপিজিয়ামে $\overrightarrow{AD}$ ও $\overrightarrow{CB}$ এর দিক উল্টো, এটি ভুলে যাওয়া।`,
    importantTerms: [
      { termBangla: 'ভেক্টর পদ্ধতি', termEnglish: 'Vector method', definition: 'ভেক্টরের যোগ, বিয়োগ ও গুণিতক দিয়ে জ্যামিতিক প্রমাণ।' },
      { termBangla: 'ট্রাপিজিয়াম', termEnglish: 'Trapezium', definition: 'যে চতুর্ভুজের এক জোড়া বাহু সমান্তরাল।' },
      { termBangla: 'মধ্যমা', termEnglish: 'Median', definition: 'ত্রিভুজের শীর্ষ থেকে বিপরীত বাহুর মধ্যবিন্দু পর্যন্ত রেখাংশ।' },
    ],
    workedExample: {
      problem: r`$AD \parallel BC$ ট্রাপিজিয়াম $ABCD$ এ $AB$, $DC$ এর মধ্যবিন্দু $P$, $Q$। $AD = 6$ সে.মি. ও $BC = 10$ সে.মি. হলে $PQ$ কত?`,
      stepByStepSolution: r`**ধাপ ১:** $\overrightarrow{PQ} = \overrightarrow{PA} + \overrightarrow{AD} + \overrightarrow{DQ}$ এবং $\overrightarrow{PQ} = \overrightarrow{PB} + \overrightarrow{BC} + \overrightarrow{CQ}$।

**ধাপ ২:** যোগ করি। $\overrightarrow{PA} + \overrightarrow{PB} = \underline{0}$ এবং $\overrightarrow{DQ} + \overrightarrow{CQ} = \underline{0}$, তাই $2\overrightarrow{PQ} = \overrightarrow{AD} + \overrightarrow{BC}$।

**ধাপ ৩:** $AD$, $BC$ সমমুখী, তাই $PQ = \frac{1}{2}(6 + 10) = 8$ সে.মি.।`,
    },
    memoryAid: 'মধ্যবিন্দু জোড়া দিলে: দুই পথে লেখো, যোগ করো, উল্টো জোড়া কেটে যায়।',
    lab: lab('midpoint'),
  },
];

export const topicsWithoutLab: number[] = [];

export const seedChapter = (prisma: PrismaClient) => kit.seed(prisma, lessons, [...batch1, ...batch2], cqAnswers);
