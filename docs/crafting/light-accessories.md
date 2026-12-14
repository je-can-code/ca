# Light accessories

`DECIDED 2026-12-08`, built 2026-12-09. Twelve accessories (`a127`-`a138`) that carry a light and nothing else.
They have no stats on purpose: wearing one costs a stat accessory, and wearing two costs both ("a sacrifice. or
double sacrifice"). In a dark map like the catacombs, the player either brings one of these or lights the latent
torches with the Red Wand ("Can't see? Don't go there.").

## How a carried light works

- **Only the party leader's lights count.** J-Lighting reads every `<light>` note the leader carries, equipment
  included, and draws each one as its own light around the player.
- **Two lights stack.** Light is added up before the darkness multiplies in, so two Lame Lanterns make a brighter
  pool but not a wider one, and a lantern plus a ring gives the lantern's reach with a crisp core. CA actors have
  two accessory slots.
- **A dimmer colour is a weaker light.** J-Lighting has no brightness value, so the lanterns' weakness is their dim
  amber. Intensity sets the edge: 0 is the soft pool of an open flame, 100 a hard-edged disc.

## The twelve

Three families, in Jeremy's words: a lantern lights "a wide radius, but the light is weak", a torch is "potent
enough to make all in its radius relatively visible", and a ring's "light definition is sharp for its predefined
reach". Each tier reaches further. The torches grow about 16% a tier, which makes their descriptions true. The
lanterns also brighten a little each tier, and the Regulation Lantern's flame stops guttering.

| Id | Name | Icon | Note |
|---|---|---|---|
| a127 | Lame Lantern | 2852 | `<light:[5, #8c693d, 0, flicker]>` |
| a128 | Reinforced Lantern | 2853 | `<light:[6, #997242, 0, flicker]>` |
| a129 | Grand Lantern | 2858 | `<light:[7, #a67c48, 0, flicker]>` |
| a130 | Regulation Lantern | 2859 | `<light:[8, #b3854d, 0, steady]>` |
| a131 | Crusty Torch | 2849 | `<light:[3, #ffbb73, 50, flicker]>` |
| a132 | Sturdy Torch | 2848 | `<light:[3.5, #ffbb73, 50, flicker]>` |
| a133 | Elongated Torch | 213 | `<light:[4.05, #ffbb73, 50, flicker]>` |
| a134 | Quartorchette | 2854 | `<light:[4.7, #ffbb73, 50, flicker]>` |
| a135 | Light Ring | 4610 | `<light:[1.5, #ffffff, 100, steady]>` |
| a136 | Radiance Ring | 4611 | `<light:[2, #ffffff, 100, steady]>` |
| a137 | Glowurm Ring | 4613 | `<light:[2.5, #ffffff, 100, steady]>` |
| a138 | Auréole de Lumière | 1761 | `<light:[3, #ffffff, 100, steady]>` |

The torches use the same `#ffbb73` as the lit torches on the Graves maps. Line 1 of each description is Jeremy's
text, verbatim. Line 2 states the light, for example "Emits a soft, flickering glow reaching 5 tiles." The
Legendary Lantern became the Regulation Lantern, since the gear ladder keeps "legendary" for crafted-only top rungs
and Gilbert sells this one.

## Recipes

These are `a-extra-lantern-1..4`, `a-extra-torch-1..4` and `a-extra-halo-1..4`, all in `survive-extra` after
`a-extra-weights-3`. **Every tier is crafted from the one before it**, and the Sturdy Torch really is two Crusty
Torches. Each recipe takes one tool per material it uses: the cross-pein for ingots, the adze for wood and branches,
the shears for pelts, thread and scales, the wirestrippers for diodes and cells, and the alembic for crumbles. Jars,
oils and the predecessor take no tool.

| Tier | Lantern | Torch | Ring |
|---|---|---|---|
| 1 | 1 Glow in a Jar, 6 Iron Ingot, 2 any oil | 1 Oak, 6 any branch, 2 any oil | 1 Diode, 6 Silver Ingot, 2 any cell |
| 2 | Lame Lantern, 1 Flicker in a Jar, 8 Iron Ingot, 2 any oil, 3 Wisp Pelt | 2 Crusty Torch, 8 any branch, 2 any oil, 3 any thread | Light Ring, 1 Diode, 8 Silver Ingot, 2 any cell, 3 Glowing Crumbles |
| 3 | Reinforced Lantern, 1 Blaze in a Jar, 10 Iron Ingot, 2 any oil, 3 Bright Pelt | Sturdy Torch, 3 Grimwood, 10 any branch, 2 any oil, 3 any thread | Radiance Ring, 1 Advanced Diode, 2 Wurm Scales, 10 Silver Ingot, 3 Humming Crumbles |
| 4 | Grand Lantern, 1 Star in a Jar, 12 Iron Ingot, 2 White Oil, 3 Radiant Pelt | Elongated Torch, 4 Heartwood, 12 Lark Branch, 2 Dense Oil, 3 Arachne Threads | Glowurm Ring, 1 Mobius Diode, 2 Wurm Scales, 12 Silver Ingot, 3 Critical Crumbles |
| Tools | cross-pein; shears from tier 2 | adze; shears from tier 2 | cross-pein, wirestrippers; alembic from tier 2; shears from tier 3 |

**Timing, Jeremy's targets:** tier 1 is craftable as soon as Millie hands over the recipes, tier 2 shortly after,
tier 3 by the end of Nimbus, and tier 4 by the time the party is ready for the Frozen Fortress. The 2026-12-08
material survey puts each ingredient in reach:
- **Jars:** Flicker from the first hazards and level 8 wisps, Blaze from level 35, Star from the Nosferagoo (75)
  and the Graves' onibi (80).
- **Pelts:** Wisp from level 3, Bright from 23, Radiant from 52.
- **Wurm Scales:** from about level 35.
- **Critical Crumbles:** from level 85, the Mycelich among them.
- **Arachne Threads:** dropped by the Tsuchigumo, and rarely by the Ushi-oni, since the 2026-12-08 spider loot fix
  ([drop-sources](../enemies/drop-sources.md)).
- **Woods:** Heartwood grows in Nimbus, Grimwood in the Fallen Kingdom's courtyard.
- **Oils:** White Oil and Dense Oil are pantry dishes.

## How the player gets them

- **Millie's starter set:** CE33 "Survival init", run when you find her in the forest (`Map076` event 5), unlocks the
  three tier 1s alongside every other family's.
- **Her study shelf:** CE28 "STUDY - Survival". Tiers 2 to 4 cost 4, 6 and 8 Pattern Scraps, which come from
  armorcraft's tier table because the recipes name no cost of their own. The tier 1s show at 2, greyed once learned.
- **Gilbert** (the Temporal Merchant, `Map020` event 31, under "Shop for pre-crafted stuff."): the Lame Lantern is
  on all three of his stock pages at 3,000, and the Reinforced Lantern joins his two updated pages at 7,500. The
  prices start from his own counter. An ingot is 2.5 Iron Ore (`ingot-01` makes 2 from 5), and he sells ore at 150,
  so the Lame Lantern's six ingots cost 2,250 before the jar, the oil and his cut. The Reinforced Lantern is a Lame
  Lantern plus eight more ingots. The Grand and Regulation Lanterns wait for his later chapter restocks, which
  aren't built yet; see [the temporal merchant](../quests/NE-raevula/temporal-merchant.md).

## Proven

These were checked by a playtest probe on 2026-12-09.
- **Descriptions fit:** every line fits a full-width help window. The longest, the Auréole's 136 characters,
  measures 1,780 of 1,888 pixels.
- **Millie and her shelf:** before CE33 none of the twelve is unlocked; after it, exactly the three tier 1s are. Her
  shelf prices the four tiers at 2, 4, 6 and 8 Pattern Scraps.
- **The Sturdy Torch craft:** it can't be crafted with one Crusty Torch and can with two. Crafting it eats both, along
  with the branches, oil and thread, and keeps the adze and shears.
- **In the dark:** in the great hall (`Map463`, 85% dark), tiers 1 and 4 of each family read as designed. Two Lame
  Lanterns are brighter than one, and a lantern plus a ring stack.
