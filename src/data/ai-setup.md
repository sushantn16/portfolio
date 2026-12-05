---
updated: 2026-12-05
---

This is the setup I use day to day. It changes often, which is why this page has a date. [How I work with AI](/writing/how-i-work-with-ai/) tells the story behind it. This page is the reference.

<figure class="diagram">
<svg viewBox="0 0 440 462" role="img" aria-labelledby="d7-title d7-desc">
<title id="d7-title">My AI setup</title>
<desc id="d7-desc">An Obsidian vault holds the memory: projects, decisions, problems and sessions. Claude Code reads it at the start of a session and writes to it at the end, and does the work on a branch. It uses tools: the browser, Figma, tests, Slack, Jira and a test-data server. The work becomes a pull request, which gets an AI review, and then I decide what ships.</desc>
<defs><marker id="d7-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-head" d="M0 0 10 5 0 10z"/></marker></defs>
<text class="d-tag" x="20" y="20">MEMORY</text>
<rect class="d-box d-strong" x="20" y="32" width="400" height="60" rx="6"/>
<text class="d-t" x="40" y="58">Obsidian vault</text>
<text class="d-t2" x="40" y="80">Projects, decisions, problems, sessions</text>
<path class="d-line" d="M200 134V96" marker-end="url(#d7-h)"/>
<path class="d-line" d="M240 94V132" marker-end="url(#d7-h)"/>
<text class="d-tag" x="192" y="118" text-anchor="end">reads</text>
<text class="d-tag" x="248" y="118">writes</text>
<rect class="d-box d-soft" x="20" y="136" width="400" height="60" rx="6"/>
<text class="d-t" x="40" y="162">Claude Code</text>
<text class="d-t2" x="40" y="184">Does the work, on a branch</text>
<path class="d-line" d="M220 198V234" marker-start="url(#d7-h)" marker-end="url(#d7-h)"/>
<text class="d-tag" x="232" y="220">uses</text>
<rect class="d-box" x="20" y="236" width="400" height="126" rx="6"/>
<text class="d-tag" x="36" y="256">HANDS: TOOLS IT CAN USE</text>
<rect class="d-box d-muted" x="32" y="268" width="116" height="36" rx="4"/>
<rect class="d-box d-muted" x="162" y="268" width="116" height="36" rx="4"/>
<rect class="d-box d-muted" x="292" y="268" width="116" height="36" rx="4"/>
<rect class="d-box d-muted" x="32" y="314" width="116" height="36" rx="4"/>
<rect class="d-box d-muted" x="162" y="314" width="116" height="36" rx="4"/>
<rect class="d-box d-muted" x="292" y="314" width="116" height="36" rx="4"/>
<text class="d-t2" x="90" y="286" text-anchor="middle" dominant-baseline="central">Browser</text>
<text class="d-t2" x="220" y="286" text-anchor="middle" dominant-baseline="central">Figma</text>
<text class="d-t2" x="350" y="286" text-anchor="middle" dominant-baseline="central">Tests</text>
<text class="d-t2" x="90" y="332" text-anchor="middle" dominant-baseline="central">Slack</text>
<text class="d-t2" x="220" y="332" text-anchor="middle" dominant-baseline="central">Jira</text>
<text class="d-t2" x="350" y="332" text-anchor="middle" dominant-baseline="central">Test data</text>
<path class="d-line" d="M220 362V378H80V394" marker-end="url(#d7-h)"/>
<rect class="d-box" x="20" y="396" width="120" height="52" rx="6"/>
<rect class="d-box d-soft" x="160" y="396" width="120" height="52" rx="6"/>
<rect class="d-box d-strong d-thick" x="300" y="396" width="120" height="52" rx="6"/>
<text class="d-t2" x="80" y="422" text-anchor="middle" dominant-baseline="central">Pull request</text>
<text class="d-t2" x="220" y="422" text-anchor="middle" dominant-baseline="central">AI review</text>
<text class="d-t2" x="360" y="422" text-anchor="middle" dominant-baseline="central">I decide</text>
<path class="d-line" d="M140 422H158" marker-end="url(#d7-h)"/>
<path class="d-line" d="M280 422H298" marker-end="url(#d7-h)"/>
</svg>
<figcaption>Memory, hands and a review loop. The AI drafts, checks and remembers. I decide what ships.</figcaption>
</figure>

## Memory: a vault the AI reads and writes

- **Obsidian, as plain Markdown files.** One note per project, plus notes for decisions, problems and sessions. Nearly 800 notes so far.
- **Hooks at the start and end of every session.** At the start, Claude Code gets the right project note and a summary of the last session. At the end, a check makes sure something was written down.
- **A few rules that keep it true.** The project note is the main record. Every status carries a "last verified" date. Facts are linked, not copied.

## Hands: tools the AI can use

Claude Code is most useful when it can see what I see. It gets tools through MCP servers, a standard way to plug tools into an AI assistant:

- **Chrome DevTools:** performance traces, Lighthouse audits and screenshots.
- **Playwright and Storybook:** end-to-end tests and components.
- **Figma:** reading designs directly.
- **Slack and Jira:** threads and tickets, for context.
- **Web search:** for anything newer than the model.
- **Test data:** an MCP server I built, with 38 tools that create test users, ads and accounts in one sentence.

## Small automations

Jobs I start with one command, some of them on a schedule:

- **A weekday Slack digest** of the channels I follow.
- **A morning standup report** that matches my GitHub activity to Jira tickets.
- **A feedback digest** that collects what users post in our feedback channel.

## Review: a check on every pull request

- **An AI review on every pull request,** in GitHub Actions, before a person opens it. It reads the repo's own rules and only comments on what changed since the last push.
- **It's a shared action** that other teams are adopting.
- **An open-source version:** [pr-review-agent](https://github.com/sushantn16/pr-review-agent), which works with any OpenAI-compatible model.
- **A pull request template** that asks for the what and why, the existing pattern followed, dependencies, and how it was tested.

## Side projects

- **[job-scout](https://github.com/sushantn16/job-scout):** rules sort job postings, Claude scores them and drafts, and I decide. The pattern is in [Rules sort, AI drafts, you decide](/writing/rules-sort-ai-drafts-you-decide/).

## Rules I keep

- **Measure before trusting it.** That goes for my code, the AI's code and my own notes.
- **The AI never pushes to `main`.** Everything goes through a branch and a pull request.
- **Text from outside is untrusted input.** Anything the AI reads can try to steer it.
- **I make the decisions.** The tools draft, check and remember. I decide what ships.

## Outside work

The same setup answers questions about my running, through a Strava connector, and about stocks, through Yahoo Finance data.
