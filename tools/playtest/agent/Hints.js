//region Hints
import Talker from './Talker.js';

/**
 * Listens to what the game says about which way to go, the way a player hears "a town to the west" and tries the
 * west road first, and to when it says to turn around.
 *
 * Directions pile up into a pull. Every compass word in a message tugs that way; a word the game picked out in
 * color tugs twice as hard, and so does a line naming something the party is after, which is how a signpost
 * listing all four roads still points down one of them. The quest log gets read the same way as its objectives
 * come up. The pull halves with every map walked into, so what was said two maps back only settles a tie with what
 * is said here.
 *
 * Warnings are only taken from the game speaking up by itself: an event that starts on its own, usually on
 * arrival. A shopkeeper telling the party to head back to town is giving directions, not a warning.
 */
class Hints
{
  /**
   * The compass, each way with the direction it points: x grows to the east and y to the south, as on the map.
   * @type {Map<string, {x: number, y: number}>}
   */
  static Ways = new Map([
    [ 'north', { x: 0, y: -1 } ],
    [ 'south', { x: 0, y: 1 } ],
    [ 'east', { x: 1, y: 0 } ],
    [ 'west', { x: -1, y: 0 } ],
    [ 'northeast', { x: Math.SQRT1_2, y: -Math.SQRT1_2 } ],
    [ 'northwest', { x: -Math.SQRT1_2, y: -Math.SQRT1_2 } ],
    [ 'southeast', { x: Math.SQRT1_2, y: Math.SQRT1_2 } ],
    [ 'southwest', { x: -Math.SQRT1_2, y: Math.SQRT1_2 } ],
  ]);

  /**
   * The endings a compass word can wear and still mean the same way: western, westward, westwards.
   * @type {RegExp}
   */
  static WayEnding = /(ern|wards|ward)$/;

  /**
   * A color code in a line of dialogue, capturing the color. Any color but 0 is the game picking words out.
   * @type {RegExp}
   */
  static ColorCode = /\\C\[(\d+)\]/i;

  /**
   * How much harder than a plain word a word in color tugs, and a line naming something the party is after.
   * @type {number}
   */
  static Emphasis = 2;

  /**
   * How strong the pull has to be to count as a hint at all, measured in plain compass words.
   * @type {number}
   */
  static Threshold = 0.5;

  /**
   * The shortest word from a quest's name worth listening for. Anything shorter is the "to" and "of" that every
   * line has.
   * @type {number}
   */
  static InterestLength = 4;

  /**
   * The most of what was said to keep as the source of a hint, in characters.
   * @type {number}
   */
  static SourceLength = 100;

  /**
   * What a warning to turn back sounds like when the game says it: a wrong turn, enemies too strong for this to be
   * the way, bad vibes, a bare "head back" that is not directions to somewhere in particular, or the spaced-out
   * DANGER banner the game raises when a named monster turns up on the map.
   * @type {RegExp[]}
   */
  static Warnings = [
    /wrong (turn|way)/i,
    /too buff/i,
    /nasty vibes/i,
    /\b(head|turn|go) back\b(?!\s+(to|toward|towards|in|into|here|with|and)\b)/i,
    /(not|n't)\b.{0,30}\b(the way to go|where we want to go)/i,
    /D\s+A\s+N\s+G\s+E\s+R/,
  ];

  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * Which way everything said so far pulls, added up.
   * @type {{x: number, y: number}}
   */
  #pull = { x: 0, y: 0 };

  /**
   * The way the pull named last, so that a change of mind gets written down; empty while there is no hint.
   * @type {string}
   */
  #way = '';

  /**
   * What was said that last turned the pull, for the journal.
   * @type {string}
   */
  #source = '';

  /**
   * Words from the names of the quests under way, which make a line naming one of them worth listening to.
   * @type {Set<string>}
   */
  #interests = new Set();

  /**
   * The quest objectives already read, by quest key and objective id, so each is only read once.
   * @type {Set<string>}
   */
  #objectivesRead = new Set();

  /**
   * A warning heard and not acted on yet, with the map it was heard on; an empty line when there is none.
   * @type {{line: string, mapId: number}}
   */
  #warning = { line: '', mapId: 0 };

  /**
   * Every warning heard, for the report.
   * @type {{line: string, mapId: number}[]}
   */
  #warnings = [];

  /**
   * @param {Journal} journal Where lines go.
   */
  constructor(journal)
  {
    this.#journal = journal;
  }

  /**
   * Splits text into lowercase words.
   * @param {string} text The text.
   * @returns {string[]}
   */
  static wordsOf(text)
  {
    return text.toLowerCase()
      .match(/[a-z]+/g) ?? [];
  }

  /**
   * Determines whether something said is a warning to turn back.
   * @param {string} text What was said, as a player reads it.
   * @returns {boolean}
   */
  static isWarning(text)
  {
    return Hints.Warnings.some(pattern => pattern.test(text));
  }

  /**
   * Finds the way a word points.
   * @param {string} word A lowercase word.
   * @returns {{x: number, y: number}|null} The way, or null if the word is not a compass word.
   */
  static pointOf(word)
  {
    const stem = word.replace(Hints.WayEnding, '');

    return Hints.Ways.get(stem) ?? null;
  }

  /**
   * Gets the way the hints point right now.
   * @returns {string} The compass name, or empty while there is no hint.
   */
  way()
  {
    return this.#way;
  }

  /**
   * Gets what was said that set the way the hints point.
   * @returns {string}
   */
  source()
  {
    return this.#source;
  }

  /**
   * Gets every warning heard, in order.
   * @returns {{line: string, mapId: number}[]}
   */
  warnings()
  {
    return this.#warnings;
  }

  /**
   * Takes in a message the game showed.
   * @param {string[]} lines The message's lines, control codes and all.
   * @param {string} plain The message as a player reads it.
   * @param {boolean} isUnprompted Whether the game said it on its own, rather than because the bot set it off.
   */
  hear(lines, plain, isUnprompted)
  {
    this.#tug(lines, plain);

    // a warning only counts when the game volunteered it.
    if (isUnprompted && Hints.isWarning(plain))
    {
      this.#warning = { line: plain, mapId: $gameMap.mapId() };
      this.#warnings.push(this.#warning);
    }
  }

  /**
   * Reads the quest log. The names of the quests under way become things worth listening for, and each objective
   * as it comes up is read like anything else the game says.
   * @param {TrackedOmniQuest[]} quests The quests the log shows.
   */
  readQuests(quests)
  {
    const active = quests.filter(quest => quest.isActive());
    const words = active.flatMap(quest => Hints.wordsOf(quest.name()));
    this.#interests = new Set(words.filter(word => word.length >= Hints.InterestLength && Hints.pointOf(word) === null));

    active.forEach(quest => quest.activeObjectives()
      .forEach(objective =>
      {
        const key = `${quest.key}:${objective.id}`;
        if (this.#objectivesRead.has(key)) return;

        this.#objectivesRead.add(key);
        const description = objective.description();
        this.#tug([ description ], `the quest log: ${Talker.plainTextOf(description)}`);
      }));
  }

  /**
   * Lets the pull fade for a new map. Half of what was said before still counts, enough to settle a tie.
   */
  fade()
  {
    this.#pull = { x: this.#pull.x / 2, y: this.#pull.y / 2 };
  }

  /**
   * Measures how far a spot on this map lies the way the hints point.
   * @param {Game_Event} event The event standing there.
   * @returns {number} From 1, straight that way, to -1, straight the other; 0 while there is no hint.
   */
  leanOf(event)
  {
    const strength = Math.hypot(this.#pull.x, this.#pull.y);
    if (strength < Hints.Threshold) return 0;

    // the middle of the map is the origin and each half-side counts as one, so a door on the far west edge is as
    // west as it gets, whatever shape the map is.
    const halfWidth = $gameMap.width() / 2;
    const halfHeight = $gameMap.height() / 2;
    const offsetX = (event.x - halfWidth) / halfWidth;
    const offsetY = (event.y - halfHeight) / halfHeight;
    const reach = Math.hypot(offsetX, offsetY);

    // dead center leans nowhere.
    if (reach === 0) return 0;

    return (offsetX * this.#pull.x + offsetY * this.#pull.y) / (reach * strength);
  }

  /**
   * Takes the warning heard on this map, if there was one, so it is acted on once.
   * @returns {string} What was said, or empty if no warning is waiting.
   */
  takeWarning()
  {
    const { line, mapId } = this.#warning;
    this.#warning = { line: '', mapId: 0 };

    // a warning heard on a map already left behind was about that map.
    return mapId === $gameMap.mapId() ? line : '';
  }

  /**
   * Adds what a message says about direction to the pull, and writes down any change of mind.
   * @param {string[]} lines The message's lines, control codes and all.
   * @param {string} said The message as a player reads it, kept as the source of the hint.
   */
  #tug(lines, said)
  {
    const tug = { x: 0, y: 0 };
    let color = 0;

    lines.forEach(line =>
    {
      const naming = Hints.wordsOf(line)
        .some(word => this.#interests.has(word));
      const lineWeight = naming ? Hints.Emphasis : 1;

      // splitting on the color code leaves each color at an odd place, applying to everything after it.
      line.split(Hints.ColorCode)
        .forEach((piece, index) =>
        {
          if (index % 2 === 1)
          {
            color = Number(piece);
            return;
          }

          const weight = color === 0 ? lineWeight : lineWeight * Hints.Emphasis;
          Hints.wordsOf(piece)
            .forEach(word =>
            {
              const point = Hints.pointOf(word);
              if (point === null) return;

              tug.x += point.x * weight;
              tug.y += point.y * weight;
            });
        });
    });

    // nothing said about direction leaves the pull as it was.
    if (tug.x === 0 && tug.y === 0) return;

    this.#pull = { x: this.#pull.x + tug.x, y: this.#pull.y + tug.y };
    this.#noteWay(said);
  }

  /**
   * Writes down the hints pointing a new way.
   * @param {string} said What was just said.
   */
  #noteWay(said)
  {
    const way = this.#nameOfPull();
    if (way === this.#way) return;

    this.#way = way;
    this.#source = said.slice(0, Hints.SourceLength);
    const now = way === '' ? 'no way in particular' : way;
    this.#journal.note(`takes a hint: ${now}, from "${this.#source}"`);
  }

  /**
   * Names the compass way nearest the pull.
   * @returns {string} The way, or empty if the pull is too weak to be a hint.
   */
  #nameOfPull()
  {
    const strength = Math.hypot(this.#pull.x, this.#pull.y);
    if (strength < Hints.Threshold) return '';

    const scored = Array.from(Hints.Ways, ([ name, point ]) => ({ name, dot: point.x * this.#pull.x + point.y * this.#pull.y }))
      .sort((left, right) => right.dot - left.dot);

    return scored[0].name;
  }
}

export default Hints;
//endregion Hints
