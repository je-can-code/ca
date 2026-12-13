/**
 * Fills the party's empty skill slots the way a player would, through the game's own screens, in the order those
 * screens depend on each other.
 *
 * First the loadout, the J-SkillSlots screen: an assign screen only offers what is equipped there, so nothing reaches a
 * button until it is. The dodge goes in first, then one active for each combat slot, strongest first, then passives in
 * the order the screen lists them, for as long as slots are left. The loadout's own check says no to anything it will
 * not take; nothing about its rules is worked out here.
 *
 * Then the buttons: each combat slot and the dodge slot from the very list its assign screen offers, strongest first.
 *
 * A slot already holding something is left as it is, on either screen. It looks again whenever an actor's class,
 * level, learned skills or equipment change, since any of them can change what is on offer.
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
   * The skill type Chef Adventure files its passives under, "Superlatives" in the database. A passive needs no button,
   * so passives take whatever loadout slots the dodge and the actives leave.
   * @type {number}
   */
  static PassiveSkillTypeId = 8;

  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * What each actor's class, level, learned skills and equipment were at the last look, by actor id, which says when
   * to look again.
   * @type {Map<number, string>}
   */
  #looks = new Map();

  /**
   * Every skill slotted, for the report: loadout slots read "loadout N", buttons read as the game names them.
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
   * Looks the party over, filling the empty slots of anyone seen for the first time, or whose class, level, learned
   * skills or equipment changed since the last look.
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
   * Fills an actor's empty slots if this is the first look at them, or anything that decides what is on offer has
   * changed.
   * @param {Game_Actor} actor The actor to look at.
   */
  #lookAt(actor)
  {
    // an empty equipment slot holds null, which reads as 0 here.
    const equips = actor.equips()
      .map(item => (item === null ? 0 : item.id))
      .join(',');
    const look = `${actor.currentClass().id}:${actor.level}:${actor.skills().length}:${equips}`;
    if (this.#looks.get(actor.actorId()) === look) return;

    this.#looks.set(actor.actorId(), look);
    this.#fillLoadout(actor);
    this.#fill(actor);
  }

  /**
   * Fills the empty slots of an actor's loadout: the dodge first, then an active for each combat slot, strongest first,
   * then passives in the order the screen lists them.
   * @param {Game_Actor} actor The actor whose loadout gets filled.
   */
  #fillLoadout(actor)
  {
    const listed = this.#loadoutList(actor);

    // one dodge, since there is one dodge slot to put it in.
    const dodges = this.#ranked(listed.filter(skill => JABS_Battler.isSkillVisibleInDodgeMenu(skill)))
      .slice(0, 1);

    // an active is anything the combat slots' screen would show that is not a passive, and there are four slots.
    const actives = this.#ranked(listed.filter(skill => JABS_Battler.isSkillVisibleInCombatMenu(skill)
      && skill.stypeId !== Slotter.PassiveSkillTypeId))
      .slice(0, Slotter.CombatSlots.length);

    const passives = listed.filter(skill => skill.stypeId === Slotter.PassiveSkillTypeId);

    // whatever is equipped already keeps its slot, and the rest go in until the loadout is full.
    [ ...dodges, ...actives, ...passives ]
      .filter(skill => actor.getEquippedSkillIndex(skill.id) === -1)
      .forEach(skill => this.#equipToLoadout(actor, skill));
  }

  /**
   * Gets what the loadout screen lists for an actor: each skill they have learned that the loadout takes at all, in the
   * order the screen lists them when no skill carries a slot cost.
   * @param {Game_Actor} actor The actor whose list it is.
   * @returns {RPG_Skill[]}
   */
  #loadoutList(actor)
  {
    const forced = actor.forcedUnslottedSkillIds();

    // the screen leaves out anything always on without a slot, and the extensions J-Extend grafts onto skills.
    return actor.skills()
      .filter(skill => skill.unslotted === false && forced.has(skill.id) === false && skill.isExtension !== true)
      .sort((left, right) => left.id - right.id);
  }

  /**
   * Equips a skill into the first empty loadout slot, through the call the loadout screen makes.
   * @param {Game_Actor} actor The actor whose loadout it is.
   * @param {RPG_Skill} skill The skill to equip.
   */
  #equipToLoadout(actor, skill)
  {
    const slotIndex = this.#emptyLoadoutSlot(actor);
    if (slotIndex === -1) return;

    actor.equipSkillToSlot(slotIndex, skill.id);

    // the loadout says no without a word, so whether the skill is in it now is the only answer there is.
    if (actor.getEquippedSkillIndex(skill.id) === -1)
    {
      this.#journal.note(`the loadout refuses ${skill.name} for ${actor.name()}.`);
      return;
    }

    const slot = `loadout ${slotIndex + 1}`;
    this.#log.push({ actor: actor.name(), slot, skill: skill.name });
    this.#journal.note(`equips ${skill.name} in ${actor.name()}'s ${slot}.`);
  }

  /**
   * Finds the first empty slot among the ones the loadout screen shows an actor.
   * @param {Game_Actor} actor The actor whose loadout it is.
   * @returns {number} The slot's index, or -1 if every slot is full.
   */
  #emptyLoadoutSlot(actor)
  {
    const indexes = Array.from({ length: actor.maxSlots() }, (_, index) => index);
    const empty = indexes.find(index => actor.getSkillIdInSlot(index) === 0);

    return empty === undefined ? -1 : empty;
  }

  /**
   * Fills each of an actor's empty buttons from what the assign screen offers for it, strongest first, never putting
   * one skill onto two buttons.
   * @param {Game_Actor} actor The actor whose buttons get filled.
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
   * Orders what a screen offers strongest first: damage dealers, then the dearest to cast, then the newest.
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
