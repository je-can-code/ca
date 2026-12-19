# Sitting one-pager: Leo (`leo-001` to `leo-002`, with `side-009` and the quest still missing between)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [alchemist-bard.md](../SW-raevula/alchemist-bard.md).
Scaffold: Map563 "TESTING: Unshipped Quests" ev8 `quests: leo`, parked there 2026-12-18 from Map034 "Backroom"
(the Withered Thorn) ev5 while the chain waits past 1.0.0. Prepared 2026-12-11.

## 1. The giver

- **Leo, the bard-turned-alchemist.** Real event: Map034 "Backroom" ev3 "leo the alchemist" at (27,12), sprite
  `$People3-7`, name box "Leo the Alchemist". p1 (sw40 "alchemist saved") introduces him and teaches alchemy (CE34,
  sw71 "enable "alchemy""); p2 (sw71) is an idle line; p3 (sw72 "read alchemy note") hands over the Graver (item 113)
  and opens `side-009` (sw73 "start journal hunt"); p4 (sw73) is his page exchange, with the rucksack the Aerie's
  bird stole (sw328 "named Beaks defeated") and six page reactions (CE190 to CE195 unlock the formulas). Map034 ev4
  "teleport to attic" at (6,2) has him call the duo back before sw71, then leads up to Map035 "Attic", where ev2 "note
  from bard master" at (10,9) is his master's farewell note.
- **Before the shop:** Map103 "Passage - 8boss" ev7 "alchemist" at (24,22), in the Forlorn Basin, "playing dead"
  (`$Damage2-5`) until the Sandy Pudding falls (sw39), then his rescue, where Jerald takes his ukelele (item 121).
  His name box there is "Alchemist".
- **Who he is, per the doc (drafted in planning, so unconfirmed until he says):** "Leonarado de Spillbert III — "but
  you can call me Leo." A bard who turned alchemist and, by his own cheerful admission, sucked at alchemy. His ukelele
  is the player's first tool (stolen, technically; he's decided not to press the point). His canon line is the thesis
  wearing a party hat: **"Can you folks not treat me like I'm some kind of side character or something?!"**" **The
  load-bearing fact:** "Leo studied under a legendary master — the world-famous alchemist whose farewell note sits in
  the Withered Thorn attic, who left for "a new world." That master is the **Sin of Pride**, waiting in Nimbus. Leo's
  personal chain and the ch4 main story are two halves of one arc: the student in the shadow, and what the shadow
  turned out to be." Reward family: **alchemy formulae**, "the Journal of Alchemy pages... and, capstone, his own
  original work."
- **His line touches three others:** Alice runs his counter, and `alice-002`'s post-Nimbus beat waits on his; Gloria's
  fight on Nimbus (Map380 "Throne of Glory", sw190 "gloria defeated") is the event his missing quest ends on; and the
  Aerie's named bird (Map369) carries his rucksack and the first journal page.
- **When his quests open:** scaffold p2 says `GATE: sw40 (alchemist saved) is the rescue, main-004. side-009 (the
  Journal of Alchemy pages) is already authored and anchors to his arc; nothing here touches it.` He arrives with the
  rescue, the late-arrival exception to his rule. As built, p4 opens `leo-002` the moment `leo-001` is complete, so the
  news of Pride's death can reach him before Nimbus, because the quest meant to sit between them (his 11-20 call)
  doesn't exist yet.

## 2. His shipped lines (the voice sample)

His rescue, his shop scenes and his page reactions, plus his master's note. `\N[1]` is Jerald and `\N[2]` is Rupert;
`(...)` marks a cut.

```
--- Map103 "Passage - 8boss" ev7 "alchemist" p1 (before the pudding falls)
Alchemist:
    \pop[self]Please adventurers!\.
    Save me!\.
    I am merely "playing dead" as they call it, to save myself
    while you go about defeating this... baddie!

--- Map103 "Passage - 8boss" ev7 "alchemist" p3 (sw39 "basin-pudding dead" & self A), the rescue
Alchemist:
    \pop[self]I thank you, adventurers!\.
    Had you stalled a moment longer, I would've been
    that slime's lunch!
\N[1]:
    \pop[a1]We have our reasons.
Alchemist:
    \pop[self]What is that supposed to mean?
\N[2]:
    \pop[e14]We heard you might have a tool for us.
Alchemist:
    \pop[self]A tool?
Alchemist:
    \pop[self]What are you two on about?\.
    I am a mere bard-turned-alchemist.\.
    My barding skills are...
    Well,\. they leave a bit to be desired according to some.
Alchemist:
    \pop[self]So I dabbled in the arts of alchemy
    when I heard one of my patrons at the bar
    talking about it in a drunken stupor one evening.
Alchemist:
    \pop[self]They said "I can be rich if I can just perfect this
    damn \C[31]Philosopher's Stone\C[0]!", and I knew I
    needed that for myself. Times were rough. I don't even
    know why I keep this stupid \Item[121] around anymore...
\N[2]:
    \pop[e14]Yup, this guy definitely has it.
    He has plot-progression written all over
    that entitled face of his.
(no name):
    \N[1] steps forward and yanks the \Item[121] out of the alchemist's hands.\|\^
Alchemist:
    \pop[self]Hey!
    That's my mine!\.
    What are you doing?
(...)
\N[1]:
    \pop[a1]\C[6]Tools\C[0] like this should not rest with random
    side characters like you.\.

    Sorry pal.
Alchemist:
    \pop[self]I\..\..\.. never knew the ukelele had such power...
Alchemist:
    \pop[self]It was a gift from my original master
    who taught me the ways of bardology.
Alchemist:
    \pop[self]He did leave me with a note though,\.
    one written in a language I've never seen before.
Alchemist:
    \pop[self]The note he left I keep at my cottage in the small village
    outside of Erocian Kingdom proper: \C[1]Raevula\C[0].
Alchemist:
    \pop[self]Next time you two are around,
    you are free to read it!\.

    Perhaps you mysterious adventurers might recognize the language.
Alchemist:
    \pop[self]I have traveled a lot in my time, but clearly not as much
    as you two have.\. Please.\. Keep it.\. Consider it a
    gift for saving my life from that deadly...\. thing.
(... the duo pick a way back up; sets sw40 ...)
```

```
--- Map034 "Backroom" ev3 "leo the alchemist" p1 (sw40 "alchemist saved")
Leo the Alchemist:
    \pop[self]Ahh,\. you two again!
    I'm glad I could properly make your acquaintance.\.
    My name is \C[4]Leonarado de Spillbert III\C[0],\.
    but you can call me \C[4]Leo\C[0].
Leo the Alchemist:
    \pop[self]I'm glad you two could make your way to my humble
    apothecary!\. Though as I mentioned in the caves,\. I'm
    no expert at alchemy and the likes, I have indeed dabbled
    in \C[2]the art of transmutation\C[0].
\N[1]:
    \pop[a1]Yeah thats all great and whatever,\. but didn't you say
    something about having some \C[1]note in a foreign language\C[0]
    or whatever?\. We're mostly here for that-\. and to learn
    your alchemy I guess.
Leo the Alchemist:
    \pop[self]"Learn my alchemy you guess"?\.
    What?\.
    Can you folks not treat me like I'm some kind of side
    character or something?!
\N[1]:  (sic: Jerald's name box, bubbling on Leo, self)
    \pop[self]But you are,\. obviously.
\N[1]:
    \pop[a1]Besides, alchemy is hard,\. and I'll leave the hard stuff
    to characters like you- I don't got time for that shit.
(... Rupert talks him into it; Jerald allows "exactly 8 recipes" ...)
Leo the Alchemist:
    \pop[self]8 recipes?\.
    Thats it?\.
    and JAFTING?!\.\.
    What nonsense are you two on about?!
\N[1]:
    \pop[a1]Just teach us the fuckin' recipes you pathetic side
    character who means nothing to the plot.\|\^
Leo the Alchemist:
    \pop[self]Yes very well then,\. I know just the recipes-\.\.
    since alchemy specializes in creating materials that
    are designed for \C[1]enhancing other things\C[0],\. I
    think this'll be right up your alley!
Leo the Alchemist:
    \pop[self]But most importantly-\.
    "recipes" associated with alchemy are more commonly known
    as a \C[5]formula\C[0],\. or \C[5]formulai\C[0] for
    their plural form.
(... the formula sheet, and what refined gems do ...)
Leo the Alchemist:
    \pop[self]I am tickled pink to hear of your excitement!
Leo the Alchemist:
    \pop[self]Please drop by any time you wish to discuss your alchemic
    findings with me!

--- Map034 "Backroom" ev4 "teleport to attic" p1 (before sw71)
Leo the Alchemist:
    \pop[e3]Oh come on now, at least greet me before you go parading
    around my home!
\N[1]:
    \pop[a1]I didn't even see him there.
\N[2]:
    \pop[a2]He really has no... presence.

--- Map034 "Backroom" ev3 "leo the alchemist" p3 (sw72 "read alchemy note")
\N[1]:
    \pop[a1]So we found that note you were talking about.\.
    Read it on your desk in the attic.
Leo the Alchemist:
    \pop[self]Oh, excellent!\. I knew you two adventurers would be
    my heroes!\.\. What did it say?
\N[1]:
    \pop[a1]It said it was a journal that had the recipe in it for
    that \C[27]Philosophy Stone\C[0] or whatever.\.\.\.\^
Leo the Alchemist:
    \pop[self]WHAT?!
(... the giant bird stole his backpack on the outer cliffs; it lives in the Negative Peaks ...)
\N[1]:
    \pop[a1]I called it,\. \N[2].
\N[1]:  (sic: Jerald's name box on Rupert's bubble, a2)
    \pop[a2]Damn.\.
    I really hoped this guy wasn't such a hopeless loser.
\N[1]:
    \pop[a1]We should've expected it,\. I mean look at him.\. Listen
    to the way he carries himself.\. Pathetic.
Leo the Alchemist:
    \pop[self]Umm,\. gentlemen, listen.\.
    I know I may not be the most reliable of sorts,\. but I
    promise if you help me,\. \C[17]I'll definitely make it
    worth your while\C[0]!
Leo the Alchemist:
    \pop[self]I know it is a bit of an imposition that you find and also
    read to me the notes of my very own journal, but I'll give
    you my formulai in exchange for this effort!
(... "formulaiiiii~" ...)
Leo the Alchemist:
    \pop[self]...\.
    Are you two okay?
(...)
(no name):
    \C[6]Leo fishes a \item[113]\C[6] out of a drawer and hands it over.\C[0]
Leo the Alchemist:
    \pop[self]Great,\. so I'll be right here!\. I won't move an inch!!!
```

```
--- Map034 "Backroom" ev3 "leo the alchemist" p4 (sw73 "start journal hunt"), his page exchange
(once Beaks is down, the first time)
  Leo the Alchemist:
      \pop[self]Is that...\. is that my rucksack?!
  (...)
  Leo the Alchemist:
      \pop[self]That wretched bird!\. It made off with this the same
      day it scattered her journal.\. Oh,\. thank you!
  (...)
  Leo the Alchemist:
      \pop[self]Well,\. don't just stand there!\. Read it to me!
(menu: Whats the latest? | I've got new pages. | Jk.)
  Leo the Alchemist:
      \pop[self]Considering I have not moved even once from this
      spot since you left, nothing of note has changed.
  Leo the Alchemist:
      \pop[self]I guess I have to use the lavatory...
  \N[2]:
      \pop[a2]Pathetic.
(each page, read aloud to him)
  page 1:
      \pop[self]Oh...\. oh my.\. That's her hand.\. I'd know those
      sweeping sevens anywhere- she crossed them like she
      was striking a rival off a list.
  page 2:
      \pop[self]Ha!\. Listen to that:\. she skips three whole steps,
      as if anyone reading should simply keep up.\.
      She never once wrote for anyone slower than herself.
  page 3:
      \pop[self]Hmm.\. Not a single name in the margins.\. Not one.\.
      ...that trick with the elemental glyphs?\.
      That one was mine,\. actually.\. Huh.
  page 4:
      \pop[self]"The next world will be worthy of me."\.
      She wrote that like a promotion she was owed.\.
      She always did talk about leaving.
  page 5:
      \pop[self]"Perfection is the only acceptable failure."\.
      Underlined.\. Twice.\.
      ...well.\. That explains why nothing I made was enough.
  page 6:
      \pop[self]And here it is...\. the \C[27]Philosopher's Stone\C[0].\.
      Her masterwork.\. She wrote down how to make it,\.
      and never once what she wanted it for.
  (empty-handed)
      \pop[self]...\. Your hands are empty,\. friends.\.
      I may be hopeful,\. but I'm not blind.
```

```
--- Map035 "Attic" ev2 "note from bard master" p1 (sets sw72), the master's voice
Bard Master:
    My darling pupil, the time has come for me to move on and
    get off this stupid rock.
Bard Master:
    The musical adventures I have gone on have been finally
    recognized world-wide, so naturally, the next step is to
    find a new world.
Bard Master:
    However, do not think for a moment that your master has
    not watched you and your dabblings! I know the woes and
    pains of not having money, it fucking sucks, but never
    fear, your master is here to help.
Bard Master:
    Because I'm an absolutely brilliant individual, I did a
    small amount of research on the side and was able to
    successfully deduce the recipe for your \C[27]legendary
    philosophy stone\C[0].
Bard Master:
    All you need to do is \C[1]turn the page of this journal,
    and the recipe should be available\C[0] along with all
    necessary ingredients in the pouch I left in the chest
    up in the attic.
Bard Master:
    Good luck, my pupil.\.
    I wish you the best on your indecisive fucking path.
(the duo's asides between the lines are cut; on the reread, p2, Rupert adds:)
\N[2]:
    \pop[a2](She must've been really smart to just figure it out
    like that, not even we have made that item before...)
```

Searched every map, common event and troop for: "Leo", "Leonarado", "ukelele" and "side character". His clone (ev5)
holds no lines yet.

His voice, for the sitting: cheerful, wordy and polite ("I am tickled pink"), quick to run himself down ("I'm no expert
at alchemy"), stubbornly hopeful ("I may be hopeful, but I'm not blind"), and, in the page beats built 11-22, quietly
hurt by her ("That explains why nothing I made was enough"). The duo are merciless to him in every scene.

## 3. The quests

Icon 1668 (an alchemy page) on both. Every objective is talk-only (`Indiscriminate`) and hidden by default.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing by config. The
  attic is OFF-SITE but already built (Map035), Leo's Original is built and locked (below), and the quest between is
  not in the config.
- **Built in the clone so far:** the quest plumbing only.

### `side-009` "The Journal of Alchemy" (built; lv 65, category side, no tags)

- Not in his clone, but the doc's first quest on his arc. Overview: "After rescuing the alchemist, you had a brief chat
  with him and discovered he apparently was under the tutelage of a legendary scientist that was fully aware of worlds
  beyond their own and wrote in non-Erocian, apparently. It isn't clear who this person is, but she left a full journal
  with the recipe to the legendary Philosopher's Stone in it, but it got snatched and scattered to the four winds by a
  fucking giant bird of some sort."
- Six pages in six places; each page read aloud to him trades for formulas, and the sixth brings the Philosopher's
  Stone. `content-complete.md` ticks the unlock, the exchange and the Aerie's rucksack.

### `leo-001` "The Note in the Attic" (lv 30, tag ch2)

- Hint before it opens: "Leo hasn't been up to the Withered Thorn's attic in years."
- Overview: "You've read the note in the attic. Leo hasn't- not in years, not since it stopped hurting enough to avoid.
  Sit with him while he reads it again."
- Objective 0, "The note has been up there the whole time, patient as paper." Hint: "Bring Leo up to the attic." Done
  log: "He climbs the stairs like they're taller than they are."
- Objective 1, "'He went somewhere I couldn't follow.'" Hint: "Sit with him while he reads it." Done log: "He's wrong
  about how. He doesn't know that yet."
- Scaffold p2 (unlock on sw40; objective 0 completes on this talk). TODO dialogue: the overview. **OFF-SITE:** "the
  attic (Map035). The note from the bard master is ev2 there; the player has read it (sw72), Leo has not, not in
  years."
- Scaffold p3 (objective 1). TODO dialogue: "'He went somewhere I couldn't follow.'" Note: "What he takes from it
  before Nimbus: "he went somewhere I couldn't follow." He is wrong about how, and the game knows it."

### The quest between (not in the config)

- Scaffold p4 opens with **CONTENT NEEDED:** "a quest between leo-001 and this one, discovering what happened to Leo's
  master. Offered right away, finished when the duo kills Pride. This one is Leo's response, offered as soon as that
  quest is done."

### `leo-002` "The Student" (lv 90, tag ch4)

- Hint before it opens: blank.
- Overview: "The news reaches Raevula: the master didn't leave for a grander world- he BECAME the grandest thing he
  could imagine, and it ate him, and two strangers put him down on a floating rock above the peaks. Leo takes the beat.
  And then he goes back to the bench."
- Objective 0, "The master's 'new world' has a name now, and it isn't a planet." Hint: "Be there when the news reaches
  Leo." Done log: "He takes the beat. Quietly. Completely."
- Objective 1, "The shadow is gone. The bench is still there." Hint: "Watch him return to the bench." Done log: "He
  brews the thing he could never manage while the shadow was over him. It works."
- Objective 2, "Pride performs. Students experiment." Hint: "Toast Leo's Original." Done log: "'Leo's Original' enters
  the game- a line the master never made, because the master never could. Protagonist of his own story, delivered by
  ukelele guy."
- Scaffold p4 (unlock, once `leo-001` is complete). TODO dialogue: the overview.
- Scaffold p5 (objective 1). TODO dialogue: "The shadow is gone. The bench is still there." Note: "He goes back to the
  bench (ev2, jaft: alchemy)".
- Scaffold p6 (objective 2). TODO dialogue: "Pride performs. Students experiment." **REWARD NEEDED:** ""Leo's
  Original", a top-tier alchemy line the master never made (unlock-recipes keys TBD)." After-effects: "his dialogue
  drops the self-deprecation. Not all of it. The right amount."
- Scaffold p7 (chain complete): "The game made him, on screen, the protagonist of his own story."
- **Reality check:** `content-complete.md` says Leo's Original's "eight gems and recipes are built, locked until then";
  the rows are Life Gem VI to Luck Gem VI (armors 264-271). So p6's REWARD NEEDED is now an unlock to wire. Gloria's
  fall is Map380 ev6 p2, on sw190 "gloria defeated", which now also hands over the Verte technodisk (#2, 12-11).

**Markers on this line:** OFF-SITE x1 (p2), CONTENT NEEDED x1 (p4), REWARD NEEDED x1 (p6). The TBD ledger's Leo
section: "002 gates on Nimbus/Pride existing (ch4 main content) — it's tagged ch4 but cannot be wired until the Pride
fight is real. "Leo's Original" top-tier alchemy formulae line needs authoring." `content-complete.md` carries two open
boxes, "`leo-002`: the scene that unlocks Leo's Original (its eight gems and recipes are built, locked until then)" and
"`leo`: the new quest before "The Student", finding out what happened to his master, finished by killing Pride".

## 4. Settled

- **Chapter 2, `SHIPPED` in story-canon:** "**Leo the Alchemist rescued** from a slime (Sandy Pudding).
  Bard-turned-alchemist (sucked at alchemy). Jerald's lightbulb: *steals his ukelele, strums it, the spire shatters.*
  **Tool #1: the ukelele.**"
- **2026-08-14:** `leo-001` and `leo-002` authored into `config.quest.json` (keys, titles, objectives, log lines).
  Quest data has no reward field, so rewards are granted by events.
- **2026-08-31, `LOCKED`, her name:** "**The Sin of Pride: Leo's master, Gloria** — the world-famous alchemist whose
  farewell note said she left for **"a new world."** Not a planet. A bigger stage — the one place grander than the
  world she'd already conquered." "Shipped text already genders her (Rupert's attic reread: *"She must've been really
  smart"*). Her transformation was real and **internal** — she wears no monster form".
- **2026-10-26:** the journal's sixth page (the low-tide cove) added.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!", with the same evening's exception for "the people that don't even show up until a later chapter", Leo
  among them (he only appears after sw40).
- **2026-11-20 (21:26), the quest between:** "perhaps there should be an in between quest for him that implies
  defeating the master somehow but it's more like 'discover what happened to Leo's master' and then 'oops you pwned
  that noob' and Leo responds... accordingly." At "Yes updaaaaaate" (21:31), p4 became CONTENT NEEDED for it and
  `content-complete.md` gained its box.
- **2026-11-21 (22:24), "Yes for tools":** Leo gives the Graver; written into p3 ("Leo fishes a \item[113] out of a
  drawer and hands it over.") and committed 11-22.
- **2026-11-22, the journal exchange built:** the duo read each page aloud and Leo reacts, "six beats from her
  handwriting to "Perfection is the only acceptable failure"". The same day, on tier 6: "the 6th tier will be a bit
  more amazing than just 'one more step on the ladder'", so tier 6 is Leo's Original and the journal's ladder stops at
  V.
- **2026-11-23, the Originals designed:** "each one is its Gem V's stat at **+50%** plus a **+10** secondary", made from
  that Gem V and a tier V monster part, on the Philosopher's Stone as the tool. His joke: "kinda mundane sounding
  (taking an already existing gem and slapping an item on it that is adjacent to make a better gem... uncreative
  lmaoooo, but on the nose for Leo sucking at everything he does)".
- **2026-11-23:** his bubble rule for every line: "almost no chat dialogue should be bubble-free (if there is a person
  contextually saying the text, it should bubble)". His scenes bubble; his master's note is narration on purpose.
- **2026-12-04:** "ALL quests are available basically as soon as the character exists to give a quest." His gate stays,
  since he arrives with the rescue.

## 5. Open calls (each with a default he can veto)

1. **The quest between (CONTENT NEEDED, p4).** His 11-20 call, not yet a quest. Until it exists, p4 opens "The
   Student" straight after the attic. Default: a new quest offered as `leo-001` ends and finished on Gloria's fall
   (Map380 ev6 p2, sw190), its level following Nimbus; it takes the key `leo-002`, and "The Student" moves to `leo-003`,
   so the keys read in story order.
2. **He or she.** Canon (Gloria, 08-31), Rupert's reread, `side-009`'s overview and all six page reactions say she.
   The config and the scaffold say he ("'He went somewhere I couldn't follow.'", "he BECAME the grandest thing he could
   imagine, and it ate him"), and so does Leo's own rescue line ("He did leave me with a note though"). Default: she,
   everywhere, his rescue line included.
3. **Bard or alchemist.** Canon and the doc call her "the world-famous alchemist". Her note is signed "Bard Master",
   her fame is musical ("The musical adventures I have gone on have been finally recognized world-wide"), and Leo calls
   her "my original master who taught me the ways of bardology". Default: a bard first, who cracked his stone "on the
   side", and the doc says bard. It suits "Pride performs. Students experiment."
4. **Who reads the note (OFF-SITE, p2).** `leo-001` has Leo read it again, but the note is "written in a language I've
   never seen before", and everything built since has the duo read her words to him ("read to me the notes of my very
   own journal"). Default: in `leo-001` the duo read him the note, the way they read him the pages, and the hints follow
   ("Sit with him while you read it to him").
5. **Leo's Original (REWARD NEEDED, p6).** Built and locked per `content-complete.md`, but the rows are named "Gem VI"
   and p6 still says "unlock-recipes keys TBD". Default: p6 runs the unlock for the eight built recipes, the rows keep
   their Gem VI names, and "Leo's Original" is what he calls the line.
6. **Doc lines the data has outgrown.** The ledger's "cannot be wired until the Pride fight is real" (Gloria's fight is
   built, sw190) and "needs authoring" (built), and the doc's "(not built)" on the Originals. Default: they follow the
   data.
7. **Two name-box slips (reported only).** "But you are,\. obviously." (p1) wears Jerald's box but bubbles on Leo
   (`self`), and "Damn.\. I really hoped this guy wasn't such a hopeless loser." (p3) wears Jerald's box on Rupert's
   bubble (`a2`). Default: fix the boxes, if he wants them in this sitting.
8. **Where the pages live.** The clone (ev5) stands at (28,12), beside Leo at (27,12). Default: as with Mittens, keep
   the clone while writing and fold the pages into ev3 afterward.

## 6. Questions to open the sitting

- **Personality:** cheerful, wordy, self-deprecating and stubbornly hopeful, and the page beats show the hurt under it.
  After Nimbus he "drops the self-deprecation. Not all of it. The right amount." What's the right amount?
- **Type:** the doc makes his the thesis line, the side character who ends up the protagonist of his own story.
  Comedy with one gut-punch, or a straight arc that happens to be funny?
- **The duo:** they are merciless to him ("pathetic side character who means nothing to the plot", "He really has
  no... presence"), and they're the ones who kill his master. Your "oops you pwned that noob" shapes how he finds out:
  do they tell him, does he hear it around town, and does their cruelty ease once they've read her journal to him?
- **Gloria and the ukelele:** it was her gift ("a gift from my original master"), and Jerald stole it. Does Leo ever
  connect his master's gift to the tool that broke the spire, and how much of her does the player meet through him
  before Nimbus?
