# Sitting one-pager: Cerak (`cerak-001` to `cerak-003`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [archaeologist.md](../NE-raevula/archaeologist.md).
Scaffold: Map563 "TESTING: Unshipped Quests" ev4 `quests: cerak`, parked there 2026-12-18 from Map020
"Northeast Section" ev53 while the chain waits past 1.0.0. Prepared 2026-12-11.

## 1. The giver

- **Cerak, the curious man, who introduces himself as Cerak the Archaeologist.** Real event: Map020 "Northeast
  Section" ev38 "curious man", sprite `$Actor2-7`, one page with no conditions, standing still at (4,20) outside the
  Save Shrine. His name box reads "Curious Man". His face is `Actor2` 6, while his sprite is number 7; the debug SDP
  managers on the test maps (Map1 ev15, Map357 ev1) wear the same sprite with face `Actor2` 7.
- **Who he is, per the doc (drafted in planning, so unconfirmed until he says):** he meets the duo when they "are
  able to casually use the Save Shrine, while he was not and the reason is unclear. He must know more. He
  introduces himself as Cerak the Archaeologist, and you two are just the most fascinating travelers." Zone
  doctrine: "the Ravine is his".
- **Story canon, resolved 2026-07-24 (`story-canon.md`, the Graveyard Unit):** at the four great stones, "Cerak gets
  his life's proof and can never publish it. If Gilbert is present, he takes off his hat." And the Braid: his chain
  and Gilbert's "terminate in the same acre from opposite directions: the archaeologist studying what the merchant
  mourns", with Gilbert's stall about 10 tiles from the Save Shrine he stands outside.
- **When his quests open:** scaffold p2 says the chain is "available from arrival in Raevula", and the doc agrees:
  enter the Save Shrine, save, and he intercepts the duo on the way out. That is his rule (2026-12-04): "ALL quests
  are available basically as soon as the character exists to give a quest." `cerak-002` and `cerak-003` say
  `GATE: none` and follow each other directly, so the world is what stops an early player: the Ravine and the Graves
  are chapter 4 zones.

## 2. His shipped lines (the voice sample)

Three lines on ev38 p1, played in order, shipped since at least 2021-02-14:

```
--- Map020 "Northeast Section" ev38 "curious man" p1
Curious Man:
    \pop[self]There is something about this building that radiates
    a really foreign energy.
Curious Man:
    \pop[self]I wonder what this building is used for?
Curious Man:
    \pop[self]I saw a \C[1]crest or sigil\C[0] of some kind within it,\.
    but I couldn't get it to react to anything\..\..\..
```

That is everything. No scene anywhere has the duo talking with him or about him, and his clone holds no lines yet.
Searched every map, common event and troop for: any event wearing his sprite, his face (`Actor2` 6, and 7 to match the
sprite), his name box, bubbles popped from his event, and the words "Cerak", "curious man" and "archaeologist".

## 3. The quests

All three are talk-only (`Indiscriminate`) objectives, every one hidden by default. Icon 217 (shovel) on each.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** `cerak-001` (lv 8)
  sends the duo to three sigils around Raevula that don't exist yet. `cerak-002` (lv 78) is in the Crystalline
  Ravine, whose bestiary band is 75 to 90 (chapter 4), so it fits. `cerak-003` (lv 85) is in the Desolate Graves,
  whose band is 90 to 105 (chapter 4), so the quest sits five levels under the zone's floor. The Graves are open to
  anyone who walks north from the Crossroads (Map014 ev36). The shrine's door into the catacombs (Map458 ev5
  "Transfer (The Catacombs)") still has its two Magic Torches (ev6, ev7) in the data.
- **Built in the clone so far:** only the quest plumbing (unlock, tracking, progress, map refresh). No lines, no
  sigils, no dig camp, nothing wired to the stones or the shrine door.

### `cerak-001` "Are You Aliens?" (lv 8, tag ch1)

- Hint before it opens: "A curious man loiters outside the Save Shrine, staring at YOU."
- Overview: "You used the Save Shrine like it was Tuesday. Cerak the Archaeologist spent HOURS trying to coax anything
  out of that sigil, and along come two strangers who just... touch it and go. He needs proof it wasn't a fluke:
  three more sigils surround Raevula. Parse them."
- Objective 0, "The man watched you save your game and now has QUESTIONS." Hint: "Get intercepted by Cerak outside
  the Save Shrine." Done log: "'Prove it. Three sigils surround the town. Parse them.' Deal."
- Objective 1, "One of three mysterious sigils surrounding Raevula." Hint: "Parse the first sigil surrounding
  Raevula." Done log: "The first sigil hums for you. Cerak is losing his mind."
- Objective 2, "The second of the three sigils." Hint: "Parse the second sigil surrounding Raevula." Done log: "Second
  sigil parsed like a light novel."
- Objective 3, "The last of the three sigils." Hint: "Parse the third sigil surrounding Raevula." Done log: "Three for
  three. Definitely not a fluke."
- Objective 4, "The archaeologist's worldview is about to need renovations." Hint: "Report your findings to Cerak."
  Done log: "'Are you aliens?' He's almost right. He'll never know how almost."
- The doc: the sigils "unlock nodes for the player". "Reward: generalist SDPs — one per parsed sigil."
- Scaffold p2 (unlock; objective 0 completes on this talk). GATE note: "The intended trigger is being intercepted on
  leaving the Save Shrine (Map027) after the first save, so this opener really belongs on that exit." TODO dialogue:
  the overview above.
- Scaffold p3 (objective 1). TODO dialogue: "One of three mysterious sigils surrounding Raevula." **OFF-SITE /
  CONTENT NEEDED:** "the first sigil's placement around Raevula (a map and a prop that runs progress-quest)."
  **REWARD NEEDED:** "one generalist SDP per parsed sigil; the Unlock SDP keys are TBD."
- Scaffold p4 (objective 2). TODO dialogue: "The second of the three sigils." **OFF-SITE / CONTENT NEEDED:** "the
  second sigil. Same reward shape."
- Scaffold p5 (objective 3). TODO dialogue: "The last of the three sigils." **OFF-SITE / CONTENT NEEDED:** "the third
  sigil. Same reward shape."
- Scaffold p6 (objective 4). TODO dialogue: "The archaeologist's worldview is about to need renovations."

### `cerak-002` "The Dig" (lv 78, tag ch4)

- Hint before it opens: "Cerak has relocated to a dig camp in the Crystalline Ravine."
- Overview: "Sigil-parsing proved you CAN read the things; now Cerak needs older stones. His research points to the
  Crystalline Ravine- the oldest surviving structure anyone knows of, older than it has any right to be. Escort the
  dig, and read what's buried down there."
- Objective 0, "The old man packed up his whole life and moved it into a ravine." Hint: "Meet Cerak at his dig camp
  in the Crystalline Ravine." Done log: "The camp is small, organized, and vibrating with academic excitement."
- Objective 1, "Archaeology is mostly hauling. Nobody tells you that part." Hint: "Assist the dig deep in the
  ravine." Done log: "The dig hits something that shouldn't be there."
- Objective 2, "Sigil-script, deep beneath everything, matching the Save Shrine's." Hint: "Parse the sigil-script
  uncovered in the depths." Done log: "The town's mystery has ancestors, and they're everywhere underneath
  everything."
- Scaffold p7 (unlock, opens once `cerak-001` is complete). "GATE: none. Offered as soon as cerak-001 is done. The
  Crystalline Ravine is his; he relocates to a dig camp there." TODO dialogue: the overview. **OFF-SITE / CONTENT
  NEEDED:** "the Crystalline Ravine dig camp map. This opener belongs there, not outside the Save Shrine."
- Scaffold p8 (objective 1). TODO dialogue: "Archaeology is mostly hauling. Nobody tells you that part."
  **OFF-SITE:** "escort and assist the dig, deep in the ravine."
- Scaffold p9 (objective 2). TODO dialogue: "Sigil-script, deep beneath everything, matching the Save Shrine's."
  After-effects note: "Cerak splits his time between the Save Shrine and the camp (TIME flavor); a Ravine map secret or
  two gets marked by his survey (**CONTENT NEEDED**)."
- The doc's after-effects add the Red Wand pickup (see Settled, 2026-10-25). `ravine.md` offers two homes for the
  camp: `Map330` "has the room for it, or the chamber's vestibule" (Map449's).

### `cerak-003` "The Four Great Stones" (lv 85, tag ch4)

- Hint before it opens: "The ravine script points north- to the Desolate Graves."
- Overview: "Four great monuments stand in the Desolate Graves that no living person built, beside a wreckage that
  isn't there. Cerak has cross-referenced every record the continent has- all seven years of them- and the stones
  predate everything. He's hiring the only two people who can read anything to go touch all four."
- Objective 0, "'Go touch all four. That's the whole job.'" Hint: "Take Cerak's commission at the dig camp." Done log:
  "Commissioned. Northward, to the graves."
- Objective 1, "Four monuments no one built, in a graveyard no one visits." Hint: "Find and touch all four great
  gravestones in the Desolate Graves." Done log: "The fourth stone wakes something."
- Objective 2, "Four brief apparitions. Seconds each. No names." Hint: "Witness what the stones remember." Done log:
  "No journal entry for this one. Some things don't get written down."
- Objective 3, "The stones were keys. The shrine is the lock." Hint: "Approach the massive shrine as it wakes." Done
  log: "The original sigil site- ancestor of the one Raevula was built around. And a cache within."
- Objective 4, "He witnessed the answer to his life's question. Nobody will ever believe him." Hint: "Tell Cerak what
  you saw." Done log: "'The evidence doesn't care about belief. That's what makes it evidence.'"
- Scaffold p10 (unlock, opens once `cerak-002` is complete). "GATE: none. Offered as soon as cerak-002 is done. The
  torch walls on the way to the Desolate Graves do the gating." TODO dialogue: the overview. **OFF-SITE:** "the
  commission is taken at the dig camp."
- Scaffold p11 (objective 1). TODO dialogue: "Four monuments no one built, in a graveyard no one visits." **CONTENT
  NEEDED:** "the Graveyard Unit build, four great gravestones in the Desolate Graves beside a wreckage that is not
  there."
- Scaffold p12 (objective 2). TODO dialogue: "Four brief apparitions. Seconds each. No names." Note: "The Echoes:
  touching the fourth stone wakes them once, four brief wordless apparitions, no names, no journal entry. Cerak
  witnesses the answer to his life's question and knows nobody will believe him."
- Scaffold p13 (objective 3). TODO dialogue: "The stones were keys. The shrine is the lock." Note: "The Mother-Sigil:
  the stones are keys and the graves' shrine wakes as the original sigil site." **REWARD NEEDED / MAKER'S CALL:** "a
  unique Panel cache within (WHICH panel is the Maker's call)."
- Scaffold p14 (objective 4). TODO dialogue: "He witnessed the answer to his life's question. Nobody will ever believe
  him." After-effects note: "adjacency dialogue with Gilbert if his chain has reached the graves (no hard gate either
  way). Final dialogue state: he writes it all up anyway. "The evidence doesn't care about belief.""
- Scaffold p15 (chain complete): "He writes it all up anyway, knowing nobody will believe it."
- Canon's four Echoes (`story-canon.md`): "a cat girl mid-punch; an adventurer descending from clouds; a duo before a
  glowing crystal; a warm-windowed town silhouette."

**Markers on this line (counted by script):** CONTENT NEEDED x6 (p3, p4, p5, p7, p9, p11), OFF-SITE x6 (p3, p4, p5,
p7, p8, p10), REWARD NEEDED x2 (p3, p13), MAKER'S CALL x1 (p13). The TBD ledger lists the sigils' placements and
which generalist SDP each pays, the dig camp map with its survey-marked secrets and the Red Wand pickup, and "the
whole Graveyard Unit build", which panel the cache holds and the Gilbert adjacency. `content-complete.md` carries four
open boxes: the three sigils; the dig camp and the sigil-script (Map330, Map449); the Red Wand between its two
ever-lit torches (Map449); and the Graveyard Unit, with the 12-10 calls noted beside it.

## 4. Settled

- **2021-02-14 or earlier:** the curious man ships on Map020 ev38 with his three lines about the shrine's sigil.
- **2026-07-24:** the Desolate Graves' purpose is resolved as the Graveyard Unit: the Four Great Stones, the Echoes,
  the Mother-Sigil and the Cerak and Gilbert braid (`story-canon.md`). The Mother-Sigil has been in the archaeologist
  doc since at least 2026-07-25.
- **2026-08-14:** all three quests authored into `config.quest.json` (titles, objectives, log lines). Quest data has
  no reward field.
- **2026-09-08:** the scaffold clone lands on Map020 as ev53.
- **2026-10-25, `LOCKED`:** the Red Wand (`Items[123]`), the torch tool, is found on his dig, "deep in the oldest
  structure (`Map449` "The Oldest Structure"), resting between two torches that never went out, under the sigil
  wall", and it "won't be required for anything… non-optional". Magic and old from Cerak, tech and new from Treis's
  Voltage Baton. Same day: the Graves are open from the Crossroads ("How is a torch gonna block what is effectively a
  forest with graves everywhere lmao"), so the torch opens only the smith's crypt inside them.
- **2026-11-20, his rule for every folk line, with Cerak as his own example:** "the archeologist wants you to go to
  the graves and while yeah you can pick up the quest at 20, the graves are level 100+ so good fucking luck
  lmaooooo." Taking a quest never waits on a chapter, level or switch; where the quest sends you is the obstacle. The
  same day's sweep turned p7's chapter-only note into `GATE: none`.
- **2026-11-23:** quest icon 217 (shovel) on all three. Also his bubble rule for every line: "almost no chat dialogue
  should be bubble-free (if there is a person contextually saying the text, it should bubble)".
- **2026-12-04:** his chain opens from arrival, one of the seven lines already open on day one when he restated the
  rule.
- **2026-12-08:** "the west stone IS the 'old road', the caravan rests there." The West Stone map (Map461) is the
  end of Gilbert's caravan road and holds his caravan's graves, and its great stone is still one of Cerak's four, so
  it does double duty: the Braid's acre. The same day, light-accessory recipes were ruled to be "given like the
  existing accessory recipes are", with Gilbert selling the lanterns, so an idea floated earlier that day, "Cerak
  teaches progressively better torches (early light)", fell away.
- **2026-12-10, his idea:** "What if the four great stones unlocked the catacombs themselves rather than just the
  torches?" Decided the same morning: the stones replace the shrine's torches. He is deleting Map458 ev6 and ev7
  himself, and `cerak-003`'s objectives will drive the shrine door (ev5) instead. The Mother-Sigil's cache is "an SSR
  panel down in the catacombs" ("yep, SSR panel lives down in the catacombs lol"), likely in the Lower Catacombs' far
  chamber, which is still marked PROPOSED. Later that morning he called the whole Graves set polished.

## 5. Open calls (each with a default he can veto)

1. **Where the interception lives.** The scaffold says the opener "really belongs on that exit" (the Save Shrine,
   Map027), but it sits on the clone in the Northeast Section, and his real event stands outside. Default: a one-time
   beat on leaving the shrine after the first save, with him walking up to the duo, and his standing event carrying
   the rest of the chain.
2. **The three sigils (OFF-SITE / CONTENT NEEDED x3).** Where around Raevula they sit, and what parsing one looks
   like. Default: three props on maps bordering Raevula, each a touch-and-flash beat like the save sigil, with no
   fight attached, each running its own progress.
3. **The sigil reward (REWARD NEEDED).** One generalist SDP per sigil, "the Unlock SDP keys are TBD". Default: he
   picks three existing panels, and each sigil grants its own on the parse.
4. **The dig (CONTENT NEEDED, OFF-SITE).** Where the camp stands, what "assist the dig" is ("Archaeology is mostly
   hauling"), and which Ravine secrets his survey marks. Default: the camp in Map449's vestibule, so the hauling leads
   straight to the sigil wall and the Red Wand between its torches.
5. **Is Cerak at the fourth stone?** The p12 note and the doc say he witnesses the Echoes, and canon says he "gets his
   life's proof". But objective 0 takes the commission at the dig camp, and objective 4 is "Tell Cerak what you saw",
   which reads as if he wasn't there. Default: he follows the duo to the Graves and stands at the fourth stone, and
   objective 4 is the talk right after.
6. **The Echoes on screen.** Four wordless apparitions, seconds each, no names. Default: four short pictures or
   sprite vignettes, played once, with no text box. "Only the Maker knows what the four were."
7. **`cerak-003`'s level.** Config says lv 85; the Graves' band is 90 to 105, and he put them at "level 100+".
   Default: raise it to 90, the band's floor.
8. **Two notes still describe the old gate.** Scaffold p10 says "The torch walls on the way to the Desolate Graves do
   the gating" (wording from the 11-20 sweep), and the doc's `cerak-003` header still opens "Gate: chapter 4".
   Neither matches the 10-25 and 12-10 calls. Default: reword both to match when the pages are written.
9. **Which SSR panel (MAKER'S CALL), and where.** Default: the Lower Catacombs' far chamber stands, and the panel is
   his pick.
10. **The Gilbert adjacency.** One exchange between the two old men if both chains reach the Graves, with no gate
    either way, and Gilbert's hat. The West Stone is both one of the four stones and his caravan's graves (12-08), so
    the place already exists. Default: settle its shape here, and write its lines in Gilbert's sitting, once both
    voices exist.
11. **His schedule after the Dig.** "Cerak splits his time between the Save Shrine and the camp (TIME flavor)."
    Default: day phases, mornings and afternoons at the camp, evenings outside the shrine.
12. **His face.** `Actor2` 6 on a number 7 sprite. Default: match the sprite with `Actor2` 7, unless 6 was a pick.

## 6. Questions to open the sitting

- **Personality:** his shipped lines are three polite musings at a building he can't get into, trailing off on "I
  couldn't get it to react to anything...". The doc makes him an obsessive who finds the duo "the most fascinating
  travelers", and canon makes him the man who gets his life's proof and can never publish it. Is he a bubbly
  enthusiast, a prickly scholar, or a lonely old man who has been right for decades?
- **Type:** three quests from a chapter 1 errand to the chapter 4 truth about the erased timelines. Is the line the
  game's lore spine, or an eccentric's hobby that happens to hit the truth?
- **The duo:** "Are you aliens?" They almost are. Who plays along, who tries to explain, and how much do the duo
  themselves know about why the sigils answer them?
- **The ending:** he "writes it all up anyway" but "can never publish it". Does anyone ever read it?
