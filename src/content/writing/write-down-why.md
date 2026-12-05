---
title: 'Write down why, every time you change something'
description: The four questions every pull request on my team answers, and a template you can copy.
date: 2027-01-20
draft: true
---

Every startup changes things constantly: the product, the pricing, the onboarding, the tools. What changed is usually visible somewhere. Why it changed almost never is. Months later someone asks "why is it like this?", and the answer lives only in the head of whoever made the change.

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

## Steal the template

Here's a version you can put in `.github/pull_request_template.md`. GitHub then pre-fills it into every new pull request.

```markdown
## What and why
What changes, and why. Link the ticket.

## Existing pattern followed
Which existing code or guide this follows. If it's a new way of doing
something the codebase already does, why the existing one can't work.

## Dependencies
Delete if none. For each added or updated package: what uses it, and why.

## How it was tested
Tests run, manual checks, screenshots for UI changes.

## Checklist
- [ ] I've read the whole diff myself, including generated code
- [ ] New behaviour has tests that fail without the change
```

Filled in, it reads like this:

<figure class="diagram">
<svg viewBox="0 0 440 466" role="img" aria-labelledby="d6-title d6-desc">
<title id="d6-title">A change note, and why it pays off later</title>
<desc id="d6-desc">An example pull request description with four parts. What and why: signup now asks for the company name because sales asked for it. Pattern followed: the same form component as checkout. Dependencies: none added. How it was tested: unit tests and a screenshot of the form. Six months later someone asks why signup asks for the company, and the answer is already written down.</desc>
<defs><marker id="d6-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head" d="M0 0 10 5 0 10z"/></marker></defs>
<text class="d-tag" x="20" y="20">THE NOTE THAT COMES WITH EVERY PULL REQUEST</text>
<rect class="d-box d-strong" x="20" y="32" width="400" height="244" rx="6"/>
<text class="d-tag" x="40" y="64">WHAT AND WHY</text>
<text class="d-t2" x="40" y="86">Signup asks for the company name. Sales asked.</text>
<path class="d-box" d="M36 102H404"/>
<text class="d-tag" x="40" y="122">PATTERN FOLLOWED</text>
<text class="d-t2" x="40" y="144">Same form component as checkout</text>
<path class="d-box" d="M36 160H404"/>
<text class="d-tag" x="40" y="180">DEPENDENCIES</text>
<text class="d-t2" x="40" y="202">None added</text>
<path class="d-box" d="M36 218H404"/>
<text class="d-tag" x="40" y="238">HOW IT WAS TESTED</text>
<text class="d-t2" x="40" y="260">Unit tests, and a screenshot of the form</text>
<path class="d-line d-dashed" d="M220 276V328" marker-end="url(#d6-h)"/>
<text class="d-t2" x="232" y="306">Six months later</text>
<rect class="d-box" x="20" y="332" width="400" height="44" rx="22"/>
<text class="d-t" x="220" y="354" text-anchor="middle" dominant-baseline="central">“Why does signup ask for the company?”</text>
<path class="d-line" d="M220 376V400" marker-end="url(#d6-h)"/>
<rect class="d-box d-soft" x="20" y="404" width="400" height="48" rx="6"/>
<text class="d-t" x="220" y="428" text-anchor="middle" dominant-baseline="central">The answer is already written down</text>
</svg>
<figcaption>An example. The note takes minutes while the change is still fresh.</figcaption>
</figure>

It isn't only for code. The same questions work for product decisions too: a pricing change, a new onboarding step, a new tool. Put them at the top of your decision log.

## Where AI fits

This is a good job for an AI assistant. If your team uses an AI coding tool, have it fill in the template when it opens the pull request. You check it and add the why, which only you know. It's the same split as in [Rules sort, AI drafts, you decide](/writing/rules-sort-ai-drafts-you-decide/): the AI drafts, and a person decides.

Over time, these notes become exactly the kind of [shared memory an AI can work from](/writing/give-your-ai-a-memory/).

When did someone last ask you "why is it like this?"
