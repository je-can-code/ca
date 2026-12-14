//region Odds
const fs = globalThis.require('fs');
const path = globalThis.require('path');

/**
 * Sizes up an enemy against the party before anybody swings, the way a player reads the level over its head.
 *
 * The rule is Jeremy's, and it runs on the levels the game itself uses: the gap is the enemy's level minus the
 * leader's. Up to {@link Odds.FairGap} over is a fair fight, fought the way it always has been. Past
 * {@link Odds.HopelessGap} over, it is never fought at all. In between, the game's own danger indicator decides:
 * the power level it rates every battler with, the enemy's against the leader's, and the fight goes ahead only
 * while that stays under {@link Odds.HardCeiling}, the line the indicator draws between Hard and Grueling.
 *
 * The same numbers size up a whole map on arrival. A map where most of what lives there is hopeless is one to
 * turn back from, the way a player strolling into a graveyard full of level 75s turns right around.
 */
class Odds
{
  /**
   * How many levels over the leader an enemy can be and still get fought without a second thought.
   * @type {number}
   */
  static FairGap = 5;

  /**
   * How many levels over the leader an enemy can be and still be worth weighing up. Anything further over is
   * never fought, however the numbers look.
   * @type {number}
   */
  static HopelessGap = 9;

  /**
   * The most an enemy's power level can be, as a share of the leader's, for a fight in between to go ahead. The
   * danger indicator calls anything under it Hard or easier, and anything from it up Grueling or Deadly.
   * @type {number}
   */
  static HardCeiling = 1.3;

  /**
   * The share of the leader's power level past which the danger indicator stops calling an enemy Grueling and
   * starts calling it Deadly. Only the journal reads it; the decision is {@link Odds.HardCeiling}'s alone.
   * @type {number}
   */
  static DeadlyShare = 1.5;

  /**
   * The danger indicator's lower bands, each with the share of the leader's power level it runs up to, read the
   * way the indicator reads them. Past the last one, an enemy is Grueling or Deadly.
   * @type {{name: string, below: number}[]}
   */
  static Bands = [
    { name: 'Worthless', below: 0.5 },
    { name: 'Simple', below: 0.7 },
    { name: 'Easy', below: 0.9 },
    { name: 'Average', below: 1.1 },
    { name: 'Hard', below: 1.3 },
  ];

  /**
   * The share of a map's enemies that have to be hopeless before the map is one to turn back from. A single big
   * wolf on a road full of rabbits is something to walk around, not a reason to go home.
   * @type {number}
   */
  static RetreatShare = 0.5;

  /**
   * The fewest levels the leader has to gain before a way turned back from gets tried again. A single level is
   * the last fight's loose change, and no reason to walk back into a map that sent the party home.
   * @type {number}
   */
  static ReopenLevels = 2;

  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * What has been decided about each enemy on this map, so that each one is only ever sized up once.
   * @type {Map<JABS_Battler, boolean>}
   */
  #verdicts = new Map();

  /**
   * The kinds of enemy already written down on this map, by name and level, so a pack of identical wolves makes
   * one line rather than six.
   * @type {Set<string>}
   */
  #voiced = new Set();

  /**
   * Every decision written down, for the report.
   * @type {object[]}
   */
  #decisions = [];

  /**
   * @param {Journal} journal Where lines go.
   */
  constructor(journal)
  {
    this.#journal = journal;
  }

  /**
   * Where the danger indicator ships inside the game, relative to the game's own folder.
   * @type {string}
   */
  static IndicatorFile = 'js/plugins/j/abs/ext/J-ABS-DangerIndicator.js';

  /**
   * Makes sure the running game can rate a battler's power the way the danger indicator does. The indicator ships
   * with Chef Adventure but can be switched off in the plugin list, and then nothing defines the rating at all. In
   * that case the rating's own definition is lifted out of the shipped file and run, word for word, and nothing
   * else of the plugin is: no icons over heads, no sprites, nothing a player would see.
   * @returns {string} How the rating got there: "live" if the plugin is on, "lifted" if it had to be lifted.
   */
  static ensurePowerLevel()
  {
    // the plugin is on, so the game already has the rating, and the game's own is the one to use.
    if (J.ABS.EXT.DANGER !== undefined) return 'live';

    // the game's folder is where the engine itself finds its saves from.
    const gameDirectory = path.dirname(process.mainModule.filename);
    const source = fs.readFileSync(`${gameDirectory}/${Odds.IndicatorFile}`, 'utf8');

    // the definition runs from its assignment to the first brace that closes at the start of a line.
    const start = source.indexOf('Game_Battler.prototype.getPowerLevel = function');
    const end = source.indexOf('\n};', start) + '\n};'.length;
    const definition = source.slice(start, end);
    new Function(definition)();

    return 'lifted';
  }

  /**
   * Determines whether an enemy is something to fight at all. Inanimate things are scenery with a health bar,
   * and an invincible one is a hazard rather than a foe.
   * @param {JABS_Battler} foe The enemy.
   * @returns {boolean}
   */
  static isFightable(foe)
  {
    return foe.isInanimate() === false && foe.isInvincible() === false && foe.isDead() === false;
  }

  /**
   * Gets every decision made so far, in the order they were made.
   * @returns {object[]}
   */
  decisions()
  {
    return this.#decisions;
  }

  /**
   * Forgets what was decided about the last map's enemies, which went with it.
   */
  forget()
  {
    this.#verdicts.clear();
    this.#voiced.clear();
  }

  /**
   * Determines whether an enemy has been sized up and found too far over the party to fight. It sizes nothing up
   * itself, so an enemy never asked about yet has not been turned down.
   * @param {JABS_Battler} foe The enemy.
   * @returns {boolean}
   */
  isRefused(foe)
  {
    return this.#verdicts.get(foe) === false;
  }

  /**
   * Decides whether an enemy is one to fight, sizing it up the first time it is asked about.
   * @param {JABS_Battler} foe The enemy.
   * @returns {boolean} True if it is to be fought.
   */
  judge(foe)
  {
    const known = this.#verdicts.get(foe);
    if (known !== undefined) return known;

    const fights = this.#sizeUp(foe.getBattler());
    this.#verdicts.set(foe, fights);

    return fights;
  }

  /**
   * Sizes up the map just arrived on, and decides whether it is one to turn back from: one where at least
   * {@link Odds.RetreatShare} of the enemies are more than {@link Odds.HopelessGap} levels over the leader.
   * @returns {boolean} True if the party should turn back.
   */
  sizeUpMap()
  {
    const foes = this.#census();
    const hopeless = foes.filter(foe => this.#gapOf(foe.getBattler()) > Odds.HopelessGap);

    // nothing here is hopeless, or not enough of it is, so the party carries on and walks around it.
    if (hopeless.length === 0 || hopeless.length < foes.length * Odds.RetreatShare) return false;

    const leader = this.#leader();
    const mapId = $gameMap.mapId();
    const highest = hopeless.reduce((top, foe) => Math.max(top, foe.getBattler().level), 0);
    this.#decisions.push({ mapId, turnsBack: true, hopeless: hopeless.length, foes: foes.length, highest,
      leader: leader.name(), leaderLevel: leader.level });
    this.#journal.note(`turns back from map ${mapId}: ${hopeless.length} of its ${foes.length} foes are more than `
      + `${Odds.HopelessGap} levels over ${leader.name()}'s ${leader.level}, up to level ${highest}`);

    return true;
  }

  /**
   * Works out the leader's level at which a map turned back from is worth another try: the level that brings the
   * middle of the map's enemies back within {@link Odds.HopelessGap}, and never sooner than
   * {@link Odds.ReopenLevels} levels from now. A map with nothing on it to measure by, such as one the game itself
   * warned the party off, waits just those levels.
   * @returns {number} The leader's level at which the way opens again.
   */
  reopenLevel()
  {
    const soonest = this.#leader().level + Odds.ReopenLevels;
    const levels = this.#census()
      .map(foe => foe.getBattler().level)
      .sort((left, right) => left - right);

    // nothing to measure by, so the soonest it can be is when it will be.
    if (levels.length === 0) return soonest;

    const median = levels[Math.floor(levels.length / 2)];

    return Math.max(soonest, median - Odds.HopelessGap);
  }

  /**
   * Gathers every enemy on the map worth sizing up.
   * @returns {JABS_Battler[]}
   */
  #census()
  {
    const me = $jabsEngine.getPlayer1();

    return JABS_AiManager.getOpposingBattlers(me)
      .filter(foe => Odds.isFightable(foe));
  }

  /**
   * Gets the battler being played, which is the one the danger indicator rates every enemy against.
   * @returns {Game_Actor}
   */
  #leader()
  {
    return $jabsEngine.getPlayer1()
      .getBattler();
  }

  /**
   * Measures how far over the leader an enemy is, in the game's own levels.
   * @param {Game_Enemy} enemy The enemy.
   * @returns {number} The levels over the leader, negative if under.
   */
  #gapOf(enemy)
  {
    return enemy.level - this.#leader().level;
  }

  /**
   * Decides on an enemy seen for the first time, and writes the decision down if there was one to make.
   * @param {Game_Enemy} enemy The enemy.
   * @returns {boolean} True if it is to be fought.
   */
  #sizeUp(enemy)
  {
    const gap = this.#gapOf(enemy);

    // close enough in level to fight the way it always has, which needs no deciding and no line.
    if (gap <= Odds.FairGap) return true;

    // too far over for the numbers to matter.
    if (gap > Odds.HopelessGap)
    {
      this.#record(enemy, gap, false, null);
      return false;
    }

    // in between, the danger indicator has the say: Hard or easier is a fight, Grueling or Deadly is not.
    const reading = this.#readIndicator(enemy);
    const fights = reading.ratio < Odds.HardCeiling;
    this.#record(enemy, gap, fights, reading);

    return fights;
  }

  /**
   * Reads the danger indicator for an enemy: the game's own power level for it and for the leader, the share one
   * is of the other, and the band the indicator would show over its head.
   * @param {Game_Enemy} enemy The enemy.
   * @returns {{foe: number, leader: number, ratio: number, band: string}}
   */
  #readIndicator(enemy)
  {
    const foe = enemy.getPowerLevel();
    const leader = this.#leader()
      .getPowerLevel();
    const ratio = foe / leader;

    return { foe, leader, ratio, band: this.#bandOf(ratio) };
  }

  /**
   * Names the danger indicator's band for a share of the leader's power level.
   * @param {number} ratio The enemy's power level as a share of the leader's.
   * @returns {string}
   */
  #bandOf(ratio)
  {
    const band = Odds.Bands.find(({ below }) => ratio < below);
    if (band !== undefined) return band.name;

    // the indicator still calls exactly half again the leader's power Grueling, and only past it Deadly.
    return ratio <= Odds.DeadlyShare ? 'Grueling' : 'Deadly';
  }

  /**
   * Writes a decision down, once per kind of enemy on a map.
   * @param {Game_Enemy} enemy The enemy decided on.
   * @param {number} gap How many levels over the leader it is.
   * @param {boolean} fights Whether it is to be fought.
   * @param {{foe: number, leader: number, ratio: number, band: string}|null} reading The danger indicator's
   * reading, or null if the gap alone decided it.
   */
  #record(enemy, gap, fights, reading)
  {
    const kind = `${enemy.name()}:${enemy.level}`;
    if (this.#voiced.has(kind)) return;

    this.#voiced.add(kind);
    const leader = this.#leader();
    const decision = { mapId: $gameMap.mapId(), foe: enemy.name(), level: enemy.level, leader: leader.name(),
      leaderLevel: leader.level, gap, fights };

    // the indicator's numbers go in only when it was the indicator that decided.
    if (reading !== null)
    {
      const ratio = Math.round(reading.ratio * 100) / 100;
      Object.assign(decision, { foePower: reading.foe, leaderPower: reading.leader, ratio, band: reading.band });
    }

    this.#decisions.push(decision);

    const why = reading === null
      ? `more than ${Odds.HopelessGap} over, never fought`
      : `power ${reading.foe} to ${leader.name()}'s ${reading.leader}, ${decision.ratio}x, ${reading.band}`;
    const verdict = fights ? 'fights it' : 'walks on';
    this.#journal.note(`sizes up: ${enemy.name()}, level ${enemy.level} to ${leader.name()}'s ${leader.level} `
      + `(${gap} over); ${why}; ${verdict}`);
  }
}

export default Odds;
//endregion Odds
