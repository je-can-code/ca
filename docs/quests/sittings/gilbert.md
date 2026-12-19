# Sitting one-pager: Gilbert (`gilbert-001` to `gilbert-004`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [temporal-merchant.md](../NE-raevula/temporal-merchant.md).
Scaffold: Map020 "Northeast Section" ev54 `quests: gilbert`. Prepared 2026-12-11.

**The sitting ran 2026-12-17 to 12-18.** The line was built from his scenes, played through in a hidden copy of the
game, and written on 2026-12-19, the camp as a placeholder map for him to paint. The questline as built lives in
[temporal-merchant.md](../NE-raevula/temporal-merchant.md). In short:
- Three quests: `gilbert-001` "Cart Trouble" (lv 18, ch2), `gilbert-002` "The Route Less Traveled" (lv 28, ch2) and
  `gilbert-003` "Where the Road Ends" (lv 85, ch4). `gilbert-004` "Nare Or Not" is cut, with its trail and brochure.
- The question "Where does all this stuff come from?" opens the chain, and he gives his name in its opener. His crates
  wait in Overmined Corner against a caved-in fourth exit, and the return pays the Wok.
- The cave-in is a bomb wall once 002 starts. Blown open, it leads to the camp: grass, dirt, nobody. The camp is a
  placeholder for him to paint, "The Fourth Exit" (`Map564`), plain grass; its arrival and the tunnel mouth back are
  built.
- He walks off at the end of 002 after selling six accessories once, and his stall stands empty until 003 is done.
- At the West Stone he stands among his caravan's sixteen nameless graves, and his line is Jeremy's own. He comes home
  with a shout across the village, and all eighteen accessories, tiers 1-3, on his shelf.
- The regulars get new lines after 001, while he's away and once he's back. The scaffold is gone.
- Calls answered: 1 (chapters bring the restocks; the chain pays the Wok and the accessories), 3 (Cart Trouble at 18,
  the others where they were), 5, 6 (the monsters already in Overmined Corner, the pile an interact prop), 7, 8, 9
  (cut) and 10. Still open: 2 (the 003 note's torch wording; the scaffold's went with it) and 4 (the stall and the
  shrine).

## 1. The giver

- **Gilbert, the Temporal Merchant.** Real event: Map020 "Northeast Section" ev31 "Temporal Merchant", sprite
  `$People2-4`, standing still at (19,42), with three pages: p1 with no conditions, then his two restocks so far, p2
  on sw17 "escaped mines" and p3 on sw85 "trainer lord the host". Name box "Sketchy Merchant", face `People2` 4. Each
  restock is announced from the town's "tutorial" event (Map020 ev8 p3 and p5), on the same two switches.
- **Who he is, per the doc (drafted in planning, so unconfirmed until he says):** "He is there during the day. He is
  there during the night. He is always there. Nobody has ever seen him sleep, eat, or leave, and asking him about it
  gets you a discount offer instead of an answer." He is "later introduced as Gilbert". His restocks come "with some
  variation of 'thanks to CERTAIN SOMEONES, I've had to update my stock. Buy my shit.' He does not have time powers.
  Probably." Where does the stock come from? "Nare, obviously." The buried truth: "He had people once; the road ate
  them; he set up shop where the road ended and never left... Not time powers. Grief logistics." Lineage: "the oldest
  NPC in all of Chef Adventure — the merchant in the empty inn from the RMXP/VX/VXA iterations, whose ambushed
  caravan you rescued member-by-member to build the town's functionality."
- **Story canon, `LOCKED` 2026-07-24 (`story-canon.md`, The Erasures and the Graveyard Unit):** "**Gilbert remembers
  every erasure** — canonically why he is SO PISSED all the time, and why the 'temporal' merchant persists: erasure
  doesn't take on him." At the four great stones, "If Gilbert is present, he takes off his hat." The Braid: Cerak's
  chain and his "terminate in the same acre from opposite directions", and "Gilbert's stall sits ~10 tiles from the
  Save Shrine — the erasure-survivor parks his cart beside the one thing that never gets erased. (Whisper, unspent:
  whether he knows why he chose that spot.)"
- **His regulars:** the Skeptical Man (ev34) and the Absolute Believer Man (ev36), "arguing about whether Gilbert can
  be trusted for approximately forever". They commission `gilbert-004`.
- **When his quests open:** scaffold p2 says `GATE: none` ("He is always there, and Jerald's question about where
  the stock comes from works from the first day in town"), so `gilbert-001` opens from arrival in Raevula. That is his
  rule (2026-12-04): "ALL quests are available basically as soon as the character exists to give a quest." The doc
  adds: "The opener can't lean on the mayor being dead or on a restock having happened yet." Each later quest waits
  only on the one before it.

## 2. His shipped lines (the voice sample)

His shop talk (ev31 p1; p2 and p3 repeat it), his two restock shouts (ev8 p3 and p5), and his two regulars, all
shipped. On p1 both answers open the shop, "Shopping is for noobs." included. On p2 and p3 the second answer becomes
"Shop for materials." and a third, "I don't support capitalism.", closes the talk. The shouts are plain windows by his
call (see Settled, 2026-11-23). ev37 shares the Believer's event name, but it is the "Rich Man from out of town",
included for his Nare line.

```
--- Map020 "Northeast Section" ev31 "Temporal Merchant" p1
Sketchy Merchant:
    \pop[self]So you're interested in my wares?
Sketchy Merchant:
    \pop[self]I've procured a selection of pre-crafted goods among
    other things for your convenience (and my coin).\. But if your
    goods are good,\. I would be willing to take them off your
    hands for a very reasonable price.
(choice: Shop for pre-crafted stuff. | Shopping is for noobs.)
(picked "Shop for pre-crafted stuff.")
(picked "Shopping is for noobs.")

--- Map020 "Northeast Section" ev8 "tutorial" p3
Sketchy Merchant:
    Attention all peasants in this rundown village!
Sketchy Merchant:
    Since certain someones have been going out on adventures
    lately, I too have decided to go on adventures!
Sketchy Merchant:
    As a result, I have some new wares!\.
    Come buy my goods.

--- Map020 "Northeast Section" ev8 "tutorial" p5
Sketchy Merchant:
    Attention all peasants in this rundown village!
Sketchy Merchant:
    Since certain someones have been going out on adventures
    lately, the river that overflooded a week or two ago appears
    to have unflooded.
Sketchy Merchant:
    As a result, I have some new wares!\.
    Come buy my goods.

--- Map020 "Northeast Section" ev34 "skeptical man" p1
Skeptical Man:
    \pop[self]There is something about this merchant I just don't trust.
Skeptical Man:
    \pop[self]Is it in this box?

--- Map020 "Northeast Section" ev36 "absolute believer man" p1
Absolute Believer Man:
    \pop[self]The other guy there is a joke,\. if you don't trust your
    merchants, than who can you trust?!

--- Map020 "Northeast Section" ev37 "absolute believer man" p1
Rich Man from out of town:
    \pop[self]I do say that if this town doesn't rank up it's weekly income,\.
    I'll say goodbye and maybe just head over to \C[1]Nare\C[0].
Rich Man from out of town:
    \pop[self]Those people really know how to enjoy their relaxation compared
    to this rural hickbilly town.
```

The duo never speaks with him or about him anywhere, and nobody in the data calls him Gilbert. His clone holds no
lines yet. Searched every map, common event and troop for: any event wearing his sprite, his face (`People2` 4), his
name box, bubbles popped from his event, and the words "Gilbert", "temporal merchant", "sketchy", "certain someones",
"this merchant", "believer", "skeptic" and "Nare".

## 3. The quests

All four are talk-only (`Indiscriminate`) objectives, every one hidden by default. Icon 208 (sack) on each. Scaffold
p1: "Reward family is the SHOP: each completed quest wants a new page on the Temporal Merchant event (ev31) with the
upgraded stock and rates, gated on that quest completed."

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** `gilbert-001` (lv 12)
  goes into the Pearlsalt Mines' chapter 1 half, whose bestiary bands are 6 to 9 (Ground) and 6 to 10 (Basement); its
  crates, hostiles and crate pile don't exist yet. `gilbert-002` (lv 28) goes through the ukulele-gated deep half
  (`main-004`). If that is the bestiary's "Mines: Back half", its band is 40 to 45 (chapter 3). The exit tunnel and
  the waystation don't exist yet. `gilbert-003` (lv 85) ends in the Desolate Graves, band 90 to 105. The caravan
  graves already stand as the West Stone's 16 stoneless graves (Map461); his placement and line don't.
  `gilbert-004` (lv 88) follows a loop trail around town that doesn't exist yet, with no fight.
- **Built in the clone so far:** the quest plumbing, plus the Wok (item 103) handed over on `gilbert-001`'s last page
  (p6). No lines, and no stock pages for the chain.

### `gilbert-001` "Cart Trouble" (lv 12, tag ch1)

- Hint before it opens: "Gilbert's latest shipment is 'delayed'."
- Overview: "Gilbert's incoming shipment is 'delayed', where 'delayed' means 'inside the Pearlsalt Mines', because his
  supply route apparently runs THROUGH a monster-infested mine. He insists it's the traditional route. Nobody sane
  routes goods through those mines. Go fish his crates out anyway."
- Objective 0, "Where does the stock come from when everything outside the walls wants to eat everyone?" Hint: "Hear
  Gilbert out about the delayed shipment." Done log: "The shipment is 'delayed'. In a mine. Full of monsters.
  Traditional route, he says."
- Objective 1, "Somewhere in the mines, a shipment waits for a braver courier." Hint: "Find the stranded crates inside
  the Pearlsalt Mines." Done log: "Found them- half-buried and thoroughly guarded."
- Objective 2, "The local monsters have formed opinions about the crates." Hint: "Clear the hostiles prowling around
  the shipment." Done log: "The crates are no longer under new management."
- Objective 3, "The goods won't carry themselves home." Hint: "Recover the shipment from the crate pile." Done log:
  "Shipment recovered, mostly intact."
- Objective 4, "One stall, always open, awaiting its goods." Hint: "Return the shipment to Gilbert's stall." Done log:
  "Stock updated- thanks to a certain someone. Wait."
- Scaffold p2 (unlock). TODO dialogue: the overview. Note: "Jerald asks where the stock comes from when everything
  outside the walls wants to eat everyone; Gilbert deflects with a sales pitch."
- Scaffold p3 (objective 1). **OFF-SITE / CONTENT NEEDED:** "the stranded crates inside the chapter 1 half of the
  Pearlsalt Mines."
- Scaffold p4 (objective 2). **CONTENT NEEDED:** "the hostiles around the crates. Indiscriminate now; could become a
  real Slay once the mine enemy is picked."
- Scaffold p5 (objective 3). **CONTENT NEEDED:** "the crate pile is an interact-prop (your ruling); it runs
  progress-quest."
- Scaffold p6 (objective 4). Built: "REWARD: a wok out of the recovered crates. the shop tier is the chain's real
  reward; this is the one cooking tool nothing else hands out." After-effects: "shop stock up a tier (page on ev31);
  the Believer (ev36) and the Skeptic (ev34) each get new dialogue, each more convinced."

### `gilbert-002` "The Route Less Traveled" (lv 28, tag ch2)

- Hint before it opens: "Gilbert wants someone to check on a 'supplier contact'."
- Overview: "Gilbert asks you to check on his 'supplier contact' further along the route- through the deep half of the
  Pearlsalt Mines, out a tunnel that shouldn't be an exit, to a place nobody's seen in years."
- Objective 0, "The directions are oddly specific for a route nobody sane would use." Hint: "Get the directions to
  Gilbert's supplier contact." Done log: "Directions in hand. Contact presumably at the end of them."
- Objective 1, "The far half of the mines, where the tunnels stop pretending to be safe." Hint: "Navigate the deep half
  of the Pearlsalt Mines." Done log: "The 'dead end' tunnel isn't one."
- Objective 2, "Daylight, where there should be rock." Hint: "Follow the tunnel out and find the waystation." Done log:
  "Not a contact. A camp. Crates, tarps, a fire pit long cold- all marked with a caravan sigil. Nobody has been here
  in years."
- Objective 3, "Whatever this place was, its supplies shouldn't rot." Hint: "Retrieve what's usable from the old
  camp." Done log: "The usable goods are packed. The questions are staying."
- Objective 4, "The old man will want to know what you found. Or maybe he won't." Hint: "Bring the salvage back to
  Gilbert." Done log: "He overpaid. Noticeably. And explained nothing."
- Scaffold p7 (unlock). "GATE: none. Offered as soon as gilbert-001 is done. It lives in the tool-gated half of the
  mines, whose tool gates do the gating." TODO dialogue: the overview.
- Scaffold p8 (objective 1). **OFF-SITE:** "the ukelele-gated depths of the Pearlsalt Mines."
- Scaffold p9 (objective 2). **CONTENT NEEDED:** "repurpose the far half's "dead end" tunnel into an exit, and build
  the waystation camp map outside: crates, tarps, a cold fire pit, a caravan sigil. Nobody has been here in years."
- Scaffold p10 (objective 3). Note: "Gilbert thanks them, overpays noticeably, and does not explain anything."
- Scaffold p11 (objective 4). After-effects: "materials stock up a tier and buyback rates improve permanently (page on
  ev31); one idle line that is slightly less salesman than usual."

### `gilbert-003` "Where the Road Ends" (lv 85, tag ch4)

- Hint before it opens: "The old route continues north, toward the Desolate Graves."
- Overview: "The route continues north toward the Desolate Graves- and that is exactly where it ends. Follow the old
  caravan road to its terminus and learn what the supply line you've been servicing actually is."
- Objective 0, "The road is old, the markings older, and it ends somewhere nobody goes." Hint: "Follow the old caravan
  road north." Done log: "The road ends in the Desolate Graves."
- Objective 1, "What is left of the caravan is exactly what a graveyard holds." Hint: "Find what remains of the
  caravan." Done log: "Graves. His people. The supply line has ended here for years."
- Objective 2, "The first time in the entire game that the stall stands empty." Hint: "Stand with Gilbert at the
  graves." Done log: "A solemn nod, one line of respect, and back to business. The stall doesn't run itself."
- Objective 3, "The road back is quiet." Hint: "Return to Raevula." Done log: "'Thanks to CERTAIN SOMEONES, I've had to
  update my stock.' Same words. New meaning."
- The doc: "The duo, for the record, does not get it. The player does. That's the design."
- Scaffold p12 (unlock). "GATE: none. Offered as soon as gilbert-002 is done. The torch walls on the path north to the
  Desolate Graves do the gating (Treis chain interlock)." TODO dialogue: the overview. **OFF-SITE:** "the old caravan
  road north."
- Scaffold p13 (objective 1). **CONTENT NEEDED:** "the caravan graves site in the Desolate Graves. His people. The
  supply line the player has been servicing ends here and has for years."
- Scaffold p14 (objective 2). **CONTENT NEEDED:** "Gilbert's placement at the graves, the first time in the game he has
  left his stall. RESERVED: his one-liner of respect is Jeremy's to author, nobody else's."
- Scaffold p15 (objective 3). After-effects: "final stock tier "Naren Imports" and best-in-game sell rates (page on
  ev31); a small memento on the stall; the restock line never changes but now the player knows what it means."

### `gilbert-004` "Nare Or Not" (lv 88, tag ch4, optional per the doc)

- Hint before it opens: "The Believer and the Skeptic have pooled their savings for something."
- Overview: "The two men who have argued about Gilbert for approximately forever have pooled their savings to settle it
  once and for all: follow his next 'Nare shipment' order to its source. The trail is real, well-marked,
  professionally maintained. Follow it to the end."
- Objective 0, "Two men, one bet, zero chance either accepts the outcome." Hint: "Take the commission from the Believer
  and the Skeptic." Done log: "The savings of two lifetimes, wagered on one merchant's supply chain."
- Objective 1, "The trail is immaculate. Suspiciously immaculate." Hint: "Follow the 'Nare shipment' trail to its
  source." Done log: "The trail loops. In a great circle. Right back to the rear of Gilbert's stall."
- Objective 2, "The truth has been found. It changes absolutely nothing." Hint: "Report back to the Believer and the
  Skeptic." Done log: "Both men declare total vindication. The debate continues. Nothing is answered. Nothing will ever
  be answered."
- The doc: "Nare may become REAL — a small onsen area, tower in the background — see story-canon. The punchline below
  survives either way: even if Nare exists, Gilbert's trail still loops back to his own stall."
- Scaffold p16 (unlock). **CONTENT NEEDED:** "the Believer (ev36) and the Skeptic (ev34) pool their savings and
  commission the duo. This opener belongs on one of them."
- Scaffold p17 (objective 1). **OFF-SITE / CONTENT NEEDED:** "the loop trail. Real, well-marked, professionally
  maintained, and it circles right back to the rear of his stall."
- Scaffold p18 (objective 2). After-effects: "final dialogue states for both men; **REWARD NEEDED:** the "genuine Naren
  vacation brochure" flavor item is not in the DB."
- Scaffold p19 (chain complete): ""Thanks to CERTAIN SOMEONES..." Same words, new meaning."

**Markers on this line (counted by script):** CONTENT NEEDED x8 (p3, p4, p5, p9, p13, p14, p16, p17), OFF-SITE x4
(p3, p8, p12, p17), REWARD NEEDED x1 (p18), plus the RESERVED line on p14. No MAKER'S CALL. The TBD ledger lists the
hostiles and crate pile, the waystation camp, the caravan graves with his reserved line, the memento, "Naren Imports"
with its sell rates, the loop trail and the brochure. `content-complete.md` carries four boxes: the waystation camp
map; the caravan graves and his line, half done ("Map461; the graves are the West Stone's stoneless ones, and
Gilbert's placement there and his line are still to build"); Naren Imports' stock; and the loop trail.

## 4. Settled

- **Standing, undated (doc, scaffold and ledger):** his one line of respect at the graves "is reserved for you to
  author — nobody else"; and the crate pile in `gilbert-001` is an interact prop, his ruling.
- **2026-07-24, `LOCKED`:** the canon above. He remembers every erasure, he takes his hat off at the Echoes, and his
  chain braids with Cerak's at the Graves.
- **2026-08-14:** all four quests authored into `config.quest.json`. Quest data has no reward field.
- **2026-09-08:** the scaffold clone lands on Map020 as ev54.
- **2026-09-28:** the cooking tools become questline rewards (the utensil merchant "was going to be Gilbert"). On
  2026-09-29 the Wok goes on `gilbert-001`'s shipment return, "the one cooking tool nothing else hands out".
- **2026-10-25:** the Graves are open from the Crossroads, and `gilbert-003` is not torch-gated.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" The same day's sweep removed sw40 from p7.
- **2026-11-23:** quest icon 208 (sack) on all four. Also his bubble rule for every line, and that evening his call on
  this one exception: the "Sketchy Merchant" announcement stays a window, since the merchant is "just angst-yelling
  because CERTAIN SOMEONES have been spelunking".
- **2026-12-04:** p2 lost its story switch (sw24, the mayor wolf) and reads `GATE: none`, so the chain opens from
  arrival.
- **2026-12-08:** "the west stone IS the 'old road', the caravan rests there. The 'west stone' didn't really have a
  purpose anyway, this gives it that purpose rather than just completing the compass-esque shape of the graves lmao."
  So the whole West Stone map (Map461) is the old road's end, and its 16 graves became the long sideways stoneless
  graves ("Stoneless graves" is his name for the set, the same day), the caravan's. Its great stone is still one of
  Cerak's four. That evening he ruled that Gilbert sells the tier-1 lantern, then tiers 2, 3 and 4 as his shop
  upgrades ("wherever pennies are to be made").
- **2026-12-09, his restock rule:** "every chapter he gets new goods and leverages switches flipped by story events to
  detect this." Each restock is a new page on ev31 with an "increasingly annoyed" shout, and so far only the sw17 and
  sw85 pages exist. The same day the Lame Lantern went on all three stock pages at 3,000 and the Reinforced Lantern on
  the two restock pages at 7,500. The Grand and Regulation Lanterns wait for chapter pages that don't exist yet.

## 5. Open calls (each with a default he can veto)

1. **Two kinds of restock.** The doc and scaffold p1 make the chain's reward the shop, with a new stock page "gated on
   that quest completed" after 001, 002 and 003. His 12-09 rule puts new goods on chapters instead. Default: chapters
   bring the new goods, and the chain pays what a chapter can't: 001's Wok, 002's better buyback rates, and 003's
   memento, best sell rates and "Naren Imports".
2. **Text that still says torch.** Scaffold p12: "The torch walls on the path north to the Desolate Graves do the
   gating (Treis chain interlock)". Since 10-25 the Graves are open, and since 12-10 the torch opens only the smith's
   crypt, while the doc's 003 note still says "the two crypts". Default: reword both to match.
3. **The levels.** `gilbert-002` is lv 28 against the mines' back half at 40 to 45; `gilbert-003` is lv 85 against the
   Graves' 90 to 105. Default: raise each to its zone's floor, 40 and 90.
4. **The stall and the shrine.** Canon puts the stall "~10 tiles from the Save Shrine"; his event stands at (19,42),
   about 37 steps from the shrine's door (Map020 ev10 at (5,19)). Default: the stall stays, and canon's number is
   softened to "near".
5. **The Wok now comes earlier.** When it was placed, `gilbert-001` waited on the mayor's death, so the Wok "arrives
   after main-003" ("The Mayor of Raevula"). Since 12-04 the chain opens from arrival, so the Wok can land before that.
   Default: fine as is, since the crates sit in the chapter 1 mines either way.
6. **The crates (CONTENT NEEDED x3).** Default: a real Slay of one chapter 1 mine enemy he picks, guarding the crates,
   and the crate pile as his interact prop.
7. **The exit and the waystation (CONTENT NEEDED).** Default: the doc's plan, the deep half's "dead end" tunnel opening
   onto one small camp map.
8. **Gilbert at the graves (CONTENT NEEDED).** His line is his; the staging isn't settled. Default: ev31 gets a hidden
   page during objective 2, so the stall stands empty in town, and he is waiting at the stoneless graves when the
   duo arrive. Whether Cerak's Echoes ever catch him there, hat in hand, is the Braid's call (Cerak's sitting).
9. **The Nare trail and the brochure (CONTENT NEEDED, REWARD NEEDED).** Default: a marked trail through maps the player
   already knows, ending behind his stall; the opener on the Skeptic, the one who wants proof; and the brochure a key
   item with flavor text only, as the doc says.
10. **His name.** The doc says he is "later introduced as Gilbert", and the name box still reads "Sketchy Merchant".
    Default: he gives his name in `gilbert-001`'s opener, and the box reads "Gilbert" from then on.

## 6. Questions to open the sitting

- **Personality:** the shipped Gilbert is a salesman who opens the shop even when you say "Shopping is for noobs." and
  angst-yells at the whole town. Canon makes him the one man who remembers every erasure. How much of that shows under
  the pitch before `gilbert-003`?
- **Type:** the doc's arc is comedy that "quietly walks downhill into the truth, then returns to comedy that hits
  different on the way back up". Does `gilbert-004`'s pure comedy close the line on purpose, after the graves?
- **The duo:** "The duo, for the record, does not get it. The player does." Does that hold for both of them? Does
  Jerald keep asking where the stock comes from, chapter after chapter?
- **Gilbert and Cerak:** does the Braid ever reach town, two old men a few streets apart who never speak?
