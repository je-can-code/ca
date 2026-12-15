# Sitting one-pager: Nyancy (`nyancy-001` to `nyancy-003`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [cat-woman.md](../NW-raevula/cat-woman.md).
Scaffold: Map022 "Northwest Section" ev29 `quests: nyancy`. Prepared 2026-12-11.

**Sat 2026-12-15, and wired the same day.** Sections 1 to 6 are the prep as it stood going in; the scaffold, quest
keys and log lines they quote have since been replaced. [cat-woman.md](../NW-raevula/cat-woman.md) is the current
truth, and [section 7](#7-how-the-sitting-settled-it-2026-12-15) records how each open call landed.

## 1. The giver

- **Nyancy, the cat-woman.** Real event: Map022 "Northwest Section" ev27 "Cat Woman", sprite `$Nature-4`, one page
  with no conditions, wandering on a custom move route from (29,26). Her name box reads "Cat Girl".
- **Who she is, per the doc (drafted in planning, so unconfirmed until he says):** fourth-wall aware "in the most
  self-serving way possible", convinced she is party-member material. "Nobody has the heart to tell her (Jerald
  absolutely has the heart to tell her; Rupert keeps stopping him)." Filed as **Tier: FLAVOR, pure comedy, tiny
  chain**, reward family "cat nonsense", and the only being in Raevula who can translate Mittens.
- **Buried truth, `LOCKED` 2026-07-24 (The Erasures, `story-canon.md`):** she is the v1 protagonist, the punch-ring
  cat girl of the first erased timeline (~2008), so "shouldn't I be in your party?" is a memory, not a gag.
- **When her quests open:** scaffold p2 says `GATE: none`, so `nyancy-001` opens the moment she exists, which is from
  arrival in Raevula. That is his rule (2026-12-04): "ALL quests are available basically as soon as the character
  exists to give a quest." After that, each audition is gated only by the previous one's completion
  (`pageQuestCondition`), so all three can run back to back in chapter 1, whatever their chapter tags say.

## 2. Her shipped lines (the voice sample)

Two lines, both on ev27 p1, played in order when you talk to her:

```
Map022 ev27 "Cat Woman" p1, name box "Cat Girl", face Nature:4
\pop[self]Don't I look like a character that should be joining your
party or something?!\. Nya!

\pop[self]Guess you'll have to come back later!\. Nya!
```

That is everything. No scene anywhere has the duo talking with her or about her, and her clone holds no lines yet.
Searched every map, common event and troop for: any event wearing her sprite (`$Nature-4`), her face (`Nature` 4),
her name box, bubbles popped from her event, and the words "Nyancy", "cat woman", "cat girl" and "cat lady".

## 3. The quests

All three are talk-only (`Indiscriminate`) objectives, every one hidden by default. Icon 462 (cat paw) on each.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** none, talk-only.
- **Built in the clone so far:** only the quest plumbing (unlock, tracking, progress, map refresh). No lines, no
  staging, no reward.

### `nyancy-001` "Audition One" (lv 8, tag ch1)

- Hint before it opens: "The cat-woman is convinced she should be in your party."
- Overview: "Nyancy demands a formal party audition. Her demonstrated skills include knocking valuable items off high
  surfaces, ignoring direct instructions, and landing on her feet from a height of one (1) fence."
- `the-laminated-program`, "The audition has a program. The program is laminated." Hint: "Attend Nyancy's formal
  party audition." Done log: "Skills demonstrated: gravity-assisted item redistribution, selective hearing, one (1)
  fence."
- `someone-must-tell-her`, "Someone has to tell her. Rupert won't let Jerald do it." Hint: "Deliver the verdict."
  Done log: "Verdict: no. Her takeaway: 'So there's an opening.'"
- Scaffold p2 (unlock; `the-laminated-program` completes on this talk). TODO dialogue: the overview above.
  **CONTENT NEEDED:** "audition one. Skills demonstrated: knocking valuables off high surfaces, ignoring instructions,
  landing on her feet from one (1) fence."
- Scaffold p3 (`someone-must-tell-her`, a second talk). TODO dialogue: "Someone has to tell her. Rupert won't let Jerald do it."
  Note: "Verdict: no. Her takeaway: 'So there's an opening.'"

### `nyancy-002` "Audition Two" (lv 20, tag ch2)

- Overview: "She has trained. New skills: sitting in boxes regardless of box size, staring at a wall with enormous
  purpose, and a sixty-percent-accurate pounce."
- `a-longer-program`, "She has TRAINED. The program is longer now." Hint: "Attend the second audition." Done log:
  "The box does not fit. She sits regardless. The wall is stared at with enormous purpose."
- `the-confident-pounce`, "The pounce is sixty percent accurate. The confidence is one hundred." Hint: "Deliver the
  verdict. Again." Done log: "Verdict: no. Her takeaway: 'I could feel you hesitate.'"
- Scaffold p4 (unlock, opens once `nyancy-001` is complete). TODO dialogue: the overview. **CONTENT NEEDED:**
  "audition two. Sitting in boxes regardless of size, staring at a wall with enormous purpose, a
  sixty-percent-accurate pounce."
- Scaffold p5 (`the-confident-pounce`). TODO dialogue: "The pounce is sixty percent accurate. The confidence is one hundred."
  Note: "Verdict: no. Her takeaway: 'I could feel you hesitate.'"

### `nyancy-003` "The Final Audition" (lv 50, tag ch3)

- Overview: "The third and final audition. What happens in it is, in retrospect, the most feline possible outcome."
- `third-times-the-charm`, "Third time's the charm. For someone. Possibly." Hint: "Attend the final audition."
  Done log: "Three unbroken minutes of actual, genuine grace."
- `mid-verdict`, "She's walking away. Mid-verdict. She lost interest." Hint: "Deliver the ver- wait, where is she
  going?" Done log: "The most feline possible outcome."
- `she-teaches-you`, "She has decided to teach YOU something, 'since you clearly need it more'." Hint: "Receive her
  magnanimous parting gift." Done log: "Cat's Grace, learned. You are now her understudies. Forever."
- Scaffold p6 (unlock, opens once `nyancy-002` is complete). TODO dialogue: the overview. **CONTENT NEEDED:** "the
  final audition, an unbroken three-minute routine of actual grace."
- Scaffold p7 (`mid-verdict`). TODO dialogue: "She's walking away. Mid-verdict. She lost interest."
- Scaffold p8 (`she-teaches-you`). TODO dialogue: "She has decided to teach YOU something, 'since you clearly need it
  more'." **REWARD NEEDED:** "Cat's Grace (a small evasion or luck passive). Mechanism and DB row TBD: how does a
  party learn a passive from a cat-woman?" After-effects note: "her idle dialogue treats the duo as understudies; she
  will translate Mittens on request."
- Scaffold p9 (chain complete): "The duo are her understudies now, and she translates the cat."

**Markers on this line:** CONTENT NEEDED x3 (p2, p4, p6), REWARD NEEDED x1 (p8). No OFF-SITE or MAKER'S CALL.
The TBD ledger adds only Cat's Grace ("State? Skill? SDP-adjacent?") and calls the auditions "pure
eventing/comedy — no other blockers". `content-complete.md` carries one open box for the line: "`nyancy-003`: Cat's
Grace, how a cat-woman teaches a passive".

## 4. Settled

- **2026-07-24:** the buried truth is `LOCKED` (she is the v1 protagonist; `story-canon.md`, "Raevula is where the
  erased attempts landed"). Same day, also `LOCKED`: touching the Desolate Graves' four great gravestones wakes "The
  Echoes", wordless apparitions that open with "a cat girl mid-punch", her v1 self. That payoff is the graveyard's,
  not this line's, but it is the one other place she shows up.
- **2026-08-14:** all three quests authored into `config.quest.json` (keys, titles, objectives, log lines). Quest data
  has no reward field, so the reward is granted by events.
- **2026-11-01:** Nyancy is his shoutout to the heroine of the very first Chef Adventure. The name he half-remembers
  for that heroine stays out of the docs, his call, since he isn't sure of it.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" The world is the only obstacle; a gate stays only where a story event gives the giver a reason to speak
  up. So the auditions run back to back by design.
- **2026-11-22:** Cat's Grace gets no database row until it is talked through ("We should talk through what those are
  and do before we settle on them even arriving in the database at all"), and on **2026-11-24** that talk was put
  after the story: "I'm not sure we can talk about those rewards till we flesh out the questline stories and such."
  This sitting is that talk.
- **2026-11-23:** quest icon 462 (cat paw) on all three. Also his bubble rule for every line: "almost no chat dialogue
  should be bubble-free (if there is a person contextually saying the text, it should bubble)".
- **2026-12-04:** `GATE: none` stands; her chain opens from arrival, one of the seven lines already open on day one
  when he restated the rule.

## 5. Open calls (each with a default he can veto)

1. **What each audition shows on screen (the three CONTENT NEEDED).** Default: small staged bits the map can hold:
   she swats something off a crate (one), squeezes into a box far too small and stares at a wall (two), then pounces
   and misses (two), and the final audition's "three-minute routine" as a short move-route dance, with the three
   minutes played as the joke in the duo's lines rather than in real time.
2. **One talk or two per audition.** The scaffold splits each audition and its verdict into two separate talks (p2
   then p3, p4 then p5). Default: one scene each, both objectives progressing in the same conversation, since nothing
   happens in between.
3. **The tags and levels.** By his 2026-11-20 rule each audition opens the moment the last one ends, so "She has
   trained" can follow audition one within seconds, while the tags (ch1, ch2, ch3) and levels (8, 20, 50) still
   promise a spacing. Default: retune all three to chapter 1, lv 8, since none has a fight.
4. **Cat's Grace, the reward (REWARD NEEDED).** What it is, and how a party learns it from her. Precedent: Mittens'
   Feline Favor (built with him 2026-12-04) is key item 181, whose passive state 185 works just by being held (LUK
   x1.1 and `<ctrBuffPlus:[10]>`, Crit Block +10). Default: the same shape, a key item, leaning evasion rather than
   luck so the two cat keepsakes don't overlap. The numbers are his, as Mittens' were.
5. **The after-effects.** (a) Idle lines treating the duo as her understudies, on a post-chain page of her real event.
   (b) Translating Mittens "on request". Mittens never reaches her: since his line was wired (12-14), his post-chain
   page (Map021 ev15 p9) keeps his usual route, walking away from the player inside the Southeast Section, and she
   wanders the Northwest Section. So whether the cat is on screen when she translates is the call. Default: a choice
   on her post-chain page once both chains are done, with Mittens off screen, so she "translates" him from across
   town ("Asking is a mistake the player should be allowed to make repeatedly", per `hungry-kitty.md`). (c) Mittens'
   sitting (12-14) dropped "Nyancy claims full credit for the friendship" from `hungry-kitty.md`: Tribute (III) ends
   with the duo telling him off and walking away, so there is no friendship left to claim. Default: let it go.
   (d) **Jerald understands Mittens too**, a leftover of his morph magic (`story-canon.md`), and says so at the end of
   Tribute (III) ("You think I can't understand you, asshole?"), so her doc's "the only being in Raevula who can
   translate Mittens" no longer holds as written. Default: she is still the only one who will translate on request;
   Jerald could, but after the shunning he won't.
6. **How much of the buried truth shows.** The doc: "The comedy stays comedy. The player who knows, knows." Default:
   no reveal, at most one beat in the final audition that reads differently to someone who knows. `story-canon.md`
   also holds an unspent whisper (can an ex-protagonist like her touch a save sigil?). Default: leave it unspent
   here.
7. **Where the pages live.** The quest pages sit on a standing clone (ev29) beside her wandering self, so during a
   beat two of her are visible. Mittens' clone was folded into his real event once his lines were wired (12-14),
   and deleted. Default: do the same while writing, and fold the pages into ev27 afterward so she keeps wandering.

## 6. Questions to open the sitting

- **Personality:** her only shipped lines are a fourth-wall pitch for a party slot, a beat, and "Nya!". Is she the
  doc's self-serving diva who knows she's lead material, a sunny airhead, or something the player can't quite see
  yet? Does "Nya!" close every line she says?
- **Type:** the doc files the line as FLAVOR, a three-beat running gag. Does it stay pure comedy, or does the final
  audition earn one quiet beat for the former lead?
- **The duo:** the doc's dynamic is Jerald itching to tell her no and Rupert stopping him. Is that it? Who delivers
  each verdict, and does Jerald finally get his turn at the third, only for her to walk off mid-sentence?
- **Understudies:** how does each of them take being demoted to her understudy, forever?

## 7. How the sitting settled it (2026-12-15)

Jeremy wrote all three auditions himself as scripts, line by line, and the event acts them out.

1. **What each audition shows.** His scenes, not the defaults: a rooftop hop and a flip back down (one); sitting in a
   box far too small, then a spinning leap from one roof to the next (two); thirty unbroken seconds of rooftops,
   flips, spins, jiggles and squats to its own music, which cuts dead the moment she stops (three). His note on
   staging: "The more preposterous it is, the better. Juice it to the MAX."
2. **One talk or two.** One scene per audition, every objective progressing inside it.
3. **Tags and levels.** All three are chapter 1, level 8.
4. **The reward.** Not a passive and not a key item: the sparkly "set of ankle weights" she leaves on the ground is
   three accessories, each mentioned in the skits, each granting growth per level while worn. His words: "So nothing
   preposterously strong, just a little something for laughing at my skits." Armors 143 Cat's Grace (Finesse +2,
   CRI +1), 144 Cat's Prowess (Power +2, EVA +1), 145 Cat's Composure (Sorcery +2, HIT +1).
5. **The after-effects.** No understudies and no translating: the duo turn down the first two auditions, she walks
   off on the third before anyone can, and afterwards she trains across town (switch 26), snubbing the duo on
   whichever side of town they find her. With translation gone, the Mittens interlock is gone with it.
6. **The buried truth.** No reveal. Audition one carries one slip, hers ("There was only me when I last went
   adventuring and punching out ghosties..."), a nod to the punch-ring cat girl of the erased v1, and Jerald
   remembers it in audition two ("She did say she used to fist ghosties"). The save-sigil whisper stays unspent.
7. **Where the pages live.** Folded into her real event (ev27) and the clone deleted; her box took over its slot.
