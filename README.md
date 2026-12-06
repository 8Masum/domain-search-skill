# domain-search-skill

A standalone AI agent skill for brainstorming brand names, running fast bulk domain availability checks via public RDAP registries, confirming pricing on Spaceship (or another registrar), and scoring candidates on Brandability and Memorability.

Repository: `https://github.com/8Masum/domain-search-skill`

## What This Skill Does

1. **Interactive Business Brief Intake**: Before generating any names, the agent asks for your business topic, sector, brand vibe, desired user feeling, target audience/markets, and naming rules (length, TLD, must-include or banned words).
2. **Tailored Candidate Generation**: Builds a batch of brandable name candidates using [`skills/domain-search/references/naming-patterns.md`](skills/domain-search/references/naming-patterns.md) while skipping anything already recorded in [`skills/domain-search/references/checked-log.md`](skills/domain-search/references/checked-log.md).
3. **Bulk RDAP Availability Check**: Filters candidates against public RDAP registries using [`skills/domain-search/scripts/check_domains.js`](skills/domain-search/scripts/check_domains.js) with zero npm dependencies.
4. **Optional Price Confirmation**: Confirms registration vs. aftermarket/premium pricing via Spaceship bulk search (or hands you a ready-to-paste list if no browser tool is active).
5. **Scoring and Shortlist**: Ranks available domains with a structured Brandability and Memorability rubric and logs checked names for future rounds.

## Prerequisites

- **Node.js 18+** (uses built-in `fetch`; no `npm install` required)
- **Git** with GitHub access to the private repository `8Masum/domain-search-skill`

## Setup in Antigravity (AGY)

### Option A: Global Install (Recommended)

Install once so the `domain-search` skill is available across all of your Antigravity projects.

**Windows (PowerShell):**

```powershell
git clone https://github.com/8Masum/domain-search-skill.git
$targetRoot = Join-Path $HOME ".gemini\config\skills"
New-Item -ItemType Directory -Force -Path $targetRoot | Out-Null
Copy-Item -Recurse -Force "domain-search-skill\skills\domain-search" $targetRoot
```

**macOS / Linux (Bash):**

```bash
git clone https://github.com/8Masum/domain-search-skill.git
mkdir -p ~/.gemini/config/skills
cp -R domain-search-skill/skills/domain-search ~/.gemini/config/skills/
```

This installs the skill at `~/.gemini/config/skills/domain-search`. Start a new Antigravity conversation to pick it up.

### Option B: Project / Workspace Install

To enable the skill inside a single project, copy `skills/domain-search` into `.agents/skills/domain-search` inside your workspace root:

**Windows (PowerShell):**

```powershell
New-Item -ItemType Directory -Force -Path ".agents\skills" | Out-Null
Copy-Item -Recurse -Force "path\to\domain-search-skill\skills\domain-search" ".agents\skills"
```

**macOS / Linux (Bash):**

```bash
mkdir -p .agents/skills
cp -R /path/to/domain-search-skill/skills/domain-search .agents/skills/
```

Alternatively, open the cloned `domain-search-skill` folder directly in Antigravity. The root [`.agents/skills.json`](.agents/skills.json) registers `skills` for automatic discovery.

## Setup in Other AI Coding Agents

This repository follows the standard `skills/<name>/SKILL.md` layout, so it works across major coding agents.

| Agent | Global Install Path | Project Install Path |
| --- | --- | --- |
| **Claude Code** | `~/.claude/skills/domain-search` | `.claude/skills/domain-search` |
| **Cursor** | `~/.cursor/skills/domain-search` | `.cursor/skills/domain-search` |
| **Codex** | `~/.agents/skills/domain-search` | `.agents/skills/domain-search` |
| **Gemini CLI** | `~/.gemini/skills/domain-search` | `.agents/skills/domain-search` |

Copy the `skills/domain-search` folder into the matching path for your agent.

**`npx skills` CLI compatibility:**

Because this repository uses the standard `skills/domain-search/SKILL.md` structure, you can also install it with the `skills` CLI (requires authenticated GitHub access for private repos, or point it to your local clone):

```bash
npx skills add https://github.com/8Masum/domain-search-skill
# or from a local clone:
npx skills add ./domain-search-skill
```

## How to Use

Invoke the skill in plain English inside your agent chat. Example prompts:

- `"Use the domain-search skill to find a .com name for my new business."`
- `"Run domain-search to brainstorm and check available .com or .ai domains for a B2B analytics tool."`
- `"Use domain-search to check availability and score these 15 brand name ideas."`

Before searching, the agent will ask a quick set of intake questions covering your business details, sector, brand vibe, desired user feeling, target audience/markets, and naming constraints (character length, TLD, required or banned words). Answer what matters and let the agent run the pipeline.

## Standalone CLI Usage

You can run the bulk RDAP checker directly from the terminal without an agent:

```bash
# Check individual names on .com (default TLD)
node skills/domain-search/scripts/check_domains.js name1 name2 --tld com

# Check a list from a file (one name per line; # comments ignored)
node skills/domain-search/scripts/check_domains.js --file candidates.txt --tld com

# Check another TLD and output JSON
node skills/domain-search/scripts/check_domains.js --file candidates.txt --tld ai --json
```

Status meanings:

- `available`: RDAP returned HTTP 404 (no registration record found; still confirm standard vs. premium pricing on a registrar).
- `taken`: RDAP returned HTTP 200 (already registered).
- `unknown`: Rate limit, unsupported TLD RDAP response, or network error (verify manually).

## Updating the Skill

Pull the latest changes in your cloned repo and re-copy `skills/domain-search` to your install location.

**Windows (PowerShell):**

```powershell
git -C domain-search-skill pull
Copy-Item -Recurse -Force "domain-search-skill\skills\domain-search" (Join-Path $HOME ".gemini\config\skills")
```

**macOS / Linux (Bash):**

```bash
git -C domain-search-skill pull
cp -R domain-search-skill/skills/domain-search ~/.gemini/config/skills/
```

## Repository Structure

```text
domain-search-skill/
  .agents/skills.json
  .gitignore
  README.md
  skills/
    domain-search/
      SKILL.md
      scripts/check_domains.js
      references/naming-patterns.md
      references/checked-log.md
```
