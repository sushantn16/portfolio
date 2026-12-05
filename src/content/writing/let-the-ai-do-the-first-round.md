---
title: 'Let the AI do the first round of review'
description: An AI check before a person looks means one less round of waiting, and the person starts on the real issues.
date: 2027-01-13
draft: true
---

Most work in a small company is checked by someone before it goes out: the quote, the offer, the newsletter, the contract. The check is often the slowest part. Not because checking takes long, but because the work waits until the checker has time. And the first round usually catches small things: a wrong date, a missing price, last year's logo.

<figure class="diagram">
<svg viewBox="0 0 440 400" role="img" aria-labelledby="d3-title d3-desc">
<title id="d3-title">Review without and with an AI check</title>
<desc id="d3-desc">Without an AI check: draft, wait for a reviewer, fix the small stuff, wait again, fix the real issue, done. With an AI check: draft, an AI check that takes minutes, fix the small stuff, wait for a reviewer once, fix the real issue, done. The second way has one wait fewer and finishes sooner.</desc>
<defs><marker id="d3-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head" d="M0 0 10 5 0 10z"/></marker></defs>
<text class="d-tag" x="20" y="20">WITHOUT</text>
<text class="d-tag" x="232" y="20">WITH AN AI CHECK</text>
<rect class="d-box" x="20" y="32" width="188" height="40" rx="6"/>
<text class="d-t2" x="114" y="52" text-anchor="middle" dominant-baseline="central">Draft</text>
<rect class="d-ghost" x="20" y="82" width="188" height="72" rx="6"/>
<text class="d-t2" x="114" y="118" text-anchor="middle" dominant-baseline="central">Wait for a reviewer</text>
<rect class="d-box" x="20" y="164" width="188" height="40" rx="6"/>
<text class="d-t2" x="114" y="184" text-anchor="middle" dominant-baseline="central">Fix the small stuff</text>
<rect class="d-ghost" x="20" y="214" width="188" height="72" rx="6"/>
<text class="d-t2" x="114" y="250" text-anchor="middle" dominant-baseline="central">Wait again</text>
<rect class="d-box" x="20" y="296" width="188" height="40" rx="6"/>
<text class="d-t2" x="114" y="316" text-anchor="middle" dominant-baseline="central">Fix the real issue</text>
<rect class="d-box d-strong" x="20" y="346" width="188" height="40" rx="6"/>
<text class="d-t" x="114" y="366" text-anchor="middle" dominant-baseline="central">Done</text>
<rect class="d-box" x="232" y="32" width="188" height="40" rx="6"/>
<text class="d-t2" x="326" y="52" text-anchor="middle" dominant-baseline="central">Draft</text>
<rect class="d-box d-soft" x="232" y="82" width="188" height="26" rx="6"/>
<text class="d-t2" x="326" y="95" text-anchor="middle" dominant-baseline="central">AI check, minutes</text>
<rect class="d-box" x="232" y="118" width="188" height="40" rx="6"/>
<text class="d-t2" x="326" y="138" text-anchor="middle" dominant-baseline="central">Fix the small stuff</text>
<rect class="d-ghost" x="232" y="168" width="188" height="72" rx="6"/>
<text class="d-t2" x="326" y="204" text-anchor="middle" dominant-baseline="central">Wait for a reviewer</text>
<rect class="d-box" x="232" y="250" width="188" height="40" rx="6"/>
<text class="d-t2" x="326" y="270" text-anchor="middle" dominant-baseline="central">Fix the real issue</text>
<rect class="d-box d-strong" x="232" y="300" width="188" height="40" rx="6"/>
<text class="d-t" x="326" y="320" text-anchor="middle" dominant-baseline="central">Done</text>
<path class="d-line d-dashed" d="M232 386H420"/>
<path class="d-line" d="M326 345V381" marker-start="url(#d3-h)" marker-end="url(#d3-h)"/>
<text class="d-t2" x="336" y="364" dominant-baseline="central">Time saved</text>
</svg>
<figcaption>Illustrative. The AI takes the first round, so the reviewer's round starts on the real issues.</figcaption>
</figure>

## Where I tried it

In software, every change is reviewed by a colleague before it goes out, and that review has become a bottleneck. So I set up an AI review that runs on every change automatically, before a person picks it up.

I didn't expect much beyond generic comments. With the right instructions, it caught real mistakes early, not just typos: logic that was wrong, and things done inconsistently. In one change of mine, a batch of items could partly fail. I handled that correctly in one place and wrongly in another, and the AI review pointed at the one I'd missed. It started in one team, and other teams are now adopting it. ([The engineering version](/writing/ai-code-review-on-every-pull-request/) is here.)

It doesn't replace the human review. A person still reviews every change. They just start from a better place, because the small stuff is already fixed.

## The checklist is the real work

What made it useful wasn't the AI alone. It was writing down our rules: how we structure things and what we always check. The review reads those rules and checks the work against them.

The instructions need testing too. I replayed old mistakes that had slipped through review, to see whether the AI would catch them now. It missed one: a change that broke something in another part of the product. Two extra lines in its instructions, asking it to go through each affected page and answer three questions, and it caught it. Another mistake it couldn't catch at all, because the rule it broke lived in a different system the AI couldn't see. A rule like that has to be written into the checklist.

For a small business, the checklist might look like this:

- **Quotes:** the customer's name and address, prices from the current list, payment terms, a valid-until date.
- **Newsletters:** dates and prices match the offer, and every link points where the text says it does.
- **Contracts:** the standard clauses are there, and no placeholder is left in.

Most teams keep this checklist in one person's head. Writing it down is useful on its own. With an AI check, it gets used every time.

What does the first round of review always catch in your team?
