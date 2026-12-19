## Scientist

## Location
### Day
Raevula, the Comfy Bear Inn, upstairs: in the Comfy Embrace until her first quest, then on the gilded throne in the
Luxurious Embrace, the room down the hall that she takes over.

### Night
Raevula, the Red Baron Pub, at the bar during the night.

## About
The scientist, introduced as Treis, apparently crashlanded onto this planet while on some sort of space exploration
mission. Her crew all died on landing, while somehow she survived unphased. She is a bossy sort of individual. She will
tell the player and team where to go and what to do for the first few chapters of the story, but later ends up just
accepting her fate and wanting to study the planet she crashlanded on.

In addition to being a scientist, she is also an inventor and creates tools for the player as the main story progresses
and more are needed, such as bombs.

## Quests
Three quests. He wrote and marked up every line of them in the sitting (2026-12-17 to 12-18). There's no lab: she
takes the room down the hall instead, and the Voltage Baton comes out of her third quest.

### 0) Unlock Quest: `main-007`
While Treis is not the questgiver of this quest, nor really involved in it a whole lot, she is busy hanging outside of
the kingdom while the player spelunks about the ruins and provides healing and bombs should you need respite. Her own
line opens back in the Comfy Embrace once switch 147 "after the vampire" is on.

### 1) The Luxurious Embrace: `treis-001` (lv 55, ch3)
- **The opener, in the Comfy Embrace:** "Ahh, the wandering buffoons return. Good." The room down the hall is seventy
  percent of this floor, it's empty, and she needs it. The crusty knight won't let anyone in, claims it belongs to
  someone else, and she thinks he's lying through his wobbling teeth. "Now go." Jerald goes quiet (a "...") and sighs,
  and a fade takes them downstairs.
- **At Yelena's counter, on the Entrance:** Jerald tells her some old hodger says he owns their finest LUXURY room, and
  Rupert goes up to get him. Rupert walks up the stairs and out of sight, and comes back with the knight behind him
  ("there was a busty bosomed lady calling for me?"). The knight says he's been in the Luxury Embrace for eons and gets
  as far as "Why don't you come up and-" before Yelena hops the counter, a slash plays on him, and he's gone. She hops
  back: "There is literally NOTHING I hate more than SQUATTERS ON MY PROPERTY 👿💢🔪🩸". Jerald sweats and gulps,
  Rupert says thanks. The duo are stand-ins at the counter, since J-ABS holds the follower still while an event runs.
- **The close, in the Luxurious Embrace:** a fade brings them in, and she's already on the gilded throne. "Good work."
  "This room will suffice for my research." Rupert: "Oh uhh, good to hear!"

#### After effects of "The Luxurious Embrace"
- **The knight's post is empty for good,** so the hall leads to the Luxurious Embrace. Treis is gone from the Comfy
  Embrace and lives on the throne.

### 2) An Important Subset: `treis-002` (lv 55, ch3)
- **The ask, on the throne:** her research needs material. The Fallen Kingdom kept a secret archive, with everything
  this planet knows about itself in it, and she wants every book. Jerald: "That's a fuckton of books." She says "Yes.
  Now go." Rupert promises "an important subset".
- **While they hunt:** "Now go."
- **The archive (the Guard Station's archives, in the Fallen Kingdom):** three bookshelves, one book each, counted in
  the quest log from 0 / 3 to 3 / 3 on a variable, since no item gets made for five minutes of play. Rupert picks
  the dustiest, then another dusty one ("They're ALL dusty."), then a cookbook ("...It's important to US."). The
  lines follow the pickup count, so they run in that order whichever shelf comes first, and a shelf gives up its book
  once.
- **The return:** "Three." "One of them is a cookbook." She reads over a fade, then says their cookbook mashes
  everything by hand, like animals, so she fixed that: the Obliterator ("Pocketed the Obliterator."), "Proof of my
  genius. Keep your fingers out of it." Jerald: "...Did she just invent a blender?" Rupert: "Hey, it's a new cooking
  tool- I'll take it!"

### 3) Omniwatts: `treis-003` (lv 95, ch4)
- **The ask:** those books raised more questions than one mind can answer, even hers. She needs a new compute source, a
  Mobius Matrix (`Items[80]`), which exists in several places at once, so they'll have to make one. Rupert: "This
  sounds like a multi-dimensional microchip or something." "Good luck."
- **While they make it:** "Good luck." The Matrix is crafted (recipe `circuit-06`), and the step is a Fetch: a Matrix
  already in the bag finishes it the moment the quest opens.
- **The return:** "You're finally done." "...Impressive." Jerald: "Wait, did she just compliment-" "No." The Matrix
  goes, she works over a fade, and the Voltage Baton comes back ("Pocketed the Voltage Baton."), something she made
  while working on her business: "It surges about 74 omniwatts of electrical energy through any mechanical object."
  Jerald's sure she made up that word, Rupert says it sounds cool, and she throws the buffoons out: "I have more
  research to do."

#### After effects of "Omniwatts"
- **She stays on her throne:** "I have more research to do."
- **The Voltage Baton** (`Items[124]`) `LOCKED (Jeremy, 2026-10-25)` is the tool that "delivers a sudden but
  short-lived massive burst of electricity. Can overload nearby electronic devices and systems." Tech and new, from the
  inventor, the way the Red Wand is magic and old, from Cerak's dig.

**What it is for** `LOCKED (Jeremy, 2026-10-25)`: it is how her Node Junction research pays off in the final fight
(the Treis gate in [`story-canon.md`](../../story-canon.md)). Grudj's scrambler machine in the Frozen Fortress
courtyard is otherwise preposterous to defeat; one zap of the baton deals it ridiculous damage, the way the ukelele
treats spires and ore, and the baton does little to anyone or anything else. The only tech in the world is what
Grudj brought with him, so the one tool that speaks his language is built by the other stranded spacefarer.

Still open: whether constructs take extra from it too (Jeremy: "maybe constructs, too?"), and the data, since no enemy
answers to `tool-overload` yet (the scrambler wants one of the six `=== TBD Tool Target` slots, enemies 35-40, with
`<strictElements:[28]>` and element 28 at 1000%, the way `@Torch` answers to the wand). The baton's skill (254) also
carries a 33% chance each to inflict Paralyzed and Stunned on everything it hits, which "does little else" would trim.

### Cut in the sitting (2026-12-17 and 12-18)
- **The lab trilogy:** the foundation, the lumber and the toolset, their ore and lumber choices, the lab going up on
  the vacant lot, and the "invent" JAFTING unlock.
- **`treis-004`** as a quest of its own. The baton comes out of `treis-003`.

## Where it lives
| Beat | Map | Events |
|---|---|---|
| The opener | `Map029` "Comfy Embrace" | ev1 "treis" (20,5), page 4, from switch 147; pages 5 and 6 empty once it's played |
| The hall, open | `Map029` | ev3 "older gentleman knight" (4,10), an empty page 2 once Yelena has dealt with him |
| Yelena's scene | `Map028` "Entrance" | ev29 "treis: the squatter" (31,7), an autorun while `ask-the-innkeeper` is the step in progress; ev30 "treis: jerald" and ev31 "treis: rupert", the duo's stand-ins; ev32 "treis: the knight", his body |
| The close and every beat after | `Map384` "Luxurious Embrace" | ev1 "treis" (3,20), on the gilded throne's seat, nine pages; the close is an autorun while `tell-treis` is the step in progress |
| The shelves | `Map271` "Storage Archives" | ev20 to ev22 "treis: bookshelf 1" to "3", at (8,32), (31,23) and (12,5) |
| The book count | | variable 50 "treis: archive books" |