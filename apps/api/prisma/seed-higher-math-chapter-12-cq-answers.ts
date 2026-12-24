import type { CqAnswerMap } from './seed-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const cqAnswers: CqAnswerMap = {
  q_hmath_12_51: {
    ka: { question: 'সমান ভেক্টর কাকে বলে?', answer: 'দুটি ভেক্টরের দৈর্ঘ্য সমান, ধারক অভিন্ন বা সমান্তরাল এবং দিক একই হলে তাদের সমান ভেক্টর বলে।' },
    kha: { question: r`$\overrightarrow{DC}$ ও $\overrightarrow{CB}$ কে $\underline{u}$, $\underline{v}$ দিয়ে প্রকাশ করো।`, answer: r`সামান্তরিকের বিপরীত বাহু সমান ও সমান্তরাল। $\overrightarrow{DC}$ এর দিক $\overrightarrow{AB}$ এর মতো, তাই $\overrightarrow{DC} = \underline{u}$।

$\overrightarrow{CB}$ এর দিক $\overrightarrow{AD}$ এর উল্টো, তাই $\overrightarrow{CB} = -\underline{v}$।` },
    ga: { question: r`$\overrightarrow{OC}$ ও $\overrightarrow{CO}$ কে $\underline{p}$ দিয়ে লেখো এবং যুক্তি দাও।`, answer: r`সামান্তরিকের কর্ণ পরস্পরকে সমদ্বিখণ্ডিত করে, তাই $AO = OC$।

$A$ থেকে $O$ এবং $O$ থেকে $C$ একই রেখায় একই দিক। তাই $\overrightarrow{OC} = \underline{p}$।

$\overrightarrow{CO}$ উল্টোমুখী, তাই $\overrightarrow{CO} = -\underline{p}$।` },
    gha: { question: r`$AB = AD$ হলে কি $\underline{u} = \underline{v}$ হবে? বিশ্লেষণ করো।`, answer: r`না। সমতার তিনটি শর্ত যাচাই করি।

- দৈর্ঘ্য: $|\underline{u}| = |\underline{v}|$, শর্ত পূরণ হয়।
- ধারক: $AB$ ও $AD$ রেখা $A$ বিন্দুতে ছেদ করে, তাই অভিন্ন বা সমান্তরাল নয়।
- দিক: দুটি ভিন্ন দিকে।

তাই $\underline{u} \neq \underline{v}$। এক্ষেত্রে সামান্তরিকটি রম্বস, কিন্তু সন্নিহিত বাহুর ভেক্টর আলাদাই থাকে।` },
  },
  q_hmath_12_52: {
    ka: { question: 'দিক নির্দেশক রেখাংশ কাকে বলে?', answer: 'যে রেখাংশের এক প্রান্তকে আদিবিন্দু ও অপর প্রান্তকে অন্তবিন্দু হিসেবে চিহ্নিত করা হয়, তাকে দিক নির্দেশক রেখাংশ বলে।' },
    kha: { question: 'বেগ ভেক্টর রাশি কেন?', answer: 'বেগ পুরো প্রকাশ করতে কত দ্রুত চলছে এবং কোন দিকে চলছে, দুটিই বলতে হয়। শুধু মান বললে তা দ্রুতি, যা স্কেলার।' },
    ga: { question: 'যাওয়া ও আসার বেগ নির্ণয় করো।', answer: r`যাওয়ার বেগের মান $= \frac{3}{1} = 3$ কি.মি./ঘণ্টা, দিক দক্ষিণে।

ফেরার সময় $20$ মিনিট $= \frac{1}{3}$ ঘণ্টা। মান $= 3 \div \frac{1}{3} = 9$ কি.মি./ঘণ্টা, দিক উত্তরে।` },
    gha: { question: 'দেখাও যে দুই যাত্রার সরণ পরস্পর বিপরীত ভেক্টর। সারাদিনের লব্ধি সরণ কত?', answer: r`বাড়ি $A$ ও স্কুল $B$ হলে যাওয়ার সরণ $\overrightarrow{AB}$, ফেরার সরণ $\overrightarrow{BA}$।

দুটির দৈর্ঘ্য 3 কি.মি., ধারক একই, দিক উল্টো। তাই $\overrightarrow{BA} = -\overrightarrow{AB}$।

লব্ধি সরণ $\overrightarrow{AB} + \overrightarrow{BA} = \overrightarrow{AA} = \underline{0}$। সে 6 কি.মি. পথ চললেও শুরুর স্থানে ফিরেছে, তাই সরণ শূন্য।` },
  },
  q_hmath_12_53: {
    ka: { question: 'লব্ধি কাকে বলে?', answer: 'দুই বা ততোধিক ভেক্টরের যোগফলকে তাদের লব্ধি বলে।' },
    kha: { question: 'মোট সরণকে ভেক্টর যোগ হিসেবে লেখো ও ব্যাখ্যা করো।', answer: r`প্রথম সরণ $\overrightarrow{AB}$ এর অন্তবিন্দু $B$ থেকেই দ্বিতীয় সরণ $\overrightarrow{BC}$ শুরু।

তাই ত্রিভুজবিধিতে মোট সরণ $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$।` },
    ga: { question: 'লব্ধি সরণের মান ও মোট অতিক্রান্ত পথের পার্থক্য নির্ণয় করো।', answer: r`পূর্ব ও উত্তর দিক লম্ব, তাই $AC = \sqrt{8^{2} + 6^{2}} = 10$ কি.মি.।

মোট পথ $= 8 + 6 = 14$ কি.মি.।

পার্থক্য $= 14 - 10 = 4$ কি.মি.।` },
    gha: { question: r`$\overrightarrow{AB} = \underline{u}$, $\overrightarrow{BC} = \underline{v}$ ধরে $ABCD$ সামান্তরিক গঠন করো। $\underline{u} + \underline{v}$ ও $\underline{u} - \underline{v}$ এর মান কি সমান?`, answer: r`হ্যাঁ, সমান।

$\overrightarrow{AD} = \overrightarrow{BC} = \underline{v}$। তাই $\underline{u} + \underline{v} = \overrightarrow{AC}$ এবং $\underline{u} - \underline{v} = \overrightarrow{AB} - \overrightarrow{AD} = \overrightarrow{DB}$।

$\angle ABC = 90^{\circ}$, তাই $ABCD$ আয়তক্ষেত্র। আয়তক্ষেত্রের কর্ণ সমান, অতএব $AC = DB = 10$ কি.মি.। তবে ভেক্টর দুটি সমান নয়, কারণ দিক আলাদা।` },
  },
  q_hmath_12_54: {
    ka: { question: 'শূন্য ভেক্টর কী?', answer: 'যে ভেক্টরের মান শূন্য এবং যার দিক নির্ণয় করা যায় না, তাকে শূন্য ভেক্টর বলে।' },
    kha: { question: r`$\underline{u} + \underline{v}$ নির্ণয় করে ব্যাখ্যা করো।`, answer: r`$\underline{u}$ এর অন্তবিন্দু $A$ থেকেই $\underline{v}$ শুরু।

তাই ত্রিভুজবিধিতে $\underline{u} + \underline{v} = \overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB}$।` },
    ga: { question: r`প্রমাণ করো যে $(\underline{u} + \underline{v}) + \underline{w} = \underline{u} + (\underline{v} + \underline{w})$।`, answer: r`বামপক্ষ: $(\overrightarrow{OA} + \overrightarrow{AB}) + \overrightarrow{BC} = \overrightarrow{OB} + \overrightarrow{BC} = \overrightarrow{OC}$।

ডানপক্ষ: $\overrightarrow{OA} + (\overrightarrow{AB} + \overrightarrow{BC}) = \overrightarrow{OA} + \overrightarrow{AC} = \overrightarrow{OC}$।

দুই পক্ষ সমান। (প্রমাণিত)` },
    gha: { question: r`দেখাও যে $\overrightarrow{OC} + \overrightarrow{CB} + \overrightarrow{BA} + \overrightarrow{AO} = \underline{0}$ এবং কারণ বিশ্লেষণ করো।`, answer: r`$\overrightarrow{CB} = -\underline{w}$, $\overrightarrow{BA} = -\underline{v}$, $\overrightarrow{AO} = -\underline{u}$ এবং $\overrightarrow{OC} = \underline{u} + \underline{v} + \underline{w}$।

যোগ করলে $\underline{u} + \underline{v} + \underline{w} - \underline{w} - \underline{v} - \underline{u} = \underline{0}$।

কারণ পথটি $O$ থেকে শুরু হয়ে $C$, $B$, $A$ ঘুরে আবার $O$ তে ফেরে। আদি ও অন্তবিন্দু এক হওয়ায় লব্ধি শূন্য।` },
  },
  q_hmath_12_55: {
    ka: { question: 'একক ভেক্টর কাকে বলে?', answer: 'যে ভেক্টরের দৈর্ঘ্য 1 একক, তাকে একক ভেক্টর বলে।' },
    kha: { question: r`$\underline{a}$ এর দিকের একক ভেক্টর নির্ণয় করো।`, answer: r`একক ভেক্টর $\hat{a} = \frac{1}{4}\underline{a}$।

কারণ এর দৈর্ঘ্য $\frac{1}{4} \times 4 = 1$ এবং গুণক ধনাত্মক বলে দিক একই।` },
    ga: { question: r`$\overrightarrow{PQ}$ ও $\overrightarrow{RS}$ এর দৈর্ঘ্য ও দিক নির্ণয় করো।`, answer: r`$PQ = |3| \times 4 = 12$ একক, দিক $\underline{a}$ এর দিকে।

$RS = |-2| \times 4 = 8$ একক, দিক $\underline{a}$ এর উল্টো।` },
    gha: { question: r`$\overrightarrow{PQ} = m\overrightarrow{RS}$ হলে $m$ নির্ণয় করে $PQ$ ও $RS$ এর জ্যামিতিক সম্পর্ক বিশ্লেষণ করো।`, answer: r`$\underline{a} = -\frac{1}{2}\overrightarrow{RS}$, তাই $\overrightarrow{PQ} = 3\underline{a} = -\frac{3}{2}\overrightarrow{RS}$, অর্থাৎ $m = -\frac{3}{2}$।

এ থেকে পাওয়া যায়:

- $PQ \parallel RS$, কারণ স্কেলার গুণিতক এবং ধারক আলাদা।
- $PQ : RS = 3 : 2$।
- $m$ ঋণাত্মক, তাই ভেক্টর দুটি উল্টোমুখী।` },
  },
  q_hmath_12_56: {
    ka: { question: 'ভেক্টরের স্কেলার গুণিতক বলতে কী বোঝায়?', answer: r`বাস্তব সংখ্যা $m$ দিয়ে $\underline{u}$ কে গুণ করলে পাওয়া $m\underline{u}$ ভেক্টরই স্কেলার গুণিতক।` },
    kha: { question: r`$\overrightarrow{AB}$ নির্ণয় করো।`, answer: r`ত্রিভুজবিধিতে $\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB}$।

অতএব $\overrightarrow{AB} = \underline{b} - \underline{a}$।` },
    ga: { question: r`প্রমাণ করো যে $A$, $B$, $C$ সমরেখ।`, answer: r`$\overrightarrow{AC} = \overrightarrow{OC} - \overrightarrow{OA} = 3\underline{b} - 2\underline{a} - \underline{a} = 3(\underline{b} - \underline{a})$।

তাই $\overrightarrow{AC} = 3\overrightarrow{AB}$।

একটি অপরটির সাংখ্য গুণিতক এবং $A$ সাধারণ বিন্দু, তাই $A$, $B$, $C$ সমরেখ।` },
    gha: { question: r`$B$ বিন্দু $AC$ কে কী অনুপাতে ভাগ করে? বিশ্লেষণ করো।`, answer: r`$\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB} = 3\overrightarrow{AB} - \overrightarrow{AB} = 2\overrightarrow{AB}$।

গুণক ধনাত্মক, তাই $\overrightarrow{AB}$ ও $\overrightarrow{BC}$ সমমুখী, অর্থাৎ $B$ আছে $A$ ও $C$ এর মাঝে।

$BC = 2AB$, অতএব $AB : BC = 1 : 2$।` },
  },
  q_hmath_12_57: {
    ka: { question: 'অবস্থান ভেক্টর কাকে বলে?', answer: 'নির্দিষ্ট মূলবিন্দু থেকে কোনো বিন্দু পর্যন্ত টানা ভেক্টরকে ওই বিন্দুর অবস্থান ভেক্টর বলে।' },
    kha: { question: r`$\overrightarrow{AB}$ কে অবস্থান ভেক্টর দিয়ে প্রকাশ করো ও কারণ লেখো।`, answer: r`$\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB}$ (ত্রিভুজবিধি)।

তাই $\overrightarrow{AB} = \underline{b} - \underline{a}$।` },
    ga: { question: r`$D$ এর অবস্থান ভেক্টর নির্ণয় করো।`, answer: r`ধরি $D$ এর অবস্থান ভেক্টর $\underline{d}$। সামান্তরিকে $\overrightarrow{AB} = \overrightarrow{DC}$।

$\underline{b} - \underline{a} = \underline{c} - \underline{d}$।

অতএব $\underline{d} = \underline{a} - \underline{b} + \underline{c}$।` },
    gha: { question: r`অবস্থান ভেক্টরের সাহায্যে দেখাও যে কর্ণ দুটি পরস্পরকে সমদ্বিখণ্ডিত করে।`, answer: r`$AC$ এর মধ্যবিন্দুর অবস্থান ভেক্টর $\frac{1}{2}(\underline{a} + \underline{c})$।

$BD$ এর মধ্যবিন্দুর অবস্থান ভেক্টর $\frac{1}{2}(\underline{b} + \underline{d}) = \frac{1}{2}(\underline{b} + \underline{a} - \underline{b} + \underline{c}) = \frac{1}{2}(\underline{a} + \underline{c})$।

দুই মধ্যবিন্দুর অবস্থান ভেক্টর এক, তাই বিন্দুটি একটিই। সুতরাং কর্ণ দুটি পরস্পরকে সমদ্বিখণ্ডিত করে।` },
  },
  q_hmath_12_58: {
    ka: { question: 'মূলবিন্দু কী?', answer: 'যে নির্দিষ্ট বিন্দুর সাপেক্ষে সমতলের অন্য বিন্দুগুলোর অবস্থান ভেক্টর ধরা হয়, তাকে মূলবিন্দু বলে।' },
    kha: { question: r`$M$ ও $N$ এর অবস্থান ভেক্টর নির্ণয় করো।`, answer: r`$M$, $OA$ এর মধ্যবিন্দু, তাই $\overrightarrow{OM} = \frac{1}{2}\underline{a}$।

একইভাবে $\overrightarrow{ON} = \frac{1}{2}\underline{b}$।` },
    ga: { question: r`প্রমাণ করো যে $MN \parallel AB$ এবং $MN = \frac{1}{2}AB$, যখন $O$, $A$, $B$ সমরেখ নয়।`, answer: r`$\overrightarrow{MN} = \overrightarrow{ON} - \overrightarrow{OM} = \frac{1}{2}(\underline{b} - \underline{a}) = \frac{1}{2}\overrightarrow{AB}$।

সমরেখ নয় বলে $MN$ ও $AB$ এর ধারক আলাদা, তাই সমান্তরাল। দৈর্ঘ্য নিলে $MN = \frac{1}{2}AB$।` },
    gha: { question: r`$MN$ এর মধ্যবিন্দু $G$ ও $AB$ এর মধ্যবিন্দু $H$ হলে দেখাও যে $O$, $G$, $H$ সমরেখ।`, answer: r`$\overrightarrow{OG} = \frac{1}{2}\left(\frac{1}{2}\underline{a} + \frac{1}{2}\underline{b}\right) = \frac{1}{4}(\underline{a} + \underline{b})$।

$\overrightarrow{OH} = \frac{1}{2}(\underline{a} + \underline{b})$।

তাই $\overrightarrow{OH} = 2\overrightarrow{OG}$। এক ভেক্টর অপরটির গুণিতক এবং $O$ সাধারণ, সুতরাং তিনটি বিন্দু সমরেখ এবং $G$ হলো $OH$ এর মধ্যবিন্দু।` },
  },
  q_hmath_12_59: {
    ka: { question: 'ভেক্টর যোগের ত্রিভুজবিধিটি লেখো।', answer: r`$\overrightarrow{AB}$ এর অন্তবিন্দু থেকে $\overrightarrow{BC}$ আঁকলে $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$।` },
    kha: { question: r`$\overrightarrow{PQ}$ কে $\overrightarrow{AC}$ দিয়ে প্রকাশ করো।`, answer: r`$\overrightarrow{PQ} = \overrightarrow{PB} + \overrightarrow{BQ} = \frac{1}{2}\overrightarrow{AB} + \frac{1}{2}\overrightarrow{BC}$।

তাই $\overrightarrow{PQ} = \frac{1}{2}\overrightarrow{AC}$।` },
    ga: { question: r`প্রমাণ করো যে $PQRS$ একটি সামান্তরিক।`, answer: r`$\overrightarrow{SR} = \overrightarrow{SD} + \overrightarrow{DR} = \frac{1}{2}(\overrightarrow{AD} + \overrightarrow{DC}) = \frac{1}{2}\overrightarrow{AC}$।

খ থেকে $\overrightarrow{PQ} = \frac{1}{2}\overrightarrow{AC}$, তাই $\overrightarrow{PQ} = \overrightarrow{SR}$।

অর্থাৎ $PQ$ ও $SR$ সমান ও সমান্তরাল। সুতরাং $PQRS$ সামান্তরিক।` },
    gha: { question: r`ভেক্টরের সাহায্যে দেখাও যে $PR$ ও $QS$ পরস্পরকে সমদ্বিখণ্ডিত করে।`, answer: r`শীর্ষ $A$, $B$, $C$, $D$ এর অবস্থান ভেক্টর $\underline{a}$, $\underline{b}$, $\underline{c}$, $\underline{d}$ ধরি।

$PR$ এর মধ্যবিন্দু: $\frac{1}{2}\left(\frac{\underline{a} + \underline{b}}{2} + \frac{\underline{c} + \underline{d}}{2}\right) = \frac{1}{4}(\underline{a} + \underline{b} + \underline{c} + \underline{d})$।

$QS$ এর মধ্যবিন্দু: $\frac{1}{2}\left(\frac{\underline{b} + \underline{c}}{2} + \frac{\underline{d} + \underline{a}}{2}\right) = \frac{1}{4}(\underline{a} + \underline{b} + \underline{c} + \underline{d})$।

দুটি একই বিন্দু, তাই $PR$ ও $QS$ পরস্পরকে সমদ্বিখণ্ডিত করে।` },
  },
  q_hmath_12_60: {
    ka: { question: 'ট্রাপিজিয়াম কাকে বলে?', answer: 'যে চতুর্ভুজের এক জোড়া বিপরীত বাহু সমান্তরাল, তাকে ট্রাপিজিয়াম বলে।' },
    kha: { question: r`$\overrightarrow{BC}$ কে $\overrightarrow{AD}$ দিয়ে প্রকাশ করো।`, answer: r`$AD \parallel BC$ এবং $\overrightarrow{AD}$, $\overrightarrow{BC}$ সমমুখী।

$\frac{BC}{AD} = \frac{14}{6} = \frac{7}{3}$, তাই $\overrightarrow{BC} = \frac{7}{3}\overrightarrow{AD}$।` },
    ga: { question: r`প্রমাণ করো $\overrightarrow{PQ} = \frac{1}{2}(\overrightarrow{AD} + \overrightarrow{BC})$ এবং $PQ$ নির্ণয় করো।`, answer: r`$\overrightarrow{PQ} = \overrightarrow{PA} + \overrightarrow{AD} + \overrightarrow{DQ}$ এবং $\overrightarrow{PQ} = \overrightarrow{PB} + \overrightarrow{BC} + \overrightarrow{CQ}$।

যোগ করলে মধ্যবিন্দুর কারণে $\overrightarrow{PA} + \overrightarrow{PB} = \underline{0}$ ও $\overrightarrow{DQ} + \overrightarrow{CQ} = \underline{0}$।

তাই $\overrightarrow{PQ} = \frac{1}{2}(\overrightarrow{AD} + \overrightarrow{BC})$ এবং $PQ = \frac{1}{2}(6 + 14) = 10$ সে.মি.।` },
    gha: { question: r`প্রমাণ করো যে $MN \parallel BC$ এবং $MN$ এর দৈর্ঘ্য নির্ণয় করো।`, answer: r`অবস্থান ভেক্টর $\underline{a}$, $\underline{b}$, $\underline{c}$, $\underline{d}$ ধরি।

$\overrightarrow{MN} = \frac{1}{2}(\underline{b} + \underline{d}) - \frac{1}{2}(\underline{a} + \underline{c}) = \frac{1}{2}\{(\underline{d} - \underline{a}) - (\underline{c} - \underline{b})\} = \frac{1}{2}(\overrightarrow{AD} - \overrightarrow{BC})$।

$\overrightarrow{AD}$ ও $\overrightarrow{BC}$ সমান্তরাল, তাই $\overrightarrow{MN}$ ও এদের সমান্তরাল। ধারক আলাদা, কারণ $M$ হলো $AC$ এর মধ্যবিন্দু, যা $BC$ রেখার ওপর নেই।

$MN = \frac{1}{2}(14 - 6) = 4$ সে.মি.।` },
  },
};
