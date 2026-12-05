---
title: 'Give your AI a memory of how your team works'
description: Why I almost never explain the same thing twice, and how a small team can set up the same thing without writing any code.
date: 2026-12-16
draft: true
---

Out of the box, an AI assistant starts every conversation from zero. So every conversation starts the same way: who the client is, what we decided last week, what went wrong last time. The AI is fast. Explaining things to it again is not.

<figure class="diagram">
<svg viewBox="0 0 440 450" role="img" aria-labelledby="d1-title d1-desc">
<title id="d1-title">Without and with a shared memory</title>
<desc id="d1-desc">Without a memory, every day's session starts by explaining everything again before the work. With a shared memory, each session reads the shared notes at the start and writes to them at the end, so every day starts with the work. The notes hold one page per client or project, the decisions and why, what went wrong and the fix, and each status with the date it was checked.</desc>
<defs><marker id="d1-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head" d="M0 0 10 5 0 10z"/></marker></defs>
<text class="d-tag" x="20" y="20">WITHOUT A MEMORY</text>
<rect class="d-box" x="20" y="32" width="124" height="96" rx="6"/>
<rect class="d-box" x="158" y="32" width="124" height="96" rx="6"/>
<rect class="d-box" x="296" y="32" width="124" height="96" rx="6"/>
<text class="d-tag" x="32" y="54">MONDAY</text>
<text class="d-tag" x="170" y="54">TUESDAY</text>
<text class="d-tag" x="308" y="54">WEDNESDAY</text>
<rect class="d-box d-muted" x="30" y="66" width="104" height="28" rx="4"/>
<rect class="d-box d-muted" x="168" y="66" width="104" height="28" rx="4"/>
<rect class="d-box d-muted" x="306" y="66" width="104" height="28" rx="4"/>
<text class="d-t2" x="82" y="80" text-anchor="middle" dominant-baseline="central">Re-explain</text>
<text class="d-t2" x="220" y="80" text-anchor="middle" dominant-baseline="central">Re-explain</text>
<text class="d-t2" x="358" y="80" text-anchor="middle" dominant-baseline="central">Re-explain</text>
<text class="d-t2" x="82" y="111" text-anchor="middle" dominant-baseline="central">Work</text>
<text class="d-t2" x="220" y="111" text-anchor="middle" dominant-baseline="central">Work</text>
<text class="d-t2" x="358" y="111" text-anchor="middle" dominant-baseline="central">Work</text>
<text class="d-tag" x="20" y="168">WITH A SHARED MEMORY</text>
<rect class="d-box" x="20" y="180" width="124" height="64" rx="6"/>
<rect class="d-box" x="158" y="180" width="124" height="64" rx="6"/>
<rect class="d-box" x="296" y="180" width="124" height="64" rx="6"/>
<text class="d-tag" x="32" y="202">MONDAY</text>
<text class="d-tag" x="170" y="202">TUESDAY</text>
<text class="d-tag" x="308" y="202">WEDNESDAY</text>
<text class="d-t2" x="82" y="226" text-anchor="middle" dominant-baseline="central">Work</text>
<text class="d-t2" x="220" y="226" text-anchor="middle" dominant-baseline="central">Work</text>
<text class="d-t2" x="358" y="226" text-anchor="middle" dominant-baseline="central">Work</text>
<path class="d-line" d="M68 298V248" marker-end="url(#d1-h)"/>
<path class="d-line" d="M206 298V248" marker-end="url(#d1-h)"/>
<path class="d-line" d="M344 298V248" marker-end="url(#d1-h)"/>
<path class="d-line" d="M96 246V296" marker-end="url(#d1-h)"/>
<path class="d-line" d="M234 246V296" marker-end="url(#d1-h)"/>
<path class="d-line" d="M372 246V296" marker-end="url(#d1-h)"/>
<text class="d-tag" x="62" y="277" text-anchor="end">reads</text>
<text class="d-tag" x="102" y="277">writes</text>
<rect class="d-box d-soft" x="20" y="300" width="400" height="136" rx="6"/>
<text class="d-tag" x="40" y="324">SHARED NOTES, READ AND WRITTEN BY THE AI</text>
<text class="d-t" x="40" y="350">One page per client or project</text>
<text class="d-t2" x="40" y="376">Decisions, and why</text>
<text class="d-t2" x="40" y="398">What went wrong, and the fix</text>
<text class="d-t2" x="40" y="420">Status, with the date it was checked</text>
</svg>
<figcaption>The AI reads the notes at the start of each conversation and adds to them at the end.</figcaption>
</figure>

## What I did

I keep a notebook that the AI reads and writes. It's a folder of plain notes in a notes app called Obsidian. There's one note per project, plus notes for decisions, for problems and for what happened in each conversation.

When a conversation starts, the AI is given the right project note and a summary of the last one. When it ends, it writes down what changed. If nothing was written, it asks before it lets the conversation finish. It now holds nearly 800 notes.

The result is that I almost never explain the same thing twice. The AI starts each conversation knowing what we decided, why, and what broke last time. ([How I work](/writing/how-i-work-with-ai/) has the technical details.)

The notes also record what isn't a problem. One says, in short: email addresses with an apostrophe look invalid, but the system accepts them, so don't add a check. That one line saves the next person, or the next AI, from "fixing" something that works.

## Keeping it true is the hard part

Writing notes is easy. Keeping them correct isn't. When I checked my own notebook, every number that had drifted had been copied from another note that was itself correct.

And statuses go stale. When I collected material for my year-end review, my notes still called 26 pieces of work "open". I checked each one where it actually lives: 24 had been finished long ago. The work was done. The notes just never heard about it.

So I keep a few rules, and the AI follows them too:

- **One main page per project.** Day-to-day notes stay short. People reread the main page, not forty diary entries.
- **Every status has a date.** "Checked on 3 December" tells you how much to trust it.
- **Link, don't copy.** A fact lives in one place.
- **Check at the source.** Before repeating a status, look at where it actually lives.

## For a small team, without any code

You don't need my setup. Most AI tools can now work from a set of documents you give them. Start with three pages:

- **How we work:** your services, your prices, your tone of voice, the questions customers always ask.
- **One page per big client:** who they are, what they bought, what they care about, what went wrong before.
- **Decisions:** what you decided, when, and why.

Give the AI those pages at the start. At the end, ask it: "What should we add to the notes?" Then add it.

Notes written for the AI work just as well for a new colleague, since both need the same context. It's also my partial answer to [the handoff problem](/writing/the-work-got-faster-the-handoffs-didnt/): context that's written down can move to the next person.

What does your team explain again every week?
