import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

/** Seeds only SSC Biology (chapters 1–14) and syncs the simulation labs. */
async function main() {
  const labSource = path.join(__dirname, 'sample-simulations');
  const labTarget = path.join(process.cwd(), 'uploads', 'interactive');
  fs.mkdirSync(labTarget, { recursive: true });
  for (const file of fs.readdirSync(labSource).filter((name) => name.endsWith('.html'))) {
    fs.copyFileSync(path.join(labSource, file), path.join(labTarget, file));
  }

  const prisma = new PrismaClient();
  try {
    for (let chapter = 1; chapter <= 14; chapter++) {
      const seed = await import(`./seed-biology-chapter-${chapter}`);
      await seed[`seedBiologyChapter${chapter}`](prisma);
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error('❌ Biology seeding failed:', err);
  process.exit(1);
});
