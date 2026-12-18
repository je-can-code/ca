# Sitting one-pager: Yelena (`yelena-001` to `yelena-005`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [innkeeper.md](../NE-raevula/innkeeper.md).
Scaffold: Map028 "Entrance" ev19 `quests: yelena`. Prepared 2026-12-11.

**The sitting ran 2026-12-16 to 12-17, and every open call below is answered.** The line was built from his scenes,
played through in a hidden copy of the game, and shipped on 2026-12-17 (`8df5b67c`). The questline as built,
including his answers, lives in [innkeeper.md](../NE-raevula/innkeeper.md). In short:
- `yelena-005` is cut, and Nana's Ledger with it.
- The hunts are 4 Stonefurs and 3 Grimfangs.
- Quest 3 became twenty Kanibozu.
- Gram gram's book on the bar runs every beat.
- The "no buried wound" note gave way to canon: Bera took her mother, her gram gram and her sister.

Everything below is the prep as it stood on 2026-12-11.

## 1. The giver

- **Yelena, the innkeeper of the Comfy Bear.** Real event: Map028 "Entrance" ev3 "innkeeper", standing behind the
  counter at (8,8), sprite `$People4-7`, face `People4` 7. Her name box reads "Innkeeper" everywhere except two
  lines that read "Yelena": the recipe-scrap trade and her line at Bera. She is also actor 3 ("The Bearcat Butcher", level 100, class 25
  Bearcatocider), the ally who kills Bera in `yelena-004`.
- **Her story role:** she hands out `main-002`, the bearcat cull that buys the duo her kitchen, gives them the Pot and
  her starter recipes, and after the mayor points them toward Erocia.
- **Who she is, per the doc (drafted in planning, so unconfirmed until he says):** "drooling over apparently(tbd?)
  Very Muscular Men™", "very friendly... albeit a bit nonchalant about her requests potentially resulting in the
  player's demise". The doc's tonal call, flagged for his yes: "the buried truth is that there isn't one". Her depth
  is heritage, a family of hunter-cooks, not tragedy, and she is the town's one joyful link among its hidden griefs.
- **When her quests open:** scaffold p2 says `GATE: none. Available from the start.` She stands there from arrival,
  so that matches his rule (2026-12-04: a quest opens the moment its giver exists). Each later quest opens on the
  previous one's completion. Her `yelena-003` page adds: "The torch walls before Seashell Shores do the gating. Zone
  doctrine: the Shores are Yelena's." In practice the content gates the chain: Stonefurs, then the Fallen Kingdom,
  then the Shores behind the torch.

## 2. Her shipped lines (the voice sample)

Her own scenes, in full (dialogue, choices and branches; system narration and the duo included). The last scene is
the one line of the folk chain already in the data, his, in Bera's den:

```
--- Map028 "Entrance" ev3 "innkeeper" p1
Innkeeper:
    \pop[e3]Hello and welcome to \C[6]The Comfy Bear\C[0] inn!
Innkeeper:
    \pop[e3]The cost to stay here for a single night is \C[14]15\C[0]G.
Innkeeper:
    \pop[e3]I also can give you various cooking supplies-
    for a price.
(choice: Stay the night for 15G. | Buy some cooking supplies. | Trade Recipe Scraps | Nevermind)
(picked "Stay the night for 15G.")
  (if gold >= 15)
  (else)
    Innkeeper:
        \pop[e3]And thats a shame,\. it looks like
        you don't have even \C[14]15\C[0]G to your name...\.
        
        And here I thought I was the cheapest in the land.
    (if switch 7 is on)
      Innkeeper:
          \pop[e3]The kitchen is open,\. though!
          Feel free to use it*!
          
          \C[8]*with your own supplies\C[0]
(picked "Buy some cooking supplies.")
  Innkeeper:
      \pop[self]I wish I could sell more than
      just these ingredients 😘
(picked "Trade Recipe Scraps")
  Yelena:
      \pop[e3]I will happily take your \item[151] and
      teach you recipes from the family journal!
(picked "Nevermind")
  Innkeeper:
      \pop[e3]Oh,\. changed your mind?\.
      Well maybe next time, you big HUNK o' meat.

--- Map028 "Entrance" ev1 "jaft: cooking" p1
Innkeeper:
    \pop[e3]Excuse me gentlemen!\.
    Can you please take your SHREDDED physiques and get them
    the fuck out of my kitchen? Thank you!

--- Map028 "Entrance" ev10 "learn: quest to jaft" p1
Jerald:
    \pop[a1]Hey innkeeper lady!\.
    We got this amazing \Item[241]!
Jerald:
    \pop[a1]We need a place to cook it up into that succulent 
    \Item[518] we've heard so much about!
Rupert:
    \pop[e9]This is an inn,\. right?
Rupert:
    \pop[e9]That means you gotta have a kitchen!\.
    Can we borrow it?
Innkeeper:
    \pop[e3]Hello and welcome to-\.
    Oh!\.\.
    My\. my\. my!\.
    You do have a \Item[241]!
Innkeeper:
    \pop[e3]But surely I cannot just\..\..\.. let you use my kitchen for
    free!\. Even you fine young gentlemen must understand that an
    inn costs money to run!
Rupert:
    \pop[e9]Well,\. yes that is sensible.
Innkeeper:
    \pop[e3]But I am not a monster!
Innkeeper:
    \pop[e3]You two big\.\. STRONG\.\.\. BUUFFFFF\| young men\..\..\..
    can surely handle a little cleanup work for me?
Jerald:
    \pop[a1]What is this,\. some kind of action RPG or something?\.
    Are you trying to give us a quest?
Innkeeper:
    \pop[e3]Oh\. ho\. ho\.!\.\.
    You catch on quick!
Rupert:
    \pop[e9]\..\..\.. What do you want us to go do?
Innkeeper:
    \pop[e3]Oh don't you worry a thing!\.
    Here at the \C[6]The Comfy Bear\C[0],\. we take pride in
    our slothfulness!
Innkeeper:
    \pop[e3]However,\. there have been an increasing number of \C[25]Bearcats\C[0]
    out on \C[1]Raevula's Entrance\C[0] near our little humble town.\.
Innkeeper:
    \pop[e3]I don't suppose you two would trade \C[1]the indefinite free usage of
    my kitchen\C[0] for \C[2]chopping up some bearcats\C[0] just outside
    of town,\. would you?
Innkeeper:
    \pop[e3]To sweeten the deal,\. I'll even throw in \C[4]a few recipes that
    we use here at our little humble inn\C[0], comforting classics from the
    Erocian Region!
Jerald:
    \pop[a1]Doesn't seem like we have a choice.
Jerald:
    \pop[a1]But chopping up bearcats sounds like a good plan!\.
    Don't they have flanks or some shit?\.
    I'm sure we could wack em and if RNGesus favors us,\. maybe
    we won't mutilate the flanks and we can cook em up, too!
Rupert:
    \pop[e9]So which bearcats do you want us to chop up though?\.
    We saw easily a dozen or more on the way from the cave
    to here...
Innkeeper:
    \pop[e3]Oh don't you worry your little head!\.
    If you accept this,\. there will be a convenient \C[2]group of
    four bearcats\C[0] just outside the gate of this town.
Rupert:
    \pop[e9]That IS strangely convenient\..\..\..
Jerald:
    \pop[a1]Well let's get to it then!
Innkeeper:
    \pop[e3]Oh!\.
    So you'll formally accept this quest then?
(choice: Accept this quest. | No really, you must accept this quest.)
(picked "Accept this quest.")
  Innkeeper:
      \pop[e3]That is excellent to hear!
(picked "No really, you must accept this quest.")
  Innkeeper:
      \pop[e3]Did you really think you could decline a main story quest?
  Rupert:
      \pop[e9]I mean,\. I thought we could\..\..\..
Jerald:
    \pop[a1]Yeah it seems easy enough,\. and with unlimited access to
    this inn's kitchen, cooking shit'll be super convenient!
Rupert:
    \pop[e9]That is true!
Rupert:
    \pop[e9]I wonder what recipes she will teach us\..\..\..
Innkeeper:
    \pop[e3]Well you two BUFF and HANDSOME men better run along!
(no name):
    Seemingly,\. you'll need to go defeat some very specific bearcats
    that reside \C[1]just outside the entrance to town\C[0] if you hope
    to be able to use the kitchen to make that pudding\..\..\..
Jerald:
    \pop[a1]Ya know,\. I actually gotta take a dump.
Innkeeper:
    \pop[e3]Oh.\|
    There is a bathroom right here you can use.
Jerald:
    \pop[a1]Perfect.\.
    Can't guarantee I'll leave it in one piece.

--- Map028 "Entrance" ev10 "learn: quest to jaft" p3
Jerald:
    \pop[a1]Hey innkeeper lady!\.
    We murdered those bearcats for ya!
Innkeeper:
    \pop[e3]Hello and welcome to-\.
    Oh!\.\.
    I didn't expect you two to come back!\.
    Especially not so soon if at all!
Rupert:
    \pop[e9]That is sad.
Rupert:
    \pop[e9]We held up our end of the deal.
Rupert:
    \pop[e9]Now it is your turn to hold up your end.
Innkeeper:
    \pop[e3]Now now there gentlemen!\.
    I am a lady of my word!\.
    You may use my kitchen as freely as you like.
Jerald:
    \pop[a1]And the bonus recipes?
(no name):
    The innkeeper pulls a book out from behind the counter and slides
    it across the counter.
Innkeeper:
    \pop[e3]These are a few of the more common recipes we use here at
    the inn.\. I don't need the book anymore, so go ahead and
    just keep the recipes for your own MUSCULAR selves!
Innkeeper:
    \pop[e3]And if you find yourself needing some utensils to cook with,\.
    obviously mine are for \C[1]paying customers\C[0],\. so if you
    need some, you should drop by the merchant a little bit
    south of the inn in this town.
Innkeeper:
    \pop[e3]However\..\..\..
    you two are TRULY RIPPED,\. so I would like to at least
    get you started by giving you my old pot.
(no name):
    The innkeeper hands you a \Item[101] that has
    CLEARLY seen some usage...
(no name):
    Also, inside of the \Item[101] appears to contain
    a \Item[102].\. Lucky!
Jerald:
    \pop[a1]The time has come.
Rupert:
    \pop[e9]So we just have to go over to the kitchen to start cooking,\.
    right?\. Well lets hit that stove and see what we can craft!
Jerald:
    \pop[a1]No no,\. \N[2],\. you mean:
Jerald:
    \pop[a1]\C[24]\{\{\{\{\{LETS GET JAFTING.\}\}\}\}\}

--- Map028 "Entrance" ev16 "learn: off to erocian kingdom" p1
Innkeeper:
    \pop[e3]Oh!\.
    My favorite MUSCULAR men have returned! 😍\.\.
    It has actually been a bit,\. I was worried you had
    moved on without saying goodbye.
Jerald:
    \pop[a1]Has it really been that long?
Rupert:
    \pop[e9]I think it's only been maybe an hour or two tops.\.
    It hasn't even switched from day to night.
Jerald:
    \pop[a1]Does this world even observe "day" and "night" yet?
Innkeeper:
    \pop[e3]Hmm\..\..\..
Jerald:
    \pop[a1]Anyway,\. don't think about that right now, it might hurt
    your head.
Jerald:
    \pop[a1]So since we beat the bos-\. I mean,\.
    we were trying to go visit \C[1]Erocia Kingdom\C[0].
Jerald:
    \pop[a1]But we got no fuckin' clue how people usually get there from
    here.\. You got any ideas miss innkeeper?
Innkeeper:
    \pop[e3]It used to be that people from the kingdom would visit
    all the time.\. They used to just take the \C[3]Adventurer's Road\C[0],\.
    but ever since the river flooded, that path was blocked off.
Rupert:
    \pop[e9]Well \N[1],\. that would explain why we had to jump 
    off the cliff to make it here in the beginning.
Rupert:
    \pop[e9]How long as the river been flooded?
Innkeeper:
    \pop[e3]Oh,\. only about a week actually.\.
    Now that I think about it though,\. there might be another way.
Jerald:
    \pop[a1]Yeah!\. Let's hear it!
Innkeeper:
    \pop[e3]We used to have this \C[31]crazy alchemist\C[0] that would
    go out on "adventures"\.- or so he called them-\. and he used
    to tell the kids in the village stories about \C[3]the dangerous
    cliffside paths\C[0] that would take him to the other side.
Innkeeper:
    \pop[e3]I wasn't really listening.\. It was such nonsense that I just
    tuned it out.\. Plus,\. he was just skin and bones.\. Not a
    single MUSCLE in sight,\. unlike you two fine young MEN. 😘
Innkeeper:
    \pop[e3]Maybe one of the kids around town might remember the
    stories a little better?
Rupert:
    \pop[e9]I wonder which little shit knows the answer.
Jerald:
    \pop[a1]Our developer is pretty lazy, it's probably literally just
    the one right there to the left with \C[27]pink hair\C[0].

--- Map561 "Seat of Carnage" ev44 "story: the gate" p1
pop:player:
    \pop[player]
(choice: watch story. | skip it.)
(picked "watch story.")
  Yelena:
      \pop[a3]BERAAAAAA.
      IVE COME FOR YOUR FLESH AND FUR AND HEART AND EVERY MUSCLE
      YOU HAVE USED TO TORMENT MY FAMILY FOR GENERATIONS.
(picked "skip it.")
```

What others say about her:

```
--- Map018 "Bearcat Congregation" ev31 "quest: chopup bearcats" p1 (lines about her only)
Rupert:
    \pop[a2]Oh,\. the innkeeper was right!\.
    There ARE \C[1]four bearcats\C[0] conveniently right here
    at the entrance!

--- Map018 "Bearcat Congregation" ev30 "quest: bearcat tracker" p1 (lines about her only)
Rupert:
    \pop[a2]But first,\. \C[1]we should report back to the innkeeper
    about all these dead \Enemy[351]\C[1]s\C[0].

--- Map020 "Northeast Section" ev33 "excited girl" p1
Excited Girl:
    \pop[self]I hope when I get big and strong someday,\. I can be JUST
    like the innkeeper!\. She is so cool!

--- Map022 "Northwest Section" ev24 "entry event" p7 (lines about her only)
Rupert:
    \pop[a2]Maybe that friendly innkeeper knows something!

--- Map075 "Basement" ev8 "post-boss-event" p1 (lines about her only)
Rupert:
    \pop[a2]You're right!\.
    Let's head back to town and get ready to head out.\.
    \C[1]I'm sure the innkeeper can give us some vague instructions
    on how to get to the kingdom from here\C[0].

--- Map358 "Bathroom" ev3 "first time reflection" p1 (lines about her only)
Jerald:
    \pop[a1]Look at us, \N[2].\.
    We just got a "kill the most basic monster ever" quest
    from a fucking \_innkeeper\_ of all people.

--- CE101 "chatting up viktor" (lines about her only)
    Viktor the Smith:
        \pop[self]You try badgering the innkeeper?\.
        She used to keep an eye on him when he was more of a
        regular at the inn.
```

Searched every map, common event and troop for: any event wearing her sprite (`$People4-7`), her face (`People4` 7),
the name boxes "Innkeeper" and "Yelena", bubbles popped from her events, and the words "Yelena", "innkeeper",
"Matriarch" and "Bera". Her clone (ev19) holds no lines yet.

Her voice, for the sitting: the ogling comes in capitals ("SHREDDED physiques", "BUFF and HANDSOME", "TRULY RIPPED",
"big HUNK o' meat") with 😘 and 😍; she is cheerfully mercenary ("an inn costs money to run") and meta ("Did you really
think you could decline a main story quest?"). His `yelena-004` lines from 2026-12-06 (section 4) carry the same
register.

## 3. The quests

Icon 1653 (knife) on all five. Every objective is hidden by default.

- **Built in the clone so far:** only the quest plumbing (unlock, tracking, progress, map refresh).
- **Built off-site:** `yelena-004`'s den, Bera, Yelena's actor and kit, and the throne-room scene (section 4).
- **Markers on this line (counted by script):** CONTENT NEEDED x5 (p3, p5, p8, p9, p12), OFF-SITE x3 (p5, p8,
  p11), REWARD NEEDED x2 (p9, p15), MAKER'S CALL x2 (p9 on the Ledger, p10 on Bera's name, venue and row; p10's
  is answered).

### `yelena-001` "More Terror" (lv 18, tag ch2)

- Hint: "The innkeeper looks like she has strong opinions about the local wildlife again."
- Overview: "The bearcats are at it again, but Yelena has evolved beyond simple genocide- she wants psychological
  warfare. The Stonefurs are the bigger, meaner progenitors of the bearcat rabble, and their hides strung around the
  gates of Raevula ought to send the right message."
- Objective 0, "Yelena has a new plan for the bearcat problem, and somehow it involves you." Hint: "Hear out Yelena's
  plan at the Comfy Bear Inn." Done log: "Hides. She wants hides. Strung around the gates. Sure, okay."
- Objective 1 (Slay 6 Stonefur, enemy 352), "The progenitors of the bearcat rabble must be culled so their hides can
  ward off the rest." Done log: "Six Stonefurs down; the hides are surprisingly heavy."
- Objective 2, "The hides won't string themselves up around the gates." Hint: "Report back to Yelena with the
  hides." Done log: "The gates of Raevula now sport the freshest in anti-bearcat decor."
- Scaffold p2 (unlock): TODO dialogue, the overview. p3 (objective 2): TODO dialogue, the objective text.
  **CONTENT NEEDED:** "a visual indicator of hides strung up around the gates of Raevula (after-effect)."
- **Reality check:** Stonefurs stand in two places only: 3 in the Forlorn Basin at lv 23 (chapter 2) and 27 in the
  Deluge Valley at lv 85 (chapter 4). The ledger calls the 6 an invented count, "tune at will".

### `yelena-002` "Bearcat Viscera" (lv 65, tag ch3)

- Hint: "Yelena wants to SEE it happen this time."
- Overview: "Yelena is thoroughly impressed by your prowess at eliminating monsters and wants to witness it in the
  flesh. There's a spot out in the Fallen Kingdom with only a couple of Grimfangs- safe enough for an innkeeper with
  an obscure hunger for third-party bloodlust."
- Objective 0, "The innkeeper has a request that is somehow weirder than the last one." Hint: "Listen to Yelena's
  unusual request." Done log: "A spectator has been booked for the next bloodbath."
- Objective 1, "A safe overlook in the Fallen Kingdom has been designated for the viewing." Hint: "Meet Yelena at the
  designated overlook in the Fallen Kingdom." Done log: "She brought opera glasses. Where did she get opera glasses?"
- Objective 2 (Slay 3 Grimfang, enemy 353), "The voidal bearcats of the Fallen Kingdom, dispatched for an audience of
  one." Done log: "A standing ovation from an audience of one."
- Objective 3, "The show is over; the critic has notes." Hint: "Check in with the thoroughly satisfied innkeeper."
  Done log: "Reviews are in: five stars, would spectate again."
- Scaffold p4 (unlock): TODO, the overview. p5 (objective 1): **OFF-SITE / CONTENT NEEDED:** "the designated
  overlook in the Fallen Kingdom. Pick the spot and place Yelena there for the observation." p6 (objective 3): TODO,
  "The show is over; the critic has notes." Its note: "The doc's after-effect list is empty for this one; she is
  simply thrilled."
- **Reality check:** Grimfangs stand 14 in the Fallen Kingdom at lv 56 (band 49-55, chapter 3) and 14 in the Deluge
  Valley at lv 85. The config's lv 65 sits above the Fallen Kingdom's own.

### `yelena-003` "Surf & Turf" (lv 80, tag ch4)

- Hint: "The innkeeper mentioned a 'family cookbook' for the first time ever..."
- Overview: "With the hides strung and the bloodlust well fed, Yelena's OTHER appetite surfaces: the family cookbook,
  whose next entries demand things no landlocked hunter can buy. Seafood from the Seashell Shores- some of it only
  present at certain tides."
- Objective 0, "A cookbook that has never once been mentioned before is suddenly very important." Hint: "Ask Yelena
  about this family cookbook of hers." Done log: "The shopping list reads like a marine biology syllabus."
- Objective 1, "The tide decides when some of these ingredients even exist." Hint: "Gather the tide-bound seafood
  along the Seashell Shores." Done log: "Smells terrible. Will taste incredible."
- Objective 2, "The family cookbook gets its first new entries in years." Hint: "Bring the haul back to Yelena's
  kitchen." Done log: "Every recipe is built around monster parts. Every. Single. One."
- Scaffold p7 (unlock, `GATE: none`, the torch walls gate the Shores): TODO, the overview; "First mention of the
  family cookbook". p8 (objective 1): **OFF-SITE / CONTENT NEEDED:** "Seashell Shores TIME-gated tide-spawn gathering
  props. Indiscriminate by design; complete this objective from the prop events once they exist." p9 (objective 2):
  **CONTENT NEEDED:** "the recognition beat. Yelena spots a recipe page in the haul and goes quiet for exactly one line
  ('...where did you find this?'). Wonder, not grief; the no-buried-wound ruling holds." **REWARD NEEDED:** "kitchen
  tier up; a few sea-recipes enter the cookbook (unlock-recipes keys TBD); Nana's Ledger BASIC tier opens here, the
  page-currency shop tab. How the Ledger composes with the study shop is the Maker's call." After-effect: "she starts
  sharpening things behind the counter during idle dialogue."
- **Reality check:** the Shores' band is 80-95 (chapter 4), matching lv 80. Low tide comes at moontide (00:00-03:59)
  and afternoon (12:00-15:59); per `docs/maps/shores.md` every tide spawn is a `<timeOfDayPage>` event page, "and none
  of them is drafted; they are Jeremy's". `shores.md` also carries an open box: "`yelena-003` 'Surf & Turf' against
  the tide."

### `yelena-004` "The Matriarch" (lv 90, tag ch4)

- Hint: "Yelena has been sharpening things behind the counter a lot lately."
- Overview: "The apex of the bearcat family tree: the named progenitor that even Stonefurs descend FROM. Yelena has
  wanted this hunt her whole life- and this time, she is not asking to watch."
- Objective 0, "A lifetime of waiting ends today, apparently." Hint: "Hear about the hunt Yelena has waited her whole
  life for." Done log: "The apron is coming off. This is really happening."
- Objective 1, "Whatever raised the Stonefurs lives at the end of this trail." Hint: "Travel with Yelena to the
  Matriarch's den." Done log: "The den is exactly as ominous as advertised."
- Objective 2, "Cleaver and tenderizer- chef-verbs as combat verbs." Hint: "Bring down the Matriarch alongside
  Yelena." Done log: "She broke it down mid-fight like a carcass on a block, narrating cuts of meat."
- Objective 3, "For once, the duo watches someone ELSE go too far." Hint: "Take a breath and process what you just
  witnessed." Done log: "The Matriarch's hide is now an inn rug. The patrons will comment on it forever."
- Scaffold p10 (unlock): TODO, the overview; **MAKER'S CALL:** "the Matriarch needs a NAME, a VENUE (deep Forest of
  Dreams vs the Deluge Plains) and an enemy row" (all three since decided). p11 (objective 1): **OFF-SITE:** "travel
  with Yelena to the den. She is a temporary ally battler for this trip". p12 (objective 2): **CONTENT NEEDED:** "the
  fight. Make this a Slay once the enemy row exists. Apron off, kitchen steel out; she breaks the matriarch down
  mid-fight like a carcass on a block." p13 (objective 3): "The beat: Rupert, quietly, to Jerald: '...is this what we
  look like?' The game does not answer." After-effects: "the matriarch's hide becomes the inn's new rug (patrons
  comment forever); the excited girl (Map020 ev33) escalates alarmingly; Yelena's appreciation now includes technical
  respect for the duo's form."
- **Reality check:** Bera (enemy 359) waits at lv 85 in Map561 Seat of Carnage, the end of a five-map den
  (`Map558`-`Map562`) he populated with 118 bearcats and Jotuns, all lv 85. The config's objectives are still the four
  above; the quest is not wired to the den yet (ev46's own TODO: "yelena-004's objective for the kill, once the quest
  is wired").

### `yelena-005` "The Family Cookbook" (lv 95, tag ch4)

- Overview: "The warm truth at the end of the bloodlust: Yelena's family were hunter-cooks, and the book was always
  meant to be worked by two- one who hunts, one who cooks. She has been both, alone, for years. You are the first
  partners worthy of it."
- Objective 0, "The bloodlust was never random. It was heritage." Hint: "Sit down and hear Yelena's family story."
  Done log: "The book stalled at the recipes one person can't gather. Until now."
- Objective 1, "The master volume the field journals were always excerpts of." Hint: "Receive the Family Cookbook."
  Done log: "Top-tier cooking unlocked. Nana would be proud."
- Scaffold p14 (unlock): TODO, the overview. p15 (objective 1): **REWARD NEEDED:** "the Family Cookbook, the master
  volume the field journals were excerpts of. Top-tier cooking unlock mechanism TBD; Nana's Ledger PREMIUM tier opens
  here." Final state: "nothing changes. Still at the counter, still admiring physiques, still sharpening something."
  p16: "Chain complete. She was never broken. That was the point."
- **Reality check:** none, talk-only.

**Elsewhere:** `content-complete.md` has `yelena-004`'s row and den ticked, and open boxes for treasure in the
Hoard (`Map562`), "`yelena-005`: the Family Cookbook and Nana's Ledger", and "Yelena's line about a utensil merchant
who never existed". The ledger adds nothing beyond the markers above.

## 4. Settled

- **2026-08-14:** all five quests authored into `config.quest.json`; rewards come from events, since quest data has
  none.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" The world is the only obstacle (here: Stonefurs, the Fallen Kingdom, the torch to the Shores, the den);
  a gate stays only where a story event gives the giver a reason to speak up.
- **2026-11-22 and 11-24:** the folk reward items (the Family Cookbook and Nana's Ledger among them) get no database
  row until talked through, and that talk waits on each line's story. This sitting is it for those two.
- **2026-11-23:** quest icon 1653 (knife); his bubble rule, "almost no chat dialogue should be bubble-free".
- **2026-12-05, The Matriarch, designed from his phone:** "Nah let's just call it Bera" (no Grizzelda nickname
  anywhere). Bera takes an enemy slot at about lv 85; Yelena gets an actor at lv 100 on ally AI ("The 15 level
  difference required."); the duo get an Observing state that holds them in place to watch and comment. Her den
  goes in the Deluge Valley, at the top of Northeastern Valley's canyon road, and the Windward Tunnels were cut for it.
- **2026-12-06:** the den drafted and connected (`Map557` folder, `Map558`-`Map562`). His calls at 11:53: Bera is row
  359; "Yelena is HIS" (actor, class and kit); the quest is talk objectives that trigger as you draw near, in his own
  lines:
  - at the inn: "oh I'm so excited! It has been too long since I've gone on a hunt! 🤩"
  - meeting in the valley: "being able to fight alongside you BEHEMOTH of men truly has been a delight! <shivers> 😍"
  - entering the den: "I can smell the blood of my prey... this hunt is giving me the tingles! I feel so... HUNGRY.
    🔪🔪🔪"
  - at Bera: the BERAAAAAA line, now in the data (section 2), then she lunges and the fight begins.
  At 12:07: "she should probably meet you AT the Deluge Valley". While she is in the party the Providence won't work,
  and trying to leave gets "hey hunks, the den is the OTHER way! My appetite won't be sated until I bring home Bera's
  head 💋. Lets go go to the Northeast, my favorite muscular machines." At 12:12: one shared "providence blocked"
  switch (sw25). Actor 3 created that afternoon. His rule: a quest ally gets an AI test room of her own, never a seat
  in the duo's 1v1 room.
- **2026-12-07, her kit:** class 25 Bearcatocider, nickname "The Bearcat Butcher", fixed tier-6 heavy plate and one
  locked Godflayers, Berserker AI, Rake in both hands ("No prowl. Only hack and slash... And gore"). Dismember and
  "Lust for..." exist only in the Bera fight, from her bloodlust state. When Bera falls, Yelena's "lust for... Bera...
  has been sated": she leaves the party and the game carries everyone back to the inn. Bera built as a lv 85 Deathmane
  at 150% size and tuned to last about 30 seconds.
- **2026-12-08:** his den renames (558 The Open Maw, 559 Bloody Swallow, 560 Gore Tract, 561 Seat of Carnage, 562 The
  Hoard), his polish and his 118 placements; his 3-wide neck into Bera's throne as the scene's gate. The scene's core,
  built at his "You can do it... just leave me some comment TODOs": Map561 ev44 the gate (watch or skip, his line,
  The Hunt on her, Observing on the duo), ev45 Bera's stand-in, ev46 the post-boss back to the inn, ev47 six drafted
  ringside lines for the duo, marked his to rewrite. Observing is state 644 and knockback-proof. **"What if Yelena
  loses?" "She cannot."** So there is no lose path. Committed and pushed as `38a21c82` on `polish/deluge-valley`.

## 5. Open calls (each with a default he can veto)

1. **The no-buried-wound note.** Awaiting his yes since it was drafted. Default: yes. She stays exactly what she
   appears to be, and the depth is heritage.
2. **`yelena-001`'s gate.** "The bearcats are at it again" presumes `main-002`'s cull, and his rule keeps a gate
   where a story event gives the giver a reason to speak up (2026-11-20; restated 2026-12-04 as "the quests are
   designed around those events having already happened"). Default: open it once `main-002` is
   complete, which is still the very start of play.
3. **Stonefurs and the hides.** Six Stonefurs, but only three stand where a chapter 2 player can reach them (the
   Forlorn Basin), and the hides on the gates are CONTENT NEEDED. Default: three Stonefurs, plus a few hide props at
   Raevula's gates that appear once the quest is done.
4. **The Fallen Kingdom overlook (OFF-SITE).** Default: a ledge on a Fallen Kingdom map with Grimfangs below, where
   she stands as an event (not a party member) for objectives 1 and 2, opera glasses and all. Retune lv 65 to about 56
   to match the Grimfangs there.
5. **Surf & Turf.** (a) Which seafood and which tide props; the tide spawns are his per `shores.md`. Default: two or
   three seafood pickups on low-tide pages that complete the objective. (b) The recognition beat's one quiet line. (c)
   The reward: kitchen tier up, sea recipes, Nana's Ledger's basic tier, and how the Ledger sits beside the study shop.
   Default: the doc's "clean reading", Nana's Ledger is the cooking lane of the study shop. (d) Doc against data:
   objective 0 says the cookbook "has never once been mentioned before", but her shipped scrap trade already promises
   "recipes from the family journal". Default: keep her line and make the log say "never once explained".
6. **The Matriarch's remaining pieces.** (a) The quest's four objectives (accept, travel with Yelena, bring her down,
   process) predate his 2026-12-06 beats (inn, valley meeting, den arrival, Bera). Default: re-cut the objectives to
   his beats, with the kill progressed from ev46's TODO. (b) Decided on 2026-12-06 but not built: the valley meeting
   and her joining the party (nothing adds actor 3 anywhere yet), the Providence lock while she is with you, and the
   "den is the OTHER way" exit block. (c) The scene's TODOs, all his lines: the pre-amble, her ascension, her sated line
   in the den, her body after the kill, the inn wrap-up, and the six drafted ringside lines. (d) The doc's "...is this
   what we look like?" beat. Default: keep it as objective 3's processing beat. (e) The after-effects: the rug, the
   excited girl (Map020 ev33) escalating, the technical respect. Default: all three as post-quest pages.
7. **The Family Cookbook and Nana's Ledger (REWARD NEEDED).** What "top-tier cooking unlocks" means mechanically.
   Default: a key item handed over with the top cooking tier's recipes unlocked for study, and the Ledger's premium
   tier opening at the same moment.
8. **The utensil merchant who never existed.** Her `main-002` payoff sends the duo to "the merchant a little bit south
   of the inn", an open box in `content-complete.md`. Default: fix it in this sitting while her voice is warm; it is
   one line, his to rewrite.

## 6. Questions to open the sitting

- **Personality:** her shipped voice is already loud and specific: capital-letter ogling, emoji, cheerful greed, meta
  jokes. Does the folk chain hold that register the whole way, and where does the one quiet "...where did you find
  this?" sit against it?
- **Type:** the doc makes hers the town's flagship joyful line, bloodlust revealed as heritage, ending warm, with the
  Star Ocean 2 "Slayers" homage at full volume in the Matriarch. Is that the arc?
- **The duo:** in her scenes they are her eye candy and her errand boys. Jerald plays along with the meta, Rupert stays
  polite ("Well,\. yes that is sensible."). How do they take the ogling, and do they become her "partners worthy of
  it" by the cookbook, or stay hired muscle she adores?
- **Pacing:** five quests from chapter 2 to the end of chapter 4. Does she need idle lines between them, such as the
  sharpening, so the player feels the build toward Bera?
