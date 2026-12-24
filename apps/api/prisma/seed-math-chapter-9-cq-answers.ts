import type { CqAnswerMap } from './math-question-utils';

/** Keeps LaTeX backslashes as written. */
const r = String.raw;

export const mathChapter9CqAnswers: CqAnswerMap = {
  q_math_9_51: {
    ka: { question: r`$AC$ এর দৈর্ঘ্য নির্ণয় করো।`, answer: r`$AC = \sqrt{AB^2 + BC^2} = \sqrt{144 + 25} = 13$ সে.মি.।` },
    kha: { question: r`$\sin A$, $\cos A$ ও $\tan A$ নির্ণয় করো।`, answer: r`$\angle A$ এর বিপরীত বাহু $BC = 5$, সন্নিহিত বাহু $AB = 12$, অতিভুজ $AC = 13$।

$\sin A = \frac{5}{13}$, $\cos A = \frac{12}{13}$, $\tan A = \frac{5}{12}$।` },
    ga: { question: r`দেখাও যে $\cosec^2 A - \cot^2 A = 1$।`, answer: r`$\cosec A = \frac{13}{5}$ এবং $\cot A = \frac{12}{5}$।

বামপক্ষ $= \frac{169}{25} - \frac{144}{25} = \frac{25}{25} = 1 =$ ডানপক্ষ।` },
    gha: { question: r`প্রমাণ করো যে $\sin A\cos C + \cos A\sin C = 1$।`, answer: r`$\angle C$ এর বিপরীত বাহু $AB = 12$ এবং সন্নিহিত বাহু $BC = 5$।

তাই $\sin C = \frac{12}{13}$, $\cos C = \frac{5}{13}$।

বামপক্ষ $= \frac{5}{13} \times \frac{5}{13} + \frac{12}{13} \times \frac{12}{13} = \frac{25 + 144}{169} = 1 =$ ডানপক্ষ।` },
  },
  q_math_9_52: {
    ka: { question: r`$\cot\theta$ এর মান কত?`, answer: r`$\cot\theta = \frac{1}{\tan\theta} = \frac{4}{3}$।` },
    kha: { question: r`$\sin\theta$ ও $\cos\theta$ নির্ণয় করো।`, answer: r`বিপরীত বাহু $3k$ ও সন্নিহিত বাহু $4k$ ধরি, যেখানে $k > 0$।

অতিভুজ $= \sqrt{9k^2 + 16k^2} = 5k$।

অতএব $\sin\theta = \frac{3}{5}$ এবং $\cos\theta = \frac{4}{5}$।` },
    ga: { question: r`$\frac{4\sin\theta - \cos\theta}{4\sin\theta + \cos\theta}$ এর মান নির্ণয় করো।`, answer: r`লব $= \frac{12}{5} - \frac{4}{5} = \frac{8}{5}$।

হর $= \frac{12}{5} + \frac{4}{5} = \frac{16}{5}$।

রাশিটির মান $= \frac{8}{16} = \frac{1}{2}$।` },
    gha: { question: r`এমন সমকোণী ত্রিভুজের অতিভুজ 20 সে.মি. হলে ক্ষেত্রফল কত? অতিভুজ 35 সে.মি. করলে $\sin\theta$ বদলাবে কি? যুক্তি দাও।`, answer: r`অতিভুজ 20 সে.মি. হলে $5k = 20$, তাই $k = 4$।

লম্ব বাহু দুটি 12 সে.মি. ও 16 সে.মি.। ক্ষেত্রফল $= \frac{1}{2} \times 12 \times 16 = 96$ বর্গ সে.মি.।

অতিভুজ 35 সে.মি. হলে $k = 7$, বিপরীত বাহু 21 সে.মি.।

তখনও $\sin\theta = \frac{21}{35} = \frac{3}{5}$। কোণ একই থাকলে ত্রিভুজ দুটি সদৃশ, তাই অনুপাত বদলায় না।` },
  },
  q_math_9_53: {
    ka: { question: r`$\sec^2\theta - \tan^2\theta$ এর মান কত?`, answer: r`অভেদ অনুযায়ী $\sec^2\theta - \tan^2\theta = 1$।` },
    kha: { question: r`$P = 3$ হলে $\sec\theta - \tan\theta$ নির্ণয় করো।`, answer: r`$(\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1$।

বা, $3(\sec\theta - \tan\theta) = 1$।

অতএব $\sec\theta - \tan\theta = \frac{1}{3}$।` },
    ga: { question: r`$P = 3$ হলে $\sin\theta$ এর মান নির্ণয় করো।`, answer: r`$\sec\theta + \tan\theta = 3$ এবং $\sec\theta - \tan\theta = \frac{1}{3}$।

যোগ করে $2\sec\theta = \frac{10}{3}$, তাই $\sec\theta = \frac{5}{3}$।

বিয়োগ করে $2\tan\theta = \frac{8}{3}$, তাই $\tan\theta = \frac{4}{3}$।

$\sin\theta = \frac{\tan\theta}{\sec\theta} = \frac{4}{5}$।` },
    gha: { question: r`যেকোনো সূক্ষ্মকোণ $\theta$ এর জন্য প্রমাণ করো যে $\frac{P^2 - 1}{P^2 + 1} = \sin\theta$।`, answer: r`প্রথমে $P = \frac{1 + \sin\theta}{\cos\theta}$।

$P^2 = \frac{(1 + \sin\theta)^2}{1 - \sin^2\theta} = \frac{1 + \sin\theta}{1 - \sin\theta}$।

$P^2 - 1 = \frac{2\sin\theta}{1 - \sin\theta}$ এবং $P^2 + 1 = \frac{2}{1 - \sin\theta}$।

ভাগ করলে $\frac{P^2 - 1}{P^2 + 1} = \sin\theta$। (প্রমাণিত)` },
  },
  q_math_9_54: {
    ka: { question: r`$a + b$ নির্ণয় করো।`, answer: r`$a + b = \tan A + \sin A + \tan A - \sin A = 2\tan A$।` },
    kha: { question: r`দেখাও যে $ab = \tan^2 A\sin^2 A$।`, answer: r`$ab = \tan^2 A - \sin^2 A = \frac{\sin^2 A}{\cos^2 A} - \sin^2 A$।

$= \frac{\sin^2 A(1 - \cos^2 A)}{\cos^2 A} = \tan^2 A\sin^2 A$।` },
    ga: { question: r`প্রমাণ করো যে $a^2 - b^2 = 4\sqrt{ab}$।`, answer: r`বামপক্ষ $= (a + b)(a - b) = 2\tan A \times 2\sin A = 4\tan A\sin A$।

$A$ সূক্ষ্মকোণ, তাই $\tan A$ ও $\sin A$ ধনাত্মক। ফলে $\sqrt{ab} = \tan A\sin A$।

ডানপক্ষ $= 4\tan A\sin A$। অতএব $a^2 - b^2 = 4\sqrt{ab}$। (প্রমাণিত)` },
    gha: { question: r`$A = 60^\circ$ হলে $a$ ও $b$ নির্ণয় করে সম্পর্কটি যাচাই করো।`, answer: r`$a = \sqrt{3} + \frac{\sqrt{3}}{2} = \frac{3\sqrt{3}}{2}$ এবং $b = \sqrt{3} - \frac{\sqrt{3}}{2} = \frac{\sqrt{3}}{2}$।

বামপক্ষ $= \frac{27}{4} - \frac{3}{4} = 6$।

ডানপক্ষ $= 4\sqrt{\frac{9}{4}} = 6$। দুই পক্ষ সমান।` },
  },
  q_math_9_55: {
    ka: { question: r`$\angle QPM$ এর মান কত?`, answer: r`সমবাহু ত্রিভুজে $\angle QPR = 60^\circ$। লম্ব $PM$ এই কোণকে সমান দুই ভাগ করে, তাই $\angle QPM = 30^\circ$।` },
    kha: { question: r`$QM$ ও $PM$ নির্ণয় করো।`, answer: r`$PM$ লম্ব হওয়ায় $M$, $QR$ এর মধ্যবিন্দু। তাই $QM = 4$ সে.মি.।

$PM = \sqrt{8^2 - 4^2} = \sqrt{48} = 4\sqrt{3}$ সে.মি.।` },
    ga: { question: r`$\triangle PQM$ থেকে $\sin 30^\circ$, $\cos 30^\circ$ ও $\tan 60^\circ$ এর মান নির্ণয় করো।`, answer: r`$\angle QPM = 30^\circ$ ধরলে বিপরীত বাহু $QM$, সন্নিহিত বাহু $PM$, অতিভুজ $PQ$।

$\sin 30^\circ = \frac{4}{8} = \frac{1}{2}$ এবং $\cos 30^\circ = \frac{4\sqrt{3}}{8} = \frac{\sqrt{3}}{2}$।

$\angle PQM = 60^\circ$ ধরলে বিপরীত বাহু $PM$, সন্নিহিত বাহু $QM$।

$\tan 60^\circ = \frac{4\sqrt{3}}{4} = \sqrt{3}$।` },
    gha: { question: r`যাচাই করো: $\sin 60^\circ = \frac{2\tan 30^\circ}{1 + \tan^2 30^\circ}$ এবং $\cos 60^\circ = 2\cos^2 30^\circ - 1$।`, answer: r`প্রথম সম্পর্কের ডানপক্ষ $= \frac{\frac{2}{\sqrt{3}}}{1 + \frac{1}{3}} = \frac{2}{\sqrt{3}} \times \frac{3}{4} = \frac{\sqrt{3}}{2} = \sin 60^\circ$।

দ্বিতীয় সম্পর্কের ডানপক্ষ $= 2 \times \frac{3}{4} - 1 = \frac{1}{2} = \cos 60^\circ$।

দুটি সম্পর্কই সত্য।` },
  },
  q_math_9_56: {
    ka: { question: r`$\sin 2A$ এর মান কত?`, answer: r`$\sin 2A = \sin 60^\circ = \frac{\sqrt{3}}{2}$।` },
    kha: { question: r`দেখাও যে $\sin 2A = 2\sin A\cos A$।`, answer: r`ডানপক্ষ $= 2 \times \frac{1}{2} \times \frac{\sqrt{3}}{2} = \frac{\sqrt{3}}{2}$।

বামপক্ষ $= \sin 60^\circ = \frac{\sqrt{3}}{2}$। দুই পক্ষ সমান।` },
    ga: { question: r`দেখাও যে $\cos 3A = 4\cos^3 A - 3\cos A$।`, answer: r`বামপক্ষ $= \cos 90^\circ = 0$।

$\cos^3 30^\circ = \frac{3\sqrt{3}}{8}$, তাই $4\cos^3 A = \frac{3\sqrt{3}}{2}$।

ডানপক্ষ $= \frac{3\sqrt{3}}{2} - \frac{3\sqrt{3}}{2} = 0$। দুই পক্ষ সমান।` },
    gha: { question: r`$\tan 2A = \frac{2\tan A}{1 - \tan^2 A}$ যাচাই করো। $\tan 2A = 2\tan A$ লেখা যায় কি?`, answer: r`বামপক্ষ $= \tan 60^\circ = \sqrt{3}$।

ডানপক্ষ $= \frac{\frac{2}{\sqrt{3}}}{1 - \frac{1}{3}} = \frac{2}{\sqrt{3}} \times \frac{3}{2} = \sqrt{3}$। সূত্রটি সত্য।

কিন্তু $2\tan A = \frac{2}{\sqrt{3}}$, যা $\sqrt{3}$ এর সমান নয়। তাই $\tan 2A = 2\tan A$ লেখা যায় না।` },
  },
  q_math_9_57: {
    ka: { question: r`$\theta = 40^\circ$ হলে এর পূরক কোণ কত?`, answer: r`পূরক কোণ $= 90^\circ - 40^\circ = 50^\circ$।` },
    kha: { question: r`প্রমাণ করো যে $P^2 + Q^2 = 1$।`, answer: r`$P = \sin(90^\circ - \theta) = \cos\theta$ এবং $Q = \cos(90^\circ - \theta) = \sin\theta$।

$P^2 + Q^2 = \cos^2\theta + \sin^2\theta = 1$। (প্রমাণিত)` },
    ga: { question: r`$\sec(90^\circ - \theta) = \frac{5}{3}$ হলে $\cosec\theta - \cot\theta$ নির্ণয় করো।`, answer: r`$\sec(90^\circ - \theta) = \cosec\theta = \frac{5}{3}$।

$\theta$ সূক্ষ্মকোণ, তাই $\cot\theta = \sqrt{\frac{25}{9} - 1} = \frac{4}{3}$।

$\cosec\theta - \cot\theta = \frac{5}{3} - \frac{4}{3} = \frac{1}{3}$।` },
    gha: { question: r`প্রমাণ করো যে $\frac{P}{1 + Q} + \frac{1 + Q}{P} = 2\sec\theta$, এবং $Q = \frac{3}{5}$ হলে এর মান বের করো।`, answer: r`বামপক্ষ $= \frac{\cos\theta}{1 + \sin\theta} + \frac{1 + \sin\theta}{\cos\theta}$।

$= \frac{\cos^2\theta + (1 + \sin\theta)^2}{\cos\theta(1 + \sin\theta)} = \frac{2 + 2\sin\theta}{\cos\theta(1 + \sin\theta)} = 2\sec\theta$। (প্রমাণিত)

$Q = \sin\theta = \frac{3}{5}$ হলে $\cos\theta = \frac{4}{5}$, তাই মান $2 \times \frac{5}{4} = \frac{5}{2}$।` },
  },
  q_math_9_58: {
    ka: { question: r`$90^\circ$ কোণের কোন দুটি ত্রিকোণমিতিক অনুপাত অসংজ্ঞায়িত?`, answer: r`$\tan 90^\circ$ ও $\sec 90^\circ$ অসংজ্ঞায়িত।` },
    kha: { question: r`$\cot 0^\circ$ ও $\cosec 0^\circ$ কেন সংজ্ঞায়িত নয়?`, answer: r`$\cot\theta = \frac{\cos\theta}{\sin\theta}$ এবং $\cosec\theta = \frac{1}{\sin\theta}$।

$\sin 0^\circ = 0$, তাই দুটিতেই হর শূন্য হয়। শূন্য দিয়ে ভাগ করা যায় না।` },
    ga: { question: r`$\frac{\sin 90^\circ + \cos 0^\circ + \cosec 90^\circ}{\sec 0^\circ + \tan 0^\circ + \cot 90^\circ}$ এর মান নির্ণয় করো।`, answer: r`লব $= 1 + 1 + 1 = 3$।

হর $= 1 + 0 + 0 = 1$।

রাশিটির মান $3$।` },
    gha: { question: r`ত্রিকোণমিতিক সারণি ছাড়া প্রমাণ করো যে $\sin^2 A + \sin^2 5A = 1$ এবং $\tan A\tan 5A = 1$।`, answer: r`$A = 15^\circ$, তাই $5A = 75^\circ = 90^\circ - A$।

$\sin 5A = \sin(90^\circ - A) = \cos A$।

অতএব $\sin^2 A + \sin^2 5A = \sin^2 A + \cos^2 A = 1$।

আবার $\tan 5A = \tan(90^\circ - A) = \cot A$।

অতএব $\tan A\tan 5A = \tan A\cot A = 1$। (প্রমাণিত)` },
  },
  q_math_9_59: {
    ka: { question: r`$A - B$ এর মান কত?`, answer: r`$\tan(A - B) = \frac{1}{\sqrt{3}} = \tan 30^\circ$, তাই $A - B = 30^\circ$।` },
    kha: { question: r`$A + B$ এর মান নির্ণয় করো।`, answer: r`$A$ ও $B$ সূক্ষ্মকোণ, তাই $0^\circ < A + B < 180^\circ$।

এই সীমায় $\cos(A + B) = 0$ হয় কেবল $A + B = 90^\circ$ হলে।` },
    ga: { question: r`$A$ ও $B$ নির্ণয় করো।`, answer: r`$A - B = 30^\circ$ এবং $A + B = 90^\circ$।

যোগ করে $2A = 120^\circ$, তাই $A = 60^\circ$।

অতএব $B = 30^\circ$।` },
    gha: { question: r`যাচাই করো: $\sin(A + B) = \sin A\cos B + \cos A\sin B$ এবং $\cos(A - B) = \cos A\cos B + \sin A\sin B$।`, answer: r`প্রথমটিতে বামপক্ষ $\sin 90^\circ = 1$।

ডানপক্ষ $= \frac{\sqrt{3}}{2} \times \frac{\sqrt{3}}{2} + \frac{1}{2} \times \frac{1}{2} = 1$।

দ্বিতীয়টিতে বামপক্ষ $\cos 30^\circ = \frac{\sqrt{3}}{2}$।

ডানপক্ষ $= \frac{1}{2} \times \frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2} \times \frac{1}{2} = \frac{\sqrt{3}}{2}$। দুটি সম্পর্কই সত্য।` },
  },
  q_math_9_60: {
    ka: { question: r`সমীকরণটিকে শুধু $\sin\theta$ এর মাধ্যমে লেখো।`, answer: r`$2(1 - \sin^2\theta) + \sin\theta - 2 = 0$, অর্থাৎ $-2\sin^2\theta + \sin\theta = 0$।` },
    kha: { question: r`$\sin\theta$ এর সম্ভাব্য মান নির্ণয় করো।`, answer: r`$\sin\theta(1 - 2\sin\theta) = 0$।

অতএব $\sin\theta = 0$ অথবা $\sin\theta = \frac{1}{2}$।` },
    ga: { question: r`$\theta$ নির্ণয় করো এবং মূল সমীকরণে যাচাই করো।`, answer: r`$0^\circ \le \theta \le 90^\circ$ সীমায় $\theta = 0^\circ$ অথবা $30^\circ$।

$\theta = 0^\circ$ হলে $2 \times 1 + 0 - 2 = 0$।

$\theta = 30^\circ$ হলে $2 \times \frac{3}{4} + \frac{1}{2} - 2 = 0$। দুটিই গ্রহণযোগ্য।` },
    gha: { question: r`সূক্ষ্মকোণ সমাধানটির জন্য দেখাও যে $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$।`, answer: r`সূক্ষ্মকোণ সমাধান $\theta = 30^\circ$।

বামপক্ষ $= \sin 90^\circ = 1$।

ডানপক্ষ $= 3 \times \frac{1}{2} - 4 \times \frac{1}{8} = \frac{3}{2} - \frac{1}{2} = 1$। দুই পক্ষ সমান।` },
  },
};
