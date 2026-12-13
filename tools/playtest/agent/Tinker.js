//region Tinker
import Cartographer from './Cartographer.js';
import Thumbs from './Thumbs.js';

/**
 * Uses the field tools on the gates only they open: the Ukelele, the Time Bomb, the Snake Rope and the rest.
 *
 * A tool gate is an invincible J-ABS enemy that never moves. A wall gate, a Spire or a Suspicious Crack, stands in a
 * way and only takes damage of the elements its `<strictElements>` name, so it falls to the tool whose skill deals one
 * of them. A Durable Post stands in nobody's way: it waits across a gap carrying a `<gapCloseTarget>`, and the tool
 * whose skill carries the matching `<gapClose>` pulls whoever uses it over to the post. Both halves are read from the
 * game's own data, the way the map atlas reads them, so a new gate or a renamed tool needs nothing from the bot.
 *
 * Using one is what a player does: walk up to it, face it, put the right tool in the tool slot and press the tool
 * button until it gives. The slot is filled directly, the way the build wears gear, and everything else goes through
 * the controller.
 */
class Tinker
{
  /**
   * How far the Snake Rope reaches, in tiles, straight along a row or a column: the widest crossing a shipped dungeon
   * asks of it, and the reach the map atlas measures with too.
   * @type {number}
   */
  static RopeReach = 8;

  /**
   * How many times a tool gets used on one gate before the gate is given up on.
   * @type {number}
   */
  static UseLimit = 8;

  /**
   * How long to watch each use work, in frames, before using the tool again. A bomb takes five seconds to go off, so
   * a gate that needs one sees a few placed before the first goes up, which costs nothing.
   * @type {number}
   */
  static WatchFrames = 60;

  /**
   * How close to a post the player has to be to count as having been pulled across to it, in tiles.
   * @type {number}
   */
  static PulledRadius = 0.75;

  /**
   * How long a gate whose walk got stuck is left be before it gets tried again, in frames. Whatever stood in the way
   * may well have moved off, died or been walked out of by then, and nothing else may come along to clear it: a life
   * with no reload, no new map and no field work keeps a give-up for good otherwise.
   * @type {number}
   */
  static StalledRetryFrames = 3600;

  /**
   * The hands doing the pressing.
   * @type {Thumbs}
   */
  #thumbs;

  /**
   * The legs, kept apart from every other part's, so that no walk gets taken over halfway.
   * @type {Walker}
   */
  #walker;

  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * Called whenever a gate gives way or a gap is crossed, both of which open ground nobody has looked at yet.
   * @type {function(): void}
   */
  #onChange;

  /**
   * The gate being worked on, or null when there is none.
   * @type {object|null}
   */
  #job = null;

  /**
   * The gates given up on for now, as "mapId:eventId", each with the frame its give-up lapses on. A give-up lasts only
   * as long as what caused it: the next arrival on the map forgets it, a reload's included, and so does any field work
   * or switch that changes the map, since a gate giving way can open the spot another is used from. A walk that got
   * stuck lapses sooner still, after {@link Tinker.StalledRetryFrames}.
   * @type {Map<string, number>}
   */
  #givenUp = new Map();

  /**
   * The posts pulled to since arriving on this map, by event id. Each is crossed to once a visit, so two posts facing
   * each other across a gap never bounce the party back and forth between them.
   * @type {Set<number>}
   */
  #pulledTo = new Set();

  /**
   * The frame the last turn ran on, which tells a walk carrying straight on from one something else interrupted.
   * @type {number}
   */
  #lastFrame = 0;

  /**
   * Every gate worked on, and how it went, for the report.
   * @type {{map: number, event: number, gate: string, tool: string, uses: number, outcome: string}[]}
   */
  #log = [];

  /**
   * The gates a zone's know-how names as the ones that matter, a map at a time. On a map with a listing only those
   * get a tool; a map without one has every gate in reach worked on, nearest first. A listing earns its place where
   * a map holds more gates than the way on needs, some of them in among monsters, since no flood can tell which
   * gates open a way when it takes two of them broken together to open one.
   * @type {{map: number, events: number[]}[]}
   */
  #knownGates;

  /**
   * @param {Thumbs} thumbs The hands doing the pressing.
   * @param {Walker} walker The legs, its own.
   * @param {Journal} journal Where lines go.
   * @param {function(): void} onChange Called whenever a gate gives way or a gap is crossed.
   * @param {{map: number, events: number[]}[]} knownGates The gates that matter, for each map that has a listing.
   */
  constructor(thumbs, walker, journal, onChange, knownGates)
  {
    this.#thumbs = thumbs;
    this.#walker = walker;
    this.#journal = journal;
    this.#onChange = onChange;
    this.#knownGates = knownGates;
  }

  /**
   * Drops whatever was being worked on, since it was on the map just left.
   */
  onMapEntered()
  {
    this.#job = null;
    this.#pulledTo.clear();

    // every arrival looks at the map's gates afresh, and a game over's reload arrives like any other.
    this.#forgetGiveUps();
  }

  /**
   * Looks at the map's gates afresh once something has changed it, since a gate giving way can open the spot another
   * one is used from.
   */
  onWorldChanged()
  {
    this.#forgetGiveUps();
  }

  /**
   * Forgets the gates given up on for the map the party is on, so each of them gets tried again.
   */
  #forgetGiveUps()
  {
    const prefix = `${$gameMap.mapId()}:`;

    Array.from(this.#givenUp.keys())
      .filter(key => key.startsWith(prefix))
      .forEach(key => this.#givenUp.delete(key));
  }

  /**
   * Determines whether a gate is given up on right now: given up on, and not lapsed yet.
   * @param {Game_Event} event The gate's event.
   * @returns {boolean}
   */
  #isGivenUp(event)
  {
    const lapsesOn = this.#givenUp.get(this.#keyOf(event)) ?? 0;

    return lapsesOn > Graphics.frameCount;
  }

  /**
   * Gets every gate worked on and how it went.
   * @returns {{map: number, event: number, gate: string, tool: string, uses: number, outcome: string}[]}
   */
  report()
  {
    return this.#log;
  }

  /**
   * Works a gate for one frame, picking the nearest one there is a tool for if none is being worked on.
   * @returns {boolean} True if there was a gate to work on.
   */
  update()
  {
    const wasInterrupted = Graphics.frameCount - this.#lastFrame > 1;
    this.#lastFrame = Graphics.frameCount;

    if (this.#job === null) this.#job = this.#nextJob();
    if (this.#job === null) return false;

    // something else had the controller since the last turn, so the walk is worked out again from wherever the party
    // got to, and the facing checked again. a use already under way just carries on being watched.
    if (wasInterrupted && this.#job.phase !== 'watching')
    {
      this.#job.phase = 'walking';
      this.#job.isRouted = false;
    }

    return this.#work(this.#job);
  }

  /**
   * Takes the gate one step further: there, facing it, using the tool, and watching it work.
   * @param {object} job The gate being worked on.
   * @returns {boolean} True while there is still a gate being worked on.
   */
  #work(job)
  {
    // the gate fell or the pull landed while the controller was elsewhere, which is every bit as good.
    if (this.#isDone(job)) return this.#succeed(job);

    if (job.phase === 'walking') return this.#walk(job);
    if (job.phase === 'facing') return this.#face(job);
    if (job.phase === 'using') return this.#use(job);

    return this.#watch(job);
  }

  /**
   * Walks to the tile the tool gets used from.
   * @param {object} job The gate being worked on.
   * @returns {boolean} True while there is still a gate being worked on.
   */
  #walk(job)
  {
    if (job.isRouted === false && this.#setOff(job) === false)
    {
      return this.#giveUp(job, 'there is no way to the spot it gets used from', Infinity);
    }

    const state = this.#walker.step();
    if (state === 'stalled') return this.#giveUp(job, 'the walk to it got stuck', Tinker.StalledRetryFrames);
    if (state === 'arrived') job.phase = 'facing';

    return true;
  }

  /**
   * Works out the walk to the tile the tool gets used from, from wherever the party stands now.
   * @param {object} job The gate being worked on.
   * @returns {boolean} True if there is a way there.
   */
  #setOff(job)
  {
    const field = Cartographer.floodFrom($gamePlayer);
    const tile = field.get(Cartographer.keyOf(job.stand.x, job.stand.y));
    if (tile === undefined) return false;

    this.#walker.follow(Cartographer.routeTo(tile));
    job.isRouted = true;

    return true;
  }

  /**
   * Turns to face the gate. Pushing toward something solid turns a character to face it without moving it, and
   * pushing toward open ground turns it on the first frame of the step.
   * @param {object} job The gate being worked on.
   * @returns {boolean} Always true: there is still a gate being worked on.
   */
  #face(job)
  {
    if ($gamePlayer.direction() === job.facing)
    {
      job.phase = 'using';
      return true;
    }

    this.#thumbs.hold(Thumbs.DirectionButtons[job.facing]);

    return true;
  }

  /**
   * Uses the tool: into the slot first if it is not there already, then the tool button, once it is off cooldown.
   * @param {object} job The gate being worked on.
   * @returns {boolean} Always true: there is still a gate being worked on.
   */
  #use(job)
  {
    const player = $jabsEngine.getPlayer1();
    const actor = player.getBattler();
    const { item } = job.tool;

    // the right tool goes in the slot first, the way a player picks it out of the menu.
    if (actor.getEquippedSkillId(JABS_Button.Tool) !== item.id)
    {
      actor.setEquippedSkill(JABS_Button.Tool, item.id);
      this.#journal.note(`puts the ${item.name} in the tool slot, for ${job.name}.`);
      return true;
    }

    // a tool still cooling down does nothing when pressed, for the bot as for anyone.
    if (player.isSkillTypeCooldownReady(JABS_Button.Tool) === false) return true;

    this.#thumbs.tap('tab');
    job.uses += 1;
    job.usedAt = Graphics.frameCount;
    job.phase = 'watching';
    this.#journal.note(`uses the ${item.name} on ${job.name} at ${job.event.x},${job.event.y}, from `
      + `${job.stand.x},${job.stand.y} (use ${job.uses}).`);

    return true;
  }

  /**
   * Watches a use work, and once it has had its time, goes again or gives up. A knockback or a pull that fell short
   * can carry the party off the tile it used the tool from, so it walks back there before going again.
   * @param {object} job The gate being worked on.
   * @returns {boolean} True while there is still a gate being worked on.
   */
  #watch(job)
  {
    if (Graphics.frameCount - job.usedAt < Tinker.WatchFrames) return true;
    if (job.uses >= Tinker.UseLimit) return this.#giveUp(job, `still there after ${job.uses} uses`, Infinity);

    const isOnSpot = $gamePlayer.occupiedTileX() === job.stand.x && $gamePlayer.occupiedTileY() === job.stand.y;
    job.phase = isOnSpot ? 'facing' : 'walking';
    job.isRouted = false;

    return true;
  }

  /**
   * Determines whether the gate has been dealt with: a wall gone, or the party standing at the post it was pulled to.
   * @param {object} job The gate being worked on.
   * @returns {boolean}
   */
  #isDone(job)
  {
    if (job.isAnchor)
    {
      const gap = Math.hypot($gamePlayer.x - job.event.x, $gamePlayer.y - job.event.y);

      return gap <= Tinker.PulledRadius && $jabsEngine.getPlayer1()
        .isGapClosing() === false;
    }

    return job.event.isErased() || job.battler.getBattler()
      .isDead();
  }

  /**
   * Finishes a gate that gave way, or a gap crossed, and lets the rest of the bot know there is new ground.
   * @param {object} job The gate being worked on.
   * @returns {boolean} Always true: the frame went to this.
   */
  #succeed(job)
  {
    const what = job.isAnchor ? 'pulls the party across' : 'gives way';
    this.#journal.note(`${job.name} ${what}, after ${job.uses} use(s) of the ${job.tool.item.name}, `
      + `with the party at ${this.#whereIsParty()}.`);
    if (job.isAnchor) this.#pulledTo.add(job.event.eventId());

    // the pull lands on the post's own tile, so a post that is not through-able leaves the party standing inside
    // something solid, and nothing walks out of that. worth saying where it happens, since it is the game's doing.
    if (job.isAnchor && job.event.isThrough() === false)
    {
      this.#journal.note(`${job.name} is solid, so the party now stands inside it and can only rope on from here.`);
    }

    this.#record(job, job.isAnchor ? 'pulled across' : 'cleared');
    this.#job = null;
    this.#onChange();

    return true;
  }

  /**
   * Gives up on a gate for now: until the map changes under it, or for a while.
   * @param {object} job The gate being worked on.
   * @param {string} why What went wrong.
   * @param {number} frames How long until it gets tried again, in frames; Infinity leaves it to the map changing.
   * @returns {boolean} Always false: there is no gate being worked on anymore.
   */
  #giveUp(job, why, frames)
  {
    const retry = frames === Infinity ? '' : `, and tries again in ${Math.round(frames / 60)} seconds`;
    this.#journal.note(`gives up on ${job.name} with the ${job.tool.item.name}: ${why}, with the party at `
      + `${this.#whereIsParty()}${retry}.`);
    this.#givenUp.set(this.#keyOf(job.event), Graphics.frameCount + frames);
    this.#record(job, `gave up: ${why}`);
    this.#job = null;

    return false;
  }

  /**
   * Writes a gate down for the report.
   * @param {object} job The gate worked on.
   * @param {string} outcome How it went.
   */
  #record(job, outcome)
  {
    const { event, name, tool, uses } = job;
    this.#log.push({ map: $gameMap.mapId(), event: event.eventId(), gate: name, tool: tool.item.name, uses, outcome });
  }

  /**
   * Picks the gate to work on next: the nearest to walk to of those there is a tool in the bag for.
   * @returns {object|null} The job, or null if there is no gate here to work on.
   */
  #nextJob()
  {
    const gates = this.#gates()
      .map(gate => ({ ...gate, tool: this.#toolFor(gate.battler) }))
      .filter(gate => gate.tool !== null);

    // nothing in the bag opens anything here, which spares working out the walks.
    if (gates.length === 0) return null;

    const field = Cartographer.floodFrom($gamePlayer);
    const jobs = gates
      .map(gate => this.#jobFor(gate, field))
      .filter(job => job !== null)
      .sort((left, right) => left.stand.distance - right.stand.distance);

    return jobs.length === 0 ? null : jobs[0];
  }

  /**
   * Gathers the gates on this map still standing: the inanimate battlers, which is what every tool gate is. Whether
   * one is a gate at all is decided by whether any tool answers it.
   * @returns {{event: Game_Event, battler: JABS_Battler}[]}
   */
  #gates()
  {
    // where the know-how names the gates that matter here, the rest are left standing.
    const named = this.#namedGatesHere();

    return $gameMap.events()
      .filter(event => event.isErased() === false && event.isJabsBattler())
      .filter(event => named.length === 0 || named.includes(event.eventId()))
      .filter(event => this.#isGivenUp(event) === false && this.#pulledTo.has(event.eventId()) === false)
      .map(event => ({ event, battler: event.getJabsBattler() }))
      .filter(({ battler }) => battler.isInanimate() && battler.getBattler()
        .isAlive());
  }

  /**
   * Looks up which gates the know-how names as the ones that matter on this map.
   * @returns {number[]} Their event ids, or none if this map has no listing and every gate counts.
   */
  #namedGatesHere()
  {
    const mapId = $gameMap.mapId();
    const listing = this.#knownGates.find(({ map }) => map === mapId);

    return listing === undefined ? [] : listing.events;
  }

  /**
   * Finds the tool in the bag that answers a gate: for a post, the one whose skill closes the gap to its key; for a
   * wall, the first that deals an element it can be hurt by.
   * @param {JABS_Battler} battler The gate.
   * @returns {{item: RPG_Item, skill: RPG_Skill}|null} The tool, or null if nothing in the bag answers it.
   */
  #toolFor(battler)
  {
    const key = battler.isGapClosable();
    const strict = battler.getBattler()
      .strictElements();

    // J-Elem hands a battler with no strict tags every element there is, so only a shorter list makes a wall of it.
    const isWall = new Set(strict).size < $dataSystem.elements.length;

    const tool = this.#toolsInBag()
      .find(({ skill }) =>
      {
        // a post answers only to the rope made for it.
        if (key !== null) return skill.jabsGapClose === key;

        // a wall answers to any tool dealing an element it can be hurt by; anything else is no wall at all.
        return isWall && strict.includes(skill.damage.elementId);
      });

    return tool === undefined ? null : tool;
  }

  /**
   * Gathers the field tools the party carries, each with the skill it casts, in the database's order.
   * @returns {{item: RPG_Item, skill: RPG_Skill}[]}
   */
  #toolsInBag()
  {
    return $gameParty.items()
      .filter(item => item.jabsTool && item.jabsSkillId > 0)
      .sort((left, right) => left.id - right.id)
      .map(item => ({ item, skill: $dataSkills[item.jabsSkillId] }));
  }

  /**
   * Plans the work on one gate: where to stand, and which way to face from there.
   * @param {{event: Game_Event, battler: JABS_Battler, tool: object}} gate The gate, with the tool that answers it.
   * @param {Map<string, object>} field Every tile the party can walk to.
   * @returns {object|null} The job, or null if there is nowhere to use the tool from, or no need.
   */
  #jobFor({ event, battler, tool }, field)
  {
    const isAnchor = battler.isGapClosable() !== null;

    // a post on ground the party can already walk on is no crossing at all.
    if (isAnchor && this.#isBesideField(event, field)) return null;

    const stands = isAnchor ? this.#ropeStandsFor(event, field) : this.#wallStandsFor(event, field);
    if (stands.length === 0) return null;

    const [ stand ] = stands;
    const name = `${battler.getBattler().name()} (event ${event.eventId()})`;

    return { event, battler, tool, isAnchor, stand, name, facing: this.#directionFrom(stand, event),
      phase: 'walking', isRouted: false, uses: 0, usedAt: 0 };
  }

  /**
   * Determines whether a gate stands on or right beside ground the party can walk to.
   * @param {Game_Event} event The gate.
   * @param {Map<string, object>} field Every tile the party can walk to.
   * @returns {boolean}
   */
  #isBesideField(event, field)
  {
    if (field.has(Cartographer.keyOf(event.x, event.y))) return true;

    return Cartographer.Steps.some(step => field.has(Cartographer.keyOf(event.x + step.x, event.y + step.y)));
  }

  /**
   * Gathers the tiles beside a wall gate the party can walk to, the nearest walk first.
   * @param {Game_Event} event The gate.
   * @param {Map<string, object>} field Every tile the party can walk to.
   * @returns {object[]}
   */
  #wallStandsFor(event, field)
  {
    return Cartographer.Steps
      .map(step => field.get(Cartographer.keyOf(event.x - step.x, event.y - step.y)))
      .filter(tile => tile !== undefined)
      .sort((left, right) => left.distance - right.distance);
  }

  /**
   * Gathers the tiles the rope reaches a post from: in line with it along a row or a column, within reach, and
   * somewhere the party can walk to. The shortest throw comes first, since a long one has more to miss.
   * @param {Game_Event} event The post.
   * @param {Map<string, object>} field Every tile the party can walk to.
   * @returns {object[]}
   */
  #ropeStandsFor(event, field)
  {
    const stands = [];

    for (let reach = 1; reach <= Tinker.RopeReach; reach += 1)
    {
      Cartographer.Steps.forEach(step =>
      {
        const tile = field.get(Cartographer.keyOf(event.x - step.x * reach, event.y - step.y * reach));
        if (tile !== undefined) stands.push(tile);
      });
    }

    return stands;
  }

  /**
   * Works out which way a tile faces another, along whichever axis it lies further on.
   * @param {{x: number, y: number}} stand The tile facing.
   * @param {{x: number, y: number}} target The tile faced.
   * @returns {number} The direction, 2, 4, 6 or 8.
   */
  #directionFrom(stand, target)
  {
    const gapX = target.x - stand.x;
    const gapY = target.y - stand.y;

    if (Math.abs(gapX) > Math.abs(gapY)) return gapX > 0 ? 6 : 4;

    return gapY > 0 ? 2 : 8;
  }

  /**
   * Describes where the party stands, to two places, for the journal: a pull lands somewhere exact, or does not.
   * @returns {string}
   */
  #whereIsParty()
  {
    return `${$gamePlayer.x.toFixed(2)},${$gamePlayer.y.toFixed(2)}`;
  }

  /**
   * Builds the key a gate goes by for the whole run.
   * @param {Game_Event} event The gate.
   * @returns {string}
   */
  #keyOf(event)
  {
    return `${$gameMap.mapId()}:${event.eventId()}`;
  }
}

export default Tinker;
//endregion Tinker
