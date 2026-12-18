# Innkeeper

## Location
Raevula, in the Comfy Bear Inn, behind the main counter (`Map028` ev3 "innkeeper", at (8,8)).

## About
The innkeeper, later introduced as Yelena, manages the Comfy Bear Inn in the hub town of Raevula. She drools over Very
Muscular Men™, and she is overall a very friendly person, albeit a bit nonchalant about her requests potentially
resulting in the player's demise. His words (2026-12-16): "she is absolutely a scary delight! Her weird obsession with
sweaty muscular men along with her penchant for VIOLENCE make her... a concerning individual. Granted, the duo are
equally violent, she is unapologetic about any of it, and its hilarious."

She is also actor 3, "The Bearcat Butcher" (level 100, class 25 Bearcatocider), the ally who kills Bera in
`yelena-004`.

**Her arc** (his yes, 2026-12-16): she orders the violence (`yelena-001`), watches it (`yelena-002`), then does it
herself (`yelena-004`), while gram gram's book shows it was family tradition all along. She never changes; the duo do.

### Who she lost
**Canon, 2026-12-17: Bera took Yelena's mother, her gram gram and her sister.** She says so at Bera's seat:

> You have taken enough of my family from me!
> My mother, my gram gram, my sister... 💔
> It ENDS HERE.

It is a wound, but she screams it at the bear. She never buries it and never apologizes for it, and outside that one
moment she is exactly the scary delight she looks like. The hunt she has waited her whole life for is this one.

## Gram gram's book
The heart of the whole line. Her ancient, old-as-dirt gram gram came up with every recipe in it, and it sits closed on
the inn's bar top (`Map028` "yelena: gram gram's book" at (7,8)). The bar is starred, so the closed book is drawn by
"yelena: the book's cover" above characters, and the book's own event is the trigger beneath it.

- **Quest beats start at the book.** Every offer plays when the duo open it, and so do the first two turn-ins. Quest
  3's turn-in and quest 4's homecoming play when the duo arrive at the inn.
- **Between beats it opens its own menu:** "Trade Recipe Scraps" (the study shop, moved here off her counter),
  "Recipes cooked" (X/Y, from variables 48 and 49, which common event 41 "refresh crafted cooking" keeps current), and
  "Close".

## Quests
Icon 1653 (knife) on all four. `yelena-001` opens once `main-002` is done, and each later quest opens the moment the
one before it is complete (his rule, 2026-11-20). The world is the only gate: Stonefurs, the Fallen Kingdom, the torch
to the Shores, and the Deluge Valley.

### 0) Unlock Quest: `main-002`
The first quest is a part of the main story. The player comes to the inn in search of a place to cook the newfound
erocian slime, but before they are allowed to use her kitchen, she demands they go chop up some bearcats outside of
Raevula. Her payoff hands over the Pot she promised, plus her five starter recipes (common event 31). There is no
utensil merchant (2026-12-17).

### 1) More Terror: `yelena-001` (lv 18, ch2)
- **At the book:** gram gram's old teachings say to skin four Stonefurs (enemy 352), the bigger, meaner progenitors of
  the bearcat rabble, and bring her their hides. What she wants them for, she won't say. The duo flee out the front
  door.
- **The hunt:** Stonefurs love the grass of the Outer Cliffs, and they stand on all four of its maps (`Map107`,
  `Map108`, `Map111`, `Map114`). Four is his number: four gates, hence four Stonefurs.
- **The turn-in, at the book:** she takes the hides out the front, and comes back.

#### After effects of "More Terror"
A Stonefur hide hangs on each of Raevula's four gates once the quest is complete: sprite `!$EX_Stonefur_Hide`, an event
named "yelena: stonefur hide" on each map, shown on `yelena-001, completed`, below characters and walked through.

| Gate | Map | Where |
|---|---|---|
| East | `Map020` Northeast Raevula | (34,9), on the wall face beside the road |
| West | `Map022` Northwest Raevula | (3,9), on the wall face beside the road |
| North | `Map335` North Section | (5,3), on the left pillar beside the road |
| South | `Map336` South Section | (9,37), on the wall face beside the road |
| South, the far side | `Map338` Green Greenery | (17,6), the same spot on the same wall |

The south gate had no wall face to hang a hide on, so on 2026-12-17 he grew South Section from 35 rows to 40 and pasted
in Green Greenery's top wall covering, so walking from one map to the other looks seamless. That makes it one wall on
two maps (Green Greenery's copy sits 8 columns over and 31 rows up), so its hide hangs on both and is still there after
the fade. The Green Greenery transfer still fires on row 33, an early teleport and a deliberate one, so the new rows are
scenery the duo walk toward.

### 2) Bearcat Viscera: `yelena-002` (lv 65, ch3)
- **At the book:** she wants to WATCH this time, and she'll be at the Fountain of Celebration (`Map275`) in the Fallen
  Kingdom. Don't ask how.
- **The fountain:** she gets there first (nobody saw her leave the inn) and perches out of harm's way, cheering while
  the duo slay three Grimfangs (enemy 353): "Feast on their flesh! 🍽️", then three more in the same spirit. When the
  show is over, she's gone.
- **Three more Grimfangs, every visit:** the map's own three Grimfang spots are enemy pools, so any of them can roll a
  Doomclaw, which the hunt doesn't count. His fix (2026-12-17): every visit with the hunt open spawns three plain
  Grimfangs from the enemy clone map ("yelena: three more grimfangs"), so a Doomclaw roll can never stall it.
- **The turn-in, at the book:** the critic's notes, and a Giga Flank Chateaubriand (item 572). Best not to ask where she
  got the flank.

### 3) Surf & Turf: `yelena-003` (lv 80, ch4)
- **At the book:** one of gram gram's recipes demands seafood, and Yelena is downright TERRIFIED of anything watery. So
  the duo get to crack some particular crabbies: twenty Kanibozu (enemy 224), which crowd The Cove (`Map455`), past the
  east end of the Seashell Shores, when the tide is out (Moontide and Afternoon).
- **The turn-in:** walking back into the inn finishes it. She blinks into existence ("yelena: back from the massacre")
  and hands over a Salt-Baked Sparkling Fish (item 575) and its recipe (`food-protein-t3-05`), straight out of gram
  gram's book.

### 4) The Matriarch: `yelena-004` (lv 90, ch4)
The apex of the bearcat family tree: Bera, the named progenitor that even Stonefurs descend from. Yelena has wanted this
hunt her whole life, and this time she is not asking to watch.

**Decided 2026-12-05 (Jeremy):**
- **The name is Bera.** Old Norse for "she-bear", and in the saga she is Bjarki's mother, so the family's named,
  !Bjarki, is her son.
- **The venue is a bearcat den in the Deluge Valley, at the top of the canyon road** north out of Northeastern Valley
  (`Map234`), whose top edge opens onto it since 2026-12-06 (event 32). The road ends on an "entrance" map ("most
  every dungeon has an 'entrance' if you look back"), and it's not a climb: the den is beyond a cave's maw, into its
  depths. The entrance is the den's first map and sets the tone ("Shows a little of everything. Usually lol."). It's
  the cave's outside, the maw in the open air, not the cave's first map the way the mines' and the grotto's entrances
  are. Every bearcat tier at very high levels, plus a couple of Walker and Titan types. The Windward Tunnels were cut
  the same day to make room for it. The valley's three access caves (`Map325`-`Map327`) are not ways in: "The three
  caves can just be 2-3 maps each perhaps- drain holes."
- **The den's shape, 2026-12-06, his lean:** "Probably would be a linear cave right? Probably three wide linear caves,
  with each getting bigger and wider as you go deeper, and then maybe the second one has an offshoot map that will
  later have some treasure." Five maps in all (`Map558`-`Map562`, under the `Map557` folder); see
  [the den](../../maps/den.md). He named them on 2026-12-08: The Open Maw, Bloody Swallow, Gore Tract, Seat of Carnage
  and The Hoard. Bera waits at the top of Seat of Carnage (`Map561`): "Bera absolutely waits in the deepest of the den."
- **The tileset:** the Room of Sacrifice's (`Map322`, tileset 18 "EX Dungeon Normal"): "I think that tileset will work"
  (2026-12-06).
- **The fight:** Bera (enemy 359) is a lv 85 Deathmane at 150% size. Yelena joins as actor 3 at level 100 on Berserker
  ally AI ("The 15 level difference required."), in fixed heavy plate and one locked Godflayers. Jerald and Rupert get
  Observing (state 644), which roots them in place and keeps them out of it, so the player watches her destroy Bera
  with the duo's commentary as it happens. **"What if Yelena loses?" "She cannot."** There is no lose path.

**The quest, as built (2026-12-17):**
- **At the book:** a lifetime of waiting ends today. She'll meet the duo in the Deluge Valley.
- **The valley (`Map226`), past the Derelict Fork:** she is there first, and joins the party. While she's along, the
  Providence won't work (switch 25), and the valley's exit turns the duo round: "the den is the OTHER way!"
- **The den's mouth (`Map558` The Open Maw):** her line about the tingles, and Jerald's. The save platform sleeps
  while she's in the party.
- **Seat of Carnage (`Map561`), at the neck before her seat:** the watch/skip story prompt. Watching, the duo take in
  her seat ("Holy crap that bear is HUGE."), the camera pans up to Bera and back, and Yelena screams her family at the
  bear. Both paths rejoin on "I've come for your HEEEAAAAAD!!! 💢🩸", and a skipped story heals her first, so nothing on
  the trek can leave her down for it. The duo back well away and Observing roots them, she leaps to just below Bera's
  seat, and she locks on the moment Bera is real. Six ringside lines from the duo while she works.
- **Leading as Yelena:** party rotation stays open from the valley to the gate, so the player may walk up as her. The
  gate quietly puts the duo back in front under the fade, since her place and her lunge need her among the followers.
- **Lust for...** (skill 642, The Hunt's self-buff every ten seconds) is a certain hit, so her Ferocity always stacks.
- **The kill:** a quick fade, Bera's body on her side by the throne, and Yelena beside it: "I am sated." She drags the
  bear off and leaves without another word, never once looking at the duo. "That was BRUTAL." "I can't believe she
  dismembered that huge bear while it was still moving with such... fluidity." Then the game carries the duo back to
  the inn.
- **Home to the inn:** the homecoming scene. Bera's head is mounted on the wall behind the counter, and her hide is a
  rug by the fire, the duo's right as they face the counter ("yelena: bera's head" at (10,6) and "yelena: bera's hide"
  at (22,14), sprites, so the inn never needs repainting).
- **The reward:** gram gram's 8 special recipes, The Comfy Bear among them. They are quest-only, locked until this last
  scene, and never in the scrap trade.

### After the chain: "EVERY. SINGLE. THING."
The first time the book is opened after all 259 cooking recipes have been cooked (switch 67 marks it), Yelena offers to
cook the duo anything their hearts desire, for a price ("A gal has to live! 😘"). Gram gram's 8 count among the 259,
so this can only come after The Matriarch. From then on her counter gets "Order a meal.": 245 dishes at three times
their price, everything except what her shelf already stocks.

### 5) The Family Cookbook: cut
**Cut 2026-12-17 (Jeremy):** there is no fifth quest. The chain ends with `yelena-004`. Gram gram's book on the bar is
the family's heritage, gram gram's recipes are The Matriarch's reward, and Nana's Ledger went with the cut.

### Recipe Scraps
Recipe Scraps (item 151) drop from enemies and are traded at gram gram's book for a recipe the player picks (see
[recipe-system.md](../../food/recipe-system.md), "Recipe pages replace them"). The older lore draft, with the scraps as
pages of her family's field journals and a quiet "...where did you find this?" beat in quest 3, was never built: quest
3 became the crabbies, and the family's recipes live in gram gram's book.

## Where it lives
| Beat | Map | Events |
|---|---|---|
| The book | `Map028` | "yelena: gram gram's book" (7,8), "yelena: the book's cover" |
| Her counter and its menu | `Map028` | ev3 "innkeeper" |
| Quest 3's walk-in | `Map028` | "yelena: back from the massacre" |
| Quest 4's homecoming and trophies | `Map028` | "yelena: homecoming", "yelena: bera's head", "yelena: bera's hide" |
| The fountain | `Map275` | "yelena: arrival", "yelena: the perch", "yelena: three more grimfangs" |
| The valley | `Map226` | "yelena: the valley meeting", the exit (ev8) |
| The den's mouth | `Map558` | "yelena: the den's mouth", the Save Platform (ev3) |
| The throne room | `Map561` | ev44 the gate, ev45 Bera's stand-in and body, ev46 the post-boss, ev47 the ringside, "story: yelena over bera" |
| The gate hides | `Map020`, `Map022`, `Map335`, `Map336`, `Map338` | "yelena: stonefur hide" |
