//region annotations
/*:
 * @target MZ
 * @plugindesc
 * [v1.2.0 CLASS-APT] Shows each class's aptitude learnings in the class scene, and can sell them.
 * @author JE
 * @url https://github.com/je-can-code/rmmz-plugins
 * @base J-Base
 * @base J-Classes
 * @base J-Aptitude
 * @orderAfter J-Base
 * @orderAfter J-Classes
 * @orderAfter J-Aptitude
 * @orderAfter J-Aptitude-Typed
 * @orderAfter J-SkillSlots
 * @orderAfter J-Log
 * @help
 * ============================================================================
 * Please refer to J-Classes-Aptitude's book for more details:
 * https://github.com/je-can-code/rmmz-plugins/blob/main/docs/plugins/class/ext/apt/index.md
 * ============================================================================
 *
 * @param parentConfig
 * @text SETUP
 *
 * @param buy-class-skills
 * @parent parentConfig
 * @type boolean
 * @text Buy Class Skills
 * @desc When ON, classes sell their skills for the AP earned while wearing them, instead of teaching each one as AP fills it.
 * @on Buy
 * @off Earn
 * @default false
 */
//endregion annotations

//#region src/plugins/class/ext/apt/_metadata/_pluginMetadata.js
/**
* The metadata for J-Classes-Aptitude: whether classes sell their skills, rather than teach them as AP is earned.
*/
var J_ClassAptPluginMetadata = class extends PluginMetadata {
	/**
	* Constructor.
	* @param {string} name The name of this plugin.
	* @param {string} version The version of this plugin.
	*/
	constructor(name, version) {
		super(name, version);
	}
	/**
	* Extends {@link #postInitialize}.<br>
	* Includes translation of plugin parameters.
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
		* Whether classes sell their skills for the AP banked with them, rather than teaching each one as AP fills it.
		* Off unless the game turns it on, which leaves classes teaching the way every other aptitude source does.
		* @type {boolean}
		*/
		this.buyClassSkills = this.parsedPluginParameters["buy-class-skills"] === "true";
	}
};

//#endregion
//#region src/plugins/class/ext/apt/_metadata/initialization.js
/**
* The core where all of my extensions live: in the `J` object.
*/
globalThis.J ||= {};
(() => {
	const requiredBaseVersion = "4.5.0";
	const hasBaseRequirement = J.BASE.Helpers.satisfies(J.BASE.Metadata.Version, requiredBaseVersion);
	if (hasBaseRequirement === false) {
		throw new Error(`Either missing J-Base or has a lower version than the required: ${requiredBaseVersion}`);
	}
	const requiredClassesVersion = "1.0.0";
	const hasClassesRequirement = J.BASE.Helpers.satisfies(J.CLASS.Metadata.version.version(), requiredClassesVersion);
	if (hasClassesRequirement === false) {
		throw new Error(`Either missing J-Classes or has a lower version than the required: ${requiredClassesVersion}`);
	}
	const requiredAptitudeVersion = "2.2.0";
	const hasAptitudeRequirement = J.BASE.Helpers.satisfies(J.APT.Metadata.version.version(), requiredAptitudeVersion);
	if (hasAptitudeRequirement === false) {
		throw new Error(`Either missing J-Aptitude or has a lower version than the required: ${requiredAptitudeVersion}`);
	}
})();
/**
* The plugin umbrella that governs all things related to this extension.
*/
J.CLASS.EXT.APT = {};
/**
* The metadata associated with this plugin.
*/
J.CLASS.EXT.APT.Metadata = new J_ClassAptPluginMetadata("J-Classes-Aptitude", "1.2.0");
/**
* A collection of all aliased methods for this plugin.
*/
J.CLASS.EXT.APT.Aliased = {};
J.CLASS.EXT.APT.Aliased.ApManager = new Map();
J.CLASS.EXT.APT.Aliased.Game_Actor = new Map();
J.CLASS.EXT.APT.Aliased.Game_Event = new Map();
J.CLASS.EXT.APT.Aliased.Scene_Classes = new Map();
J.CLASS.EXT.APT.Aliased.Window_AptitudeSourceDetails = new Map();
J.CLASS.EXT.APT.Aliased.Window_ClassList = new Map();
/**
* All regular expressions used by this plugin.
*/
J.CLASS.EXT.APT.RegExp = {};
/**
* Holds an event page back until an actor has mastered a class: learned every skill it teaches, from that class or
* any other. Written in a comment on the page, one condition per tag; a page carrying several waits on all of them.
*
* <pre>
* Structure:
*  <pageClassMasteredCondition:[ACTOR_ID, CLASS_ID]>
*
* Example:
*  <pageClassMasteredCondition:[1, 2]>
*
* Translation:
*  This page is only active once actor 1 has mastered class 2.
* </pre>
* @type {RegExp}
*/
J.CLASS.EXT.APT.RegExp.PageClassMastered = /<pageClassMasteredCondition: ?\[(\d+), ?(\d+)]>/i;
/**
* The classes an actor has to master before a class unlocks for them on its own. Written on the class waiting to
* unlock; a class carrying several tags waits on every class any of them names.
*
* <pre>
* Structure:
*  <needsClasses:[CLASS_IDS]>
*
* Example:
*  <needsClasses:[2, 5]>
*
* Translation:
*  This class unlocks for an actor the moment they have mastered both class 2 and class 5.
* </pre>
* @type {RegExp}
*/
J.CLASS.EXT.APT.RegExp.NeedsClasses = /<needsClasses: ?(\[[\d, ]+])>/i;

//#endregion
//#region src/plugins/class/ext/apt/managers/ClassAptitudeManager.js
/**
* Answers what the class scene asks about a class's aptitude learnings: how many an actor has learned, whether
* they have learned them all and, once classes sell their skills, what each one costs and whether it can be
* bought.
*
* Progress is read per skill rather than per source, the same way J-Aptitude grants it. A skill learned
* from one class counts for every other class that teaches it too, which is also why a class stops handing
* out AP for a skill the moment it is learned anywhere.
*/
var ClassAptitudeManager = class {
	/**
	* The color a mastered class's progress is drawn in: the same green the aptitude ladder marks a learned
	* skill DONE in.
	* @type {number}
	*/
	static MASTERED_COLOR_INDEX = 11;
	/**
	* The color a skill known some other way is drawn in: dimmed, like anything else in the menus that cannot be
	* picked.
	* @type {number}
	*/
	static DIMMED_COLOR_INDEX = 7;
	/**
	* The color a price is drawn in: the menus' own normal color. A skill the class cannot yet afford fades as a
	* whole row instead, so its price keeps this color too.
	* @type {number}
	*/
	static PRICE_COLOR_INDEX = 0;
	/**
	* The digits every amount of AP is padded to, wherever a class's bank or a skill's price is drawn: the class
	* list, the shop, and the purchase confirmation. One width everywhere is what lets them line up as one sum.
	* @type {number}
	*/
	static AP_DIGITS = 6;
	/**
	* The acquisition method every class teaches by once classes sell their skills: bought. The AP a class
	* collects while worn is banked with it, and spent on whichever of its skills the actor chooses.
	* @type {string}
	*/
	static BUY_METHOD = "buy";
	/**
	* The standings an actor can have with a skill a class sells, each read off at the right of its row.
	* - Learned: learned from this class already, however it was paid for.
	* - Known: learned from another source, or known for good some other way, leaving nothing to buy.
	* - Affordable: still for sale, and the class has the AP banked to pay for it.
	* - Unaffordable: still for sale, but the class has yet to bank enough to pay for it.
	* @type {{Learned: string, Known: string, Affordable: string, Unaffordable: string}}
	*/
	static PurchaseStatus = {
		Learned: "learned",
		Known: "known",
		Affordable: "affordable",
		Unaffordable: "unaffordable"
	};
	/**
	* The constructor is not designed to be called.
	* This is a static class.
	*/
	constructor() {
		throw new Error("This is a static class.");
	}
	/**
	* Counts how many of a class's teachables an actor has learned.
	* @param {Game_Actor} actor The actor whose learnings are counted.
	* @param {number} classId The id of the class whose teachables are counted.
	* @returns {number}
	*/
	static learnedCount(actor, classId) {
		const teachables = $dataClasses[classId].aptitudeTeachings;
		const learned = teachables.filter((teachable) => actor.hasLearnedAptitudeSkill(teachable.skillId));
		return learned.length;
	}
	/**
	* Determines whether an actor has learned everything a class teaches.
	*
	* A class that teaches nothing is mastered from the start: mastery means nothing is left to learn, and a class
	* with nothing to learn already has nothing left. So a class waiting on it through `<needsClasses>` is never
	* held back by it.
	* @param {Game_Actor} actor The actor being asked about.
	* @param {number} classId The id of the class being asked about.
	* @returns {boolean}
	*/
	static isMastered(actor, classId) {
		const total = $dataClasses[classId].aptitudeTeachings.length;
		return this.learnedCount(actor, classId) === total;
	}
	/**
	* What a class's row in the class list shows at its right edge.
	*
	* Once classes sell their skills, that is the AP the class has banked, padded the way every amount of AP is.
	* The list then reads like a job list, every class's bank in view at once. A mastered class reads MASTERED
	* instead, since it banks nothing more and has nothing left to spend on, and a class that teaches nothing is
	* mastered from the start. Until classes sell their skills it is how far along the actor is with learning the
	* class. Either way a class still to unlock shows nothing at all.
	* @param {Game_Actor} actor The actor whose classes are listed.
	* @param {number} classId The id of the class the row names.
	* @returns {string}
	*/
	static listRightText(actor, classId) {
		if (this.isBuyingClassSkills() === false) return this.progressText(actor, classId);
		if (this.isBankedApShown(actor, classId) === true) return this.formatAp(actor.classAp(classId));
		if (ClassManager.isClassRevealed(actor, classId) === false) return String.empty;
		return this.masteryText(actor, classId);
	}
	/**
	* An amount of AP as it is drawn: padded with zeros to the width every amount shares.
	* @param {number} ap The amount of AP.
	* @returns {string}
	*/
	static formatAp(ap) {
		return ap.padZero(this.AP_DIGITS);
	}
	/**
	* Determines whether a class's row in the class list shows the AP it has banked: once classes sell their skills,
	* for a class that is showing and still has something left to sell. That is the same rule that decides whether
	* the class banks at all, so a bank is in view exactly while it can still grow and still be spent. A class with
	* nothing left to sell reads MASTERED in its place.
	* @param {Game_Actor} actor The actor whose classes are listed.
	* @param {number} classId The id of the class the row names.
	* @returns {boolean}
	*/
	static isBankedApShown(actor, classId) {
		if (this.isBuyingClassSkills() === false) return false;
		if (ClassManager.isClassRevealed(actor, classId) === false) return false;
		return this.hasSkillsToBuy(actor, classId);
	}
	/**
	* What the class's title in the class scene says beside its name, and what its row in the class list says once
	* classes sell their skills and it has nothing left to sell: MASTERED once the class is mastered, and nothing
	* before then. Mastery is only ever marked here, never counted toward.
	* @param {Game_Actor} actor The actor being shown.
	* @param {number} classId The id of the class being shown.
	* @returns {string}
	*/
	static masteryText(actor, classId) {
		if (this.isMastered(actor, classId) === false) return String.empty;
		return "MASTERED";
	}
	/**
	* The progress drawn at the right edge of a class's row: learned over total while there is still something
	* to learn, MASTERED once there is not, which a class that teaches nothing never had, and nothing at all for a
	* class the actor has yet to unlock.
	* @param {Game_Actor} actor The actor whose progress is shown.
	* @param {number} classId The id of the class whose progress is shown.
	* @returns {string}
	*/
	static progressText(actor, classId) {
		if (ClassManager.isClassRevealed(actor, classId) === false) return String.empty;
		const total = $dataClasses[classId].aptitudeTeachings.length;
		const learned = this.learnedCount(actor, classId);
		if (learned === total) return "MASTERED";
		return `${learned}/${total}`;
	}
	/**
	* The skills a class keeps known and active for as long as it is worn: its `<unslottedSkills>`, each skill
	* once, in database order.
	*
	* The tag belongs to J-SkillSlots, which frees the skills it lists from needing a slot for whoever carries
	* it. On a class, that is everything the class hands out for free- in Chef Adventure, the weapon and armor
	* types it can equip. Without J-SkillSlots there is no such thing as an unslotted skill, so nothing is.
	* @param {number} classId The id of the class being read.
	* @returns {number[]}
	*/
	static alwaysKnownSkillIds(classId) {
		if (!J.SKS) return [];
		const skillIdArrays = RPGManager.getArraysFromNotesByRegex($dataClasses[classId], J.SKS.RegExp.UnslottedSkills);
		const skillIds = new Set(skillIdArrays.flat());
		return [...skillIds].sort((left, right) => left - right);
	}
	/**
	* The classes a class waits on before it unlocks on its own: every id its `<needsClasses>` tags name, or none at
	* all for a class without the tag.
	* @param {number} classId The id of the class being read.
	* @returns {number[]}
	*/
	static neededClassIds(classId) {
		const tagStructure = J.CLASS.EXT.APT.RegExp.NeedsClasses;
		const classIdArrays = RPGManager.getArraysFromNotesByRegex($dataClasses[classId], tagStructure);
		return classIdArrays.flat();
	}
	/**
	* Determines whether a class unlocks by mastery: whether it names any classes to master before it opens.
	* @param {number} classId The id of the class being asked about.
	* @returns {boolean}
	*/
	static isUnlockedByMastery(classId) {
		return this.neededClassIds(classId).length > 0;
	}
	/**
	* Determines whether a class is ready to unlock for an actor by mastery: it names classes to master, the actor
	* may unlock it and has yet to, and every class it names is one the actor has mastered.
	*
	* The actor whose mastery counts is always the one the class would unlock for, so a class set aside through
	* `<unlockableForActors>` only ever waits on what that actor has learned.
	* @param {Game_Actor} actor The actor the class would unlock for.
	* @param {number} classId The id of the class being asked about.
	* @returns {boolean}
	*/
	static isReadyToUnlock(actor, classId) {
		if (this.isUnlockedByMastery(classId) === false) return false;
		if (actor.isClassUnlocked(classId) === true) return false;
		if (ClassManager.canUnlockClass(actor, classId) === false) return false;
		return this.neededClassIds(classId).every((neededClassId) => this.isMastered(actor, neededClassId));
	}
	/**
	* The ids of every class ready to unlock for an actor by mastery, in database order.
	* @param {Game_Actor} actor The actor the classes would unlock for.
	* @returns {number[]}
	*/
	static classIdsReadyToUnlock(actor) {
		return $dataClasses.filter((dataClass) => this.isReadyClassRow(actor, dataClass)).map((dataClass) => dataClass.id);
	}
	/**
	* Determines whether a row of the class table is a class ready to unlock for an actor by mastery.
	* @param {Game_Actor} actor The actor the class would unlock for.
	* @param {RPG_Class|null} dataClass The row being asked about, which is empty at index zero.
	* @returns {boolean}
	*/
	static isReadyClassRow(actor, dataClass) {
		if (dataClass === null) return false;
		return this.isReadyToUnlock(actor, dataClass.id);
	}
	/**
	* Unlocks every class an actor's mastery has just opened, and tells the player about each one.
	*
	* Run whenever the actor learns a skill, the one moment mastery can change. Each unlock is recorded exactly the
	* way an event's `unlock-classes` command records one, so it lasts for good.
	* @param {Game_Actor} actor The actor whose classes may have opened.
	*/
	static unlockMasteredClasses(actor) {
		const classIds = this.classIdsReadyToUnlock(actor);
		classIds.forEach((classId) => {
			actor.unlockClass(classId);
			this.announceUnlock(actor, classId);
		});
	}
	/**
	* Announces in the dia log that a class unlocked for an actor, wearing the actor's face.
	*
	* A class bought into mastery opens while the class scene is up, so the log is waiting on the map once the
	* player steps back out of the menu.
	* @param {Game_Actor} actor The actor the class unlocked for.
	* @param {number} classId The id of the class that unlocked.
	*/
	static announceUnlock(actor, classId) {
		if (!J.LOG) return;
		const className = $dataClasses[classId].name;
		const line = `\\C[1]${actor.name()}\\C[0] unlocked the \\C[1]${className}\\C[0] class.`;
		const log = new DiaLogBuilder().addLine(line).setFaceName(actor.faceName()).setFaceIndex(actor.faceIndex()).build();
		$mapLogs.dialog.addLog(log);
	}
	/**
	* Determines whether classes sell their skills, rather than teaching each one as AP fills it.
	* @returns {boolean}
	*/
	static isBuyingClassSkills() {
		return J.CLASS.EXT.APT.Metadata.buyClassSkills;
	}
	/**
	* Determines whether an aptitude source's key names a class.
	* @param {string} sourceKey The stable key of an aptitude source.
	* @returns {boolean}
	*/
	static isClassSourceKey(sourceKey) {
		const { types } = ApManager.parseKey(sourceKey);
		return types[types.length - 1] === "class";
	}
	/**
	* Determines whether this plugin claims an aptitude source for buying- which, once classes sell their skills,
	* is every class, and nothing else.
	* @param {string} sourceKey The stable key of an aptitude source.
	* @returns {boolean}
	*/
	static isClaimedForBuying(sourceKey) {
		if (this.isBuyingClassSkills() === false) return false;
		return this.isClassSourceKey(sourceKey);
	}
	/**
	* Determines whether an aptitude source is a class the actor buys from: a class whose acquisition method, once
	* every extension has had its say, is buying.
	*
	* This is what banking and drawing go by, rather than the claim alone. An extension that claims a class for some
	* method of its own after this one is respected, and a source another extension sells has no class bank to pay
	* into.
	* @param {Game_Actor} actor The actor the source teaches.
	* @param {string} sourceKey The stable key of an aptitude source.
	* @returns {boolean}
	*/
	static isBoughtClassSource(actor, sourceKey) {
		if (this.isClassSourceKey(sourceKey) === false) return false;
		return ApManager.acquisitionMethod(actor, sourceKey) === this.BUY_METHOD;
	}
	/**
	* The stable key J-Aptitude knows a class by, as an aptitude source.
	* @param {number} classId The id of the class.
	* @returns {string}
	*/
	static classSourceKey(classId) {
		return ApManager.deriveKey($dataClasses[classId]);
	}
	/**
	* Determines whether the player can move across into a class's ladder to buy from it. That takes a class
	* whose details are showing at all, and one that teaches something to rest the cursor on.
	* @param {Game_Actor} actor The actor whose classes are shown.
	* @param {number} classId The id of the highlighted class.
	* @returns {boolean}
	*/
	static canBrowseSkills(actor, classId) {
		if (ClassManager.isClassRevealed(actor, classId) === false) return false;
		return $dataClasses[classId].aptitudeTeachings.length > 0;
	}
	/**
	* Determines whether an actor still has a skill to learn: one they have neither learned through any aptitude
	* nor come to know for good some other way.
	* @param {Game_Actor} actor The actor being asked about.
	* @param {number} skillId The id of the skill being asked about.
	* @returns {boolean}
	*/
	static isStillToLearn(actor, skillId) {
		if (actor.hasLearnedAptitudeSkill(skillId) === true) return false;
		return ApManager.isSkillKnownForGood(actor, skillId) === false;
	}
	/**
	* Determines whether a class still has anything to sell an actor. A class with nothing left stops banking AP,
	* the same way an earned source stops collecting once its whole ladder is learned.
	*
	* Always read from everything the class teaches, never from whatever subset an award happened to be handed-
	* typed AP's own routing hands a source only the skills of one kind.
	* @param {Game_Actor} actor The actor whose standing is read.
	* @param {number} classId The id of the class being asked about.
	* @returns {boolean}
	*/
	static hasSkillsToBuy(actor, classId) {
		return $dataClasses[classId].aptitudeTeachings.some((teachable) => this.isStillToLearn(actor, teachable.skillId));
	}
	/**
	* Determines whether an actor learned a skill from this very class- bought from it, or earned in it before
	* classes sold their skills.
	* @param {Game_Actor} actor The actor being asked about.
	* @param {number} classId The id of the class being asked about.
	* @param {number} skillId The id of the skill being asked about.
	* @returns {boolean}
	*/
	static isLearnedFromClass(actor, classId, skillId) {
		if (actor.hasLearnedAptitudeSkill(skillId) === false) return false;
		const learnedFrom = actor.getAptitudeSkill(skillId).learnedFrom();
		return learnedFrom === this.classSourceKey(classId);
	}
	/**
	* An actor's standing with one skill a class sells: learned from it already, known some other way, or still
	* for sale- and if so, whether the class has banked enough to pay for it.
	*
	* A skill the class lends while worn, through `<unslottedSkills>`, is for sale like any other. The lend lasts
	* only as long as the class is worn, so buying the skill is what keeps it once the class is set aside- the very
	* reason a class teaches a skill it already lends. A lend never counts as knowing a skill for good, so it never
	* reads as KNOWN either.
	* @param {Game_Actor} actor The actor whose standing is read.
	* @param {number} classId The id of the class selling the skill.
	* @param {AptitudeTeachable} teachable The skill on the class's ladder.
	* @returns {string} One of {@link ClassAptitudeManager.PurchaseStatus}.
	*/
	static purchaseStatus(actor, classId, teachable) {
		const { skillId, requiredAp } = teachable;
		if (this.isLearnedFromClass(actor, classId, skillId) === true) return this.PurchaseStatus.Learned;
		if (this.isStillToLearn(actor, skillId) === false) return this.PurchaseStatus.Known;
		if (actor.classAp(classId) >= requiredAp) return this.PurchaseStatus.Affordable;
		return this.PurchaseStatus.Unaffordable;
	}
	/**
	* What a skill's row reads at its right edge in a class that sells its skills: DONE once it was learned there,
	* KNOWN once it is known some other way, and otherwise its price, under the Cost column.
	* @param {string} status The actor's standing with the skill, one of {@link ClassAptitudeManager.PurchaseStatus}.
	* @param {AptitudeTeachable} teachable The skill on the class's ladder.
	* @returns {string}
	*/
	static purchaseStatusText(status, teachable) {
		switch (status) {
			case this.PurchaseStatus.Learned: return "DONE";
			case this.PurchaseStatus.Known: return "KNOWN";
			default: return this.formatAp(teachable.requiredAp);
		}
	}
	/**
	* The color a skill's row reads in at its right edge: green once it was learned there, dimmed once it is known
	* some other way, and otherwise the price's own color.
	* @param {string} status The actor's standing with the skill, one of {@link ClassAptitudeManager.PurchaseStatus}.
	* @returns {number}
	*/
	static purchaseStatusColorIndex(status) {
		switch (status) {
			case this.PurchaseStatus.Learned: return this.MASTERED_COLOR_INDEX;
			case this.PurchaseStatus.Known: return this.DIMMED_COLOR_INDEX;
			default: return this.PRICE_COLOR_INDEX;
		}
	}
	/**
	* Determines whether a standing is read off as a price: a skill still for sale, affordable or not. A price is
	* drawn like every other amount of AP, with its padding's zeros dimmed.
	* @param {string} status The actor's standing with the skill, one of {@link ClassAptitudeManager.PurchaseStatus}.
	* @returns {boolean}
	*/
	static isPriceStatus(status) {
		return status === this.PurchaseStatus.Affordable || status === this.PurchaseStatus.Unaffordable;
	}
	/**
	* Determines whether a skill's whole row fades: one a class sells but has yet to bank enough to pay for, the way
	* a shop shows what can't be bought yet.
	* @param {Game_Actor} actor The actor whose standing is read.
	* @param {string} sourceKey The stable key of the source whose ladder the row is on.
	* @param {AptitudeTeachable} teachable The skill on the ladder.
	* @returns {boolean}
	*/
	static isFadedTeachable(actor, sourceKey, teachable) {
		if (this.isBoughtClassSource(actor, sourceKey) === false) return false;
		const { id: classId } = ApManager.parseKey(sourceKey);
		return this.purchaseStatus(actor, classId, teachable) === this.PurchaseStatus.Unaffordable;
	}
	/**
	* Determines whether an actor can buy a skill from a class right now. The class has to be bought from, the
	* skill has to still be for sale, and the class has to have banked enough to pay for it.
	* @param {Game_Actor} actor The actor buying.
	* @param {number} classId The id of the class selling the skill.
	* @param {AptitudeTeachable} teachable The skill on the class's ladder.
	* @returns {boolean}
	*/
	static canBuyTeachable(actor, classId, teachable) {
		const sourceKey = this.classSourceKey(classId);
		if (this.isBoughtClassSource(actor, sourceKey) === false) return false;
		return this.purchaseStatus(actor, classId, teachable) === this.PurchaseStatus.Affordable;
	}
	/**
	* What the purchase confirmation lays out for a skill: the class and the skill, the AP the class has banked,
	* the skill's price, and what the bank is left with once it is paid.
	* @param {Game_Actor} actor The actor buying.
	* @param {number} classId The id of the class selling the skill.
	* @param {AptitudeTeachable} teachable The skill on the class's ladder.
	* @returns {{className: string, skill: RPG_Skill, balance: number, price: number, remaining: number}}
	*/
	static purchaseSummary(actor, classId, teachable) {
		const balance = actor.classAp(classId);
		const price = teachable.requiredAp;
		return {
			className: $dataClasses[classId].name,
			skill: actor.skill(teachable.skillId),
			balance,
			price,
			remaining: balance - price
		};
	}
	/**
	* Buys a skill from a class: the class's bank pays its price, and the actor learns it for good.
	*
	* A purchase the actor cannot make right now simply does not happen, so a bank can never be spent below
	* zero. Once paid for, the skill is learned through the very same call an earned skill is, so the class
	* counts toward mastery and anything watching for learned skills hears about it.
	* @param {Game_Actor} actor The actor buying.
	* @param {number} classId The id of the class selling the skill.
	* @param {AptitudeTeachable} teachable The skill on the class's ladder.
	*/
	static buyTeachable(actor, classId, teachable) {
		if (this.canBuyTeachable(actor, classId, teachable) === false) return;
		const balance = actor.classAp(classId) - teachable.requiredAp;
		actor.setClassAp(classId, balance);
		const sourceKey = this.classSourceKey(classId);
		ApManager.learnFromSource(actor, sourceKey, teachable.skillId);
	}
	/**
	* Banks AP a class collected while worn, toward buying its skills.
	*
	* A class with nothing left to sell banks nothing more, the way an earned source stops collecting once its
	* ladder is learned. AP taken away, through a plugin command removing AP, can empty a bank but never leave it
	* owing.
	* @param {Game_Actor} actor The actor wearing the class.
	* @param {string} sourceKey The stable key of the class, as an aptitude source.
	* @param {number} amount The AP collected, or taken away when negative.
	*/
	static bankAp(actor, sourceKey, amount) {
		const { id: classId } = ApManager.parseKey(sourceKey);
		if (this.hasSkillsToBuy(actor, classId) === false) return;
		const balance = Math.max(0, actor.classAp(classId) + amount);
		actor.setClassAp(classId, balance);
	}
};

//#endregion
//#region src/plugins/class/ext/apt/managers/ApManager.js
/**
* Extends {@link ApManager.acquisitionMethod}.<br/>
* Claims every class for buying, once classes sell their skills.
* @param {Game_Actor} actor The actor the source teaches.
* @param {string} sourceKey The stable key of the source being asked about.
* @returns {string}
*/
J.CLASS.EXT.APT.Aliased.ApManager.set("acquisitionMethod", ApManager.acquisitionMethod);
ApManager.acquisitionMethod = function(actor, sourceKey) {
	const method = J.CLASS.EXT.APT.Aliased.ApManager.get("acquisitionMethod").call(this, actor, sourceKey);
	if (ClassAptitudeManager.isClaimedForBuying(sourceKey) === true) return ClassAptitudeManager.BUY_METHOD;
	return method;
};
/**
* Extends {@link ApManager.applyApToSource}.<br/>
* Also banks the AP a class selling its skills collects, toward buying them.
*
* J-Aptitude leaves a bought source untouched, since it only fills the skills of a source that is earned. This
* is the one place every award reaches a source, plain AP and typed AP's untyped share alike, so it is where a
* class's bank is paid into.
* @param {Game_Actor} actor The actor gaining AP.
* @param {string} sourceKey The stable key for this source.
* @param {AptitudeTeachable[]} teachables The skills this source teaches.
* @param {number} amount The AP awarded for this tick.
* @param {string} cause The cause string for debugging/toasts.
*/
J.CLASS.EXT.APT.Aliased.ApManager.set("applyApToSource", ApManager.applyApToSource);
ApManager.applyApToSource = function(actor, sourceKey, teachables, amount, cause) {
	J.CLASS.EXT.APT.Aliased.ApManager.get("applyApToSource").call(this, actor, sourceKey, teachables, amount, cause);
	if (ClassAptitudeManager.isBoughtClassSource(actor, sourceKey) === false) return;
	ClassAptitudeManager.bankAp(actor, sourceKey, amount);
};
/**
* Extends {@link ApManager.learnFromSource}.<br/>
* Also unlocks any class the skill just learned has opened through `<needsClasses>`, and asks the map to look at
* its event pages again, since the skill may have finished a class.
*
* Every skill an aptitude teaches is learned through here, earned and bought alike, so it is the one place a
* class's mastery can change. A class waiting on that mastery would otherwise stay locked, and a page waiting on
* it with `<pageClassMasteredCondition>` would sit unnoticed until something unrelated, like a switch, happened to
* refresh the map.
* @param {Game_Actor} actor The actor learning the skill.
* @param {string} sourceKey The stable key of the source teaching it.
* @param {number} skillId The id of the skill being learned.
*/
J.CLASS.EXT.APT.Aliased.ApManager.set("learnFromSource", ApManager.learnFromSource);
ApManager.learnFromSource = function(actor, sourceKey, skillId) {
	J.CLASS.EXT.APT.Aliased.ApManager.get("learnFromSource").call(this, actor, sourceKey, skillId);
	ClassAptitudeManager.unlockMasteredClasses(actor);
	$gameMap.requestRefresh();
};

//#endregion
//#region src/plugins/class/ext/apt/objects/Game_Actor.js
/**
* Extends {@link #initClassMembers}.<br/>
* Also initializes the AP each class banks toward buying its skills.
*/
J.CLASS.EXT.APT.Aliased.Game_Actor.set("initClassMembers", Game_Actor.prototype.initClassMembers);
Game_Actor.prototype.initClassMembers = function() {
	J.CLASS.EXT.APT.Aliased.Game_Actor.get("initClassMembers").call(this);
	/**
	* The AP each class has banked for this actor toward buying its skills, keyed by class id.
	*
	* Only ever filled while classes sell their skills. A class banks the AP the actor earns while wearing it, so
	* each balance is time spent in that class, waiting to be spent on what it teaches. A class with nothing
	* banked yet has no entry at all.
	* @type {Record<number, number>}
	*/
	this._j._class._classAp = {};
};
/**
* Gets the AP the given class has banked for this actor.
*
* Here for events to ask by script too- a trainer can check `$gameActors.actor(1).classAp(4) >= 500` in a
* conditional branch before offering something.
* @param {number} classId The id of the class whose AP is read.
* @returns {number}
*/
Game_Actor.prototype.classAp = function(classId) {
	return this._j._class._classAp[classId] ?? 0;
};
/**
* Sets the AP the given class has banked for this actor.
* @param {number} classId The id of the class whose AP is set.
* @param {number} ap The AP the class now has banked.
*/
Game_Actor.prototype.setClassAp = function(classId, ap) {
	this._j._class._classAp[classId] = ap;
};
/**
* Determines whether this actor has learned everything the given class teaches.
*
* Here for events to ask by script- a trainer offering a class's next step checks this first, as
* `$gameActors.actor(1).isClassMastered(2)` in a conditional branch.
* @param {number} classId The id of the class being asked about.
* @returns {boolean}
*/
Game_Actor.prototype.isClassMastered = function(classId) {
	return ClassAptitudeManager.isMastered(this, classId);
};

//#endregion
//#region src/plugins/class/ext/apt/objects/Game_Event.js
/**
* Extends {@link meetsConditions}.<br/>
* Also holds a page back until every class mastery it names has happened.
*
* This is how an event notices a class being mastered without watching for it: a page tagged with
* `<pageClassMasteredCondition>` simply is not the event's page until the actor has learned everything the class
* teaches, and the map looks at its pages again whenever a skill is learned.
* @param {RPG_MapEventPage} page The page whose conditions are being checked.
* @returns {boolean}
*/
J.CLASS.EXT.APT.Aliased.Game_Event.set("meetsConditions", Game_Event.prototype.meetsConditions);
Game_Event.prototype.meetsConditions = function(page) {
	const metOtherPageConditions = J.CLASS.EXT.APT.Aliased.Game_Event.get("meetsConditions").call(this, page);
	if (metOtherPageConditions === false) return false;
	const commentCommandList = Game_Event.getValidCommentCommandsFromPage(page);
	return commentCommandList.filter(Game_Event.isClassMasteredComment).every(Game_Event.isClassMasteredCommentMet);
};
/**
* Determines whether a comment command carries a class mastery page condition.
* @param {RPG_EventListCommand} command The comment command being checked.
* @returns {boolean}
*/
Game_Event.isClassMasteredComment = function(command) {
	const [comment] = command.parameters;
	return J.CLASS.EXT.APT.RegExp.PageClassMastered.test(comment);
};
/**
* Determines whether the actor a mastery comment names has mastered the class it names.
*
* An actor or class the database lacks stops the game with an error rather than quietly keeping the page hidden
* forever, since a tag naming one is a mistake in the event.
* @param {RPG_EventListCommand} command A comment command already known to carry the tag.
* @returns {boolean}
*/
Game_Event.isClassMasteredCommentMet = function(command) {
	const [comment] = command.parameters;
	const [, actorId, classId] = J.CLASS.EXT.APT.RegExp.PageClassMastered.exec(comment);
	const actor = $gameActors.actor(Number(actorId));
	return actor.isClassMastered(Number(classId));
};

//#endregion
//#region src/plugins/class/ext/apt/windows/Window_AptitudeSourceDetails.js
/**
* Extends {@link #drawTeachable}.<br/>
* Also fades the whole row of a skill a class sells but has yet to bank enough to pay for, the way a shop shows
* what can't be bought yet.
*
* Extended on J-Aptitude's own window rather than the class scene's, so the aptitude scene reads a class bought
* from the same way the class scene does.
* @param {AptitudeTeachable} teachable The teachable to render.
*/
J.CLASS.EXT.APT.Aliased.Window_AptitudeSourceDetails.set("drawTeachable", Window_AptitudeSourceDetails.prototype.drawTeachable);
Window_AptitudeSourceDetails.prototype.drawTeachable = function(teachable) {
	const sourceKey = ApManager.deriveKey(this.source());
	const isFaded = ClassAptitudeManager.isFadedTeachable(this.actor(), sourceKey, teachable);
	this.changePaintOpacity(isFaded === false);
	J.CLASS.EXT.APT.Aliased.Window_AptitudeSourceDetails.get("drawTeachable").call(this, teachable);
	this.changePaintOpacity(true);
};
/**
* Extends {@link #drawTeachableProgress}.<br/>
* Draws a skill on the ladder of a class bought from as something to buy: DONE, KNOWN or its price under the
* Cost column. There is no gauge, since nothing fills toward a skill paid for outright.
* @param {AptitudeTeachable} teachable The teachable whose progress is drawn.
* @param {string} sourceKey The stable key of the source being displayed.
*/
J.CLASS.EXT.APT.Aliased.Window_AptitudeSourceDetails.set("drawTeachableProgress", Window_AptitudeSourceDetails.prototype.drawTeachableProgress);
Window_AptitudeSourceDetails.prototype.drawTeachableProgress = function(teachable, sourceKey) {
	if (ClassAptitudeManager.isBoughtClassSource(this.actor(), sourceKey) === false) {
		J.CLASS.EXT.APT.Aliased.Window_AptitudeSourceDetails.get("drawTeachableProgress").call(this, teachable, sourceKey);
		return;
	}
	const { id: classId } = ApManager.parseKey(sourceKey);
	const status = ClassAptitudeManager.purchaseStatus(this.actor(), classId, teachable);
	const text = ClassAptitudeManager.purchaseStatusText(status, teachable);
	const colorIndex = ClassAptitudeManager.purchaseStatusColorIndex(status);
	const right = this.purchaseStatusRight();
	if (ClassAptitudeManager.isPriceStatus(status) === true) {
		this.drawStyledPaddedValue(0, this.nextY(), text, right, 8, colorIndex);
		return;
	}
	this.changeTextColor(ColorManager.textColor(colorIndex));
	this.drawText(text, 0, this.nextY(), right, Window_Base.TextAlignments.Right);
};
/**
* Extends {@link #drawSkillsTitle}.<br/>
* Titles the ladder of a class bought from as a shop: what is for sale on the left, what it costs on the right
* beside AP's own icon, and a rule beneath them across the ladder's whole width.
*
* The rule is drawn three pixels tall, as the parameters beside the class scene's ladder rule off their own
* title, which is what leaves room for its line inside the frame drawn around it.
* @param {string} sourceKey The stable key of the source being displayed.
* @param {number} y The title line's y coordinate.
*/
J.CLASS.EXT.APT.Aliased.Window_AptitudeSourceDetails.set("drawSkillsTitle", Window_AptitudeSourceDetails.prototype.drawSkillsTitle);
Window_AptitudeSourceDetails.prototype.drawSkillsTitle = function(sourceKey, y) {
	if (ClassAptitudeManager.isBoughtClassSource(this.actor(), sourceKey) === false) {
		J.CLASS.EXT.APT.Aliased.Window_AptitudeSourceDetails.get("drawSkillsTitle").call(this, sourceKey, y);
		return;
	}
	const left = this.contentLeft();
	const right = this.purchaseStatusRight();
	this.changeTextColor(ColorManager.systemColor());
	this.drawText("Skill", left, y, right - left, Window_Base.TextAlignments.Left);
	this.drawText("Cost", 0, y, right, Window_Base.TextAlignments.Right);
	const iconX = right - this.textWidth("Cost") - ImageManager.iconWidth - 4;
	this.drawIcon(IconManager.apPoints(), iconX, y + 2);
	const ruleY = y + this.lineHeight() - 3;
	this.drawHorizontalLine(left, ruleY, right - left, 3);
};
/**
* The x a class's prices end at, right-aligned against it. That is where the earned ladder's gauges end, since a
* skill paid for outright has no gauge of its own.
* @returns {number}
*/
Window_AptitudeSourceDetails.prototype.purchaseStatusRight = function() {
	return this.teachableGaugeX() + this.gaugeWidth();
};

//#endregion
//#region src/plugins/class/ext/apt/windows/Window_ClassLearnings.js
/**
* The window beside the class's parameters: what the highlighted class keeps known while it is worn, then
* every skill it teaches, and how far along the actor is with each.
*
* This is J-Aptitude's own source-details window pointed at a class, so the ladder, the DONE and KNOWN marks,
* the progress gauges and the typed-AP badge all read exactly as they do in the aptitude scene. Progress is
* kept per source whether or not that source is worn, which is what lets a class the actor has set aside
* still show how far along they got.
*
* Once classes sell their skills, the ladder is a shop. Every skill the class teaches carries its price, even one
* it already keeps known while worn, since buying is what keeps a skill once the class is set aside. The scene can
* move the player across into it to pick a skill to buy, and what the class has banked to spend shows beside its
* name in the class list.
*/
var Window_ClassLearnings = class extends Window_AptitudeSourceDetails {
	/**
	* Constructor.
	* @param {Rectangle} rect The rectangle to draw the window in.
	*/
	constructor(rect) {
		super(rect);
	}
	/**
	* Points this window at an actor and one of their classes, and redraws it.
	* @param {Game_Actor} actor The actor whose progress is shown.
	* @param {number} classId The id of the class whose learnings are shown.
	*/
	showClass(actor, classId) {
		this.setActor(actor);
		const dataClass = $dataClasses[classId];
		if (this.source() === dataClass) {
			this.refresh();
			return;
		}
		this.setSource(dataClass);
	}
	/**
	* Extends {@link Window_AptitudeSourceDetails#itemRect}.<br/>
	* Trims the cursor to the ladder's own columns, so it spans what the rule above the rows spans, with a little air
	* either side.
	* @param {number} index The index of the row.
	* @returns {Rectangle}
	*/
	itemRect(index) {
		const rect = super.itemRect(index);
		const air = Math.floor(this.itemPadding() / 2);
		rect.x = this.contentLeft() - air;
		rect.width = this.purchaseStatusRight() + air - rect.x;
		return rect;
	}
	/**
	* Overrides {@link Window_Selectable#isCurrentItemEnabled}.<br/>
	* Lets a skill be confirmed only when the class can sell it right now, so anything else buzzes.
	* @returns {boolean}
	*/
	isCurrentItemEnabled() {
		const { id: classId } = this.source();
		const teachable = this.currentTeachable();
		return ClassAptitudeManager.canBuyTeachable(this.actor(), classId, teachable);
	}
	/**
	* Overrides {@link Window_AptitudeSourceDetails#drawHeader}.<br/>
	* Draws the class's title, then what it keeps known for as long as it is worn, above the skills it teaches.
	*
	* The source's own header is left out, since its description of a class assumes it is the one being worn,
	* which here it often is not.
	*/
	drawHeader() {
		this.drawClassTitle();
		this.drawAlwaysKnown();
	}
	/**
	* Draws the class's title: its icon and name, and MASTERED at the right edge once everything it teaches is
	* learned.
	*/
	drawClassTitle() {
		const dataClass = this.source();
		const left = this.contentLeft();
		const y = this.nextY();
		const iconIndex = ClassManager.classIconIndex(dataClass);
		this.drawTextEx(`\\I[${iconIndex}]${dataClass.name}`, left, y, this.contentsWidth());
		const masteryText = ClassAptitudeManager.masteryText(this.actor(), dataClass.id);
		this.changeTextColor(ColorManager.textColor(ClassAptitudeManager.MASTERED_COLOR_INDEX));
		this.drawText(masteryText, 0, y, this.purchaseStatusRight(), Window_Base.TextAlignments.Right);
		const quarterLine = Math.floor(this.lineHeight() / 4);
		this.setNextY(y + this.lineHeight() + quarterLine);
	}
	/**
	* Draws what the class keeps known for as long as it is worn, under a title of its own. A class keeping nothing
	* known draws nothing, leaving the ladder right beneath the class's title.
	*/
	drawAlwaysKnown() {
		const skillIds = ClassAptitudeManager.alwaysKnownSkillIds(this.source().id);
		if (skillIds.length === 0) return;
		const left = this.contentLeft();
		const titleY = this.nextY();
		this.drawTextEx("\\C[16]Always known\\C[0]", left, titleY, this.contentsWidth());
		skillIds.forEach((skillId, index) => {
			const skill = this.actor().skill(skillId);
			const rowY = titleY + (index + 1) * this.lineHeight();
			this.drawTextEx(`\\I[${skill.iconIndex}]${skill.name}`, left, rowY, this.contentsWidth());
		});
		const afterRows = titleY + (skillIds.length + 1) * this.lineHeight();
		this.setNextY(afterRows + Math.floor(this.lineHeight() / 2));
	}
	/**
	* Overrides {@link Window_AptitudeSourceDetails#contentLeft}.<br/>
	* Starts every row the class scene's shared inset in from the left edge, as the parameters beside it do.
	* @returns {number}
	*/
	contentLeft() {
		return ClassSceneLayout.contentInset(this);
	}
	/**
	* Overrides {@link Window_AptitudeSourceDetails#teachableGaugeX}.<br/>
	* Anchors each gauge against the right side, the class scene's shared inset in from the edge.
	*
	* J-Aptitude spaces the ladder for the full width of its own scene. Beside the class's parameters this
	* window has about half that, so the gauge moves to the side and leaves a skill's name the rest of the row.
	* @returns {number}
	*/
	teachableGaugeX() {
		const right = this.contentsWidth() - ClassSceneLayout.contentInset(this);
		return right - this.gaugeWidth();
	}
	/**
	* Overrides {@link Window_AptitudeSourceDetails#gaugeWidth}.<br/>
	* Shortens the gauges, so the longest skill names still clear their numbers inside the inset.
	* @returns {number}
	*/
	gaugeWidth() {
		return 120;
	}
	/**
	* Overrides {@link Window_AptitudeSourceDetails#teachableStatusRight}.<br/>
	* Ends each teachable's status just short of its gauge.
	* @returns {number}
	*/
	teachableStatusRight() {
		return this.teachableGaugeX() - this.itemPadding();
	}
	/**
	* Overrides {@link Window_Base#lineHeight}.<br/>
	* Spaces rows the way the parameters beside it are spaced, which is also what lets the longest ladders
	* fit in the window at all.
	* @returns {number}
	*/
	lineHeight() {
		return ClassSceneLayout.ROW_HEIGHT;
	}
	/**
	* Overrides {@link Window_Base#resetFontSize}.<br/>
	* Draws everything in this window a step smaller than the menus' own type, to suit its shorter rows.
	*
	* Nearly everything here is drawn with text codes, and drawing text codes resets the font first, so the
	* smaller size belongs in the reset itself rather than being applied row by row.
	*/
	resetFontSize() {
		this.contents.fontSize = $gameSystem.mainFontSize() - ClassSceneLayout.ROW_FONT_REDUCTION;
	}
};

//#endregion
//#region src/plugins/class/ext/apt/windows/Window_ClassList.js
/**
* Extends {@link #classRightText}.<br/>
* Also shows each class's banked AP once classes sell their skills, and how much of each the actor has learned
* until then.
* @param {RPG_Class} dataClass The class the row names.
* @returns {string}
*/
J.CLASS.EXT.APT.Aliased.Window_ClassList.set("classRightText", Window_ClassList.prototype.classRightText);
Window_ClassList.prototype.classRightText = function(dataClass) {
	const original = J.CLASS.EXT.APT.Aliased.Window_ClassList.get("classRightText").call(this, dataClass);
	const rightText = ClassAptitudeManager.listRightText(this.actor(), dataClass.id);
	if (rightText === String.empty) return original;
	return rightText;
};
/**
* Extends {@link #classRightColorIndex}.<br/>
* Also marks a class the actor has learned everything from.
* @param {RPG_Class} dataClass The class the row names.
* @returns {number}
*/
J.CLASS.EXT.APT.Aliased.Window_ClassList.set("classRightColorIndex", Window_ClassList.prototype.classRightColorIndex);
Window_ClassList.prototype.classRightColorIndex = function(dataClass) {
	const original = J.CLASS.EXT.APT.Aliased.Window_ClassList.get("classRightColorIndex").call(this, dataClass);
	if (ClassAptitudeManager.isMastered(this.actor(), dataClass.id) === false) return original;
	return ClassAptitudeManager.MASTERED_COLOR_INDEX;
};
/**
* Extends {@link #drawCommandRightText}.<br/>
* Draws a class's banked AP the way the SDP draws its points, once classes sell their skills: padded to a fixed
* width, its padding's zeros dimmed so the amount itself stands out.
* @param {number} index The index of the command whose right text is drawn.
* @param {string} rightText The right text to draw.
* @param {number} x The x the right text starts at.
* @param {number} y The y the right text is drawn at.
* @param {number} width The width measured for the right text.
*/
J.CLASS.EXT.APT.Aliased.Window_ClassList.set("drawCommandRightText", Window_ClassList.prototype.drawCommandRightText);
Window_ClassList.prototype.drawCommandRightText = function(index, rightText, x, y, width) {
	const { ext: dataClass } = this.commandEntryAt(index);
	if (ClassAptitudeManager.isBankedApShown(this.actor(), dataClass.id) === false) {
		J.CLASS.EXT.APT.Aliased.Window_ClassList.get("drawCommandRightText").call(this, index, rightText, x, y, width);
		return;
	}
	this.drawStyledPaddedValue(x, y, rightText, width, 8, 0);
};

//#endregion
//#region src/plugins/class/ext/apt/windows/Window_ClassSkillPurchase.js
/**
* The window asking whether to buy a skill from a class. It lays out what the skill is, what the class has
* banked, what the skill costs and what the bank is left with, above the choice to learn it or not.
*
* Laid out like the SDP's own confirmation, so buying from a class reads the way spending SDP points does. The
* skill's name is drawn above the commands rather than as one of them. A command's label is drawn through text
* codes inside a single row, where a long name would wrap and stack over itself.
*/
var Window_ClassSkillPurchase = class Window_ClassSkillPurchase extends Window_Command {
	/**
	* The symbol the command confirming a purchase carries, which the scene answers by buying the skill.
	* @type {string}
	*/
	static LEARN_SYMBOL = "learn";
	/**
	* The icon the command confirming a purchase wears: the same one the SDP's confirmation upgrades a panel with.
	* @type {number}
	*/
	static LEARN_ICON_INDEX = 91;
	/**
	* The icon the command declining a purchase wears: the same one the SDP's confirmation cancels with.
	* @type {number}
	*/
	static CANCEL_ICON_INDEX = 90;
	/**
	* The color the price is drawn in, as the SDP's confirmation draws a cost: the amount being taken away.
	* @type {number}
	*/
	static PRICE_COLOR_INDEX = 18;
	/**
	* Constructor.
	* @param {Rectangle} rect The rectangle to draw the window in.
	*/
	constructor(rect) {
		super(rect);
		this.opacity = 255;
		this.contentsBack.opacity = 255;
		this.contents.opacity = 255;
	}
	/**
	* Initializes all members of this window.
	*/
	initMembers() {
		/**
		* What the purchase being confirmed comes to, or null before any purchase has been asked about.
		* @type {{className: string, skill: RPG_Skill, balance: number, price: number, remaining: number}|null}
		*/
		this._summary = null;
	}
	/**
	* Gets what the purchase being confirmed comes to.
	* @returns {{className: string, skill: RPG_Skill, balance: number, price: number, remaining: number}|null} The
	* purchase, or null before any purchase has been asked about.
	*/
	summary() {
		return this._summary;
	}
	/**
	* Sets what the purchase being confirmed comes to, and redraws the window to lay it out.
	* @param {{className: string, skill: RPG_Skill, balance: number, price: number, remaining: number}} summary The
	* purchase to confirm.
	*/
	setSummary(summary) {
		this._summary = summary;
		this.refresh();
	}
	/**
	* Overrides {@link Window_Base#updateBackOpacity}.<br/>
	* Keeps the background solid, the same as the window drawn over it.
	*/
	updateBackOpacity() {
		this.backOpacity = 255;
	}
	/**
	* Overrides {@link Window_Selectable#maxCols}.<br/>
	* Lays the two commands side by side: learn on the left, cancel on the right.
	* @returns {number}
	*/
	maxCols() {
		return 2;
	}
	/**
	* Overrides {@link Window_Selectable#colSpacing}.<br/>
	* Keeps the two choices apart without wasting the row on air.
	* @returns {number}
	*/
	colSpacing() {
		return 12;
	}
	/**
	* The space the summary takes above the commands: four lines, with the window's padding above them and a
	* little air beneath. It has to stay in step with {@link #drawSummary}.
	* @returns {number}
	*/
	summaryHeight() {
		return this.itemPadding() + this.lineHeight() * 4 + 8;
	}
	/**
	* Overrides {@link Window_Selectable#itemRect}.<br/>
	* Places the commands beneath the summary, so the cursor finds them where they are drawn.
	* @param {number} index The index of the command.
	* @returns {Rectangle}
	*/
	itemRect(index) {
		const rect = super.itemRect(index);
		rect.y += this.summaryHeight();
		return rect;
	}
	/**
	* Overrides {@link Window_Selectable#paint}.<br/>
	* Draws the summary first, then the commands beneath it.
	*/
	paint() {
		this.clearContent();
		this.drawSummary();
		this.drawAllItems();
	}
	/**
	* Draws what the purchase comes to: the skill, the class's bank, the price and what the bank is left with,
	* with a line drawn under the arithmetic the way a receipt does.
	*/
	drawSummary() {
		const summary = this.summary();
		if (summary === null) return;
		const { className, skill, balance, price, remaining } = summary;
		const x = this.itemPadding();
		const width = this.innerWidth - x * 2;
		let y = this.itemPadding();
		const apName = TextManager.apPoints();
		const labelColor = ColorManager.normalColor();
		const priceColor = ColorManager.textColor(Window_ClassSkillPurchase.PRICE_COLOR_INDEX);
		this.resetFontSettings();
		const skillName = this.boldenText(skill.name);
		this.drawTextEx(`Learn \\I[${skill.iconIndex}]${skillName}?`, x, y, width);
		y += this.lineHeight();
		this.drawSummaryAmount(`${className} ${apName}`, balance, labelColor, x, y, width);
		y += this.lineHeight();
		this.drawSummaryAmount("Cost", price, priceColor, x, y, width);
		y += this.lineHeight();
		this.changeTextColor(ColorManager.systemColor());
		this.drawHorizontalLine(x, y - 4, width, 3);
		this.drawSummaryAmount(`Remaining ${apName}`, remaining, labelColor, x, y, width);
		this.resetFontSettings();
	}
	/**
	* Draws one line of the summary: its label on the left, and its amount right-aligned and padded, so the three
	* amounts line up as one sum.
	* @param {string} label The line's label.
	* @param {number} amount The line's amount.
	* @param {string} labelColor The color the label is drawn in.
	* @param {number} x The line's left edge.
	* @param {number} y The line's y coordinate.
	* @param {number} width The line's width.
	*/
	drawSummaryAmount(label, amount, labelColor, x, y, width) {
		this.changeTextColor(labelColor);
		this.drawText(label, x, y, width, Window_Base.TextAlignments.Left);
		this.drawStyledZeroPaddedNumber(x, y, amount, width, ClassAptitudeManager.AP_DIGITS);
	}
	/**
	* Implements {@link Window_Command#makeCommandList}.<br/>
	* Offers to learn the skill, or to leave it.
	*/
	makeCommandList() {
		const learn = new WindowCommandBuilder("Learn").setSymbol(Window_ClassSkillPurchase.LEARN_SYMBOL).setIconIndex(Window_ClassSkillPurchase.LEARN_ICON_INDEX).build();
		this.addBuiltCommand(learn);
		const cancel = new WindowCommandBuilder("Cancel").setSymbol("cancel").setIconIndex(Window_ClassSkillPurchase.CANCEL_ICON_INDEX).build();
		this.addBuiltCommand(cancel);
	}
	/**
	* Overrides {@link Window_Selectable#playOkSound}.<br/>
	* Keeps confirming a purchase quiet, since the scene rings it up with the shop's own sound instead.
	*/
	playOkSound() {
		if (this.currentSymbol() === Window_ClassSkillPurchase.LEARN_SYMBOL) return;
		super.playOkSound();
	}
};

//#endregion
//#region src/plugins/class/ext/apt/scenes/Scene_Classes.js
/**
* Extends {@link #initMembers}.<br/>
* Also initializes what buying from a class takes: the ladder the player moves into, the confirmation, and
* which side of the screen holds the input.
*/
J.CLASS.EXT.APT.Aliased.Scene_Classes.set("initMembers", Scene_Classes.prototype.initMembers);
Scene_Classes.prototype.initMembers = function() {
	J.CLASS.EXT.APT.Aliased.Scene_Classes.get("initMembers").call(this);
	/**
	* The window listing what the highlighted class teaches, which the player moves into to buy from.
	* @type {Window_ClassLearnings|null}
	*/
	this._j._class._learningsWindow = null;
	/**
	* The window confirming a skill's purchase.
	* @type {Window_ClassSkillPurchase|null}
	*/
	this._j._class._purchaseWindow = null;
	/**
	* Whether the player is picking a skill off the ladder, rather than a class off the list.
	*
	* Kept as a field of its own rather than read off the windows, since the control legend asks about it before
	* any window exists.
	* @type {boolean}
	*/
	this._j._class._isBrowsingSkills = false;
};
/**
* Extends {@link #sideWindowDefinitions}.<br/>
* Also places the highlighted class's learnings beside the parameters, after any window placed before it.
* @returns {Array<{createWindow: function(Rectangle): Window_Base}>}
*/
J.CLASS.EXT.APT.Aliased.Scene_Classes.set("sideWindowDefinitions", Scene_Classes.prototype.sideWindowDefinitions);
Scene_Classes.prototype.sideWindowDefinitions = function() {
	const definitions = J.CLASS.EXT.APT.Aliased.Scene_Classes.get("sideWindowDefinitions").call(this);
	definitions.push({ createWindow: (rectangle) => this.buildLearningsWindow(rectangle) });
	return definitions;
};
/**
* Gets the window listing what the highlighted class teaches.
* @returns {Window_ClassLearnings|null}
*/
Scene_Classes.prototype.learningsWindow = function() {
	return this._j._class._learningsWindow;
};
/**
* Sets the window listing what the highlighted class teaches.
* @param {Window_ClassLearnings} window The learnings window to track.
*/
Scene_Classes.prototype.setLearningsWindow = function(window) {
	this._j._class._learningsWindow = window;
};
/**
* Gets the window confirming a skill's purchase.
* @returns {Window_ClassSkillPurchase|null}
*/
Scene_Classes.prototype.purchaseWindow = function() {
	return this._j._class._purchaseWindow;
};
/**
* Sets the window confirming a skill's purchase.
* @param {Window_ClassSkillPurchase} window The purchase window to track.
*/
Scene_Classes.prototype.setPurchaseWindow = function(window) {
	this._j._class._purchaseWindow = window;
};
/**
* Gets whether the player is picking a skill off the ladder, rather than a class off the list.
* @returns {boolean}
*/
Scene_Classes.prototype.isBrowsingSkills = function() {
	return this._j._class._isBrowsingSkills;
};
/**
* Sets whether the player is picking a skill off the ladder, rather than a class off the list.
* @param {boolean} isBrowsingSkills Whether the ladder holds the input.
*/
Scene_Classes.prototype.flagBrowsingSkills = function(isBrowsingSkills) {
	this._j._class._isBrowsingSkills = isBrowsingSkills;
};
/**
* Extends {@link #buildClassListWindow}.<br/>
* Also lets the D-pad move across from the list into the highlighted class's ladder, once classes sell their
* skills.
* @returns {Window_ClassList}
*/
J.CLASS.EXT.APT.Aliased.Scene_Classes.set("buildClassListWindow", Scene_Classes.prototype.buildClassListWindow);
Scene_Classes.prototype.buildClassListWindow = function() {
	const window = J.CLASS.EXT.APT.Aliased.Scene_Classes.get("buildClassListWindow").call(this);
	if (ClassAptitudeManager.isBuyingClassSkills() === true) {
		window.setHandler("focus-next", this.onClassListFocusNext.bind(this));
	}
	return window;
};
/**
* Builds the window listing what the highlighted class teaches, wires it for buying from, and tracks it.
*
* Its handlers only ever matter once classes sell their skills. Until then nothing moves the player into it,
* so it never holds the input to answer them.
* @param {Rectangle} rectangle The space the scene gives the window.
* @returns {Window_ClassLearnings}
*/
Scene_Classes.prototype.buildLearningsWindow = function(rectangle) {
	const window = new Window_ClassLearnings(rectangle);
	window.setHandler("ok", this.onLearningOk.bind(this));
	window.setHandler("cancel", this.onLearningsCancel.bind(this));
	window.setHandler("focus-prev", this.onLearningsCancel.bind(this));
	window.onIndexChange = this.onLearningHighlighted.bind(this);
	this.setLearningsWindow(window);
	return window;
};
/**
* Extends {@link #createAllWindows}.<br/>
* Also creates the purchase confirmation, last, so it sits above everything it asks about.
*/
J.CLASS.EXT.APT.Aliased.Scene_Classes.set("createAllWindows", Scene_Classes.prototype.createAllWindows);
Scene_Classes.prototype.createAllWindows = function() {
	J.CLASS.EXT.APT.Aliased.Scene_Classes.get("createAllWindows").call(this);
	this.createPurchaseWindow();
};
/**
* Creates the purchase confirmation and adds it to tracking.
*/
Scene_Classes.prototype.createPurchaseWindow = function() {
	const window = this.buildPurchaseWindow();
	this.setPurchaseWindow(window);
	this.addWindow(window);
};
/**
* Builds and wires the purchase confirmation, put away until a skill is picked.
* @returns {Window_ClassSkillPurchase}
*/
Scene_Classes.prototype.buildPurchaseWindow = function() {
	const rectangle = this.purchaseWindowRect();
	const window = new Window_ClassSkillPurchase(rectangle);
	window.setHandler(Window_ClassSkillPurchase.LEARN_SYMBOL, this.onPurchaseConfirm.bind(this));
	window.setHandler("cancel", this.onPurchaseCancel.bind(this));
	window.deactivate();
	window.hide();
	return window;
};
/**
* Builds the rectangle for the purchase confirmation, centered on the screen.
*
* Five rows tall: the four lines of the summary, and the row of commands beneath them. As wide as the SDP's
* own confirmation allows for a long name, while leaving a margin on narrow screens.
* @returns {Rectangle}
*/
Scene_Classes.prototype.purchaseWindowRect = function() {
	const width = Math.min(Graphics.boxWidth - 48, 600);
	const height = this.calcWindowHeight(5, true);
	const x = (Graphics.boxWidth - width) / 2;
	const y = (Graphics.boxHeight - height) / 2;
	return new Rectangle(x, y, width, height);
};
/**
* Extends {@link #controlLegendEntries}.<br/>
* Also teaches how to buy from a class, once classes sell their skills: moving across into the ladder from the
* list, then learning a skill or backing out once there.
* @returns {{semantic: (string|string[]), label: string}[]}
*/
J.CLASS.EXT.APT.Aliased.Scene_Classes.set("controlLegendEntries", Scene_Classes.prototype.controlLegendEntries);
Scene_Classes.prototype.controlLegendEntries = function() {
	const entries = J.CLASS.EXT.APT.Aliased.Scene_Classes.get("controlLegendEntries").call(this);
	if (ClassAptitudeManager.isBuyingClassSkills() === false) return entries;
	if (this.isBrowsingSkills() === true) return this.skillLegendEntries();
	const confirming = entries.filter((entry) => entry.semantic === "ok");
	const shared = entries.filter((entry) => entry.semantic !== "ok");
	const browsing = {
		semantic: "focus-next",
		label: "learn skills"
	};
	return [
		...confirming,
		browsing,
		...shared
	];
};
/**
* The controls picking a skill off a class's ladder answers to: learning it, and backing out to the list.
* @returns {{semantic: (string|string[]), label: string}[]}
*/
Scene_Classes.prototype.skillLegendEntries = function() {
	return [{
		semantic: "ok",
		label: "learn skill"
	}, {
		semantic: ["focus-prev", "cancel"],
		label: "back"
	}];
};
/**
* Moves the player across from the list into the highlighted class's ladder, to pick a skill to buy.
*
* A "???" class shows no ladder, and a class that teaches nothing has no rows on it. Either way the list keeps
* the input, since handing it to a window with nothing to rest on would leave nothing able to answer the player.
*/
Scene_Classes.prototype.onClassListFocusNext = function() {
	const { id: classId } = this.highlightedClass();
	if (ClassAptitudeManager.canBrowseSkills(this.actor(), classId) === false) return;
	this.flagBrowsingSkills(true);
	this.classListWindow().deactivate();
	const learningsWindow = this.learningsWindow();
	learningsWindow.activate();
	learningsWindow.select(0);
	this.showHighlightedSkill();
	this.refreshControlLegend();
};
/**
* Moves the player back from the ladder to the list.
*/
Scene_Classes.prototype.onLearningsCancel = function() {
	this.flagBrowsingSkills(false);
	const learningsWindow = this.learningsWindow();
	learningsWindow.deselect();
	learningsWindow.deactivate();
	this.classListWindow().activate();
	this.refreshDetails();
	this.refreshControlLegend();
};
/**
* Keeps the description on whichever skill the ladder's cursor moves to, while the player is picking one.
*/
Scene_Classes.prototype.onLearningHighlighted = function() {
	if (this.isBrowsingSkills() === false) return;
	this.showHighlightedSkill();
};
/**
* Shows the highlighted skill's description in the strip across the top, where the class's own sits otherwise.
*/
Scene_Classes.prototype.showHighlightedSkill = function() {
	const { skillId } = this.learningsWindow().currentTeachable();
	const skill = this.actor().skill(skillId);
	this.descriptionWindow().setText(skill.description);
};
/**
* Asks whether to buy the skill the player confirmed on the ladder.
*
* The ladder only calls this once it has agreed the skill can be bought, so everything here is laying the
* purchase out.
*/
Scene_Classes.prototype.onLearningOk = function() {
	const { id: classId } = this.highlightedClass();
	const teachable = this.learningsWindow().currentTeachable();
	const summary = ClassAptitudeManager.purchaseSummary(this.actor(), classId, teachable);
	const purchaseWindow = this.purchaseWindow();
	purchaseWindow.setSummary(summary);
	purchaseWindow.select(0);
	purchaseWindow.show();
	purchaseWindow.open();
	purchaseWindow.activate();
	this.showModalDimmer(Scene_Base.MODAL_DIMMER_CONTENTS_OPACITY_DEFAULT, purchaseWindow);
};
/**
* Buys the skill the player confirmed, and brings the screen up to date with it.
*/
Scene_Classes.prototype.onPurchaseConfirm = function() {
	const { id: classId } = this.highlightedClass();
	const teachable = this.learningsWindow().currentTeachable();
	ClassAptitudeManager.buyTeachable(this.actor(), classId, teachable);
	SoundManager.playShop();
	this.closePurchaseWindow();
	this.classListWindow().refresh();
	this.refreshDetails();
	this.showHighlightedSkill();
};
/**
* Leaves the skill unbought.
*/
Scene_Classes.prototype.onPurchaseCancel = function() {
	this.closePurchaseWindow();
};
/**
* Puts the purchase confirmation away, and hands the ladder back its input.
*/
Scene_Classes.prototype.closePurchaseWindow = function() {
	this.hideModalDimmer();
	const purchaseWindow = this.purchaseWindow();
	purchaseWindow.deactivate();
	purchaseWindow.close();
	purchaseWindow.hide();
	this.learningsWindow().activate();
};
/**
* Redraws the control legend for wherever the input is now.
*/
Scene_Classes.prototype.refreshControlLegend = function() {
	const entries = this.controlLegendEntries();
	this.getControlLegendWindow().setEntries(entries);
};

//#endregion
//# sourceMappingURL=J-Classes-Aptitude.js.map