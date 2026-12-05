// Draws a 1200×630 Open Graph image for every published post into public/og/<id>.png,
// and lists them in src/data/og-images.json.
// Run after `npm run build` (it takes the self-hosted font files from dist/), then commit the PNGs:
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
  console.error('dist/ is missing. Run `npm run build` first: the images use the built font files.');
  process.exit(1);
}

// The built page names each face `<Family>-<hash>`; take the file behind each one.
const html = readFileSync(builtHome, 'utf8');
function fontFile(family) {
  const re = new RegExp(`font-family:"?${family}-[0-9a-f]+"?;src:url\\("([^"]+)"\\)`);
  const match = html.match(re);
  if (!match) throw new Error(`No @font-face for ${family} in dist/index.html`);
  return readFileSync(join(root, 'dist', match[1])).toString('base64');
}
const fonts = {
  serif: fontFile('Instrument Serif'),
  sans: fontFile('Geist'),
  mono: fontFile('Geist Mono'),
};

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

// Same tokens as src/styles/global.css, light scheme.
const page = (post) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: Serif; src: url(data:font/woff2;base64,${fonts.serif}) format('woff2'); }
  @font-face { font-family: Sans; src: url(data:font/woff2;base64,${fonts.sans}) format('woff2'); font-weight: 100 900; }
  @font-face { font-family: Mono; src: url(data:font/woff2;base64,${fonts.mono}) format('woff2'); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; }
  body {
    display: flex; flex-direction: column; padding: 72px 74px 70px;
    background: oklch(97.6% 0.006 85); color: oklch(21% 0.012 70);
    font-family: Sans; -webkit-font-smoothing: antialiased;
  }
  .eyebrow { display: flex; align-items: center; gap: 14px; font: 400 23px/1 Mono; color: oklch(42% 0.012 70); }
  .dot { width: 12px; height: 12px; border-radius: 50%; background: oklch(52% 0.165 38); }
  .title-box { flex: 1; display: flex; align-items: center; }
  h1 { font: 400 var(--size)/1 Serif; letter-spacing: -0.02em; text-wrap: balance; }
  .byline { font: 400 23px/1 Mono; color: oklch(52% 0.01 70); }
  .byline b { font-weight: 400; color: oklch(21% 0.012 70); }
</style></head>
<body>
  <p class="eyebrow"><span class="dot"></span>Writing · ${day.format(new Date(post.date))}</p>
  <div class="title-box"><h1 style="--size: 104px">${escape(post.title)}</h1></div>
  <p class="byline"><b>Sushant Nandwani</b> · iamsushant.dev</p>
</body></html>`;

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, colorScheme: 'light' });

for (const post of posts) {
  await tab.setContent(page(post), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  // Shrink the title until it fits in three lines inside its box.
  await tab.evaluate(() => {
    const h1 = document.querySelector('h1');
    const box = document.querySelector('.title-box');
    let size = 104;
    const lines = () => Math.round(h1.getBoundingClientRect().height / size);
    while (size > 56 && (lines() > 3 || h1.getBoundingClientRect().height > box.getBoundingClientRect().height - 24)) {
      size -= 4;
      h1.style.setProperty('--size', `${size}px`);
    }
  });
  const file = join(outDir, `${post.id}.png`);
  writeFileSync(file, await tab.screenshot({ type: 'png' }));
  console.log(`og/${post.id}.png`);
}

await browser.close();

// The post page reads this list to know which posts have their own image.
const listFile = join(root, 'src/data/og-images.json');
writeFileSync(listFile, JSON.stringify(posts.map((p) => p.id).sort(), null, 2) + '\n');
console.log('src/data/og-images.json');
