import { getCollection, type CollectionEntry } from 'astro:content';
import { smarten } from './markdown.mjs';
import { POSTS_PER_PAGE, SECTIONS, type Section, type Tag } from '../site.config';

export type Post = CollectionEntry<'posts'>;

/** Entries, newest first. Drafts show up in `npm run dev` only. */
export async function getPosts(section?: Section): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  const seen = new Map<number, string>();
  for (const { id, data } of posts) {
    const other = seen.get(data.logNumber);
    if (other) throw new Error(`logNumber ${data.logNumber} is used by both ${other}.md and ${id}.md`);
    seen.set(data.logNumber, id);
  }
  return posts
    .filter((p) => !section || p.data.tag === section)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.data.logNumber - a.data.logNumber);
}

/** The entries on one sheet, and how many sheets there are. */
export function sheet(posts: Post[], page: number) {
  const start = (page - 1) * POSTS_PER_PAGE;
  return { posts: posts.slice(start, start + POSTS_PER_PAGE), page, total: Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE)) };
}

/** Routes for sheets 2 and up: /page/2/, /garage/page/2/. Sheet 1 is the section's own address. */
export async function laterSheets(section?: Section) {
  const { total } = sheet(await getPosts(section), 1);
  return Array.from({ length: total - 1 }, (_, i) => ({ params: { page: String(i + 2) } }));
}

export const postUrl = (p: Post) => `/log/${p.id}/`;
export const tagUrl = (tag: Tag) => (tag in SECTIONS ? `/${tag}/` : '/');
export const pad = (n: number, width: number) => String(n).padStart(width, '0');
export const logLabel = (p: Post) => `LOG. ${pad(p.data.logNumber, 3)}`;
export const postTitle = (p: Post) => p.data.title ?? `${logLabel(p)} — Short Note`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit', timeZone: 'UTC' });

export const readTime = (p: Post) => `${Math.max(1, Math.round((p.body ?? '').trim().split(/\s+/).length / 230))} min read`;

/** What the log shows for an entry: its excerpt, or its first paragraph as plain text. */
export function excerpt(p: Post) {
  if (p.data.excerpt) return smarten(p.data.excerpt);
  const first = (p.body ?? '')
    .replace(/```[\s\S]*?```/g, '')
    .split(/\n\s*\n/)
    .map((t) => t.trim())
    .find((t) => t && !/^(#|!\[|>|[-*] |\d+\. )/.test(t));
  return smarten((first ?? '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' '));
}
