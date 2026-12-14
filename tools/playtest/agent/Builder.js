//region Builder
import Journal from './Journal.js';

/**
 * Builds the duo between fights the way a player would: spends each one's SDP points on the panels their
 * archetype is made of, and wears whatever the party owns that suits that archetype best.
 *
 * The game is not meant to be beatable by a party that never ranks a panel, so a run that never touches them
 * would be testing a game nobody plays. Jeremy's answer, 2026-12-11, is a deliberately simple strategy rather
 * than a clever one: each of the duo has an archetype, Jerald a Vanguard and Rupert a Wizard, and
 * `tools/playtest/archetypes.json` lists the panels each may rank. Points only ever go to the archetypes on a
 * character's allowlist, their own first and then the rest of the list a tier at a time, so neither of the duo drifts
 * into a build that is not theirs; with nothing on the list left to rank, the points wait for a new panel on it.
 * Nothing here grants anything. It spends only points the run earned, only on
 * panels the party found, through the same calls the panel and equip screens make, and the elementals and anyone
 * else without an archetype keep their points.
 */
class Builder
{
  /**
   * The most ranks one visit buys for one character. Every rank costs points and every panel stops at its max,
   * so this is never reached unless a panel stops counting up, and that is worth saying out loud.
   * @type {number}
   */
  static MostRanksPerVisit = 200;

  /**
   * How much the stats an archetype does not lean on count toward a piece of gear, against a full lean's 1. Just
   * enough that any armor beats an empty slot, and that a tie goes to the bigger piece.
   * @type {number}
   */
  static SideStatWeight = 0.1;

  /**
   * Where each base parameter sits in a piece of gear's `params`.
   * @type {Object<string, number>}
   */
  static BaseParams = { mhp: 0, mmp: 1, atk: 2, def: 3, mat: 4, mdf: 5, agi: 6, luk: 7 };

  /**
   * Which ex-parameter each key is, as the `dataId` of an add trait (code 22).
   * @type {Object<string, number>}
   */
  static ExParams = { hit: 0, eva: 1, cri: 2, cev: 3, mev: 4, mrf: 5, cnt: 6, hrg: 7, mrg: 8, trg: 9 };

  /**
   * Which sp-parameter each key is, as the `dataId` of a rate trait (code 23), and whether a lower rate is the
   * better one: paying less MP is good, being targeted more is not.
   * @type {Object<string, {dataId: number, isLowerBetter: boolean}>}
   */
  static SpParams = {
    tgr: { dataId: 0, isLowerBetter: false },
    grd: { dataId: 1, isLowerBetter: false },
    rec: { dataId: 2, isLowerBetter: false },
    pha: { dataId: 3, isLowerBetter: false },
    mcr: { dataId: 4, isLowerBetter: true },
    tcr: { dataId: 5, isLowerBetter: true },
    pdr: { dataId: 6, isLowerBetter: true },
    mdr: { dataId: 7, isLowerBetter: true },
    fdr: { dataId: 8, isLowerBetter: true },
    exr: { dataId: 9, isLowerBetter: false },
  };

  /**
   * The verb each kind of entry reads with in the journal.
   * @type {Object<string, string>}
   */
  static Verbs = { rank: 'ranks up', equip: 'equips', idle: 'keeps' };

  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * The plan from `archetypes.json`: who plays which archetype, the tiers of archetypes each of them may rank, and
   * what each archetype ranks and wears.
   * @type {{actors: Object<string, string>, allowlist: Object<string, string[][]>, archetypes: Object<string, object>}}
   */
  #plan;

  /**
   * Which archetype each panel belongs to, by panel key, read once from the plan.
   * @type {Map<string, string>}
   */
  #archetypeOfPanel = new Map();

  /**
   * The points each character has spent over the run, by actor id, then by archetype.
   * @type {Map<number, Object<string, number>>}
   */
  #spent = new Map();

  /**
   * Every spend and equip of the run, in order, for the report.
   * @type {{at: string, where: string, who: string, kind: string, detail: string}[]}
   */
  #log = [];

  /**
   * The last thing said about each character's unspent points, by actor id, so that it is only said again
   * when it changes.
   * @type {Map<number, string>}
   */
  #lastIdle = new Map();

  /**
   * @param {Journal} journal Where lines go.
   * @param {object} plan The parsed `archetypes.json`.
   */
  constructor(journal, plan)
  {
    this.#journal = journal;
    this.#plan = plan;

    // a panel belongs to one subgroup, and a subgroup to one archetype, so each key is listed under one archetype.
    Object.entries(plan.archetypes)
      .forEach(([ archetype, { panels } ]) => panels.forEach(panel => this.#archetypeOfPanel.set(panel.key, archetype)));
  }

  /**
   * Sees to the whole build once: points first, then gear, for each of the duo in the party.
   * @param {string} where Where it happened, for the log.
   */
  run(where)
  {
    this.#duo()
      .forEach(({ actor, order, plan }) =>
      {
        this.#spendPoints(actor, order, where);
        this.#wearBest(actor, plan, where);
      });
  }

  /**
   * Describes the build for the report: who plays what, everything that was done, what each one spent on which
   * archetype, and where each one ended up.
   * @returns {{archetypes: Object<string, string>, log: object[], spent: Object<string, object>, party: object[]}}
   */
  report()
  {
    const duo = this.#duo();

    return {
      archetypes: Object.fromEntries(duo.map(({ actor, archetype }) => [ actor.name(), archetype ])),
      log: this.#log,
      spent: Object.fromEntries(duo.map(({ actor }) => [ actor.name(), this.#spent.get(actor.actorId()) ?? {} ])),
      party: duo.map(({ actor }) => this.#buildOf(actor)),
    };
  }

  /**
   * Finds everyone in the party who has an archetype, with that archetype's plan and the allowlist they spend down.
   * @returns {{actor: Game_Actor, archetype: string, order: string[][], plan: object}[]}
   */
  #duo()
  {
    return $gameParty.allMembers()
      .filter(actor => this.#plan.actors[actor.actorId()] !== undefined)
      .map(actor =>
      {
        const archetype = this.#plan.actors[actor.actorId()];
        const order = this.#plan.allowlist[actor.actorId()];

        return { actor, archetype, order, plan: this.#plan.archetypes[archetype] };
      });
  }

  //region points
  /**
   * Spends a character's points down their allowlist, a tier at a time, cheapest rank first inside a tier. A tier
   * is only left behind once every panel of it the party holds is maxed: while one still has a rank to go, the points
   * wait for it rather than spilling into the tiers after it, however long the wait. Nothing off the list is ever
   * bought, so once all of it is maxed the points wait for the party to find a new panel that is on it.
   * @param {Game_Actor} actor The character.
   * @param {string[][]} order Their allowlist's tiers of archetypes, first to last.
   * @param {string} where Where it happened.
   */
  #spendPoints(actor, order, where)
  {
    for (let bought = 0; bought < Builder.MostRanksPerVisit; bought += 1)
    {
      const tier = this.#tierBeingSpentOn(actor, order);

      // nothing held on the list has a rank left to buy, and nothing off it ever gets the points.
      if (tier === null)
      {
        this.#noteIdle(actor, `${actor.getSdpPoints()} points, waiting for a new panel on the list`, where);
        return;
      }

      const offer = this.#cheapestRank(actor, tier.held);

      // the tier has a rank to go that the wallet cannot cover yet, and nothing later gets the points meanwhile.
      if (offer === null)
      {
        this.#noteIdle(actor, `${actor.getSdpPoints()} points, saving for the next ${tier.names.join('/')} rank`, where);
        return;
      }

      this.#rankUp(actor, offer, where);
    }

    this.#journal.complain('bot', `${actor.name()} bought ${Builder.MostRanksPerVisit} ranks at once; a panel is not counting up`);
  }

  /**
   * Finds the tier a character's points go to now: the first on their list holding a panel with a rank left to buy.
   * @param {Game_Actor} actor The character.
   * @param {string[][]} order Their allowlist's tiers of archetypes, first to last.
   * @returns {{names: string[], held: PanelRanking[]}|null} Null once every panel held, in every tier, is maxed.
   */
  #tierBeingSpentOn(actor, order)
  {
    const tier = order
      .map(names => ({ names, held: this.#heldIn(actor, names) }))
      .find(({ held }) => held.some(ranking => this.#hasRankLeft(ranking)));

    return tier ?? null;
  }

  /**
   * Gathers the panels of some archetypes that a character holds: found by the party, and so unlocked.
   * @param {Game_Actor} actor The character.
   * @param {string[]} names The archetypes.
   * @returns {PanelRanking[]}
   */
  #heldIn(actor, names)
  {
    const keys = new Set(names.flatMap(name => this.#plan.archetypes[name].panels.map(panel => panel.key)));

    // read from the rankings the actor already has: asking for one by key would create it on the spot.
    return actor.getAllSdpRankings()
      .filter(ranking => keys.has(ranking.key) && ranking.isUnlocked());
  }

  /**
   * Determines whether a panel still has a rank to buy.
   * @param {PanelRanking} ranking The character's ranking in the panel.
   * @returns {boolean}
   */
  #hasRankLeft(ranking)
  {
    const panel = J.SDP.Metadata.panelsMap.get(ranking.key);

    return ranking.currentRank < panel.maxRank;
  }

  /**
   * Finds the cheapest rank the character can afford among the panels they hold, preferring the least ranked of
   * equally cheap panels, which spreads the points the way a cautious player would.
   * @param {Game_Actor} actor The character.
   * @param {PanelRanking[]} held The rankings on their list that are unlocked.
   * @returns {{ranking: PanelRanking, panel: StatDistributionPanel, cost: number}|null} Null when nothing is
   * affordable or everything is maxed.
   */
  #cheapestRank(actor, held)
  {
    const wallet = actor.getSdpPoints();

    const offers = held
      .map(ranking =>
      {
        const panel = J.SDP.Metadata.panelsMap.get(ranking.key);

        return { ranking, panel, cost: panel.rankUpCost(ranking.currentRank) };
      })
      .filter(({ ranking, panel, cost }) => ranking.currentRank < panel.maxRank && cost <= wallet);

    if (offers.length === 0) return null;

    offers.sort((left, right) => (left.cost - right.cost) || (left.ranking.currentRank - right.ranking.currentRank));

    return offers[0];
  }

  /**
   * Buys one rank, exactly as the panel screen's confirm does: pay, rank up, and count it as spent.
   * @param {Game_Actor} actor The character.
   * @param {{ranking: PanelRanking, panel: StatDistributionPanel, cost: number}} offer The rank to buy.
   * @param {string} where Where it happened.
   */
  #rankUp(actor, { ranking, panel, cost }, where)
  {
    actor.modSdpPoints(-cost);
    actor.rankUpPanel(panel.key);
    actor.modAccumulatedSpentSdpPoints(cost);

    // the tally the report reads, by archetype, so a drift into the wrong families shows at a glance.
    const archetype = this.#archetypeOfPanel.get(panel.key);
    const spent = this.#spent.get(actor.actorId()) ?? {};
    spent[archetype] = (spent[archetype] ?? 0) + cost;
    this.#spent.set(actor.actorId(), spent);

    this.#record(where, actor, 'rank', `${panel.key} ${panel.name} to ${ranking.currentRank}/${panel.maxRank} `
      + `for ${cost} (${actor.getSdpPoints()} left, ${archetype})`);
  }

  /**
   * Says what a character's unspent points are waiting for, once per change, so that one dry spell is one line.
   * @param {Game_Actor} actor The character.
   * @param {string} detail What is being kept, and why.
   * @param {string} where Where it happened.
   */
  #noteIdle(actor, detail, where)
  {
    if (this.#lastIdle.get(actor.actorId()) === detail) return;

    this.#lastIdle.set(actor.actorId(), detail);
    this.#record(where, actor, 'idle', detail);
  }

  //endregion points

  //region gear
  /**
   * Puts the best piece the party owns into each of a character's slots, by their archetype's leans, through the
   * equip screen's own call, which hands the old piece back to the party. A piece only comes off for a better one.
   * @param {Game_Actor} actor The character.
   * @param {object} plan Their archetype's plan.
   * @param {string} where Where it happened.
   */
  #wearBest(actor, plan, where)
  {
    actor.equipSlots()
      .forEach((etypeId, slotId) =>
      {
        // a slot the game has locked or sealed is not the bot's to change.
        if (actor.isEquipChangeOk(slotId) === false) return;

        const worn = actor.equips()[slotId];
        const wornScore = this.#score(actor, plan.gearLeans, worn);

        // the owned pieces this slot takes, and the one already in it, which wins any tie.
        const best = $gameParty.equipItems()
          .filter(item => item.etypeId === etypeId && actor.canEquip(item))
          .map(item => ({ item, score: this.#score(actor, plan.gearLeans, item) }))
          .reduce((top, offer) => (offer.score > top.score ? offer : top), { item: worn, score: wornScore });

        if (best.item === worn) return;

        const wornName = worn ? worn.name : 'nothing';
        actor.changeEquip(slotId, best.item);
        this.#record(where, actor, 'equip', `${best.item.name} over ${wornName} `
          + `(${best.score.toFixed(2)} against ${wornScore.toFixed(2)})`);
      });
  }

  /**
   * Scores a piece of gear for an archetype: each stat it leans on, weighed as the plan says, plus a sliver of
   * every other base stat. An empty slot scores nothing.
   * @param {Game_Actor} actor Who would wear it.
   * @param {Object<string, number>} leans The archetype's weight per parameter key.
   * @param {RPG_EquipItem|null} item The piece, or null for an empty slot.
   * @returns {number}
   */
  #score(actor, leans, item)
  {
    if (item === null) return 0;

    const leaned = Object.entries(leans)
      .reduce((total, [ key, weight ]) => total + weight * this.#statValue(actor, item, key), 0);

    const sideStats = Object.keys(Builder.BaseParams)
      .filter(key => leans[key] === undefined)
      .reduce((total, key) => total + this.#statValue(actor, item, key), 0);

    return leaned + Builder.SideStatWeight * sideStats;
  }

  /**
   * Reads what a piece of gear does for one stat, in units that compare across stats. A base stat counts as a
   * share of the character's own, so that a big number on a big stat does not drown a small one; an ex-parameter
   * is a flat chance already; an sp-parameter is a rate around 1, turned the right way up.
   * @param {Game_Actor} actor Who would wear it.
   * @param {RPG_EquipItem} item The piece.
   * @param {string} key The parameter key, ex: `atk`, `cev`, `mcr`.
   * @returns {number}
   */
  #statValue(actor, item, key)
  {
    const baseId = Builder.BaseParams[key];
    if (baseId !== undefined) return item.params[baseId] / Math.max(1, actor.paramBase(baseId));

    const exId = Builder.ExParams[key];
    if (exId !== undefined)
    {
      return item.traits
        .filter(trait => trait.code === 22 && trait.dataId === exId)
        .reduce((total, trait) => total + trait.value, 0);
    }

    const { dataId, isLowerBetter } = Builder.SpParams[key];
    const rate = item.traits
      .filter(trait => trait.code === 23 && trait.dataId === dataId)
      .reduce((total, trait) => total * trait.value, 1);

    return isLowerBetter ? 1 - rate : rate - 1;
  }

  //endregion gear

  //region log
  /**
   * Writes down one thing the build did, in the journal and for the report.
   * @param {string} where Where it happened.
   * @param {Game_Actor} actor Who it happened to.
   * @param {string} kind `rank`, `equip` or `idle`.
   * @param {string} detail What happened.
   */
  #record(where, actor, kind, detail)
  {
    const who = actor.name();
    this.#log.push({ at: Journal.clock(), where, who, kind, detail });
    this.#journal.note(`build: ${who} ${Builder.Verbs[kind]} ${detail}`);
  }

  /**
   * Describes where one character's build stands.
   * @param {Game_Actor} actor The character.
   * @returns {{name: string, level: number, points: number, panels: string[], equips: string[]}}
   */
  #buildOf(actor)
  {
    return {
      name: actor.name(),
      level: actor.level,
      points: actor.getSdpPoints(),
      panels: actor.getAllSdpRankings()
        .filter(ranking => ranking.currentRank > 0)
        .map(ranking => `${ranking.key} ${ranking.currentRank}`),
      equips: actor.equips()
        .map(item => (item ? item.name : '')),
    };
  }

  //endregion log
}

export default Builder;
//endregion Builder
