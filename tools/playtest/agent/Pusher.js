//region Pusher
import Cartographer from './Cartographer.js';
import Thumbs from './Thumbs.js';

/**
 * Pushes a puzzle's boulder onto its mark, for the puzzles a zone script names.
 *
 * A puzzle boulder moves one tile away from the player each time it is pressed on, and the page that moves it checks
 * whether it has come to rest on its mark. Getting it there is a sliding puzzle played on the map's own floor: a push
 * needs the player on the far side of the boulder from where it is going, with a way round to that side, and room on
 * the near side for it to go. The bot solves it the way anyone would on paper, trying every push outward from where
 * the boulder stands until some sequence of them lands it, then plays that sequence out one push at a time, working it
 * out again whenever a push does not go the way the plan said.
 *
 * Which boulder goes onto which mark is the zone script's know-how rather than the bot's guess, and so is the switch
 * that says a puzzle was solved, which keeps a solved puzzle solved after its boulder is back where it started.
 */
class Pusher
{
  /**
   * How many times a plan gets worked out again before its boulder is given up on.
   * @type {number}
   */
  static RetryLimit = 4;

  /**
   * How long a press gets to set the boulder's page off, in frames, before it counts as unanswered.
   * @type {number}
   */
  static AnswerFrames = 60;

  /**
   * How many unanswered presses in a row before the plan is worked out again.
   * @type {number}
   */
  static PressLimit = 3;

  /**
   * The name of each direction, for the journal.
   * @type {Record<number, string>}
   */
  static DirectionNames = { 2: 'down', 4: 'left', 6: 'right', 8: 'up' };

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
   * Called after every push that lands where it was meant to, each of which is getting somewhere.
   * @type {function(): void}
   */
  #onChange;

  /**
   * The puzzles the zone script knows: the map, the boulder's event, the mark's event, and the switch it sets.
   * @type {{map: number, boulder: number, to: number, switch: number|undefined}[]}
   */
  #puzzles;

  /**
   * The boulder being pushed, or null when there is none.
   * @type {object|null}
   */
  #job = null;

  /**
   * The puzzles done with for the rest of the run, landed or given up on, as "mapId:eventId".
   * @type {Set<string>}
   */
  #finished = new Set();

  /**
   * The pushes that were answered and went nowhere on this map, as "x,y,direction", which no plan tries again.
   * @type {Set<string>}
   */
  #blocked = new Set();

  /**
   * The puzzles with no plan that lands them yet, as "mapId:eventId". Something still in the way, a Spire nobody has
   * broken or a door nobody has opened, can be gone the moment the world changes, so they get another look then.
   * @type {Set<string>}
   */
  #planless = new Set();

  /**
   * The frame the last turn ran on, which tells a walk carrying straight on from one something else interrupted.
   * @type {number}
   */
  #lastFrame = 0;

  /**
   * Every puzzle worked on, and how it went, for the report.
   * @type {{map: number, event: number, gate: string, tool: string, uses: number, outcome: string}[]}
   */
  #log = [];

  /**
   * @param {Thumbs} thumbs The hands doing the pressing.
   * @param {Walker} walker The legs, its own.
   * @param {Journal} journal Where lines go.
   * @param {function(): void} onChange Called after every push that lands where it was meant to.
   * @param {{map: number, boulder: number, to: number, switch: number|undefined}[]} puzzles The puzzles the zone
   * script knows.
   */
  constructor(thumbs, walker, journal, onChange, puzzles)
  {
    this.#thumbs = thumbs;
    this.#walker = walker;
    this.#journal = journal;
    this.#onChange = onChange;
    this.#puzzles = puzzles;
  }

  /**
   * Drops whatever was being pushed. A boulder is back where it started whenever its map is walked into again.
   */
  onMapEntered()
  {
    this.#job = null;
    this.#blocked.clear();
    this.#planless.clear();
  }

  /**
   * Takes note of the world having changed, which is the moment a puzzle with no plan yet is worth another look.
   */
  onWorldChanged()
  {
    this.#planless.clear();
  }

  /**
   * Takes note of an event starting, which is how a press on the boulder is known to have been answered.
   * @param {number} eventId The event that started.
   */
  onEventStarted(eventId)
  {
    if (this.#job === null || eventId !== this.#job.boulder.eventId()) return;

    this.#job.isAnswered = true;
  }

  /**
   * Gets every puzzle worked on and how it went, in the same shape as the field tools' work.
   * @returns {{map: number, event: number, gate: string, tool: string, uses: number, outcome: string}[]}
   */
  report()
  {
    return this.#log;
  }

  /**
   * Pushes for one frame, picking up a puzzle on this map the zone script knows if none is under way.
   * @returns {boolean} True if there was a boulder to push.
   */
  update()
  {
    const wasInterrupted = Graphics.frameCount - this.#lastFrame > 1;
    this.#lastFrame = Graphics.frameCount;

    if (this.#job === null) this.#job = this.#nextJob();
    if (this.#job === null) return false;

    // something else had the controller since the last turn, so the walk round is worked out again from wherever the
    // party got to. a push already made just carries on being watched.
    if (wasInterrupted && this.#job.phase !== 'settling')
    {
      this.#job.phase = 'walking';
      this.#job.isRouted = false;
    }

    return this.#work(this.#job);
  }

  /**
   * Takes the push one step further: round to the far side, facing the boulder, pressing, and watching it roll.
   * @param {object} job The boulder being pushed.
   * @returns {boolean} True while there is still a boulder being pushed.
   */
  #work(job)
  {
    if (this.#isLanded(job)) return this.#succeed(job);

    if (job.phase === 'walking') return this.#walk(job);
    if (job.phase === 'facing') return this.#face(job);
    if (job.phase === 'pressing') return this.#press(job);

    return this.#settle(job);
  }

  /**
   * Walks round to the side of the boulder the next push goes from.
   * @param {object} job The boulder being pushed.
   * @returns {boolean} True while there is still a boulder being pushed.
   */
  #walk(job)
  {
    if (job.isRouted === false)
    {
      const stand = this.#standFor(job);
      const field = Cartographer.floodFrom($gamePlayer);
      const tile = field.get(Cartographer.keyOf(stand.x, stand.y));
      if (tile === undefined) return this.#replan(job, 'there is no way round to push it from');

      this.#walker.follow(Cartographer.routeTo(tile));
      job.isRouted = true;
    }

    const state = this.#walker.step();
    if (state === 'stalled') return this.#replan(job, 'the walk round to it got stuck');
    if (state === 'arrived') job.phase = 'facing';

    return true;
  }

  /**
   * Turns to face the boulder, which pushing toward it does without moving the player, since it is solid.
   * @param {object} job The boulder being pushed.
   * @returns {boolean} Always true: there is still a boulder being pushed.
   */
  #face(job)
  {
    const direction = job.plan[job.step];

    if ($gamePlayer.direction() === direction)
    {
      job.phase = 'pressing';
      return true;
    }

    this.#thumbs.hold(Thumbs.DirectionButtons[direction]);

    return true;
  }

  /**
   * Presses on the boulder, the way a player does: the action button, facing it.
   * @param {object} job The boulder being pushed.
   * @returns {boolean} Always true: there is still a boulder being pushed.
   */
  #press(job)
  {
    this.#thumbs.tap('ok');
    job.from = { x: job.boulder.x, y: job.boulder.y };
    job.pressedAt = Graphics.frameCount;
    job.isAnswered = false;
    job.phase = 'settling';

    return true;
  }

  /**
   * Watches a push play out. One that lands where the plan said moves on to the next push; one that went somewhere
   * else, or nowhere at all, means working the plan out again from where the boulder is now. A press nothing answered
   * is simply made again, since the push never happened.
   * @param {object} job The boulder being pushed.
   * @returns {boolean} True while there is still a boulder being pushed.
   */
  #settle(job)
  {
    // the boulder takes a few frames to roll once its page lets it go.
    if (job.boulder.isMoving()) return true;

    const step = Pusher.#stepOf(job.plan[job.step]);
    const isWherePlanned = job.boulder.x === job.from.x + step.x && job.boulder.y === job.from.y + step.y;
    const hasMoved = job.boulder.x !== job.from.x || job.boulder.y !== job.from.y;

    if (isWherePlanned)
    {
      job.step += 1;
      job.presses = 0;
      job.phase = 'walking';
      job.isRouted = false;
      this.#onChange();
      return true;
    }

    if (hasMoved) return this.#replan(job, `it rolled to ${job.boulder.x},${job.boulder.y} instead`);

    // a press that has not been answered yet gets its moment.
    if (job.isAnswered === false && Graphics.frameCount - job.pressedAt < Pusher.AnswerFrames) return true;

    // answered and still there, the way that way is shut; unanswered, the press just goes again.
    if (job.isAnswered)
    {
      this.#blocked.add(`${job.from.x},${job.from.y},${step.direction}`);
      return this.#replan(job, `it would not roll ${Pusher.DirectionNames[step.direction]}`);
    }

    job.presses += 1;
    if (job.presses >= Pusher.PressLimit) return this.#replan(job, 'pressing on it set nothing off');

    job.phase = 'walking';
    job.isRouted = false;

    return true;
  }

  /**
   * Works the plan out again from where the boulder is now, or gives up once that has happened too often.
   * @param {object} job The boulder being pushed.
   * @param {string} why What went wrong with the last plan.
   * @returns {boolean} True while there is still a boulder being pushed.
   */
  #replan(job, why)
  {
    job.retries += 1;
    this.#journal.note(`the push plan for ${job.name} went wrong: ${why}.`);

    if (job.retries > Pusher.RetryLimit) return this.#giveUp(job, why);
    if (this.#plan(job) === false) return this.#giveUp(job, `${why}, and no plan works from there`);

    return true;
  }

  /**
   * Works out the pushes that land the boulder from where it stands, and starts on the first.
   * @param {object} job The boulder being pushed.
   * @returns {boolean} True if there is a plan.
   */
  #plan(job)
  {
    const pushes = Pusher.solve(job.boulder, job.mark, this.#blocked);
    if (pushes === null) return false;

    job.plan = pushes;
    job.step = 0;
    job.presses = 0;
    job.phase = 'walking';
    job.isRouted = false;
    this.#journal.note(`works out ${job.name}: ${pushes.length} pushes, ${Pusher.describe(pushes)}.`);

    return true;
  }

  /**
   * Determines whether the boulder sits on its mark.
   * @param {object} job The boulder being pushed.
   * @returns {boolean}
   */
  #isLanded(job)
  {
    return job.boulder.x === job.mark.x && job.boulder.y === job.mark.y;
  }

  /**
   * Finishes a puzzle whose boulder landed.
   * @param {object} job The boulder pushed.
   * @returns {boolean} Always true: the frame went to this.
   */
  #succeed(job)
  {
    this.#journal.note(`lands ${job.name}, after ${job.step} pushes.`);
    this.#finish(job, 'landed');
    this.#onChange();

    return true;
  }

  /**
   * Gives up on a puzzle for the rest of the run.
   * @param {object} job The boulder being pushed.
   * @param {string} why What went wrong.
   * @returns {boolean} Always false: there is no boulder being pushed anymore.
   */
  #giveUp(job, why)
  {
    this.#journal.note(`gives up on ${job.name}: ${why}.`);
    this.#finish(job, `gave up: ${why}`);

    return false;
  }

  /**
   * Writes a puzzle down as done with, for the rest of the run and for the report.
   * @param {object} job The boulder pushed.
   * @param {string} outcome How it went.
   */
  #finish(job, outcome)
  {
    const { map, boulder } = job.puzzle;
    this.#finished.add(`${map}:${boulder}`);
    this.#log.push({ map, event: boulder, gate: job.name, tool: 'pushing', uses: job.step, outcome });
    this.#job = null;
  }

  /**
   * Picks up the next puzzle on this map the zone script knows and that is not solved yet, with a plan for it.
   * @returns {object|null} The job, or null if there is no puzzle here to push.
   */
  #nextJob()
  {
    const mapId = $gameMap.mapId();
    const puzzle = this.#puzzles.find(({ map, boulder }) => map === mapId
      && this.#finished.has(`${map}:${boulder}`) === false && this.#planless.has(`${map}:${boulder}`) === false);
    if (puzzle === undefined) return null;

    const boulder = $gameMap.event(puzzle.boulder);
    const mark = $gameMap.event(puzzle.to);
    const name = `the boulder (event ${puzzle.boulder}) onto its mark (event ${puzzle.to})`;
    const job = { puzzle, boulder, mark, name, plan: [], step: 0, presses: 0, retries: 0, phase: 'walking',
      isRouted: false, isAnswered: false, from: { x: 0, y: 0 }, pressedAt: 0 };

    // a puzzle solved before, this visit or a leg ago, stays solved wherever its boulder has gone back to.
    if (puzzle.switch !== undefined && $gameSwitches.value(puzzle.switch))
    {
      this.#finished.add(`${mapId}:${puzzle.boulder}`);
      return null;
    }

    if (this.#plan(job)) return job;

    // with no plan yet, something is still in the way, and it may not be once the world changes.
    this.#journal.note(`finds no plan for ${job.name} from where it stands, until something changes.`);
    this.#planless.add(`${mapId}:${puzzle.boulder}`);

    return null;
  }

  /**
   * Works out the side of the boulder the next push goes from.
   * @param {object} job The boulder being pushed.
   * @returns {{x: number, y: number}}
   */
  #standFor(job)
  {
    const step = Pusher.#stepOf(job.plan[job.step]);

    return { x: job.boulder.x - step.x, y: job.boulder.y - step.y };
  }

  /**
   * Finds the step that goes a direction.
   * @param {number} direction The direction, 2, 4, 6 or 8.
   * @returns {{direction: number, x: number, y: number}}
   */
  static #stepOf(direction)
  {
    return Cartographer.Steps.find(step => step.direction === direction);
  }

  /**
   * Describes a plan for the journal, as runs of pushes the same way: "up 3, left 5".
   * @param {number[]} pushes The directions of the pushes, in order.
   * @returns {string}
   */
  static describe(pushes)
  {
    const runs = [];

    pushes.forEach(direction =>
    {
      const last = runs.at(-1);

      if (last !== undefined && last.direction === direction)
      {
        last.count += 1;
        return;
      }

      runs.push({ direction, count: 1 });
    });

    return runs.map(({ direction, count }) => `${Pusher.DirectionNames[direction]} ${count}`)
      .join(', ');
  }

  /**
   * Solves the puzzle: the fewest pushes that land the boulder on its mark from where it and the player stand now.
   *
   * It is a search outward over where the boulder is and which side of it the player stands on, which is all a
   * one-boulder puzzle has to it: from each, the player can reach whatever the floor lets it walk to with the boulder
   * in the way, and every side of the boulder it reaches is a push, if the floor beyond the boulder lets it roll. The
   * floor never changes during the search, so every step it allows is worked out once up front.
   * @param {Game_Event} boulder The boulder.
   * @param {Game_Event} mark Where it has to end up.
   * @param {Set<string>} blocked Pushes known to go nowhere, as "x,y,direction".
   * @returns {number[]|null} The direction of each push, in order, or null if no sequence lands it.
   */
  static solve(boulder, mark, blocked)
  {
    const width = $gameMap.width();
    const open = Pusher.#openSteps(boulder);
    const start = Pusher.#startTile(boulder);

    const visited = new Set();
    const queue = [ { x: boulder.x, y: boulder.y, playerX: start.x, playerY: start.y, previous: null, direction: 0 } ];

    // the queue grows as it is read, which is what makes this breadth first, and so the fewest pushes.
    for (let head = 0; head < queue.length; head += 1)
    {
      const state = queue[head];
      const reached = Pusher.#reach(open, width, state);

      for (const [ index, step ] of Cartographer.Steps.entries())
      {
        const standX = state.x - step.x;
        const standY = state.y - step.y;
        const key = `${state.x + step.x},${state.y + step.y},${index}`;

        // the player has to get round to the far side, and the boulder needs room to roll.
        if ($gameMap.isValid(standX, standY) === false || reached[standY * width + standX] === 0) continue;
        if (open[(state.y * width + state.x) * 4 + index] === 0) continue;
        if (blocked.has(`${state.x},${state.y},${step.direction}`) || visited.has(key)) continue;

        visited.add(key);
        const next = { x: state.x + step.x, y: state.y + step.y, playerX: state.x, playerY: state.y, previous: state,
          direction: step.direction };

        if (next.x === mark.x && next.y === mark.y) return Pusher.#unwind(next);

        queue.push(next);
      }
    }

    return null;
  }

  /**
   * Works out every step the floor allows, once, by the same rule the rest of the bot walks by. The boulder's own tile
   * counts as floor, since it is somewhere else for most of the search; where it actually is gets kept clear by the
   * search itself.
   * @param {Game_Event} boulder The boulder.
   * @returns {Uint8Array} For each tile and each of the four steps, 1 if the step can be taken.
   */
  static #openSteps(boulder)
  {
    const width = $gameMap.width();
    const height = $gameMap.height();
    const solid = Cartographer.solidTiles();
    solid.delete(Cartographer.keyOf(boulder.x, boulder.y));
    const open = new Uint8Array(width * height * 4);

    for (let y = 0; y < height; y += 1)
    {
      for (let x = 0; x < width; x += 1)
      {
        Cartographer.Steps.forEach((step, index) =>
        {
          if (Cartographer.canStep(x, y, step, solid)) open[(y * width + x) * 4 + index] = 1;
        });
      }
    }

    return open;
  }

  /**
   * Works out the tile the player's walk starts from, the one its body can actually leave.
   * @param {Game_Event} boulder The boulder, which the player may be pressed up against.
   * @returns {{x: number, y: number}}
   */
  static #startTile(boulder)
  {
    const x = $gamePlayer.occupiedTileX();
    const y = $gamePlayer.occupiedTileY();

    // a player pressed against the boulder counts as standing in its tile, and its own is the one it rounds to.
    if (x === boulder.x && y === boulder.y) return { x: Math.round($gamePlayer.x), y: Math.round($gamePlayer.y) };

    return { x, y };
  }

  /**
   * Floods out from where the player stands, with the boulder where it is in this state.
   * @param {Uint8Array} open Every step the floor allows.
   * @param {number} width The map's width.
   * @param {{x: number, y: number, playerX: number, playerY: number}} state Where the boulder and the player are.
   * @returns {Uint8Array} For each tile, 1 if the player can walk to it.
   */
  static #reach(open, width, state)
  {
    const reached = new Uint8Array(open.length / 4);
    const first = state.playerY * width + state.playerX;
    const queue = [ first ];
    reached[first] = 1;

    for (let head = 0; head < queue.length; head += 1)
    {
      const at = queue[head];
      const x = at % width;
      const y = (at - x) / width;

      Cartographer.Steps.forEach((step, index) =>
      {
        const next = (y + step.y) * width + x + step.x;
        const isBoulder = x + step.x === state.x && y + step.y === state.y;
        if (open[at * 4 + index] === 0 || reached[next] === 1 || isBoulder) return;

        reached[next] = 1;
        queue.push(next);
      });
    }

    return reached;
  }

  /**
   * Unwinds a solved search back into its pushes, first to last.
   * @param {{previous: object|null, direction: number}} state The state the boulder landed in.
   * @returns {number[]}
   */
  static #unwind(state)
  {
    const pushes = [];

    for (let at = state; at.previous !== null; at = at.previous)
    {
      pushes.unshift(at.direction);
    }

    return pushes;
  }
}

export default Pusher;
//endregion Pusher
