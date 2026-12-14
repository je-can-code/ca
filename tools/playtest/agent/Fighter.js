//region Fighter
import Cartographer from './Cartographer.js';
import Eyes from './Eyes.js';
import Odds from './Odds.js';
import Slotter from './Slotter.js';
import Thumbs from './Thumbs.js';

/**
 * Decides who to hit and how to get into position to hit them.
 *
 * The first version of this is deliberately not clever: find the nearest thing that can die, stand where
 * the mainhand reaches it, face it, and press the button. It does not guard or use a skill, which makes how
 * it fares a fair measure of the game: if mashing Cross clears a room, that says something about the room.
 * Getting out of the way is not this part's job at all. {@link Reflexes} takes the controls for that, and
 * the fight simply picks up from wherever that left the character.
 *
 * Reach comes from the skill the mainhand actually holds, so one rule serves everybody. A direct skill
 * like Rupert's reaches as far as its proximity and finds its own target, so across a gap the bot just
 * stands on the near side and fires.
 */
class Fighter
{
  /**
   * How far away an enemy has to be before it can be ignored on the way past, in tiles.
   * @type {number}
   */
  static EngageRange = 6;

  /**
   * How much closer than the very limit of a direct skill to stand, given the target is moving.
   * @type {number}
   */
  static DirectReachMargin = 0.5;

  /**
   * How far the bot will walk to reach an enemy it only happened to pass near, in tiles. Something six
   * tiles away as the crow flies can be a long way round through a wall, and is nobody's problem yet.
   * @type {number}
   */
  static EngageWalk = 12;

  /**
   * How much nearer, in tiles, another enemy has to be before the bot turns from the one it is already fighting.
   * Two enemies at much the same distance otherwise trade places a frame at a time: a route round a wall can lead
   * away from the nearest and towards the next, and the bot spends the whole fight changing its mind instead of
   * swinging.
   * @type {number}
   */
  static SwitchMargin = 2;

  /**
   * How long an enemy with no way to it at all is left be, in frames, before it is looked at again. Long enough for
   * the ones that can be reached to get a look in, short enough that a door opening is noticed.
   * @type {number}
   */
  static UnreachableFrames = 600;

  /**
   * How close, in tiles, an enemy with no way to it has to be to count as pinning the bot, and so how far the bot
   * walks off to get out of its reach. It is past the engage range, and past the reach of the spit and lash attacks
   * the pilots were pinned by.
   * @type {number}
   */
  static PinnedRange = 8;

  /**
   * How long an enemy's attack reaching the duo keeps it counted as one that reaches them, in frames: a hit landed on
   * either of them, or an attack the reflexes had to step out of. An enemy walled off from them never reaches them at
   * all, however long it stays in a fight, so it never pins anything. Long enough to span one attack to the next.
   * @type {number}
   */
  static ReachMemory = 600;

  /**
   * The shortest reach any skill is taken to have, in tiles: the next tile over from the target, which is the
   * closest the bot can stand to anything.
   * @type {number}
   */
  static MinimumReach = 1;

  /**
   * How long a combat skill may be pressed with nothing to show for it, no cast under way and no cooldown started,
   * before its slot is left be and the mainhand gets its turn. It is long enough for a target picker to be answered
   * and a cast to wind up, in frames.
   * @type {number}
   */
  static CastPatience = 240;

  /**
   * How long a target picker may stay open before the bot backs out of it, in frames, since it holds the player still.
   * @type {number}
   */
  static PickerPatience = 120;

  /**
   * The slot the mainhand swings from, and the input that swings it.
   * @type {{slot: string, button: string}}
   */
  static Mainhand = { slot: 'Main', button: 'ok' };

  /**
   * The combat slots, each with the input that casts what it holds, in the order they are tried.
   * @type {{slot: string, button: string}[]}
   */
  static CombatButtons = [
    { slot: 'CombatSkill1', button: 'combat-skill-1' },
    { slot: 'CombatSkill2', button: 'combat-skill-2' },
    { slot: 'CombatSkill3', button: 'combat-skill-3' },
    { slot: 'CombatSkill4', button: 'combat-skill-4' },
  ];

  /**
   * How many frames a route to a moving target stays worth following before it gets worked out again.
   * @type {number}
   */
  static RouteLifetime = 20;

  /**
   * How many frames to spend turning to face a target before swinging anyway. Pressing into something
   * solid moves nothing, and an unmoved character does not turn.
   * @type {number}
   */
  static TurnPatience = 12;

  /**
   * How many frames a target within reach can go without losing health before something has gone wrong.
   * @type {number}
   */
  static StandoffFrames = 300;

  /**
   * How far past its reach a target still counts as a fight in progress, in tiles. A character pressed up
   * against something it cannot quite reach is as stuck as one swinging at nothing.
   * @type {number}
   */
  static StandoffMargin = 1;

  /**
   * How many tiles to walk away from a standoff.
   * @type {number}
   */
  static SidestepTiles = 3;

  /**
   * How many frames to spend walking away from a standoff.
   * @type {number}
   */
  static SidestepFrames = 45;

  /**
   * How close something the bot will not fight can come after it before it runs, in tiles.
   * @type {number}
   */
  static ChaseRange = 5;

  /**
   * How far away a chaser has to fall behind, in tiles, before the chase counts as over. Twice the range that
   * starts one, so that a chaser stopping to swing, or losing a step, does not end it on that frame.
   * @type {number}
   */
  static ChaseLostRange = 10;

  /**
   * How near an enemy the bot will not fight has to be, in tiles, for routes to give it a berth. Further away than
   * that it is not in the way of anything being walked to yet, and sizing up the whole map would only crowd the
   * journal.
   * @type {number}
   */
  static ThreatRange = 8;

  /**
   * The hands doing the pressing.
   * @type {Thumbs}
   */
  #thumbs;

  /**
   * What decides which enemies are worth a fight.
   * @type {Odds}
   */
  #odds;

  /**
   * The legs getting into position.
   * @type {Walker}
   */
  #walker;

  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * How much of a melee skill's radius to count on.
   * @type {number}
   */
  #meleeReachShare;

  /**
   * The enemy currently being fought.
   * @type {JABS_Battler|null}
   */
  #foe = null;

  /**
   * The enemies with no way to them, each with the frame until which it is left be.
   * @type {Map<JABS_Battler, number>}
   */
  #unreachableUntil = new Map();

  /**
   * The names of whatever last pinned the bot, which says when a new pin starts, for the journal.
   * @type {string}
   */
  #pinnedBy = '';

  /**
   * The frame the bot was last walking out of a pin, so the same pin coming and going is not news.
   * @type {number}
   */
  #pinnedAt = 0;

  /**
   * The frame each enemy's attacks last reached the duo, by the enemy's battler.
   * @type {Map<Game_Battler, number>}
   */
  #reachedAt = new Map();

  /**
   * Whether the run's first fight has started, which is the one moment the duo's health gets written down.
   * @type {boolean}
   */
  #hasFought = false;

  /**
   * The combat skill being pressed, since when, and when last, so a press the game never answers can be noticed.
   * @type {{slot: string, since: number, lastFrame: number}|null}
   */
  #pendingCast = null;

  /**
   * The frame each combat slot that would not fire is left be until, by slot.
   * @type {Map<string, number>}
   */
  #mutedUntil = new Map();

  /**
   * The frame the open target picker opened on, or -1 while none is open.
   * @type {number}
   */
  #pickingSince = -1;

  /**
   * How many frames the way out of reach has been followed.
   * @type {number}
   */
  #retreatAge = 0;

  /**
   * How many frames the current route has been followed.
   * @type {number}
   */
  #routeAge = 0;

  /**
   * How many frames have been spent trying to turn to face the target.
   * @type {number}
   */
  #turningFor = 0;

  /**
   * How many enemies have fallen to the bot.
   * @type {number}
   */
  #kills = 0;

  /**
   * The target's health at the last look.
   * @type {number}
   */
  #foeHealth = 0;

  /**
   * The frame the target last lost any health.
   * @type {number}
   */
  #lastHitFrame = 0;

  /**
   * How many frames of walking away are left.
   * @type {number}
   */
  #sidesteppingFor = 0;

  /**
   * The last frame this fought, which shows when something else has had the controls in between.
   * @type {number}
   */
  #lastFrame = 0;

  /**
   * The enemy the bot will not fight that is coming after it, held from the moment it gives chase until the chase
   * is over, or null with nothing coming.
   * @type {JABS_Battler|null}
   */
  #chaser = null;

  /**
   * @param {Thumbs} thumbs The hands doing the pressing.
   * @param {Walker} walker The legs getting into position.
   * @param {Journal} journal Where lines go.
   * @param {number} meleeReachShare How much of a melee skill's radius to count on.
   * @param {Odds} odds What decides which enemies are worth a fight.
   */
  constructor(thumbs, walker, journal, meleeReachShare, odds)
  {
    this.#thumbs = thumbs;
    this.#walker = walker;
    this.#journal = journal;
    this.#meleeReachShare = meleeReachShare;
    this.#odds = odds;
  }

  /**
   * Lets go of whoever was being fought when the map changes under the bot. A battler that went away with its
   * map, or with a game over's reload, was never beaten, so it must never be counted as a kill.
   */
  onMapEntered()
  {
    this.#foe = null;
    this.#unreachableUntil.clear();
    this.#reachedAt.clear();
    this.#chaser = null;
    this.#routeAge = 0;
    this.#sidesteppingFor = 0;
  }

  /**
   * Keeps track of what is coming after the bot. An enemy it will not fight starts a chase by having picked a fight
   * with the party, being on the move, and getting close; the chase then lasts until that enemy disengages, dies or
   * falls well behind, so a chaser pausing to swing does not read as the chase being over. A plant that bites
   * whatever walks past picks fights too, but it never moves, so it gets walked around instead of run from.
   * @returns {JABS_Battler|null} The chaser, or null if nothing is coming after it.
   */
  trackChaser()
  {
    const me = $jabsEngine.getPlayer1();

    // a chase already on carries on for as long as that enemy keeps it up.
    if (this.#chaser !== null && this.#isStillChasing(me, this.#chaser)) return this.#chaser;

    const [ chaser ] = this.#foesOf(me)
      .filter(foe => foe.isEngaged() && foe.getCharacter()
        .isMoving())
      .filter(foe => this.#distanceTo(me, foe) <= Fighter.ChaseRange && this.#odds.judge(foe) === false)
      .sort((left, right) => this.#distanceTo(me, left) - this.#distanceTo(me, right));

    this.#chaser = chaser ?? null;

    return this.#chaser;
  }

  /**
   * Determines whether an enemy that gave chase is still at it: still on the map and alive, still engaged with the
   * party, and not fallen too far behind.
   * @param {JABS_Battler} me The battler being played.
   * @param {JABS_Battler} chaser The enemy that gave chase.
   * @returns {boolean}
   */
  #isStillChasing(me, chaser)
  {
    // dead or gone, it is chasing nobody.
    if (this.#foesOf(me)
      .includes(chaser) === false) return false;

    // given up on the party, it is just an enemy again.
    if (chaser.isEngaged() === false) return false;

    return this.#distanceTo(me, chaser) <= Fighter.ChaseLostRange;
  }

  /**
   * Gathers where every nearby enemy the bot will not fight stands, chasing or not, for routes to give a berth to.
   * Walking round them is how a player keeps going the way they want past something they cannot beat.
   * @returns {{x: number, y: number, distance: number}[]}
   */
  threats()
  {
    const me = $jabsEngine.getPlayer1();

    return this.#foesOf(me)
      .filter(foe => this.#distanceTo(me, foe) <= Fighter.ThreatRange && this.#odds.judge(foe) === false)
      .map(foe => ({ x: foe.getX(), y: foe.getY(), distance: this.#distanceTo(me, foe) }));
  }

  /**
   * Determines whether an enemy was found to have no way to it, and is still being left be for it.
   * @param {JABS_Battler} foe The enemy to ask about.
   * @returns {boolean}
   */
  isUnreachable(foe)
  {
    return (this.#unreachableUntil.get(foe) ?? 0) > Graphics.frameCount;
  }

  /**
   * Determines whether an enemy is one the bot has no fight with: one found to have no way to it, or one sized up as
   * too far over the party. It asks nothing new of the odds, so an enemy not sized up yet has not been turned down.
   * @param {JABS_Battler} foe The enemy to ask about.
   * @returns {boolean}
   */
  isLeftUnfought(foe)
  {
    return this.isUnreachable(foe) || this.#odds.isRefused(foe);
  }

  /**
   * Notes an enemy's attack reaching the duo: a hit that landed on either of them, or one the reflexes stepped out of.
   * @param {Game_Battler} battler The attacker.
   */
  noteReach(battler)
  {
    this.#reachedAt.set(battler, Graphics.frameCount);
  }

  /**
   * Determines whether an enemy's attacks have reached the duo lately.
   * @param {JABS_Battler} foe The enemy to ask about.
   * @returns {boolean}
   */
  #isReaching(foe)
  {
    const lastReach = this.#reachedAt.get(foe.getBattler()) ?? -Fighter.ReachMemory;

    return Graphics.frameCount - lastReach < Fighter.ReachMemory;
  }

  /**
   * Answers a target picker. With J-ABS-Targeting, a skill tagged as targeted opens one when pressed, and holds the
   * player still until a target is committed. The bot takes the target the picker offers first: the candidate it
   * selects for a skill that locks on, and the caster's own spot for one aimed freely, which is fine because the bot
   * only presses a skill like that with the target already inside its radius. A picker that will not close gets
   * backed out of.
   * @returns {boolean} True if a picker is open this frame.
   */
  confirmTarget()
  {
    // the picker is an extension, and a game without it never opens one.
    if (globalThis.JABS_TargetingManager === undefined || JABS_TargetingManager.isActive() === false)
    {
      this.#pickingSince = -1;
      return false;
    }

    if (this.#pickingSince === -1) this.#pickingSince = Graphics.frameCount;

    const isPatient = Graphics.frameCount - this.#pickingSince < Fighter.PickerPatience;
    this.#thumbs.tap(isPatient ? 'ok' : 'cancel');

    return true;
  }

  /**
   * Walks out of reach of whatever has the bot pinned: an enemy in a fight with it that it will not fight, for having
   * no way to it or for being too far over the party, whose attacks are reaching the duo, and close enough to keep at
   * it. There is nothing to do about such an enemy but leave, since stepping out of its every attack wins nothing, and
   * a partner down stays down for as long as the fight goes on. An enemy whose attacks never reach the duo pins
   * nothing, however engaged it is: one walled in behind the very gate the bot is there to break is the usual case.
   * @returns {boolean} True if it is walking away this frame.
   */
  stepOutOfReach()
  {
    const me = $jabsEngine.getPlayer1();
    const pinning = this.#foesOf(me)
      .filter(foe => foe.isEngaged()
        && this.isLeftUnfought(foe)
        && this.#isReaching(foe)
        && this.#distanceTo(me, foe) < Fighter.PinnedRange);

    // a fight it can have comes first, since walking off would only leave that enemy hitting its back as well.
    const canFightBack = this.#foesOf(me)
      .some(foe => foe.isEngaged()
        && this.isUnreachable(foe) === false
        && this.#distanceTo(me, foe) <= Fighter.EngageRange
        && this.#odds.judge(foe));

    if (pinning.length === 0 || canFightBack)
    {
      this.#retreatAge = 0;
      return false;
    }

    // a fresh way out every so often, since whatever pins it may move as the bot does.
    this.#retreatAge += 1;
    if (this.#retreatAge >= Fighter.RouteLifetime || this.#retreatAge === 1)
    {
      this.#retreatAge = 1;

      const route = this.#routeOutOfReach(me, pinning);
      if (route === null)
      {
        this.#retreatAge = 0;
        return false;
      }

      // a new pin gets a line; every step of the walk away does not, and neither does the same pin coming and going
      // as the bot crosses back and forth over the edge of its reach.
      const names = pinning.map(foe => foe.getBattler()
        .name())
        .join(', ');
      const isNews = names !== this.#pinnedBy || Graphics.frameCount - this.#pinnedAt >= Fighter.UnreachableFrames;
      if (isNews) this.#journal.note(`steps out of reach of: ${names}, with no way to fight back`);

      this.#pinnedBy = names;
      this.#pinnedAt = Graphics.frameCount;
      this.#walker.follow(route);
    }

    this.#walker.step();

    return true;
  }

  /**
   * Gets how many enemies have been finished off so far.
   * @returns {number}
   */
  kills()
  {
    return this.#kills;
  }

  /**
   * Gathers everything on the map worth fighting. Inanimate things are scenery with a health bar as far
   * as this is concerned: a fire orb in a corridor is something to walk past.
   * @param {JABS_Battler} me The battler being played.
   * @returns {JABS_Battler[]}
   */
  #foesOf(me)
  {
    return JABS_AiManager.getOpposingBattlers(me)
      .filter(foe => Odds.isFightable(foe));
  }

  /**
   * Measures the straight line between the battler being played and another.
   * @param {JABS_Battler} me The battler being played.
   * @param {JABS_Battler} foe The other battler.
   * @returns {number} The distance, in tiles.
   */
  #distanceTo(me, foe)
  {
    return Math.hypot(foe.getX() - me.getX(), foe.getY() - me.getY());
  }

  /**
   * Finds the skill the mainhand holds right now.
   * @param {JABS_Battler} me The battler being played.
   * @returns {RPG_Skill}
   */
  #mainhandSkillOf(me)
  {
    return me.getSkill(me.getSkillIdForAction(JABS_Button.Mainhand));
  }

  /**
   * Works out how far away a target can be and still get hit by a skill. It is never less than the next tile over:
   * the flood counts the target's own tile as taken, so a shorter reach could never be walked into, and every enemy
   * would look like one with no way to it. A bolt's radius can be well under a tile: the one a wizard's rod fires is
   * 0.4.
   * @param {RPG_Skill} skill The skill being used.
   * @returns {number} The reach, in tiles.
   */
  #reachOf(skill)
  {
    const reach = skill.jabsDirect
      ? skill.jabsProximity - Fighter.DirectReachMargin
      : skill.jabsRadius * this.#meleeReachShare;

    return Math.max(Fighter.MinimumReach, reach);
  }

  /**
   * Finds the direction that faces a target.
   * @param {JABS_Battler} me The battler being played.
   * @param {JABS_Battler} foe The target.
   * @returns {number} One of the engine's four directions.
   */
  #directionTo(me, foe)
  {
    const gapX = foe.getX() - me.getX();
    const gapY = foe.getY() - me.getY();

    if (Math.abs(gapX) > Math.abs(gapY)) return gapX > 0 ? 6 : 4;

    return gapY > 0 ? 2 : 8;
  }

  /**
   * Casts the first combat skill that does harm, reaches the target, has cooled down, and can be paid for, the way a
   * player leads with the big hit and swings the mainhand while it cools down. Skills that only help are left to a
   * player who knows when they are worth it.
   * @param {JABS_Battler} me The battler being played.
   * @param {JABS_Battler} foe The target.
   * @param {number} distance How far away the target is, in tiles.
   * @returns {boolean} True if a skill is being used on the target this frame.
   */
  #castSkill(me, foe, distance)
  {
    const actor = me.getBattler();
    const now = Graphics.frameCount;
    const skillIn = input => me.getSkill(actor.getEquippedSkillId(input.slot));

    // a press that took, its skill now cooling down, is done with.
    const pending = this.#pendingCast;
    if (pending !== null && me.isSkillTypeCooldownReady(pending.slot) === false) this.#pendingCast = null;

    // an empty slot holds skill 0, which is nothing to cast, and a slot that would not fire is left be for a while.
    const ready = Fighter.CombatButtons
      .filter(input => actor.getEquippedSkillId(input.slot) !== 0)
      .filter(input => (this.#mutedUntil.get(input.slot) ?? 0) <= now)
      .find(input =>
      {
        const skill = skillIn(input);
        return Slotter.isHarmful(skill)
          && distance <= this.#reachOf(skill)
          && me.isSkillTypeCooldownReady(input.slot)
          && actor.canPaySkillCost(skill);
      });

    if (ready === undefined) return false;

    const skill = skillIn(ready);
    if (this.#timePress(me, foe, skill, ready)) return false;

    this.#strike(me, foe, skill, ready);

    return true;
  }

  /**
   * Keeps the clock on pressing a combat skill, and gives its slot up for a while once the game has gone too long
   * without answering. A cast under way or a cooldown started is an answer; anything else, pressed for long enough,
   * means the press is going nowhere, and the mainhand would do more.
   * @param {JABS_Battler} me The battler being played.
   * @param {JABS_Battler} foe The target.
   * @param {RPG_Skill} skill The skill being pressed.
   * @param {{slot: string, button: string}} input The slot it sits in, and the input that uses it.
   * @returns {boolean} True if the slot has just been given up on.
   */
  #timePress(me, foe, skill, input)
  {
    const now = Graphics.frameCount;
    const pending = this.#pendingCast;

    // the same press carries on through short gaps, such as the frames a target picker is open.
    const isSamePress = pending !== null
      && pending.slot === input.slot
      && now - pending.lastFrame <= Fighter.CastPatience;

    // the first press of a cast gets a line; the presses after it, while the game answers, do not.
    if (isSamePress === false)
    {
      const target = foe.getBattler()
        .name();
      this.#journal.note(`casts ${skill.name} from ${input.slot} at ${target}`);
      this.#pendingCast = { slot: input.slot, since: now, lastFrame: now };
      return false;
    }

    this.#pendingCast = { ...pending, lastFrame: now };
    if (now - pending.since < Fighter.CastPatience || me.isCastingOrChanneling()) return false;

    this.#pendingCast = null;
    this.#mutedUntil.set(input.slot, now + Fighter.UnreachableFrames);
    this.#journal.complain('a combat skill does nothing when pressed', `${skill.name} from ${input.slot}`);

    return true;
  }

  /**
   * Takes a swing or casts a skill, turning to face the target first if the skill cares about facing.
   * @param {JABS_Battler} me The battler being played.
   * @param {JABS_Battler} foe The target.
   * @param {RPG_Skill} skill The skill being used.
   * @param {{slot: string, button: string}} input The slot the skill sits in, and the input that uses it.
   */
  #strike(me, foe, skill, input)
  {
    const wanted = this.#directionTo(me, foe);
    const isFacing = me.getCharacter()
      .direction() === wanted;

    // a direct skill finds its own target, so which way the caster looks makes no difference.
    if (skill.jabsDirect === false && isFacing === false && this.#turningFor < Fighter.TurnPatience)
    {
      this.#turningFor += 1;
      this.#thumbs.hold(Thumbs.DirectionButtons[wanted]);
      return;
    }

    this.#turningFor = 0;

    // pressing during a cast or a cooldown does nothing except make the journal lie.
    if (me.isCastingOrChanneling() || me.isSkillTypeCooldownReady(input.slot) === false) return;

    // the game will not swing with a pedestrian in front of it, so it pays to notice who it thinks that is.
    const refusedBy = Eyes.whatRefusesTheSwing(me);
    if (refusedBy !== '') this.#journal.complain('swing refused by event', refusedBy);

    this.#thumbs.tap(input.button);
  }

  /**
   * Notices a fight that has stopped going anywhere, which is a target within reach that has not lost
   * any health in a long while.
   * @param {JABS_Battler} foe The target.
   * @returns {boolean} True if it is time to try something else.
   */
  #isStandoff(foe)
  {
    const { hp } = foe.getBattler();

    if (hp !== this.#foeHealth)
    {
      this.#foeHealth = hp;
      this.#lastHitFrame = Graphics.frameCount;
    }

    return Graphics.frameCount - this.#lastHitFrame >= Fighter.StandoffFrames;
  }

  /**
   * Starts walking away from a target, to the tile a few steps off that puts the most room between them.
   * It is what a person does when their swings stop landing, and being somewhere else clears up whatever
   * was in the way, whether or not anybody knows what that was.
   * @param {JABS_Battler} me The battler being played.
   * @param {JABS_Battler} foe The target.
   */
  #sidestep(me, foe)
  {
    const field = Cartographer.floodFrom(me.getCharacter());
    let best = null;
    let bestRoom = -1;

    field.forEach(tile =>
    {
      const room = Math.hypot(tile.x - foe.getX(), tile.y - foe.getY());
      if (tile.distance <= Fighter.SidestepTiles && room > bestRoom)
      {
        best = tile;
        bestRoom = room;
      }
    });

    this.#journal.note(`standoff with ${foe.getBattler().name()}, stepping away. ${Eyes.fight(me, foe)}`);
    this.#walker.follow(Cartographer.routeTo(best));
    this.#sidesteppingFor = Fighter.SidestepFrames;
    this.#lastHitFrame = Graphics.frameCount;
  }

  /**
   * Finds the closest tile a target can be hit from, by walking distance rather than as the crow flies.
   * That is the whole trick with a target across a gap: the near side of the gap is simply the closest
   * tile within reach. Nothing here has to know there is a gap at all.
   * @param {JABS_Battler} me The battler being played.
   * @param {JABS_Battler} foe The target.
   * @param {number} reach The reach of the mainhand, in tiles.
   * @returns {{x: number, y: number}[]|null} The route to get there, or null if nowhere reaches.
   */
  #routeWithinReach(me, foe, reach)
  {
    return this.#routeToNearest(me, tile => Math.hypot(tile.x - foe.getX(), tile.y - foe.getY()) <= reach);
  }

  /**
   * Finds the way out of reach of everything pinning the bot: the closest tile, by walking distance, at least the
   * pinned range from each of them.
   * @param {JABS_Battler} me The battler being played.
   * @param {JABS_Battler[]} pinning The enemies pinning it.
   * @returns {{x: number, y: number}[]|null} The route to get there, or null if nowhere in reach is far enough.
   */
  #routeOutOfReach(me, pinning)
  {
    return this.#routeToNearest(me, tile => pinning
      .every(foe => Math.hypot(tile.x - foe.getX(), tile.y - foe.getY()) >= Fighter.PinnedRange));
  }

  /**
   * Finds the route to the closest tile, by walking distance, that a test picks out.
   * @param {JABS_Battler} me The battler being played.
   * @param {function({x: number, y: number}): boolean} isWanted Picks out the tiles worth walking to.
   * @returns {{x: number, y: number}[]|null} The route to get there, or null if no tile in reach is wanted.
   */
  #routeToNearest(me, isWanted)
  {
    const field = Cartographer.floodFrom(me.getCharacter());
    let best = null;

    field.forEach(tile =>
    {
      if (isWanted(tile) && (best === null || tile.distance < best.distance)) best = tile;
    });

    return best === null ? null : Cartographer.routeTo(best);
  }

  /**
   * Walks towards a target for a frame.
   * @param {JABS_Battler} me The battler being played.
   * @param {JABS_Battler} foe The target.
   * @param {number} reach The reach of the mainhand, in tiles.
   * @param {number} maxWalk The longest walk worth taking, in tiles.
   * @returns {boolean} True if there is a way to get within reach.
   */
  #close(me, foe, reach, maxWalk)
  {
    this.#routeAge += 1;

    if (this.#routeAge >= Fighter.RouteLifetime || this.#routeAge === 1)
    {
      this.#routeAge = 1;

      const route = this.#routeWithinReach(me, foe, reach);
      if (route === null || route.length > maxWalk)
      {
        // nothing was decided on, so the next look at this fight has to start from scratch.
        this.#routeAge = 0;

        // one with no way to it at all is left be for a while, so the nearest enemy behind a wall or a shut door
        // never keeps the bot from the ones it can reach.
        if (route === null) this.#unreachableUntil.set(foe, Graphics.frameCount + Fighter.UnreachableFrames);

        return false;
      }

      // already on the closest tile there is, so the rest of the way is a walk straight at them.
      this.#walker.follow(route.length === 0 ? [ { x: foe.getX(), y: foe.getY() } ] : route);
    }

    this.#walker.step();

    return true;
  }

  /**
   * Keeps count of the enemy being fought going down.
   */
  #countKill()
  {
    if (this.#foe === null || this.#foe.isDead() === false) return;

    this.#kills += 1;
    this.#journal.note(`defeats: ${this.#foe.getBattler().name()}`);
    this.#foe = null;
  }

  /**
   * Picks who to fight from the enemies near enough: the nearest, unless the one already being fought is within
   * the switch margin of it, in which case the bot keeps at the fight it is in.
   * @param {{foe: JABS_Battler, distance: number}[]} nearby The enemies near enough, nearest first.
   * @returns {{foe: JABS_Battler, distance: number}}
   */
  #pick(nearby)
  {
    const [ nearest ] = nearby;
    const current = nearby.find(({ foe }) => foe === this.#foe);
    if (current === undefined) return nearest;

    return current.distance - nearest.distance < Fighter.SwitchMargin ? current : nearest;
  }

  /**
   * Writes down the start of a new fight.
   * @param {JABS_Battler} foe The enemy being fought now.
   */
  #trackFoe(foe)
  {
    if (foe === this.#foe) return;

    // the run's first fight says how the duo stood going into it, one look at their health at a moment that is known.
    if (this.#hasFought === false) this.#noteFirstFight();

    const { hp } = foe.getBattler();
    this.#journal.note(`fights: ${foe.getBattler().name()} (${hp} hp)`);

    this.#foe = foe;
    this.#routeAge = 0;
    this.#turningFor = 0;
    this.#foeHealth = hp;
    this.#lastHitFrame = Graphics.frameCount;
  }

  /**
   * Writes down the health of everyone in the party as the run's first fight starts, so a fall soon after it can be
   * read against where each of them started from.
   */
  #noteFirstFight()
  {
    this.#hasFought = true;

    const health = $gameParty.members()
      .map(member => `${member.name()} ${member.hp}/${member.mhp}`)
      .join(', ');
    this.#journal.note(`first fight, with ${health}`);
  }

  /**
   * Fights for a frame.
   * @param {number} range How far out to look for somebody to fight.
   * @param {number} maxWalk The longest walk worth taking to reach them, in tiles.
   * @param {number[]} eventIds The events whose foes alone are worth fighting, or none for any foe.
   * @returns {boolean} True if there was somebody to fight, and a way of reaching them.
   */
  #fight(range, maxWalk, eventIds = [])
  {
    // somebody else had the controls, so wherever the route was, the player no longer is.
    if (Graphics.frameCount - this.#lastFrame > 1)
    {
      this.#routeAge = 0;
      this.#sidesteppingFor = 0;
    }

    this.#lastFrame = Graphics.frameCount;
    this.#countKill();

    const me = $jabsEngine.getPlayer1();
    const nearby = this.#foesOf(me)
      .map(foe => ({ foe, distance: this.#distanceTo(me, foe) }))
      .filter(({ distance }) => distance <= range)
      // a hunt for particular foes leaves every other one to the engage range, should it come close.
      .filter(({ foe }) => eventIds.length === 0 || eventIds.includes(foe.getCharacter().eventId()))
      // anything too far over the party gets walked past, and is sized up the first time it comes near.
      .filter(({ foe }) => this.#odds.judge(foe))
      // and anything found to have no way to it gets left be for a while.
      .filter(({ foe }) => this.isUnreachable(foe) === false)
      .sort((left, right) => left.distance - right.distance);

    if (nearby.length === 0) return false;

    const { foe, distance } = this.#pick(nearby);
    this.#trackFoe(foe);

    const skill = this.#mainhandSkillOf(me);
    const reach = this.#reachOf(skill);

    if (this.#sidesteppingFor > 0)
    {
      this.#sidesteppingFor -= 1;
      this.#walker.step();
      return true;
    }

    // the clock on a standoff only runs while the two of them are actually in each other's face.
    if (distance > reach + Fighter.StandoffMargin) this.#lastHitFrame = Graphics.frameCount;

    if (this.#isStandoff(foe))
    {
      this.#sidestep(me, foe);
      return true;
    }

    // whatever the assign screen slotted gets a turn before the mainhand does.
    if (this.#castSkill(me, foe, distance)) return true;

    if (distance <= reach)
    {
      this.#strike(me, foe, skill, Fighter.Mainhand);
      return true;
    }

    return this.#close(me, foe, reach, maxWalk);
  }

  /**
   * Fights whatever has come too close to walk past.
   * @returns {boolean} True if a fight took this frame.
   */
  engage()
  {
    return this.#fight(Fighter.EngageRange, Fighter.EngageWalk);
  }

  /**
   * Goes looking for everything left alive on the map, or only for the foes of some events. Some rooms do not open
   * until the last thing in them is dead, and this is what the bot falls back on once it has run out of doors to try;
   * a floor that opens on a count of particular foes is hunted for those alone.
   * @param {number[]} eventIds The events whose foes alone are hunted, or none to hunt everything.
   * @returns {boolean} True if there was somebody to hunt.
   */
  hunt(eventIds = [])
  {
    return this.#fight(Infinity, Infinity, eventIds);
  }
}

export default Fighter;
//endregion Fighter
