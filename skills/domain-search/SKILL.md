---
name: domain-search
description: >-
  Find, verify, and score brand names and domain names for any business, product, or project. Use
  when asked to brainstorm a company, app, or product name, check whether a .com (or other TLD) is
  available, confirm registration prices on Spaceship (spaceship.com) or another registrar, or rank
  candidate names by Brandability and Memorability. Starts with a structured business brief intake,
  filters candidates in bulk through public RDAP registry lookups (scripts/check_domains.js),
  confirms standard vs. premium pricing on a registrar, and scores survivors with a weighted rubric.
---

# Domain Search and Name Scoring (`domain-search`)

Workflow: **brief intake -> generate candidates -> filter by registry -> confirm price -> score and report**.
Never skip Stage 2: roughly 95 percent of short, pronounceable `.com` names are already registered, so checking candidates one by one in a browser wastes hours.

## 0. Mandatory Business Brief Intake

**Before generating any names**, check what the user has already shared. If any core brief details are missing, ask the user for them in **one concise set of questions** and wait for their reply before proceeding to Stage 1.

Collect these details (skip any item the user already answered):

| Field | What to ask / confirm | Default if user has no preference |
|---|---|---|
| Business and value prop | What is the business, product, or service, and what core problem does it solve? | Required (ask) |
| Sector and category | What industry, sector, or category does it belong to? | Required (ask) |
| Brand vibe and user feeling | What tone/personality should the brand have (for example warm, bold, playful, minimal, authoritative), and how should users feel when they hear or use it? | Required (ask) |
| Audience, markets, and languages | Who is the target audience, which regions/markets matter, and which languages should be checked for pronunciation or unintended slang (plus any regions or languages to avoid)? | Global English |
| Naming style and length | Real words, clean compounds, coined/abstract names, or a mix? Preferred character length (TLD excluded)? | Mix of real words and clean compounds; 5-8 chars (5-7 ideal) |
| Target TLDs | Primary TLD and any acceptable fallbacks? | `.com` primary; `.ai`, `.io`, `.co`, or `.app` optional fallbacks |
| Constraints and watchouts | Any must-include or banned words, tokens, or letters? Key competitors or trademark watchouts to stay clear of? | No hyphens, no digits |
| Registrar preference | Preferred registrar for price confirmation? | Spaceship bulk search (if a browser tool is available) |

If the user explicitly asks to skip questions and work from a short prompt, state your assumptions clearly at the top of the report. Always record the confirmed brief at the top of the final report.

## 1. Generate candidates (aim for 60-150 per run)

Build a custom mini word bank from the user's Stage 0 brief and generate 60-150 candidates across the requested styles:

- **Single real words**: Evocative dictionary words (rarely open in `.com` at 5-7 letters, more open on alternative TLDs).
- **Word + word compounds**: Two short real words fused cleanly (target 5-8 letters total).
- **Word + particle or modifier**: A vivid brief-aligned root paired with a crisp short tail or prefix.
- **Blends and global roots**: Clean portmanteaus or pronounceable Latin, Greek, or regional roots matching the user's allowed languages.
- **Coined / abstract names**: Crisp, phonetic 2-to-3 syllable inventions (only when the brief allows abstract names).

Use the archetypes, word-bank recipe, and quality checks in [references/naming-patterns.md](references/naming-patterns.md). Before running availability checks, skip any name already listed in [references/checked-log.md](references/checked-log.md).

Reject before checking:
- Hyphens or digits (unless requested in Stage 0)
- Awkward letter seams that cause misreading (for example `awayyou` or triple letters)
- Banned words, tokens, or letters from the brief
- Negative, offensive, or awkward slang meanings in any target language from Stage 0
- Names visually or phonetically close to an existing competitor in the sector

## 2. Filter by registry (scripted, fast, no browser)

Run the bundled Node.js 18+ script (zero `npm install` needed), replacing `<skill-dir>` with the installed path of this skill:

```bash
node <skill-dir>/scripts/check_domains.js name1 name2 name3 --tld com
```

Or pass a newline-separated file (`#` comments are ignored):

```bash
node <skill-dir>/scripts/check_domains.js --file candidates.txt --tld com --json
```

How it works: the script queries public RDAP endpoints (Verisign for `.com`/`.net`, `rdap.org` bootstrap for other TLDs).
- HTTP `404` -> `available` (no registration record found)
- HTTP `200` -> `taken` (registered)
- Anything else -> `unknown` (verify manually on a registrar)

Rules:
- Only the domain name is sent to the registry. Never send user data, emails, or business details.
- Concurrency is capped at 4 in the script. Do not raise it above 6 or the registry may rate-limit requests.
- RDAP `available` can still be a **registry premium** or reserved name with a high price. Stage 3 catches that.

## 3. Confirm price on Spaceship (or chosen registrar)

For every candidate the script reports as `available` (or `unknown` worth checking):

### If a browser tool is available (default: Spaceship)
1. Open `https://www.spaceship.com/domain-search/?mode=bulk` (or the user's chosen registrar's bulk search page).
2. Click the keywords input box, type the full domains separated by spaces (for example `name1.com name2.com`), and press Enter.
3. Wait about 8 seconds for lookup results, then read the page output. Each row shows `Taken`, a standard registration price (promo, list, and renewal), `Premium`, or `Make Offer`.
4. Single-name lookup also works by URL: `https://www.spaceship.com/domain-search/?query=NAME.com`.

Operational notes:
- Comma-separated names in the URL `query=` parameter do not work in Spaceship bulk mode. Enter space-separated domains into the search box.
- Page element references can go stale after navigation. Re-locate the input box after reloading.
- **Never add to cart or purchase.** Report prices; the user buys.

### If no browser tool is available (graceful fallback)
- Do not fabricate prices. Mark surviving candidates as `RDAP available (price unconfirmed)`.
- Provide a single copy-paste block of the space-separated domains (for example `name1.com name2.com name3.com`) alongside `https://www.spaceship.com/domain-search/?mode=bulk` (or the user's preferred registrar) so the user can check standard vs. premium pricing in one paste.

## 4. Score with the rubric

Score each surviving available name from 1 to 10 on two axes. Provide one concise line of reasoning per name.

### Brandability (B)
| Factor | Weight | 10 looks like | 1 looks like |
|---|---|---|---|
| Distinctiveness | 3 | Ownable and memorable; stands apart from generic category labels | Generic descriptor ("BestShop", "QuickApp") |
| Brief and Story Fit | 3 | Captures the business topic, vibe, and desired user feeling without boxing future growth in | Clashes with tone, misleads, or locks into one tiny feature |
| Target Market and Cultural Safety | 2 | Clean meaning, smooth sound, and zero slang issues across all target markets and languages | Awkward, confusing, or negative in a target market or language |
| Extensibility | 2 | Works as a wordmark, app icon, sub-product umbrella, community name, or verb | Hard to build a broader product vocabulary on |

### Memorability (M)
| Factor | Weight | 10 looks like | 1 looks like |
|---|---|---|---|
| Length | 3 | Matches brief target (default: 5-6 chars = 10, 7 = 9, 8 = 7.5) | Over 8 characters or noticeably clunky |
| Radio test | 3 | Hear it once, spell it right on the first try | Ambiguous spelling (ph/f, silent letters, confusing doubles) |
| Pronunciation | 2 | One obvious, smooth way to say it across target audiences | Multiple plausible readings or awkward consonant clusters |
| Imagery or rhythm | 2 | Paints a clear picture, evokes emotion, or has a crisp beat | Flat, generic, or forgettable |

`B` and `M` are weighted averages of their factors (each weight sum is 10).
**Final = 0.5 x B + 0.5 x M** (1-10 scale).

## 5. Report format and logging

1. Start with a brief summary of the confirmed Stage 0 brief.
2. Return a table sorted by Final score descending, followed by one clear top recommendation:

| Rank | Name | Domain status and price | B | M | Final | Why (one line) |
|---|---|---|---|---|---|---|

3. Include run totals: names checked (count), RDAP available (count), price-confirmed standard available (count, if checked).
4. Add a short due-diligence reminder for the top 3 picks: check trademarks (your local trademark office plus USPTO, EUIPO, or the WIPO Global Brand Database as relevant to your markets) and verify matching social handles (Instagram, X, TikTok, LinkedIn, or GitHub as relevant) before purchasing.
5. Append every checked name and its status to [references/checked-log.md](references/checked-log.md) so future runs never re-check them.

## Output style
- Keep responses concise, direct, and free of fluff.
- Never use em-dashes in reports or logged files. Use hyphens, colons, parentheses, or separate sentences instead.
