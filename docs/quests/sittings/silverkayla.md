# Sitting one-pager: Silver & Kayla (`silverkayla-001` to `silverkayla-003`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [adventurous-duo.md](../SW-raevula/adventurous-duo.md).
Scaffold: Map023 "Southwest Section" ev26 `quests: silverkayla`. Prepared 2026-12-11.

**Built by Jeremy.** All three quests are live: the montage, Kayla's training spot for every day of the week,
the Sunday reveal on Tons of Grass, the trail ambushes, and the cliff on Western Way, whose finale hands over the
Promised Ring (armor 146). Everything below is the prep from before the build, so where it calls something
missing, the data has it now.

## 1. The givers

- **Silver, the adventurous guy, and Kayla, the wooed gal**, standing together outside their house in the Southwest
  Section: Map023 ev22 "adventurous guy" at (11,24), sprite `$People1-2`, face `People1` 2, name box "Adventurous
  Guy"; and ev23 "wooed gal" at (12,24), sprite `$People1-3`, face `People1` 3, name box "Wooed Gal". Neither moves.
  One clone (ev26, in Silver's sprite) carries both of their quest pages.
- **Who they are, per the doc (drafted in planning, so unconfirmed until he says):** "being in love at maximum
  volume". Tier FLAVOR-plus, comedy-sweet: "the game's one uncomplicated love story — the couple that simply makes
  it". Reward family "small and sentimental". The doc's buried truth, which it calls a "pitch, and it's a good one":
  **Kayla is already past level 44.** She grinds at night while he sleeps and sandbags in public, "because the dream
  is HIS, and she'd rather wait at his pace than arrive without him." She is "the strongest civilian in Raevula and
  nobody knows."
- **When their quests open:** scaffold p2 says `GATE: none per the doc`. They stand there from arrival, so that
  matches his rule (2026-12-04), and each next quest opens the moment the last one ends (2026-11-20).

## 2. Their shipped lines (the voice sample)

Both scenes, in full:

```
--- Map023 "Southwest Section" ev22 "adventurous guy" p1
Adventurous Guy:
    \pop[self]Baby,\. when I hit level 44,\. I'm gonna take you on an adventure
    to the \C[24]land of Nare\C[0]!
Wooed Gal:
    \pop[e23]Wow!\. That'd be so amazing!\.
    But you're only level 8 right now\..\..\..
Adventurous Guy:
    \pop[self]It's okay,\. baby!\.
    I'll grind those \C[3]kappas\C[0] until I make it!\.
    I'll be there in no time!
Wooed Gal:
    \pop[e23]I can't wait 😍

--- Map023 "Southwest Section" ev23 "wooed gal" p1
Wooed Gal:
    \pop[self]I can't wait until you reach level 44!
Adventurous Guy:
    \pop[e22]Oh yeah,\. baby?
Wooed Gal:
    \pop[self]Yeah!\.
    I want to travel across the world with you!
Adventurous Guy:
    \pop[e22]The \C[24]land of Nare\C[0] is calling our name,\. baby!\.
    Just a few more \C[3]kappas\C[0]\..\..\..
```

**Approved but not shipped:** the Medick fork quest they give Jerald, approved as a draft set on 2026-11-06, word
for word from `fork-quests.md`:

```text
Orbiter (Silver's training day at Bearcat Congregation; Jerald punts every Stonefur before Silver lands a hit)
Silver: Whoa, he isn't letting anyone get close. What is HIS problem?
Rupert: The things going around him are the orbiters.
Jerald: I'M THE ORBITER.

Malpractician (a Plague Rat bites Silver and he turns purple; Jerald kills the rats and feeds him one; it works)
Kayla:  That is the worst malpractice I have ever seen.
Silver: Wow, you're a malpractician?!
Rupert: That isn't a word.
```

No other scene has the duo talking with them or about them. Searched every map, common event and troop for: any
event wearing either sprite, either face, the name boxes "Adventurous Guy" and "Wooed Gal", bubbles popped from
either event, and the words "Kayla", "adventurous guy", "wooed gal" and "Silver and Kayla". Their clone holds no lines
yet.

## 3. The quests

Icon 84 (heart) on all three. Every objective is talk-only (`Indiscriminate`) and hidden by default.

- **Built in the clone so far:** the quest plumbing, plus a two-way choice on p7 ("Keep her secret." / "Jerald opens
  his mouth."), each branch holding only a TODO.
- **Markers on this line (counted by script):** CONTENT NEEDED x3 (p3, p5, p7), OFF-SITE x1 (p9), MAKER'S CALL x1
  (p9), REWARD NEEDED x1 (p10).

### `silverkayla-001` "Training Montage" (lv 8, tag ch1)

- Hint: "The adventurous guy wants coaching from real adventurers."
- Overview: "Silver asks the two visibly godlike strangers for coaching. It goes catastrophically. He improves from
  level 4 to level 6 and celebrates like it's a world title. Kayla watches from the porch with the specific smile of
  someone holding a beautiful secret."
- Objective 0, "The dream is level 44. The reality is level 4. The spirit is unbreakable." Hint: "Accept Silver's
  coaching request." Done log: "Coaching accepted. Expectations: managed. Poorly."
- Objective 1, "It is going catastrophically. He is having the time of his life." Hint: "Run the training montage."
  Done log: "Level 4 to level 6. He celebrates like it's a world title."
- Objective 2, "Kayla watches from the porch with a very specific smile." Hint: "Debrief with the happy couple." Done
  log: "The dream is forty levels away- wait, no. Thirty-eight. THIRTY-EIGHT!"
- Scaffold p2 (unlock): "Silver is ev22, Kayla is ev23; one clone carries both." p3 (objective 1): **CONTENT
  NEEDED:** "the training montage. It goes catastrophically; Silver improves from level 4 to level 6 and celebrates
  like a world title." p4 (objective 2): Kayla on the porch with her smile.
- **Reality check:** talk-only. For reference, the kappas Silver grinds live in the Raevula fields (lv 3-9) and the
  Forest of Dreams (lv 8).

### `silverkayla-002` "The Night Shift" (lv 25, tag ch2)

- Hint: "Someone is out slaying bearcats in the dead of night."
- Overview: "Out at night, you catch Kayla mid-grind: soloing bearcats with terrifying efficiency. She doesn't
  apologize. She explains- and asks you to keep it."
- Objective 0, "Someone is out here soloing bearcats with terrifying efficiency." Hint: "Investigate the nighttime
  bearcat slaughter." Done log: "It's KAYLA?!"
- Objective 1, "She grinds at night and sandbags in public- because the dream is HIS." Hint: "Hear her out." Done
  log: "She'd rather wait at his pace than arrive without him."
- Objective 2, "Jerald is dangerously close to ruining this." Hint: "Keep her secret. (Stop Jerald.)" Done log: "The
  secret keeps. The strongest civilian in Raevula returns to the porch."
- Scaffold p5 (unlock): **CONTENT NEEDED:** "night content (TIME). The player, out at night, catches Kayla mid-grind,
  soloing bearcats with terrifying efficiency. Gate this page on night and move it outside." p6 (objective 1): "She
  does not apologize; she explains, and asks the duo to keep it." p7 (objective 2): **CONTENT NEEDED:** "the
  Jerald-almost-ruins-it beat. Choice: keep her secret (the only correct answer, but the game lets Jerald almost blow
  it first)." Its second branch: "Jerald almost ruins it; Rupert stops him. Lands in the same place."
- **Reality check:** talk-only. The bearcats she'd be soloing are the T1 Bearcats of the Raevula fields (lv 3-8).

### `silverkayla-003` "Level 44" (lv 80, tag ch4)

- Overview: "Silver hit it. The adventure is ON: a trip to a view he's always wanted to show her. Your final job:
  shadow the trip unseen, and quietly make sure nothing interrupts it. Two demigods spend an afternoon secretly
  bodyguarding a picnic."
- Objective 0, "LEVEL 44. The dream has a date now." Hint: "Hear the big news from Silver." Done log: "The adventure
  is ON."
- Objective 1, "Two demigods, one picnic, zero visibility." Hint: "Shadow the trip unseen and keep it safe." Done
  log: "Nothing went wrong. That's the point."
- Objective 2, "He's showing her the view. She's not looking at the view." Hint: "Watch the moment land from a
  respectful distance." Done log: "The Promise Ring finds its way to you. Next up: level 60. Kayla can't wait."
- Scaffold p8 (unlock): "GATE: none. Offered as soon as silverkayla-002 is done. Silver hits 44." p9 (objective 1):
  **OFF-SITE / MAKER'S CALL:** "the trip's destination view (Lakeside? the cliffs?). Two demigods spend an afternoon
  secretly bodyguarding a picnic. Nothing goes wrong." p10 (objective 2): **REWARD NEEDED:** "the Promise Ring
  accessory (paired-equip bonus, or a small party morale buff; scope to taste). Not in the DB." After-effect: "their
  idle dialogue advances to planning the next adventure. Level 60 this time."
- **Reality check:** talk-only; the trip goes wherever the destination call lands.

**Elsewhere:** settled 2026-12-18. `content-complete.md` has `silverkayla-003` ticked, and the ledger's Silver & Kayla
section is gone, since the night scene, the Jerald beat, the destination and the ring are all built.

## 4. Settled

- **2026-08-14:** all three quests authored into `config.quest.json`; rewards come from events.
- **2026-11-06:** they give Jerald's Medick fork quest (Orbiter, Malpractician), an approved draft set; they were
  picked "because they can't vanish mid-game the way Viktor or Vanderslop can". Not in `config.quest.json` yet.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" `silverkayla-003`'s old chapter-4 note became `GATE: none` in that night's sweep, so Silver can hit 44
  the moment The Night Shift ends.
- **2026-11-22 and 11-24:** the Promise Ring gets no database row until it is talked through, and that talk waits on
  the line's story. This sitting is it.
- **2026-11-23:** quest icon 84 (heart); his bubble rule, "almost no chat dialogue should be bubble-free".
- **2026-12-04:** `GATE: none` stands; theirs was one of the seven lines already open from arrival.

## 5. Open calls (each with a default he can veto)

1. **Silver's level, doc against data.** The doc and the quest text say he's level 4 and the montage takes him to 6
   ("Thirty-eight. THIRTY-EIGHT!"), but Kayla's shipped line says "you're only level 8 right now". Default: keep the
   shipped 8, so the montage takes him to 10 and the countdown in the log becomes thirty-four.
2. **Where the dream goes.** His shipped line names "the land of Nare" (Satoru's homeland, reached by way of
   Erocia), while `silverkayla-003` asks for "a view he's always wanted to show her (Lakeside? the cliffs?)", flagged
   MAKER'S CALL. Default: a view the game can reach, as the first stop on the road to Nare, which stays the dream for
   "level 60 this time".
3. **Training Montage against Orbiter.** The approved Orbiter scene has the same premise (Silver's training day,
   Jerald punting every bearcat first), and `fork-quests.md` asks "One scene or two?" Default: one scene, the montage
   at Bearcat Congregation (Map018) with Orbiter as its punchline. It explains why Silver gains only two levels.
4. **The night grind (CONTENT NEEDED).** Default: a `<timeOfDayPage:night>` page on a Raevula fields map where
   bearcats live, Kayla mowing through bearcat events at range, so the player sees her before she sees them.
5. **Jerald almost ruins it.** The clone already holds the two-way choice, both branches landing in the same place.
   Default: keep that shape.
6. **The Promise Ring (REWARD NEEDED).** The doc offers a paired-equip bonus or a small party morale buff, "scope to
   taste". Default: one accessory with a modest bonus, in the "small and sentimental" family; the numbers are his.
7. **The v3 whisper.** `story-canon.md` proposes them as the outlived duo of the third erased timeline (`PROPOSED`):
   "a man who dreams of 'hitting level 44' as if he remembers being there; a woman inexplicably strong, as if her body
   remembers". Default: leave it a whisper, at most one beat where Silver can't say why 44 is the number.
8. **The after-effects.** Default: post-chain pages on both events, planning the next adventure at level 60.

## 6. Questions to open the sitting

- **Personality:** Silver ends every other line on "baby" and is grinding kappas toward 44; Kayla is all support and
  a 😍. Is her secret played for laughs, for heart, or both?
- **Type:** the doc makes theirs "the game's one uncomplicated love story — the couple that simply makes it". Is that
  the type, the one line in town with no catch?
- **The duo:** Silver sees "two visibly godlike strangers". In the fork scenes Jerald orbits and feeds him a rat while
  Rupert corrects the vocabulary. Is Jerald Silver's hero and Rupert Kayla's confidant?
- **The picnic:** two demigods hiding in bushes as slapstick, or a quiet watch that lets the moment land?
