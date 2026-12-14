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
   * The berth given to an enemy the bot will not fight, in tiles: routes keep their tile centers further away from
   * it than this.
   * @type {number}
   */
  static WideBerth = 2.5;

  /**
   * The berth tried when the wide one leaves no way round: closer than a player would like, but still not
   * through it.
   * @type {number}
   */
  static NarrowBerth = 1.5;

  /**
   * How many frames a route planned around enemies stays good for. They move, so the way round them is worked out
   * again this often.
   * @type {number}
   */
  static DetourFrames = 20;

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
   * The events that are some other part's business, as "mapId:eventId": a puzzle's boulder moves one step every time
   * it is pressed on, so trying it to see what it does is exactly what must never happen to it.
   * @type {Set<string>}
   */
  #leftAlone = new Set();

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
   * The maps a zone run is confined to, or none when the run is not playing a zone. The way there usually passes
   * through maps outside it, so the confinement only starts once the party has stood in one of them.
   * @type {Set<number>}
   */
  #zone = new Set();

  /**
   * Whether the party has stood in its zone yet. From then on the zone is where it belongs: every door out of a
   * zone map stays shut, running included, and wherever a game over's reload puts it outside, it walks back in by
   * the trail it first came in on.
   * @type {boolean}
   */
  #hasReachedZone = false;

  /**
   * The maps walked through on the way to the zone the first time, in order, ending with the first zone map stood
   * in. It is the way back in from wherever a reload puts the party.
   * @type {number[]}
   */
  #trail = [];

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
   * Where every nearby enemy the bot will not fight stands this frame, for routes to give a berth to.
   * @type {{x: number, y: number, distance: number}[]}
   */
  #threats = [];

  /**
   * The frame the route to the current target was last worked out on.
   * @type {number}
   */
  #plannedAt = 0;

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
   * Leaves an event alone for the whole run, because another part handles it.
   * @param {number} mapId The map the event is on.
   * @param {number} eventId The event.
   */
  leaveAlone(mapId, eventId)
  {
    this.#leftAlone.add(`${mapId}:${eventId}`);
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
    // round whatever it is keeping clear of if it can, and straight past it when that is the only way out.
    const fields = this.#fields();
    const around = this.#doorsOut(fields, mapId, avoidMapId);
    const doors = around.length > 0 ? around : this.#doorsStraightOut(mapId, avoidMapId);

    if (doors.length === 0) return false;

    [ this.#target ] = doors;

    // a way out starts with a clean slate, whatever happened at that door on an earlier visit.
    this.#attempts.delete(this.#target.key);
    const past = this.#target.goesStraight && this.#threats.length > 0 ? ', straight past what is in the way' : '';
    this.#journal.note(`${reason}, for the door to map ${this.#target.destination}${past}`);
    this.#setOff();

    return true;
  }

  /**
   * Lists the doors off this map that the floods reach, in the order for leaving.
   * @param {Map<string, object>[]} fields The floor as flooded from where the player stands, most careful first.
   * @param {number} mapId The map asked for, or 0 if none in particular.
   * @param {number} avoidMapId A map to go back to only if nothing else is in reach, or 0 for none.
   * @returns {object[]}
   */
  #doorsOut(fields, mapId, avoidMapId)
  {
    return $gameMap.events()
      .map(event => this.#candidateOf(event))
      .filter(candidate => candidate !== null && candidate.destination !== 0)
      .filter(candidate => this.#isOutOfZone(candidate.destination) === false)
      .map(candidate => ({ ...candidate, isExit: true, approach: this.#approachIn(candidate, fields) }))
      .filter(candidate => candidate.approach !== null)
      .map(door => ({ ...door, exitKeys: this.#exitKeysOf(door, mapId, avoidMapId) }))
      .sort((left, right) => this.#exitOrder(left, right));
  }

  /**
   * Lists the doors off this map on the plain floor, for when no way round the enemies it is keeping clear of
   * reaches any of them. Each is marked as going straight, so the walk there is never worked out around them again.
   * @param {number} mapId The map asked for, or 0 if none in particular.
   * @param {number} avoidMapId A map to go back to only if nothing else is in reach, or 0 for none.
   * @returns {object[]}
   */
  #doorsStraightOut(mapId, avoidMapId)
  {
    const plain = [ Cartographer.floodFrom($gamePlayer) ];

    return this.#doorsOut(plain, mapId, avoidMapId)
      .map(door => ({ ...door, goesStraight: true }));
  }

  /**
   * Takes in where every nearby enemy the bot will not fight stands this frame. Every route worked out from here
   * gives them a berth, and a route already being walked is worked out again every so often while they move.
   * @param {{x: number, y: number, distance: number}[]} threats Where each enemy stands, and how far it is from
   * the player.
   */
  keepClearOf(threats)
  {
    this.#threats = threats;
  }

  /**
   * Keeps heading on through a door with something it will not fight coming after it, by a way round the enemy:
   * the door it was already walking to if that is a door and there is a way round to it, otherwise the door it
   * would pick next, somewhere new before somewhere seen and the way the game pointed first. The door back to where
   * it came from is not pressing on, so it is left for running back. A door ends a chase, so whichever it is gets
   * walked all the way through, as a way out.
   * @param {string} reason Why, for the journal.
   * @param {number} cameFromMapId The map it came in from, or 0 if it was loaded onto this one.
   * @returns {boolean} True if there was a way round to a door ahead.
   */
  pressOn(reason, cameFromMapId)
  {
    const door = this.#doorAhead(cameFromMapId);
    if (door === null) return false;

    this.#target = { ...door, isExit: true };
    this.#attempts.delete(door.key);

    // how much longer the way round is than the straight walk says whether the berth cost it the race.
    const plain = Cartographer.floodFrom($gamePlayer);
    const straight = this.#approachTo(door, plain);
    const straightTiles = straight === null ? 'no' : straight.tile.distance;
    this.#journal.note(`${reason}; heads on for the door to map ${door.destination}, `
      + `${door.approach.tile.distance} tiles round against ${straightTiles} straight`);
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
    // until the zone is reached, every map walked through is the trail back to it, the zone's own first map included.
    if (this.#zone.size > 0 && this.#hasReachedZone === false) this.#trail.push(mapId);

    // the first step inside the zone is the one that makes it home.
    if (this.#zone.has(mapId)) this.#hasReachedZone = true;

    this.#visited.add(mapId);
    this.#target = null;
    this.#threats = [];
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

    // and a puzzle's boulder is the pusher's.
    if (this.#leftAlone.has(`${$gameMap.mapId()}:${event.eventId()}`)) return null;

    // autorun and parallel pages start themselves, so walking up to them does nothing.
    if (event.isTriggerIn([ 0, 1, 2 ]) === false || this.#hasContent(event) === false) return null;

    const key = `${$gameMap.mapId()}:${event.eventId()}:${event._pageIndex}`;
    const name = event.event().name;
    const eventId = event.eventId();
    const destination = this.#doorDestinationOf(event);
    const isAction = event.isTriggerIn([ 0 ]);

    const rank = this.#rankOf(destination);

    return { event, eventId, key, name, destination, isAction, isExit: false, goesStraight: false,
      hasSteppedBack: false, rank };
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
   * Confines the run to a zone's maps, from the moment the party first stands in one of them.
   * @param {number[]} mapIds The maps the zone spans, or none to roam freely.
   */
  confineTo(mapIds)
  {
    this.#zone = new Set(mapIds);
  }

  /**
   * Determines whether a door leads out of the zone from a map inside it. Unlike a map turned back from, which a
   * chase may still run into, nothing ever goes through one of these: a chase run out of the zone leaves the job
   * there half done, and the bot comes back to whatever chased it out. Outside the zone no door counts, so a reload
   * that puts the party back on the way in never shuts it out.
   * @param {number} destination The map the door leads to, or 0 if it is not a door.
   * @returns {boolean}
   */
  #isOutOfZone(destination)
  {
    // 0 is not a door, so it never counts.
    return this.isZoneMap($gameMap.mapId()) && destination !== 0 && this.isZoneMap(destination) === false;
  }

  /**
   * Determines whether a map is part of the zone the run is confined to.
   * @param {number} mapId The map to ask about.
   * @returns {boolean}
   */
  isZoneMap(mapId)
  {
    return this.#zone.has(mapId);
  }

  /**
   * Heads back into the zone from outside it, which only a game over's reload ever leaves the party: out the door
   * to the map after this one on the trail it first walked in by.
   * @returns {boolean} True if it is heading back in.
   */
  headBackToZone()
  {
    // there is nothing to head back to before the zone is reached, and nothing to do from inside it.
    const mapId = $gameMap.mapId();
    if (this.#hasReachedZone === false || this.isZoneMap(mapId)) return false;

    // the last time the trail passed through here is the one closest to the zone; off the trail, there is no way
    // back it knows of.
    const step = this.#trail.lastIndexOf(mapId);
    if (step === -1) return false;

    // the trail ends on a zone map and this map is not one, so a next step always exists.
    const nextMapId = this.#trail[step + 1];

    return this.leaveFor(nextMapId, `heads back into the zone by way of map ${nextMapId}`);
  }

  /**
   * Determines whether a door leads somewhere shut: out of the zone the party is confined to, or into a map it
   * turned back from and has not yet outgrown.
   * @param {number} destination The map the door leads to, or 0 if it is not a door.
   * @returns {boolean}
   */
  #isClosed(destination)
  {
    if (this.#isOutOfZone(destination)) return true;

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
    const fields = this.#fields();

    // going back, the map seen longest ago comes first: the one just left comes last, and a hint pointing into a
    // dead end cannot walk the bot round the same few maps forever.
    const options = $gameMap.events()
      .map(event => this.#describe(event))
      .filter(candidate => candidate !== null && candidate.rank <= maxRank)
      .map(candidate => this.#rated(candidate, fields))
      .filter(candidate => candidate.approach !== null)
      .sort((left, right) => this.#pickOrder(left, right));

    return options[0] ?? null;
  }

  /**
   * Finds the door to press on to with something coming after it: the one already being walked to if there is a
   * way round to it, otherwise the best of the rest that lead on. A door walked through before, or given up on,
   * still leads on; a way into a map turned back from does not, and nor does the way back.
   * @param {number} cameFromMapId The map it came in from, or 0 if none.
   * @returns {object|null} The door with its approach worked out, or null if there is no way round to any.
   */
  #doorAhead(cameFromMapId)
  {
    const fields = this.#fields();
    const leadsOn = candidate => candidate !== null && candidate.destination !== 0
      && candidate.destination !== cameFromMapId && this.#isClosed(candidate.destination) === false;

    // the door it was already walking to comes first, as long as there is a way round to it.
    if (this.#target !== null && leadsOn(this.#target))
    {
      const approach = this.#approachIn(this.#target, fields);
      if (approach !== null) return { ...this.#target, approach };
    }

    const [ door ] = $gameMap.events()
      .map(event => this.#candidateOf(event))
      .filter(leadsOn)
      .map(candidate => this.#rated(candidate, fields))
      .filter(candidate => candidate.approach !== null)
      .sort((left, right) => this.#pickOrder(left, right));

    return door ?? null;
  }

  /**
   * Works out what choosing between candidates needs to know about one: how to reach it, how far it lies the way
   * the game pointed, and, for a door back to somewhere already seen, when that was.
   * @param {object} candidate The candidate.
   * @param {Map<string, object>[]} fields The floor as flooded from where the player stands, most careful first.
   * @returns {object} The candidate with its approach, lean and when its destination was last seen.
   */
  #rated(candidate, fields)
  {
    const approach = this.#approachIn(candidate, fields);
    const lean = this.#leanOf(candidate);
    const seen = candidate.rank === 2 ? this.#lastSeen.get(candidate.destination) ?? 0 : 0;

    return { ...candidate, approach, lean, seen };
  }

  /**
   * Orders two candidates for choosing: by rank, then, going back, the map seen longest ago, then the one lying
   * furthest the way the game pointed, then the nearer walk.
   * @param {object} left One candidate, rated.
   * @param {object} right The other, rated.
   * @returns {number} Negative if the left one comes first.
   */
  #pickOrder(left, right)
  {
    return left.rank - right.rank
      || left.seen - right.seen
      || right.lean - left.lean
      || left.approach.tile.distance - right.approach.tile.distance;
  }

  /**
   * Floods the floor from where the player stands, once for each berth worth trying around the enemies it is
   * keeping clear of, widest first, so that whatever reads them takes the most careful way there is. With nothing
   * to keep clear of, the plain floor is the only flood.
   * @returns {Map<string, object>[]}
   */
  #fields()
  {
    if (this.#threats.length === 0) return [ Cartographer.floodFrom($gamePlayer) ];

    return [ Explorer.WideBerth, Explorer.NarrowBerth ]
      .map(radius => Cartographer.floodFrom($gamePlayer, Cartographer.berthOf(this.#threats, radius)));
  }

  /**
   * Floods the floor for walking to a target: around the enemies it is keeping clear of, unless the way to it was
   * chosen for going straight past them.
   * @param {object} target The target.
   * @returns {Map<string, object>[]}
   */
  #fieldsFor(target)
  {
    if (target.goesStraight) return [ Cartographer.floodFrom($gamePlayer) ];

    return this.#fields();
  }

  /**
   * Works out how to reach a candidate on the first of several floods with a way to it.
   * @param {object} candidate The candidate to reach.
   * @param {Map<string, object>[]} fields The floods, most careful first.
   * @returns {{tile: object, bump: number}|null} Where to go, or null if no flood reaches it.
   */
  #approachIn(candidate, fields)
  {
    return fields.reduce((found, field) => found ?? this.#approachTo(candidate, field), null);
  }

  /**
   * Starts walking to the current target, working the route out from scratch.
   * @returns {boolean} True if there is still a way to reach it.
   */
  #setOff()
  {
    const approach = this.#approachIn(this.#target, this.#fieldsFor(this.#target));

    if (approach === null) return false;

    this.#target.approach = approach;
    this.#walker.follow(Cartographer.routeTo(approach.tile));
    this.#phase = 'walking';
    this.#finishingFor = 0;
    this.#plannedAt = Graphics.frameCount;

    return true;
  }

  /**
   * Works the route to the current target out again, around enemies that have moved since. Standing still so far
   * still counts, so a walk going nowhere is found out however often this runs.
   * @returns {boolean} True if there is still a way round to it.
   */
  #reroute()
  {
    const approach = this.#approachIn(this.#target, this.#fields());
    if (approach === null) return false;

    this.#target.approach = approach;
    this.#walker.reroute(Cartographer.routeTo(approach.tile));
    this.#plannedAt = Graphics.frameCount;

    return true;
  }

  /**
   * Determines whether the route being walked is due to be worked out again around the enemies it is keeping
   * clear of: only while there are some, only while walking, never on a way chosen for going straight past them,
   * and then once every so often.
   * @returns {boolean}
   */
  #isDetourDue()
  {
    if (this.#threats.length === 0 || this.#phase !== 'walking' || this.#target.goesStraight) return false;

    return Graphics.frameCount - this.#plannedAt >= Explorer.DetourFrames;
  }

  /**
   * Stops going for the current target once there is no way to it. With enemies about that it is keeping clear of,
   * that only lasts until they move, so the target is let go and can be picked again; with none, the way is shut
   * until the world changes, and the target is given up on.
   */
  #loseTarget()
  {
    if (this.#threats.length === 0)
    {
      this.refuseTarget();
      return;
    }

    this.#journal.note(`no way round to: ${this.#target.name}`);
    this.#target = null;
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

    // pixel movement turns nobody already pressed against something solid, so a character a scene left facing away
    // from the event it stands against never turns to it by pushing. stepping back a tile and walking in again does.
    if (bump !== 0 && this.#finishingFor === Explorer.BumpFrames && $gamePlayer.direction() !== bump
      && this.#stepBack(bump)) return;

    // a page that starts on being walked onto only does so on the step in, so standing on one that did nothing never
    // tries it again; stepping off and back on does.
    if (bump === 0 && isAction === false && this.#finishingFor === Explorer.BumpFrames && this.#stepOff()) return;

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
   * Steps off the event being stood on and walks back onto it, which is the only way a page that starts on being
   * walked onto gets another go. Only once per target, and only to a neighbouring tile it can reach and stand on.
   * @returns {boolean} True if it is stepping off.
   */
  #stepOff()
  {
    if (this.#target.hasSteppedOff) return false;

    // any neighbouring tile it can reach will do, since all it has to be is somewhere else for a moment.
    const { tile } = this.#target.approach;
    const field = Cartographer.floodFrom($gamePlayer);
    const off = Cartographer.Steps
      .map(step => ({ x: tile.x + step.x, y: tile.y + step.y }))
      .find(spot => field.has(Cartographer.keyOf(spot.x, spot.y)));
    if (off === undefined) return false;

    this.#target.hasSteppedOff = true;
    this.#journal.note(`steps off and back onto: ${this.#target.name}`);
    this.#walker.follow([ off, { x: tile.x, y: tile.y } ]);
    this.#phase = 'walking';
    this.#finishingFor = 0;

    return true;
  }

  /**
   * Steps back a tile from the event being pushed into and walks up to it again, so that the character arrives
   * facing it. Only once per target, and only when the tile behind is one it can stand on.
   * @param {number} bump The direction the event lies in.
   * @returns {boolean} True if it is stepping back.
   */
  #stepBack(bump)
  {
    if (this.#target.hasSteppedBack) return false;

    // the tile behind is the approach tile less one step toward the event.
    const { tile } = this.#target.approach;
    const toward = Cartographer.Steps.find(step => step.direction === bump);
    const back = { x: tile.x - toward.x, y: tile.y - toward.y };
    const field = Cartographer.floodFrom($gamePlayer);
    if (field.has(Cartographer.keyOf(back.x, back.y)) === false) return false;

    this.#target.hasSteppedBack = true;
    this.#journal.note(`steps back to turn and face: ${this.#target.name}`);
    this.#walker.follow([ back, { x: tile.x, y: tile.y } ]);
    this.#phase = 'walking';
    this.#finishingFor = 0;

    return true;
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

      // stalling again and again is a target that cannot be reached, whatever else is about.
      if (attempts >= Explorer.StallLimit)
      {
        this.refuseTarget();
        return;
      }

      if (this.#setOff() === false) this.#loseTarget();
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
      this.#loseTarget();
    }

    // enemies it is keeping clear of move, so the way round them is worked out again every so often. with no way
    // round left the frame goes back to the brain, which may run for it instead.
    if (this.#target !== null && this.#isDetourDue() && this.#reroute() === false)
    {
      this.#loseTarget();

      return false;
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
