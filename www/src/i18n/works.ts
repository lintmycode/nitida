import type { CollectionEntry } from 'astro:content';
import type { Lang } from '.';

// A work's frontmatter in the given language. The `pt` block overrides the
// English fields it names; whatever it leaves out stays as is.
export function localizeWork(data: CollectionEntry<'works'>['data'], lang: Lang) {
  if (lang === 'en') return data;
  const { pt, link } = data;
  return {
    ...data,
    ...pt,
    link: link && ([link[0], link[1] === 'Visit' ? 'Visitar' : link[1]] as [string, string]),
  };
}
