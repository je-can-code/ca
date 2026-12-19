# Sitting one-pager: Amy (`amy-001` to `amy-003`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [rumor-loving-lady.md](../N-raevula/rumor-loving-lady.md).
Scaffold: Map563 "TESTING: Unshipped Quests" ev2 `quests: amy`, parked there 2026-12-18 from Map335 "North Section"
ev16 while the chain waits past 1.0.0. Prepared 2026-12-11.

## 1. The giver

- **Amy, the rumor-loving lady.** Real event: Map335 "North Section" ev1 "rumor-loving lady", standing at (21,10)
  beside the vacant lot, sprite `$SF_Actor2-3`, face `SF_Actor2` 3. Her name box reads "Rumor-loving Lady" and her
  proximity label "Rumor-loving lady". The name "Amy" is in no shipped line, only in the docs and her clone. Two
  pages: p1 is her one scene, which unlocks `side-002` (Millie, the Nature-Lover), and p2 (self switch A) is one idle
  line.
- **Who she is, per the doc (drafted in planning, so unconfirmed until he says):** "I only just arrived" (her own
  words), and yet she somehow knows everything about everyone, the town's switchboard. **Buried truth:** "the rumors
  are how a newcomer buys belonging... knowing things is the only currency she arrived with. Nobody has ever asked her
  a single question about herself." Reward family: **information** (map secrets, points of interest, whisper-network
  breadcrumbs), and she is "the GOSSIP channel of the Subterranean discovery doctrine (Silia is the personal
  channel)".
- **Where she stands matters:** the lot beside her is where Treis's lab gets built (`scientist.md`), so her
  after-effects watch that construction.
- **She is also Jerald's fork pointer** (fork-quests.md, decided 2026-11-06): "Amy points Jerald to someone, one
  person per trunk." That pointer is not in `config.quest.json` yet.
- **When her quests open:** scaffold p2 says `GATE: none. Two strangers out of the wilds are rumor material from the
  day they walk in.` She stands there from arrival, so `amy-001` opens on day one, his rule (2026-12-04: "ALL quests
  are available basically as soon as the character exists to give a quest"). After that each quest opens on the
  previous one's completion (`pageQuestCondition`), and `amy-003`'s page notes "The world's snake rope walls do the
  gating now."

## 2. Her shipped lines (the voice sample)

One scene and one idle line, both on ev1, with the duo's reply inside the scene. `\N[1]` is Jerald and `\N[2]` is
Rupert.

```
--- Map335 "North Section" ev1 "rumor-loving lady" p1
Rumor-loving Lady:
    \pop[self]I only just arrived,\. but I heard this plot of land used
    to belong to \C[11]some sort of nature-loving hippy\C[0].
Rumor-loving Lady:
    \pop[self]Apparently,\. when the mayor of this town decided to build
    over this once-log building,\. the \C[11]nature-lover\C[0] tore
    it all down and just left to the \C[5]Forest of Dreams\C[0].
Rumor-loving Lady:
    \pop[self]Said something about "violation of nature is a violation of
    existence" or something like that.
Rumor-loving Lady:
    \pop[self]Crazy,\. isn't it?
\N[2]:
    \pop[a2]Wow,\. whaddya make of that,\. \N[1]?
\N[1]:
    \pop[a1]Not often you see the \C[11]nature-loving sort\C[0] on planets other
    than \C[1]Earth\C[0].
\N[2]:
    \pop[a2]\..\..\..
\N[1]:
    \pop[a1]But I bet if they are getting their jollies off with nature and
    shit,\. they got some \C[23]rare recipes\C[0] they can teach us!
\N[2]:
    \pop[a2]Hey!\. I was just thinkin' that!
(the scene ends by unlocking side-002, "A Self-Exiled Nature-Lover?")

--- Map335 "North Section" ev1 "rumor-loving lady" p2 (self switch A)
Rumor-loving Lady:
    \pop[self]I wonder how that \C[11]nature-lover\C[0] is doing living in
    the \C[5]Forest of Dreams\C[0]?\. That place is \C[2]loaded with monsters\C[0]!
```

What others say about her:

```
--- config.quest.json side-002 "A Self-Exiled Nature-Lover?" overview
According to the random citizen of Raevula, the empty lot was once a house that the nature-lover lived in... but
she left to \C[2]The Forest of Dreams\C[0], claiming something about how the Mayor was 'violating nature' or
something.
What was their deal?

--- Map076 "Inside" ev5 "Millie" p2 (lines about her only)
\N[2]:
    \pop[a2]You must be that \C[11]nature-lover\C[0]
    everyone in Raevula was talking about!
```

Searched every map, common event and troop for: any event wearing her sprite (`$SF_Actor2-3`), her face
(`SF_Actor2` 3), the name box "Rumor-loving Lady", and the words "Amy", "rumor", "switchboard", "vacant lot",
"vacant plot" and "gossip". Her clone (ev16) holds no lines yet.

Her voice, for the sitting: hearsay delivered as fact ("I heard", "Apparently", "Said something about... or
something like that"), color codes doing her underlining, and a closing "Crazy, isn't it?" that fishes for a
reaction. In the one scene she has, the duo answer each other, not her.

## 3. The quests

Icon 289 (a marked-up map) on all three. Every objective is talk-only (`Indiscriminate`) and hidden by default.

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing by config;
  the proof and the payment are CONTENT NEEDED (below).
- **Built in the clone so far:** only the quest plumbing (unlock, tracking, progress, map refresh). No lines, no
  staging, no payment.

### `amy-001` "Tell Me Everything" (lv 10, tag ch1)

- Hint before it opens: "The lady by the vacant lot somehow knows everything about everyone."
- Overview: "Amy trades in rumors, and you two are walking rumor-generators. She wants an exclusive: something she
  doesn't already know, verified firsthand, from beyond the walls. In exchange, she'll mark a couple of points of
  interest that only the town switchboard knows about."
- Objective 0, "The town switchboard wants an exclusive, and you're the source." Hint: "Hear Amy's proposition."
  Done log: "Deal: one exclusive, payable in firsthand proof."
- Objective 1, "Something she doesn't already know- which is a shockingly short list." Hint: "Bring Amy firsthand
  proof of something from beyond the walls." Done log: "Verified. Firsthand. Exclusive. She's beaming."
- Objective 2, "Knowledge for knowledge- the switchboard pays its debts." Hint: "Collect your payment in local
  knowledge." Done log: "A couple of points of interest, marked. Worth every rumor."
- Scaffold p2 (unlock; objective 0 completes on this talk). TODO dialogue: the overview.
- Scaffold p3 (objective 1). TODO dialogue: "Something she doesn't already know- which is a shockingly short list."
  **CONTENT NEEDED:** "what counts as firsthand proof. A Stonefur hide is the Yelena interlock; a sketch of the basin
  depths is the other option. Branch on an item once one exists."
- Scaffold p4 (objective 2). TODO dialogue: "Knowledge for knowledge- the switchboard pays its debts." **CONTENT
  NEEDED:** "mark a couple of map points of interest (a Suspicious Crack, a Durable Post spot). After-effect: her idle
  dialogue starts tracking story progress with alarming accuracy."
- **Reality check:** neither proof exists. `Items.json` has no Stonefur hide and no sketch. Stonefur (enemy 352)
  drops Ripped Flank, Dried Blood and Beast Heart (and their upgrades) plus armor, and Stonefurs first stand in the
  Forlorn Basin at lv 23, chapter 2 (per `yelena.md`'s reality check), a chapter after this quest's lv 10.

### `amy-002` "The Vacant Lot" (lv 14, tag ch1)

- Hint before it opens: blank.
- Overview: "The plot Amy stands beside is her white whale: WHY did the nature-lover abandon a perfectly good house?
  She wants the story from the source- and the source fled to the Forest of Dreams."
- Objective 0, "Of all the mysteries in town, this is the one that keeps her up at night." Hint: "Hear about Amy's
  white whale." Done log: "The assignment: find the hippie, get the story."
- Objective 1, "Only the source knows why she abandoned a perfectly good house." Hint: "Ask the Nature-Lover in the
  Forest of Dreams why she left." Done log: "'The mayor radiated evil vibes.' Which, post-Wyatt, is retroactively
  excellent judgment."
- Objective 2, "The truth is stranger and more validating than any rumor." Hint: "Bring the truth back to Amy." Done
  log: "Amy has EXTENSIVE feelings about this. You are now a peer, not a source."
- Scaffold p5 (unlock, opens once `amy-001` is complete). TODO dialogue: the overview.
- Scaffold p6 (objective 1). TODO dialogue: "Only the source knows why she abandoned a perfectly good house."
  **OFF-SITE:** "the Nature-Lover in the Forest of Dreams. INTERLOCK with side-002 (she already has a quest); decide
  whether Amy's ask reuses or extends it."
- Scaffold p7 (objective 2). TODO dialogue: "The truth is stranger and more validating than any rumor." Note: "The
  truth: the mayor's "evil vibes", which post-Wyatt is retroactively excellent judgment." After-effects: "EXTENSIVE
  live feelings per lab construction stage (treis chain); she treats the player as a peer, not a source."
- **Reality check, the interlock:** `side-002` "A Self-Exiled Nature-Lover?" (lv 14, side) is already Amy's: her p1
  unlocks it, and its overview credits "the random citizen of Raevula". The Nature-Lover is Millie, Map076 "Inside"
  ev5, in the Forest of Dreams' Peaceful Respite, and her shipped `side-002` scene (p2, behind sw10 "enable
  SMITHING") already gives `amy-002`'s answer:

  ```
  Millie:
      \pop[self]Anyone who violates the laws of nature
      like that \C[2]foul beast of a mayor\C[0] does
      can jump off the \C[4]Erocian Cliffs\C[0] for all I care.
  ```

  `side-002`'s objective 0 done log: "Damn that mayor is one fucking douchebag- but hey, more recipeeeeeees!" Her p4,
  after the mayor falls: "Since that mayor fell, the energy of this whole forest has found its balance again." A
  comment on her p2: "the rumor-loving lady (Map335) is what usually opens side-002; open it here if nobody did, or the
  basin waits forever."

### `amy-003` "Whispers From Below" (lv 70, tag ch3)

- Hint before it opens: "Amy has a category of story she never retells."
- Overview: "Amy has been collecting a category of story she doesn't retell: miner stories. The deep shaft. The ones
  who went too far down and didn't come back. She doesn't gossip about these- and that's the tell that they're true."
- Objective 0, "The switchboard has a drawer it keeps locked. Today it opens." Hint: "Ask Amy about the stories she
  never retells." Done log: "Miner stories. The deep shaft. The ones who didn't come back."
- Objective 1, "Where the old-timers say the deep entrance is, and why nobody strings lights down there anymore."
  Hint: "Learn what Amy has gathered about the deep shaft." Done log: "The door is marked. What's behind it, she won't
  say. Nobody will."
- Scaffold p8 (unlock, opens once `amy-002` is complete). Its note: "GATE: none. Offered as soon as amy-002 is done.
  The world's snake rope walls do the gating now. The Sloth vector, gossip channel." TODO dialogue: the overview, and
  "She does not gossip about the miner stories. That is the tell that they are true."
- Scaffold p9 (objective 1). TODO dialogue: the objective text. **CONTENT NEEDED:** "mark the deep entrance on the
  map (door only, never contents), and why nobody strings lights down there anymore. Whisper density in town rises
  after Nimbus is cleared."
- Scaffold p10 (chain complete): "Nobody has ever asked her a single question about herself. Maybe someone should."
- **Reality check:** the deep shaft is the Subterranean Depths, whose maps run pitch black. Per
  `docs/maps/subterranean.md` it has two entrances leading to the same path: `Map331` "Subterranean Entrance",
  built and reached from the mines, and the Basin entrance, which "has no map and no link yet".

**Markers on this line:** CONTENT NEEDED x3 (p3, p4, p9), OFF-SITE x1 (p6). No REWARD NEEDED or MAKER'S CALL. The
TBD ledger lists the same three items (the proof and the map secrets, the `side-002` interlock, the deep-entrance
mark and the post-Nimbus whispers) and, under Treis, "The lab construction stages on the vacant lot — Amy's chain
watches this construction live, so the stages want to be visible states, not one flip." `content-complete.md`
carries one open box for the line: "`amy-001` and `amy-003`: the map secrets and the deep-entrance mark".

## 4. Settled

- **2026-08-14:** all three quests authored into `config.quest.json` (keys, titles, objectives, log lines). Quest
  data has no reward field, so her payments are granted by events.
- **2026-09-11:** the Subterranean's two entrances lead to the same path (`LOCKED`, `subterranean.md`).
- **2026-11-06:** Amy is Jerald's fork pointer ("That is logical."): she passes on a rumor about what someone has
  been calling Jerald, whoever started it was looking for exactly that kind of person, and the rumor turns into a
  job. **2026-11-22:** one quest per trunk, six in all, plus the two pointers (`fork-quests.md`).
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!" The same evening, at his "Yes loosen them both" (20:26), `amy-003`'s offer (p8) lost its sw97
  snake-rope gate; the snake rope walls in the world do that gating now.
- **2026-11-23:** his bubble rule for every line: "almost no chat dialogue should be bubble-free (if there is a person
  contextually saying the text, it should bubble)".
- **2026-12-04:** `GATE: none`. Scaffold p2 lost its sw24 "mayor wolf defeated" gate at his "yeah open those up"
  (11:56), since her hook is the duo being talked about and "amy-001's proof is a YOU problem anyway". The doc's
  unlock section now says so, and adds: "The opener can't lean on the mayor being dead."

## 5. Open calls (each with a default he can veto)

1. **The firsthand proof (CONTENT NEEDED, p3).** Neither the hide nor the sketch exists, and Stonefurs stand a
   chapter later than the quest. Default: make the proof a talk beat instead of an item: the duo's own story of
   coming in from the wilds, off a cliff (Rupert's shipped line in Yelena's scene: "that would explain why we had to
   jump off the cliff to make it here in the beginning"), the one exclusive nobody else in town has, so the quest can
   finish in chapter 1. If he'd rather have an item, Stonefur's real drops are meat and offal, and the quest moves to
   chapter 2.
2. **The payment (CONTENT NEEDED, p4).** Default: she names two real spots in dialogue (one `@Suspicious Crack`, one
   `@Durable Post`), with no map UI unless the minimap can already mark a point (unchecked). Her "tracking story
   progress with alarming accuracy" after-effect becomes a handful of post-quest idle pages keyed to existing story
   switches.
3. **The Vacant Lot against `side-002` (OFF-SITE, p6).** Amy's own first line already says why the nature-lover
   left, that same talk unlocks Millie's `side-002`, and Millie's shipped scene already says "foul beast of a mayor".
   So `amy-002` asks a question most players have answered by then. Default: reuse, don't extend. Objective 1
   completes off `side-002`'s talk with Millie (at once, if it's already done), and the quest's weight moves to
   objective 2: Amy hearing the source's own words, "foul beast", which after Wyatt turns out to be literal. Her
   shipped version stays the hearsay ("or something like that"), so the white whale is the firsthand account, and
   the overview gets a nudge to say so.
4. **The lab after-effects.** Her "EXTENSIVE feelings per construction stage" ride on Treis's lab, whose stages don't
   exist yet (the ledger wants them as visible states). Default: write one Amy idle line per visible stage in this
   sitting, and wire them when Treis's stages are built.
5. **The deep entrance (CONTENT NEEDED, p9).** Default: she points at `Map331`'s door from the mines, since it is
   built and the Basin entrance has no map. "Why nobody strings lights" is the pitch-black layers, and the post-Nimbus
   whispers are two or three extra idle lines in town. Her line and `silia-001` "Deepe Delivery" share the deep shaft
   (Amy is the gossip channel, Silia the personal one). Default: Amy points at the door, Silia's line goes through it,
   and neither repeats the other.
6. **Jerald's fork pointer.** It isn't in the config, and when it fires is `fork-quests.md`'s open item 3 (its
   candidate: Amy flagging the duo down once `main-003` sets the town buzzing). Default: leave the pointer's build to
   the fork work, but settle here how Amy talks about Jerald, so the pointer inherits her voice.
7. **Where the pages live.** The clone (ev16) stands at (21,9), one tile north of her real event at (21,10), so during
   a beat two of her are visible. Default: as with Mittens, keep the clone while writing and fold the pages into ev1
   afterward.

## 6. Questions to open the sitting

- **Personality:** her one scene is hearsay delivered as fact, a "Crazy, isn't it?", and "I only just arrived". Is
  she the doc's lonely newcomer buying belonging with gossip, a cheerful busybody, or both, with the loneliness
  showing only at the end?
- **Type:** the doc's type is information: her rewards are secrets and map points, and her chain ends on "Nobody has
  ever asked her a single question about herself. Maybe someone should." Does the line close on someone finally
  asking her, and is that the quest's one quiet beat?
- **The duo:** in her shipped scene they talk to each other right past her. Is that the running joke, the duo never
  quite engaging, until the end? Which of them finally asks her a question: polite Rupert, or Jerald, who'll later
  hear from her what people call him?
- **Jerald's pointer:** she's the one who tells Jerald his own reputation. Does she deliver it gleefully, gently, or
  as a trade?
