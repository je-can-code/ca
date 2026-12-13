/**
 * Fills the party's empty skill slots the way a player would from the game's own assign screen: each combat slot and
 * the dodge slot from the very list that screen offers for it, strongest first. A slot already holding something is
 * left as it is. It looks again whenever an actor's class or weapons change, since either can change what is on offer.
 *
 * "Strongest" is one plain rule: skills that deal damage first, then the dearest to cast (MP plus TP), then the newest
 * in the database.
 */
class Slotter
{
  /**
   * The combat slots, in the order they get filled.
   * @type {string[]}
   */
  static CombatSlots = [ 'CombatSkill1', 'CombatSkill2', 'CombatSkill3', 'CombatSkill4' ];

  /**
   * The dodge slot.
   * @type {string}
   */
  static DodgeSlot = 'Dodge';

  /**
   * The damage types that hurt whoever is hit: HP damage, MP damage, HP drain and MP drain.
   * @type {number[]}
   */
  static HarmfulDamageTypes = [ 1, 2, 5, 6 ];

  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * What each actor's class and weapons were at the last look, by actor id, which says when to look again.
   * @type {Map<number, string>}
   */
  #looks = new Map();

  /**
   * Every skill slotted, for the report.
   * @type {{actor: string, slot: string, skill: string}[]}
   */
  #log = [];

  /**
   * @param {Journal} journal Where lines go.
   */
  constructor(journal)
  {
    this.#journal = journal;
  }

  /**
   * Determines whether a skill hurts whoever it hits, which is what makes it worth casting at an enemy.
   * @param {RPG_Skill} skill The skill to ask about.
   * @returns {boolean}
   */
  static isHarmful(skill)
  {
    return Slotter.HarmfulDamageTypes.includes(skill.damage.type);
  }

  /**
   * Looks the party over, filling the empty slots of anyone seen for the first time, or whose class or weapons
   * changed since the last look.
   */
  update()
  {
    $gameParty.members()
      .forEach(actor => this.#lookAt(actor));
  }

  /**
   * Gets every skill slotted so far, for the report.
   * @returns {{actor: string, slot: string, skill: string}[]}
   */
  report()
  {
    return this.#log;
  }

  /**
   * Fills an actor's empty slots if this is the first look at them, or their class or weapons changed.
   * @param {Game_Actor} actor The actor to look at.
   */
  #lookAt(actor)
  {
    const weapons = actor.weapons()
      .map(weapon => weapon.id)
      .join(',');
    const look = `${actor.currentClass().id}:${weapons}`;
    if (this.#looks.get(actor.actorId()) === look) return;

    this.#looks.set(actor.actorId(), look);
    this.#fill(actor);
  }

  /**
   * Fills each of an actor's empty slots from what the assign screen offers for it, strongest first, never putting
   * one skill into two slots.
   * @param {Game_Actor} actor The actor whose slots get filled.
   */
  #fill(actor)
  {
    // whatever is slotted already stays where it is, and is not offered again.
    const slots = [ ...Slotter.CombatSlots, Slotter.DodgeSlot ];
    const taken = new Set(slots.map(slot => actor.getEquippedSkillId(slot)));

    const combat = this.#ranked(actor.buildCombatSkillCandidatePool());
    Slotter.CombatSlots.forEach(slot => this.#fillSlot(actor, slot, combat, taken));

    const dodge = this.#ranked(actor.buildDodgeSkillCandidatePool());
    this.#fillSlot(actor, Slotter.DodgeSlot, dodge, taken);
  }

  /**
   * Puts the strongest skill not slotted yet into a slot, if the slot is empty and anything is left on offer.
   * @param {Game_Actor} actor The actor whose slot it is.
   * @param {string} slot The slot.
   * @param {RPG_Skill[]} offered What the assign screen offers for it, strongest first.
   * @param {Set<number>} taken The skills slotted somewhere already, which grows as the slots fill.
   */
  #fillSlot(actor, slot, offered, taken)
  {
    // an empty slot holds skill 0.
    if (actor.getEquippedSkillId(slot) !== 0) return;

    const skill = offered.find(candidate => taken.has(candidate.id) === false);
    if (skill === undefined) return;

    actor.setEquippedSkill(slot, skill.id);
    taken.add(skill.id);
    this.#log.push({ actor: actor.name(), slot, skill: skill.name });
    this.#journal.note(`slots ${skill.name} into ${actor.name()}'s ${slot}.`);
  }

  /**
   * Orders what an assign screen offers strongest first: damage dealers, then the dearest to cast, then the newest.
   * @param {RPG_Skill[]} offered The skills on offer.
   * @returns {RPG_Skill[]}
   */
  #ranked(offered)
  {
    const harm = skill => (Slotter.isHarmful(skill) ? 1 : 0);
    const cost = skill => skill.mpCost + skill.tpCost;

    return [ ...offered ].sort((left, right) => (harm(right) - harm(left))
      || (cost(right) - cost(left))
      || (right.id - left.id));
  }
}

export default Slotter;
