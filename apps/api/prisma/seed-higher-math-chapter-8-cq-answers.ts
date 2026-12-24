import type { CqAnswerMap } from './seed-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const cqAnswers: CqAnswerMap = {
  q_hmath_8_51: {
    ka: { question: 'ধনাত্মক কোণ কাকে বলে?', answer: 'কোনো রশ্মিকে ঘড়ির কাঁটার বিপরীত দিকে ঘোরালে যে কোণ উৎপন্ন হয়, তাকে ধনাত্মক কোণ বলে।' },
    kha: { question: r`$OA$ কোন চতুর্ভাগে আছে? ব্যাখ্যা করো।`, answer: r`পূর্ণ পাকে রশ্মি একই জায়গায় ফেরে, তাই দুই পাক বাদ দিই: $785^{\circ} - 2 \times 360^{\circ} = 65^{\circ}$।

$65^{\circ}$ সূক্ষ্মকোণ, তাই $OA$ প্রথম চতুর্ভাগে।` },
    ga: { question: r`$OB$ এর অবস্থান নির্ণয় করো।`, answer: r`ঘড়ির দিকে ঘোরায় কোণটি $-460^{\circ}$।

$-460^{\circ} + 2 \times 360^{\circ} = 260^{\circ}$।

$180^{\circ} < 260^{\circ} < 270^{\circ}$, তাই $OB$ তৃতীয় চতুর্ভাগে।` },
    gha: { question: r`$\angle AOB$ এর ক্ষুদ্রতর মান কত? $OA$ কে ঘড়ির কাঁটার বিপরীতে কমপক্ষে কত ঘোরালে $OB$ এর সাথে মিলবে?`, answer: r`$OA$ আছে $65^{\circ}$ এ এবং $OB$ আছে $260^{\circ}$ এ।

বিপরীত দিকে $OA$ থেকে $OB$ পর্যন্ত ঘূর্ণন $260^{\circ} - 65^{\circ} = 195^{\circ}$, এটিই কমপক্ষে প্রয়োজন।

$195^{\circ}$ দুই সমকোণের বড়, তাই অন্য দিক দিয়ে ব্যবধান ছোট: $\angle AOB = 360^{\circ} - 195^{\circ} = 165^{\circ}$।` },
  },
  q_hmath_8_52: {
    ka: { question: 'চতুর্ভাগ কাকে বলে?', answer: 'পরস্পর লম্ব দুটি অক্ষরেখা সমতলকে যে চার ভাগে ভাগ করে, তার প্রতিটিকে চতুর্ভাগ বলে।' },
    kha: { question: '3 সেকেন্ড পরে শলাকাটি কোথায় থাকবে?', answer: r`কোণ $= 3 \times 150^{\circ} = 450^{\circ}$।

$450^{\circ} - 360^{\circ} = 90^{\circ}$, তাই শলাকাটি $OY$ বরাবর; কোনো চতুর্ভাগের ভিতরে নয়।` },
    ga: { question: '7 সেকেন্ডে শলাকাটি কয়টি পূর্ণ পাক দেয় এবং কোন চতুর্ভাগে থাকে?', answer: r`কোণ $= 7 \times 150^{\circ} = 1050^{\circ}$।

$1050^{\circ} = 2 \times 360^{\circ} + 330^{\circ}$, তাই পূর্ণ পাক 2টি।

অবশিষ্ট $330^{\circ}$ কোণ $270^{\circ}$ ও $360^{\circ}$ এর মধ্যে, তাই চতুর্থ চতুর্ভাগে।` },
    gha: { question: r`প্রমাণ করো যে, শুরুর পরের প্রথম 12 সেকেন্ডে শলাকাটি ঠিক 5 বার $OX$ বরাবর আসে।`, answer: r`$OX$ বরাবর আসতে কোণটি $360^{\circ}$ এর গুণিতক হতে হবে: $150t = 360k$, যেখানে $k$ ধনাত্মক পূর্ণসংখ্যা।

তাহলে $t = 2.4k$।

$0 < t \le 12$ হলে $0 < 2.4k \le 12$, অর্থাৎ $k = 1, 2, 3, 4, 5$।

সময়গুলো $2.4, 4.8, 7.2, 9.6, 12$ সেকেন্ড। অতএব ঠিক 5 বার।` },
  },
  q_hmath_8_53: {
    ka: { question: 'এক রেডিয়ান কাকে বলে?', answer: 'বৃত্তের ব্যাসার্ধের সমান দৈর্ঘ্যের চাপ কেন্দ্রে যে কোণ উৎপন্ন করে, তাকে এক রেডিয়ান বলে।' },
    kha: { question: r`$36^{\circ}$ কে রেডিয়ানে প্রকাশ করো।`, answer: r`$1^{\circ} = \frac{\pi}{180}$ রেডিয়ান।

$36^{\circ} = \frac{36\pi}{180} = \frac{\pi}{5} \approx 0.6283$ রেডিয়ান।` },
    ga: { question: 'রিমার বেগ নির্ণয় করো।', answer: r`ব্যাসার্ধ $r = 150$ মিটার।

$s = r\theta = 150 \times \frac{\pi}{5} = 30\pi \approx 94.25$ মিটার।

বেগ $= \frac{94.248}{12} \approx 7.85$ মিটার/সেকেন্ড।` },
    gha: { question: 'ওই চাপ যেতে চাকা কতবার ঘোরে? একই বেগে পুরো বৃত্তপথ ঘুরতে কি 2 মিনিট লাগবে? যাচাই করো।', answer: r`চাকার পরিধি $= 0.7\pi$ মিটার।

ঘূর্ণন সংখ্যা $= \frac{30\pi}{0.7\pi} = \frac{300}{7} \approx 42.86$ বার।

পুরো বৃত্ত $360^{\circ}$, যা $36^{\circ}$ এর 10 গুণ। বেগ একই থাকায় সময়ও 10 গুণ: $10 \times 12 = 120$ সেকেন্ড।

অতএব ঠিক 2 মিনিট লাগবে।` },
  },
  q_hmath_8_54: {
    ka: { question: r`$s = r\theta$ সূত্রে $\theta$ কোন এককে থাকে?`, answer: r`$\theta$ থাকে রেডিয়ান এককে।` },
    kha: { question: 'দেখাও যে, রেডিয়ান একটি ধ্রুব কোণ।', answer: r`$r$ ব্যাসার্ধের বৃত্তে চার ভাগের এক ভাগ চাপ $\frac{\pi r}{2}$ কেন্দ্রে এক সমকোণ করে। চাপ $r$ করে 1 রেডিয়ান। কোণ চাপের সমানুপাতিক, তাই

$$1 \text{ rad} = \frac{r}{\pi r / 2} \times 90^{\circ} = \frac{2}{\pi} \times 90^{\circ}$$

এতে $r$ নেই এবং $\pi$ ও সমকোণ ধ্রুব, তাই রেডিয়ান ধ্রুব কোণ।` },
    ga: { question: 'শহর দুটির দূরত্ব নির্ণয় করো।', answer: r`$\theta = 4^{\circ} = \frac{4\pi}{180} = \frac{\pi}{45}$ রেডিয়ান।

$s = 6440 \times \frac{\pi}{45} \approx 449.6$ কি.মি.।

দূরত্ব প্রায় 449.6 কি.মি. (ভূপৃষ্ঠ বরাবর)।` },
    gha: { question: 'পাহাড়টির উচ্চতা 1.5 কি.মি. এর বেশি, এই দাবিটি যাচাই করো।', answer: r`কোণটি খুব ছোট, তাই পাহাড়ের উচ্চতাকে 600 কি.মি. ব্যাসার্ধের বৃত্তের চাপ ধরা যায়।

$9' = \left(\frac{9}{60}\right)^{\circ} = \frac{3}{20} \times \frac{\pi}{180} = \frac{\pi}{1200}$ রেডিয়ান।

$s = 600 \times \frac{\pi}{1200} = \frac{\pi}{2} \approx 1.57$ কি.মি.।

$1.57 > 1.5$, তাই দাবিটি সঠিক।` },
  },
  q_hmath_8_55: {
    ka: { question: r`$\theta$ কোন চতুর্ভাগে?`, answer: r`$\tan\theta$ ধনাত্মক ও $\cos\theta$ ঋণাত্মক, তাই $\theta$ তৃতীয় চতুর্ভাগে।` },
    kha: { question: r`$\sin\theta$ ও $\cos\theta$ নির্ণয় করো।`, answer: r`তৃতীয় ভাগে $x = -15$, $y = -8$ ধরি। তাহলে $r = \sqrt{225 + 64} = 17$।

$\sin\theta = -\frac{8}{17}$ এবং $\cos\theta = -\frac{15}{17}$।` },
    ga: { question: r`$\frac{\sin\theta + \cos\theta}{\sec\theta + \tan\theta}$ এর মান নির্ণয় করো।`, answer: r`$\sec\theta = -\frac{17}{15}$, $\tan\theta = \frac{8}{15}$।

লব: $-\frac{8}{17} - \frac{15}{17} = -\frac{23}{17}$।

হর: $-\frac{17}{15} + \frac{8}{15} = -\frac{3}{5}$।

মান $= \frac{23}{17} \times \frac{5}{3} = \frac{115}{51}$।` },
    gha: { question: r`প্রমাণ করো যে, $(\sec\theta - \cos\theta)(\cosec\theta - \sin\theta)(\tan\theta + \cot\theta) = 1$।`, answer: r`প্রতিটি উৎপাদককে $\sin\theta$ ও $\cos\theta$ তে লিখি, কারণ তাতে কাটাকাটি সহজ হয়।

$\sec\theta - \cos\theta = \frac{1 - \cos^{2}\theta}{\cos\theta} = \frac{\sin^{2}\theta}{\cos\theta}$

$\cosec\theta - \sin\theta = \frac{1 - \sin^{2}\theta}{\sin\theta} = \frac{\cos^{2}\theta}{\sin\theta}$

$\tan\theta + \cot\theta = \frac{\sin^{2}\theta + \cos^{2}\theta}{\sin\theta\cos\theta} = \frac{1}{\sin\theta\cos\theta}$

তিনটি গুণ করলে লব ও হর দুটিই $\sin^{2}\theta\cos^{2}\theta$, তাই গুণফল $1$।` },
  },
  q_hmath_8_56: {
    ka: { question: r`প্রমাণ করো যে, $1 + \tan^{2}\theta = \sec^{2}\theta$।`, answer: r`$\sin^{2}\theta + \cos^{2}\theta = 1$ কে $\cos^{2}\theta$ দিয়ে ভাগ করলে $\tan^{2}\theta + 1 = \sec^{2}\theta$।` },
    kha: { question: r`দেখাও যে, $\cos\theta + \sin\theta = \sqrt{2}\cos\theta$।`, answer: r`দেওয়া আছে, $\cos\theta = (\sqrt{2} + 1)\sin\theta$।

দুই পাশকে $(\sqrt{2} - 1)$ দিয়ে গুণ করলে $(\sqrt{2} - 1)\cos\theta = \sin\theta$, কারণ $(\sqrt{2} + 1)(\sqrt{2} - 1) = 1$।

অতএব $\sqrt{2}\cos\theta = \cos\theta + \sin\theta$।` },
    ga: { question: r`$\tan\theta$ ও $\sec^{2}\theta$ এর মান নির্ণয় করো।`, answer: r`$(\sqrt{2} - 1)\cos\theta = \sin\theta$ থেকে $\tan\theta = \sqrt{2} - 1$।

$\sec^{2}\theta = 1 + (\sqrt{2} - 1)^{2} = 1 + 3 - 2\sqrt{2} = 4 - 2\sqrt{2}$।` },
    gha: { question: r`প্রমাণ করো যে, $\sqrt{\frac{1 - \sin\theta}{1 + \sin\theta}} = \sec\theta - \tan\theta$।`, answer: r`লব ও হরকে $(1 - \sin\theta)$ দিয়ে গুণ করি, যাতে হরে পূর্ণবর্গ আসে।

$$\frac{1 - \sin\theta}{1 + \sin\theta} = \frac{(1 - \sin\theta)^{2}}{1 - \sin^{2}\theta} = \frac{(1 - \sin\theta)^{2}}{\cos^{2}\theta}$$

$\theta$ সূক্ষ্মকোণ বলে $\cos\theta > 0$ এবং $1 - \sin\theta > 0$, তাই বর্গমূল ধনাত্মক:

$\frac{1 - \sin\theta}{\cos\theta} = \sec\theta - \tan\theta$।` },
  },
  q_hmath_8_57: {
    ka: { question: r`$\theta$ কোন চতুর্ভাগে?`, answer: r`$\cot\theta$ ধনাত্মক ও $\cos\theta$ ঋণাত্মক, তাই তৃতীয় চতুর্ভাগে।` },
    kha: { question: r`$\sin\left(\frac{\pi}{2} + \theta\right)$ ও $\cos(\pi - \theta)$ এর মান নির্ণয় করো।`, answer: r`$x = -7$, $y = -24$, $r = 25$; তাই $\cos\theta = -\frac{7}{25}$।

$\sin\left(\frac{\pi}{2} + \theta\right) = \cos\theta = -\frac{7}{25}$ এবং $\cos(\pi - \theta) = -\cos\theta = \frac{7}{25}$।` },
    ga: { question: r`$\frac{\sin(\pi - \theta) + \cos(2\pi - \theta)}{\tan(\pi + \theta)}$ এর মান নির্ণয় করো।`, answer: r`রূপান্তর করলে রাশিটি $\frac{\sin\theta + \cos\theta}{\tan\theta}$।

$\sin\theta = -\frac{24}{25}$, $\cos\theta = -\frac{7}{25}$, $\tan\theta = \frac{24}{7}$।

মান $= -\frac{31}{25} \times \frac{7}{24} = -\frac{217}{600}$।` },
    gha: { question: r`$\tan\left(\frac{3\pi}{2} - \theta\right) + \cot\left(\frac{\pi}{2} + \theta\right)$ এর মান নির্ণয় করো।`, answer: r`রূপান্তরের নিয়মে চিহ্ন ঠিক করতে $\theta$ কে সূক্ষ্মকোণ ধরা হয়, তবে পাওয়া সম্পর্কটি সব কোণের জন্যই খাটে।

$\frac{3\pi}{2} - \theta$ তে $n = 3$ বিজোড় এবং রূপটি তৃতীয় ভাগের, তাই $\tan\left(\frac{3\pi}{2} - \theta\right) = \cot\theta$।

$\frac{\pi}{2} + \theta$ দ্বিতীয় ভাগের রূপ, তাই $\cot\left(\frac{\pi}{2} + \theta\right) = -\tan\theta$।

মান $= \cot\theta - \tan\theta = \frac{7}{24} - \frac{24}{7} = -\frac{527}{168}$।` },
  },
  q_hmath_8_58: {
    ka: { question: r`$\cos\frac{13\pi}{6}$ এর মান কত?`, answer: r`$\cos\frac{13\pi}{6} = \cos\left(2\pi + \frac{\pi}{6}\right) = \frac{\sqrt{3}}{2}$।` },
    kha: { question: r`$A$ এর মান নির্ণয় করো।`, answer: r`$\sin\frac{7\pi}{3} = \frac{\sqrt{3}}{2}$, $\cos\frac{5\pi}{3} = \frac{1}{2}$, $\sin\frac{11\pi}{6} = -\frac{1}{2}$।

$A = \frac{3}{4} + \frac{1}{4} = 1$।` },
    ga: { question: r`$B$ এর মান নির্ণয় করো।`, answer: r`$\frac{5\pi}{14} = \frac{\pi}{2} - \frac{\pi}{7}$, তাই $\sin\frac{5\pi}{14} = \cos\frac{\pi}{7}$।

$\sin\frac{8\pi}{7} = -\sin\frac{\pi}{7}$ এবং $\sin\frac{9\pi}{14} = \sin\left(\frac{\pi}{2} + \frac{\pi}{7}\right) = \cos\frac{\pi}{7}$।

$B = 2\left(\sin^{2}\frac{\pi}{7} + \cos^{2}\frac{\pi}{7}\right) = 2$।` },
    gha: { question: r`প্রমাণ করো যে, $A + B + C = 3$।`, answer: r`$\cos\frac{9\pi}{4} = \cos\frac{\pi}{4}$ এবং $\cos\frac{5\pi}{4} = -\cos\frac{\pi}{4}$, তাই যোগফল $0$।

$\frac{31\pi}{36} = \pi - \frac{5\pi}{36}$, তাই $\sin\frac{31\pi}{36} = \sin\frac{5\pi}{36}$ এবং বিয়োগফল $0$।

অতএব $C = 0$ এবং $A + B + C = 1 + 2 + 0 = 3$।` },
  },
  q_hmath_8_59: {
    ka: { question: r`$\theta = \frac{\pi}{3}$ হলে $B$ এর মান কত?`, answer: r`$B = \frac{2}{\sqrt{3}} - \frac{1}{\sqrt{3}} = \frac{1}{\sqrt{3}}$।` },
    kha: { question: r`$B = \frac{1}{\sqrt{3}}$ হলে দেখাও যে, $\cosec\theta + \cot\theta = \sqrt{3}$।`, answer: r`$\cosec^{2}\theta - \cot^{2}\theta = 1$, অর্থাৎ $(\cosec\theta - \cot\theta)(\cosec\theta + \cot\theta) = 1$।

তাই $\cosec\theta + \cot\theta = \frac{1}{B} = \sqrt{3}$।` },
    ga: { question: r`$B = \frac{1}{\sqrt{3}}$ এবং $0 < \theta < 2\pi$ হলে $\theta$ নির্ণয় করো।`, answer: r`দুই সমীকরণ যোগ করলে $2\cosec\theta = \sqrt{3} + \frac{1}{\sqrt{3}} = \frac{4}{\sqrt{3}}$, তাই $\sin\theta = \frac{\sqrt{3}}{2}$।

বিয়োগ করলে $2\cot\theta = \sqrt{3} - \frac{1}{\sqrt{3}} = \frac{2}{\sqrt{3}}$, তাই $\cot\theta = \frac{1}{\sqrt{3}}$।

$\sin$ ও $\cot$ দুটিই ধনাত্মক, তাই প্রথম ভাগে: $\theta = \frac{\pi}{3}$।` },
    gha: { question: 'বর্গ করে সমাধান করলে কোন কোন বাড়তি মান আসে এবং কেন সেগুলো বাতিল হয়, বিশ্লেষণ করো।', answer: r`$\frac{1 - \cos\theta}{\sin\theta} = \frac{1}{\sqrt{3}}$ থেকে $\sqrt{3}(1 - \cos\theta) = \sin\theta$।

বর্গ করলে $3(1 - \cos\theta)^{2} = 1 - \cos^{2}\theta$, অর্থাৎ $(1 - \cos\theta)(2 - 4\cos\theta) = 0$।

তাই $\cos\theta = 1$ বা $\frac{1}{2}$।

- $\cos\theta = 1$ হলে $\sin\theta = 0$, তখন $B$ অসংজ্ঞায়িত (ব্যবধির ভিতরেও পড়ে না)।
- $\cos\theta = \frac{1}{2}$ থেকে $\theta = \frac{\pi}{3}, \frac{5\pi}{3}$।
- $\theta = \frac{5\pi}{3}$ এ $B = -\frac{1}{\sqrt{3}}$, কারণ বর্গ করায় চিহ্নের তথ্য হারিয়েছিল।

একমাত্র গ্রহণযোগ্য মান $\theta = \frac{\pi}{3}$।` },
  },
  q_hmath_8_60: {
    ka: { question: r`$a = \sqrt{3}$, $b = 1$, $\theta = \frac{\pi}{3}$ হলে $p$ কত?`, answer: r`$p = \sqrt{3} \times \frac{1}{2} - 1 \times \frac{\sqrt{3}}{2} = 0$।` },
    kha: { question: r`প্রমাণ করো যে, $a\sin\theta + b\cos\theta = \pm\sqrt{a^{2} + b^{2} - p^{2}}$।`, answer: r`ধরি $q = a\sin\theta + b\cos\theta$। $p$ ও $q$ বর্গ করে যোগ করলে $ab\sin\theta\cos\theta$ যুক্ত পদ দুটি কেটে যায়।

$p^{2} + q^{2} = a^{2}(\cos^{2}\theta + \sin^{2}\theta) + b^{2}(\sin^{2}\theta + \cos^{2}\theta) = a^{2} + b^{2}$

তাই $q = \pm\sqrt{a^{2} + b^{2} - p^{2}}$।` },
    ga: { question: r`$a = \sqrt{3}$, $b = 1$, $p = \sqrt{3}$ হলে $0 \le \theta \le 2\pi$ ব্যবধিতে সমাধান করো।`, answer: r`$\sqrt{3}\cos\theta = \sqrt{3} + \sin\theta$। বর্গ করে $\cos^{2}\theta = 1 - \sin^{2}\theta$ বসালে

$4\sin^{2}\theta + 2\sqrt{3}\sin\theta = 0$, তাই $\sin\theta = 0$ বা $-\frac{\sqrt{3}}{2}$।

যাচাই:

- $\theta = 0, 2\pi$ সমীকরণ মানে; $\theta = \pi$ মানে না।
- $\sin\theta = -\frac{\sqrt{3}}{2}$ হলে $\cos\theta = \frac{\sqrt{3} + \sin\theta}{\sqrt{3}} = \frac{1}{2}$, তাই $\theta = \frac{5\pi}{3}$।

সমাধান $\theta = 0, \frac{5\pi}{3}, 2\pi$।` },
    gha: { question: r`$a = \sqrt{3}$, $b = 1$, $p = 2$ হলে $0 \le \theta \le 2\pi$ এ সমাধান করো এবং $p$ কেন 2 এর বড় হতে পারে না, ব্যাখ্যা করো।`, answer: r`$\sqrt{3}\cos\theta = 2 + \sin\theta$। বর্গ করলে $3 - 3\sin^{2}\theta = 4 + 4\sin\theta + \sin^{2}\theta$, অর্থাৎ $(2\sin\theta + 1)^{2} = 0$।

$\sin\theta = -\frac{1}{2}$ এবং $\cos\theta = \frac{2 + \sin\theta}{\sqrt{3}} = \frac{\sqrt{3}}{2}$, তাই $\theta = \frac{11\pi}{6}$।

খ অংশের $p^{2} + q^{2} = a^{2} + b^{2} = 4$ থেকে $p^{2} = 4 - q^{2} \le 4$, কারণ $q^{2}$ ঋণাত্মক হয় না। তাই $p$ এর মান 2 ছাড়াতে পারে না।` },
  },
};
