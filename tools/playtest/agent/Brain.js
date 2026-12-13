//region Brain
import Builder from './Builder.js';
import Cartographer from './Cartographer.js';
import Explorer from './Explorer.js';
import Eyes from './Eyes.js';
import Fighter from './Fighter.js';
import Hints from './Hints.js';
import Journal from './Journal.js';
import Laps from './Laps.js';
import Ledger from './Ledger.js';
import Medic from './Medic.js';
import Menus from './Menus.js';
import Odds from './Odds.js';
import Pusher from './Pusher.js';
import Reflexes from './Reflexes.js';
import Slotter from './Slotter.js';
import Talker from './Talker.js';
import Thumbs from './Thumbs.js';
import Tinker from './Tinker.js';
import Walker from './Walker.js';

const fs = globalThis.require('fs');

/**
 * Runs the bot once a frame: looks at the game, decides, and presses.
 *
 * The decision is a plain list of priorities, read top to bottom and stopping at the first thing that
 * applies. A message on screen beats everything, a cutscene means keeping hands off the controller,
 * getting out of the way of an attack beats any plan, an enemy in the way comes before wandering, and only
 * once there is nothing left to try does it go looking for a fight or turn back. That list is the whole of
 * the bot's personality.
 *
 * It also keeps score. A run ends in one of a few ways, and how it ended is the point of the exercise:
 * reaching the goal is a pass, and getting stuck, dying or crashing the game are all findings.
 */
class Brain
{
  /**
   * The map a run is trying to reach. The Crossroads sits just outside the first dungeon, and the only
   * way to it is through everything the tutorial has.
   * @type {number}
   */
  static GoalMapId = 14;

  /**
   * The common event a practice start runs: the debug grant of every field tool in the game.
   * @type {string}
   */
  static PracticeEventName = 'DEBUG: get tools';

  /**
   * How many game overs a run takes before the bot stops trying.
   * @type {number}
   */
  static GameOverLimit = 3;

  /**
   * How many game overs a zone run takes before the bot stops trying. A zone's last save can lie outside it, as the
   * Earthen Layer's does, so every game over costs the walk back in and meets maps whose enemy pools have rolled
   * again. Trying again is what a player does there, and the clock still ends the run.
   * @type {number}
   */
  static ZoneGameOverLimit = 10;

  /**
   * How many frames to wait after arriving on a map before taking its picture, so that it has faded in.
   * @type {number}
   */
  static ShotDelay = 45;

  /**
   * How many frames apart the slower checks on the world run.
   * @type {number}
   */
  static WatchEvery = 30;

  /**
   * The fewest frames between two lines saying which branch of the decisions holds the character. Changes closer
   * together than this are counted into the next line instead of each getting one.
   * @type {number}
   */
  static HolderNoteGap = 120;

  /**
   * How many frames of nothing changing to stand around for once the bot is out of ideas.
   * @type {number}
   */
  static PauseFrames = 300;

  /**
   * How long the save point gets to set its page off once the party stands on it, in frames.
   * @type {number}
   */
  static SaveWaitFrames = 30;

  /**
   * How many frames of nothing changing before whatever is being attempted gets dropped.
   * @type {number}
   */
  static RestlessFrames = 1800;

  /**
   * How many frames of nothing changing before a run is called stuck.
   * @type {number}
   */
  static StuckFrames = 5400;

  /**
   * How long a patient run goes with nothing changing before it is called stuck anyway, in frames: ten minutes. That
   * is long enough to wait out a long scene or several rounds of the 120-second respawn, and short of the three and a
   * half hours one pilot spent stepping out of a single Foxglove's attacks.
   * @type {number}
   */
  static PatientStuckFrames = 36000;

  /**
   * How many other maps a map's doors have to lead to for it to count as a crossroads. Every route crosses a
   * crossroads, so once the bot has walked through one it never turns back from it again: there it walks past what
   * it will not fight, and runs only when something comes after it. The first time in, it gets sized up like any
   * other map, since a mine with three tunnels out of it is still a mine.
   * @type {number}
   */
  static CrossroadsWays = 3;

  /**
   * The most game frames a single rendered frame is allowed to run, so that a slow stretch cannot wind
   * up an endless debt of frames to catch up on.
   * @type {number}
   */
  static MostFramesPerTick = 60;

  /**
   * How often the darkness gets repainted while the game is being drawn for a film, in milliseconds.
   * @type {number}
   */
  static FilmLightingMs = 66;

  /**
   * How often the darkness gets repainted when nobody is watching, in milliseconds. It only needs to
   * be right for the odd screenshot.
   * @type {number}
   */
  static TurboLightingMs = 500;

  /**
   * What this run was told.
   * @type {{runDirectory: string, doneMarker: string, minutes: number, speed: number, draw: boolean,
   * story: boolean, reflexes: string, patient: boolean, build: boolean, archetypes: object|null,
   * checkpoint: string, checkpointDirectory: string, from: string, fromSlot: number, goalMap: number,
   * goalQuest: string, goalSwitch: number, ready: string, zone: string, practice: number[]|null,
   * knowhow: {answers: object[], boulders: object[], gates: object[], locks: object[], maps: number[],
   * saves: object[]}|null, explored: object|null}}
   */
  #config;

  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * The hands doing the pressing.
   * @type {Thumbs}
   */
  #thumbs = new Thumbs();

  /**
   * The part that gets through dialogue.
   * @type {Talker}
   */
  #talker;

  /**
   * The part that gets through menus.
   * @type {Menus}
   */
  #menus;

  /**
   * The part that fights.
   * @type {Fighter}
   */
  #fighter;

  /**
   * The part that gets out of the way.
   * @type {Reflexes}
   */
  #reflexes;

  /**
   * The part that decides where to go.
   * @type {Explorer}
   */
  #explorer;

  /**
   * The books on every hit in the game.
   * @type {Ledger}
   */
  #ledger = new Ledger();

  /**
   * Whether the run is over.
   * @type {boolean}
   */
  #isFinished = false;

  /**
   * When the run started, in real time.
   * @type {number}
   */
  #startedAt = Date.now();

  /**
   * The frame the first map came up on, which is when the clock a player would care about starts.
   * @type {number}
   */
  #firstMapFrame = -1;

  /**
   * The map the player was on last frame.
   * @type {number}
   */
  #mapId = 0;

  /**
   * The maps the run went through, in order.
   * @type {{mapId: number, name: string, at: string}[]}
   */
  #mapLog = [];

  /**
   * The frame a picture of this map is due on, or 0 when none is.
   * @type {number}
   */
  #shotDueAt = 0;

  /**
   * Whether the map's interpreter was running last frame, which is how an event starting gets noticed.
   * @type {boolean}
   */
  #wasRunningEvent = false;

  /**
   * The last frame anything changed.
   * @type {number}
   */
  #lastProgressFrame = 0;

  /**
   * Whether the bot has already lost patience with what it is doing.
   * @type {boolean}
   */
  #isRestless = false;

  /**
   * What had been found by each arrival in the map log, kept in step with it. It is how a bounce between two maps
   * with nothing new along the way gets told apart from walking back through them to somewhere new.
   * @type {string[]}
   */
  #arrivalMarks = [];

  /**
   * The tiles that have been stood on.
   * @type {Set<string>}
   */
  #tilesSeen = new Set();

  /**
   * A summary of the switches and self switches, which changes whenever the world does.
   * @type {string}
   */
  #worldMark = '';

  /**
   * A summary of the quest log.
   * @type {string}
   */
  #questMark = '';

  /**
   * A summary of the enemies' health, which changes whenever anything lands a hit.
   * @type {number}
   */
  #foeHealth = -1;

  /**
   * The total of everybody's kills, pages and the like at the last look.
   * @type {number}
   */
  #tally = 0;

  /**
   * Which party members were down at the last look.
   * @type {Set<number>}
   */
  #fallen = new Set();

  /**
   * The last enemy hit to land on each actor since they last fell, by actor id, as "attacker's skill for damage".
   * @type {Map<number, string>}
   */
  #lastHits = new Map();

  /**
   * The branch of the decisions that last held the character, or empty before the first.
   * @type {string}
   */
  #holder = '';

  /**
   * The frame the branch holding the character took over.
   * @type {number}
   */
  #holderSince = 0;

  /**
   * The frame the last line about which branch holds was written.
   * @type {number}
   */
  #holderNotedAt = -Infinity;

  /**
   * How many changes of branch have gone by since that line without one of their own.
   * @type {number}
   */
  #quickChanges = 0;

  /**
   * How many times a party member has gone down.
   * @type {number}
   */
  #falls = 0;

  /**
   * The lowest share of their health each party member has been down to, by name.
   * @type {Map<string, number>}
   */
  #lowestHealth = new Map();

  /**
   * The states worth knowing about at a fall, as last seen on each party member while standing, by actor id. A fall
   * clears every state, so what was running is read from the frame before it.
   * @type {Map<number, string>}
   */
  #statesBeforeFall = new Map();

  /**
   * The floors whose way on stays shut until enough of their counted foes are down, from the zone's knowhow: the map,
   * the switch that opens it, the variable that counts, how many that needs, and the events whose foes count.
   * @type {{map: number, switch: number, variable: number, needs: number, foes: number[]}[]}
   */
  #locks = [];

  /**
   * The tile a wait on a locked floor is kept at, at or beside a spot one of its counted foes stands up on again, or
   * null when no wait is under way.
   * @type {{x: number, y: number}|null}
   */
  #lockSpot = null;

  /**
   * The legs a wait on a locked floor walks to its tile with, its own, so that no other part's walk gets taken over.
   * @type {Walker}
   */
  #lockWalker;

  /**
   * The map a walk out is going straight back into, so that its boulder is built anew where it started; 0 when no
   * walk out is under way.
   * @type {number}
   */
  #resetTrip = 0;

  /**
   * The save points the zone's knowhow names: the map, the event, and the switches whose turning on is progress worth
   * keeping there.
   * @type {{map: number, event: number, after: number[]}[]}
   */
  #saves = [];

  /**
   * The legs a walk to a save point takes, its own, so that no other part's walk gets taken over.
   * @type {Walker}
   */
  #saveWalker;

  /**
   * How many saves the game had made when last looked at, which is how a save, or a reload going back to one, gets
   * noticed; -1 before the first look.
   * @type {number}
   */
  #saveCount = -1;

  /**
   * How many of the save points' switches were on when the game was last saved or loaded. More on than that is
   * progress a game over would take away.
   * @type {number}
   */
  #keptSwitches = 0;

  /**
   * The walk to the save point on this map: its tile, the frame the walk got there, whether it has stepped off and back
   * on, and whether it is over for this visit; null when none has set off.
   * @type {{x: number, y: number, arrivedAt: number, hasSteppedOff: boolean, isOver: boolean}|null}
   */
  #saveTrip = null;

  /**
   * The maps whose lock has been seen open, so that each opening is written down once.
   * @type {Set<number>}
   */
  #openLocks = new Set();

  /**
   * How many times the whole party has gone down.
   * @type {number}
   */
  #gameOvers = 0;

  /**
   * Whether the game over screen is the one up, so that one screen only counts once.
   * @type {boolean}
   */
  #isOnGameOver = false;

  /**
   * The part that builds the duo between fights, or null when this run leaves the build alone.
   * @type {Builder|null}
   */
  #builder = null;

  /**
   * Whether the build is owed a visit, which it is once on every map, as soon as no fight is on.
   * @type {boolean}
   */
  #isBuildDue = false;

  /**
   * The map whose arrival ends the run, or 0 when a quest step does instead.
   * @type {number}
   */
  #goalMapId = 0;

  /**
   * How the goal was reached, once it has been and a checkpoint is waiting to be written; empty until then.
   * @type {string}
   */
  #goalReason = '';

  /**
   * The frame the goal was reached on, which bounds how long the checkpoint waits for the scene to settle.
   * @type {number}
   */
  #goalFrame = 0;

  /**
   * Whether the checkpoint's save is in flight, during which the game is left entirely alone.
   * @type {boolean}
   */
  #isSavingCheckpoint = false;

  /**
   * What sizes up enemies and maps against the party.
   * @type {Odds}
   */
  #odds;

  /**
   * The name of the last enemy run from, or empty if nothing has been.
   * @type {string}
   */
  #lastFled = '';

  /**
   * What listens to the game for which way to go, and for when to turn back.
   * @type {Hints}
   */
  #hints;

  /**
   * The part that brings a fallen partner back.
   * @type {Medic}
   */
  #medic;

  /**
   * The map the party walked in from, or 0 if this map was loaded into rather than walked into.
   * @type {number}
   */
  #cameFrom = 0;

  /**
   * Whether the bot is running from something right now, through a door.
   * @type {boolean}
   */
  #isFleeing = false;

  /**
   * Whether the bot arrived on this map running from something on the last one, which makes the last one the
   * place not to run back to.
   * @type {boolean}
   */
  #arrivedFleeing = false;

  /**
   * The common event a new game runs before anything else, to put the party where this run starts: a link from
   * `--ready`, or the debug tool grant for `--practice`; empty when the run starts the ordinary way.
   * @type {string}
   */
  #startEventName = '';

  /**
   * Whether the start event has yet to finish putting the party in place. Nothing is played or watched until it has,
   * so the run, its clock and its map log all begin where the start leaves the party.
   * @type {boolean}
   */
  #isStarting = false;

  /**
   * Whether finishing the link is this run's goal, which it is for a link run told to write a checkpoint and given no
   * other goal: that is how a link gets played once and reused.
   * @type {boolean}
   */
  #isLinkTheGoal = false;

  /**
   * The part that uses field tools on the gates only they open.
   * @type {Tinker}
   */
  #tinker;

  /**
   * The part that fills the party's empty skill slots from the game's own assign screen.
   * @type {Slotter}
   */
  #slotter;

  /**
   * The part that pushes a puzzle's boulder onto its mark.
   * @type {Pusher}
   */
  #pusher;

  /**
   * @param {object} config What this run was told.
   * @param {Journal} journal Where lines go.
   */
  constructor(config, journal)
  {
    this.#config = config;
    this.#journal = journal;
    this.#setUpGoal(config);
    this.#setUpStart(config);

    if (config.build) this.#builder = new Builder(journal, config.archetypes);

    const walker = new Walker(this.#thumbs);
    const knowhow = config.knowhow ?? { answers: [], boulders: [], gates: [], locks: [], maps: [], saves: [] };
    this.#locks = knowhow.locks;
    this.#saves = knowhow.saves;
    this.#hints = new Hints(journal);
    this.#medic = new Medic(journal);
    this.#menus = new Menus(this.#thumbs, journal, config.fromSlot);
    this.#talker = new Talker(this.#thumbs, journal, () => this.#wantsToSave(), config.story, this.#hints,
      knowhow.answers);
    const { meleeReachShare } = Reflexes.Profiles[config.reflexes];

    this.#odds = new Odds(journal);
    this.#fighter = new Fighter(this.#thumbs, walker, journal, meleeReachShare, this.#odds);
    this.#reflexes = new Reflexes(this.#thumbs, walker, journal, config.reflexes,
      battler => this.#fighter.noteReach(battler));
    this.#explorer = new Explorer(this.#thumbs, walker, journal, this.#hints);

    // field work walks routes of its own, so that a walk the explorer left behind never gets taken over halfway.
    const onFieldWork = () => this.#onFieldWork();
    this.#tinker = new Tinker(this.#thumbs, new Walker(this.#thumbs), journal, onFieldWork, knowhow.gates);
    this.#slotter = new Slotter(journal);
    this.#pusher = new Pusher(this.#thumbs, new Walker(this.#thumbs), journal, onFieldWork, knowhow.boulders);
    this.#lockWalker = new Walker(this.#thumbs);
    this.#saveWalker = new Walker(this.#thumbs);

    // a puzzle's boulder is the pusher's to move: pressing on it to see what it does shoves it somewhere at random,
    // and one shove into a corner can leave the puzzle unsolvable until the map is left and come back to.
    knowhow.boulders.forEach(({ map, boulder }) => this.#explorer.leaveAlone(map, boulder));

    // a zone is one area's job: once inside it, nothing outside it is worth a step, chases included.
    this.#explorer.confineTo(knowhow.maps);

    // a leg from a checkpoint carries on from what the leg that wrote it explored.
    if (config.explored !== null) this.#explorer.restore(config.explored);
  }

  /**
   * Works out what ends the run. Every goal given has to be met together, and a run given none at all aims for the
   * Crossroads, as every run always has; a run from a link or a practice start is given no such default, since the
   * Crossroads means nothing to wherever it starts.
   * @param {object} config What this run was told.
   */
  #setUpGoal(config)
  {
    const { goalMap, goalQuest, goalSwitch, ready, practice, checkpoint } = config;
    const hasGoal = goalMap !== 0 || goalQuest !== '' || goalSwitch !== 0;
    const isOrdinaryStart = ready === '' && practice === null;

    this.#goalMapId = hasGoal || isOrdinaryStart === false ? goalMap : Brain.GoalMapId;
    this.#isLinkTheGoal = ready !== '' && checkpoint !== '' && hasGoal === false;
  }

  /**
   * Works out which common event a new game runs first, if any.
   * @param {object} config What this run was told.
   */
  #setUpStart(config)
  {
    if (config.ready !== '') this.#startEventName = `rdy4 ${config.ready}`;
    if (config.practice !== null) this.#startEventName = Brain.PracticeEventName;

    this.#isStarting = this.#startEventName !== '';
  }

  //region install
  /**
   * Plugs the bot into the running game. Called once, with the engine and every plugin already loaded.
   */
  install()
  {
    this.#hookFrames();
    this.#hookCrashes();
    this.#hookPacing();
    this.#hookLighting();
    this.#hookDamage();
    this.#hookNewGame();

    // the odds read the danger indicator's power level, which a switched-off plugin leaves undefined.
    if (Odds.ensurePowerLevel() === 'lifted')
    {
      this.#journal.note('the danger indicator is switched off in the plugin list, so its power level was lifted '
        + `from the shipped ${Odds.IndicatorFile}, and nothing else of it runs.`);
    }

    // a run without a film has nobody to draw for, and drawing is most of what a frame costs.
    if (this.#config.draw === false)
    {
      Graphics._canRender = () => false;
    }

    // focus is a property of a desktop this run does not have.
    SceneManager.isGameActive = () => true;
  }

  /**
   * Hooks the top of the game's frame, so that the bot sees and presses at the same point every frame,
   * however many of them are being run. Reaction times stay in game frames no matter the speed.
   */
  #hookFrames()
  {
    const brain = this;
    const originalUpdateMain = SceneManager.updateMain;

    SceneManager.updateMain = function()
    {
      brain.#frame();
      originalUpdateMain.call(this);
    };
  }

  /**
   * Hooks the handler the engine stops the game with, because a crash is the loudest finding of all.
   */
  #hookCrashes()
  {
    const brain = this;
    const originalCatchException = SceneManager.catchException;

    SceneManager.catchException = function(error)
    {
      const text = error && error.stack ? error.stack : String(error);
      brain.#finish('crashed', text.slice(0, 1500));
      originalCatchException.call(this, error);
    };
  }

  /**
   * Replaces the engine's pacing with a simple debt of frames owed by the wall clock.
   * Left alone, the engine runs one or two game frames for every frame drawn, so software rendering
   * would play the game in slow motion. Paying the debt off instead means a speed of 1 is real time on
   * film however few frames got drawn, and any higher speed is that many times faster.
   */
  #hookPacing()
  {
    const framesPerMillisecond = this.#config.speed * 60 / 1000;
    let last = performance.now();
    let owed = 0;

    SceneManager.determineRepeatNumber = () =>
    {
      const now = performance.now();
      owed = Math.min(owed + (now - last) * framesPerMillisecond, Brain.MostFramesPerTick);
      last = now;

      const due = Math.floor(owed);
      owed -= due;

      return due;
    };
  }

  /**
   * Hooks every action as it is applied, so that the ledger hears about each hit from the game itself.
   */
  #hookDamage()
  {
    const brain = this;
    const ledger = this.#ledger;
    const reflexes = this.#reflexes;
    const originalApply = Game_Action.prototype.apply;

    Game_Action.prototype.apply = function(target)
    {
      originalApply.call(this, target);
      ledger.record(this, target);
      reflexes.onHit(this, target);
      brain.#noteHit(this, target);
    };
  }

  /**
   * Remembers the last enemy hit to land on each actor, the partner as much as the one being played, so the line
   * that notes someone falling can say what did it, and what health it left them with: anything that hit left
   * standing went some other way, to a state ticking or the ground. A hit landing is also an enemy reaching the duo,
   * which is what the fighter's pin goes by.
   * @param {Game_Action} action The action just applied.
   * @param {Game_Battler} target Whoever it was applied to.
   */
  #noteHit(action, target)
  {
    const subject = action.subject();
    if (target.isActor() === false || subject.isEnemy() === false || target.result().isHit() === false) return;

    const hit = `${subject.name()}'s ${action.item().name} for ${target.result().hpDamage}, leaving ${target.hp}`;
    this.#lastHits.set(target.actorId(), hit);
    this.#fighter.noteReach(subject);
  }

  /**
   * Hooks the start of a new game, for a run that begins somewhere other than the beginning. The start event is
   * reserved the moment the game objects exist, and a reserved common event is the first thing a map's interpreter
   * takes on, ahead of every autorun on the opening map, so the intro never gets a frame.
   */
  #hookNewGame()
  {
    if (this.#isStarting === false) return;

    const brain = this;
    const originalSetupNewGame = DataManager.setupNewGame;

    DataManager.setupNewGame = function()
    {
      originalSetupNewGame.call(this);
      brain.#reserveStart();
    };
  }

  /**
   * Reserves the start event for the game just set up, found by its name so that ids can move under it. A practice
   * start also opens the game where the practice is, rather than at the intro.
   */
  #reserveStart()
  {
    const startEvent = $dataCommonEvents.find(event => event !== null && event.name === this.#startEventName);

    // a start that is not there would quietly play the intro instead, and report on the wrong thing.
    if (startEvent === undefined)
    {
      this.#finish('no start', `there is no common event named "${this.#startEventName}"`);
      return;
    }

    $gameTemp.reserveCommonEvent(startEvent.id);
    this.#journal.note(`starts from common event ${startEvent.id}, "${this.#startEventName}".`);

    if (this.#config.practice === null) return;

    const [ mapId, x, y ] = this.#config.practice;
    $gamePlayer.reserveTransfer(mapId, x, y, 2, 0);
    this.#journal.note(`a practice start, on map ${mapId} at ${x},${y}. Never a finding about the game.`);
  }

  /**
   * Stops the darkness being repainted every game frame. A graphics card does that in nothing flat, and
   * a software renderer spends most of a frame on it, which would put the whole run at its mercy. All it
   * changes is how often the picture of the light is refreshed, never anything a character can touch.
   */
  #hookLighting()
  {
    const interval = this.#config.draw ? Brain.FilmLightingMs : Brain.TurboLightingMs;
    const originalRenderComposite = Sprite_LightMask.prototype.renderComposite;
    let lastPainted = 0;

    Sprite_LightMask.prototype.renderComposite = function()
    {
      const now = performance.now();
      if (now - lastPainted < interval) return;

      lastPainted = now;
      originalRenderComposite.call(this);
    };
  }

  //endregion install

  //region frame
  /**
   * Plays one frame.
   */
  #frame()
  {
    if (this.#isFinished) return;

    this.#update();

    // something above may have called the run, and a finished bot keeps its hands off.
    if (this.#isFinished === false) this.#thumbs.apply();
  }

  /**
   * Works out which screen this is and plays it.
   */
  #update()
  {
    const scene = SceneManager._scene;

    if (Date.now() - this.#startedAt > this.#config.minutes * 60_000)
    {
      this.#finish('out of time', `still going after ${this.#config.minutes} real minutes`);
      return;
    }

    if (scene === null) return;

    if (scene.constructor.name === 'Scene_Map')
    {
      this.#isOnGameOver = false;
      this.#playMap(scene);
      return;
    }

    if (scene.constructor.name === 'Scene_Gameover') this.#noteGameOver();

    this.#menus.update(scene);
  }

  /**
   * Plays a frame of the map. This list is the bot's priorities, top to bottom.
   * @param {Scene_Map} scene The map scene.
   */
  #playMap(scene)
  {
    // between maps there is nothing to see and nothing to press, and a checkpoint being saved has the game alone.
    if (scene.isActive() === false || $gamePlayer.isTransferring() || this.#isSavingCheckpoint) return;

    // a run from a start event plays nothing until that event has put the party where the run begins.
    if (this.#isStarting)
    {
      this.#watchStart(scene);
      return;
    }

    this.#watch();
    if (this.#isFinished) return;

    // a scene that never settles, a tutorial waiting on a press the bot does not know, still gets its checkpoint,
    // mid-scene, once the bot has waited as long as it waits for anything.
    if (this.#goalReason !== '' && Graphics.frameCount - this.#goalFrame >= Brain.RestlessFrames)
    {
      this.#journal.note('the scene never settled, so the checkpoint is written mid-scene.');
      this.#writeCheckpoint();
      return;
    }

    this.#reflexes.look(scene);

    if ($gameMessage.isBusy())
    {
      this.#markProgress();
      this.#talker.update(scene);
      return;
    }

    // a target picker holds the player still until it is answered, so it is answered before the stillness counts as a
    // cutscene.
    if (this.#fighter.confirmTarget()) return;

    // hands off during a cutscene: a move route has the character, not the player.
    if ($gameMap.isEventRunning() || $gamePlayer.canMove() === false) return;

    this.#talker.clearMemory();

    // the goal is behind it and the scene has settled, so the checkpoint can be written.
    if (this.#goalReason !== '')
    {
      this.#writeCheckpoint();
      return;
    }

    // the build gets its visit between fights, once per map.
    if (this.#isBuildDue && this.#isInFight() === false)
    {
      this.#isBuildDue = false;
      this.#builder.run(`map ${this.#mapId}`);
    }

    // a warning the game just gave is acted on as soon as the scene that gave it lets go.
    this.#heedWarning();

    this.#takeAction();
  }

  /**
   * Waits out the start event, getting through anything it says on the way. It is done once it has come off the
   * reserve and nothing is running: wherever the party stands then is where the run begins, and with a link as the
   * goal, that is the goal reached.
   * @param {Scene_Map} scene The map scene.
   */
  #watchStart(scene)
  {
    if ($gameMessage.isBusy())
    {
      this.#talker.update(scene);
      return;
    }

    if ($gameTemp.isCommonEventReserved() || $gameMap.isEventRunning()) return;

    this.#isStarting = false;
    const party = $gameParty.members()
      .map(member => `${member.name()} level ${member.level}`)
      .join(', ');
    const at = `${$gamePlayer.x.toFixed(1)},${$gamePlayer.y.toFixed(1)}`;
    this.#journal.note(`the start is done: map ${$gameMap.mapId()} at ${at}, with ${party}.`);

    // what the start left them in, before the build gets its first visit and changes any of it.
    this.#journal.note(`dressed by the start: ${this.#describeDress()}`);

    if (this.#isLinkTheGoal) this.#reachGoal(`the link "${this.#startEventName}" is done`);
  }

  /**
   * Describes each of the party's class and what they wear, slot by slot with each piece's id, which is how a start
   * that dresses the duo gets checked against what it was meant to put on them.
   * @returns {string}
   */
  #describeDress()
  {
    return $gameParty.members()
      .map(member =>
      {
        const slots = member.equipSlots();
        const pieces = member.equips()
          .map((item, slotId) => `${$dataSystem.equipTypes[slots[slotId]]} ${item ? `${item.id} ${item.name}` : 'empty'}`)
          .join(', ');

        return `${member.name()} class ${member.currentClass().id} [${pieces}]`;
      })
      .join('; ');
  }

  /**
   * Does the next thing a player would do, with the character free to move.
   */
  #takeAction()
  {
    // getting out of the way comes first, and whatever else was going on can wait a second.
    if (this.#reflexes.update()) return;

    const branch = this.#decide();
    this.#noteHolder(branch);

    // and wherever that came to, nobody walks into a telegraph they can see.
    this.#reflexes.review();
  }

  /**
   * Picks the next thing to do with a character that is in no immediate danger.
   * @returns {string} The name of the branch that took the frame, for the journal.
   */
  #decide()
  {
    // a new class, level, skill or piece of equipment can change what the loadout and assign screens offer, so empty
    // slots get filled before anything else.
    this.#slotter.update();

    // whatever nearby it will not fight gets a berth on every route worked out this frame.
    const threats = this.#fighter.threats();
    this.#explorer.keepClearOf(threats);

    // on the way out through a door, running or turning back, nothing else gets a look in until it is through.
    if (this.#explorer.isLeaving() && this.#explorer.update(1)) return 'leaving';

    // a walk out of a boulder's room turns straight round on the map it stepped out to.
    if (this.#headBackForReset()) return 'reset trip';

    // a map turned back from is only ever walked out of: a way out that got dropped is picked up again, rather than
    // exploring further into the place it decided to leave.
    if (this.#explorer.isClosedWay(this.#mapId) && this.#cameFrom !== 0
      && this.#explorer.leaveFor(this.#cameFrom, `still heading back from map ${this.#mapId}`)) return 'closed way';

    // a reload that put the party back outside its zone walks it back in, the way it first came.
    if (this.#explorer.headBackToZone()) return 'back to zone';

    // something it will not fight coming after it is something to run from.
    if (this.#runFromChaser()) return 'run from chaser';

    // pinned by something it will not fight whose attacks keep reaching it, it gets out of that thing's reach, since
    // dodging it forever wins nothing.
    if (this.#fighter.stepOutOfReach()) return 'step out of reach';

    // a partner down gets brought back as soon as nothing is fighting.
    if (this.#medic.update(this.#isInFight() === false)) return 'medic';

    // a practice start is a tools drill, so the gates come before anything else the map has to offer.
    if (this.#config.practice !== null && this.#tinker.update()) return 'practice tools';

    // an enemy in the way comes first.
    if (this.#fighter.engage()) return 'engage';

    // a floor that stays shut until enough of its counted foes are down gets those foes hunted before anything else on
    // it is looked at.
    const lock = this.#shutLock();
    if (lock !== null && this.#fighter.hunt(lock.foes))
    {
      // a hunt ends whatever wait it broke off, and the next wait picks its tile afresh from wherever this one ends.
      this.#lockSpot = null;
      return 'lock hunt';
    }

    // progress a game over would take away gets kept at the save point, whenever the party stands on its map.
    if (this.#goSave()) return 'save trip';

    // then everything on this map, and anywhere new.
    if (this.#explorer.update(1)) return 'explore';

    // then a gate that only a field tool opens, with that tool in the bag. A gate is a way on, and hunting is what the
    // bot falls back on once it has run out of those, so a far-off fight never takes the party away from one.
    if (this.#tinker.update()) return 'tinker';

    // then some rooms do not open until everything in them is dead.
    if (this.#fighter.hunt()) return 'hunt';

    // then a puzzle's boulder that is not on its mark yet.
    if (this.#pusher.update()) return 'push';

    // a boulder resting between tiles gets its room walked out of and back into, which builds it anew.
    if (this.#startResetTrip()) return 'reset trip';

    // a locked floor with none of its counted foes standing within reach waits by their spots for them to stand up
    // again, rather than being explored away from.
    if (lock !== null && this.#waitAtLock(lock)) return 'lock wait';

    // then going back the way it came, which may reveal something that changed.
    if (this.#explorer.update(2)) return 'explore again';

    // the last enemy falling and the door opening are not the same frame, so give the world a moment.
    if (Graphics.frameCount - this.#lastProgressFrame < Brain.PauseFrames) return 'pause';

    // then starting over from the top, in case that is what it takes.
    if (this.#explorer.startNextPass()) return 'next pass';

    // a probe driving the story itself empties rooms and plays long scenes between its steps; a patient run
    // stands and waits for whatever it does next, and only the clock ends it.
    if (this.#config.patient) return 'patient wait';

    // a way shut for being too dangerous is still a way, so the reason names every one of them.
    const closed = this.#explorer.closedWays();
    const shut = closed.length === 0 ? '' : `; closed for now: ${closed.join(', ')}`;
    this.#finish('stuck', `every door, event and enemy within reach has been tried, and nothing moved${shut}`);

    return 'stuck';
  }

  /**
   * Finds the lock on the floor the party stands on, while it is still shut.
   * @returns {{map: number, switch: number, variable: number, needs: number, foes: number[]}|null} Null on a floor
   * with no lock, or once its switch is on.
   */
  #shutLock()
  {
    const lock = this.#locks.find(({ map }) => map === this.#mapId);
    if (lock === undefined || $gameSwitches.value(lock.switch)) return null;

    return lock;
  }

  /**
   * Waits on a locked floor whose counted foes are all down or out of reach, at a tile by one of their spots. None of
   * them carries a respawn tag, so CA's J-ABS default stands each one up again two minutes after it falls, with the
   * party still on the floor; stepping off sooner gains nothing, since a respawn not yet due also keeps it down when
   * the floor is built anew. The hunt comes before this every frame, so the first one to stand up again gets hunted.
   * @param {{map: number, variable: number, needs: number, foes: number[]}} lock The floor's lock.
   * @returns {boolean} True if it is waiting.
   */
  #waitAtLock(lock)
  {
    if (this.#lockSpot === null && this.#pickLockSpot(lock) === false) return false;

    // walked there or held up on the way, it stands and waits either way.
    this.#lockWalker.step();

    return true;
  }

  /**
   * Picks the tile a locked floor's wait is kept at: the nearest one at or beside a spot a counted foe stands up on,
   * that the party can walk to, and sets off for it. The foes behind the lock have spots no walk reaches, so they are
   * never picked.
   * @param {{map: number, variable: number, needs: number, foes: number[]}} lock The floor's lock.
   * @returns {boolean} True if there is a tile to wait at.
   */
  #pickLockSpot(lock)
  {
    const field = Cartographer.floodFrom($gamePlayer);
    const tiles = lock.foes
      .map(eventId => $dataMap.events[eventId])
      .flatMap(({ x, y }) => [ { x, y }, ...Cartographer.Steps.map(step => ({ x: x + step.x, y: y + step.y })) ])
      .map(({ x, y }) => ({ x, y, tile: field.get(Cartographer.keyOf(x, y)) }))
      .filter(({ tile }) => tile !== undefined);
    if (tiles.length === 0) return false;

    // the nearest as the crow flies, since the spots stand close enough together for any of them to do.
    const distanceTo = ({ x, y }) => $gameMap.distance($gamePlayer.x, $gamePlayer.y, x, y);
    const [ nearest ] = tiles.sort((left, right) => distanceTo(left) - distanceTo(right));
    this.#lockWalker.follow(Cartographer.routeTo(nearest.tile));
    this.#lockSpot = { x: nearest.x, y: nearest.y };

    const count = $gameVariables.value(lock.variable);
    this.#journal.note(`waits at ${nearest.x},${nearest.y} for map ${lock.map}'s counted foes to stand up again, `
      + `${count} of ${lock.needs} down.`);

    return true;
  }

  /**
   * Walks out of a map whose boulder came to rest between tiles, by the door it came in by, which is the shortest way
   * out and back: the map is built anew on the way back in, and the boulder with it, where it started.
   * @returns {boolean} True if it is walking out.
   */
  #startResetTrip()
  {
    // a map loaded into from a save has no door known to have been come in by.
    if (this.#pusher.resetMap() !== this.#mapId || this.#cameFrom === 0) return false;

    const reason = `walks out to map ${this.#cameFrom} and straight back, so map ${this.#mapId}'s boulder is built `
      + 'again where it started';
    if (this.#explorer.leaveFor(this.#cameFrom, reason) === false) return false;

    this.#resetTrip = this.#mapId;
    return true;
  }

  /**
   * Walks onto the save point on this map when progress a game over would take away has been made since the last
   * save. Stepping onto it is all a player does there: its page asks, and the answer to a save is always yes. A touch
   * that sets nothing off gets one step off and back on, and after that the walk is over for this visit.
   * @returns {boolean} True if it is walking to the save point or waiting on it.
   */
  #goSave()
  {
    const point = this.#saves.find(({ map }) => map === this.#mapId);
    if (point === undefined || this.#switchesOn() <= this.#keptSwitches) return false;
    if (this.#saveTrip === null) return this.#setOffToSave(point);
    if (this.#saveTrip.isOver || this.#saveWalker.step() === 'walking') return this.#saveTrip.isOver === false;

    // standing on it, the page gets a moment to go off before anything is made of it.
    if (this.#saveTrip.arrivedAt === 0) this.#saveTrip.arrivedAt = Graphics.frameCount;
    if (Graphics.frameCount - this.#saveTrip.arrivedAt < Brain.SaveWaitFrames) return true;

    return this.#stepOffSave();
  }

  /**
   * Sets off for the save point's tile, or calls the walk over for this visit when there is no way to it.
   * @param {{map: number, event: number}} point The save point.
   * @returns {boolean} True if it set off.
   */
  #setOffToSave(point)
  {
    const { x, y } = $dataMap.events[point.event];
    const tile = Cartographer.floodFrom($gamePlayer)
      .get(Cartographer.keyOf(x, y));
    this.#saveTrip = { x, y, arrivedAt: 0, hasSteppedOff: false, isOver: tile === undefined };
    if (tile === undefined) return false;

    this.#saveWalker.follow(Cartographer.routeTo(tile));
    this.#journal.note(`heads for the save point at ${x},${y}, to keep what has been done since the last save.`);

    return true;
  }

  /**
   * Steps off the save point and back on, once, for a touch that set nothing off; a second time over, the walk is over
   * for this visit.
   * @returns {boolean} True if it is stepping off and back on.
   */
  #stepOffSave()
  {
    const trip = this.#saveTrip;
    const field = Cartographer.floodFrom($gamePlayer);
    const off = Cartographer.Steps.map(step => ({ x: trip.x + step.x, y: trip.y + step.y }))
      .find(({ x, y }) => field.has(Cartographer.keyOf(x, y)));

    trip.isOver = trip.hasSteppedOff || off === undefined;
    if (trip.isOver) return false;

    trip.hasSteppedOff = true;
    trip.arrivedAt = 0;
    this.#journal.note('steps off the save point and back on.');
    this.#saveWalker.follow([ off, { x: trip.x, y: trip.y } ]);

    return true;
  }

  /**
   * Counts the save points' switches that are on, each switch once.
   * @returns {number}
   */
  #switchesOn()
  {
    const switchIds = new Set(this.#saves.flatMap(({ after }) => after));

    return [ ...switchIds ].filter(switchId => $gameSwitches.value(switchId)).length;
  }

  /**
   * Notices a save being made, or a reload going back to one. Either way, the switches on right now are the ones a
   * game over goes back to, and any walk to the save point has done its job.
   */
  #watchSaves()
  {
    const count = $gameSystem.saveCount();
    if (count === this.#saveCount) return;

    this.#saveCount = count;
    this.#keptSwitches = this.#switchesOn();
    this.#saveTrip = null;
  }

  /**
   * Turns a walk out of a boulder's room straight round, once it has stepped off that map.
   * @returns {boolean} True if it is heading back.
   */
  #headBackForReset()
  {
    if (this.#resetTrip === 0 || this.#mapId === this.#resetTrip) return false;

    return this.#explorer.leaveFor(this.#resetTrip, `heads straight back into map ${this.#resetTrip} for its boulder`);
  }

  /**
   * Writes down which branch of the decisions holds the character, whenever that changes, and for how long the one
   * before it held. A change coming hard on the heels of the last line is counted rather than written, so two branches
   * taking turns frame by frame read as one line every {@link Brain.HolderNoteGap} frames that carries the count.
   * @param {string} branch The branch that took this frame.
   */
  #noteHolder(branch)
  {
    if (branch === this.#holder) return;

    const now = Graphics.frameCount;
    if (now - this.#holderNotedAt < Brain.HolderNoteGap)
    {
      this.#quickChanges += 1;
    }
    else
    {
      const was = this.#holder === '' ? 'nothing' : this.#holder;
      const quick = this.#quickChanges === 0 ? '' : `, after ${this.#quickChanges} quicker changes`;
      this.#journal.note(`holds: ${branch} (${was} held ${now - this.#holderSince} frames${quick})`);

      this.#holderNotedAt = now;
      this.#quickChanges = 0;
    }

    this.#holder = branch;
    this.#holderSince = now;
  }

  /**
   * Takes note of field work changing the map: a gate gone, a gap crossed or a boulder moved all open ground the
   * explorer has not looked at yet, and every bit of it counts as getting somewhere.
   */
  #onFieldWork()
  {
    this.#markProgress();
    this.#explorer.onWorldChanged();
    this.#pusher.onWorldChanged();
    this.#tinker.onWorldChanged();
  }

  /**
   * Gets away from an enemy it will not fight that has come after it. The first choice is to keep going the way it
   * was going: on to the door it wanted, or the one the game's hints point to, by a way round the enemy. Only with
   * no way round to any door ahead does it run back out the door it came in by, since the map behind it is one it
   * already got through, and failing that the nearest door back to anywhere already seen, then the nearest of any.
   * Breaking away on foot is a race the bot loses to anything faster than it, and a door ends every chase.
   * @returns {boolean} True if it is getting away.
   */
  #runFromChaser()
  {
    const chaser = this.#fighter.trackChaser();
    if (chaser === null) return false;

    this.#lastFled = chaser.getBattler()
      .name();
    const chase = this.#describeChase(chaser);

    // pressing on past it, the way it was already going, comes first.
    if (this.#explorer.pressOn(`walks around: ${chase}`, this.#cameFrom)) return this.#explorer.update(1);

    // with no door in reach, there is nowhere to run, and the frame goes to whatever else is going on. a map it
    // only just ran from is the last place to run back to, since whatever chased it there is still there.
    const reason = `runs from: ${chase}, with no way round it to a door ahead`;
    const avoid = this.#arrivedFleeing ? this.#cameFrom : 0;
    if (this.#explorer.leaveFor(this.#cameFrom, reason, avoid) === false) return false;

    this.#isFleeing = true;

    return this.#explorer.update(1);
  }

  /**
   * Describes a chase for the journal: who is chasing, and where each side stands and how fast it moves, which
   * between them say whether a way round can win the race to a door.
   * @param {JABS_Battler} chaser The enemy giving chase.
   * @returns {string}
   */
  #describeChase(chaser)
  {
    const enemy = chaser.getBattler();
    const character = chaser.getCharacter();
    const leader = $gameParty.leader();
    const at = who => `${who.x.toFixed(1)},${who.y.toFixed(1)}`;
    const speed = who => who.realMoveSpeed()
      .toFixed(1);

    return `${enemy.name()}, level ${enemy.level}, at ${at(character)} moving at ${speed(character)}, `
      + `to ${leader.name()} at ${at($gamePlayer)} moving at ${speed($gamePlayer)}`;
  }

  /**
   * Sizes up a map just walked into, and turns back if most of what lives there is hopeless. Every new map gets
   * the look, crossroads included; only a crossroads already walked through is let be, and so is a map that was
   * loaded rather than walked into.
   * @param {number} mapId The map arrived on.
   * @param {number} previousMapId The map just left, or 0 if this arrival was a load.
   * @param {boolean} wasVisited Whether the map had been stood on before this arrival.
   */
  #sizeUpArrival(mapId, previousMapId, wasVisited)
  {
    // a load has no way back that the bot walked.
    if (previousMapId === 0) return;

    // a crossroads already walked through is one every route crosses, so it is never turned back from again.
    if (wasVisited && this.#explorer.waysOut() >= Brain.CrossroadsWays) return;

    if (this.#odds.sizeUpMap() === false) return;

    this.#turnBack(mapId, previousMapId, 'too dangerous to stay');
  }

  /**
   * Acts on a warning the game gave on this map, the way it acts on a map sized up as hopeless: the way in gets
   * closed for now, and the party heads back out the way it came.
   */
  #heedWarning()
  {
    const warning = this.#hints.takeWarning();
    if (warning === '') return;

    this.#journal.note(`heeds a warning: "${warning}"`);

    // a map loaded into has no way back that the bot walked, so the warning is noted and nothing more.
    if (this.#cameFrom === 0) return;

    this.#turnBack(this.#mapId, this.#cameFrom, 'warned off by the game');
  }

  /**
   * Turns back from a map: closes the way in until the leader reaches the level the odds name, and heads out the
   * door to the map it came from. With no door off the map in reach, the run is over, cornered. A zone map is never
   * turned back from: the zone is the job and its way on runs through every one of its maps, so whatever made this
   * one look hopeless, a named monster's warning included, gets walked around like any enemy it will not fight.
   * @param {number} mapId The map being turned back from.
   * @param {number} previousMapId The map to head back to.
   * @param {string} why Why, for the journal.
   */
  #turnBack(mapId, previousMapId, why)
  {
    if (this.#explorer.isZoneMap(mapId))
    {
      this.#journal.note(`stays on map ${mapId}, part of the zone, though ${why}`);
      return;
    }

    const level = this.#odds.reopenLevel();
    this.#explorer.closeWay(mapId, level);
    const reason = `heads back to map ${previousMapId}, with map ${mapId} closed until level ${level}`;
    if (this.#explorer.leaveFor(previousMapId, reason)) return;

    this.#finish('stuck', `cornered on map ${mapId}: ${why}, and no door off it in reach; ${Eyes.situation()}`);
  }

  //endregion frame

  //region watching
  /**
   * Takes in everything that may have changed since last frame.
   */
  #watch()
  {
    if (this.#firstMapFrame === -1) this.#firstMapFrame = Graphics.frameCount;

    this.#watchMap();
    if (this.#isFinished) return;

    this.#watchEvents();
    this.#watchTiles();

    // a fall is watched for every frame: a partner can bring the fallen back faster than one look in thirty.
    this.#watchParty();

    // so is a push playing out, and a save being made, since both happen while a page runs.
    this.#pusher.watch();
    this.#watchSaves();

    if (Graphics.frameCount % Brain.WatchEvery === 0)
    {
      this.#watchWorld();
      this.#watchLocks();
      this.#watchQuests();
      this.#watchTally();
    }

    this.#watchPatience();
  }

  /**
   * Takes note of arriving on a new map, which also takes care of the run's one happy ending.
   */
  #watchMap()
  {
    if (this.#shotDueAt !== 0 && Graphics.frameCount >= this.#shotDueAt)
    {
      this.#shotDueAt = 0;
      this.#journal.snap(`map-${this.#mapId}`);
    }

    const mapId = $gameMap.mapId();
    if (mapId === this.#mapId) return;

    const previousMapId = this.#mapId;
    const wasVisited = this.#explorer.hasVisited(mapId);
    this.#mapId = mapId;
    this.#cameFrom = previousMapId;

    // arriving back on the map a walk out set out from ends the walk, and a new map ends any wait for its foes and
    // any walk to a save point.
    if (mapId === this.#resetTrip) this.#resetTrip = 0;
    this.#lockSpot = null;
    this.#saveTrip = null;
    this.#arrivedFleeing = this.#isFleeing;
    this.#isFleeing = false;
    this.#markProgress();
    this.#explorer.onMapEntered(mapId);
    this.#fighter.onMapEntered();
    this.#tinker.onMapEntered();
    this.#pusher.onMapEntered();
    this.#odds.forget();
    this.#hints.fade();

    const name = $gameMap.displayName() || $dataMapInfos[mapId].name;
    this.#mapLog.push({ mapId, name, at: Journal.formatFrames(this.#gameFrames()) });
    this.#arrivalMarks.push(this.#explorationMark());
    const health = $gameParty.members()
      .map(member => `${member.name()} ${member.hp}/${member.mhp}`)
      .join(', ');
    this.#journal.note(`arrives: map ${mapId}, ${name} (${health})`);
    this.#shotDueAt = Graphics.frameCount + Brain.ShotDelay;
    if (this.#builder !== null) this.#isBuildDue = true;

    // arriving somewhere is one of the ways a goal gets met.
    if (this.#checkGoal()) return;

    this.#sizeUpArrival(mapId, previousMapId, wasVisited);
    this.#watchLoop();
  }

  /**
   * Notices an event starting, on the frame the map's interpreter takes it on.
   */
  #watchEvents()
  {
    const isRunning = $gameMap._interpreter.isRunning();

    if (isRunning && this.#wasRunningEvent === false)
    {
      this.#markProgress();
      this.#explorer.onEventStarted($gameMap._interpreter.eventId());
      this.#pusher.onEventStarted($gameMap._interpreter.eventId());
    }

    this.#wasRunningEvent = isRunning;
  }

  /**
   * Counts walking somewhere new as getting somewhere.
   */
  #watchTiles()
  {
    const key = `${this.#mapId}:${$gamePlayer.occupiedTileX()},${$gamePlayer.occupiedTileY()}`;
    if (this.#tilesSeen.has(key)) return;

    this.#tilesSeen.add(key);
    this.#markProgress();
  }

  /**
   * Notices the world changing. Anything that refused the bot before may not anymore, so this is what
   * sends it back to a door it could not get through.
   */
  #watchWorld()
  {
    const selfSwitches = Object.keys($gameSelfSwitches._data).length;
    const mark = `${$gameSwitches._data.map(Number).join('')}:${selfSwitches}`;
    if (mark === this.#worldMark) return;

    this.#worldMark = mark;
    this.#markProgress();
    this.#explorer.onWorldChanged();
    this.#pusher.onWorldChanged();
    this.#tinker.onWorldChanged();

    // a switch flipping is one of the ways a goal gets met.
    this.#checkGoal();
  }

  /**
   * Notices the quest log moving, and writes it down.
   */
  #watchQuests()
  {
    const entries = this.#questEntries();

    const mark = entries
      .map(quest => `${quest.key}:${quest.objectives.map(objective => objective.state).join('')}`)
      .join(' ');

    if (mark === this.#questMark) return;

    this.#questMark = mark;
    this.#markProgress();
    this.#journal.note(`quest log: ${mark}`);

    // a player reads the quest log too, and an objective saying which way the town is counts as being told.
    this.#hints.readQuests(entries);

    // the quest log moving is one of the ways a goal gets met.
    this.#checkGoal();
  }

  /**
   * Gathers the quests the log shows: every one with at least one objective under way.
   * @returns {object[]}
   */
  #questEntries()
  {
    return Array.from($gameParty.getQuestopediaEntriesCache().values())
      .filter(quest => quest.objectives.some(objective => objective.state !== 0));
  }

  /**
   * Notices party members going down, which is news even when somebody else picks up the fight.
   */
  #watchParty()
  {
    $gameParty.members()
      .forEach(member =>
      {
        const id = member.actorId();
        const isDown = member.isDead();
        const lowest = this.#lowestHealth.get(member.name()) ?? 1;
        this.#lowestHealth.set(member.name(), Math.min(lowest, member.hp / member.mhp));

        if (isDown && this.#fallen.has(id) === false)
        {
          this.#fallen.add(id);
          this.#falls += 1;

          // what did it is the last enemy hit to land since the last fall; anything else, a state or the ground,
          // leaves nothing to name.
          const lastHit = this.#lastHits.get(id);
          const cause = lastHit === undefined ? 'with no enemy hit seen since the last fall' : `last hit by ${lastHit}`;
          this.#lastHits.delete(id);

          // a fall clears every state, so the ones that were running come from the frame before it.
          const states = this.#statesBeforeFall.get(id) ?? 'no states seen';

          this.#journal.note(`falls: ${member.name()}, ${cause}; ${states}`);
          this.#journal.snap(`fall-${member.name()}`);
        }

        if (isDown === false)
        {
          this.#fallen.delete(id);
          this.#statesBeforeFall.set(id, this.#fallStatesOf(member));
        }
      });
  }

  /**
   * Describes the states worth knowing about at a fall. Jerald's Numbness (state 69, from a passive) answers every hit
   * on him with a cast of Delayed Pain on himself, and each cast adds a stack of Suffering (state 70), 5% of his max HP
   * a tick, so a fall with no killing hit reads against how many stacks were running.
   * @param {Game_Actor} member The party member.
   * @returns {string} The states, as `Numbness on, Suffering 7 stacks`.
   */
  #fallStatesOf(member)
  {
    const numbness = 69;
    const suffering = 70;

    // a state can come from a passive as well as from being added, so both ways of holding it are asked.
    const isNumb = member.isStateAffected(numbness) || member.states()
      .some(state => state.id === numbness);

    return `${$dataStates[numbness].name} ${isNumb ? 'on' : 'off'}, `
      + `${$dataStates[suffering].name} ${member.stackCount(suffering)} stacks`;
  }

  /**
   * Writes down a floor's lock opening, once, while the party stands on that floor.
   */
  #watchLocks()
  {
    this.#locks
      .filter(lock => lock.map === this.#mapId && this.#openLocks.has(lock.map) === false)
      .filter(lock => $gameSwitches.value(lock.switch))
      .forEach(lock =>
      {
        this.#openLocks.add(lock.map);
        this.#journal.note(`the lock on map ${lock.map} opens, switch ${lock.switch} on.`);
      });
  }

  /**
   * Counts kills, pages tried and any hit landed on an enemy as getting somewhere.
   */
  #watchTally()
  {
    const me = $jabsEngine.getPlayer1();
    const foeHealth = JABS_AiManager.getOpposingBattlers(me)
      .reduce((total, foe) => total + foe.getBattler().hp, 0);

    const tally = this.#fighter.kills() + this.#explorer.pagesTried();

    if (foeHealth === this.#foeHealth && tally === this.#tally) return;

    this.#foeHealth = foeHealth;
    this.#tally = tally;
    this.#markProgress();
  }

  /**
   * Loses patience with whatever is going on, and then with the whole run.
   */
  #watchPatience()
  {
    const idleFrames = Graphics.frameCount - this.#lastProgressFrame;

    if (idleFrames >= Brain.RestlessFrames && this.#isRestless === false)
    {
      this.#isRestless = true;
      this.#journal.note(`nothing has changed in a while, trying something else; ${Eyes.situation()}`);
      this.#journal.snap('restless');
      this.#explorer.refuseTarget();
    }

    // a patient run waits out long scenes and respawns, but not forever.
    const limit = this.#config.patient ? Brain.PatientStuckFrames : Brain.StuckFrames;
    if (idleFrames >= limit)
    {
      this.#finish('stuck', `nothing changed for ${Journal.formatFrames(idleFrames)}; ${Eyes.situation()}`);
    }
  }

  /**
   * Gets a mark of how much has been found so far: the maps stood on, the event pages ever tried, and where the
   * quest log stands. It only changes when something new turns up, so two arrivals carrying the same mark had
   * nothing new between them.
   * @returns {string}
   */
  #explorationMark()
  {
    // a way closed for being too dangerous is something learned too, which is what keeps a retreat from
    // reading as a bounce, and so is a level gained, since growing is what reopens a way closed for now.
    const levels = $gameParty.members()
      .map(member => member.level)
      .join(',');

    return `${this.#explorer.discoveries()}|${this.#explorer.closedWays().length}|${this.#questMark}|${levels}`;
  }

  /**
   * Calls the run stuck once it has gone round the same few maps without finding anything new: back and forth
   * between two, or round a circle of three or more, the rule for which is {@link Laps}. Every arrival counts as
   * something happening, so going round never runs down the clock the rest of the run is judged by, and would
   * otherwise burn the whole run.
   */
  #watchLoop()
  {
    // a patient run only ends when time runs out.
    if (this.#config.patient) return;

    const mapIds = this.#mapLog.map(({ mapId }) => mapId);
    const circle = Laps.circleOf(mapIds, this.#arrivalMarks, this.#explorationMark());
    if (circle.length === 0) return;

    const maps = Array.from(new Set(circle));
    const { at } = this.#mapLog[this.#mapLog.length - circle.length];
    const going = maps.length === 2
      ? `bouncing between map ${maps[0]} and map ${maps[1]}`
      : `going round maps ${maps.join(', ')}`;
    const givenUp = this.#explorer.lastGivenUp();
    const lastTarget = givenUp === '' ? 'nothing' : givenUp;
    const lastFled = this.#lastFled === '' ? 'nothing' : this.#lastFled;
    this.#finish('stuck', `${going}: ${circle.length} arrivals with no new map, event page, quest step or level `
      + `since ${at}; last gave up on ${lastTarget}; last ran from ${lastFled}; ${Eyes.situation()}`);
  }

  /**
   * Records that something happened.
   */
  #markProgress()
  {
    this.#lastProgressFrame = Graphics.frameCount;
    this.#isRestless = false;
  }

  /**
   * Counts a game over, once per screen, and calls the run if that has happened too many times.
   */
  #noteGameOver()
  {
    if (this.#isOnGameOver) return;

    // the fall that ends it all happens on the way to this screen, before the map shows it, so it is noted here.
    this.#watchParty();

    this.#isOnGameOver = true;
    this.#gameOvers += 1;
    this.#journal.note(`game over, number ${this.#gameOvers}.`);
    this.#journal.snap('game-over');

    // a game over ends the game in memory, so what the bot remembers about the world goes with it.
    this.#mapId = 0;
    this.#explorer.rewind();
    this.#pusher.rewind();

    // a zone run keeps trying for longer, since every game over there only costs the walk back in.
    const limit = this.#config.zone === '' ? Brain.GameOverLimit : Brain.ZoneGameOverLimit;
    if (this.#gameOvers >= limit)
    {
      this.#finish('gave up', `${this.#gameOvers} game overs`);
    }
  }

  /**
   * Decides whether to save when something offers. A save costs a few seconds and a game over costs
   * everything since the last one, so the answer is always yes.
   * @returns {boolean}
   */
  #wantsToSave()
  {
    return true;
  }

  //endregion watching

  //region goal
  /**
   * Determines whether the quest log shows the step this run is aiming for: `KEY` is reached once that quest
   * shows up in the log at all, and `KEY:ID` once that objective of it is complete.
   * @param {object[]} entries The quests the log shows, each with at least one objective under way.
   * @returns {boolean}
   */
  #isQuestGoalMet(entries)
  {
    const [ key, objectiveId ] = this.#config.goalQuest.split(':');
    const quest = entries.find(entry => entry.key === key);

    // a quest the log does not show yet has not been reached in any sense.
    if (quest === undefined) return false;

    // the quest alone is reached the moment it shows up.
    if (objectiveId === undefined) return true;

    // an objective is reached once it is complete, which the quest log counts as state 2.
    return quest.objectives.some(objective => objective.id === Number(objectiveId) && objective.state === 2);
  }

  /**
   * Reaches the goal if every part of it is met right now.
   * @returns {boolean} True if the goal was reached.
   */
  #checkGoal()
  {
    if (this.#isGoalMet() === false) return false;

    this.#reachGoal(`met ${this.#goalDescription()}`);

    return true;
  }

  /**
   * Determines whether every part of the goal is met at once: the quest step, the switch and the map, whichever of
   * them this run was given.
   * @returns {boolean}
   */
  #isGoalMet()
  {
    const { goalQuest, goalSwitch } = this.#config;
    const parts = [];

    if (goalQuest !== '') parts.push(this.#isQuestGoalMet(this.#questEntries()));
    if (goalSwitch !== 0) parts.push($gameSwitches.value(goalSwitch));
    if (this.#goalMapId !== 0) parts.push(this.#isOnGoalMap());

    // a run with nothing to aim for never gets there, however true "all of nothing" may be.
    return parts.length > 0 && parts.every(Boolean);
  }

  /**
   * Determines whether the party stands on the goal map, having got there rather than started there.
   * @returns {boolean}
   */
  #isOnGoalMap()
  {
    // a run from a checkpoint starts on a map rather than arriving at it, so its first map never counts.
    const isStartOfLoadedRun = this.#config.fromSlot > 0 && this.#mapLog.length === 1;

    return $gameMap.mapId() === this.#goalMapId && isStartOfLoadedRun === false;
  }

  /**
   * Describes what ends this run, for the report and the journal.
   * @returns {string}
   */
  #goalDescription()
  {
    const { goalQuest, goalSwitch } = this.#config;
    const parts = [];

    if (goalQuest !== '') parts.push(`quest ${goalQuest}`);
    if (goalSwitch !== 0) parts.push(`switch ${goalSwitch}`);
    if (this.#goalMapId !== 0) parts.push(`map ${this.#goalMapId}`);
    if (this.#isLinkTheGoal) parts.push(`the link "${this.#startEventName}"`);

    return parts.length === 0 ? 'none' : parts.join(' and ');
  }

  /**
   * Describes where this run started, for the report.
   * @returns {string}
   */
  #startDescription()
  {
    const { from, ready, practice } = this.#config;

    if (from !== '') return `checkpoint ${from}`;
    if (ready !== '') return `link "rdy4 ${ready}"`;
    if (practice !== null) return `practice on map ${practice.join(',')}`;

    return 'new game';
  }

  /**
   * Ends the run at its goal or, with a checkpoint to write, holds it there until the scene around it settles.
   * @param {string} reason How the goal was reached.
   */
  #reachGoal(reason)
  {
    if (this.#config.checkpoint === '')
    {
      this.#finish('reached the goal', reason);
      return;
    }

    // the goal is only ever reached once, however long the scene around it runs.
    if (this.#goalReason !== '') return;

    this.#goalReason = reason;
    this.#goalFrame = Graphics.frameCount;
    this.#journal.note(`reaches the goal: ${reason}. The checkpoint waits for the scene to settle.`);
  }

  /**
   * Determines whether any enemy on the map is in a fight with the party right now. One the bot will not fight does
   * not count, whether for having no way to it or for being too far over the party: there is no fighting it, only
   * getting out of its reach, which the pin sees to before the medic gets a look, and a partner down would otherwise
   * stay down for as long as it keeps attacking.
   * @returns {boolean}
   */
  #isInFight()
  {
    const me = $jabsEngine.getPlayer1();

    return JABS_AiManager.getOpposingBattlers(me)
      .some(foe => foe.isEngaged() && this.#fighter.isLeftUnfought(foe) === false);
  }

  /**
   * Writes the checkpoint: the save a player makes from the menu, into the slot this playthrough was given, then a
   * copy of that slot where the next run can find it. The run ends once both are done, or as a finding if either
   * fails.
   */
  #writeCheckpoint()
  {
    this.#isSavingCheckpoint = true;
    const slot = $gameSystem.savefileId();

    // the menu takes this snapshot on the way in, and the save draws its thumbnail from it.
    SceneManager.snapForBackground();
    $gameSystem.onBeforeSave();

    DataManager.saveGame(slot)
      .then(() =>
      {
        this.#copyCheckpointOut(slot);
        this.#finish('reached the goal', `${this.#goalReason}; checkpoint "${this.#config.checkpoint}" written`);
      })
      .catch(error =>
      {
        const text = error && error.stack ? error.stack : String(error);
        this.#finish('checkpoint failed', text.slice(0, 1500));
      });
  }

  /**
   * Copies a freshly saved slot out to the checkpoint's own folder, whole, with a note of what it holds. A slot's
   * folder is every generation plus the pointer to the live one, so the copy loads exactly as it was written.
   * @param {number} slot The slot just saved.
   */
  #copyCheckpointOut(slot)
  {
    const { checkpoint, checkpointDirectory, runDirectory } = this.#config;
    const saveName = DataManager.makeSavename(slot);

    fs.rmSync(checkpointDirectory, { recursive: true, force: true });
    fs.mkdirSync(checkpointDirectory, { recursive: true });
    fs.cpSync(SaveFileSystem.slotDirectory(saveName), `${checkpointDirectory}/${saveName}`, { recursive: true });

    const about = {
      name: checkpoint,
      slot,
      saveName,
      reached: this.#goalReason,
      mapId: $gameMap.mapId(),
      x: $gamePlayer.x,
      y: $gamePlayer.y,
      quests: this.#questMark,
      party: this.#partySummary(),
      build: this.#builder === null ? null : this.#builder.report().party,
      explored: this.#explorer.memory(),
      run: runDirectory,
    };

    fs.writeFileSync(`${checkpointDirectory}/checkpoint.json`, JSON.stringify(about, null, 2));
    this.#journal.note(`checkpoint "${checkpoint}" written: slot ${slot}, copied to ${checkpointDirectory}`);
  }

  //endregion goal

  //region finishing
  /**
   * Gets how much game has been played, from the moment the first map came up.
   * @returns {number} The frames played.
   */
  #gameFrames()
  {
    return this.#firstMapFrame === -1 ? 0 : Graphics.frameCount - this.#firstMapFrame;
  }

  /**
   * Describes how the party ended up.
   * @returns {{name: string, level: number, hp: number, mhp: number, lowestHealth: string}[]}
   */
  #partySummary()
  {
    return $gameParty.members()
      .map(member =>
      {
        const { level, hp, mhp } = member;
        const name = member.name();
        const lowest = Math.round((this.#lowestHealth.get(name) ?? 1) * 100);

        return { name, level, hp, mhp, lowestHealth: `${lowest}%` };
      });
  }

  /**
   * Ends the run, leaving behind the report and the marker the runner is waiting on.
   * @param {string} outcome How the run ended.
   * @param {string} reason The detail behind it.
   */
  #finish(outcome, reason)
  {
    if (this.#isFinished) return;

    this.#isFinished = true;
    this.#journal.note(`THE END: ${outcome}. ${reason}`);

    // a game that just crashed may not have a picture left to give.
    try
    {
      this.#journal.snap('the-end');
    }
    catch (error)
    {
      this.#journal.note(`no final picture: ${error.message}`);
    }

    this.#journal.writeReport({
      outcome,
      reason,
      start: this.#startDescription(),
      goal: this.#goalDescription(),
      zone: this.#config.zone,
      checkpoint: this.#config.checkpoint,
      fieldWork: [ ...this.#tinker.report(), ...this.#pusher.report() ],
      slotted: this.#slotter.report(),
      gameTime: Journal.formatFrames(this.#gameFrames()),
      realSeconds: Math.round((Date.now() - this.#startedAt) / 1000),
      frames: this.#gameFrames(),
      deaths: this.#falls,
      gameOvers: this.#gameOvers,
      kills: this.#fighter.kills(),
      mapsVisited: this.#explorer.mapsVisited(),
      pagesTried: this.#explorer.pagesTried(),
      saved: this.#menus.hasSave(),
      party: this.#partySummary(),
      maps: this.#mapLog,
      damage: this.#ledger.rows(),
      reflexes: this.#reflexes.report(),
      build: this.#builder === null ? null : this.#builder.report(),
      decisions: this.#odds.decisions(),
      closedWays: this.#explorer.closedWays(),
      hint: this.#hints.way(),
      warnings: this.#hints.warnings(),
      revives: this.#medic.revives(),
    });

    fs.writeFileSync(this.#config.doneMarker, outcome);
  }

  //endregion finishing
}

export default Brain;
//endregion Brain
