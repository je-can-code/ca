# Sitting one-pager: Cecil (`cecil-001` to `cecil-002`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [city-guard.md](../SE-raevula/city-guard.md).
Scaffold: Map563 "TESTING: Unshipped Quests" ev3 `quests: cecil`, parked there 2026-12-18 from Map032 "Main Area"
(the Metal Petal) ev16 while the chain waits past 1.0.0. Prepared 2026-12-11.

## 1. The giver

- **Cecil, the city guard.** Real event: Map032 "Main Area", the Metal Petal, ev14 "city guard", sprite
  `$chara_knights-7`, face `faces_knights` 7, one page with no conditions, wandering at random (`<moveSpeed:3.7>`)
  from (2,5). Name box "City Guard".
- **Who he is, per the doc (drafted in planning, so unconfirmed until he says):** "a knight, stationed a stone's
  throw from The Red Baron — if you know, you know". On the surface "earnest, mildly redundant, guards a weapons shop
  in a town whose biggest threat died in chapter 1". **Buried truth:** "he's the town's ONLY guard, and the town has
  no government to report to", and his private fear is that "the next Wyatt walks in and he's the only thing between
  the town and it. He knows exactly how that fight goes." Filed as **Tier: FLAVOR-plus**, reward family "guarding".
- **When his quests open:** scaffold p2 says `GATE: none per the doc`. He stands in the Metal Petal from arrival, so
  that matches his rule (2026-12-04). `cecil-002` opens on `cecil-001`'s completion, and the scaffold wants it gated
  to night as well (p5).

## 2. His shipped lines (the voice sample)

One line, on ev14 p1:

```
Map032 "Main Area" ev14 "city guard" p1, name box "City Guard", face faces_knights:7
\pop[self]I'm just patrolling this here shop, obviously.
```

**Approved but not shipped:** the fork quest he gives Jerald, approved as a draft set on 2026-11-06 ("Jerald
though? Gold."), word for word from `fork-quests.md`:

```text
Jerald: WHO THE FUCK IS CALLING ME A FUCKING ONI?
Cecil:  ...it was me. Are you free Tuesday?

Cecil:  They're all dead. Why is he still running?
Rupert: He hasn't noticed.
Cecil:  That man is a raving lunatic.
```

**His armor is not only his.** The same sprite and face (`$chara_knights-7`, `faces_knights` 7) dress the mayor's
guards, who are separate characters with name boxes of their own: the mansion's door guard (Map022 ev24: "Shady
Guard", "Asshole Guard", once "Not-so-Tough Guard"), the Entrance Hall's guards (Map037 ev6 "Shady Guard", with ev8 and ev9 standing silent), and the "West
Wing Guard" (Map043 ev3, "at least level 40" to Rupert). None of them is named Cecil, and their lines aren't his.

Searched every map, common event and troop for: any event wearing his sprite, his face, the name boxes "Cecil" and
"City Guard", bubbles popped from his event, and the words "Cecil" and "city guard". His clone holds no lines yet.

## 3. The quests

Icon 132 (helm) on both. Every objective is talk-only (`Indiscriminate`) and hidden by default.

- **Reality check:** none, talk-only. The spar and the patrol are eventing.
- **Built in the clone so far:** only the quest plumbing (unlock, tracking, progress, map refresh).
- **Markers on this line (counted by script):** CONTENT NEEDED x4 (p3, p5, p6, p7), OFF-SITE x1 (p6), REWARD NEEDED
  x1 (p4). No MAKER'S CALL.

### `cecil-001` "Drills" (lv 20, tag ch2)

- Hint: "The city guard keeps watching your fights and taking notes."
- Overview: "Cecil, having watched two demigods stroll through town, swallows his pride and asks them to train him.
  It goes badly, then less badly, then- once- genuinely well."
- Objective 0, "The town's only guard wants lessons from the town's biggest menaces." Hint: "Accept Cecil's training
  request." Done log: "Pride: swallowed. Training: scheduled."
- Objective 1, "It goes badly. Then less badly." Hint: "Run guard drills with Cecil." Done log: "Once- just once- he
  holds a parry against Jerald. His face is the whole reward."
- Objective 2, "Teaching teaches the teacher." Hint: "Wrap up the training session." Done log: "Teaching teaches the
  teacher. A guarding lesson learned on both sides."
- Scaffold p2 (unlock): TODO, the overview. p3 (objective 1): **CONTENT NEEDED:** "the guard/parry sparring minigame.
  The player demonstrates, Cecil learns; badly, then less badly, then once genuinely well." p4 (objective 2): **REWARD
  NEEDED:** "a guard-proficiency bump or a small unique guard skill for the player. Choose one." After-effect: "his
  idle stance animation changes" (the doc: "he stands like someone who trained").

### `cecil-002` "The Patrol Route" (lv 25, tag ch2)

- Overview: "He invites you on his actual patrol: the full circuit of Raevula, at night. Nothing attacks. That's not
  the point. The point is what the town looks like at night, and one man walking the whole of it, every night, unpaid
  and unasked, because somebody should."
- Objective 0, "The full circuit of Raevula, after dark." Hint: "Meet Cecil for the night patrol." Done log: "The
  patrol begins where the lamplight ends."
- Objective 1, "Treis at the pub. The piano man playing to nobody. Lights in Silia's window." Hint: "Walk the full
  circuit with Cecil." Done log: "Nothing attacked. That was never the point."
- Objective 2, "One man, every night, unpaid and unasked. Because somebody should." Hint: "Finish the route and hear
  him out." Done log: "A couple of night-only secrets, pointed out by the man who knows them all."
- Scaffold p5 (unlock): **CONTENT NEEDED:** "TIME showcase. This should only be available at night; gate the page on
  the time of day." p6 (objective 1): **OFF-SITE / CONTENT NEEDED:** "the full night circuit of Raevula. Nothing
  attacks. Treis at the pub, the piano man, lights in Silia's window." p7 (objective 2): **CONTENT NEEDED:** "a couple
  of night-only town secrets pointed out (small loot or flavor). INTERLOCK: if the succession chain concludes, whoever
  governs formally recognizes his post." p8: chain complete.
- The cameos exist: the piano man is Map031 "Main Bar Area" ev4, and Silia's house is on Map022. J-Time's day has
  six phases, moontide, dawn, morning, afternoon, evening and night, which `<timeOfDayPage:…>` can gate on.

**Elsewhere:** `content-complete.md` holds two open boxes, "`cecil-001`: the sparring minigame" and "`cecil-002`:
the night patrol route". The ledger adds the reward choice and that the recognition beat "interlocks with Frederick's
outcome".

## 4. Settled

- **2026-08-14:** both quests authored into `config.quest.json`; rewards come from events.
- **2026-11-06:** Cecil gives Jerald's "Fucking Oni" fork quest, Jeremy's pick, and the scenes above are an approved
  draft set ("Jerald though? Gold."). It is not in `config.quest.json` yet, and it is its own track, not this line.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" The world is the only obstacle; a gate stays only where a story event gives the giver a reason to speak
  up.
- **2026-11-23:** quest icon 132 (helm); his bubble rule, "almost no chat dialogue should be bubble-free".
- **2026-12-04:** `GATE: none` stands; his line was one of the seven already open from arrival.

## 5. Open calls (each with a default he can veto)

1. **The sparring minigame (CONTENT NEEDED).** The doc wants the player to demonstrate and Cecil to learn, ending on
   him holding one parry against Jerald. Default: a staged scene rather than a real minigame: the player parries one
   of Cecil's swings to demonstrate, then three scripted rounds of Cecil trying (bad, less bad, once well).
2. **The reward (REWARD NEEDED), "choose one".** Default: the guard-proficiency bump. It needs no new database row,
   and it is what "the guard teaches guarding" says.
3. **The stance after Drills.** Default: a post-`cecil-001` page on ev14 where he stops wandering and holds a guard
   stance, which reads as "someone who trained".
4. **The night gate.** Default: the patrol offer on a `<timeOfDayPage:night>` page (20:00-23:59), and by day a line
   telling them to come back after dark.
5. **The route and its cameos (OFF-SITE).** `cecil-002` is gated only by `cecil-001`, so it can run before Treis lives
   in town. Default: a guided night walk with fades between three or four stops (the bar with the piano man, Silia's
   lit window, the gates, his own street), and Treis's pub cameo shown only once she's in town.
6. **The night-only secrets (CONTENT NEEDED).** Default: two small things he points out on the walk, one loot and one
   flavor, which exist only at night afterward.
7. **The succession recognition.** It hangs on Frederick's chain, which another sitting owns. Default: agree here
   that it exists, a post-chain page on ev14 where whoever governs recognizes his post, and build it with Frederick.
8. **"The town's ONLY guard" against the data.** The mayor's guards wear his exact armor and the mansion's door guard
   is still on duty after the mayor dies ("we do some investigation"). Default: they are the mayor's household guard,
   not the town's, so Cecil stays the only one the town has. Whether one of them should be him is his call.

## 6. Questions to open the sitting

- **Personality:** one deadpan shipped line, plus the approved fork lines' dry, awkward guy ("...it was me. Are you
  free Tuesday?"). The doc adds an earnest, slightly redundant surface over a quiet fear. Is he the comic straight
  man, the sad sack, or the town's quiet hero?
- **Type:** Drills reads as a training comedy and the Patrol Route as a quiet walk at night, "because somebody
  should". Is the patrol the line's heart, the place a player might feel something?
- **The duo:** to him they are "two demigods", and Jerald is the "fucking Oni" he needs. Does Jerald teach him while
  Rupert narrates, as the fork lines have it ("He hasn't noticed.")? Does Rupert get a moment on the patrol?
- **His fear:** does he ever say out loud that the next Wyatt would go through him, or does the player only sense it?
