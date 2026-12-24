import type { CqAnswerMap } from './math-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter6CqAnswers: CqAnswerMap = {
  q_math_6_11: {
    ka: { question: r`$AB$ দূরত্ব নির্ণয় করো।`, answer: r`$AB = |-4 - 6| = 10$ একক।` },
    kha: { question: r`$AC$ ও $CB$ দূরত্ব নির্ণয় করো।`, answer: r`$AC = |-4 - 2| = 6$ একক এবং $CB = |2 - 6| = 4$ একক।` },
    ga: { question: r`দেখাও যে $C$ বিন্দুটি $A$ ও $B$ এর অন্তর্বর্তী।`, answer: r`$A$, $C$, $B$ একই সরলরেখার তিনটি ভিন্ন বিন্দু।

$AC + CB = 6 + 4 = 10 = AB$।

অতএব অন্তর্বর্তিতার সংজ্ঞা অনুযায়ী $C$, $A$ ও $B$ এর অন্তর্বর্তী।` },
    gha: { question: r`রেখাটির $D$ বিন্দুর জন্য $AD = 3$ একক এবং $D$ বিন্দুটি $A$ ও $B$ এর অন্তর্বর্তী। $D$ এর স্থানাঙ্ক কি একাধিক হতে পারে? যুক্তি দাও।`, answer: r`$D$ এর স্থানাঙ্ক $d$ হলে $|-4 - d| = 3$, তাই $d = -1$ বা $d = -7$।

- $d = -1$ হলে $DB = 7$ এবং $AD + DB = 3 + 7 = 10 = AB$। শর্ত পূরণ হয়।
- $d = -7$ হলে $DB = 13$ এবং $AD + DB = 16 \ne AB$। এটি অন্তর্বর্তী নয়।

অতএব স্থানাঙ্ক কেবল একটি: $-1$।` },
  },
  q_math_6_12: {
    ka: { question: r`$P$ ও $Q$ বিন্দু দিয়ে সরলরেখা সম্পর্কিত স্বীকার্যটি লেখো।`, answer: 'দুটি ভিন্ন বিন্দুর জন্য একটি ও কেবল একটি সরলরেখা আছে, যাতে উভয় বিন্দু অবস্থিত।' },
    kha: { question: 'উপপাদ্য ও অনুসিদ্ধান্তের পার্থক্য লেখো।', answer: 'যে গুরুত্বপূর্ণ প্রতিজ্ঞা যুক্তি দিয়ে প্রমাণ করা হয় ও পরের প্রমাণে ব্যবহৃত হয় তা উপপাদ্য। কোনো উপপাদ্যের সিদ্ধান্ত থেকে সরাসরি যে প্রতিজ্ঞা পাওয়া যায় তা অনুসিদ্ধান্ত।' },
    ga: { question: r`প্রমাণ করো যে $l$ ও $m$ রেখার একটির বেশি সাধারণ বিন্দু থাকতে পারে না।`, answer: r`**দেওয়া আছে:** $l$ ও $m$ দুটি ভিন্ন সরলরেখা, যারা পরস্পরকে ছেদ করেছে।

**প্রমাণ করতে হবে:** এদের সাধারণ বিন্দু কেবল একটি।

**প্রমাণ (বিরোধ পদ্ধতি):** ধরি, $l$ ও $m$ এর দুটি ভিন্ন সাধারণ বিন্দু $X$ ও $Y$ আছে। তাহলে $X$ ও $Y$ দিয়ে দুটি ভিন্ন সরলরেখা যায়। কিন্তু দুটি ভিন্ন বিন্দু দিয়ে কেবল একটি সরলরেখা যায়। এটি বিরোধ।

অতএব $l$ ও $m$ এর সাধারণ বিন্দু একটিই।` },
    gha: { question: r`$P$, $Q$, $R$ বিন্দুগুলো জোড়ায় জোড়ায় যোগ করলে কয়টি সরলরেখা ও কয়টি সমতল নির্দিষ্ট হয়? রেখাগুলো কি একই সমতলে থাকবে? যুক্তি দাও।`, answer: r`জোড়া তিনটি: $(P, Q)$, $(Q, R)$, $(R, P)$। বিন্দুগুলো সমরেখ নয়, তাই রেখা তিনটি আলাদা: $PQ$, $QR$, $RP$।

অসমরেখ তিন বিন্দু দিয়ে কেবল একটি সমতল যায়।

প্রতিটি রেখার দুটি বিন্দু ঐ সমতলে আছে। কোনো সমতলের দুটি বিন্দুগামী সরলরেখা ঐ সমতলেই থাকে। তাই তিনটি রেখাই একই সমতলে অবস্থিত।` },
  },
  q_math_6_23: {
    ka: { question: r`$\angle AOC + \angle COB$ কত এবং কেন?`, answer: r`$180^\circ$। সরলরেখার একটি বিন্দুতে একটি রশ্মি মিলিত হলে উৎপন্ন সন্নিহিত কোণ দুটির সমষ্টি দুই সমকোণ।` },
    kha: { question: r`$x$ এবং কোণ দুটির মান নির্ণয় করো।`, answer: r`$(3x + 15) + (2x + 5) = 180$, বা $5x = 160$, তাই $x = 32$।

$\angle AOC = 111^\circ$ এবং $\angle COB = 69^\circ$।` },
    ga: { question: r`$\angle AOC$ ও $\angle COB$ এর সমদ্বিখণ্ডক যথাক্রমে $OM$ ও $ON$ হলে $\angle MON$ নির্ণয় করো।`, answer: r`$\angle MOC = \frac{111^\circ}{2} = 55.5^\circ$ এবং $\angle CON = \frac{69^\circ}{2} = 34.5^\circ$।

$\angle MON = 55.5^\circ + 34.5^\circ = 90^\circ$।` },
    gha: { question: r`$CO$ কে $D$ পর্যন্ত বাড়ালে $O$ বিন্দুতে উৎপন্ন চারটি কোণের সমষ্টি কত, প্রতিটি কোণ নির্ণয় করে দেখাও।`, answer: r`$CD$ ও $AB$ সরলরেখা $O$ তে ছেদ করেছে, তাই বিপ্রতীপ কোণ সমান।

$\angle BOD = \angle AOC = 111^\circ$ এবং $\angle AOD = \angle COB = 69^\circ$।

সমষ্টি $= 111^\circ + 69^\circ + 111^\circ + 69^\circ = 360^\circ$, অর্থাৎ চার সমকোণ।` },
  },
  q_math_6_24: {
    ka: { question: r`$\angle POR$ এর বিপ্রতীপ কোণের নাম ও মান লেখো।`, answer: r`বিপ্রতীপ কোণ $\angle QOS = 48^\circ$।` },
    kha: { question: r`$\angle POS$ ও $\angle ROQ$ নির্ণয় করো।`, answer: r`$PQ$ রেখার উপর $\angle ROQ = 180^\circ - 48^\circ = 132^\circ$।

$\angle POS$ এর বিপ্রতীপ $\angle ROQ$, তাই $\angle POS = 132^\circ$।` },
    ga: { question: r`প্রমাণ করো যে $\angle POR = \angle QOS$।`, answer: r`**দেওয়া আছে:** $PQ$ ও $RS$ সরলরেখা $O$ বিন্দুতে ছেদ করেছে।

**প্রমাণ করতে হবে:** $\angle POR = \angle QOS$।

**প্রমাণ:** $PQ$ সরলরেখার $O$ বিন্দুতে $OR$ রশ্মি মিলেছে, তাই $\angle POR + \angle ROQ = 180^\circ$।

আবার $RS$ সরলরেখার $O$ বিন্দুতে $OQ$ রশ্মি মিলেছে, তাই $\angle ROQ + \angle QOS = 180^\circ$।

অতএব $\angle POR + \angle ROQ = \angle ROQ + \angle QOS$, অর্থাৎ $\angle POR = \angle QOS$।` },
    gha: { question: r`$OT$, $\angle POR$ এর সমদ্বিখণ্ডক। $TO$ কে $U$ পর্যন্ত বাড়ালে প্রমাণ করো যে $OU$, $\angle QOS$ কে সমদ্বিখণ্ডিত করে।`, answer: r`$\angle POT = \angle TOR = 24^\circ$।

$TU$ ও $PQ$ সরলরেখা $O$ তে ছেদ করেছে, তাই $\angle QOU = \angle POT = 24^\circ$।

$TU$ ও $RS$ সরলরেখা $O$ তে ছেদ করেছে, তাই $\angle SOU = \angle ROT = 24^\circ$।

অতএব $\angle QOU = \angle SOU$, অর্থাৎ $OU$, $\angle QOS$ এর সমদ্বিখণ্ডক।` },
  },
  q_math_6_35: {
    ka: { question: r`$\angle EPB$ ও $\angle PQD$ কোন ধরনের কোণ-জোড়া? এদের সম্পর্ক কী?`, answer: 'এরা অনুরূপ কোণ। রেখা দুটি সমান্তরাল বলে কোণ দুটি সমান।' },
    kha: { question: r`$x$ ও $\angle EPB$ নির্ণয় করো।`, answer: r`$4x = 3x + 18$, তাই $x = 18$।

$\angle EPB = 4 \times 18^\circ = 72^\circ$।` },
    ga: { question: r`$P$ ও $Q$ বিন্দুতে উৎপন্ন আটটি কোণের মান কারণসহ লেখো।`, answer: r`$P$ বিন্দুতে:
- $\angle EPB = 72^\circ$।
- এর বিপ্রতীপ $\angle APQ = 72^\circ$।
- সন্নিহিত $\angle EPA = 108^\circ$ এবং তার বিপ্রতীপ $\angle BPQ = 108^\circ$।

$Q$ বিন্দুতে অনুরূপ কোণ সমান বলে $\angle PQD = 72^\circ$, $\angle CQF = 72^\circ$, $\angle PQC = 108^\circ$ এবং $\angle DQF = 108^\circ$।` },
    gha: { question: r`$\angle BPQ$ ও $\angle PQD$ এর সমদ্বিখণ্ডক দুটি $R$ বিন্দুতে মিলিত হলে প্রমাণ করো যে $\angle PRQ = 90^\circ$।`, answer: r`$\angle BPQ$ ও $\angle PQD$ ছেদকের একই পাশের অন্তঃস্থ কোণ, তাই $\angle BPQ + \angle PQD = 180^\circ$।

সমদ্বিখণ্ডক বলে $\angle RPQ + \angle PQR = \frac{180^\circ}{2} = 90^\circ$।

$\triangle PQR$ এর তিন কোণের সমষ্টি $180^\circ$, তাই $\angle PRQ = 180^\circ - 90^\circ = 90^\circ$।` },
  },
  q_math_6_36: {
    ka: { question: r`$\angle PQD$ কত? কারণ লেখো।`, answer: r`$\angle PQD = \angle GPB = 65^\circ$, কারণ $AB \parallel CD$ এবং এরা অনুরূপ কোণ।` },
    kha: { question: r`$\angle QRE$ নির্ণয় করো।`, answer: r`$CD \parallel EF$, তাই অনুরূপ কোণ $\angle QRF = \angle PQD = 65^\circ$।

$EF$ সরলরেখার উপর $\angle QRE = 180^\circ - 65^\circ = 115^\circ$।` },
    ga: { question: r`প্রমাণ করো যে $AB \parallel EF$।`, answer: r`$AB \parallel CD$ বলে $\angle GPB = \angle PQD$ (অনুরূপ কোণ)।

$CD \parallel EF$ বলে $\angle PQD = \angle QRF$ (অনুরূপ কোণ)।

অতএব $\angle GPB = \angle QRF$। $GH$ ছেদক $AB$ ও $EF$ এর সাথে সমান অনুরূপ কোণ তৈরি করেছে, তাই $AB \parallel EF$।` },
    gha: { question: r`$\angle GPB$ ও $\angle PQD$ এর সমদ্বিখণ্ডক যথাক্রমে $PM$ ও $QN$ হলে প্রমাণ করো যে $PM \parallel QN$।`, answer: r`$PM$ সমদ্বিখণ্ডক, তাই $\angle GPM = \frac{65^\circ}{2} = 32.5^\circ$।

$QN$ সমদ্বিখণ্ডক, তাই $\angle PQN = \frac{65^\circ}{2} = 32.5^\circ$।

$PM$ ও $QN$ রেখাকে $GH$ ছেদক কেটেছে এবং অনুরূপ কোণ $\angle GPM = \angle PQN$। অতএব $PM \parallel QN$।` },
  },
  q_math_6_47: {
    ka: { question: r`$\angle ACD$ এর সাথে $\angle A$ ও $\angle B$ এর সম্পর্ক লেখো।`, answer: r`$\angle ACD = \angle A + \angle B$।` },
    kha: { question: r`$x$ এর মান নির্ণয় করো।`, answer: r`$(2x + 5) + (x + 15) = 110$, বা $3x = 90$, তাই $x = 30$।` },
    ga: { question: r`তিনটি অন্তঃস্থ কোণ নির্ণয় করে বাহু ও কোণভেদে ত্রিভুজটির প্রকার লেখো।`, answer: r`$\angle A = 65^\circ$, $\angle B = 45^\circ$ এবং $\angle ACB = 180^\circ - 110^\circ = 70^\circ$।

সব কোণ $90^\circ$ এর কম, তাই ত্রিভুজটি সূক্ষ্মকোণী।

তিন কোণ অসমান, তাই বিপরীত বাহুগুলোও অসমান; ত্রিভুজটি বিষমবাহু।` },
    gha: { question: r`প্রমাণ করো যে $\triangle ABC$ এর তিন কোণের সমষ্টি দুই সমকোণ।`, answer: r`**দেওয়া আছে:** $\triangle ABC$।

**প্রমাণ করতে হবে:** $\angle A + \angle B + \angle ACB = 180^\circ$।

**অঙ্কন:** $C$ বিন্দু দিয়ে $CE \parallel BA$ আঁকি ($BC$ কে $D$ পর্যন্ত বাড়ানো আছে)।

**প্রমাণ:**

১. $BA \parallel CE$ এবং $AC$ ছেদক, তাই $\angle A = \angle ACE$ (একান্তর কোণ)।

২. $BA \parallel CE$ এবং $BD$ ছেদক, তাই $\angle B = \angle ECD$ (অনুরূপ কোণ)।

৩. যোগ করে $\angle A + \angle B = \angle ACD$।

৪. উভয় পাশে $\angle ACB$ যোগ করে $\angle A + \angle B + \angle ACB = \angle ACD + \angle ACB = 180^\circ$। (প্রমাণিত)` },
  },
  q_math_6_48: {
    ka: { question: r`$\angle C$ নির্ণয় করো।`, answer: r`$\angle C = 180^\circ - 70^\circ - 60^\circ = 50^\circ$।` },
    kha: { question: r`$\angle BOC$ নির্ণয় করো।`, answer: r`$\angle OBC = 30^\circ$ এবং $\angle OCB = 25^\circ$।

$\angle BOC = 180^\circ - 30^\circ - 25^\circ = 125^\circ$।` },
    ga: { question: r`যেকোনো $\triangle ABC$ এর জন্য প্রমাণ করো যে $\angle BOC = 90^\circ + \frac{1}{2}\angle A$।`, answer: r`**দেওয়া আছে:** $BO$ ও $CO$ যথাক্রমে $\angle B$ ও $\angle C$ এর সমদ্বিখণ্ডক।

**প্রমাণ:** $\triangle BOC$ তে $\angle BOC = 180^\circ - \frac{1}{2}(\angle B + \angle C)$।

$\triangle ABC$ তে $\angle B + \angle C = 180^\circ - \angle A$।

অতএব $\angle BOC = 180^\circ - \frac{1}{2}(180^\circ - \angle A) = 90^\circ + \frac{1}{2}\angle A$। (প্রমাণিত)` },
    gha: { question: r`$B$ ও $C$ বিন্দুর বহিঃস্থ কোণের সমদ্বিখণ্ডক দুটি $P$ বিন্দুতে মিলিত হলে $\angle BPC$ নির্ণয় করো।`, answer: r`$B$ তে বহিঃস্থ কোণ $180^\circ - 60^\circ = 120^\circ$, তাই $\angle CBP = 60^\circ$।

$C$ তে বহিঃস্থ কোণ $180^\circ - 50^\circ = 130^\circ$, তাই $\angle BCP = 65^\circ$।

$\triangle BPC$ তে $\angle BPC = 180^\circ - 60^\circ - 65^\circ = 55^\circ$।

যাচাই: $90^\circ - \frac{1}{2} \times 70^\circ = 55^\circ$।` },
  },
  q_math_6_59: {
    ka: { question: r`$\triangle ABD$ ও $\triangle ACD$ এর সাধারণ বাহু কোনটি?`, answer: r`$AD$।` },
    kha: { question: r`প্রমাণ করো যে $\triangle ABD \cong \triangle ACD$।`, answer: r`$\triangle ABD$ ও $\triangle ACD$ তে $AB = AC$ (দেওয়া), $BD = CD$ ($D$ মধ্যবিন্দু) এবং $AD$ সাধারণ।

বাহু-বাহু-বাহু উপপাদ্য অনুযায়ী $\triangle ABD \cong \triangle ACD$।` },
    ga: { question: r`দেখাও যে $\angle ABC = \angle ACB$ এবং $AD$, $\angle BAC$ এর সমদ্বিখণ্ডক।`, answer: r`$\triangle ABD \cong \triangle ACD$, তাই অনুরূপ কোণ সমান।

$\angle ABD = \angle ACD$, অর্থাৎ $\angle ABC = \angle ACB$।

আবার $\angle BAD = \angle CAD$, তাই $AD$, $\angle BAC$ কে সমদ্বিখণ্ডিত করে।` },
    gha: { question: r`প্রমাণ করো যে $PB = PC$।`, answer: r`$\triangle ABP$ ও $\triangle ACP$ তে $AB = AC$, $AP$ সাধারণ এবং অন্তর্ভুক্ত $\angle BAP = \angle CAP$ (গ থেকে)।

বাহু-কোণ-বাহু উপপাদ্য অনুযায়ী $\triangle ABP \cong \triangle ACP$।

অতএব $PB = PC$। (প্রমাণিত)` },
  },
  q_math_6_60: {
    ka: { question: r`$O$ বিন্দুতে $\angle AOC$ এর সমান বিপ্রতীপ কোণ কোনটি?`, answer: r`$\angle BOD$।` },
    kha: { question: r`প্রমাণ করো যে $\triangle AOC \cong \triangle BOD$।`, answer: r`$\triangle AOC$ ও $\triangle BOD$ তে $AO = BO$, $CO = DO$ (সমদ্বিখণ্ডিত বলে) এবং অন্তর্ভুক্ত $\angle AOC = \angle BOD$ (বিপ্রতীপ কোণ)।

বাহু-কোণ-বাহু উপপাদ্য অনুযায়ী $\triangle AOC \cong \triangle BOD$।` },
    ga: { question: r`দেখাও যে $AC = BD$ এবং $AC \parallel BD$।`, answer: r`সর্বসমতা থেকে $AC = BD$ এবং $\angle OAC = \angle OBD$।

$AC$ ও $BD$ রেখাকে $AB$ ছেদক কেটেছে, আর $\angle OAC$ ও $\angle OBD$ একান্তর কোণ। একান্তর কোণ সমান, তাই $AC \parallel BD$।` },
    gha: { question: r`প্রমাণ করো যে $\triangle ABC \cong \triangle BAD$।`, answer: r`প্রথমে $\triangle AOD$ ও $\triangle BOC$ তে $AO = BO$, $DO = CO$ এবং অন্তর্ভুক্ত $\angle AOD = \angle BOC$ (বিপ্রতীপ)। তাই $\triangle AOD \cong \triangle BOC$ এবং $AD = BC$।

এখন $\triangle ABC$ ও $\triangle BAD$ তে $AB = BA$ (সাধারণ), $BC = AD$ এবং $AC = BD$।

বাহু-বাহু-বাহু উপপাদ্য অনুযায়ী $\triangle ABC \cong \triangle BAD$। (প্রমাণিত)` },
  },
  q_math_6_71: {
    ka: { question: r`$AC$ এর দৈর্ঘ্য নির্ণয় করো।`, answer: r`$AC = \sqrt{6^{2} + 8^{2}} = \sqrt{100} = 10$ সেমি।` },
    kha: { question: r`$DE$ এর দৈর্ঘ্য কত এবং এটি কোন বাহুর সমান্তরাল?`, answer: r`মধ্যবিন্দু উপপাদ্য অনুযায়ী $DE \parallel BC$ এবং $DE = \frac{1}{2} \times 8 = 4$ সেমি।` },
    ga: { question: r`দেখাও যে $\triangle ADE$ সমকোণী এবং $AD^{2} + DE^{2} = AE^{2}$।`, answer: r`$DE \parallel BC$ এবং $AB$ ছেদক, তাই অনুরূপ কোণ $\angle ADE = \angle ABC = 90^\circ$।

$AD = 3$ সেমি, $DE = 4$ সেমি এবং $AE = \frac{1}{2}AC = 5$ সেমি।

$3^{2} + 4^{2} = 25 = 5^{2}$, তাই $AD^{2} + DE^{2} = AE^{2}$।` },
    gha: { question: r`প্রমাণ করো যে $\triangle ADE$, $\triangle DBF$, $\triangle EFC$ ও $\triangle FED$ সর্বসম, এবং $\triangle DEF$ এর ক্ষেত্রফল নির্ণয় করো।`, answer: r`মধ্যবিন্দু উপপাদ্য থেকে $DE = 4$, $EF = \frac{1}{2}AB = 3$ এবং $DF = \frac{1}{2}AC = 5$ সেমি।

মধ্যবিন্দু বলে $AD = DB = 3$, $BF = FC = 4$ এবং $AE = EC = 5$ সেমি।

তাই চারটি ত্রিভুজের প্রতিটির বাহু 3, 4 ও 5 সেমি। বাহু-বাহু-বাহু উপপাদ্য অনুযায়ী তারা সর্বসম।

$\triangle ABC$ এর ক্ষেত্রফল $\frac{1}{2} \times 6 \times 8 = 24$ বর্গ সেমি। চারটি সমান ভাগের একটি $\triangle DEF$, তাই তার ক্ষেত্রফল 6 বর্গ সেমি।` },
  },
  q_math_6_72: {
    ka: { question: 'দেখাও যে প্রদত্ত দৈর্ঘ্যগুলো দিয়ে ত্রিভুজ গঠন সম্ভব।', answer: r`বৃহত্তম বাহু 9 সেমি এবং অপর দুটির সমষ্টি $7 + 8 = 15 > 9$। তাই ত্রিভুজ গঠন সম্ভব।` },
    kha: { question: r`$\angle A$, $\angle B$, $\angle C$ কে বড় থেকে ছোট ক্রমে সাজাও।`, answer: r`বিপরীত বাহু: $\angle B$ এর $CA = 9$, $\angle A$ এর $BC = 8$, $\angle C$ এর $AB = 7$।

বড় বাহুর বিপরীত কোণ বড়, তাই $\angle B > \angle A > \angle C$।` },
    ga: { question: r`প্রমাণ করো যে $AB + AC > 2AD$।`, answer: r`**দেওয়া আছে:** $\triangle ABC$ এর $BC$ এর মধ্যবিন্দু $D$।

**প্রমাণ করতে হবে:** $AB + AC > 2AD$।

**অঙ্কন:** $AD$ কে $E$ পর্যন্ত বাড়াই যেন $DE = AD$ হয়; $C$, $E$ যোগ করি।

**প্রমাণ:** $\triangle ABD$ ও $\triangle ECD$ তে $BD = CD$, $AD = ED$ এবং $\angle ADB = \angle EDC$ (বিপ্রতীপ)। বাহু-কোণ-বাহু অনুযায়ী ত্রিভুজ দুটি সর্বসম, তাই $AB = EC$।

$\triangle ACE$ তে $AC + CE > AE$। অতএব $AC + AB > 2AD$। (প্রমাণিত)` },
    gha: { question: r`প্রমাণ করো যে $AD$ এর দৈর্ঘ্য 5 সেমি অপেক্ষা বড় এবং 8 সেমি অপেক্ষা ছোট।`, answer: r`**ঊর্ধ্বসীমা:** গ থেকে $2AD < 7 + 9 = 16$, তাই $AD < 8$ সেমি।

**নিম্নসীমা:** $BD = DC = 4$ সেমি। $\triangle ADC$ তে দুই বাহুর অন্তর তৃতীয় বাহুর চেয়ে ছোট, তাই $AC - DC < AD$, অর্থাৎ $9 - 4 = 5 < AD$।

অতএব $5 < AD < 8$। (প্রমাণিত)` },
  },
};
