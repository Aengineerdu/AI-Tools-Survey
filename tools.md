---
title: Tools by category
permalink: /tools/
last_verified: December 2026
---

# Tools by category

All the tool data lives in one Google Sheet, so there's a single, dated place to check and update it. The sheet lists 80 tools as of December 2026, across general assistants, AI agents, tools for building without coding, engineering calculation and drafting, writing, research, fundraising and more.

<p class="buttons"><a class="btn btn-primary" href="{{ site.sheet_url }}" target="_blank" rel="noopener">Open the tool sheet</a> <a class="btn btn-secondary" href="{{ '/notebook/' | relative_url }}">Or ask the notebook</a></p>

**Not sure where to start?** The [Tool Choice Partner]({{ '/tool-choice-partner/' | relative_url }}) asks a few quick questions and ranks up to three tools for your task.

Anyone with the link can view the sheet; you don't need to sign in. Prices and plans change month to month, so every row carries its own **Last verified** date. Confirm on the vendor's page before you buy.

This is a limited selection, drawn from Jim Mitchell's knowledge and a survey of AI tools carried out with Claude. We'll add to it and update it over time.

## Tool names by category

These are the names in the sheet as of December 2026. Each tool is listed under its main use. Simulation, AI agents and Building without coding also name tools filed elsewhere that do the job. Open the sheet for prices, Drexel availability and data rules.

{% for c in site.data.categories %}
### {{ c.title }}
{: #{{ c.id }}}

{{ c.tools }}{% if c.also %}

*Also useful here:* {{ c.also }}{% endif %}
{% endfor %}

## Find what you need with filters

The full list is too long to scroll. It’s in alphabetical order by tool name. Use the filter buttons in the header row to show only the tools that fit you.

1. Open the **Tools** tab.
2. Click the small **filter icon** (three stacked lines) at the right of a column heading, for example **Audience**.
3. Choose **Filter by values**, click **Clear**, then tick only the values you want, such as *Nonprofit* and *Both*. Click **OK**.
4. Add filters on other columns to narrow further. Each one works on top of the others.
5. To search inside a column that holds lists, such as **Also useful for** or **Disciplines**, choose **Filter by condition › Text contains** and type a word, such as *Structural*.

You only have view access, so Google Sheets gives you a **temporary filter view** that only you see. Your filters don't change the sheet for anyone else, and they disappear when you close it.

### Useful filters
{: #useful-filters}

| You are | Filter these columns |
|---|---|
| A CAEE student looking for free tools | Student cost per year: text contains *$0* |
| A student working with Drexel data | OK for Drexel data: text starts with *Y*. Then read the risk level shown in the cell |
| Anyone who already has a Google, OpenAI or Anthropic account | Company: that company's name |
| Someone who wants to build a calculator or simulation without programming | Category: *Building without coding* |
| A structural engineering team | Disciplines: text contains *Structural* |
| A nonprofit on a tight budget | Audience: Nonprofit or Both · Very small team fit: text contains *Fits* |
{: tabindex="0"}

The **Tool name** column stays in place as you scroll right, so you always know which tool you're looking at.

## What each column tells you

| Column | What it contains | Why it's there |
|---|---|---|
| Tool name | The product, and the AI feature where it's part of larger software | So you know exactly what to look for |
| Company | The company that builds and offers the tool | See everything available from a company whose account you already have |
| Category | The tool's main use, such as General assistant, Writing, Calculation (Structural) or Fundraising and grants | Your first filter: start with the kind of job you need done |
| Also useful for | Other categories where the tool helps | Many tools do several jobs. Search here so you don't miss one filed under another category |
| Audience | Student, Nonprofit or Both | Filters out tools meant for the other group |
| Latest model | The AI model the tool runs on, where published | Newer models usually give better answers; useful when comparing assistants |
| Primary purpose | One line on what the tool is for | A quick check before you read further |
| Student cost per year | US list price per user per year, for students | Many engineering tools are free to students through Drexel or vendor education programs |
| Professional cost per year | US list price per user per year for paid plans, including nonprofit pricing where offered | What it costs once you graduate, or for a nonprofit |
| Very small team fit | **Fits** (under $1,500 a year), **Stretch** ($1,500 to $6,000) or **Out of reach** (over $6,000, or quote only), for a 5-person team | Lets an organization with fewer than 10 people see quickly what it can afford |
| Drexel licensed availability | Whether Drexel provides the tool or the software it runs inside | Drexel-provided tools come first for students |
| Free tier (Y/N) | Whether there's a usable free plan | Try before you buy |
| OK for Drexel data | **Y**, **Caution** or **N** | Tells students what they may put in it. Keep personal and Drexel proprietary information out of anything marked N |
| Disciplines | Which engineering or work areas it suits | Narrows engineering tools to your field |
| Short description | A paragraph on what it does and what to watch for | The detail behind the one-line purpose |
| Link to full information | The vendor's or Drexel's page | Go to the source to confirm prices and features |
| Sources and notes | The pages consulted for the row | So you can check where each figure came from |
| Last verified | The date the row was last checked | Tells you how current the row is |
{: tabindex="0"}

Cells marked **[DATA MISSING]** and highlighted yellow couldn't be verified from a source. We leave them blank rather than guess. The sheet's **About** tab has the full column guide, and the **Change log** tab records what changed and when.
