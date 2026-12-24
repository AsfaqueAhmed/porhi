import { PrismaClient } from '@prisma/client';
import { seedMathChapter, type MathLesson } from './math-chapter-builder';
import { mathChapter15QuestionsBatch1 } from './seed-math-chapter-15-questions';
import { mathChapter15QuestionsBatch2 } from './seed-math-chapter-15-questions-batch2';
import { mathChapter15CqAnswers } from './seed-math-chapter-15-cq-answers';
import { prepareMathQuestions } from './math-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter15AllQuestions = prepareMathQuestions(
  [...mathChapter15QuestionsBatch1, ...mathChapter15QuestionsBatch2],
  mathChapter15CqAnswers,
);

const lab = (tab: string) => `/uploads/interactive/area-theorem-lab.html#tab=${tab}`;

export const lessons: MathLesson[] = [
  {
    title: '১৫.১ ক্ষেত্রফল ও ত্রিভুজক্ষেত্র (Area and Triangular Regions)',
    titleBangla: 'একই ভূমি, একই সমান্তরাল, একই ক্ষেত্রফল',
    learningGoal: 'ক্ষেত্রফলের ধারণা ব্যাখ্যা করতে এবং একই ভূমি ও সমান্তরাল রেখার ত্রিভুজের উপপাদ্য প্রমাণ ও প্রয়োগ করতে পারবে।',
    explanation: r`### ১. ক্ষেত্রফল
সীমাবদ্ধ সমতল অংশের পরিমাপই **ক্ষেত্রফল**, একক বর্গ একক। আয়তক্ষেত্রে দৈর্ঘ্য $a$, প্রস্থ $b$ হলে ক্ষেত্রফল $ab$; বর্গক্ষেত্রে $a^{2}$।

সর্বসম ত্রিভুজের ক্ষেত্রফল সমান। কিন্তু ক্ষেত্রফল সমান হলেই ত্রিভুজ দুটি সর্বসম হয় না।

### ২. মূল উপপাদ্য
**একই ভূমির ওপর এবং একই সমান্তরাল রেখাযুগলের মধ্যে অবস্থিত সকল ত্রিভুজক্ষেত্রের ক্ষেত্রফল সমান।**

**প্রদত্ত:** $\triangle ABC$ ও $\triangle DBC$ এর ভূমি $BC$ এবং $AD \parallel BC$।

**প্রমাণ করতে হবে:** $\triangle ABC = \triangle DBC$।

**অঙ্কন:** $B$ ও $C$ বিন্দুতে $BC$ এর ওপর লম্ব $BE$ ও $CF$ টানি, যা $AD$ রেখাকে $E$ ও $F$ বিন্দুতে ছেদ করে।

**প্রমাণ:** $EBCF$ আয়ত, তাই $BE = CF$। এখন $\triangle ABC = \frac{1}{2} \times BC \times BE$ এবং $\triangle DBC = \frac{1}{2} \times BC \times CF$। অতএব দুটি সমান।

বিপরীতভাবে, একই ভূমির একই পাশের ত্রিভুজগুলোর ক্ষেত্রফল সমান হলে তারা একই সমান্তরাল রেখাযুগলের মধ্যে থাকে।

### ৩. কাজের ফল
| অবস্থা | ক্ষেত্রফলের সম্পর্ক |
| :--- | :--- |
| $AD$ মধ্যমা | $\triangle ABD = \triangle ADC$ |
| $D$, $BC$ এর ওপর বিন্দু | $\triangle ABD : \triangle ADC = BD : DC$ |
| $AB$, $AC$ এর মধ্যবিন্দু $X$, $Y$ | $\triangle AXY = \frac{1}{4} \triangle ABC$ |

### ৪. পরীক্ষায় যেসব ভুল হয়
- হেলানো বাহুকে উচ্চতা ধরা। উচ্চতা সবসময় ভূমির ওপর লম্ব দূরত্ব।
- “ক্ষেত্রফল সমান, তাই সর্বসম” লেখা।
- ত্রিভুজের সূত্রে $\frac{1}{2}$ ভুলে যাওয়া।`,
    importantTerms: [
      { termBangla: 'ক্ষেত্রফল', termEnglish: 'Area', definition: 'সীমাবদ্ধ সমতল ক্ষেত্রের পরিমাপ।' },
      { termBangla: 'উচ্চতা', termEnglish: 'Height', definition: 'শীর্ষ থেকে ভূমি বা তার বর্ধিতাংশের লম্ব দূরত্ব।' },
      { termBangla: 'মধ্যমা', termEnglish: 'Median', definition: 'শীর্ষ থেকে বিপরীত বাহুর মধ্যবিন্দু পর্যন্ত রেখাংশ।' },
    ],
    workedExample: {
      problem: r`$\triangle ABC$ এর ভূমি $BC = 16$ সে.মি. ও উচ্চতা 9 সে.মি.। $D$, $BC$ এর মধ্যবিন্দু এবং $E$, $AC$ এর মধ্যবিন্দু। $\triangle ADE$ এর ক্ষেত্রফল কত?`,
      stepByStepSolution: r`১. $\triangle ABC = \frac{1}{2} \times 16 \times 9 = 72$ বর্গ সে.মি.।
২. $AD$ মধ্যমা, তাই $\triangle ADC = \frac{72}{2} = 36$ বর্গ সে.মি.।
৩. $\triangle ADC$ এ $DE$ মধ্যমা, তাই $\triangle ADE = \frac{36}{2} = 18$ বর্গ সে.মি.।`,
    },
    memoryAid: 'ভূমি এক, সমান্তরাল এক, তো ক্ষেত্রফলও এক।',
    interactiveWidgetUrl: lab('triangle'),
  },
  {
    title: '১৫.২ সামান্তরিকক্ষেত্রের ক্ষেত্রফল (Area of Parallelograms)',
    titleBangla: 'সামান্তরিক, ত্রিভুজ ও কর্ণের ভাগ',
    learningGoal: 'সামান্তরিকের ক্ষেত্রফলের উপপাদ্য প্রমাণ করতে এবং ত্রিভুজের সাথে সম্পর্ক ব্যবহার করতে পারবে।',
    explanation: r`### ১. উপপাদ্য
**একই ভূমির ওপর এবং একই সমান্তরাল রেখাযুগলের মধ্যে অবস্থিত সামান্তরিকক্ষেত্রসমূহের ক্ষেত্রফল সমান।**

**প্রদত্ত:** $ABCD$ ও $ABEF$ এর ভূমি $AB$ এবং $C, D, E, F$ বিন্দুগুলো $AB$ এর সমান্তরাল একই রেখায়।

**প্রমাণ করতে হবে:** দুটির ক্ষেত্রফল সমান।

**অঙ্কন:** $A, C$ এবং $A, E$ যোগ করি।

**প্রমাণ:** $\triangle ABC = \triangle ABE$ (একই ভূমি, একই সমান্তরাল)। কর্ণ সামান্তরিককে সমান দুভাগ করে, তাই $ABCD = 2 \triangle ABC$ ও $ABEF = 2 \triangle ABE$। অতএব $ABCD = ABEF$।

### ২. সূত্র ও সম্পর্ক
| ক্ষেত্র | ক্ষেত্রফল |
| :--- | :--- |
| সামান্তরিক | ভূমি × উচ্চতা |
| একই ভূমি ও সমান্তরালের ত্রিভুজ | সামান্তরিকের অর্ধেক |
| কর্ণদ্বয়ে গঠিত প্রতিটি ত্রিভুজ | সামান্তরিকের এক-চতুর্থাংশ |
| ট্রাপিজিয়াম | $\frac{1}{2}$ × (সমান্তরাল বাহুদ্বয়ের যোগফল) × উচ্চতা |

### ৩. অভ্যন্তরের বিন্দু
$ABCD$ সামান্তরিকের ভেতরে যেকোনো $P$ এর জন্য $\triangle PAB + \triangle PCD$ হলো সামান্তরিকের অর্ধেক।

### ৪. পরীক্ষায় যেসব ভুল হয়
- ক্ষেত্রফল সমান দেখে পরিসীমাও সমান ভাবা। হেলানো সামান্তরিকের পরিসীমা আয়তের চেয়ে বড়।
- দুটি সন্নিহিত বাহু সরাসরি গুণ করা, যা কেবল আয়তে খাটে।`,
    importantTerms: [
      { termBangla: 'সামান্তরিক', termEnglish: 'Parallelogram', definition: 'যে চতুর্ভুজের বিপরীত বাহুগুলো সমান্তরাল।' },
      { termBangla: 'কর্ণ', termEnglish: 'Diagonal', definition: 'বিপরীত শীর্ষ দুটির সংযোজক রেখাংশ।' },
      { termBangla: 'ট্রাপিজিয়াম', termEnglish: 'Trapezium', definition: 'যে চতুর্ভুজের এক জোড়া বিপরীত বাহু সমান্তরাল।' },
    ],
    workedExample: {
      problem: r`$ABCD$ সামান্তরিকের $AB = 15$ সে.মি., $AD = 8$ সে.মি. এবং $\angle A = 30^\circ$। $CD$ এর ওপর $E$ যেকোনো বিন্দু। $\triangle ABE$ এর ক্ষেত্রফল কত?`,
      stepByStepSolution: r`১. $AB$ এর ওপর উচ্চতা $= 8 \sin 30^\circ = 4$ সে.মি.।
২. সামান্তরিকের ক্ষেত্রফল $= 15 \times 4 = 60$ বর্গ সে.মি.।
৩. $\triangle ABE$ একই ভূমি ও একই সমান্তরালের মধ্যে, তাই ক্ষেত্রফল $\frac{60}{2} = 30$ বর্গ সে.মি.।`,
    },
    memoryAid: 'সামান্তরিক পুরো, ত্রিভুজ আধা, দুই কর্ণে সিকি।',
    interactiveWidgetUrl: lab('parallelogram'),
  },
  {
    title: '১৫.৩ পিথাগোরাসের উপপাদ্য (Theorem of Pythagoras)',
    titleBangla: 'ক্ষেত্রফল দিয়ে অতিভুজের সম্পর্ক',
    learningGoal: 'ক্ষেত্রফলের সাহায্যে পিথাগোরাসের উপপাদ্য প্রমাণ করতে এবং সমস্যা সমাধানে প্রয়োগ করতে পারবে।',
    explanation: r`### ১. উপপাদ্য
সমকোণী ত্রিভুজের অতিভুজের ওপর অঙ্কিত বর্গক্ষেত্রের ক্ষেত্রফল অপর দুই বাহুর ওপর অঙ্কিত বর্গক্ষেত্রদ্বয়ের ক্ষেত্রফলের সমষ্টির সমান।

**প্রদত্ত:** $\triangle ABC$ এ $\angle ACB = 90^\circ$।

**প্রমাণ করতে হবে:** $AB^{2} = AC^{2} + BC^{2}$।

**অঙ্কন:** তিন বাহুর ওপর বাইরের দিকে $ABED$, $ACGF$, $BCHK$ বর্গক্ষেত্র আঁকি। $C$ দিয়ে $CL \parallel AD$ টানি, যা $AB$ কে $M$ ও $DE$ কে $L$ বিন্দুতে ছেদ করে। $C, D$ ও $B, F$ যোগ করি।

**প্রমাণ:**
১. $CA = AF$, $AD = AB$ এবং $\angle CAD = \angle BAF$, তাই $\triangle CAD \cong \triangle BAF$।
২. আয়ত $ADLM = 2 \triangle CAD$ (একই ভূমি $AD$, একই সমান্তরাল)।
৩. $\angle ACB + \angle ACG = 90^\circ + 90^\circ = 180^\circ$, তাই $B, C, G$ একই সরলরেখায় এবং $BG \parallel AF$। অতএব বর্গ $ACGF = 2 \triangle BAF$ (একই ভূমি $AF$, একই সমান্তরাল)।
৪. তাই আয়ত $ADLM$ = বর্গ $ACGF$। একইভাবে আয়ত $BELM$ = বর্গ $BCHK$।
৫. দুই আয়ত যোগ করলে $AB^{2} = AC^{2} + BC^{2}$।

### ২. সম্পর্কিত ফল
| $\angle C$ | সম্পর্ক ($AD$, $BC$ রেখার ওপর লম্ব) |
| :--- | :--- |
| সমকোণ | $AB^{2} = AC^{2} + BC^{2}$ |
| স্থূলকোণ | $AB^{2} = AC^{2} + BC^{2} + 2BC \cdot CD$ |
| সূক্ষ্মকোণ | $AB^{2} = AC^{2} + BC^{2} - 2BC \cdot CD$ |

### ৩. পরীক্ষায় যেসব ভুল হয়
- অতিভুজ চিনতে ভুল করা। অতিভুজ সমকোণের বিপরীত বাহু।
- $\sqrt{a^{2} + b^{2}} = a + b$ লেখা।
- বর্গমূল নিতে ভুলে যাওয়া।`,
    importantTerms: [
      { termBangla: 'অতিভুজ', termEnglish: 'Hypotenuse', definition: 'সমকোণের বিপরীত বাহু, ত্রিভুজের বৃহত্তম বাহু।' },
      { termBangla: 'সমকোণী ত্রিভুজ', termEnglish: 'Right Triangle', definition: r`যে ত্রিভুজের একটি কোণ $90^\circ$।` },
      { termBangla: 'উপপাদ্য', termEnglish: 'Theorem', definition: 'যুক্তি দিয়ে প্রমাণিত গাণিতিক উক্তি।' },
    ],
    workedExample: {
      problem: r`$\triangle ABC$ এ $\angle A = 90^\circ$, $AB = 7$ সে.মি. ও $AC = 24$ সে.মি.। অতিভুজ এবং তার ওপর $A$ থেকে উচ্চতা নির্ণয় করো।`,
      stepByStepSolution: r`১. $BC^{2} = 7^{2} + 24^{2} = 49 + 576 = 625$।
২. $BC = 25$ সে.মি.।
৩. ক্ষেত্রফল $= \frac{1}{2} \times 7 \times 24 = 84$ বর্গ সে.মি.।
৪. $\frac{1}{2} \times 25 \times h = 84$, তাই $h = \frac{168}{25} = 6.72$ সে.মি.।`,
    },
    memoryAid: 'ছোট দুই বর্গ মিলে বড় বর্গ।',
    interactiveWidgetUrl: lab('pythagoras'),
  },
  {
    title: '১৫.৪ ক্ষেত্রফল সম্পর্কিত সম্পাদ্য (Constructions)',
    titleBangla: 'সমান ক্ষেত্রফলের ত্রিভুজ ও সামান্তরিক আঁকা',
    learningGoal: 'ত্রিভুজ ও চতুর্ভুজের সমান ক্ষেত্রফলের সামান্তরিক ও ত্রিভুজ আঁকতে এবং অঙ্কনের যথার্থতা প্রমাণ করতে পারবে।',
    explanation: r`### ১. তিনটি সম্পাদ্য
| দেওয়া আছে | আঁকতে হবে | মূল কৌশল |
| :--- | :--- | :--- |
| $\triangle ABC$, $\angle x$ | সমান সামান্তরিক | ভূমি $BC$ সমদ্বিখণ্ডন |
| চতুর্ভুজ $ABCD$ | সমান ত্রিভুজ | কর্ণের সমান্তরাল রেখা |
| চতুর্ভুজ, $\angle x$ | সমান সামান্তরিক | আগে ত্রিভুজ, পরে সামান্তরিক |

### ২. ত্রিভুজের সমান সামান্তরিক
$BC$ এর মধ্যবিন্দু $E$ নিয়ে $\angle CEF = \angle x$ আঁকি। $A$ দিয়ে $BC$ এর সমান্তরাল রেখা $EF$ কে $F$ তে ছেদ করে। $C$ দিয়ে $EF$ এর সমান্তরাল রেখা ওই রেখাকে $G$ তে ছেদ করে। $ECGF$ নির্ণেয় সামান্তরিক।

**প্রমাণ:** $ECGF = 2 \triangle AEC = \triangle ABC$।

### ৩. চতুর্ভুজের সমান ত্রিভুজ
$B, D$ যোগ করি। $C$ দিয়ে $CE \parallel DB$ টানি, যা $AB$ এর বর্ধিতাংশকে $E$ তে ছেদ করে। তাহলে $\triangle ADE$ নির্ণেয় ত্রিভুজ।

**প্রমাণ:** $\triangle BDC = \triangle BDE$। উভয় পাশে $\triangle ABD$ যোগ করলে $ABCD = \triangle ADE$।

### ৪. পরীক্ষায় যেসব ভুল হয়
- অঙ্কনের চিহ্ন (বৃত্তচাপ) মুছে ফেলা।
- সামান্তরিকের ভূমি $BC$ এর পুরোটা নেওয়া, এতে ক্ষেত্রফল দ্বিগুণ হয়।
- বিবরণ লিখে প্রমাণ বাদ দেওয়া।`,
    importantTerms: [
      { termBangla: 'সম্পাদ্য', termEnglish: 'Construction', definition: 'শর্ত মেনে জ্যামিতিক চিত্র আঁকার সমস্যা।' },
      { termBangla: 'সমদ্বিখণ্ডন', termEnglish: 'Bisection', definition: 'সমান দুই অংশে ভাগ করা।' },
      { termBangla: 'বর্ধিতাংশ', termEnglish: 'Produced Part', definition: 'রেখাংশকে সোজা বাড়িয়ে পাওয়া অংশ।' },
    ],
    workedExample: {
      problem: r`$ABCD$ উত্তল চতুর্ভুজে $AB = 10$ সে.মি., $AB$ থেকে $D$ এর দূরত্ব 4 সে.মি. এবং $\triangle BCD = 15$ বর্গ সে.মি.। সমান ক্ষেত্রফলের $\triangle ADE$ আঁকলে $AE$ কত হবে?`,
      stepByStepSolution: r`১. $\triangle ABD = \frac{1}{2} \times 10 \times 4 = 20$ বর্গ সে.মি.।
২. চতুর্ভুজ $= 20 + 15 = 35$ বর্গ সে.মি.।
৩. $\triangle ADE = 35$, ভূমি $AE$ ও উচ্চতা 4: $\frac{1}{2} \times AE \times 4 = 35$।
৪. $AE = 17.5$ সে.মি.।`,
    },
    memoryAid: 'চতুর্ভুজ থেকে ত্রিভুজ: কর্ণ, সমান্তরাল। ত্রিভুজ থেকে সামান্তরিক: ভূমি আধা।',
    interactiveWidgetUrl: lab('construction'),
  },
];

export async function seedMathChapter15(prisma: PrismaClient) {
  await seedMathChapter(
    prisma,
    15,
    'পঞ্চদশ অধ্যায়: ক্ষেত্রফল সম্পর্কিত উপপাদ্য ও সম্পাদ্য (Area Related Theorems and Constructions)',
    lessons,
    mathChapter15AllQuestions,
  );
}
