# Fork Quests

Status as of 2026-12-18: **for 1.0.0, every fork unlocks on its own the moment its trunk is mastered, and the quests
are post-1.0.0.** Each fork's class carries `<needsClasses>` naming its trunk, and the capstones name every other class
of theirs (see How a fork unlocks). Nothing quest-side is in the game: no quest data, no scenes, no dialogue, no
props. For afterwards, one quest per trunk is decided, each waiting on its trunk's mastery, with the fights starting
around level 25, and each starting at a prop beside its giver (see Where each fork quest starts). Jerald's half is
sketched and approved. Rupert has three forks decided (Lavos, Methodical Dismantler, Equilibrium) and four with nothing
yet.

Labels used below: **Decided** is Jeremy's call. **Direction** is his idea, not pinned down yet.
**Proposed** is written down and waiting on his read. **Open** has no answer yet. **Parked** is his to
circle back to.

## What these quests are for

All six trunks open together at the first reflection in the inn's bathroom (`Map358` ev3). What's left is
fourteen forks, seven each. In 1.0.0 mastery alone unlocks them, and these quests come after.

**Decided (2026-12-18): forks unlock by plugin for 1.0.0, and the quests come after.** Jeremy: "I think instead of
class quests, for 1.0.0, we should use plugin logic. We don't have time for all these class quests to get built
TONIGHT."

**Decided (2026-11-06):** a player could reach level 50 without playing a single fork, but that has to be a
deliberate choice, never an oops-didn't-notice. The game has to put every fork in front of the player
clearly enough that skipping one is a decision. **The unlock itself meets it (2026-12-18):** "they have it as soon
as the appropriate classes are mastered!" A dia log line announces each one, for awareness.

## The shape

**Decided (2026-11-06):** a pointer quest each for Jerald and Rupert, sending the player to whoever unlocks
the forks. Jerald's pointer is Amy: "Amy points Jerald to someone, one person per trunk."

**Decided (2026-11-22): one quest per trunk,** six in all, plus the two pointers. Each fork still gets its own
scene, so a trunk's quest has one objective per fork. In Jeremy's words: "One quest unlocks two different
people perceiving Jerald as either a Raving Lunatic or a Painbringer." The forks don't have to land in order:
`progress-quest` names the step it completes (`objectiveKey`), wherever it sits in the list, and completing a
step twice is harmless. The quest only completes
once every objective is completed or missed, and an unfinished objective stays listed in the Questopedia unless it is
marked hidden, so a skipped fork keeps showing.

**Decided, Jerald's half (2026-11-06, "That is logical."):** Amy passes on a rumor about what someone has
been calling Jerald. Whoever started it was looking for exactly that kind of person, so the rumor turns into
a job. Each fork is one job, a fight shaped like the fork, and a witness says the name out loud. Jerald gets
told what he is.

**Direction, Rupert's half (2026-11-06):** nobody hands Rupert his names. He goes somewhere fitting,
something happens, and he declares the name himself.

The class docs already agree: Lavos is "Self-proclaimed", The Architect and The Debilitator are
"Self-assigned", all of them "Completely unironic." Rupert tells you what he is.

**Direction (2026-11-22):** Rupert "will just declare himself stuff based on ... whatever he is doing," and
Jerald answers each one. Jeremy's sketch:

> R: "I'm an Architect of the Universe!"
> J: "Yeah basically."
> R: "I'm the bringer of doom, LAVOS!!!"
> J: "You do make it rain fire sometimes."
> R: "I shall Methodically Dismantle your soul."
> J: "Are you threatening me?"

**Direction (2026-12-13):** Rupert's forks land in the same time frame as Jerald's, and Rupert is the one who
walks up to people. In Jeremy's words:

> for Rupert they should be in the same time frame as Jerald but he should be approaching them and it will seem
> uncomfortably like a one-sided conversation volunteering to prove his X-class-ness lmao.

So the two halves mirror each other: Raevula comes to Jerald to tell him what he is, and Rupert goes to Raevula to
tell it what he is, unasked.

**Decided (2026-12-13): one victim per trunk,** the mirror of Jerald's one giver per trunk. In Jeremy's words: "It
should be a mirror of Jerald in the sense that it's one ~~giver~~ **victim** per trunk." The same person gets
cornered again for each of that trunk's forks.

**Decided (2026-12-13): who can be a victim.** "They should be people basically with only one other job or none at
all." Anyone with story purpose is out: "Neither Leo nor Yelena are candidates. They have story purpose. Leo isn't
even available until later and Yelena is already engaged multiple times in story quests." Nameless locals qualify.

**Strategist's victim: Alice,** the hooded acolyte ([her doc](./SW-raevula/alchemy-acolyte.md)), picked 2026-12-13:
"Alice is a great example (she WAS a hard ass mage in a previous iteration of chef adventure...)". Before Leo is home
she stands outside the Withered Thorn's locked door (`Map023` ev21); after, she runs its counter (`Map033` ev2).

**Debilitator's victim: the Unnecessarily Angry Bandito,** the eyepatched patron in the Comfy Bear's common room
(`Map028` ev7, sprite `$Evil-1`), picked 2026-12-13: "Debilitate should DEFINITELY be the questionable looking bar
patron lmao". His whole shipped bit: "What the fuck is your problem? / What? / You wish you could chop me up ABS
style? / Well maybe you'll find me later at some important story event or something." The only story event he ever
gets is Rupert, twice.

**Decided (2026-12-13): Rupert proves himself in fights,** the same as Jerald's forks: "Yeah it should probably be
fights. Definitely. Yes." The victim's part can change with each class: "Bandito can be a ... hmm, something related
to each class perhaps."

**Fate's victim: Fortuitus,** the random-facts kid ([his doc](./SW-raevula/random-facts-kid.md), `Map023` ev24),
picked 2026-12-13: "The kid running at random who knows things- Fortuitous! His random facts and the need for Rupert
to prove his mettle to... some random child who unexpectedly knows shit is ridiculous in the best way".

## How a fork unlocks

- **Built (2026-12-18): `<needsClasses>`, for 1.0.0.** Each fork's class note names its trunk, as
  `<needsClasses:[2]>` on Raving Lunatic and Painbringer, and so on down the table below. J-Classes-Aptitude checks
  whenever an actor learns a skill, earned or bought, and unlocks every class whose named classes that actor has
  now mastered, with a dia log line wearing their face: "Jerald unlocked the Raving Lunatic class." The class's own
  `<unlockableForActors>` decides whose mastery counts, so Jerald's forks only ever wait on Jerald. Buying Fucking
  Oni's ninth and last skill opens Raving Lunatic and Painbringer together and nothing else: in the class scene their
  "???" rows turn into their names right there, and both lines are waiting in the dia log back on the map.
- **Decided (2026-12-18): a class that teaches nothing counts as mastered.** Jeremy: "classes that teach nothing
  maybe should be counted as 'mastered' if there is nothing to master?" Some Guy, Know-it-all, Transcendent,
  Omniscient and Bearcatocider teach nothing, so they read MASTERED in the class list: the starters from the start,
  the capstones once they unlock.
- **A save from before the tag** that already mastered a trunk gets its forks the next time that actor learns any
  skill.
- **Proposed (2026-12-18), post-1.0.0: `<needsSwitch:[ID, true/false]>` as each fork quest's hook.** The fork's
  class would carry it beside `<needsClasses>`, the quest's last step would flip the switch, and the fork would open
  once its trunk is mastered and its quest is done, whichever lands last (`true` is ON, `false` OFF). Jeremy, on
  holding it for later: "Yeah I guess we don't need it for now." It takes one piece beyond the tag: the unlock check
  runs only when a skill is learned, so a switch flipping after mastery would leave the fork shut until the next
  skill, or for good once every skill is bought; the check also has to run whenever a switch changes.
- **The command,** for the trunks and anything else an event opens: `j/class/J-Classes` `unlock-classes`, args
  `{ "actorId": "1", "classIds": "[\"3\"]" }`. The bathroom mirror opens the trunks with it. Actor 1 is Jerald,
  actor 2 is Rupert.
- **The mastery check**, for any quest that wants one: `$gameActors.actor(1).isClassMastered(classId)`.
- **Decided (2026-12-13): each trunk's quest waits for that trunk's mastery, and the fights start around level 25.**
  Jeremy: "we should make all fork quests contingent on unlocking the corresponding trunk. That way you can't just
  dive into a fork before you've mastered the trunk... I wager that'll incentivize folks to actually grind a little
  to master their trunks lol" and "Let's just move the quests to after roughly 25+." The gate is mastery, since all
  six trunks unlock together at the mirror, checked with the call above on the trunk's id.
- **Why the pointer can't fire on mastery:** the pointer exists for the player who hasn't mastered a trunk yet,
  someone rotating all three, and split three ways, the AP in the table below first masters a trunk near level 55.
- **What mastery costs:** J-Classes-Aptitude runs with `buy-class-skills` on, so a class banks its own AP and
  masters once every skill it sells is bought, which costs the sum of its rows: 2,500 for Fucking Oni and Fate,
  3,250 for the other four trunks, 10,000 for each fork, and 79,000 for all ten of Rupert's classes.
- **When it comes:** enemy AP is tiered at T1 5, T2 8, T3 12, T4 18 and T5 25, with 250 for every Named foe. On a
  straight run (the story beats from [the main scenario walk](../main-scenario-walk.md), the shortest door path
  between them, every map on the way emptied once, and the 48 superbosses and elites standing ten or more levels
  above their own map's crowd left alone), Rupert's trunk AP, counted from the inn's mirror, wearing no AP charms:

  | Rupert's level | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 99 |
  |---|---:|---:|---:|---:|---:|---:|---:|---:|
  | Trunk AP | 741 | 955 | 2,740 | 4,970 | 6,163 | 8,367 | 11,279 | 19,442 |

  The chapters end with Rupert at level 10 (763 AP), 30 (2,932), 66 (11,135), 98 (19,406) and 116 (23,113). So a
  one-class player masters Fate around level 29, late in chapter 2, the other two trunks around level 32, early in
  chapter 3, and a first fork around level 63, still in chapter 3. The story bosses spawn by script, so the run
  never meets them and their 250 apiece comes on top. The Pupil's charms (Armors 139-142, +50% to +400% AP, crafted
  at Accessorizing) multiply all of it for a player who makes them. Kill XP comes from J-Level-Flat's table, which
  ignores the row's exp and pays up to 1,000 for a foe fifteen levels up, while AP per kill caps at 2x; chapter 2's
  crowd sits around level 25, so levels 10 to 20 go by for about 200 AP.

| Trunk | id | Forks (id) |
|---|---:|---|
| Fucking Oni | 2 | Raving Lunatic (3), Painbringer (4) |
| "Quicksilver" | 5 | Just Enough (6), Try-Hard (7), Contemptuous (8) |
| Medick | 9 | Orbiter (10), Malpractician (11) |
| Strategist | 14 | Lavos (15), Melufa (16), The Architect (17) |
| Debilitator | 18 | Methodical Dismantler (19), Equilibrium (20) |
| Fate | 21 | RNGesus (22), Hexagonal (23) |

The capstones are Transcendent (12) and Omniscient (24).

## Where each fork quest starts

**Decided (2026-12-18): post-1.0.0.** Jeremy: "delete the props- but keep the details we've discussed in the docs
as 'post-1.0.0'." No prop stands in the game. Their four sliced sprites are in `img/characters` and J-Classes-Aptitude
reads `<pageClassMasteredCondition>`, so placing them is the table below and nothing new.

**Decided (2026-12-18): a fork quest starts at a prop of its own, beside its giver, never on the giver's event.**
Every questline in the game is paged events, so anything added to a giver's pages would have to be copied onto each
page, and it would fight that giver's own quest pages. Gram Gram's book is the model: its own event beside Yelena
that runs her beats, turns her toward the duo with a move route, pops her lines over her with `\pop[e3]`, and keys its
pages off `<pageQuestCondition>`, while her own event stays untouched. A giver with a questline keeps it, as a separate
track that the fork quest never gates and is never gated by. Jeremy turned down two other ways in: a Questopedia tab
announcing the forks, and a parallel common event watching for mastery.

**Decided (2026-12-18): no new art.** "No new art, no time." A prop that lives on a tileset gets sliced into an object
sprite: `!$o_<name>.png`, the tile in all twelve frames.

| Giver | Prop | Art |
|---|---|---|
| Cecil (Fucking Oni) | His incident log, open to the newest entry: "Large man. Possibly a fucking oni." Jerald reads it, and that is the "WHO THE FUCK" opener. | `!$o_papers-inkwell`, sliced from Inside_C |
| Peter ("Quicksilver") | His old suit of armor, standing beside him all game. It is the Try-Hard fight. | `$m_armor-tsukumogami` |
| Silver and Kayla (Medick) | Silver's training scarecrow. It copies their `<timeRangePage:8:00-16:00>`, since they're only home by day. | `!$o_scarecrow`, sliced from Outside_B |
| Alice (Strategist) | A Mantrap, her prized specimen, until Rupert announces he is Lavos. | `$m_trap-mantrap` |
| The Bandito (Debilitator) | A toppled wine bottle in a red spill at his feet, for Equilibrium. | `!$o_wine-spill`, sliced from Inside_C |
| Fortuitus (Fate) | A wishing well. He wanders, so the scene calls him over. | `!$o_well`, sliced from Outside_B |
| Amy (Jerald's pointer) | A rumor board, the "?" signpost. | `$sign` |

**Proposed (2026-12-18): Alice's Mantrap stands only inside the Withered Thorn.** She stands outside it until switch 40
"alchemist saved" (Passage - 8boss), then behind its counter, and her Mantrap carries switch 40 the way her own event
does. The alchemist is saved early in chapter 2, while Strategist masters around level 32, early in chapter 3, so her
fork only ever waits for a player who masters it before saving the alchemist.

**Decided (2026-12-18): a prop flags a ready fork with J-Escribe,** an `<icon>` and `<text>` on the page that is
active while the fork is ready. Escribe re-reads its tags whenever the page changes.

**Built (2026-12-18): a page can wait on mastery.** J-Classes-Aptitude reads
`<pageClassMasteredCondition:[ACTOR_ID, CLASS_ID]>` in a page comment, the twin of `<pageQuestCondition>`, and every
skill an aptitude teaches, earned or bought, makes the map check its pages again, so a prop lights up the moment its
trunk is mastered. Once the prop's first scene unlocks the fork quest, its later pages key off `<pageQuestCondition>`.

**The placement (checked 2026-12-18).** Each prop gets an idle page with nothing on it, then a ready page carrying its
gate and its label. A prop is examined by facing it, and the idle page does nothing at all, so a counter or table it
sits on still reaches whoever stands behind it. Every spot below is clear for reach, for tiles drawn over characters,
and for counters that pass a press through.

| Prop | Where | Ready once |
|---|---|---|
| Cecil's incident log | The Metal Petal (`Map032` at 7,5), on the counter by his corner | Jerald masters Fucking Oni |
| Peter's old armor | Northeast Section (`Map020` at 23,11), just east of Peter | Jerald masters "Quicksilver" |
| Silver's scarecrow | Southwest Section (`Map023` at 6,25), on the lawn left of their trees | Jerald masters Medick, while the duo are home (8:00 to 16:00); a third page keeps it dark while they're away on `silverkayla-003`'s trip |
| Alice's Mantrap | The Withered Thorn (`Map033` at 13,6), in the shop in front of her counter | Rupert masters Strategist, with switch 40 on |
| The bandito's spilled wine | The Comfy Bear (`Map028` at 26,12), on the floor at his feet | Rupert masters Debilitator |
| Fortuitus's wishing well | Southwest Section (`Map023` at 20,7), in the clearing east of him | Rupert masters Fate |
| Amy's rumor board | North Section (`Map335` at 22,10), just east of Amy | `main-003` completed |

**Proposed (2026-12-18): the labels.** Each reads its prop's name (Incident Log, Old Armor, Scarecrow, Mantrap,
Spilled Wine, Wishing Well, Rumor Board) under icon 2694, the icon the menu's Class command already uses, and shows
within 10 tiles, as Amy's own label does.

**Proposed (2026-12-18): Amy's board lights once `main-003` is completed,** the candidate in What's left item 3, for
when Jerald's pointer fires.

## Jerald's half

**Decided (2026-11-06): approved as a set. "Jerald though? Gold."** Cecil was Jeremy's pick. Peter and
Silver and Kayla came with the sketches, picked because they can't vanish mid-game the way Viktor or
Vanderslop can. The dialogue below is the approved draft, word for word.

### Fucking Oni: Cecil, the city guard

Cecil stands in the Metal Petal (`Map032`, SE Raevula).

```text
Jerald: WHO THE FUCK IS CALLING ME A FUCKING ONI?
Cecil:  ...it was me. Are you free Tuesday?
```

**Raving Lunatic.** 40 Redeyes down the hole on Cecil's street (`Map021` ev17, which drops into `Map134`
Blue Skies).

```text
Cecil:  They're all dead. Why is he still running?
Rupert: He hasn't noticed.
Cecil:  That man is a raving lunatic.
```

**Painbringer.** One Barkbarian. Its Ironbark passive only comes back after two and a half seconds without a hit,
so "keep hitting it" is literally correct. Speakers aren't assigned yet.

```text
"What if it doesn't die?"
"You keep hitting it."
"For how long?"
"Bring a chair."

Later:

"It's trying to leave."
"I KNOW."
```

### "Quicksilver": Peter, the Average Man

Peter stands outside the inn beside Vanderslop (NE Raevula).

**Just Enough.** An Outlaw steals his pouch.

```text
"How far did he get?"
"About a stone's throw."
```

One throw, fight over.

```text
Rupert: You're not even going to loot him?
Jerald: Unnecessary.
Rupert: ...Who are you?
```

It's the battleaxe-at-the-thief story from [the origins doc](../origins-the-roleplay.md), except the village
lives.

**Try-Hard.** Peter asks Jerald to move an old suit of armor a little to the left. It hits him.

```text
Peter:  Oh, it does that.
```

Then it's 1v1 with a Tsukumogami, an old object come to life, which is exactly what Peter's armor is.

```text
Rupert: Forty-five seconds on a scarecrow. Try hard.
```

**Contemptuous.** Vanderslop's hired sumo wrestlers, Komusubi and Sekiwake, with him yelling prices as they die.
Those are real sumo ranks, so his prices come with a ladder built in, and the line starts at the Kappa, the folklore
imp famous for picking sumo fights.

```text
Vanderslop: THAT ONE HAD A PENSION!!
Vanderslop: LOOK AT ME WHEN I AM YELLING AT YOU.
            (Jerald looks.)
Vanderslop: NO. STOP. NOT LIKE THAT.
Peter:      I've never seen anyone look at him with so much contempt. And I've been not looking at him
            for years.
```

### Medick: Silver and Kayla, the adventurous duo

They hang out outside their house in SW Raevula.

**Orbiter.** Silver's training day at Bearcat Congregation. Jerald punts every Stonefur before Silver lands
a hit.

```text
Silver: Whoa, he isn't letting anyone get close. What is HIS problem?
Rupert: The things going around him are the orbiters.
Jerald: I'M THE ORBITER.
```

**Malpractician.** A Plague Rat bites Silver and he turns purple. Jerald kills the rats and feeds him one. It
works.

```text
Kayla:  That is the worst malpractice I have ever seen.
Silver: Wow, you're a malpractician?!
Rupert: That isn't a word.
```

### The fights

**Decided (2026-12-13).** The fights start around level 25. Jeremy, on the lineup: "Yeah go ahead that sounds good."

| Fork | Enemy (row) | The fight | Where it lives |
|---|---|---|---|
| Raving Lunatic | Redeye (362) | 40 spawned at about 28 in `Map134` Blue Skies | Volcanis Grotto, at 39 |
| Painbringer | Barkbarian (332) | one, with Ironbark | 2 on Highwater Way's Southern Way (`Map240`), at 32 |
| Just Enough | Outlaw (472) | spawned in town at about 28 | the Erocia Isthmus and Highwater Way, at 38 |
| Try-Hard | Tsukumogami (142) | spawned at about 28 | the Fallen Kingdom's castle, at 52 |
| Contemptuous | Komusubi (202), Sekiwake (203) | spawned outside the inn | the Erocia Isthmus (16 Komusubi at 32) and Highwater Way (Sekiwake at 36) |
| Orbiter | Stonefur (352) | spawned at about 26 in Bearcat Congregation (`Map18`) | `Map99` Passage - 5, at 23, and the grass of all four Outer Cliffs maps (since 2026-12-17, for `yelena-001`) |
| Malpractician | Plague Rat (382) | spawned at 32 at Silver and Kayla's | Highwater Way's Northern Way and the Erocia Isthmus, at 32 |

**Proposed (2026-12-13):** level the spawned fights to the player, as the Crossroads' sw44 pages already do, so a
late arrival never stomps them.

## Rupert's half

### Lavos (15)

**Decided (2026-12-13): Rupert burns Mantraps for Alice.** He walks up to Alice, the Withered Thorn's alchemy
acolyte, and tells her he is Lavos, before the quest has unlocked it. Then he burns down 20 Mantraps (row 302,
level 23), man-eating plants that take double damage from fire and from cuts. One Slay step, then he reports back to
an alchemist who has just heard a man brag about incinerating a cliffside's worth of ingredients.

Fifteen Mantraps stand across the Outer Cliffs: 4 on the Soaring Path (`Map107`), 4 on Terraced Cliffside
(`Map108`), 3 on Scaling the Cliffs (`Map111`) and 4 on Two-way Way (`Map114`), which runs into the Crossroads.
They respawn on the game's default, two minutes after dying.

**Open:** every Mantrap spot carries `<enemyIds:[302,303,304,305]>`, so it can roll a Beartrap or bigger.
Proposed: the 20 count the whole trap line.

### Methodical Dismantler (19)

**Direction (Jeremy):** "something that happens as a result of… deconstructing robots somewhere."

**Decided (2026-12-13): Rupert takes Terminals apart and lays the parts out on the bandito's table.** The objective
is their drops, not their deaths: "Not just 'kill 20' but 'get 20 of their drops'." Terminals (row 522, level 42)
stand in the Pearl Salt Mines' Northern Caverns, 1 in `Map149` and 2 in `Map150`. Each drops Vague Memory, Dead
Cell, Bent Plate and Clogged Radiator three times over at 70%, 65% and 60%, the next rung of each at 30% and 20%, and
the rung after at 5%: about ten parts apiece, so three Terminals cover the 20 in one visit.

The hook is already in the game: at the Metal Petal (`Map032` ev1) Rupert asks "How many OTHER robots are on it?
And who put them here?", and nothing follows it up.

**Open:** which parts count toward the 20. Every Terminal spot carries `<enemyIds:[522,523,524,525]>`, so it can
roll a Mainframe, Supercomputer or Singularity instead, and those drop only the higher tiers.

### Equilibrium (20)

**Decided (2026-12-13): two even kill counts, reported to the bandito.** Rupert decides some corner of the field is
out of balance and fixes it: exactly 10 of one creature and exactly 10 of another from the same zone, two Slay
steps. Then he walks back into the inn and reports the tally to the bandito as if he'd done the man a favor, and the
bandito answers with the first line he already ships with (`Map028` ev7): "What the fuck is your problem?" Jeremy:
"Lmao that is ridiculous but fitting- perfectly balanced number of kills as the balanced world intended."

**Decided (2026-12-13): Foxgloves for Life and Spookys for Entropy,** the two equations Rebalance switches between,
both in the Earthen Layer. Foxglove (row 342, level 23) is the flower that is medicine and poison at once; Spooky
(row 103, placed at 26) is Ghosty grown up. The Earthen Layer holds 18 Foxgloves and 15 Spookys, so ten of each
fits in one pass.

### Melufa (16), The Architect (17), RNGesus (22), Hexagonal (23)

**Open.** Each needs a happening: what Rupert does to prove himself to his trunk's victim (see The shape).

### Rupert's pointer

**Open.** Whether Rupert's pointer is Amy too, and what it says to someone who names himself.

## The capstones

**Decided (2026-11-06):** Transcendent and Omniscient "will just auto-unlock, unless you can think of a
stylish way to unlock them."

**Built (2026-12-18):** they auto-unlock through `<needsClasses>`, Transcendent once Jerald has mastered all ten of
his other classes (2 to 11) and Omniscient once Rupert has mastered his ten (14 to 23). Jeremy: "Those two ALSO get
it with basically 'every class mastered'." So the mirror scene below only plays the lines; the unlock is never its
job.

**Parked ("Scribble that down for now, I'll circle back to that for later."):** the mirror. There's exactly
one mirror in the game, in the inn's bathroom (`Map358` ev4), and every class change happens there, so a
player who finishes their last class walks right back to it. No quest: the mirror notices when a character
has mastered every other class, and the first scene plays again with its lines broken. `isClassMastered` is
the gate and `unlock-classes` does the rest, so it needs no new maps, art or plugin work.

Omniscient. The first time all game Rupert has nothing to suggest, a callback to his "I have some ideas!":

```text
Jerald: So what class you wanna be, Rupert?
Rupert: ...
Rupert: I have no ideas.
```

Transcendent. The same choice box comes up, with one option:

```text
Rupert: What about you, Jerald? What do you think you wanna be?
Jerald: What if people called me...
        [ Jerald? ]
Rupert: That's what people call you.
Jerald: Yeah.
```

**Spelling:** Transcendent, in Classes row 12 and in the capstone lines of `content-complete.md`.

## What's left

All of it is post-1.0.0, with the quests, except item 9.

1. **Rupert's other four forks** need happenings.
2. **Rupert's pointer.**
3. **When Jerald's pointer fires.** Not on mastery (see How a fork unlocks). One candidate, proposed: Amy's own
   doc already has her flagging the duo down once `main-003` sets the town buzzing.
4. **Try-Hard is a 1v1, so Rupert has to sit out,** and no shipped event ever removes a party member.
5. **Contemptuous needs Vanderslop rich and outside the inn.** His line as built (2026-12-18) keeps him at the inn
   door for good, and `richpoor-007` is cut, so no fallback is needed. But he has been broke all along (Peter tells
   the duo in `richpoor-002`), which leaves the "hired" in his hired sumo wrestlers open.
6. **40 Redeyes means spawning:** `Map134` holds 2 Cave Bats today.
7. **Painbringer and Just Enough don't have the moment yet where someone says the name.** Every other Jerald
   fork does.
8. **Orbiter is the same premise as `silverkayla-001` Training Montage,** where Silver asks the duo for coaching
   and it goes catastrophically ([their doc](./SW-raevula/adventurous-duo.md)). One scene or two?
9. **`story-canon.md` puts fork unlocks in chapter 4.** Its LOCKED phase intent for that chapter says "forks
   unlock via Raevula NPC questlines", while in 1.0.0 the forks open on trunk mastery alone, around level 29 to 32
   for a one-class player. The line is LOCKED, so it is Jeremy's to reword.

## Canon rails

- The party is exactly Jerald and Rupert.
- Cecil calling Jerald a raving lunatic already lands on canon: RL is the alter-ego Jerald fused with
  ([story canon](../story-canon.md)). Let the name land and leave it there; RL stays light.
- Kore's death stays lost by decision ([origins](../origins-the-roleplay.md)): never named, never filled in.
- Melissa and Angela never appear.

## Docs that will need to agree once this settles

- `docs/content-complete.md`: the fork unlocks and the capstones' unlock path are ticked, and the six quests sit
  After the line.
- `docs/story-canon.md`, chapter 4's phase intent (item 9).
- `docs/classes/main.md`, `quests/main.md` and the four giver docs (Amy, Cecil, Peter, Silver and Kayla) only
  point here. Keep the detail in this doc so there's one copy to update.
