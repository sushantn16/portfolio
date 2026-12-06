// Draws a 1200×630 Open Graph image for every published post into public/og/<id>.png, plus the site's
// public/og.png, and lists the posts in src/data/og-images.json. Each shows No. 16, the house from the home page.
// Run after `npm run build` (it takes the drawing from dist/index.html), then commit the PNGs:
//   npm run build && npm run og:build
// Uses the system Chrome through playwright-core, so no browser download is needed.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright-core';

const root = process.cwd();
const postsDir = join(root, 'src/content/writing');
const outDir = join(root, 'public/og');
const builtHome = join(root, 'dist/index.html');

if (!existsSync(builtHome)) {
  console.error('dist/ is missing. Run `npm run build` first: the images use the built drawing of the house.');
  process.exit(1);
}

// The house is drawn once, in src/components/House.astro; take the rendered SVG from the built page.
const html = readFileSync(builtHome, 'utf8');
const house = html.match(/<svg viewBox="0 0 380 556"[\s\S]*?<\/svg>/)?.[0];
if (!house) throw new Error('No house drawing in dist/index.html');
const font = (file) => readFileSync(join(root, 'src/assets/fonts', file)).toString('base64');
const fonts = { din: font('D-DIN.woff2'), dinBold: font('D-DIN-Bold.woff2') };

// Just the frontmatter keys this needs. Values are plain, or single-quoted YAML ('' is a quote).
function frontmatter(source) {
  const block = source.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
  const data = {};
  for (const line of block.split('\n')) {
    const m = line.match(/^(title|date|draft):\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1).replaceAll("''", "'");
    else if (value.startsWith('"') && value.endsWith('"')) value = JSON.parse(value);
    data[m[1]] = value;
  }
  return data;
}

const posts = readdirSync(postsDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => ({ id: f.replace(/\.md$/, ''), ...frontmatter(readFileSync(join(postsDir, f), 'utf8')) }))
  .filter((p) => p.draft !== 'true');

const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Same tokens and line weights as the site, light scheme. `floor` hatches one floor of the house, as the page
// does for the section you're reading: 4 is Writing.
const page = ({ label, title, size = 92, floor, byline = '<b>Sushant Nandwani</b>, iamsushant.dev' }) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: DIN; src: url(data:font/woff2;base64,${fonts.din}) format('woff2'); font-weight: 400; }
  @font-face { font-family: DIN; src: url(data:font/woff2;base64,${fonts.dinBold}) format('woff2'); font-weight: 700; }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; }
  :root {
    --color-paper: oklch(99.2% 0.002 250); --color-ink: oklch(21% 0.015 258); --color-ink-2: oklch(38% 0.015 258);
    --color-ink-3: oklch(46% 0.015 258); --color-accent: oklch(40% 0.11 256); --color-glass: oklch(96% 0.006 250);
    --color-lamp: oklch(87% 0.1 85);
  }
  body {
    display: grid; grid-template-columns: 1fr 330px; gap: 64px; padding: 64px 72px 60px 74px;
    background: var(--color-paper); color: var(--color-ink); font-family: DIN; -webkit-font-smoothing: antialiased;
  }
  .text { display: flex; flex-direction: column; min-width: 0; }
  .label, .byline { font: 400 24px/1.2 DIN; letter-spacing: 0.02em; color: var(--color-ink-3); }
  .byline b { font-weight: 700; color: var(--color-ink); }
  .title-box { flex: 1; display: flex; align-items: center; }
  h1 { font: 700 var(--size)/1.04 DIN; letter-spacing: 0.005em; text-wrap: balance; }
  svg { width: 330px; height: auto; align-self: end; overflow: visible; font-family: DIN; }
  .wall { fill: var(--color-paper); stroke: var(--color-ink); stroke-width: 1; stroke-linejoin: round; }
  .wall-outline { stroke-width: 1.6; }
  .ln, .ln-thin, .ln-glazing, .ln-strong, .ln-ground { fill: none; stroke: var(--color-ink); stroke-linecap: round; stroke-linejoin: round; }
  .ln { stroke-width: 1; } .ln-glazing { stroke-width: 0.7; } .ln-strong { stroke-width: 1.8; } .ln-ground { stroke-width: 2; }
  .ln-thin { stroke-width: 0.6; stroke: var(--color-ink-3); }
  .hit { fill: transparent; } .glow, .leader { display: none; }
  .glass { fill: var(--color-glass); } .lamp { fill: var(--color-glass); stroke: var(--color-ink); }
  .hatch { fill: url(#hatch); opacity: 0; } .hatch-line { stroke: var(--color-accent); stroke-width: 0.9; }
  ${floor === undefined ? '' : `.floor[data-f="${floor}"] .hatch { opacity: 1; }`}
  .sign { fill: var(--color-ink); font-size: 10.5px; font-weight: 700; letter-spacing: 2.4px; text-anchor: middle; }
  .plate { fill: var(--color-accent); } .plate-text { fill: var(--color-paper); font-size: 9px; font-weight: 700; text-anchor: middle; }
</style></head>
<body>
  <div class="text">
    <p class="label">${label}</p>
    <div class="title-box"><h1 style="--size: ${size}px">${title}</h1></div>
    <p class="byline">${byline}</p>
  </div>
  ${house}
</body></html>`;

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, colorScheme: 'light' });

// Shrink the title until it fits in four lines inside its box.
async function shoot(spec, file) {
  await tab.setContent(page(spec), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.evaluate((start) => {
    const h1 = document.querySelector('h1');
    const box = document.querySelector('.title-box');
    let size = start;
    const lines = () => Math.round(h1.getBoundingClientRect().height / (size * 1.04));
    while (size > 48 && (lines() > 4 || h1.getBoundingClientRect().height > box.getBoundingClientRect().height - 16)) {
      size -= 4;
      h1.style.setProperty('--size', `${size}px`);
    }
  }, spec.size ?? 92);
  writeFileSync(file, await tab.screenshot({ type: 'png' }));
}

for (const post of posts) {
  await shoot({ label: `Writing, ${day.format(new Date(post.date))}`, title: escape(post.title), floor: 4 }, join(outDir, `${post.id}.png`));
  console.log(`og/${post.id}.png`);
}

// The site's own image, for the home page and every page without one.
await shoot(
  { label: 'Senior software engineer, Berlin', title: 'Sushant Nandwani', size: 96, byline: 'iamsushant.dev' },
  join(root, 'public/og.png'),
);
console.log('og.png');

await browser.close();

// The post page reads this list to know which posts have their own image.
const listFile = join(root, 'src/data/og-images.json');
writeFileSync(listFile, JSON.stringify(posts.map((p) => p.id).sort(), null, 2) + '\n');
console.log('src/data/og-images.json');
