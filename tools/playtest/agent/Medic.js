//region Medic
/**
 * Brings a fallen partner back once the fighting has stopped, the way a player opens the menu after a close one.
 *
 * Chef Adventure has no skill that raises the dead, and JABS never does it on its own: a fallen ally stays down
 * until something in the game brings them back. That is a Serum used from the menu on the whole party, a night at
 * an inn, or a free bed at a save point. The beds and the inn are things on the map, which the explorer walks into
 * anyway, and the talker takes an inn's bed when somebody is down; this is the menu part. It uses an item the way
 * the menu does, used up by whoever knows medicine best and applied to everybody it reaches, so the game's own
 * effects decide what it does.
 */
class Medic
{
  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * Whether having nothing to revive with has been written down for this fall, so it is only said once.
   * @type {boolean}
   */
  #hasComplained = false;

  /**
   * Every revive, for the report.
   * @type {{mapId: number, fallen: string[], remedy: string, left: number}[]}
   */
  #revives = [];

  /**
   * @param {Journal} journal Where lines go.
   */
  constructor(journal)
  {
    this.#journal = journal;
  }

  /**
   * Gets every revive so far, in order.
   * @returns {{mapId: number, fallen: string[], remedy: string, left: number}[]}
   */
  revives()
  {
    return this.#revives;
  }

  /**
   * Revives whoever is down, if it is safe to stop and there is something on hand to do it with.
   * @param {boolean} isSafe Whether no fight is on.
   * @returns {boolean} True if a revive happened this frame.
   */
  update(isSafe)
  {
    const fallen = $gameParty.members()
      .filter(member => member.isDead());

    // nobody down, so the next fall gets its own say about what is on hand.
    if (fallen.length === 0)
    {
      this.#hasComplained = false;
      return false;
    }

    // nobody stops in the middle of a fight to rummage through the bag.
    if (isSafe === false) return false;

    const remedy = this.#remedyOnHand(fallen[0]);
    if (remedy === null)
    {
      this.#complain(fallen);
      return false;
    }

    this.#use(remedy, fallen);

    return true;
  }

  /**
   * Finds something in the bag that brings the fallen back: an item that lifts the death state. The weakest one
   * does, since every one of them brings the fallen back and the stronger ones are worth keeping.
   * @param {Game_Actor} fallen One of the fallen, whose death state the item has to lift.
   * @returns {RPG_Item|null} The item, or null if the bag has none.
   */
  #remedyOnHand(fallen)
  {
    const deathStateId = fallen.deathStateId();
    const [ remedy ] = $gameParty.items()
      .filter(item => item.effects.some(({ code, dataId }) => code === Game_Action.EFFECT_REMOVE_STATE
        && dataId === deathStateId))
      .sort((left, right) => left.id - right.id);

    return remedy ?? null;
  }

  /**
   * Uses an item on the party the way the menu does: whoever on their feet knows medicine best uses it up, and it
   * reaches everybody if it is for everybody, or the first of the fallen if it is for one.
   * @param {RPG_Item} remedy The item.
   * @param {Game_Actor[]} fallen Everybody down.
   */
  #use(remedy, fallen)
  {
    const user = $gameParty.movableMembers()
      .reduce((best, member) => (member.pha > best.pha ? member : best));
    const action = new Game_Action(user);
    action.setItemObject(remedy);
    const targets = action.isForAll() ? $gameParty.members() : [ fallen[0] ];

    // the menu pays for an item before it applies it, and so does this.
    user.useItem(remedy);
    targets.forEach(target => action.apply(target));
    action.applyGlobal();

    const names = fallen.map(member => member.name());
    const left = $gameParty.numItems(remedy);
    this.#revives.push({ mapId: $gameMap.mapId(), fallen: names, remedy: remedy.name, left });
    this.#journal.note(`revives: ${names.join(', ')}, with a ${remedy.name} from ${user.name()} (${left} left)`);
  }

  /**
   * Writes down, once per fall, that there is nothing on hand to revive with.
   * @param {Game_Actor[]} fallen Everybody down.
   */
  #complain(fallen)
  {
    if (this.#hasComplained) return;

    this.#hasComplained = true;
    const names = fallen.map(member => member.name())
      .join(', ');
    this.#journal.note(`cannot revive ${names}: nothing in the bag lifts death, so it is an inn or a free bed now`);
  }
}

export default Medic;
//endregion Medic
