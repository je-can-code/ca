# Main scenario walk

A read-only walk of the main scenario from New Game to the credits, done 2026-12-11 against the working tree on
`polish/deluge-valley` (Jeremy's uncommitted files included). It follows the chain the way a player would: each main
step's event, what gates its page, what it sets, and where it sends the player next. Nothing was played; the bot's
runs only reach the Crossroads (Map014).

**Where it stands:** on paper, the chain now runs from New Game into the Frozen Fortress. That is a static check
(route switches and Skip blocks included), not a played one. All eleven main quests (`main-000` to `main-010`) are
wired: since 2026-12-19, Peak Performance (`main-008`) ends at "need more keys" (Map116 event 5), The Last Two Disks
(`main-009`) ends once both disks are in hand, and Frozen in Time (`main-010`) opens there and ends on Grudj's fall
(#11). Chapter 4's three hard breaks are closed: since 2026-12-11 Gloria and
Sloth hand over their technodisks, and since 2026-12-19 the Fortress gate (Map116 event 1) opens on all three disks
themselves, the fusion cut (#8). Chapter 5 is wired end to end behind that gate;
what it lacks is lines. **The first hard break is now the ending:** after Grudj falls nothing happens, and neither the
final scene nor the credits exist (#17, #18).

## The breaks, in story order

**Hard** means a player gets stuck for good. **Soft** means the game carries on but something is wrong or missing.
**Ours** is wiring we can build. **His** is a scene, a line or a call that is Jeremy's.

| # | Ch | Where | What's missing | Kind | Whose |
|---|---|---|---|---|---|
| 1 | 1 | Map004, the start | The Seashell Shores opener (story-canon: premise locked, staging open, waits on the Shores' polish). Not on the content-complete list, so whether it is a 1.0.0 must is his call | Soft | His |
| 2 | 1 | Map020 ev1 (inn door), Map028 ev10 p1 | ~~If the player enters the inn before finishing the Academy, ev10's unconditional `progress-quest main-001` completes `check-the-rift` early (the step waiting on `train-000`) and leaves `find-the-inn` active with nothing left to progress it. The quest-completion hook only heals active objectives, so `main-001` "Trekking to Town" sits in progress all game~~ | ~~Soft~~ | ~~Ours~~ |
| | | | **False positive:** the inn can't be entered early. Map020 ev4 "go get TRAINED" at (14,7), the tile in front of the inn door, turns the player back while `train-000` isn't complete. His catch | | |
| 3 | 3 | Map240 ev22 "story: north to the kingdom" | ~~Page 1 (switch 123, player touch) has no self switch, and page 2 waits on switch 131 "north to the kingdom", which nothing sets. The chatter, with the elementals popping out (CE114/CE115), replays every time the player crosses (11,5). Its quest progress is harmless after the first time~~ | ~~Soft~~ | ~~Ours~~ |
| | | | **False positive:** switch 131 is set by the last step of Treis's walk-off route in page 1 (a move-route Switch ON). Page 1 runs once, then ev22 flips to its empty page 2 and Treis (ev17) to her blank one. Nothing needed changing | | |
| 4 | 4 | After Map320 ev14 | Chapter 4's opening beat and main quest: nothing unlocks a main quest after `main-008`. The only pointer is `side-007` at the Fortress (Map116 ev5, "need more keys"), which says three technodisks but not where they are | Soft | His beat, our wiring |
| | | | **Wired 2026-12-12, his shape:** `main-008` carries chapter 4 now. Skye's talk (Map320 ev14) moves it on to the castle and completes `side-007`, "need more keys" (Map116 ev5) moves it on to the three technodisks, and the gate's "Go in" completes it. Its two new steps are `side-007`'s last two, moved over word for word. The opening beat and the last quest stay his | | |
| | | | **Built 2026-12-19, his train sitting:** nobody points the duo at the disks ("They are from Grudj's time and place, not Erocia"), so each disk gets a side quest whose first step is the duo's own hunch: `side-010` "A Castle in the Clouds" and `side-011` "Deeper, Darker Holes". "Need more keys" now finishes `main-008` (its gate step is retired, #9) and opens both, plus the chapter's main quest, `main-009` "The Last Two Disks", whose two quest-type steps tick themselves off the side quests one at a time: the mines step shows once the clouds step is done, and ticks at once if that disk is already in hand (#6). Every later step rolls over on arrival; the chapter 4 table below names each spot | | |
| 5 | 4 | Map380 ev5, ev6 (Gloria) | Pre-amble and post-amble are TODO comments, and her fall gives no **Verte Technodisk** (item 173). Nothing in the game supplies item 173; its description still reads "This is not yet implemented." | **Hard** | Disk ours, scenes his |
| | | | **Fixed 2026-12-11:** Map380 ev6 p2 now gives item 173 the way chapter 3 gives the Rouge disk (Chime2, "Pocketed the \Item[173].", +1), after his post-amble TODO and before the page's self switch. The scenes stay his | | |
| 6 | 4 | Raevula; Map393 | The Subterranean's signposting: the whisper network after Nimbus (miners, the boarded shaft) and the tonal pivot where the jokes stop (drafted in story-canon) are not built. The entrance itself works | Soft | His |
| | | | **Signposted 2026-12-19 by the quest log:** `side-011` opens at "need more keys", beside Nimbus's, on the duo's own hunch ("wasn't there some deeper darker holes in the mines?"), and its first step completes at the way in (Map137 ev18). The whispers and the tonal pivot's lines stay his to write; the quest log no longer needs them to find the door. **Open, his call:** the door has no gate past the snakerope (chapter 3), so a player can go down, even beat Sloth, before "need more keys". Then the first step simply opens `side-011` early and the rest plays out the same; `main-009` still closes once the clouds disk is in. The alternative is a page on the door that turns them back until switch 169. Gating it would also free `main-009` to show both steps from the start: the mines step waits on the clouds step because a visible one could tick on an early Sloth, during Peak Performance, and the one cost left would be that line showing under the still-masked quest in the Questopedia (untested) | | |
| 7 | 4 | Map409 ev4, ev5 (Sloth) | Pre-amble and post-amble are TODO comments, and her fall gives no **Bleu Technodisk** (item 172), nor the oblique lore that points at Lust. Nothing in the game supplies item 172 | **Hard** | Disk ours, scenes his |
| | | | **Fixed 2026-12-11:** Map409 ev5 p2 now gives item 172 the same way (Chime2, "Pocketed the \Item[172].", +1), after his post-amble TODO and before the page's self switch. The scenes and the Lust lore stay his | | |
| 8 | 4 | Spacial Flux Engine (Map237/Map238) | The fusion: no pedestal event exists, and nothing supplies the **RGB Technohypercube** (item 174), which the Fortress gate (Map116 ev1 p2) requires | **Hard** | Ours, any lines his |
| | | | **Fixed 2026-12-11:** Map238 ev10 "fusion pedestal" at (17,8), a stand-in console on the dais across the engine pillar from the difficulty lord. With all three disks it takes 171, 172 and 173 and gives item 174 the way the disks arrive (Chime2, "Pocketed the \Item[174].", +1) after a fusion-scene TODO, then goes inert for good. With fewer it shows one neutral line, "A console with three disk-shaped slots.", which is his to reword. Map116 ev1 p2 opens on item 174 as above | | |
| | | | **Fixed 2026-12-11:** every disk gate also opens on item 174, so fusing early locks nothing. Map235 ev5, Map260 ev12, Map267 ev28 and Map280 ev1 each gained a copy of their disk page conditioned on the hypercube, placed between the disk page and the opened page so the opened page still wins once its switch is on. No gate takes item 174. Map280 ev1 still opens for neither key: its transfer and switch 137 sit inside his Skip block ("Implement this door and beyond after the bleu disk is put together") | | |
| | | | **Cut 2026-12-19, his call:** "Then cut the fusion and just make the three disks work." Map238 ev10 is deleted, item 174 is an open row (`=== OPEN`), the four disk gates are back to their own disks, and the Fortress gate opens on all three disks and takes none; the duo keep them, as at every disk gate. On Map116 ev1 p2 and p3 the Rouge is the page's condition and the Bleu and the Verte are checked inside it; a player short one gets page 1's refusal, copied in word for word. The gate's line is now "The \Item[171], \Item[172] and \Item[173] fit the gate." | | |
| 9 | 4 | Map116 ev5, ev1 | `side-007`'s last objective ("Unlock the main gate by using the three technodisks") is never progressed, since the gate's page doesn't call it, and its text predates the hypercube | Soft | Ours, text his |
| | | | **Wired 2026-12-12:** that objective is `main-008`'s last step now, and the gate's "Go in" (Map116 ev1 p2) completes it by name. The way out before the trap leads back to the gate, and a second trip in completes nothing new, since completing a done step is harmless. Its text still predates the hypercube | | |
| | | | **Retired 2026-12-19:** `main-008` ends at "need more keys" now, so the step is gone from `config.quest.json` and the gate's "Go in" completes nothing. The castle gate gets a quest step in a later beat, and the fusion none, since it is cut (#8). The retired step's text, kept for that beat: description "Unlock the main gate by using the three technodisks.", hint "Gather all three technodisks to open the Frozen Fortress's front gate.", active "Seems more keys are needed, so we gotta find em.", completed "Three keys to open one door seems a bit excessive." | | |
| | | | **Picked up 2026-12-19:** the gate's "Go in" completes `main-010`'s first step, "Open the Frozen Fortress.", in place of the "start the last quest here" TODO, and that step's completed log is the retired step's, reused on purpose (#11) | | |
| 10 | 4 | Anywhere before ch5 | The Sabre cameo (story-canon: must land before chapter 5) is not built | Soft | His |
| 11 | 5 | Map116 to Map444 | No main quest for chapter 5 | Soft | His text, our wiring |
| | | | **Built 2026-12-19, his train sitting:** `main-010` "Frozen in Time" (a renamable name), with the nine steps he passed ("the list seems right"): Open the Frozen Fortress, Explore the fortress, Climb the tower, Defeat Envy, Get the power back on, Defeat Lust, Regroup in the Entry Hall, Open the courtyard, Defeat Grudj. It opens the moment The Last Two Disks completes, at whichever boss drops the last disk, so one main quest is ever active, and every step rolls over on arrival; the chapter 5 table below names each spot, and Grudj's fall finishes it. The logs are the sitting's drafts, awaiting his stamp. **Open, his call:** he wants the tower and the basement as concurrent paths, but J-OMNI-Quests opens one step at a time, in list order, so the HUD shows the tower's steps through Rupert's lane too. "Get the power back on" completes unseen, since the tower's dead elevator needs the lever before "Climb the tower" can finish, and "Defeat Lust" opens when Envy falls, or never if Lust falls first. Every step still completes on its own beat, in any order. Both lanes at once needs a plugin command that opens a named step, called at the trap, in Envy's room and in Lust's room, since a step completed while another is open opens nothing | | |
| 12 | 5 | Map443 ev3, ev4, ev5 (Lust) | His scene is a stack of TODO comments: the clown-thing line, the ship, castle and crater flashback, the approach, the post-amble, the elevator remark and thought bubble. The fight runs | Soft | His |
| | | | **Found 2026-12-19, in QA:** on "watch story." the stand-in (ev2) walks down column 40 into the wall at rows 21 to 25 on a route that can't be skipped, so the pre-amble stalls for good and the fight never starts. "Skip it." works, since it places the stand-in directly | **Hard** | Ours |
| | | | **Fixed 2026-12-19, his call:** "move events should ALWAYS have 'skip if cannot move'". All twelve move routes on Map443 skip a blocked step now, so on "watch story." the stand-in stops at the wall, at (40,20), and the scene plays on to the fight, where the real Lust takes his own square from the boss config, (40,33) | | |
| 13 | 5 | Map426 ev3, ev4, ev5 (Envy) | Her scene is TODO comments: "YOUUUUUUU", Jerald's flashbacks (Weird Island, the morph manifestation), the remote at 6/10, the post-amble, the key and the edge. The fight runs | Soft | His |
| 14 | 5 | Both lanes, Map411, CE25 | About twenty-five lane lines are TODO: the mundane exchange (Map411 ev2), the dead cycle button beat (CE25), the reunion's two duration lines (Map411 ev7), and the lane remarks listed under chapter 5 below. Every one sits in a working event | Soft | His |
| 15 | 5 | Map430, Map434, Map435; Map439 | The hazard grate does nothing yet (plain floor), and the Cultists' Lair has no demon waves (they wait for the votary rows). Neither blocks: the lair's doors are open | Soft | Ours |
| 16 | End | Map444 ev3, ev4 (Grudj) | The pre-amble (the gate, the statue, the cloak, his monologue) and the post-amble (the thesis with no verdict, the spoils, canon open) are TODO comments. The fight runs | Soft | His |
| 17 | End | After Map444 ev4 p2 | Nothing happens after Grudj: the post-boss page ends, and the courtyard door just leads back to the hall. The final scene (the meal at the Nare onsen) has no map yet, which is his to make | **Hard** | Map his, wiring ours |
| 18 | End | After the meal | The credits don't exist | **Hard** | Text his, wiring ours |

**Count per chapter:** chapter 1: 1, chapter 2: 0, chapter 3: 0, chapter 4: 7 (3 hard, all three fixed),
chapter 5: 5 (1 hard, found and fixed 2026-12-19 on #12's watch path), the ending: 3 (2 hard). Rows 2 and 3 were
false positives and stay struck.

## How the walk was done

- Every map, common event and troop was indexed by page: conditions, trigger, and the commands that move a story
  (switches, variables, self switches, items, party, transfers, quest and boss plugin commands, scripts), plus any
  comment or line carrying TODO, stand-in or placeholder.
- Switch gates were matched to setters, including the boss defeat switches `config.jabs.json` flips. Quest
  objectives were matched to what completes them: `progress-quest`, which named no step before 2026-12-13,
  completed the one active objective and activated the next (an implicit unlock on a quest nobody unlocked), and
  Slay, Fetch and Quest objectives complete themselves.
- Item gates for the technodisks, hypercube and Technokey were checked against every source: event gives, scripts,
  enemy drops and drop tags, crafting outputs (ids 172-175 there are weapons), boss config, and shops.
- `bun tools/map-atlas.js links` on the Fortress (410), Nimbus (122) and the Subterranean (290): each is one connected
  island, and `gates 290` found no walls in the Subterranean, only hookshot anchors.
- **Re-checked 2026-12-11, after the fixes:** move-route Switch ON/OFF steps (in event and page routes) and Skip
  blocks (code 109, whose contents never run) were swept too. The only hits that touch the chain are Treis's route
  turning on switch 131 (row 3) and the Bleu storage gate's skipped transfer (Map280 ev1); the rest are off the
  chain or only turn switches off.
- **Not checked:** the dialogue itself, every choice branch, and the overworld transfers between quest steps in
  chapters 1 to 3 beyond their map bounds. Landing tiles were only checked inside the three dungeons above.

## Chapter 1: The Journey Begins With Darkness

**Wired, New Game to the Gluttonwolf.** The new opener isn't built (#1); the inn break (#2) was a false positive.

| Step | Where | Gate | Sets / does | Mark |
|---|---|---|---|---|
| New Game | System.json, Map004 (8,11) | | the validator pins this start | wired |
| The intro | Map004 ev1 (autorun) | | unlocks `main-000` | wired |
| Attacking, guarding, the trap room, ranged | Map005 ev6, Map007 ev9, Map008 ev5, Map009 ev8 | | progress `main-000`; Slay objectives count the ghosties; Rupert joins at Map009 | wired |
| The slime | Map011 ev1 (autorun), then ev3 p1 | ev3: variable 1 >= 1 (the kill) | the scene, then ev3 sets switch 4 | wired |
| Out of the cave | Map011 ev3 p2 | switch 4 | unlocks `main-001`, party rotation on | wired |
| The Crossroads | Map004 ev3 to Map014, ev2 (autorun) | | tools tutorial, progress `main-001` | wired (the bot gets here) |
| Raevula, NE | Map020 ev8 (autorun) | | progress `main-001`, unlocks `train-000` | wired |
| The Academy | Map079 ev2, Map092 ev4 | | `train-000` done, TUT_1 panel; completes `main-001`'s `check-the-rift` | wired |
| The inn | Map020 ev1, Map028 ev10 p1 (autorun) | `train-000` done (Map020 ev4 turns the player back before then) | completes `main-001`, unlocks `main-002`, then the bathroom (Map358) | wired |
| Four bearcats | Map018 ev2, ev12-14 | switch 6 | variable 2 counts them | wired |
| Report, kitchen | Map028 ev10 p3 | variable 2 >= 4 | cooking on (switch 7) | wired |
| The pudding | Map028 ev15 p1 (parallel), p2 | item 518 | switch 11, unlocks `main-003` | wired |
| NW guard, Viskra, Viktor, Viskra | Map022 ev24 p2, Map032 ev1 p2, Map031 ev10, Map032 ev1 p4 | switches 11, 8, 8, 9 | switches 8, 9; `side-001` starts | wired |
| The forge (`side-001`) | Map032 ev1 p5, p6, p8 | switch 10 | ore, ingots, a weapon; completes `main-003`'s `learn-the-forge` | wired |
| The engine, the Hivemind | Map020 ev3 (opens once `learn-the-forge` is done), Map238 ev2, Map300 ev5 | | progress `main-003` | wired |
| The mayor, the West Wing | Map037 ev10, Map043 ev4 | | switches 12, 15 | wired |
| The mines, the forest, the cabin | Map046 ev2, Map061 ev17, Map072 ev38 | | progress `main-003` | wired |
| Wyatt | Map075 ev5, then ev8 | ev8: switch 24 (config) | the recap quiz; unlocks `main-004` | wired |

## Chapter 2: The Road to the Kingdom

**Wired, the innkeeper to Treis at the inn.** No breaks found.

| Step | Where | Gate | Sets / does | Mark |
|---|---|---|---|---|
| The innkeeper | Map028 ev16 (autorun) | switch 24 | switch 29, progress `main-004` | wired |
| The pink-haired kid | Map028 ev4 p2 | switch 29 | switch 30 | wired |
| Millie | CE107 | switches 30, 31 off | switch 31, progress `main-004` | wired |
| The basin, Leo | Map103 ev13, ev8, ev7 p3 | ev7: switch 39 (set by ev8, the pudding's watcher) | item 121 and switch 40; Slay counts the Sandy Pudding | wired |
| The cliffs, back at the fork | Map107 ev19, Map014 ev71 (autorun) | switch 40 | unlocks `main-005`, switch 45 | wired |
| The fox, the Earthen Layer, Earthie | Map014 ev76, Map004 ev13, Map005 ev11, Map164 ev40, Map172 | switches 44, 46 | `side-005`, `side-006`; Earthie's defeat switch 64 (config) | wired |
| The Fortress drive-by | Map116 ev28 | | switch 74, unlocks `side-007` | wired |
| Treis, bombs | Map176 ev3 | | 20 Time Bombs, switch 75, unlocks `side-008` | wired |
| Aqualock | Map102 ev101, Map181 ev5, Map191 ev14, Map192 ev7 | switch 75; switch 81 | three phases (switches 77-79, config), switches 81, 82, ELE_2 | wired |
| Treis at the inn | Map029 ev1 p2 | switch 82 | completes `main-005`, begins `main-006`, switch 86 | wired |

## Chapter 3: The Fallen Kingdom and the Fellowship

**Wired, the isthmus to Skye.** No breaks: #3 was a false positive.

| Step | Where | Gate | Sets / does | Mark |
|---|---|---|---|---|
| The bridge, Treis at the isthmus | Map212 ev3, Map217 ev1 | | switches 87, 88 | wired |
| The grotto, the snakerope | Map241 ev5, Map243 ev25, Map249 ev2 | | Snake Rope (item 126), switches 95, 97 | wired |
| Cynder | Map246 ev21, ev31, ev41 | switch 96; switch 121 (config) | switch 123, ELE_3 | wired |
| North to the kingdom | Map240 ev22 | switch 123 | completes `main-006`; Treis's route turns on switch 131, retiring the page and Treis | wired |
| Onto the kingdom | Map258 ev4 (autorun) | | switch 132, unlocks `main-007` | wired |
| The Rouge disk and the courtyard gate | Map260 ev12, Map266 ev12, Map272 ev5 | item 171 | switches 149, 133 | wired |
| Lucian | Map280 ev25, Map284 ev10, ev35 | switch 146 (config) | switch 147, unlocks `main-008` | wired |
| Into the peaks | Map235 ev5 p2, p3 | item 171 (or 174) | switch 160 | wired |
| The climb | Map301 ev1, Map306 ev33, ev34, Map317 ev13 | | progress `main-008` | wired |
| Garuda, then Skye | Map320 ev9, ev7, ev14 | switches 159, 166 (config) | switch 168, ELE_4, moves `main-008` on to the castle, completes `side-007` | wired |

`main-008` is tagged `ch4` in `config.quest.json` while story-canon puts the Peaks in chapter 3. On the summit, the
HP-watcher pages (Map320 ev4, ev6, ev8, ev7 p3) wait on switches nothing sets. They are empty leftovers from before
boss reactions moved into `config.jabs.json`, and harmless. The same switches gate pages on the Bellows (Map246) and the
Throne Room (Map284), which weren't opened.

## Chapter 4: The Breathing Chapter

**Playable, with its three hard breaks fixed on 2026-12-11:** both dungeons and both fights work, both bosses now hand
over their disks, and since 2026-12-19 the three disks open the Fortress gate themselves (the fusion is cut, #8). Seven
breaks (#4 to #10), three hard, all three closed.

| Step | Where | Gate | Sets / does | Mark |
|---|---|---|---|---|
| The opening beat, the main quest | Map116 ev5 | | nobody points: a side quest per disk opens on the duo's hunch, and `main-009` names both | built 2026-12-19 (#4) |
| "Need more keys" | Map116 ev5 | switch 168 | completes `main-008`, stops tracking it, unlocks `main-009`, `side-010` and `side-011`, tracks `main-009`, switch 169 | wired |
| The Room of Sacrifice | Map322 ev7 p2, ev11 | switch 171 and Droopy Gelatin (item 241) | ev7 p2 completes `side-010`'s `a-way-up` (once: switch 171 retires the page); the offering completes `identify-the-sacrifice` before switch 231 and the ascent to Map363 | wired |
| Nimbus, the split, the palace | Map363 to Map379 | | one connected island; the sigils' Jerald is a deliberate stand-in sprite. The only door into the palace grounds from outside (Map370 ev2) completes `explore-nimbus` | wired |
| Gloria | Map380 ev5, ev6 | switch 190 (config) | ev5 completes `find-the-ruler` beside its self switch, after watch and skip meet; the fight; then end-encounter, a TODO, the Verte disk (item 173) and `defeat-pride`, which finishes `side-010` and ticks `main-009`'s clouds step, and its mines step with it if Sloth fell first; `side-010` stops being tracked, and if that was the last disk, `main-009` does too and `main-010` opens, tracked (#11) | stand-in scene (#5), disk fixed |
| Into the Subterranean | Map137 ev18 to Map331 | | one connected island down to Map409; the way in completes `side-011`'s first step (an early visit unlocks it, #6) | wired |
| Signposting it | Map116 ev5 | | `side-011`'s opening hunch; the whispers are not built | quest-signposted, whispers his (#6) |
| Sloth | Map409 ev4, ev5 | switch 192 (config) | ev4 completes `descend-to-the-bottom` beside its self switch, after watch and skip meet; the fight; then end-encounter, a TODO, the Bleu disk (item 172) and `defeat-sloth`, which finishes `side-011`; `main-009`'s mines step ticks then if the clouds step is done, or else the moment it is; `side-011` stops being tracked, and if that was the last disk, `main-009` does too and `main-010` opens, tracked (#11) | stand-in scene (#7), disk fixed |
| The fusion | | | none: the three disks open the gate themselves | cut 2026-12-19 (#8) |
| The Greed reveal (optional) | Map556 | thresholds open | the mirror battle exists; its lines are TODO | stand-in, off the chain |
| The Sabre cameo | | | none exists | broken (#10) |

Not blocking: the teleportal hub's Nimbus and Subterranean doors (Map194) aren't built, and the Subterranean's
second entrance, the Basin mouth (Map405), isn't either. Map390's snakerope crossing is open on the content-complete
list, but the dungeon is connected without it.

## Chapter 5: The Frozen Fortress

**Wired end to end behind the gate,** with five breaks (#11 to #15). Its main quest is built (#11), and the stall QA
found on Lust's "watch story." is fixed (#12). Most of what's missing is his lines.

| Step | Where | Gate | Sets / does | Mark |
|---|---|---|---|---|
| The main quest | Map380 ev6, Map409 ev5 | the last disk | `main-010` "Frozen in Time" opens, tracked, as The Last Two Disks completes; each step below rolls over on arrival, one at a time in list order | built 2026-12-19 (#11) |
| The gate | Map116 ev1 p2, p3 | items 171, 172 and 173, all kept | to Map411; p2's "Go in" completes `open-the-frozen-fortress`, and a later trip in completes nothing new | wired, on the three disks since 2026-12-19 (#8) |
| The trap, who to follow | Map411 ev2 | | completes `explore-the-fortress`, which opens `climb-the-tower`; switch 113 (the split), variables 32-40 (lane targets), CE20 | wired, lines TODO (#14) |
| The dead button | CE25 (parallel on switch 113) | | | wired, beat TODO (#14) |
| Jerald's tower | Map413 to Map425 | | rafters, crumbling floor (CE36), dead elevator (switch 116 from CE29), Bolt Gallery, Needless Hazards, mini-boss, elevator ride, care package | wired, lines TODO (#14) |
| Envy | Map426 ev3, ev4, ev5 | switch 196 (config) | ev3 completes `climb-the-tower` beside its self switch, after watch and skip meet; ev4 hands over the Technokey (item 175), which completes `defeat-envy`; switch 180, variable 45 | stand-in scene (#13) |
| The Fall | Map417 ev1 | | the tumble, the flip to Rupert | wired, monologue TODO (#14) |
| Rupert's basement | Map429 to Map441 | | slide, the lever (CE29: switch 116, power on, and `get-the-power-back-on`, whichever way the power comes on), goop bridge, hazard field, horde, Cultists' Lair, dome, care package | wired, lines TODO (#14), grate and waves (#15) |
| Lust | Map443 ev3, ev4, ev5 | switch 194 (config) | ev4 completes `defeat-lust` as its post-amble ends; switch 181; the VERY convenient elevator | stand-in scene, "watch story." fixed (#12) |
| The reunion | Map411 ev7 (autorun) | switches 180, 181 | switch 182, switch 113 off; completes `regroup-in-the-entry-hall`, which opens `open-the-courtyard` | wired, duration lines TODO (#14) |
| The courtyard doors | Map411 ev12 p2 | switch 116 and item 175 | past the readiness check, completes `open-the-courtyard`, which opens `defeat-grudj`; to Map444 | wired |

## The ending

**Not there yet.** Three breaks (#16 to #18), two hard.

| Step | Where | Gate | Sets / does | Mark |
|---|---|---|---|---|
| Grudj | Map444 ev3, ev4 | switch 198 (config) | the fight (scrambler, switch 200); then end-encounter, a TODO, and `defeat-grudj`, which finishes `main-010` and stops tracking it | stand-in scene (#16) |
| Out of the courtyard | Map444 ev1 p3 | switch 198 | back to Map411 | wired, leads nowhere |
| The meal at Nare | | | no map, no event | broken (#17) |
| The credits | | | none | broken (#18) |

Off the chain, from the content-complete list: Wyatt and Lucian still call themselves Lord of something.
