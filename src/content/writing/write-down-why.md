---
title: 'Write down why, every time you change something'
description: The four questions every change on my team answers, and how a small business can use the same short note.
date: 2027-01-20
draft: true
---

Every team changes things all the time: a price, a process, a template, a supplier. What changed is usually visible somewhere. Why it changed almost never is. Months later someone asks "why is it like this?", and the answer lives only in the head of whoever made the change.

## What we do

In my team, every change to the code goes through a pull request: a proposal that a colleague reviews before it goes in. Since October, every pull request starts from a template with the same questions:

- **What and why.** What changes, and the reason for it, with a link to the ticket.
- **Existing pattern followed.** Which existing way of doing it we followed. If it's a new way of doing something we already do, why the existing one can't work.
- **Dependencies.** Anything new it brings in, and what uses it.
- **How it was tested.** What we ran and checked, with screenshots for anything you can see.

It ends with a short checklist. My favourite line on it: "I've read the whole diff myself, including generated code."

So every change carries its own explanation. When someone asks why something is the way it is, the answer is one search away, written by the person who knew, on the day they knew it.

## The question that keeps a team consistent

The easiest question to skip is the second one, and it's the one I'd keep if I could only keep one. If you have to name the existing way you followed, you look for it first. If you're doing something new, you have to say why. Either way, the next person knows which of the two it was.

## For a small business: a change note

You don't need software for this. A shared folder and one short note per change are enough. The same questions work for almost any change:

<figure class="diagram">
<svg viewBox="0 0 440 466" role="img" aria-labelledby="d6-title d6-desc">
<title id="d6-title">A change note, and why it pays off later</title>
<desc id="d6-desc">An example change note with four parts. What and why: quotes now list payment terms because customers asked. Pattern followed: the same layout as the invoices. What else it touches: the price list and the email text. How it was checked: two test quotes sent to ourselves. Six months later someone asks why the quotes look like this, and the answer is already written down.</desc>
<defs><marker id="d6-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head" d="M0 0 10 5 0 10z"/></marker></defs>
<text class="d-tag" x="20" y="20">THE NOTE THAT COMES WITH EVERY CHANGE</text>
<rect class="d-box d-strong" x="20" y="32" width="400" height="244" rx="6"/>
<text class="d-tag" x="40" y="64">WHAT AND WHY</text>
<text class="d-t2" x="40" y="86">Quotes now list payment terms. Customers asked.</text>
<path class="d-box" d="M36 102H404"/>
<text class="d-tag" x="40" y="122">PATTERN FOLLOWED</text>
<text class="d-t2" x="40" y="144">Same layout as our invoices</text>
<path class="d-box" d="M36 160H404"/>
<text class="d-tag" x="40" y="180">WHAT ELSE IT TOUCHES</text>
<text class="d-t2" x="40" y="202">The price list and the email text</text>
<path class="d-box" d="M36 218H404"/>
<text class="d-tag" x="40" y="238">HOW IT WAS CHECKED</text>
<text class="d-t2" x="40" y="260">Two test quotes, sent to ourselves</text>
<path class="d-line d-dashed" d="M220 276V328" marker-end="url(#d6-h)"/>
<text class="d-t2" x="232" y="306">Six months later</text>
<rect class="d-box" x="20" y="332" width="400" height="44" rx="22"/>
<text class="d-t" x="220" y="354" text-anchor="middle" dominant-baseline="central">“Why do our quotes look like this?”</text>
<path class="d-line" d="M220 376V400" marker-end="url(#d6-h)"/>
<rect class="d-box d-soft" x="20" y="404" width="400" height="48" rx="6"/>
<text class="d-t" x="220" y="428" text-anchor="middle" dominant-baseline="central">The answer is already written down</text>
</svg>
<figcaption>An example for a small business. The note takes minutes while the change is still fresh.</figcaption>
</figure>

- **What and why:** what changed, and what made you change it.
- **What you based it on:** the existing way you followed, or why it had to be new.
- **What else it touches:** prices, templates, other people's work.
- **How you checked it:** a test quote, a second pair of eyes, a trial week.

## Where AI fits

This is a good job for an AI assistant. Give it the change and ask it to draft the note against the four questions. You check it and add the why, which only you know. It's the same split as in [Rules sort, AI drafts, you decide](/writing/rules-sort-ai-drafts-you-decide/): the AI drafts, and a person decides.

Over time, these notes become exactly the kind of [shared memory an AI can work from](/writing/give-your-ai-a-memory/).

When did someone last ask you "why is it like this?"
