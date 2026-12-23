import * as fs from 'fs';
import * as path from 'path';

const LAB_DIR = path.join(__dirname, 'sample-simulations');

/** Runs a chapter seed against an in-memory client and returns what it would write. */
export async function captureSeed(run: (prisma: any) => Promise<unknown>) {
  const written: Record<string, any[]> = { subject: [], chapter: [], topic: [], lesson: [], question: [] };
  const model = (name: string) => ({
    upsert: async ({ create }: any) => (written[name].push(create), create),
    create: async ({ data }: any) => (written[name].push(data), data),
    findFirst: async () => null,
    findUnique: async () => null,
    findMany: async () => [],
    deleteMany: async () => ({ count: 0 }),
    updateMany: async () => ({ count: 0 }),
  });
  const prisma = Object.fromEntries(Object.keys(written).map((name) => [name, model(name)]));
  await run(prisma);
  return written;
}

export function collectStrings(value: unknown, at: string, out: Array<[string, string]> = []) {
  if (typeof value === 'string') out.push([at, value]);
  else if (Array.isArray(value)) value.forEach((v, i) => collectStrings(v, `${at}[${i}]`, out));
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) collectStrings(v, `${at}.${k}`, out);
  }
  return out;
}

/** Problems that make a math segment render as an error or as raw text. */
export function textProblems(at: string, text: string): string[] {
  const problems: string[] = [];
  if (/[\x00-\x08\x0b-\x1f]|\t/.test(text)) problems.push(`${at}: control character (unescaped LaTeX backslash)`);
  if ((text.match(/\$/g) ?? []).length % 2 !== 0) problems.push(`${at}: unbalanced $`);
  for (const match of text.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) {
    const math = match[1] ?? match[2];
    const bare = math.replace(/\\text\{[^}]*\}/g, '');
    if (/[\u0980-\u09ff]/.test(bare)) problems.push(`${at}: Bangla inside math: ${math}`);
    if (/(^|[^\\])%/.test(bare)) problems.push(`${at}: unescaped % in math: ${math}`);
    if (/(^|[^\\a-zA-Z])(ightarrow|rightarrow|imes|times|div|equiv|approx|ext|frac|sqrt|propto|Delta|leftharpoons|rightleftharpoons)(?![a-z])/.test(bare)) {
      problems.push(`${at}: LaTeX command without backslash: ${math}`);
    }
  }
  return problems;
}

/** Every reason the captured chapter would look broken or unfair to a student. */
export function findContentProblems(
  written: Record<string, any[]>,
  topicsWithoutLab: ReadonlySet<string>,
): string[] {
  const { topic, lesson, question } = written;
  const problems: string[] = [];
  const topicIds = new Set(topic.map((t) => t.id));
  const mcqs = question.filter((q) => q.type === 'MCQ');
  const cqs = question.filter((q) => q.type === 'CQ_CREATIVE');

  for (const t of topic) {
    // The app numbers topics by position, so a different number in the title shows two numbers side by side.
    const [, chapterNo, topicNo] = /_ch(\d+)_(\d+)$/.exec(t.id) ?? [];
    const number = `${chapterNo}.${topicNo}`.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
    if (!t.titleBangla.startsWith(`${number} `)) problems.push(`${t.id}: title must start with "${number}"`);
    if (!lesson.some((l) => l.topicId === t.id)) problems.push(`${t.id}: no lesson`);
    if (!mcqs.some((q) => q.topicId === t.id)) problems.push(`${t.id}: no MCQ`);
    if (!cqs.some((q) => q.topicId === t.id)) problems.push(`${t.id}: no CQ`);
  }

  for (const item of [...lesson, ...question]) {
    for (const [at, text] of collectStrings(item, item.id)) problems.push(...textProblems(at, text));
  }

  for (const l of lesson) {
    if (!l.workedExample) problems.push(`${l.id}: no worked example`);
    if (!l.memoryAid) problems.push(`${l.id}: no memory aid`);
    const wantsLab = !topicsWithoutLab.has(l.topicId);
    if (!l.interactiveWidgetUrl) {
      if (wantsLab) problems.push(`${l.id}: no interactive lab`);
      continue;
    }
    if (!wantsLab) problems.push(`${l.id}: lab on a topic that does not need one`);
    const [file, tab] = path.basename(l.interactiveWidgetUrl).split('#tab=');
    const labPath = path.join(LAB_DIR, file);
    if (!fs.existsSync(labPath)) {
      problems.push(`${l.id}: missing lab ${file}`);
      continue;
    }
    const html = fs.readFileSync(labPath, 'utf8');
    if (/\$[^$\n{`]{1,60}\$/.test(html)) problems.push(`${file}: raw LaTeX in a lab without a math renderer`);
    if (!tab) problems.push(`${l.id}: lab link does not open a specific tab`);
    else if (!html.includes(`data-lab-tab="${tab}"`)) problems.push(`${file}: no tab "${tab}"`);
  }

  const stems = new Set<string>();
  for (const q of question) {
    if (!topicIds.has(q.topicId)) problems.push(`${q.id}: unknown topic ${q.topicId}`);
    if (stems.has(q.stem)) problems.push(`${q.id}: duplicate stem`);
    stems.add(q.stem);
  }

  for (const q of cqs) {
    // A list or table must start on its own line, or the app shows its raw "-", "1." or "|".
    if (/এর উত্তর:\*\* *(?:[-*] |\d+\. |\|)/.test(q.explanation.stepDerivation ?? '')) {
      problems.push(`${q.id}: answer list or table on the same line as its label`);
    }
  }

  const giveaways: string[] = [];
  for (const q of mcqs) {
    const correct = q.options.filter((o: any) => o.isCorrect);
    const wrong = q.options.filter((o: any) => !o.isCorrect);
    if (correct.length !== 1 || wrong.length !== 3) {
      problems.push(`${q.id}: needs 1 correct and 3 wrong options`);
      continue;
    }
    if (new Set(q.options.map((o: any) => o.text.trim())).size !== 4) problems.push(`${q.id}: repeated options`);
    for (const o of wrong) {
      if (!q.explanation.distractorAnalysis?.[o.id]) problems.push(`${q.id}: ${o.id} not explained`);
    }
    if (/(উত্তর|অপশন|বিকল্প)\s*:?\s*\(?[কখগঘ]\)?(?=[\s:।,)"]|$)/.test(JSON.stringify(q.explanation))) {
      problems.push(`${q.id}: explanation names an option letter, but options are shuffled`);
    }
    const longestWrong = Math.max(...wrong.map((o: any) => o.text.length));
    const length = correct[0].text.length;
    if (length > longestWrong * 1.5 && length - longestWrong > 8) giveaways.push(q.id);
  }
  if (giveaways.length > mcqs.length * 0.1) {
    problems.push(`${giveaways.length} MCQs give the answer away by option length: ${giveaways.join(' ')}`);
  }

  return problems;
}
