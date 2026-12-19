# Sitting one-pager: Viskra (`viskra-001` to `viskra-004`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [smiths-apprentice.md](../SE-raevula/smiths-apprentice.md).
Scaffold: Map563 "TESTING: Unshipped Quests" ev10 `quests: viskra`, parked there 2026-12-18 from Map032 "Main Area"
ev18 while the chain waits past 1.0.0. Prepared 2026-12-11.

THE RACE ties this line to Viktor's, so read it with [viktor.md](viktor.md); the two sittings may want to run back
to back.

## 1. The giver

- **Viskra, the smith's apprentice.** Real event: Map032 "Main Area" ev1 "viskra the apprentice", behind the
  counter of The Metal Petal at (8,4), sprite `$People2-7`, face `People2` 7, name box "Viskra the Apprentice". Eight
  pages: the closed shop (p1), the smith hook (p2 and p3, sw8), the thank-you and the ore ask (p4, sw9), the smelting
  lesson (p5), the ingot turn-in and the blueprints (p6, sw10), her shop (p7) and the first-piece check (p8). She also
  speaks from the forge (ev4 p1) and in a shop announcement (ev15, sw70).
- **Who she is, per the doc:** "**She is warm, thankful and helpful, never sassy** (Jeremy, 2026-11-22)... Sunny,
  earnest, and — the load-bearing trait — **willing to GO HARD, ALL THE WAY,** on anything she decides to master."
  Nobody taught her "the old ways": "What she knows about smithing greatness is whatever Viktor manages to actually
  SAY to her."
- **The doc's thesis:** "this chain is the doublespeak tragedy... a master says "soul" meaning *heart*, and his
  brightest pupil — diligent, literal, GOING HARD ALL THE WAY — treats it as a specification. The fatal flaw is
  diligence. The cure is communication." Viktor's chain is the cure. Reward family: **her gear line**, and at the end
  "either the strongest named blade in the game or the first masterwork of the new way."
- **THE RACE:** `viskra-004` and Viktor's chain are open in the same window, and the order decides her finale.
  "Nothing warns the player they're in a race."
- **When her quests open:** scaffold p2 waits on sw10 "enable SMITHING", which is `side-001` done (her ingot
  turn-in). Its note: "The doc also wants "early Viktor engagement"; sw70 (refine) would be the stricter read." Each
  later quest opens on the previous one's completion; `viskra-004`'s page reads "GATE: none... Her rite ingredients
  are late-zone exotics, so the world gates it."

## 2. Her shipped lines (the voice sample)

Her scenes, in full. `\N[1]` is Jerald and `\N[2]` is Rupert. Pages p1, p2 and p4 are his own lines; her lines on p5,
p6 and p8 were rewritten for warmth on 2026-11-22 at his "Do rewrite her forge lesson with more warmth and
friendliness" (the duo's lines there kept), so they follow his direction rather than his pen.

```
--- Map032 "Main Area" ev1 "viskra the apprentice" p1
Viskra the Apprentice:
    \pop[self]Hey,\. welcome to \C[7]The Metal Petal\C[0]!
Viskra the Apprentice:
    \pop[self]\..\..\..I'd like to sell you stuff,\. but gramps is out getting
    trashed at the bar again,\. and we sold out of all our pre-made
    equipment.
Viskra the Apprentice:
    \pop[self]Ugh\..\..\..
\N[2]:
    \pop[a2]Not our circus,\. not our drunk.

--- p2 (sw8 "go find the smith"): her three lines from p1, then
(no name):
    It seems if you want to be able to make use of the smith,\.
    you'll need to \C[2]go find the drunkard smith and bring him home\C[0].

--- p3 (sw8 and self switch C)
Viskra the Apprentice:
    \pop[self]Still trashed,\. still at the pub.\.
    \C[7]The Red Baron\C[0],\. across from the inn.\. Bring him home.

--- p4 (sw9 "found the smith")
Viskra the Apprentice:
    \pop[self]Hey,\. welcome to-\. oh its you guys!
Viskra the Apprentice:
    \pop[self]Thank you so much for finding gramps.\.
    That drunk fuck goes to the pub WAY more than he
    should\..\..\..
\N[2]:
    \pop[a2]He did seem pretty trashed when we found him
    there.\. How does this smithery even still stay afloat?
Viskra the Apprentice:
    \pop[self]It is challenging,\. to say the least.\.
    But now that he is back,\. at least HALF the problem
    is solved\..\..\..
\N[1]:
    \pop[a1]Oh-\. here it comes.
\N[2]:
    \pop[a2]\..\..\..half?
Viskra the Apprentice:
    \pop[self]Well,\. because he is at the pub SO often,\.
    I haven't had time to run out and grab any materials.\.\.
    The shop is WOEFULLY low on raw materials like \item[30]\..\..\..
Viskra the Apprentice:
    \pop[self]You two look like adventurers.\.
    You probably want new weapons,\. am I right?
\N[2]:
    \pop[a2]That is what we're here for!
\N[2]:
    \pop[a2]Though we'd prefer to do the crafting ourselves.
Viskra the Apprentice:
    \pop[self]Well,\. I'll tell ya what.\.
    If you can go round up some \item[30] for me,\.
    I'll let you use my apprentice forge over there
    and you can smith stuff to your hearts content.
\N[1]:
    \pop[a1]There it is.\. Another fetch quest.
Viskra the Apprentice:
    \pop[self]I'll even throw in some of my
    apprentice basic smithing blueprints!
\N[1]:
    \pop[a1]Did you say \C[3]Recipes\C[0]?!
Viskra the Apprentice:
    \pop[self]That's right!\.
\N[1]:
    \pop[a1]I guess we have no choice then.\.
    Fetch quest it is.
Viskra the Apprentice:
    \pop[self]Great!\.
    The \item[30] is easily found in abundance over in the
    \C[1]Pearl Salt Mines\C[0] to the west.\.\. Just take the
    west exit in front of the mayor's house and keep going.
Viskra the Apprentice:
    \pop[self]Do be very careful though!
    The depths of the caves get pretty dangerous
    pretty fast!\. I'd advise just staying in the entrance area.
\N[2]:
    \pop[a2]Sounds easy enough.
Viskra the Apprentice:
    \pop[self]Oh, and you'll want to make sure that you
    grab as many other materials as you can while you're
    out and about-\. the blueprints I have for you take
    more than just \item[30]!
\N[2]:
    \pop[a2]We will already be out,\. might as well.\.
    What other stuff are you talking about?
Viskra the Apprentice:
    \pop[self]Stuff like wood from the trees,\. stingers
    from the bees,\. goop from the slimes,\. you know.\.\.
    Crafting materials.
\N[1]:
    \pop[a1]\..\..\..\. Of course weapon blueprints would
    conveniently require bee stingers and slime goop.\. Can't
    possibly make weapons from just... metal and lumber.
Viskra the Apprentice:
    \pop[self]Well,\. good luck!\.
    I'll be waiting here the pile of \item[30]!

--- p5 (self switch A), the smelting lesson
Viskra the Apprentice:
    \pop[self]Hey,\. welcome to-\. oh its you guys!
(if party holds 10 or more of item 30)
  Viskra the Apprentice:
      \pop[self]You have the ore!\. Thank y-\.\.
      Wait.
  Viskra the Apprentice:
      \pop[self]Oh no,\. that's my fault!\. I should have said:
      these need to be smelted into iron first.
  \N[1]:
      \pop[a1]You asked for ore.\. This is ore.\. I checked.
  Viskra the Apprentice:
      \pop[self]And it's perfect ore,\. honestly!\. It just needs
      a trip through a forge to become iron.
  \N[2]:
      \pop[a2]She wants us to smelt it.
  Viskra the Apprentice:
      \pop[self]Exactly!\. You can use my forge,\. right over there.\.
      Here,\. you'll need these!
  (no name):
      \C[6]Viskra slides a \item[111]\C[6] and hands you her \item[112]\C[6].
  (no name):
      \C[6]You also swipe an \item[116]\C[6] while she wasn't looking.
      Seems some \item[115]\C[6] were tangled up in it, too!
      What a treat!
      Two for the price of one thievery!\C[0]
  Viskra the Apprentice:
      \pop[self]Five ore makes two ingots,\. and I'll need four
      for the shop,\. if that's alright?
  \N[1]:
      \pop[a1]That's\..\..\.. all of our ore.
  Viskra the Apprentice:
      \pop[self]I know,\. I'm sorry!\. Think of it as the price of
      a forge pass:\. it's yours whenever you need it.
  \N[2]:
      \pop[a2]Ten rocks for the run of a forge is a bargain,\. \N[1].
  \N[1]:
      \pop[a1]Fine.\. FINE.\. Where's the book.
  Viskra the Apprentice:
      \pop[self]Right there on the forge!\. Bring me those four
      ingots when you're done,\. and I'll have a surprise ready.
(else)
  Viskra the Apprentice:
      \pop[self]Looks like you haven't collected
      the pile of \item[30] yet.
  Viskra the Apprentice:
      \pop[self]In case you forgot,\. you can find \item[30] out
      in the \C[1]Pearl Salt Mines\C[0] by exiting Raevula to
      the west, and just continuing along the path west-\.
      you can't miss em!
  Viskra the Apprentice:
      \pop[self]The ore is pretty loose,\. just need to jostle it
      a bit with your weapon and it should break free in nice
      chunks.
  Viskra the Apprentice:
      \pop[self]Also don't forget to grab some lumber and other
      monster parts while you're out and about!\. You'll
      want em if you plan on making anything!

--- p6 (sw10 "enable SMITHING"), the ingots, the blueprints and her gossip
Viskra the Apprentice:
    \pop[self]Hey,\. welcome to-\. oh its you guys!
(if party holds 4 or more of item 31)
  Viskra the Apprentice:
      \pop[self]Look at that,\. real iron!\.
      You two learn fast.
  (no name):
      \C[6]Viskra takes four \item[31]\C[6] from you.\C[0]
  Viskra the Apprentice:
      \pop[self]Thank you,\. really.\. Between finding gramps and
      this,\. you've saved the shop twice in one day.
  \N[1]:
      \pop[a1]So we're smiths now.
  Viskra the Apprentice:
      \pop[self]You are!\. And smiths need blueprints,\.
      so here's the surprise I promised.
  (no name):
      \C[6]Viskra slides a pile of papers on them-\. there appear
      to be about a dozen different blueprints for weapons of
      varying types!\C[0]
  \N[1]:
      \pop[a1]BLUEPRINTS.\.
      Okay.\. That was worth the rocks.
  Viskra the Apprentice:
      \pop[self]That's the bottom shelf:\. every weapon we know how
      to make,\. starter grade.\. Honest work,\. every one.
  \N[2]:
      \pop[a2]And the shelves that aren't the bottom one?
  Viskra the Apprentice:
      \pop[self]Ooh,\. I was hoping you'd ask!
  Viskra the Apprentice:
      \pop[self]That's what your gear grows up into!\. The better
      pages cost \item[152]s,\. and you earn those out there,
      fighting with what you make.
  \N[1]:
      \pop[a1]So we can't afford a single one.
  Viskra the Apprentice:
      \pop[self]Not yet!\. But you will.\.
      Keep the \item[111] and \item[112]-\. you earned them.\.
      Now go out there and make me proud!
  \N[2]:
      \pop[a2]With a forge behind us,\. there is no way
      that stupid guard would hold us back!
  \N[1]:
      \pop[a1]Fuck yeah,\. lets show him
      what we're about now.
  Viskra the Apprentice:
      \pop[self]Oh-\. before you go,\. one more thing!
  Viskra the Apprentice:
      \pop[self]You know that building next to the inn?\. The one that
      looks like it fell out of the sky onto the wrong town?
  Viskra the Apprentice:
      \pop[self]There's a person in there made of METAL.\. Metal!\.
      Walking around like that's a normal thing to be.
  \N[1]:
      \pop[a1]Cool.
  \N[1]:
      \pop[a1]We've seen galaxies,\. Viskra.\. A robot is a Tuesday.
  \N[2]:
      \pop[a2]\N[1].\. Think about it for one second.
  \N[2]:
      \pop[a2]One robot,\. on a planet that hasn't invented the
      wheelbarrow yet.\. How many OTHER robots are on it?\.
      And who put them here?
  \N[1]:
      \pop[a1]\..\..\..
  \N[1]:
      \pop[a1]Fine.\. We swing by the metal person on the way
      back to the fat man.
  Viskra the Apprentice:
      \pop[self]Tell it Viskra says hi.
  Viskra the Apprentice:
      \pop[self]And would you make something off the bottom shelf
      before you head out?\. I'd love to see your first piece!\.
      It's a big moment for a smith.
  \N[1]:
      \pop[a1]Homework.\. Great.
(else)
  Viskra the Apprentice:
      \pop[self]Almost there!\. I'll need four ingots,
      and five ore makes two.\. The forge is right there
      whenever you're ready.
  Viskra the Apprentice:
      \pop[self]And if you run short on ore,\. the \C[1]Pearl Salt
      Mines\C[0] are still west.\. Please be careful in there!

--- p7 (sw10 and self switch B), her shop
Viskra the Apprentice:
    \pop[self]Hey,\. welcome to-\. oh its you guys!
Viskra the Apprentice:
    \pop[self]The stuff I'm selling here is for the general
    public-\. if you want something better you'll have to
    craft it yourself!
(choice: Tier 1 weapons | Trade some scraps! | I'm good.)
(picked "Tier 1 weapons")
  Viskra the Apprentice:
      \pop[self]I made these myself!
(picked "Trade some scraps!")
  Viskra the Apprentice:
      \pop[self]Oh?\. Lets see what ya got...
  (if switch 170 "converted prof?" is on)
    Viskra the Apprentice:
        \pop[self]Hmm,\. looks like you've been hard at work.\.
        Nice! Here is \v[4] more \item[152](s).
  (else)
    Viskra the Apprentice:
        \pop[self]Nothing really worth mentioning has happened
        since last we spoke I see.\. Still,\. here is what I
        got for ya.
(picked "I'm good.")
  Viskra the Apprentice:
      \pop[self]Thanks for stopping by.
      😊
Viskra the Apprentice:
    \pop[self]Anything else ya need?

--- p8 (sw10 and self switch D), the first piece
Viskra the Apprentice:
    \pop[self]Oh,\. you're back!\. Did you make something?
(if variable 9 "immediate storage" >= 1)
  Viskra the Apprentice:
      \pop[self]You made a weapon!\. Look at that,\. it's wonderful!\.
      Your very first piece!
  \N[1]:
      \pop[a1]Told you we were smiths.
  Viskra the Apprentice:
      \pop[self]You really are!\. Thank you for humoring me.\.
      Now go say hi to that metal person for me!
(else)
  Viskra the Apprentice:
      \pop[self]Not yet?\. No rush at all!\. The forge is right
      there,\. and anything off the bottom shelf will do.

--- Map032 "Main Area" ev4 "jaft: smith & refine" p1 (the forge, before sw10)
Viskra the Apprentice:
    \pop[e1]Uhh,\. excuse me?\.
    Do you mind NOT just using someone's forge without permission?!\.\^

--- Map032 "Main Area" ev15 "announcement" p1 (sw70 "enable JAFTING-refine")
Viskra the Apprentice:
    \pop[e1]Hey!\.
    Since you're getting pretty awesome at doing the smithing,\.
    I figured you'd like to know that I've also decided to up my game!
Viskra the Apprentice:
    \pop[e1]I'll sell you some of the awesome stuff I've smithed at a reasonable
    price if you're interested!
```

What others say about her:

```
--- Map031 "Main Bar Area" ev10 "viktor the smith" p1 (Viktor, at the pub; full scene on viktor.md)
Viktor the Smith:
    \pop[self]I'll go back to Viskra and-\.\.
    wait,\. did you say you wanted to \C[1]USE\C[0] my forge?\.

--- Map022 "Northwest Section" ev24 "entry event" p3 (lines about her only)
\N[2]:
    \pop[a2]Nine people and one robot.\. Viskra's metal person,\.
    in that building by the inn that matches nothing else in town.
```

Searched every map, common event and troop for: any event wearing her sprite (`$People2-7`), her face (`People2`
7), the name box "Viskra the Apprentice", and the words "Viskra", "gramps", "Metal Petal" and "apprentice". Her clone
(ev18) holds no lines yet.

Her voice, for the sitting: warm and a little frazzled, thankful out loud ("you've saved the shop twice in one
day"), quick to apologize ("that's my fault!"), proud of the craft ("Honest work, every one"), and capable of "That
drunk fuck" about gramps in his own lines. The duo grumble at her errands ("Another fetch quest", "Homework.
Great.") and do them anyway.

## 3. The quests

Icon 771 (a steel ingot) on all four. Every objective is talk-only (`Indiscriminate`) and hidden by default.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing yet. All three
  materials runs are CONTENT NEEDED, and none is a Fetch.
- **Built in the clone so far:** the quest plumbing; `viskra-002`'s critique branching on `viktor-002` ("Say It
  Plain") with a TODO beat for each side; and `viskra-004`'s race branch on `viktor-004`: the averted side holds
  TODOs, the tragedy side grants weapon 9, the Claidheamh Soluis, and marks each unfinished Viktor quest missed
  (`finalize-quest`, state 2).

### `viskra-001` "Her Own Mark" (lv 20, tag ch2)

- Hint before it opens: "Viskra wants to forge something with HER name on it."
- Overview: "Her first original, branded piece- forged WITH you. Source her materials, work the forge alongside her,
  and watch her maker's mark go onto steel for the first time. She will not stop grinning about it for two quests."
- Objective 0, "Her own mark, on her own steel." Hint: "Hear Viskra's pitch for her first original piece." Active
  log: "Her own mark, on her own steel. The grin is already forming." Done log: "The materials list is modest. The
  ambition is not."
- Objective 1, "Mid-tier materials for a first-tier moment." Hint: "Source the materials for her first original
  piece." Done log: "Materials, sourced and delivered."
- Objective 2, "Two hammers, one forge, zero doubts." Hint: "Work the forge alongside Viskra." Done log: "Her maker's
  mark goes onto steel for the first time."
- Objective 3, "It's good. It's genuinely good." Hint: "Admire the finished piece." Done log: "The Metal Petal stocks
  her first piece. The grinning begins."
- Scaffold p2 (unlock, behind sw10). TODO dialogue: the overview.
- Scaffold p3 (objective 1). TODO dialogue: the objective text. **CONTENT NEEDED:** "her materials list (modest,
  mid-tier). Make this a Fetch once chosen and remove the goods on turn-in."
- Scaffold p4 (objective 2). TODO dialogue: the objective text. **CONTENT NEEDED:** "the forging session at the forge
  (ev4). Her maker's mark goes on steel for the first time."
- Scaffold p5 (objective 3). TODO dialogue: "It's good. It's genuinely good." After-effect: "the Metal Petal stocks
  her first piece (stock revision 1; page on ev1)."

### `viskra-002` "Validation" (lv 30, tag ch2)

- Hint before it opens: blank.
- Overview: "She presents the piece to Viktor. He commends it- and critiques it: 'obviously good work, but look at
  this handle? The weight is all wrong. 8/10.' Stock upgrades regardless: 8/10 from the master is 8/10."
- Objective 0, "The apprentice presents; the master weighs." Hint: "Accompany Viskra as she presents her piece to
  Viktor." Done log: "'Obviously good work, but look at this handle? The weight is all wrong. 8/10.'"
- Objective 1, "8/10 from the master is 8/10." Hint: "See how she takes the critique." Done log: "Stock tier up- her
  line, revision 2. The 8/10 hangs in the air, unexplained."
- Scaffold p6 (unlock, opens once `viskra-001` is complete). TODO dialogue: the overview. Built branch: if
  `viktor-002` is complete, "the critique arrives WITH an actual explanation of the handle weighting. The difference
  matters more than any player will realize"; otherwise "Viktor grunts "obviously good work, but look at this handle?
  The weight is all wrong. 8/10." and goes back to work."
- Scaffold p7 (objective 1). TODO dialogue: "8/10 from the master is 8/10." After-effect: "stock revision 2 (page on
  ev1)."

### `viskra-003` "Something Missing" (lv 55, tag ch3)

- Hint before it opens: blank.
- Overview: "She takes the feedback- overhearing, cross-referencing, grinding. A new materials run, a new forging
  session, a new piece, a new review. And this time the review contains a word that should never be said imprecisely
  in this particular shop."
- Objective 0, "Better materials, from farther away- she's going hard. All the way." Hint: "Source the better,
  farther materials for her next attempt." Done log: "The haul is impressive. So is her focus."
- Objective 1, "The technique is sharper. The intent is total." Hint: "Join the new forging session." Done log: "The
  new piece is genuinely excellent."
- Objective 2, "He weighs it, and says the word." Hint: "Hear Viktor's review." Active log: "He weighs it. 'Much
  lighter in hand... but something is missing from the blade.'" Done log: "'The soul.' He means heart. She hears:
  component, missing. And she does what she does with every problem: she researches it."
- Scaffold p8 (unlock, opens once `viskra-002` is complete). TODO dialogue: the overview. **CONTENT NEEDED:** "the
  better, farther materials list. Fetch once chosen."
- Scaffold p9 (objective 1). TODO dialogue: "The technique is sharper. The intent is total."
- Scaffold p10 (objective 2). TODO dialogue: "He weighs it, and says the word." Note: "Viktor: "...but something is
  missing from the blade. The soul." He means heart. She hears: component, missing. She researches it."
  After-effects: "stock revision 3, genuinely excellent now (page on ev1); one idle line about "old smithing texts".
  Nobody thinks anything of it."

### `viskra-004` "The Soul of the Craft" (lv 90, tag ch4)

- Hint before it opens: "Viskra has one more materials run- the strangest list yet."
- Overview: "One more materials run: late-zone exotics, and a stone tablet. You'll read this as quest N+1 of a beloved
  chain. It is not."
- Objective 0, "The list is exotic. The tablet is specific. Nobody thinks anything of it." Hint: "Take Viskra's
  strangest materials list yet." Done log: "The run is agreed. It's just another fetch quest. Right?"
- Objective 1, "Late-zone exotics and one very old stone tablet." Hint: "Gather the exotics and the stone tablet."
  Done log: "Everything gathered. The tablet is heavier than stone should be."
- Objective 2, "Back to the Metal Petal, haul in hand." Hint: "Deliver it all to the forge." Done log: "What happens
  at the forge depends on what a certain old man has learned to say."
- Scaffold p11 (unlock, opens once `viskra-003` is complete). TODO dialogue: the overview.
- Scaffold p12 (objective 1). TODO dialogue: the objective text. **CONTENT NEEDED:** "the exotics list and THE STONE
  TABLET's location. Fetch once chosen."
- Scaffold p13 (objective 2), "THE RACE RESOLVES HERE":
  - **Averted** (`viktor-004` complete): "Viktor, entering: "Oh, at it again?" She is working openly, for the shop, and
    she KNOWS the legend now. The tablet is research, not a recipe. She forges her masterpiece the mortal way and,
    with the new way, it reaches heights the old way claimed only death could buy." **REWARD NEEDED:** "her
    masterwork joins the shop (her line, final revision; name TBD, HER mark, not in the DB)."
  - **The tragedy** (otherwise): "Viktor wanders in mid-forge: "whatcha making? I didn't know you've been at it."
    Viskra: "This is it. You CAN'T DENY MY CRAFT anymore!" She chants the words from the tablet and her body collapses
    to the floor, soulless, the blade radiating power unknown." Then "Just fucking take it. I can't." and the
    Claidheamh Soluis (weapon 9) is granted; Viktor's unfinished quests are marked missed. **CLOSURE NEEDED:** "the
    permanent Metal Petal closure state, Viktor's removal from ev6 and the pub, and Viskra's own absence. No switch
    exists for any of it." Last note: "The duo does not joke. There is nothing to say."
- Scaffold p14 (chain complete): "Branch on viktor-004 to know which ending this is: two smiths and one forge, or a
  locked door and a sword."

**Markers on this line:** CONTENT NEEDED x4 (p3, p4, p8, p12), REWARD NEEDED x1 (p13), and one CLOSURE NEEDED (p13).
No OFF-SITE or MAKER'S CALL. The TBD ledger adds her shop line's three stock revisions and calls the tragedy blade
`Weapons[8]`. `content-complete.md` carries two open boxes: "`viktor` and `viskra`: the race, its order tracking,
the closure and Viktor's exit" and "`viskra-004`: the exotics, the stone tablet and her masterwork".

## 4. Settled

- **2026-08-14:** all four quests authored into `config.quest.json` (keys, titles, objectives, log lines). Quest data
  has no reward field, so rewards are granted by events.
- **2026-09-10:** the social-link target moment, with this pair as its example: "the player holds two character
  quests at once, such as helping Viskra find a hidden manuscript in the desolate graves and helping Viktor with
  whatever comes next... No mechanic asks them to choose; the hesitation over the menu is the design working."
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!"
- **2026-11-21:** the named gear's teachers: "viktor unlocks tier2 and 3 for weapons, while Millie unlocks tier2 and 3
  for armors". The ⭐⭐ and ⭐⭐⭐ weapon recipes are Viktor's (`viktor-004`), not hers.
- **2026-11-22, her voice:** "She is supposed to be very thankful that you just pulled gramps from the tavern where he
  was drowning his half-weapon brain in drink... Treis is sass and spite, if anyone in the cast." The doc was fixed,
  and at 13:34: "Do rewrite her forge lesson with more warmth and friendliness, she is an apprentice afterall, not a
  bitch like treis." Her p5, p6 and p8 lines were rewritten that day, and `side-001` gained its last step, craft any
  weapon off the bottom shelf and show her (p8 checks it).
- **2026-11-23:** his bubble rule for every line: "almost no chat dialogue should be bubble-free (if there is a person
  contextually saying the text, it should bubble)".
- **2026-12-04:** her gate sorted "tied, keep", since forging with her needs `side-001`'s forge.

## 5. Open calls (each with a default he can veto)

1. **The materials runs (CONTENT NEEDED, p3, p8, p12).** "Modest, mid-tier" (lv 20), "better, farther" (lv 55),
   "late-zone exotics" (lv 90). Default: three or four real drops from zones at each quest's level, drafted from
   `bestiary.js` for his pick, each a Fetch that takes the goods on turn-in.
2. **The stone tablet's location (CONTENT NEEDED, p12).** Default: the Desolate Graves, after the 2026-09-10 note's
   own example ("a hidden manuscript in the desolate graves"), as one pickup event.
3. **The forging sessions (CONTENT NEEDED, p4; and p9).** Default: a short staged scene at the forge (ev4): the duo
   and Viskra beside it, a few hammer sounds, a fade, and her mark on the steel. No minigame.
4. **Her maker's mark.** Listed on 2026-12-04 as name work for his phone and still unnamed. Default: settle it in the
   sitting; it goes on her first piece and on the averted masterwork.
5. **Her gear line (REWARD NEEDED, p13).** Each completed quest wants a stock revision page on ev1; her shop sells
   "Tier 1 weapons" today, and ev15 already has a sw89 "viskra sells t2" page. Default: each revision adds a few of her
   pieces a tier up, and the averted masterwork is a new named weapon with her name on it, numbers his.
6. **The tragedy's closure (CLOSURE NEEDED, p13).** No switch exists for the shop closing, Viktor leaving ev6 and the
   pub, or her absence. Two costs come with "the forge is locked": the forge (ev4 "jaft: smith & refine") is the one
   Viktor calls "the only forge in these parts", so smithing and refining may end for that save unless the JAFTING
   menu opens elsewhere (unchecked); and nothing would ever teach the ⭐⭐/⭐⭐⭐ weapon recipes, which only Viktor's
   `viktor-004` does. Default: build the doc's full closure, with those two costs named to him so he chooses with
   them in view.
7. **Doc against data, the blade.** The doc and the ledger call the Claidheamh Soluis `Weapons.json [8]`, which is
   Sacred Spine; the scaffold grants weapon 9, the Claidheamh Soluis ("verified real"). Default: 9 is right and the
   docs' [8] is stale.
8. **Where the pages live.** The clone (ev18) stands at (8,3), right above her counter at (8,4). Default: as with
   Mittens, keep the clone while writing and fold the pages into ev1 afterward.

## 6. Questions to open the sitting

- **Personality:** his own pages have her warm and frazzled, with "That drunk fuck" for gramps, and the 11-22 rewrite
  turned the warmth up ("make me proud!"). Is that her register for the whole chain? How does GO HARD, ALL THE WAY
  sound in her mouth?
- **Type:** the doc's is the doublespeak tragedy, a race the player never sees coming. Is that still the heart, and
  does the tragedy stay as dark as written: her body on the forge floor, the shop shut forever?
- **The duo:** they grumble at her errands and do them anyway. How do they treat her by `viskra-004`, and in the
  tragedy, does "The duo does not joke" hold for every line?
- **Gramps:** how much of Viktor belongs on her pages? The 8/10 and "The soul" are spoken in her quests.
