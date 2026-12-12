//region Explorer
import Cartographer from './Cartographer.js';
import Eyes from './Eyes.js';
import Thumbs from './Thumbs.js';

/**
 * Decides where to go next, the way a lost player does: walk up to everything, try every door.
 *
 * The quest log cannot steer this. Nearly every objective in the game is advanced by an event rather
 * than described by a location, so there are no coordinates to read. What the map does have is its
 * events, and an event's active page is a precise statement of what is on offer right now. So the bot
 * keeps a list of the pages it has tried, and a new page appearing is how it notices the world moved.
 *
 * Trying everything has a pleasant side effect. If every door has been tried, every page poked and
 * everything killed, and nothing moved, then a player could be stuck there too, and that is a bug report.
 */
class Explorer
{
  /**
   * How many frames to spend pushing against something solid at the end of a route. Reaching a tile next
   * to an event leaves a gap of nearly half a tile, and closing it is what turns the character to face it.
   * @type {number}
   */
  static BumpFrames = 24;

  /**
   * How many frames to wait around at a target for something to happen before calling it a dud.
   * @type {number}
   */
  static SettleFrames = 45;

  /**
   * How many times something else can interrupt the walk to a target before it counts as refused.
   * @type {number}
   */
  static Patience = 2;

  /**
   * How many times a route to a target can stall before it counts as refused.
   * @type {number}
   */
  static StallLimit = 3;

  /**
   * How many complete passes over every door on the way to calling the bot stuck. Doors are only tried
   * once a pass, and the second pass exists for maps whose doors changed meaning behind the bot's back.
   * @type {number}
   */
  static PassLimit = 2;

  /**
   * The hands doing the pressing.
   * @type {Thumbs}
   */
  #thumbs;

  /**
   * The legs doing the walking.
   * @type {Walker}
   */
  #walker;

  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * The event pages that have been tried and have nothing further to say.
   * @type {Set<string>}
   */
  #settled = new Set();

  /**
   * The event pages that would not let the bot near them, tried again when the world changes.
   * @type {Set<string>}
   */
  #refused = new Set();

  /**
   * How many times each target has been interrupted or stalled on.
   * @type {Map<string, number>}
   */
  #attempts = new Map();

  /**
   * The maps that have been stood on.
   * @type {Set<number>}
   */
  #visited = new Set();

  /**
   * What is being walked towards.
   * @type {object|null}
   */
  #target = null;

  /**
   * Which part of reaching the target this is.
   * @type {'walking'|'finishing'}
   */
  #phase = 'walking';

  /**
   * How many frames have been spent on the finishing part.
   * @type {number}
   */
  #finishingFor = 0;

  /**
   * The last frame this walked, which shows when something else has had the controls in between.
   * @type {number}
   */
  #lastFrame = 0;

  /**
   * How many full passes over every door have been made.
   * @type {number}
   */
  #passes = 1;

  /**
   * How many event pages have been tried over the whole run.
   * @type {number}
   */
  #pagesTried = 0;

  /**
   * Every event page ever tried, which no new pass forgets. A page only counts as something found the first time.
   * @type {Set<string>}
   */
  #everTried = new Set();

  /**
   * The name of the last target given up on, or empty if nothing has been yet.
   * @type {string}
   */
  #lastGivenUp = '';

  /**
   * The maps the party turned back from, each with the leader's level at which it is worth another try. A door
   * into one stays shut until the leader gets there. It is kept apart from what has been explored, so a checkpoint
   * never carries it, and a stronger leg tries the way again.
   * @type {Map<number, number>}
   */
  #closed = new Map();

  /**
   * What the game has said about which way to go, which decides between doors that are otherwise as good as each
   * other.
   * @type {Hints}
   */
  #hints;

  /**
   * The frame each map was last arrived on. Going back, the map seen longest ago comes first, which walks the bot
   * round everywhere it has been in turn, rather than round the same two or three maps forever.
   * @type {Map<number, number>}
   */
  #lastSeen = new Map();

  /**
   * @param {Thumbs} thumbs The hands doing the pressing.
   * @param {Walker} walker The legs doing the walking.
   * @param {Journal} journal Where lines go.
   * @param {Hints} hints What the game has said about which way to go.
   */
  constructor(thumbs, walker, journal, hints)
  {
    this.#thumbs = thumbs;
    this.#walker = walker;
    this.#journal = journal;
    this.#hints = hints;
  }

  /**
   * Determines whether a map has been stood on before.
   * @param {number} mapId The map.
   * @returns {boolean}
   */
  hasVisited(mapId)
  {
    return this.#visited.has(mapId);
  }

  /**
   * Gets how many maps have been stood on.
   * @returns {number}
   */
  mapsVisited()
  {
    return this.#visited.size;
  }

  /**
   * Gets how many event pages have been tried, which is one of the ways progress gets measured.
   * @returns {number}
   */
  pagesTried()
  {
    return this.#pagesTried;
  }

  /**
   * Gets how much has been found: every map stood on and every event page ever tried. It only ever climbs when
   * something new turns up, which is what tells going somewhere apart from going round in circles.
   * @returns {number}
   */
  discoveries()
  {
    return this.#visited.size + this.#everTried.size;
  }

  /**
   * Gets the name of the last target given up on.
   * @returns {string} The name, or empty if nothing has been given up on yet.
   */
  lastGivenUp()
  {
    return this.#lastGivenUp;
  }

  /**
   * Gets what has been explored, in a shape a checkpoint can keep: the maps stood on, the pages done with, and
   * every page ever tried. What refused the bot is left out, because a door it gave up on is exactly what the
   * next leg from the checkpoint is there to try again.
   * @returns {{visited: number[], settled: string[], tried: string[]}}
   */
  memory()
  {
    return {
      visited: Array.from(this.#visited),
      settled: Array.from(this.#settled),
      tried: Array.from(this.#everTried),
    };
  }

  /**
   * Picks up what an earlier leg explored, for a run that starts from its checkpoint. Without it a loaded leg
   * ranks the door it came in by as somewhere new, and walks straight back through it.
   * @param {{visited: number[], settled: string[], tried: string[]}} memory What the earlier leg explored.
   */
  restore({ visited, settled, tried })
  {
    visited.forEach(mapId => this.#visited.add(mapId));
    settled.forEach(key => this.#settled.add(key));
    tried.forEach(key => this.#everTried.add(key));
  }

  /**
   * Determines whether the bot is on its way out through a door, running from something or turning back.
   * @returns {boolean}
   */
  isLeaving()
  {
    return this.#target !== null && this.#target.isExit;
  }

  /**
   * Counts the other maps this map's doors lead to, as its pages stand right now. Three or more makes it a
   * crossroads, which every route crosses.
   * @returns {number}
   */
  waysOut()
  {
    const destinations = $gameMap.events()
      .map(event => this.#candidateOf(event))
      .filter(candidate => candidate !== null && candidate.destination > 0)
      .map(({ destination }) => destination);

    return new Set(destinations).size;
  }

  /**
   * Shuts the way into a map the party turned back from, until the leader reaches the given level.
   * @param {number} mapId The map turned back from.
   * @param {number} level The leader's level at which the way opens again.
   */
  closeWay(mapId, level)
  {
    this.#closed.set(mapId, level);
  }

  /**
   * Describes every way shut so far, for the journal and the report.
   * @returns {string[]}
   */
  closedWays()
  {
    return Array.from(this.#closed, ([ mapId, level ]) => `map ${mapId} until level ${level}`);
  }

  /**
   * Determines whether a map is one the party turned back from and has not yet outgrown.
   * @param {number} mapId The map.
   * @returns {boolean}
   */
  isClosedWay(mapId)
  {
    return this.#isClosed(mapId);
  }

  /**
   * Drops whatever was being walked towards and heads out through a door instead. Doors already tried still count,
   * since leaving is the point. The order is in {@link Explorer#exitKeysOf}: anything but a closed way or the map
   * just run from, then the way asked for, then somewhere already seen, then the nearer walk.
   * @param {number} mapId The map to head back to, or 0 if none in particular.
   * @param {string} reason Why, for the journal.
   * @param {number} avoidMapId A map to go back to only if nothing else is in reach, such as the one just run from,
   * or 0 for none.
   * @returns {boolean} True if there was a door to head for.
   */
  leaveFor(mapId, reason, avoidMapId = 0)
  {
    const field = this.#floodFromPlayer();
    const doors = $gameMap.events()
      .map(event => this.#candidateOf(event))
      .filter(candidate => candidate !== null && candidate.destination !== 0)
      .map(candidate => ({ ...candidate, isExit: true, approach: this.#approachTo(candidate, field) }))
      .filter(candidate => candidate.approach !== null)
      .map(door => ({ ...door, exitKeys: this.#exitKeysOf(door, mapId, avoidMapId) }))
      .sort((left, right) => this.#exitOrder(left, right));

    if (doors.length === 0) return false;

    [ this.#target ] = doors;

    // a way out starts with a clean slate, whatever happened at that door on an earlier visit.
    this.#attempts.delete(this.#target.key);
    this.#journal.note(`${reason}, for the door to map ${this.#target.destination}`);
    this.#setOff();

    return true;
  }

  /**
   * Forgets which pages were done with, for a game over. The game goes back to its last save, so anything
   * settled since then may be just as it was before: a character talked out of a doorway is standing in it
   * again. The maps seen and the pages ever tried stay, since a reload does not unsee them.
   */
  rewind()
  {
    this.#settled.clear();
    this.#refused.clear();
    this.#attempts.clear();
    this.#target = null;
    this.#passes = 1;
  }

  //region world
  /**
   * Takes note of arriving on a map, dropping whatever was being walked towards on the last one.
   * @param {number} mapId The map arrived on.
   */
  onMapEntered(mapId)
  {
    this.#visited.add(mapId);
    this.#target = null;
    this.#lastSeen.set(mapId, Graphics.frameCount);
  }

  /**
   * Takes note of the world having changed, which is the moment anything that refused the bot is worth
   * another go: a door that was sealed may well not be anymore.
   */
  onWorldChanged()
  {
    this.#refused.clear();
    this.#attempts.clear();
    this.#passes = 1;
  }

  /**
   * Takes note of an event starting. If it is the one being walked to then that target is done. If it
   * is any other, then something got in the way, which is how a door guarded by a "turn back" trigger
   * ends up refused instead of being walked into forever.
   * @param {number} eventId The event that started.
   */
  onEventStarted(eventId)
  {
    if (this.#target === null) return;

    if (eventId === this.#target.eventId)
    {
      this.#settle();
      return;
    }

    // a scene on the way out holds the walk up, but it is no reason to stay, so it never counts against the door.
    if (this.#target.isExit) return;

    this.#countAttempt();
  }

  /**
   * Gives up on the current target until the world changes.
   */
  refuseTarget()
  {
    if (this.#target === null) return;

    this.#journal.note(`gives up on: ${this.#target.name}`);
    this.#lastGivenUp = this.#target.name;
    this.#refused.add(this.#target.key);
    this.#target = null;
  }

  /**
   * Starts another pass over the doors, for when the map has nothing left and neither does the bot.
   * @returns {boolean} True if there is a pass left to make.
   */
  startNextPass()
  {
    if (this.#passes >= Explorer.PassLimit) return false;

    this.#passes += 1;
    this.#settled.clear();
    this.#refused.clear();
    this.#attempts.clear();
    this.#journal.note(`nothing left, starting pass ${this.#passes} over everything.`);

    return true;
  }

  /**
   * Marks the current target as done with.
   */
  #settle()
  {
    this.#settled.add(this.#target.key);
    this.#everTried.add(this.#target.key);
    this.#pagesTried += 1;
    this.#target = null;
  }

  /**
   * Counts a failed attempt at the current target, refusing it once patience has run out.
   */
  #countAttempt()
  {
    const { key } = this.#target;
    const attempts = (this.#attempts.get(key) ?? 0) + 1;
    this.#attempts.set(key, attempts);

    if (attempts >= Explorer.Patience) this.refuseTarget();
  }

  //endregion world

  //region choosing
  /**
   * Finds the map a page's transfer leads to, if it has one. A transfer back onto the same map is just
   * how a cutscene repositions somebody, so that does not make an event a door.
   * @param {Game_Event} event The event to read.
   * @returns {number} The destination map id, or 0 if the page is not a door.
   */
  #doorDestinationOf(event)
  {
    const transfer = event.list()
      .find(command => command.code === 201);

    if (transfer === undefined) return 0;

    const [ designation, mapId ] = transfer.parameters;

    // a destination held in a variable can only be found out by going.
    if (designation !== 0) return -1;

    return mapId === $gameMap.mapId() ? 0 : mapId;
  }

  /**
   * Determines whether an event's page has anything on it for a player to set off. A torch is an event
   * too, and a page holding nothing but comments has never had anything to say.
   * @param {Game_Event} event The event to read.
   * @returns {boolean}
   */
  #hasContent(event)
  {
    const silentCodes = [ 0, 108, 408 ];

    return event.list()
      .some(command => silentCodes.includes(command.code) === false);
  }

  /**
   * Describes an event as something a player could walk up to and set off, whether or not it has been tried.
   * @param {Game_Event} event The event to read.
   * @returns {object|null} The candidate, or null if there is nothing here to set off.
   */
  #candidateOf(event)
  {
    if (event.isErased() || event.page() === undefined) return null;

    // enemies are the fighter's business, and what a battle leaves lying around is nobody's.
    if (event.isJabsBattler() || event.isJabsAction() || event.isJabsLoot()) return null;

    // autorun and parallel pages start themselves, so walking up to them does nothing.
    if (event.isTriggerIn([ 0, 1, 2 ]) === false || this.#hasContent(event) === false) return null;

    const key = `${$gameMap.mapId()}:${event.eventId()}:${event._pageIndex}`;
    const name = event.event().name;
    const eventId = event.eventId();
    const destination = this.#doorDestinationOf(event);
    const isAction = event.isTriggerIn([ 0 ]);

    return { event, eventId, key, name, destination, isAction, isExit: false, rank: this.#rankOf(destination) };
  }

  /**
   * Describes an event as something to go and try, if it is one.
   * @param {Game_Event} event The event to read.
   * @returns {object|null} The candidate, or null if there is nothing here to try.
   */
  #describe(event)
  {
    const candidate = this.#candidateOf(event);
    if (candidate === null) return null;

    // done with, or turned away from until the world changes.
    if (this.#settled.has(candidate.key) || this.#refused.has(candidate.key)) return null;

    // a door into a map the party turned back from stays shut until the party has grown.
    return this.#isClosed(candidate.destination) ? null : candidate;
  }

  /**
   * Determines whether a door leads into a map the party turned back from, and has not yet outgrown.
   * @param {number} destination The map the door leads to, or 0 if it is not a door.
   * @returns {boolean}
   */
  #isClosed(destination)
  {
    if (this.#closed.has(destination) === false) return false;

    return $gameParty.leader().level < this.#closed.get(destination);
  }

  /**
   * Works out where a door stands in the order for leaving, as a list of keys compared in turn, lowest first. A
   * way the party turned back from goes last, since it only ever sends the party back out again; the map just run
   * from goes next to last, since what it was run from is still there; then the map asked for comes first, then
   * anywhere already seen, since a map walked through once is a map known to be survivable, then the nearer walk.
   * @param {object} door The door, with its approach worked out.
   * @param {number} mapId The map asked for, or 0 if none in particular.
   * @param {number} avoidMapId The map to avoid, or 0 for none.
   * @returns {number[]}
   */
  #exitKeysOf(door, mapId, avoidMapId)
  {
    const { destination, approach } = door;

    return [
      this.#isClosed(destination) ? 1 : 0,
      destination === avoidMapId ? 1 : 0,
      destination === mapId ? 0 : 1,
      this.#visited.has(destination) ? 0 : 1,
      approach.tile.distance,
    ];
  }

  /**
   * Orders two doors for leaving by the first of their keys that differ.
   * @param {object} left One door, with its keys.
   * @param {object} right The other door, with its keys.
   * @returns {number} Negative if the left door comes first.
   */
  #exitOrder(left, right)
  {
    const differs = left.exitKeys.findIndex((key, index) => key !== right.exitKeys[index]);
    if (differs === -1) return 0;

    return left.exitKeys[differs] - right.exitKeys[differs];
  }

  /**
   * Measures how far a door lies the way the game's hints point, rounded to a tenth so that two doors on the same
   * side come down to which is the nearer walk.
   * @param {object} candidate The candidate.
   * @returns {number} From 1, straight that way, to -1; 0 for anything that is not a door, or with no hint.
   */
  #leanOf(candidate)
  {
    if (candidate.destination === 0) return 0;

    return Math.round(this.#hints.leanOf(candidate.event) * 10) / 10;
  }

  /**
   * Ranks a candidate. Anything on this map comes before leaving it, and a door somewhere new comes
   * before a door back to somewhere already seen, which is what makes the bot press forward.
   * @param {number} destination The map a door leads to, or 0 if it is not a door.
   * @returns {number} The rank, lowest first.
   */
  #rankOf(destination)
  {
    if (destination === 0) return 0;

    return this.#visited.has(destination) ? 2 : 1;
  }

  /**
   * Works out how to reach a candidate: standing on it if it can be stood on, otherwise pushing into it
   * from next door. An event's area can cover many tiles, and the nearest one is as good as any.
   * @param {object} candidate The candidate to reach.
   * @param {Map<string, object>} field The floor as flooded from where the player stands.
   * @returns {{tile: object, bump: number}|null} Where to go, or null if it cannot be reached.
   */
  #approachTo(candidate, field)
  {
    const { left, top, width, height } = candidate.event.areaBounds();
    let onto = null;
    let beside = null;

    for (let y = top; y < top + height; y += 1)
    {
      for (let x = left; x < left + width; x += 1)
      {
        const tile = field.get(Cartographer.keyOf(x, y));
        if (tile !== undefined && (onto === null || tile.distance < onto.tile.distance))
        {
          onto = { tile, bump: 0 };
        }

        Cartographer.Steps.forEach(step =>
        {
          const neighbor = field.get(Cartographer.keyOf(x - step.x, y - step.y));
          if (neighbor !== undefined && (beside === null || neighbor.distance < beside.tile.distance))
          {
            beside = { tile: neighbor, bump: step.direction };
          }
        });
      }
    }

    return onto ?? beside;
  }

  /**
   * Picks what to go and try next. Between doors of the same rank, the one lying furthest the way the game's hints
   * point comes first, and only then the nearer walk: told the town is to the west, a player tries the west road
   * before the one that happens to be closest.
   * @param {number} maxRank The highest rank allowed.
   * @returns {object|null} The target with its approach worked out, or null if nothing qualifies.
   */
  #pick(maxRank)
  {
    const field = this.#floodFromPlayer();

    // going back, the map seen longest ago comes first: the one just left comes last, and a hint pointing into a
    // dead end cannot walk the bot round the same few maps forever.
    const options = $gameMap.events()
      .map(event => this.#describe(event))
      .filter(candidate => candidate !== null && candidate.rank <= maxRank)
      .map(candidate => ({ ...candidate, approach: this.#approachTo(candidate, field), lean: this.#leanOf(candidate),
        seen: candidate.rank === 2 ? this.#lastSeen.get(candidate.destination) ?? 0 : 0 }))
      .filter(candidate => candidate.approach !== null)
      .sort((left, right) => left.rank - right.rank
        || left.seen - right.seen
        || right.lean - left.lean
        || left.approach.tile.distance - right.approach.tile.distance);

    return options[0] ?? null;
  }

  /**
   * Floods the floor from where the player stands.
   * @returns {Map<string, object>}
   */
  #floodFromPlayer()
  {
    return Cartographer.floodFrom($gamePlayer);
  }

  /**
   * Starts walking to the current target, working the route out from scratch.
   * @returns {boolean} True if there is still a way to reach it.
   */
  #setOff()
  {
    const approach = this.#approachTo(this.#target, this.#floodFromPlayer());

    if (approach === null) return false;

    this.#target.approach = approach;
    this.#walker.follow(Cartographer.routeTo(approach.tile));
    this.#phase = 'walking';
    this.#finishingFor = 0;

    return true;
  }

  //endregion choosing

  //region walking
  /**
   * Finishes up at a target: pushes into it if it is solid, and presses the button if it wants one.
   * Waits a little before calling it a dud, since some events take a moment to get going.
   */
  #finish()
  {
    this.#finishingFor += 1;

    const { approach: { bump }, isAction } = this.#target;

    if (bump !== 0 && this.#finishingFor < Explorer.BumpFrames)
    {
      this.#thumbs.hold(Thumbs.DirectionButtons[bump]);
    }

    if (isAction && this.#finishingFor % Explorer.BumpFrames === 0)
    {
      this.#thumbs.tap('ok');
    }

    if (this.#finishingFor >= Explorer.BumpFrames + Explorer.SettleFrames)
    {
      this.#journal.note(`nothing happened at: ${this.#target.name}`);
      this.#settle();
    }
  }

  /**
   * Walks towards the current target for a frame.
   */
  #walk()
  {
    const status = this.#walker.step();

    if (status === 'arrived')
    {
      this.#phase = 'finishing';
      return;
    }

    if (status === 'stalled')
    {
      this.#journal.note(`stalled on the way to: ${this.#target.name}; ${Eyes.situation()}`);

      const { key } = this.#target;
      const attempts = (this.#attempts.get(key) ?? 0) + 1;
      this.#attempts.set(key, attempts);

      if (attempts >= Explorer.StallLimit || this.#setOff() === false) this.refuseTarget();
    }
  }

  /**
   * Explores for a frame.
   * @param {number} maxRank The highest rank of target to consider: 1 stays on this map or pushes on to
   * somewhere new, and 2 also allows going back.
   * @returns {boolean} True if there was something to do.
   */
  update(maxRank)
  {
    const wasInterrupted = Graphics.frameCount - this.#lastFrame > 1;
    this.#lastFrame = Graphics.frameCount;

    // somebody else had the controls, so wherever the route was, the player no longer is.
    if (this.#target !== null && wasInterrupted && this.#setOff() === false)
    {
      this.refuseTarget();
    }

    if (this.#target === null)
    {
      this.#target = this.#pick(maxRank);

      if (this.#target === null) return false;

      const { name, destination, lean } = this.#target;
      const heading = destination === 0 ? '' : ` (door to map ${destination})`;
      this.#journal.note(`heads for: ${name}${heading}`);

      // a door picked for lying the way the game pointed is the hint being followed, which is worth a line.
      if (lean > 0) this.#journal.note(`follows a hint: ${this.#hints.way()}, from "${this.#hints.source()}"`);

      this.#setOff();
    }

    if (this.#phase === 'finishing')
    {
      this.#finish();
    }
    else
    {
      this.#walk();
    }

    return true;
  }

  //endregion walking
}

export default Explorer;
//endregion Explorer
