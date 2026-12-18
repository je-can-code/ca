# Sitting one-pager: Vanderslop and Peter (`richpoor-001` to `richpoor-010`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [rich-and-poor.md](../NE-raevula/rich-and-poor.md).
Scaffold: Map020 "Northeast Section" ev52 `quests: richpoor`. Prepared 2026-12-11.

**The sitting ran 2026-12-17 to 12-18, and every open call below is answered or cut with its quest.** The line went
from ten quests to three, was built from his scenes, played through in a hidden copy of the game, and written on
2026-12-18. The questline as built, including his answers, lives in [rich-and-poor.md](../NE-raevula/rich-and-poor.md).
In short:
- Three quests at the inn door: Tribute (three Wilted Greens), The Tunic (a Verte Tunic for Peter, who pays 500G) and
  The Bill (three What the Ground Gave, paid for with the Cocotte). A coda follows once the duo leave and come back.
- Vanderslop is the mayor's son, cut off before the line starts, starving, and too proud to say thank you. Peter grew
  up with him and tells the duo in The Tunic. Vanderslop never admits it.
- `richpoor-004` to `-010` are cut, and the scaffold with them. The ten-quest version stays in the quest doc.
- What the Ground Gave gained 3 Big Ass Potatoes and a description in his own words.
- No new maps, and nobody's sprite changes.

Everything below is the prep as it stood on 2026-12-11.

## 1. The givers

- **Two givers, one chain.** Scaffold p1: "The a-quests are Vanderslop (ev39), the b-quests are Peter (ev40). One
  clone carries both; split them when the dialogue lands." So 001, 003, 005 and 007 are his; 002, 004, 006 and 008
  are Peter's; 009 and 010 belong to both.
- **Vanderslop, the rich man.** Real event: Map020 "Northeast Section" ev39 "rich ass man", sprite `$People4-2`, one
  page with no conditions, standing still at (21,11) outside the Comfy Bear Inn. Name box "Rich Ass Man", face
  `People4` 2.
- **Peter, the average man.** Real event: ev40 "average man", sprite `$People4-6`, standing right beside him at
  (22,11). Name box "Average Man", face `SF_People1` 2, which the Skeptical Man (ev34, wary of "this merchant") also
  wears.
- **Who they are, per the doc (drafted in planning, so unconfirmed until he says):** "Vanderslop is obviously haughty
  taughty and a huge fucking jerk, while Peter is... extremely average and normal." Vanderslop "is the son of Wyatt
  the Mayor of Raevula and flaunts his wealth in the faces of everyone he has the opportunity to. (Character register:
  Saiki K's Saiko heir — outrageous wealth, thrown directly into peasant faces, at volume.)" Peter is "a passionate
  farmer with a penchant for potatoes", badgered by a man who thinks he "should obey him on lineage alone". Iris,
  the calculating heroine, is Vanderslop's fiancée who "actually hates Vanderslop" and "pines for Peter for all his
  stable normalcy". On Peter's gear: "The most defensively versatile man in Erocia wears anything he wants and uses
  it to farm potatoes. This is not a bug. This is the character."
- **When the chain opens:** scaffold p2 says `GATE: none` ("The two argue outside the inn from the start"), so
  `richpoor-001` opens from arrival in Raevula. That is his rule (2026-12-04): "ALL quests are available basically as
  soon as the character exists to give a quest." Each later quest waits only on the one before it; p10, p15 and p22
  carry `GATE: none` notes of their own.

## 2. Their shipped lines (the voice sample)

One line each, on ev39 p1 and ev40 p1, shipped since at least 2021-02-14:

```
--- Map020 "Northeast Section" ev39 "rich ass man" p1
Rich Ass Man:
    \pop[self]Let me tell YOU KIND SIR- YOU CAN JUST FUCK OFF.

--- Map020 "Northeast Section" ev40 "average man" p1
Average Man:
    \pop[self]I have no idea why this pompous ass is yelling at me.\.
    I didn't even look at him or try to talk to him.
```

**Approved but not shipped:** Peter gives Jerald's "Quicksilver" fork quest, approved as a draft on 2026-11-06 and
kept in [fork-quests.md](../fork-quests.md), not in `config.quest.json` yet. These are its lines for this pair,
verbatim:

```text
Just Enough. An Outlaw steals his pouch.
"How far did he get?"
"About a stone's throw."
(One throw, fight over.)
Rupert: You're not even going to loot him?
Jerald: Unnecessary.
Rupert: ...Who are you?

Try-Hard. Peter asks Jerald to move an old suit of armor a little to the left. It hits him.
Peter:  Oh, it does that.
(Then it's 1v1 with a Tsukumogami.)
Rupert: Forty-five seconds on a scarecrow. Try hard.

Contemptuous. Vanderslop's hired sumo wrestlers, Komusubi and Sekiwake, with him yelling prices as they die.
Vanderslop: THAT ONE HAD A PENSION!!
Vanderslop: LOOK AT ME WHEN I AM YELLING AT YOU.
            (Jerald looks.)
Vanderslop: NO. STOP. NOT LIKE THAT.
Peter:      I've never seen anyone look at him with so much contempt. And I've been not looking at him
            for years.
```

That is everything for these two. No scene has the duo talking with them or about them, and the clone holds no lines
yet. The mayor's page, once Peter, is Frederick (see Settled). The "Rich Man from out of town" (Map020 ev37)
is someone else. Searched every map, common event and troop for: any event wearing the clone's sprite, both men's
faces, their name boxes, bubbles popped from either event, and the words "Vanderslop", "Peter", "Wyatt", "rich man",
"rich ass man" and "average man".

## 3. The quests

Every objective is hidden by default. Icon 282 (potato) on all ten.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** 001 (lv 10) fetches 3
  Wilted Greens (item 701, a vegetable dish). 002 (lv 10) fetches the Verte Tunic (armor 43). 003 (lv 20) fetches 3
  What the Ground Gave (item 775, a vegetable dish). 004 (lv 25) fetches Regular Shoes (armor 65). 005 (lv 80) fetches
  both dishes again, plus a centerpiece and a vanity farm that don't exist yet. 006 (lv 82) slays 8 Wolftraps
  (tier 1, Raevula fields lv 2 to 8) and 2 Mantraps (tier 2, lv 23, the Crossroads and the Outer Cliffs), and digs 20
  Brown Potatoes (item 316) from plots that don't exist yet. 007 to 009 (lv 85 to 88) are story beats with no fight.
  010 (lv 100) costs 1,000,000G.
- **Built in the clone so far:** the quest plumbing, the fetch turn-ins (p3, p5, p7, p9, p12, p14), the Cocotte handed
  over up front on 005's commission page (p10), the 1,000,000G check (p23), and two choices with empty branches
  (Redemption or Ruin on p21, the hire on p24). No lines.

### `richpoor-001` "Tribute" (lv 10, tag ch1), Vanderslop

- Hint before it opens: "Someone is yelling about peasants outside the inn."
- Overview: "Vanderslop is absolutely livid with Peter's ignorance of his own inferiority, and demands tribute in the
  form of delicious food. What kind of salad can even be served to a fuckwad like Vanderslop? \item[701], naturally.
  Three of them."
- Objective 0, "The rich one is demanding tribute from the normal one, at volume." Hint: "Listen to Vanderslop's
  tribute demands." Done log: "Tribute demanded: salad. Three of them. He was specific."
- Objective 1 (Fetch 3 Wilted Greens, item 701), "Peter has the materials; the salads won't assemble themselves."
  Done log: "Three salads, wilted to perfection."
- Objective 2, "The leafy tribute must be delivered to its demander." Hint: "Deliver the tribute to Vanderslop."
  Done log: "He ate all three without offering anyone a bite. Of course he did."
- Scaffold p2 (unlock). TODO dialogue: the overview, still naming "The Wilted Wolftrap Salad". Note: "Character
  register: Saiki K's Saiko heir. The salad is Cold Potato Salad (item 607, tier 1): Peter's produce, naturally."
- Scaffold p3 (objective 2). TODO dialogue: "The leafy tribute must be delivered to its demander." Takes 3 of item
  607 Cold Potato Salad.

### `richpoor-002` "Helping Hand" (lv 10, tag ch1), Peter

- Overview: "With Vanderslop appeased for now, Peter has a humble request of his own: his farming tunic has lost its
  Verte shimmer entirely. Restore its gloss so he can farm the harsh elements of Erocia safely once again."
- Objective 0, "A humble request from a humble man, for once." Hint: "Hear Peter's humble request." Done log: "One
  \armor[41], entrusted to your care."
- Objective 1 (Fetch the Verte Tunic, armor 43), "The tunic's lost gloss must be replenished." Done log: "The shimmer
  is back."
- Objective 2, "A farmer without his tunic is a farmer at the mercy of the elements." Hint: "Return the restored tunic
  to Peter." Done log: "Peter can farm the harsh elements of Erocia once more."
- Scaffold p4 (unlock). TODO dialogue: the overview. Note: "Dilapidated Tunic is armor 41 if you want the hand-over to
  be literal; the Fetch tracks the restored Verte Tunic (armor 43)."
- Scaffold p5 (objective 2). TODO dialogue: "A farmer without his tunic is a farmer at the mercy of the elements."
  Takes the Verte Tunic.

### `richpoor-003` "Panegyric" (lv 20, tag ch2), Vanderslop

- Overview: "Vanderslop is raging again, unable to comprehend how Peter isn't disappointed with himself for not being
  wealthy. 'If you're truly happy, then prove it by showing me the fruits of your labor.' Peter provides the produce;
  you provide the cooking. Three \item[775] ought to do it."
- Objective 0, "The logic is flawed, but the volume is impressive." Hint: "Endure Vanderslop's latest rant and collect
  Peter's produce." Done log: "Produce collected. Dignity, less so."
- Objective 1 (Fetch 3 What the Ground Gave, item 775), "The fruits of Peter's labor, apparently, are \item[775]."
  Done log: "Three \item[775]. The fruits have been laboured."
- Objective 2, "Proof of happiness, served in a bowl." Hint: "Present the fruits of Peter's labor to Vanderslop." Done
  log: "Sated. For now."
- Scaffold p6 (unlock). TODO dialogue: the overview, still naming "Three Seeing Jambalayas". **CONTENT NEEDED:**
  "Peter provides the produce for the dish. Give the ingredients here once the recipe is settled."
- Scaffold p7 (objective 2). TODO dialogue: "Proof of happiness, served in a bowl." Takes 3 of item 524, a blank row.

### `richpoor-004` "Friend in Need" (lv 25, tag ch2), Peter

- Overview: "Peter can finally get to the original reason he came to Raevula: replacement shoes. Long farm hours wore
  his soles to the bone. His ask is simple: just some Regular Shoes. Coincidentally, those are tier-5 shoes."
- Objective 0, "The simplest request in the game, from the most normal man in it." Hint: "Hear Peter's simple shoe
  request." Done log: "The request is simple. The shoes are not."
- Objective 1 (Fetch Regular Shoes, armor 65), "The most normal shoes that money can barely buy." Done log: "Regular
  Shoes acquired. 'Regular'. Sure."
- Objective 2, "A farmer runs on his feet; the feet deserve better." Hint: "Deliver the shoes to Peter." Done log:
  "The most defensively versatile man in Erocia, fully shod, off to farm potatoes."
- Scaffold p8 (unlock), TODO dialogue: the overview. Scaffold p9 (objective 2), TODO dialogue: "A farmer runs on his
  feet; the feet deserve better." Takes the shoes.

### `richpoor-005` "Out-Farmed" (lv 80, tag ch4), Vanderslop

- Hint before it opens: "Vanderslop is planning something big, loud, and petty."
- Overview: "The tributes stopped working, and Peter's land isn't for sale- so Vanderslop is doing the pettiest thing
  money CAN do: standing up a bigger, fancier, hired-labor farm right next door to make Peter's plot irrelevant.
  You've been hired to cater the grand opening."
- Objective 0, "A banquet commission from the pettiest man alive." Hint: "Take Vanderslop's catering commission."
  Done log: "Commissioned. It's a job. It's fine. It's fine."
- Objective 1 (Fetch 3 Wilted Greens), "The full tribute menu rides again, one last time." Done log: "Salads: done."
- Objective 2 (Fetch 3 What the Ground Gave), "No vanity banquet is complete without the \item[775] course." Done log:
  "\item[775]: done."
- Objective 3, "The banquet needs a crown jewel worthy of the occasion, whatever this occasion is." Hint: "Prepare a
  top-tier centerpiece dish worthy of a vanity banquet." Done log: "The centerpiece is complete. It's beautiful. It's
  for a terrible cause."
- Objective 4, "Mid-prep, it becomes very clear exactly what this party is celebrating." Hint: "Deliver the banquet to
  Vanderslop's new farm operation." Done log: "The grand opening of a farm built entirely out of spite."
- Scaffold p10 (unlock). "GATE: none. Offered as soon as richpoor-004 is done. Vanderslop stands up the vanity farm
  and hires the duo to cater its grand opening." TODO dialogue: the overview. Built: "REWARD (up front): vanderslop
  supplies the oven for his own banquet. peak pettiness, and the cocotte's only source." Gives the Cocotte (item 107).
- Scaffold p11 (objective 3). TODO dialogue: the objective. **CONTENT NEEDED:** "the top-tier centerpiece dish, newly
  learnable at this chapter's kitchen tier. Make this a Fetch once the row exists."
- Scaffold p12 (objective 4). TODO dialogue: the objective. **OFF-SITE / CONTENT NEEDED:** "the vanity farm map next
  door to Peter's. The player clocks mid-prep exactly what this party is celebrating." Takes 3 of item 607 and 3 of
  item 524.

### `richpoor-006` "The Harvest" (lv 82, tag ch4), Peter

- Overview: "Peter's counter to being out-scaled is the only move he has and the only one that matters: not more
  crop, BETTER crop- the best harvest of his life, delivered to the same market on the same day. He asks for two days
  of honest farm labor. Two ex-gods, potato-digging."
- Objective 0, "Not more crop. Better crop. The man has one move and it's the right one." Hint: "Hear Peter's plan to
  answer the vanity farm." Done log: "Two days of honest labor, promised. By demigods. To a potato farmer."
- Objective 1 (Slay 8 Wolftrap, enemy 301), "The plots are infested, and the potatoes deserve better." Done log: "The
  plots are Wolftrap-free."
- Objective 2 (Slay 2 Mantrap, enemy 302, flagged optional), "A couple of nastier ones burrowed in too, for the
  thorough." Done log: "Extra-thorough pest control, complete."
- Objective 3 (Fetch 20 Brown Potato, item 316), "Two experts, one field, zero words exchanged. They simply dig." Done
  log: "Twenty potatoes of championship quality. Jerald and Peter never exchanged a word. They didn't need to."
- Objective 4, "Same market. Same day. Best harvest of his life." Hint: "See the harvest to market alongside Peter."
  Done log: "The town chose the better crop. Money can't buy what soil remembers."
- Scaffold p13 (unlock). TODO dialogue: the overview. Note: "Two ex-gods, potato-digging. Jerald ("The Potato
  Expert") and Peter recognize each other across the species barrier and do not explain."
- Scaffold p14 (objective 4). TODO dialogue: the objective. Note: "The optional Bloodtrap slay (objective 2) is not
  actually optional to the sequencer: isOptional is stored and never read, so the potato harvest waits on it. Either
  clear it, or drop the flag from the data." **CONTENT NEEDED:** "potato plot interactions on Peter's farm map that
  yield Brown Potatoes (item 316); the optional TIME deadline (two in-game days) is unwired." Takes the 20 potatoes.

### `richpoor-007` "The Collapse" (lv 85, tag ch4), Vanderslop's absence

- Hint before it opens: "Vanderslop's spot outside the inn is conspicuously empty."
- Overview: "And then the money stops. The fortune was always Wyatt's, and Wyatt is dead- the estate was never
  actually Vanderslop's to spend. The vanity farm collapses overnight, the tributes are unaffordable, and the man
  himself is suddenly, conspicuously gone. What IS a Saiko-heir with no inheritance? For now: nobody knows."
- Objective 0, "No ranting. No raving. Something is wrong." Hint: "Notice the empty spot outside the Comfy Bear Inn."
  Done log: "He's not there. He's ALWAYS there."
- Objective 1, "The town that spent years dodging his rants has no idea where he went." Hint: "Ask around town about
  where Vanderslop went." Done log: "He's just... gone. Huh."
- Scaffold p15 (unlock). "GATE: none. Offered as soon as richpoor-006 is done. Nothing kills his money: he has been
  broke all along and refuses to admit it. The collapse is the lie running out." Note: "The absence is the content."
  **CONTENT NEEDED:** "a hidden page on Vanderslop's event (ev39) for this window so his spot is conspicuously empty."
- Scaffold p16 (objective 1). **CONTENT NEEDED:** "townsfolk lines about where Vanderslop went. No objectives beyond
  dialogue; this is a story beat."

### `richpoor-008` "His Keeper" (lv 85, tag ch4), Peter

- Overview: "It is Peter- of course it is Peter- who asks you to go check on him. The man Vanderslop spent years
  humiliating is the only person in Raevula who noticed he stopped eating. 'He demanded three salads a week. A man
  doesn't just stop demanding salads.'"
- Objective 0, "The tormented worries for the tormentor. Naturally." Hint: "Hear Peter's concern for his tormentor."
  Done log: "Someone should check on him. That someone is you."
- Objective 1, "The first food in this entire saga that is given, not demanded." Hint: "Prepare a hot meal to bring
  along- any cooked dish will do." Done log: "One hot meal, made with something dangerously close to sympathy."
- Objective 2, "Rock bottom has a location, and someone is at it." Hint: "Find Vanderslop at his rock bottom." Done
  log: "Unwashed, unwealthy, and- for the first time in the entire chain- honest."
- Scaffold p17 (unlock). TODO dialogue: the overview.
- Scaffold p18 (objective 1). **CONTENT NEEDED:** "the "any cooked dish" check. Indiscriminate by design; branch on a
  cooked-dish test here once a food-tier gate exists."
- Scaffold p19 (objective 2). **OFF-SITE / MAKER'S CALL:** "Vanderslop's rock-bottom venue. The doc suggests the Red
  Baron's darkest corner (Map031). Unwashed, unwealthy, and honest for the first time."

### `richpoor-009` "The Fork" (lv 88, tag ch4), both

- Overview: "The conclusion. Stripped of everything, what Vanderslop becomes next is decided here- and Peter,
  naturally, extends the only offer that matters: honest work, and the shirt off his own back. Literally. THE tunic."
- Objective 0, "The chain's tribute economy ends with a gift." Hint: "Deliver Peter's restored Verte Tunic to
  Vanderslop." Done log: "The tunic has a new farmer. Maybe."
- Objective 1, "Redemption or ruin- his call, with nothing left to spend on the answer." Hint: "See how Vanderslop
  answers the offer." Done log: "The triangle resolves. Peter has no idea he won anything. He never thought he was
  competing."
- Scaffold p20 (unlock). Note: "It comes from Peter, not the player's bag; a give-then-take of armor 43 works if you
  want it visible."
- Scaffold p21 (objective 1). A choice, "Redemption." or "Ruin.", with these notes in its branches: "REDEMPTION:
  stripped of everything, Vanderslop takes the only work on offer, Peter's farm. Terrible at it, then adequate, then
  horribly proud of a harvest. His lineage claim gets withdrawn honestly or re-founded on worth." / "RUIN: he doubles
  down, presses the mayorship as a naked grab, is rejected by a town that remembers his father, and calcifies into
  the bitter man his money used to hide." **OUTCOME STORAGE NEEDED:** "no switch exists for redemption vs ruin. It
  feeds frederick-002 (the succession) and richpoor-010 (the hire list)." After-effects: "The duo spent the chain
  assuming Peter was the joke and exits having met the only man in Erocia who already has what they are questing
  toward."

### `richpoor-010` "The Deed" (lv 100, tag ch5), the coda

- Hint before it opens: "The vanity farm is going on the market."
- Overview: "The vanity farm survived its owner's bankruptcy, and now it's on the market. And who on this continent is
  drowning in gold? You are. Buy the farm, hire your farmer, and see what happens when you're handed Vanderslop's exact
  position: landowner, employer, rich beyond need."
- Objective 0, "An entire farm operation, gently used, one previous owner (bankrupt)." Hint: "Attend the probate sale
  of the vanity farm." Done log: "The paperwork is real. The price is... substantial."
- Objective 1, "Twenty hours of monster wallets finally have somewhere to go." Hint: "Pay the 1,000,000G and take the
  deed." Done log: "You own a farm now. A FARM."
- Objective 2, "A farm needs hands, and two candidates exist. One is having a very humbling year." Hint: "Hire your
  farmer- Peter, and perhaps another." Done log: "The farm has hands. Return daily for the fruits- and roots- of their
  labor."
- Scaffold p22 (unlock). "GATE: none. Offered as soon as richpoor-009 is done. The farm goes on the market off the back
  of his collapse, with no probate and no Frederick involved." **OFF-SITE / CONTENT NEEDED:** "the vanity farm map and
  the probate sale scene."
- Scaffold p23 (objective 1). Built: a 1,000,000G check that takes the gold. Note: "The 1,000,000G price is a
  ballpark; it is the game's first true gold sink."
- Scaffold p24 (objective 2). A choice: "Hire Peter." / "Hire Vanderslop." / "Hire both." **CONTENT NEEDED:** "the
  daily TIME-driven produce crate loop (potatoes guaranteed, seasonal extras to taste). Both hired: the rivals farm
  side by side and the output improves." Note: "Vanderslop is hireable on the redemption path only; on ruin he is too
  bitter to ask. No outcome switch exists yet, so all three options show for now."
- Scaffold p25 (chain complete): "A farm, two hirelings, and a mirror. No prompt, no judgment."

**Markers on this line (counted by script):** CONTENT NEEDED x9 (p6, p11, p12, p14, p15, p16, p18, p22, p24),
OFF-SITE x3 (p12, p19, p22), MAKER'S CALL x1 (p19), plus one OUTCOME STORAGE NEEDED (p21) and the OPEN canon ruling
on p1. No REWARD NEEDED. The TBD ledger adds the farm ruling, the money-killer interlock ("Decide before wiring 007"),
005's centerpiece and vanity farm, 006's plots and deadline, 008's venue, 009's outcome storage and 010's price, loop
and hires. `content-complete.md` carries four open boxes: 003 and 005's "blank row, item 524", 005's vanity farm map,
006's potato plots, and 010's daily produce crate loop.

## 4. Settled

- **2021-02-14 or earlier:** the two ship on Map020 ev39 and ev40, one line each.
- **2026-08-14:** all ten quests authored into `config.quest.json`. Quest data has no reward field.
- **2026-08-20:** the doc's two dishes, the Wilted Wolftrap Salad and the Seeing Jambalaya, are cut from the database.
- **2026-09-08:** the scaffold clone lands on Map020 as ev52, one clone for both men.
- **2026-09-22, his picks:** the tribute salad is Wilted Greens (item 701) in 001 and 005, and the fruits of Peter's
  labor are What the Ground Gave (item 775) in 003 and 005, written into the quest text as `\item[N]` codes, because
  he prefers codes that follow a rename.
- **2026-09-29:** the Cocotte (item 107, the oven) goes on 005's commission page, where Vanderslop "supplies the oven
  for his own banquet". It is the Cocotte's only source.
- **2026-11-06:** Jerald's "Quicksilver" fork quest, given by Peter, is approved as a draft (Just Enough, Try-Hard,
  Contemptuous).
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" **And his call on this line:** Vanderslop "will be broke all along- he just refuses to admit it. He is
  basically fucking not being true at all to himself. It's why he embraced working on the farm." So nothing kills
  his money: no Frederick probate freeze, no harvest-war gamble. The Collapse is the lie running out, inside his own
  line, and p15 and p22 got their `GATE: none` notes that night. The same talk, on Iris: "iris discovering that
  vanderslop is broke because she digs and uncovers the truth? that basically writes the questline itself."
- **2026-11-23:** quest icon 282 (potato) on all ten. Also his bubble rule for every line: "almost no chat dialogue
  should be bubble-free (if there is a person contextually saying the text, it should bubble)".
- **2026-12-04:** p2 lost its story switch (sw24, the mayor wolf) and reads `GATE: none`, so the chain opens from
  arrival ("yeah open those up and pull frederick's down a bit"). Frederick's chain moved to the mayor's death.
- **2026-12-11:** the mayor's page is Frederick, not Peter: "We can rename the page to Frederick since that is the
  quest name we gave him. That's just stale." His 11 name boxes (Map037 ev6 p2, Map043 ev4), the mayor's
  "Frederick,\. I have changed my mind." and both of his event labels now say Frederick, so the only Peter left is
  the average man.

## 5. Open calls (each with a default he can veto)

1. **Peter's farm (the doc's OPEN canon ruling).** (a) his own plot near Raevula, (b) the land Millie abandoned when
   she fled to the Forest of Dreams ("opens a lovely Millie-returns beat"), or (c) something else. Everything authored
   assumes (a) and never puts the land up for sale. It decides where 006's plots and 005's vanity farm go. Default:
   (a).
2. **Text that still says something killed his money.** His 11-20 call never reached the doc's unlock note ("The back
   half (4a onward) still waits on his estate, through Frederick's chain", written 12-04), scaffold p2's own note
   ("the chain's back half still waits on his estate through Frederick's chain"), the doc's 4a interlock (still
   "PROPOSED"), the ledger ("Decide before wiring 007"), 007's overview ("The fortune was always Wyatt's, and Wyatt
   is dead") or 010's first objective ("Attend the probate sale"), while the doc's coda still names Frederick the
   executor. Only p15 and p22 follow his call. Default: his call stands, and the rest is reworded
   to match when the pages are written.
3. **The turn-ins take the wrong dishes.** The quests fetch his 09-22 picks, but the clone's turn-ins still take the
   old rows: p3 takes three Cold Potato Salads (607), p7 three of item 524 (a blank row), and p12 both. As built, the
   quest moves on and the player keeps the dishes. The TODO beats and the doc still name the cut dishes;
   `content-complete.md` still lists the blank row, and the ledger still points 006's potatoes at item 311 (the
   data says 316). Default: everything follows his 09-22 picks.
4. **Is the Fork still a fork?** p21 gives the player "Redemption." or "Ruin.", objective 1 calls it "his call", and
   no switch stores the answer (OUTCOME STORAGE NEEDED, feeding `frederick-002` and 010's hires). His 11-20 line
   reads as if redemption is the arc: "It's why he embraced working on the farm." Default: redemption is the ending,
   the choice and its switch go, and 010's three hires all stand.
5. **The levels.** The chain runs lv 10 to 100 across ch1 to ch5, but by his 11-20 rule each quest opens as the last
   ends, and nothing in the back half fights above lv 23: 006's pests are Wolftraps (lv 2 to 8) and two Mantraps
   (lv 23) against its lv 82. Default: each quest's ask sets its level. 005 follows its centerpiece's kitchen tier,
   006 its pests (or swap in the trap line's lv 85 tier, the Giantrap, if the harvest should be a real fight), 007
   to 009 follow 006, and 010 its price.
6. **The optional Mantraps.** p14's note says the optional flag on objective 2 "is stored and never read, so the
   potato harvest waits on it" (the note still calls them Bloodtraps; enemy 302 is the Mantrap now). The doc already
   asked "+ 2× Mantrap?". Default: drop the flag, so the two Mantraps are simply part of the pest control.
7. **The farms and the plots (CONTENT NEEDED).** Default: one map holds both farms side by side ("right next door"),
   and each plot is an interaction that yields one Brown Potato. The "optional TIME spice" (two in-game days) stays
   out, and the two days live in the dialogue.
8. **Rock bottom (MAKER'S CALL) and the hot meal.** Default: the Red Baron's darkest corner (Map031), as the doc
   suggests, and "any cooked dish" means any dish in the bag, one of which is taken at the visit.
9. **The coda's loop (CONTENT NEEDED).** Default: one crate a day (J-Time), potatoes guaranteed, more with both men
   hired; the "seasonal extras" are his.
10. **Contemptuous needs a fallback** (`fork-quests.md`, issue 6): it "needs Vanderslop rich and outside the inn, and
    `richpoor-007` ends both." Default: settle it in Jerald's fork-quest pass, not this sitting.

## 6. Questions to open the sitting

- **Personality:** Vanderslop's one shipped line is all-caps contempt, and Peter's is baffled and reasonable. Is
  Vanderslop the doc's Saiko heir, a man shouting to hide that he's broke (your 11-20 call), or both at once? Is
  Peter's normalcy played straight, or as a quiet superpower?
- **Type:** ten quests that start as a comedy of tributes and end as a redemption, with a farm for the player. Where
  does it turn: at the Collapse, or earlier?
- **The duo:** the chain has them "assuming Peter was the joke". Who takes Vanderslop's jobs with a straight face, and
  who's on Peter's side from the start? Jerald and Peter dig "zero words exchanged": what does Rupert make of that?
- **Iris:** does she appear in this line at all, or only in her own, where she digs up the truth?
