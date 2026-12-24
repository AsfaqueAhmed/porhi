import type { PrismaClient } from '@prisma/client';
import { seedMathChapter, type MathLesson } from './math-chapter-builder';
import { mathChapter14QuestionsBatch1 } from './seed-math-chapter-14-questions';
import { mathChapter14QuestionsBatch2 } from './seed-math-chapter-14-questions-batch2';
import { mathChapter14CqAnswers } from './seed-math-chapter-14-cq-answers';
import { prepareMathQuestions } from './math-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter14AllQuestions = prepareMathQuestions(
  [...mathChapter14QuestionsBatch1, ...mathChapter14QuestionsBatch2],
  mathChapter14CqAnswers,
);

const lab = (tab: string) => `/uploads/interactive/similarity-symmetry-lab.html#tab=${tab}`;

const lessons: MathLesson[] = [
  {
    title: '১৪.১ অনুপাত ও জ্যামিতিক সমানুপাত (Ratio and Proportion)',
    titleBangla: 'অনুপাতের ধর্ম ও ত্রিভুজের ক্ষেত্রফলের অনুপাত',
    learningGoal: 'সমানুপাতের ধর্ম ব্যবহার করতে এবং সমান উচ্চতা বা সমান ভূমির ত্রিভুজের ক্ষেত্রফল তুলনা করতে পারবে।',
    explanation: r`### ১. অনুপাত
একই জাতীয় দুটি রাশিকে **একই এককে** মেপে ভাগ করলে অনুপাত পাওয়া যায়। অনুপাতের কোনো একক নেই। দুটি অনুপাত সমান হলে চারটি রাশি **সমানুপাতী**।

### ২. সমানুপাতের ধর্ম
$a : b = c : d$ হলে (কোনো হর শূন্য নয়):
| নাম | ফল |
| :--- | :--- |
| ব্যস্তকরণ | $b : a = d : c$ |
| একান্তরকরণ | $a : c = b : d$ |
| আড়গুণন | $ad = bc$ |
| যোজন | $(a+b) : b = (c+d) : d$ |
| বিয়োজন | $(a-b) : b = (c-d) : d$ |
| যোজন-বিয়োজন | $\frac{a+b}{a-b} = \frac{c+d}{c-d}$, যখন $a \ne b$ |

একান্তরকরণে চারটি রাশিই একই জাতীয় হতে হয়।

### ৩. ত্রিভুজের ক্ষেত্রফলের অনুপাত
ক্ষেত্রফল $= \frac{1}{2} \times$ ভূমি $\times$ উচ্চতা। তাই:
- **উচ্চতা সমান** হলে ক্ষেত্রফলের অনুপাত = ভূমির অনুপাত।
- **ভূমি সমান** হলে ক্ষেত্রফলের অনুপাত = উচ্চতার অনুপাত।

পরের সব উপপাদ্যের ভিত্তি এই দুটি কথা।

### ৪. পরীক্ষায় যেসব ভুল হয়
- সে.মি. ও মিটার মিশিয়ে অনুপাত নেওয়া।
- অনুপাতের ক্রম উল্টে লেখা।
- উচ্চতা সমান না হলেও ভূমির অনুপাত বসানো।`,
    importantTerms: [
      { termBangla: 'অনুপাত', termEnglish: 'Ratio', definition: 'একই এককে মাপা দুটি সমজাতীয় রাশির ভাগফল।' },
      { termBangla: 'সমানুপাত', termEnglish: 'Proportion', definition: 'দুটি অনুপাতের সমতা।' },
      { termBangla: 'উচ্চতা', termEnglish: 'Altitude', definition: 'শীর্ষ থেকে ভূমির উপর লম্ব দূরত্ব।' },
    ],
    workedExample: {
      problem: r`$\triangle ABC$ এর $BC$ বাহুর উপর $D$ এমন যে $BD = 3$ সে.মি., $DC = 5$ সে.মি.। $\triangle ABD$ এর ক্ষেত্রফল $12$ বর্গ সে.মি. হলে $\triangle ABC$ এর ক্ষেত্রফল কত?`,
      stepByStepSolution: r`১. $\triangle ABD$ ও $\triangle ADC$ এর উচ্চতা একই।
২. তাই $\triangle ABD : \triangle ADC = 3 : 5$।
৩. $\triangle ADC = 12 \times \frac{5}{3} = 20$ বর্গ সে.মি.।
৪. $\triangle ABC = 12 + 20 = 32$ বর্গ সে.মি.।`,
    },
    memoryAid: 'যেটা সমান সেটা কাটা যায়, যেটা আলাদা সেটাই অনুপাত ঠিক করে।',
    interactiveWidgetUrl: lab('ratio'),
  },
  {
    title: '১৪.২ সমান্তরাল রেখা ও কোণের সমদ্বিখণ্ডক (Proportional Division)',
    titleBangla: 'ত্রিভুজের বাহু কোন অনুপাতে ভাগ হয়',
    learningGoal: 'বাহুর সমান্তরাল রেখা ও কোণের সমদ্বিখণ্ডকের উপপাদ্য প্রমাণ ও প্রয়োগ করতে পারবে।',
    explanation: r`### ১. সমান্তরাল রেখার উপপাদ্য
ত্রিভুজের এক বাহুর সমান্তরাল রেখা অপর দুই বাহুকে (বা তাদের বর্ধিতাংশকে) সমান অনুপাতে ভাগ করে।

**দেওয়া:** $\triangle ABC$ এ $DE \parallel BC$। **প্রমাণ করতে হবে:** $AD : DB = AE : EC$।
**অঙ্কন:** $B, E$ ও $C, D$ যোগ করি।
**প্রমাণ:** সমান উচ্চতা থেকে $\triangle ADE : \triangle BDE = AD : DB$ এবং $\triangle ADE : \triangle CDE = AE : EC$। আবার $\triangle BDE = \triangle CDE$, কারণ ভূমি $DE$ একই এবং দুটিই একই সমান্তরালযুগলের মধ্যে। তাই অনুপাত দুটি সমান।

**বিপরীতও সত্য:** দুই বাহু সমান অনুপাতে ভাগ হলে রেখাটি তৃতীয় বাহুর সমান্তরাল।

### ২. কোণের অন্তঃসমদ্বিখণ্ডক
$AD$, $\angle A$ কে সমদ্বিখণ্ডিত করে $BC$ কে $D$ তে ছেদ করলে $BD : DC = AB : AC$।

**প্রমাণের মূল ভাবনা:** $C$ দিয়ে $DA$ এর সমান্তরাল টেনে বর্ধিত $BA$ এর সাথে $E$ তে মেলাও। অনুরূপ ও একান্তর কোণ থেকে $AE = AC$। এরপর সমান্তরালের উপপাদ্য। বিপরীত কথাটিও সত্য।

### ৩. সূত্র এক নজরে
| অবস্থা | সম্পর্ক |
| :--- | :--- |
| $DE \parallel BC$ | $\frac{AD}{DB} = \frac{AE}{EC}$, $\frac{AB}{AD} = \frac{AC}{AE}$ |
| মধ্যবিন্দু দিয়ে সমান্তরাল | তৃতীয় বাহু সমদ্বিখণ্ডিত |
| $\angle A$ এর সমদ্বিখণ্ডক | $\frac{BD}{DC} = \frac{AB}{AC}$ |

### ৪. পরীক্ষায় যেসব ভুল হয়
- অংশ ($DB$) আর পুরো বাহু ($AB$) গুলিয়ে ফেলা।
- $BD : DC = AC : AB$ লেখা।
- সমদ্বিখণ্ডক বিপরীত বাহুকে সবসময় মাঝখানে ভাগ করে ভাবা।`,
    importantTerms: [
      { termBangla: 'অন্তর্বিভক্তি', termEnglish: 'Internal Division', definition: 'রেখাংশের ভেতরের বিন্দু দিয়ে ভাগ করা।' },
      { termBangla: 'সমদ্বিখণ্ডক', termEnglish: 'Bisector', definition: 'যে রেখা কোণ বা রেখাংশকে সমান দুই ভাগ করে।' },
      { termBangla: 'বিপরীত প্রতিজ্ঞা', termEnglish: 'Converse', definition: 'শর্ত ও সিদ্ধান্ত অদলবদল করা উক্তি।' },
    ],
    workedExample: {
      problem: r`$\triangle ABC$ এ $AB = 12$, $AC = 8$, $BC = 10$ সে.মি.। $\angle A$ এর সমদ্বিখণ্ডক $BC$ কে $D$ তে ছেদ করে। $BD$ ও $DC$ নির্ণয় করো।`,
      stepByStepSolution: r`১. $BD : DC = AB : AC = 12 : 8 = 3 : 2$।
২. মোট ভাগ $5$, প্রতি ভাগ $10 \div 5 = 2$ সে.মি.।
৩. $BD = 6$ সে.মি. এবং $DC = 4$ সে.মি.।`,
    },
    memoryAid: 'সমান্তরাল রেখা দুই বাহু একই ছাঁদে কাটে; সমদ্বিখণ্ডক বড় বাহুর দিকে বড় টুকরো দেয়।',
    interactiveWidgetUrl: lab('parallel'),
  },
  {
    title: '১৪.৩ সদৃশ বহুভুজ ও সদৃশ ত্রিভুজ (Similarity)',
    titleBangla: 'একই আকৃতি, ভিন্ন মাপ',
    learningGoal: 'সদৃশতার শর্ত চিনতে এবং সদৃশ ত্রিভুজ থেকে অজানা দৈর্ঘ্য বের করতে পারবে।',
    explanation: r`### ১. সদৃশকোণী ও সদৃশ
দুটি বহুভুজের অনুরূপ কোণ সমান হলে তারা **সদৃশকোণী**। কোণ সমান এবং অনুরূপ বাহুর অনুপাতও সমান হলে **সদৃশ**। আয়ত ও বর্গ সদৃশকোণী, কিন্তু সাধারণত সদৃশ নয়। ত্রিভুজে একটি শর্ত সত্য হলে অন্যটিও সত্য হয়। সব সর্বসম চিত্র সদৃশ, কিন্তু সব সদৃশ চিত্র সর্বসম নয়।

### ২. সদৃশতার তিনটি পথ
| শর্ত | কী লাগে |
| :--- | :--- |
| কোণ-কোণ | দুই জোড়া কোণ সমান |
| বাহু-বাহু-বাহু | তিন জোড়া বাহু সমানুপাতিক |
| বাহু-কোণ-বাহু | এক জোড়া কোণ সমান ও সংলগ্ন বাহু সমানুপাতিক |

### ৩. সদৃশকোণী হলে বাহু সমানুপাতিক (প্রমাণ)
**দেওয়া:** $\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$। **প্রমাণ করতে হবে:** $\frac{AB}{DE} = \frac{AC}{DF} = \frac{BC}{EF}$।
**অঙ্কন:** অনুরূপ বাহু অসমান ধরে ($AB > DE$) $AB$ থেকে $AP = DE$ ও $AC$ থেকে $AQ = DF$ কেটে $P, Q$ যোগ করি।
**প্রমাণ:** $\triangle APQ \cong \triangle DEF$, তাই $\angle APQ = \angle E = \angle B$, ফলে $PQ \parallel BC$। অতএব $\frac{AB}{AP} = \frac{AC}{AQ}$, অর্থাৎ $\frac{AB}{DE} = \frac{AC}{DF}$। একইভাবে $\frac{AB}{DE} = \frac{BC}{EF}$।

### ৪. পরীক্ষায় যেসব ভুল হয়
- শীর্ষের ক্রম না মিলিয়ে বাহুর অনুপাত লেখা।
- কোণটি দুই বাহুর অন্তর্ভুক্ত না হলেও বাহু-কোণ-বাহু ধরা।
- সমান সংখ্যা যোগ করলেও আকৃতি একই থাকবে ভাবা।`,
    importantTerms: [
      { termBangla: 'সদৃশ', termEnglish: 'Similar', definition: 'কোণ সমান ও অনুরূপ বাহুর অনুপাত সমান এমন চিত্র।' },
      { termBangla: 'সদৃশকোণী', termEnglish: 'Equiangular', definition: 'অনুরূপ কোণগুলো সমান এমন চিত্র।' },
      { termBangla: 'অনুরূপ বাহু', termEnglish: 'Corresponding Sides', definition: 'সমান কোণের বিপরীত বাহুর জোড়া।' },
    ],
    workedExample: {
      problem: r`$\triangle ABC$ ও $\triangle DEF$ সদৃশ (শীর্ষ এই ক্রমে অনুরূপ)। $AB = 4$, $BC = 6$, $CA = 5$ সে.মি. ও $DE = 10$ সে.মি. হলে $EF$ ও $FD$ কত?`,
      stepByStepSolution: r`১. অনুপাত $DE : AB = 10 : 4 = 2.5$।
২. $EF = 6 \times 2.5 = 15$ সে.মি.।
৩. $FD = 5 \times 2.5 = 12.5$ সে.মি.।`,
    },
    memoryAid: 'সদৃশ মানে ফটোর বড়-ছোট কপি: কোণ বদলায় না, সব বাহু একই গুণে বাড়ে।',
    interactiveWidgetUrl: lab('similar'),
  },
  {
    title: '১৪.৪ সদৃশ ত্রিভুজের ক্ষেত্রফল ও রেখাংশের বিভক্তি (Areas and Division)',
    titleBangla: 'ক্ষেত্রফল বাহুর বর্গে, আর রেখাংশ ভাগের অঙ্কন',
    learningGoal: 'সদৃশ ত্রিভুজের ক্ষেত্রফল তুলনা করতে এবং রেখাংশকে নির্দিষ্ট অনুপাতে ভাগ করতে পারবে।',
    explanation: r`### ১. ক্ষেত্রফলের উপপাদ্য
দুটি সদৃশ ত্রিভুজের ক্ষেত্রফলের অনুপাত অনুরূপ বাহুর **বর্গের** অনুপাতের সমান।

**দেওয়া:** $\triangle ABC$ ও $\triangle DEF$ সদৃশ। **প্রমাণ করতে হবে:** $\triangle ABC : \triangle DEF = BC^2 : EF^2$।
**অঙ্কন:** $AG \perp BC$ ও $DH \perp EF$ আঁকি।
**প্রমাণ:** $\triangle ABG$ ও $\triangle DEH$ সদৃশ, তাই $\frac{AG}{DH} = \frac{AB}{DE} = \frac{BC}{EF}$। অতএব $\frac{\triangle ABC}{\triangle DEF} = \frac{BC}{EF} \times \frac{AG}{DH} = \frac{BC^2}{EF^2}$।

| বাহুর অনুপাত | পরিসীমার অনুপাত | ক্ষেত্রফলের অনুপাত |
| :--- | :--- | :--- |
| $1 : 2$ | $1 : 2$ | $1 : 4$ |
| $2 : 3$ | $2 : 3$ | $4 : 9$ |
| $3 : 5$ | $3 : 5$ | $9 : 25$ |

### ২. রেখাংশকে $m : n$ অনুপাতে ভাগ ($m, n$ স্বাভাবিক সংখ্যা)
1. $A$ বিন্দুতে কোণ করে $AX$ রশ্মি আঁকো।
2. $AX$ থেকে পরপর $AE = m$ ও $EC = n$ কাটো।
3. $C, B$ যোগ করো।
4. $E$ দিয়ে $CB$ এর সমান্তরাল টানো; সেটি $AB$ কে $D$ তে ছেদ করে।

সমান্তরালের উপপাদ্যে $AD : DB = AE : EC = m : n$।

### ৩. পরীক্ষায় যেসব ভুল হয়
- ক্ষেত্রফলে বাহুর অনুপাত বর্গ না করা।
- ক্ষেত্রফল থেকে বাহু চাইলে বর্গমূল না নেওয়া।
- $m : n$ ভাগে $AD = \frac{m}{n} AB$ লেখা; সঠিক হলো $\frac{m}{m+n} AB$।`,
    importantTerms: [
      { termBangla: 'ক্ষেত্রফলের অনুপাত', termEnglish: 'Area Ratio', definition: 'সদৃশ ত্রিভুজে অনুরূপ বাহুর বর্গের অনুপাত।' },
      { termBangla: 'সম্পাদ্য', termEnglish: 'Construction', definition: 'স্কেল ও কম্পাস দিয়ে চাহিদামতো অঙ্কন।' },
      { termBangla: 'অতিভুজ', termEnglish: 'Hypotenuse', definition: 'সমকোণের বিপরীত বাহু।' },
    ],
    workedExample: {
      problem: r`দুটি সদৃশ ত্রিভুজের অনুরূপ বাহু $5$ ও $8$ সে.মি.। ছোটটির ক্ষেত্রফল $75$ বর্গ সে.মি. হলে বড়টির কত?`,
      stepByStepSolution: r`১. ক্ষেত্রফলের অনুপাত $5^2 : 8^2 = 25 : 64$।
২. বড় ক্ষেত্রফল $= 75 \times \frac{64}{25}$।
৩. উত্তর $192$ বর্গ সে.মি.।`,
    },
    memoryAid: 'বাহু এক মাপে বাড়ে, ক্ষেত্রফল বাড়ে তার বর্গে।',
    interactiveWidgetUrl: lab('area'),
  },
  {
    title: '১৪.৫ রেখা ও ঘূর্ণন প্রতিসমতা (Symmetry)',
    titleBangla: 'ভাঁজে মেলা আর ঘুরিয়ে মেলা',
    learningGoal: 'চিত্রের প্রতিসাম্য রেখা, ঘূর্ণন কেন্দ্র, ঘূর্ণন কোণ ও মাত্রা নির্ণয় করতে পারবে।',
    explanation: r`### ১. রেখা প্রতিসমতা
যে রেখা বরাবর ভাঁজ করলে চিত্রের দুই অংশ পুরো মিলে যায়, সেটি **প্রতিসাম্য রেখা**। একে প্রতিফলন প্রতিসমতাও বলে, কারণ এক অংশ অন্যটির আয়না-ছবি।

### ২. ঘূর্ণন প্রতিসমতা
একটি স্থির বিন্দুর (ঘূর্ণন কেন্দ্র) চারদিকে ঘোরালে চিত্রটি আগের মতো দেখালে ঘূর্ণন প্রতিসমতা আছে। এক পূর্ণ পাকে ($360^\circ$) যতবার মেলে, সেটিই **মাত্রা**। ক্ষুদ্রতম ঘূর্ণন কোণ $= 360^\circ \div$ মাত্রা। ঘড়ির কাঁটার বিপরীত দিককে ধনাত্মক ধরা হয়। প্রতিটি চিত্রের অন্তত ১ মাত্রা আছে।

### ৩. পরিচিত চিত্র
| চিত্র | প্রতিসাম্য রেখা | ঘূর্ণন মাত্রা |
| :--- | :--- | :--- |
| বিষমবাহু ত্রিভুজ | ০ | ১ |
| সমদ্বিবাহু (সমবাহু নয়) ত্রিভুজ | ১ | ১ |
| সমবাহু ত্রিভুজ | ৩ | ৩ |
| আয়ত (বর্গ নয়) | ২ | ২ |
| রম্বস (বর্গ নয়) | ২ | ২ |
| বর্গ | ৪ | ৪ |
| সুষম $n$ ভুজ | $n$ | $n$ |
| বৃত্ত | অসংখ্য | অসীম |

### ৪. পরীক্ষায় যেসব ভুল হয়
- আয়তের কর্ণকে প্রতিসাম্য রেখা ভাবা।
- সামান্তরিকের রেখা প্রতিসমতা আছে ভাবা।
- অন্তঃকোণকে ঘূর্ণন কোণ লেখা।`,
    importantTerms: [
      { termBangla: 'প্রতিসাম্য রেখা', termEnglish: 'Line of Symmetry', definition: 'যে রেখায় ভাঁজ করলে দুই অংশ মেলে।' },
      { termBangla: 'ঘূর্ণন কেন্দ্র', termEnglish: 'Centre of Rotation', definition: 'যে স্থির বিন্দুর চারদিকে চিত্র ঘোরে।' },
      { termBangla: 'ঘূর্ণন মাত্রা', termEnglish: 'Order of Rotation', definition: 'এক পূর্ণ পাকে চিত্র যতবার নিজের সাথে মেলে।' },
    ],
    workedExample: {
      problem: 'সুষম অষ্টভুজের প্রতিসাম্য রেখার সংখ্যা, ঘূর্ণন মাত্রা ও ক্ষুদ্রতম ঘূর্ণন কোণ নির্ণয় করো।',
      stepByStepSolution: r`১. বাহু $n = 8$।
২. প্রতিসাম্য রেখা $8$টি: ৪টি বিপরীত শীর্ষ দিয়ে, ৪টি বিপরীত বাহুর মধ্যবিন্দু দিয়ে।
৩. মাত্রা $8$।
৪. ক্ষুদ্রতম কোণ $360^\circ \div 8 = 45^\circ$।`,
    },
    memoryAid: 'ভাঁজে মিললে রেখা, ঘুরিয়ে মিললে ঘূর্ণন।',
    interactiveWidgetUrl: lab('symmetry'),
  },
];

export async function seedMathChapter14(prisma: PrismaClient) {
  await seedMathChapter(
    prisma,
    14,
    'চতুর্দশ অধ্যায়: অনুপাত, সদৃশতা ও প্রতিসমতা (Ratio, Similarity and Symmetry)',
    lessons,
    mathChapter14AllQuestions,
  );
}
