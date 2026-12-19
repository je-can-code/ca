# Townsfolk Quest TBD Ledger

> Written 2026-08-14, the day all 62 townsfolk quests were authored into `config.quest.json`
> (category `folk`, per-NPC keys). This is the list of everything those quests REFERENCE but do not
> DEFINE — every Maker's call, missing database row, and invented number. Check a chain's section
> here before building its events, so nothing surprises you mid-eventing. Delete entries as they
> get resolved; delete the file when it's empty.

## How the data was authored (context for everything below)

- Only things that exist in the database today are wired as `Fetch`/`Slay` with real ids. Everything
  else — event props, unbuilt enemies, "any cooked dish", choice-driven gathers — is
  `Indiscriminate`, completed by eventing. So a TBD below never blocks the quest DATA; it blocks the
  EVENTS.
- No folk quest uses `Quest`-type prerequisite objectives — chain gating is entirely event-side
  (switches/story state), per the docs' unlock notes. If any chain should instead be data-gated like
  the hunt waves, that's an addition to make before wiring.
- Rewards are not in quest data (the schema has no reward field) — all rewards are granted by
  events. Reward items marked "not in DB" below need database rows authored first.
- `recommendedLevel` values are ballparks derived from the story-canon leveling ladder; chapter tags
  are inferred from each doc's stated gates. Both are tunable freely — nothing references them.

## Global

- **`main-008`** has `recommendedLevel: 0` (pre-existing; every other main is filled in).
- **`hunt-013`**, the "Anomaly: TBD" placeholder whose slay id named a `=== OPEN` enemy row, was removed
  on 2026-09-28; the anomaly chain ends at `hunt-012` until a real thirteenth is designed.
- **Hunting Lord extensions** (wave 4 "Deluge Safari", guild ranks) are NOT authored — they need the
  Deluge Plains named-enemy roster to exist first.
- **CE161–163 ("Journal 1/2/3")** were residue of the retired Recipe Journals and are blanked. **CE31 "Recipes
  init" is not residue:** it was repointed at the innkeeper's five starter recipes and is called from Map28, Map1
  and Map221 (checked 2026-11-22), so it stays.

## Yelena (`yelena-001`–`004`)

**All settled in her sitting (2026-12-16 to 12-17) and built.** See
[the innkeeper](NE-raevula/innkeeper.md).
- **The counts:** 4 Stonefurs (001, one hide per gate) and 3 Grimfangs (002).
- **The design note:** canon replaced it. Bera took her mother, her gram gram and her sister.
- **003:** twenty Kanibozu in The Cove at low tide. There are no tide props, kitchen tier or Ledger.
- **004:** Bera, in her den atop the Deluge Valley.
- **005:** cut, and Nana's Ledger with it. Gram gram's recipes are 004's reward instead.

## Treis (`treis-001`–`004`)

**All settled in her sitting (2026-12-17 to 12-18) and built (2026-12-18).** See
[the scientist](NE-raevula/scientist.md).
- **The lab:** cut, with its ore and lumber choices, its construction stages and the "invent" JAFTING unlock. She
  takes the room down the hall at the Comfy Bear instead: `treis-001` "The Luxurious Embrace".
- **002:** `treis-002` "An Important Subset", three books from the Guard Station's archives in the Fallen Kingdom,
  paid back with the Obliterator.
- **003:** `treis-003` "Omniwatts", a crafted Mobius Matrix for her, and the Voltage Baton (`Items[124]`) back.
- **004:** cut. The baton comes out of 003, and its target stays Grudj's scrambler. Whether constructs take extra
  from it too, and the enemy data behind its zap, are still open in the scientist doc.

## Rich & Poor (`richpoor-001`–`003`)

**All settled in their sitting (2026-12-17 to 12-18) and built (2026-12-18).** See
[rich and poor](NE-raevula/rich-and-poor.md).
- **001 to 003:** Tribute, The Tunic and The Bill, all at the inn door, then a coda once the duo leave and come back.
- **The money-killer:** there isn't one. Vanderslop was cut off before the line starts, and he never admits it.
- **004 to 010:** cut from 1.0.0, and their open calls go with them: Peter's farm, the vanity farm, the potato plots,
  the rock-bottom venue, the fork's outcome storage and the deed. The ten-quest version stays in the quest doc for a
  grander line later.
- **Frederick 002 and Iris 002 below** still assume Vanderslop's collapse and his fork (`richpoor-007`, `-009`).

## Cerak (`cerak-001`–`003`)

- **001:** the three sigils' map placements around Raevula, and which generalist SDP each parse
  rewards.
- **002:** the Crystalline Ravine dig camp map + the "survey-marked map secrets" after-effect, and the Red
  Wand pickup in `Map449` "The Oldest Structure", between its two ever-lit torches.
- **003:** the whole Graveyard Unit build — four great gravestones, the four wordless Echo
  apparitions, the Mother-Sigil waking, and WHICH unique Panel cache it holds. Adjacency dialogue
  with Gilbert's chain if both have reached the graves (no hard gate either way).

## Gilbert (`gilbert-001`–`004`)

- **001:** the hostiles around the crates are Indiscriminate — could become a real Slay if you pick
  the mine enemy; the crate pile is an interact-prop (your ruling).
- **002:** the waystation camp map — the doc's implementation note: repurpose the ukelele-gated
  half's "dead end" tunnel into an exit (the old truncated mine half becomes the caravan route).
- **003:** the caravan graves site in the Desolate Graves; **Gilbert's one-liner at the graves is
  reserved for you to author — nobody else**; the stall memento; the "Naren Imports" premium stock
  list + best-in-game sell rates.
- **004:** the loop trail route; the "genuine Naren vacation brochure" flavor item (not in DB).

## Amy (`amy-001`–`003`)

- **001:** what counts as the firsthand proof (Stonefur hide = Yelena interlock, or basin sketch);
  which map secrets get marked (doc: a Suspicious Crack, a Durable Post spot).
- **002:** interlocks with `side-002` (the Nature-Lover already has a quest — decide whether Amy's
  ask reuses or extends it).
- **003:** the deep-entrance map marking (door only, never contents) + whisper-density escalation
  post-Nimbus.

## Silia (`silia-001`–`002`)

**All settled in her sitting (2026-12-17 to 12-18) and built (2026-12-18).** See
[the snotty little kid](NW-raevula/snotty-kid.md).
- **001:** The Fort and its supplies are cut. `silia-001` is the lantern delivery now, "Deepe Delivery".
- **002:** cut. There's no deep-shaft resolution to find, because her dad is alive, mining one Deepe rock on
  270 Degrees. Her ending state is her first line again, and the Miner's Charm is replaced by his Caidao.

## Frederick (`frederick-001`–`003`)

- **001:** Wyatt's records content — this is where evidence for the OPEN Wyatt/Lucian origins
  thread (story-canon) lands, whatever you decide it says.
- **002:** the governance outcome space (Vanderslop redeemed vs rejected, a council, Frederick
  drafted) + how the player's involvement nudges it + town-wide dialogue state updates.
- **003:** West Wing player-housing scope (rest point, storage, trophy display — "scope to taste").

## Cecil (`cecil-001`–`002`)

- **001:** the guard/parry sparring minigame; the reward choice (guard-proficiency bump vs a small
  unique guard skill).
- **002:** the night patrol route (TIME), the night-only town secrets pointed out, and the
  post-succession formal recognition beat (interlocks with Frederick's outcome).

## Viktor (`viktor-001`–`004`) — THE RACE, missable side

- **001:** WHICH three blueprints from the /24 pool he assigns.
- **003:** the relic that forces the lesson — doc floats "one of the 57 named weapons laid on his
  bench"; pick it. **This quest is what saves Viskra; the game never says so.**
- **004:** the late-zone exotics list; the ⭐⭐/⭐⭐⭐ enhancement recipes in `config.crafting.json` (the
  ONLY recipes that consume named weapons live here) and their cross-discipline material bills.
- **RACE mechanics (data is ready, events are everything):** order tracking between his chain and
  `viskra-004`, the MISSED marking of his remaining quests (their `missed` logs are already
  authored), the permanent Metal Petal closure state, and his full exit from the game.

## Viskra (`viskra-001`–`004`) — THE RACE, tragedy side

- **001/003:** her materials lists (modest mid-tier, then better/farther) and her shop line's three
  stock revisions.
- **004:** the exotics + THE STONE TABLET's location; both finale scenes are fully specced in her
  doc (tragedy: Claidheamh Soluis = `Weapons[8]`, verified real; averted: her masterwork item —
  name TBD, HER mark, not in DB).

## Satoru (`satoru-001`–`002`)

**All settled in his sitting (2026-12-17) and built (2026-12-18).** See
[the foreign gentleman](S-raevula/foreign-gentleman.md).
- **001:** the choice is cut. He says "Prove it.", and the Icebox on the Drunken Sheep's counter is the proof.
- **002:** his outcome is a memorial in Raevula, a gravestone built from ten Deepe Ore. There is no reward, and the
  heirloom is cut.
- **The expats** (the royal at the pub, the naren knight at the inn) stay as they are, and attend the onsen with him.

## Silver & Kayla (`silverkayla-001`–`003`)

- **002:** the night-grind scene (TIME) and the Jerald-almost-ruins-it beat.
- **003:** the trip's destination view (doc: "Lakeside? the cliffs?"); the **Promise Ring**
  accessory (paired-equip bonus OR party morale buff — "scope to taste") is not in DB.

## Leo (`leo-001`–`002`)

- **002 gates on Nimbus/Pride existing** (ch4 main content) — it's tagged ch4 but cannot be wired
  until the Pride fight is real. "Leo's Original" top-tier alchemy formulae line needs authoring.

## Alice (`alice-001`–`002`)

- **001:** the three reagents (cliffs / forest depths / "wherever you dare") — items or props; the
  rare-catalyst stock rotation.
- **002:** the hood's delivery is your call on DELIVERY, not truth (the truth is LOCKED: she's the
  v4 protagonist) — the authored data plays the option-(c) version (she says no; the friendship is
  the reveal; hood stays). The **Acolyte's Favor** unique catalyst is not in DB.

## Iris (`iris-001`–`003`)

- **001's after-effect is ENGINE WORK:** Monsterpedia/Omnipedia bestiary displaying drop
  percentages + SDP drop chances is a rmmz-plugins feature, not eventing. Flag for a plugin
  session.
- **002 gates on the succession thread** (Frederick 002 / Vanderslop collapse) and contains the
  one-time narrator device ("What Iris hears") — her doc marks it single-use, never to be reused.
- **003:** Gilbert's black market — the rare-accessory shop inventory and pricing (the second true
  gold sink alongside the farm deed).

## Fortuitus (`fortuitus-001`)

- The pixel-movement chase minigame (catching him IS the content).
- The five facts' actual text: escalating from "bearcats hate mint" → a real mechanic hint → a named
  anomaly location (Hunting Lord interlock) → **the quiet real one (free slot: a Nare mention, a
  Subterranean whisper, or whatever you want planted in the mouth of the one NPC nobody
  fact-checks)** → the free favorite (dumbest fact in the game, also true).
- The doc's dealer's-choice design option: ALL facts are true, including the absurd ones.
- Caught-fact logging ("somewhere reviewable" — codex/journal mechanism unpicked).
