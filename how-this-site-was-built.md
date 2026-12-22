---
title: "How this site was built"
permalink: /how-this-site-was-built/
last_verified: December 2026
---

# How this site was built

<p class="lead">Claude, Anthropic’s AI assistant, built this site with Jim Mitchell, and GitHub hosts it. Jim set the purpose, the content and every design decision and reviewed the text. Claude wrote the code, drafted the pages and built the tool sheet. Here is the disclosure, in the same form we ask students to use.</p>

## AI-use disclosure

| Tool | Used for | Checked by |
| --- | --- | --- |
| Claude (Opus 5.5 and 5.6, in a Claude project) | Site code and layout; page drafts; three design options to choose from; the tool sheet’s first draft and research | Jim, who read every page, scanned every row of the tool sheet and spot-checked entries |
| Gemini Notebook | Answering questions from the tool sheet and this site. Jim supplied the Google Sheet with tools in it. | Jim, by testing questions |
| Claude (Opus 5.6) | The Tool Choice Partner: its questions, rules, rankings and code. No AI runs on the page. | Jim, who set the approach and tested it by running its briefs in Gemini, ChatGPT and Grok |
| GitHub Pages | Hosting the site | Not AI |
{: tabindex="0"}

## Who did what

| Jim | Claude |
| --- | --- |
| Set the purpose, audience and scope | Proposed the site map from Jim’s plan |
| Wrote the original four habits; approved the final eight | Suggested four more habits and changes; Jim chose which to keep |
| Chose the look from three options, then refined it: the note card, the underline, the habit boxes, the clouds background | Built the options and made each change |
| Created the GitHub repository and turned on GitHub Pages | Wrote the Jekyll site and published each change |
| Decided which tools to include | Researched the tools, prices and Drexel licences; marked unverified facts [DATA MISSING] instead of guessing |
| Built the Gemini Notebook and wrote its instructions | Wrote the Notebook and Tools pages to match; suggested and tested later changes to the instructions |
| Reviewed every page before it went live | Drafted every page for review |
{: tabindex="0"}

## How it works

1. **Pages** are short text files in Markdown, stored in the [AI-Tools-Survey repository](https://github.com/Aengineerdu/AI-Tools-Survey) on GitHub.
2. **Jekyll**, the site builder built into GitHub Pages, adds the shared header, menu and “Last verified” footer to every page.
3. **GitHub Pages** publishes the site within a minute or two of each change.
4. **Tool data** lives in one Google Sheet. The notebook syncs from it. The Tools page and the Tool Choice Partner hold copies of a few facts, so Claude compares them with the sheet each week and Jim approves any change.
5. **The Tool Choice Partner** follows fixed rules in the reader’s browser. It sends and saves nothing.

The first version took one afternoon, on 21 December 2026, working in conversation: Jim described what he wanted, Claude built it, and Jim looked and asked for changes.

## What we learned

- **The habits on the home page work.** Having Claude interview Jim first, offering alternatives to choose from and checking each result on the live page all made the work faster and better.
- **AI still needs a human in charge.** Claude couldn’t create the repository or turn on hosting itself, and every design choice was Jim’s.
- **Unverified facts are marked, not filled.** Where a price or AI feature couldn’t be confirmed from a source, the sheet says [DATA MISSING].
