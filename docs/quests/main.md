# Quest Tracks

> NOTE: This is WIP; I am writing it for myself at this time so I can return back to this more seamlessly later.
>   This will likely be enhanced as a full guide as time goes on. If you found this without me personally directing
>   you to it, read at your own discretion!

> ALL 62 townsfolk quests below are authored into `config.quest.json` (2026-08-14) as category `folk`
> with per-NPC keys. Before building any chain's EVENTS, check [the TBD ledger](./tbd-ledger.md) —
> it lists every undefined detail per chain (missing DB rows, Maker's calls, invented numbers) so
> nothing surprises you mid-eventing.

> Every quest heading in the docs below now carries its real key (2026-09-04); the `???` placeholders
> are gone. Names line up 1:1 with `config.quest.json` — 62 quests, 62 headings, nothing orphaned in
> either direction. **What remains for the whole `folk` category is events**: no map event anywhere
> issues `progress-quest` for any folk key yet, so the chains exist on paper and in the questopedia
> but nothing in the world advances them.



## NE Raevula

### [The Innkeeper](./NE-raevula/innkeeper.md)

The innkeeper's name is Yelena. She stands behind the counter of the inn and offers inn services, teaches the player
how to do cooking JAFTING, allows usage of her kitchen, and sells cooking-related goods.

### [The Offlander Scientist](./NE-raevula/scientist.md)

The scientist's name is Treis. She becomes a part of the main story for chapters 2 and 3. Afterwards, she settles into
a room in the upstairs of the inn.

### [The Rich Ass Man and the Average Man](./NE-raevula/rich-and-poor.md)

The rich man is named Vanderslop and the average man is named Peter. They stand together outside of the inn.

### [The Curious Man](./NE-raevula/archaeologist.md)

This guy's name is Cerak. He stands outside of the Save Shrine.

### [The Temporal Merchant](./NE-raevula/temporal-merchant.md)

This guy's name is Gilbert. He is the sketchy merchant.



## N Raevula (middle-north)

### [The Rumor-loving Lady](./N-raevula/rumor-loving-lady.md)

The rumor-loving lady's name is Amy. She stands outside of the vacant plot where supposedly the nature-loving lady
once lived.



## NW Reavula

### [The Snotty little kid](./NW-raevula/snotty-kid.md)

The snotty little kid's name is Silia. She stands outside of her own house, preventing entry in the first four
chapters of the game.

### [The Cat-woman hybrid](./NW-raevula/cat-woman.md)

The Cat Lady's name is Nyancy. She paces outside the hideout in the NW quadrant of Raevula, until her final audition
sends her across town to train.

### [The Huntling Lord](./NW-raevula/hunting-lord.md)

The Hunting Lord does not reveal their name. They stand behind the counter in the Hivemind Guild.

### [The Page](./NW-raevula/page.md)

The Page's name is Frederick. He is a part of the main story in the first chapter of the game, and the mansion becomes
closed off until chapter 4.



## SE Raevula

### [The Drunken Smith](./SE-raevula/drunken-smith.md)

The smith's name is Viktor. He is found in the bar initially, but the player brings him back to the forge and he
teaches the player about smithing JAFTING.

### [The Smith's Apprentice](./SE-raevula/smiths-apprentice.md)

The apprentice's name is Viskra. She stands behind the counter of the Metal Petal, and her first quest is to bring
back the drunken Viktor.

### [The City Guard](./SE-raevula/city-guard.md)

The city guard's name is Cecil. He idles about in the Metal Petal.

### [The Hungry Kitty](./SE-raevula/hungry-kitty.md)

The hungry kitty's name is Mittens. The cat wanders aimlessly around the SE quadrant of Raevula.



## S Raevula (middle-south)

### [The Foreign Gentleman](./S-raevula/foreign-gentleman.md)

The foreign gentleman's name is Satoru. He stands around outside a house in the middle-south section of Raevula,
having traveled from Nare by way of Erocia Kingdom.



## SW Raevula

### [The Adventurous Guy and Wooed Gal](./SW-raevula/adventurous-duo.md)

The guy and gal are named Silver and Kayla. They hang out together in the SW quadrant outside of their house.

### [Random Facts Kid](./SW-raevula/random-facts-kid.md)

This kid's name is Fortuitus. He wanders swiftly and randomly around the SW quadrant.

### [The Alchemy Acolyte](./SW-raevula/alchemy-acolyte.md)

The hooded alchemy acolyte's name is Alice. She stands behind the counter of the Withered Thorn, and is a merchant for
alchemy-related goods.

### [The Alchemist Bard](./SW-raevula/alchemist-bard.md)

The alchemist slash bard's name is Leo. He is initially found in the Forlorn Basin as a part of the main story, but he
returns to the Withered Thorn and hangs out in the backroom after being rescued.

### [The Calculating Heroine](./SW-raevula/calculating-heroine.md)

The calculating heroine's name is Iris. She is perusing the alchemy goods in the Withered Thorn.



## Fork Quests

### [Fork Quests](./fork-quests.md)

Post-1.0.0. In 1.0.0 each fork unlocks on its own the moment its trunk is mastered, through `<needsClasses>`. These
quests are the design for afterwards: Amy points Jerald at one townsperson per trunk (Cecil, Peter, and Silver and
Kayla), and Rupert names himself somewhere fitting. Still being designed, and not in `config.quest.json` yet.
