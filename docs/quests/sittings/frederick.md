# Sitting one-pager: Frederick (`frederick-001` to `frederick-003`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [page.md](../NW-raevula/page.md).
Scaffold: Map563 "TESTING: Unshipped Quests" ev6 `quests: frederick`, parked there 2026-12-18 from Map037
"Entrance Hall" ev11 while the chain waits past 1.0.0. Prepared 2026-12-11.

## 1. The giver

- **Frederick, the mayor's Page.** Real events: Map037 "Entrance Hall" ev5 "page frederick" at (22,4), beside the
  mayor's own event (ev4 at (20,4)), and Map043 "West Wing" ev2 "page frederick" at (15,15). Both wear `$People4-0`
  and neither has a line: ev5 is one page with no conditions, and ev2's second page (sw12 "to the west wing") is
  empty, so he leaves the West Wing once the duo is shut in it. His face is `People4` 0, used by him alone, and his
  name box reads "Frederick" in both of his scenes. Until this morning his event labels and the mayor's line called
  him Peter (see Settled, 12-11).
- **Who he is, per the doc (drafted in planning, so unconfirmed until he says):** "He served Wyatt — and per the
  rich-and-poor doc, he "had concerns" about what the mayor was planning for the previous adventurers." **Buried
  truth:** "he ushered every one of those adventurers through the front door himself. He knew something was wrong. He
  said nothing, because pages don't question mayors. He has been maintaining a dead monster's estate ever since,
  because the alternative is admitting there's nothing left to serve." The thread his chain carries is "RAEVULA HAS NO
  MAYOR": "Frederick's chain is where the town finally processes what the protagonists did — the "everyone is the
  protagonist of their own story" thesis applied to civic consequences." Reward family: **the estate**, "Wyatt lore,
  mansion access, and (capstone) player housing."
- **His line touches four others:** `frederick-002` is where Vanderslop "presses his lineage claim" and his fork
  (`richpoor-009`) lands; Iris's doc still gates `iris-002` on "the succession thread (Frederick 002 / Vanderslop
  collapse)" (the Iris page's open call 1 proposes dropping that); Cecil's `cecil-002` holds a "post-succession formal
  recognition beat (interlocks with Frederick's outcome)"; and `001`'s Wyatt's records are where story-canon's open
  origins thread gets its evidence.
- **When his quests open:** scaffold p2 says `GATE: sw24 (mayor wolf defeated) stands in for main-003 completed. The
  chain is the town processing its dead mayor, so it opens once he is dead; the mansion door (Map022 ev19) is always
  open.` That is one of the gates his 12-04 rule keeps. After it the chain runs on quest state alone: `002` opens the
  moment `001` is complete, and `003` the moment `002` is (see open call 2). Until sw11 "made the pudding", the hall's
  door guard (ev6 p1 at (20,23)) blocks the way in ("I'm afraid I can't let you pass."); after the story's sw12, he is
  gone and nothing stands between the door and Frederick.

## 2. His shipped lines (the voice sample)

Two chapter 1 scenes hold every line he has, and one line elsewhere is about him. `\N[1]` is Jerald and `\N[2]` is
Rupert.

```
--- Map037 "Entrance Hall" ev6 "entry event" p2 (sw11 "made the pudding", player touch), from the mayor's greeting on
Rotund Mayor:
    \pop[e4]Oh why hello kiddos.
Rotund Mayor:
    \pop[e4]I'm afraid this place is off limits to non-Raevula folks.
\N[1]:
    \pop[a1]Oh wow!\. He is just as round as I could've hoped!
\N[2]:
    \pop[e7]Not allowed here?
\N[2]:
    \pop[e7]We're just passing through on a quest to find the
    legendary recipes to cook the ultimate foods.
\N[2]:
    \pop[e7]You look rich,\. does that mean you've got some exotic
    recipes that you can share with us?
Rotund Mayor:
    \pop[e4]What an unusual request from a pair of foreign travelers.
Rotund Mayor:
    \pop[e4]Frederick,\. I have changed my mind.
Rotund Mayor:
    \pop[e4]I'd like you to show our guests to the \C[1]West Wing\C[0].\.
Frederick:
    \pop[e5]Pardon me my lord?
Rotund Mayor:
    \pop[e4]I said,\. I would like it if you showed these esteemed
    guests to our \C[1]West Wing\C[0].
Frederick:
    \pop[e5]As you wish my lord.
Frederick:
    \pop[e5]To the \C[1]West Wing\C[0] we go.\.
    Please follow me and touch nothing.
```

Before the greeting, the duo arrive, pick "are we truly ready?", and admire the house; none of it involves him.

```
--- Map043 "West Wing" ev4 "story: progression" p1 (autorun, on arrival)
Frederick:
    \pop[e2]I don't know why my lord insisted on inviting you two
    in,\. but this is where I've been instructed to tell you
    to stay put at.
\N[1]:
    \pop[a1]Well,\. just the fact that you guys have a totally "spare"
    wing that you let random travelers stay in at a moment's
    notice means you guys can't be TOTALLY bad people.
Frederick:
    \pop[e2]To be quite honest, I'm not entirely sure what happened
    to the last group of foreign travelers that my lord
    permitted to stay in these chambers.
Frederick:
    \pop[e2]I guided them up here and \C[1]they were gone the next day\C[0],
    despite none of the guards here having seen them exit.
Frederick:
    \pop[e2]Even my lord had no clue.\.
    Or so he claimed\..\..\..
\N[2]:
    \pop[e1]Maybe your "lord"\. is as rotund as he is because he is
    \C[2]eating random adventurers that pass through because he
    knows no one around here would notice if strangers went missing\C[0].
Frederick:
    \pop[e2]Don't even jest
    about such a preposterous notion.
Frederick:
    \pop[e2]\..\..\..
\N[1]:
    \pop[a1]He was pretty fat.
Frederick:
    \pop[e2]And with that,\.
    I shall take my leave.
Frederick:
    \pop[e2]Good day and good luck to you both.\.
    If your ridiculous and unfathomable ideas
    were even remotely true,\.
    \_you'll need it\_.
```

After he leaves, the duo spend six lines deciding to split up and search, and Jerald spots the stove.

What others say about him:

```
--- Map075 "Basement" ev5 "story plot" p1 ("Watch it." branch), Rupert to the mayor
\N[2]:
    \pop[a2]Even \C[1]your own Page\C[0] had concerns about you and what
    you were planning for the former adventurers (rest in peace).
```

Searched every map, common event and troop for: his sprite (`$People4-0`), his face (`People4` 0), and the names
"Frederick" and "Peter". His clone (ev11) holds no lines yet.

His voice, for the sitting: formal and clipped with the mayor ("Pardon me my lord?"), prim with the duo ("Please follow
me and touch nothing."), and candid about the vanished travelers. "I guided them up here" already half-says the doc's
buried truth. He shuts down Rupert's guess, sits in the silence after it, and leaves them a dry warning.

## 3. The quests

Icon 195 (a key) on all three. Every objective is talk-only (`Indiscriminate`) and hidden by default.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing by config. The
  sweep is OFF-SITE, Wyatt's records are CONTENT NEEDED, and the housing is REWARD NEEDED.
- **Built in the clone so far:** the quest plumbing only. No item is granted anywhere in the chain.

### `frederick-001` "The Estate" (lv 12, tag ch1)

- Hint before it opens: "The dead mayor's mansion still has a keeper, and he needs help."
- Overview: "Frederick asks for help inventorying the mansion- the town wants answers about its mayor, and nobody else
  will set foot in the place. Sweep the wings, catalog what's found. Among it: Wyatt's records."
- Objective 0, "The page kept a dead monster's estate for three chapters. Now he needs witnesses." Hint: "Speak with
  Frederick at the mansion." Done log: "The job: sweep the wings, catalog everything, flinch at nothing."
- Objective 1, "Nobody else will set foot in here. Understandably." Hint: "Sweep the mansion's wings and catalog what's
  found." Done log: "Cataloged: the ordinary, the expensive, and the deeply unsettling."
- Objective 2, "How long was he the Sin of Gluttony? What was he before?" Hint: "Examine Wyatt's records." Done log:
  "The records raise more questions than they bury."
- Objective 3, "The town wanted answers. These are the ones there are." Hint: "Report the inventory to Frederick." Done
  log: "The estate is accounted for. The town can begin to process."
- Scaffold p2 (unlock on sw24; objective 0 completes on this talk). TODO dialogue: the overview.
- Scaffold p3 (objective 1). TODO dialogue: "Nobody else will set foot in here. Understandably." **OFF-SITE:** "sweep
  the wings (Map037, Map043). Nobody else will set foot in the place."
- Scaffold p4 (objective 2). TODO dialogue: "How long was he the Sin of Gluttony? What was he before?" **CONTENT
  NEEDED:** "Wyatt's records. This is where evidence for the OPEN Wyatt/Lucian origins thread (story-canon) lands,
  whatever it ends up saying."
- Scaffold p5 (objective 3). TODO dialogue: "The town wanted answers. These are the ones there are." After-effects:
  "mansion interior accessible; loot recovered; Wyatt lore entries discovered (**REWARD NEEDED**)."

### `frederick-002` "The Question of Governance" (lv 82, tag ch4)

- Hint before it opens: blank.
- Overview: "The inventory forces the issue nobody has said out loud since chapter one: Raevula has no mayor. You killed
  him. The town needs governance, Vanderslop is pressing his lineage claim, and Frederick- who served one monster-
  refuses to install another by default."
- Objective 0, "The town finally addresses the thing nobody has said since chapter one." Hint: "Attend the town's
  reckoning at the mansion." Done log: "The question is on the table: who governs Raevula?"
- Objective 1, "A lineage claim from a man whose lineage was a monster." Hint: "Hear out the claims- including
  Vanderslop's." Done log: "The claims are made. The town remembers everything."
- Objective 2, "Whatever the town decides, it decides with its eyes open this time." Hint: "See the question of
  governance settled." Done log: "Raevula has governance again. The gossip network updates town-wide."
- Scaffold p6 (unlock, once `frederick-001` is complete). TODO dialogue: the overview.
- Scaffold p7 (objective 1). TODO dialogue: "A lineage claim from a man whose lineage was a monster." **INTERLOCK:**
  "Vanderslop presses his lineage claim. His redemption-or-ruin fork (richpoor-009) lands here; no outcome storage
  exists yet."
- Scaffold p8 (objective 2). TODO dialogue: "Whatever the town decides, it decides with its eyes open this time."
  **MAKER'S CALL:** "the governance outcome space (Vanderslop redeemed vs rejected, a council, Frederick drafted against
  his will). Town-wide NPC dialogue updates with the result."

### `frederick-003` "The West Wing" (lv 85, tag ch4)

- Hint before it opens: blank.
- Overview: "Nobody in town will live in the mansion- the mayor ate people there. Frederick, with whatever authority the
  town has left, grants the duo the West Wing: the room they were locked in becomes theirs. The prison becomes the
  home."
- Objective 0, "The room you were locked in, offered as a gift." Hint: "Hear Frederick's proposal for the West Wing."
  Active log: "Nobody will live in the mansion. Nobody normal, anyway." Done log: "The room you were locked in, offered
  as a gift. The symmetry is not lost on anyone."
- Objective 1, "The prison becomes the home." Hint: "Take possession of the West Wing." Done log: "The West Wing is
  yours. Frederick finally serves something worth serving. His words."
- Scaffold p9 (unlock, once `frederick-002` is complete). TODO dialogue: the overview.
- Scaffold p10 (objective 1). TODO dialogue: "The prison becomes the home." **REWARD NEEDED:** "the West Wing (Map043)
  as player housing: rest point, storage, trophy display. Scope to taste." Final dialogue state: "a man who served
  something worth serving, at last. His words."
- Scaffold p11 (chain complete): "The West Wing is the duo's. The prison became the home."
- **Reality check:** nothing leads into the West Wing after the story. In the whole game, the only transfers into
  Map043 are the entry scene's (Map037 ev6 p2, on sw11) and the ominous statue's hop inside the room (ev5 p1); the way
  out is the statue's one-way drop (ev5 p3) into Map046 "Mansion Entrance", down in the mines. The West Wing guard (ev3
  at (15,17), no conditions) still says "I'm afraid I have explicit orders not to let you pass, sirs." The room already
  holds a cooking station (ev10 "jaft: cooking"), a pantry shelf that hands out ingredients once (ev25), a piano maid
  (ev11) and a statue butler (ev12).

**Markers on this line:** OFF-SITE x1 (p3), CONTENT NEEDED x1 (p4), REWARD NEEDED x2 (p5, p10), MAKER'S CALL x1 (p8),
and the INTERLOCK on p7. The TBD ledger lists three: "Wyatt's records content", "the governance outcome space
(Vanderslop redeemed vs rejected, a council, Frederick drafted) + how the player's involvement nudges it + town-wide
dialogue state updates", and "West Wing player-housing scope". `content-complete.md` carries two open boxes,
"`frederick-002`: the governance outcomes and the town's dialogue after them" and "`frederick-003`: West Wing housing".
No box names `frederick-001`.

## 4. Settled

- **2026-08-14:** all three quests authored into `config.quest.json` (keys, titles, objectives, log lines). Quest data
  has no reward field, so rewards are granted by events.
- **2026-09-08, his gating doctrine:** switches for story gates, and quest state only inside an NPC's own chain and for
  the documented interlocks, Vanderslop/Frederick and Iris/succession among them.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" At 20:46: "Once available, always available (even if uncompletable) but the availability can be delayed
  initially." At 21:26 the same night, Vanderslop "will be broke all along- he just refuses to admit it", so nothing
  kills his money: no Frederick probate freeze, no harvest-war gamble (the Richpoor page lists the text that still says
  otherwise).
- **2026-11-23:** his bubble rule for every line: "almost no chat dialogue should be bubble-free (if there is a person
  contextually saying the text, it should bubble)". Both of Frederick's scenes already bubble.
- **2026-12-04, 11:45 and 11:56:** "Something has to happen ahead of you taking their quests, because the quests are
  designed around those events having already happened." His chain needs the mayor dead, so at "yeah open those up and
  pull frederick's down a bit", p2 traded its chapter-4 `GATE NEEDED` for sw24 "mayor wolf defeated". The mansion door
  (Map022 ev19) was always open; "closed until chapter 4" only ever lived in `page.md`, whose unlock section now says
  so, and `frederick-001`'s hint no longer says the mansion "has reopened".
- **2026-12-04, about 12:30, at "make the quest updates accordingly":** `frederick-001` retuned to lv 12, chapter 1.
  `002` and `003` kept lv 82 and 85, chapter 4.
- **2026-12-11 (07:37), his name:** "Page Peter" is Frederick: "We can rename the page to Frederick since that is the
  quest name we gave him. That's just stale." As of this pull, both of his events are labeled "page frederick", both of
  his scenes' name boxes read "Frederick", and the mayor's line reads "Frederick,\. I have changed my mind." Peter is
  now only the average man.

## 5. Open calls (each with a default he can veto)

1. **The stale "three chapters".** Objective 0 ("The page kept a dead monster's estate for three chapters. Now he needs
   witnesses.") counts the old chapter-4 opening; since 12-04 the chain opens when the mayor dies, at lv 12. Default:
   "kept a dead monster's estate alone", with no count.
2. **When `002` opens, and its level.** As built, p6 opens `002` the moment `001` is complete, so a lv 12 player can
   reach "the town's reckoning", against its config lv 82, chapter 4. Its text leans on time having passed ("the issue
   nobody has said out loud since chapter one"), and p7 has Vanderslop's fork "(richpoor-009) lands here", yet
   `richpoor-009` is lv 88, after `002`'s 82. Vanderslop/Frederick is a documented interlock his 09-08 doctrine lets
   gate by quest state, and his 12-04 rule keeps a gate where a quest is built on something that already happened.
   Default: `002` waits on `richpoor-009` complete, its level and chapter follow `009`'s (whatever the Richpoor sitting
   sets; that page's default is "each quest's ask sets its level"), and `003` opens as `002` ends.
3. **The governance outcome (MAKER'S CALL, p8; the nudge, p7).** The doc adds that "the player's involvement in the
   chain nudges the outcome", and p7 says no outcome storage exists. If the Richpoor page's default holds (redemption
   is his ending, and the fork's choice and switch go), there is no fork left to read. Default: none offered on which
   outcome, his call; and one outcome rather than a branch, unless he wants the player's hand in it, so the town-wide
   lines are written once. Cecil's recognition beat rides on it (the Cecil page's default: "a post-chain page on ev14
   where whoever governs recognizes his post, and build it with Frederick").
4. **Wyatt's records (CONTENT NEEDED, p4).** Story-canon: "Exact origin of Wyatt's and Lucian's transformations: `OPEN`
   (manufactures? recruits? predecessors?)." The doc: "whatever the Maker decides, this is where the evidence lives."
   Default: the records raise the question without answering it, as their done log already says ("The records raise
   more questions than they bury"), so this sitting needn't close the canon thread.
5. **The sweep and its after-effects (OFF-SITE, p3; REWARD NEEDED, p5).** "Sweep the wings (Map037, Map043)", then
   "mansion interior accessible; loot recovered; Wyatt lore entries discovered." The sweep needs the West Wing, which
   has no way in. Default: a door from the Entrance Hall into the West Wing opens with `001` (so "mansion interior
   accessible" is that door), the sweep is a handful of catalog spots across both maps, the loot is a chest or two of
   Wyatt's valuables, and the lore rides on the records.
6. **The West Wing as housing (REWARD NEEDED, p10).** "Rest point, storage, trophy display. Scope to taste." The cooking
   station and pantry shelf are already there. Default: a bed and a storage chest on `003`, the trophy display only if
   he wants it, and a normal way out beside the statue's one-way drop.
7. **The mansion after the mayor.** The doc has Frederick keeping it "alone after the mayor's death", but every other
   resident has no conditions: the mayor's own event (Map037 ev4, `$People4-4`, at (20,4)) still stands silent in his
   hall after sw24, two tiles from Frederick, along with the hall's guards (ev8, ev9), the West Wing guard (ev3,
   "explicit orders not to let you pass"), the piano maid and the statue butler. The mayor's label also reads "mayor
   reginauld", while canon and the quests call him Wyatt. Default: the mayor and every guard get an empty page on sw24,
   so Frederick keeps the place alone; the maid and butler come back with the house in `003`; and ev4's label becomes
   "mayor wyatt", as the Page's did today.
8. **Where the pages live.** The clone (ev11) stands at (22,3), one tile above Frederick (ev5 at (22,4)). Default: as
   with Mittens, keep the clone while writing and fold the pages into ev5 afterward.

## 6. Questions to open the sitting

- **Personality:** in chapter 1 he's formal with the mayor ("Pardon me my lord?"), prim with the duo ("touch
  nothing"), and candid about the vanished travelers: "I guided them up here and they were gone the next day." With the
  mayor dead, is he the same starched servant, or has the guilt cracked it? Does he ever say the rest out loud?
- **Type:** the doc makes it the town's reckoning, paid in the estate. Is it a guilt line, a politics line, or a comedy
  line with a guilty man in the middle of it?
- **The duo:** Rupert guessed the truth to his face, Jerald added "He was pretty fat.", and Frederick sent them off with
  "you'll need it". Do they rub the "preposterous notion" in, or go easy on him? How does Jerald take the room they
  were locked in, handed back as a gift?
- **Raevula after:** who governs, and how much of the town notices?
