import type { CqAnswerMap } from './math-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter15CqAnswers: CqAnswerMap = {
  q_math_15_11: {
    ka: { question: r`$\triangle ABC$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`ক্ষেত্রফল $= \frac{1}{2} \times 12 \times 8 = 48$ বর্গ সে.মি.।` },
    kha: { question: r`$\triangle ABD$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`$BD = \frac{12}{2} = 6$ সে.মি. এবং উচ্চতা 8 সে.মি.ই থাকে।

তাই $\triangle ABD = \frac{1}{2} \times 6 \times 8 = 24$ বর্গ সে.মি.।` },
    ga: { question: 'প্রমাণ করো যে, ত্রিভুজের মধ্যমা ত্রিভুজক্ষেত্রকে সমান ক্ষেত্রফলের দুটি অংশে ভাগ করে।', answer: r`**প্রদত্ত:** $\triangle ABC$ এর $AD$ মধ্যমা, অর্থাৎ $BD = DC$।

**প্রমাণ করতে হবে:** $\triangle ABD = \triangle ADC$।

**অঙ্কন:** $A$ থেকে $BC$ এর ওপর $AL$ লম্ব টানি।

**প্রমাণ:** $\triangle ABD = \frac{1}{2} \times BD \times AL$ এবং $\triangle ADC = \frac{1}{2} \times DC \times AL$।

যেহেতু $BD = DC$, তাই $\triangle ABD = \triangle ADC$। (প্রমাণিত)` },
    gha: { question: r`দেখাও যে, $\triangle ABE$ এর ক্ষেত্রফল $\triangle ABC$ এর এক-চতুর্থাংশ এবং $\triangle BEC$ এর ক্ষেত্রফল তার অর্ধেক।`, answer: r`$\triangle ABD$ এ $BE$ একটি মধ্যমা, কারণ $E$, $AD$ এর মধ্যবিন্দু। তাই $\triangle ABE = \triangle BED = \frac{24}{2} = 12$ বর্গ সে.মি.।

$12 = \frac{48}{4}$, অতএব $\triangle ABE = \frac{1}{4} \triangle ABC$।

একইভাবে $\triangle ADC$ এ $CE$ মধ্যমা, তাই $\triangle DEC = 12$ বর্গ সে.মি.।

অতএব $\triangle BEC = 12 + 12 = 24 = \frac{1}{2} \triangle ABC$।` },
  },
  q_math_15_12: {
    ka: { question: r`$\triangle ABC$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`ভূমি $BC = 10$ ও উচ্চতা 8, তাই $\triangle ABC = \frac{1}{2} \times 10 \times 8 = 40$ বর্গ সে.মি.।` },
    kha: { question: r`$\triangle DBC$ এর ক্ষেত্রফল কত? কারণ লেখো।`, answer: r`$\triangle ABC$ ও $\triangle DBC$ একই ভূমি $BC$ এর ওপর এবং $BC \parallel AD$ রেখাযুগলের মধ্যে অবস্থিত।

তাই $\triangle DBC = \triangle ABC = 40$ বর্গ সে.মি.।` },
    ga: { question: r`প্রমাণ করো যে, $\triangle AOB = \triangle DOC$।`, answer: r`খ থেকে, $\triangle ABC = \triangle DBC$।

উভয় ত্রিভুজের সাধারণ অংশ $\triangle OBC$। দুই পাশ থেকে তা বাদ দিই:

$\triangle ABC - \triangle OBC = \triangle DBC - \triangle OBC$

অতএব $\triangle AOB = \triangle DOC$। (প্রমাণিত)` },
    gha: { question: r`$\triangle AOB$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`$AD \parallel BC$ হওয়ায় $\triangle AOD$ ও $\triangle COB$ সদৃশ। তাই তাদের উচ্চতার অনুপাত $AD : BC = 6 : 10 = 3 : 5$।

দুই উচ্চতার যোগফল 8 সে.মি., তাই $\triangle OBC$ এর উচ্চতা $8 \times \frac{5}{8} = 5$ সে.মি.।

$\triangle OBC = \frac{1}{2} \times 10 \times 5 = 25$ বর্গ সে.মি.।

অতএব $\triangle AOB = 40 - 25 = 15$ বর্গ সে.মি.।` },
  },
  q_math_15_23: {
    ka: { question: r`$ABCD$ আয়তের ক্ষেত্রফল নির্ণয় করো।`, answer: r`ক্ষেত্রফল $= 8 \times 5 = 40$ বর্গ সে.মি.।` },
    kha: { question: r`$ABEF$ সামান্তরিকের ক্ষেত্রফল কত? যুক্তি দাও।`, answer: r`$ABCD$ ও $ABEF$ একই ভূমি $AB$ এর ওপর এবং $AB$ ও $CD$ রেখার মধ্যে অবস্থিত। আয়তও একটি সামান্তরিক।

তাই $ABEF$ এর ক্ষেত্রফল 40 বর্গ সে.মি.।` },
    ga: { question: 'প্রমাণ করো যে, একই ভূমির ওপর এবং একই সমান্তরাল রেখাযুগলের মধ্যে অবস্থিত সামান্তরিকক্ষেত্রসমূহের ক্ষেত্রফল সমান।', answer: r`**প্রদত্ত:** $ABCD$ ও $ABEF$ সামান্তরিক একই ভূমি $AB$ এর ওপর এবং $AB \parallel FC$ রেখাযুগলের মধ্যে।

**প্রমাণ করতে হবে:** দুটির ক্ষেত্রফল সমান।

**অঙ্কন:** $A, C$ এবং $A, E$ যোগ করি।

**প্রমাণ:** $\triangle ABC$ ও $\triangle ABE$ একই ভূমি $AB$ এর ওপর এবং একই সমান্তরাল রেখাযুগলের মধ্যে, তাই $\triangle ABC = \triangle ABE$।

কর্ণ সামান্তরিককে দুটি সর্বসম ত্রিভুজে ভাগ করে। তাই $ABCD = 2 \triangle ABC$ এবং $ABEF = 2 \triangle ABE$।

অতএব $ABCD$ ও $ABEF$ এর ক্ষেত্রফল সমান। (প্রমাণিত)` },
    gha: { question: r`আয়ত ও $ABEF$ সামান্তরিকের পরিসীমার তুলনা করো।`, answer: r`আয়তের পরিসীমা $= 2(8 + 5) = 26$ সে.মি.।

সামান্তরিকের পরিসীমা $= 2(8 + 13) = 42$ সে.মি.।

সামান্তরিকের পরিসীমা $42 - 26 = 16$ সে.মি. বেশি।

কারণ, $A$ থেকে $CD$ রেখার লম্ব দূরত্ব $AD = 5$ সে.মি., আর $AF$ হেলানো রেখাংশ বা অতিভুজ, যা লম্বের চেয়ে বড়।` },
  },
  q_math_15_24: {
    ka: { question: r`$\triangle AOB$ এর ক্ষেত্রফল কত?`, answer: r`কর্ণদ্বয় সামান্তরিককে চারটি সমান ক্ষেত্রফলের ত্রিভুজে ভাগ করে। তাই $\triangle AOB = \frac{96}{4} = 24$ বর্গ সে.মি.।` },
    kha: { question: r`প্রমাণ করো যে, $\triangle AOB = \triangle BOC$।`, answer: r`সামান্তরিকের কর্ণদ্বয় পরস্পরকে সমদ্বিখণ্ডিত করে, তাই $AO = OC$।

অর্থাৎ $\triangle ABC$ এ $BO$ একটি মধ্যমা। মধ্যমা ত্রিভুজক্ষেত্রকে সমান দুভাগ করে।

অতএব $\triangle AOB = \triangle BOC$।` },
    ga: { question: 'প্রমাণ করো যে, কর্ণ দুটি দ্বারা গঠিত চারটি ত্রিভুজের ক্ষেত্রফল সমান।', answer: r`**প্রদত্ত:** $ABCD$ সামান্তরিকের কর্ণদ্বয় $O$ তে ছেদ করে।

**প্রমাণ করতে হবে:** $\triangle AOB = \triangle BOC = \triangle COD = \triangle DOA$।

**প্রমাণ:** $AO = OC$ এবং $BO = OD$।

- $\triangle ABC$ এ $BO$ মধ্যমা, তাই $\triangle AOB = \triangle BOC$।
- $\triangle BCD$ এ $CO$ মধ্যমা, তাই $\triangle BOC = \triangle COD$।
- $\triangle CDA$ এ $DO$ মধ্যমা, তাই $\triangle COD = \triangle DOA$।

অতএব চারটি ত্রিভুজের ক্ষেত্রফল সমান। (প্রমাণিত)` },
    gha: { question: r`$E, O$ যোগ করলে $\triangle AOE$ ও চতুর্ভুজ $EBCO$ এর ক্ষেত্রফলের অনুপাত কত হবে?`, answer: r`$\triangle AOB$ এ $OE$ মধ্যমা। তাই $\triangle AOE = \triangle EOB = \frac{24}{2} = 12$ বর্গ সে.মি.।

চতুর্ভুজ $EBCO = \triangle EOB + \triangle BOC = 12 + 24 = 36$ বর্গ সে.মি.।

অনুপাত $= 12 : 36 = 1 : 3$।` },
  },
  q_math_15_35: {
    ka: { question: r`$BC$ এর দৈর্ঘ্য নির্ণয় করো।`, answer: r`$BC = \sqrt{12^{2} + 16^{2}} = \sqrt{400} = 20$ সে.মি.।` },
    kha: { question: r`$BD$ এর দৈর্ঘ্য নির্ণয় করো।`, answer: r`$\triangle ABD$ এ $\angle A = 90^\circ$।

$BD = \sqrt{12^{2} + 5^{2}} = \sqrt{169} = 13$ সে.মি.।` },
    ga: { question: r`প্রমাণ করো যে, $BC^{2} + AD^{2} = BD^{2} + AC^{2}$ এবং প্রদত্ত মানে যাচাই করো।`, answer: r`**প্রমাণ:** $\triangle ABC$ সমকোণী, তাই $BC^{2} = AB^{2} + AC^{2}$।

$\triangle ABD$ সমকোণী, তাই $BD^{2} = AB^{2} + AD^{2}$।

প্রথমটির উভয় পাশে $AD^{2}$ যোগ করি:

$BC^{2} + AD^{2} = (AB^{2} + AD^{2}) + AC^{2} = BD^{2} + AC^{2}$। (প্রমাণিত)

**যাচাই:** বাম পাশ $400 + 25 = 425$ এবং ডান পাশ $169 + 256 = 425$।` },
    gha: { question: r`$\triangle ABD$ ও $\triangle BDC$ এর ক্ষেত্রফলের অনুপাত নির্ণয় করো এবং $AD : DC$ এর সাথে তুলনা করো।`, answer: r`$\triangle ABD = \frac{1}{2} \times 5 \times 12 = 30$ বর্গ সে.মি.।

$DC = 16 - 5 = 11$ সে.মি., এবং $\triangle BDC = \frac{1}{2} \times 11 \times 12 = 66$ বর্গ সে.মি.।

অনুপাত $= 30 : 66 = 5 : 11$, যা $AD : DC$ এর সমান।

কারণ দুটি ত্রিভুজের ভূমি একই রেখায় এবং $B$ থেকে উচ্চতা একই।` },
  },
  q_math_15_36: {
    ka: { question: r`$\triangle PQD$ ও $\triangle RQD$ এর ক্ষেত্রফলের অনুপাত কত?`, answer: r`$QD$ মধ্যমা, তাই $PD = DR$ এবং দুই ত্রিভুজের উচ্চতা একই। অনুপাত $1 : 1$।` },
    kha: { question: r`$PQ = QR = PR = 8$ সে.মি. হলে $QD$ কত?`, answer: r`সমবাহু ত্রিভুজে মধ্যমা ভূমির ওপর লম্ব। $PD = 4$ সে.মি.।

$QD = \sqrt{8^{2} - 4^{2}} = \sqrt{48} = 4\sqrt{3}$ সে.মি.।` },
    ga: { question: r`প্রমাণ করো যে, $PQ^{2} + QR^{2} = 2(PD^{2} + QD^{2})$।`, answer: r`**অঙ্কন:** $Q$ থেকে $PR$ রেখার ওপর $QE$ লম্ব টানি। ধরি $E$, $D$ থেকে $R$ এর দিকে আছে। অন্য দিকে থাকলে $P$ ও $R$ এর ভূমিকা অদলবদল হবে।

**প্রমাণ:** $PD = DR$। তখন $PE = PD + DE$, আর $RE$ হলো $PD$ ও $DE$ এর অন্তর।

$PQ^{2} = QE^{2} + (PD + DE)^{2}$

$QR^{2} = QE^{2} + (PD - DE)^{2}$

যোগ করে পাই, $PQ^{2} + QR^{2} = 2QE^{2} + 2DE^{2} + 2PD^{2}$।

সমকোণী $\triangle QED$ থেকে $QE^{2} + DE^{2} = QD^{2}$।

অতএব $PQ^{2} + QR^{2} = 2(PD^{2} + QD^{2})$। (প্রমাণিত)` },
    gha: { question: r`$PQ = QR = PR$ হলে প্রমাণ করো যে, $4QD^{2} = 3PQ^{2}$।`, answer: r`এখানে $QR = PQ$ এবং $PD = \frac{PR}{2} = \frac{PQ}{2}$।

গ এর সম্পর্কে বসাই:

$2PQ^{2} = 2\left(\frac{PQ^{2}}{4} + QD^{2}\right)$

বা, $PQ^{2} = \frac{PQ^{2}}{4} + QD^{2}$

বা, $QD^{2} = \frac{3PQ^{2}}{4}$

অতএব $4QD^{2} = 3PQ^{2}$। (প্রমাণিত)` },
  },
  q_math_15_47: {
    ka: { question: r`$\triangle ABC$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`ক্ষেত্রফল $= \frac{1}{2} \times 10 \times 6 = 30$ বর্গ সে.মি.।` },
    kha: { question: r`পেন্সিল, কম্পাস ও স্কেল দিয়ে $\angle x$ আঁকার বিবরণ দাও।`, answer: r`১. একটি রশ্মি $OP$ আঁকি।

২. $O$ কে কেন্দ্র করে যেকোনো ব্যাসার্ধে একটি বৃত্তচাপ আঁকি, যা $OP$ কে $M$ বিন্দুতে ছেদ করে।

৩. $M$ কে কেন্দ্র করে একই ব্যাসার্ধে আরেকটি চাপ আঁকি, যা আগের চাপকে $N$ বিন্দুতে ছেদ করে।

৪. $O, N$ যোগ করে বাড়াই। তাহলে $\angle NOM = 60^\circ$, কারণ $\triangle OMN$ সমবাহু।` },
    ga: { question: r`$\triangle ABC$ এর সমান ক্ষেত্রফলের এবং একটি কোণ $\angle x$ এর সমান এমন সামান্তরিক আঁকার বিবরণ দাও।`, answer: r`১. $BC$ কে $E$ বিন্দুতে সমদ্বিখণ্ডিত করি।

২. $EC$ রেখাংশের $E$ বিন্দুতে $\angle CEF = \angle x$ আঁকি।

৩. $A$ দিয়ে $BC$ এর সমান্তরাল রশ্মি $AG$ টানি, যা $EF$ রশ্মিকে $F$ বিন্দুতে ছেদ করে।

৪. $C$ দিয়ে $EF$ এর সমান্তরাল $CG$ টানি, যা $AG$ রশ্মিকে $G$ বিন্দুতে ছেদ করে।

তাহলে $ECGF$ নির্ণেয় সামান্তরিক।` },
    gha: { question: r`অঙ্কনটির যথার্থতা প্রমাণ করো এবং সামান্তরিকের পরিসীমা নির্ণয় করো ($\sqrt{3} = 1.732$ ধরে, দুই দশমিক স্থান পর্যন্ত)।`, answer: r`**প্রমাণ:** $A, E$ যোগ করি। $AE$ মধ্যমা, তাই $\triangle ABC = 2 \triangle AEC$।

$ECGF$ ও $\triangle AEC$ একই ভূমি $EC$ এর ওপর এবং $EC \parallel AG$ রেখার মধ্যে। তাই $ECGF = 2 \triangle AEC = \triangle ABC$। অঙ্কনমতে $\angle CEF = \angle x$।

**পরিসীমা:** $EC = 5$ সে.মি.। উচ্চতা 6 সে.মি. হওয়ায় $EF \sin 60^\circ = 6$।

$EF = \frac{12}{\sqrt{3}} = 4\sqrt{3}$ সে.মি.।

পরিসীমা $= 2(5 + 4\sqrt{3}) = 10 + 8 \times 1.732 = 23.856$, অর্থাৎ প্রায় 23.86 সে.মি.।` },
  },
  q_math_15_48: {
    ka: { question: r`$\triangle ABD$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`$\triangle ABD = \frac{1}{2} \times 8 \times 6 = 24$ বর্গ সে.মি.।` },
    kha: { question: r`$ABCD$ চতুর্ভুজের ক্ষেত্রফল নির্ণয় করো।`, answer: r`কর্ণ $BD$ চতুর্ভুজটিকে দুটি ত্রিভুজে ভাগ করে।

ক্ষেত্রফল $= \triangle ABD + \triangle BCD = 24 + 18 = 42$ বর্গ সে.মি.।` },
    ga: { question: r`চতুর্ভুজটির সমান ক্ষেত্রফলের $\triangle ADE$ আঁকার বিবরণ ও প্রমাণ দাও, যেখানে $E$ থাকবে $AB$ এর বর্ধিতাংশে। $BE$ কত?`, answer: r`**অঙ্কন:** $B, D$ যোগ করি। $C$ দিয়ে $CE \parallel DB$ টানি, যা $AB$ এর বর্ধিতাংশকে $E$ তে ছেদ করে। $D, E$ যোগ করি।

**প্রমাণ:** $\triangle BDC$ ও $\triangle BDE$ একই ভূমি $BD$ এর ওপর এবং $DB \parallel CE$, তাই তাদের ক্ষেত্রফল সমান।

উভয় পাশে $\triangle ABD$ যোগ করলে, $ABCD = \triangle ADE$।

**$BE$ নির্ণয়:** $\triangle BDE = 18$, এবং ভূমি $BE$ এর ওপর $D$ থেকে উচ্চতা 6 সে.মি.।

$\frac{1}{2} \times BE \times 6 = 18$, তাই $BE = 6$ সে.মি.।` },
    gha: { question: r`চতুর্ভুজটির সমান ক্ষেত্রফলের একটি আয়ত আঁকার বিবরণ দাও এবং আয়তটির বাহুর দৈর্ঘ্য নির্ণয় করো।`, answer: r`আয়ত হলো এমন সামান্তরিক যার একটি কোণ $90^\circ$।

১. গ এর মতো $\triangle ADE$ আঁকি। $AE = 8 + 6 = 14$ সে.মি.।

২. $AE$ এর মধ্যবিন্দু $G$ নিই, তাই $AG = 7$ সে.মি.।

৩. $A$ বিন্দুতে $AE$ এর ওপর লম্ব $AK$ টানি।

৪. $G$ দিয়ে $GH \parallel AK$ এবং $D$ দিয়ে $KH \parallel AE$ টানি। $KH$ রেখা $AK$ কে $K$ তে ও $GH$ কে $H$ তে ছেদ করে।

তাহলে $AGHK$ নির্ণেয় আয়ত, যার বাহু 7 সে.মি. ও 6 সে.মি.।

**যাচাই:** $7 \times 6 = 42$ বর্গ সে.মি., যা চতুর্ভুজের ক্ষেত্রফলের সমান।` },
  },
};
