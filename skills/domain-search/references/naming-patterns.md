# Naming Patterns and Word-Bank Recipe

Use this guide in Stage 1 to turn any Stage 0 business brief into 60-150 high-signal domain candidates before running `scripts/check_domains.js`.

## 1. Build a Custom Mini Word Bank from the Brief

Never pull generic names out of thin air. First extract 4 short root buckets directly from the user's Stage 0 brief (aim for 10-20 crisp words of 2-5 letters per bucket):

1. **Core Action / Function**: What the product actually does (verbs and process words).
   - Example (workflow tool): *sync, flow, ship, sort, knit, weave, stack, cue, route, pulse*
   - Example (food brand): *roast, pour, steep, bake, zest, sip, whisk, press, glow*
2. **Desired User Feeling / Outcome**: How users should feel after using it.
   - Example (calm / trusted): *clear, calm, steady, ease, safe, bright, true, sure, keen*
   - Example (energetic / bold): *spark, rush, lift, zest, snap, bold, vivid, swift, dash*
3. **Domain Imagery and Metaphors**: Concrete objects, nature, craft, tools, or spaces that evoke the sector without naming it literally.
   - Example: *loom, anvil, prism, kiln, cedar, harbor, compass, beacon, ember, cairn, lattice, ledger, mint, vault, grove*
4. **Audience, Identity, and Community**: Who uses it or what a user becomes.
   - Example: *crew, guild, peer, mate, kin, ally, folk, craft, maker, scout, pilot, host, studio, bench*

Cross-combine heads and tails across buckets (for example `Feeling + Metaphor`, `Action + Identity`, `Metaphor + Particle`), keeping total length within the brief's range (default 5-8 characters, TLD excluded).

## 2. Six Reusable Naming Archetypes

Choose the archetypes that match the user's Stage 0 naming style preference:

### A. Single Real Words
- One evocative dictionary word used metaphorically (for example *stripe, notion, slack, mint, loom, linear*).
- **Availability reality**: Almost all common 4-to-6 letter English words are registered in `.com`. Check rarer evocative words, or pair this archetype with alternative TLDs (`.ai`, `.io`, `.co`, `.app`, `.dev`) when allowed by the brief.

### B. Clean Word + Word Compounds
- Two short real words joined cleanly (`[3-4 letters] + [3-4 letters]`), such as *dropbox, basecamp, sunlit, workgrid, clearpath*.
- **Strengths**: High clarity, strong radio test, instant imagery, and the highest standard-price `.com` availability at 6-8 characters.
- **Tip**: Avoid generic category pairings (`FastShop`, `SmartApp`, `TechHub`). Pair a vivid metaphor or feeling word with a concrete noun or verb instead.

### C. Word + Particle / Short Tail
- One vivid root combined with a compact directional, action, or product tail:
  - Directional / momentum: `-on`, `-up`, `-go`, `-in`, `-by`, `-to`, `-out`, `-via`, `-way`, `-run`
  - Product / space: `-kit`, `-lab`, `-pad`, `-box`, `-hq`, `-hub`, `-map`, `-log`, `-pin`, `-bit`, `-bar`, `-bay`
  - Identity / role: `-er`, `-or`, `-mate`, `-pal`, `-crew`, `-folk`, `-peer`, `-ally`, `-scout`
- **Tip**: Check the brief's banned tokens list first; drop any tail that feels overused in the user's sector.

### D. Prefix / Suffix Modifiers and Portmanteaus
- Add a crisp prefix (`re-`, `co-`, `un-`, `out-`, `sub-`, `ver-`, `neo-`) or a light brandable suffix (`-ly`, `-ify`, `-io`, `-ia`, `-ora`, `-ara`, `-os`, `-ium`, `-ist`, `-able`).
- Or fuse two overlapping words along a shared syllable or letter (for example *pin + interest -> pinterest*, *net + flicks -> netflix*, *group + coupon -> groupon*).
- **Tip**: Keep the fused spelling intuitive so the radio test still passes.

### E. Classical and Global Roots
- Short, globally pronounceable roots drawn from languages permitted in Stage 0:
  - **Latin / Greek roots**: *lum / lux* (light), *ver* (true), *nov* (new), *nex* (link), *vit / viv* (life), *sol* (sun), *orb* (sphere), *aud* (hear), *via* (way), *vel / velo* (speed/sail), *kine* (motion), *agora* (gathering), *coda* (end/piece), *aura* (breeze/glow).
  - **Regional / international words**: Use only words from regions/languages explicitly welcomed by the Stage 0 brief, and verify that English speakers and target-market speakers can pronounce and spell them naturally.

### F. Evocative Metaphors and Phonetic Coinages
- **Metaphors**: Borrow grounded terms from nature, architecture, music, physics, or craft (for example *cairn, ember, timbre, pulley, trellis, hearth, vector, prism*).
- **Phonetic coinages** (only if the brief allows abstract/invented names): Build crisp 2-to-3 syllable words using balanced consonant-vowel patterns (`CVCV`, `CVCCV`, `CVCVC`, such as *figma, trello, vimeo, kodak*). Avoid clunky consonant piles or random letter salad.

## 3. Pre-Check Quality Filters

Run every candidate through these 6 checks **before** calling `scripts/check_domains.js`:

1. **Radio test**: Say the name out loud. Could someone spell it correctly on the first try without asking "with a C or K?" or "one L or two?"
2. **Seam check**: Inspect the joint between two roots. Reject awkward collisions (`awayyou`), triple letters (`willloop`), or accidental inappropriate words formed across the boundary.
3. **Pronunciation flow**: Prefer 2-3 crisp syllables with one obvious stress pattern. Reject tongue-twisters or ambiguous vowel strings.
4. **Cultural and slang safety**: Check the word and its parts in English and every target language from Stage 0 for negative, offensive, or funny unintended meanings.
5. **Competitor distance**: Drop anything visually or phonetically close to competitors listed in Stage 0 or major incumbents in the sector.
6. **Brief hygiene**: Verify length limit, allowed styles, must-include elements, banned tokens/letters, and zero hyphens or digits (unless requested).

## 4. High-Yield `.com` Batch Strategy

- Generate **60-150 candidates per batch** organized into 3-4 distinct naming angles from the brief (do not put all 100 names into one pattern).
- Expect roughly 5-25 percent of strong 6-8 letter `.com` compounds to be open in RDAP, and a smaller share to pass standard (non-premium) pricing at the registrar.
- Always filter out previously tested candidates from `references/checked-log.md` before running a new batch, and append every result afterward so iteration converges instead of repeating.
