# Sitting one-pager: Iris (`iris-001` to `iris-003`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [calculating-heroine.md](../SW-raevula/calculating-heroine.md).
Scaffold: Map563 "TESTING: Unshipped Quests" ev7 `quests: iris`, parked there 2026-12-18 from Map033 "Entrance"
(inside the Withered Thorn) ev6 while the chain waits past 1.0.0. Prepared 2026-12-11.

## 1. The giver

- **Iris, the calculating heroine.** Real event: Map033 "Entrance" ev4 "calculating heroine", inside the Withered Thorn,
  sprite `$Actor1-1`, one page with no conditions, wandering a custom route from (3,5) (`<moveSpeed:4.1>`). Her name
  box reads "Fellow Shopper", face `Actor1` 1. The weapon-hungry shopper on Map032 ev13 wears the same name box with
  another face.
- **Who she is, per the doc (drafted in planning, so unconfirmed until he says):** "Pair-doc with rich-and-poor — same
  triangle, her side. Canon: Vanderslop's fiancée, hates him, agreed to the engagement 'due to reasons,' pines for
  Peter and his stable normalcy." Its pitch for the buried truth: "the 'calculating' was never coldness — it was
  survival math. The engagement was an equation she solved under duress (the 'reasons': family debt, obligation —
  exact terms OPEN), and she has been quietly running the numbers on her own escape ever since. She window-shops
  alchemy goods because pricing volatile reagents is how she keeps her mind sharp. The town reads her as mercenary.
  She's actually the most disciplined person in it." Reward family: "appraisal/economics — market insight, item
  appraisal, drop-value intel."
- **When her quests open:** scaffold p2 says `GATE: none` ("Her errands need nothing to have happened first"), so
  `iris-001` opens from arrival in Raevula. That is his rule (2026-12-04): "ALL quests are available basically as soon
  as the character exists to give a quest." p7 says `GATE: none` for `iris-002` too, while p2's note says `iris-002`
  "keeps its own succession interlock" (see open call 1).

## 2. Her shipped lines (the voice sample)

One line, on ev4 p1, shipped since at least 2026-02-09:

```
--- Map033 "Entrance" ev4 "calculating heroine" p1
Fellow Shopper:
    \pop[self]You can never be too safe!
```

**Drafted in the doc, never shipped or approved as lines:** the duo's answers to her question in `iris-002`, and the
narrator box that follows them (the scaffold's p8 quotes the first two):

```text
J: "Sword in ass, obviously."
R: "Ensured they regretted their life decisions for all eternity."

(deep narrator voice) "What Iris hears:"
J: Follow through with YOUR truth — only you know it.
R: Plan for a future where you are free, and finally happy.
```

And the black-market beat after `iris-003`:

```text
J: "Hey fatty, I wanna buy that." (points at a ridiculously priceless artifact)
G: "What? Why would you wanna buy that?"
R: "Iris told us it's probably useful, and that you'd give us a second shop scene if we pointed at that."
G: (grumbles about kids not being able to keep their yaps shut as he opens the secondary
   "rare accessory" shop scene)
```

No shipped scene has the duo talking with her or about her, and her clone holds no lines yet. Searched every map,
common event and troop for: any event wearing her sprite, her face (`Actor1` 1), her name box, bubbles popped from
her event, and the words "Iris", "calculating heroine", "fellow shopper" and "Withered Thorn".

## 3. The quests

All three are talk-only (`Indiscriminate`) objectives, every one hidden by default. Icon 207 (abacus) on each.
Scaffold p1: "Pair with the rich-and-poor clone (Map020): same triangle, her side. The real heroine event (ev4)
wanders; this clone stands still."

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing to fetch or
  slay. `iris-001` (lv 12) is errands in town, one of them at Gilbert's stall. `iris-002` (lv 85) is a conversation,
  and `iris-003` (lv 88) a conversation and a walk to Peter's farm, which doesn't exist yet (the Richpoor sitting's
  farm ruling). The levels gate nothing.
- **Built in the clone so far:** only the quest plumbing (unlock, tracking, progress, map refresh). No lines, no pay,
  no shop.

### `iris-001` "Cost-Benefit" (lv 12, tag ch1)

- Hint before it opens: "The woman at the Withered Thorn is pricing things she never buys."
- Overview: "Iris hires you for oddly specific errands: price checks at Gilbert's stall, weight-verification of trade
  goods, one discreet appraisal. She pays exactly fair market rate, to the coin. She doesn't say what the ledger is
  for."
- Objective 0, "Price checks, weight checks, one discreet appraisal." Hint: "Take Iris's oddly specific job offer."
  Done log: "Hired, at exactly fair market rate. To the coin."
- Objective 1, "Gilbert's prices, audited at last." Hint: "Run the price checks at Gilbert's stall." Done log: "Prices
  recorded. Gilbert pretended not to notice. He noticed."
- Objective 2, "Weights and measures, measured." Hint: "Verify the weights of the trade goods." Done log: "The goods
  weigh what they claim. Mostly."
- Objective 3, "One item, appraised quietly, no questions asked." Hint: "Handle the discreet appraisal." Done log:
  "Appraised and logged. Whatever this ledger is, it's thorough."
- Objective 4, "She counts it out to the coin." Hint: "Collect your exactly-fair payment." Done log: "Paid in full-
  plus a lesson in reading probabilities. The Monsterpedia now shows drop odds."
- Scaffold p2 (unlock). TODO dialogue: the overview. Note: "She pays exactly fair market rate, to the coin. The player
  is helping her build a ledger. It is an exit fund."
- Scaffold p3 (objective 1). **OFF-SITE:** "price checks at Gilbert's stall (Map020 ev31). Retroactively the setup
  for iris-003."
- Scaffold p4 (objective 2). **CONTENT NEEDED:** "weight-verification of trade goods."
- Scaffold p5 (objective 3). **CONTENT NEEDED:** "one discreet appraisal."
- Scaffold p6 (objective 4). **REWARD NEEDED:** "the exactly-fair payment (gold amount TBD)." **ENGINE WORK:** "after
  this quest the Monsterpedia bestiary displays drop percentages and SDP drop chances for observed monsters. Flag for
  a plugin session." The doc's after-effect: "the duo doesn't get sharper eyes — they get her habit of *reading the
  probabilities*."

### `iris-002` "The Variables" (lv 85, tag ch4)

- Overview: "The dead mayor's money stops flowing, Vanderslop's leverage evaporates- and with it, the 'reasons.' Her
  equation's constraints just changed. She asks the player one question, genuinely."
- Objective 0, "The constraints just changed. The whole equation is open again." Hint: "Find Iris re-running her
  numbers." Done log: "For the first time, the ledger has no answer prepared."
- Objective 1, "'What did YOU do, when you got strong enough that nobody could make you do anything?'" Hint: "Answer
  her question honestly." Done log: "The answers were ridiculous. What she heard was true. It clicks."
- The doc on why it works: "her translations aren't generous spin — they're ACCURATE. 'Sword in ass' IS Jerald: total
  follow-through on exactly what he is, no apology, ever. Eternal-regret-planning IS Rupert: the strategist's long
  horizon... The duo never breaks character, never gets wise, never knows they changed a life."
- Scaffold p7 (unlock). "GATE: none. Offered as soon as iris-001 is done. Vanderslop has been broke all along, and Iris
  digs into the numbers and uncovers it herself; the "reasons" evaporate with it." TODO dialogue: the overview.
- Scaffold p8 (objective 1). TODO dialogue: her question, with the doc's two answers. **RESERVED:** "the one-time
  narrator device "What Iris hears" fires here and nowhere else. Never reuse it."

### `iris-003` "Recalculation" (lv 88, tag ch4)

- Overview: "She solves it- and the solve matters: she chooses herself first. The engagement ends on her terms, the
  'reasons' are settled from her own ledger, and only then- free, unowed, unpressured- does she walk toward the
  potatoes."
- Objective 0, "Not rescued. Not won. Recalculated." Hint: "See the recalculation through." Done log: "The engagement is
  broken- on her terms, settled from her own ledger."
- Objective 1, "Free, unowed, unpressured- and walking toward the potatoes." Hint: "Witness the walk to the farm." Done
  log: "Peter fumbles the moment adorably. Confirmed: yes."
- Objective 2, "She can't grant discounts. She can teach you to see value where nobody's pricing it." Hint: "Learn what
  her gift can teach you." Done log: "Gilbert's rare-accessory shop unlocks- and quest one's stall audit was the setup
  all along."
- Scaffold p9 (unlock). TODO dialogue: the overview. Note: "She chooses herself first: breaks the engagement on her own
  terms and settles the "reasons" with her own ledger."
- Scaffold p10 (objective 1). **OFF-SITE:** "the walk to Peter and his potatoes. Not rescued. Not won. Recalculated.
  Peter fumbles the moment adorably: yes."
- Scaffold p11 (objective 2). **REWARD NEEDED:** "Gilbert's black market. A secondary "rare accessory" shop scene on
  Map020 ev31 (inventory and pricing TBD); the second true gold sink alongside the farm deed." After-effects: "the
  triangle resolves town-wide (rich-and-poor states advance). Final idle state: still calculating. Now it is a garden
  plot and a wedding budget."
- Scaffold p12 (chain complete): "Still calculating. Now it is a garden plot and a wedding budget."

**Markers on this line (counted by script):** OFF-SITE x2 (p3, p10), CONTENT NEEDED x2 (p4, p5), REWARD NEEDED x2
(p6, p11), plus ENGINE WORK (p6) and RESERVED (p8). No MAKER'S CALL. The TBD ledger lists 001's engine work, "002
gates on the succession thread (Frederick 002 / Vanderslop collapse)" with the single-use narrator device, and 003's
black market. `content-complete.md` carries two boxes: `iris-001`'s Monsterpedia odds, half done ("plugin work"),
and `iris-003`'s black-market stock.

## 4. Settled

- **Standing, undated (doc, scaffold and ledger):** the narrator device "What Iris hears" fires once, in `iris-002`,
  and is never reused for anyone else.
- **Built, undated in these notes:** the Monsterpedia already shows drop rates to everyone (rmmz-plugins #131, per
  the 1.0 tracker), which is why `content-complete.md` marks `iris-001`'s odds half done. The unlock behind the quest
  isn't built.
- **2026-02-09 or earlier:** the heroine ships on Map033 ev4 with one line.
- **2026-08-14:** all three quests authored into `config.quest.json`. Quest data has no reward field.
- **2026-09-08:** the scaffold clone lands on Map033 as ev6.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" **And his calls on this line,** after "I don't understand Iris's quest." and an explanation with
  Vanderslop broke all along: "there is no gating on jerald and rupert FLEXING HARD lmaooooo", and "iris discovering
  that vanderslop is broke because she digs and uncovers the truth? that basically writes the questline itself." p7
  got its `GATE: none` note that night.
- **2026-11-23:** quest icon 207 (abacus) on all three. Also his bubble rule for every line: "almost no chat dialogue
  should be bubble-free (if there is a person contextually saying the text, it should bubble)".
- **2026-12-04:** p2 lost its story switch (sw24, the mayor wolf) and reads `GATE: none`, so the line opens from
  arrival.

## 5. Open calls (each with a default he can veto)

1. **Does `iris-002` wait on anything?** Scaffold p7 follows his 11-20 call: no gate, and she uncovers the lie herself.
   Four places still say otherwise: p2's note ("iris-002 keeps its own succession interlock", written 12-04), the doc
   ("Interlock gate: the succession thread... Vanderslop's estate destabilizes", and "`iris-002` keeps its own
   succession gate"), the ledger ("002 gates on the succession thread"), and the overview ("The dead mayor's money
   stops flowing"). Default: his 11-20 call stands, and the rest is reworded to match.
2. **Her discovery and his Collapse.** With no gate on either side, `iris-002` (she finds out he's broke) and
   `richpoor-007` (the lie running out) are one truth seen from two lines, and her break (`iris-003`) can land before or
   after his Fork (`richpoor-009`). Default: no cross-gate. Whichever the player sees first is the reveal, the other
   plays as its echo, and both are written to read either way.
3. **The "reasons"** ("family debt, obligation — exact terms OPEN"). Default: family debt, which her exit-fund ledger
   pays off in `iris-003` ("settles the 'reasons' with her own ledger").
4. **The errands (CONTENT NEEDED x2, OFF-SITE).** Default: three short talks with people already standing in town:
   Gilbert for the prices, a shopkeeper for the weights, and whoever holds the item she wants appraised. No fetches.
5. **The pay and the odds (REWARD NEEDED, ENGINE WORK).** The pay is "exactly fair market rate, to the coin", amount
   TBD. The done log promises "The Monsterpedia now shows drop odds", but the Monsterpedia already shows drop rates to
   everyone (rmmz-plugins #131, per the 1.0 tracker), and the unlock behind the quest isn't built. Default: an odd,
   exact gold sum, and the lesson stays a line of dialogue about reading the odds the player already sees, with the
   done log reworded.
6. **The drafted answers.** The doc's two answers and the "What Iris hears" box are the only drafts on this line.
   Default: they stand as the first draft he edits in the sitting, and the box keeps its single use.
7. **The walk to the farm (OFF-SITE).** It goes wherever the Richpoor sitting puts Peter's farm. Default: she walks out
   of the Withered Thorn to his plot, and the moment plays there.
8. **The black market (REWARD NEEDED).** A second shop scene on Gilbert's ev31, "rare accessory" stock and prices
   TBD. His 12-09 rule already puts a new ev31 page on each chapter's restock. Default: one extra choice on every
   ev31 page, shown once `iris-003` is done, opening the rare-accessory shop. The stock is his.
9. **The levels.** `iris-002` and `iris-003` are lv 85 and 88 (ch4), but neither asks anything of the world, and by
   his 11-20 rule they open as soon as `iris-001` ends. Default: retune both to `iris-001`'s lv 12.
10. **Her name box.** "Fellow Shopper" is shared with another shopper. Default: it reads "Iris" once she hires the duo.

## 6. Questions to open the sitting

- **Personality:** her only shipped line is "You can never be too safe!", said while she wanders the Withered Thorn.
  The doc pitches survival math under a mercenary surface. Is she cool and exact, anxious and over-prepared, or dry
  and funny?
- **Type:** errands, one question and a walk. Is this a quiet character piece, the economics line (the odds, the
  black market), or the other half of Vanderslop's comedy?
- **The duo:** they answer her with "Sword in ass, obviously" and eternal regret, and "never knows they changed a life".
  Is that the whole dynamic, or do they notice her before then?
- **Her and Peter:** how much of "Peter fumbles the moment adorably" plays on screen?
