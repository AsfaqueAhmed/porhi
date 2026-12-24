import { kit } from './seed-higher-math-chapter-12-questions';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

const { mcq, cq } = kit;

export const batch2 = [
  // ১২.৪
  mcq('31', 4, 280, 'EASY', 'অবস্থান ভেক্টর মাপা হয় কোন বিন্দুর সাপেক্ষে?', 'মূলবিন্দু', [
    ['মধ্যবিন্দু', 'মধ্যবিন্দু রেখাংশের একটি বিন্দু মাত্র।'],
    ['অন্তবিন্দু', 'যার অবস্থান বলা হচ্ছে সেটিই অন্তবিন্দু।'],
    ['ছেদবিন্দু', 'ছেদবিন্দু হওয়া জরুরি নয়।'],
  ], 'নির্দিষ্ট বিন্দু O থেকে P পর্যন্ত ভেক্টরই P এর অবস্থান ভেক্টর।', 'O থেকে ঠিকানা।'),
  mcq('32', 4, 280, 'EASY', r`$A$, $B$ এর অবস্থান ভেক্টর $\underline{a}$, $\underline{b}$ হলে $\overrightarrow{AB}$ = কত?`, r`$\underline{b} - \underline{a}$`, [
    [r`$\underline{a} - \underline{b}$`, r`এটি $\overrightarrow{BA}$।`],
    [r`$\underline{a} + \underline{b}$`, 'সংযোজক ভেক্টরে বিয়োগ হয়।'],
    [r`$\frac{1}{2}(\underline{a} + \underline{b})$`, r`এটি $AB$ এর মধ্যবিন্দুর অবস্থান ভেক্টর।`],
  ], 'অন্তবিন্দু বিয়োগ আদিবিন্দু।', 'শেষ বিয়োগ শুরু।'),
  mcq('33', 4, 286, 'MEDIUM', r`$A$, $B$ এর অবস্থান ভেক্টর $\underline{a}$, $\underline{b}$ হলে $AB$ এর মধ্যবিন্দুর অবস্থান ভেক্টর কোনটি?`, r`$\frac{1}{2}(\underline{a} + \underline{b})$`, [
    [r`$\frac{1}{2}(\underline{b} - \underline{a})$`, r`এটি $A$ থেকে মধ্যবিন্দু পর্যন্ত ভেক্টর।`],
    [r`$\frac{1}{2}(\underline{a} - \underline{b})$`, r`এটি $B$ থেকে মধ্যবিন্দু পর্যন্ত ভেক্টর।`],
    [r`$\underline{a} + \underline{b}$`, 'অর্ধেক নিতে ভুলে গেছে।'],
  ], r`$\underline{a} + \frac{1}{2}(\underline{b} - \underline{a})$।`, 'দুই ঠিকানার গড়।'),
  mcq('34', 4, 280, 'MEDIUM', r`$\overrightarrow{OA} = 2\underline{p} - \underline{q}$ ও $\overrightarrow{OB} = 5\underline{p} + 3\underline{q}$ হলে $\overrightarrow{AB}$ কত?`, r`$3\underline{p} + 4\underline{q}$`, [
    [r`$7\underline{p} + 2\underline{q}$`, 'বিয়োগের বদলে যোগ করা হয়েছে।'],
    [r`$-3\underline{p} - 4\underline{q}$`, r`এটি $\overrightarrow{BA}$।`],
    [r`$3\underline{p} + 2\underline{q}$`, r`$3\underline{q} - (-\underline{q}) = 4\underline{q}$।`],
  ], r`$\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}$।`, 'বন্ধনীসহ বিয়োগ করো।'),
  mcq('35', 4, 280, 'MEDIUM', 'মূলবিন্দু বদলালে নিচের কোনটি সাধারণভাবে অপরিবর্তিত থাকে?', 'AB ভেক্টর', [
    ['A এর অবস্থান ভেক্টর', 'অন্য মূলবিন্দু থেকে A পর্যন্ত ভেক্টর আলাদা।'],
    ['B এর অবস্থান ভেক্টর', 'এটিও মূলবিন্দুর ওপর নির্ভর করে।'],
    ['দুই অবস্থান ভেক্টরের যোগফল', 'মূলবিন্দু সরলে যোগফলও বদলায়।'],
  ], 'A ও B স্থির থাকলে তাদের সংযোজক ভেক্টর স্থির।', 'বিয়োগে মূলবিন্দু কেটে যায়।'),
  mcq('36', 4, 281, 'MEDIUM', r`$C$ বিন্দু $AB$ রেখাংশকে বর্ধিত দিকে এমনভাবে আছে যে $B$ হলো $AC$ এর মধ্যবিন্দু। $A$, $B$ এর অবস্থান ভেক্টর $\underline{a}$, $\underline{b}$ হলে $C$ এর অবস্থান ভেক্টর কত?`, r`$2\underline{b} - \underline{a}$`, [
    [r`$2\underline{a} - \underline{b}$`, r`এতে $A$ হতো মধ্যবিন্দু।`],
    [r`$\frac{1}{2}(\underline{a} + \underline{b})$`, r`এটি $AB$ এর মধ্যবিন্দু।`],
    [r`$\underline{b} - \underline{a}$`, r`এটি $\overrightarrow{AB}$।`],
  ], r`$\underline{b} = \frac{1}{2}(\underline{a} + \underline{c})$ থেকে $\underline{c}$।`, 'B থেকে আরও এক AB এগোও।'),
  mcq('37', 4, 286, 'HARD', r`$A$, $B$, $C$, $D$ এর অবস্থান ভেক্টর $\underline{a}$, $\underline{b}$, $\underline{c}$, $\underline{d}$। কোন শর্তে $ABCD$ সামান্তরিক হবে (বিন্দুগুলো সমরেখ নয়)?`, r`$\underline{b} - \underline{a} = \underline{c} - \underline{d}$`, [
    [r`$\underline{b} - \underline{a} = \underline{d} - \underline{c}$`, r`এতে $\overrightarrow{AB} = \overrightarrow{CD}$, ক্রম ঠিক থাকে না।`],
    [r`$\underline{a} + \underline{b} = \underline{c} + \underline{d}$`, r`এতে $AB$ ও $CD$ এর মধ্যবিন্দু মিলে যায়।`],
    [r`$\underline{a} - \underline{b} = \underline{a} - \underline{d}$`, r`এতে $B$ ও $D$ একই বিন্দু হয়।`],
  ], r`$\overrightarrow{AB} = \overrightarrow{DC}$ হলে এক জোড়া বিপরীত বাহু সমান ও সমান্তরাল।`, 'AB = DC, অক্ষরের ক্রম খেয়াল করো।'),
  mcq('38', 4, 280, 'EASY', r`মূলবিন্দু $O$ এর নিজের অবস্থান ভেক্টর কী?`, 'শূন্য ভেক্টর', [
    ['একক ভেক্টর', r`$\overrightarrow{OO}$ এর দৈর্ঘ্য 0, 1 নয়।`],
    ['বিপরীত ভেক্টর', 'বিপরীত ভেক্টর অন্য ভেক্টরের সাপেক্ষে হয়।'],
    ['অসংজ্ঞায়িত', r`$\overrightarrow{OO}$ সংজ্ঞায়িত, এটি শূন্য ভেক্টর।`],
  ], 'আদি ও অন্তবিন্দু একই।', 'নিজের থেকে নিজে: দূরত্ব শূন্য।'),
  mcq('39', 4, 280, 'MEDIUM', r`$\overrightarrow{OA} = \underline{a}$ এবং $\overrightarrow{AB} = \underline{b}$ হলে $B$ এর অবস্থান ভেক্টর কত?`, r`$\underline{a} + \underline{b}$`, [
    [r`$\underline{b} - \underline{a}$`, r`এখানে $\underline{b}$ অবস্থান ভেক্টর নয়, $\overrightarrow{AB}$ নিজেই।`],
    [r`$\underline{a} - \underline{b}$`, r`$B$ তে যেতে $\underline{b}$ যোগ হবে।`],
    [r`$\underline{b}$`, r`$\underline{b}$ মাপা হয়েছে $A$ থেকে, $O$ থেকে নয়।`],
  ], 'ত্রিভুজবিধি: OA + AB = OB।', 'প্রশ্নে কী দেওয়া আছে আগে দেখো।'),
  mcq('40', 4, 281, 'HARD', r`$\triangle ABC$ এর শীর্ষের অবস্থান ভেক্টর $\underline{a}$, $\underline{b}$, $\underline{c}$ এবং $BC$ এর মধ্যবিন্দু $D$। $\overrightarrow{AD}$ কত?`, r`$\frac{1}{2}(\underline{b} + \underline{c}) - \underline{a}$`, [
    [r`$\underline{a} - \frac{1}{2}(\underline{b} + \underline{c})$`, r`এটি $\overrightarrow{DA}$।`],
    [r`$\frac{1}{2}(\underline{c} - \underline{b}) - \underline{a}$`, 'মধ্যবিন্দুতে যোগের গড় নিতে হয়।'],
    [r`$\frac{1}{2}(\underline{b} + \underline{c} - \underline{a})$`, r`$\underline{a}$ কে অর্ধেক করা যাবে না।`],
  ], r`$D$ এর অবস্থান ভেক্টর থেকে $\underline{a}$ বাদ।`, 'আগে D, তারপর বিয়োগ।'),

  // ১২.৫
  mcq('41', 5, 282, 'EASY', r`$\triangle ABC$ এ $AB$ ও $AC$ এর মধ্যবিন্দু $D$, $E$। $\overrightarrow{DE}$ কোনটি?`, r`$\frac{1}{2}\overrightarrow{BC}$`, [
    [r`$\frac{1}{2}\overrightarrow{CB}$`, r`এটি উল্টোমুখী, অর্থাৎ $\overrightarrow{ED}$।`],
    [r`$2\overrightarrow{BC}$`, 'অনুপাত উল্টে গেছে।'],
    [r`$\overrightarrow{BC}$`, r`$DE$ হলো $BC$ এর অর্ধেক।`],
  ], 'মধ্যবিন্দু উপপাদ্য।', 'মধ্য-মধ্য জোড়া = তৃতীয় বাহুর অর্ধেক।'),
  mcq('42', 5, 282, 'MEDIUM', r`সামান্তরিক $ABCD$ এ $\overrightarrow{AC}$ কোনটি?`, r`$\overrightarrow{AB} + \overrightarrow{AD}$`, [
    [r`$\overrightarrow{AB} - \overrightarrow{AD}$`, r`এটি $\overrightarrow{DB}$।`],
    [r`$\overrightarrow{AD} - \overrightarrow{AB}$`, r`এটি $\overrightarrow{BD}$।`],
    [r`$\overrightarrow{AB} + \overrightarrow{CB}$`, r`$\overrightarrow{CB} = -\overrightarrow{AD}$, তাই এটি $\overrightarrow{DB}$।`],
  ], 'সামান্তরিক বিধি।', 'A থেকে দুই বাহু, A থেকে কর্ণ।'),
  mcq('43', 5, 285, 'MEDIUM', r`সামান্তরিক $ABCD$ এ $\overrightarrow{AC} + \overrightarrow{BD}$ কত?`, r`$2\overrightarrow{BC}$`, [
    [r`$2\overrightarrow{AB}$`, r`এটি $\overrightarrow{AC} - \overrightarrow{BD}$।`],
    [r`$2\overrightarrow{CD}$`, r`$\overrightarrow{CD} = -\overrightarrow{AB}$, যোগে $\overrightarrow{AB}$ কেটে যায়।`],
    [r`$\underline{0}$`, 'কর্ণ দুটি বিপরীত ভেক্টর নয়।'],
  ], r`$\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC}$ ও $\overrightarrow{BD} = \overrightarrow{BC} - \overrightarrow{AB}$।`, 'যোগে পাশের বাহু, বিয়োগে ভূমি।'),
  mcq('44', 5, 286, 'MEDIUM', r`$AD \parallel BC$ ট্রাপিজিয়াম $ABCD$ এ $AB$ ও $DC$ এর মধ্যবিন্দু $P$, $Q$। $\overrightarrow{PQ}$ = কত?`, r`$\frac{1}{2}(\overrightarrow{AD} + \overrightarrow{BC})$`, [
    [r`$\frac{1}{2}(\overrightarrow{AD} - \overrightarrow{BC})$`, r`অসমান্তরাল বাহুর মধ্যবিন্দুতে যোগফলের অর্ধেক হয়।`],
    [r`$\overrightarrow{AD} + \overrightarrow{BC}$`, 'অর্ধেক নিতে হবে।'],
    [r`$\overrightarrow{AD} - \overrightarrow{BC}$`, 'চিহ্ন ও অর্ধেক দুটিই বাদ গেছে।'],
  ], 'দুই পথে PQ লিখে যোগ করলে পাওয়া যায়।', 'মাঝের রেখা = গড়।'),
  mcq('45', 5, 285, 'HARD', 'একটি ট্রাপিজিয়ামের সমান্তরাল বাহু 14 ও 8 সে.মি.। কর্ণ দুটির মধ্যবিন্দুর সংযোজক রেখাংশ কত?', '3 সে.মি.', [
    ['11 সে.মি.', 'এটি অসমান্তরাল বাহুর মধ্যবিন্দু যোগ করা রেখা।'],
    ['6 সে.মি.', 'বিয়োগফলের অর্ধেক নিতে হবে।'],
    ['22 সে.মি.', 'এটি শুধু যোগফল।'],
  ], r`$\frac{1}{2}(14 - 8) = 3$।`, 'কর্ণে বিয়োগ, পাশে যোগ।'),
  mcq('46', 5, 284, 'MEDIUM', 'যেকোনো চতুর্ভুজের সন্নিহিত বাহুগুলোর মধ্যবিন্দু ক্রমান্বয়ে যোগ করলে কী পাওয়া যায়?', 'সামান্তরিক', [
    ['ট্রাপিজিয়াম মাত্র', 'দুই জোড়া বিপরীত বাহুই সমান ও সমান্তরাল হয়।'],
    ['সবসময় আয়তক্ষেত্র', 'কোণ সমকোণ হওয়া জরুরি নয়।'],
    ['সবসময় রম্বস', 'সন্নিহিত বাহু সমান হওয়া জরুরি নয়।'],
  ], r`$\overrightarrow{PQ} = \frac{1}{2}\overrightarrow{AC} = \overrightarrow{SR}$।`, 'দুই মধ্যরেখাই কর্ণের অর্ধেক।'),
  mcq('47', 5, 286, 'HARD', r`$\triangle ABC$ এ $BC$, $CA$, $AB$ এর মধ্যবিন্দু $D$, $E$, $F$। $\overrightarrow{AD} + \overrightarrow{BE} + \overrightarrow{CF}$ = কত?`, r`$\underline{0}$`, [
    [r`$\overrightarrow{AB}$`, 'তিনটি মধ্যমার যোগে কোনো বাহু অবশিষ্ট থাকে না।'],
    [r`$\frac{1}{2}\overrightarrow{BC}$`, 'সব পদ কাটাকাটি হয়।'],
    [r`$\frac{3}{2}\overrightarrow{AB}$`, 'সহগ যোগ করলে শূন্য হয়।'],
  ], r`$\overrightarrow{AD} = \overrightarrow{AB} + \frac{1}{2}\overrightarrow{BC}$ ইত্যাদি যোগ করলে পরিসীমার $\frac{3}{2}$ গুণ, যা শূন্য।`, 'তিন মধ্যমার ভেক্টর যোগ শূন্য।'),
  mcq('48', 5, 286, 'MEDIUM', r`$\triangle ABC$ এ $BC$ এর মধ্যবিন্দু $D$। $\overrightarrow{AB} + \overrightarrow{AC}$ = কত?`, r`$2\overrightarrow{AD}$`, [
    [r`$\overrightarrow{AD}$`, r`$\overrightarrow{AD}$ হলো যোগফলের অর্ধেক।`],
    [r`$\overrightarrow{BC}$`, r`$\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$।`],
    [r`$2\overrightarrow{DA}$`, 'দিক উল্টে গেছে।'],
  ], r`$\overrightarrow{DB} + \overrightarrow{DC} = \underline{0}$।`, 'দুই বাহুর যোগ = দ্বিগুণ মধ্যমা।'),
  mcq('49', 5, 283, 'MEDIUM', 'দুটি কর্ণ পরস্পরকে সমদ্বিখণ্ডিত করে এমন চতুর্ভুজ অবশ্যই কোনটি?', 'সামান্তরিক', [
    ['আয়তক্ষেত্র', 'আয়ত হতে কর্ণ সমানও হতে হবে।'],
    ['রম্বস', 'রম্বস হতে কর্ণ লম্বও হতে হবে।'],
    ['বর্গক্ষেত্র', 'বর্গে কর্ণ সমান ও লম্ব।'],
  ], r`$\overrightarrow{AO} = \overrightarrow{OC}$ ও $\overrightarrow{OB} = \overrightarrow{DO}$ যোগ করলে $\overrightarrow{AB} = \overrightarrow{DC}$।`, 'সমদ্বিখণ্ডন মানেই সামান্তরিক।'),
  mcq('50', 5, 282, 'EASY', r`$\overrightarrow{PQ} = 3\overrightarrow{RS}$ এবং ধারক রেখা দুটি আলাদা। কোনটি সঠিক?`, r`$PQ \parallel RS$ এবং $PQ = 3RS$`, [
    [r`$PQ \parallel RS$ এবং $RS = 3PQ$`, 'বড়টি PQ।'],
    [r`$PQ \perp RS$ এবং $PQ = 3RS$`, 'স্কেলার গুণিতক হলে ধারক লম্ব হয় না।'],
    [r`$PQ \parallel RS$ এবং $PQ = RS$`, 'গুণক 3 উপেক্ষা করা হয়েছে।'],
  ], 'একটি ভেক্টর সমীকরণ সমান্তরালতা ও অনুপাত দুটিই দেয়।', 'এক সমীকরণ, দুই ফল।'),

  // সৃজনশীল
  cq('51', 1, 273, 'EASY', r`$ABCD$ একটি সামান্তরিক (শীর্ষ ক্রমানুসারে) এবং কর্ণ দুটি $O$ বিন্দুতে ছেদ করেছে। $\overrightarrow{AB} = \underline{u}$, $\overrightarrow{AD} = \underline{v}$ এবং $\overrightarrow{AO} = \underline{p}$।`, r`$\overrightarrow{CD} = -\underline{u}$, $\overrightarrow{OC} = \underline{p}$।`, 'সমান ও বিপরীত ভেক্টর চেনা।', ['সমান ভেক্টরের সংজ্ঞা।', 'DC ও CB কে u, v দিয়ে প্রকাশ ও কারণ।', 'O থেকে সমান ও বিপরীত ভেক্টর শনাক্ত।', 'u ও v এর দৈর্ঘ্য সমান হলেও ভেক্টর অসমান হওয়ার যুক্তি।']),
  cq('52', 1, 272, 'MEDIUM', 'রিমা বাড়ি থেকে সোজা দক্ষিণে 3 কি.মি. দূরের স্কুলে 1 ঘণ্টায় হেঁটে যায়। ছুটির পর একই সোজা পথে সাইকেলে 20 মিনিটে বাড়ি ফেরে।', 'যাওয়ার বেগ দক্ষিণে 3 কি.মি./ঘণ্টা, ফেরার বেগ উত্তরে 9 কি.মি./ঘণ্টা।', 'বেগ ভেক্টর, দ্রুতি স্কেলার।', ['দিক নির্দেশক রেখাংশের সংজ্ঞা।', 'বেগ ভেক্টর কেন।', 'দুই যাত্রার বেগ মান ও দিকসহ।', 'সরণ দুটি বিপরীত ভেক্টর ও লব্ধি শূন্য প্রমাণ।']),
  cq('53', 2, 273, 'MEDIUM', 'একটি লোক A বিন্দু থেকে পূর্ব দিকে 8 কি.মি. গিয়ে B বিন্দুতে পৌঁছাল, তারপর উত্তর দিকে 6 কি.মি. গিয়ে C বিন্দুতে থামল।', 'লব্ধি সরণ AC ভেক্টর, মান 10 কি.মি.।', 'ত্রিভুজবিধি ও লব্ধি।', ['লব্ধির সংজ্ঞা।', 'ত্রিভুজবিধিতে AC লেখা ও ব্যাখ্যা।', 'AC এর মান নির্ণয়।', 'সামান্তরিক ABCD গঠন করে u + v ও u − v নির্দেশকারী কর্ণের দৈর্ঘ্য তুলনা।']),
  cq('54', 2, 276, 'HARD', r`$O$, $A$, $B$, $C$ সমতলের চারটি বিন্দু। $\overrightarrow{OA} = \underline{u}$, $\overrightarrow{AB} = \underline{v}$ এবং $\overrightarrow{BC} = \underline{w}$।`, r`$(\underline{u} + \underline{v}) + \underline{w} = \underline{u} + (\underline{v} + \underline{w}) = \overrightarrow{OC}$।`, 'যোগের সংযোগ বিধি।', ['শূন্য ভেক্টরের সংজ্ঞা।', 'u + v নির্ণয় ও ব্যাখ্যা।', 'সংযোগ বিধি প্রমাণ।', 'OC + CB + BA + AO শূন্য প্রমাণ ও কারণ।']),
  cq('55', 3, 278, 'MEDIUM', r`$|\underline{a}| = 4$ একক। $\overrightarrow{PQ} = 3\underline{a}$ এবং $\overrightarrow{RS} = -2\underline{a}$; $PQ$ ও $RS$ এর ধারক রেখা আলাদা।`, r`$PQ = 12$, $RS = 8$ একক, $\overrightarrow{PQ} = -\frac{3}{2}\overrightarrow{RS}$।`, 'স্কেলার গুণিতক ও সমান্তরালতা।', ['একক ভেক্টরের সংজ্ঞা।', 'a এর দিকের একক ভেক্টর ও কারণ।', 'PQ, RS এর দৈর্ঘ্য ও দিক।', 'PQ = m RS থেকে m এবং সমান্তরালতা।']),
  cq('56', 3, 279, 'HARD', r`$O$ থেকে $\overrightarrow{OA} = \underline{a}$, $\overrightarrow{OB} = \underline{b}$ এবং $\overrightarrow{OC} = 3\underline{b} - 2\underline{a}$; $\underline{a}$, $\underline{b}$ অশূন্য অসমান্তরাল।`, r`$\overrightarrow{AC} = 3\overrightarrow{AB}$, তাই $A$, $B$, $C$ সমরেখ।`, 'সমরেখতার ভেক্টর শর্ত।', ['স্কেলার গুণিতকের সংজ্ঞা।', 'AB নির্ণয়।', 'A, B, C সমরেখ প্রমাণ।', 'B এর AC বিভাজনের অনুপাত নির্ণয় ও যুক্তি।']),
  cq('57', 4, 280, 'MEDIUM', r`মূলবিন্দু $O$ সাপেক্ষে $A$, $B$, $C$ এর অবস্থান ভেক্টর যথাক্রমে $\underline{a}$, $\underline{b}$, $\underline{c}$। $ABCD$ একটি সামান্তরিক (শীর্ষ ক্রমানুসারে)।`, r`$D$ এর অবস্থান ভেক্টর $\underline{a} - \underline{b} + \underline{c}$।`, 'অবস্থান ভেক্টর দিয়ে শীর্ষ নির্ণয়।', ['অবস্থান ভেক্টরের সংজ্ঞা।', 'AB নির্ণয় ও কারণ।', 'D এর অবস্থান ভেক্টর।', 'দুই কর্ণের মধ্যবিন্দু অভিন্ন প্রমাণ।']),
  cq('58', 4, 280, 'HARD', r`$\overrightarrow{OA} = \underline{a}$ ও $\overrightarrow{OB} = \underline{b}$। $M$ হলো $OA$ এর এবং $N$ হলো $OB$ এর মধ্যবিন্দু।`, r`$\overrightarrow{MN} = \frac{1}{2}\overrightarrow{AB}$।`, 'অবস্থান ভেক্টরে মধ্যবিন্দু।', ['মূলবিন্দুর সংজ্ঞা।', 'M, N এর অবস্থান ভেক্টর।', 'MN ∥ AB ও অর্ধেক প্রমাণ।', 'MN ও AB এর মধ্যবিন্দু যোগকারী ভেক্টর নির্ণয়।']),
  cq('59', 5, 283, 'MEDIUM', r`$ABCD$ চতুর্ভুজের $AB$, $BC$, $CD$, $DA$ বাহুর মধ্যবিন্দু যথাক্রমে $P$, $Q$, $R$, $S$।`, 'PQRS একটি সামান্তরিক।', 'মধ্যবিন্দু ও কর্ণ।', ['ভেক্টর যোগের ত্রিভুজবিধি।', 'PQ কে AC দিয়ে প্রকাশ।', 'PQRS সামান্তরিক প্রমাণ।', 'PR ও QS পরস্পরকে সমদ্বিখণ্ডিত করে প্রমাণ।']),
  cq('60', 5, 285, 'HARD', r`$ABCD$ ট্রাপিজিয়ামে $AD \parallel BC$, $AD = 6$ সে.মি. ও $BC = 14$ সে.মি.। $AB$, $DC$ এর মধ্যবিন্দু $P$, $Q$ এবং কর্ণ $AC$, $BD$ এর মধ্যবিন্দু $M$, $N$।`, r`$PQ = 10$ সে.মি., $MN = 4$ সে.মি.।`, 'ট্রাপিজিয়ামের দুই মধ্যরেখা।', ['ট্রাপিজিয়ামের সংজ্ঞা।', 'AD ও BC ভেক্টরের সম্পর্ক।', 'PQ প্রমাণ ও মান।', 'MN সমান্তরাল ও বিয়োগফলের অর্ধেক প্রমাণ ও মান।']),
];
