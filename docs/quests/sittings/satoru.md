# Sitting one-pager: Satoru (`satoru-001` to `satoru-002`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [foreign-gentleman.md](../S-raevula/foreign-gentleman.md).
Scaffold: Map336 "South Section" ev15 `quests: satoru`. Prepared 2026-12-11.

**The sitting ran 2026-12-17, and every open call below is answered.** The line was built from his scenes, played
through in a hidden copy of the game, and written on 2026-12-18, with the memorial his pick from the options rendered
in the game that morning. The questline as built, including his answers, lives in
[foreign-gentleman.md](../S-raevula/foreign-gentleman.md). In short:
- The choice, the escort and the heirloom are cut. His person is his sister, staying at the Kingdom's inn.
- Quest 1 is "Prove it.": the Icebox from the Drunken Sheep's counter, shown to him and kept.
- Quest 2 is the memorial: ten Deepe Ore, a gravestone with white flowers above his spot, and no reward.
- He gives his name as the memorial's last line, and turns up at the onsen at the end.
- The expats stay as they are in Raevula, and attend the onsen too.

Everything below is the prep as it stood on 2026-12-11.

## 1. The giver

- **Satoru, the foreign gentleman.** Real event: Map336 "South Section" ev1 "foreign gentleman", standing at (27,20)
  outside the house he rents "temporarily", sprite `$Actor3-2`, face `Actor3` 2, one page with no conditions. His
  name box reads "Foreign Gentleman"; the name "Satoru" is in no shipped line.
- **Who he is, per the doc (canon per the Maker, 2026-07-24):** he is traveling **from Nare** and **passed through
  Erocia Kingdom proper** on his way here. The doc reads that as three things at once: **the impossible witness**
  ("He doesn't know it fell — he left it standing"), **Nare's third receipt** ("Nare is reachable. The route
  exists."), and **the tragedy link** ("He plans to go back the way he came. The way he came no longer exists.").
  His name means "to know": "The man who doesn't know is named Satoru. This was probably an accident. The game keeps
  doing this." Reward family: **story**, "this chain pays in truth, not loot. Maybe one heirloom."
- **The Kingdom-expat cluster he anchors:** the royal Erocian man drinking at the pub (Map031 ev7), the naren lady
  knight at the inn "on royal business" (Map028 ev8), and her royal-looking papers beside her (Map028 ev12). In the
  doc's words, "one scattered story: the people who left before it happened."
- **When his quests open:** scaffold p2 waits on sw147 "after the vampire", standing in for `main-007` (the player
  has seen the Fallen Kingdom). The doc: "Before that, Satoru is just flavor. After it, every line he says is a
  knife." This is a gate his rule keeps, in his own example (2026-11-20): "like satoru not speaking up about his
  kingdom until you stumble across a devastated kingdom from the undoing- the Fallen Kingdom". After that,
  `satoru-002` opens on `satoru-001`'s completion.

## 2. His shipped lines (the voice sample)

One line, the whole of him:

```
--- Map336 "South Section" ev1 "foreign gentleman" p1
Foreign Gentleman:
    \pop[self]This small village is quite quaint compared to
    \C[1]Erocia Kingdom\C[0] proper.\. I passed through
    there when I was coming from \C[3]Nare\C[0].
```

Nobody in the data talks to him or about him, and his clone (ev15) holds no lines yet. The expat cluster that
resolves with him, in full:

```
--- Map028 "Entrance" ev8 "naren lady knight" p1 (the inn, (23,20))
Naren Lady Knight:
    \pop[self]I'm here in Raevula visiting on \C[30]royal business\C[0].\.
    But everyone needs a break now and then.

--- Map028 "Entrance" ev12 "papers" p1 (beside her, (24,20))
(no name):
    It appears to be a bunch of very royal-looking documents.\.
    No need to ruffle her feathers, we can throw her papers on the
    ground later if the need arises.

--- Map031 "Main Bar Area" ev7 "royal erocian man" p1
Royal Erocian Man:
    \pop[self]Even a \C[30]royal\C[0] is driven to drink sometimes.

--- Map031 "Main Bar Area" ev7 "royal erocian man" p2 (sw17 "escaped mines")
Royal Erocian Man:
    \pop[self]Yes, I am still here drinking.
```

Searched every map, common event and troop for: any event wearing his sprite (`$Actor3-2`), his face (`Actor3` 2),
the name box "Foreign Gentleman", and the words "Satoru", "foreign gentleman", "Nare", "naren", "royal erocian",
"royal business" and "royal-looking". The other Nare mentions (Gilbert's believer, the adventurous duo bound for
Nare) are not about him.

His voice, for the sitting: polite, measured, faintly superior ("quite quaint compared to Erocia Kingdom proper"), a
traveler's aside. One line leaves his voice nearly a blank page.

## 3. The quests

Icon 192 (an envelope) on both. Every objective is talk-only (`Indiscriminate`) and hidden by default.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing by config;
  `satoru-002`'s objective 1 is an escort or a fetch, still OFF-SITE. No letter item exists in the database, and no
  heirloom.
- **Built in the clone so far:** the quest plumbing, the skeleton of `satoru-001`'s choice (both branches hold only
  TODO comments), and the Icebox (item 110) granted on `satoru-002`'s last beat.

### `satoru-001` "Letters Home" (lv 65, tag ch3)

- Hint before it opens: "The foreign gentleman speaks of the Kingdom like he was just there."
- Overview: "Satoru learns you are travelers and asks the simplest favor in the game: carry a letter home for him. He
  came from Nare, through the Erocian Kingdom- a kingdom he left standing. You are holding a letter addressed to a
  place you know is graves."
- Objective 0, "The simplest favor in the game: carry a letter home." Hint: "Hear Satoru's simple favor." Done log:
  "The letter is addressed to a place you know is graves."
- Objective 1, "Tell him now, or take the letter in silence." Hint: "Decide what to do with the truth." Active log:
  "Tell him now, or take the letter in silence. The duo doesn't grasp the weight. You do." Done log: "The letter is in
  your pack either way. Some deliveries weigh more than others."
- Scaffold p2 (unlock, behind sw147; objective 0 completes on this talk). TODO dialogue: the overview. Note: "The
  simplest favor in the game: carry a letter home. The player is holding a letter addressed to a place they know is
  graves."
- Scaffold p3 (objective 1). TODO dialogue: "Tell him now, or take the letter in silence." The choice is built:
  "Tell him now." (TODO: "the truth, now. The duo does not grasp the weight. The player does.") and "Take the letter
  in silence." (TODO: "the letter, taken in silence. Same trick as Gilbert's graves."). **MAKER'S CALL:** "whether and
  how this choice branches satoru-002's opening. Nothing stores it yet."

### `satoru-002` "What Remains" (lv 70, tag ch3)

- Hint before it opens: blank.
- Overview: "However the letter resolved, the truth arrives. Satoru asks for one thing: to see it- or to have
  something of it brought back to him. What he does with what he learns is his to decide."
- Objective 0, "He planned to go back the way he came. The way he came no longer exists." Hint: "Be there when the
  truth reaches Satoru." Done log: "He doesn't shout. That's somehow worse."
- Objective 1, "Some goodbyes need a witness." Hint: "Escort Satoru to the Kingdom, or bring something of it back."
  Done log: "What remains has been seen. What he builds from it is his."
- Objective 2, "A memorial? A decision to stay? Something else?" Hint: "See what Satoru chooses to become." Done
  log: "Whatever he builds stands in Raevula permanently. The expat cluster resolves with him."
- Scaffold p4 (unlock, opens once `satoru-001` is complete). TODO dialogue: the overview. Note: "The truth arrives
  from the player, or from the naren knight's investigation converging on the same silence."
- Scaffold p5 (objective 1). TODO dialogue: "Some goodbyes need a witness." **OFF-SITE / CONTENT NEEDED:** "escort
  him to the Fallen Kingdom, or bring something of it back."
- Scaffold p6 (objective 2). TODO dialogue: "A memorial? A decision to stay? Something else?" **MAKER'S CALL:** "his
  outcome (a memorial in Raevula, a decision to stay, something else). REWARD (optional): a Kingdom heirloom
  accessory, not in the DB." Built: "REWARD: the icebox, alongside whatever else he ends up giving. a cooking tool
  nothing else in the game hands out." (item 110 Icebox +1). After-effects: "the expat cluster's dialogue states
  resolve together (Map031 ev7, Map028 ev8); whatever he builds or becomes stands in Raevula permanently."
- Scaffold p7 (chain complete): "Whatever he built or became stands in Raevula permanently."
- **Reality check:** the Fallen Kingdom's band is 49-55, chapter 3 (`progression-bands.md`), below both quests'
  levels (65 and 70).

**Markers on this line:** MAKER'S CALL x2 (p3, p6), OFF-SITE / CONTENT NEEDED x1 (p5). The heirloom is an optional
reward inside p6's MAKER'S CALL, not a REWARD NEEDED. The TBD ledger lists the same three (the choice, "his outcome is
yours", the expat cluster's dialogue states moving together) and notes the heirloom is not in the DB.
`content-complete.md` carries one open box for the line: "`satoru-002`: his outcome".

## 4. Settled

- **2026-07-24:** canon per the Maker: he travels from Nare, through Erocia Kingdom proper (the doc's About).
- **2026-08-14:** both quests authored into `config.quest.json` (keys, titles, objectives, log lines). Quest data has
  no reward field, so rewards are granted by events.
- **2026-09-26:** the Icebox (item 110) placed on `satoru-002`'s last beat, one of the cooking tools handed out at the
  end of a chain ("a cooking tool nothing else in the game hands out").
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!", and a story gate stays where a story event gives the giver a reason to speak up, with Satoru as his
  own example. sw147 stays.
- **2026-11-22:** one spelling, **Nare** ("Use the common one"). Same day, `LOCKED` in `story-canon.md`: the ending's
  venue is Nare, a small onsen run by one person with a tower behind it, seeded by three shipped receipts, Satoru the
  strongest ("who literally traveled from Nare through the Kingdom — the road exists, the route is walkable").
- **2026-11-23:** his bubble rule for every line: "almost no chat dialogue should be bubble-free (if there is a person
  contextually saying the text, it should bubble)".
- **2026-12-04:** sorted "tied, keep": his gate stays, since `main-007` is what makes "every line he says is a knife".

## 5. Open calls (each with a default he can veto)

1. **Where "home" is.** Asked 2026-11-22 and never answered; he moved on, so it gets asked here, as a question, not a
   blocker. The doc's canon makes Nare his home, but "Letters Home" sends a letter to "a place you know is graves",
   which only works if the letter goes to the Kingdom. Default: Nare stays his home, and the letter is for someone he
   left in the Kingdom along the road (the doc's "business, ties, or people he left along that road"), so a man
   writes to people he thinks are waiting. The title may want a small tweak to match.
2. **The choice (MAKER'S CALL, p3).** Nothing stores which way the player went. Default: remember it, and let
   `satoru-002`'s opening differ by one beat: told, he already knows when it opens; silent, the truth reaches him
   through the naren knight's investigation, the doc's second source.
3. **The escort or the fetch (OFF-SITE / CONTENT NEEDED, p5).** An escort means an ally or follower setup, and
   Yelena's den is the precedent for how heavy that is (an actor, an AI test room, the Providence lock). Default:
   "bring something of it back", one keepsake picked up at a set spot in the Fallen Kingdom. If he wants the walk,
   Satoru waits at the Kingdom's gate as an event for one scene there, not as a party member.
4. **His outcome (MAKER'S CALL, p6).** A memorial, staying, something else. Default: a small memorial he builds and
   tends beside his rented house in the South Section, standing there for the rest of the game.
5. **The heirloom (optional reward).** Not in the DB, and the folk reward items get no row until talked through
   (2026-11-22). Default: no heirloom, since the Icebox already pays and his chain "pays in truth, not loot".
6. **The expat cluster's after-states.** The royal at the pub already has two pages (base, and after sw17 "escaped
   mines"); the naren knight and her papers have one each. Default: one new page apiece after `satoru-002`, written
   in this sitting.
7. **The levels.** lv 65 and 70 sit above the Fallen Kingdom's 49-55, and nothing in the chain fights. Default: retune
   both to about 55, where sw147 lands.
8. **Where the pages live.** The clone (ev15) stands at (28,20), one tile east of his real event at (27,20). Default:
   as with Mittens, keep the clone while writing and fold the pages into ev1 afterward.

## 6. Questions to open the sitting

- **Personality:** one line, polite and faintly superior about "quaint" Raevula. Who is he: a merchant, a courtier, a
  tourist? How formal is his speech, and does he warm to the duo before the truth lands?
- **Type:** the doc makes his the game's quiet tragedy: "every line he says is a knife", paid in truth. Is this the
  one line that stays fully serious, or does comedy leak in through the duo?
- **The duo:** the design rests on their not grasping the weight while the player does. How oblivious are they, and
  if the player chooses to tell him, which of them says it?
- **His name:** "The man who doesn't know is named Satoru." Lean on it anywhere, or leave it buried?
