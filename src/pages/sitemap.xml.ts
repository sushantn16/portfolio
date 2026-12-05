// Every indexable page. Small enough to write by hand instead of adding an integration.
import type { APIRoute } from 'astro';
import { getPosts, lastModified } from '../lib/writing';
import { frontmatter as aiSetup } from '../data/ai-setup.md';

export const GET: APIRoute = async ({ site }) => {
  const base = site!;
  const posts = await getPosts();
  const day = (d: Date) => d.toISOString().slice(0, 10);
  // The list changes whenever any post does, and posts aren't sorted by when they changed.
  const newest = posts.map(lastModified).sort((a, b) => b.getTime() - a.getTime())[0];

  // `/` and `/photos/` have no lastmod: this build can't know when they really changed, and Google
  // stops trusting a site's lastmod values once they turn out to be wrong (a build date always is).
  const pages: { loc: string; lastmod?: string }[] = [
    { loc: new URL('/', base).href },
    { loc: new URL('/writing/', base).href, lastmod: newest && day(newest) },
    // A living page: its lastmod is the `updated` date written in its own frontmatter.
    { loc: new URL('/ai-setup/', base).href, lastmod: day(new Date(aiSetup.updated)) },
    // Served by the separate Stilllight Worker on the same domain.
    { loc: new URL('/photos/', base).href },
    ...posts.map((p) => ({ loc: new URL(`/writing/${p.id}/`, base).href, lastmod: day(lastModified(p)) })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${p.loc}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
