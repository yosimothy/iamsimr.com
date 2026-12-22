import rss from '@astrojs/rss';
import { excerpt, getPosts, logLabel, postUrl } from '../lib/posts';
import { SITE } from '../site.config';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title ?? logLabel(post),
      description: post.data.subtitle ?? excerpt(post),
      pubDate: post.data.date,
      link: postUrl(post),
    })),
  });
}
