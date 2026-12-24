//region annotations
/*:
 * @target MZ
 * @plugindesc
 * [v1.2.0 UTILS] Various system utilities.
 * @author JE
 * @url https://github.com/je-can-code/rmmz-plugins
 * @base J-Base
 * @help
 * ============================================================================
 * Please refer to J-SystemUtilities's book for more details:
 * https://github.com/je-can-code/rmmz-plugins/blob/main/docs/plugins/utils/core/index.md
 * ============================================================================
 *
 * @param autostart-newgame
 * @type boolean
 * @text Autostart Newgame
 * @desc Automatically start a new game when playtesting the game.
 * @default true
 *
 * @param autoload-devtools
 * @type boolean
 * @text Autoload Devtools
 * @desc Automatically load the devtools console when playtesting the game.
 * @default true
 */
//endregion annotations

//#region src/plugins/utils/core/_metadata/_pluginMetadata.js
var J_UtilsPluginMetadata = class extends PluginMetadata {
	/**
	* Constructor.
	*/
	constructor(name, version) {
		super(name, version);
	}
	/**
	*  Extends {@link #postInitialize}.<br>
	*  Includes translation of plugin parameters.
	*/
	postInitialize() {
		super.postInitialize();
		/**
		* Whether or not to use the "auto-newgame" feature.
		* @type {boolean}
		*/
		this.autostartNewgame = this.parsedPluginParameters["autostart-newgame"] === "true";
		/**
		* Whether or not to use the "auto-newgame" feature.
		* @type {boolean}
		*/
		this.autoloadDevtools = this.parsedPluginParameters["autoload-devtools"] === "true";
		/**
		* A toggle for circular save data check.
		* The console gets very noisy when this is true, but is helpful for identifying issues
		* with serialization that is blocking saving.
		* @type {boolean}
		*/
		this.useCircularSaveDataCheck = false;
	}
};

//#endregion
//#region src/plugins/utils/core/_metadata/initialization.js
/**
* The core where all of my extensions live: in the `J` object.
*/
globalThis.J ||= {};
(() => {
	const requiredBaseVersion = "3.2.0";
	const hasBaseRequirement = J.BASE.Helpers.satisfies(J.BASE.Metadata.Version, requiredBaseVersion);
	if (hasBaseRequirement === false) {
		throw new Error(`Either missing J-Base or has a lower version than the required: ${requiredBaseVersion}`);
	}
})();
/**
* The plugin umbrella that governs all things related to this plugin.
*/
J.UTILS = {};
/**
* The metadata associated with this plugin, such as name and version.
*/
J.UTILS.Metadata = new J_UtilsPluginMetadata("J-SystemUtilities", "1.2.0");
/**
* A collection of all aliased methods for this plugin.
*/
J.UTILS.Aliased = {
	DataManager: new Map(),
	Game_Actor: new Map(),
	Game_Player: new Map(),
	Game_Temp: new Map(),
	Input: new Map(),
	Scene_Base: new Map(),
	Scene_Boot: new Map(),
	Scene_Map: new Map()
};
/**
* A collection of all helper functions that don't need to live anywhere specific.
*/
J.UTILS.Helpers = {};
/**
* Checks recursively how deep an object goes.
*
* This was used once to help troubleshoot where I accidentally created an infinitely nested
* save object. I used this function to check each of the chunks of data in the save file to
* see which was the one that was infinitely deep.
* @param {any} o The object to check.
* @returns {number} Chances are if this returns a number you're fine, otherwise it'll hang.
*/
J.UTILS.Helpers.depth = (o) => Object(o) === o ? 1 + Math.max(-1, ...Object.values(o).map(J.UTILS.Helpers.depth)) : 0;
J.UTILS.GamepadLog ||= {};
J.UTILS.GamepadLog.enabled = J.UTILS.GamepadLog.enabled || false;
/**
* Enables console logging of fresh gamepad presses.
*/
J.UTILS.GamepadLog.enable = function() {
	this.enabled = true;
	console.log("[InputLog] Enabled.");
};
/**
* Disables console logging of fresh gamepad presses.
*/
J.UTILS.GamepadLog.disable = function() {
	this.enabled = false;
	console.log("[InputLog] Disabled.");
};
/**
* Logs only newly-pressed physical inputs resolved through Input.gamepadMapper.
* Uses centralized symbols from J.ABS.EXT.INPUT when available.
* @param {Gamepad} pad The active gamepad instance.
* @param {boolean[]} prev The previous button-state array (by index).
* @param {boolean[]} next The new button-state array (by index).
*/
J.UTILS.GamepadLog.logFreshPresses = function(pad, prev, next) {
	if (this.enabled === false) {
		return;
	}
	const symbols = [];
	for (let i = 0; i < next.length; i++) {
		const now = next[i] === true;
		const was = prev[i] === true;
		if (now && was === false) {
			const mapped = Input.gamepadMapper[i];
			if (mapped) {
				symbols.push(mapped);
			}
		}
	}
	if (symbols.length === 0) {
		return;
	}
	const label = pad.id ? `${pad.id} (Index ${pad.index})` : `Gamepad ${pad.index}`;
	console.log(`[InputLog] ${label} pressed:`, symbols.join(", "));
};

//#endregion
//#region src/plugins/utils/core/Bitmap.js
/**
* Overwrites {@link Bitmap#_createCanvas}.<br/>
* Adds an additional "willReadFrequently" attribute set to true on the canvas.
* This forces software-based rendering, which is supposedly optimal based
* on the way this code is written, according to Chromium's warning.
* @param {number} width The width in pixels of the canvas.
* @param {number} height The height in pixels of the canvas.
* @private
* @override
*/
Bitmap.prototype._createCanvas = function(width, height) {
	const canvas = document.createElement("canvas");
	this.setCanvas(canvas);
	this.setContext(canvas.getContext("2d", { willReadFrequently: true }));
	canvas.width = width;
	canvas.height = height;
	this._createBaseTexture(canvas);
};
/**
* Sets the canvas element this bitmap draws onto.
*
* Note that there is deliberately no matching getter here; the engine already exposes a `canvas`
* property, and that one lazily creates the element it returns.
* @param {HTMLCanvasElement} newCanvas The canvas element.
*/
Bitmap.prototype.setCanvas = function(newCanvas) {
	this._canvas = newCanvas;
};
/**
* Sets the 2d drawing context this bitmap renders through.
* @param {CanvasRenderingContext2D} newContext The drawing context.
*/
Bitmap.prototype.setContext = function(newContext) {
	this._context = newContext;
};

//#endregion
//#region src/plugins/utils/core/managers/DataManager.js
/**
* Extends {@link DataManager.makeSaveContents}.<br/>
* Reviews the save contents to ensure that there are no circular references.
*/
J.UTILS.Aliased.DataManager.set("makeSaveContents", DataManager.makeSaveContents);
DataManager.makeSaveContents = function() {
	const contents = J.UTILS.Aliased.DataManager.get("makeSaveContents").call(this);
	if (J.UTILS.Metadata.useCircularSaveDataCheck) {
		console.log(contents);
		console.log(contents.map);
		for (const event of contents.map._events) {
			console.log(event);
			console.log(J.UTILS.Helpers.depth(event));
		}
	}
	return contents;
};

//#endregion
//#region src/plugins/utils/core/managers/Input.js
/**
* Extends the existing mapper to track additional inputs.
*/
Input.keyMapper = {
	...Input.keyMapper,
	117: "volumeToggle"
};
/**
* Extends {@link #_updateGamepadState}.<br/>
* Also logs only freshly pressed gamepad buttons/directions.
*/
J.UTILS.Aliased.Input.set("_updateGamepadState", Input._updateGamepadState);
Input._updateGamepadState = function(gamepad) {
	const prev = this.gamepadStates()[gamepad.index] || [];
	J.UTILS.Aliased.Input.get("_updateGamepadState").call(this, gamepad);
	const next = this.gamepadStates()[gamepad.index];
	J.UTILS.GamepadLog.logFreshPresses(gamepad, prev, next);
};

//#endregion
//#region src/plugins/utils/core/objects/Game_Actor.js
/**
* Extends {@link Game_Actor.onLearnNewSkill}.<br/>
* Wraps the function so that if a new skill is learned, it'll echo to the console.
*/
J.UTILS.Aliased.Game_Actor.set("onLearnNewSkill", Game_Actor.prototype.onLearnNewSkill);
Game_Actor.prototype.onLearnNewSkill = function(skillId) {
	J.UTILS.Aliased.Game_Actor.get("onLearnNewSkill").call(this, skillId);
	return `[${skillId}] {${this.skill(skillId).name}} was learned.`;
};
/**
* Extends {@link Game_Actor.onForgetSkill}.<br/>
* Wraps the function so that if a skill is forgotten, it'll echo back to the console.
*/
J.UTILS.Aliased.Game_Actor.set("onForgetSkill", Game_Actor.prototype.onForgetSkill);
Game_Actor.prototype.onForgetSkill = function(skillId) {
	J.UTILS.Aliased.Game_Actor.get("onForgetSkill").call(this, skillId);
	return `[${skillId}] {${this.skill(skillId).name}} was not learned.`;
};

//#endregion
//#region src/plugins/utils/core/objects/Game_Party.js
/**
* Determines whether an item, weapon, or armor datum should be stripped from the party.
* Treats missing rows, blank names after trim, and names starting with "===" as invalid.
*
* @param {RPG.BaseItem|undefined|null} datum The `$dataItems` / `$dataWeapons` / `$dataArmors` row.
* @returns {boolean} True when the row should be removed from bags and equipment.
*/
Game_Party.isInvalidInventoryDatum = function(datum) {
	if (datum === undefined || datum === null) {
		return true;
	}
	const rawName = datum.name;
	if (rawName === undefined || rawName === null) {
		return true;
	}
	const name = String(rawName).trim();
	if (name === "") {
		return true;
	}
	if (name.indexOf("===") === 0) {
		return true;
	}
	return false;
};
/**
* Removes invalid items, weapons, and armors from party containers and from equipped slots.
* Invalid rows are null/undefined database entries, blank display names, or names starting with "===".
*
* Call after load or from a Common Event when migrating saves.
*/
Game_Party.prototype.removeInvalidItemsFromParty = function() {
	const purgeContainer = (container, dataTable) => {
		const keys = Object.keys(container);
		for (let i = 0; i < keys.length; i++) {
			const key = keys[i];
			const id = Number(key);
			const datum = dataTable[id];
			if (Game_Party.isInvalidInventoryDatum(datum)) {
				delete container[key];
			}
		}
	};
	purgeContainer(this.rawItems(), $dataItems);
	purgeContainer(this.rawWeapons(), $dataWeapons);
	purgeContainer(this.rawArmors(), $dataArmors);
	const members = this.members();
	for (let i = 0; i < members.length; i++) {
		const actor = members[i];
		const equips = actor.equips();
		for (let s = 0; s < equips.length; s++) {
			const datum = equips[s];
			if (datum && Game_Party.isInvalidInventoryDatum(datum)) {
				actor.discardEquip(datum);
			}
		}
		actor.refresh();
	}
	$gameMap.requestRefresh();
};

//#endregion
//#region src/plugins/utils/core/services/PlaytestStart.js
/**
* Reads the tile a playtest was launched from, which is how the editor's "Playtest from here" starts the
* party somewhere other than System.json's start.
*
* The editor launches the game with the very argument a plain playtest gets, and appends the tile to it as
* three more options, named after System.json's own fields:
*
* <pre>
*   test&startMapId=476&startX=17&startY=20
* </pre>
*
* RPG Maker reads its launch options out of one string split on `&`- the query string in a browser, or the
* first argument after the game folder under NW.js- and this reads them the same way, from the same places,
* in the same order. An option here means just what `test` means to the engine.
*
* Nothing here ever writes System.json. A requested tile stands in for System.json's start in memory alone,
* and only for the run it was launched with.
*/
var PlaytestStart = class PlaytestStart {
	/**
	* Gets whether this run is a playtest launched from a chosen tile.
	*
	* Only a playtest honors one, and only with all three options present and well-formed; anything less is a
	* normal start from System.json's own position. Whether this is a playtest is read from the launch options
	* themselves, the very signal {@link Game_Temp#isPlaytest} is built from, because two of the three places
	* that ask run at boot- before any {@link Game_Temp} exists to answer them.
	* @returns {boolean}
	*/
	static isRequested() {
		if (Utils.isOptionValid("test") === false) return false;
		const mapId = PlaytestStart.optionValue("startMapId");
		const x = PlaytestStart.optionValue("startX");
		const y = PlaytestStart.optionValue("startY");
		if (PlaytestStart.isWholeNumberAtLeast(mapId, 1) === false) return false;
		if (PlaytestStart.isWholeNumberAtLeast(x, 0) === false) return false;
		return PlaytestStart.isWholeNumberAtLeast(y, 0);
	}
	/**
	* Gets the map a playtest asked to start on.
	*
	* Only meaningful once {@link PlaytestStart.isRequested} has said there is one. Without that, an absent
	* option reads as zero, which is System.json's own way of saying no start map is set.
	* @returns {number}
	*/
	static startMapId() {
		return Number(PlaytestStart.optionValue("startMapId"));
	}
	/**
	* Gets the x tile a playtest asked to start on.
	*
	* Only meaningful once {@link PlaytestStart.isRequested} has said there is one.
	* @returns {number}
	*/
	static startX() {
		return Number(PlaytestStart.optionValue("startX"));
	}
	/**
	* Gets the y tile a playtest asked to start on.
	*
	* Only meaningful once {@link PlaytestStart.isRequested} has said there is one.
	* @returns {number}
	*/
	static startY() {
		return Number(PlaytestStart.optionValue("startY"));
	}
	/**
	* Gets the value of one `name=value` launch option, looked up the way RPG Maker looks up its own.
	*
	* The query string first and the first launch argument second, which is exactly the order
	* {@link Utils.isOptionValid} checks them in.
	* @param {string} name The option's name, without its equals sign.
	* @returns {string} The option's value, or an empty string when it was not given.
	*/
	static optionValue(name) {
		const query = location.search.slice(1);
		const fromQuery = PlaytestStart.valueIn(query, name);
		if (fromQuery !== String.empty) return fromQuery;
		if (Utils.isNwjs() === false) return String.empty;
		if (nw.App.argv.length === 0) return String.empty;
		return PlaytestStart.valueIn(nw.App.argv[0], name);
	}
	/**
	* Gets the value of one `name=value` option out of an RPG Maker option string.
	* @param {string} optionString Every option, joined by `&`, the way RPG Maker carries them.
	* @param {string} name The option's name, without its equals sign.
	* @returns {string} The option's value, or an empty string when the string does not carry it.
	*/
	static valueIn(optionString, name) {
		const prefix = `${name}=`;
		const option = optionString.split("&").find((piece) => piece.startsWith(prefix));
		if (option === undefined) return String.empty;
		return option.slice(prefix.length);
	}
	/**
	* Gets whether some text spells a whole number no smaller than a given minimum.
	*
	* Only the plain spelling of a number counts: no plus sign, no leading zero, no decimal point, no exponent
	* and no surrounding space. That is exactly the text that survives a trip to a number and back unchanged,
	* so the round trip is the test. A negative number spells itself plainly enough, and is turned away by the
	* minimum instead. Anything the launcher could have meant some other way is malformed, and a malformed
	* option means a normal start.
	* @param {string} text The text to judge.
	* @param {number} minimum The smallest number the text may spell.
	* @returns {boolean}
	*/
	static isWholeNumberAtLeast(text, minimum) {
		const value = Number(text);
		if (String(value) !== text) return false;
		if (Number.isInteger(value) === false) return false;
		return value >= minimum;
	}
};

//#endregion
//#region src/plugins/utils/core/objects/Game_Player.js
/**
* Extends {@link #setupForNewGame}.<br/>
* Also starts a playtest launched from a chosen tile on that tile instead.
*
* The engine reserves the transfer to System.json's start, and a requested tile replaces that reservation with
* one made exactly the same way- facing down, with no fade- so the party arrives just as though System.json had
* named the tile itself. Every new game passes through here, from the title or straight from boot alike, so
* every new game in that playtest starts on the tile.
*/
J.UTILS.Aliased.Game_Player.set("setupForNewGame", Game_Player.prototype.setupForNewGame);
Game_Player.prototype.setupForNewGame = function() {
	J.UTILS.Aliased.Game_Player.get("setupForNewGame").call(this);
	if (PlaytestStart.isRequested() === false) return;
	this.reserveTransfer(PlaytestStart.startMapId(), PlaytestStart.startX(), PlaytestStart.startY(), 2, 0);
};
/**
* Now you can retrieve the player's battler from the player.
* This is synonymous with {@link Game_Party.leader}.<br>
* @returns {Game_Actor|null}
*/
Game_Player.prototype.battler = function() {
	const battler = $gameParty.leader();
	if (!battler) {
		console.warn("There is currently no leader.");
		return null;
	}
	return battler;
};

//#endregion
//#region src/plugins/utils/core/objects/Game_Temp.js
/**
* Extends {@link Game_Temp.prototype.initMembers}.<br/>
* Intializes all additional members of this class.
*/
J.UTILS.Aliased.Game_Temp.set("initMembers", Game_Temp.prototype.initMembers);
Game_Temp.prototype.initMembers = function() {
	J.UTILS.Aliased.Game_Temp.get("initMembers").call(this);
	/**
	* The shared root namespace for all of J's plugin data.
	*/
	this._j ||= {};
	/**
	* A grouping of all properties associated with JABS.
	*/
	this._j._utils ||= {};
	/**
	* Whether or not to use the click-to-log-event functionality.
	* @type {boolean}
	*/
	this._j._utils._useClickToLogEvent = true;
};
/**
* Gets whether or not to use the click-to-log-event functionality.
* @returns {boolean}
*/
Game_Temp.prototype.canClickToLogEvent = function() {
	return this._j._utils._useClickToLogEvent;
};
/**
* Enables the click-to-log-event functionality.
*/
Game_Temp.prototype.enableClickToLogEvent = function() {
	this._j._utils._useClickToLogEvent = true;
};
/**
* Disables the click-to-log-event functionality.
*/
Game_Temp.prototype.disableClickToLogEvent = function() {
	this._j._utils._useClickToLogEvent = false;
};
Game_Temp.prototype.getAllArmorNames = function() {
	const mapping = (armor) => {
		if (!armor) return;
		if (armor.name.startsWith("===")) return;
		return {
			key: armor._key(),
			name: armor.name,
			description: armor.description
		};
	};
	return $dataArmors.map(mapping);
};

//#endregion
//#region src/plugins/utils/core/scenes/Scene_Base.js
/**
* Extends the `.update()` to include a watcher for whether or not
* the volume toggle button is pressed.
*/
J.UTILS.Aliased.Scene_Base.set("update", Scene_Base.prototype.update);
Scene_Base.prototype.update = function() {
	J.UTILS.Aliased.Scene_Base.get("update").call(this);
	if (this.isVolumeToggling()) {
		this.toggleVolume();
	}
};
/**
* Gets whether or not the player is pressing the "volume toggle" button.
*
* This button is F6 by default.
* @returns {boolean}
*/
Scene_Base.prototype.isVolumeToggling = function() {
	return Input.isTriggered("volumeToggle");
};
/**
* Flips the volume on or off.
*/
Scene_Base.prototype.toggleVolume = function() {
	const { bgmVolume, bgsVolume, meVolume, seVolume } = ConfigManager;
	const isMuted = !bgmVolume || !bgsVolume || !meVolume || !seVolume;
	if (isMuted) {
		ConfigManager.bgmVolume = 100;
		ConfigManager.bgsVolume = 100;
		ConfigManager.meVolume = 100;
		ConfigManager.seVolume = 100;
	} else {
		ConfigManager.bgmVolume = 0;
		ConfigManager.bgsVolume = 0;
		ConfigManager.meVolume = 0;
		ConfigManager.seVolume = 0;
	}
};

//#endregion
//#region src/plugins/utils/core/scenes/Scene_Boot.js
/**
* Extends `startNormalGame()` to accommodate plugin parameters.
* If the "auto-newgame" parameter is true, then we skip straight into a new game,
* bypassing the title screen altogether.
*
* A playtest launched from a chosen tile skips the title the same way, whatever the parameter says: starting
* "from here" means starting there, and a title screen in between would only stand in the way of it.
*/
J.UTILS.Aliased.Scene_Boot.set("startNormalGame", Scene_Boot.prototype.startNormalGame);
Scene_Boot.prototype.startNormalGame = function() {
	if (J.UTILS.Metadata.autostartNewgame || PlaytestStart.isRequested()) {
		this.checkPlayerLocation();
		DataManager.setupNewGame();
		SceneManager.goto(Scene_Map);
	} else {
		J.UTILS.Aliased.Scene_Boot.get("startNormalGame").call(this);
	}
};
/**
* Extends {@link #checkPlayerLocation}.<br/>
* Also lets a playtest launched from a chosen tile start without a start position in System.json.
*
* The engine refuses to start a new game while System.json names no start map. A requested tile is a start
* position in its own right, so with one in hand there is nothing to refuse.
*/
J.UTILS.Aliased.Scene_Boot.set("checkPlayerLocation", Scene_Boot.prototype.checkPlayerLocation);
Scene_Boot.prototype.checkPlayerLocation = function() {
	if (PlaytestStart.isRequested()) return;
	J.UTILS.Aliased.Scene_Boot.get("checkPlayerLocation").call(this);
};
/**
* Extends {@link #start}.<br/>
* Also shows the devtools window because I need that to do dev things.
*/
J.UTILS.Aliased.Scene_Boot.set("start", Scene_Boot.prototype.start);
Scene_Boot.prototype.start = function() {
	J.UTILS.Aliased.Scene_Boot.get("start").call(this);
	if (J.UTILS.Metadata.autoloadDevtools) {
		SceneManager.showDevTools();
		setTimeout(() => nw.Window.get().focus(), 1e3);
	}
};

//#endregion
//#region src/plugins/utils/core/scenes/Scene_Map.js
/**
* Overwrites {@link Scene_Map.onMapTouch}.<br/>
* Disables auto-movement when clicking a tile on the map.
* Logs event data of clicked events.
*/
Scene_Map.prototype.onMapTouch = function() {
	const x = $gameMap.canvasToMapX(TouchInput.x);
	const y = $gameMap.canvasToMapY(TouchInput.y);
	this.logClickedTarget(x, y);
};
Scene_Map.prototype.logClickedTarget = function(x, y) {
	if (!$gameTemp.canClickToLogEvent()) return;
	this.logClickedEvents(x, y);
	this.logClickedPlayer(x, y);
	this.logClickedAnyAllies(x, y);
};
Scene_Map.prototype.logClickedEvents = function(x, y) {
	const clickedEvents = $gameMap.eventsXy(x, y);
	clickedEvents.forEach((event) => {
		this.extractAndLogBattlerData(event, x, y);
	});
};
Scene_Map.prototype.logClickedPlayer = function(x, y) {
	if ($gamePlayer.pos(x, y)) {
		this.extractAndLogBattlerData($gamePlayer, x, y);
	}
};
Scene_Map.prototype.logClickedAnyAllies = function(x, y) {
	if (!$gamePlayer.followers().isVisible()) {
		return;
	}
	$gamePlayer.followers().data().forEach((follower) => {
		if (follower.pos(x, y)) {
			this.extractAndLogBattlerData(follower, x, y);
		}
	});
};
Scene_Map.prototype.extractAndLogBattlerData = function(target, x, y) {
	if (!target) return;
	const battler = target.getJabsBattler();
	if (!battler) {
		console.log(`[x:${x}, y:${y}]`, "NOT A JABS BATTLER", target);
		return;
	}
	console.log(`[x:${x}, y:${y}]\n[uuid:${battler.getUuid()}]\n[name:${battler.getBattler().name()}]\n`, battler);
};

//#endregion
//#region src/plugins/utils/core/windows/Tilemap.js
/**
* Overwrites {@link #_addShadow}.<br/>
* Fuck those autoshadows.
*/
Tilemap.prototype._addShadow = function(layer, shadowBits, dx, dy) {};

//#endregion
//# sourceMappingURL=J-SystemUtilities.js.map