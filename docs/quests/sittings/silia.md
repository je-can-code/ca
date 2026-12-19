# Sitting one-pager: Silia (`silia-001` to `silia-002`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [snotty-kid.md](../NW-raevula/snotty-kid.md).
Scaffold: Map022 "Northwest Section" ev28 `quests: silia`. Prepared 2026-12-11.

**The sitting ran 2026-12-17 to 12-18, and every open call below is answered.** The line was built from his scenes,
played through in a hidden copy of the game, and written on 2026-12-18, into the home he built for her that morning.
The questline as built, including his answers, lives in [snotty-kid.md](../NW-raevula/snotty-kid.md). In short:
- One quest now, `silia-001` "Deepe Delivery" (lv 45, ch3). The Fort, its supplies and `silia-002` are cut.
- Her dad is alive: the lantern goes to him at the lone Deepe cluster on 270 Degrees, and he trades the duo his
  favorite knife, the Caidao, and sends home a promise of mac and cheese.
- The return lets the duo into her home for the first and only time: she cooks them Spekkled Mac and Cheese and
  shoves them back out. There's no softening after.
- The Miner's Charm never got a row. The scaffold is gone, and its Caidao with it, so dad is the knife's one source.

## 1. The giver

- **Silia, the snotty little kid.** Real event: Map022 "Northwest Section" ev26 "Silia", planted at (13,28) in front
  of her own door, sprite `$People2-2`, face `People2` 2, one page with no conditions. Her name box reads
  "Well-groomed Girl"; "Silia" is the event's name and is in no shipped line. The door behind her (ev17 "NPC door" at
  (13,27)) is a generic house door that runs CE1 "NPC Home Dialogue".
- **Who she is, per the doc (drafted in planning, so unconfirmed until he says):** "maximum snot, zero fear, guards
  her door against two visible demigods without blinking." **Buried truth (pitch):** "her father is a miner — one of
  the ones the deep shaft didn't give back. She holds the house because someone has to keep it exactly right "for when
  dad's back." The snot is armor." She is "the PERSONAL channel of the Subterranean whisper doctrine (Amy is the gossip
  channel) — and the game's Nanako: a kid processing a loss she doesn't have words for." Reward family:
  **keepsakes**, "small, sentimental, mechanically light."
- **Her line feeds two others:** `silia-002`'s Caidao is the knife Lord Mittens' third tribute needs (The Bare
  Blade), and its deep entrance is the door Amy's `amy-003` marks.
- **When her quests open:** scaffold p2 says `GATE: none. She guards her door from the start, and the quest is there
  from the start; the snake rope walls gate the deep part of silia-002 by themselves.` That's his rule (2026-12-04),
  in his words about her old gate: "just being a bitch lmao". `silia-002` is offered as soon as `silia-001` is done;
  the Snake Rope comes from Treis in The Bellows (chapter 3), so its delivery lands in chapter 3 at the earliest.

## 2. Her shipped lines (the voice sample)

One line, and the duo's answer. `\N[1]` is Jerald and `\N[2]` is Rupert.

```
--- Map022 "Northwest Section" ev26 "Silia" p1
Well-groomed Girl:
    \pop[self]You may not enter my abode.
\N[1]:
    \pop[a1]I didn't want to enter your trashy little "abode" anyway, kid!
\N[2]:
    \pop[a2]Jeez \N[1], show the kid a bit of mercy.
```

What others say about her, from another line's scaffold (TODO notes, not shipped lines):

```
--- Map032 "Main Area" ev16 "quests: cecil" p6 (Cecil's night circuit, TODO only; parked on Map563 as ev3 since 2026-12-18)
// TODO dialogue: Treis at the pub. The piano man playing to nobody. Lights in Silia's window.
```

Searched every map, common event and troop for: any event wearing her sprite (`$People2-2`), her face (`People2`
2), the name box "Well-groomed Girl", and the words "Silia", "abode", "snotty", "Miner's Charm" and "when dad". The
other "abode" lines are Millie's and Leo's. Her clone (ev28) holds no lines yet.

Her voice, for the sitting: one formal, stiff sentence ("You may not enter my abode."), a kid playing at being a
gatekeeper. Jerald snipes back like she's his size; Rupert asks for mercy.

## 3. The quests

Icon 212 (a miner's lantern) on both. Every objective is talk-only (`Indiscriminate`) and hidden by default.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing by config. The
  supplies are "event props by design, not items", the deep entrance is OFF-SITE, and the Miner's Charm is not in
  the database.
- **Built in the clone so far:** the quest plumbing, and the Caidao (item 109) granted on `silia-002`'s last beat.

### `silia-001` "The Fort" (lv 10, tag ch1)

- Hint before it opens: "The snotty kid finally let someone through her front door."
- Overview: "Four chapters of holding the door, and Silia finally lets you in- not because she trusts you, but
  because you're the only people in town who go where she can't. Inside, the house is... kept. Tidy. A place at the
  table, set. She wants help gathering supplies dad likes."
- Objective 0, "Four chapters of 'you may not enter my abode', and now: entry." Hint: "Enter Silia's house, at long
  last." Done log: "The house is kept. Tidy. A place at the table, set."
- Objective 1, "The list is precise. The list is practiced." Hint: "Gather the supplies dad likes- miner's rations,
  lamp oil, pearl salt." Active log: "Miner's rations, lamp oil, pearl salt. The list is precise. The list is
  practiced." Done log: "Everything on the list, exactly as specified."
- Objective 2, "Everything has a place, and every place is 'for when dad's back'." Hint: "Help Silia put the supplies
  away, exactly right." Done log: "The duo thinks it's a game. It isn't a game."
- Scaffold p1 (the clone's idle page): **CONTENT NEEDED:** "her house interior. The door behind her (ev17 at 13,27) is
  a generic NPC door today."
- Scaffold p2 (unlock; objective 0 completes on this talk). TODO dialogue: "She has held her door against everyone,
  and she finally lets you in- not because she trusts you, but because you're the only people in town who go where she
  can't. Inside, the house is... kept. Tidy. A place at the table, set. She wants help gathering supplies dad likes."
- Scaffold p3 (objective 1). TODO dialogue: "The list is precise. The list is practiced." **CONTENT NEEDED:** "miner's
  rations, lamp oil and pearl salt are event props by design, not items. Author items instead if you prefer a real
  Fetch."
- Scaffold p4 (objective 2). TODO dialogue: "Everything has a place, and every place is 'for when dad's back'." Note:
  "The duo assumes it is a game. The player slowly realizes it is not." After-effect: "her exterior dialogue softens
  by one single degree. One."

### `silia-002` "Deep Delivery" (lv 45, tag ch3)

- Hint before it opens: blank.
- Overview: "Silia asks you to deliver her father's lamp to 'where he's working- the deep part'. Adventurers can go
  where kids can't."
- Objective 0, "The lamp is small, well-kept, and heavier than it should be." Hint: "Accept the lamp from Silia."
  Active log: "'Deliver it to where he's working. The deep part.' Adventurers can go where kids can't." Done log: "The
  lamp is small, well-kept, and heavier than it should be."
- Objective 1, "The deep entrance waits, and the lamp must reach it." Hint: "Carry the lamp to the deep entrance."
  Done log: "The lamp is where he'd find it."
- Objective 2, "What do you even say on the way back?" Hint: "Return to Silia." Done log: "His lamp, shared: the
  Miner's Charm. Her exterior softens by one degree. One."
- Scaffold p5 (unlock, opens once `silia-001` is complete). Its note: "GATE: none... The snake rope walls keep the deep
  entrances out of reach until then. Subterranean breadcrumb: door, never contents." TODO dialogue: the overview.
- Scaffold p6 (objective 1). TODO dialogue: "The deep entrance waits, and the lamp must reach it." **OFF-SITE / MAKER'S
  CALL:** "what is found at or below the deep entrance is Jeremy's alone. Do not resolve cheaply."
- Scaffold p7 (objective 2). TODO dialogue: "What do you even say on the way back?" **REWARD NEEDED:** "the Miner's
  Charm accessory (modest light-radius or darkness utility; his lamp, shared). Not in the DB. Her ending dialogue state
  lands with whatever truth is chosen." Built: "REWARD: his favorite knife, the caidao. a cooking tool nothing else in
  the game hands out." (item 109 Caidao +1).
- Scaffold p8 (chain complete): "Whatever truth was chosen at the deep entrance lives in her ending dialogue."
- **Reality check:** the deep shaft is the Subterranean Depths. Per `docs/maps/subterranean.md`, its two entrances
  lead to the same path: `Map331` "Subterranean Entrance", built and reached from the mines, and the Basin entrance,
  which has no map yet. The Snake Rope (item 126) comes from Treis in The Bellows' back room (Volcanis Grotto, chapter
  3, band 39-43), matching lv 45.

**Markers on this line:** CONTENT NEEDED x2 (p1, p3), OFF-SITE / MAKER'S CALL x1 (p6), REWARD NEEDED x1 (p7). The
TBD ledger lists the same three: the props, "the deep-shaft resolution is yours alone", and the Miner's Charm not
being in the DB. `content-complete.md` carries one open box: "`silia-002`: the deep-shaft resolution, and the Miner's
Charm".

## 4. Settled

- **2026-08-14:** both quests authored into `config.quest.json` (keys, titles, objectives, log lines). Quest data has
  no reward field, so rewards are granted by events.
- **2026-09-28, the cooking tools:** most become questline rewards, his own example being "Silia's dead miner
  father's "favorite knife"", the Caidao (item 109), which now sits on `silia-002`'s last beat.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" The same evening, at "Yes loosen them both" (20:26), `silia-002`'s offer lost its sw97 snake-rope gate;
  the walls in the world do that gating.
- **2026-11-22 and 11-24:** the folk reward items, the Miner's Charm among them, get no database row until talked
  through, and that talk waits on each line's story. This sitting is it for the Charm.
- **2026-11-23:** his bubble rule for every line: "almost no chat dialogue should be bubble-free (if there is a person
  contextually saying the text, it should bubble)".
- **2026-12-04, 11:45 and 11:56:** her "closed until chapter 4" gate was arbitrary ("just being a bitch lmao"), so p2
  lost its switch and her chain opens from the start; the doc's unlock section and p2's sketch no longer count "four
  chapters". About 12:30 the same day, the levels were retuned to 10 and 45 (chapters 1 and 3), so the Caidao, and
  with it Mittens' third tribute, waits only on the Snake Rope.

## 5. Open calls (each with a default he can veto)

1. **The stale "four chapters".** `silia-001`'s overview ("Four chapters of holding the door") and objective 0 ("Four
   chapters of 'you may not enter my abode', and now: entry.") still count the gate that 12-04 removed. Default:
   reword both to her holding the door against everyone, until the duo.
2. **Her house (CONTENT NEEDED, p1).** Her door is a generic NPC door. Default: a small one-room interior, kept and
   tidy, with the place at the table set, the one map the line needs.
3. **The supplies (CONTENT NEEDED, p3).** Miner's rations, lamp oil and pearl salt: props or items. Default: props,
   three pickups around Raevula (the scaffold's design), so nothing new enters the database.
4. **The deep-shaft resolution (OFF-SITE / MAKER'S CALL, p6).** "Jeremy's alone. Do not resolve cheaply." The doc's
   range runs from a marker at the shaft mouth to something found during the Sloth dungeon itself, and his own
   2026-09-28 words call him "dead". Default: none offered, his call. Where the lamp goes is smaller: default
   `Map331`'s door, since the Basin mouth is unpicked, the same door Amy marks.
5. **The Miner's Charm (REWARD NEEDED, p7).** "Modest light-radius or darkness utility; his lamp, shared." The
   Subterranean's pitch-black maps are where it would matter. Default: an accessory that widens the light in dark maps,
   numbers his, as Mittens' were.
6. **Her ending state and the one degree.** "Her exterior dialogue softens by one single degree. One," after each
   quest. Default: one new line on ev26 after each quest, and nothing warmer than that.
7. **Where the pages live.** The clone (ev28) stands at (14,27), beside her at (13,28). Default: as with Mittens, keep
   the clone while writing and fold the pages into ev26 afterward.

## 6. Questions to open the sitting

- **Personality:** one stiff line, "You may not enter my abode." Is she prim and formal, a little tyrant, or a kid
  copying how a grown-up guards a door? How much snot survives once she lets them in?
- **Type:** the doc makes hers the game's Nanako, a quiet grief line paid in keepsakes. Is that the type, and how
  much of the truth about her father does the player get?
- **The duo:** Jerald called her house a "trashy little abode", and Rupert asked for mercy. The design has them
  thinking it's a game while the player realizes it isn't. Does either of them catch on, and when?
- **The lamp:** what does the player see when it reaches the deep entrance, and what does Silia hear about it after?
