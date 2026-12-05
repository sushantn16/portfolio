---
updated: 2026-12-05
---

Most people use AI to write code. I use it across the whole loop: understanding the problem, building the change, reviewing it, and checking what actually happened for real users. Each step has its own sources, and all of them feed the same notes. And it works the same across the stack: backend services, web frontends, and the Android and iOS apps.

<figure class="diagram">
<svg viewBox="0 0 440 420" role="img" aria-labelledby="d7-title d7-desc">
<title id="d7-title">How I work with AI: a loop of four steps</title>
<desc id="d7-desc">The same loop for backend, web, Android and iOS: four steps around a shared memory. One, understand: Figma designs, Jira tickets and Slack threads. Two, build: Claude Code on a branch, with Playwright tests. Three, review: an AI review, a pull request template, and I decide. Four, measure: TrackJS errors, RequestMetrics real-user speed, Databricks data and Grafana metrics. Then back to understand. Every step reads and writes the same notes.</desc>
<defs><marker id="d7-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head" d="M0 0 10 5 0 10z"/></marker></defs>
<text class="d-tag" x="20" y="20">ONE LOOP FOR BACKEND, WEB, ANDROID AND iOS</text>
<rect class="d-box d-strong" x="20" y="40" width="170" height="150" rx="6"/>
<text class="d-tag" x="34" y="64">1 · UNDERSTAND</text>
<text class="d-t2" x="34" y="92">Figma designs</text>
<text class="d-t2" x="34" y="114">Jira tickets</text>
<text class="d-t2" x="34" y="136">Slack threads</text>
<rect class="d-box d-strong" x="250" y="40" width="170" height="150" rx="6"/>
<text class="d-tag" x="264" y="64">2 · BUILD</text>
<text class="d-t2" x="264" y="92">Claude Code</text>
<text class="d-t2" x="264" y="114">on a branch</text>
<text class="d-t2" x="264" y="136">Playwright tests</text>
<rect class="d-box d-strong" x="250" y="250" width="170" height="150" rx="6"/>
<text class="d-tag" x="264" y="274">3 · REVIEW</text>
<text class="d-t2" x="264" y="302">AI review</text>
<text class="d-t2" x="264" y="324">PR template</text>
<text class="d-t2" x="264" y="346">I decide</text>
<rect class="d-box d-soft" x="20" y="250" width="170" height="150" rx="6"/>
<text class="d-tag" x="34" y="274">4 · MEASURE</text>
<text class="d-t2" x="34" y="302">TrackJS errors</text>
<text class="d-t2" x="34" y="324">RequestMetrics speed</text>
<text class="d-t2" x="34" y="346">Databricks data</text>
<text class="d-t2" x="34" y="368">Grafana metrics</text>
<path class="d-line" d="M192 115H246" marker-end="url(#d7-h)"/>
<path class="d-line" d="M335 192V246" marker-end="url(#d7-h)"/>
<path class="d-line" d="M248 325H194" marker-end="url(#d7-h)"/>
<path class="d-line" d="M105 248V194" marker-end="url(#d7-h)"/>
<circle class="d-box d-muted" cx="220" cy="220" r="38"/>
<text class="d-t2" x="220" y="214" text-anchor="middle" dominant-baseline="central">Notes</text>
<text class="d-tag" x="220" y="233" text-anchor="middle" dominant-baseline="central">MEMORY</text>
</svg>
<figcaption>Four steps, one loop. Every step reads and writes the same notes.</figcaption>
</figure>

## Across the stack

- **Backend:** Java and Spring Boot services. Tests for every change, and Grafana for what the services do in production.
- **Web:** Astro and React frontends. Playwright in a real browser, TrackJS for errors and RequestMetrics for real-user speed.
- **Android and iOS:** both apps run locally, on the Android emulator and the iPhone simulator, so the AI can check a change on a device, not only in code. Recently I built a feature in our Android app, a codebase I don't usually work in, by following the app's own templates.

The loop doesn't change between them. Only the tools at each step do.

## Memory: the part that makes the rest work

Every step above reads and writes the same notes, and they are why the AI never starts from zero. Of everything on this page, this is the part I'd keep if I could only keep one.

<figure class="diagram">
<svg viewBox="0 0 440 236" role="img" aria-labelledby="d8-title d8-desc">
<title id="d8-title">The notes in numbers</title>
<desc id="d8-desc">Since March 2026: 377 sessions, 131 decisions with their reasons, 116 problems solved once, and 89 later sessions that picked up an earlier decision or problem instead of working it out again.</desc>
<rect class="d-box" x="20" y="12" width="190" height="100" rx="6"/>
<rect class="d-box" x="230" y="12" width="190" height="100" rx="6"/>
<rect class="d-box" x="20" y="124" width="190" height="100" rx="6"/>
<rect class="d-box d-soft" x="230" y="124" width="190" height="100" rx="6"/>
<text class="d-num" x="36" y="62">377</text>
<text class="d-t2" x="36" y="92">sessions since March</text>
<text class="d-num" x="246" y="62">131</text>
<text class="d-t2" x="246" y="92">decisions, with the why</text>
<text class="d-num" x="36" y="174">116</text>
<text class="d-t2" x="36" y="204">problems, solved once</text>
<text class="d-num d-accent" x="246" y="174">89</text>
<text class="d-t2" x="246" y="196">sessions that reused</text>
<text class="d-t2" x="246" y="214">an earlier note</text>
</svg>
<figcaption>Counted from the notes on 5 December 2026.</figcaption>
</figure>

- **It picks up where we left off.** 89 later sessions linked back to an earlier decision or problem and built on it, instead of working it out again.
- **It knows the details I'd forget.** Writing this page and the posts around it, the notes already knew which Git identity to use for my personal repo, that this site's top bar is shared with the photo gallery so both change together, and the real numbers behind every story. Nothing had to be explained again.
- **It's plain Markdown in Obsidian.** One note per project, plus notes for decisions, problems and sessions. Nearly 800 notes so far, readable without any special tool.
- **Read at the start, written at the end.** Every session starts with the right project note and a summary of the last session, and ends with something written down.
- **Kept true.** The project note is the main record. Every status carries a "last verified" date. Facts are linked, not copied.

[How I work with AI](/writing/how-i-work-with-ai/) has the story behind this.

## 1. Understand

- **From design to code.** Claude Code reads the Figma file directly. In a design feedback round, it reads the designer's comments and fixes each one in the same pull request.
- **The same context I have.** It reads the Jira ticket and the Slack thread behind a change, so it starts where I start.

## 2. Build

- **On a branch, never on `main`.** Everything goes through a pull request.
- **In a real browser.** Playwright drives a logged-in test account, so the AI sees what a user sees, not just the code.
- **Tests with the change.** New behaviour comes with tests that fail without it.

## 3. Review

- **An AI review on every pull request,** in GitHub Actions, before a person opens it. It reads the repo's own rules and only comments on what changed since the last push. It's a shared action that other teams are adopting.
- **A pull request template** that asks for the what and why, the existing pattern followed, dependencies, and how it was tested.
- **I decide.** The review drafts the comments. A person approves what ships.

## 4. Measure: what happened for real users

This is the step I find most useful, because it's where the AI tells me something I didn't already know.

- **Errors, with TrackJS.** Once a week, the AI pulls the error log, separates our errors from noise like bot traffic, and checks whether anything new came from our code. After a release, it checks the errors for that version.
- **Real-user speed, with RequestMetrics.** It pulls Core Web Vitals from real visits for every page and ranks the slow ones. Then it opens the worst one in a browser and traces it. One layout shift on a busy page came down to a single CSS class.
- **Data, with Databricks.** Read-only SQL against the data warehouse, to answer product questions before and after a change: how many people a change reaches, and what a rollout did. One of those analyses became a business proposal.
- **Servers, with Grafana.** Logs and metrics, whenever a change could touch the backend.
- **One change, measured from every side.** When we switched on HTTP/3 and Brotli at our CDN, four agents measured it in parallel: server traffic in Grafana, real-user speed in RequestMetrics, browser errors in TrackJS, and a check from outside.

## Staying on top of things

Small jobs I start with one command, some of them on a schedule:

- **A weekday Slack digest** of the channels I follow.
- **A morning standup report** that matches my GitHub activity to Jira tickets.
- **A feedback digest** that collects what users post in our feedback channel.

## Built in the open

- **[job-scout](https://github.com/sushantn16/job-scout):** rules sort job postings, Claude scores them and drafts, and I decide. The pattern is in [Rules sort, AI drafts, you decide](/writing/rules-sort-ai-drafts-you-decide/).
- **[pr-review-agent](https://github.com/sushantn16/pr-review-agent):** the review step as an open-source GitHub Action, for any OpenAI-compatible model.

## Rules I keep

- **Measure before trusting it.** That goes for my code, the AI's code and my own notes.
- **Check in production, not only in tests.** Real users are the final test.
- **Text from outside is untrusted input.** Anything the AI reads can try to steer it.
- **I make the decisions.** The tools draft, check and remember. I decide what ships.

## Outside work

The same setup answers questions about my running, through a Strava connector, and about stocks, through Yahoo Finance data.
