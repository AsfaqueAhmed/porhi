import * as fs from 'fs';
import * as path from 'path';
import { PrismaClient } from '@prisma/client';

/** Seeds SSC General Math only, leaving every other subject alone. Run: npx tsx prisma/seed-math.ts */
async function main() {
  const labs = path.join(__dirname, 'sample-simulations');
  const uploads = path.join(process.cwd(), 'uploads', 'interactive');
  fs.mkdirSync(uploads, { recursive: true });

  const prisma = new PrismaClient();
  try {
    for (let chapter = 1; chapter <= 17; chapter++) {
      const source = fs.readFileSync(path.join(__dirname, `seed-math-chapter-${chapter}.ts`), 'utf8');
      for (const lab of new Set(source.match(/[a-z-]+-lab\.html/g))) {
        fs.copyFileSync(path.join(labs, lab), path.join(uploads, lab));
      }
      const seed = await import(`./seed-math-chapter-${chapter}`);
      await seed[`seedMathChapter${chapter}`](prisma);
    }
    const questions = await prisma.question.count({
      where: { topic: { chapter: { subjectId: 'sub_ssc_math' } } },
    });
    console.log(`✅ SSC Math: 17 chapters, ${questions} questions`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
