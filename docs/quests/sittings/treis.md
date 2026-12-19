# Sitting one-pager: Treis (`treis-001` to `treis-003`, and the unwritten `treis-004`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [scientist.md](../NE-raevula/scientist.md).
Scaffold: Map029 "Comfy Embrace" ev7 `quests: treis`. Prepared 2026-12-11.

**The sitting ran 2026-12-17 to 12-18, and the line's open calls are answered.** It was built from his scenes,
played through in a hidden copy of the game, and written on 2026-12-18, onto the throne he painted for her that day. The questline as built, including his answers, lives in [scientist.md](../NE-raevula/scientist.md). In short:
- Three quests: `treis-001` "The Luxurious Embrace" (lv 55, ch3), `treis-002` "An Important Subset" (lv 55, ch3)
  and `treis-003` "Omniwatts" (lv 95, ch4). The lab trilogy, its ore and lumber choices, the "invent" unlock and
  `treis-004` are cut.
- She takes the room down the hall instead. Yelena deals with the knight squatting in it, and Treis is already on
  its gilded throne when the duo come up.
- Rupert picks three books from the Guard Station's archives in the Fallen Kingdom, and she pays the duo back with
  the Obliterator, a blender for their cookbook.
- A crafted Mobius Matrix gets her a new compute source, and she hands back the Voltage Baton she made on the side.
- The scaffold is gone.
- Left as they were, never picked up: CE111 "learning with treis" (call 7, still a stub nothing calls and a TODO in
  `content-complete.md`), the two inn-menu slips (call 9), and the About section's crash story against her shipped
  intro (call 8). The baton half of call 8 follows the data now.

## 1. The giver

- **Treis, the stranded inventor** (pronounced "trace", per story-canon). Real events: Map029 "Comfy Embrace" ev1
  "treis" at (20,5), sprite `$Actor4_mvt-7`, face `Actor4_mvt` 7, name box "Treis". Its p1 (sw75 "enable "bombs"")
  is her inn menu; p2 (sw82 "aqualock joined") is the Aqualock scene, which sets sw86 "chapter 3 begins"; p3 (sw86)
  is empty, so she is gone from the inn from chapter 3 on. Map031 "Main Bar Area" ev2 "treis" at (18,6) is her
  chapter 1 cameo at the Red Baron, name box "Lady in lab coat", empty from sw17 "escaped mines". On the road she has
  events on eight story maps (Map176 to Map284, section 2) and three common events: CE110 "chatting up treis", CE111
  "learning with treis" (called by nothing) and CE112 "trading for bombs".
- **Who she is, per the doc (drafted in planning, so unconfirmed until he says):** "apparently crashlanded onto this
  planet while on some sort of space exploration mission. Her crew all died on landing, while somehow she survived
  unphased. She is a bossy sort of individual. She will tell the player and team where to go and what to do for the
  first few chapters of the story, but later ends up just accepting her fate and wanting to study the planet she
  crashlanded on." Also "an inventor and creates tools for the player as the main story progresses". Story-canon:
  "scientist-inventor; hates these two with the fire of a thousand suns; helps anyway". **The shipped intro tells it
  differently:** "My vessel was attacked a few weeks ago and my escape pod landed here on this planet." No shipped line
  mentions a crew.
- **In his words (2026-11-22):** "Treis is sass and spite, if anyone in the cast."
- **Her line touches three others:** the lab goes up on the vacant lot beside Amy (Map335), and Amy's chain "watches
  this construction live"; the Voltage Baton her `treis-004` builds is the Fortress courtyard's Treis gate, where one
  zap kills the Scrambler; and Cecil's night circuit (his scaffold p6, TODO only) wants "Treis at the pub".
- **When her quests open:** scaffold p2 says `GATE: sw147 (after the vampire) stands in for main-007 completed. Swap
  it if a better switch marks the Fallen Kingdom being done.` She isn't a giver until the Fallen Kingdom is done, the
  late-arrival exception to his rule (Settled, 11-20). `002` and `003` each open as the one before ends. As built, the
  clone (ev7 at (20,3)) is the only Treis at the inn after sw147, since ev1 has nothing past sw86. After `003`, per
  p1's note, "her questgiving moves to the lab on the vacant lot in the North Section (Map335)."

## 2. Her shipped lines (the voice sample)

She is main story from chapter 2 into chapter 3: nine scenes and three common events, about 1,100 lines counting the
duo. Below: her intro's core, her inn and pub events in full, her two menus, and her own lines from each later scene.
`\N[1]` is Jerald and `\N[2]` is Rupert; `(...)` marks a cut.

```
--- Map176 "Southern Exit (flooded)" ev3 "story: meet treis" p1 ("Watch story."), excerpts
\N[2]:
    \pop[e4]Hey maybe it's this \C[1]lady in a
    labcoat\C[0] over here!
?????:
    \pop[e1]What are you two babbling about here now?
\N[2]:
    \pop[e4]Aren't you the next story device?
(...)
?????:
    \pop[e1]That was you wandering buffoons?!
(...)
Treis:
    \pop[e1]I am \C[1]Treis\C[0].\.
    I'm a mechanical engineer- aka inventor.
\N[2]:
    \pop[e4]A mechanical engineer?\.
    On this planet?\.
    So you're not from here either.
Treis:
    \pop[e1]Ahh,\. that would be correct.\.
    I am indeed a \C[1]human\C[0],\.
    just like you \C[2]\N[2]\C[0].
Treis:
    \pop[e1]My vessel was attacked \C[1]a few weeks ago\C[0]
    and my escape pod landed here on this planet.\.
    I wandered around until I made it to \C[1]Raevula\C[0]
    over there to the \C[2]west\C[0].
Treis:
    \pop[e1]I recall hearing a mess of whispers
    about you two when you first arrived, I was
    actually at the bar when you two showed up,\.
    but left to investigate this so-called \C[1]Erocia Kingdom\C[0].
(... the duo complain about tool gates; she explains the water entity ...)
\N[1]:
    \pop[a1]I'm pretty sure of all the work she
    just asked us to do,\. no where did she mention
    free recipes or anything related to JAFTING, \N[2].
\N[2]:
    \pop[e4]I didn't hear anything about any of that
    either,\. \N[1].
Treis:
    \pop[e1]What are you two buffoons blabbering about now?\.

    Recipes?\.
    JAFTING?
\N[2]:
    \pop[e4]Oh, yeah its not that we can't do what you asked...\.
    We are just \C[2]strongly motivated\C[0] by material things.\.
    Such as \C[1]recipes to craft new stuff\C[0],
    or \C[2]tools to access new areas\C[0]\..\..\..
Treis:
    \pop[e1]Ahh, yes.\.
    I had almost forgotten.
(no name):
    \C[6]Treis hands you a bag of what appear to be classic,
    right-out-of-a-video-game-style bombs\..\..\..
    fuse and all!\.\. \C[2]20 of them!\C[0]
(... how the bombs work ...)
\N[1]:
    \pop[a1]What if we run out because we were excitedly
    planting bombs everywhere?!
Treis:
    \pop[e1]\..\..\..\.
    Well,\. I'll wait in \C[3]Raevula\C[0] then,\.
    and if you run out, I can make some more bombs-\.\.
    for a price.
(...)
Treis:
    \pop[e1]I'll be \C[1]renting a room in the \C[6]Comfy Bear\C[1]
    in \C[3]Raevula\C[0].\.\.

    So you can find me there.
Treis:
    \pop[e1]Good luck!\.
    You'll need it!

    Buffoons...
```

```
--- Map029 "Comfy Embrace" ev1 "treis" p1 (sw75 "enable "bombs""), her inn menu
Treis:
    \pop[self]Ahh, the wandering buffoons return.
Treis:
    \pop[self]What are you here for?
(choice: What's the latest? | I need more bombs. | Nvm.)
(picked "What's the latest?")  -> CE110
(picked "I need more bombs.")  -> CE110 (not CE112; open call 9)
(picked "Nvm.")
Treis:
    \pop[self]Come back here when you're done with
    that pesky \C[1]water entity\C[0].

--- Map029 "Comfy Embrace" ev1 "treis" p2 (sw82 "aqualock joined"), staging commands cut
Treis:
    \pop[self]So the wandering buffoons return.
\N[1]:
    \pop[a1]Yeah,\. just had to go wallop a deity again,\. no big deal.
Treis:
    \pop[self]Ahh, you finally dealt with the \C[1]water entity\C[0]!\.
    Thank goodness, I was starting to think you guys flaked out and
    died on me.
\N[2]:
    \pop[e4]You could at least pretend you were concerned
    for our well-being...
Treis:
    \pop[self]It would be deception if I feigned such,\.
    and you know this.
Treis:
    \pop[self]Now onto business.
Treis:
    \pop[self]With the \C[1]water entity\C[0] taken care of\..\..\..

    Hold on,\. is \_that\_ the \C[1]water entity\C[0]
    that was causing the flooding across the land?!
Treis:
    \pop[self]What a fascinating speciman! 😍
\C[23]Aqualock\C[0]:
    \pop[e5]You bet I'm a fine ass speciman! 😘
\N[2]:
    \pop[e4]Okay that is a little weird.
Treis:
    \pop[self]But we have business to attend to.\.
    I will study you at a later date.
Treis:
    \pop[self]Now that the water levels have receded in various places across
    this continent,\. we should be able to make our way across the
    land bridge that connects to the \C[3]Erocia Kingdom Proper\C[0].
\N[1]:
    \pop[a1]Finally!\.
    Back on track with plot progression!
Treis:
    \pop[self]Since the land is laden with monsters,
    \C[1]I'll wait for you where we met initially-
    where the bridge was flooded\C[0].
\N[2]:
    \pop[e4]Since the water has come down a bit in level,
    we should be able to get there a lot easier
    than through the \C[2]Outer Cliffs\C[0].
\N[2]:
    \pop[e4]Why don't we head back towards \C[1]the intro dungeon\C[0]
    where this all began and take it from there?
(sets sw86 "chapter 3 begins"; progresses main-005 and main-006)

--- Map031 "Main Bar Area" ev2 "treis" p1 (no conditions; empty from sw17)
Lady in lab coat:
    \pop[self]What a strange place this land is.\.
    It is as if the materials on this planet don't even
    obey the laws of physics...
```

```
--- CE110 "chatting up treis" (two separate checks, not an if/else)
(if switch 82 "aqualock joined" is off)
  Treis:
      \pop[self]The latest?\.
      What do you mean?
  \N[1]:
      \pop[a1]You know,\. like,\. give me a status update
      on the happenings of you at this point in the story.
  Treis:
      \pop[self]Uhh,\. seems kind of strange of a thing
      to ask from a stranger...
  Treis:
      \pop[self]And you also know the answer to that?!\.
      I'm stuck waiting for you two to stop lolligagging and go
      \C[2]take care of that \C[1]water entity\C[2] in the basin\C[0].
  Treis:
      \pop[self]buffoons...
(if switch 132 "enter the castle" is off)
  Treis:
      \pop[self]What is with you two asking such bizarre questions?
  \N[1]:
      \pop[a1]Sometimes we get a little bored of just chopping
      up monsters,\. and want to give the player a little
      extra flavor dialogue ya know?
  Treis:
      \pop[self]Well maybe you two should at least try to make
      your way into the Courtyard?\.\. From what I've seen
      of the gates on this castle,\. \C[2]they all look like
      they need some sort of Keycard or something\C[0].
  Treis:
      \pop[self]I bet \C[2]the guard's office is probably a great
      place to start if you need one\C[0].
  \N[1]:
      \pop[a1]I'll also take hints,\. too!
  Treis:
      \pop[self]Buffoons...

--- CE112 "trading for bombs" (reached only from the Fallen Kingdom menu below)
\N[1]:
    \pop[a1]Yeah,\. we need some more bombs.
(if self switch A is off, the first time only)
  Treis:
      \pop[self]I figured that was the case.
  Treis:
      \pop[self]Fortunately for you, I found a pretty easy way
      to spin up another batch of \Item[122] x20 for ya.
  Treis:
      \pop[self]It turns out that the local fauna and some decomposed nature
      were all it took to get explosive reactions from matter on
      this planet.\. Not gonna lie,\. that does concern me a bit,\.
      but it means you can easily get me the materials.
  \N[2]:
      \pop[a2]Jackpot!
  Treis:
      \pop[self]No kidding.
Treis:
    \pop[self]Give me \Armor[361] x10 and \Armor[321] x10.\.
    And \C[6]2500G\C[0].\.
    I'll work my \C[1]inventor's magic\C[0] and transmutate them
    into some \Item[122] x20 for you.
(short of Tough Roots, Busted Talons or gold: one "Looks like ya don't have..." line each, and a duo quip)
  Treis:
      \pop[a1]How do you even know how much fucking money we
      have on us without us even saying a word about it?
(the line above wears Treis's name box but bubbles on Jerald, a1)
(picked "Hand over the materials.")
  Treis:
      \pop[self]And here's your \Item[122] x20.
  \N[1]:
      \pop[a1]So fast!
(picked "Changed my mind.")
  Treis:
      \pop[self]I guess if you value those \Armor[321] so much...
  Treis:
      \pop[self]Suit yourself.

--- Map258 "Onto the Kingdom" ev7 "treis" p1 (sw132 "enter the castle"); her lines here have no name box
(no name):
    \pop[self]Yes?\.
    What do you buffoons want?
(choice: What's the latest? | We need more bombs. | Heal us! | Jk.)
(picked "Heal us!")
  (no name):
      \pop[a1]We are feeling a bit flimsy.\.
      Mind lending us a hand in the healing department?\.
      We're too lazy to eat food right now.
  (no name):
      \pop[self]Pathetic.
  (no name):
      \pop[self]\C[1]Treis\C[6] JABS you with a syringe.
  (no name):
      \pop[self]\C[1]You and your allies are fully healed!\C[0]
  (no name):
      \pop[a2]Hey,\. free heal!
```

Her own lines from the rest of the road, in story order:

```
--- Map212 "Southern Exit" ev3 "story: bridge is back"
    \pop[e1](After you buffoons clear the way
    of all the lethal traps and monsters...)
    \pop[e1]What are you waiting for?\.
    \C[1]Erocia Kingdom\C[0] awaits!
    (For you to clear this bridge
    so I can cross and resume my research).
--- Map217 "Northern Exit" ev1 "treis"
    \pop[self]You guys really travel leisurely when
    your own lives aren't on the line, don't you?
    \pop[self]Irrelevant RPG details.\.
    Come on, supposedly \C[3]Erocia Kingdom\C[0] proper
    is just ahead.
--- Map249 "Backroom" ev2 "story: snake rope" (she hands over the Snake Rope)
    \pop[e1]Could you guys have taken any longer?
    \pop[e1]No!\.
    Go deal with that
    \.\_thing\_\.
    out there first!
--- Map246 "The Bellows" ev41 "story: post-boss" (the Node Junction hook)
    \pop[e40]Fortunately, magical statues aren't good at
    supressing sound,\. and I was able to hear all about
    this unusual device you call \C[6]"Node Junction"\C[0].
    \pop[e40]I think at some point in the near future,\.
    when you have time at least,\. I'd like to offer
    my services of researching your \C[6]"Node Junction"\C[0]
    devices.
    \pop[e40]I mean exactly that.
    \pop[e40]But we'll talk about it later when we're not
    standing inside a giant volcanic cavern.
    \pop[e40]For non-combat-ready humans like myself,
    \C[10]this is a VERY hot location.
--- Map240 "Southern Way" ev22 "story: north to the kingdom" (her walk-off's move route sets sw131; #2, 12-11)
    \pop[e17]Come along you miserable buffoons.
--- Map258 "Onto the Kingdom" ev4 "story: looks a bit busted"
    \pop[e6]I will wait safely outside of this
    \C[2]Fallen Kingdom\C[0] for your return.
    \pop[e6]Quite the opposite.\.
    If you buffoons find yourself wounded,\. just come
    find me and I'll give you a dose of my \C[1]special medicine\C[0].
--- Map284 "Throne Room" ev35 "post-boss" (her last scene before sw147)
    \pop[e29]So you buffoons managed to do something
    actually impressive.
    \pop[e29]You two may be selfish,\. but you don't
    appear to actually have malicious intent.
    \pop[e29]The king \_was a vampire?!\_
    \pop[e29]No end of surprises to encounter on
    this forsaken shit hole of a planet\..\..\..
```

Searched every map, common event and troop for: her sprite and face (`Actor4_mvt` 7) and the name "Treis". Her clone
(ev7) holds no lines yet, and nothing in her last scene says where she goes after the throne room.

Her voice, for the sitting: "buffoons" in nearly every scene; blunt to the point of rudeness ("It would be deception
if I feigned such"); curious the moment something is new ("What a fascinating speciman!"); bossy, and quietly
generous anyway (free heals, bombs at cost, "special medicine").

## 3. The quests

Icon 227 (a wrench) on all three. Every objective is talk-only (`Indiscriminate`) and hidden by default. `treis-004`
is not in `config.quest.json`.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing by config. The
  ores, the lumber and the toolset bill are all CONTENT NEEDED, and the lab is OFF-SITE. Her levels (65, 66 and 68,
  chapter 3) sit above the Fallen Kingdom's band (49-55), which is where she becomes a giver.
- **Built in the clone so far:** the quest plumbing, and the Obliterator (item 106) granted on `003`'s last beat.

### `treis-001` "A Foundation" (lv 65, tag ch3)

- Hint before it opens: "Treis is tired of living out of an inn room."
- Overview: "Stuck on this planet indefinitely while you lot fuck around with whatever it is you're doing, Treis wants
  a proper place to study it. Step one of building a lab: foundational minerals, delivered to the vacant lot where that
  nature-lover used to live."
- Objective 0, "The scientist has decided she's staying, and staying requires a lab." Hint: "Hear out Treis's plans
  for a laboratory." Active log: "The scientist wants a lab, and apparently you're the construction crew." Done log:
  "One vacant lot, one bossy scientist, one very long shopping list."
- Objective 1, "Different ores make for different foundations- the choice will define the look." Hint: "Gather
  foundational minerals for the lab- your choice of ore decides the look." Active log: "Different ores, different
  foundation- choose with your heart. Or your inventory." Done log: "A pile of ore, delivered. Somehow that's a
  foundation now."
- Objective 2, "How one woman turned loose ore into a level foundation overnight is not a question worth asking."
  Hint: "Check out the newly laid foundation on the vacant lot." Active log: "How does a pile of rocks become a level
  foundation overnight? Don't ask." Done log: "It's better not to ask. It's ALWAYS better not to ask."
- Scaffold p2 (unlock on sw147; objective 0 completes on this talk). TODO dialogue: the overview.
- Scaffold p3 (objective 1). TODO dialogue: "Different ores make for different foundations- the choice will define the
  look." **CONTENT NEEDED:** "the ore CHOICE list (which ores qualify). A Show Choices here should record the pick, and
  the pick decides the foundation's look. Indiscriminate by design."
- Scaffold p4 (objective 2). TODO dialogue: "How one woman turned loose ore into a level foundation overnight is not a
  question worth asking." **OFF-SITE / CONTENT NEEDED:** "the foundation laid on the vacant lot in the North Section
  (Map335, beside Amy). Construction stages want to be visible states, not one flip; Amy's chain watches them live."

### `treis-002` "Structural Integrity" (lv 66, tag ch3)

- Hint before it opens: blank.
- Overview: "The foundation exists, in defiance of several laws of engineering. Treis's next demand: lumber. One can
  only assume an actual building is the goal."
- Objective 0, "The next phase of construction requires wood, and you require instructions." Hint: "Get the lumber
  requirements from Treis." Active log: "She wants lumber now. The building is apparently happening." Done log:
  "Requirements received, with exactly zero explanation of method."
- Objective 1, "Different lumber makes for a different lab- the choice will define the building." Hint: "Gather lumber
  for the lab- your choice will define the building's look." Active log: "Different lumber, different lab- pick
  whatever suits the future of science." Done log: "That's a lot of wood for one bossy scientist."
- Objective 2, "As if overnight, the building was built." Hint: "Visit the completed structure." Active log: "There's
  just... a whole building there now." Done log: "Science doesn't wait for carpenters, apparently."
- Scaffold p5 (unlock, once `treis-001` is complete). TODO dialogue: the overview.
- Scaffold p6 (objective 1). TODO dialogue: "Different lumber makes for a different lab- the choice will define the
  building." **CONTENT NEEDED:** "the lumber CHOICE list; the pick decides the building's look."
- Scaffold p7 (objective 2). TODO dialogue: "As if overnight, the building was built." **OFF-SITE / CONTENT NEEDED:**
  "the completed structure on the lot, and it becomes accessible to the player."

### `treis-003` "A Technical Suite" (lv 68, tag ch3)

- Hint before it opens: blank.
- Overview: "The lab stands. Now Treis needs her toolset rebuilt- ores and crafting materials, transformed by means
  better left uninvestigated into precision instruments. Your reward for all the hauling: access to her 'invent'
  functionality."
- Objective 0, "One last list of materials, and the lab becomes operational." Hint: "Hear what Treis needs for her
  toolset." Active log: "A list of ores and materials- this is the LAST fetch trip. Probably." Done log: "The list is
  long. The list is non-negotiable."
- Objective 1, "Precision instruments, born from a pile of rocks." Hint: "Gather the ores and crafting materials for
  her instruments." Active log: "Logically the smith is doing the actual toolmaking... right? Better not to ask." Done
  log: "The pile has been delivered unto science."
- Objective 2, "The lab is complete, and its keeper has moved in for good." Hint: "Return to the lab and witness the
  technical suite." Active log: "Time to see what she built with all of that." Done log: "Invent functionality
  unlocked- JAFTING grows another limb. All future business happens at the lab."
- Scaffold p8 (unlock, once `treis-002` is complete). TODO dialogue: the overview.
- Scaffold p9 (objective 1). TODO dialogue: "Precision instruments, born from a pile of rocks." **CONTENT NEEDED:**
  "the ores and crafting materials for her toolset. Make this a Fetch (or several) once the bill is decided."
- Scaffold p10 (objective 2). TODO dialogue: "The lab is complete, and its keeper has moved in for good." **REWARD
  NEEDED:** "the "invent" JAFTING functionality unlocks. After this, her questgiving moves from the inn to the lab."
  Built: "REWARD: the obliterator. a whirling-blade cooking tool, the most 'she invented this' object in the game."
  (item 106 Obliterator +1).
- Scaffold p11 (chain complete): "She lives in the lab now; questgiving moved there."

### `treis-004` "The Voltage Baton" (unwritten)

- In the doc only: "Treis is the one who builds the Voltage Baton (`Items[124]`), the tool that "delivers a sudden but
  short-lived massive burst of electricity. Can overload nearby electronic devices and systems."" Still open, per the
  doc: "the quest itself; whether constructs take extra from it too (Jeremy: "maybe constructs, too?"); and the data,
  since no enemy answers to `tool-overload` yet".
- **Reality check:** the fight side is built. Enemy 602 "Scrambler" takes element 28 "tool-overload" at 11200% (an
  element-rate trait), and `content-complete.md` ticks "Grudj: the Treis gate, the baton's zap and the paralysis that
  never lands". What's missing is the quest that hands the baton over; as noted 11-16, the baton can't be had until
  `treis-004` exists. The hook is already shipped (the Bellows, above), and CE111 "learning with treis" is a one-line
  stub ("So what does the \C[3]Master Engineer Treis\C[0] have in store for us today?") that nothing calls.

**Markers on this line:** CONTENT NEEDED x5 (p3, p4, p6, p7, p9), two of them paired with OFF-SITE (p4, p7), and REWARD
NEEDED x1 (p10). The TBD ledger lists four: the ore and lumber choice lists with their looks, "the lab construction
stages on the vacant lot — Amy's chain watches this construction live", "the "invent" JAFTING unlock (003's payoff)
and moving her questgiving from inn to lab", and `004`. `content-complete.md` carries four open boxes: "`treis-003`:
the lab going up on the vacant lot in visible stages", "`treis-003`: the invention crafting unlock", "`treis-004`:
write the Voltage Baton quest and add it to the quest list" and "Learning with Treis: its event is still a TODO
(CE111)".

## 4. Settled

- **2026-08-14:** `treis-001` to `003` authored into `config.quest.json` (keys, titles, objectives, log lines). Quest
  data has no reward field, so rewards are granted by events.
- **2026-09-08, his gating doctrine:** switches for story gates, sw147 standing in for `main-007`.
- **2026-09-28, the cooking tools:** most become questline rewards; the Obliterator (106) sits on `003`'s last beat.
- **2026-10-25, `LOCKED` in story-canon, the tools:** "The **Voltage Baton** (`Items[124]`) is *invented* by Treis in
  her lab (`treis-004`). Magic and old from the man who studies old things, tech and new from the woman who builds
  things. Neither gates anything mandatory." In the doc, "What it is for" (`LOCKED`, the same day): "it is how her Node
  Junction research pays off in the final fight".
- **The Treis gate, `LOCKED (ratified + specced)` in story-canon, undated:** "her Node Junction research questline
  (seeded in the Bellows, `SHIPPED`) is the optional subplot that defangs the scramble". **How it is delivered,
  `LOCKED (Jeremy, 2026-10-25)`:** "the research ends in a tool, the **Voltage Baton** (`Items[124]`, `treis-004`).
  The scrambler machine in the courtyard is otherwise preposterous to defeat; one zap of the baton deals it ridiculous
  damage... and the baton does little to anything else." "The only tech in the world is what Grudj brought with him,
  so the one tool that speaks his language comes from the other stranded spacefarer."
- **2026-11-02, the townsfolk schedules:** raised and parked until after 1.0, with "an "away" page for story absences
  like Treis on the road" in the agreed shape. Her nights at the Red Baron wait on it.
- **2026-11-16, `LOCKED (Jeremy)`, superseding "never lands" and "3–5 seconds":** "the baton reduces nothing. *"It lets
  you oneshot the machine and you move on with your lives and never get blacked out at all (because no scramble can be
  casted if the machine is dead)."* So there is one fight, not a defanged variant; the questline's reward is the zap."
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!", with an exception the same evening: "except for I think the people that don't even show up until a
  later chapter". She is main story through chapters 2 and 3, so her pages wait on sw147.
- **2026-11-22, 08:23 and 08:33, the Wirestrippers aren't hers:** "locking those gear lines from the get go would be
  brutal- you should get them bright and early I think?" They went to Viskra's bench at `side-001`'s handover, so
  Treis hands out no crafting tool.
- **2026-11-22, 13:18 to 13:34, her voice:** "Treis is sass and spite, if anyone in the cast." And, about Viskra: "she
  is an apprentice afterall, not a bitch like treis."
- **2026-11-23:** his bubble rule for every line: "almost no chat dialogue should be bubble-free (if there is a person
  contextually saying the text, it should bubble)".
- **2026-12-04:** "ALL quests are available basically as soon as the character exists to give a quest." Her gate
  stays, because she doesn't exist as a giver until after the Fallen Kingdom.

## 5. Open calls (each with a default he can veto)

1. **Where she is after the Fallen Kingdom.** ev1 is empty from sw86, and her last scene (Map284 ev35) never sends her
   home; only the clone puts her back in the inn. Default: ev1 gets a page on sw147 (back in her rented room), and the
   clone's pages fold into it.
2. **Her nights at the Red Baron.** The doc and p1's note put her at the pub by night (Map031 ev2), but that event is
   her chapter 1 cameo, empty from sw17, and the schedules are parked until after 1.0. Default: no pub nights before
   1.0; the doc's night line and Cecil's "Treis at the pub" wait on the schedules.
3. **The ore and lumber choices (CONTENT NEEDED, p3 and p6).** Which qualify, and what each pick looks like. Default:
   three of each from what a chapter 3 player carries, the pick kept in one variable apiece, and each pick a different
   tile set over the lot.
4. **The lab on the lot (OFF-SITE / CONTENT NEEDED, p4 and p7).** "Construction stages want to be visible states, not
   one flip." Default: three stages over the vacant lot on Map335 (foundation after `001`, the building after `002`,
   lit and working after `003`), one small interior map that opens after `002`, and Amy's stage lines wired as each
   stage lands (the Amy page's default).
5. **Her toolset bill (CONTENT NEEDED, p9), and the levels.** Default: a real Fetch of chapter 3 ores and crafting
   materials, so `003`'s log counts them, with all three levels following what the bills ask rather than 65 to 68.
6. **"Invent" (REWARD NEEDED, p10).** "JAFTING grows another limb." Nothing in `docs/` designs it beyond the quest doc,
   the ledger and the checklist box. Default: the lab's workbench opens a crafting list of her own (gadgets), its
   recipes his call. Whether J-JAFTING can host a separate list is a plugin question this prep didn't open.
7. **`treis-004` and CE111.** The baton's quest isn't in the config, and CE111 is a stub nothing calls. The Bellows
   already promises the research ("I'd like to offer my services of researching your "Node Junction" devices.").
   Default: CE111 becomes her research talk at the lab, `treis-004` is its payoff, written at this sitting and added to
   the config, and constructs ("maybe constructs, too?") stay out unless he wants them.
8. **Doc lines the data has outgrown.** `scientist.md` says "no enemy answers to `tool-overload` yet", but the Scrambler
   (602) does; and its "crashlanded... Her crew all died on landing" is in no shipped line, where she says "My vessel
   was attacked a few weeks ago and my escape pod landed here". Default: the doc follows the data and her shipped
   intro.
9. **Two wiring slips in her menus (reported only).** At the inn, "I need more bombs." runs CE110, the chat, instead of
   CE112, so the bombs her intro offers "for a price" can only be bought at the Fallen Kingdom. And CE110's keycard
   hint plays only while sw132 "enter the castle" is off, so it plays at the inn and never at the castle, where her
   "What's the latest?" plays nothing. Default: point the inn's choice at CE112 and flip the hint's check, if he wants
   them in this sitting.
10. **Where the pages live.** The clone (ev7) stands at (20,3), two tiles above ev1 at (20,5), and the lab will need a
    Treis of its own. Default: keep the clone while writing, fold `001` to `003` into ev1, and give the lab its own
    event for `004` and after.

## 6. Questions to open the sitting

- **Personality:** his word is "sass and spite". The shipped Treis calls them buffoons in nearly every scene, won't
  feign concern, and still heals them for free. Once she decides she's staying, is she the same Treis with a lab, or
  does the lab soften her a notch?
- **Type:** the doc writes a construction comedy (bring rocks, "Don't ask", a building overnight) that ends in a
  gadget bench, and canon hangs the baton off her Node Junction research. Comedy fetch line, science line, or both,
  with `004` as the turn?
- **The duo:** they called her "the next story device", and Rupert asked her to at least "pretend you were concerned".
  Does she ever thank them, and does the lab change who is helping whom?
- **Her story:** who attacked her vessel, and does she know Grudj's tech when she sees it? How much of that does her
  line tell?
