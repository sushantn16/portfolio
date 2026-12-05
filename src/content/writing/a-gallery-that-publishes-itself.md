---
title: A photo gallery that publishes itself
description: Drop a photo in a folder and it's on the site soon after, resized for every screen and with the GPS data stripped.
date: 2026-10-19
updated: 2026-12-05
draft: false
related:
  - a-portfolio-with-no-javascript
  - astro-islands-fail-quietly
  - how-i-work-with-ai
---

I take photos of buildings and streets, mostly on a pocket-sized Sony RX100 VII. I wanted to share them without an upload form, without editing a page, and without deploying anything by hand.

So I built Stilllight. You drop a photo in a folder, and soon after it's [on the site](/photos/).

## How it works

A small Node script watches a local folder called `originals/`. When a new image appears, it waits until the file size has stopped changing, so a half-copied file isn't processed, and then runs three steps:

<figure class="diagram">
<svg viewBox="0 0 440 470" role="img" aria-labelledby="d7-title d7-desc">
<title id="d7-title">From a folder to the site</title>
<desc id="d7-desc">A photo is dropped in the originals folder, and the watcher waits until the copy has finished. Step one, process: it rotates and resizes the photo and reads the EXIF data, leaving out GPS. Step two, upload: the photo and manifest.json go to Cloudflare R2, and unchanged files are skipped. Step three, deploy: the build reads the manifest and makes AVIF and WebP copies at the sizes screens need. The result is the gallery on iamsushant.dev, with the whole grid in the HTML.</desc>
<defs><marker id="d7-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head" d="M0 0 10 5 0 10z"/></marker></defs>
<rect class="d-box d-strong" x="20" y="12" width="270" height="60" rx="6"/>
<text class="d-t" x="40" y="38">Drop a photo in originals/</text>
<text class="d-t2" x="40" y="60">Waits until the copy finishes</text>
<path class="d-line" d="M60 72V94" marker-end="url(#d7-h)"/>
<rect class="d-box d-muted" x="20" y="96" width="270" height="80" rx="6"/>
<text class="d-tag" x="40" y="118">1 · PROCESS</text>
<text class="d-t" x="40" y="142">Rotate, resize, read EXIF</text>
<text class="d-t2" x="40" y="164">GPS is left out</text>
<path class="d-line" d="M60 176V198" marker-end="url(#d7-h)"/>
<rect class="d-box d-muted" x="20" y="200" width="270" height="80" rx="6"/>
<text class="d-tag" x="40" y="222">2 · UPLOAD</text>
<text class="d-t" x="40" y="246">Cloudflare R2</text>
<text class="d-t2" x="40" y="268">The photo and manifest.json</text>
<path class="d-line d-dashed" d="M290 240H322" marker-end="url(#d7-h)"/>
<text class="d-t2" x="330" y="222">Unchanged</text>
<text class="d-t2" x="330" y="240">files are</text>
<text class="d-t2" x="330" y="258">skipped</text>
<path class="d-line" d="M60 280V302" marker-end="url(#d7-h)"/>
<rect class="d-box d-soft" x="20" y="304" width="270" height="80" rx="6"/>
<text class="d-tag" x="40" y="326">3 · DEPLOY</text>
<text class="d-t" x="40" y="350">Build reads the manifest</text>
<text class="d-t2" x="40" y="372">Makes AVIF and WebP sizes</text>
<path class="d-line d-dashed" d="M290 344H322" marker-end="url(#d7-h)"/>
<text class="d-t2" x="330" y="335">Runs after</text>
<text class="d-t2" x="330" y="353">each upload</text>
<path class="d-line" d="M60 384V406" marker-end="url(#d7-h)"/>
<rect class="d-box d-strong d-thick" x="20" y="408" width="270" height="60" rx="6"/>
<text class="d-t" x="40" y="434">iamsushant.dev/photos</text>
<text class="d-t2" x="40" y="456">The whole grid is in the HTML</text>
</svg>
<figcaption>The watcher does every step, so publishing a photo is just copying it into a folder.</figcaption>
</figure>


1. **Process.** With `sharp`, it rotates the image the right way up and makes two sizes: a 480 px thumbnail and a 1600 px full image. It reads a few EXIF fields (camera, aperture, shutter speed, ISO, date) and leaves out the GPS coordinates. Then it writes everything into a `manifest.json`.
2. **Upload.** It sends the files to Cloudflare R2 over the S3 API. Before each upload it compares the file's MD5 with the ETag already in the bucket, so unchanged photos are skipped.

3. **Deploy.** It rebuilds the site and deploys it. The build reads `manifest.json`, makes AVIF and WebP copies at the sizes screens actually need, and writes the whole grid into the page's HTML, with each photo's width and height.

Because the grid is in the HTML, the first photo starts loading as soon as the page arrives. Because every photo's size is known, the page doesn't move as photos arrive. A phone gets a file of at most 800 px instead of the 1600 px original, and every image comes from iamsushant.dev itself. R2 is only read by the build.

On a phone, the first screen loads four photos: 258 KB of images in total.

## Without JavaScript, and for screen readers

There's no JavaScript on the page at all. Each photo links to its own panel, which CSS shows with `:target`. So every photo has an address you can share, like `/photos/#photo-12`, the Back button steps through the photos you've opened, and closing a photo takes you back to where you were in the grid.

Every photo also has a written description as its alt text, so a screen reader, or an image search, knows what's in it, not just which camera took it.

## Caching

The two kinds of file get opposite rules:

<figure class="diagram">
<svg viewBox="0 0 440 124" role="img" aria-labelledby="d8-title d8-desc">
<title id="d8-title">Two kinds of file, opposite rules</title>
<desc id="d8-desc">Photos never change once published, so each image file is cached for a year and sent as immutable. The manifest changes with every new photo, so it is sent with no-cache and every build reads it fresh.</desc>
<rect class="d-box d-muted" x="20" y="12" width="195" height="108" rx="6"/>
<text class="d-tag" x="36" y="34">PHOTOS</text>
<text class="d-t" x="36" y="58">Never change</text>
<text class="d-t2" x="36" y="82">Cached for a year</text>
<text class="d-t2" x="36" y="104">Sent as immutable</text>
<rect class="d-box d-soft" x="225" y="12" width="195" height="108" rx="6"/>
<text class="d-tag" x="241" y="34">MANIFEST</text>
<text class="d-t" x="241" y="58">Changes often</text>
<text class="d-t2" x="241" y="82">Sent with no-cache</text>
<text class="d-t2" x="241" y="104">Read fresh by each build</text>
</svg>
<figcaption>Fast photos, and a manifest that is never stale.</figcaption>
</figure>

- **Photos never change** once they're published, so every image file is cached for a year and marked immutable.
- **The manifest changes** with every new photo, so it's sent with `no-cache` and each build reads it fresh.

That keeps the photos fast while new ones show up with the next deploy.

## Privacy

Photos from phones and many cameras carry the exact place they were taken. For street photos that's often harmless, but not always. The pipeline drops GPS data by default, so a photo never says where I live.

## Cost

Nothing so far. R2's free tier includes 10 GB of storage and doesn't charge for downloads, and the site is static files on Cloudflare's free plan.
