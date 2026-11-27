import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { getEntryLang, getPostUrl, selectLocalizedEntries } from '../../i18n/ui';

export async function GET(context: APIContext) {
  const rawPosts = await getCollection('posts', ({ data }) => !data.draft);
  const posts = selectLocalizedEntries(rawPosts, 'en');

  return rss({
    title: 'ivaylo.xyz — Ivaylo Sakelariev',
    description: 'Personal blog on psychology, cultural evolution, statistics, and data science.',
    site: context.site ?? 'https://ivaylo.xyz',
    items: posts.map((post) => ({
      title: getEntryLang(post) === 'en' ? post.data.title : `[BG] ${post.data.title}`,
      pubDate: post.data.date,
      description: post.data.description,
      link: getPostUrl(post),
    })),
    customData: `<language>en</language>`,
  });
}
