# The Temporal Merchant

## Location
Raevula, the northeast section (`Map020`), at his stall just outside The Comfy Bear inn. He is there during the day.
He is there during the night. Nobody has ever seen him sleep, eat, or leave, and asking him about it gets you a sales
pitch instead of an answer. The one time he goes is his own questline: from the end of The Route Less Traveled until
he comes home at the end of Where the Road Ends, his stall stands empty.

## About
The sketchy merchant, later introduced as Gilbert, sells pre-crafted goods, tools, and materials — and happily buys
whatever garbage the player drags out of dungeons "for a very reasonable price." He sells no cooked food: his twelve
dishes came off his list on 2026-12-17, so dishes come from the kitchen, or from Yelena's meal menu once everything has
been cooked. Every page of his opens with "Shop for pre-crafted stuff." and "Shop for materials.". The way out is
"Shopping is for noobs." on his first page and "I don't support capitalism." on the other two, and until Cart Trouble
starts, "Where does all this stuff come from?" sits above it. His name box reads "Sketchy Merchant" until he gives his
name in Cart Trouble's opener, and "Gilbert" from then on, on his pages and on both restock shouts. He is flanked (at a
distance) by two regulars who have strong opinions about him: the Absolute Believer Man and the Skeptical Man, who
have been arguing about whether Gilbert can be trusted for approximately forever.

His nickname comes from his signature quirk: every time the player returns to Raevula after a story event, his
stock has updated, announced with some variation of "thanks to CERTAIN SOMEONES, I've had to update my stock. Buy
my shit." He does not have time powers. Probably. What he definitely has is an unexplained supply chain on a
continent that is (allegedly — see: Nare) devoid of other settlements and covered wall-to-wall in hostile monsters.
Where does the stock come from? Ask him, and he'll tell you it is none of your concern.

**Lineage note (for me):** Gilbert is the oldest NPC in all of Chef Adventure — the merchant in the empty inn from
the RMXP/VX/VXA iterations, whose ambushed caravan you rescued member-by-member to build the town's functionality.
He has been in every version of this game. He is the merchant who was always there, inexplicably. That is now
canon-adjacent flavor: he simply IS always there, and no one questions it harder than the two guys he's overcharging.

**The buried truth (spoilers for the chain below):** in this iteration, the caravan was never rescued. His fellow
caravan members were undone — reversed, unhappened, unraveled out of existence — by the same someone the duo are
chasing, and they rest in sixteen nameless graves at the West Stone, where the old road ends. He set up shop at the
end of the road and never left. His stock updates after every story event because the duo keeps clearing his old
routes — the goods flow because two oblivious demigods are unknowingly doing his dead caravan's job. Not time powers.
Grief logistics.

## Quests

### About progression through this quest chain
Three quests, built from his sitting (2026-12-17 to 12-18) and written into the game on 2026-12-19, all "folk". They
run the OLD Chef Adventure pilgrimage route (mines → graves) — the road his caravan used to run. The tone starts pure
comedy (weird merchant logistics) and quietly walks downhill into the truth, then comes back up to comedy that hits
different.

What the chain pays out:
- **The Wok** (item 103), from Cart Trouble's return. It is the Wok's only source in the game.
- **His accessories,** tiers 1-3 of six families: Healing (Band, Rod, Chain), the legweights (Tin Legweights,
  ThighMAX Kneeplating, Greaves of Gravity), the hats (Hat of Blandness, Hat of Mediocrity, Supremely Dull Hat), Mind
  (Ring, Rod, Chain), Tech Battery (I, II, III) and Junction (Booster, Augmentation, Expansion). Tier 1 costs 3,000
  and tier 2 7,500, like his lanterns; tier 3 is 18,750, the same 2.5x step, since nothing else sells a tier 3
  accessory yet.
  - The Route Less Traveled's return sells six of them once, tiers 1-2 of the first three families, right before he
    walks off.
  - After Where the Road Ends, all eighteen join "Shop for pre-crafted stuff.", after the lanterns.

**His shop stays three pages** (always, after escaping the mines, after the trainer lord host), so the chapter
restocks keep working. The quests live inside those pages: his name box, the question, his greeting once he's home,
and the accessories. Only short-lived pages sit above them: the two returns and his absence. A variable,
`gilbert: stall` (51), counts where he is: 1 once he has given his name, 2 once he's back from the graves.

**His lanterns** (the [light accessories](../../crafting/light-accessories.md), `Map020` event 31, under "Shop for
pre-crafted stuff."):
- **On sale now:** the Lame Lantern is on all three of his stock pages at 3,000, and the Reinforced Lantern joins
  his two updated pages at 7,500.
- **Waiting:** the Grand and Regulation Lanterns, for stock pages that don't exist yet. Gilbert gets new goods every
  chapter: each restock is a new page, switched on by a story event and announced by an increasingly annoyed shout
  (Jeremy, 2026-12-09). Only the first two restocks are built so far. To help pick each lantern's chapter: a Grand
  Lantern's Blaze in a Jar drops from level 35, and a Regulation Lantern's Star in a Jar from level 75.

### 0) Unlock Quest: none (open from the start)
He is always there, so the chain is too (Jeremy, 2026-12-04: a quest opens when its giver exists, unless it is
built on an event that has to have happened). "Where does all this stuff come from?" sits above his way out on all
three pages until Cart Trouble starts. Picking it plays the opener from a page of its own: Jerald asks where he even
gets all this, Gilbert says it is none of their concern, his latest shipment is "delayed" in the Pearlsalt Mines, and
since they seem to know everything about the mines, they can go find the fourth exit and fetch his crates. "They will
be obvious." Cart Trouble starts with its first step done.

### 1) Cart Trouble: `gilbert-001` (lv 18, ch2)
Steps: `where-stock-comes-from`, `find-the-shipment`, `back-to-the-stall`.

The mines exit exactly three places. Gilbert swears there's a fourth. It is Overmined Corner (`Map148`), past the
ukelele's spires: five of the crates in its back corridor are gone, and Gilbert's three huge crates (the mining crate
at double size) are piled against a caved-in fourth exit beside the lamp, there only while `find-the-shipment` is the
active step. Touching the pile plays the scene, and the crates vanish into the pouch of infinite holding one after
another. The cave-in is the game's cracked bomb wall, and through Cart Trouble no bomb breaks it.

Back at his stall the crates pop out of the pouch again. He knew it was caved in, of course, which saves him a great
deal of explaining. He pries a crate open, hands over a wok, fresh off the shipment, and trusts the two of them can
manage something... explosive. Cart Trouble completes, The Route Less Traveled starts, and the crates leave the stall
once the scene ends.

#### After effects of "Cart Trouble"
- The Wok.
- The Skeptic and the Believer each get new lines about the incident, each MORE convinced of their position.

### 2) The Route Less Traveled: `gilbert-002` (lv 28, ch2)
Steps: `something-explosive`, `see-where-it-leads`, `tell-gilbert`.

Once it starts, the cave-in is a real bomb wall, so the Time Bomb's own description ("Bombs can destroy walls that are
already cracked.") tells the player what to do. Blown open, it completes `something-explosive`, and the hole leads out
of the mines into the camp: a quiet clearing, grass and a few patches of bare dirt, nobody. Stepping into it plays the
arrival and completes `see-where-it-leads`, and a way back sits at the tunnel mouth.

> **The camp is a placeholder, for Jeremy to paint.** It is "The Fourth Exit" (`Map564`, under Right Route): a 40x24
> field of plain grass, there so the line plays end to end. The hole lands the duo at (20,4). Event "gilbert: the camp"
> plays the arrival once (Jerald: sunlight, and literally nothing else; Rupert: no road, no supplier, nobody; Jerald:
> then where did his "fresh" shipment come from?) and completes `see-where-it-leads`. Event "gilbert: tunnel mouth",
> two tiles north at (20,2), wears the bomb wall's hole and walks them back into Overmined Corner, in front of the
> cave-in. Painting the map can move both; the landing tile lives in Overmined Corner's hole page.

Back at his stall, his route is clear, he takes it. There is literally NOTHING out there. Excellent work, the both of
them: a new shipment arrived not an hour ago, through the tunnel they just walked out of. "Do have a look." A shop of
the six opens, and when it closes he walks off down the road toward the south exit. The quest completes as he goes,
and his stall stands empty.

#### After effects of "The Route Less Traveled"
- Six of his accessories, once.
- Gilbert is gone. His stall stays empty until Where the Road Ends is done, so doing his quests is the price of his
  accessories, and a player who skips them keeps his shop (Jeremy, 2026-12-18: "He can totally fold out of existence
  before their very eyes lmao").

### 3) Where the Road Ends: `gilbert-003` (lv 85, ch4)
Steps: `where-did-he-go`, `some-friends`, `back-to-business`.
> Not torch-gated (2026-10-25): the Graves are open from the Crossroads, and his caravan's graves stand in the open
> West Stone clearing (`Map461`). The torch opens only the two crypts inside the Graves. See
> [graves.md](../../maps/graves.md).

Walking up to his empty stall plays the opener, once: in all the time the duo have been coming here, it has never once
been empty. The Skeptic says he finally skipped town; the Believer says he's visiting some old friends, out at the
Desolate Graves. "Hah, yeah right, 'some friends'." While he's away, the Skeptic keeps saying "Finally skipped town.
Told you he would." and the Believer "...He'll be back."

The old caravan road ends at the West Stone, and so does the supply line the duo have been servicing: sixteen graves
without a single name. Arriving while `some-friends` is active plays the scene. Gilbert stands among the north
clearing's graves with his back to the road, and the duo walk up the old road to him. He gives the graves a solemn
nod and one line for his fallen caravan, Jeremy's own:
"Nothing anyone can do will make me forget your unhappenings, my friends; rest in peace." Then he turns around, the
merchant again, annoyed at the interrupted soliloquy. These were his fellow caravan members, before they were undone.
Undone. Reversed. Unhappened. The duo are chasing someone, aren't they? Well, he can do this. So be careful, would
they? Then he walks past them and off down the old road. `some-friends` completes and `back-to-business` starts.

The duo, for the record, does not get it. The player does. That's the design.

The homecoming: reaching Northeast Section plays his voice across the village, the way every restock shout does:
since certain someones have been going out on adventures lately, he too has decided to go on adventures, and he has
some new wares. Where the Road Ends completes, and he's back at his stall.

#### After effects of "Where the Road Ends"
- All eighteen accessories on "Shop for pre-crafted stuff.", after the lanterns.
- His greeting opens with "...Well? Are you buying or not?", and his pitch follows as always.
- The regulars' last lines: "He came back! I TOLD you he'd come back!" and "He came back from a graveyard. That's
  somehow worse."
- His restock announcement line never changes — "thanks to CERTAIN SOMEONES..." — but after this quest, the player
  knows what it means. Same words, new meaning. That's the whole trick.

### Cut in the sitting
- `gilbert-004` "Nare Or Not": the loop trail, the regulars' bet and the "genuine Naren vacation brochure".
- The scaffold's after-effects: better buyback rates, a "Naren Imports" tier, a memento on the stall, and materials
  stocking up a tier.
- The camp's tarps, cold fire pit, old crates and caravan sigil, the salvage, and Gilbert overpaying for it.
