//region annotations
/*:
 * @target MZ
 * @plugindesc
 * [v2.5.0 HUD] Provides core functionality for this HUD system.
 * @author JE
 * @url https://github.com/je-can-code/rmmz-plugins
 * @base J-Base
 * @base J-ABS
 * @orderAfter J-Base
 * @orderAfter J-ABS
 * @orderAfter J-Base-Save
 * @help
 * ============================================================================
 * Please refer to J-HUD's book for more details:
 * https://github.com/je-can-code/rmmz-plugins/blob/main/docs/plugins/hud/core/index.md
 * ============================================================================
 *
 * @command hideHud
 * @text Hide HUD
 * @desc Hides the HUD on the map. Run from an event, the HUD is that event's to show and hide until it ends.
 *
 * @command showHud
 * @text Show HUD
 * @desc Shows the HUD on the map. Run from an event, the whole HUD stays up through that event's messages until it ends.
 *
 * @command hideAllies
 * @text Hide Allies
 * @desc Hides the display of allies in the hud.
 *
 * @command showAllies
 * @text Show Allies
 * @desc Shows allies' data in the hud.
 *
 * @command refreshHud
 * @text Refresh HUD
 * @desc Forcefully refreshes the hud.
 *
 * @command refreshImageCache
 * @text Refresh HUD Image Cache
 * @desc Forcefully refreshes the image cache of the hud.
 */
//endregion annotations

//#region src/plugins/hud/core/_metadata/_pluginMetadata.js
var JHud_PluginMetadata = class extends PluginMetadata {
	/**
	
	* Constructor.
	
	* @param {string} name The plugin name.
	
	* @param {string} version The plugin version.
	
	*/
	constructor(name, version) {
		super(name, version);
	}
};

//#endregion
//#region src/plugins/hud/core/_metadata/initialization.js
/**
* The core where all of my extensions live: in the `J` object.
*/
globalThis.J ||= {};
(() => {
	const requiredBaseVersion = "4.6.0";
	const hasBaseRequirement = J.BASE.Helpers.satisfies(J.BASE.Metadata.Version, requiredBaseVersion);
	if (hasBaseRequirement === false) {
		throw new Error(`Either missing J-Base or has a lower version than the required: ${requiredBaseVersion}`);
	}
	const requiredAbsVersion = "4.25.0";
	const hasAbsRequirement = J.ABS && J.BASE.Helpers.satisfies(J.ABS.Metadata.version.version(), requiredAbsVersion);
	if (hasAbsRequirement === false) {
		throw new Error(`Either missing J-ABS or has a lower version than the required: ${requiredAbsVersion}`);
	}
})();
/**
* The plugin umbrella that governs all things related to this plugin.
*/
J.HUD = {};
/**
* A collection of all extensions for the HUD.
*/
J.HUD.EXT = {};
/**
* The `metadata` associated with this plugin, such as version.
* @type {JHud_PluginMetadata}
*/
J.HUD.Metadata = new JHud_PluginMetadata("J-HUD", "2.5.0");
/**
* A collection of all aliased methods for this plugin.
*/
J.HUD.Aliased = {
	Game_Map: new Map(),
	Game_System: new Map(),
	Scene_Map: new Map(),
	DataManager: new Map()
};
globalThis.$hudManager ??= null;
/**
* Plugin command for hiding the hud.<br/>
* Run by the map's own event, it also hands that event the hud until it finishes- see
* {@link HudManager#holdForMapEvent}. A plain function rather than an arrow, because the engine runs every plugin
* command with the interpreter that executed it bound as `this`, and that is how the hud learns who asked.
*/
PluginManager.registerCommand(J.HUD.Metadata.name, "hideHud", function() {
	$hudManager.requestHideHud();
	$hudManager.holdForMapEvent(this);
});
/**
* Plugin command for showing the hud.<br/>
* Run by the map's own event, it also hands that event the hud until it finishes- see
* {@link HudManager#holdForMapEvent}. A plain function rather than an arrow, because the engine runs every plugin
* command with the interpreter that executed it bound as `this`, and that is how the hud learns who asked.
*/
PluginManager.registerCommand(J.HUD.Metadata.name, "showHud", function() {
	$hudManager.requestShowHud();
	$hudManager.holdForMapEvent(this);
});
/**
* Plugin command for hiding allies in the hud.
*/
PluginManager.registerCommand(J.HUD.Metadata.name, "hideAllies", () => {
	$hudManager.requestHideAllies();
});
/**
* Plugin command for showing allies in the hud.
*/
PluginManager.registerCommand(J.HUD.Metadata.name, "showAllies", () => {
	$hudManager.requestShowAllies();
});
/**
* Plugin command for refreshing the hud.
*/
PluginManager.registerCommand(J.HUD.Metadata.name, "refreshHud", () => {
	$hudManager.requestRefreshHud();
});
/**
* Plugin command for refreshing the hud's image cache.
*/
PluginManager.registerCommand(J.HUD.Metadata.name, "refreshImageCache", () => {
	$hudManager.requestRefreshImageCache();
});

//#endregion
//#region src/plugins/hud/core/objects/Game_Map.js
/**
* Extends {@link #setupStartingEvent}.<br/>
* Also takes the hud back from whichever event was holding it.
*
* The map only ever goes looking for the next event while its own interpreter is idle- the engine's own interpreter
* update asks once a run has ended, and the player only sets events off while none is running. So a held event has
* always finished by the time this is called, and an event this sets up has not run a single command yet. Letting
* go here is what keeps a hold from carrying into the next event, even one the engine starts in the very same frame
* the held one ends.
* @returns {boolean} True if an event was set up to start running, false otherwise.
*/
J.HUD.Aliased.Game_Map.set("setupStartingEvent", Game_Map.prototype.setupStartingEvent);
Game_Map.prototype.setupStartingEvent = function() {
	const eventStarted = J.HUD.Aliased.Game_Map.get("setupStartingEvent").call(this);
	$hudManager.releaseEventHold();
	return eventStarted;
};

//#endregion
//#region src/plugins/hud/core/objects/Game_System.js
/**
* Extends the `initialize()` to include our hud data for remembering.
*/
J.HUD.Aliased.Game_System.set("initMembers", Game_System.prototype.initMembers);
Game_System.prototype.initMembers = function() {
	J.HUD.Aliased.Game_System.get("initMembers").call(this);
	this._j ||= {};
	this._j._hud ||= {
		_hudVisible: true,
		_alliesVisible: true
	};
};
/**
* Remembers the setting of hud visibility.
* @param {boolean} visible True if the hud is visible, false otherwise.
*/
Game_System.prototype.setHudVisible = function(visible) {
	this._j._hud._hudVisible = visible;
};
/**
* Gets whether or not the hud was last identified as visible.
* @returns {boolean} True if it was visible, false otherwise.
*/
Game_System.prototype.getHudVisible = function() {
	return this._j._hud._hudVisible;
};
/**
* Remembers the setting of the hud's allies' visibility.
* @param {boolean} visible True if the hud's allies' are visible, false otherwise.
*/
Game_System.prototype.setHudAlliesVisible = function(visible) {
	this._j._hud._alliesVisible = visible;
};
/**
* Gets whether or not the hud's allies were last identified as visible.
* @returns {boolean} True if they were visible, false otherwise.
*/
Game_System.prototype.getHudAlliesVisible = function() {
	return this._j._hud._alliesVisible;
};

//#endregion
//#region src/plugins/hud/core/managers/HudManager.js
/**
* A manager class for the hud.
* Use this class to issue requests to show/hide the hud.
*/
var HudManager = class {
	/**
	* Whether or not the allies are currently being displayed in the hud.
	* @type {boolean}
	* @private
	*/
	#alliesVisible = true;
	/**
	* Whether or not we have a request to show allies in the hud.
	* @type {boolean}
	* @private
	*/
	#requestShowAllies = false;
	/**
	* Whether or not we have a request to hide allies in the hud.
	* @type {boolean}
	* @private
	*/
	#requestHideAllies = false;
	/**
	* Whether or not the hud is visible.
	* @type {boolean}
	* @private
	*/
	#hudVisible = true;
	/**
	* Whether or not we have a request to show the hud.
	* @type {boolean}
	* @private
	*/
	#requestShowHud = false;
	/**
	* Whether or not we have a request to hide the hud.
	* @type {boolean}
	* @private
	*/
	#requestHideHud = false;
	/**
	* Whether the event the map is running took the hud over by showing or hiding it itself.<br/>
	* While it holds the hud, the frames that otherwise step aside for any running event leave what shows entirely to
	* that event's own Show HUD and Hide HUD. The hold is let go whenever the map's own interpreter goes idle.
	* @type {boolean}
	* @private
	*/
	#heldByEvent = false;
	/**
	* Whether or not we have a request to refresh the hud.
	* @type {boolean}
	* @private
	*/
	#requestRefresh = false;
	/**
	* Whether or not we have a request to refresh the image cache of the hud.
	* @type {boolean}
	* @private
	*/
	#requestRefreshImageCache = false;
	/**
	* The current target being tracked.
	* @type {FramedTarget|null}
	*/
	#newTarget = null;
	/**
	* Whether or not we have a request to refresh the inactivity timer of the target frame.
	* @type {boolean}
	*/
	#requestTargetFrameRefreshInactivity = false;
	/**
	* Whether or not we have a request to refresh the input frame.
	* @type {boolean}
	*/
	#requestRefreshInputFrame = false;
	/**
	* Whether or not the hud manager is ready to do things.
	* @type {boolean}
	* @private
	*/
	#ready = false;
	/**
	* Sets up this hud based on info from the saved data if available.
	*/
	setup() {
		if (this.#isReady()) return;
		this.initMembers();
		this.#setHudVisible($gameSystem.getHudVisible() ?? true);
		this.#setShowAllies($gameSystem.getHudAlliesVisible() ?? true);
		this.#setReady(true);
	}
	initMembers() {}
	/**
	* The update loop for the manager.
	* Handles incoming requests to manage visibility for the hud.
	*/
	update() {
		if (!this.#canUpdate()) return;
		if (this.#hasRequestShowHud()) {
			this.#showHud();
			this.requestRefreshHud();
		}
		if (this.#hasRequestHideHud()) {
			this.#hideHud();
			this.requestRefreshHud();
		}
		if (this.#hasRequestShowAllies()) {
			this.#showAllies();
			this.requestRefreshHud();
		}
		if (this.#hasRequestHideAllies()) {
			this.#hideAllies();
			this.requestRefreshHud();
		}
	}
	/**
	* Whether or not this hud can update its incoming request processing.
	* @returns {boolean} True if the manager is ready, false otherwise.
	*/
	#canUpdate() {
		if (!this.#isReady()) return false;
		return true;
	}
	/**
	* Whether or not we can show the hud.
	* @returns {boolean} True if we can show the hud, false otherwise.
	*/
	canShowHud() {
		return this.#hudVisible;
	}
	/**
	* Whether or not we can show allies.
	* @returns {boolean} True if we can show allies, false otherwise.
	*/
	canShowAllies() {
		return this.#alliesVisible;
	}
	/**
	* Issue a request to the hud to show allies in the hud.
	*/
	requestShowAllies() {
		this.#setRequestShowAllies(true);
	}
	/**
	* Issue a request to the hud to hide the allies from view.
	*/
	requestHideAllies() {
		this.#setRequestHideAllies(true);
	}
	/**
	* Issue a request to show the hud.
	*/
	requestShowHud() {
		this.#setRequestShowHud(true);
	}
	/**
	* Issue a request to hide the hud.
	*/
	requestHideHud() {
		this.#setRequestHideHud(true);
	}
	/**
	* Hands the hud to the event the map is running, if that is who asked.<br/>
	* Show HUD and Hide HUD call this with the interpreter that ran them. Only the map's own event can hold the hud,
	* whether it ran the command on its own page or inside a common event it called. A command run by a parallel event
	* or a parallel common event takes no hold, because nothing ever steps aside for those in the first place.
	*
	* The hold is taken right here rather than on the next update. A scene whose very last command is Show HUD can
	* finish before the next update arrives, and a hold taken after its run has ended would belong to whatever ran
	* next instead.
	* @param {Game_Interpreter} interpreter The interpreter that ran the command.
	*/
	holdForMapEvent(interpreter) {
		const mapInterpreter = $gameMap.interpreter();
		if (!mapInterpreter.ownsInterpreter(interpreter)) return;
		this.#setHeldByEvent(true);
	}
	/**
	* Lets go of any hold an event had on the hud.<br/>
	* The map calls this every time it goes looking for the next event to run, which it only ever does while its own
	* interpreter is idle. A held event has always finished by then, so whatever starts next has to take the hud for
	* itself- the hold can never carry from one event into another, even one starting in the same frame.
	*/
	releaseEventHold() {
		this.#setHeldByEvent(false);
	}
	/**
	* Whether the event the map is running holds the hud.
	* @returns {boolean} True while the running event has shown or hidden the hud itself, false otherwise.
	*/
	isHeldByEvent() {
		return this.#heldByEvent;
	}
	/**
	* Issue a request to refresh the hud.
	*/
	requestRefreshHud() {
		this.#setRequestRefreshHud(true);
	}
	/**
	* Checks whether or not we have a request to refresh the hud.
	* @returns {boolean} True if we have a request, false otherwise.
	*/
	hasRequestRefreshHud() {
		return this.#requestRefresh;
	}
	/**
	* Acknowledge the request to refresh the hud.
	*/
	acknowledgeRefreshHud() {
		this.#setRequestRefreshHud(false);
	}
	/**
	* Issue a request to refresh the image cache of the hud.
	*/
	requestRefreshImageCache() {
		this.#setRequestRefreshImageCache(true);
	}
	/**
	* Whether or not we have a request to refresh the hud's image cache.
	* @returns {boolean} True if we have a request, false otherwise.
	*/
	hasRequestRefreshImageCache() {
		return this.#requestRefreshImageCache;
	}
	/**
	* Acknowledge the request to refresh the hud's image cache.
	*/
	acknowledgeRefreshImageCache() {
		this.#setRequestRefreshImageCache(false);
	}
	/**
	* Whether or not we have a request to assign a new target to the target frame.
	* @returns {boolean} True if we have a request, false otherwise.
	*/
	hasRequestAssignTarget() {
		return this.#newTarget !== null;
	}
	/**
	* Gets the currently tracked target.
	* @returns {FramedTarget|null}
	*/
	getNewTarget() {
		return this.#newTarget;
	}
	/**
	* Sets the provided target to the tracker.
	* @param {FramedTarget|null} newTarget The target to track.
	*/
	setNewTarget(newTarget) {
		this.#newTarget = newTarget;
	}
	/**
	* Requests the target frame to refresh its inactivity timer.
	*/
	requestTargetFrameRefresh() {
		this.#setRequestTargetFrameRefreshInactivity(true);
	}
	/**
	* Gets whether or not we have a request to refresh the target frame's
	* inactivity timer.
	* @returns {boolean}
	*/
	hasRequestTargetFrameRefreshInactivityTimer() {
		return this.#requestTargetFrameRefreshInactivity;
	}
	/**
	* Acknowledges the request to refresh the target frame's inactivity timer.
	*/
	acknowledgeTargetFrameInactivityTimerRefresh() {
		this.#setRequestTargetFrameRefreshInactivity(false);
	}
	/**
	* Acknowledges the request to assign a new target to the target frame.
	*/
	acknowledgeAssignedTarget() {
		this.setNewTarget(null);
	}
	/**
	* Issue a request to refresh the input frame.
	*/
	requestRefreshInputFrame() {
		this.#setRequestRefreshInputFrame(true);
	}
	/**
	* Checks whether or not we have a request to refresh the input frame.
	* @returns {boolean} True if we have a request, false otherwise.
	*/
	hasRequestRefreshInputFrame() {
		return this.#requestRefreshInputFrame;
	}
	/**
	* Acknowledge the request to refresh the input frame.
	*/
	acknowledgeRefreshInputFrame() {
		this.#setRequestRefreshInputFrame(false);
	}
	/**
	* Whether or not the hud manager is ready to get started.
	* @returns {boolean} True if it is ready, false otherwise.
	* @private
	*/
	#isReady() {
		return this.#ready;
	}
	/**
	* Sets whether or not the target frame window to refresh the timer.
	* @param request
	*/
	#setRequestTargetFrameRefreshInactivity(request) {
		this.#requestTargetFrameRefreshInactivity = request;
	}
	/**
	* Sets whether or not the hud's image cache needs refreshing.
	* @param {boolean} request True if refresh is required, false otherwise.
	* @private
	*/
	#setRequestRefreshImageCache(request) {
		this.#requestRefreshImageCache = request;
	}
	/**
	* Sets whether or not the hud requires a refresh.
	* @param {boolean} request True if refresh is required, false otherwise.
	* @private
	*/
	#setRequestRefreshHud(request) {
		this.#requestRefresh = request;
	}
	/**
	* Sets whether or not the input frame requires a refresh.
	* @param {boolean} request True if refresh is required, false otherwise.
	* @private
	*/
	#setRequestRefreshInputFrame(request) {
		this.#requestRefreshInputFrame = request;
	}
	/**
	* Sets whether or not this hud manager is ready to go.
	* @param {boolean} ready True if ready, false otherwise.
	* @private
	*/
	#setReady(ready) {
		this.#ready = ready;
	}
	/**
	* Sets the request to show allies to the given value.
	* @param {boolean} request True to issue the request to show allies, false otherwise.
	* @private
	*/
	#setRequestShowAllies(request) {
		this.#requestShowAllies = request;
	}
	/**
	* Sets the showing of allies.
	* @param {boolean} showAllies True to show allies, false otherwise.
	* @private
	*/
	#setShowAllies(showAllies) {
		this.#alliesVisible = showAllies;
	}
	/**
	* Whether or not we have a request to show allies in the hud.
	* @returns {boolean} True if we need to show allies, false otherwise.
	*/
	#hasRequestShowAllies() {
		return this.#requestShowAllies;
	}
	/**
	* Shows all allies.
	* This is not designed to be used directly.
	* Please use the `requestShowAllies(true)` for that.
	*/
	#showAllies() {
		this.#setShowAllies(true);
		this.#setRequestShowAllies(false);
		$gameSystem.setHudAlliesVisible(true);
	}
	/**
	* Sets the request to hide allies to the given value.
	* @param {boolean} request True to issue the request to hide allies, false otherwise.
	* @private
	*/
	#setRequestHideAllies(request) {
		this.#requestHideAllies = request;
	}
	/**
	* Whether or not we have a request to hide allies in the hud.
	* @returns {boolean} True if we need to hide allies, false otherwise.
	*/
	#hasRequestHideAllies() {
		return this.#requestHideAllies;
	}
	/**
	* Disables the showing of your allies in the hud.
	*/
	#hideAllies() {
		this.#setShowAllies(false);
		this.#setRequestHideAllies(false);
		$gameSystem.setHudAlliesVisible(false);
	}
	/**
	* Sets whether or not the hud is visible.
	* @param {boolean} hudVisible True if the hud is visible, false otherwise.
	* @private
	*/
	#setHudVisible(hudVisible) {
		this.#hudVisible = hudVisible;
	}
	/**
	* Shows the hud.
	* This is not designed to be used directly.
	* Please use the `setRequestShowHud(true)` for that.
	*/
	#showHud() {
		this.#setHudVisible(true);
		this.#setRequestShowHud(false);
		$gameSystem.setHudVisible(true);
	}
	/**
	* Hides the hud.
	* This is not designed to be used directly.
	* Please use the `setRequestHideHud(true)` for that.
	*/
	#hideHud() {
		this.#setHudVisible(false);
		this.#setRequestHideHud(false);
		$gameSystem.setHudVisible(false);
	}
	/**
	* Whether or not we have a request to show the hud.
	* @returns {boolean} True if we need to show the hud, false otherwise.
	*/
	#hasRequestShowHud() {
		return this.#requestShowHud;
	}
	/**
	* Whether or not we have a request to hide the hud.
	* @returns {boolean} True if we need to hide the hud, false otherwise.
	*/
	#hasRequestHideHud() {
		return this.#requestHideHud;
	}
	/**
	* Sets the request to show the hud to the given value.
	* @param {boolean} request True to issue the request to show the hud, false otherwise.
	* @private
	*/
	#setRequestShowHud(request) {
		this.#requestShowHud = request;
	}
	/**
	* Sets the request to hide the hud to the given value.
	* @param {boolean} request True to issue the request to hide the hud, false otherwise.
	* @private
	*/
	#setRequestHideHud(request) {
		this.#requestHideHud = request;
	}
	/**
	* Sets whether the event the map is running holds the hud.
	* @param {boolean} heldByEvent True to hand the hud to the running event, false to take it back.
	* @private
	*/
	#setHeldByEvent(heldByEvent) {
		this.#heldByEvent = heldByEvent;
	}
};

//#endregion
//#region src/plugins/hud/core/managers/DataManager.js
/**
* Instantiates the hud manager after the rest of the objects are created.
*/
J.HUD.Aliased.DataManager.set("createGameObjects", DataManager.createGameObjects);
DataManager.createGameObjects = function() {
	J.HUD.Aliased.DataManager.get("createGameObjects").call(this);
	if (!$hudManager) {
		$hudManager = new HudManager();
	}
};
J.HUD.Aliased.DataManager.set("extractSaveContents", DataManager.extractSaveContents);
DataManager.extractSaveContents = function(contents) {
	J.HUD.Aliased.DataManager.get("extractSaveContents").call(this, contents);
	$hudManager.setup();
};
J.HUD.Aliased.DataManager.set("setupNewGame", DataManager.setupNewGame);
DataManager.setupNewGame = function() {
	J.HUD.Aliased.DataManager.get("setupNewGame").call(this);
	$hudManager.setup();
};

//#endregion
//#region src/plugins/hud/core/services/HudInterferenceResolver.js
/**
* Resolves how much a HUD frame should dim while the player is standing on top of it.
*
* The geometry belongs to the family rather than to any one frame: a single axis-aligned overlap
* between a frame's box and the player's, shared by every frame and correct wherever a frame sits.
* A frame that measures interference with its own inequality against {@link Game_Player#screenX}
* and {@link Game_Player#screenY} encodes its current corner into that test, and is silently wrong
* from the moment somebody moves it- which is exactly the sort of change a layout invites.
*/
var HudInterferenceResolver = class HudInterferenceResolver {
	/**
	* Pixels of slack added around a frame before the player counts as interfering.
	*
	* The player's box is approximated from tile size, but character sprites are routinely taller
	* and wider than one tile, so an exact overlap would begin dimming only once the sprite was
	* already well into the frame. The margin buys back that difference and starts the fade a beat
	* before the collision reads as one.
	* @type {number}
	*/
	static Margin = 24;
	/**
	* The alpha a frame settles at while the player is interfering with it.
	*
	* Low enough to read the map through, high enough that the frame is still legible- the player
	* is not being asked to give up the information, only to stop having it painted over them.
	* @type {number}
	*/
	static DimmedAlpha = .25;
	/**
	* The alpha a frame settles at when nothing is in the way of it.
	* @type {number}
	*/
	static FullAlpha = 1;
	/**
	* How much alpha a frame travels per update toward whichever of the two settled values applies.
	*
	* Roughly a quarter-second from clear to dimmed at 60fps, which is slow enough to read as a
	* deliberate fade rather than a flicker when the player skirts the edge of a frame.
	* @type {number}
	*/
	static AlphaStep = .06;
	/**
	* The player's approximate screen-space box.
	*
	* {@link Game_CharacterBase#screenX} reports the horizontal center of the character and
	* {@link Game_CharacterBase#screenY} reports its feet, so the box is built outward from the
	* center and upward from the bottom rather than down-right from an origin.
	* @returns {{left: number, top: number, right: number, bottom: number}}
	*/
	static playerBounds() {
		const tileWidth = $gameMap.tileWidth();
		const tileHeight = $gameMap.tileHeight();
		const centerX = $gamePlayer.screenX();
		const feetY = $gamePlayer.screenY();
		const halfWidth = tileWidth / 2;
		return {
			left: centerX - halfWidth,
			top: feetY - tileHeight,
			right: centerX + halfWidth,
			bottom: feetY
		};
	}
	/**
	* A frame's screen-space box, inflated by {@link HudInterferenceResolver.Margin}.
	* @param {Window_Base} frame The HUD frame being measured.
	* @returns {{left: number, top: number, right: number, bottom: number}}
	*/
	static frameBounds(frame) {
		const margin = HudInterferenceResolver.Margin;
		return {
			left: frame.x - margin,
			top: frame.y - margin,
			right: frame.x + frame.width + margin,
			bottom: frame.y + frame.height + margin
		};
	}
	/**
	* Whether two axis-aligned boxes share any area.
	*
	* Edges that merely touch do not count as overlapping- a frame whose border grazes the player's
	* bounding box is not actually obscuring anything, and treating that as interference makes a
	* frame flicker as the player walks alongside it.
	* @param {{left: number, top: number, right: number, bottom: number}} first The first box.
	* @param {{left: number, top: number, right: number, bottom: number}} second The second box.
	* @returns {boolean}
	*/
	static overlaps(first, second) {
		if (first.right <= second.left) return false;
		if (first.left >= second.right) return false;
		if (first.bottom <= second.top) return false;
		if (first.top >= second.bottom) return false;
		return true;
	}
	/**
	* Whether the player is currently standing within the given frame bounds.
	* @param {{left: number, top: number, right: number, bottom: number}} bounds The inflated frame box.
	* @returns {boolean}
	*/
	static isPlayerInterfering(bounds) {
		const player = HudInterferenceResolver.playerBounds();
		return HudInterferenceResolver.overlaps(bounds, player);
	}
	/**
	* The next alpha along the path from where a frame is to where it should settle.
	*
	* Snapping once the remaining distance is within a single step is what keeps a frame from
	* oscillating around its destination forever.
	* @param {number} currentAlpha The frame's alpha as of this update.
	* @param {number} targetAlpha The alpha the frame is traveling toward.
	* @returns {number}
	*/
	static steppedAlpha(currentAlpha, targetAlpha) {
		const distance = targetAlpha - currentAlpha;
		if (Math.abs(distance) <= HudInterferenceResolver.AlphaStep) return targetAlpha;
		const direction = distance > 0 ? 1 : -1;
		return currentAlpha + HudInterferenceResolver.AlphaStep * direction;
	}
	/**
	* The alpha a HUD frame should be rendered at on this update.
	*
	* This is deliberately a multiplier applied to the whole window rather than a write to the
	* opacity of its contents or sprites. Several frames animate their own opacity already- the
	* target frame fades on an inactivity timer, the boss frame on a reveal- and an absolute write
	* would spend every update fighting them. A multiplier layers cleanly on top of whatever a
	* frame is already doing to itself, and it leaves a deliberately hidden sprite hidden.
	* @param {Window_Base} frame The HUD frame being resolved.
	* @returns {number}
	*/
	static nextFrameAlpha(frame) {
		const bounds = HudInterferenceResolver.frameBounds(frame);
		const interfering = HudInterferenceResolver.isPlayerInterfering(bounds);
		const targetAlpha = interfering ? HudInterferenceResolver.DimmedAlpha : HudInterferenceResolver.FullAlpha;
		return HudInterferenceResolver.steppedAlpha(frame.alpha, targetAlpha);
	}
	/**
	* Whether an event or a message is in the way of the frames that sit where messages open.
	*
	* The input frame and the party frame both live along the bottom edge, exactly where a plain message box opens, and
	* the food frame stands along the right edge, where a long bubble or a middle box reaches. Every one of them draws
	* over whatever is beneath it. So they step aside whenever a message is up or the map is running any event at all.
	* The one exception is an event holding the hud, having shown or hidden it itself- what shows during that event is
	* entirely its own call.
	* @returns {boolean}
	*/
	static isEventInterfering() {
		if ($hudManager.isHeldByEvent()) return false;
		return $gameMessage.isBusy() || $gameMap.isEventRunning();
	}
};

//#endregion
//#region src/plugins/hud/core/windows/Window_Frame.js
/**
* A base class with some common sprite-cache-management features.
*/
var Window_Frame = class extends Window_Base {
	/**
	* Constructor.
	* @param {Rectangle} rect The shape of this window.
	*/
	constructor(rect) {
		super(rect);
	}
	/**
	* Initializes the properties of this class.
	* @param {Rectangle} rect The rectangle representing this window.
	*/
	initialize(rect) {
		super.initialize(rect);
		this.initMembers();
		this.configure();
	}
	/**
	* Initializes all members of this class.
	*/
	initMembers() {
		/**
		* The over-arching object that contains all properties for this plugin.
		*/
		this._j ||= {};
		/**
		* The cached collection of sprites.
		* @type {Map<string,
		*   Sprite_Icon|Sprite_BaseText|Sprite_SkillCost|Sprite_CooldownGauge|Sprite_ActorValue|Sprite_MapGauge|Sprite_Gauge|Sprite_Face|Sprite>}
		*/
		this._j._spriteCache = new Map();
	}
	/**
	* Gets the j.
	* @returns {{_spriteCache: Map<string, Sprite>}} The j.
	*/
	j() {
		return this._j;
	}
	/**
	* Executes any one-time configuration required for this window.
	*/
	configure() {
		this.refreshCache();
	}
	/**
	* Empties and recreates the entire cache of sprites.
	*/
	refreshCache() {
		this.emptyCache();
		this.createCache();
	}
	/**
	* Empties the cache of all sprites.
	*/
	emptyCache() {
		this.j()._spriteCache.forEach((value, _) => value.destroy());
		this.j()._spriteCache.clear();
	}
	/**
	* Empties and recreates the entire cache of sprites.
	*/
	createCache() {}
	/**
	* Hooks into the update loop to include updating for this frame.
	*/
	update() {
		super.update();
		this.updateFrame();
	}
	/**
	* Updates the logic for this window frame.
	*/
	updateFrame() {}
};

//#endregion
//#region src/plugins/hud/core/scenes/Scene_Map.js
/**
* Extends {@link #initMembers}.<br/>
* Also initializes the HUD members.
*/
J.HUD.Aliased.Scene_Map.set("initMembers", Scene_Map.prototype.initMembers);
Scene_Map.prototype.initMembers = function() {
	J.HUD.Aliased.Scene_Map.get("initMembers").call(this);
	this.initHudMembers();
};
/**
* A hook for initializing HUD members.
*/
Scene_Map.prototype.initHudMembers = function() {
	/**
	* A grouping of all properties that are associated with J's plugins.
	*/
	this._j ||= {};
	/**
	* A grouping of all properties that belong to the HUD.
	*/
	this._j._hud ||= {};
};
/**
* Extends the `update()` function to also monitor updates for the hud.
*/
J.HUD.Aliased.Scene_Map.set("update", Scene_Map.prototype.update);
Scene_Map.prototype.update = function() {
	J.HUD.Aliased.Scene_Map.get("update").call(this);
	this.updateHudFrames();
};
/**
* The update loop for the hud manager.
*/
Scene_Map.prototype.updateHudFrames = function() {
	$hudManager.update();
};
/**
* Extends {@link #onPartyRotate}.<br/>
* Refreshes the HUD on party rotation.
*/
J.HUD.Aliased.Scene_Map.set("onPartyRotate", Scene_Map.prototype.onPartyRotate);
Scene_Map.prototype.onPartyRotate = function() {
	J.HUD.Aliased.Scene_Map.get("onPartyRotate").call(this);
	this.refreshHud();
};
/**
* A hook for refreshing all frames of the HUD.
*/
Scene_Map.prototype.refreshHud = function() {};

//#endregion
//#region src/plugins/hud/core/models/StateAfflictionHudLayoutSpec.js
/**
* Layout coordinates for the HUD affliction presenter.<br/>
* The defaults describe two rows of full-size icons- debuffs over buffs. A host that is short on room turns
* on the compact settings instead: one shared row, smaller icons, and a colored square behind each icon to
* say which side of the ledger it is on.
*/
var StateAfflictionHudLayoutSpec = class {
	/**
	* The origin x coordinate for the first slot in each row.
	* @type {number}
	*/
	originX = 0;
	/**
	* The origin y coordinate for the negative row.
	* @type {number}
	*/
	originY = 0;
	/**
	* Horizontal distance between icon slots.
	* @type {number}
	*/
	iconPitch = ImageManager.iconWidth + 2;
	/**
	* Vertical gap between the negative and positive rows.
	* @type {number}
	*/
	rowGap = 8;
	/**
	* Whether buffs continue along the debuff row rather than starting a second row beneath it.<br/>
	* One row keeps a frame short; two rows keep debuffs and buffs apart without needing a color to do it.
	* @type {boolean}
	*/
	singleRow = false;
	/**
	* The scale each state icon is drawn at, where 1 is the iconset's own size.
	* @type {number}
	*/
	iconScale = 1;
	/**
	* Whether each icon sits on a square colored by which side it is on- red for a debuff, green for a
	* buff. Once debuffs and buffs share a row, this is what tells them apart.
	* @type {boolean}
	*/
	polarityBacking = false;
	/**
	* How far the colored square reaches past its icon on every side.
	* @type {number}
	*/
	backingPadding = 2;
	/**
	* How opaque the colored square is, from 0 to 255.<br/>
	* Short of solid, so the square reads as a tint behind the icon rather than a tile the icon sits on.
	* @type {number}
	*/
	backingOpacity = 192;
	/**
	* How far below the top of its icon a timer is placed.
	* @type {number}
	*/
	timerOffsetY = 20;
	/**
	* How much smaller than the main font the timers are drawn.
	* @type {number}
	*/
	timerFontSizeReduction = 6;
	/**
	* How much smaller than the main font the stack counts are drawn.
	* @type {number}
	*/
	stackFontSizeReduction = 4;
	/**
	* The y coordinate for the negative row.
	* @returns {number}
	*/
	negativeRowY() {
		return this.originY;
	}
	/**
	* The y coordinate for the positive row.
	* @returns {number}
	*/
	positiveRowY() {
		if (this.singleRow === true) return this.negativeRowY();
		return this.originY + this.scaledIconHeight() + this.rowGap;
	}
	/**
	* The x coordinate for a slot at the given index.
	* @param {number} index The slot index within a row.
	* @returns {number}
	*/
	slotX(index) {
		return this.originX + index * this.iconPitch;
	}
	/**
	* The x coordinate for the buff at the given index.<br/>
	* On a shared row the buffs pick up where the debuffs leave off, so their position depends on how many
	* debuffs came before them.
	* @param {number} index The buff's index among the buffs.
	* @param {number} negativeCount How many debuffs lead the row.
	* @returns {number}
	*/
	positiveSlotX(index, negativeCount) {
		if (this.singleRow === true) return this.slotX(negativeCount + index);
		return this.slotX(index);
	}
	/**
	* The width a state icon is drawn at.
	* @returns {number}
	*/
	scaledIconWidth() {
		return ImageManager.iconWidth * this.iconScale;
	}
	/**
	* The height a state icon is drawn at.
	* @returns {number}
	*/
	scaledIconHeight() {
		return ImageManager.iconHeight * this.iconScale;
	}
	/**
	* The x coordinate of the center of the icon in a slot.<br/>
	* The timer and stack count are centered on this, so they stay under their icon however large it is drawn.
	* @param {number} slotX The x coordinate of the slot.
	* @returns {number}
	*/
	slotCenterX(slotX) {
		return slotX + this.scaledIconWidth() / 2;
	}
	/**
	* The width and height of the colored square behind an icon.
	* @returns {number}
	*/
	backingSize() {
		return this.scaledIconWidth() + this.backingPadding * 2;
	}
};

//#endregion
//#region src/plugins/hud/core/presenters/StateAfflictionHudPresenter.js
/**
* Renders HUD afflictions with icons, timers, and stack counts.<br/>
* Where each piece lands- two rows or one, full-size icons or smaller ones on colored squares- is decided
* by the {@link StateAfflictionHudLayoutSpec} the host window hands over each frame.
*/
var StateAfflictionHudPresenter = class StateAfflictionHudPresenter {
	/**
	* The host window that owns child sprites.
	* @type {Window_Base}
	*/
	#hostWindow = null;
	/**
	* The sprite cache map shared with the host window.
	* @type {Map<string, Sprite_Icon|Sprite_BaseText|Sprite>}
	*/
	#spriteCache = null;
	/**
	* The battler rendered in the previous frame, used to detect target switches.
	* @type {Game_Battler|null}
	*/
	#lastBattler = null;
	/**
	* Constructor.
	* @param {Window_Base} hostWindow The window that parents affliction sprites.
	* @param {Map<string, Sprite_Icon|Sprite_BaseText|Sprite>} spriteCache The host sprite cache.
	*/
	constructor(hostWindow, spriteCache) {
		this.#hostWindow = hostWindow;
		this.#spriteCache = spriteCache;
	}
	/**
	* Renders negative and positive affliction rows for a battler.
	* @param {Game_Battler} battler The afflicted battler.
	* @param {StateAfflictionHudLayoutSpec} layoutSpec The layout coordinates.
	*/
	render(battler, layoutSpec) {
		if (this.#lastBattler !== battler) {
			this.#hideAllSpritesForBattler(this.#lastBattler);
			this.#lastBattler = battler;
		}
		const collection = StateAfflictionProvider.collectForBattler(battler);
		this.hideStaleSlots(battler, collection);
		if (collection.isEmpty() === true) {
			return;
		}
		for (let index = 0; index < collection.negative.length; index++) {
			const viewModel = collection.negative[index];
			const x = layoutSpec.slotX(index);
			const y = layoutSpec.negativeRowY();
			this.renderSlot(battler, viewModel, x, y, layoutSpec);
		}
		for (let index = 0; index < collection.positive.length; index++) {
			const viewModel = collection.positive[index];
			const x = layoutSpec.positiveSlotX(index, collection.negative.length);
			const y = layoutSpec.positiveRowY();
			this.renderSlot(battler, viewModel, x, y, layoutSpec);
		}
	}
	/**
	* Hides all affliction sprites belonging to the given battler.
	* Called when the presenter switches to a different battler so ghost sprites
	* from the previous target do not persist in the shared sprite cache.
	* @param {Game_Battler|null} battler The battler whose sprites should be hidden.
	*/
	#hideAllSpritesForBattler(battler) {
		if (!battler) return;
		const uuid = battler.getUuid();
		for (const [key, sprite] of this.#spriteCache) {
			if (key.endsWith(`-${uuid}`)) {
				sprite.hide();
			}
		}
	}
	/**
	* Hides sprites for expired or removed afflictions.
	* @param {Game_Battler} battler The afflicted battler.
	* @param {StateAfflictionCollection} collection The active affliction collection.
	*/
	hideStaleSlots(battler, collection) {
		const identity = StateAfflictionBattlerIdentity.fromBattler(battler);
		const activeStateIds = new Set();
		for (const viewModel of collection.allActive()) {
			activeStateIds.add(viewModel.stateId);
		}
		if (StateAfflictionProvider.canCollect() === true) {
			const trackedStateValues = $jabsEngine.getJabsStatesByUuid(battler.getUuid()).values();
			const trackedStates = Array.from(trackedStateValues);
			for (const trackedState of trackedStates) {
				if (trackedState.expired === false) {
					continue;
				}
				this.hideSlotSprites(identity, trackedState.stateId);
			}
		}
		for (const key of this.#spriteCache.keys()) {
			const stateId = StateAfflictionHudPresenter.parseCachedStateId(key, identity.uuid);
			if (stateId === null) {
				continue;
			}
			if (activeStateIds.has(stateId) === true) {
				continue;
			}
			this.hideSlotSprites(identity, stateId);
		}
	}
	/**
	* Parses a cached affliction sprite key into a state id when it belongs to the battler.
	* @param {string} key The sprite cache key.
	* @param {string} uuid The battler uuid.
	* @returns {number|null}
	*/
	static parseCachedStateId(key, uuid) {
		const prefixes = [
			"affliction-icon-",
			"affliction-timer-",
			"affliction-stack-",
			"affliction-backing-"
		];
		let matchedPrefix = null;
		for (const prefix of prefixes) {
			if (key.startsWith(prefix) === true) {
				matchedPrefix = prefix;
				break;
			}
		}
		if (matchedPrefix === null) {
			return null;
		}
		if (key.endsWith(`-${uuid}`) === false) {
			return null;
		}
		const middle = key.slice(matchedPrefix.length, key.length - uuid.length - 1);
		const stateId = Number(middle);
		if (Number.isFinite(stateId) === false) {
			return null;
		}
		return stateId;
	}
	/**
	* Renders a single affliction slot.
	* @param {Game_Battler} battler The afflicted battler.
	* @param {StateAfflictionViewModel} viewModel The row to render.
	* @param {number} ox The origin x coordinate.
	* @param {number} y The origin y coordinate.
	* @param {StateAfflictionHudLayoutSpec} layoutSpec The layout the slot is drawn to.
	*/
	renderSlot(battler, viewModel, ox, y, layoutSpec) {
		const state = battler.state(viewModel.stateId);
		const iconIndex = state ? state.iconIndex : 0;
		const timerSprite = this.getOrCreateTimerSprite(battler, viewModel.stateId, layoutSpec);
		const centerX = layoutSpec.slotCenterX(ox);
		if (viewModel.isEternal === false) {
			const seconds = (viewModel.durationFrames / 60).toFixed(1);
			timerSprite.setText(seconds);
			timerSprite.move(centerX, y + layoutSpec.timerOffsetY);
			timerSprite.show();
		} else {
			timerSprite.setText(String.empty);
			timerSprite.hide();
		}
		this.renderSlotBacking(battler, viewModel, ox, y, layoutSpec);
		const iconSprite = this.getOrCreateIconSprite(battler, viewModel.stateId, iconIndex);
		iconSprite.scale.x = layoutSpec.iconScale;
		iconSprite.scale.y = layoutSpec.iconScale;
		iconSprite.move(ox, y);
		iconSprite.show();
		const stackSprite = this.getOrCreateStackSprite(battler, viewModel.stateId, layoutSpec);
		if (viewModel.stackCount > 1) {
			const stackY = y - layoutSpec.scaledIconHeight();
			stackSprite.setText(`x${viewModel.stackCount}`);
			stackSprite.move(centerX, stackY);
			stackSprite.show();
		} else {
			stackSprite.setText(String.empty);
			stackSprite.hide();
		}
	}
	/**
	* Places the colored square behind a slot's icon, when the layout draws one.
	* @param {Game_Battler} battler The afflicted battler.
	* @param {StateAfflictionViewModel} viewModel The row the square belongs to.
	* @param {number} ox The origin x coordinate of the slot.
	* @param {number} y The origin y coordinate of the slot.
	* @param {StateAfflictionHudLayoutSpec} layoutSpec The layout the slot is drawn to.
	*/
	renderSlotBacking(battler, viewModel, ox, y, layoutSpec) {
		if (layoutSpec.polarityBacking === false) return;
		const backingSprite = this.getOrCreateBackingSprite(battler, viewModel, layoutSpec);
		const { backingPadding } = layoutSpec;
		backingSprite.move(ox - backingPadding, y - backingPadding);
		backingSprite.show();
	}
	/**
	* Hides the icon, backing, timer, and stack sprites for one state id.
	* @param {StateAfflictionBattlerIdentity} identity The battler cache identity.
	* @param {number} stateId The database state id.
	*/
	hideSlotSprites(identity, stateId) {
		const iconKey = identity.buildIconKey(stateId);
		const backingKey = identity.buildBackingKey(stateId);
		const timerKey = identity.buildTimerKey(stateId);
		const stackKey = identity.buildStackKey(stateId);
		if (this.#spriteCache.has(iconKey) === true) {
			this.#spriteCache.get(iconKey).hide();
		}
		if (this.#spriteCache.has(backingKey) === true) {
			this.#spriteCache.get(backingKey).hide();
		}
		if (this.#spriteCache.has(timerKey) === true) {
			const timerSprite = this.#spriteCache.get(timerKey);
			timerSprite.setText(String.empty);
			timerSprite.hide();
		}
		if (this.#spriteCache.has(stackKey) === true) {
			const stackSprite = this.#spriteCache.get(stackKey);
			stackSprite.setText(String.empty);
			stackSprite.hide();
		}
	}
	/**
	* Creates or retrieves the icon sprite for a state.
	* @param {Game_Battler} battler The afflicted battler.
	* @param {number} stateId The database state id.
	* @param {number} iconIndex The icon index to display.
	* @returns {Sprite_Icon}
	*/
	getOrCreateIconSprite(battler, stateId, iconIndex) {
		const identity = StateAfflictionBattlerIdentity.fromBattler(battler);
		const key = identity.buildIconKey(stateId);
		if (this.#spriteCache.has(key) === true) {
			const sprite = this.#spriteCache.get(key);
			sprite.setIconIndex(iconIndex);
			return sprite;
		}
		const sprite = new Sprite_Icon(iconIndex);
		this.#spriteCache.set(key, sprite);
		sprite.hide();
		this.#hostWindow.addChild(sprite);
		return sprite;
	}
	/**
	* Creates or retrieves the timer sprite for a state.
	* @param {Game_Battler} battler The afflicted battler.
	* @param {number} stateId The database state id.
	* @param {StateAfflictionHudLayoutSpec} layoutSpec The layout the timer is drawn to.
	* @returns {Sprite_BaseText}
	*/
	getOrCreateTimerSprite(battler, stateId, layoutSpec) {
		const identity = StateAfflictionBattlerIdentity.fromBattler(battler);
		const key = identity.buildTimerKey(stateId);
		if (this.#spriteCache.has(key) === true) {
			return this.#spriteCache.get(key);
		}
		const spriteText = new Sprite_BaseText();
		spriteText.setFontFace($gameSystem.numberFontFace());
		spriteText.setFontSize($gameSystem.mainFontSize() - layoutSpec.timerFontSizeReduction);
		spriteText.setAlignment(Sprite_BaseText.Alignments.Center);
		spriteText.setMinWidth(layoutSpec.scaledIconWidth());
		spriteText.anchor.x = .5;
		this.#spriteCache.set(key, spriteText);
		spriteText.hide();
		this.#hostWindow.addChild(spriteText);
		return spriteText;
	}
	/**
	* Creates or retrieves the stack sprite for a state.
	* @param {Game_Battler} battler The afflicted battler.
	* @param {number} stateId The database state id.
	* @param {StateAfflictionHudLayoutSpec} layoutSpec The layout the stack count is drawn to.
	* @returns {Sprite_BaseText}
	*/
	getOrCreateStackSprite(battler, stateId, layoutSpec) {
		const identity = StateAfflictionBattlerIdentity.fromBattler(battler);
		const key = identity.buildStackKey(stateId);
		if (this.#spriteCache.has(key) === true) {
			return this.#spriteCache.get(key);
		}
		const spriteText = new Sprite_BaseText();
		spriteText.setFontFace($gameSystem.numberFontFace());
		spriteText.setFontSize($gameSystem.mainFontSize() - layoutSpec.stackFontSizeReduction);
		spriteText.setAlignment(Sprite_BaseText.Alignments.Center);
		spriteText.setMinWidth(layoutSpec.scaledIconWidth());
		spriteText.anchor.x = .5;
		this.#spriteCache.set(key, spriteText);
		spriteText.hide();
		this.#hostWindow.addChild(spriteText);
		return spriteText;
	}
	/**
	* Creates or retrieves the colored square drawn behind a state's icon.<br/>
	* The square is painted once, when it is created. Its color follows the state's polarity, and a state
	* on a given battler is a debuff or a buff for as long as it is on them.
	* @param {Game_Battler} battler The afflicted battler.
	* @param {StateAfflictionViewModel} viewModel The row the square belongs to.
	* @param {StateAfflictionHudLayoutSpec} layoutSpec The layout the square is drawn to.
	* @returns {Sprite}
	*/
	getOrCreateBackingSprite(battler, viewModel, layoutSpec) {
		const identity = StateAfflictionBattlerIdentity.fromBattler(battler);
		const key = identity.buildBackingKey(viewModel.stateId);
		if (this.#spriteCache.has(key) === true) {
			return this.#spriteCache.get(key);
		}
		const size = layoutSpec.backingSize();
		const bitmap = new Bitmap(size, size);
		const color = StateAfflictionHudPresenter.backingColor(viewModel);
		bitmap.paintOpacity = layoutSpec.backingOpacity;
		bitmap.fillAll(color);
		const sprite = new Sprite(bitmap);
		this.#spriteCache.set(key, sprite);
		sprite.hide();
		this.#hostWindow.addChild(sprite);
		return sprite;
	}
	/**
	* The color of the square behind an affliction's icon: the engine's power-down color for a debuff,
	* and its power-up color for a buff- the same pair the engine uses for stats going down and up.
	* @param {StateAfflictionViewModel} viewModel The row being colored.
	* @returns {string}
	*/
	static backingColor(viewModel) {
		if (viewModel.polarity === "positive") return ColorManager.powerUpColor();
		return ColorManager.powerDownColor();
	}
};

//#endregion
//#region src/plugins/hud/core/registerHudSaveRoutes.js
/**
* Lifts this plugin's slice out of whatever host carries it and into its own section file.
*
* Without this the namespace still saves correctly - it simply rides inline on the host it was
* assigned to, which is where every plugin's state lived before the router existed. Registering
* is what gives J-HUD a file of its own to read.
*
* The namespace check is the one this codebase allows: J-Base-Save is genuinely optional, and
* without it the engine's own save path carries this state inline just as it always did.
*/
if (J.BASE.EXT.SAVE) {
	SaveSectionRouter.registerNamespace("_hud", "hud");
}

//#endregion
//# sourceMappingURL=J-HUD.js.map