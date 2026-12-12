# Treasure draft

A draft for a talk with Jeremy, 2026-12-11. Sections 1-3 were written before anything was planted; what went in is
under Planted. Counts come from the
working tree that morning (`polish/deluge-valley`, with the day's uncommitted map edits). "Nothing" is a real
answer on every row: on 11-05 he said "there is PLENTY of other nodes and loot to be had. The gold jars are
basically ultimate loot."

## Two questions first

1. **Three Flux Drives have no home: Viridian, Aqua and Royal.** No map event, common event, troop, enemy drop,
   shop or config gives them. Common event 37 "scan for new drives" already checks for all six drives, so finding
   one works the same way Crimson does. `unlockables/flux-drives.md` only describes the Crimson and Saffron layers.
   My lean: make them this round's prizes, one each in the Catacombs' west ossuary, Rib 2b and the Hoard.
2. **Is munny meant to come from selling?** No enemy row sets gold, and exactly one chest in the game gives munny
   (15,000G). That looks deliberate. If munny piles are fine, munny is the one thing no other loot source hands out.

## 1. Is our treasure all named gear?

Mostly, yes. There are 38 chests. 35 give something, and 25 of those hold a one-of-a-kind thing.

| Inside | Chests | Example |
|---|---|---|
| Named weapons | 17 (16 weapons: "Fish Eater" is in two) | `Map59` Offshoot N, ev35 (56,3): "Agility" |
| Alchemy pages | 5 | `Map69` Cliff Jumping, ev63 (8,15) |
| Flux Drives | 3 (Crimson, Saffron, Lemon) | `Map46` Mansion Entrance, ev30 (13,7) |
| Armor and materials | 4 (Tin Legweights, Ring of Skill, Aquatic Seal, Flying Killer) | `Map102` Passage - 8, ev99 (62,3) |
| Bundles | 4 (Silver Ore x10, Serum I x10, two care packages of Serum V x2 and Ether V x2) | `Map98` Passage - 4, ev45 (68,13) |
| Munny | 1 (15,000G) | `Map188` Passage - 10, ev6 (58,5) |
| Starter cache | 1 (15 pieces of starter gear) | `Map358` Bathroom, ev5 (13,6) |
| Nothing | 3 | `Map57` Dangerous Oneway's rope chest, `Map103`'s broken munny chest, `Map35` Attic's "empty chest" |

Treasure outside chests: 27 skeletons with salvage parts, 4 fallen heroes (a weapon or armor and some dishes), one
named weapon on the ground ("Light Thrust", `Map96` ev3), and three pickups with no sprite of their own: `Map322`'s
"urn with loot" and "corpse with the midas urn", and `Map271`'s "named tome".

**How a chest is built** (read off `Map69` ev63), so anything planted later matches:

- Sprite `$chest-glass-1` or `$chest-glass-2`. The care packages wear `!$SF_Chest-1`; the inn bathroom's and
  Dangerous Oneway's wear `!$Chest`.
- Page 1, action button: an open sound, the lid's move route, Self Switch A on, the find line ("\Item[155] was
  found!"), then the gift. Older chests wrap the find line in the duo's `\pop[a1]` / `\pop[a2]` banter.
- Page 2, on Self Switch A: "\pop[a1]Nothing to see here." Named gear swaps Self Switch A for its `got-named-*`
  switch (sw203 for "Agility").

## 2. Loot that already reaches the player

| Source | How much | What it hands out |
|---|---|---|
| Gathering nodes | over 2,600 placed (Grass 756, Mushroom Cluster 354, Mining Crate 206, Iron Deposit 102...) | ingredients, wood, ore, stones, gems |
| Golden Jars and Gilded Vases | 8 and 23, all in Nimbus's palace | gems, Node Microgems, Node Crystals |
| Enemy drops | 353 enemy rows: 6,411 material drop entries and 2,621 item ones | materials (stones, ores...) and items. No weapons, no gold |
| Remains | 27 salvage skeletons, 4 fallen heroes | salvage parts; gear and dishes |
| Quest and NPC rewards | the quest givers | tools: kitchen (Wok, Caidao, Cocotte...) and crafting (Adze, Shears, Graver...) |
| Shops | 9 | 93 items, 18 weapons, 10 armors |

What already stands in the four areas: the Graves 235 nodes (spice, mushrooms, faerie flowers), the Subterranean
479 (mushrooms, subwood, Deepe clusters), the Ravine 69 coral growths, and Bera's den none.

## 3. The draft

Spots are dead ends from a passability scan, checked for reach from the way in, ranked by how far they sit off the
way through. My overall lean: a few pieces, each worth the detour, each one explaining itself (a robber's remains,
an urn in an ossuary, a beast's hoard) rather than a chest standing in a field.

### Desolate Graves (13 maps; 235 nodes, no chests)

| Spot | Why there | Options (lean in bold) |
|---|---|---|
| The Catacombs `Map463` (15,49) | the west ossuary's far corner, off the south tunnel, by a Magic Torch, 50 steps off the way | **Flux Drive: Viridian** · an urn of munny · nothing |
| South Graves `Map464` (78,10) | a notch behind the south stone's clearing, 55 steps off the way | **a grave robber's remains with his haul** (gems, or munny) · nothing |
| West Stone `Map461` (6,20) | a nook behind the west stone at the old road's very end, 70 steps in | **nothing yet**: the caravan resting here is `gilbert-003`'s, so what it left behind is that quest's call |
| Kept clear | the North Stone's empty clearing (his "it's just not there"), the Lower Catacombs' far chamber (the Mother-Sigil's panel, proposed), the Burial Chamber (the ghost's rite, still open) | **nothing** |

### Bera's den: the Hoard (`Map562`, `yelena-004`)

One chamber, about two dozen of Bera's brood (bearcats, stonefurs, grimfangs, deathmanes, doomclaws), and no other
loot anywhere in the den. The landing is (1,14) on the west edge.

| Spot | Why there | Options (lean in bold) |
|---|---|---|
| The north alcove (about x 24-26, rows 9-10) | a nook off the chamber's top, past the whole brood | **the hoard pile: Flux Drive: Royal among a victim's gear** · munny · nothing (the brood's drops are the prize) |
| The far east tip (about (32,15)) | the chamber's dead end | the same choices, if the alcove reads wrong in the editor |

### The Subterranean: ribs and dead-end pockets (479 nodes)

The ribs already pay out: Rib 1c holds Deepe clusters and a ratnarok, Rib 2b Deepe clusters, mushrooms and an
ushi-oni.

| Spot | Why there | Options (lean in bold) |
|---|---|---|
| Rib 1c `Map391` (8,16) | the old seam's far wedge, beside a Deepe cluster, 26 steps in | **a lost miner's remains: an ore bundle and dishes** · nothing |
| Rib 2b `Map392`, by (13,4) | the far corner, 23 steps in; a mushroom crop stands on (13,4) itself, so the square beside it | **Flux Drive: Aqua** · nothing |
| Pockets: Shaft 1b (39,30), Shaft 2c (20,28), Snake 3b (18,7), Cavern 2d (26,10) | dead ends 17-19 steps off the way: 1b's by a torch with two bulwarks near, the other three already among nodes | **nothing: nodes and ambushes already** · a care package in one |

### Crystalline Ravine: the 13 loot islands (69 coral growths)

His 10-25 call: ordinary treasure, no named gear or salvage. All five maps are polished. The scan finds exactly 13
doorless islands that only one rope reaches, matching `maps/ravine.md`, each named here by its post. Eleven already
grow coral and eight hold a fight; one is bare.

| Map | Islands (post) | Options (lean in bold) |
|---|---|---|
| Great Chasm `Map445` | (61,51) · (12,10) · (46,33), the bare one | **one prize per cavern, on its biggest island (here the bare one)**: munny, or a Golden Jar · nothing, coral and the fights already pay |
| Yawning Maw `Map446` | (50,13) · (48,48) · (84,16) | the same, on (48,48) |
| Crystallized Emptiness `Map447` | (14,26) · (62,45) · (71,18) | the same, on (62,45) |
| Blanket of Fear `Map448` | (61,54) · (67,26) · (14,13) · (59,9) | the same, on (61,54) |

### Also open: Dangerous Oneway's rope chest (`Map57` ev32 "tempting treasure", (31,27))

An empty placeholder today (the checklist's "what the rope chest holds").

| Options (lean in bold) |
|---|
| **munny**, if question 2 allows · a care package (Serum V x2, Ether V x2, like the Switcher Rooms') · nothing, and the chest goes |

## Planted (2026-12-11)

Jeremy OK'd the Flux Drives as the prizes at 11:23 ("that makes sense, also feel free to use the appropriate tier
of serum/ether"). Munny waits on question 2, so every munny or Golden Jar lean became a serum and ether pair.
At 12:09 he added that potions are meant to come mostly from alchemy, so finding one is rare on purpose, while
refinement and elemental materials are fair game. At 12:13: "Go ahead and swap. Also it can just be... materials?"
So round two turned the five Serum IV and Ether IV finds into materials and put a chest on the Ravine's other
nine islands.

| Map | Event | Square | Contents |
|---|---|---|---|
| `Map463` The Catacombs | ev82 "chest-fluxdrive-viridian" | (18,49) | Flux Drive: Viridian |
| `Map392` Rib 2b | ev56 "chest-fluxdrive-aqua" | (13,7) | Flux Drive: Aqua |
| `Map562` The Hoard | ev32 "chest-fluxdrive-royal" | (25,9) | Flux Drive: Royal |
| `Map445` Great Chasm | ev54 "chest-supplies" | (44,39) | Jaune Essence x1 |
| `Map445` Great Chasm | ev55 "chest-supplies" (round two) | (75,50) | Dargin Scales x2 |
| `Map445` Great Chasm | ev56 "chest-supplies" (round two) | (7,6) | Verte Essence x1 |
| `Map446` Yawning Maw | ev54 "chest-supplies" | (42,53) | Bleu Essence x1 |
| `Map446` Yawning Maw | ev55 "chest-supplies" (round two) | (55,7) | Immortal Liver x2 |
| `Map446` Yawning Maw | ev56 "chest-supplies" (round two) | (88,9) | Blanche Essence x1 |
| `Map447` Crystallized Emptiness | ev62 "chest-supplies" | (75,43) | Ancient Coral x2 |
| `Map447` Crystallized Emptiness | ev63 "chest-supplies" (round two) | (10,15) | Beast Seal x1 |
| `Map447` Crystallized Emptiness | ev64 "chest-supplies" (round two) | (76,20) | Sinister Tongue x2 |
| `Map448` Blanket of Fear | ev84 "chest-supplies" | (73,58) | Deathless Skull x2 |
| `Map448` Blanket of Fear | ev85 "chest-supplies" (round two) | (75,29) | Reptile Seal x1 |
| `Map448` Blanket of Fear | ev86 "chest-supplies" (round two) | (18,8) | Razor Fangs x2 |
| `Map448` Blanket of Fear | ev87 "chest-supplies" (round two) | (70,9) | Regal Horn x2 |
| `Map57` Dangerous Oneway | ev32 "tempting treasure" (filled, not new) | (31,27) | Serum II x2, Ether II x2 |
| `Map464` South Graves | ev109 "bones-grave-robber" | (81,9) | Undead Seal x1, Noire Essence x1 |
| `Map391` Rib 1c | ev43 "bones-lost-miner" | (11,16) | Deepe Ore x10, Serum V x2, Ether V x2 |
| `Map103` Passage - 8boss | ev15 "chest-cashmunnyblingbling" (2026-12-12) | (14,26) | Slime Seal x1 |
| `Map188` Passage - 10 | ev6 "chest-munny" (2026-12-12) | (58,5) | Enriched Saline x2 |

- **Munny, answered 2026-12-12:** *"pls replace with treasure, money is not a good reward for treasure anyway"*. The
  Forlorn Basin's two munny chests are the only chests in the game that touch gold (the other Change Gold commands
  are the inns, Richpoor's quest and Treis's bombs), and both now hold treasure. Sandy Pudding's room (`Map103`, the
  one that said 5,000G and gave nothing) holds the Slime Seal, since the pudding takes double from vs Slime.
  Passage 10 (`Map188`, 15,000G) holds Enriched Saline x2, the top rung of the Saline ladder its frogs, Sabrefins
  and Octoduchesses all drop at 5%; `Map189`'s Aquatic Seal is next door, so no second seal there. His money banter
  is parked word for word in each chest's comments, under the drive chests' "his to voice" TODO. Pre-images are in
  `~/.claude/backups/treasure-munny-2026-12-12/`; `validate` OK, numstat 1/1 on each map.

- **Builds.** The chests copy Saffron's (`Map178` ev2): `$chest-glass-2`, the Chest1 sound, the lid route, Self
  Switch A, then the find line ("\Item[n] was found!", or "\Item[n] x2 was found!") and the gift. Page 2 says what
  its family says: the drives "It is empty since we already looted it.", the rest "Nothing to see here." The drive
  chests carry a comment, "TODO: the duo's banter on finding it, his to voice". The two remains copy the salvage
  skeletons (`Map67` ev11: `$o_skeleton`, the Equip1 sound, no lid). Dangerous Oneway's chest keeps its
  `!$Chest-0` and opens onto `!$Chest2-0`, the way the inn bathroom's `!$Chest-6` opens onto `!$Chest2-6`.
  Round two's nine are copies of the first four Ravine chests. Materials are armors, so their gift is Change
  Armors and the line reads "\Armor[n] x2 was found!", like the material chest in Passage 8 (`Map102` ev100).
- **Squares.** Each one is free and reachable, with nothing drawn over its ground and a floor its neighbours
  share, and blocking it cuts nothing else off. Four moved a step or two off the draft's square for that: the
  Catacombs (15,49) to (18,49), Rib 2b to (13,7), South Graves (78,10) to (81,9), and Rib 1c (8,16) to (11,16).
  Each Ravine chest sits on its island's far side from the post. For round two the walk starts beside the post,
  where the rope lands, and the post, the crops and the chests count as walls that must each keep an open side.
  That moved one chest: `Map447` ev64 first stood on its coral crop's only open side, (77,16), and went to (76,20).
- **Materials (round two).** Each chest fits the island it is on.
  - **Guarded islands** hold the top rung (5) of a ladder their own guards drop, two of it:
    - Deathless Skull and Regal Horn on the Garm islands (Garm drops them at 5%).
    - Immortal Liver on the Basilisk island (5%).
    - Dargin Scales, Sinister Tongue and Razor Fangs on the King Cobra islands. That is one rung past the
      cobra's own 5% rares; in the Ravine they come from Echidna at 30/20, or Garm at 5%.
  - **The biggest garrison of each kind** holds its Seal instead: the Beast Seal where four Garm stand, the Reptile
    Seal where two cobras do. Both guards carry that type in their data: Garm takes double from vs Beast, King
    Cobra from vs Reptile.
  - **The quiet islands** (the bare one and the coral-only ones) hold four elemental Essences (Jaune, Bleu, Verte,
    Blanche), which no Ravine enemy drops, and Ancient Coral x2, the top of the coral growths' own ladder (5%).
  - **Quantities.** The top rungs come in twos, since a 5% drop is about one in twenty kills. Seals and Essences
    come singly, like the Aquatic Seal chest (`Map189` ev6).
  - **South Graves' robber** came for the dead: an Undead Seal (Reapy carries vs Undead) and a Noire Essence.
    There are no urns in it, because they read as money and wait on question 2 with munny.
- **Tiers.** Two finds still hold potions: the rope chest and Rib 1c's miner. Nothing in the game drops or sells
  Serum or Ether, so the tier is interpolated. The only anchors are Serum I x10 in the Forlorn Basin (band 11-19)
  and the Fortress's care packages of Serum V and Ether V (115-130). Rule: the middle of the area's band, 25 levels
  a tier (I to 25, II to 50, III to 75, IV to 100, V past it). That makes the Subterranean (95-110) V. The rope
  chest's posts mean the player reaches it with the Snake Rope in chapter 3, the Mines' back half (40-45), so II.
  The quantity is the care packages' two of each.
- **Rib 1c's dishes** became Serum V and Ether V, since dishes can't be tiered from the data. Its ore is Deepe
  Ore x10, the seam's own ore, in the same amount as Passage 4's Silver Ore bundle.
- **Skeletons.** Until now all 27 `$o_skeleton` events held salvage parts; these two widen what a skeleton can hold.
- Pre-images of the ten maps are in `~/.claude/backups/treasure-plant-2026-12-11/`, and round two's five in
  `~/.claude/backups/treasure-plant-2026-12-11-round2/` (with `Map447.before-move.json` for the move). `validate`
  OK after each.

## Found along the way

- `Map103` Passage - 8boss, ev15: the munny chest says "5,000G was found!" but has no Change Gold command, so it
  gives nothing. (Treasure since 2026-12-12; see Planted.)
- "Fish Eater" (the named javelin) sits in two chests: `Map190` ev9 and `Map192` ev12.
- `Map92` Bottom Floor (under STAGE: BEGINNER), ev6 "this is a test of", also hands out Flux Drive: Crimson.
- `unlockables/flux-drives.md` is stale: Lemon is placed (`Map255`), and Saffron is listed twice.
- The 55-chest count from 11-05 doesn't match today's 38; how it was counted wasn't recorded.
