# Innkeeper

## Location
Raevula, in the Comfy Bear Inn, behind the main counter.

## About
The innkeeper, later introduced as Yelena, manages the Comfy Bear Inn in the hub town of Raevula. Her personality type
lends her to drooling over apparently(tbd?) Very Muscular Men™. She is overall a very friendly person, albeit a bit
nonchalant about her requests potentially resulting in the player's demise.

## Quests

### 0) Unlock Quest: `main-002`
The first quest is a part of the main story. The player will come to the inn in search of a place to cook the newfound
erocian slime so they can make the dish they desire, but before they are allowed to use her kitchen, she demands they
go chop up some bearcats outside of Raevula.

### 1) More Terror: `yelena-001`
It turns out that the bearcats are at it again, and rather than thinning their population with further genocide, she
considers alternative options. Apparently, there are fiercer and more menacing bearcat-like monsters- the "Stonefurs".
They are the progenitors of the bearcats that terrorize the citizens of Raevula. She insists that the player should go
chop some of these up so she can string up their hides around the gates of Raevula to ward off the bearcat rabble.

#### After effects of "More Terror"
As a result of completing this quest, some sort of visual indicator of "hides being strung up around the gates" should
appear around Raevula.

### 2) Bearcat Viscera: `yelena-002`
Yelena is thoroughly impressed by the player's prowess at eliminating such monsters and wants to see it in the flesh!
The player thinks about it, and determines there is a spot way out in Fallen Kingdom where there were only a couple of
the "Grimfangs" where the innkeeper could probably safely watch. So the player invites her to make her way to that
designated location and observe the bloodbath that is the player and team genociding these voidal bearcats to satisfy
the innkeepers obscure hunger for 3rd party bloodlust.

### Design note: the buried truth is that there isn't one
Deliberate tonal call, flagged for ratification: in a town full of hidden griefs (Gilbert's caravan, Viktor's
ledger, Silia's father, Satoru's road), **Yelena is exactly what she appears to be** — a woman with two great
loves (quality meat and quality muscles), completely at peace, living her best life. She is the mirror NPC
precisely because she's HONEST about the appetites the player pretends are quests. No wound underneath. Her
"depth" is heritage, not tragedy: a warm one (see quest 5). Some links are just joy — and the flagship link
being the joyful one keeps the town's grief from becoming a monoculture.

### 3) Surf & Turf: `yelena-003`
> Gate: the torch (Seashell Shores access) — chapter 4. Zone doctrine: the Shores are Yelena's.

The hides are strung, the bloodlust has a trophy wall, and now her OTHER appetite surfaces: she mentions, for the
first time, the **family cookbook** — and that its next entries demand things no landlocked hunter can buy.
Seafood from the Seashell Shores, some of it only present at certain tides (TIME-gated beach spawns). The duo
fetches; she cooks; the player tastes the first hints that her family's recipes are... unusual. Every single one
is built around monster parts.

#### After effects of "Surf & Turf"
- Kitchen tier up; a few sea-recipes enter the player's cookbook.
- She starts sharpening things behind the counter during idle dialogue. Foreshadowing? Foreshadowing.

### 4) The Matriarch: `yelena-004`
The apex of the bearcat family tree: a named progenitor — the thing even Stonefurs are descended FROM (name and
venue: Maker's call — deep Forest of Dreams and the Deluge Plains both plausible). Yelena has wanted this hunt
her whole life. And this time she is not asking to watch.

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
  later have some treasure." Drafted that morning as it stands, five maps in all (`Map557`-`Map562`); see
  [the den](../../maps/den.md). Bera waits in the last cave's big end room: "Bera absolutely waits in the deepest of
  the den."
- **The den's name:** Den of Gore at first, then leaning toward **Den of Carnage**: a previous Chef Adventure had a
  "bloody path", a challenge path where you kill the enemies and reach the end for a unique accessory.
- **The tileset:** the Room of Sacrifice's (`Map322`, tileset 18 "EX Dungeon Normal"): "I think that tileset will work"
  (2026-12-06).
- **The fight:** Bera takes an enemy slot, a quest-specific bearcat at about level 85. Yelena gets an actor at level 100
  and fights on regular ally AI ("The 15 level difference required."). Jerald and Rupert get a custom state, "Observing"
  or similar, that holds them in place until it is removed, so the player only watches her destroy Bera, with the
  duo's commentary as it happens.

**The reveal:** apron off. Kitchen steel out — cleaver and tenderizer, chef-verbs as combat verbs (temporary
ally battler; the allyai tech exists). The innkeeper is a MONSTER — the Star Ocean 2 "Slayers" homage finally
lands at full volume. She breaks the matriarch down mid-fight like a carcass on a block, narrating cuts of meat.

**The beat:** for once, the duo watches someone ELSE go too far. Rupert, quietly, to Jerald: "...is this what we
look like?" The game does not answer. (Thesis-adjacent; same discipline as the Grudj fight — never say who's
right.)

#### After effects of "The Matriarch"
- The matriarch's hide becomes the inn's new rug. Patrons comment on it forever.
- The excited girl's dialogue escalates alarmingly ("Yelena says I can hold the cleaver when I'm TEN!").
  Rupert: concerned. Yelena: beaming.
- Yelena's muscular-men appreciation now includes specific, technical respect for the duo's form.

### Reconciliation with the recipe-page system (updated 2026-08-14)
Recipe Journals I–III were retired 2026-08-11 in favor of **recipe pages** — a low-rate enemy drop spent at a
vendor on a recipe the player picks (see [recipe-system.md](../../food/recipe-system.md), "Recipe pages replace
them"). The lore layer survives the swap intact, and honestly lands better: loose PAGES of field journals,
scattered across the continent's monsters, are exactly what a ranging family of hunter-cooks would leave
behind. The famous chef is **Yelena's family** — the hunter-cooks ranged the whole continent for generations,
and their field journals are still out there, carried by the wilds, a page at a time. Every page the player
has ever looted was a piece of her family's life coming home.

- **The lampshade (early, comedy):** Rupert, at some point pre-chain: "why does every monster on this continent
  carry cooking literature?" No answer. It's an RPG.
- **The recognition beat (quest 3):** mid Surf & Turf, Yelena spots a recipe page in the duo's haul and goes
  quiet for exactly one line — "...where did you find this?" — her only serious line in the whole chain. Not
  grief (the no-buried-wound ruling holds): *wonder*. The family's work is still alive out there, and the duo
  keeps bringing it home. The lampshade gets its answer two chapters later.

### 5) The Family Cookbook: `yelena-005`
The capstone, and the warm truth: the bloodlust was never random. Her family were **hunter-cooks** — every
recipe in the book is built around a specific beast, and the book was always meant to be worked by two: one who
hunts, one who cooks. She's been both, alone, for years, and the book stalled at the recipes one person can't
gather. The duo are the first partners worthy of it.

She hands it over: **the Family Cookbook — the master volume** the field journals were always excerpts of,
bound in the hide of something they killed together. Top-tier cooking unlocks.

**Nana's Ledger (the page-currency shop):** Yelena's counter gains a second shop tab where **recipe pages
are the currency** — recipes for sale, priced in pages ("that's nana's coastal series — give it here").
Staged unlock: a basic tier opens at quest 3 (the recognition beat — she'll trade for family pages the
moment she knows they're out there), the premium tier opens here at quest 5. The old journals'
use-to-learn function retired with them, so the lunch-or-savings decision is gone; what replaces it is the
study shop's own pick-what-you-learn economy (recipe-system.md), priced so the premium list stays a goal.
How the Ledger composes with the study-shop vendor is the Maker's call — the clean reading is that Nana's
Ledger IS the cooking lane of the study shop, with the premium tier as this chain's reward.

#### After effects of "The Family Cookbook"
- The Family Cookbook unlocks top-tier cooking; Nana's Ledger reaches its premium tier.
- Every recipe page the player finds afterward reads differently. Same drops. New meaning.
- Her final dialogue state: nothing changes. She's still at the counter, still admiring physiques, still
  sharpening something. She was never broken. That was the point.