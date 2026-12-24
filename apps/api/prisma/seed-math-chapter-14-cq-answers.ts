import type { CqAnswerMap } from './math-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter14CqAnswers: CqAnswerMap = {
  q_math_14_11: {
    ka: { question: r`$\triangle ABC$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`$\triangle ABC = \frac{1}{2} \times 12 \times 8 = 48$ বর্গ সে.মি.।` },
    kha: { question: r`$\triangle ABD : \triangle ADC$ নির্ণয় করো।`, answer: r`$DC = 12 - 4 = 8$ সে.মি.। দুটি ত্রিভুজের শীর্ষ $A$ এবং ভূমি একই রেখায়, তাই উচ্চতা সমান।

$\triangle ABD : \triangle ADC = BD : DC = 4 : 8 = 1 : 2$।` },
    ga: { question: r`$\triangle BDE$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`$\triangle ABD = \frac{1}{2} \times 4 \times 8 = 16$ বর্গ সে.মি.।

$\triangle BDE$ ও $\triangle BEA$ এর ভূমি $DE$ ও $EA$ সমান এবং $B$ থেকে উচ্চতা একই।

অতএব $\triangle BDE = \frac{1}{2} \times 16 = 8$ বর্গ সে.মি.।` },
    gha: { question: r`প্রমাণ করো যে সমান উচ্চতার দুটি ত্রিভুজের ক্ষেত্রফল ভূমির সমানুপাতিক, এবং $\triangle ABD$ ও $\triangle ADC$ দিয়ে যাচাই করো।`, answer: r`বিশেষ নির্বচন: দুটি ত্রিভুজের ভূমি $a$ ও $d$, উভয়ের উচ্চতা $h$। প্রমাণ করতে হবে, ক্ষেত্রফলের অনুপাত $a : d$।

প্রমাণ: প্রথম ক্ষেত্রফল $\frac{1}{2}ah$, দ্বিতীয়টি $\frac{1}{2}dh$।

অনুপাত $= \frac{1}{2}ah : \frac{1}{2}dh = a : d$। (প্রমাণিত)

যাচাই: $\triangle ADC = \frac{1}{2} \times 8 \times 8 = 32$ বর্গ সে.মি., তাই $16 : 32 = 1 : 2 = 4 : 8$।` },
  },
  q_math_14_12: {
    ka: { question: r`$\triangle PQR$ এর ক্ষেত্রফল কত?`, answer: r`$\frac{1}{2} \times 10 \times 6 = 30$ বর্গ সে.মি.।` },
    kha: { question: r`$\triangle LMN$ এর উচ্চতা নির্ণয় করো।`, answer: r`ভূমি সমান, তাই $\frac{h}{6} = \frac{45}{30}$।

$h = 9$ সে.মি.।` },
    ga: { question: r`প্রমাণ করো যে সমান ভূমির দুটি ত্রিভুজের ক্ষেত্রফলের অনুপাত তাদের উচ্চতার অনুপাতের সমান।`, answer: r`বিশেষ নির্বচন: দুটি ত্রিভুজের ভূমি $b$, উচ্চতা $h$ ও $k$। প্রমাণ করতে হবে, ক্ষেত্রফলের অনুপাত $h : k$।

প্রমাণ: ক্ষেত্রফল দুটি $\frac{1}{2}bh$ ও $\frac{1}{2}bk$।

অনুপাত $= \frac{1}{2}bh : \frac{1}{2}bk = h : k$। (প্রমাণিত)` },
    gha: { question: r`$\triangle PQR$ এর উচ্চতা $20\%$ বাড়িয়ে ভূমি $20\%$ কমালে ক্ষেত্রফল কি আগের সমান থাকবে? যাচাই করো।`, answer: r`নতুন উচ্চতা $6 \times 1.2 = 7.2$ সে.মি. এবং নতুন ভূমি $10 \times 0.8 = 8$ সে.মি.।

নতুন ক্ষেত্রফল $= \frac{1}{2} \times 8 \times 7.2 = 28.8$ বর্গ সে.মি.।

আগে ছিল $30$ বর্গ সে.মি.; তাই সমান থাকবে না, $1.2$ বর্গ সে.মি. অর্থাৎ $4\%$ কমবে।` },
  },
  q_math_14_23: {
    ka: { question: r`$AE$ নির্ণয় করো।`, answer: r`$DE \parallel BC$, তাই $\frac{AE}{AC} = \frac{AD}{AB}$।

$AE = \frac{4}{10} \times 15 = 6$ সে.মি.।` },
    kha: { question: r`$EC$ নির্ণয় করে দেখাও যে $AD : DB = AE : EC$।`, answer: r`$EC = 15 - 6 = 9$ সে.মি. এবং $DB = 10 - 4 = 6$ সে.মি.।

$AD : DB = 4 : 6 = 2 : 3$ এবং $AE : EC = 6 : 9 = 2 : 3$। তাই অনুপাত দুটি সমান।` },
    ga: { question: r`$BF$ ও $FC$ নির্ণয় করো।`, answer: r`কোণের সমদ্বিখণ্ডকের উপপাদ্য অনুসারে $BF : FC = AB : AC = 10 : 15 = 2 : 3$।

$BF = \frac{2}{5} \times 14 = 5.6$ সে.মি. এবং $FC = \frac{3}{5} \times 14 = 8.4$ সে.মি.।` },
    gha: { question: r`প্রমাণ করো যে $BF : FC = AB : AC$।`, answer: r`বিশেষ নির্বচন: $AF$, $\angle BAC$ কে সমদ্বিখণ্ডিত করে $BC$ কে $F$ তে ছেদ করেছে। প্রমাণ করতে হবে $BF : FC = AB : AC$।

অঙ্কন: $C$ দিয়ে $FA$ এর সমান্তরাল রেখা টানি, যা বর্ধিত $BA$ কে $G$ বিন্দুতে ছেদ করে।

প্রমাণের ধাপগুলো:
1. $FA \parallel CG$ ও $BG$ ছেদক, তাই $\angle AGC = \angle BAF$ (অনুরূপ কোণ)।
2. $AC$ ছেদক, তাই $\angle ACG = \angle CAF$ (একান্তর কোণ)।
3. $\angle BAF = \angle CAF$, তাই $\angle AGC = \angle ACG$; অতএব $AG = AC$।
4. $\triangle BCG$ এ $FA \parallel CG$, তাই $BF : FC = BA : AG$।
5. $AG = AC$ বসিয়ে $BF : FC = AB : AC$। (প্রমাণিত)` },
  },
  q_math_14_24: {
    ka: { question: r`$AD : DB$ কে সরল আকারে লেখো।`, answer: r`$AD : DB = 3 : 4.5 = 2 : 3$।` },
    kha: { question: r`$DE$ ও $BC$ সমান্তরাল কি না যুক্তিসহ লেখো।`, answer: r`$AE : EC = 4 : 6 = 2 : 3$, আর $AD : DB = 2 : 3$।

রেখাটি দুই বাহুকে সমান অনুপাতে ভাগ করেছে, তাই $DE \parallel BC$।` },
    ga: { question: r`প্রমাণ করো যে $DE \parallel BC$ হলে $AD : DB = AE : EC$।`, answer: r`বিশেষ নির্বচন: $\triangle ABC$ এ $DE \parallel BC$; $D$, $E$ যথাক্রমে $AB$, $AC$ এর উপর। প্রমাণ করতে হবে $AD : DB = AE : EC$।

অঙ্কন: $B, E$ এবং $C, D$ যোগ করি।

প্রমাণের ধাপগুলো:
1. $\triangle ADE$ ও $\triangle BDE$ এর উচ্চতা একই, তাই $\triangle ADE : \triangle BDE = AD : DB$।
2. $\triangle ADE$ ও $\triangle CDE$ এর উচ্চতা একই, তাই $\triangle ADE : \triangle CDE = AE : EC$।
3. $\triangle BDE$ ও $\triangle CDE$ একই ভূমি $DE$ ও একই সমান্তরালযুগলের মধ্যে, তাই ক্ষেত্রফল সমান।
4. অতএব $AD : DB = AE : EC$। (প্রমাণিত)` },
    gha: { question: r`প্রমাণ করো যে $AD : DB = AE : EC$ হলে $DE \parallel BC$।`, answer: r`বিশেষ নির্বচন: $\triangle ABC$ এর $AB$, $AC$ এর উপর $D$, $E$ এমন যে $AD : DB = AE : EC$। প্রমাণ করতে হবে $DE \parallel BC$।

অঙ্কন: $B, E$ এবং $C, D$ যোগ করি।

প্রমাণের ধাপগুলো:
1. সমান উচ্চতার কারণে $\triangle ADE : \triangle BDE = AD : DB$।
2. একইভাবে $\triangle ADE : \triangle CDE = AE : EC$।
3. দেওয়া শর্তে ডান পাশ দুটি সমান, তাই $\triangle BDE = \triangle CDE$।
4. ত্রিভুজ দুটি একই ভূমি $DE$ এর একই পাশে ও ক্ষেত্রফলে সমান, তাই $B$ ও $C$ থেকে $DE$ এর দূরত্ব সমান।
5. অতএব $DE \parallel BC$। (প্রমাণিত)` },
  },
  q_math_14_35: {
    ka: { question: r`$BC$ নির্ণয় করো।`, answer: r`$BC = \sqrt{6^2 + 8^2} = 10$ সে.মি.।` },
    kha: { question: r`প্রমাণ করো যে $\triangle ABD$ ও $\triangle CBA$ সদৃশ।`, answer: r`$\angle ADB = \angle CAB = 90^\circ$ এবং $\angle B$ দুই ত্রিভুজের সাধারণ কোণ।

তাই তৃতীয় কোণও সমান, $\angle BAD = \angle BCA$। সদৃশকোণী বলে ত্রিভুজ দুটি সদৃশ।` },
    ga: { question: r`$BD$, $AD$ ও $CD$ নির্ণয় করো।`, answer: r`সদৃশতা থেকে $\frac{BD}{BA} = \frac{AD}{CA} = \frac{AB}{CB} = \frac{6}{10}$।

$BD = 6 \times 0.6 = 3.6$ সে.মি., $AD = 8 \times 0.6 = 4.8$ সে.মি. এবং $CD = 10 - 3.6 = 6.4$ সে.মি.।` },
    gha: { question: r`প্রমাণ করো যে $AD^2 = BD \cdot CD$।`, answer: r`$\triangle ABD$ এ $\angle BAD = 90^\circ - \angle B$, আর $\triangle ABC$ এ $\angle C = 90^\circ - \angle B$। তাই $\angle BAD = \angle ACD$।

আবার $\angle ADB = \angle CDA = 90^\circ$। অতএব $\triangle ABD$ ও $\triangle CAD$ সদৃশ।

অনুরূপ বাহু থেকে $\frac{BD}{AD} = \frac{AD}{CD}$, অর্থাৎ $AD^2 = BD \cdot CD$। (প্রমাণিত)

যাচাই: $4.8^2 = 23.04$ এবং $3.6 \times 6.4 = 23.04$।` },
  },
  q_math_14_36: {
    ka: { question: r`$\triangle AOB$ ও $\triangle COD$ এর সমান কোণের জোড়াগুলো লেখো।`, answer: r`$\angle OAB = \angle OCD$ (একান্তর), $\angle OBA = \angle ODC$ (একান্তর) এবং $\angle AOB = \angle COD$ (বিপ্রতীপ)।` },
    kha: { question: r`$\triangle AOB$ ও $\triangle COD$ সদৃশ প্রমাণ করো।`, answer: r`$AB \parallel DC$ এবং $AC$, $BD$ ছেদক হওয়ায় একান্তর কোণ দুই জোড়া সমান। বিপ্রতীপ কোণও সমান।

তিনটি কোণ সমান বলে $\triangle AOB$ ও $\triangle COD$ সদৃশ। (প্রমাণিত)` },
    ga: { question: r`$AO$ ও $OC$ নির্ণয় করো।`, answer: r`সদৃশতা থেকে $\frac{AO}{OC} = \frac{AB}{CD} = \frac{15}{10} = \frac{3}{2}$।

$AC = 20$, তাই $AO = \frac{3}{5} \times 20 = 12$ সে.মি. এবং $OC = 8$ সে.মি.।` },
    gha: { question: r`$\triangle AOD$ ও $\triangle BOC$ এর ক্ষেত্রফল সমান কি না প্রমাণ করো।`, answer: r`$\triangle ADC$ ও $\triangle BDC$ একই ভূমি $DC$ এর উপর এবং $AB \parallel DC$ যুগলের মধ্যে, তাই এদের ক্ষেত্রফল সমান।

দুটি থেকেই সাধারণ অংশ $\triangle DOC$ বাদ দিলে থাকে $\triangle AOD = \triangle BOC$।

অতএব ক্ষেত্রফল সমান। (প্রমাণিত)` },
  },
  q_math_14_47: {
    ka: { question: r`$\triangle ABC : \triangle DEF$ নির্ণয় করো।`, answer: r`অনুপাত $= BC^2 : EF^2 = 36 : 64 = 9 : 16$।` },
    kha: { question: r`$\triangle DEF$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`$\frac{18}{\triangle DEF} = \frac{9}{16}$।

$\triangle DEF = 32$ বর্গ সে.মি.।` },
    ga: { question: r`প্রমাণ করো যে $\triangle ABC : \triangle DEF = BC^2 : EF^2$।`, answer: r`বিশেষ নির্বচন: $\triangle ABC$ ও $\triangle DEF$ সদৃশ, $BC$ ও $EF$ অনুরূপ। প্রমাণ করতে হবে ক্ষেত্রফলের অনুপাত $BC^2 : EF^2$।

অঙ্কন: $BC$ এর উপর $AG$ ও $EF$ এর উপর $DH$ লম্ব আঁকি।

প্রমাণের ধাপগুলো:
1. $\triangle ABC : \triangle DEF = (BC \times AG) : (EF \times DH)$।
2. $\triangle ABG$ ও $\triangle DEH$ এ $\angle B = \angle E$ এবং $\angle AGB = \angle DHE = 90^\circ$, তাই এরা সদৃশ।
3. অতএব $AG : DH = AB : DE = BC : EF$।
4. ধাপ ১ এ বসিয়ে অনুপাত $= BC^2 : EF^2$। (প্রমাণিত)` },
    gha: { question: r`$A$ ও $D$ থেকে অনুরূপ বাহুর উপর উচ্চতা নির্ণয় করে দেখাও যে উচ্চতার অনুপাত বাহুর অনুপাতের সমান।`, answer: r`$\frac{1}{2} \times 6 \times h = 18$ থেকে $h = 6$ সে.মি.।

$\frac{1}{2} \times 8 \times p = 32$ থেকে $p = 8$ সে.মি.।

$h : p = 6 : 8 = 3 : 4 = BC : EF$। তাই দুই অনুপাত সমান।` },
  },
  q_math_14_48: {
    ka: { question: r`$AD$ ও $DB$ নির্ণয় করো।`, answer: r`$AD = \frac{2}{5} \times 10 = 4$ সে.মি. এবং $DB = 6$ সে.মি.।` },
    kha: { question: r`$AB$ কে $2 : 3$ অনুপাতে অন্তর্বিভক্ত করার অঙ্কনের ধাপ লেখো।`, answer: r`অঙ্কনের ধাপগুলো নিচে দেওয়া হলো।

1. $A$ বিন্দুতে যেকোনো সূক্ষ্মকোণ করে $AX$ রশ্মি আঁকি।
2. $AX$ থেকে পরপর $AF = 2$ সে.মি. ও $FG = 3$ সে.মি. কেটে নিই।
3. $G, B$ যোগ করি।
4. $F$ দিয়ে $GB$ এর সমান্তরাল রেখা আঁকি, যা $AB$ কে $D$ তে ছেদ করে।` },
    ga: { question: r`উপরের অঙ্কনে $AD : DB = 2 : 3$ হয়, প্রমাণ করো।`, answer: r`$\triangle ABG$ এ $FD \parallel GB$, যেখানে $F$, $AG$ এর উপর এবং $D$, $AB$ এর উপর।

সমান্তরাল রেখা দুই বাহুকে সমান অনুপাতে ভাগ করে, তাই $AD : DB = AF : FG$।

অঙ্কন অনুসারে $AF : FG = 2 : 3$। অতএব $AD : DB = 2 : 3$। (প্রমাণিত)` },
    gha: { question: r`ট্রাপিজিয়াম $DBCE$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`$DE \parallel BC$ হওয়ায় $\triangle ADE$ ও $\triangle ABC$ সদৃশ, এবং $AD : AB = 2 : 5$।

$\triangle ADE = \left(\frac{2}{5}\right)^2 \times 100 = 16$ বর্গ সে.মি.।

ট্রাপিজিয়াম $DBCE = 100 - 16 = 84$ বর্গ সে.মি.।` },
  },
  q_math_14_59: {
    ka: { question: 'ষড়ভুজটির প্রতিসাম্য রেখা কয়টি?', answer: '৬টি।' },
    kha: { question: 'ঘূর্ণন প্রতিসমতার মাত্রা ও ক্ষুদ্রতম ঘূর্ণন কোণ কত?', answer: r`কেন্দ্র $O$ এর সাপেক্ষে এক পূর্ণ ঘূর্ণনে ষড়ভুজটি $6$ বার নিজের সাথে মেলে, তাই মাত্রা $6$।

ক্ষুদ্রতম কোণ $= 360^\circ \div 6 = 60^\circ$।` },
    ga: { question: 'প্রতিসাম্য রেখাগুলো বর্ণনা করো এবং প্রতিটি অন্তঃকোণ নির্ণয় করো।', answer: r`রেখাগুলো দুই রকম।

- তিনটি রেখা বিপরীত শীর্ষ যোগ করে: $AD$, $BE$, $CF$।
- তিনটি রেখা বিপরীত বাহুর মধ্যবিন্দু যোগ করে: $AB$ ও $DE$, $BC$ ও $EF$, $CD$ ও $FA$ এর মধ্যবিন্দু।

সব রেখা $O$ দিয়ে যায়। প্রতিটি অন্তঃকোণ $= \frac{(6-2) \times 180^\circ}{6} = 120^\circ$।` },
    gha: { question: 'সমবাহু ত্রিভুজ ও বর্গের সাথে তুলনা করে সুষম বহুভুজের প্রতিসমতার নিয়ম লেখো এবং সুষম অষ্টভুজে প্রয়োগ করো।', answer: r`তুলনাটি নিচের ছকে দেওয়া হলো।

| চিত্র | প্রতিসাম্য রেখা | ঘূর্ণন মাত্রা | ঘূর্ণন কোণ |
| :--- | :--- | :--- | :--- |
| সমবাহু ত্রিভুজ | ৩ | ৩ | $120^\circ$ |
| বর্গ | ৪ | ৪ | $90^\circ$ |
| সুষম ষড়ভুজ | ৬ | ৬ | $60^\circ$ |

অর্থাৎ $n$ বাহুর সুষম বহুভুজে রেখা $n$টি, মাত্রা $n$ এবং কোণ $360^\circ \div n$।

অষ্টভুজে রেখা $8$টি, মাত্রা $8$, কোণ $45^\circ$।` },
  },
  q_math_14_60: {
    ka: { question: 'আয়তটির প্রতিসাম্য রেখা কয়টি?', answer: '২টি; বিপরীত বাহুর মধ্যবিন্দু যোগকারী রেখা দুটি।' },
    kha: { question: 'রম্বসটির প্রতিসাম্য রেখা ও ঘূর্ণন প্রতিসমতার মাত্রা লেখো।', answer: r`কর্ণ দুটি অসমান, তাই এটি বর্গ নয়। প্রতিসাম্য রেখা ২টি, দুই কর্ণ বরাবর।

কর্ণের ছেদবিন্দুর সাপেক্ষে $180^\circ$ ঘোরালে মেলে, তাই মাত্রা $2$।` },
    ga: { question: 'অর্ধবৃত্তাকার ক্ষেত্র ও পূর্ণ বৃত্তের প্রতিসমতা তুলনা করো।', answer: r`অর্ধবৃত্তের প্রতিসাম্য রেখা একটি: ব্যাসের লম্বসমদ্বিখণ্ডক। পূর্ণ পাক ছাড়া এটি নিজের সাথে মেলে না, তাই ঘূর্ণন মাত্রা $1$।

পূর্ণ বৃত্তের কেন্দ্রগামী প্রতিটি রেখাই প্রতিসাম্য রেখা, তাই রেখা অসংখ্য। যেকোনো কোণে ঘোরালে মেলে, তাই ঘূর্ণন মাত্রাও অসীম।` },
    gha: { question: r`আয়তটির কর্ণ $AC$ প্রতিসাম্য রেখা কি না যাচাই করো।`, answer: r`$AC$ বরাবর ভাঁজ করলে $B$ বিন্দু $D$ এর উপর পড়তে হবে। এর জন্য $AC$ কে $BD$ এর লম্বসমদ্বিখণ্ডক হতে হয়।

তাহলে $AC$ এর উপরের বিন্দু $A$ থেকে $B$ ও $D$ সমদূরবর্তী হতো, অর্থাৎ $AB = AD$।

কিন্তু $AB = 8$ সে.মি. ও $AD = 5$ সে.মি.। তাই $AC$ প্রতিসাম্য রেখা নয়; একই কারণে $BD$ ও নয়।` },
  },
};
