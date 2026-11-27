import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { getPostUrl, selectLocalizedEntries } from '../i18n/ui';

export async function GET(context: APIContext) {
  const rawPosts = await getCollection('posts', ({ data }) => !data.draft);
  const posts = selectLocalizedEntries(rawPosts, 'bg');

  return rss({
    title: 'ivaylo.xyz — Ивайло Сакелариев',
    description: 'Личен блог за психология, културна еволюция, статистика и data science.',
    site: context.site ?? 'https://ivaylo.xyz',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: getPostUrl(post),
    })),
    customData: `<language>bg</language>`,
  });
}
