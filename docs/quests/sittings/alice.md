# Sitting one-pager: Alice (`alice-001` to `alice-002`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [alchemy-acolyte.md](../SW-raevula/alchemy-acolyte.md).
Scaffold: Map563 "TESTING: Unshipped Quests" ev1 `quests: alice`, parked there 2026-12-18 from Map033 "Entrance"
(the Withered Thorn) ev5 while the chain waits past 1.0.0. Prepared 2026-12-11.

## 1. The giver

- **Alice, the hooded acolyte.** Real event: Map033 "Entrance" ev2 "Alice the Acolyte" at (13,9), behind the Withered
  Thorn's counter, sprite `$Actor3-5`, face `Actor3` 5, one page on sw40 "alchemist saved". Her greeting wears the
  name box "Hooded Girl"; once she introduces herself (one time, on self switch A) the box reads "Alice the Acolyte",
  and the page ends in her shop: the eight Gem I rows (armors 224-231). Before the rescue she stands outside the
  locked shop as Map023 "Southwest Section" ev21 "hooded girl" at (12,15), same sprite and face, gone at sw40, so the
  doc's census note ("presumably her standing outside") holds in the data. The academy's Amateur Gunner (Map080 ev3)
  reuses her sprite and face.
- **She shares the shop:** Iris stands in the same room (ev4 "calculating heroine", her clone ev6), and Leo works in
  the backroom (Map034, through ev3).
- **Who she is, per the doc:** she "runs the Withered Thorn's counter, keeps the hood up indoors, and has opinions about
  reagent quality that border on religious." **Buried truth, `LOCKED (2026-07-24, The Erasures)`:** "she is **the v4
  protagonist** — Alice of CAEX, who had a Path, a love interest (Xavier), and a route where she conquered Heaven. The
  hood hides former main-character status. She survived the gent's fourth erasure and lives quietly in the timeline
  that stuck, selling reagents in someone else's story. Whether she ever says any of this out loud — or whether the
  hood simply stays a boundary the game never violates — is the Maker's call on delivery, not on truth." Reward family:
  **alchemy goods**, "shop tiers, rare catalysts (the alchemy-side mirror of Gilbert's economy chain, scoped smaller)."
- **When her quests open:** scaffold p2 says `GATE: sw40 (alchemist saved) is Leo's rescue, main-004; the Withered
  Thorn chain opens once its alchemist is home.` Until then the shop door is locked ("The door is locked, so I imagine
  he isn't inside."), so the gate is the shop opening, and it matched his rule when the gates were sorted on 12-04.
  `alice-002` opens the moment `alice-001` is complete.

## 2. Her shipped lines (the voice sample)

Two events, both short, both in full. `\N[1]` is Jerald and `\N[2]` is Rupert.

```
--- Map023 "Southwest Section" ev21 "hooded girl" p1 (no conditions; empty from sw40)
Hooded Girl:
    \pop[self]I wonder where the alchemist went?\.
    The door is locked, so I imagine he isn't inside.

--- Map033 "Entrance" ev2 "Alice the Acolyte" p1 (sw40 "alchemist saved")
Hooded Girl:
    \pop[self]Hello and welcome to the \C[25]Withered Thorn\C[0]!
(the first time only, self switch A)
  Alice the Acolyte:
      \pop[self]My name is \C[5]Alice\C[0]!\.
      I'm an acolyte that studies alchemy under \C[5]Leo\C[0].
  \N[1]:
      \pop[a1]Alice the Acolyte who studies Alchemy\..\..\..
  \N[1]:  (sic: Rupert's face and bubble, a2)
      \pop[a2]Don't think too hard about the letter choice, \N[1].\.

      Or the repurposing of that insanely popular name
      who also was a mage...
  Alice the Acolyte:
      \pop[self]Oh!\. I guess that is kind of a \C[2]crazy coincidence\C[0], huh?\.
      Well, anyway\..\..\..
Alice the Acolyte:
    \pop[self]Thank you for rescuing \C[1]Leo\C[0]!\.
    He sometimes deludes himself into believing he is some
    kind of \C[1]protagonist\C[0] or something...
Alice the Acolyte:
    \pop[self]He's in the back if you want to talk to him, but I also
    would be happy to show you what we have available!
(shop: Life, Magi, Power, Endurance, Sorcery, Resist, Finesse and Luck Gem I)
```

Searched every map, common event and troop for: her sprite (`$Actor3-5`), her face (`Actor3` 5), and the words
"Alice", "hooded" and "acolyte". Nobody else talks about her. Her clone (ev5) holds no lines yet.

Her voice, for the sitting: a bright, chatty shopkeeper, a little flustered by the name joke ("crazy coincidence,
huh?"), who teases her boss for thinking he's "some kind of protagonist". From a retired protagonist, that line is
the buried truth winking. The doc's religious opinions on reagent quality aren't in any shipped line yet.

## 3. The quests

Icon 219 (a mortar and pestle) on both. Every objective is talk-only (`Indiscriminate`) and hidden by default.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing by config. The
  three reagents are OFF-SITE / CONTENT NEEDED ("Item or prop; make it a Fetch once the row exists"), and the
  Acolyte's Favor is not in the database. `alice-002` opens as soon as `alice-001` ends, so its lv 60, chapter 3
  doesn't hold.
- **Built in the clone so far:** the quest plumbing only.

### `alice-001` "The Catalog" (lv 25, tag ch2)

- Hint before it opens: "The hooded shopkeeper has religious opinions about reagent quality."
- Overview: "Alice wants the shop's reagent catalog rebuilt to her standards. The fetch list deliberately tours the
  continent's optional corners: a reagent from the cliffs, one from the forest depths, one from wherever you dare."
- Objective 0, "Her opinions on reagent quality border on the religious." Hint: "Get Alice's reagent standards. All of
  them." Done log: "The list is precise, demanding, and slightly judgmental."
- Objective 1, "The cliffs hold the first entry on the list." Hint: "Gather a reagent from the cliffs." Done log:
  "Cliff reagent: acquired, and up to standard."
- Objective 2, "The forest keeps its best reagents deep." Hint: "Gather a reagent from the forest depths." Done log:
  "Forest reagent: acquired. She almost smiled. Almost."
- Objective 3, "The final entry is open-ended, on purpose." Hint: "Gather a reagent from wherever you dare." Active
  log: "The final entry is open-ended. She wants to see what you're made of." Done log: "Daring reagent: acquired.
  Judgment: withheld, approvingly."
- Objective 4, "The Withered Thorn is about to have STANDARDS." Hint: "Deliver the rebuilt catalog's stock to Alice."
  Done log: "Stock tier up. Rare catalysts rotate in. The hood nods, satisfied."
- Scaffold p2 (unlock on sw40; objective 0 completes on this talk). TODO dialogue: the overview.
- Scaffold p3 (objective 1). TODO dialogue: "The cliffs hold the first entry on the list." **OFF-SITE / CONTENT
  NEEDED:** "a reagent from the cliffs. Item or prop; make it a Fetch once the row exists."
- Scaffold p4 (objective 2). TODO dialogue: "The forest keeps its best reagents deep." **OFF-SITE / CONTENT NEEDED:**
  "a reagent from the forest depths."
- Scaffold p5 (objective 3). TODO dialogue: "The final entry is open-ended, on purpose." **OFF-SITE / CONTENT
  NEEDED:** "a reagent from wherever the player dares. Zone doctrine: chains advertise the continent."
- Scaffold p6 (objective 4). TODO dialogue: "The Withered Thorn is about to have STANDARDS." After-effects: "Withered
  Thorn stock tier up and rare catalysts rotate in (**CONTENT NEEDED**: the rotation; page on ev2)."

### `alice-002` "The Hood" (lv 60, tag ch3)

- Hint before it opens: blank.
- Overview: "The trust beat. The duo finally just asks about the hood. What she says- and doesn't- is hers."
- Objective 0, "The question has been hanging in the shop for two chapters." Hint: "Ask Alice about the hood." Done
  log: "She says no. That's the whole answer."
- Objective 1, "Rupert, of all people, respects it completely." Hint: "Respect the answer." Done log: "The friendship
  IS the reveal. The Acolyte's Favor- and her first laugh. The hood stays."
- The doc: "the duo finally just asks; she says "no"; Rupert, of all people, respects it completely; the friendship is
  the reveal. Reward: a unique catalyst ("Acolyte's Favor") and her first unhooded... no. Her first *laugh*. Hood
  stays."
- Scaffold p1's note: "Buried truth is LOCKED (she is the v4 protagonist). Delivery is the Maker's call; the data
  plays option (c): she says no, the friendship is the reveal, the hood stays."
- Scaffold p7 (unlock, once `alice-001` is complete). TODO dialogue: the overview.
- Scaffold p8 (objective 1). TODO dialogue: "Rupert, of all people, respects it completely." **REWARD NEEDED:** "the
  Acolyte's Favor unique catalyst, not in the DB. Her first laugh; the hood stays." After-effect: "(option a only):
  post-Nimbus, her dialogue about the master resolves alongside Leo's."
- Scaffold p9 (chain complete): "The hood stays. She laughed once."

**Markers on this line:** OFF-SITE / CONTENT NEEDED x3 (p3, p4, p5), CONTENT NEEDED x1 (p6, the rotation), REWARD
NEEDED x1 (p8). The TBD ledger lists the same: "the three reagents (cliffs / forest depths / "wherever you dare") —
items or props; the rare-catalyst stock rotation", and for `002` the delivery ("your call on DELIVERY, not truth") and
the Acolyte's Favor. `content-complete.md` carries one open box, "`alice-002`: the Acolyte's Favor"; no box names the
reagents or the rotation.

## 4. Settled

- **2026-07-24, `LOCKED`, The Erasures (story-canon):** the gent has "un-happened every previous attempt to establish
  Raevula", and v4 ("CAEX, MV, 2018") was "the most real it ever got — Gilbert, Silus, Treis, Leo, Xavier, Alex, Alice
  all truly lived." **"Raevula is where the erased attempts landed" `LOCKED`:** "Alex & Alice (v4 → **Alice, the
  hooded acolyte** — a retired protagonist; Alex's placement `OPEN`)." "**Gilbert remembers every erasure**." Among the
  corollaries, `LOCKED` the same day: "Raevula is ~7 years old — founded/established after the 2018 (v4)
  un-happening".
- **2026-08-14:** both quests authored into `config.quest.json` (keys, titles, objectives, log lines). Quest data has
  no reward field, so rewards are granted by events.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!", with the same evening's exception: "except for I think the people that don't even show up until a later
  chapter". Leo and Alice only open for business after sw40.
- **2026-11-23:** his bubble rule for every line: "almost no chat dialogue should be bubble-free (if there is a person
  contextually saying the text, it should bubble)". Both of her events already bubble.
- **2026-11-24 (18:59), the folk reward items:** "I'm not sure we can talk about those rewards till we flesh out the
  questline stories and such." The Acolyte's Favor is one of the seven with no database row, so this sitting is it.
- **2026-12-04:** "ALL quests are available basically as soon as the character exists to give a quest." Her gate stays,
  since her chain is the shop and the shop opens with Leo's rescue.

## 5. Open calls (each with a default he can veto)

1. **The hood's delivery (his call on delivery, not truth).** The data plays option (c): she says no, Rupert respects
   it, and the friendship is the reveal. Canon also leaves an unspent whisper: "can the town's OTHER ex-protagonists
   (Nyancy, Alice) touch a sigil? Does anyone know?" Default: option (c) as written, the hood stays, and the whisper
   stays unspent.
2. **The stale "two chapters", and `002`'s level.** p7 opens `alice-002` the moment `alice-001` is complete, so a
   lv 25 player can ask about the hood, against its lv 60, chapter 3, and objective 0 still says "hanging in the shop
   for two chapters". Default: no wait, since no story event gates trust; `002` takes `001`'s level, and objective 0
   loses the count.
3. **The three reagents (OFF-SITE / CONTENT NEEDED, p3 to p5).** Item or prop, and which. Default: items that already
   drop in each place, so no new rows: one from the cliffs, one from the deepest forest map, and for "wherever you
   dare" any one of a short list of rare optional-zone drops, each a real Fetch.
4. **The stock tier-up and the rotation (CONTENT NEEDED, p6).** Her shop sells the eight Gem Is (armors 224-231). The
   Gem IIs (232-239) and IIIs (240-247) exist, and nothing in the database is a catalyst. Default: ev2 gets a page after
   `alice-001` that adds the Gem IIs, and "rare catalysts rotate in" waits on what the Favor becomes, or drops.
5. **The Acolyte's Favor (REWARD NEEDED, p8).** "A unique catalyst", not in the database. The one Favor already built,
   Mittens' Feline Favor (item 181), is a key item carrying a small passive. Default: build it the same way, effect and
   numbers his.
6. **The "option (a)" leftover.** The doc and p8 keep "Post-Nimbus (if option (a)): her dialogue about the master
   resolves alongside Leo's", but with the truth locked, no option (a) is left. Default: keep the beat and drop the
   condition, so she gets one post-Nimbus line once Leo's line resolves (his master became Pride, fought on Nimbus).
7. **A name-box slip in her intro (reported only).** "Don't think too hard about the letter choice" wears Jerald's
   name box (`\N[1]`) on Rupert's face and bubble (`a2`). Default: the box becomes `\N[2]`, if he wants it in this
   sitting.
8. **Where the pages live.** The clone (ev5) stands at (13,10), one tile below her at (13,9). Default: as with Mittens,
   keep the clone while writing and fold the pages into ev2 afterward.

## 6. Questions to open the sitting

- **Personality:** the shipped Alice is bright and chatty and teases Leo about thinking he's a protagonist; the doc
  adds near-religious standards for reagents. Both? How does a retired protagonist act when she's sure nobody knows?
- **Type:** the doc keeps hers small: a shop line paid in stock, with one heart beat and the reveal held back on
  purpose. Is that the type, or is the hood the whole point?
- **The duo:** they opened by poking at her name ("Alice the Acolyte who studies Alchemy..."). The design has Rupert,
  "of all people", respect her no. Does Jerald push, and what makes Rupert the one who lets it go?
- **The hood:** does the player ever catch a glimpse of who she was (Xavier, Heaven, the Path), or is the laugh all
  there is?
