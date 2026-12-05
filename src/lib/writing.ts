import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'writing'>;

/** Published posts, newest first. Drafts are included only in `astro dev`. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('writing', ({ data }) => import.meta.env.DEV || !data.draft);
  // Same-day posts need a tie-breaker, or their order (and the home page's top three) can change between builds.
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || b.id.localeCompare(a.id));
}

export function readingTime(body = ''): string {
  const words = body.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

/** When a post last changed, for the sitemap and dateModified. */
export const lastModified = (post: Post): Date => post.data.updated ?? post.data.date;

/** Shared by the list and the article so the title can morph between them. */
export const transitionName = (post: Post) => `post-${post.id}`;

export const postDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/**
 * The posts to link under `post`: its `related` list, or the newest other posts.
 * A `related` id that isn't a published post fails the build, so a typo or a draft can't ship as a dead link.
 */
export function relatedPosts(post: Post, posts: Post[], count = 3): Post[] {
  if (post.data.related) {
    return post.data.related.map((id) => {
      const found = posts.find((p) => p.id === id);
      if (!found) throw new Error(`Post "${post.id}" lists "${id}" as related, but there is no published post with that id.`);
      return found;
    });
  }
  return posts.filter((p) => p.id !== post.id).slice(0, count);
}

/**
 * Geist Mono weights a post shows besides 400, so the page can preload them: 500 for table headers,
 * 600 for code inside bold text. Without a preload they're found late, behind the HTML.
 */
export function extraMonoWeights(body = ''): number[] {
  const weights: number[] = [];
  if (/^\|.*\|\s*$/m.test(body)) weights.push(500);
  if (/\*\*(?=\S)[^*\n]*`[^*\n]*(?<=\S)\*\*/.test(body)) weights.push(600);
  return weights;
}
