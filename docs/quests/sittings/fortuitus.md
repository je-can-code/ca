# Sitting one-pager: Fortuitus (`fortuitus-001`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [random-facts-kid.md](../SW-raevula/random-facts-kid.md).
Scaffold: Map563 "TESTING: Unshipped Quests" ev5 `quests: fortuitus`, parked there 2026-12-18 from Map023
"Southwest Section" ev27 while the chain waits past 1.0.0. Prepared 2026-12-11.

## 1. The giver

- **Fortuitus, the Random Facts Kid.** Real event: Map023 "Southwest Section" ev24 "random fact kid", sprite
  `$SF_People1-0`, one page with no conditions, starting at (17,7) and moving at random (speed 4, normal; frequency
  5, the highest). His name box reads "Random Fact Kid". The name Fortuitus appears only in the quest's own text.
- **Who he is, per the doc (drafted in planning, so unconfirmed until he says):** "fortune, luck, RNG made flesh".
  His facts are "a shuffle of genuine mechanics hints, real named-monster locations, and complete nonsense —
  delivered with identical confidence, and the player cannot tell which is which." Set against Amy: "Amy deals in
  people and places; Fortuitus deals in monsters and mechanics. Two info-brokers, no overlap, both children of the
  whisper doctrine." Reward family: "hints/lore-drip — hunt pointers, mechanic reveals."
- **His opener is canon, per the doc:** "Did you know I know stuff?" It ships word for word on ev24.
- **Same sprite, different kid:** the Excited Boy (Map022 "Northwest Section" ev25 "excited kid") wears the same
  `$SF_People1-0` and also wanders. Nothing but the sprite ties the two.
- **When his quest opens:** scaffold p2 says `GATE: none`, so `fortuitus-001` opens the moment he exists, which is
  from arrival in Raevula. That is his rule (2026-12-04): "ALL quests are available basically as soon as the
  character exists to give a quest." One quest, five catches, each catch gated only by the one before it
  (`pageQuestCondition`).

## 2. His shipped lines (the voice sample)

All on ev24 p1, shipped since at least 2021-02-28. He always opens with the canon line. Then variable 4 gets a random
1 to 6 (the variable is named "proficiency converted" and is borrowed here as scratch): rolls 1 to 5 each pick one
fact, in the order below, and a 6 says nothing more. Facts four and five read the game's own counters: variable 62
"Destructibles destroyed" and variable 61 "Enemies defeated".

```
--- Map023 "Southwest Section" ev24 "random fact kid" p1
Random Fact Kid:
    \pop[self]Did you know I know stuff?
  Random Fact Kid:
      \pop[self]This town has exactly \C[1]7\C[0] NPC houses.
  Random Fact Kid:
      \pop[self]This town has \C[1]21\C[0] butterflies.
  Random Fact Kid:
      \pop[self]There is a \C[1]building of interest\C[0] in every section
      of this town!
  Random Fact Kid:
      \pop[self]I heard you like breaking stuff.\.
      Even someone as lowly as me knows that you've busted up a total
      of \C[1]\V[62]\C[0] destructibles.
  Random Fact Kid:
      \pop[self]Does \C[1]\V[61]\C[0] mean anything to you?\.
      I heard it whispered when I was walking near the graveyard...

--- Map022 "Northwest Section" ev25 "excited kid" p1
Excited Boy:
    \pop[self]Haha isn't it fun to be a kid with no responsibilities?!
Rupert:
    \pop[a2]This kid is hitting a tender spot.
```

The Excited Boy is not him; he's included because he shares the sprite and Rupert answers him, one sample of the duo
around a kid. Nobody in the duo speaks to or about Fortuitus anywhere, and his clone holds no lines yet. Searched every map, common
event and troop for: any event wearing his sprite, his face (`SF_People1` 0), his name box, bubbles popped from his
event, and the words "Fortuitus", "random fact kid" and "random facts kid".

## 3. The quest

One quest of five talk-only (`Indiscriminate`) objectives, every one hidden by default. Icon 474 (running shoes).

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing to fetch or
  slay. The obstacle is the chase, and the chase doesn't exist yet. Fact one names a real enemy: Bearcat is enemy 351,
  and two mint items exist, Minty Dots (409) and Minty Herbs (417). Fact three's anomalies are the Hunting Lord's
  bounties, `hunt-001` Kappa (lv 10) through `hunt-012` Wave 3 (lv 65); the Kappa's bounty already says it "hangs out
  in Northern Raevula just outside of the entrance to Negative Peaks".
- **Built in the clone so far:** only the quest plumbing (unlock, tracking, progress, map refresh). No lines, no
  chase, no fact log. The clone stands still (`through` on) at (16,7), one tile from his real event.

### `fortuitus-001` "Catch Me If You Can" (lv 8, tag ch1)

- Hint before it opens: "A kid in the southwest quadrant moves too fast to talk to."
- Overview: "'Did you know I know stuff?' He does, in fact, know stuff- but he won't talk standing still. Catch him.
  Five times. Each catch pays one fact, and the facts escalate."
- Objective 0, "He's FAST. This is going to be embarrassing for somebody." Hint: "Catch Fortuitus. (Attempt one.)"
  Done log: "Fact one, paid in full: 'bearcats hate mint.' Wait, really?"
- Objective 1, "He's learned your tricks." Hint: "Catch him again." Done log: "Fact two: something oddly specific
  about a mechanic nobody explained."
- Objective 2, "The routes get weirder. So do the facts." Hint: "Catch him a third time." Done log: "Fact three: a
  named monster's location. This one checks out."
- Objective 3, "At this point it's a rivalry." Hint: "Catch him a fourth time." Done log: "Fact four is very quiet,
  very real, and doesn't sound like the others."
- Objective 4, "Nobody has ever caught him five times." Hint: "Catch him one last time." Done log: "'You must REALLY
  like facts.' The favorite is free: the dumbest fact in the game. It is also true."
- Scaffold p1 (no quest condition, the idle page): "Design option, dealer's choice: ALL facts are true, including the
  absurd ones." **CONTENT NEEDED:** "log caught facts somewhere reviewable (codex or journal entry per catch)."
- Scaffold p2 (unlock; objective 0 completes on this talk, so the first catch is also the acceptance). **CONTENT
  NEEDED:** "the pixel-movement chase minigame; catching him IS the content and this clone stands still. Each page
  below is one catch." TODO dialogue: the overview above. **CONTENT NEEDED:** "fact one. "Bearcats hate mint.""
- Scaffold p3 (objective 1). TODO dialogue: "He's learned your tricks." **CONTENT NEEDED:** "fact two, a genuine
  mechanic hint."
- Scaffold p4 (objective 2). TODO dialogue: "The routes get weirder. So do the facts." **CONTENT NEEDED:** "fact
  three, a real named-anomaly location (Hunting Lord interlock)."
- Scaffold p5 (objective 3). TODO dialogue: "At this point it's a rivalry." **CONTENT NEEDED:** "fact four, the quiet
  real one. Free slot: a Nare mention, a Subterranean whisper, or whatever gets planted in the mouth of the one NPC
  nobody fact-checks."
- Scaffold p6 (objective 4). TODO dialogue: "Nobody has ever caught him five times." Note: "He admits, winded, that
  nobody has ever caught him five times." **CONTENT NEEDED:** "his favorite fact, delivered free. The dumbest one in
  the game, and also true."
- Scaffold p7 (chain complete): "Nobody had ever caught him five times."

**Markers on this line:** CONTENT NEEDED x7 (p1, p2 twice, p3, p4, p5, p6). No REWARD NEEDED, OFF-SITE or MAKER'S
CALL: the facts are the pay. The TBD ledger lists the chase, the five facts' text, the dealer's-choice option and the
fact log ("codex/journal mechanism unpicked"). `content-complete.md` carries one open box for the line:
"`fortuitus-001`: the chase minigame, the five facts and somewhere to log them".

## 4. Settled

- **2021-02-28 or earlier:** the wandering kid ships on Map023 ev24 with the opener and the five rolled facts.
- **2026-08-14:** `fortuitus-001` authored into `config.quest.json` (title, five objectives, log lines). Quest data
  has no reward field.
- **2026-09-08:** the scaffold clone lands on Map023 as ev27.
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" The world is the only obstacle; a gate stays only where a story event gives the giver a reason to speak
  up.
- **2026-11-23:** quest icon 474 (running shoes). Also his bubble rule for every line: "almost no chat dialogue should
  be bubble-free (if there is a person contextually saying the text, it should bubble)".
- **2026-12-04:** `GATE: none` stands; his quest opens from arrival, one of the seven lines already open on day one
  when he restated the rule.
- **2026-12-11:** the butterfly count is true now: "We can fix the butterfly count to be accurate." His line says
  21, the digits the only change. The six sections hold 21 butterflies, the same 21 events whether counted by name
  or by sprite (`$m_bee-1`, a blue butterfly), each always there (one page, no conditions). No interior holds one,
  and nothing swaps an image to it or spawns another.

## 5. Open calls (each with a default he can veto)

1. **The chase (CONTENT NEEDED, the big one).** The doc calls it "pixel-movement chase content, the movement system
   as minigame", and the obstacle grows per catch ("He's learned your tricks", "The routes get weirder"). The real kid
   already wanders at speed 4. Default: he flees the player inside the Southwest Section, a catch is touching him, he
   gets one step faster or trickier per catch, and there is no timer or fail state.
2. **Are ALL facts true? (the doc's dealer's choice).** The done logs already lean yes ("Wait, really?", "This one
   checks out", "It is also true"), and the doc says it "eventually becomes a meta-reward for players who tested
   them". Default: yes. That makes "bearcats hate mint" a testable claim, and the shipped five become claims too.
   Facts four and five read live counters, so they are true by construction, and the butterflies count true since
   12-11 (see Settled). Two are still off. "Exactly 7 NPC houses": the six sections hold 8 "NPC door" events, each
   calling the NPC Home Dialogue common event (Map020 1, Map022 1, Map023 1, Map335 3, Map336 2), though a count of
   doors would miss a house without one or double-count a house with two. "A building of interest in every
   section": no door on the North or South Section leads into a building; theirs lead to other sections or out of
   town. Default: re-count once the final maps are polished, and make the lines match.
3. **What testing "bearcats hate mint" finds.** Default: something small and visible, such as a Bearcat fleeing or
   taking extra damage from a mint item, so the player who tries it gets the payoff. The shape and numbers are his.
4. **The five facts (CONTENT NEEDED x5).** The doc fixes the shape: bearcats and mint, then a genuine mechanic hint,
   then a named anomaly's location, then the quiet real one, then the favorite. Defaults: fact three is the Kappa
   (`hunt-001`, lv 10), the nearest anomaly to the quest's lv 8, so his fact confirms the bounty or arrives before
   it. Fact four is a Subterranean whisper, which makes him one of the doc's "children of the whisper doctrine"
   in fact, beside Amy (gossip) and Silia (personal). Fact two and the favorite are his.
5. **Where caught facts are logged (CONTENT NEEDED on p1).** Each objective's done log already records its fact as it
   is paid ("Fact one, paid in full: ..."), and the quest log is reviewable. Default: the quest log is the record.
   Write each fact's real text into its done log, and build no new codex.
6. **His talk outside the chase.** The shipped roll (the opener plus five facts, or nothing on a 6) plays on ev24
   today, but a kid who "won't talk standing still" can't be chatted with before he's caught. Default: before the
   chain, talking to him starts a catch. After it, he stands still for the duo (nobody else ever caught him five
   times) and plays the shipped roll, with his favorite fact filling the empty 6.
7. **Where the pages live.** The clone stands still, and catching him IS the content, so the clone can't hold the
   chase. Default: build the chase on ev24 itself, and fold each catch's page into it as it's written.

## 6. Questions to open the sitting

- **Personality:** his shipped lines give a proud little know-it-all who calls himself "lowly", and who reports the
  duo's kill count "whispered when I was walking near the graveyard". Is he a hyper kid who can't stand still, a
  smug one, or the slightly uncanny "RNG made flesh" the doc names him?
- **Type:** the doc files him under hints and lore-drip, but four of five objectives are footraces and objective 3
  calls it "a rivalry". Is the line a minigame first, an info-broker first, or a rivalry that happens to pay in facts?
- **The duo:** who does the chasing, and who believes the facts? Does Jerald take losing a footrace to a child
  personally, and does Rupert test every fact? One sample of them around a kid is Rupert's "This kid is hitting a
  tender spot", said to the Excited Boy who shares his sprite.
- **The favorite:** is the dumbest true fact in the game already in your head?
