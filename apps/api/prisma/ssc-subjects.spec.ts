import { describe, expect, it } from 'vitest';
import { captureSeed, findContentProblems } from './seed-content-checks';
import { SSC_SUBJECTS, sscChapterNumbers, type SscSubjectSlug } from './ssc-chapter-kit';

const chapters = (Object.keys(SSC_SUBJECTS) as SscSubjectSlug[]).flatMap((slug) =>
  sscChapterNumbers(slug).map((chapter) => [slug, chapter] as const),
);

describe.each(chapters)('%s chapter %i seed', (slug, chapter) => {
  it('writes complete, renderable content', async () => {
    const seed = await import(`./seed-${slug}-chapter-${chapter}.ts`);
    const written = await captureSeed(seed.seedChapter);
    // Each chapter lists the topics that only define or narrate, so have nothing to explore.
    const withoutLab = new Set<string>(
      (seed.topicsWithoutLab ?? []).map(
        (n: number) => `top_${SSC_SUBJECTS[slug].code}_ch${chapter}_${n}`,
      ),
    );
    expect(findContentProblems(written, withoutLab)).toEqual([]);
  });
});
