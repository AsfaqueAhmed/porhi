import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Seeds only SSC Physics and syncs the simulation labs.
 * All 13 chapters by default, or the given ones: `npx tsx prisma/seed-physics.ts 1 2 3`.
 */
async function main() {
  const labSource = path.join(__dirname, 'sample-simulations');
  const labTarget = path.join(process.cwd(), 'uploads', 'interactive');
  fs.mkdirSync(labTarget, { recursive: true });
  for (const file of fs.readdirSync(labSource).filter((name) => name.endsWith('.html'))) {
    fs.copyFileSync(path.join(labSource, file), path.join(labTarget, file));
  }

  const requested = process.argv.slice(2).map(Number);
  const chapters = requested.length > 0 ? requested : Array.from({ length: 13 }, (_, i) => i + 1);

  const prisma = new PrismaClient();
  try {
    for (const chapter of chapters) {
      const seed = await import(`./seed-chapter-${chapter}`);
      await seed[`seedChapter${chapter}`](prisma);
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error('❌ Physics seeding failed:', err);
  process.exit(1);
});
