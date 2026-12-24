import type { PrismaClient } from '@prisma/client';
import { type ChapterLesson } from './ssc-chapter-kit';
import { kit, batch1 } from './seed-higher-math-chapter-8-questions';
import { batch2 } from './seed-higher-math-chapter-8-questions-batch2';
import { cqAnswers } from './seed-higher-math-chapter-8-cq-answers';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

const lab = (tab: string) => `higher-math-trigonometry-lab.html#tab=${tab}`;

const lessons: ChapterLesson[] = [
  {
    title: '৮.১ ত্রিকোণমিতিক কোণ ও চতুর্ভাগ (Trigonometric Angle and Quadrant)',
    titleBangla: 'ঘূর্ণনে কোণ: ধনাত্মক, ঋণাত্মক ও চতুর্ভাগ',
    learningGoal: 'যেকোনো ধনাত্মক বা ঋণাত্মক কোণের প্রান্তিক বাহু কোন চতুর্ভাগে বা কোন অক্ষে থাকবে তা নির্ণয় করতে পারবে।',
    explanation: r`### ১. জ্যামিতিক কোণ থেকে ত্রিকোণমিতিক কোণ
জ্যামিতিতে দুটি রশ্মি মিলে কোণ হয়। ত্রিকোণমিতিতে কোণকে দেখা হয় **ঘূর্ণন** হিসেবে: স্থির রশ্মি $OX$ থেকে শুরু করে একটি রশ্মি $OA$ ঘোরে। কতটুকু ঘুরল, সেটিই কোণ। রশ্মি একাধিকবার ঘুরতে পারে, তাই কোণ $360^{\circ}$ এর চেয়েও বড় হতে পারে।

- ঘড়ির কাঁটার **বিপরীত** দিকে ঘুরলে কোণ **ধনাত্মক**।
- ঘড়ির কাঁটার **দিকে** ঘুরলে কোণ **ঋণাত্মক**।

### ২. চারটি চতুর্ভাগ
পরস্পর লম্ব $XOX'$ ও $YOY'$ রেখা সমতলকে চার ভাগে ভাগ করে।

| প্রান্তিক বাহুর অবস্থান ($0^{\circ}$ থেকে $360^{\circ}$ এ এনে) | চতুর্ভাগ |
| :--- | :--- |
| $0^{\circ}$ ও $90^{\circ}$ এর মধ্যে | প্রথম |
| $90^{\circ}$ ও $180^{\circ}$ এর মধ্যে | দ্বিতীয় |
| $180^{\circ}$ ও $270^{\circ}$ এর মধ্যে | তৃতীয় |
| $270^{\circ}$ ও $360^{\circ}$ এর মধ্যে | চতুর্থ |

### ৩. নির্ণয়ের কৌশল
পূর্ণ এক পাক ঘুরলে রশ্মি আগের জায়গায় ফেরে। তাই কোণের সাথে $360^{\circ}$ এর গুণিতক যোগ বা বিয়োগ করলে প্রান্তিক বাহু বদলায় না। আগে কোণটিকে $0^{\circ}$ থেকে $360^{\circ}$ এর মধ্যে আনো, তারপর চতুর্ভাগ দেখো।

$90^{\circ}$ এর বিজোড় গুণিতক হলে বাহুটি $YOY'$ রেখায়, আর $180^{\circ}$ এর গুণিতক হলে $XOX'$ রেখায় থাকে। তখন কোণটি কোনো চতুর্ভাগের ভিতরে নয়।

### ৪. যেসব ভুল হয়
- ঋণাত্মক কোণকে ধনাত্মকের মতো গোনা। $-30^{\circ}$ চতুর্থ চতুর্ভাগে, প্রথমে নয়।
- $360^{\circ}$ বিয়োগের পর অবশিষ্টকেই আবার ভুল চতুর্ভাগে বসানো।
- অক্ষের ওপর থাকা কোণকে কোনো চতুর্ভাগের বলা।`,
    importantTerms: [
      { termBangla: 'আদি বাহু', termEnglish: 'Initial side', definition: 'যে স্থির রশ্মি থেকে ঘূর্ণন শুরু হয়।' },
      { termBangla: 'প্রান্তিক বাহু', termEnglish: 'Terminal side', definition: 'ঘূর্ণন শেষে ঘূর্ণায়মান রশ্মি যে অবস্থানে থাকে।' },
      { termBangla: 'চতুর্ভাগ', termEnglish: 'Quadrant', definition: 'দুটি লম্ব অক্ষে ভাগ হওয়া সমতলের চার অংশের একটি।' },
      { termBangla: 'ঋণাত্মক কোণ', termEnglish: 'Negative angle', definition: 'ঘড়ির কাঁটার দিকে ঘোরালে যে কোণ উৎপন্ন হয়।' },
    ],
    workedExample: {
      problem: r`$-1230^{\circ}$ কোণটি কোন চতুর্ভাগে থাকবে?`,
      stepByStepSolution: r`**ধাপ ১:** ঋণাত্মক চিহ্ন বলে, ঘূর্ণন ঘড়ির কাঁটার দিকে।

**ধাপ ২:** পূর্ণ পাক বাদ দিতে $360^{\circ}$ এর গুণিতক যোগ করি: $-1230^{\circ} + 4 \times 360^{\circ} = 210^{\circ}$।

**ধাপ ৩:** $210^{\circ}$ হলো $180^{\circ}$ ও $270^{\circ}$ এর মধ্যে। তাই কোণটি **তৃতীয় চতুর্ভাগে**।`,
    },
    memoryAid: 'উল্টো ঘড়ি যোগ, সোজা ঘড়ি বিয়োগ; ৩৬০ ফেলে দিলে জায়গা বদলায় না।',
    lab: lab('angle'),
  },
  {
    title: '৮.২ রেডিয়ান ও বৃত্তীয় পরিমাপ (Radian and Circular Measure)',
    titleBangla: 'ডিগ্রি, রেডিয়ান ও বৃত্তচাপ',
    learningGoal: 'ডিগ্রি ও রেডিয়ান রূপান্তর করতে এবং $s = r\\theta$ দিয়ে বাস্তব সমস্যা সমাধান করতে পারবে।',
    explanation: r`### ১. দুই পদ্ধতি
**ষাটমূলক পদ্ধতিতে** $1$ সমকোণ $= 90^{\circ}$, $1^{\circ} = 60'$ এবং $1' = 60''$।

**বৃত্তীয় পদ্ধতিতে** একক হলো **রেডিয়ান**: বৃত্তের ব্যাসার্ধের সমান দৈর্ঘ্যের চাপ কেন্দ্রে যে কোণ উৎপন্ন করে।

### ২. কেন রেডিয়ান ধ্রুব কোণ
যেকোনো বৃত্তের পরিধি ও ব্যাসের অনুপাত একই ধ্রুব সংখ্যা $\pi$ (অমূলদ, পাঠ্যবইয়ে আসন্ন মান $3.1416$)। তাই পরিধি $= 2\pi r$। কেন্দ্রস্থ কোণ চাপের সমানুপাতিক। চার ভাগের এক ভাগ চাপ $\frac{\pi r}{2}$ এক সমকোণ তৈরি করে, তাই $r$ দৈর্ঘ্যের চাপ তৈরি করে $\frac{2}{\pi}$ সমকোণ। এতে $r$ কেটে যায়, অর্থাৎ বৃত্ত ছোট-বড় হলেও রেডিয়ান বদলায় না।

### ৩. সম্পর্ক ও সূত্র
| ডিগ্রি | রেডিয়ান |
| :--- | :--- |
| $30^{\circ}$ | $\frac{\pi}{6}$ |
| $45^{\circ}$ | $\frac{\pi}{4}$ |
| $60^{\circ}$ | $\frac{\pi}{3}$ |
| $90^{\circ}$ | $\frac{\pi}{2}$ |
| $180^{\circ}$ | $\pi$ |

ডিগ্রি থেকে রেডিয়ানে যেতে $\frac{\pi}{180}$ দিয়ে, উল্টো দিকে $\frac{180}{\pi}$ দিয়ে গুণ করো।

$r$ ব্যাসার্ধের বৃত্তে $s$ দৈর্ঘ্যের চাপ কেন্দ্রে $\theta$ রেডিয়ান কোণ করলে $s = r\theta$। খুব ছোট কোণে দূরের পাহাড়ের উচ্চতাকে প্রায় একটি চাপ ধরা যায়।

চাকা একবার ঘুরলে নিজের পরিধির সমান পথ যায়, তাই ঘূর্ণন সংখ্যা $=$ মোট পথ $\div$ পরিধি।

### ৪. যেসব ভুল হয়
- $s = r\theta$ তে ডিগ্রি বসানো। $\theta$ অবশ্যই রেডিয়ানে।
- ব্যাস দেওয়া থাকলে অর্ধেক না করা।
- $s$ ও $r$ আলাদা এককে রাখা।
- $\pi$ এর আসন্ন মান ব্যবহার করেও "প্রায়" না লেখা।`,
    importantTerms: [
      { termBangla: 'রেডিয়ান', termEnglish: 'Radian', definition: 'ব্যাসার্ধের সমান চাপ কেন্দ্রে যে কোণ উৎপন্ন করে।' },
      { termBangla: 'বৃত্তীয় পরিমাপ', termEnglish: 'Circular measure', definition: 'রেডিয়ান এককে কোনো কোণের পরিমাপ।' },
      { termBangla: 'ষাটমূলক পদ্ধতি', termEnglish: 'Sexagesimal system', definition: 'ডিগ্রি, মিনিট ও সেকেন্ডে কোণ মাপার পদ্ধতি।' },
      { termBangla: 'পাই', termEnglish: 'Pi', definition: 'বৃত্তের পরিধি ও ব্যাসের ধ্রুব অনুপাত।' },
    ],
    workedExample: {
      problem: r`$15$ সে.মি. ব্যাসার্ধের বৃত্তের একটি চাপ কেন্দ্রে $48^{\circ}$ কোণ করে। চাপের দৈর্ঘ্য কত? ($\pi = 3.1416$)`,
      stepByStepSolution: r`**ধাপ ১:** কোণকে রেডিয়ানে নিই, কারণ সূত্রটি রেডিয়ানের জন্য: $48^{\circ} = 48 \times \frac{\pi}{180} = \frac{4\pi}{15}$।

**ধাপ ২:** $s = r\theta = 15 \times \frac{4\pi}{15} = 4\pi$।

**ধাপ ৩:** $4 \times 3.1416 = 12.5664$, অর্থাৎ চাপের দৈর্ঘ্য প্রায় $12.57$ সে.মি.।`,
    },
    memoryAid: 'ডিগ্রি থেকে রেডিয়ান: পাই ওপরে, ১৮০ নিচে।',
    lab: lab('radian'),
  },
  {
    title: '৮.৩ ত্রিকোণমিতিক অনুপাত, অভেদ ও চিহ্ন (Ratios, Identities and Signs)',
    titleBangla: 'ছয়টি অনুপাত, অভেদ ও চতুর্ভাগের চিহ্ন',
    learningGoal: 'যেকোনো কোণের ছয়টি অনুপাত নির্ণয় করতে, অভেদ প্রয়োগ করতে এবং চতুর্ভাগ দেখে চিহ্ন বলতে পারবে।',
    explanation: r`### ১. স্থানাঙ্ক দিয়ে সংজ্ঞা
কোণ $\theta$ কে প্রমিত অবস্থানে (আদি বাহু ধনাত্মক $x$-অক্ষ) রেখে প্রান্তিক বাহুতে $P(x, y)$ নাও এবং $OP = r = \sqrt{x^{2} + y^{2}}$।

| অনুপাত | মান | উল্টো অনুপাত |
| :--- | :--- | :--- |
| $\sin\theta$ | $\frac{y}{r}$ | $\cosec\theta = \frac{r}{y}$ |
| $\cos\theta$ | $\frac{x}{r}$ | $\sec\theta = \frac{r}{x}$ |
| $\tan\theta$ | $\frac{y}{x}$ | $\cot\theta = \frac{x}{y}$ |

$P$ যেখানেই নাও, সদৃশ ত্রিভুজের কারণে অনুপাত একই থাকে। হরে শূন্য হলে অনুপাতটি অসংজ্ঞায়িত। অনুপাতের কোনো একক নেই।

### ২. অভেদ
$$\sin^{2}\theta + \cos^{2}\theta = 1$$

এটি আসে $x^{2} + y^{2} = r^{2}$ কে $r^{2}$ দিয়ে ভাগ করে। একইভাবে $1 + \tan^{2}\theta = \sec^{2}\theta$ এবং $1 + \cot^{2}\theta = \cosec^{2}\theta$। তাই $|\sin\theta| \le 1$ ও $|\cos\theta| \le 1$।

### ৩. চিহ্ন
$r$ সবসময় ধনাত্মক, তাই চিহ্ন ঠিক হয় $x$ ও $y$ থেকে।

| চতুর্ভাগ | $(x, y)$ | ধনাত্মক অনুপাত |
| :--- | :--- | :--- |
| প্রথম | $(+, +)$ | সবগুলো |
| দ্বিতীয় | $(-, +)$ | $\sin$, $\cosec$ |
| তৃতীয় | $(-, -)$ | $\tan$, $\cot$ |
| চতুর্থ | $(+, -)$ | $\cos$, $\sec$ |

### ৪. যেসব ভুল হয়
- বর্গমূল নেওয়ার পর চতুর্ভাগ না দেখে ধনাত্মক মান ধরা।
- $\sin^{2}\theta$ কে $\sin\theta^{2}$ ভাবা।
- $\tan 90^{\circ}$ কে $0$ লেখা। এটি অসংজ্ঞায়িত।`,
    importantTerms: [
      { termBangla: 'প্রমিত অবস্থান', termEnglish: 'Standard position', definition: 'শীর্ষ মূলবিন্দুতে ও আদি বাহু ধনাত্মক x-অক্ষে রেখে কোণের অবস্থান।' },
      { termBangla: 'অভেদ', termEnglish: 'Identity', definition: 'যে সমতা চলকের সব গ্রহণযোগ্য মানের জন্য সত্য।' },
      { termBangla: 'ভুজ ও কোটি', termEnglish: 'Abscissa and ordinate', definition: 'কোনো বিন্দুর যথাক্রমে x ও y স্থানাঙ্ক।' },
      { termBangla: 'অসংজ্ঞায়িত', termEnglish: 'Undefined', definition: 'হরে শূন্য পড়ায় যে রাশির কোনো মান নেই।' },
    ],
    workedExample: {
      problem: r`$\sin\theta = \frac{7}{25}$ এবং $\theta$ দ্বিতীয় চতুর্ভাগে। $\cos\theta$ ও $\tan\theta$ নির্ণয় করো।`,
      stepByStepSolution: r`**ধাপ ১:** $\cos^{2}\theta = 1 - \sin^{2}\theta = 1 - \frac{49}{625} = \frac{576}{625}$।

**ধাপ ২:** দ্বিতীয় চতুর্ভাগে $x$ ঋণাত্মক, তাই $\cos\theta = -\frac{24}{25}$।

**ধাপ ৩:** $\tan\theta = \frac{\sin\theta}{\cos\theta} = -\frac{7}{24}$।`,
    },
    memoryAid: 'এক থেকে চার: সব, সাইন, ট্যান, কস ধনাত্মক (সঙ্গে তাদের উল্টোগুলো)।',
    lab: lab('ratio'),
  },
  {
    title: '৮.৪ বিভিন্ন কোণের ত্রিকোণমিতিক অনুপাত (Ratios of Allied Angles)',
    titleBangla: 'যেকোনো কোণকে সূক্ষ্মকোণে আনা',
    learningGoal: r`$-\theta$ এবং $n \times \frac{\pi}{2} \pm \theta$ আকারের কোণের অনুপাত সূক্ষ্মকোণের অনুপাতে প্রকাশ করতে পারবে।`,
    explanation: r`### ১. ঋণাত্মক কোণ
$\theta$ এর প্রান্তিক বাহুর বিন্দু $(x, y)$ হলে $-\theta$ এর বিন্দু $(x, -y)$, অর্থাৎ $x$-অক্ষে প্রতিফলন। তাই $\cos(-\theta) = \cos\theta$, কিন্তু $\sin(-\theta) = -\sin\theta$ ও $\tan(-\theta) = -\tan\theta$।

### ২. তিন ধাপের নিয়ম
1. কোণকে $n \times \frac{\pi}{2} \pm \theta$ আকারে লেখো, যেখানে $\theta$ সূক্ষ্মকোণ।
2. $n$ জোড় হলে অনুপাত একই থাকে। $n$ বিজোড় হলে $\sin \leftrightarrow \cos$, $\tan \leftrightarrow \cot$, $\sec \leftrightarrow \cosec$।
3. কোণটি কোন চতুর্ভাগে পড়ে দেখে **মূল অনুপাতের** চিহ্ন বসাও।

বিজোড় $n$ এ অনুপাত বদলায়, কারণ এক সমকোণ ঘুরলে $x$ ও $y$ স্থান বদল করে।

| কোণ | $\sin$ | $\cos$ | $\tan$ |
| :--- | :--- | :--- | :--- |
| $\frac{\pi}{2} - \theta$ | $\cos\theta$ | $\sin\theta$ | $\cot\theta$ |
| $\frac{\pi}{2} + \theta$ | $\cos\theta$ | $-\sin\theta$ | $-\cot\theta$ |
| $\pi - \theta$ | $\sin\theta$ | $-\cos\theta$ | $-\tan\theta$ |
| $\pi + \theta$ | $-\sin\theta$ | $-\cos\theta$ | $\tan\theta$ |
| $2\pi - \theta$ | $-\sin\theta$ | $\cos\theta$ | $-\tan\theta$ |

### ৩. যোগফল-গুণফলের কৌশল
পূরক কোণ জোড়া বানালে $\sin^{2}\alpha + \sin^{2}\left(\frac{\pi}{2} - \alpha\right) = 1$ এবং $\tan\alpha \tan\left(\frac{\pi}{2} - \alpha\right) = 1$ হয়। তাই লম্বা রাশিও ছোট হয়ে যায়।

### ৪. যেসব ভুল হয়
- পরিবর্তিত অনুপাতের চিহ্ন দেখা। চিহ্ন দেখতে হবে মূল অনুপাতের।
- $\frac{3\pi}{2}$ কে জোড় ভাবা; এখানে $n = 3$।
- $\sec(-\theta)$ কে $-\sec\theta$ লেখা।`,
    importantTerms: [
      { termBangla: 'পূরক কোণ', termEnglish: 'Complementary angles', definition: 'যে দুটি কোণের যোগফল এক সমকোণ।' },
      { termBangla: 'সম্পূরক কোণ', termEnglish: 'Supplementary angles', definition: 'যে দুটি কোণের যোগফল দুই সমকোণ।' },
      { termBangla: 'সূক্ষ্মকোণ', termEnglish: 'Acute angle', definition: 'শূন্য ডিগ্রির বড় ও এক সমকোণের ছোট কোণ।' },
    ],
    workedExample: {
      problem: r`$\cos\left(\frac{23\pi}{6}\right)$ এর মান নির্ণয় করো।`,
      stepByStepSolution: r`**ধাপ ১:** $\frac{23\pi}{6} = 4\pi - \frac{\pi}{6} = 8 \times \frac{\pi}{2} - \frac{\pi}{6}$।

**ধাপ ২:** $n = 8$ জোড়, তাই $\cos$ ই থাকবে।

**ধাপ ৩:** কোণটি চতুর্থ চতুর্ভাগে, সেখানে $\cos$ ধনাত্মক।

$$\cos\left(\frac{23\pi}{6}\right) = \cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$$`,
    },
    memoryAid: 'জোড়ে নাম থাকে, বিজোড়ে নাম পাল্টায়; চিহ্ন দেয় পুরোনো নাম।',
    lab: lab('allied'),
  },
  {
    title: '৮.৫ ত্রিকোণমিতিক সমীকরণ (Trigonometric Equations)',
    titleBangla: 'নির্দিষ্ট ব্যবধিতে কোণ খোঁজা',
    learningGoal: 'দেওয়া ব্যবধিতে সহজ ত্রিকোণমিতিক সমীকরণ সমাধান করতে এবং বাড়তি মান বাদ দিতে পারবে।',
    explanation: r`### ১. সমীকরণ আর অভেদ
অভেদ সব গ্রহণযোগ্য কোণে সত্য। **সমীকরণ** সত্য হয় কেবল কিছু কোণে। সেই কোণগুলো বের করাই সমাধান।

### ২. ধাপ
| ধাপ | কাজ |
| :--- | :--- |
| ১ | অভেদ দিয়ে সমীকরণকে একটি অনুপাতে আনো |
| ২ | উৎপাদকে ভেঙে অনুপাতের মান বের করো |
| ৩ | $-1$ থেকে $1$ এর বাইরের $\sin$ বা $\cos$ মান বাদ দাও |
| ৪ | চিহ্ন দেখে চতুর্ভাগ ঠিক করো ও ব্যবধির সব কোণ লেখো |
| ৫ | বর্গ করে থাকলে মূল সমীকরণে বসিয়ে যাচাই করো |

সূক্ষ্মকোণ $\alpha$ জানা থাকলে অন্য কোণগুলো হলো $\pi - \alpha$, $\pi + \alpha$, $2\pi - \alpha$।

### ৩. বর্গ করলে বাড়তি মান আসে কেন
$a = b$ থেকে $a^{2} = b^{2}$ পাওয়া যায়, কিন্তু $a^{2} = b^{2}$ এ $a = -b$ ও থাকতে পারে। তাই যাচাই দরকার।

### ৪. যেসব ভুল হয়
- দুই পাশ থেকে $\sin\theta$ কেটে দেওয়া। এতে $\sin\theta = 0$ এর সমাধানগুলো হারায়; সাধারণ উৎপাদক নাও।
- কেবল প্রথম চতুর্ভাগের কোণ লেখা।
- ব্যবধির প্রান্ত ($0$, $2\pi$) ধরা হবে কি না খেয়াল না করা।`,
    importantTerms: [
      { termBangla: 'ত্রিকোণমিতিক সমীকরণ', termEnglish: 'Trigonometric equation', definition: 'অজানা কোণের অনুপাত সম্বলিত সমীকরণ।' },
      { termBangla: 'ব্যবধি', termEnglish: 'Interval', definition: 'যে সীমার মধ্যে কোণের মান খুঁজতে হয়।' },
      { termBangla: 'অবান্তর মূল', termEnglish: 'Extraneous root', definition: 'বর্গ করা ইত্যাদির ফলে আসা মান যা মূল সমীকরণ মানে না।' },
    ],
    workedExample: {
      problem: r`সমাধান করো: $2\sin^{2}\theta - \sin\theta - 1 = 0$, যেখানে $0 < \theta < 2\pi$।`,
      stepByStepSolution: r`**ধাপ ১:** উৎপাদকে ভাঙি: $(2\sin\theta + 1)(\sin\theta - 1) = 0$।

**ধাপ ২:** $\sin\theta = 1$ হলে $\theta = \frac{\pi}{2}$।

**ধাপ ৩:** $\sin\theta = -\frac{1}{2}$ হলে কোণ তৃতীয় বা চতুর্থ চতুর্ভাগে: $\theta = \pi + \frac{\pi}{6} = \frac{7\pi}{6}$ এবং $2\pi - \frac{\pi}{6} = \frac{11\pi}{6}$।

**উত্তর:** $\theta = \frac{\pi}{2}, \frac{7\pi}{6}, \frac{11\pi}{6}$।`,
    },
    memoryAid: 'এক অনুপাত, উৎপাদক, চতুর্ভাগ, যাচাই।',
    lab: lab('equation'),
  },
];

export const topicsWithoutLab: number[] = [];

export const seedChapter = (prisma: PrismaClient) =>
  kit.seed(prisma, lessons, [...batch1, ...batch2], cqAnswers);
