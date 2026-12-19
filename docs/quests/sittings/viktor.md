# Sitting one-pager: Viktor (`viktor-001` to `viktor-004`)

Prep for one quest sitting with Jeremy: one questline per sitting, his way since 2026-12-04, with Lord Mittens first.
Nothing below is written dialogue or a built mechanic. Quest doc: [drunken-smith.md](../SE-raevula/drunken-smith.md).
Scaffold: Map563 "TESTING: Unshipped Quests" ev9 `quests: viktor`, parked there 2026-12-18 from Map032 "Main Area"
ev17 while the chain waits past 1.0.0. Prepared 2026-12-11.

THE RACE ties this line to Viskra's, so read it with [viskra.md](viskra.md); the two sittings may want to run back
to back.

## 1. The giver

- **Viktor, the drunken smith.** Two real events, sprite `$People2-6`, face `People2` 6, name box "Viktor the
  Smith". At the pub: Map031 "Main Bar Area" ev10 "viktor the smith" at (36,11), behind sw8 "go find the smith"; once
  he's talked home, his self switch empties the page. At the forge: Map032 "Main Area" ev6 "viktor the smith" at
  (21,12), with p1 (sw9 "found the smith"), p2 (sw17 "escaped mines") and p3 (sw70 "enable JAFTING-refine"). His talk
  menu runs two common events: "Whats the latest?" is CE101 "chatting up viktor", and "Teach me something new!" is
  CE105 "learning with viktor" (gone from p3 once refining is learned).
- **Who he is, per the doc (drafted in planning, so unconfirmed until he says):** master of his craft,
  grandfather-figure to Viskra, 178 years old ("I'm not really that old!"), able to sense forging across town, and he
  "hesitates — visibly, shipped — when asked about named weapons." **Buried truth:** he is **half-fused**. He began the
  old rite and stopped partway; half his soul went into a blade, which is why he ages slowly, feels steel from the pub,
  pauses at the question, and "drinks like a man missing something no bottle reaches." The display sword in his shop
  ("just a display, probs a fake") is a candidate vessel: "The fake is the realest thing in the shop. Whether that's
  ever said aloud: open." And "the drink dulls the sense", so he may not feel what's building at his own forge.
- **The chain's theme: communication.** "Grading is not teaching. That gap is the whole chain." Finishing it is what
  saves Viskra. Reward family: **smithing**: blueprint scraps, refinement (shipped, CE105), and named-weapon
  enhancement, "the new way".
- **THE RACE:** his chain and `viskra-004` are open in the same window. His chain first, and her finale is averted;
  hers first, and "the Metal Petal closes forever, Viktor exits the game entirely (not at the pub, forge locked), and
  his remaining quests are marked MISSED. Not everyone gets a happy ending. Nothing warns the player they're in a
  race."
- **When his quests open:** scaffold p2 waits on sw70 "enable JAFTING-refine", "the shipped CE105 gate, and the only
  one": CE105 flips it once he senses 24 unique blueprints forged. He's at the forge from sw9, so this is a gate his
  rule keeps. Each later quest opens on the previous one's completion; `viktor-003`'s page reads "GATE: none... This
  is the quest that saves Viskra. The game never says so."

## 2. His shipped lines (the voice sample)

His scenes, in full. `\N[1]` is Jerald and `\N[2]` is Rupert. Forge p3 repeats p2's named-weapons speech word for
word, minus the "Teach me something new!" option.

```
--- Map031 "Main Bar Area" ev10 "viktor the smith" p1 (sw8 "go find the smith")
Viktor the Smith:
    \pop[self]Fuckety fuck fuck.
(if Jerald leads the party)
  \N[1]:
      \pop[a1]Hey old man,\. can you go ahead and stagger back to your
      forge and open shop?\. Me and my partner here need to make
      some shit and you're the only forge in these parts.
  Viktor the Smith:
      \pop[self]You think I care about that?
  \N[1]:
      \pop[a1]Listen,\. I don't have time for you to properly overcome
      whatever kind of midlife crisis you're going through here.
  \N[1]:
      \pop[a1]I need you to get your fucking ass back in that forge and
      do some shit,\. or I'll take this sword and shove it straight
      up your ass.
  \N[1]:
      \pop[a1]And twist.
  Viktor the Smith:
      \pop[self]Holy cripes,\. calm down, son.\.
      I've just been having a hard day,\. you don't need to go
      crazy or anything,\. now calm down about ass-shoved swords and
      relax.
  Viktor the Smith:
      \pop[self]I'll go back to Viskra and-\.\.
      wait,\. did you say you wanted to \C[1]USE\C[0] my forge?\.
      Not just pay me to do your dirty work?
  \N[1]:
      \pop[a1]Yeah of course.
  Viktor the Smith:
      \pop[self]As in,\. you just wanna borrow my forge?
  \N[1]:
      \pop[a1]This isn't complicated,\. old man.
  \N[1]:
      \pop[a1]Can we go now?
  Viktor the Smith:
      \pop[self]Hmm...
  Viktor the Smith:
      \pop[self]Alright,\. I'll do it on one cond-\.\^
  \N[1]:
      \pop[a1]No.\.
      You will do it for free.\.
      Or you will get the sword.
  \N[1]:
      \pop[a1]And I haven't cleaned this sword since I bought it 
      \C[1]7 years ago\C[0].
  Viktor the Smith:
      \pop[self]Fine fine.\.
      I'll meetcha back at \C[7]The Metal Petal\C[0].
  \N[2]:
      \pop[a2]Did you have to threaten him?\.
      The guy was clearly a perv,\. we could've leveraged that and made
      this a lot faster and easier.
  \N[1]:
      \pop[a1]Yeah but sometimes it is nice to know I still have the touch.
  \N[2]:
      \pop[a2]I guess so\..\..\..\.
  \N[2]:
      \pop[a2]Well,\. we should probably head back to \C[7]The Metal Petal\C[0] then.
(else)
  \N[2]:
      \pop[a2]Excuse me,\. mister old smith guy.\.
      I heard there were tons of naked women with huge boobs
      dancing around your forge waiting for you to get back.
  Viktor the Smith:
      \pop[self]Holy cripes,\. what the hell am I still doing here!?\.\^
  \N[1]:
      \pop[a1]Holy shit \N[2],\. how in the world did you know that'd work?!
  \N[2]:
      \pop[a2]Look at him,\. he oozed with perviness,\. there was no WAY that
      wouldn't work.
  \N[1]:
      \pop[a1]\..\..\..\.\^
  \N[1]:
      \pop[a1]Nice.\.
      How about we head back to \C[7]The Metal Petal\C[0] then?
  \N[2]:
      \pop[a2]Yeah!

--- Map032 "Main Area" ev6 "viktor the smith" p1 (sw9 "found the smith")
Viktor the Smith:
    \pop[self]Hey,\. thanks for convincing me to come back here!\. Even if
    you just lied about it.
\N[1]:
    \pop[a1]I have no idea what you're talking about,\. but cool story.
\N[1]:
    \pop[a1]So you wanna hook us up with that forge?
Viktor the Smith:
    \pop[self]What?\.
    Haha,\. no way.\.
    Fuck off kid,\. ya bother me.

--- Map032 "Main Area" ev6 "viktor the smith" p2 (sw17 "escaped mines" and self switch A)
Viktor the Smith:
    \pop[self]Well you look like you've been through hell and back.
\N[1]:
    \pop[a1]Nothing we can't handle!
Viktor the Smith:
    \pop[self]Whaddya need? I'm busy ya know.
(choice: Whats the latest? | Tell me about "named" weapons. | Teach me something new! | Jk.)
(picked "Whats the latest?")
  (runs CE101, below)
(picked "Tell me about "named" weapons.")
  \N[1]:
      \pop[a1]Hey old man,\. I heard you know something about some \C[1]special\C[0]
      weapons or whatever... I think they were called "named" weapons?
  Viktor the Smith:
      \pop[self]Named weapons?
  \N[1]:
      \pop[a1]That is what I said.
  Viktor the Smith:
      \pop[self]Right-\. named weapons...
  \N[1]:
      \pop[a1]You okay, old man?\.
      Did you forget?
  Viktor the Smith:
      \pop[self]No damnit I didn't forget.
  Viktor the Smith:
      \pop[self]Named weapons are somethin' special ya see kid.
  Viktor the Smith:
      \pop[self]A long long time ago,\. smiths like myself weren't always
      jack-of-all-trades about what they crafted.
  Viktor the Smith:
      \pop[self]It used to be that smithing was quite a rare skill to behold,
      we didn't just have blueprints to go willy nilly making shit.\.
      As such, us smiths would often hone our smithing skills in a
      single category instead.
  Viktor the Smith:
      \pop[self]Some would choose to specialize in \C[1]blades\C[0]... while
      others would specialize in \C[1]polearms\C[0], and so on.
  \N[1]:
      \pop[a1]That sounds pretty cool,\. but also not relevant to what a
      named weapon is.
  Viktor the Smith:
      \pop[self]God damnit youngin', I'm getting to that!
  Viktor the Smith:
      \pop[self]Ya see,\. sometimes there were smiths that did more than
      just specialize- they took it one step further.
  Viktor the Smith:
      \pop[self]These smiths would actually \C[10]sacrifice their soul\C[0] to
      fuse it into their weapons and grant them the ultimate
      potential.
  Viktor the Smith:
      \pop[self]The "named weapons" you may encounter are named because they
      contain the soul of the smith that forged it.
  \N[1]:
      \pop[a1]Holy shit!
  \N[2]:
      \pop[a2]They fused their own soul into their weapon?\.
      Why would anyone do that?!
  Viktor the Smith:
      \pop[self]Back in the day,\. royalty and folks would honor these smiths
      and bend over backwards for their family after they're gone.
  Viktor the Smith:
      \pop[self]And boy lemme tell you: fusing your soul into a weapon makes
      it mighty fuckin' strong.
  Viktor the Smith:
      \pop[self]A shame most of them have long since been lost.
  \N[1]:
      \pop[a1]Well\..\..\..
      Thanks for the info, old man!
(picked "Teach me something new!")
  (runs CE105, below)
(picked "Jk.")

--- CE101 "chatting up viktor" (the latest, newest story state first)
(if switch 44 "fork upgrade" is on)
  Viktor the Smith:
      \pop[self]Hey,\. I just saw the alchemist back in town.
  \N[2]:
      \pop[a2]Yeah,\. we just saved him from being liquified by some
      slime monster in \C[2]The Forlorn Basin\C[0].
  Viktor the Smith:
      \pop[self]Well FINE,\. I WON'T help you jackasses then.
  \N[1]:
      \pop[a1]It isn't your fault that you're just too slow,\. \C[2]old man\C[0].
(else)
  (if switch 30 "hippie knows de way" is on)
    \N[2]:
        \pop[a2]I don't suppose you might've seen the alchemist around,\.
        have you?
    Viktor the Smith:
        \pop[self]Fuck that alchemist,\. he was such a little panzy.
    \N[1]:
        \pop[a1]Yeah but we gotta go find him,\. we're headin' to the
        kingdom proper, but can't really seem to figure out
        how to get there since the river flooded.
    Viktor the Smith:
        \pop[self]You try badgering the innkeeper?\.
        She used to keep an eye on him when he was more of a
        regular at the inn.
    \N[2]:
        \pop[a2]She just told us to go talk to the hippie.
    \N[1]:
        \pop[a1]Stupid quest-givers making us run all over the place...
  (else)
    (if switch 24 "mayor wolf defeated." is on)
      Viktor the Smith:
          \pop[self]Its been a minute since I've seen you youngins!
      \N[1]:
          \pop[a1]We just got finished chopping up the werewolf mayor.
      Viktor the Smith:
          \pop[self]Somehow I'm not surprised- he is such a piece of shit.
      \N[2]:
          \pop[a2]Not at all surprised or bashful about your thoughts on
          him I see.
      Viktor the Smith:
          \pop[self]I smelled his bullshit from a mile away.
      Viktor the Smith:
          \pop[self]He tried to commission me to go fix some hole in the wall
          or something the other day,\. as if I was some kind of
          petty carpenter!
      \N[1]:
          \pop[a1]You mean you're not?
      Viktor the Smith:
          \pop[self]You can fuck right off.
    (else)
      (if switch 17 "escaped mines" is on)
        \N[1]:
            \pop[a1]Well well well, old man!\.
            You're looking chipper as usual!
        Viktor the Smith:
            \pop[self]Thats because I'm not really that old!\.
            I've only been around for about 178 years!
        Viktor the Smith:
            \pop[self]And what the hell have you youngins been doing?\.
            I've heard nothing but a ruckus since you two came to
            town and the guards over at the mayor's place are all up
            in a hissy fit.
        \N[2]:
            \pop[a2]Oh,\. the mayor just tried to imprison and eat us or
            something,\. not really sure what his problem with us
            is,\. but it looks like it hasn't been the first time he's
            done this.
        Viktor the Smith:
            \pop[self]Yeah the mayor sure is a jackass.
        \N[1]:
            \pop[a1]I'm glad we can agree on something!

--- CE105 "learning with viktor" (refinement, once 24 unique blueprints are forged)
(if variable 9 "immediate storage" >= 24)
  Viktor the Smith:
      \pop[self]Are you kidding?\. You haven't even-\.
      Wait,\. I can sense that actually you HAVE forged at least
      \C[3]\V[9]\C[0] unique blueprints!
  Viktor the Smith:
      \pop[self]Well,\. I guess now that you can put two and two together,\.
      we can talk about the REAL meat and potatoes of what you
      youngins call "JAFTING".
  Viktor the Smith:
      \pop[self]I'll keep it brief, I know you two have a short attention
      span.
  \N[1]:
      \pop[a1]What were you saying?\.
      I wasn't listening.
  Viktor the Smith:
      \pop[self]ANYWAY.
  Viktor the Smith:
      \pop[self]As you two kids have learned, you can create new equipment
      out of fusing multiple different items.
  Viktor the Smith:
      \pop[self]But just creating a brand new item ain't the only thing
      you can do with a bunch of items!
  Viktor the Smith:
      \pop[self]When you're a smith with control over your tools,\. it
      becomes second nature\..\..\..
  (no name):
      \..\..\..
  Viktor the Smith:
      \pop[self]\{HEY KID.\.
      WAKE THE FUCK UP.\}
  Viktor the Smith:
      \pop[self]I see,\. the sound of my voice bore ya, does it?
  \N[1]:
      \pop[a1]I'd be lying if I said it didn't.
  \N[1]:
      \pop[a1]But don't worry, we got the gist of it!
  \N[1]:
      \pop[a1]Blah blah upgrading base items with other items blah.
  Viktor the Smith:
      \pop[self]Just fuck off will ya kid?\.
      Ya piss me off.
  (no name):
      The refinement option of JAFTING is now available!\.
      You can access it from the main JAFTING menu.
(else)
  Viktor the Smith:
      \pop[self]Are you kidding?\. You haven't proven your worth.
  Viktor the Smith:
      \pop[self]\C[1]Come back when you've forged everything I've taught you
      \C[2]and something other things that I haven't\C[0].
  (no name):
      \C[6]It seems you'll need to JAFT all the weapons viktor taught you,
      and some others... but where can you find more blueprints?
  (no name):
      \C[6]You have forged \C[2]\V[9]\C[1]/\C[3]24\C[6] blueprints thus far in your adventure.
```

What others say about him, and the sword on his wall:

```
--- Map032 "Main Area" ev1 "viskra the apprentice" p1 and p4 (Viskra; full pages on viskra.md)
    ...gramps is out getting trashed at the bar again...
    Thank you so much for finding gramps.\.
    That drunk fuck goes to the pub WAY more than he
    should\..\..\..

--- Map076 "Inside" ev5 "Millie" p2 (lines about him only)
\N[2]:
    \pop[a2]You notice how \C[1]Viktor\C[0] only gave us weapon
    recipes in town?

--- Map032 "Main Area" ev7 "display sword" p1 (12,8)
(if Jerald leads the party)
  \N[1]:
      \pop[a1]This is a pretty sweet sword!\.
      But its just a display- probs a fake.
(else)
  \N[1]:
      \pop[a2]The display sword looks well-forged.
```

The display sword's else branch names Jerald in its box but pops Rupert's bubble (`\pop[a2]`).

Searched every map, common event and troop for: any event wearing his sprite (`$People2-6`), his face (`People2`
6), the name box "Viktor the Smith", and the words "Viktor", "gramps", "Metal Petal", "display" and "probs a fake".
His clone (ev17) holds no lines yet.

His voice, for the sitting: profane ("Fuckety fuck fuck", "Fuck off kid, ya bother me"), crotchety and quick to
take offense ("as if I was some kind of petty carpenter!"), with old-man exclamations ("Holy cripes", "youngins",
"God damnit youngin'"), and one long, careful speech that starts with a pause: "Right- named weapons...". The duo
give him zero reverence: a threat with a seven-year-unwashed sword, or a lie about naked women.

## 3. The quests

Icon 223 (a smith's hammer) on all four. Every objective is talk-only (`Indiscriminate`) and hidden by default, and
every objective already carries its `missed` log: "The Metal Petal closed before this could ever happen."

- **Reality check (what the player must fetch, slay or reach, against the config's levels):** nothing yet. The three
  commissions, the relic and the exotics are all undecided, and none is a Fetch.
- **Built in the clone so far:** the quest plumbing and a p16 for the missed state. The race's MISSED marking itself
  lives on Viskra's clone (her p13).

### `viktor-001` "Master's Standard" (lv 22, tag ch2)

- Hint before it opens: "Viktor has opinions about your forging. Loud ones."
- Overview: "Supervised commissions: forge the set he assigns and deliver it to his bench for critique. The critiques
  are loud, unsparing, and- you may notice- never actually explain HOW to be better. Grading is not teaching."
- Objective 0, "Three pieces, his choosing, his standards." Hint: "Take Viktor's commission at the Metal Petal forge."
  Active log: "Three pieces, his choosing, his standards. No pressure." Done log: "The assignment is issued. The
  standards are implied. Loudly."
- Objective 1, "The assigned set, forged and delivered to the master's bench." Hint: "Forge the assigned set and
  deliver it to Viktor's bench." Active log: "Forge the set, deliver to the bench, brace for critique." Done log:
  "Delivered. He's inspecting. The silence is worse than the shouting."
- Objective 2, "Loud. Unsparing. Weirdly devoid of actual instruction." Hint: "Endure the critique." Done log:
  "Graded, not taught. That gap is going to matter."
- Scaffold p2 (unlock, behind sw70). TODO dialogue: the overview. **MAKER'S CALL:** "WHICH three blueprints from the
  /24 pool he assigns."
- Scaffold p3 (objective 1). TODO dialogue: the objective text. **CONTENT NEEDED:** "check the three forged pieces
  (Fetch by weapon id once chosen) and remove them on delivery."
- Scaffold p4 (objective 2). TODO dialogue: "Loud. Unsparing. Weirdly devoid of actual instruction." After-effects:
  "blueprint scraps enter Metal Petal rotation; forge tier up (REWARD NEEDED)."

### `viktor-002` "Say It Plain" (lv 50, tag ch3)

- Hint before it opens: blank.
- Overview: "Viskra's latest piece sits on Viktor's bench awaiting review. He grunts '8/10, handle's wrong' and goes
  back to work- then drafts actual feedback, and crumples it. Six times. Somebody has to carry this man twenty feet."
- Objective 0, "Draft. Crumple. Draft. Crumple." Hint: "Watch Viktor attempt written feedback." Active log: "Draft.
  Crumple. Draft. Crumple. Six times now." Done log: "The wastebasket is full of almost-communication."
- Objective 1, "One note just says 'GOOD'. The diagram has no labels." Hint: "Ferry Viktor's botched notes to
  Viskra." Active log: "One note just says 'GOOD'. The diagram has no labels. This is going great." Done log: "The
  notes raise more questions than they answer. She keeps them anyway."
- Objective 2, "The counter is twenty feet away, and Jerald is out of patience." Hint: "Get Viktor to Viskra's
  counter, by any means necessary." Active log: "Jerald is out of patience, and the counter is only twenty feet away."
  Done log: "Shoved. Explained- badly, then adequately, then genuinely. Their first real conversation in years."
- Scaffold p5 (unlock, opens once `viktor-001` is complete). TODO dialogue: the overview.
- Scaffold p6 (objective 1). TODO dialogue: the objective text. **CONTENT NEEDED:** "the comic beats. A note that is
  just the word "GOOD"; a diagram with no labels."
- Scaffold p7 (objective 2). TODO dialogue: the objective text. **CONTENT NEEDED:** "Jerald physically shoves him the
  twenty feet to her counter (move route toward ev1 at 8,4). Badly, then adequately, then genuinely." After-effects:
  "Viskra's stock improves; her viskra-002 critique now arrives WITH explanation. Viktor's idle dialogue thaws by one
  degree."

### `viktor-003` "The Old Way" (lv 80, tag ch4)

- Hint before it opens: "Viktor hesitates whenever named weapons come up."
- Overview: "You've heard the named-weapon lore- the soul, the price, most of them long since lost. This quest makes
  him say it TO VISKRA: full history, true cost. Bring him a relic of the old way, lay it on his bench, and refuse to
  leave until the lesson is taught to the person who actually needs it."
- Objective 0, "Lay a relic of the old way on his bench and watch his face change." Hint: "Confront Viktor with a
  relic of the old way." Active log: "Lay it on the bench. Watch his face change." Done log: "He can't grunt his way
  past this one."
- Objective 1, "Full history. True cost. Said plainly, to her face." Hint: "Refuse to leave until the lesson is taught
  to Viskra." Done log: "She knows the price now. 'Soul' and 'heart' are no longer interchangeable in this shop."
- Objective 2, "More talking than this forge has heard in years." Hint: "Stay for the aftermath." Active log: "That
  was more talking than this forge has heard in years." Done log: "The pub visits drop to almost never. Nobody
  mentions it."
- Scaffold p8 (unlock, opens once `viktor-002` is complete). TODO dialogue: the overview. **MAKER'S CALL:** "the relic
  that forces the lesson. The doc floats one of the 57 named weapons laid on his bench as a conversation-forcer. Pick
  it, then make this a Fetch."
- Scaffold p9 (objective 1). TODO dialogue: "Full history. True cost. Said plainly, to her face." Note: "He tells
  Viskra the full history and the true cost, and, if you will it, his own confession: what he started, what he
  stopped, what it took anyway."
- Scaffold p10 (objective 2). TODO dialogue: the objective text. After-effects: "Viskra knows the price and her finale
  changes shape. The pub visits drop to almost never."

### `viktor-004` "The New Way" (lv 90, tag ch4)

- Hint before it opens: blank.
- Overview: "If souls make steel great and the price is unpayable, then synthesize the essence without the sacrifice.
  With your components, Viktor distills the first Smith's Soulcrystal ever made without a death. The man who paid half
  his soul invents the version that costs none."
- Objective 0, "Synthesize the essence without the sacrifice. Reform, at a forge." Hint: "Hear Viktor's plan for the
  new way." Done log: "The plan is set; the list of components is exotic."
- Objective 1, "The components come from the far corners of the continent." Hint: "Fetch the late-zone exotics on
  Viktor's list." Done log: "Everything on the list, hauled home."
- Objective 2, "The first Smith's Soulcrystal ever made without a death." Hint: "Witness the first distillation."
  Active log: "The first \item[46] ever made without a death." Done log: "It works. The old way is obsolete."
- Objective 3, "Still profane. But a teacher." Hint: "Speak with the teacher the master became." Done log:
  "Soulcrystal synthesis unlocked, and named weapons can now be raised to new heights- the new way."
- Scaffold p11 (unlock, opens once `viktor-003` is complete). TODO dialogue: the overview.
- Scaffold p12 (objective 1). TODO dialogue: the objective text. **CONTENT NEEDED:** "the late-zone exotics list. Make
  this a Fetch once the bill is decided."
- Scaffold p13 (objective 2). TODO dialogue: the objective text. Note: "The man who paid half his soul invents the
  version that costs none."
- Scaffold p14 (objective 3). TODO dialogue: "Still profane. But a teacher." **REWARD NEEDED:** "named-weapon
  enhancement unlocks. The two-star and three-star recipes in config.crafting.json (unlock-recipes keys TBD), the only
  recipes that consume named weapons."
- Scaffold p15 (chain complete): "A teacher. Still profane. But a teacher. (Good-timeline Viskra beats are now
  available on her clone.)" Scaffold p16 (`viktor-004` missed): "THE TRAGEDY happened first... This clone and ev6
  should be unreachable once the closure state exists."
- **Reality check:** the recipes are built. CE197 "named weapons" (2026-11-21) holds the `unlock-recipes` for every
  ⭐⭐ and ⭐⭐⭐ weapon ("Viktor teaches every named weapon enhancement in The New Way (viktor-004)"), and nothing
  calls it yet. The "Smith's Soulcrystal" is in no database table, and the active log's `\item[46]` is Basic Paper,
  so it reads "The first Basic Paper ever made without a death."

**Markers on this line:** MAKER'S CALL x2 (p2, p8), CONTENT NEEDED x4 (p3, p6, p7, p12), REWARD NEEDED x2 (p4,
p14). No OFF-SITE. The TBD ledger lists the same picks (the three blueprints, the relic, the exotics and the
enhancement bills) and the race's plumbing: "data is ready, events are everything". `content-complete.md` carries the
shared box: "`viktor` and `viskra`: the race, its order tracking, the closure and Viktor's exit".

## 4. Settled

- **2026-08-14:** all four quests authored into `config.quest.json`, `missed` logs included. Quest data has no reward
  field, so rewards are granted by events.
- **2026-08-31:** `drunken-smith.md` put both named rungs (⭐⭐ and ⭐⭐⭐) at The New Way.
- **2026-09-10:** the social-link target moment, with this pair as its example: two character quests held at once,
  "No mechanic asks them to choose; the hesitation over the menu is the design working."
- **2026-11-20, his rule for every folk line:** "if you completed the prior quest, the next one is immediately
  available!"
- **2026-11-21, 16:07:** "viktor unlocks tier2 and 3 for weapons, while Millie unlocks tier2 and 3 for armors". Then
  at 16:47, "do all starred recipes demand food? They should. THEY SHOULD." The 63 named gear recipes were written at
  his "I love it / Commit it", with CE197 holding Viktor's unlock.
- **2026-11-22, 15:06, refinement:** "Refinement should be optional- not as a part of the main scenario. The game is
  not a crafting game, its a cooking game." So CE105 stays his optional mastery lesson, and sw70 stays his gate.
- **2026-11-23:** his bubble rule for every line: "almost no chat dialogue should be bubble-free (if there is a person
  contextually saying the text, it should bubble)".
- **2026-12-04:** his gate sorted "tied, keep", since it follows his shipped CE105 refining beat.

## 5. Open calls (each with a default he can veto)

1. **The three commissions (MAKER'S CALL, p2; CONTENT NEEDED, p3).** Which three blueprints he assigns. By the time
   sw70 is on, the player has already forged 24 unique blueprints, so a repeat of the starter shelf would be
   homework. Default: three pieces from three different weapon families, a tier above the starter shelf, checked as
   Fetch by weapon id and taken on delivery.
2. **The comic beats (CONTENT NEEDED, p6 and p7).** The "GOOD" note, the unlabeled diagram, six crumpled drafts and
   Jerald's shove. Default: the notes as narration boxes (no items), the shove as a move route from his forge to her
   counter at (8,4).
3. **The relic (MAKER'S CALL, p8).** Default: the doc's float, one ⭐ named weapon the player can find before
   chapter 4, as a Fetch; it is laid on the bench and handed back.
4. **The confession and the display sword.** "If the Maker wills it": what he started, what he stopped, what it took
   anyway, and whether the "probs a fake" sword on his wall is his half-soul. Default: he confesses to Viskra in
   `viktor-003`, and the display sword is never named as the vessel; the player who remembers Jerald's line gets it.
5. **The New Way's reward and the Soulcrystal (REWARD NEEDED, p14).** CE197 already holds the unlock, and the
   scaffold's note ("unlock-recipes keys TBD") predates it. Default: p14 runs CE197. The "Smith's Soulcrystal" exists
   only in the quest text, while the doc and his 11-21 call make the reward the ⭐⭐ and ⭐⭐⭐ recipes. Default: keep
   the Soulcrystal as the scene's name for what he distills, not an item, and fix the log's `\item[46]`, which reads
   "Basic Paper" in game.
6. **`viktor-001`'s after-effect (REWARD NEEDED, p4).** "blueprint scraps enter Metal Petal rotation; forge tier up".
   Default: a new tier of pages on the smithing study shelf, priced in the scraps it already takes.
7. **The race's closure.** One decision for both lines, on [viskra.md](viskra.md) call 6. On his side it costs the
   tragedy save the ⭐⭐ and ⭐⭐⭐ weapon recipes, since CE197 would never run. Default: as on her page.
8. **Where the pages live.** The clone (ev17) stands at (22,11), beside his forge spot at (21,12). Default: as with
   Mittens, keep the clone while writing and fold the pages into ev6 afterward.

## 6. Questions to open the sitting

- **Personality:** profane, crotchety, a perv by the duo's read, 178 and touchy about it, and one long careful speech
  that starts with a pause. Does the chain keep him profane to the last line ("Still profane. But a teacher.")?
- **Type:** communication, "Grading is not teaching". Is the comedy of the "GOOD" note and the shove the road into The
  Old Way's serious turn, and how serious does that turn get?
- **The duo:** they threatened him with a filthy sword or lied about naked women, and they never call him anything
  but "old man". Do they come to respect him, and is Jerald's shove the moment it shows?
- **His secret:** does Viktor ever say what he did, and to whom: Viskra, the duo, or nobody?
