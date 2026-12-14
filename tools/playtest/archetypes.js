/**
 * archetypes — derive the panels each of the duo's archetypes may rank, for the bot to build with.
 *
 * Jeremy, 2026-12-11: the game is not meant to be beatable by a party that never ranks a panel, so a bot that
 * never touches them is testing a game nobody plays. His fix is a deliberately simple strategy: each of the duo
 * gets an archetype, Jerald a Vanguard and Rupert a Wizard, and only ever ranks panels from the enemy subgroups
 * that archetype is built from. Gear follows the same rule.
 *
 * Jeremy, 2026-12-13, once the duo's own panels ran out with points to spare: "probably should prioritize other
 * subgroup families though so they don't start pumping into a bunch of Rupert's wizard panels and they both just
 * become hybrid mage fighters." And the same day, the rule underneath it: the duo get "a strict archetypes list for
 * allowed subgroups", which is his 2026-12-11 design, panels from "X, Y, and Z subgroups (which we pre-vet as being an
 * archetype that makes sense for each member of the duo)". So each of the duo has an allowlist of archetypes, their own
 * first, and nothing outside it is ever ranked: points with nowhere on the list to go wait for the party to find a
 * panel that is. Every archetype an allowlist names is listed here, not only the two played.
 *
 * Which subgroup belongs to which archetype is a design call, and it lives in the family tables of
 * `docs/sdp/archetype-mapping.md`. Everything else comes from the data: a panel is on an archetype's list when its
 * own `subgroupKey` is one of that archetype's subgroups and some enemy actually drops it. Several subgroups are
 * still marked TBD in the doc, so a subgroup with nothing dropping its panels simply contributes nothing.
 *
 * The output is `archetypes.json` beside this script, which the bot reads and Jeremy vets. Regenerate it rather
 * than editing it: the picks below are the only hand-set part.
 *
 * Usage:
 *   bun tools/playtest/archetypes.js
 */
//region archetypes
const { readFileSync, writeFileSync } = require('fs');
const { join, resolve } = require('path');

/**
 * The root of the Chef Adventure repository.
 * @type {string}
 */
const CA_ROOT = resolve(import.meta.dir, '..', '..');

/**
 * Who plays which archetype, by actor id. Jeremy's picks, 2026-12-11.
 * @type {Object<string, string>}
 */
const ACTOR_ARCHETYPES = { 1: 'Vanguard', 2: 'Wizard' };

/**
 * The archetypes each of the duo may ever rank, by actor id, as tiers in the order their points go to them. Nothing
 * outside a character's tiers is bought, at any level. A tier is only moved on from once every panel of it the party
 * holds is maxed, inside a tier the cheapest rank goes first, whichever archetype it belongs to, and once every tier is
 * maxed the points wait for a new panel on the list. The lists are Jeremy's, and so is own archetype first; the order
 * of the tiers after it is a proposal, his to veto: the families that fight the way the character does, then the
 * generalist.
 * @type {Object<string, string[][]>}
 */
const ALLOWLIST = {
  1: [
    [ 'Vanguard' ],
    [ 'Berserker', 'Guardian', 'War Priest', 'Skirmisher' ],
    [ 'Generalist' ],
  ],
  2: [
    [ 'Wizard' ],
    [ 'Cleric', 'Medic', 'Artillery' ],
    [ 'Generalist' ],
  ],
};

/**
 * What each archetype looks for in gear, as a weight per parameter key, read from the archetypes reference at the
 * top of the mapping doc: a full lean weighs 1, and one the doc marks modest weighs half. The stats an archetype is
 * down-weighted in are left out on purpose, so a good piece is never turned down for a side stat.
 * @type {Object<string, Object<string, number>>}
 */
const GEAR_LEANS = {
  Vanguard: { atk: 1, def: 1, mhp: 0.5, cev: 0.5 },
  Wizard: { mat: 1, mmp: 1, mcr: 1 },
};

/**
 * Reads a file from the game's data folder.
 * @param {string} name The file's name.
 * @returns {object}
 */
const readData = name => JSON.parse(readFileSync(join(CA_ROOT, 'chef-adventure', 'data', name), 'utf8'));

/**
 * Turns a subgroup's name into the form both the doc and the data agree on: lowercase letters only.
 * @param {string} name A name such as `Ghosty` or `Undead - Ghosty`.
 * @returns {string}
 */
const normalize = name => name.toLowerCase()
  .replace(/[^a-z]/g, '');

/**
 * Reads the doc's family tables into one row per subgroup: its name, its archetype, and whether the doc still calls
 * it TBD. A subgroup's name is the first bold cell of its row, and its archetype is the row's last cell.
 * @returns {{name: string, archetype: string, isTbd: boolean}[]}
 */
const readDocRows = () =>
{
  const lines = readFileSync(join(CA_ROOT, 'docs', 'sdp', 'archetype-mapping.md'), 'utf8')
    .split('\n');

  // the family tables run from the first family to the tally, which only counts them again.
  const start = lines.findIndex(line => line.startsWith('## Family 1'));
  const end = lines.findIndex(line => line.startsWith('## Archetype tally'));

  return lines.slice(start, end)
    .filter(line => line.startsWith('|') && line.includes('**'))
    .map(line =>
    {
      const cells = line.split('|')
        .slice(1, -1)
        .map(cell => cell.trim());
      const [ , name ] = line.match(/\*\*(.+?)\*\*/);
      const archetype = cells[cells.length - 1].replaceAll('*', '')
        .trim();

      return { name, archetype, isTbd: line.includes('(TBD)') };
    });
};

/**
 * Maps every panel any enemy drops to the ids of the enemies that drop it.
 * @returns {Map<string, number[]>}
 */
const readDrops = () =>
{
  const drops = new Map();

  readData('Enemies.json')
    .filter(enemy => enemy !== null)
    .forEach(enemy =>
    {
      // an enemy may drop several panels, one tag each.
      [ ...enemy.note.matchAll(/<sdpDropData: ?\[\s*([^,\]\s]+)/gi) ].forEach(([ , key ]) =>
      {
        drops.set(key, [ ...(drops.get(key) ?? []), enemy.id ]);
      });
    });

  return drops;
};

/**
 * Builds one archetype's entry: its subgroups as the doc names them, and the panels of those subgroups that drop.
 * @param {string} archetype The archetype's name.
 * @param {{name: string, archetype: string, isTbd: boolean}[]} docRows The doc's family rows.
 * @param {{name: string, key: string}[]} subgroups The data's subgroups.
 * @param {object[]} panels The data's panels.
 * @param {Map<string, number[]>} drops Who drops what.
 * @returns {object}
 */
const buildArchetype = (archetype, docRows, subgroups, panels, drops) =>
{
  const entries = docRows
    .filter(row => row.archetype === archetype)
    .map(row =>
    {
      // the data names a subgroup "Family - Name", and the doc only ever uses the part after the dash.
      const subgroup = subgroups.find(candidate => normalize(candidate.name.split(' - ')
        .pop()) === normalize(row.name));
      const key = subgroup ? subgroup.key : '';
      const own = panels.filter(panel => key !== '' && panel.mastery.subgroupKey === key);
      const dropped = own.filter(panel => drops.has(panel.key));

      return { row, key, own, dropped };
    });

  return {
    gearLeans: GEAR_LEANS[archetype],
    subgroups: entries.map(({ row, key, own, dropped }) => ({
      name: row.name,
      key,
      isTbd: row.isTbd,
      panels: own.length,
      dropped: dropped.length,
    })),
    panels: entries.flatMap(({ key, dropped }) => dropped.map(panel => ({
      key: panel.key,
      name: panel.identity.name,
      subgroup: key,
      droppedBy: drops.get(panel.key),
    }))),
  };
};

/**
 * Derives the list and writes it, then says what it found.
 */
const main = () =>
{
  const { sdps: panels, subgroups } = readData('config.sdp.json');
  const docRows = readDocRows();
  const drops = readDrops();

  // every archetype some allowlist names.
  const named = Object.values(ALLOWLIST)
    .flat(2);

  const archetypes = {};
  new Set(named).forEach(archetype =>
  {
    archetypes[archetype] = buildArchetype(archetype, docRows, subgroups, panels, drops);
  });

  const output = {
    about: 'Generated by tools/playtest/archetypes.js from docs/sdp/archetype-mapping.md, config.sdp.json and '
      + 'Enemies.json. Regenerate rather than edit: the actor picks, allowlists and gear leans live in that script.',
    actors: ACTOR_ARCHETYPES,
    allowlist: ALLOWLIST,
    archetypes,
  };

  writeFileSync(join(import.meta.dir, 'archetypes.json'), `${JSON.stringify(output, null, 2)}\n`);

  Object.entries(archetypes)
    .forEach(([ archetype, { subgroups: rows, panels: listed } ]) =>
    {
      console.log(`${archetype}: ${listed.length} panels`);
      rows.forEach(row => console.log(`  ${row.name}${row.isTbd ? ' (TBD)' : ''} -> ${row.key || 'NO SUBGROUP IN DATA'}: `
        + `${row.dropped} of ${row.panels} panels drop`));
    });
};

main();
//endregion archetypes
