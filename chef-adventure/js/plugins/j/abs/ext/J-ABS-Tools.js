//region annotations
/*:
 * @target MZ
 * @plugindesc
 * [v1.3.0 ABS-TOOLS] Enable new tool-like tags for use with skills.
 * @author JE
 * @url https://github.com/je-can-code/rmmz-plugins
 * @base J-Base
 * @base J-ABS
 * @base J-Pixelistics
 * @orderAfter J-Base
 * @orderAfter J-ABS
 * @orderAfter J-Pixelistics
 * @orderAfter J-Base-Save
 * @help
 * ============================================================================
 * Please refer to J-ABS-Tools's book for more details:
 * https://github.com/je-can-code/rmmz-plugins/blob/main/docs/plugins/abs/ext/tools/index.md
 * ============================================================================
 *
 * @param grabThrowConfigs
 * @text GRAB AND THROW DEFAULTS
 *
 * @param grabThrowEnabled
 * @parent grabThrowConfigs
 * @type boolean
 * @text Grab and Throw Enabled
 * @desc True if grab and throw functionality is enabled globally by default.
 * @default true
 *
 * @param directionFixAlways
 * @parent grabThrowConfigs
 * @type boolean
 * @text Always Fix Throw Direction
 * @desc True if the throw direction is always fixed regardless of input.
 * @default false
 */
//endregion annotations

//#region src/plugins/abs/ext/tools/_metadata/_pluginMetadata.js
var J_ToolsPluginMetadata = class extends PluginMetadata {
	/**
	* Constructor.
	*/
	constructor(name, version) {
		super(name, version);
	}
	/**
	* Extends {@link #postInitialize}.<br/>
	* Maps gap-close and grab/throw defaults from plugin parameters.
	*/
	postInitialize() {
		super.postInitialize();
		this.initializeMetadata();
	}
	/**
	* Initializes the metadata associated with this plugin.
	*/
	initializeMetadata() {
		/**
		* Whether or not grab and throw functionality is enabled globally by default.
		* @type {boolean}
		*/
		this.GrabThrowEnabled = this.parsedPluginParameters["grabThrowEnabled"] !== "false";
		/**
		* Whether or not the throw direction is always fixed regardless of input.
		* @type {boolean}
		*/
		this.DirectionFixAlways = this.parsedPluginParameters["directionFixAlways"] === "true";
	}
};

//#endregion
//#region src/plugins/abs/ext/tools/_metadata/initialization.js
globalThis.J ||= {};
(() => {
	const requiredBaseVersion = "3.2.0";
	const hasBaseRequirement = J.BASE.Helpers.satisfies(J.BASE.Metadata.Version, requiredBaseVersion);
	if (!hasBaseRequirement) {
		throw new Error(`Either missing J-Base or has a lower version than the required: ${requiredBaseVersion}`);
	}
	const requiredJabsVersion = "4.13.0";
	const hasJabsRequirement = J.BASE.Helpers.satisfies(J.ABS.Metadata.version.version(), requiredJabsVersion);
	if (!hasJabsRequirement) {
		throw new Error(`Either missing J-ABS or has a lower version than the required: ${requiredJabsVersion}`);
	}
})();
/**
* The plugin umbrella that governs all things related to this plugin.
*/
J.ABS.EXT.TOOLS = {};
/**
* The metadata associated with this plugin.
*/
J.ABS.EXT.TOOLS.Metadata = new J_ToolsPluginMetadata("J-ABS-Tools", "1.3.0");
/**
* A collection of all aliased methods for this plugin.
*/
J.ABS.EXT.TOOLS.Aliased = {
	Game_Character: new Map(),
	Game_CharacterBase: new Map(),
	Game_Event: new Map(),
	Game_Follower: new Map(),
	Game_Player: new Map(),
	Game_System: new Map(),
	JABS_Engine: new Map(),
	JABS_Battler: new Map()
};
/**
* All regular expressions used by this plugin.
*/
J.ABS.EXT.TOOLS.RegExp = {
	GapClose: /<gapClose:(\w+)>/i,
	GapCloseAny: /<gapCloseAny>/i,
	GapCloseTarget: /<gapCloseTarget:(\w+)>/i,
	GapCloseMode: /<gapCloseMode:(blink|jump|travel)>/i,
	GapClosePosition: /<gapClosePosition:(infront|behind|same)>/i,
	GapCloseEndThis: /<thisOnGapCloseEnd:[ ]?(\[[\d, ]+])>/i,
	GapCloseEnd: /<onGapCloseEnd:[ ]?(\[[\d, ]+])>/i,
	BlockGapClose: /<blockGapClose>/i,
	RespectTerrain: /<respectTerrain>/i,
	PullForward: /<pullForward:[ ]?(\d+)>/i
};
/**
* All types of gap close modes that are available to pick from.
* The mode is the means of which the battler will travel the to the destination.
* Every mode crosses terrain on the way, and only where the battler lands is checked.
* A gap close that must respect terrain the whole way carries <respectTerrain> instead.
*/
J.ABS.EXT.TOOLS.GapCloseModes = {
	/**
	* Blinks instantly to the target.
	*/
	Blink: "blink",
	/**
	* Jumps to the target.
	*/
	Jump: "jump",
	/**
	* Glides to the target- same destination as a jump, but renders as a flat ground-level
	* slide instead of a parabolic hop.
	*/
	Travel: "travel"
};
/**
* All types of gap close positions that are available to pick from.
* The position is ultimately the destination, defined as where the battler
* should end up when they are done gap closing.
*/
J.ABS.EXT.TOOLS.GapClosePositions = {
	/**
	* Infront translates to being on the same side of the target as the gap-closing
	* battler was when they started the gap closing process, and does not consider the
	* facing of the target battler considering that can change wildly.
	*/
	Infront: "infront",
	/**
	* Behind translates to being on the opposite side of the target as the gap-closing
	* battler was when they started the gap closing process, and does not consider the
	* facing of the target battler considering that can change wildly.
	*/
	Behind: "behind",
	/**
	* Same translates to arriving at the same coordinates as the target is, meaning the
	* gap-closing battler will be ontop of the target.
	*/
	Same: "same"
};

//#endregion
//#region src/plugins/abs/ext/tools/_models/JABS_FlushLanding.js
/**
* Works out where one body can come to rest flush against another: where a gap close lands "in front of"
* or "behind" its target, and how far a pull can drag something before it touches its caster.
*
* Both bodies are measured as the boxes pixel movement collides them with, in tiles. A target with a
* custom hitbox is therefore the rectangle it actually occupies, standing up from its feet, rather than a
* radius around its tile; a radius sized by a big body's longest side puts its "edge" tiles away from where
* the body really ends.
*
* The mover's center can rest anywhere on the outline of the target's box grown by half the mover's own
* size plus a thin gap, because every point of that outline is a spot where the two bodies touch without
* overlapping. "In front" is the first point of the outline the mover reaches heading straight for the
* target's center, which is the closest edge between them. "Behind" is where that same line leaves the
* outline on the far side. A mover whose center is already on or inside the outline is already touching,
* and has no closer spot to reach.
*
* When the ideal spot cannot be stood on, the spots around it are offered nearest first, walking the
* outline in both directions, so the mover slides around the target's edge rather than giving up.
*/
var JABS_FlushLanding = class JABS_FlushLanding {
	/**
	* The breathing room left between two bodies resting against each other, in tiles.
	*
	* Touching edges never count as overlapping, but a hair of space keeps rounding from deciding otherwise
	* on the next frame.
	* @type {number}
	*/
	static GAP = .05;
	/**
	* How far apart, along the target's outline, consecutive resting spots are offered, in tiles.
	*
	* A quarter of a tile is finer than any gap a body could fit through, and coarse enough that walking a
	* boss-sized outline stays a few dozen checks.
	* @type {number}
	*/
	static SLIDE_STEP = .25;
	/**
	* How close a point has to be to a side of the outline to count as lying on it, in tiles.
	* @type {number}
	*/
	static ON_SIDE_TOLERANCE = 1e-6;
	/**
	* The x coordinate of the mover's center where it stands now, in tiles.
	* @type {number}
	*/
	#fromX = 0;
	/**
	* The y coordinate of the mover's center where it stands now, in tiles.
	* @type {number}
	*/
	#fromY = 0;
	/**
	* The x coordinate of the target's center, which the mover heads for, in tiles.
	* @type {number}
	*/
	#towardX = 0;
	/**
	* The y coordinate of the target's center, which the mover heads for, in tiles.
	* @type {number}
	*/
	#towardY = 0;
	/**
	* Half the mover's width, which it keeps wherever it lands, in tiles.
	* @type {number}
	*/
	#halfWidth = 0;
	/**
	* Half the mover's height, which it keeps wherever it lands, in tiles.
	* @type {number}
	*/
	#halfHeight = 0;
	/**
	* The left side of the outline the mover's center rests on, in tiles.
	* @type {number}
	*/
	#left = 0;
	/**
	* The top side of the outline the mover's center rests on, in tiles.
	* @type {number}
	*/
	#top = 0;
	/**
	* The right side of the outline the mover's center rests on, in tiles.
	* @type {number}
	*/
	#right = 0;
	/**
	* The bottom side of the outline the mover's center rests on, in tiles.
	* @type {number}
	*/
	#bottom = 0;
	/**
	* Measures a mover against a target, both where they currently stand.
	* @param {{left: number, top: number, right: number, bottom: number}} moverBody The mover's body, in tiles.
	* @param {{left: number, top: number, right: number, bottom: number}} targetBody The target's body, in tiles.
	*/
	constructor(moverBody, targetBody) {
		this.#fromX = (moverBody.left + moverBody.right) / 2;
		this.#fromY = (moverBody.top + moverBody.bottom) / 2;
		this.#towardX = (targetBody.left + targetBody.right) / 2;
		this.#towardY = (targetBody.top + targetBody.bottom) / 2;
		this.#halfWidth = (moverBody.right - moverBody.left) / 2;
		this.#halfHeight = (moverBody.bottom - moverBody.top) / 2;
		const reachX = this.#halfWidth + JABS_FlushLanding.GAP;
		const reachY = this.#halfHeight + JABS_FlushLanding.GAP;
		this.#left = targetBody.left - reachX;
		this.#top = targetBody.top - reachY;
		this.#right = targetBody.right + reachX;
		this.#bottom = targetBody.bottom + reachY;
	}
	/**
	* Determines whether the mover has any line toward the target at all.<br/>
	* Two bodies centered on the same point have no "toward", so there is no edge between them to find.
	* @returns {boolean} True if the two centers differ, false if they coincide.
	*/
	hasHeading() {
		return this.#fromX !== this.#towardX || this.#fromY !== this.#towardY;
	}
	/**
	* Determines whether the mover already rests against the target, or overlaps it.
	* @returns {boolean} True if the mover's center is on or inside the outline, false otherwise.
	*/
	isTouching() {
		const withinX = this.#fromX >= this.#left && this.#fromX <= this.#right;
		const withinY = this.#fromY >= this.#top && this.#fromY <= this.#bottom;
		return withinX && withinY;
	}
	/**
	* Gets the resting spot in front of the target: the first point of its outline the mover reaches heading
	* straight for it, which is the closest edge between the two.
	* @returns {[number, number]} The mover's center at that spot.
	*/
	infront() {
		const { enter } = this.#crossings();
		return this.#pointAlong(enter);
	}
	/**
	* Gets the resting spot behind the target: where the line from the mover through the target's center
	* leaves the outline on the far side.
	* @returns {[number, number]} The mover's center at that spot.
	*/
	behind() {
		const { exit } = this.#crossings();
		return this.#pointAlong(exit);
	}
	/**
	* Gets the direction from the mover toward the target, one tile long.
	* @returns {[number, number]} The unit direction, or `[0, 0]` when the two share a center.
	*/
	heading() {
		if (this.hasHeading() === false) return [0, 0];
		const [runX, runY] = this.#run();
		const length = Math.hypot(runX, runY);
		return [runX / length, runY / length];
	}
	/**
	* Gets how far the mover can travel toward the target before the two touch, in tiles.<br/>
	* Two bodies sharing a center are touching by definition, since the target's center always lies inside the
	* outline, so they have nowhere to travel either.
	* @returns {number} The distance, or 0 when they already touch.
	*/
	distanceToContact() {
		if (this.isTouching()) return 0;
		const { enter } = this.#crossings();
		const [runX, runY] = this.#run();
		return enter * Math.hypot(runX, runY);
	}
	/**
	* Gets how far the mover's center has to travel to reach a resting spot.<br/>
	* The mover's own coordinates move by the same amount, since its body rides along with them.
	* @param {[number, number]} spot The mover's center at the resting spot.
	* @returns {[number, number]} The offset along each axis, in tiles.
	*/
	offsetTo(spot) {
		const [spotX, spotY] = spot;
		return [spotX - this.#fromX, spotY - this.#fromY];
	}
	/**
	* Lists resting spots around the target, starting with the given one and working outward around the
	* outline in both directions, nearest first.<br/>
	* Walking the outline rather than searching open floor keeps every spot flush against the target, so
	* sliding away from a wall never lands the mover somewhere it was not reaching for.
	* @param {[number, number]} spot The resting spot to start from, on the outline.
	* @returns {Array<[number, number]>} Every spot to try, in the order to try them.
	*/
	spotsAround(spot) {
		const start = this.#positionOnOutline(spot);
		const halfLap = this.#outlineLength() / 2;
		const stepsEachWay = Math.floor(halfLap / JABS_FlushLanding.SLIDE_STEP);
		const distances = Array.from({ length: stepsEachWay }, (_, index) => {
			return (index + 1) * JABS_FlushLanding.SLIDE_STEP;
		});
		const around = distances.flatMap((distance) => {
			const clockwise = this.#pointOnOutline(start + distance);
			const counterclockwise = this.#pointOnOutline(start - distance);
			return [clockwise, counterclockwise];
		});
		return [spot, ...around];
	}
	/**
	* Gets the ground a mover resting at a spot has to share with the target: its own body there, stretched
	* across the gap to just inside the target's edge.<br/>
	* A wall running anywhere through that stretch either cuts through the mover's body or stands between it
	* and the target, and either way the spot is no place to land.
	* @param {[number, number]} spot The mover's center at the resting spot.
	* @returns {{left: number, top: number, right: number, bottom: number}} The ground, in tiles.
	*/
	reachFrom(spot) {
		const [x, y] = spot;
		const across = JABS_FlushLanding.GAP * 2;
		let left = x - this.#halfWidth;
		let top = y - this.#halfHeight;
		let right = x + this.#halfWidth;
		let bottom = y + this.#halfHeight;
		if (this.#isOnSide(y, this.#top)) bottom += across;
		if (this.#isOnSide(y, this.#bottom)) top -= across;
		if (this.#isOnSide(x, this.#left)) right += across;
		if (this.#isOnSide(x, this.#right)) left -= across;
		return {
			left,
			top,
			right,
			bottom
		};
	}
	/**
	* Gets the full line from the mover's center to the target's.
	* @returns {[number, number]} The distance to cover along each axis, in tiles.
	*/
	#run() {
		return [this.#towardX - this.#fromX, this.#towardY - this.#fromY];
	}
	/**
	* Finds where the line from the mover toward the target's center enters and leaves the outline.<br/>
	* Measured in lengths of that line, so 0 is where the mover stands and 1 is the target's center. The
	* outline surrounds the target's center, so the line always passes through it.
	* @returns {{enter: number, exit: number}} How far along the line it enters and leaves.
	*/
	#crossings() {
		const [runX, runY] = this.#run();
		const [enterX, exitX] = this.#crossingsOnAxis(this.#fromX, runX, this.#left, this.#right);
		const [enterY, exitY] = this.#crossingsOnAxis(this.#fromY, runY, this.#top, this.#bottom);
		return {
			enter: Math.max(enterX, enterY),
			exit: Math.min(exitX, exitY)
		};
	}
	/**
	* Finds where a line enters and leaves a span along one axis.
	* @param {number} from Where the line starts along this axis.
	* @param {number} run How far the line travels along this axis over its whole length.
	* @param {number} low The near end of the span.
	* @param {number} high The far end of the span.
	* @returns {[number, number]} How far along the line it enters and leaves the span.
	*/
	#crossingsOnAxis(from, run, low, high) {
		if (run === 0) return [-Infinity, Infinity];
		const towardLow = (low - from) / run;
		const towardHigh = (high - from) / run;
		return [Math.min(towardLow, towardHigh), Math.max(towardLow, towardHigh)];
	}
	/**
	* Gets the point a given fraction of the way along the line from the mover to the target's center.
	* @param {number} fraction How far along the line, where 1 is the whole line.
	* @returns {[number, number]} The point, in tiles.
	*/
	#pointAlong(fraction) {
		const [runX, runY] = this.#run();
		return [this.#fromX + runX * fraction, this.#fromY + runY * fraction];
	}
	/**
	* Determines whether a coordinate lies on one side of the outline.
	* @param {number} coordinate The coordinate to test.
	* @param {number} side The side's coordinate on the same axis.
	* @returns {boolean} True if the coordinate is on that side, false otherwise.
	*/
	#isOnSide(coordinate, side) {
		return Math.abs(coordinate - side) < JABS_FlushLanding.ON_SIDE_TOLERANCE;
	}
	/**
	* Gets how wide the outline is, in tiles.
	* @returns {number}
	*/
	#outlineWidth() {
		return this.#right - this.#left;
	}
	/**
	* Gets how tall the outline is, in tiles.
	* @returns {number}
	*/
	#outlineHeight() {
		return this.#bottom - this.#top;
	}
	/**
	* Gets how far it is all the way around the outline, in tiles.
	* @returns {number}
	*/
	#outlineLength() {
		return 2 * (this.#outlineWidth() + this.#outlineHeight());
	}
	/**
	* Finds how far around the outline a point on it lies, walking clockwise from the top-left corner.<br/>
	* The point is matched to whichever side it sits closest to, so a spot carrying a hair of rounding error
	* still lands on the side it belongs to.
	* @param {[number, number]} point A point on the outline.
	* @returns {number} The distance around the outline, in tiles.
	*/
	#positionOnOutline(point) {
		const [x, y] = point;
		const width = this.#outlineWidth();
		const height = this.#outlineHeight();
		const offTop = Math.abs(y - this.#top);
		const offRight = Math.abs(x - this.#right);
		const offBottom = Math.abs(y - this.#bottom);
		const offLeft = Math.abs(x - this.#left);
		const nearest = Math.min(offTop, offRight, offBottom, offLeft);
		if (nearest === offTop) return x - this.#left;
		if (nearest === offRight) return width + (y - this.#top);
		if (nearest === offBottom) return width + height + (this.#right - x);
		return 2 * width + height + (this.#bottom - y);
	}
	/**
	* Gets the point a given distance around the outline, walking clockwise from the top-left corner.
	* @param {number} position The distance around the outline, in tiles; any number of laps either way.
	* @returns {[number, number]} The point, in tiles.
	*/
	#pointOnOutline(position) {
		const width = this.#outlineWidth();
		const height = this.#outlineHeight();
		const length = this.#outlineLength();
		const lap = (position % length + length) % length;
		if (lap < width) return [this.#left + lap, this.#top];
		if (lap < width + height) return [this.#right, this.#top + (lap - width)];
		if (lap < 2 * width + height) return [this.#right - (lap - width - height), this.#bottom];
		return [this.#left, this.#bottom - (lap - 2 * width - height)];
	}
};

//#endregion
//#region src/plugins/abs/ext/tools/_models/JABS_Battler.js
/**
* Initializes the properties of this battler that are not related to anything in particular.
*/
J.ABS.EXT.TOOLS.Aliased.JABS_Battler.set("initGeneralInfo", JABS_Battler.prototype.initGeneralInfo);
JABS_Battler.prototype.initGeneralInfo = function() {
	J.ABS.EXT.TOOLS.Aliased.JABS_Battler.get("initGeneralInfo").call(this);
	/**
	* The counter for how long this battler is waiting.
	* @type {boolean}
	*/
	this._gapClosing = false;
	/**
	* The destination coordinates of where this battler is gap closing to.
	* @type {[number, number]}
	*/
	this._gapCloseDestination = [0, 0];
	/**
	* The ID of the skill that initiated the current gap close.
	* Used at landing to read <thisOnGapCloseEnd> from that skill.
	* @type {number}
	*/
	this._gapCloseSourceSkillId = 0;
};
/**
* Begins the process of gap closing.
*/
JABS_Battler.prototype.beginGapClosing = function() {
	this._gapClosing = true;
};
/**
* Ends the process of gap closing.
*/
JABS_Battler.prototype.endGapClosing = function() {
	this._gapClosing = false;
};
/**
* Gets whether or not this battler is currently gap closing.
* @returns {boolean}
*/
JABS_Battler.prototype.isGapClosing = function() {
	return this._gapClosing;
};
/**
* Gets the destination coordinates of where this battler is gap closing to.
* @returns {[number,number]}
*/
JABS_Battler.prototype.gapCloseDestination = function() {
	return this._gapCloseDestination;
};
/**
* Sets the destination coordinates for this battler's gap close.
* @param {[number, number]} destination The destination x:y coordinates.
*/
JABS_Battler.prototype.setGapCloseDestination = function(destination) {
	this._gapCloseDestination = destination;
};
/**
* Determines whether or not we have a valid gap close destination.
* @returns {boolean} True if we have a valid destination, false otherwise.
*/
JABS_Battler.prototype.hasGapCloseDestination = function() {
	const [goalX, goalY] = this.gapCloseDestination();
	if (goalX === 0 && goalY === 0) return false;
	return true;
};
/**
* Clears the destination coordinates for gap closing.
*/
JABS_Battler.prototype.clearGapCloseDestination = function() {
	this.setGapCloseDestination([0, 0]);
};
/**
* Extends {@link JABS_Battler.update}.<br/>
* Also updates the gap closing process.
*/
J.ABS.EXT.TOOLS.Aliased.JABS_Battler.set("update", JABS_Battler.prototype.update);
JABS_Battler.prototype.update = function() {
	J.ABS.EXT.TOOLS.Aliased.JABS_Battler.get("update").call(this);
	this.updateGapClosing();
};
/**
* The update flow for managing gap closing.
*/
JABS_Battler.prototype.updateGapClosing = function() {
	if (this.isGapClosing()) {
		if (this.hasGapCloseDestination()) {
			if (this.hasReachedGapCloseDestination()) {
				this.clearGapCloseDestination();
				this.onGapCloseFinished();
				this.endGapClosing();
			}
		} else {
			this.clearGapCloseDestination();
			this.endGapClosing();
		}
	}
};
/**
* Gets the gap close target key for this battler, or null if it cannot be gap closed to.
* Checks the underlying battler's notes first, then the character's event comments if applicable.
* @returns {string|null} The gap close target key, or null if not present.
*/
JABS_Battler.prototype.isGapClosable = function() {
	const battler = this.getBattler();
	const battlerKey = battler.gapCloseKey();
	if (battlerKey !== null) return battlerKey;
	if (this.isEvent()) {
		const character = this.getCharacter();
		return character.gapCloseKey();
	}
	return null;
};
/**
* Executes a gap close to the target based on the provided action.
* @param {JABS_Action} action The JABS action containing the action data.
* @param {JABS_Battler} target The target having the action applied against.
*/
JABS_Battler.prototype.gapCloseToTarget = function(action, target) {
	if (this.isGapClosing()) return;
	let { jabsGapCloseMode, jabsGapClosePosition } = action.getBaseSkill();
	const { jabsRespectTerrain } = action.getBaseSkill();
	jabsGapClosePosition ??= J.ABS.EXT.TOOLS.GapClosePositions.Same;
	const [x, y] = this.determineGapCloseCoordinates(target, jabsGapClosePosition);
	const casterCharacter = this.getCharacter();
	if (jabsRespectTerrain && !casterCharacter.canReachTileDelta(x, y)) return;
	this.beginGapClosing();
	this.setGapCloseSourceSkillId(action.getBaseSkill().id);
	this.setGapCloseDestination([this.getX() + x, this.getY() + y]);
	jabsGapCloseMode ??= J.ABS.EXT.TOOLS.GapCloseModes.Jump;
	switch (jabsGapCloseMode) {
		case J.ABS.EXT.TOOLS.GapCloseModes.Jump:
			casterCharacter.jump(x, y);
			break;
		case J.ABS.EXT.TOOLS.GapCloseModes.Blink:
			casterCharacter.locate(casterCharacter.x + x, casterCharacter.y + y);
			break;
		case J.ABS.EXT.TOOLS.GapCloseModes.Travel:
			casterCharacter.glideTo(x, y);
			break;
	}
};
/**
* Fires when this battler has arrived at its gap close destination.
* Executes all skills collected by {@link resolveGapCloseEndSkillIds} as forced map actions.
*/
JABS_Battler.prototype.onGapCloseFinished = function() {
	const skillIds = this.resolveGapCloseEndSkillIds();
	if (skillIds.length === 0) return;
	skillIds.forEach((id) => $jabsEngine.forceMapAction(this, id));
};
/**
* Pulls this battler toward the caster- the inverse of gap close (the caster travels to the
* target) and the inverse of knockback (the target is shoved away from the caster). Called on
* the afflicted target, not the caster, since this battler is the one being displaced.
* @param {JABS_Action} action The JABS action containing the action data.
* @param {JABS_Battler} caster The battler being pulled toward.
*/
JABS_Battler.prototype.pullToCaster = function(action, caster) {
	if (this.getCharacter().isJumping()) return;
	const pullMagnitude = action.getBaseSkill().jabsPullForward;
	if (pullMagnitude === null) return;
	const resist = $jabsEngine.resolveKnockbackResist(this);
	const effectiveMagnitude = pullMagnitude * ((100 - resist) / 100);
	const { unitX, unitY, maxPullDistance } = this.resolvePullVector(caster);
	const distance = Math.min(effectiveMagnitude, maxPullDistance);
	if (distance <= 0) return;
	const rawX = unitX * distance;
	const rawY = unitY * distance;
	const targetCharacter = this.getCharacter();
	let finalX = rawX;
	let finalY = rawY;
	if (!action.getBaseSkill().jabsIgnoreTerrain) {
		const horizontalDominant = Math.abs(rawX) >= Math.abs(rawY);
		let direction;
		if (horizontalDominant) {
			direction = rawX >= 0 ? J.ABS.Directions.RIGHT : J.ABS.Directions.LEFT;
		} else {
			direction = rawY >= 0 ? J.ABS.Directions.DOWN : J.ABS.Directions.UP;
		}
		const roundedDistance = Math.max(Math.abs(rawX), Math.abs(rawY));
		[finalX, finalY] = targetCharacter.walkInDirectionClamped(direction, roundedDistance);
	}
	targetCharacter.jump(finalX, finalY);
	$jabsEngine.announceKnockback(action, this, finalX, finalY);
};
/**
* Resolves the direction and the farthest safe distance for pulling this battler toward the caster.<br/>
* The same body geometry a gap close lands by, with the roles reversed: this battler is the mover, and the
* caster is what it comes to rest against. Both are measured by the bodies they actually occupy, so a pull
* toward a big caster stops at its real edge instead of a radius sized by its longest side.
* @param {JABS_Battler} caster The battler being pulled toward.
* @returns {{unitX: number, unitY: number, maxPullDistance: number}}
*/
JABS_Battler.prototype.resolvePullVector = function(caster) {
	const landing = this.measureLandingAgainst(caster);
	const [unitX, unitY] = landing.heading();
	const maxPullDistance = landing.distanceToContact();
	return {
		unitX,
		unitY,
		maxPullDistance
	};
};
/**
* Measures this battler's body against another battler's, both where they currently stand.<br/>
* This battler is the one that would move, and the other is the one it would come to rest against.
* @param {JABS_Battler} other The battler this one would come to rest against.
* @returns {JABS_FlushLanding} The geometry of resting flush against the other battler.
*/
JABS_Battler.prototype.measureLandingAgainst = function(other) {
	const moverBody = this.getCharacter().getBodyBox();
	const otherBody = other.getCharacter().getBodyBox();
	return new JABS_FlushLanding(moverBody, otherBody);
};
/**
* Collects all skill IDs that should fire when this battler's gap close lands.
* Merges IDs from <thisOnGapCloseEnd> on the initiating skill with IDs from
* <onGapCloseEnd> across all of the caster's note sources.
* @returns {number[]} The merged list of skill IDs to execute on landing.
*/
JABS_Battler.prototype.resolveGapCloseEndSkillIds = function() {
	const sourceSkill = $dataSkills[this.gapCloseSourceSkillId()];
	const thisIds = sourceSkill ? sourceSkill.jabsThisOnGapCloseEnd : [];
	const battlerIds = this.getBattler().gapCloseEndSkillIds();
	return [...thisIds, ...battlerIds];
};
/**
* Determines the jump delta coordinates for the gap close based on the desired landing position.
* Returns a delta (not absolute coordinates) suitable for passing to {@link Game_Character.jump}.
* Axis convention: +X = right, -X = left, +Y = down, -Y = up.
*
* "In front" and "behind" are relative to the caster, and both land flush against the target's body as
* it actually stands: a custom hitbox is the rectangle it describes, so a big target's edge is where its
* body really ends. "In front" is the closest edge between the two, so a caster already resting against
* the target hops where it stands rather than being thrown back out to some edge farther away. "Behind" is
* the far edge along the same line.
*
* Only the landing has to be somewhere the caster could stand; the trip there still sails over whatever
* lies between. A landing sunk in a wall, inside another body, or cut off from the target by a wall slides
* around the target's edge to the nearest spot that is none of those, and with no such spot anywhere around
* the target, the caster hops where it stands. "Same" lands on the target's own tile, inside its body by
* design, so it is never moved.
* @param {JABS_Battler} target The target being gap closed to.
* @param {J.ABS.EXT.TOOLS.GapClosePositions} position The desired landing position relative to the target.
* @returns {[number, number]} The [dx, dy] delta to jump.
*/
JABS_Battler.prototype.determineGapCloseCoordinates = function(target, position) {
	if (position === J.ABS.EXT.TOOLS.GapClosePositions.Same) {
		return this.determineGapCloseCoordinatesOnto(target);
	}
	const landing = this.measureLandingAgainst(target);
	if (this.shouldHoldGapClosePosition(landing, position)) return [0, 0];
	const idealSpot = this.idealGapCloseSpot(landing, position);
	return this.findGapCloseLanding(landing, idealSpot);
};
/**
* Determines the jump delta that lands the caster directly on the target's own tile.
* @param {JABS_Battler} target The target being gap closed to.
* @returns {[number, number]} The [dx, dy] delta to jump.
*/
JABS_Battler.prototype.determineGapCloseCoordinatesOnto = function(target) {
	const targetCharacter = target.getCharacter();
	const [x, y] = [this.getX(), this.getY()];
	return [targetCharacter.deltaXFrom(x), targetCharacter.deltaYFrom(y)];
};
/**
* Determines whether a gap close has nowhere closer to take the caster than where it stands.
* @param {JABS_FlushLanding} landing The caster's body measured against the target's.
* @param {J.ABS.EXT.TOOLS.GapClosePositions} position The desired landing position relative to the target.
* @returns {boolean} True if the caster should land where it stands, false otherwise.
*/
JABS_Battler.prototype.shouldHoldGapClosePosition = function(landing, position) {
	if (landing.hasHeading() === false) return true;
	if (position === J.ABS.EXT.TOOLS.GapClosePositions.Infront && landing.isTouching()) return true;
	return false;
};
/**
* Gets the resting spot a gap close position asks for, before checking whether it can be stood on.
* @param {JABS_FlushLanding} landing The caster's body measured against the target's.
* @param {J.ABS.EXT.TOOLS.GapClosePositions} position The desired landing position relative to the target.
* @returns {[number, number]} The caster's center at the ideal spot.
*/
JABS_Battler.prototype.idealGapCloseSpot = function(landing, position) {
	if (position === J.ABS.EXT.TOOLS.GapClosePositions.Behind) return landing.behind();
	return landing.infront();
};
/**
* Finds where around the target a gap close can actually put the caster down, starting with the ideal spot
* and sliding around the target's edge from there, nearest first.
* @param {JABS_FlushLanding} landing The caster's body measured against the target's.
* @param {[number, number]} idealSpot The caster's center at the spot the position asks for.
* @returns {[number, number]} The [dx, dy] delta to jump, or `[0, 0]` when nowhere around the target fits.
*/
JABS_Battler.prototype.findGapCloseLanding = function(landing, idealSpot) {
	const spot = landing.spotsAround(idealSpot).find((candidate) => this.canLandGapCloseAt(landing, candidate));
	if (!spot) return [0, 0];
	return landing.offsetTo(spot);
};
/**
* Determines whether the caster's body can come to rest at one resting spot around the target.
* @param {JABS_FlushLanding} landing The caster's body measured against the target's.
* @param {[number, number]} spot The caster's center at the resting spot.
* @returns {boolean} True if the caster can land there, false otherwise.
*/
JABS_Battler.prototype.canLandGapCloseAt = function(landing, spot) {
	const character = this.getCharacter();
	const [offsetX, offsetY] = landing.offsetTo(spot);
	const reach = landing.reachFrom(spot);
	return character.canLandAt(character.x + offsetX, character.y + offsetY, reach);
};
/**
* Determines if this battler has reached its gap close destination coordinates yet.
* @returns {boolean} True if it has reached the destination, false otherwise.
*/
JABS_Battler.prototype.hasReachedGapCloseDestination = function() {
	if (!this.hasGapCloseDestination()) {
		this.endGapClosing();
		return true;
	}
	const [goalX, goalY] = this.gapCloseDestination();
	const [actualX, actualY] = [this.getX(), this.getY()];
	const fuzzy = JABS_Battler.gapCloseWiggleRoom();
	const xOk = actualX >= goalX - fuzzy && actualX <= goalX + fuzzy;
	const yOk = actualY >= goalY - fuzzy && actualY <= goalY + fuzzy;
	const doneMoving = !this.getCharacter().isMoving();
	if (xOk && yOk && doneMoving) return true;
	return false;
};
/**
* A static value representing some degree of variance allowed for gap closing
* to a target destination.
* @returns {number} The amount of x:y coordinate wiggle room to identify as "close enough".
*/
JABS_Battler.gapCloseWiggleRoom = function() {
	return .5;
};
/**
* Gets the gap close source skill id.
* @returns {number} The gapCloseSourceSkillId.
*/
JABS_Battler.prototype.gapCloseSourceSkillId = function() {
	return this._gapCloseSourceSkillId;
};
/**
* Sets the gap close source skill id.
* @param {number} newGapCloseSourceSkillId The new gapCloseSourceSkillId.
*/
JABS_Battler.prototype.setGapCloseSourceSkillId = function(newGapCloseSourceSkillId) {
	this._gapCloseSourceSkillId = newGapCloseSourceSkillId;
};

//#endregion
//#region src/plugins/abs/ext/tools/database/RPG_Skill.js
/**
* The gap close key for this skill, or null if this skill does not gap close.
* A skill gap closes only when its key matches the target's gap close target key.
* @type {string|null}
*/
Object.defineProperty(RPG_Skill.prototype, "jabsGapClose", { get: function() {
	return RPGManager.getStringFromNoteByRegex(this, J.ABS.EXT.TOOLS.RegExp.GapClose, true);
} });
/**
* Whether this skill gap closes to whatever single target it hits, regardless of that target's
* own gap close key- skips the key-matching gate entirely. A target carrying <blockGapClose>
* still blocks this, so bosses/environmental holdouts can opt out even of an "any" gapcloser.
* @type {boolean}
*/
Object.defineProperty(RPG_Skill.prototype, "jabsGapCloseAny", { get: function() {
	return RPGManager.checkForBooleanFromNoteByRegex(this, J.ABS.EXT.TOOLS.RegExp.GapCloseAny);
} });
/**
* The type of gap close mode this skill uses.
* If there is no gap close mode available, then it'll be null instead.
* @type {J.ABS.EXT.TOOLS.GapCloseModes|null}
*/
Object.defineProperty(RPG_Skill.prototype, "jabsGapCloseMode", { get: function() {
	return RPGManager.getStringFromNoteByRegex(this, J.ABS.EXT.TOOLS.RegExp.GapCloseMode, true);
} });
/**
* The type of gap close position this skill uses.
* If there is no gap close position available, then it'll be null instead.
* @type {J.ABS.EXT.TOOLS.GapClosePositions|null}
*/
Object.defineProperty(RPG_Skill.prototype, "jabsGapClosePosition", { get: function() {
	return RPGManager.getStringFromNoteByRegex(this, J.ABS.EXT.TOOLS.RegExp.GapClosePosition, true);
} });
/**
* The skill IDs to force-execute when this skill's gap close lands, sourced only from this skill's note.
* Returns an empty array if the tag is absent.
* @type {number[]}
*/
Object.defineProperty(RPG_Skill.prototype, "jabsThisOnGapCloseEnd", { get: function() {
	return RPGManager.getArrayFromNotesByRegex(this, J.ABS.EXT.TOOLS.RegExp.GapCloseEndThis);
} });
/**
* Whether this skill's gap close should respect terrain passability instead of its default
* unconditional bypass. When true, the full tile-by-tile path to the target is validated
* first- if every tile along the way is passable, the caster jumps straight to the target as
* normal; if any tile blocks the path, the gap close doesn't happen at all.
* @type {boolean}
*/
Object.defineProperty(RPG_Skill.prototype, "jabsRespectTerrain", { get: function() {
	return RPGManager.checkForBooleanFromNoteByRegex(this, J.ABS.EXT.TOOLS.RegExp.RespectTerrain);
} });
/**
* The number of tiles this skill pulls its target toward the caster, or null if this skill
* does not pull-forward. The inverse of knockback- the target is dragged toward the caster
* instead of shoved away, clamped so it can never travel past the caster's own position.
* @type {number|null}
*/
Object.defineProperty(RPG_Skill.prototype, "jabsPullForward", { get: function() {
	return RPGManager.getNumberFromNoteByRegex(this, J.ABS.EXT.TOOLS.RegExp.PullForward, true);
} });

//#endregion
//#region src/plugins/abs/ext/tools/managers/JABS_Engine.js
/**
* Processes the various on-hit effects against the target.
* @param {JABS_Action} action The JABS action containing the action data.
* @param {JABS_Battler} target The target having the action applied against.
*/
J.ABS.EXT.TOOLS.Aliased.JABS_Engine.set("processOnHitEffects", JABS_Engine.prototype.processOnHitEffects);
JABS_Engine.prototype.processOnHitEffects = function(action, target) {
	J.ABS.EXT.TOOLS.Aliased.JABS_Engine.get("processOnHitEffects").call(this, action, target);
	this.handlePullForward(action, target);
	this.handleGapClose(action, target);
};
JABS_Engine.prototype.handleGapClose = function(action, target) {
	if (!this.canGapClose(action, target)) return;
	const caster = action.getCaster();
	caster.gapCloseToTarget(action, target);
};
/**
* Handles pull-forward logic against the target- the inverse of gap close (the caster travels
* to the target). Universal like knockback rather than key-gated like gap close: any target
* without enough knockbackResist to fully negate it gets pulled.
* @param {JABS_Action} action The JABS action containing the action data.
* @param {JABS_Battler} target The target having the action applied against.
*/
JABS_Engine.prototype.handlePullForward = function(action, target) {
	if (!this.canBeKnockedBack(action, target)) return;
	if (action.getBaseSkill().jabsPullForward === null) return;
	const caster = action.getCaster();
	target.pullToCaster(action, caster);
};
/**
* Determine whether or not the target can be gap closed to.
* Both the skill and the target must carry matching gap close keys for this to succeed.
* @param {JABS_Action} action The JABS action containing the action data.
* @param {JABS_Battler} target The target having the action applied against.
* @returns {boolean} True if the skill and target keys match, false otherwise.
*/
JABS_Engine.prototype.canGapClose = function(action, target) {
	if (target.getBattler().isGapCloseBlocked()) return false;
	const skill = action.getBaseSkill();
	if (skill.jabsGapCloseAny) return true;
	const skillKey = skill.jabsGapClose;
	if (skillKey === null) return false;
	const targetKey = target.isGapClosable();
	if (targetKey === null) return false;
	if (skillKey !== targetKey) return false;
	return true;
};

//#endregion
//#region src/plugins/abs/ext/tools/objects/Game_Battler.js
/**
* Gets the gap close target key from this battler's notes, or null if not a gap close target.
* Searches all note sources (actor/enemy, equipment, states) and returns the first key found.
* @returns {string|null} The gap close target key, or null if not present.
*/
Game_Battler.prototype.gapCloseKey = function() {
	for (const note of this.getAllNotes()) {
		const key = RPGManager.getStringFromNoteByRegex(note, J.ABS.EXT.TOOLS.RegExp.GapCloseTarget, true);
		if (key !== null) return key;
	}
	return null;
};
/**
* Whether this battler is immune to gap closing, regardless of the key-matching outcome or
* whether the initiating skill carries <gapCloseAny>. Checked across all note sources so a
* state alone can grant temporary immunity (e.g. a boss phase, a hookshot-only chasm guard).
* @returns {boolean} True if any note source carries the <blockGapClose> tag.
*/
Game_Battler.prototype.isGapCloseBlocked = function() {
	return this.getAllNotes().some((note) => RPGManager.checkForBooleanFromNoteByRegex(note, J.ABS.EXT.TOOLS.RegExp.BlockGapClose));
};
/**
* Collects all skill IDs from the <onGapCloseEnd> tag across all of this battler's note sources.
* Unlike {@link jabsThisOnGapCloseEnd}, this aggregates across actor/enemy, equipment, and states.
* @returns {number[]} All gap-close-end skill IDs sourced from notes, or an empty array if none.
*/
Game_Battler.prototype.gapCloseEndSkillIds = function() {
	const ids = [];
	for (const note of this.getAllNotes()) {
		const found = RPGManager.getArrayFromNotesByRegex(note, J.ABS.EXT.TOOLS.RegExp.GapCloseEnd, true);
		if (found === null) continue;
		ids.push(...found);
	}
	return ids;
};

//#endregion
//#region src/plugins/abs/ext/tools/objects/Game_CharacterBase.js
/**
* Extends {@link Game_CharacterBase.initMembers}.<br/>
* Also initializes our new members.
*/
J.ABS.EXT.TOOLS.Aliased.Game_CharacterBase.set("initMembers", Game_CharacterBase.prototype.initMembers);
Game_CharacterBase.prototype.initMembers = function() {
	J.ABS.EXT.TOOLS.Aliased.Game_CharacterBase.get("initMembers").call(this);
	this.initToolsMembers();
};
Game_CharacterBase.prototype.initToolsMembers = function() {
	/**
	* The over-arching object that contains all properties for this plugin.
	*/
	this._j ||= {};
	/**
	* A grouping of all properties associated with the tools extension.
	*/
	this._j._tools ||= {};
	/**
	* A grouping of all properties associated with the grab and throw tool functionality.
	*/
	this._j._tools._grabThrow ||= {};
	this._j._tools._grabThrow._grab ||= {};
	this._j._tools._grabThrow._grab._enabled = false;
	this._j._tools._grabThrow._grab._wait = new JABS_Timer(0);
	this._j._tools._grabThrow._grab._check = false;
	this._j._tools._grabThrow._throw ||= {};
	this._j._tools._grabThrow._throw._enabled = false;
	this._j._tools._grabThrow._throw._through = false;
	this._j._tools._grabThrow._throw._directionFixAlways = J.ABS.EXT.TOOLS.Metadata.DirectionFixAlways;
	this._j._tools._grabThrow._throw._directionFix = false;
	this._j._tools._grabThrow._throw._range = 0;
	this._j._tools._grabThrow._throw._wait = new JABS_Timer(0);
};
/**
* Gets this character's body where it stands now: the footprint pixel movement collides it with, in tiles.
* <br/>
* A character with a custom hitbox is the rectangle it describes, standing up from its feet; anyone else is
* the square around their own pivot.
* @returns {{left: number, top: number, right: number, bottom: number, width: number, height: number}}
*/
Game_CharacterBase.prototype.getBodyBox = function() {
	const radius = this.getEffectiveRadius();
	return this.getCollisionAabbAt(this.x, this.y, radius);
};
/**
* Determines whether this character could come to rest at a spot a forced move would put it down on.<br/>
* The trip there is not checked, only the landing: the body has to fit clear of solid walls and of anyone
* else's body, and no wall may run through the ground it shares with whatever it was moving toward. That
* last check is what keeps a landing off the far side of a thin wall, where the body would fit perfectly well
* and still never walk back.
* @param {number} x The x coordinate this character would stand at.
* @param {number} y The y coordinate this character would stand at.
* @param {{left: number, top: number, right: number, bottom: number}} reach The ground this character would
*   share with whatever it moved toward, in tiles: its body there, stretched to reach it.
* @returns {boolean} True if this character can land there, false otherwise.
*/
Game_CharacterBase.prototype.canLandAt = function(x, y, reach) {
	const radius = this.getEffectiveRadius();
	const pivotX = x + this.getCollisionPivotX();
	const pivotY = y + this.getCollisionPivotY();
	if (this.isOverlappingSolidTiles(pivotX, pivotY, radius)) return false;
	if (this.isCharacterCollisionAt(x, y, radius)) return false;
	return this.isTerrainOpenWithin(reach);
};
/**
* Determines whether every tile an area covers can be walked between, with no wall separating any two
* neighbors.<br/>
* Thin walls sit on the edges between tiles rather than filling them, so an area can lie entirely on open
* floor and still be split in two; this is the check that notices.
* @param {{left: number, top: number, right: number, bottom: number}} area The area to check, in tiles.
* @returns {boolean} True if no wall runs through the area, false otherwise.
*/
Game_CharacterBase.prototype.isTerrainOpenWithin = function(area) {
	const columns = this.tileSpanOf(area.left, area.right);
	const rows = this.tileSpanOf(area.top, area.bottom);
	const openAcross = rows.every((row) => this.isRowOpenAcross(row, columns));
	if (openAcross === false) return false;
	return columns.every((column) => this.isColumnOpenDown(column, rows));
};
/**
* Gets every tile index a stretch along one axis covers.
* @param {number} low Where the stretch begins, in tiles.
* @param {number} high Where the stretch ends, in tiles.
* @returns {number[]} The tile indices, lowest first.
*/
Game_CharacterBase.prototype.tileSpanOf = function(low, high) {
	const first = Math.floor(low + 1e-6);
	const last = Math.floor(high - 1e-6);
	return Array.from({ length: last - first + 1 }, (_, offset) => first + offset);
};
/**
* Determines whether a row of covered tiles can be walked across, each into its right-hand neighbor.
* @param {number} row The row the tiles sit in.
* @param {number[]} columns The covered columns, lowest first.
* @returns {boolean} True if no wall stands between any two of them, false otherwise.
*/
Game_CharacterBase.prototype.isRowOpenAcross = function(row, columns) {
	const leftHandTiles = columns.slice(0, -1);
	return leftHandTiles.every((column) => this.canPassTerrainOnly(column, row, J.ABS.Directions.RIGHT));
};
/**
* Determines whether a column of covered tiles can be walked down, each into the one below it.
* @param {number} column The column the tiles sit in.
* @param {number[]} rows The covered rows, highest first.
* @returns {boolean} True if no wall stands between any two of them, false otherwise.
*/
Game_CharacterBase.prototype.isColumnOpenDown = function(column, rows) {
	const upperTiles = rows.slice(0, -1);
	return upperTiles.every((row) => this.canPassTerrainOnly(column, row, J.ABS.Directions.DOWN));
};

//#endregion
//#region src/plugins/abs/ext/tools/objects/Game_Event.js
/**
* Gets the gap close target key from this event's comment commands, or null if not a gap close target.
* @returns {string|null} The gap close target key, or null if not present.
*/
Game_Event.prototype.gapCloseKey = function() {
	let foundKey = null;
	this.getValidCommentCommands().forEach((command) => {
		const [comment] = command.parameters;
		const result = J.ABS.EXT.TOOLS.RegExp.GapCloseTarget.exec(comment);
		if (!result) return;
		[, foundKey] = result;
	});
	return foundKey;
};

//#endregion
//#region src/plugins/abs/ext/tools/objects/Game_System.js
/**
* Extends {@link Game_System.initMembers}.<br/>
* Also initializes our new members.
*/
J.ABS.EXT.TOOLS.Aliased.Game_System.set("initMembers", Game_System.prototype.initMembers);
Game_System.prototype.initMembers = function() {
	J.ABS.EXT.TOOLS.Aliased.Game_System.get("initMembers").call(this);
	this.initToolsMembers();
};
Game_System.prototype.initToolsMembers = function() {
	/**
	* The over-arching object that contains all properties for this plugin.
	*/
	this._j ||= {};
	/**
	* A grouping of all properties associated with the tools extension.
	*/
	this._j._tools ||= {};
	/**
	* Whether or not the grab and throw functionality is currently enabled.
	* @type {boolean}
	*/
	this._j._tools._grabThrowEnabled = J.ABS.EXT.TOOLS.Metadata.GrabThrowEnabled;
};
/**
* Gets whether or not grab and throw functionality is enabled.
* @returns {boolean}
*/
Game_System.prototype.isGrabThrowEnabled = function() {
	return this._j._tools._grabThrowEnabled;
};
/**
* Sets whether or not grab and throw functionality is enabled.
* @param {boolean} isEnabled The is enabled driving this step.
*/
Game_System.prototype.setGrabThrowEnabled = function(isEnabled) {
	this._j._tools._grabThrowEnabled = isEnabled;
};
/**
* Toggles whether or not grab and throw functionality is enabled.
*/
Game_System.prototype.toggleGrabThrowEnabled = function() {
	this._j._tools._grabThrowEnabled = !this.isGrabThrowEnabled();
};

//#endregion
//#region src/plugins/abs/ext/tools/registerJabsToolsSaveCodecs.js
/**
* The grab-and-throw wait timers are stopwatches, not state a player would notice resetting, so
* neither of them is written to a savefile - and `JABS_Timer` is deliberately left unregistered so
* that one reaching the encoder is a loud sign a holder was missed rather than a silent write.
*
* The declarations name the three character-like hosts individually because a codec is resolved by
* the exact constructor of the value in front of the encoder. Declaring these on
* `Game_CharacterBase`, where the fields are actually assigned, would describe a type that never
* appears in a savefile by itself and would reach none of the types that do.
*
* `Game_Event` is absent on purpose: everything at `_j` on an event is dropped wholesale by J-Base's
* own event codec, since the engine rebuilds every event at the next map setup.
*
* The cold values reproduce the construction site in `objects/Game_CharacterBase.js` exactly, which
* is why they are expressions rather than remembered numbers - a delay that changes there takes
* effect on the next load rather than being frozen at whatever a save happened to capture.
*/
var jabsToolsTimerTransients = {
	"_j._tools._grabThrow._grab._wait": () => new JABS_Timer(0),
	"_j._tools._grabThrow._throw._wait": () => new JABS_Timer(0)
};
SerializableRegistry.extend(Game_Player, { transients: jabsToolsTimerTransients });
SerializableRegistry.extend(Game_Follower, { transients: jabsToolsTimerTransients });
SerializableRegistry.extend(Game_Vehicle, { transients: jabsToolsTimerTransients });
/**
* Lifts the tools slice out of its hosts and into a section file of its own.
*/
if (J.BASE.EXT.SAVE) {
	SaveSectionRouter.registerNamespace("_tools", "abs-tools");
}

//#endregion
//# sourceMappingURL=J-ABS-Tools.js.map