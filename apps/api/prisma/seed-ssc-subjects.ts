import { PrismaClient } from '@prisma/client';
import { SSC_SUBJECTS, seedSscSubject, type SscSubjectSlug } from './ssc-chapter-kit';

/** Seeds only the named subjects. Run: npx tsx prisma/seed-ssc-subjects.ts higher-math ict science bgs */
async function main() {
  const slugs = process.argv.slice(2);
  const unknown = slugs.filter((slug) => !(slug in SSC_SUBJECTS));
  if (slugs.length === 0 || unknown.length > 0) {
    throw new Error(`Name one or more of: ${Object.keys(SSC_SUBJECTS).join(', ')}`);
  }

  const prisma = new PrismaClient();
  try {
    for (const slug of slugs as SscSubjectSlug[]) await seedSscSubject(prisma, slug);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
