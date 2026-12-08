import rss from '@astrojs/rss';
import { allWriting } from '../lib';

export async function GET(context) {
  const posts = await allWriting();
  return rss({
    title: 'Garrett Evridge: writing',
    description: 'Writing by Garrett Evridge.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      link: `/writing/${post.id}/`,
    })),
  });
}
