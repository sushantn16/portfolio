---
title: 'Stop being the copy-paste between your tools'
description: Give the AI a few small, safe actions instead of a screen to click through.
date: 2027-01-06
draft: true
---

In a lot of small companies, one person is the glue between the tools. A customer calls, so they look the customer up in one tool, write the invoice in another and add a row to the team spreadsheet. None of it is hard. It's just slow, and easy to get slightly wrong.

<figure class="diagram">
<svg viewBox="0 0 440 566" role="img" aria-labelledby="d4-title d4-desc">
<title id="d4-title">From copy-paste to a few AI actions</title>
<desc id="d4-desc">Today, a person copies and pastes between the customer list, the invoicing tool and a spreadsheet. With a few AI actions, one request such as "Invoice Müller for last week's job" goes to the AI, which can only use the actions it was given: find customer, create invoice and add a row. Each action updates one tool, and a person checks the result.</desc>
<defs><marker id="d4-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head" d="M0 0 10 5 0 10z"/></marker></defs>
<text class="d-tag" x="20" y="20">TODAY</text>
<rect class="d-box d-strong" x="20" y="32" width="124" height="44" rx="6"/>
<rect class="d-box d-strong" x="158" y="32" width="124" height="44" rx="6"/>
<rect class="d-box d-strong" x="296" y="32" width="124" height="44" rx="6"/>
<text class="d-t2" x="82" y="54" text-anchor="middle" dominant-baseline="central">Customer list</text>
<text class="d-t2" x="220" y="54" text-anchor="middle" dominant-baseline="central">Invoicing</text>
<text class="d-t2" x="358" y="54" text-anchor="middle" dominant-baseline="central">Spreadsheet</text>
<path class="d-line" d="M220 124L82 76M220 124V76M220 124L358 76"/>
<rect class="d-box d-muted" x="110" y="124" width="220" height="44" rx="22"/>
<text class="d-t" x="220" y="146" text-anchor="middle" dominant-baseline="central">You, copy-pasting</text>
<text class="d-tag" x="20" y="226">WITH A FEW SAFE ACTIONS FOR THE AI</text>
<rect class="d-box d-strong" x="20" y="238" width="400" height="44" rx="22"/>
<text class="d-t" x="220" y="260" text-anchor="middle" dominant-baseline="central">“Invoice Müller for last week’s job”</text>
<path class="d-line" d="M220 282V304" marker-end="url(#d4-h)"/>
<rect class="d-box d-soft" x="20" y="306" width="400" height="102" rx="6"/>
<text class="d-tag" x="32" y="326">AI</text>
<rect class="d-box" x="32" y="336" width="116" height="34" rx="4"/>
<rect class="d-box" x="162" y="336" width="116" height="34" rx="4"/>
<rect class="d-box" x="292" y="336" width="116" height="34" rx="4"/>
<text class="d-t2" x="90" y="353" text-anchor="middle" dominant-baseline="central">Find customer</text>
<text class="d-t2" x="220" y="353" text-anchor="middle" dominant-baseline="central">Create invoice</text>
<text class="d-t2" x="350" y="353" text-anchor="middle" dominant-baseline="central">Add a row</text>
<text class="d-t2" x="220" y="390" text-anchor="middle" dominant-baseline="central">Only the actions you gave it</text>
<path class="d-line" d="M90 408V430" marker-end="url(#d4-h)"/>
<path class="d-line" d="M220 408V430" marker-end="url(#d4-h)"/>
<path class="d-line" d="M350 408V430" marker-end="url(#d4-h)"/>
<rect class="d-box d-strong" x="32" y="432" width="116" height="44" rx="6"/>
<rect class="d-box d-strong" x="162" y="432" width="116" height="44" rx="6"/>
<rect class="d-box d-strong" x="292" y="432" width="116" height="44" rx="6"/>
<text class="d-t2" x="90" y="454" text-anchor="middle" dominant-baseline="central">Customer list</text>
<text class="d-t2" x="220" y="454" text-anchor="middle" dominant-baseline="central">Invoicing</text>
<text class="d-t2" x="350" y="454" text-anchor="middle" dominant-baseline="central">Spreadsheet</text>
<path class="d-line" d="M90 476V490H350V476M220 476V490"/>
<path class="d-line" d="M220 490V506" marker-end="url(#d4-h)"/>
<rect class="d-box d-strong" x="120" y="508" width="200" height="44" rx="6"/>
<text class="d-t" x="220" y="530" text-anchor="middle" dominant-baseline="central">You check the result</text>
</svg>
<figcaption>An example. The person stops being the connection and becomes the check.</figcaption>
</figure>

## Where I learned this

At work, before we try a new feature, we need fake users, ads and accounts to try it on. Setting those up used to mean clicking through an internal admin tool. So I built a small set of actions the AI can use directly. There are 38 of them, and each does one thing, like "create a test user". Now the setup is one sentence, and nobody clicks through the admin screens to prepare a test anymore.

## Check the result, even when it says "done"

When I tested every one of those 38 actions properly, at least 17 were broken. The worst ones didn't fail loudly. They reported success when the job hadn't actually happened: the account was created, but its subscription was never booked. Now an action that only half-worked says so.

The other fix was to make the AI ask instead of guess. Some actions need to know which existing user an ad belongs to. Without that information, the AI could fill in a made-up email address. Now it's a required question, and the AI asks. For a business, that's the difference between invoicing the wrong Müller and asking "which Müller?"

## Small actions, not a free hand

The point isn't that the AI can click around for you. It's the opposite. It gets a short list of actions, each one small and boring, and nothing else:

- **Start with reading and creating.** Leave deleting and paying off the list.
- **One action, one job.** "Find customer" doesn't also change the customer.
- **A person checks the result.** At least until it has been right for a good while.

That's what makes it safe enough to use for real. The AI can't do anything you didn't give it.

## Where to start

Look for the task where someone copies the same information into two or three places every day. Write down the steps. If each step sounds like "find this, create that, add a row", it's a good first automation. It's the same split as in [Rules sort, AI drafts, you decide](/writing/rules-sort-ai-drafts-you-decide/): the AI does the steps, and a person decides.

Who is the copy-paste in your team?
