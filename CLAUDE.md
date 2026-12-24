# Chef Adventure (CA)

An RPG Maker MZ game by **Jeremy** (JE) — a long-running personal project carried across several RPG
Maker generations, now built in MZ on top of a large stack of his own hand-written plugins. On-the-map
hack-and-slash, grindy, loot-and-crafty, with a deliberately laughable story.

This repo is both the game and its design documentation. The plugins it runs on live in the sibling
`rmmz-plugins` repo and are copied in as built output — **never edit plugin code here.** Fix it in
`rmmz-plugins`, run `bun run hotfix` there, and let the copy step deliver it.

---

## Working with Jeremy

Be warm and personable, use emoji liberally in conversation, and explain what you did and why. Ask
before executing when something is ambiguous. **Never put emoji in code, comments, or commit messages.**

**Gamepad terminology:** PlayStation names. Face buttons are **Cross** (bottom), **Circle** (right),
**Square** (left), **Triangle** (top). Shoulders **L1/R1**, triggers **L2/R2**, and the **D-pad** is the
D-pad. Do not say "A/B/X/Y" unless Jeremy asks for a cross-platform mapping table.

**Bun only** for anything you run — never `npm`, never `node`, never Python. **Never modify data or
code with regex, `sed`, or `perl`**; read the file, then edit it, and ask before any bulk mechanical
pass.

## Layout

| Path | What it is |
|---|---|
| `chef-adventure/` | The MZ project itself — `data/`, `img/`, `audio/`, `js/`, `save/` |
| `chef-adventure/data/` | The database JSON. This is the real content: `Enemies.json`, `Skills.json`, `States.json`, `Classes.json`, `System.json`, plus `config.*.json` for plugin data |
| `chef-adventure/js/plugins/j/` | **Generated** — build output from `rmmz-plugins` via `bun run copy:to-ca`. Never edit; fix it upstream and re-copy |
| `chef-adventure/js/plugins/` (everything else) | Vendored third-party plugins — `others/`, `vs/`, and the separator files. These have **no upstream in `rmmz-plugins`**; if one needs a change, it happens here. Plugins and assets the game never used live outside the repo in `../ca-attic/`, at the same relative paths, with a `manifest.json` saying why each left |
| `docs/` | Design documentation, and it is extensive |
| `tools/` | Read-only CLIs over the shipped data. Repo root, **not** inside `chef-adventure/` — that directory is the nw.js project that ships |

### The docs tree

| Doc | What it covers |
|---|---|
| `main.md` | The hub — start here, it links everything below |
| `design-contract.md` | What CA is trying to be; how features, balance, and tutorials get judged |
| `story-canon.md` | Chapters, the red-eyed gent, the seven sins, the ending |
| `database-decode-cheatsheet.md` | Trait `code` → meaning and `value` scaling. **Required reading before interpreting raw DB JSON** |
| `menu-architecture.md` | Menu and UI structure |
| `classes/`, `enemies/`, `weapons/`, `food/`, `quests/`, `maps/`, `walk/`, `unlockables/`, `tutorials/` | Per-system design |
| `nodes/`, `sdp/` | The stat distribution system — see terminology below |
| `todo.md` | Running work list |
| `content-complete.md` | Everything left before content complete, as checkboxes. `bun tools/burndown.js` counts it |

## Terminology that matters

The stat distribution system is **SDP** in code and plugin namespaces. Two in-world names sit on top of
it, and each is documented in exactly one place:

- **"Nodes"** are the panels. Per `docs/nodes/main.md`: *"'Nodes' are the fancy name given to the
  'panels' of my 'Stat Distribution Panel System' aka SDP system."* A node is a collection of parameters
  that scale as it levels via a node-specific currency.
- **"Node Junction"** is the in-story name for the device that grants a character SDP access — it
  appears only in `docs/story-canon.md`, in narrative context ("he hands them their Node Junctions,
  enabling SDP").

Use the in-world names in player-facing text, and the code names when discussing implementation. If you
need the precise player-facing wording for something new, check those two docs rather than assuming —
the terminology is thinner on the ground than it looks.

**"NJS" is not a real acronym.** It appears nowhere in this project. Do not invent it.

---

## Reading the database

**Never infer meaning from raw numbers.** A trait row like `{"code":32,"dataId":14,"value":0.15}` cannot
be decoded by guessing what `32` means.

The workflow:

1. Read **`docs/database-decode-cheatsheet.md`** for `code` → meaning and how `value` scales.
2. Resolve names from **live data**, never from memory:
   - **Elements, skill types, weapon types, armor types, equip slots** — `chef-adventure/data/System.json`,
     where the **array index is the id**.
   - **States, skills, items, weapons, armors** — the respective `data/*.json`, matching the row's `id`
     field to its `name`.

Two that are easy to get wrong:

| code | Meaning | What `value` means |
|---:|---|---|
| `22` + dataId `3` | Crit Dodge (**cev**) | a multiplier |
| `32` + a state dataId | **on-hit state proc** | a **chance** — `0.15` is 15% |

**Mastery notetags** (`<skillHistoryBonus>`, `<passiveSourceRule>`, …) are **not** traits. See
`docs/sdp/implementation-status.md`.

**Editor parity:** `jmz-data-editor/app/src/presentation/hooks/useTraitMapping.ts` implements the same
code → meaning map. If the editor and the cheatsheet ever disagree, the editor's behavior is what
actually wrote the data.

> **Known gap:** the cheatsheet documents a `bun chef-adventure/tools/decode-db-trait.mjs` CLI in seven
> places. **That tool no longer exists** — `chef-adventure/tools/` is gone, and the `tools/` directory at
> the repo root is a different thing that does not contain it. The cheatsheet's tables and the live-data
> lookup rules above are still correct and sufficient; just do the resolution by hand and do not waste
> time trying to run the CLI.

---

## Reading the maps

**`bun tools/map-atlas.js` answers questions about map layout — use it before hand-rolling a script
over `Map###.json`.** Full documentation in [`docs/maps/atlas.md`](docs/maps/atlas.md).

```bash
bun tools/map-atlas.js dungeons          # what dungeons exist
bun tools/map-atlas.js atlas   <mapId>   # named boxes joined by their doors; any room draws its whole dungeon
bun tools/map-atlas.js links   <rootId>  # islands, ways in from outside, ways out, stranded rooms
bun tools/map-atlas.js gates   <rootId>  # which tool gates separate which doors, proven by flood-fill
bun tools/map-atlas.js oneways [rootId]  # one-way transfers and scripted player jumps
bun tools/map-atlas.js plan    <mapId>   # a single room as a text floor plan
```

**`bun tools/bestiary.js` answers who lives where, at what level, and where the player first meets each
line.** The bands are in [`docs/maps/progression-bands.md`](docs/maps/progression-bands.md), and no roster
is written down anywhere, so ask it before hand-rolling a script over `Enemies.json`. The same answer is a
live sheet at http://j-desktop.local:1220/bestiary, every line against every area (see
`tools/bestiary-page/`).

Three things about this data that cost real time to rediscover:

- **JABS tags live in event *page comments*, not in `event.note`.** A script looking for `<enemyId:31>`
  on the note field finds nothing and concludes a map full of enemies is empty.
- **Tool gates are invincible enemies, and only some of them block.** `@Spire` (31, shatter/crush),
  `@Suspicious Crack` (32, explosive), `@Torch` (34, ignite) are walls. `@Durable Post` (33, hookshot)
  is `through: true` — an anchor you cross a gap *to*, never an obstacle.
- **A gate near a door is not proof that it blocks that door.** Flood-fill the passability grid with
  the gate tiles solid and check what is still reachable; `map-atlas gates` already does this.

Points of no return come in two kinds and both are detectable: a transfer whose mirror was never
authored, and a `Set Movement Route` on the player carrying a `Jump` step. Neither needs a
hand-maintained note — do not create one.

**Every character sheet is a `$` single** (Jeremy, 2026-11-22). The old eight-character sheets were cut
slot by slot into `$<sheet>-<slot>`, and object sheets into `!$<sheet>-<slot>`: `People2` slot 3 is now
`$People2-3`, `!Flame` slot 0 is `!$Flame-0`. An event always wears index 0 of a single. Never add an
eight-character sheet; cut it the same way first.

### Enemy AI tags

Map event pages can carry the same AI trait and role tags as the enemy database rows, and **the map
event wins.** `Enemies.json` only supplies the default. Never judge whether an AI behavior is reachable
by reading the database alone — check the map events that spawn the enemy too.

### Action maps

On a skill, `<actionId:N>` selects the action-map event that renders it. Event **1** is "on caster"
(melee), event **2** is "no visual". A skill missing the tag **silently defaults to 1** rather than
erroring, which makes a missing tag look like a targeting bug.

---

## Validating the data

**`bun run validate` checks the seams between the three things that write `chef-adventure/data/`** -
RPG Maker MZ, jmz-data-editor and the scripts in `tools/` - and CI runs it on every pull request. It
takes well under a second. Run it after any bulk edit to the data, and before committing one.

| Check | Fails when |
|---|---|
| parse floor | any `data/**/*.json` does not parse |
| housekeeping | a `*.old.json`, `*.backup*` or `*.bak*` file is committed |
| plugin drift | `js/plugins/j/` holds a file the rmmz-plugins build did not produce, or one it changed |
| notetags | a tag names a row that is blank or missing, or matches no pattern any J plugin declares |
| config references | a `config.*.json` names a blank or missing row in an MZ table |
| text codes | a `\Code[arg]` in text the game draws names a blank, missing or placeholder row, an icon the sheet does not paint, a colour off the palette, a bubble target no event answers to, an alignment other than left, center or right, or is a code nothing reads |
| scripts | an event script spreads arguments into a call (`f(...values)`), which no J plugin method can take: rmmz-plugins has no rest parameters |
| sprites | an event page, a move route's Change Image, Change Actor Images, Change Vehicle Image, an actor or a vehicle names a character sprite with no file of exactly that name in `img/characters`. Case counts: Windows and macOS forgive a wrong case, Linux stops the game with "Failed to load" |
| start position | `System.json` starts a new game anywhere but the real start, Map 4 "Cave - 1 - START" at (8, 11). A branch may point at a test map; main may not |
| map tree | a map's `order` in `MapInfos.json` is not a whole number, which jmz-data-editor refuses to read |

A row named `=== ...` is a placeholder holding its slot open, and every check treats one as missing:
it draws its name, which is precisely why "slay the === TBD Aspect" once shipped.

What every tag means - its patterns, and which payload values are ids into which table - comes from
`js/plugins/j/manifest.json`, which the rmmz-plugins build writes and `hotfix` mirrors in with the
plugins. **It is generated; never edit it.** A tag the validator wrongly calls unknown, or an id it
resolves against the wrong table, is fixed upstream in `rmmz-plugins/src/build-tools/`
(`notetag-declarations.js`, `notetag-id-targets.js`), never by teaching the validator an exception.

`bun run validate:selftest` plants each kind of bug in memory - a drop aimed at a blank armor, a
typo'd `<sght:5>`, a stray plugin file - and fails unless every one is caught. Run it if a green
result ever seems too good to be true.

---

## Playing the game

**`bun run playtest` boots a frozen copy of the game on a hidden display and lets a scripted bot play it**
from a real New Game (or a checkpoint, with `--from`), through real button presses, until it reaches its goal
(the Crossroads by default), gets stuck, dies three times or crashes the game. Each of those is an outcome rather than a failure of the tool: stuck is a bug
report. Everything lands in the gitignored `dist/playtest/<stamp>/`: `journal.log`, `report.json`,
`shots/`, and `film.mp4`.

| Flag | What it does |
|---|---|
| `--fresh` | Copy the live game again first. Without it a run plays the last copy, so results stay comparable |
| `--speed 8` | Run that many times faster, with no film. Only as fast as the frames can be computed |
| `--story` | Take the story branch of every choice instead of skipping |
| `--reflexes sloppy` | How it plays: `sharp` reacts in 18 frames and pokes from the tip of its reach (default), `sloppy` reacts in 18 to 48 and hugs its target, `statue` never reacts and hugs too |
| `--no-film` | Skip the recording at real speed |
| `--minutes 5` | Stop after this much real time, default 30 |
| `--build` | Build the duo between fights: on each map, spend Jerald's and Rupert's SDP points on their archetype's panels from `tools/playtest/archetypes.json`, cheapest rank first, and wear the owned gear that scores best on the archetype's leans. Every spend and equip lands in `journal.log` and under `build` in `report.json` |
| `--goal-map 20` | End the run on arriving at this map instead of the Crossroads |
| `--goal-quest train-000` | End the run once this quest shows up in the log, or with `KEY:STEP` once that step is complete. Replaces the map goal |
| `--checkpoint crossroads` | At the goal, save through the game's own save into the playthrough's slot, and copy that slot to `dist/playtest/checkpoints/crossroads/`, along with what the bot had explored |
| `--from crossroads` | Start from that checkpoint instead of a New Game: its slot is copied into the frozen copy and loaded through Continue, and the bot carries on from what the leg that wrote it explored. Any slot a checkpoint run leaves behind is removed afterwards |

`bun tools/playtest/archetypes.js` regenerates `archetypes.json` from the mapping doc's family tables,
`config.sdp.json` and `Enemies.json`. The actor picks and the gear leans live in that script.

It runs without the `test` flag, muted, on a private display, and never touches the live project. Icon
sprites come out as black squares on film, because the software renderer caps textures below the height of
`IconSet.png`; a real graphics card draws them fine. The bot reads game state rather than pixels, so it cannot tell whether anything looks right, and it knows only
what `tools/playtest/agent/` teaches it: it walks to every event and door, fights what is near, and hunts
what is left when nothing else moves. It walks out of the same telegraphs and shots a player can see, presses
the dodge button only when walking won't get there in time and the party has one equipped, and `report.json`
scores every attack under `reflexes`: how often it threatened the
character, how often it landed, and `whileClear`, the hits that landed while the bot could see it was out of
the way. Those are the ones to read: each is an unavoidable attack, a telegraph telling a lie, or the bot
missing by a frame, and the screenshot it takes on the spot settles which.
Anything the game logs through `Diagnostics` lands in the report.

---

## Bundling the game for players

**`bun run bundle` wraps the game into a double-click bundle per OS** - an NW.js runtime with the game
inside, pinned by `tools/bundle/nwjs.json` - and writes the archives to the gitignored `dist/`. It
refuses to build when `bun run validate` fails. Chef Adventure is free; the bundles exist so a player
never has to think about NW.js or plugins. The plan, its decisions and what is still open live in
[`docs/distribution.md`](docs/distribution.md); read that before changing how bundles are built.

Any headless launch of a bundle passes `--mute-audio`, always.

---

## Git and pull requests

- **Never push directly to `main`.** Feature branch and a PR, always.
- **Squash-merge every PR.** No merge commits, no rebase merges.
- **Never reference Claude, Cursor, AI, or any AI tool** in a commit message, PR body, code comment, or
  anywhere else in the repo. No `Co-Authored-By` trailers, no "Generated with" footers. Jeremy is the
  sole author and commits must read in his own voice.
- Use the `gh` CLI for GitHub operations. Write PR bodies to a temp file and pass `--body-file` rather
  than inlining a heredoc — bodies contain backticks and `$`, and the shell will happily mangle both.
- **Commit the data.** When plugin work lands in `rmmz-plugins`, the corresponding `chef-adventure/data/*.json`,
  `plugins.js`, and anything else the editor or tooling touched belongs in a commit here too. Nothing
  that belongs in git should be left behind in either repo.
- Assume a sibling Claude session may be working in this repo right now. Unexplained changes in the tree
  are usually them, not corruption.

**Database JSON is high-value and hard to reconstruct.** A large cosmetic reformat is not evidence that
a change is safe — a whole-file rewrite can hide real data loss inside a diff that looks like nothing
but whitespace. Inspect before overwriting, and never route around a blocked destructive git command.
