//region Laps
/**
 * Spots the bot going round in circles: arriving on the same few maps again and again with nothing new found in
 * between. Two maps make the familiar bounce, back and forth through one door; a circle through three or more is
 * the same thing with more doors in it, and runs the clock out just as surely, since every arrival counts as
 * something happening.
 *
 * Nothing here reads the game, so the rule can be checked on its own.
 */
class Laps
{
  /**
   * How many times every map in a circle has to have come round, on average, before it counts. Three is once to
   * find the way, once to come back, and once more to show it is not going anywhere else. Two maps therefore take
   * six arrivals, and three take nine.
   * @type {number}
   */
  static Laps = 3;

  /**
   * Finds the arrivals the bot has spent going round, if it has been: the ones at the end of the log since anything
   * new was found, when there are at least three of them for every map among them. A long walk back through maps
   * all different never counts, however long it is, since every map in it comes round once.
   * @param {number[]} mapIds The map arrived on at each arrival, oldest first.
   * @param {string[]} marks What had been found by each arrival, in step with the map ids.
   * @param {string} mark What has been found by now.
   * @returns {number[]} The map arrived on at each arrival spent going round, oldest first, or an empty list if it
   * has not been going round.
   */
  static circleOf(mapIds, marks, mark)
  {
    // the arrivals since anything new was found are the ones at the end still carrying the mark of now.
    const since = mapIds.length - this.#unchangedFor(marks, mark);
    const recent = mapIds.slice(since);
    const maps = new Set(recent);

    // a circle is more than one map, every one of them come round enough times.
    if (maps.size < 2 || recent.length < maps.size * Laps.Laps) return [];

    return recent;
  }

  /**
   * Counts the arrivals at the end of the log that carry the given mark: how long it has been, in arrivals, since
   * anything new was found.
   * @param {string[]} marks What had been found by each arrival, oldest first.
   * @param {string} mark What has been found by now.
   * @returns {number}
   */
  static #unchangedFor(marks, mark)
  {
    let count = 0;

    // reading back from the newest, until an arrival that had found less than there is now.
    while (count < marks.length && marks[marks.length - 1 - count] === mark)
    {
      count += 1;
    }

    return count;
  }
}

export default Laps;
//endregion Laps