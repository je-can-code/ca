# Fork Quests

Status as of 2026-11-22: **design in progress. Nothing is built: no quest data, no events, no dialogue in
the game.** One quest per trunk is decided. Jerald's half is sketched and approved. Rupert's half has a direction and two proposed scenes,
and five of his forks have nothing yet.

Labels used below: **Decided** is Jeremy's call. **Direction** is his idea, not pinned down yet.
**Proposed** is written down and waiting on his read. **Open** has no answer yet. **Parked** is his to
circle back to.

## What these quests are for

All six trunks open together at the first reflection in the inn's bathroom (`Map358` ev3). What's left is
fourteen forks, seven each, and these quests are how they unlock.

**Decided (2026-11-06):** a player could reach level 50 without playing a single fork, but that has to be a
deliberate choice, never an oops-didn't-notice. The game has to put every fork in front of the player
clearly enough that skipping one is a decision.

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
something happens, and he declares the name himself. In Jeremy's words:

> Maybe it is something he declares after saving someone from… something that happens in Volcanis Grotto
> since it's a fiery place? And… the dismantler… perhaps it's something that happens as a result of…
> hmm… idk, deconstructing robots somewhere?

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

- **The command:** `j/class/J-Classes` `unlock-classes`, args `{ "actorId": "1", "classIds": "[\"3\"]" }`.
  The bathroom mirror already opens the trunks with it, and it takes any list of classes, so each fork can
  unlock on its own with no plugin work. Actor 1 is Jerald, actor 2 is Rupert.
- **The mastery check**, for any quest that wants one: `$gameActors.actor(1).isClassMastered(classId)`.
- **Why the pointer can't fire on mastery:** AP runs in parallel. Every teachable in the active class gets
  the full amount, so a class masters at its priciest row. Trunks master at 2,500 AP (Fucking Oni, Fate) or
  3,250 (the other four), and every fork tops out at 10,000. One clear of every placed enemy at 1x pays about
  3,800 AP by level 10, 5,100 by 20, 7,350 by 50 and 12,000 by the end. So a one-class player masters a trunk
  around level 10, while a player rotating all three trunks can reach level 50 with none mastered, and that
  second player is exactly who the pointer exists for.
- **Recalculated (2026-12-13), superseding the AP figures above.** Jeremy doubted them: "I have a hard time believing
  that if you can hit 10 with a mastered trunk that you could hit 50 with no trunk mastered." He asked for a run that
  goes "precisely where you need to go and kill everything in your way without stopping to farm (as in empty the
  map)": the story beats from [the main scenario walk](../main-scenario-walk.md), the shortest door path between them,
  every map on the way emptied once, and the 48 superbosses and elites standing ten or more levels above their own
  map's crowd left alone. On the flat `<ap:3>` every enemy paid then, a one-class Rupert mastered Fate around level 48
  and the other two trunks around level 60, so Jeremy tiered enemy AP the same day: T1 5, T2 8, T3 12, T4 18, T5 25,
  and 250 for every Named foe. Rupert's trunk AP on the tiers, counted from the inn's mirror, wearing no AP charms:

  | Rupert's level | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 99 |
  |---|---:|---:|---:|---:|---:|---:|---:|---:|
  | Trunk AP | 741 | 955 | 2,740 | 4,970 | 6,163 | 8,367 | 11,279 | 19,442 |

  The chapters end with Rupert at level 10 (763 AP), 30 (2,932), 66 (11,135), 98 (19,406) and 116 (23,113). So a
  one-class player masters Fate (2,500) around level 29, late in chapter 2, the other two trunks (3,250) around level
  32, early in chapter 3, and a first fork (10,000) around level 63, still in chapter 3. The story bosses spawn by
  script, so the run never meets them and their 250 apiece comes on top. The Pupil's charms (Armors 139-142, +50% to
  +400% AP, crafted at Accessorizing) multiply all of it for a player who makes them. Kill XP comes from
  J-Level-Flat's table, which ignores the row's exp and pays up to 1,000 for a foe fifteen levels up, while AP per
  kill caps at 2x; chapter 2's crowd sits around level 25, so levels 10 to 20 go by for about 200 AP. Jerald's time
  frame, chapter 1, is when the trunk holds 0 to about 750 AP. The costs above stand but not the reason given for
  them: AP doesn't run in parallel here.
  J-Classes-Aptitude runs with `buy-class-skills` on, so a class banks its own AP and masters once every skill it
  sells is bought, which costs the sum of its rows: 3,250 for the Strategist and the Debilitator, 2,500 for Fate,
  10,000 for each fork, and 79,000 for all ten of Rupert's classes.

| Trunk | id | Forks (id) |
|---|---:|---|
| Fucking Oni | 2 | Raving Lunatic (3), Painbringer (4) |
| "Quicksilver" | 5 | Just Enough (6), Try-Hard (7), Contemptuous (8) |
| Medick | 9 | Orbiter (10), Malpractician (11) |
| Strategist | 14 | Lavos (15), Melufa (16), The Architect (17) |
| Debilitator | 18 | Methodical Dismantler (19), Equilibrium (20) |
| Fate | 21 | RNGesus (22), Hexagonal (23) |

The capstones are Transcendent (12) and Omniscient (24).

## Jerald's half

**Decided (2026-11-06): approved as a set. "Jerald though? Gold."** Cecil was Jeremy's pick. Peter and
Silver and Kayla came with the sketches, picked because they can't vanish mid-game the way Viktor or
Vanderslop can. The scenes below are the approved draft, word for word.

### Fucking Oni: Cecil, the city guard

Cecil stands in the Metal Petal (`Map032`, SE Raevula).

```text
Jerald: WHO THE FUCK IS CALLING ME A FUCKING ONI?
Cecil:  ...it was me. Are you free Tuesday?
```

**Raving Lunatic.** 40 Cave Bats down the hole on Cecil's street (`Map021` ev17, which drops into `Map134`
Blue Skies).

```text
Cecil:  They're all dead. Why is he still running?
Rupert: He hasn't noticed.
Cecil:  That man is a raving lunatic.
```

**Painbringer.** One Treant. Its Ironbark passive only comes back after 3 seconds without a hit, so "keep
hitting it" is literally correct. Speakers aren't assigned yet.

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

**Just Enough.** A Bandit steals his pouch.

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

Then it's 1v1 with a Rust Bucket.

```text
Rupert: Forty-five seconds on a scarecrow. Try hard.
```

**Contemptuous.** Vanderslop's hired Bandits, with him yelling prices as they die.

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

**Orbiter.** Silver's training day at Bearcat Congregation. Jerald punts every bearcat before Silver lands
a hit.

```text
Silver: Whoa, he isn't letting anyone get close. What is HIS problem?
Rupert: The things going around him are the orbiters.
Jerald: I'M THE ORBITER.
```

**Malpractician.** A Rot Rat bites Silver and he turns purple. Jerald kills the rats and feeds him one. It
works.

```text
Kayla:  That is the worst malpractice I have ever seen.
Silver: Wow, you're a malpractician?!
Rupert: That isn't a word.
```

### Where each fight's enemy lives today

| Fork | Enemy (row) | Where it stands now |
|---|---|---|
| Raving Lunatic | Cave Bat (361) | `Map134` Blue Skies holds 2, at row level |
| Painbringer | Treant (331) | `Map162` Dreamy Expanse Core, 5 at row level |
| Just Enough, Contemptuous | Bandit (471) | 18 rooms at row level, `Map162` among them |
| Try-Hard | Rust Bucket (141) | the Mines Ground (`Map344` to `Map352`), levels 5 to 9 |
| Orbiter | Bearcat (351) | `Map18` Bearcat Congregation, 4 at level 3 |
| Malpractician | Rot Rat (381) | `Map47` Dungeon's Breadth and `Map53` Northwestern Depths, 3 each at row level |

## Rupert's half

### Lavos (15)

**Direction (Jeremy):** something he declares after saving someone in Volcanis Grotto, "since it's a fiery
place."

**Superseded (2026-12-13):** Volcanis runs about level 39 to 43, some thirty levels after a one-class player
finishes the trunk, and the 12-13 direction above puts Rupert's forks in Jerald's time frame. The Volcanis rescue
below is out.

**Decided (2026-12-13): Rupert burns mushrooms for Alice.** He walks up to Alice, the Withered Thorn's alchemy
acolyte, and tells her he is Lavos, before the quest has unlocked it. Then he burns down 20 Fungrowths (row 311,
levels 10 to 12, all over the Forest of Dreams), which take double damage from fire, the only foe around that level
that does. One Slay step, then he reports back to an alchemist who has just heard a man brag about incinerating a
forest's worth of ingredients. Jeremy: "Yes Lavos burning mushrooms". The Fungrowths are also Equilibrium's proposed
Entropy half; two of Jerald's forks already share the Bandit.

**Proposed (2026-11-06), waiting on Jeremy's read:** Volcanis is the one place Jerald is useless. He's weak
to heat and complains the whole way through, so it's Rupert's moment. The someone is Leo, who the main story
already rescues once in the Forlorn Basin, and whose shipped line is "Can you folks not treat me like I'm
some kind of side character or something?!"

```text
Jerald: IT'S SO FUCKING HOT.
Leo:    What ARE you?!
Rupert: I am Lavos.
Jerald: You're WHO?
```

**Open:** what Leo needs saving from.

### Methodical Dismantler (19)

**Direction (Jeremy):** "something that happens as a result of… deconstructing robots somewhere."

**Decided (2026-12-13): the robots stay, and the audience is the bandito.** Rupert takes apart the Mines' security
Bots (row 521, level 12) and lays the parts out on the bandito's table. The objective is their drops, not their deaths:
"Not just 'kill 20' but 'get 20 of their drops'." A spar with the bandito himself was turned down as far more work.
The Difficulty Lord below is out as the audience. The Bot drops four parts at 30% and 20% each (Vague Memory, Dead
Cell, Bent Plate, Clogged Radiator), with a 5% rarer twin of each. The five spots are all on the Pearl Salt Mines'
Basement Level (`Map046` ev74 and ev75, `Map047`, `Map051`, `Map142`), each `<level:12>`.

**Open:** which parts count toward the 20. Every Bot spot carries `<enemyIds:[521,522,523,524,525]>`, so it can
roll a Terminal, Mainframe, Supercomputer or Singularity instead. A Terminal drops the same four parts and more; a
Mainframe or bigger drops only the higher tiers.

**Proposed (2026-11-06), waiting on Jeremy's read:** the thread is already in the game and nothing pulls it.
At the Metal Petal (`Map032` ev1) Rupert asks "How many OTHER robots are on it? And who put them here?", and
no map or common event ever follows up. Five security Bots (row 521) stand in the Mines Basement at level 12
(`Map46` x2, `Map47`, `Map51`, `Map142`). Rupert takes them apart to find out, then lays the pieces out in
neat rows in front of the Difficulty Lord (`Map238`), whose shipped line is `ROLE AS DIFFICULTY LORD ENGAGED.`

```text
DIFFICULTY LORD: ROLE AS METHODICAL DISMANTLER ENGAGED.
Jerald:          I don't think that's a compliment.
```

The Difficulty Lord's own title is one it assigned itself ([the lap doc](./tutorial-lap-lords.md)), the same
habit as Rupert. More of the robot line waits further on: Terminals (`Map149`, `Map150`), a Mainframe
(`Map271`), and !Segfault on Lakeside Road.

**Open:** everywhere else Rupert names himself, and here the machine says it. Whether it's echoing him is
undecided.

### Equilibrium (20)

**Decided (2026-12-13): two even kill counts, reported to the bandito.** Rupert decides some corner of the field is
out of balance and fixes it: exactly 10 of one creature and exactly 10 of another from the same zone, two Slay
steps. Then he walks back into the inn and reports the tally to the bandito as if he'd done the man a favor, and the
bandito answers with the first line he already ships with (`Map028` ev7): "What the fuck is your problem?" Jeremy:
"Lmao that is ridiculous but fitting- perfectly balanced number of kills as the balanced world intended."

**Proposed (2026-12-13), not yet confirmed:** Dryads (row 321, level 11) for Life and Fungrowths (row 311, levels
10 to 12) for Entropy, the two equations Rebalance switches between. Both are all over the Forest of Dreams, well
over a hundred of each. The first pitch, Will 'o' Wisps and Polliwogs on the Mines' Ground Level, sat at levels 7
and 8, too low for a one-class player who masters the trunk around level 10. That figure came from the AP math the
recalculation under How a fork unlocks corrected: on the tiers, the trunk masters around level 29 to 32, so this
pair's levels need a second look too.

### Melufa (16), The Architect (17), RNGesus (22), Hexagonal (23)

**Open.** Each needs a happening: what Rupert does to prove himself to his trunk's victim (see The shape).

### Rupert's pointer

**Open.** The first shape had a pointer quest for each of them. Whether Rupert's is Amy too, and what it
says to someone who names himself, isn't settled.

## The capstones

**Decided (2026-11-06):** Transcendent and Omniscient "will just auto-unlock, unless you can think of a
stylish way to unlock them."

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

**Spelling (2026-11-26):** Classes row 12 and the capstone lines in `content-complete.md` read Transcendent, under
Jeremy's standing call to fix typos unless they are clearly on purpose; "Transcendant" was the old row name.

## Retired

- "A trainer offers a quest", the old unlock plan: superseded by the shape above.
- Rupert putting up flyers, and the Skeptical Man judging Rupert's names: both retired 2026-11-06. Don't
  bring them back.

## What's left

1. **Rupert's other five forks** need places and happenings.
2. **Rupert's pointer.**
3. **When Jerald's pointer fires.** Not on mastery (see the AP math above). One candidate, proposed: Amy's own
   doc already has her flagging the duo down once `main-003` sets the town buzzing.
4. ~~**Per trunk or per fork**~~ **settled 2026-11-22: per trunk** (see The shape).
5. **Try-Hard is a 1v1, so Rupert has to sit out,** and no shipped event ever removes a party member.
6. **Contemptuous needs Vanderslop rich and outside the inn, and `richpoor-007` ends both.** A player who got
   that far in his chain first needs a fallback.
7. **The fights sit at chapter 1 levels, so a late arrival stomps them.** Painbringer suffers most, since it's
   meant to be long. The Crossroads' sw44 pages are the precedent for levelling enemies to the player.
8. **40 Cave Bats means spawning:** `Map134` holds 2 today.
9. **Painbringer and Just Enough don't have the moment yet where someone says the name.** Every other Jerald
   fork does.
10. ~~**Lavos lands late.**~~ **settled 2026-12-13:** Rupert's forks share Jerald's time frame, so Volcanis is
    out.
11. **Orbiter is the same premise as `silverkayla-001` Training Montage,** where Silver asks the duo for coaching
    and it goes catastrophically ([their doc](./SW-raevula/adventurous-duo.md)). One scene or two?
12. **`story-canon.md` puts fork unlocks in chapter 4.** Its LOCKED phase intent for that chapter says "forks
    unlock via Raevula NPC questlines". Meanwhile a one-class player masters a trunk around level 10, these
    fights sit at chapter 1 levels, and reaching level 50 without a fork is meant to be a choice. One of them
    has to give.

## Canon rails

- The party is exactly Jerald and Rupert.
- Cecil calling Jerald a raving lunatic already lands on canon: RL is the alter-ego Jerald fused with
  ([story canon](../story-canon.md)). Let the name land and leave it there; the RL-uncage proposal was
  rejected on 2026-07-24, so RL stays light.
- Kore's death stays lost by decision ([origins](../origins-the-roleplay.md)): never named, never filled in.
- Melissa and Angela never appear.

## Docs that will need to agree once this settles

- `docs/content-complete.md`: the six fork quest lines and the three capstone lines. (Its per trunk or per
  fork question is ticked: per trunk.)
- `docs/story-canon.md`, chapter 4's phase intent, if fork unlocks land earlier (item 12).
- `docs/classes/main.md`, `quests/main.md` and the four giver docs (Amy, Cecil, Peter, Silver and Kayla) only
  point here. Keep the detail in this doc so there's one copy to update.
