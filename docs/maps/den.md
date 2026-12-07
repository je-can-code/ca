# Map: Bera's den

> Written during the conversation of 2026-12-06, not after it. Status tags follow
> [`story-canon.md`](../story-canon.md): `SHIPPED` is in the data now, `LOCKED` is decided and unbuilt,
> `PROPOSED` is floated, `OPEN` is undecided. Decisions are Jeremy's unless the tag says `PROPOSED`.

The bearcat den where Yelena finally hunts the matriarch Bera (`yelena-004`, The Matriarch; see
[the innkeeper](../quests/NE-raevula/innkeeper.md)). It sits at the top of the canyon road that runs north out of
Northeastern Valley (`Map234`) in the Deluge Valley, which until now ran off the map with no door. The Windward Tunnels
were cut on 2026-12-05 to make room for it (see [tunnels.md](tunnels.md)).

**The name is `OPEN`:** "Den of Gore" first, then "I'm leaning towards carnage" (2026-12-05). The draft uses **Den of
Carnage** for the folder and every map's display name, from one constant in the recipe.

---

## The shape

His words, 2026-12-05 and 2026-12-06:

- `SHIPPED` The road ends on an entrance, "most every dungeon has an 'entrance' if you look back", and it's not a
  climb: the den is beyond the cave's maw, into its depths. The entrance is the cave's outside, the maw in the open
  air, and it "sets the tone... Shows a little of everything. Usually lol."
- `SHIPPED` The tileset is the Room of Sacrifice's (`Map322`, tileset 18 "EX Dungeon Normal"): "I think that tileset
  will work."
- `OPEN` His lean for what lies past the maw, hedges and all, drafted as it stands: "Probably would be a linear cave
  right? Probably three wide linear caves, with each getting bigger and wider as you go deeper, and then maybe the
  second one has an offshoot map that will later have some treasure."

That makes five maps. `LOCKED` Bera waits at the very end, in the big room at the top of the third cave: "Bera
absolutely waits in the deepest of the den" (2026-12-06). When the den opens is still `OPEN`: the door on `Map234`
works from the first step onto its top row, and nothing gates it but the den's own enemies.

How it's lit and who fills it, his words later the same morning:

- `SHIPPED` The light fades as the den goes down: "The caves should start darkish but get darker as you go deeper, like
  90/70/50 light for the three deepening layers." J-Lighting's `<ambient>` counts the darkness, not the light, so the
  three caves stand at `<ambient:[10]>`, `[30]` and `[50]`, and the Hoard keeps the second cave's 30.
- `SHIPPED` Who places the creatures: "Just go ahead and stamp the enemy rows, I'll take care of placement during
  polishing." One of each tier, not random pools (see the stamps below). And the save platform: "I can also do the
  save platform, but go ahead and drop a copy of one on the map vaguely in a sensible area lol."

---

## What exists in the data today `SHIPPED`

Drafted 2026-12-06 by `tools/mapgen/dungeons/den.js`: floors, walls and doors, a roster stamp along the top of every
map, and a save platform by the maw. No creatures placed, no treasure, no lights, no gore.

| Map | Tree name | Size | Tileset | What it is |
|---|---|---|---|---|
| `Map557` | DUNGEON: Den of Carnage | 0x0 | - | the folder, under `Map125` "FIELD: Deluge Valley" beside the Deluge Caverns |
| `Map558` | Entrance from Canyon | 38x36 | 12 | the canyon carrying straight on from `Map234`'s top edge, opening into a basin under a six-row cliff, with the maw cut into the cliff's foot |
| `Map559` | Depths 1 | 40x60 | 18 | a winding lane about seven wide, two chambers |
| `Map560` | Depths 2 | 50x70 | 18 | a lane about nine wide, two bigger chambers, and the offshoot's door in its east wall |
| `Map562` | The Hoard | 36x30 | 18 | the offshoot, under `Map560` in the tree: a short lane into one chamber, for the treasure |
| `Map561` | Depths 3 | 60x80 | 18 | a lane about eleven wide, a chamber, and at the very top the biggest room in the den, Bera's |

The entrance wears `Map234`'s rain, theme and look (its grass, its dirt road and its orange cliffs), so nothing
changes at the seam. The caves wear the Room of Sacrifice's rock, floor, four-row walls and quiet `_RSM_Sewers`, the
music a placeholder until Jeremy picks the den's own. Their dark is his, deepening cave by cave (see the shape above).

### The roster stamps

Each map's stamp is a row of palette copies from `_FullEnemyMap` (`Map361`) along row 1, in the rock above the cave,
for Jeremy to paste from when he places the creatures. Row 1 is the deepest row `tools/burndown.js` reads as a stamp,
so the den counts as populated only once they're placed.

Every map's stamp is the same seven, one of each: Bearcat, Stonefur, Grimfang, Doomclaw, Deathmane, then the Jotun
(Walker line) and the Titan (Golem line). No copy carries a pool, so each is exactly its own tier, and he decides
which tiers stand where: "do you mind just slapping one of each tier up there on the row of stamps? I'll place them
accordingly" (2026-12-06). Every bearcat carries `<level:85>`, the valley's level; the Jotun and the Titan stand at
their own rows' 85, untagged, as the valley places them. Where a doorway's neck cuts the top row (Depths 1 and 2), the
stamp steps past it rather than crowding the door.

### The save platform

`Map558` event 3 at (22,10), on the grass at the cliff's foot just right of the maw: a copy of the save platform at
the Subterranean's entrance (`Map331`), the version eighteen of the game's maps carry. It's his to move.

### The doors

All in his area-event format; every one keeps the player's heading.

| From | Door | To |
|---|---|---|
| `Map234` | event 32 "teleport up- den", (9,0), `<areaEvent:[12, 1]>`, the whole canyon floor on the top row | `Map558` (15,33), facing up |
| `Map558` | the bottom edge, (9,34), 12 wide | `Map234` (15,1), facing down |
| `Map558` | the maw, (15,8), 3 wide, inset in the cliff with a notch two deep like the valley's cave mouths | `Map559` (20,57), facing up |
| `Map559` | the top edge, (19,1) | `Map560` (25,67), facing up |
| `Map560` | the east edge, (48,33) | `Map562` (2,14), facing right |
| `Map560` | the top edge, (24,1) | `Map561` (30,77), facing up |

`Map234`'s door is the one edit to a map of his: it was spliced in as one appended event, copied from his own
"teleport down- middle" (event 5), and the file as it was before is in `~/.claude/backups/den-scaffold/`.

---

## What is his

The three P's: **polish** (the maw's mouth, the gore the tileset was picked for, the road), **populate** (placing the
creatures from the stamps, every bearcat tier at very high levels, plus a couple of Walker and Titan types, and Bera's
fight in her room) and **play**. The treasure in the Hoard comes later, by his word.
