//region annotations
/*:
 * @target MZ
 * @plugindesc
 * [v1.0.0 CAMODS] JS Mods exclusive to Chef Adventure.
 * @author JE
 * @url https://github.com/je-can-code/rmmz-plugins
 * @base J-Base
 * @base J-ABS
 * @orderAfter J-Base
 * @orderAfter J-ABS
 * @orderAfter J-Elementalistics
 * @orderAfter J-HUD-TargetFrame
 * @help
 * ============================================================================
 * Please refer to J-CA-Mods's book for more details:
 * https://github.com/je-can-code/rmmz-plugins/blob/main/docs/plugins/__ca-mods/core/index.md
 * ============================================================================
 */
//endregion annotations

//#region src/plugins/__ca-mods/core/_metadata/_pluginMetadata.js
var J_CaModsPluginMetadata = class extends PluginMetadata {
	/**
	* Constructor.
	* @param {string} name The name driving this step.
	* @param {string} version The version driving this step.
	*/
	constructor(name, version) {
		super(name, version);
	}
};

//#endregion
//#region src/plugins/__ca-mods/core/_metadata/initialization.js
/**
* The core where all of my extensions live: in the `J` object.
*/
globalThis.J ||= {};
/**
* The plugin umbrella that governs all things related to this plugin.
*/
J.CAMods = {};
/**
* The metadata associated with this plugin, such as name and version.
*/
J.CAMods.Metadata = new J_CaModsPluginMetadata("J-CA-Mods", "1.0.0");
/**
* The actual `plugin parameters` extracted from RMMZ.
*/
J.CAMods.PluginParameters = J.CAMods.Metadata.parsedPluginParameters;
/**
* A collection of all aliased methods for this plugin.
*/
J.CAMods.Aliased = {};
J.CAMods.Aliased.JABS_Battler = new Map();
J.CAMods.Aliased.Game_Actor = new Map();
J.CAMods.Aliased.Game_BattlerBase = new Map();
J.CAMods.Aliased.Game_Map = new Map();
J.CAMods.Aliased.Game_Party = new Map();
J.CAMods.Aliased.Scene_Boot = new Map();
/**
* All regular expressions used by this plugin.
*/
J.CAMods.RegExp = {};
/**
* Marks a source that lures the named out. While anyone out on the field with the party carries one, every chance a
* named has to show up on a map is a sure thing instead.
*
* <pre>
* Structure:
*  <namedLure>
*
* Example:
*  <namedLure>
*
* Translation:
*  While carried, every named that can show up on a map does.
* </pre>
* @type {RegExp}
*/
J.CAMods.RegExp.NamedLure = /<namedLure>/i;

//#endregion
//#region src/plugins/__ca-mods/core/_models/JABS_Battler.js
/**
* Extends {@link #getTargetFrameText}.<br/>
* If no text was provided for the target, instead autogenerate some text based on their traits.
* The "traits" are defined by arbitrary CA-specific elements, so this can't live in the
* target frame plugin, or the monsterpedia plugin.
* @returns {string}
*/
J.CAMods.Aliased.JABS_Battler.set("getTargetFrameText", JABS_Battler.prototype.getTargetFrameText);
JABS_Battler.prototype.getTargetFrameText = function() {
	const originalTargetFrameText = J.CAMods.Aliased.JABS_Battler.get("getTargetFrameText").call(this);
	if (originalTargetFrameText !== String.empty) return originalTargetFrameText;
	const battler = this.getBattler();
	const isArmed = battler.elementRate(21) > 1;
	const isFlying = battler.elementRate(22) > 1;
	const isShielded = battler.elementRate(23) > 1;
	const hasAura = battler.elementRate(24) > 1;
	const hasNoTraits = ![
		isArmed,
		isFlying,
		isShielded,
		hasAura
	].some((trait) => !!trait);
	if (hasNoTraits) return String.empty;
	const traits = [];
	if (isArmed) {
		traits.push("Weaponized");
	}
	if (isFlying) {
		traits.push("Flying");
	}
	if (isShielded) {
		traits.push("Shielded");
	}
	if (hasAura) {
		traits.push("Aural");
	}
	const text = traits.join(", ");
	return text;
};

//#endregion
//#region src/plugins/__ca-mods/core/objects/Game_Action.js
/**
* Implements {@link #getAntiNullElementIds}.<br/>
* In CA, these elementIds define tools, which should be considered regardless.
*/
Game_Action.prototype.getAntiNullElementIds = function() {
	return [
		25,
		26,
		27,
		28
	];
};

//#endregion
//#region src/plugins/__ca-mods/core/objects/Game_Actor.js
/**
* Extends {@link #equipSlots}.<br/>
* Adds a duplicate of the 5th type (accessory).
*/
J.CAMods.Aliased.Game_Actor.set("equipSlots", Game_Actor.prototype.equipSlots);
Game_Actor.prototype.equipSlots = function() {
	const baseSlots = J.CAMods.Aliased.Game_Actor.get("equipSlots").call(this);
	baseSlots.push(5);
	return baseSlots;
};
/**
* Refreshes all auto-equippable skills available to this battler.
*/
Game_Actor.prototype.refreshAutoEquippedSkills = function() {
	const allSlots = this.getAllEquippedSkills();
	this.skills().forEach((skill) => {
		const skillId = skill.id;
		if (allSlots.some((slot) => slot.id === skillId)) return;
		this.jabsProcessLearnedSkill(skill.id);
	}, this);
};

//#endregion
//#region src/plugins/__ca-mods/core/objects/Game_Battler.js
/**
* Whether or not this battler carries a lure for the named.<br/>
* Read from every source the battler carries, gear, states, passives and all, so an accessory, a buff or anything
* else can grant it without any of them needing to know about the others. One source carrying it is enough.
* @returns {boolean}
*/
Game_Battler.prototype.hasNamedLure = function() {
	const notes = this.getAllNotes();
	return RPGManager.checkForBooleanFromAllNotesByRegex(notes, J.CAMods.RegExp.NamedLure);
};

//#endregion
//#region src/plugins/__ca-mods/core/objects/Game_BattlerBase.js
/**
* Extends {@link #recoverAll}.<br/>
* Using the event command for "Recover All" also restores all TP to the battler.
*/
J.CAMods.Aliased.Game_BattlerBase.set("recoverAll", Game_BattlerBase.prototype.recoverAll);
Game_BattlerBase.prototype.recoverAll = function() {
	J.CAMods.Aliased.Game_BattlerBase.get("recoverAll").call(this);
	this._tp = this.maxTp();
};

//#endregion
//#region src/plugins/__ca-mods/core/objects/Game_Map.js
/**
* The variable holding each map's roll for whether the rare and named enemies show up on it.<br/>
* In CA, every named's chance page waits on this variable reaching its threshold, so the higher the roll, the more of
* them show up.
* @type {number}
*/
Game_Map.NAMED_SPAWN_ROLL_VARIABLE_ID = 13;
/**
* Extends {@link #setup}.<br/>
* Upon map initialization, rolls this map's chance for the rare and named enemies to show up.
*/
J.CAMods.Aliased.Game_Map.set("setup", Game_Map.prototype.setup);
Game_Map.prototype.setup = function(mapId) {
	J.CAMods.Aliased.Game_Map.get("setup").call(this, mapId);
	this.rollNamedSpawnChance();
};
/**
* Rolls this map's chance for the rare and named enemies to show up, and stores it where their events read it.<br/>
* Storing it is also what asks the map to refresh, so every named's event re-checks its pages against the new roll.
*/
Game_Map.prototype.rollNamedSpawnChance = function() {
	const roll = this.namedSpawnRoll();
	$gameVariables.setValue(Game_Map.NAMED_SPAWN_ROLL_VARIABLE_ID, roll);
};
/**
* This map's roll for the rare and named enemies, from 1 to 100.<br/>
* A party carrying a lure always rolls 100, which clears every threshold a named waits on, so every named that can
* show up does. Only the roll is a sure thing: a named still waits on anything else its event asks for, like a story
* switch or the time of day.
* @returns {number}
*/
Game_Map.prototype.namedSpawnRoll = function() {
	if ($gameParty.hasNamedLure() === true) return 100;
	return Math.randomInt(100) + 1;
};

//#endregion
//#region src/plugins/__ca-mods/core/objects/Game_Party.js
/**
* The actorIds that correlate with elemental actors in regards to Chef Adventure.
* @type {number[]}
*/
Game_Party.ELEMENTAL_ALLY_ACTOR_IDS = [
	3,
	4,
	5,
	6
];
/**
* Gets all current actors that are just the elemental variety.
* @returns {Game_Actor[]}
*/
Game_Party.prototype.elementalActors = function() {
	return $gameParty.battleMembers().filter((member) => Game_Party.ELEMENTAL_ALLY_ACTOR_IDS.contains(member.actorId()));
};
/**
* Gets all current JABS Battlers that are just the elemental variety.
* @returns {JABS_Battler[]}
*/
Game_Party.prototype.elementalJabsBattlers = function() {
	const filtering = (jabsBattler) => {
		const actorId = jabsBattler.getBattler().actorId();
		return Game_Party.ELEMENTAL_ALLY_ACTOR_IDS.includes(actorId);
	};
	return JABS_AiManager.getActorBattlers().filter(filtering, this);
};
/**
* Determine if the leader is the given actorId.
* @param {number} actorId The actor id to compare the leader's actor id with.
* @returns {boolean} True if the leader is the same actor as the designated id, false otherwise.
*/
Game_Party.prototype.isLeaderActor = function(actorId) {
	return this.leader().actorId() === actorId;
};
/**
* Whether or not anyone out on the field with the party carries a lure for the named.<br/>
* Only battle members count, the ones actually out there with the leader: a lure left on someone sitting in reserve
* draws nothing out. One member carrying it is enough for the whole party.
* @returns {boolean}
*/
Game_Party.prototype.hasNamedLure = function() {
	return this.battleMembers().some((member) => member.hasNamedLure());
};

//#endregion
//# sourceMappingURL=J-CA-Mods.js.map