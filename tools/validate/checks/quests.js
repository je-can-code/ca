/**
 * quests — every quest and step an event names must be one config.quest.json declares.
 *
 * J-OMNI-Quests names a quest's steps by key, and events reach them three ways: the plugin's own
 * commands, the `pageQuestCondition` and `choiceQuestCondition` tags that decide when a page or a
 * choice shows, and scripts calling QuestManager. All three hold their keys as plain text that MZ
 * stores without reading, and the plugin looks a key up only when the event runs: an unknown step
 * throws right there, in front of the player, and a tag the plugin cannot parse is ignored without a
 * word, so whatever it was meant to hold back shows anyway. Nothing reads any of it sooner, so this
 * check does.
 *
 * Two rules live here:
 *
 * - **A step key is one every tag can spell.** It matches `[\w.-]+`, as each tag slot does; it is
 *   unique within its quest; it is never a state word, because a tag reads its second slot as a state
 *   before it reads it as a step; and it is never a plain number, which reads as a position in the
 *   list rather than a name. jmz-data-editor warns about each of these but lets the save through, so
 *   this is where they are enforced, not a second copy of an editor rule.
 * - **Every reference resolves.** The four quest commands, both tags in every shape the plugin reads,
 *   and the QuestManager calls a script makes with literal arguments, on map events, common events
 *   and troop pages. A tag shaped like none of those is reported too, since the plugin never sees it.
 *
 * An argument that is not a literal, such as the rdy4 links walking their table of steps through a
 * variable, cannot be resolved without running the script. Those calls are counted in the summary and
 * left to the script itself, which names a missing step loudly when it runs.
 */

import { parseJson } from '../project.js';
import { describeRow, isWholeNumber } from '../resolve.js';

//region shapes

/**
 * The name `js/plugins.js` registers J-OMNI-Quests under, which every one of its commands carries.
 * @type {string}
 */
const QUEST_PLUGIN = 'j/omni/ext/J-OMNI-Quests';

/**
 * The event commands this check reads, by the code MZ gives each.
 * @type {Object<string, number>}
 */
const CODES = {
  showChoices: 102,
  comment: 108,
  commentMore: 408,
  conditionalBranch: 111,
  controlVariables: 122,
  scriptFirstLine: 355,
  scriptMoreLine: 655,
  pluginCommand: 357,
};

/**
 * The conditional branch type that tests a script, and the Control Variables operand that evaluates one.
 * @type {{ branch: number, operand: number }}
 */
const SCRIPT_FORMS = { branch: 12, operand: 4 };

/**
 * The states a quest or a step can be in, which a tag's last slot names.
 * @type {string[]}
 */
const STATE_WORDS = [ 'inactive', 'active', 'completed', 'failed', 'missed' ];

/**
 * A key as every tag slot spells it, which makes it the only shape a step key can take.
 * @type {RegExp}
 */
const KEY_PATTERN = /^[\w.-]+$/;

/**
 * Anything that opens like a quest tag, whatever its slots hold, so a malformed one is found as well.
 * @type {RegExp}
 */
const ANY_TAG = /<(?:page|choice)QuestCondition:[^>]*>/gi;

/**
 * A tag slot naming a quest or a step.
 * @type {string}
 */
const WORD = '[\\w.-]+';

/**
 * A tag slot naming a state.
 * @type {string}
 */
const STATE = STATE_WORDS.join('|');

/**
 * Builds one of the tag shapes J-OMNI-Quests reads, matching a whole tag: `: ?` after the name and
 * `, ?` between slots, exactly the spacing the plugin's own expressions allow.
 * @param {string[]} slots The pattern for each slot, in order.
 * @returns {RegExp}
 */
const tagShape = slots => new RegExp(`^<\\w+: ?\\[${slots.map(slot => `(${slot})`).join(', ?')}]>$`, 'i');

/**
 * The four shapes J-OMNI-Quests reads, each with what its second slot names, if it has one. The quest
 * in a state is tried before the quest with a step, because a two-slot tag ending in a state word is
 * the quest in that state, never a step.
 * @type {{ pattern: RegExp, second: string }[]}
 */
const TAG_SHAPES = [
  { pattern: tagShape([ WORD ]), second: '' },
  { pattern: tagShape([ WORD, STATE ]), second: 'state' },
  { pattern: tagShape([ WORD, WORD ]), second: 'step' },
  { pattern: tagShape([ WORD, WORD, STATE ]), second: 'step' },
];

/**
 * The QuestManager calls a script can make that name a quest, with how many arguments each takes: the
 * quest first, then the step when there is one.
 * @type {Object<string, number>}
 */
const SCRIPT_CALLS = {
  unlockQuestByKey: 1,
  progressQuest: 2,
  canDoObjective: 2,
  isObjectiveCompleted: 2,
};

/**
 * One of those calls, with whatever its brackets hold. A key never holds a bracket, so the first
 * closing one ends the arguments of any call this check can resolve.
 * @type {RegExp}
 */
const SCRIPT_CALL = new RegExp(`QuestManager\\.(${Object.keys(SCRIPT_CALLS).join('|')})\\(([^)]*)\\)`, 'g');

/**
 * A quoted string, and what it says. A template literal is left out, since it may interpolate.
 * @type {RegExp}
 */
const STRING_LITERAL = /^(['"])([^'"]*)\1$/;

//endregion shapes

//region reading

/**
 * Every command list an event runs, labelled for a report: map event pages, common events and troop
 * pages.
 * @param {object} project The loaded project.
 * @returns {{ where: string, list: object[] }[]}
 */
const collectLists = project =>
{
  const { tables, maps } = project;
  const lists = [];

  // map events, page by page.
  [ ...maps.keys() ].sort((left, right) => left - right).forEach(mapId =>
  {
    const mapLabel = describeRow('Map', mapId, tables.MapInfos[mapId]);

    maps.get(mapId).events.forEach(event =>
    {
      if (!event) return;

      event.pages.forEach((page, index) =>
        lists.push({ where: `${mapLabel} event #${event.id} "${event.name}" page ${index + 1}`, list: page.list }));
    });
  });

  // common events.
  tables.CommonEvents.forEach(commonEvent =>
  {
    if (!commonEvent) return;

    lists.push({ where: describeRow('CommonEvents', commonEvent.id, commonEvent), list: commonEvent.list });
  });

  // troop pages, which run in battle.
  tables.Troops.forEach(troop =>
  {
    if (!troop) return;

    troop.pages.forEach((page, index) =>
      lists.push({ where: `${describeRow('Troops', troop.id, troop)} page ${index + 1}`, list: page.list }));
  });

  return lists;
};

/**
 * Every piece of JavaScript a command list runs, with the index of the command holding it: Script
 * commands with their continuation lines joined, and the script forms of Conditional Branch and
 * Control Variables, which hold one line each.
 * @param {object[]} list The event commands.
 * @returns {{ index: number, text: string }[]}
 */
const listScripts = list =>
{
  const scripts = [];

  list.forEach(({ code, parameters }, index) =>
  {
    if (code === CODES.scriptFirstLine) scripts.push({ index, text: parameters[0] });

    // MZ writes a continuation line straight after the line it continues, so it belongs to the last script.
    if (code === CODES.scriptMoreLine) scripts.at(-1).text += `\n${parameters[0]}`;

    // a branch on a script tests that script, and a variable set from one evaluates it.
    if (code === CODES.conditionalBranch && parameters[0] === SCRIPT_FORMS.branch) scripts.push({ index, text: parameters[1] });
    if (code === CODES.controlVariables && parameters[3] === SCRIPT_FORMS.operand) scripts.push({ index, text: parameters[4] });
  });

  return scripts;
};

/**
 * The text a command carries that a quest tag can sit in: a comment's line, or each option of a
 * choice list.
 * @param {object} command The event command.
 * @returns {string[]}
 */
const taggableText = ({ code, parameters }) =>
{
  if (code === CODES.comment || code === CODES.commentMore) return [ parameters[0] ];
  if (code === CODES.showChoices) return parameters[0];

  return [];
};

/**
 * Reads one script argument as written.
 * @param {string} argument The argument, trimmed.
 * @returns {string|null} The text of a string literal or the digits of a number; null for anything
 *   only the running script knows, such as a variable.
 */
const readArgument = argument =>
{
  const literal = STRING_LITERAL.exec(argument);
  if (literal) return literal[2];

  // a number is still a literal, and resolving it reports it as the number it is.
  if (isWholeNumber(argument)) return argument;

  return null;
};

//endregion reading

//region step keys

/**
 * Every quest's step keys, by quest key. A key two quests share answers with the steps of both.
 * @param {object[]} quests The quests config.quest.json declares.
 * @returns {Map<string, Set<string>>}
 */
const stepsByQuest = quests =>
{
  const steps = new Map();

  quests.forEach(quest =>
  {
    const known = steps.get(quest.key) ?? new Set();
    quest.objectives.forEach(objective => known.add(objective.key));
    steps.set(quest.key, known);
  });

  return steps;
};

/**
 * Everything wrong with one step's key: one finding per rule it breaks.
 * @param {string} where The step, for the report.
 * @param {string} key Its key.
 * @param {Set<string>} earlier The keys of the steps before it in the same quest.
 * @returns {string[]}
 */
const stepKeyProblems = (where, key, earlier) =>
{
  if (key === '') return [ `${where} has no key` ];

  const problems = [];

  // every tag slot is [\w.-]+, so a key holding anything else could never be named by a tag.
  if (KEY_PATTERN.test(key) === false) problems.push(`${where} is not a key a tag can spell: letters, digits, _ . and - only`);

  // a tag reads its second slot as a state before it reads it as a step.
  if (STATE_WORDS.includes(key.toLowerCase())) problems.push(`${where} is a state word, which a tag reads as a state, never as this step`);

  // a number reads as a position in the list.
  if (isWholeNumber(key)) problems.push(`${where} is a number, which reads as a position in the list rather than a name`);

  if (earlier.has(key)) problems.push(`${where} repeats the key of an earlier step in the same quest`);

  return problems;
};

/**
 * Holds every step key in config.quest.json to the shape the tags and commands can name.
 * @param {object[]} quests The quests config.quest.json declares.
 * @returns {string[]}
 */
const checkStepKeys = quests => quests.flatMap(quest =>
{
  const earlier = new Set();

  return quest.objectives.flatMap(({ key = '' }, index) =>
  {
    const problems = stepKeyProblems(`config.quest.json quest "${quest.key}" objective "${key}" (number ${index + 1})`, key, earlier);
    earlier.add(key);

    return problems;
  });
});

//endregion step keys

//region resolving

/**
 * Records a finding unless a key names a quest the config declares.
 * @param {{ steps: Map<string, Set<string>>, findings: string[] }} context The step keys by quest, and
 *   where findings go.
 * @param {string} where Where the reference lives, for the report.
 * @param {string} questKey The quest key.
 * @returns {boolean} Whether the quest exists, so a step can be looked for in it.
 */
const resolveQuest = ({ steps, findings }, where, questKey) =>
{
  if (steps.has(questKey)) return true;

  findings.push(`${where} names quest "${questKey}", which config.quest.json does not declare`);

  return false;
};

/**
 * Records a finding unless a key names a step of its quest.
 * @param {{ steps: Map<string, Set<string>>, findings: string[] }} context The step keys by quest, and
 *   where findings go.
 * @param {string} where Where the reference lives, for the report.
 * @param {string} questKey The quest key.
 * @param {string} stepKey The step key.
 */
const resolveStep = (context, where, questKey, stepKey) =>
{
  // a quest that does not exist is the one finding; none of its steps could resolve either way.
  if (resolveQuest(context, where, questKey) === false) return;

  // a number reads as a position in the list, and no step is named by one.
  if (isWholeNumber(stepKey))
  {
    context.findings.push(`${where} names step ${stepKey} of quest "${questKey}", a number where a step key belongs`);

    return;
  }

  if (context.steps.get(questKey).has(stepKey) === false)
  {
    context.findings.push(`${where} names step "${stepKey}" of quest "${questKey}", which that quest does not declare`);
  }
};

/**
 * Resolves one J-OMNI-Quests command against what it names.
 * @param {{ steps: Map<string, Set<string>>, findings: string[] }} context The step keys by quest, and
 *   where findings go.
 * @param {string} where Where the command sits, for the report.
 * @param {string} name The command's name.
 * @param {object} args Its arguments, as MZ stores them.
 */
const resolveCommand = (context, where, name, args) =>
{
  switch (name)
  {
    case 'progress-quest':
    {
      const { key, objectiveKey = '' } = args;

      // progress-quest completes the step it names, so one naming none is reported before anything else.
      if (objectiveKey === '')
      {
        context.findings.push(`${where} names no step of quest "${key}"; progress-quest completes only the step it names`);

        return;
      }

      resolveStep(context, where, key, objectiveKey);

      return;
    }

    case 'unlock-quests':
    {
      // the quests arrive as a JSON list inside one string, the way MZ stores a list argument.
      const { value, error } = parseJson(args.keys);

      if (error !== '')
      {
        context.findings.push(`${where} lists its quests as ${args.keys}, which does not parse (${error})`);

        return;
      }

      value.forEach(questKey => resolveQuest(context, where, questKey));

      return;
    }

    case 'finalize-quest':
    case 'set-quest-tracking':
      resolveQuest(context, where, args.key);

      return;

    default:
      context.findings.push(`${where} runs "${name}", which J-OMNI-Quests does not register`);
  }
};

/**
 * Resolves one quest tag against the shapes J-OMNI-Quests reads.
 * @param {{ steps: Map<string, Set<string>>, findings: string[] }} context The step keys by quest, and
 *   where findings go.
 * @param {string} where Where the tag sits, for the report.
 * @param {string} tag The whole tag, angle brackets and all.
 */
const resolveTag = (context, where, tag) =>
{
  const shape = TAG_SHAPES.find(({ pattern }) => pattern.test(tag));

  // a tag the plugin cannot parse is ignored without a word, so whatever it was meant to hold back shows.
  if (shape === undefined)
  {
    context.findings.push(`${where} has ${tag}, which is no shape J-OMNI-Quests reads, so it holds nothing back`);

    return;
  }

  const [ , questKey, second ] = shape.pattern.exec(tag);

  if (shape.second === 'step')
  {
    resolveStep(context, where, questKey, second);
  }
  else
  {
    resolveQuest(context, where, questKey);
  }
};

/**
 * Resolves every QuestManager call in one script that names its quest and step literally, and counts
 * the ones that name them only at runtime.
 * @param {{ steps: Map<string, Set<string>>, findings: string[], counts: object }} context The step
 *   keys by quest, where findings go, and the running counts.
 * @param {string} where Where the script sits, for the report.
 * @param {string} text The script.
 */
const resolveScript = (context, where, text) =>
{
  [ ...text.matchAll(SCRIPT_CALL) ].forEach(([ , method, argumentText ]) =>
  {
    const values = argumentText.trim() === ''
      ? []
      : argumentText.split(',').map(argument => readArgument(argument.trim()));

    // an argument only the running script knows leaves the whole call to the script.
    if (values.includes(null))
    {
      context.counts.runtime++;

      return;
    }

    context.counts.scripts++;

    if (values.length !== SCRIPT_CALLS[method])
    {
      context.findings.push(`${where} calls QuestManager.${method} with ${values.length} argument(s), where it takes ${SCRIPT_CALLS[method]}`);

      return;
    }

    const [ questKey, stepKey ] = values;

    if (SCRIPT_CALLS[method] === 1)
    {
      resolveQuest(context, where, questKey);
    }
    else
    {
      resolveStep(context, where, questKey, stepKey);
    }
  });
};

//endregion resolving

/**
 * Checks every step key in config.quest.json, then every quest and step an event names.
 * @param {object} project The loaded project.
 * @returns {{ findings: string[], summary: string }}
 */
export const checkQuests = project =>
{
  const { quests } = project.configs.get('quest');
  const context = {
    steps: stepsByQuest(quests),
    findings: checkStepKeys(quests),
    counts: { commands: 0, tags: 0, scripts: 0, runtime: 0 },
  };

  collectLists(project).forEach(({ where, list }) =>
  {
    list.forEach((command, index) =>
    {
      const at = `${where} command ${index}`;

      // the plugin's own commands.
      if (command.code === CODES.pluginCommand && command.parameters[0] === QUEST_PLUGIN)
      {
        const [ , name, , args ] = command.parameters;
        context.counts.commands++;
        resolveCommand(context, `${at} (${name})`, name, args);
      }

      // tags, wherever a comment or a choice carries one.
      taggableText(command).forEach(text => [ ...text.matchAll(ANY_TAG) ].forEach(([ tag ]) =>
      {
        context.counts.tags++;
        resolveTag(context, at, tag);
      }));
    });

    // scripts can run across several commands, so they are read whole.
    listScripts(list).forEach(({ index, text }) => resolveScript(context, `${where} command ${index}`, text));
  });

  const { commands, tags, scripts, runtime } = context.counts;
  const stepTotal = quests.reduce((total, quest) => total + quest.objectives.length, 0);

  return {
    findings: context.findings,
    summary: `${stepTotal} step key(s) across ${quests.length} quest(s); ${commands} command(s), ${tags} tag(s) and `
      + `${scripts} script call(s) resolved, ${runtime} more naming their quest only at runtime`,
  };
};