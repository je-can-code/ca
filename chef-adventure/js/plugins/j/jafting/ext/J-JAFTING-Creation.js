//region annotations
/*:
 * @target MZ
 * @plugindesc
 * [v1.3.2 JAFTING-CREATE] An extension for JAFTING to enable recipe creation.
 * @author JE
 * @url https://github.com/je-can-code/rmmz-plugins
 * @base J-Base
 * @base J-JAFTING
 * @orderAfter J-Base
 * @orderAfter J-JAFTING
 * @orderAfter J-Base-Save
 * @orderAfter J-SDP
 * @help
 * ============================================================================
 * Please refer to J-JAFTING-Creation's book for more details:
 * https://github.com/je-can-code/rmmz-plugins/blob/main/docs/plugins/jafting/ext/create/index.md
 * ============================================================================
 *
 * @param parentConfig
 * @text SETUP
 *
 * @param menu-switch
 * @parent parentConfig
 * @type switch
 * @text Menu Switch ID
 * @desc When this switch is ON, then this command is visible in the menu.
 * @default 105
 *
 * @param menu-name
 * @parent parentConfig
 * @type string
 * @text Menu Name
 * @desc The name of the command used for JAFTING's Creation.
 * @default Creation
 *
 * @param menu-icon
 * @parent parentConfig
 * @type number
 * @text Menu Icon
 * @desc The icon of the command used for JAFTING's Creation.
 * @default 2565
 *
 * @command call-menu
 * @text Call the Creation Menu
 * @desc Calls the JAFTING Creation scene.
 *
 * @command call-study-shop
 * @text Call the Study Shop
 * @desc Calls the scene for buying recipes. Scope it the same way the crafting menu is scoped.
 *
 * @command unlock-categories
 * @text Unlock Categories
 * @desc Unlocks all crafting categories matching the provided keys.
 * @arg categoryKeys
 * @type string[]
 * @text Category Keys
 * @desc All the keys of the categories to be unlocked.
 * @default []
 *
 * @command lock-categories
 * @text Lock Categories
 * @desc Locks all crafting categories matching the provided keys.
 * @arg categoryKeys
 * @type string[]
 * @text Category Keys
 * @desc All of the keys of the categories to be locked.
 * @default []
 *
 * @command unlock-recipes
 * @text Unlock Recipes
 * @desc Unlocks all crafting recipes matching the provided keys.
 * @arg recipeKeys
 * @type string[]
 * @text Recipe Keys
 * @desc All the keys of the recipes to be unlocked.
 * @default []
 *
 * @command lock-recipes
 * @text Lock Recipes
 * @desc Locks all crafting recipes matching the provided keys.
 * @arg recipeKeys
 * @type string[]
 * @text Recipe Keys
 * @desc All of the keys of the recipes to be locked.
 * @default []
 *
 * @command unlock-all-categories
 * @text Unlock All Categories
 * @desc Unlocks all implemented crafting categories.
 *
 * @command lock-all-categories
 * @text Lock All Categories
 * @desc Locks all implemented crafting categories.
 *
 * @command unlock-all-recipes
 * @text Unlock All Recipes
 * @desc Unlocks all implemented crafting recipes.
 *
 * @command lock-all-recipes
 * @text Lock All Recipes
 * @desc Locks all implemented crafting recipes.
 */
//endregion annotations

//#region src/plugins/jafting/ext/create/__models/CraftingComponent.js
/**
* A data model for a single component of a recipe in crafting.
*/
var CraftingComponent = class CraftingComponent {
	static Types = {
		Item: "i",
		Weapon: "w",
		Armor: "a",
		Gold: "g",
		SDP: "s"
	};
	/**
	* The icon shown for a categorical slot that currently has nothing eligible to represent it.
	* @type {number}
	*/
	static CategorySlotIconIndex = 93;
	static Typed = {
		Gold: () => CraftingComponent.builder.id(0).type(CraftingComponent.Types.Gold).build(),
		SDP: () => CraftingComponent.builder.id(0).type(CraftingComponent.Types.SDP).build()
	};
	/**
	* The number of instances required of the given component.
	* @type {number}
	*/
	#count = 0;
	/**
	* The id of the given component.
	* @type {number}
	*/
	#id = 0;
	/**
	* The type of the given component.
	* @type {String.empty|'i'|'w'|'a'|'g'|'s'}
	*/
	#type = String.empty;
	/**
	* The ingredient types a satisfying entry must carry, or empty when this component names a specific
	* database row instead.
	* @type {string[]}
	*/
	#categories = [];
	/**
	* Constructor.
	*/
	constructor(count, id, type, categories = []) {
		/**
		* How many of this component is required.
		* @type {number}
		*/
		this.#count = count;
		/**
		* The id of the underlying component.
		* @type {number}
		*/
		this.#id = id;
		/**
		* The type of component this is, such as `i`/`w`/`a`.
		* @type {string}
		*/
		this.#type = type;
		/**
		* The ingredient types this component accepts in place of a specific id.
		* @type {string[]}
		*/
		this.#categories = categories;
	}
	/**
	* Whether this component is satisfied by any entry carrying its ingredient types, rather than by
	* one specific database row.
	* @returns {boolean}
	*/
	isCategorical() {
		return this.#categories.length > 0;
	}
	/**
	* The ingredient types a satisfying entry must carry.
	* @returns {string[]}
	*/
	categories() {
		return this.#categories;
	}
	/**
	* Every inventory entry that could satisfy this component.
	*
	* Scoped to what the party is carrying rather than to the database on purpose: you can only craft
	* with what you hold, and scanning three full datastores on every window refresh is the slow way to
	* reach the same answer.
	* @returns {(RPG_Item|RPG_Weapon|RPG_Armor)[]}
	*/
	eligibleEntries() {
		const wanted = this.categories();
		return $gameParty.allItems().filter((entry) => wanted.every((type) => entry.ingredientTypes().includes(type)));
	}
	/**
	* The single eligible entry the party holds the most of.
	*
	* A slot resolves to exactly one entry, so the best candidate is the one most likely to satisfy the
	* required count on its own.
	* @returns {RPG_Item|RPG_Weapon|RPG_Armor|null} The best candidate, or null when none are held.
	*/
	bestEligibleEntry() {
		const entries = this.eligibleEntries();
		if (entries.length === 0) return null;
		return entries.reduce((best, entry) => $gameParty.numItems(entry) > $gameParty.numItems(best) ? entry : best);
	}
	/**
	* Sets the count or quantity of this component to a given value.
	* @param {number} count The new value.
	*/
	setCount(count) {
		this.#count = count;
	}
	/**
	* Gets the underlying item associated with the component.
	*
	* A categorical component has no single row of its own, so it answers with the best entry the party
	* currently holds. That makes this the one accessor here that can return null - a slot with nothing
	* eligible in inventory is an ordinary state, not a broken one.
	*
	* @apinote If the underlying component is gold or SDP points, the object will
	* be of type {@link CraftingComponent}, and also have these properties:
	* <pre>
	* {
	*   name: string,
	*   description: string,
	*   iconIndex: number
	* }
	* </pre>
	* @return {RPG_Item|RPG_Weapon|RPG_Armor|CraftingComponent|null}
	*/
	getItem() {
		if (this.isCategorical()) return this.bestEligibleEntry();
		if (this.isDatabaseEntry()) {
			return this.#getDatabaseEntry();
		}
		if (this.isGold()) {
			return this.#getGoldComponent();
		}
		return this.#getSdpComponent();
	}
	getComponentType() {
		return this.#type;
	}
	isItem() {
		return this.#type === CraftingComponent.Types.Item;
	}
	isWeapon() {
		return this.#type === CraftingComponent.Types.Weapon;
	}
	isArmor() {
		return this.#type === CraftingComponent.Types.Armor;
	}
	/**
	* Checks if the underlying item associated with this component is an entry
	* derived from the RMMZ database.
	* @return {boolean}
	*/
	isDatabaseEntry() {
		if (this.isCategorical()) return true;
		switch (this.#type) {
			case CraftingComponent.Types.Item:
			case CraftingComponent.Types.Weapon:
			case CraftingComponent.Types.Armor: return true;
			case CraftingComponent.Types.Gold:
			case CraftingComponent.Types.SDP: return false;
			default:
				Diagnostics.error("J-JAFTING-Creation", `unsupported item type found: [${this.#type}]`);
				throw new Error("The type of this component is unsupported.");
		}
	}
	/**
	* Gets the underlying component's database data.
	* @return {RPG_Item|RPG_Weapon|RPG_Armor}
	*/
	#getDatabaseEntry() {
		if (this.#type === CraftingComponent.Types.Item) return $dataItems.at(this.#id);
		if (this.#type === CraftingComponent.Types.Weapon) return $dataWeapons.at(this.#id);
		return $dataArmors.at(this.#id);
	}
	/**
	* Checks if the underlying item associated with the component is just gold.
	* @return {boolean}
	*/
	isGold() {
		return this.#type === CraftingComponent.Types.Gold;
	}
	/**
	* Gets the precrafted gold component with the correct quantity.
	* @return {CraftingComponent}
	*/
	#getGoldComponent() {
		const goldComponent = CraftingComponent.Typed.Gold();
		goldComponent.setCount(this.#count);
		return goldComponent;
	}
	/**
	* Checks if the underlying item associated with the component is just SDP points.
	* @return {boolean}
	*/
	isSdp() {
		return this.#type === CraftingComponent.Types.SDP;
	}
	/**
	* Gets the precrafted SDP component with the correct quantity.
	* @return {CraftingComponent}
	*/
	#getSdpComponent() {
		const sdpComponent = CraftingComponent.Typed.SDP();
		sdpComponent.setCount(this.#count);
		return sdpComponent;
	}
	/**
	* Gets the name for this component.
	* @return {string}
	*/
	getName() {
		if (this.isCategorical()) return this.getCategoryLabel();
		if (this.isDatabaseEntry()) {
			return this.getItem().name;
		}
		switch (this.#type) {
			case CraftingComponent.Types.Gold: return TextManager.currencyUnit;
			case CraftingComponent.Types.SDP: return TextManager.sdpPoints();
		}
	}
	/**
	* Gets the icon index for this component.
	* @return {number}
	*/
	getIconIndex() {
		if (this.isCategorical()) {
			const best = this.bestEligibleEntry();
			return best === null ? CraftingComponent.CategorySlotIconIndex : best.iconIndex;
		}
		if (this.isDatabaseEntry()) {
			return this.getItem().iconIndex;
		}
		switch (this.#type) {
			case CraftingComponent.Types.Gold: return IconManager.rewardParam(1);
			case CraftingComponent.Types.SDP: return IconManager.rewardParam(4);
		}
	}
	/**
	* Gets the quantity held by the party of this component.
	* @return {number}
	*/
	getHandledQuantity() {
		if (this.isCategorical()) {
			const best = this.bestEligibleEntry();
			return best === null ? 0 : $gameParty.numItems(best);
		}
		if (this.isDatabaseEntry()) return $gameParty.numItems(this.getItem());
		if (this.isGold()) return $gameParty.gold();
		if (J.JAFTING.EXT.CREATE.Metadata.usingSdp()) {
			return $gameParty.leader().getSdpPoints();
		}
		return 0;
	}
	/**
	* Crafts this particular component based on it's type.
	*/
	generate() {
		if (this.isDatabaseEntry()) {
			$gameParty.gainItem(this.getItem(), this.#count);
		} else if (this.isGold()) {
			$gameParty.gainGold(this.#count);
		} else {
			$gameParty.members().forEach((actor) => actor.modSdpPoints(this.#count));
		}
	}
	/**
	* Consumes this particular component based on it's type.
	* @param {RPG_Item|RPG_Weapon|RPG_Armor|null} selected The entry chosen to fill a categorical slot.
	*/
	consume(selected = null) {
		if (this.isCategorical()) {
			$gameParty.loseItem(selected, this.#count);
			return;
		}
		if (this.isDatabaseEntry()) {
			$gameParty.loseItem(this.getItem(), this.#count);
		} else if (this.isGold()) {
			$gameParty.loseGold(this.#count);
		} else {
			$gameParty.members().forEach((actor) => actor.modSdpPoints(-this.#count));
		}
	}
	/**
	* Gets the count of this component required for the parent recipe.
	* @return {number}
	*/
	quantity() {
		return this.#count;
	}
	/**
	* Checks if the party has as many of this component as are required.
	*
	* Every kind of component answers this the same way - compare the requirement against what the
	* party holds - and {@link #getHandledQuantity} is already the one place that knows how to read
	* "what the party holds" for each kind. Asking it rather than re-deriving the figure per type is
	* what keeps the two from drifting apart, which they had: the categorical rule that a slot is
	* filled by exactly one stack lives there, and so does the answer for an SDP cost in a game with
	* no SDP installed.
	* @return {boolean}
	*/
	hasEnough() {
		return this.#count <= this.getHandledQuantity();
	}
	/**
	* The display label for a categorical slot, such as `Any Meat`.
	*
	* Categories are authored broad-to-specific, so the last one is the most descriptive thing to show
	* a player - a slot wanting `[protein, meat]` reads better as "Any Meat" than as "Any Protein".
	* @returns {string}
	*/
	getCategoryLabel() {
		const categories = this.categories();
		const mostSpecific = categories.at(-1);
		const titleCased = mostSpecific.charAt(0).toUpperCase() + mostSpecific.slice(1);
		return `Any ${titleCased}`;
	}
	/**
	* How many of the given entry remain unclaimed within an in-progress allocation.
	*
	* A tally starts empty and only gains a key once something has been deducted from it, so an absent
	* key means nothing has claimed that entry yet and the party's full count is available.
	* @param {Map<RPG_Item|RPG_Weapon|RPG_Armor, number>} tally The running allocation.
	* @param {RPG_Item|RPG_Weapon|RPG_Armor} entry The entry being measured.
	* @returns {number}
	*/
	static remainingOf(tally, entry) {
		return tally.has(entry) ? tally.get(entry) : $gameParty.numItems(entry);
	}
	/**
	* Claims this component's requirement out of an in-progress allocation, deducting what it takes.
	*
	* Checking each component against raw inventory independently is what lets two slots both believe
	* they can spend the same stack - and because `Game_Party.gainItem` clamps at zero, the second
	* `loseItem` is a silent no-op that hands the player a discount. Allocating against a shared,
	* decrementing tally is what makes overlapping slots honest.
	*
	* Candidate choice is best-fit: the smallest eligible stack that still covers the requirement, so
	* larger stacks stay available for the slots that will need them. It is a heuristic rather than an
	* exhaustive search, which is sufficient because a slot only ever resolves to a single entry.
	* @param {Map<RPG_Item|RPG_Weapon|RPG_Armor, number>} tally The running allocation, mutated on success.
	* @returns {boolean} True when this component could be satisfied from what remains.
	*/
	allocateFrom(tally) {
		if (!this.isDatabaseEntry()) return this.hasEnough();
		const candidates = this.isCategorical() ? this.eligibleEntries() : [this.getItem()];
		const sufficient = candidates.filter((entry) => CraftingComponent.remainingOf(tally, entry) >= this.#count);
		if (sufficient.length === 0) return false;
		const chosen = sufficient.reduce((best, entry) => CraftingComponent.remainingOf(tally, entry) < CraftingComponent.remainingOf(tally, best) ? entry : best);
		tally.set(chosen, CraftingComponent.remainingOf(tally, chosen) - this.#count);
		return true;
	}
	/**
	* A builder class for building {@link CraftingComponent}s.
	* @type {JAFT_ComponentBuilder}
	*/
	static builder = new class JAFT_ComponentBuilder {
		/**
		* The number of instances required of the given component.
		* @type {number}
		*/
		#count = 0;
		/**
		* The id of the given component.
		* @type {number}
		*/
		#id = 0;
		/**
		* The type of the given component.
		* @type {String.empty|'i'|'w'|'a'|'g'|'s'}
		*/
		#type = String.empty;
		/**
		* The ingredient types of the given component.
		* @type {string[]}
		*/
		#categories = [];
		build() {
			const builtComponent = new CraftingComponent(this.#count, this.#id, this.#type, this.#categories);
			this.#clear();
			return builtComponent;
		}
		#clear() {
			this.#count = 0;
			this.#id = 0;
			this.#type = String.empty;
			this.#categories = [];
		}
		count(count) {
			this.#count = count;
			return this;
		}
		id(id) {
			this.#id = id;
			return this;
		}
		type(type) {
			this.#type = type;
			return this;
		}
		categories(categories) {
			this.#categories = categories;
			return this;
		}
	}();
};

//#endregion
//#region src/plugins/jafting/ext/create/__models/CraftingCategory.js
/**
* Represents the category details for this recipe.
* A single recipe can live in multiple categories.
*/
var CraftingCategory = class {
	/**
	* The name of this crafting category.
	* @type {string}
	*/
	name = String.empty;
	/**
	* The unique key of this crafting category.
	* @type {string}
	*/
	key = String.empty;
	/**
	* The icon index of this crafting category.
	* @type {number}
	*/
	iconIndex = -1;
	/**
	* The description of this crafting category.
	* @type {string}
	*/
	description = String.empty;
	/**
	* True this crafting category is unlocked by default, false otherwise.
	*/
	unlockedByDefault = false;
	/**
	* The key of the {@link CraftingProfession} this category belongs to.<br/>
	* An empty key means this category joins no profession, so nothing in it is for sale.
	* @type {string}
	*/
	professionKey = String.empty;
	/**
	* Constructor.
	*/
	constructor(name, key, iconIndex, description, unlockedByDefault, professionKey) {
		this.name = name;
		this.key = key;
		this.iconIndex = iconIndex;
		this.description = description;
		this.unlockedByDefault = unlockedByDefault;
		this.professionKey = professionKey;
	}
	/**
	* Locks this crafting category.
	*/
	lock() {
		$gameParty.lockCategory(this.key);
	}
	/**
	* Unlocks this crafting category.
	*/
	unlock() {
		$gameParty.unlockCategory(this.key);
	}
	/**
	* Checks if the party knows any recipes for this crafting category.
	* @return {boolean}
	*/
	hasAnyRecipes() {
		return $gameParty.getUnlockedRecipes().some((unlockedRecipe) => unlockedRecipe.categoryKeys.includes(this.key), this);
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/__models/CraftingProfession.js
/**
* A family of crafting categories that share a currency and a price ladder.
*
* A profession answers the two questions a category cannot: which scrap buys its recipes, and what a
* tier costs. Both used to be decided by matching category keys against hardcoded prefixes, which put
* the answer in code, keyed it off a string that could be renamed at any time, and could not express a
* line whose materials belong to a different craft than its prefix suggests.
*/
var CraftingProfession = class {
	/**
	* The unique key of this profession, which categories name to join it.
	* @type {string}
	*/
	key = String.empty;
	/**
	* The name of this profession as presented to the player.
	* @type {string}
	*/
	name = String.empty;
	/**
	* The icon index of this profession.
	* @type {number}
	*/
	iconIndex = -1;
	/**
	* The description of this profession.
	* @type {string}
	*/
	description = String.empty;
	/**
	* The id of the item spent to learn any recipe belonging to this profession.<br/>
	* A zero means nothing in this profession is bought at all.
	* @type {number}
	*/
	scrapItemId = 0;
	/**
	* The scrap each tier costs to learn, the first entry being tier 1.<br/>
	* The length of this table is how deep the profession goes.
	* @type {number[]}
	*/
	tierPrices = [];
	/**
	* Constructor.
	* @param {string} key The unique key categories name to join this profession.
	* @param {string} name The name presented to the player.
	* @param {number} iconIndex The icon shown alongside the name.
	* @param {string} description The authoring note describing what this profession makes.
	* @param {number} scrapItemId The item spent to learn these recipes, or 0 when none are for sale.
	* @param {number[]} tierPrices What each tier costs, lowest first.
	*/
	constructor(key, name, iconIndex, description, scrapItemId, tierPrices) {
		this.key = key;
		this.name = name;
		this.iconIndex = iconIndex;
		this.description = description;
		this.scrapItemId = scrapItemId;
		this.tierPrices = tierPrices;
	}
	/**
	* Gets the scrap a recipe of the given tier costs to learn.
	*
	* A tier past the end of the price table answers zero rather than the deepest price, which is what
	* lets a roster grow past its economy without quietly pricing the new rungs at the old maximum. An
	* untiered recipe answers zero for the same reason: it named no rung, so there is no rung to charge.
	* @param {number} tier The rung the recipe sits on, the first being 1.
	* @returns {number} The price, or 0 when this tier carries none.
	*/
	priceForTier(tier) {
		if (tier <= 0) return 0;
		const price = this.tierPrices.at(tier - 1) ?? 0;
		return price;
	}
	/**
	* Determines whether anything in this profession can be bought at all.
	*
	* A profession with no currency or no prices is not broken - it is one whose recipes are placed by
	* hand in the world rather than taught by a shop, which is exactly how alchemy is meant to work.
	* @returns {boolean} True if this profession sells anything, false otherwise.
	*/
	isForSale() {
		if (this.scrapItemId <= 0) return false;
		if (this.tierPrices.length === 0) return false;
		return true;
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/__models/CraftingRecipe.js
/**
* A data model for a single recipe in crafting.
*/
var CraftingRecipe = class {
	/**
	* The name of this crafting recipe.
	* @type {string}
	*/
	name = String.empty;
	/**
	* The unique key associated with this crafting recipe.
	* @type {string}
	*/
	key = String.empty;
	/**
	* The category keys that this crafting recipe belongs to.
	* @type {string[]}
	*/
	categoryKeys = [];
	/**
	* The icon index shown for this recipe in the JAFTING Creation UI.
	* @type {number}
	*/
	iconIndex = -1;
	/**
	* The description of this crafting recipe.
	* @type {string}
	*/
	description = String.empty;
	/**
	* When true, this recipe is available without an explicit unlock step.
	* @type {boolean}
	*/
	unlockedByDefault = false;
	/**
	* If true, then the textual details will be masked in the recipe regarding this recipe
	* until it is crafted.
	* @type {boolean}
	*/
	maskedUntilCrafted = true;
	/**
	* The components that will be consumed when this recipe is crafted.
	* @type {CraftingComponent[]}
	*/
	ingredients = [];
	/**
	* The components that are required to execute this recipe, but are not consumed when crafted.
	* @type {CraftingComponent[]}
	*/
	tools = [];
	/**
	* The components that are created upon successful crafting execution of this recipe.
	* @type {CraftingComponent[]}
	*/
	outputs = [];
	/**
	* The components that must be paid once, to learn this recipe from somebody who knows it.
	*
	* **This is not part of crafting, and must never be iterated alongside the three arrays above it.**
	* Rolling all four together is the obvious tidy-up and it is wrong: the cost buys the knowledge a
	* single time, so a recipe swept into `canCraft` or the consume loop would charge its tuition again
	* on every single craft forever after.
	*
	* An empty cost means the recipe is not for sale, which is what every recipe authored before this
	* existed says by saying nothing.
	* @type {CraftingComponent[]}
	*/
	cost = [];
	/**
	* How far up its family this recipe sits, which prices it when it names no cost of its own.
	* Zero means untiered, and an untiered recipe with no cost is simply not for sale.
	* @type {number}
	*/
	tier = 0;
	constructor(name, key, categoryKeys, iconIndex, description, unlockedByDefault, maskedUntilCrafted, ingredients, tools, outputs, cost = [], tier = 0) {
		this.name = name;
		this.key = key;
		this.categoryKeys = categoryKeys;
		this.iconIndex = iconIndex;
		this.description = description;
		this.unlockedByDefault = unlockedByDefault;
		this.maskedUntilCrafted = maskedUntilCrafted;
		this.ingredients = ingredients;
		this.tools = tools;
		this.outputs = outputs;
		this.cost = cost;
		this.tier = tier;
	}
	/**
	* Sets what this recipe charges to be taught.
	*
	* Used once at boot, when a recipe that named no cost of its own is priced from its tier. A recipe
	* that named a cost keeps it- the tier is the rule and the cost is the exception.
	* @param {CraftingComponent[]} cost The tuition this recipe now charges.
	*/
	setCost(cost) {
		this.cost = cost;
	}
	/**
	* Whether this recipe is something a shop could sell.
	*
	* A recipe with nothing to pay is not free, it is simply not for sale- every recipe authored before
	* study existed says exactly that by having no cost at all.
	* @returns {boolean}
	*/
	isPurchasable() {
		return this.cost.length > 0;
	}
	/**
	* Whether the party is currently carrying everything this recipe's tuition asks for.
	* @returns {boolean}
	*/
	canAffordStudy() {
		return this.cost.every((component) => component.hasEnough());
	}
	/**
	* Hands over everything this recipe's tuition asks for.
	*
	* Unlike crafting, there is no shared tally to allocate against, because a cost is paid once and the
	* thing it buys cannot be bought twice.
	*/
	payStudyCost() {
		this.cost.forEach((component) => component.consume());
	}
	/**
	* Checks if the party has the required materials to perform the crafting.
	*
	* Ingredients are allocated against a single shared tally rather than checked independently. Two
	* slots that can both be filled by the same stack would each see the party's full count and both
	* report satisfied - and since `Game_Party.gainItem` clamps at zero, the second `loseItem` would
	* quietly do nothing and the player would pay once for two ingredients. Overlapping eligibility is
	* the normal case once slots are categorical, so the tally is what keeps the answer honest.
	*
	* Tools are checked against raw inventory because they are never consumed and therefore never
	* compete for a stack.
	* @returns {boolean}
	*/
	canCraft() {
		/** @type {Map<RPG_Item|RPG_Weapon|RPG_Armor, number>} */
		const tally = new Map();
		const hasIngredients = this.ingredients.every((component) => component.allocateFrom(tally));
		const hasTools = this.tools.every((component) => component.hasEnough());
		const canCraft = hasIngredients && hasTools;
		return canCraft;
	}
	/**
	* How many times in a row this recipe could be crafted with what the party is holding.
	*
	* **Crafting a batch is a shortcut for pressing craft that many times, and nothing more.** So the ceiling is
	* simply how many repetitions the stock survives - no substituting a Colossal Gelatin once the Big ones run out,
	* because the player named the entry they wanted spent and a batch must not quietly decide otherwise.
	*
	* Demand is summed per entry rather than per slot: a recipe wanting two gels, both filled by Big Gelatin, spends
	* two of them per craft, so twenty-four in stock is twelve crafts and not twenty-four.
	*
	* Tools never bound this. They are checked before crafting and never consumed, so holding one is holding enough
	* for any number of repetitions.
	* @param {Map<number, RPG_Item|RPG_Weapon|RPG_Armor>} selections The entry chosen for each categorical slot.
	* @returns {number} The most repetitions the stock allows, or zero when even one is out of reach.
	*/
	maxCraftableCount(selections = new Map()) {
		if (!this.canCraft()) return 0;
		/** @type {Map<RPG_Item|RPG_Weapon|RPG_Armor, number>} */
		const demandPerEntry = new Map();
		this.ingredients.forEach((component, index) => {
			const chosen = selections.has(index) ? selections.get(index) : component.getItem();
			if (chosen === null) return;
			const alreadyWanted = demandPerEntry.get(chosen) ?? 0;
			demandPerEntry.set(chosen, alreadyWanted + component.quantity());
		});
		let ceiling = Number.MAX_SAFE_INTEGER;
		demandPerEntry.forEach((wantedPerCraft, entry) => {
			const held = $gameParty.numItems(entry);
			ceiling = Math.min(ceiling, Math.floor(held / wantedPerCraft));
		});
		this.ingredients.filter((component) => !component.isDatabaseEntry()).forEach((component) => {
			const affordable = Math.floor(component.getHandledQuantity() / component.quantity());
			ceiling = Math.min(ceiling, affordable);
		});
		return Math.max(0, ceiling);
	}
	/**
	* The indices of every ingredient that needs the player to choose which entry fills it.
	*
	* Only ingredients are listed. Tools may be categorical too, but they are never consumed, so which
	* eligible tool the party happens to hold cannot change anything and asking would be noise.
	* @returns {number[]}
	*/
	categoricalIngredientIndices() {
		const indices = [];
		this.ingredients.forEach((component, index) => {
			if (component.isCategorical()) indices.push(index);
		});
		return indices;
	}
	/**
	* Whether crafting this recipe requires the player to pick entries before it can execute.
	* @returns {boolean}
	*/
	needsIngredientSelection() {
		return this.categoricalIngredientIndices().length > 0;
	}
	/**
	* Executes the crafting of the recipe.<br>
	* This includes consuming the ingredients, generating the outputs, and improving proficiency.
	* @param {Map<number, RPG_Item|RPG_Weapon|RPG_Armor>} selections The entry chosen for each
	* categorical ingredient, keyed by its index in {@link ingredients}.
	*/
	craft(selections = new Map()) {
		this.ingredients.forEach((component, index) => component.consume(selections.get(index)));
		this.outputs.forEach((component) => component.generate());
		JaftingSalvageManager.applyCraftRecipeOutputs(this, selections);
		$gameParty.getRecipeTrackingByKey(this.key).improveProficiency();
	}
	/**
	* Crafts this recipe a number of times over.
	*
	* Deliberately a loop around the single craft rather than a multiplier threaded through it. Batching is a
	* shortcut for pressing craft repeatedly, so it has to be indistinguishable from having done exactly that -
	* every repetition earns its own proficiency, and every output carries its own dismantle stamp rather than one
	* merged record covering the batch.
	* @param {number} count How many times to craft.
	* @param {Map<number, RPG_Item|RPG_Weapon|RPG_Armor>} selections The entry chosen for each categorical slot.
	*/
	craftMany(count, selections = new Map()) {
		for (let repetition = 0; repetition < count; repetition++) {
			this.craft(selections);
		}
	}
	/**
	* Checks if this recipe should have its details masked.
	* @return {boolean}
	*/
	needsMasking() {
		if (!this.maskedUntilCrafted) return false;
		const hasCraftedBefore = $gameParty.getRecipeTrackingByKey(this.key).hasBeenCrafted();
		if (hasCraftedBefore) return false;
		return true;
	}
	/**
	* Gets the crafting proficiency for this recipe.
	* @return {number}
	*/
	getProficiency() {
		return $gameParty.getRecipeTrackingByKey(this.key).craftingProficiency();
	}
	/**
	* Gets the recipe's name.<br>
	* If the name is empty or empty-like, it will use the primary output's instead.
	* @return {string}
	*/
	getRecipeName() {
		let name = this.getUnmaskedRecipeName();
		if (this.needsMasking()) {
			name = name.replace(/[A-Za-z\-!?',.]/gi, "?");
		}
		return name;
	}
	/**
	* Gets the recipe's description.<br>
	* If the description is empty or empty-like, it will use the primary output's instead.
	* @return {string}
	*/
	getRecipeDescription() {
		let description = !this.description.trim().length ? this.getPrimaryOutput().description : this.description;
		if (this.needsMasking()) {
			description = description.replace(/[A-Za-z\-!?',.]/gi, "?");
		}
		return description;
	}
	/**
	* Gets the recipe's icon index.<br>
	* If the icon index is set to -1, it will use the primary output's instead.
	* @return {number}
	*/
	getRecipeIcon() {
		let iconIndex = this.getUnmaskedRecipeIcon();
		if (this.needsMasking()) {
			iconIndex = 93;
		}
		return iconIndex;
	}
	/**
	* Gets the recipe's name without ever masking it.
	*
	* A shop needs this. Every recipe it has to sell is by definition one nobody has crafted, so asking
	* for the masked name would price a row of question marks and leave the player buying a mystery -
	* which is a different offer from the one being made. What stays hidden until it is crafted is the
	* description and what goes into it; the name on the price tag is the point of the price tag.
	* @return {string}
	*/
	getUnmaskedRecipeName() {
		return !this.name.trim().length ? this.getPrimaryOutput().name : this.name;
	}
	/**
	* Gets the recipe's icon index without ever masking it.<br/>
	* Wanted for the same reason as {@link #getUnmaskedRecipeName}.
	* @return {number}
	*/
	getUnmaskedRecipeIcon() {
		return this.iconIndex <= -1 ? this.getPrimaryOutput().iconIndex : this.iconIndex;
	}
	/**
	* Gets the underlying item for the primary output of this recipe.
	* @return {RPG_Item|RPG_Weapon|RPG_Armor}
	*/
	getPrimaryOutput() {
		return this.outputs.at(0).getItem();
	}
	/**
	* A debug function for receiving all materials required to craft this recipe.
	*/
	getAllComponents() {
		this.ingredients.forEach((ingredient) => ingredient.generate());
		this.tools.forEach((tool) => tool.generate());
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/__models/CraftingConfiguration.js
/**
* The configuration model for crafting config data.
*/
var CraftingConfiguration = class CraftingConfiguration {
	/**
	* All recipes defined in configuration.
	* @type {CraftingRecipe[]}
	*/
	#recipes = [];
	/**
	* All categories defined in configuration.
	* @type {CraftingCategory[]}
	*/
	#categories = [];
	/**
	* All professions defined in configuration.
	* @type {CraftingProfession[]}
	*/
	#professions = [];
	/**
	* Constructor.
	*/
	constructor(recipes, categories, professions) {
		this.#recipes = recipes;
		this.#categories = categories;
		this.#professions = professions;
	}
	/**
	* Gets the crafting recipes that are currently defined in configuration.
	* @return {CraftingRecipe[]}
	*/
	recipes() {
		return this.#recipes;
	}
	/**
	* Gets the crafting categories that are currently defined in configuration.
	* @return {CraftingCategory[]}
	*/
	categories() {
		return this.#categories;
	}
	/**
	* Gets the crafting professions that are currently defined in configuration.
	* @return {CraftingProfession[]}
	*/
	professions() {
		return this.#professions;
	}
	/**
	* A builder class for fluently constructing new {@link CraftingConfiguration}s.
	* @type {CraftingConfigurationBuilder}
	*/
	static builder = new class CraftingConfigurationBuilder {
		/**
		* The crafting recipe state for this builder.
		* @type {CraftingRecipe[]}
		*/
		#recipes = [];
		/**
		* The crafting category state for this builder.
		* @type {CraftingCategory[]}
		*/
		#categories = [];
		/**
		* The crafting profession state for this builder.
		* @type {CraftingProfession[]}
		*/
		#professions = [];
		/**
		* Build the instance with the provided fluent parameters.
		* @return {CraftingConfiguration}
		*/
		build() {
			const newConfig = new CraftingConfiguration(this.#recipes, this.#categories, this.#professions);
			this.#clear();
			return newConfig;
		}
		/**
		* Reverts the state of the builder to an empty builder.
		*/
		#clear() {
			this.#recipes = [];
			this.#categories = [];
			this.#professions = [];
		}
		/**
		* Sets the recipes for the builder.
		* @param {CraftingRecipe[]} recipes The recipes from configuration.
		* @return {CraftingConfigurationBuilder} This builder for fluent-chaining.
		*/
		recipes(recipes) {
			this.#recipes = recipes;
			return this;
		}
		/**
		* Sets the categories for the builder.
		* @param {CraftingCategory[]} categories The categories from configuration.
		* @return {CraftingConfigurationBuilder} This builder for fluent-chaining.
		*/
		categories(categories) {
			this.#categories = categories;
			return this;
		}
		/**
		* Sets the professions for the builder.
		* @param {CraftingProfession[]} professions The professions from configuration.
		* @return {CraftingConfigurationBuilder} This builder for fluent-chaining.
		*/
		professions(professions) {
			this.#professions = professions;
			return this;
		}
	}();
};

//#endregion
//#region src/plugins/jafting/ext/create/__models/RecipeTracking.js
/**
* A data model representing the tracking of a single crafting recipe key.
* Serialized into party save data via {@link JsonEx}; registered so bundled restores keep prototype methods.
*/
var RecipeTracking = class {
	/**
	* Initializes a single recipe tracking.
	* @param {string} recipeKey The key of the recipe tracked.
	* @param {boolean} unlocked Whether or not unlocked.
	* @param {number=} timesCrafted The number of times this recipe has been crafted before.
	*/
	constructor(recipeKey, unlocked, timesCrafted = 0) {
		/**
		* The key of this recipe that is being tracked.
		* @type {string}
		*/
		this.key = recipeKey;
		/**
		* True if the recipe associated with this key is unlocked,
		* false otherwise.
		* @type {boolean}
		*/
		this.unlocked = unlocked;
		/**
		* The number of times a recipe with this key has been crafted.
		* @type {number}
		*/
		this.proficiency = timesCrafted;
	}
	/**
	* Checks whether or not this tracked recipe has been unlocked.
	* @return {boolean}
	*/
	isUnlocked() {
		return this.unlocked;
	}
	/**
	* Unlocks this crafting recipe.<br>
	* It will be available to the player if they have the other requirements met.
	*/
	unlock() {
		this.unlocked = true;
	}
	/**
	* Locks this crafting recipe.<br>
	* It will be hidden from the player, even if they have other requirements met.
	*/
	lock() {
		this.unlocked = false;
	}
	/**
	* Improves the crafting proficiency for this recipe.
	*/
	improveProficiency(improvement = 1) {
		this.proficiency += improvement;
	}
	/**
	* Checks if this recipe has been crafted before.
	* @return {boolean}
	*/
	hasBeenCrafted() {
		return this.craftingProficiency() > 0;
	}
	/**
	* Gets how many times this particular recipe has been crafted.
	* @return {number}
	*/
	craftingProficiency() {
		return this.proficiency;
	}
};
SerializableRegistry.register(RecipeTracking);

//#endregion
//#region src/plugins/jafting/ext/create/__models/CategoryTracking.js
/**
* A data model representing the tracking of a single crafting category key.
* Serialized into party save data via {@link JsonEx}; registered so bundled restores keep prototype methods.
*/
var CategoryTracking = class {
	/**
	* Initializes a single category tracking.
	* @param {string} key The key of the category tracked.
	* @param {boolean} unlocked Whether or not unlocked.
	* @param {number=} timesCrafted The number of times a recipe with this category key has been crafted before.
	*/
	constructor(key, unlocked, timesCrafted = 0) {
		/**
		* The key of this category that is being tracked.
		* @type {string}
		*/
		this.key = key;
		/**
		* True if the category associated with this key is unlocked,
		* false otherwise.
		* @type {boolean}
		*/
		this.unlocked = unlocked;
		/**
		* The number of times a recipe with this category key has been crafted.
		* @type {number}
		*/
		this.timesCrafted = 0;
	}
	/**
	* Checks whether or not this tracked recipe has been unlocked.
	* @return {boolean}
	*/
	isUnlocked() {
		return this.unlocked;
	}
	/**
	* Unlocks this crafting category.<br>
	* It will be available to the player if they have the other requirements met.
	*/
	unlock() {
		this.unlocked = true;
	}
	/**
	* Locks this crafting category.<br>
	* It will be hidden from the player, even if they have other requirements met.
	*/
	lock() {
		this.unlocked = false;
	}
	craftedCount() {
		return this.timesCrafted;
	}
};
SerializableRegistry.register(CategoryTracking);

//#endregion
//#region src/plugins/jafting/ext/create/__models/CraftingCreationSession.js
/**
* Owns Creation scene workflow state and the craft attempt (delegates rules to {@link CraftingRecipe}).
*/
var CraftingCreationSession = class CraftingCreationSession {
	/**
	* High-level UX phases for the Creation menu.
	*/
	static Phase = {
		BrowsingRecipes: "browsing_recipes",
		SelectingIngredients: "selecting_ingredients"
	};
	/**
	* @type {string}
	*/
	#phase = CraftingCreationSession.Phase.BrowsingRecipes;
	/**
	* Outcome of the last {@link #tryCraftRecipe} for UI or tests.
	* @type {{ crafted: boolean, playedSuccessSound: boolean, reason: string|null }|null}
	*/
	#lastCraftOutcome = null;
	/**
	* The entry chosen for each categorical ingredient of the recipe being crafted, keyed by that
	* ingredient's index in the recipe.
	*
	* This is session state rather than recipe state on purpose. Recipes are parsed once at boot and
	* shared by every craft, so a choice written onto one would outlive the craft that made it and leak
	* into the next. It also never reaches a savefile - the session is not serialized, and persisting
	* database rows by value is precisely what the refinement lineage design exists to avoid.
	* @type {Map<number, RPG_Item|RPG_Weapon|RPG_Armor>}
	*/
	#selections = new Map();
	/**
	* Resets session when the Creation scene is entered fresh.
	*/
	reset() {
		this.#phase = CraftingCreationSession.Phase.BrowsingRecipes;
		this.#lastCraftOutcome = null;
		this.#selections = new Map();
	}
	/**
	* Gets the entries chosen so far for the craft in progress.
	* @returns {Map<number, RPG_Item|RPG_Weapon|RPG_Armor>}
	*/
	getSelections() {
		return this.#selections;
	}
	/**
	* Begins choosing entries for a recipe's categorical ingredients, discarding any earlier picks.
	*/
	beginIngredientSelection() {
		this.#selections = new Map();
		this.#phase = CraftingCreationSession.Phase.SelectingIngredients;
	}
	/**
	* Records the entry the player chose for one categorical ingredient.
	* @param {number} ingredientIndex The ingredient's index within the recipe.
	* @param {RPG_Item|RPG_Weapon|RPG_Armor} entry The entry chosen to fill it.
	*/
	recordSelection(ingredientIndex, entry) {
		this.#selections.set(ingredientIndex, entry);
	}
	/**
	* Abandons the craft in progress and returns to browsing recipes.
	*/
	cancelIngredientSelection() {
		this.#selections = new Map();
		this.#phase = CraftingCreationSession.Phase.BrowsingRecipes;
	}
	/**
	* @returns {string}
	*/
	getPhase() {
		return this.#phase;
	}
	/**
	* @returns {{ crafted: boolean, playedSuccessSound: boolean, reason: string|null }|null}
	*/
	getLastCraftOutcome() {
		return this.#lastCraftOutcome;
	}
	/**
	* @returns {{ phase: string, lastCraftOutcome: object|null }}
	*/
	snapshot() {
		return {
			phase: this.#phase,
			lastCraftOutcome: this.#lastCraftOutcome
		};
	}
	/**
	* Attempts to craft the given recipe when the player confirms on the recipe list.
	*
	* @param {CraftingRecipe|null|undefined} recipe The recipe driving this step.
	* @param {number} count How many times to craft it; a batch is a shortcut for crafting repeatedly.
	* @returns {{ crafted: boolean, playedSuccessSound: boolean, reason: string|null }}
	*/
	tryCraftRecipe(recipe, count = 1) {
		if (recipe === null || recipe === undefined) {
			this.#lastCraftOutcome = {
				crafted: false,
				playedSuccessSound: false,
				reason: "no_recipe"
			};
			return this.#lastCraftOutcome;
		}
		if (recipe.canCraft() === false) {
			this.#lastCraftOutcome = {
				crafted: false,
				playedSuccessSound: false,
				reason: "requirements_not_met"
			};
			return this.#lastCraftOutcome;
		}
		const repetitions = Math.min(count, recipe.maxCraftableCount(this.#selections));
		recipe.craftMany(repetitions, this.#selections);
		this.#selections = new Map();
		this.#phase = CraftingCreationSession.Phase.BrowsingRecipes;
		this.#lastCraftOutcome = {
			crafted: true,
			playedSuccessSound: true,
			reason: null
		};
		return this.#lastCraftOutcome;
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/_metadata/_pluginMetadata.js
/**
* Plugin metadata for the creation JAFTING plugin.<br>
* Such data includes things like recipes, categories, and connectivity
* with the SDP system.
*/
var J_CraftingCreatePluginMetadata = class J_CraftingCreatePluginMetadata extends PluginMetadata {
	/**
	* Project-relative path to the crafting JSON configuration file.
	* @type {string}
	*/
	static CONFIG_PATH = "data/config.crafting.json";
	/**
	* Classifies the anonymous object from the parsed json into a proper set
	* of recipes and categories.
	* @param parsedJson
	* @return {CraftingConfiguration} The blob with all data converted into proper classes.
	*/
	static classify(parsedJson) {
		const recipes = this.parseRecipes(parsedJson.recipes);
		const categories = this.parseCategories(parsedJson.categories);
		const professions = this.parseProfessions(parsedJson.professions ?? []);
		const config = CraftingConfiguration.builder.recipes(recipes).categories(categories).professions(professions).build();
		return config;
	}
	/**
	* Converts the JSON-parsed blob into classified {@link CraftingProfession}s.
	*
	* An absent block is the common case for a configuration authored before professions existed, and it
	* yields no professions at all rather than a failure - which reads downstream as nothing being for
	* sale, exactly as a roster with no economy should.
	* @param {any} parsedProfessionsBlob The already-parsed JSON blob.
	* @returns {CraftingProfession[]}
	*/
	static parseProfessions(parsedProfessionsBlob) {
		const professionMapper = (mappableProfession) => {
			const { key, name, iconIndex, description, scrapItemId, tierPrices } = mappableProfession;
			const newProfession = new CraftingProfession(key, name, iconIndex, description, scrapItemId, tierPrices ?? []);
			return newProfession;
		};
		const jaftingProfessions = parsedProfessionsBlob.map(professionMapper, this);
		return jaftingProfessions;
	}
	/**
	* Converts the JSON-parsed blob into classified {@link CraftingRecipe}s.
	* @param {any} parsedRecipesBlob The already-parsed JSON blob.
	*/
	static parseRecipes(parsedRecipesBlob) {
		const componentMapper = (mappableComponent) => {
			const { count, id, type, categories } = mappableComponent;
			const newComponent = new CraftingComponent(count, id, type, categories ?? []);
			return newComponent;
		};
		const recipeMapper = (mappableRecipe) => {
			const parsedIngredients = mappableRecipe.ingredients.map(componentMapper, this);
			const parsedTools = mappableRecipe.tools.map(componentMapper, this);
			const parsedOutputs = mappableRecipe.outputs.map(componentMapper, this);
			const rawCost = mappableRecipe.cost ?? [];
			const parsedCost = rawCost.map(componentMapper, this);
			const categoricalOutput = parsedOutputs.find((output) => output.isCategorical());
			if (categoricalOutput !== undefined) {
				throw new Error(`recipe '${mappableRecipe.key}' declares a categorical output, which cannot be produced.`);
			}
			const newJaftingRecipe = new CraftingRecipe(mappableRecipe.name, mappableRecipe.key, mappableRecipe.categoryKeys, mappableRecipe.iconIndex, mappableRecipe.description, mappableRecipe.unlockedByDefault, mappableRecipe.maskedUntilCrafted, parsedIngredients, parsedTools, parsedOutputs, parsedCost, mappableRecipe.tier ?? 0);
			return newJaftingRecipe;
		};
		/** @type {CraftingRecipe[]} */
		const jaftingRecipes = parsedRecipesBlob.map(recipeMapper, this);
		return jaftingRecipes;
	}
	/**
	* Converts the JSON-parsed blob into classified {@link CraftingCategory}s.
	* @param {any} parsedCategoriesBlob The already-parsed JSON blob.
	*/
	static parseCategories(parsedCategoriesBlob) {
		const categoryMapper = (mappableCategory) => {
			const { name, key, iconIndex, description, unlockedByDefault, professionKey } = mappableCategory;
			const newCategory = new CraftingCategory(name, key, iconIndex, description, unlockedByDefault, professionKey ?? String.empty);
			return newCategory;
		};
		const jaftingCategories = parsedCategoriesBlob.map(categoryMapper, this);
		return jaftingCategories;
	}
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
		this.initializeConfiguration();
		this.initializeMetadata();
		this.applyTieredTuition();
	}
	/**
	* Loads and classifies crafting recipes and categories from {@link J_CraftingCreatePluginMetadata.CONFIG_PATH}.
	*/
	initializeConfiguration() {
		const summarize = (result) => [
			`- ${result.recipes().length} recipes`,
			`- ${result.categories().length} categories`,
			`- ${result.professions().length} professions`
		];
		const options = ExternalJsonConfigLoaderOptions.Builder().pluginName("J-JAFTING-Creation").configName("crafting configuration").mapper(J_CraftingCreatePluginMetadata.classify.bind(J_CraftingCreatePluginMetadata)).logSummary(summarize).build();
		const classifiedCraftingConfig = ExternalJsonConfigLoader.load(J_CraftingCreatePluginMetadata.CONFIG_PATH, options);
		/**
		* The collection of all defined jafting recipes.
		* @type {CraftingRecipe[]}
		*/
		this.recipes = classifiedCraftingConfig.recipes();
		const recipeMap = new Map();
		this.recipes.forEach((recipe) => recipeMap.set(recipe.key, recipe));
		/**
		* A key:recipe map of all defined recipes.
		* @type {Map<string, CraftingRecipe>}
		*/
		this.recipesMap = recipeMap;
		/**
		* The collection of all defined jafting categories.
		* @type {CraftingCategory[]}
		*/
		this.categories = classifiedCraftingConfig.categories();
		const categoriesMap = new Map();
		this.categories.forEach((category) => categoriesMap.set(category.key, category));
		/**
		* A key:category map of all defined categories.
		* @type {Map<string, CraftingCategory>}
		*/
		this.categoriesMap = categoriesMap;
		/**
		* The collection of all defined crafting professions.
		* @type {CraftingProfession[]}
		*/
		this.professions = classifiedCraftingConfig.professions();
		const professionsMap = new Map();
		this.professions.forEach((profession) => professionsMap.set(profession.key, profession));
		/**
		* A key:profession map of all defined professions.
		* @type {Map<string, CraftingProfession>}
		*/
		this.professionsMap = professionsMap;
	}
	/**
	* Initializes the metadata associated with this plugin.
	*/
	initializeMetadata() {
		/**
		* The id of a switch that represents whether or not this system is accessible
		* in the menu.
		* @type {number}
		*/
		this.menuSwitchId = J.BASE.Helpers.parsePluginInt(this.parsedPluginParameters["menu-switch"], 0);
		/**
		* The name used for the command when visible in a menu.
		* @type {string}
		*/
		this.commandName = this.parsedPluginParameters["menu-name"] ?? "Creation";
		/**
		* The icon used alongside the command's name when visible in the menu.
		* @type {number}
		*/
		this.commandIconIndex = J.BASE.Helpers.parsePluginInt(this.parsedPluginParameters["menu-icon"], 0);
	}
	/**
	* The profession a recipe belongs to, found through the first category it is filed under.
	*
	* The first category wins, matching the authoring rule that a recipe lives in the lane of its first
	* output. A recipe filed under nothing, a category naming no profession, and a category naming one
	* that does not exist all answer null - each meaning the same thing, that there is nobody to sell it.
	* @param {string[]} categoryKeys The categories the recipe is filed under.
	* @returns {CraftingProfession|null} The owning profession, or null when the recipe joins none.
	*/
	professionForCategories(categoryKeys) {
		const [primaryCategory] = categoryKeys;
		if (primaryCategory === undefined) return null;
		const category = this.categoriesMap.get(primaryCategory);
		if (category === undefined) return null;
		if (category.professionKey === String.empty) return null;
		const profession = this.professionsMap.get(category.professionKey);
		if (profession === undefined) return null;
		return profession;
	}
	/**
	* Prices every tiered recipe that named no cost of its own.
	*
	* This runs after parsing rather than during it, because the parser is static and the prices are
	* plugin parameters that only an instance holds. A recipe that named its own cost is left alone: the
	* tier is the rule and the cost is the exception.
	*/
	applyTieredTuition() {
		this.recipes.filter((recipe) => recipe.cost.length === 0).forEach((recipe) => recipe.setCost(this.tuitionForTier(recipe)), this);
	}
	/**
	* Builds the tuition a tiered recipe charges, for a recipe that named no cost of its own.
	*
	* A recipe belonging to no profession, an untiered recipe, a tier past the end of its profession's
	* price table, and a profession that sells nothing all answer the same way: an empty cost, which
	* reads downstream as simply not being for sale.
	* @param {CraftingRecipe} recipe The recipe being priced.
	* @returns {CraftingComponent[]}
	*/
	tuitionForTier(recipe) {
		const profession = this.professionForCategories(recipe.categoryKeys);
		if (profession === null) return [];
		if (profession.isForSale() === false) return [];
		const price = profession.priceForTier(recipe.tier);
		if (price <= 0) return [];
		const tuition = new CraftingComponent(price, profession.scrapItemId, CraftingComponent.Types.Item);
		return [tuition];
	}
	/**
	* Determine if the SDP system is available for use with this crafting system.
	* @return {boolean}
	*/
	usingSdp() {
		if (!this.hasSdpConnection()) return false;
		if (!this.hasMinimumSdpVersion()) return false;
		return true;
	}
	/**
	* Checks if the plugin metadata is detected for the SDP system.
	* @return {boolean}
	*/
	hasSdpConnection() {
		if (!PluginMetadata.hasPlugin("J-SDP")) return false;
		return true;
	}
	/**
	* Checks if the SDP system meets the minimum version requirement for
	* connecting with this crafting system.
	* @return {boolean}
	*/
	hasMinimumSdpVersion() {
		const minimumVersion = this.minimumSdpVersion();
		const meetsThreshold = J.SDP.Metadata.version.satisfiesPluginVersion(minimumVersion);
		if (!meetsThreshold) return false;
		return true;
	}
	/**
	* Gets the current minimum version of the SDP system that
	* this crafting will communicate with.
	* @return {PluginVersion}
	*/
	minimumSdpVersion() {
		return PluginVersion.builder.major("2").minor("0").patch("0").build();
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/_metadata/initialization.js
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
	const requiredJaftingVersion = "2.1.0";
	const hasJaftingRequirement = J.BASE.Helpers.satisfies(J.JAFTING.Metadata.version.version(), requiredJaftingVersion);
	if (hasJaftingRequirement === false) {
		throw new Error(`Either missing J-JAFTING or has a lower version than the required: ${requiredJaftingVersion}`);
	}
})();
/**
* The plugin umbrella that governs all extensions related to the parent.
*/
J.JAFTING.EXT ||= {};
/**
* The plugin umbrella that governs all things related to this plugin.
*/
J.JAFTING.EXT.CREATE = {};
/**
* The metadata associated with this plugin.
*/
J.JAFTING.EXT.CREATE.Metadata = new J_CraftingCreatePluginMetadata("J-JAFTING-Creation", "1.3.2");
/**
* A collection of all aliased methods for this plugin.
*/
J.JAFTING.EXT.CREATE.Aliased = {};
J.JAFTING.EXT.CREATE.Aliased.Game_Party = new Map();
J.JAFTING.EXT.CREATE.Aliased.Game_System = new Map();
J.JAFTING.EXT.CREATE.Aliased.Scene_Jafting = new Map();
J.JAFTING.EXT.CREATE.Aliased.Window_JaftingList = new Map();
/**
* A collection of all regular expressions used by this plugin.
*/
J.JAFTING.EXT.CREATE.RegExp = {};
/**
* A type this database entry can satisfy when a recipe asks for a category rather than a specific id.
*
* Repeat the tag on separate lines to declare several types; the note is scanned line-by-line, so two
* tags sharing a line would only yield the first.
*
* <pre>
* Structure:
*  <ingredientType:TYPE>
*
* Example:
*  <ingredientType:protein>
*  <ingredientType:meat>
*
* Translation:
*  This entry can fill a slot asking for 'protein', and a slot asking for 'meat'.
* </pre>
* @type {RegExp}
*/
J.JAFTING.EXT.CREATE.RegExp.IngredientType = /<ingredientType:[ ]?(\w+)>/i;

//#endregion
//#region src/plugins/jafting/ext/create/managers/RecipeSpendResolver.js
/**
* Works out what a recipe will actually take from the party, once the player has said which entries fill its
* categorical slots.
*
* A categorical component cannot answer this on its own. Asked its name it gives the category, and asked how many
* are held it gives {@link CraftingComponent.bestEligibleEntry} - the eligible entry the party holds the most of.
* That is a reasonable guess while nobody has chosen, and actively wrong the moment somebody has: pick three Big
* Gelatin while holding twenty-six Small Gel and the component still reports Small Gel, twenty-six. Two separate
* windows were each asking the component directly, and each getting that same wrong answer.
*
* So resolution lives here, once, and the windows render what they are handed.
*
* Every figure describes a single craft. Scaling to a batch is the caller's job, because the count changes on every
* keypress and re-resolving a recipe per frame to multiply two numbers would be work for nothing.
*/
var RecipeSpendResolver = class RecipeSpendResolver {
	/**
	* One entry's worth of a recipe's cost, for a single craft.
	* @typedef {Object} RecipeSpendLine
	* @property {string} name What to call it - the entry's name, or the category while nothing is chosen.
	* @property {number} iconIndex The icon to draw beside it.
	* @property {number} perCraft How many a single craft takes.
	* @property {number} held How many the party is holding right now.
	*/
	/**
	* The entry the player named for a slot, if they named one.
	*
	* Deliberately not falling back to {@link CraftingComponent.getItem}. An absent selection means "nobody has
	* chosen", and the component describes itself better than a guessed entry would - a fixed slot names its row, and
	* a categorical one names its category, which is the honest thing to show while the choice is still open.
	* @param {Map<number, RPG_Item|RPG_Weapon|RPG_Armor>} selections The entries chosen, keyed by ingredient index.
	* @param {number} index Which ingredient is being resolved.
	* @returns {RPG_Item|RPG_Weapon|RPG_Armor|null} The chosen entry, or null when the slot is still open.
	*/
	static chosenFor(selections, index) {
		if (!selections.has(index)) return null;
		return selections.get(index);
	}
	/**
	* Describes what one ingredient contributes to the bill.
	* @param {CraftingComponent} component The ingredient being described.
	* @param {RPG_Item|RPG_Weapon|RPG_Armor|null} chosen The entry the player named, or null if they have not.
	* @returns {RecipeSpendLine}
	*/
	static lineFor(component, chosen) {
		const perCraft = component.quantity();
		if (chosen === null) {
			return {
				name: component.getName(),
				iconIndex: component.getIconIndex(),
				perCraft,
				held: component.getHandledQuantity()
			};
		}
		return {
			name: chosen.name,
			iconIndex: chosen.iconIndex,
			perCraft,
			held: $gameParty.numItems(chosen)
		};
	}
	/**
	* What two ingredients must share before they count as the same thing leaving the bag.
	*
	* Gold and SDP key on a string because {@link CraftingComponent.getItem} builds them a fresh object every call,
	* so two gold costs would never merge if they keyed on identity. Database rows are shared instances out of the
	* `$data*` tables and key on themselves.
	* @param {CraftingComponent} component The ingredient being keyed.
	* @param {RPG_Item|RPG_Weapon|RPG_Armor|null} chosen The entry the player named, or null if they have not.
	* @returns {RPG_Item|RPG_Weapon|RPG_Armor|string} The identity two ingredients must match on to merge.
	*/
	static keyFor(component, chosen) {
		if (chosen !== null) return chosen;
		if (component.isGold()) return "gold";
		if (component.isSdp()) return "sdp";
		return component.getItem();
	}
	/**
	* One line per distinct entry, summed across every slot that spends it.
	*
	* Merged rather than per-slot because this describes the transaction: two slots both filled with Big Gelatin take
	* four of them per craft, and listing "Big Gelatin x2" twice invites the reader to think one of the two rows is a
	* duplicate rather than a second cost. It also matches how {@link CraftingRecipe.maxCraftableCount} works out the
	* ceiling, so the bill and the limit can never tell different stories.
	*
	* Takes components rather than the recipe that owns them, so the ingredient panel - which is handed a bare array
	* and never sees a recipe - can resolve through exactly the same path.
	* @param {CraftingComponent[]} components The ingredients being described.
	* @param {Map<number, RPG_Item|RPG_Weapon|RPG_Armor>} selections The entries chosen, keyed by ingredient index.
	* @returns {RecipeSpendLine[]}
	*/
	static aggregated(components, selections) {
		/** @type {Map<RPG_Item|RPG_Weapon|RPG_Armor|string, RecipeSpendLine>} */
		const byEntry = new Map();
		components.forEach((component, index) => {
			const chosen = RecipeSpendResolver.chosenFor(selections, index);
			const key = RecipeSpendResolver.keyFor(component, chosen);
			if (!byEntry.has(key)) {
				byEntry.set(key, RecipeSpendResolver.lineFor(component, chosen));
				return;
			}
			const running = byEntry.get(key);
			running.perCraft += component.quantity();
		});
		return Array.from(byEntry.values());
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/managers/StudyPurchaseService.js
/**
* A static service for buying the knowledge of a recipe from somebody who already has it.
*
* A purchase is three questions and two writes, and none of it belongs in the scene that triggers it -
* a rule kept inside a window is a rule nothing can test. The scene asks for an outcome and decides
* what noise to make about it; everything that decides whether the transaction happens lives here.
*
* Buying is not crafting, and the difference is the whole reason this is separate: crafting spends
* ingredients against a shared tally every time it runs, while a cost is paid once for a thing that
* cannot be bought twice.
*/
var StudyPurchaseService = class StudyPurchaseService {
	/**
	* Constructor.<br/>
	* This is a static class; it should not be instantiated.
	*/
	constructor() {
		throw new Error("The StudyPurchaseService is a static class.");
	}
	/**
	* The reasons a purchase can fail to happen.
	* @type {Object<string, string>}
	*/
	static Reasons = {
		NoRecipe: "no_recipe",
		NotForSale: "not_for_sale",
		AlreadyKnown: "already_known",
		CannotAfford: "cannot_afford"
	};
	/**
	* Buys a recipe, if everything about it permits being bought.
	* @param {CraftingRecipe|null|undefined} recipe The recipe being purchased.
	* @returns {{ purchased: boolean, reason: string|null }}
	*/
	static tryPurchase(recipe) {
		if (recipe === null || recipe === undefined) {
			return StudyPurchaseService.#refusal(StudyPurchaseService.Reasons.NoRecipe);
		}
		if (recipe.isPurchasable() === false) {
			return StudyPurchaseService.#refusal(StudyPurchaseService.Reasons.NotForSale);
		}
		const tracking = $gameParty.getRecipeTrackingByKey(recipe.key);
		if (tracking.isUnlocked() === true) {
			return StudyPurchaseService.#refusal(StudyPurchaseService.Reasons.AlreadyKnown);
		}
		if (recipe.canAffordStudy() === false) {
			return StudyPurchaseService.#refusal(StudyPurchaseService.Reasons.CannotAfford);
		}
		recipe.payStudyCost();
		$gameParty.unlockRecipe(recipe.key);
		return {
			purchased: true,
			reason: null
		};
	}
	/**
	* Builds the outcome of a purchase that did not happen.
	* @param {string} reason Which of {@link StudyPurchaseService.Reasons} explains it.
	* @returns {{ purchased: boolean, reason: string }}
	*/
	static #refusal(reason) {
		return {
			purchased: false,
			reason
		};
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/database/RPG_Base.js
/**
* The ingredient types this entry can satisfy when a recipe asks for a category rather than a
* specific database id.
*
* Empty for the overwhelming majority of database entries, which is the correct answer - most things
* are not ingredients. Only entries deliberately tagged participate in categorical matching, so the
* empty array is a meaningful "this fills no slots" rather than a missing value.
* @returns {string[]}
*/
RPG_Base.prototype.ingredientTypes = function() {
	return RPGManager.getStringsFromNoteByRegex(this, J.JAFTING.EXT.CREATE.RegExp.IngredientType);
};

//#endregion
//#region src/plugins/jafting/ext/create/objects/Game_Party.js
/**
* Extends {@link #initMembers}.<br/>
* Also initializes our jafting members.
*/
J.JAFTING.EXT.CREATE.Aliased.Game_Party.set("initMembers", Game_Party.prototype.initMembers);
Game_Party.prototype.initMembers = function() {
	J.JAFTING.EXT.CREATE.Aliased.Game_Party.get("initMembers").call(this);
	this.initJaftingCreationMembers();
	this.populateJaftingTrackings();
};
/**
* Initializes all members of the jafting system.
*/
Game_Party.prototype.initJaftingCreationMembers = function() {
	/**
	* The shared root namespace for all of J's plugin data.
	*/
	this._j ||= {};
	/**
	* A grouping of all properties associated with the jafting system.
	*/
	this._j._crafting ||= {};
	/**
	* A collection of all recipes being tracked by this party.
	* There should always be one for every recipe imported from the configuration.
	* @type {RecipeTracking[]}
	*/
	this._j._crafting._recipeTrackings = [];
	/**
	* A collection of all categories being tracked by this party.
	* There should always be one for every category imported from the configuration.
	* @type {CategoryTracking[]}
	*/
	this._j._crafting._categoryTrackings = [];
};
/**
* Populates all jafting trackings from the current plugin metadata.
*/
Game_Party.prototype.populateJaftingTrackings = function() {
	this.setRecipeTrackings(J.JAFTING.EXT.CREATE.Metadata.recipes.map((recipe) => new RecipeTracking(recipe.key, recipe.unlockedByDefault)));
	this.setCategoryTrackings(J.JAFTING.EXT.CREATE.Metadata.categories.map((category) => new CategoryTracking(category.key, category.unlockedByDefault)));
};
/**
* Refreshes all the recipe trackings from the plugin metadata.
*/
Game_Party.prototype.updateRecipesFromConfig = function() {
	const trackings = this.getAllRecipeTrackings();
	J.JAFTING.EXT.CREATE.Metadata.recipes.forEach((recipe) => {
		if (!this.canGainEntry(recipe.key)) return;
		const foundTracking = trackings.find((tracking) => tracking.key === recipe.key);
		if (!foundTracking) {
			const newTracking = new RecipeTracking(recipe.key, recipe.unlockedByDefault);
			trackings.push(newTracking);
		}
	});
};
/**
* Refreshes all the category trackings from the plugin metadata.
*/
Game_Party.prototype.updateCategoriesFromConfig = function() {
	const trackings = this.getAllCategoryTrackings();
	J.JAFTING.EXT.CREATE.Metadata.categories.forEach((category) => {
		if (!this.canGainEntry(category.key) || !this.canGainEntry(category.name)) return;
		const found = trackings.find((tracking) => tracking.key === category.key);
		if (!found) {
			const newTracking = new CategoryTracking(category.key, category.unlockedByDefault);
			trackings.push(newTracking);
		}
	});
};
/**
* Gets all jafting recipe trackings.
* @return {RecipeTracking[]}
*/
Game_Party.prototype.getAllRecipeTrackings = function() {
	return this.recipeTrackings();
};
/**
* Gets all jafting category trackings.
* @return {CategoryTracking[]}
*/
Game_Party.prototype.getAllCategoryTrackings = function() {
	return this.categoryTrackings();
};
/**
* Gets all recipe trackings that are unlocked.
* @return {RecipeTracking[]}
*/
Game_Party.prototype.getUnlockedRecipeTrackings = function() {
	return this.getAllRecipeTrackings().filter((recipe) => recipe.isUnlocked());
};
/**
* Gets all category trackings that are unlocked.
* @return {CategoryTracking[]}
*/
Game_Party.prototype.getUnlockedCategoryTrackings = function() {
	return this.getAllCategoryTrackings().filter((category) => category.isUnlocked());
};
/**
* Gets a current list of all jafting recipes that are unlocked.
* @return {CraftingRecipe[]}
*/
Game_Party.prototype.getUnlockedRecipes = function() {
	const unlockedRecipes = [];
	this.getUnlockedRecipeTrackings().forEach((tracking) => {
		const recipe = this.getRecipeByKey(tracking.key);
		if (!recipe) return;
		unlockedRecipes.push(recipe);
	});
	return unlockedRecipes;
};
/**
* Gets a current list of all jafting categories that are unlocked.
* @return {CraftingCategory[]}
*/
Game_Party.prototype.getUnlockedCategories = function() {
	const unlockedCategories = [];
	this.getUnlockedCategoryTrackings().forEach((tracking) => {
		const category = this.getCategoryByKey(tracking.key);
		if (!category) return;
		unlockedCategories.push(category);
	});
	return unlockedCategories;
};
/**
* Gets all unlocked recipes that are a part of a given category.
* @param {string} categoryKey The category to get all unlocked recipes for.
* @returns {CraftingRecipe[]}
*/
Game_Party.prototype.getUnlockedRecipesByCategory = function(categoryKey) {
	const recipes = this.getUnlockedRecipes();
	const unlocked = recipes.filter((recipe) => recipe.categoryKeys.includes(categoryKey));
	return unlocked;
};
/**
* Gets every recipe of a given category that a shop could put on its shelf.
*
* Three filters, and leaving any one of them out breaks the shop in a different way:
*
* - **Carries a cost.** Nothing authored before study existed has one, so without this the shelf holds
*   every recipe in the game, priced at nothing.
* - **{@link #canGainEntry}.** The divider rows that pad the configuration are never *unlocked*, which
*   is the only reason nobody has ever seen one. A shelf built out of what is locked is built out of
*   precisely the rows that guard exists to hide.
* - **Belongs to the category.** The shop shows one category at a time, as the crafting menu does.
*
* Note that this deliberately does *not* filter out what the party already knows. A recipe already
* learned still belongs on the shelf, greyed and sorted to the bottom, because a shop that hides what
* you have bought cannot show you how much of it there was.
* @param {string} categoryKey The category to get all purchasable recipes for.
* @returns {CraftingRecipe[]}
*/
Game_Party.prototype.getPurchasableRecipesByCategory = function(categoryKey) {
	const recipesMap = this.getAllRecipesAsMap();
	const allRecipes = Array.from(recipesMap.values());
	return allRecipes.filter((recipe) => recipe.isPurchasable()).filter((recipe) => this.canGainEntry(recipe.key)).filter((recipe) => recipe.categoryKeys.includes(categoryKey));
};
/**
* Gets all unlocked recipes that are a part of a given category that have
* also been crafted at least once.
* @param {string} categoryKey The category to get all unlocked recipes for.
* @returns {CraftingRecipe[]}
*/
Game_Party.prototype.getCraftedRecipeCountByCategoryKey = function(categoryKey) {
	const unlocked = this.getUnlockedRecipesByCategory(categoryKey);
	if (!unlocked.length) return 0;
	const keys = unlocked.map((recipe) => recipe.key);
	const trackings = this.getUnlockedRecipeTrackings().filter((recipe) => keys.includes(recipe.key)).filter((recipe) => recipe.hasBeenCrafted());
	return trackings.length;
};
/**
* Returns a map of all jafting recipes keyed by the recipe's key.
* @return {Map<string, CraftingRecipe>}
*/
Game_Party.prototype.getAllRecipesAsMap = function() {
	return J.JAFTING.EXT.CREATE.Metadata.recipesMap;
};
/**
* Gets the recipe tracking associated with a specific key.
* @param {string} key The key of the recipe tracking to find.
* @return {RecipeTracking}
*/
Game_Party.prototype.getRecipeTrackingByKey = function(key) {
	return this.getAllRecipeTrackings().find((tracked) => tracked.key === key);
};
/**
* Get a jafting recipe by its key.
* @param {string} key The key of the recipe to find.
* @return {CraftingRecipe}
*/
Game_Party.prototype.getRecipeByKey = function(key) {
	return this.getAllRecipesAsMap().get(key);
};
/**
* Returns a map of all jafting categories keyed by the category's key.
* @return {Map<string, CraftingCategory>}
*/
Game_Party.prototype.getAllCategoriesAsMap = function() {
	return J.JAFTING.EXT.CREATE.Metadata.categoriesMap;
};
/**
* Get a jafting category by its key.
* @param {string} key The key of the category to find.
* @return {CraftingCategory}
*/
Game_Party.prototype.getCategoryByKey = function(key) {
	return this.getAllCategoriesAsMap().get(key);
};
/**
* Gets the category tracking associated with a specific key.
* @param {string} key The key of the category tracking to find.
* @return {CategoryTracking}
*/
Game_Party.prototype.getCategoryTrackingByKey = function(key) {
	return this.getAllCategoryTrackings().find((tracked) => tracked.key === key);
};
/**
* Locks a recipe associated with the given key.
* @param {string} key The key of the recipe to lock.
*/
Game_Party.prototype.lockRecipe = function(key) {
	const tracking = this.getRecipeTrackingByKey(key);
	if (!tracking) {
		Diagnostics.error("J-JAFTING-Creation", `the recipe key of ${key} was not found in the list of recipes to lock.`);
		return;
	}
	tracking.lock();
};
/**
* Unlocks a recipe associated with the given key.
* @param {string} key The key of the recipe to unlock.
*/
Game_Party.prototype.unlockRecipe = function(key) {
	const tracking = this.getRecipeTrackingByKey(key);
	if (!tracking) {
		const problem = `the recipe key of ${key} was not found in the list of recipes to unlock.`;
		Diagnostics.error("J-JAFTING-Creation", problem);
		return;
	}
	tracking.unlock();
};
/**
* Locks a category associated with the given key.
* @param {string} key The key of the category to lock.
*/
Game_Party.prototype.lockCategory = function(key) {
	const tracking = this.getCategoryTrackingByKey(key);
	if (!tracking) {
		const problem = `the category key of ${key} was not found in the list of categories to lock.`;
		Diagnostics.error("J-JAFTING-Creation", problem);
		return;
	}
	tracking.lock();
};
/**
* Unlocks a category associated with the given key.
* @param {string} key The key of the category to unlock.
*/
Game_Party.prototype.unlockCategory = function(key) {
	const tracking = this.getCategoryTrackingByKey(key);
	if (!tracking) {
		const problem = `the category key of ${key} was not found in the list of categories to unlock.`;
		Diagnostics.error("J-JAFTING-Creation", problem);
		return;
	}
	tracking.unlock();
};
/**
* Unlocks all implemented categories.
*/
Game_Party.prototype.unlockAllCategories = function() {
	this.getAllCategoryTrackings().filter((tracking) => this.canGainEntry(tracking.key)).forEach((tracking) => tracking.unlock());
};
/**
* Locks all implemented categories.
*/
Game_Party.prototype.lockAllCategories = function() {
	this.getAllCategoryTrackings().forEach((tracking) => tracking.lock());
};
/**
* Unlocks all implemented recipes.
*/
Game_Party.prototype.unlockAllRecipes = function() {
	this.getAllRecipeTrackings().filter((tracking) => this.canGainEntry(tracking.key)).forEach((tracking) => tracking.unlock());
};
/**
* Locks all implemented recipes.
*/
Game_Party.prototype.lockAllRecipes = function() {
	this.getAllRecipeTrackings().forEach((tracking) => tracking.lock());
};
/**
* Whether or not a named entry should be unlockable.
* This is mostly for skipping recipe names that are used as dividers in the list.
* @param {string} name The name of the entry.
* @return {boolean} True if the entry can be gained, false otherwise.
*/
Game_Party.prototype.canGainEntry = function(name) {
	if (name === null) return false;
	if (name.trim().length === 0) return false;
	if (name.startsWith("_")) return false;
	if (name.startsWith("==")) return false;
	if (name.includes("-- empty --")) return false;
	return true;
};
/**
* Adds +1 proficiency to all recipe trackings, revealing them if they were previously masked.
* This is mostly for debugging purposes.
*/
Game_Party.prototype.revealAllKnownRecipes = function() {
	this.getAllRecipeTrackings().filter((tracking) => this.canGainEntry(tracking.key)).forEach((tracking) => tracking.improveProficiency(1));
};
/**
* Completely unlocks all recipes and categories and reveals them if they would be otherwise masked.
* This is mostly for debugging purposes.
*/
Game_Party.prototype.unlockEverythingCompletely = function() {
	this.unlockAllRecipes();
	this.unlockAllCategories();
	this.revealAllKnownRecipes();
};
/**
* Totals how many recipes have been crafted across several categories, and writes it to a variable.<br/>
* Event scripts call this to gate dialogue on crafting progress, so the categories arrive as one array,
* never spread into separate arguments.
* @param {number} variableId The game variable to write the total into.
* @param {string[]} categoryKeys The key of every category to count.
*/
Game_Party.prototype.updateVariableWithCraftedCountByCategories = function(variableId, categoryKeys) {
	let count = 0;
	categoryKeys.forEach((categoryKey) => {
		count += this.getCraftedRecipeCountByCategoryKey(categoryKey);
	}, this);
	$gameVariables.setValue(variableId, count);
};
/**
* Gets the recipe trackings.
* @returns {RecipeTracking[]} The recipeTrackings.
*/
Game_Party.prototype.recipeTrackings = function() {
	return this._j._crafting._recipeTrackings;
};
/**
* Sets the recipe trackings.
* @param {RecipeTracking[]} newRecipeTrackings The new recipeTrackings.
*/
Game_Party.prototype.setRecipeTrackings = function(newRecipeTrackings) {
	this._j._crafting._recipeTrackings = newRecipeTrackings;
};
/**
* Gets the category trackings.
* @returns {CategoryTracking[]} The categoryTrackings.
*/
Game_Party.prototype.categoryTrackings = function() {
	return this._j._crafting._categoryTrackings;
};
/**
* Sets the category trackings.
* @param {CategoryTracking[]} newCategoryTrackings The new categoryTrackings.
*/
Game_Party.prototype.setCategoryTrackings = function(newCategoryTrackings) {
	this._j._crafting._categoryTrackings = newCategoryTrackings;
};

//#endregion
//#region src/plugins/jafting/ext/create/objects/Game_System.js
/**
* Extends {@link #onAfterLoad}.<br/>
* Updates the database with the tracked refined equips.
*/
J.JAFTING.EXT.CREATE.Aliased.Game_System.set("onAfterLoad", Game_System.prototype.onAfterLoad);
Game_System.prototype.onAfterLoad = function() {
	J.JAFTING.EXT.CREATE.Aliased.Game_System.get("onAfterLoad").call(this);
	$gameParty.updateRecipesFromConfig();
	$gameParty.updateCategoriesFromConfig();
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_CreationDescription.js
var Window_CreationDescription = class extends Window_Help {
	constructor(rect) {
		super(rect);
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_RecipeList.js
/**
* A window containing the list of all crafting recipes.
*/
var Window_RecipeList = class extends Window_FilterableList {
	/**
	* Constructor.
	* @param {Rectangle} rect The rectangle that represents this window.
	*/
	constructor(rect) {
		super(rect);
	}
	/**
	* Overrides {@link Window_FilterableList.initialFilterKey}.<br/>
	* Starts on no category rather than on the everything-sentinel.
	*
	* A recipe declares the categories it belongs to, and none of them is the everything-sentinel, so
	* starting there would quietly show an empty list. An empty key says the same thing honestly, and the
	* scene points this at a real category before the player ever sees it.
	* @returns {string}
	*/
	initialFilterKey() {
		return String.empty;
	}
	/**
	* Sets the current category and updates the list of available recipes.
	* @param {string} newCategory The new jafting category to consider.
	*/
	setCurrentCategory(newCategory) {
		this.setFilterKey(newCategory);
	}
	/**
	* Gets the current category to filter recipes by.
	* @return {string}
	*/
	getCurrentCategory() {
		return this.filterKey();
	}
	/**
	* Implements {@link Window_FilterableList.sourceItems}.<br/>
	* Every recipe the party has learned that this station actually deals in.
	*
	* Scoped to the unlocked categories, which is how a station says what it makes: the calling event
	* unlocks its own and locks them again afterwards. Without this the mortar and pestle would happily
	* offer to fry a pile of wings.
	* @returns {CraftingRecipe[]}
	*/
	sourceItems() {
		const stockedKeys = $gameParty.getUnlockedCategories().map((category) => category.key);
		const stocked = new Set(stockedKeys);
		return $gameParty.getUnlockedRecipes().filter((recipe) => recipe.categoryKeys.some((key) => stocked.has(key)));
	}
	/**
	* Implements {@link Window_FilterableList.matchesFilter}.<br/>
	* Whether a recipe is filed under the category being browsed.
	* @param {CraftingRecipe} recipe The recipe driving this step.
	* @param {string} filterKey The category key being browsed.
	* @returns {boolean}
	*/
	matchesFilter(recipe, filterKey) {
		if (filterKey === FilterCycle.ALL) return true;
		return recipe.categoryKeys.includes(filterKey);
	}
	/**
	* Implements {@link Window_FilterableList.isActionable}.<br/>
	* A recipe is actionable when the party holds everything it asks for.
	* @param {CraftingRecipe} recipe The recipe driving this step.
	* @returns {boolean}
	*/
	isActionable(recipe) {
		return recipe.canCraft();
	}
	/**
	* Builds a {@link BuiltWindowCommand} based on the recipe data.
	* @param {CraftingRecipe} recipe The recipe data.
	* @returns {BuiltWindowCommand}
	*/
	buildCommand(recipe) {
		return new WindowCommandBuilder(recipe.getRecipeName()).setSymbol(recipe.key).setExtensionData(recipe).setHelpText(recipe.getRecipeDescription()).setIconIndex(recipe.getRecipeIcon()).setEnabled(recipe.canCraft()).build();
	}
	/**
	* Overwrites {@link #itemHeight}.<br/>
	* Makes the command rows smaller so there can be additional recipeeeees.
	* @returns {number}
	*/
	itemHeight() {
		return this.lineHeight();
	}
	/**
	* Overwrites {@link #drawBackgroundRect}.<br/>
	* Prevents the rendering of the backdrop of each line in the window.
	* @param {Rectangle} _ The rectangle to draw the background for.
	* @override
	*/
	drawBackgroundRect(_) {}
	/**
	* Overrides {@link Window_FilterableList.emptyListText}.<br/>
	* Names the reason this lane is bare, which is always the same reason.
	*
	* A category the player has learned nothing in is the ordinary early state of every lane but one, so
	* this is read far more often than it sounds like it would be.
	* @returns {string}
	*/
	emptyListText() {
		return "No recipes known here.";
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_RecipeDetails.js
var Window_RecipeDetails = class Window_RecipeDetails extends Window_Base {
	/**
	* Fourth-column divider is drawn this many pixels left of that column's origin; header rules must not extend past
	* this.
	*/
	static #DETAIL_DIVIDER_LEFT_OFFSET = 12;
	/**
	* Horizontal rule under each component header is inset this many pixels from each band edge (matches
	* {@link #DETAIL_DIVIDER_LEFT_OFFSET} so column 3 rules never cross the divider).
	*/
	static #COMPONENT_HEADER_RULE_SIDE_INSET = Window_RecipeDetails.#DETAIL_DIVIDER_LEFT_OFFSET;
	static #COMPONENT_HEADER_RULE_GAP_BEFORE = 2;
	static #COMPONENT_HEADER_RULE_HEIGHT = 3;
	static #COMPONENT_HEADER_RULE_GAP_AFTER = 8;
	/**
	* The currently selected recipe being detailed.
	* @type {CraftingRecipe}
	*/
	_currentRecipe = null;
	/**
	* True if the text of this list should be masked, false otherwise.
	* @type {boolean}
	*/
	needsMasking = false;
	constructor(rect) {
		super(rect);
	}
	getCurrentRecipe() {
		return this._currentRecipe;
	}
	setCurrentRecipe(recipe) {
		this._currentRecipe = recipe;
	}
	setNeedsMasking(needsMasking) {
		this.needsMasking = needsMasking;
	}
	/**
	* How much of the inner width the detail pane keeps, leaving the rest to the three columns.
	*
	* A sixth rather than a quarter: the pane holds a handful of short stat rows, while the columns hold
	* ingredient names long enough to collide with their own quantities.
	* @type {number}
	*/
	static #DETAIL_PANE_RATIO = 1 / 6;
	/**
	* Splits the inner width into the three component columns and the detail pane beside them, for
	* sibling list windows sized by scene layout.
	* @param {number} innerWidth inner pixel width (typically window width minus padding on both sides).
	* @returns {{ cw: number, remainder: number, detailWidth: number }} cw = one column; remainder =
	* leftover pixels belonging to the last column; detailWidth = the pane.
	*/
	static componentColumnWidths(innerWidth) {
		const columnsWidth = innerWidth - Math.floor(innerWidth * Window_RecipeDetails.#DETAIL_PANE_RATIO);
		const cw = Math.max(80, Math.floor(columnsWidth / 3));
		const remainder = Math.max(0, columnsWidth - cw * 3);
		const detailWidth = Math.max(0, innerWidth - cw * 3 - remainder);
		return {
			cw,
			remainder,
			detailWidth
		};
	}
	/**
	* Italic subtext under each column title — kept in one place so wrapping math and drawing stay aligned.
	*/
	static #SUBTEXT_INGREDIENTS = "Materials consumed when crafting this recipe.";
	static #SUBTEXT_TOOLS = "Materials required to craft this recipe.";
	static #SUBTEXT_OUTPUTS = "Materials generated when the recipe is crafted.";
	/**
	* Inner Y where ingredient / tool / output list windows should start (below the tallest header band).
	* @returns {number}
	*/
	componentListRowsInnerStartY() {
		return this.recipeComponentHeaderBandEndInnerY();
	}
	/**
	* Inner Y just below the unified horizontal rules under INGREDIENTS / TOOLS / OUTPUTS.
	* @returns {number}
	*/
	recipeComponentHeaderBandEndInnerY() {
		const cw = this.detailsQuarterWidth();
		const { ruleTopY } = this.tripleColumnHeaderRuleTopInnerY(cw);
		const ruleH = Window_RecipeDetails.#COMPONENT_HEADER_RULE_HEIGHT;
		const gapAfterRule = Window_RecipeDetails.#COMPONENT_HEADER_RULE_GAP_AFTER;
		return ruleTopY + ruleH + gapAfterRule;
	}
	/**
	* Prepares the smaller italic face used under column titles.
	*/
	prepareItalicsSubtextFont() {
		this.resetFontSettings();
		this.modFontSize(-12);
		this.toggleItalics();
	}
	/**
	* Restores default font after italic subtext measurement or drawing.
	*/
	restoreAfterItalicsSubtextFont() {
		this.toggleItalics();
		this.resetFontSettings();
	}
	/**
	* Wraps plain text to fit width using the current font metrics (caller sets face).
	*
	* @param {string} text The text driving this step.
	* @param {number} maxWidth The max width driving this step.
	* @returns {string[]}
	*/
	splitLongToken(token, maxWidth) {
		const segments = [];
		let chunk = "";
		for (let ci = 0; ci < token.length; ci++) {
			const next = chunk + token.charAt(ci);
			if (this.textWidth(next) <= maxWidth) {
				chunk = next;
			} else {
				if (chunk.length > 0) {
					segments.push(chunk);
				}
				chunk = token.charAt(ci);
			}
		}
		if (chunk.length > 0) {
			segments.push(chunk);
		}
		return segments;
	}
	wrapPlainTextToLines(text, maxWidth) {
		if (text === "") {
			return [""];
		}
		const words = text.split(/\s+/);
		const lines = [];
		let line = "";
		for (let wi = 0; wi < words.length; wi++) {
			const word = words[wi];
			const trial = line.length === 0 ? word : `${line} ${word}`;
			if (this.textWidth(trial) <= maxWidth) {
				line = trial;
				continue;
			}
			if (line.length > 0) {
				lines.push(line);
				line = "";
			}
			if (this.textWidth(word) <= maxWidth) {
				line = word;
			} else {
				const segments = this.splitLongToken(word, maxWidth);
				for (let si = 0; si < segments.length; si++) {
					if (si < segments.length - 1) {
						lines.push(segments[si]);
					} else {
						line = segments[si];
					}
				}
			}
		}
		if (line.length > 0) {
			lines.push(line);
		}
		if (lines.length === 0) {
			lines.push("");
		}
		return lines;
	}
	/**
	* Measures wrapped lines for italic subtext at the standard recipe-detail size.
	*
	* @param {string} subtext The subtext driving this step.
	* @param {number} bandWidth The band width driving this step.
	* @returns {string[]}
	*/
	measureItalicSubtextLines(subtext, bandWidth) {
		this.prepareItalicsSubtextFont();
		const usableW = Math.max(1, bandWidth - 4);
		const lines = this.wrapPlainTextToLines(subtext, usableW);
		this.restoreAfterItalicsSubtextFont();
		return lines;
	}
	/**
	* Computes the shared rule baseline for all three columns (max of per-column title + wrapped subtext heights).
	*
	* @param {number} cw column inner width
	* @returns {{ ruleTopY: number, layouts: { titleH: number, lines: string[], subLineHeight: number }[] }}
	*/
	tripleColumnHeaderRuleTopInnerY(cw) {
		const subtexts = [
			Window_RecipeDetails.#SUBTEXT_INGREDIENTS,
			Window_RecipeDetails.#SUBTEXT_TOOLS,
			Window_RecipeDetails.#SUBTEXT_OUTPUTS
		];
		this.prepareItalicsSubtextFont();
		const subLineHeight = this.lineHeight();
		this.restoreAfterItalicsSubtextFont();
		const layouts = [];
		for (let i = 0; i < 3; i++) {
			this.resetFontSettings();
			this.modFontSize(4);
			this.toggleBold();
			const titleH = this.lineHeight();
			this.toggleBold();
			const lines = this.measureItalicSubtextLines(subtexts[i], cw);
			layouts.push({
				titleH,
				lines,
				subLineHeight
			});
		}
		const gapBeforeRule = Window_RecipeDetails.#COMPONENT_HEADER_RULE_GAP_BEFORE;
		let maxContentBottom = 0;
		for (let i = 0; i < 3; i++) {
			const L = layouts[i];
			const bottom = L.titleH + L.lines.length * L.subLineHeight;
			if (bottom > maxContentBottom) {
				maxContentBottom = bottom;
			}
		}
		const ruleTopY = maxContentBottom + gapBeforeRule;
		return {
			ruleTopY,
			layouts
		};
	}
	/**
	* Draws title + wrapped subtext for one column; horizontal rules are drawn separately at a shared Y.
	*
	* @param {number} x The x driving this step.
	* @param {number} y The y driving this step.
	* @param {number} bandWidth The band width driving this step.
	* @param {string} title The title driving this step.
	* @param {string[]} lines The lines driving this step.
	* @param {number} subLineHeight The sub line height driving this step.
	*/
	drawColumnTitleAndSubtext(x, y, bandWidth, title, lines, subLineHeight) {
		this.resetFontSettings();
		this.modFontSize(4);
		this.toggleBold();
		this.drawText(title, x, y, bandWidth, Window_Base.TextAlignments.Left);
		let cursor = y + this.lineHeight();
		this.toggleBold();
		this.prepareItalicsSubtextFont();
		for (let li = 0; li < lines.length; li++) {
			this.drawText(lines[li], x, cursor, bandWidth, Window_Base.TextAlignments.Left);
			cursor += subLineHeight;
		}
		this.restoreAfterItalicsSubtextFont();
	}
	/**
	* Width of one component column (ingredients, tools, outputs).
	* @returns {number}
	*/
	detailsQuarterWidth() {
		const { cw } = Window_RecipeDetails.componentColumnWidths(this.innerWidth);
		return cw;
	}
	/**
	* Width of the detail pane sitting beside the three columns.
	* @returns {number}
	*/
	detailsFourthBandWidth() {
		const { detailWidth } = Window_RecipeDetails.componentColumnWidths(this.innerWidth);
		return detailWidth;
	}
	/**
	* Max text width in the fourth (detail) column after margins.
	* @returns {number}
	*/
	detailsQuarterTextWidth() {
		return Math.max(56, this.detailsFourthBandWidth() - 10);
	}
	/**
	* Implements {@link Window_Base.drawContent}.<br/>
	* Draws the recipe details header bands and the primary output column.
	*/
	drawContent() {
		if (!this.canDrawContent()) return;
		const [x, y] = [0, 0];
		const { cw, remainder, detailWidth } = Window_RecipeDetails.componentColumnWidths(this.innerWidth);
		const { ruleTopY, layouts } = this.tripleColumnHeaderRuleTopInnerY(cw);
		const titles = [
			"INGREDIENTS",
			"TOOLS",
			"OUTPUTS"
		];
		const inset = Window_RecipeDetails.#COMPONENT_HEADER_RULE_SIDE_INSET;
		const ruleH = Window_RecipeDetails.#COMPONENT_HEADER_RULE_HEIGHT;
		for (let col = 0; col < 3; col++) {
			const L = layouts[col];
			this.drawColumnTitleAndSubtext(x + cw * col, y, cw, titles[col], L.lines, L.subLineHeight);
			const ruleW = Math.max(1, cw - inset * 2);
			this.drawHorizontalLine(x + cw * col + inset, ruleTopY, ruleW, ruleH);
		}
		this.drawPrimaryOutput(x + cw * 3 + remainder, y, detailWidth);
	}
	/**
	* Determines if the content for this window can be drawn.
	* @return {boolean}
	*/
	canDrawContent() {
		if (this.getCurrentRecipe() === undefined || this.getCurrentRecipe() === null) return false;
		return true;
	}
	/**
	* @param {number} x The x driving this step.
	* @param {number} y The y driving this step.
	* @param {number} bandWidth width of the fourth (detail) column
	*/
	drawPrimaryOutput(x, y, bandWidth) {
		this.resetFontSettings();
		this.drawVerticalLine(x - Window_RecipeDetails.#DETAIL_DIVIDER_LEFT_OFFSET, y, this.innerHeight, 3);
		const lh = this.lineHeight();
		const textW = Math.max(48, bandWidth - 8);
		const proficiency = `Proficiency: ${this.getCurrentRecipe().getProficiency()}`;
		this.drawText(proficiency, x, y, textW);
		const bodyY = this.componentListRowsInnerStartY();
		const primaryOutput = this.getCurrentRecipe().outputs.at(0);
		switch (primaryOutput.getComponentType()) {
			case CraftingComponent.Types.Item:
				this.drawPrimaryOutputItem(x, bodyY);
				break;
			case CraftingComponent.Types.Weapon:
				this.drawPrimaryOutputWeaponOrArmor(x, bodyY);
				break;
			case CraftingComponent.Types.Armor:
				this.drawPrimaryOutputWeaponOrArmor(x, bodyY);
				break;
			case CraftingComponent.Types.Gold:
				this.drawPrimaryOutputGold(x, bodyY);
				break;
			case CraftingComponent.Types.SDP:
				this.drawPrimaryOutputSdp(x, bodyY);
				break;
		}
		this.drawText(String.empty, x, bodyY + lh * 1, bandWidth);
	}
	drawPrimaryOutputItem(x, y) {
		const lh = this.lineHeight() - 4;
		const output = this.getCurrentRecipe().outputs.at(0).getItem();
		const lifeY = y + lh * 1;
		this.drawLifeMessage(output, x, lifeY);
		const magiY = y + lh * 2;
		this.drawMagiMessage(output, x, magiY);
		const techY = y + lh * 3;
		this.drawTechMessage(output, x, techY);
		const revivalY = y + lh * 5;
		this.drawRevival(output, x, revivalY);
		const statesY = y + lh * 7;
		this.drawFoodStateChanges(output, x, statesY);
	}
	drawLifeMessage(output, x, y) {
		this.resetFontSettings();
		let percentRecovered = 0;
		let flatRecovered = 0;
		const foundRecovery = output.effects.find((effect) => effect.code === Game_Action.EFFECT_RECOVER_HP);
		if (foundRecovery) {
			percentRecovered = Math.round(foundRecovery.value1 * 100);
			flatRecovered = foundRecovery.value2;
		}
		let recoveryMessage = ``;
		if (flatRecovered !== 0) recoveryMessage += `${flatRecovered}`;
		if (percentRecovered !== 0) recoveryMessage += ` +${percentRecovered}%`;
		this.drawIcon(IconManager.param(0), x, y);
		if (percentRecovered === 0 && flatRecovered === 0) {
			this.processColorChange(7);
			recoveryMessage = `0`;
		} else {
			this.processColorChange(21);
		}
		if (this.needsMasking) {
			recoveryMessage = "??";
		}
		this.drawText(recoveryMessage.trim(), x + 40, y, this.detailsQuarterTextWidth() - 40);
	}
	drawMagiMessage(output, x, y) {
		this.resetFontSettings();
		let percentRecovered = 0;
		let flatRecovered = 0;
		const foundRecovery = output.effects.find((effect) => effect.code === Game_Action.EFFECT_RECOVER_MP);
		if (foundRecovery) {
			percentRecovered = Math.round(foundRecovery.value1 * 100);
			flatRecovered = foundRecovery.value2;
		}
		let recoveryMessage = ``;
		if (flatRecovered !== 0) recoveryMessage += `${flatRecovered}`;
		if (percentRecovered !== 0) recoveryMessage += ` +${percentRecovered}%`;
		this.drawIcon(IconManager.param(1), x, y);
		if (percentRecovered === 0 && flatRecovered === 0) {
			this.processColorChange(7);
			recoveryMessage = `0`;
		} else {
			this.processColorChange(23);
		}
		if (this.needsMasking) {
			recoveryMessage = "??";
		}
		this.drawText(recoveryMessage.trim(), x + 40, y, this.detailsQuarterTextWidth() - 40);
	}
	drawTechMessage(output, x, y) {
		this.resetFontSettings();
		let flatRecovered = 0;
		const foundRecovery = output.effects.find((effect) => effect.code === Game_Action.EFFECT_GAIN_TP);
		if (foundRecovery) flatRecovered = foundRecovery.value1;
		let recoveryMessage = ``;
		if (flatRecovered !== 0) recoveryMessage += `${flatRecovered}`;
		this.drawIcon(IconManager.maxTp(), x, y);
		if (flatRecovered === 0) {
			this.processColorChange(7);
			recoveryMessage = `0`;
		} else {
			this.processColorChange(29);
		}
		if (this.needsMasking) {
			recoveryMessage = "??";
		}
		this.drawText(recoveryMessage, x + 40, y, this.detailsQuarterTextWidth() - 40);
	}
	drawRevival(output, x, y) {
		this.resetFontSettings();
		const revivalEffect = output.effects.find((effect) => effect.code === Game_Action.EFFECT_REMOVE_STATE && effect.dataId === $gameParty.leader().deathStateId());
		this.drawIcon($dataStates.at(1).iconIndex, x, y);
		let text = revivalEffect ? `Revival ${revivalEffect.value1 * 100}%` : `Cannot revive.`;
		if (this.needsMasking) {
			text = "??";
		}
		const textX = x + 40;
		this.drawText(text, textX, y);
	}
	drawFoodStateChanges(output, x, y) {
		this.resetFontSettings();
		const foodStateEffects = output.effects.filter((effect) => effect.code === Game_Action.EFFECT_ADD_STATE && this.foodStateIds().includes(effect.dataId));
		const lh = this.lineHeight() - 4;
		const forEacher = (foodStateEffect, index) => {
			/** @type {RPG_State} */
			const foodState = $dataStates.at(foodStateEffect.dataId);
			const foodStateY = y + index * lh;
			this.drawIcon(foodState.iconIndex, x, foodStateY);
			const foodStateText = `${foodState.name}`;
			const foodStateNameX = x + 40;
			const nameCellW = this.detailsQuarterTextWidth() - 48;
			this.drawText(foodStateText, foodStateNameX, foodStateY, nameCellW);
			const foodStateEffectChance = this.needsMasking ? "?" : `${foodStateEffect.value1 * 100}%`;
			this.drawText(foodStateEffectChance, foodStateNameX, foodStateY, nameCellW, "right");
		};
		foodStateEffects.forEach(forEacher, this);
	}
	foodStateIds() {
		return [
			82,
			83,
			84,
			85,
			86,
			87,
			88
		];
	}
	drawPrimaryOutputWeaponOrArmor(x, y) {
		const lh = this.lineHeight() - 4;
		const output = this.getCurrentRecipe().outputs.at(0).getItem();
		const coreParamsY = y + lh * 1;
		this.drawCoreParams(output, x, coreParamsY);
		const traitsY = y + lh * 5;
		this.drawTraits(output, x, traitsY);
	}
	/**
	* Draws the eight base parameters a crafted weapon or armor will be worth.
	*
	* Read through {@link RPG_EquipItem#thisBParam} rather than off the `params` array, because an equip's
	* worth for a parameter is that field plus any `<this{PARAM}:N>` tag it carries. Reading the array alone
	* would quietly understate anything authored as a tag.
	* @param {RPG_EquipItem} output The equip this recipe produces.
	* @param {number} x The origin to draw from.
	* @param {number} y The vertical position to draw at.
	*/
	drawCoreParams(output, x, y) {
		this.resetFontSettings();
		const leftX = x;
		const rightX = x + Math.max(72, Math.floor(this.detailsFourthBandWidth() / 2) - 8);
		const lh = this.lineHeight() - 4;
		const mhpY = y;
		const mhp = this.needsMasking ? "??" : output.thisBParam(0);
		this.drawIcon(IconManager.param(0), leftX, mhpY);
		this.drawText(mhp, leftX + 40, mhpY);
		const mmpY = y + lh * 1;
		const mmp = this.needsMasking ? "??" : output.thisBParam(1);
		this.drawIcon(IconManager.param(1), leftX, mmpY);
		this.drawText(mmp, leftX + 40, mmpY);
		const atkY = y + lh * 2;
		const atk = this.needsMasking ? "??" : output.thisBParam(2);
		this.drawIcon(IconManager.param(2), leftX, atkY);
		this.drawText(atk, leftX + 40, atkY);
		const defY = y + lh * 3;
		const def = this.needsMasking ? "??" : output.thisBParam(3);
		this.drawIcon(IconManager.param(3), leftX, defY);
		this.drawText(def, leftX + 40, defY);
		const agiY = y;
		const agi = this.needsMasking ? "??" : output.thisBParam(6);
		this.drawIcon(IconManager.param(6), rightX, agiY);
		this.drawText(agi, rightX + 40, agiY);
		const lukY = y + lh * 1;
		const luk = this.needsMasking ? "??" : output.thisBParam(7);
		this.drawIcon(IconManager.param(7), rightX, lukY);
		this.drawText(luk, rightX + 40, lukY);
		const matY = y + lh * 2;
		const mat = this.needsMasking ? "??" : output.thisBParam(4);
		this.drawIcon(IconManager.param(4), rightX, matY);
		this.drawText(mat, rightX + 40, matY);
		const mdfY = y + lh * 3;
		const mdf = this.needsMasking ? "??" : output.thisBParam(5);
		this.drawIcon(IconManager.param(5), rightX, mdfY);
		this.drawText(mdf, rightX + 40, mdfY);
	}
	drawTraits(output, x, y) {
		this.resetFontSettings();
		const lh = this.lineHeight() - 8;
		const forEacher = (trait, index) => {
			const traitY = y + lh * index;
			let traitMessage = trait.textNameAndValue();
			if (this.needsMasking) {
				traitMessage = traitMessage.replace(/[A-Za-z0-9\-!?',.]/gi, "?");
			}
			this.drawText(traitMessage, x, traitY, this.detailsQuarterTextWidth());
		};
		output.traits.forEach(forEacher, this);
	}
	drawPrimaryOutputGold(x, y) {
		const lh = this.lineHeight() - 4;
		const output = this.getCurrentRecipe().outputs.at(0).getItem();
		const tw = this.detailsQuarterTextWidth();
		this.drawText("Resource:", x, y + lh * 1, tw);
		const resourceY = y + lh * 2;
		this.drawIcon(IconManager.rewardParam(1), x, resourceY);
		this.drawText("Gold", x, resourceY, tw);
		this.drawText(`${output.quantity()}`, x, resourceY, tw, Window_Base.TextAlignments.Right);
	}
	drawPrimaryOutputSdp(x, y) {
		const lh = this.lineHeight() - 4;
		const output = this.getCurrentRecipe().outputs.at(0).getItem();
		const tw = this.detailsQuarterTextWidth();
		this.drawText("Resource:", x, y + lh * 1, tw);
		const resourceY = y + lh * 2;
		this.drawIcon(IconManager.rewardParam(4), x, resourceY);
		this.drawText("SDP", x, resourceY, tw);
		this.drawText(output.quantity(), x, resourceY, tw, Window_Base.TextAlignments.Right);
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_RecipeIngredientList.js
var Window_RecipeIngredientList = class Window_RecipeIngredientList extends Window_Command {
	/**
	* Gets the components.
	* @returns {CraftingComponent[]} The components.
	*/
	components() {
		return this._components;
	}
	/**
	* Gets the entries the player named for the categorical slots.
	* @returns {Map<number, RPG_Item|RPG_Weapon|RPG_Armor>} The chosen entries, keyed by ingredient index.
	*/
	selections() {
		return this._selections;
	}
	/**
	* Points the categorical slots at the entries the player actually chose.
	*
	* Until this is called a categorical slot describes itself, which means the category's name and the biggest
	* eligible stack the party holds. That is a fair preview while browsing and a lie once a choice exists - pick
	* three Big Gelatin while holding twenty-six Small Gel and the untold panel still reads "Small Gel, have 26".
	* @param {Map<number, RPG_Item|RPG_Weapon|RPG_Armor>} selections The chosen entries, keyed by ingredient index.
	*/
	setSelections(selections) {
		this._selections = selections;
		this.refresh();
	}
	/**
	* Forgets the chosen entries, returning every categorical slot to describing its category.
	*
	* Called whenever the craft those choices belonged to ends, one way or another. Choices outliving their craft
	* would have the panel describing a decision the player has already walked away from.
	*/
	clearSelections() {
		this.setSelections(new Map());
	}
	/**
	* Constructor.
	* @param {Rectangle} rect The rectangle that represents this window.
	*/
	constructor(rect) {
		super(rect);
		this.opacity = 0;
	}
	/**
	* Extends {@link #initialize}.<br/>
	* Initializes some additional window properies.
	*/
	initialize(rect) {
		/**
		* The list of components this window should render.
		* @type {CraftingComponent[]}
		*/
		this._components = [];
		/**
		* The entries the player named for the categorical slots, keyed by ingredient index.
		* @type {Map<number, RPG_Item|RPG_Weapon|RPG_Armor>}
		*/
		this._selections = new Map();
		super.initialize(rect);
	}
	setComponents(components) {
		this._components = components;
		this.clearSelections();
	}
	/**
	* Implements {@link #makeCommandList}.<br/>
	* Creates the command list of unlocked crafting categories.
	*/
	makeCommandList() {
		this.clearCommandList();
		const commands = this.buildCommands();
		commands.forEach(this.addBuiltCommand, this);
	}
	/**
	* Builds all commands for this command window.
	* Adds all categories to the list that are unlocked.
	* @returns {BuiltWindowCommand[]}
	*/
	buildCommands() {
		const components = this.components();
		const commands = components.map(this.buildCommand, this);
		return commands;
	}
	/**
	* Builds a {@link BuiltWindowCommand} based on the component data.
	* @param {CraftingComponent} component The component data.
	* @returns {BuiltWindowCommand} The built command based on this enemy.
	*/
	buildCommand(component, index) {
		const chosen = RecipeSpendResolver.chosenFor(this.selections(), index);
		const line = RecipeSpendResolver.lineFor(component, chosen);
		const need = line.perCraft;
		const have = line.held;
		const haveTextColor = have >= need ? 24 : 18;
		const needQuantity = `x${need}`;
		const subtexts = [];
		let missingMessage = `(have: ${have})`;
		if (have < need) {
			missingMessage += ` (missing: ${need - have})`;
		}
		subtexts.push(missingMessage);
		return new WindowCommandBuilder(line.name).setSymbol(`${line.name}-${index}`).setExtensionData(component).setIconIndex(line.iconIndex).setHelpText(line.name).setRightText(needQuantity).setRightColorIndex(haveTextColor).setTextLines(subtexts).build();
	}
	/**
	* Overwrites {@link #itemHeight}.<br/>
	* Makes the command rows bigger so there can be additional lines.
	* @returns {number}
	*/
	itemHeight() {
		return this.lineHeight() * 1.5;
	}
	/**
	* Pixel inset for the first row so {@link Window_Command.prototype.drawItem} subtext name lift does not clip.
	* Matches {@link Window_RecipeDetails} list band and scene list height math.
	* @returns {number}
	*/
	static recipeComponentRowTopInsetPx() {
		return 30;
	}
	/**
	* @returns {number}
	*/
	recipeComponentRowTopInset() {
		return Window_RecipeIngredientList.recipeComponentRowTopInsetPx();
	}
	/**
	* @param {number} index The index driving this step.
	* @returns {Rectangle}
	*/
	itemLineRect(index) {
		const rect = Window_Selectable.prototype.itemLineRect.call(this, index);
		rect.y += this.recipeComponentRowTopInset();
		return rect;
	}
	/**
	* Overwrites {@link #drawBackgroundRect}.<br/>
	* Prevents the rendering of the backdrop of each line in the window.
	* @param {Rectangle} _ The rectangle to draw the background for.
	* @override
	*/
	drawBackgroundRect(_) {}
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_RecipeToolList.js
var Window_RecipeToolList = class extends Window_Command {
	/**
	* Gets the components.
	* @returns {CraftingComponent[]} The components.
	*/
	components() {
		return this._components;
	}
	/**
	* Constructor.
	* @param {Rectangle} rect The rectangle that represents this window.
	*/
	constructor(rect) {
		super(rect);
		this.opacity = 0;
	}
	/**
	* Extends {@link #initialize}.<br/>
	* Initializes some additional window properies.
	*/
	initialize(rect) {
		/**
		* The list of components this window should render.
		* @type {CraftingComponent[]}
		*/
		this._components = [];
		super.initialize(rect);
	}
	setComponents(components) {
		this._components = components;
	}
	/**
	* Implements {@link #makeCommandList}.<br/>
	* Creates the command list of unlocked crafting categories.
	*/
	makeCommandList() {
		this.clearCommandList();
		const commands = this.buildCommands();
		commands.forEach(this.addBuiltCommand, this);
	}
	/**
	* Builds all commands for this command window.
	* Adds all categories to the list that are unlocked.
	* @returns {BuiltWindowCommand[]}
	*/
	buildCommands() {
		const components = this.components();
		const commands = components.map(this.buildCommand, this);
		return commands;
	}
	/**
	* Builds a {@link BuiltWindowCommand} based on the component data.
	* @param {CraftingComponent} component The component data.
	* @returns {BuiltWindowCommand} The built command based on this enemy.
	*/
	buildCommand(component) {
		const need = component.quantity();
		const have = component.getHandledQuantity();
		const haveTextColor = have >= need ? 24 : 18;
		const needQuantity = `x${need}`;
		const subtexts = [];
		let missingMessage = `(have: ${have})`;
		if (have < need) {
			missingMessage += ` (missing: ${need - have})`;
		}
		subtexts.push(missingMessage);
		return new WindowCommandBuilder(component.getName()).setSymbol(`${component.getName()}-${this.index()}`).setExtensionData(component).setIconIndex(component.getIconIndex()).setHelpText(component.getName()).setRightText(needQuantity).setRightColorIndex(haveTextColor).setTextLines(subtexts).build();
	}
	/**
	* Overwrites {@link #itemHeight}.<br/>
	* Makes the command rows bigger so there can be additional lines.
	* @returns {number}
	*/
	itemHeight() {
		return this.lineHeight() * 1.5;
	}
	/**
	* @returns {number}
	*/
	recipeComponentRowTopInset() {
		return Window_RecipeIngredientList.recipeComponentRowTopInsetPx();
	}
	/**
	* @param {number} index The index driving this step.
	* @returns {Rectangle}
	*/
	itemLineRect(index) {
		const rect = Window_Selectable.prototype.itemLineRect.call(this, index);
		rect.y += this.recipeComponentRowTopInset();
		return rect;
	}
	/**
	* Overwrites {@link #drawBackgroundRect}.<br/>
	* Prevents the rendering of the backdrop of each line in the window.
	* @param {Rectangle} _ The rectangle to draw the background for.
	* @override
	*/
	drawBackgroundRect(_) {}
	/**
	* Overwrites {@link Window_Selectable.prototype.drawAllItems}.<br/>
	* Explains an empty TOOLS column instead of leaving it ambiguous.
	* @override
	*/
	drawAllItems() {
		if (this.components().length === 0) {
			this.resetFontSettings();
			this.changeTextColor(ColorManager.normalColor());
			const y = this.recipeComponentRowTopInset();
			this.drawText("No tools required.", 0, y, this.innerWidth, Window_Base.TextAlignments.Center);
			return;
		}
		Window_Command.prototype.drawAllItems.call(this);
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_RecipeOutputList.js
var Window_RecipeOutputList = class extends Window_Command {
	/**
	* Gets the components.
	* @returns {CraftingComponent[]} The components.
	*/
	components() {
		return this._components;
	}
	/**
	* Constructor.
	* @param {Rectangle} rect The rectangle that represents this window.
	*/
	constructor(rect) {
		super(rect);
		this.opacity = 0;
	}
	/**
	* Implements {@link Window_Command.initMembers}.<br/>
	* Initializes the members of this window.
	*
	* `needsMasking` cannot be a class field: JavaScript applies those only after `super()` returns, by
	* which point the command list has already been built from them.
	*/
	initMembers() {
		/**
		* The list of components this window should render.
		* @type {CraftingComponent[]}
		*/
		this._components = [];
		/**
		* True if the text of this list should be masked, false otherwise.
		* @type {boolean}
		*/
		this.needsMasking = false;
	}
	setComponents(components) {
		this._components = components;
	}
	setNeedsMasking(needsMasking) {
		this.needsMasking = needsMasking;
	}
	/**
	* Implements {@link #makeCommandList}.<br/>
	* Creates the command list of unlocked crafting categories.
	*/
	makeCommandList() {
		this.clearCommandList();
		const commands = this.buildCommands();
		commands.forEach(this.addBuiltCommand, this);
	}
	/**
	* Builds all commands for this command window.
	* Adds all categories to the list that are unlocked.
	* @returns {BuiltWindowCommand[]}
	*/
	buildCommands() {
		const components = this.components();
		const commands = components.map(this.buildCommand, this);
		return commands;
	}
	/**
	* Builds a {@link BuiltWindowCommand} based on the component data.
	* @param {CraftingComponent} component The component data.
	* @returns {BuiltWindowCommand} The built command based on this enemy.
	*/
	buildCommand(component) {
		const have = component.getHandledQuantity();
		const subTextLine = `(have: ${have})`;
		const possiblyMaskedOutput = this.needsMasking ? component.getName().replace(/[A-Za-z\-!?',.]/gi, "?") : component.getName();
		const command = new WindowCommandBuilder(possiblyMaskedOutput).setSymbol(`${component.getName()}-${this.index()}`).setExtensionData(component).setIconIndex(component.getIconIndex()).setHelpText(component.getName()).setRightText(`+${component.quantity()}`).addTextLine(subTextLine).build();
		return command;
	}
	/**
	* Overwrites {@link #itemHeight}.<br/>
	* Makes the command rows bigger so there can be additional lines.
	* @returns {number}
	*/
	itemHeight() {
		return this.lineHeight() * 1.5;
	}
	/**
	* @returns {number}
	*/
	recipeComponentRowTopInset() {
		return Window_RecipeIngredientList.recipeComponentRowTopInsetPx();
	}
	/**
	* @param {number} index The index driving this step.
	* @returns {Rectangle}
	*/
	itemLineRect(index) {
		const rect = Window_Selectable.prototype.itemLineRect.call(this, index);
		rect.y += this.recipeComponentRowTopInset();
		return rect;
	}
	/**
	* Overwrites {@link #drawBackgroundRect}.<br/>
	* Prevents the rendering of the backdrop of each line in the window.
	* @param {Rectangle} _ The rectangle to draw the background for.
	* @override
	*/
	drawBackgroundRect(_) {}
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_IngredientSelection.js
/**
* A window for choosing which inventory entry fills a single categorical ingredient slot.
*
* A categorical slot names a kind of thing rather than a database row, so more than one entry can
* satisfy it. This window is where the player says which one they are spending. It never appears for
* an id-based slot, and never for a tool - tools are not consumed, so which one is held cannot matter.
*/
var Window_IngredientSelection = class extends Window_Command {
	/**
	* Implements {@link Window_Command.initMembers}.<br/>
	* Initializes the members of this window.
	*
	* These cannot be class field declarations: JavaScript applies those only after `super()` returns,
	* by which point the command list has already been built from them and found them undefined.
	*/
	initMembers() {
		/**
		* The entries the player may choose between for this slot.
		* @type {(RPG_Item|RPG_Weapon|RPG_Armor)[]}
		*/
		this._entries = [];
		/**
		* How many of the chosen entry the slot will spend.
		* @type {number}
		*/
		this._required = 0;
		/**
		* How much of each entry earlier slots in this same craft have already claimed.
		* @type {Map<RPG_Item|RPG_Weapon|RPG_Armor, number>}
		*/
		this._claimed = new Map();
	}
	/**
	* Gets the entries the player may choose between.
	* @returns {(RPG_Item|RPG_Weapon|RPG_Armor)[]}
	*/
	entries() {
		return this._entries;
	}
	/**
	* Gets how many of the chosen entry this slot will spend.
	* @returns {number}
	*/
	required() {
		return this._required;
	}
	/**
	* Gets the quantities already claimed by earlier slots in this craft.
	* @returns {Map<RPG_Item|RPG_Weapon|RPG_Armor, number>}
	*/
	claimed() {
		return this._claimed;
	}
	/**
	* Sets the entries the player may choose between.
	* @param {(RPG_Item|RPG_Weapon|RPG_Armor)[]} entries The eligible entries.
	*/
	setEntries(entries) {
		this._entries = entries;
	}
	/**
	* Sets how many of the chosen entry this slot will spend.
	* @param {number} required The quantity the slot requires.
	*/
	setRequired(required) {
		this._required = required;
	}
	/**
	* Sets the quantities already claimed by earlier slots in this craft.
	* @param {Map<RPG_Item|RPG_Weapon|RPG_Armor, number>} claimed What earlier slots already took.
	*/
	setClaimed(claimed) {
		this._claimed = claimed;
	}
	/**
	* Points this window at one categorical slot.
	* @param {(RPG_Item|RPG_Weapon|RPG_Armor)[]} entries The entries eligible for the slot.
	* @param {number} required How many of the chosen entry the slot spends.
	* @param {Map<RPG_Item|RPG_Weapon|RPG_Armor, number>} claimed What earlier slots already took.
	*/
	setSlot(entries, required, claimed) {
		this.setEntries(entries);
		this.setRequired(required);
		this.setClaimed(claimed);
	}
	/**
	* How many of the given entry remain after what earlier slots in this craft have claimed.
	*
	* Raw inventory would offer the player an entry an earlier slot has already spoken for, and the
	* craft would then quietly come up short.
	* @param {RPG_Item|RPG_Weapon|RPG_Armor} entry The entry being measured.
	* @returns {number}
	*/
	remainingOf(entry) {
		const alreadyClaimed = this.claimed().has(entry) ? this.claimed().get(entry) : 0;
		return $gameParty.numItems(entry) - alreadyClaimed;
	}
	/**
	* Implements {@link #makeCommandList}.<br/>
	* Creates one command per eligible entry.
	*/
	makeCommandList() {
		this.clearCommandList();
		const commands = this.buildCommands();
		commands.forEach(this.addBuiltCommand, this);
	}
	/**
	* Builds all commands for this command window.
	* @returns {BuiltWindowCommand[]}
	*/
	buildCommands() {
		return this.entries().map(this.buildCommand, this);
	}
	/**
	* Builds a {@link BuiltWindowCommand} for one eligible entry.
	* @param {RPG_Item|RPG_Weapon|RPG_Armor} entry The entry to represent.
	* @returns {BuiltWindowCommand}
	*/
	buildCommand(entry) {
		const remaining = this.remainingOf(entry);
		const need = this.required();
		const isSufficient = remaining >= need;
		const quantityColor = isSufficient ? 24 : 18;
		return new WindowCommandBuilder(entry.name).setSymbol(`entry-${entry.id}`).setExtensionData(entry).setIconIndex(entry.iconIndex).setHelpText(entry.name).setEnabled(isSufficient).setRightText(`x${remaining}`).setRightColorIndex(quantityColor).setTextLines([`(need: ${need})`]).build();
	}
	/**
	* Overwrites {@link #itemHeight}.<br/>
	* Gives each row the two full lines it actually draws.
	*
	* A row carries the entry's name and, beneath it, how many the recipe needs. At one and a half lines the second
	* line has nowhere to go and eats the top of the row below it, which is the sort of thing that reads as a broken
	* window rather than a cramped one.
	* @returns {number}
	*/
	itemHeight() {
		return this.lineHeight() * 2;
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_CraftConfirmation.js
/**
* A window for choosing how many times to craft a recipe, and confirming the craft.
*
* Crafting used to happen the instant a recipe was chosen, which was fine while the recipe named exactly what it
* would spend. Categorical slots changed that: the player now browses their gelatins and picks one, which feels
* like shopping right up until something is destroyed. A confirmation guards that.
*
* It carries a quantity because a prompt that only asks "are you sure" is a tax - players learn to mash through it
* within a session, and it stops protecting anything while still costing a keypress forever. Asking something worth
* answering is what makes it worth reading. It also replaces holding the confirm button to craft repeatedly, which
* was doing quantity selection invisibly and imprecisely.
*
* It floats in the middle of the screen rather than standing in for one of the scene's columns. A prompt borrowing
* a column's geometry looks like that column failed to draw, and this one interrupts the whole scene rather than
* belonging to any single part of it.
*
* The list holds only the two answers. The count is a readout at the base, not a row: the arrows and the shoulders
* change it from wherever the cursor is, so making it selectable would mean navigating to a number before being
* allowed to change it.
*/
var Window_CraftConfirmation = class Window_CraftConfirmation extends Window_Command {
	/**
	* How many repetitions the shoulder buttons add or remove at once.
	* @type {number}
	*/
	static CoarseStep = 10;
	/**
	* The total vertical space the divider block consumes, split evenly above and below the rule itself.
	*
	* The scene adds exactly this to a four-line window height, so the two answer rows, the divider, the quantity
	* line and the legend land inside the contents with nothing left over and nothing clipped.
	* @type {number}
	*/
	static DividerGap = 12;
	/**
	* @constructor
	* @param {Rectangle} rect The rectangle that represents this window.
	*/
	constructor(rect) {
		super(rect);
		this.opacity = 255;
		this.contentsBack.opacity = 255;
		this.contents.opacity = 255;
	}
	/**
	* Overwrites {@link Window_Base.updateBackOpacity}.<br/>
	* Keeps the backdrop solid rather than letting the scene behind it show through.
	*/
	updateBackOpacity() {
		this.backOpacity = 255;
	}
	/**
	* Implements {@link Window_Command.initMembers}.<br/>
	* Initializes the members of this window.
	*
	* These cannot be class field declarations: JavaScript applies those only after `super()` returns, by which point
	* the command list has already been built from them and found them undefined.
	*/
	initMembers() {
		/**
		* How many times the player has asked to craft.
		* @type {number}
		*/
		this._count = 1;
		/**
		* The most repetitions the party's stock allows.
		* @type {number}
		*/
		this._maximum = 1;
		/**
		* What a single craft will take from the party, one line per distinct entry.
		* @type {RecipeSpendLine[]}
		*/
		this._spendLines = [];
	}
	/**
	* Gets what a single craft will take from the party.
	* @returns {RecipeSpendLine[]}
	*/
	spendLines() {
		return this._spendLines;
	}
	/**
	* Sets the bill this prompt is asking about, and reshapes the window around it.
	*
	* The height cannot be settled when the scene builds this window, because it depends on how many distinct entries
	* the chosen recipe spends. A prompt sized for the worst case would sit half-empty for every ordinary recipe.
	* @param {RecipeSpendLine[]} spendLines What one craft takes, one line per distinct entry.
	*/
	setSpendLines(spendLines) {
		this._spendLines = spendLines;
		this.fitToContents();
	}
	/**
	* Shrinks or grows this window to exactly the block it draws, and re-centers it.
	*
	* `Window.move` reshapes the frame but leaves the contents bitmap at its old size, so anything drawn into newly
	* gained space would simply not appear. Recreating the contents is what makes the extra room real.
	*/
	fitToContents() {
		const height = this.requiredHeight();
		const y = Math.floor((Graphics.boxHeight - height) / 2);
		this.move(this.x, y, this.width, height);
		this.createContents();
		this.refresh();
	}
	/**
	* The exact height the two answers, the divider and the readout occupy together.
	*
	* The answers are measured as selectable rows and the readout as lines of text, because those are genuinely
	* different heights - a selectable row is eight pixels taller than the line it contains.
	* @returns {number}
	*/
	requiredHeight() {
		const answers = this.itemHeight() * 2;
		const readout = this.lineHeight() * (this.spendLines().length + 1);
		return answers + Window_CraftConfirmation.DividerGap + readout + this.padding * 2;
	}
	/**
	* Gets how many times the player has asked to craft.
	* @returns {number}
	*/
	count() {
		return this._count;
	}
	/**
	* Sets how many times to craft, clamped to what the stock allows.
	* @param {number} count The requested repetitions.
	*/
	setCount(count) {
		this._count = count.clamp(1, this.maximum());
		this.refresh();
	}
	/**
	* Gets the most repetitions the party's stock allows.
	* @returns {number}
	*/
	maximum() {
		return this._maximum;
	}
	/**
	* Sets the ceiling and starts the count back at one.
	*
	* Always one, never the maximum: a mistimed confirm should cost a single craft rather than the entire stock.
	*
	* The ceiling arrives at one or better and is taken at face value. Both routes into this window gate on
	* `canCraft`, and the categorical route additionally passes through the selection window, which refuses to enable
	* an entry the player holds fewer of than the slot spends - counting what earlier slots already claimed, so two
	* slots reaching for the same entry cannot both be satisfied by one stack. A zero arriving here would mean one of
	* those gates has stopped working, and clamping it away would hide that behind a window offering a craft the
	* party cannot pay for.
	* @param {number} maximum The most repetitions the stock allows; at least one.
	*/
	setMaximum(maximum) {
		this._maximum = maximum;
		this.setCount(1);
	}
	/**
	* Moves the count by some amount.
	*
	* The sound is tied to real movement rather than to the keypress. Held against either end of the range the count
	* stops changing, and a cursor blip per frame for a number that is standing still reads as the window being stuck.
	* @param {number} delta How much to add to the current count; negative removes.
	*/
	adjustCount(delta) {
		const before = this.count();
		this.setCount(before + delta);
		if (this.count() !== before) SoundManager.playCursor();
	}
	/**
	* Implements {@link Window_Command.makeCommandList}.<br/>
	* Builds the two answers to the question.
	*/
	makeCommandList() {
		this.addBuiltCommand(this.buildConfirmCommand());
		this.addBuiltCommand(this.buildCancelCommand());
	}
	/**
	* Builds the answer that performs the craft.
	*
	* The count rides in the label because this is the thing the player is agreeing to, and it should say what it
	* will do without their eyes having to leave the cursor.
	*
	* The ceiling rides alongside it rather than over the list below, where a figure counting crafts would have sat
	* on a heading about ingredients and invited the reader to think it counted those instead.
	* @returns {BuiltWindowCommand}
	*/
	buildConfirmCommand() {
		const label = this.count() === 1 ? "Craft it" : `Craft all ${this.count()}`;
		return new WindowCommandBuilder(label).setSymbol("craft-confirm").setIconIndex(91).setRightText(`${this.count()} / ${this.maximum()}`).build();
	}
	/**
	* Builds the answer that abandons the craft.
	* @returns {BuiltWindowCommand}
	*/
	buildCancelCommand() {
		return new WindowCommandBuilder("Never mind").setSymbol("craft-cancel").setIconIndex(90).build();
	}
	/**
	* Overwrites {@link Window_Scrollable.paint}.<br/>
	* Paints the answers, then the readout beneath them.
	*
	* Vanilla paints only the item rows, so the readout would never appear without this. The guard on contents is the
	* engine's own: a window can be asked to paint before its bitmap exists.
	*/
	paint() {
		if (!this.contents) {
			return;
		}
		this.contents.clear();
		if (this.contentsBack) {
			this.contentsBack.clear();
		}
		this.drawAllItems();
		this.drawQuantityReadout();
	}
	/**
	* Draws the divider and the quantity block that sit below the two answers.
	*
	* Must stay in sync with the height the scene reserves in `getCraftConfirmationRectangle` - two answer rows, this
	* gap, and the two lines drawn here.
	*/
	drawQuantityReadout() {
		const padX = this.itemPadding();
		const width = this.innerWidth - padX * 2;
		const halfGap = Window_CraftConfirmation.DividerGap / 2;
		const dividerY = this.itemHeight() * 2 + halfGap;
		this.changeTextColor(ColorManager.systemColor());
		this.drawHorizontalLine(padX, dividerY, width, 3);
		this.resetFontSettings();
		const amountY = dividerY + halfGap;
		this.changeTextColor(ColorManager.systemColor());
		this.drawText("Ingredients used", padX, amountY, width, "left");
		this.resetTextColor();
		this.drawSpending(padX, amountY + this.lineHeight(), width);
		this.resetFontSettings();
	}
	/**
	* Draws what the batch will actually cost, one indented line per distinct entry.
	*
	* Indented beneath the quantity because that is what these are: the quantity, itemized. Every figure is the
	* per-craft cost multiplied by the current count, so ramping the count shows the real bill moving rather than
	* leaving the player to do the arithmetic on the thing they are about to spend.
	* @param {number} padX The left inset shared with the rest of the readout.
	* @param {number} startY The first line's vertical position.
	* @param {number} width The drawable width available.
	*/
	drawSpending(padX, startY, width) {
		const iconIndent = 24;
		const nameIndent = iconIndent + ImageManager.iconWidth + 4;
		let y = startY;
		this.spendLines().forEach((line) => {
			this.drawIcon(line.iconIndex, padX + iconIndent, y + 2);
			this.drawText(line.name, padX + nameIndent, y, width - nameIndent, "left");
			const owed = line.perCraft * this.count();
			const colorIndex = owed > line.held ? 18 : 24;
			this.changeTextColor(ColorManager.textColor(colorIndex));
			this.drawText(`x${owed}`, padX, y, width, "right");
			this.resetTextColor();
			y += this.lineHeight();
		});
	}
	/**
	* Overwrites {@link Window_Selectable.cursorRight}.<br/>
	* Adds one to the count.
	*
	* Vanilla's implementation moves the cursor between columns and does nothing at all in a single-column list, so
	* the horizontal arrows are free here and this replaces rather than extends it.
	* @param {boolean} _wrap Whether vanilla would have wrapped around the ends; unused.
	*/
	cursorRight(_wrap) {
		this.adjustCount(1);
	}
	/**
	* Overwrites {@link Window_Selectable.cursorLeft}.<br/>
	* Removes one from the count.
	* @param {boolean} _wrap Whether vanilla would have wrapped around the ends; unused.
	*/
	cursorLeft(_wrap) {
		this.adjustCount(-1);
	}
	/**
	* Overwrites {@link Window_Selectable.cursorPagedown}.<br/>
	* Adds the coarse step to the count, bound to R1.
	*
	* Vanilla scrolls a page, which a list of two answers can never do. Note that the engine routes the shoulders
	* through `Input.isTriggered` rather than `isRepeated`, so these are discrete presses while the arrows repeat.
	*/
	cursorPagedown() {
		this.adjustCount(Window_CraftConfirmation.CoarseStep);
	}
	/**
	* Overwrites {@link Window_Selectable.cursorPageup}.<br/>
	* Removes the coarse step from the count, bound to L1.
	*
	* The clamp floors this at one rather than at zero, so a player mashing L1 to get back to a single craft lands on
	* one and stays there instead of falling through into an amount that would craft nothing.
	*/
	cursorPageup() {
		this.adjustCount(-Window_CraftConfirmation.CoarseStep);
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_StudyRecipeList.js
/**
* The shelf: every recipe of the current category that somebody is willing to teach.
*
* Recipes already known stay on the shelf rather than vanishing from it, greyed and sorted to the
* bottom. A shop that hides what you have already bought cannot tell you how much of a category there
* was, and "nine of fourteen" is the pull that gets somebody to come back.
*
* Names and icons are read unmasked. Everything here is by definition uncrafted, so the masked
* accessors would price a row of question marks- which is a different offer from the one being made.
*/
var Window_StudyRecipeList = class extends Window_FilterableList {
	/**
	* Overrides {@link Window_FilterableList.initialFilterKey}.<br/>
	* Starts on no shelf at all rather than on the everything-sentinel.
	*
	* This shelf's source is a keyed lookup rather than a list it narrows, so the everything-sentinel would
	* become a request for a category the party has never heard of. An empty key asks for an empty shelf,
	* which is the honest thing to show before the scene has pointed this anywhere.
	* @returns {string}
	*/
	initialFilterKey() {
		return String.empty;
	}
	/**
	* The category whose shelf is currently being shown.
	* @returns {string}
	*/
	getCurrentCategory() {
		return this.filterKey();
	}
	/**
	* Switches the shelf to a different category.
	* @param {string} newCategory The category key to show.
	*/
	setCurrentCategory(newCategory) {
		this.setFilterKey(newCategory);
	}
	/**
	* Implements {@link Window_FilterableList.sourceItems}.<br/>
	* The recipes this vendor is offering on the current shelf.
	*
	* The category is part of the question asked of the party rather than a test applied to the answer, so
	* this list leaves {@link Window_FilterableList.matchesFilter} alone- everything that comes back already
	* belongs to the active shelf.
	* @returns {CraftingRecipe[]}
	*/
	sourceItems() {
		return $gameParty.getPurchasableRecipesByCategory(this.filterKey());
	}
	/**
	* Implements {@link Window_FilterableList.compareItems}.<br/>
	* Floats what can still be bought above what has already been learned.
	*
	* Recipes the party knows stay on the shelf greyed out rather than vanishing, so that buying one does not
	* make it disappear from the place you just found it.
	* @param {CraftingRecipe} left The first recipe driving this step.
	* @param {CraftingRecipe} right The second recipe driving this step.
	* @returns {number}
	*/
	compareItems(left, right) {
		return Number(this.isAlreadyKnown(left)) - Number(this.isAlreadyKnown(right));
	}
	/**
	* Implements {@link Window_FilterableList.isActionable}.<br/>
	* A row is actionable when there is something left to buy and the means to buy it.
	* @param {CraftingRecipe} recipe The recipe driving this step.
	* @returns {boolean}
	*/
	isActionable(recipe) {
		return this.isAlreadyKnown(recipe) === false && recipe.canAffordStudy();
	}
	/**
	* Whether the party has already learned a given recipe.
	* @param {CraftingRecipe} recipe The recipe being examined.
	* @returns {boolean}
	*/
	isAlreadyKnown(recipe) {
		return $gameParty.getRecipeTrackingByKey(recipe.key).isUnlocked();
	}
	/**
	* Builds a single row of the shelf.
	* @param {CraftingRecipe} recipe The recipe the row represents.
	* @returns {BuiltWindowCommand}
	*/
	buildCommand(recipe) {
		const alreadyKnown = this.isAlreadyKnown(recipe);
		const selectable = this.isActionable(recipe);
		const subtexts = [];
		if (alreadyKnown) {
			subtexts.push("Already learned.");
		}
		const name = recipe.getUnmaskedRecipeName();
		const iconIndex = recipe.getUnmaskedRecipeIcon();
		return new WindowCommandBuilder(name).setSymbol(recipe.key).setExtensionData(recipe).setIconIndex(iconIndex).setHelpText(name).setEnabled(selectable).setTextLines(subtexts).build();
	}
	/**
	* Overwrites {@link #itemHeight}.<br/>
	* Leaves room beneath the name for the line marking a recipe already learned.
	* @returns {number}
	*/
	itemHeight() {
		return this.lineHeight() * 2;
	}
	/**
	* Overwrites {@link #drawBackgroundRect}.<br/>
	* The per-row backdrop fights the greying that marks a row unavailable, so it is not drawn.
	* @param {Rectangle} _ The rectangle that would have been drawn into.
	*/
	drawBackgroundRect(_) {}
	/**
	* Overrides {@link Window_FilterableList.emptyListText}.<br/>
	* Says the shelf is bare rather than that the category is.
	*
	* A vendor with nothing left in a category has usually sold it all to this player already, which is a
	* different thing from a category being empty and worth wording differently.
	* @returns {string}
	*/
	emptyListText() {
		return "Nothing for sale here.";
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_StudyCostList.js
/**
* The price tag: what the highlighted recipe asks in exchange for being taught.
*
* Deliberately the same shape as the tool and ingredient columns of the crafting scene, down to the
* colours. A player who has learned to read "x3" in green as *enough* and in red as *short* should not
* have to learn it a second time because this is a different screen.
*/
var Window_StudyCostList = class extends Window_Command {
	/**
	* Implements {@link Window_Command.initMembers}.
	*
	* Seeded here because `Window_Command.initialize` refreshes before a constructor body would run.
	*/
	initMembers() {
		/**
		* The components making up the price currently shown.
		* @type {CraftingComponent[]}
		*/
		this._components = [];
	}
	/**
	* The components making up the price currently shown.
	* @returns {CraftingComponent[]}
	*/
	components() {
		return this._components;
	}
	/**
	* Shows the price of a different recipe.
	* @param {CraftingComponent[]} components The components making up the new price.
	*/
	setComponents(components) {
		this._components = components;
		this.refresh();
	}
	/**
	* Implements {@link Window_Command.makeCommandList}.
	*/
	makeCommandList() {
		this.clearCommandList();
		const commands = this.buildCommands();
		commands.forEach(this.addBuiltCommand, this);
	}
	/**
	* Builds a command for every part of the price.
	* @returns {BuiltWindowCommand[]}
	*/
	buildCommands() {
		return this.components().map(this.buildCommand, this);
	}
	/**
	* Builds a single line of the price tag.
	* @param {CraftingComponent} component One part of what the recipe costs.
	* @returns {BuiltWindowCommand}
	*/
	buildCommand(component) {
		const need = component.quantity();
		const have = component.getHandledQuantity();
		const haveTextColor = have >= need ? 24 : 18;
		const needQuantity = `x${need}`;
		const subtexts = [];
		let missingMessage = `(have: ${have})`;
		if (have < need) {
			missingMessage += ` (missing: ${need - have})`;
		}
		subtexts.push(missingMessage);
		const name = component.getName();
		return new WindowCommandBuilder(name).setSymbol(`${name}-${this.index()}`).setExtensionData(component).setIconIndex(component.getIconIndex()).setHelpText(name).setRightText(needQuantity).setRightColorIndex(haveTextColor).setTextLines(subtexts).build();
	}
	/**
	* Extends {@link #drawAllItems}.<br/>
	* Also says so plainly when there is no recipe highlighted to have a price.
	*/
	drawAllItems() {
		if (this.components().length === 0) {
			this.resetFontSettings();
			this.changeTextColor(ColorManager.normalColor());
			this.drawText("Nothing selected.", 0, 0, this.innerWidth, Window_Base.TextAlignments.Center);
			return;
		}
		Window_Command.prototype.drawAllItems.call(this);
	}
	/**
	* Overwrites {@link #itemHeight}.<br/>
	* Leaves room beneath each part of the price for the line saying how much of it the party holds.
	* @returns {number}
	*/
	itemHeight() {
		return this.lineHeight() * 1.5;
	}
	/**
	* Overwrites {@link #drawBackgroundRect}.<br/>
	* A price tag is read, not chosen from, so its rows want no selection backdrop.
	* @param {Rectangle} _ The rectangle that would have been drawn into.
	*/
	drawBackgroundRect(_) {}
};

//#endregion
//#region src/plugins/jafting/ext/create/scenes/Scene_JaftingCreate.js
var Scene_JaftingCreate = class Scene_JaftingCreate extends Scene_MenuFacetBase {
	/**
	* Whether Creation can open: at least one unlocked category has recipes the party may craft.
	* @returns {boolean}
	*/
	static isAccessible() {
		const categories = $gameParty.getUnlockedCategories();
		if (categories.length === 0) {
			return false;
		}
		for (let i = 0; i < categories.length; i++) {
			if (categories[i].hasAnyRecipes()) {
				return true;
			}
		}
		return false;
	}
	/**
	* Whether the JAFTING hub should show Creation as selectable (menu switch plus content eligibility).
	* @returns {boolean}
	*/
	static isCreateCommandEnabled() {
		return $gameSwitches.value(J.JAFTING.EXT.CREATE.Metadata.menuSwitchId) && Scene_JaftingCreate.isAccessible();
	}
	/**
	* Pushes this current scene onto the stack, forcing it into action.
	*/
	static callScene() {
		if (Scene_JaftingCreate.isAccessible() === false) {
			SoundManager.playBuzzer();
			return;
		}
		SceneManager.push(this);
	}
	/**
	* The symbol representing the command for this scene from other menus.
	* @type {string}
	*/
	static KEY = "jafting-create";
	/**
	* Constructor.
	*/
	constructor() {
		super();
		this.initialize();
	}
	/**
	* Initialize the window and all properties required by the scene.
	*/
	initialize() {
		super.initialize();
		this.initMembers();
	}
	/**
	* Extends {@link #initMembers}.<br/>
	* Also initializes all properties for the Creation scene.
	*/
	initMembers() {
		super.initMembers();
		this.initCoreMembers();
		this.initPrimaryMembers();
	}
	/**
	* The core properties of this scene are the root namespace definitions for this plugin.
	*/
	initCoreMembers() {
		/**
		* The shared root namespace for all of J's plugin data.
		*/
		this._j ||= {};
		/**
		* A grouping of all properties associated with this JAFTING scene.
		*/
		this._j._crafting = {};
	}
	/**
	* Primary state for Creation: category and recipe lists, recipe detail panes, and related windows.
	*/
	initPrimaryMembers() {
		/**
		* A grouping of all properties associated with the jafting type of creation.
		* Creation is a subcategory of the jafting system.
		*/
		this._j._crafting._create = {};
		/**
		* Workflow state and craft attempts for this scene (keeps UI handlers thin).
		* @type {CraftingCreationSession}
		*/
		this._j._crafting._create._session = new CraftingCreationSession();
		/**
		* The window that shows the tertiary information about a recipe or category.
		* @type {Window_CreationDescription}
		*/
		this._j._crafting._create._creationDescription = null;
		/**
		* Recipe-browsing chrome: icon + name for the active category (aligned with the help band).
		* @type {Window_FilterStrip}
		*/
		this._j._crafting._create._creationCategoryBadge = null;
		/**
		* The window that shows the list of unlocked categories.
		* @type {FilterCycle}
		*/
		this._j._crafting._create._categoryFilter = new FilterCycle();
		/**
		* The window that shows the list of unlocked recipes.
		* @type {Window_RecipeList}
		*/
		this._j._crafting._create._recipeList = null;
		/**
		* The window that shows the details of the currently-selected recipe.
		* @type {Window_RecipeDetails}
		*/
		this._j._crafting._create._recipeDetails = null;
		/**
		* The window that shows the list of ingredients on the currently selected recipe.
		* @type {Window_RecipeIngredientList}
		*/
		this._j._crafting._create._recipeIngredientList = null;
		/**
		* The window that shows the list of tools on the currently selected recipe.
		* @type {Window_RecipeToolList}
		*/
		this._j._crafting._create._recipeToolList = null;
		/**
		* The window that shows the list of outputs on the currently selected recipe.
		* @type {Window_RecipeOutputList}
		*/
		this._j._crafting._create._recipeOutputList = null;
		/**
		* The window for choosing which entry fills a categorical ingredient slot.
		* @type {Window_IngredientSelection|null}
		*/
		this._j._crafting._create._ingredientSelection = null;
		/**
		* The window asking how many of the pending recipe to craft.
		* @type {Window_CraftConfirmation|null}
		*/
		this._j._crafting._create._craftConfirmation = null;
		/**
		* The legend teaching how to change the craft quantity.
		* @type {Window_ControlLegend|null}
		*/
		this._j._crafting._create._craftLegend = null;
		/**
		* The recipe awaiting ingredient choices, or null when no craft is mid-flight.
		* @type {CraftingRecipe|null}
		*/
		this._j._crafting._create._pendingRecipe = null;
		/**
		* How far through the categorical slots the player has progressed.
		* @type {number}
		*/
		this._j._crafting._create._pendingSlotPosition = 0;
	}
	/**
	* Gets the recipe awaiting ingredient choices.
	* @returns {CraftingRecipe|null}
	*/
	getPendingRecipe() {
		return this._j._crafting._create._pendingRecipe;
	}
	/**
	* Sets the recipe awaiting ingredient choices.
	* @param {CraftingRecipe|null} recipe The recipe being crafted, or null once it is done.
	*/
	setPendingRecipe(recipe) {
		this._j._crafting._create._pendingRecipe = recipe;
	}
	/**
	* Gets how far through the categorical slots the player has progressed.
	* @returns {number}
	*/
	getPendingSlotPosition() {
		return this._j._crafting._create._pendingSlotPosition;
	}
	/**
	* Sets how far through the categorical slots the player has progressed.
	* @param {number} position The next slot to ask about.
	*/
	setPendingSlotPosition(position) {
		this._j._crafting._create._pendingSlotPosition = position;
	}
	/**
	* Gets the IngredientSelection window being tracked.
	* @returns {Window_IngredientSelection}
	*/
	getIngredientSelectionWindow() {
		return this._j._crafting._create._ingredientSelection;
	}
	/**
	* Sets the IngredientSelection window tracking.
	* @param {Window_IngredientSelection} someWindow The window to track.
	*/
	setIngredientSelectionWindow(someWindow) {
		this._j._crafting._create._ingredientSelection = someWindow;
	}
	/**
	* Gets the CraftConfirmation window being tracked.
	* @returns {Window_CraftConfirmation}
	*/
	getCraftConfirmationWindow() {
		return this._j._crafting._create._craftConfirmation;
	}
	/**
	* Sets the CraftConfirmation window tracking.
	* @param {Window_CraftConfirmation} someWindow The window to track.
	*/
	setCraftConfirmationWindow(someWindow) {
		this._j._crafting._create._craftConfirmation = someWindow;
	}
	/**
	* Creates the CraftConfirmation window.
	*/
	createCraftConfirmationWindow() {
		const window = this.buildCraftConfirmationWindow();
		this.setCraftConfirmationWindow(window);
		this.addWindow(window);
	}
	/**
	* Builds and configures the CraftConfirmation window.
	* @returns {Window_CraftConfirmation}
	*/
	buildCraftConfirmationWindow() {
		const rectangle = this.getCraftConfirmationRectangle();
		const window = new Window_CraftConfirmation(rectangle);
		window.setHandler("craft-confirm", this.onCraftConfirmed.bind(this));
		window.setHandler("craft-cancel", this.onCraftCancelled.bind(this));
		window.setHandler("cancel", this.onCraftCancelled.bind(this));
		window.hide();
		window.deactivate();
		return window;
	}
	/**
	* Gets the craft quantity legend being tracked.
	* @returns {Window_ControlLegend}
	*/
	getCraftLegendWindow() {
		return this._j._crafting._create._craftLegend;
	}
	/**
	* Sets the craft quantity legend tracking.
	* @param {Window_ControlLegend} someWindow The window to track.
	*/
	setCraftLegendWindow(someWindow) {
		this._j._crafting._create._craftLegend = someWindow;
	}
	/**
	* Creates the legend that teaches how to change the craft quantity.
	*/
	createCraftLegendWindow() {
		const window = this.buildCraftLegendWindow();
		this.setCraftLegendWindow(window);
		this.addWindow(window);
	}
	/**
	* Builds and configures the craft quantity legend.
	*
	* A real {@link Window_ControlLegend} rather than a line of prose inside the prompt. It resolves each control
	* through whatever owns the input mapping, so the glyphs follow the player's own remapping and the device
	* currently in their hands - and quietly fall back to readable words when no mapping plugin is installed. Saying
	* "L1" in a sentence would be a guess that goes wrong for anyone on a keyboard.
	* @returns {Window_ControlLegend}
	*/
	buildCraftLegendWindow() {
		const rectangle = this.getCraftLegendRectangle();
		const window = new Window_ControlLegend(rectangle);
		window.setEntries(this.craftLegendEntries());
		window.hide();
		return window;
	}
	/**
	* The controls the craft quantity prompt teaches.
	*
	* Only the quantity controls. Confirming and cancelling are named by the two answers themselves, so a legend
	* repeating them would be spending a line to say what is already on screen.
	* @returns {{semantic: (string|string[]), label: string}[]}
	*/
	craftLegendEntries() {
		return [{
			semantic: ["cart-dec", "cart-inc"],
			label: "by one"
		}, {
			semantic: ["cart-dec-bulk", "cart-inc-bulk"],
			label: `by ${Window_CraftConfirmation.CoarseStep}`
		}];
	}
	/**
	* The rectangle for the craft quantity legend.
	*
	* A placeholder shape only. The prompt above it resizes to whatever the chosen recipe spends, so the legend is
	* repositioned against the prompt's finished geometry each time it opens.
	* @returns {Rectangle}
	*/
	getCraftLegendRectangle() {
		const width = Math.min(620, Graphics.boxWidth - 160);
		const height = this.calcWindowHeight(1, false);
		const x = (Graphics.boxWidth - width) / 2;
		return new Rectangle(x, 0, width, height);
	}
	/**
	* Parks the legend directly beneath the prompt, wherever the prompt has settled.
	*
	* The prompt centers itself around a height that depends on the recipe, so neither window's position is knowable
	* until the bill has been handed over.
	*/
	positionCraftLegendWindow() {
		const confirmationWindow = this.getCraftConfirmationWindow();
		const legendWindow = this.getCraftLegendWindow();
		const y = confirmationWindow.y + confirmationWindow.height;
		legendWindow.move(confirmationWindow.x, y, confirmationWindow.width, legendWindow.height);
	}
	/**
	* Creates the IngredientSelection window.
	*/
	createIngredientSelectionWindow() {
		const window = this.buildIngredientSelectionWindow();
		this.setIngredientSelectionWindow(window);
		this.addWindow(window);
	}
	/**
	* Builds and configures the IngredientSelection window.
	* @returns {Window_IngredientSelection}
	*/
	buildIngredientSelectionWindow() {
		const rectangle = this.getIngredientSelectionRectangle();
		const window = new Window_IngredientSelection(rectangle);
		window.setHandler("cancel", this.onIngredientSelectionCancel.bind(this));
		window.setHandler("ok", this.onIngredientSelection.bind(this));
		window.hide();
		window.deactivate();
		return window;
	}
	/**
	* Gets the rectangle associated with this window.
	*
	* Shares the recipe column's footprint, since it stands in for that column while a craft is being
	* assembled and the two are never on screen at once.
	* @returns {Rectangle}
	*/
	getIngredientSelectionRectangle() {
		const recipeList = this.getRecipeListRectangle();
		const widest = Graphics.boxWidth - recipeList.x - Graphics.horizontalPadding;
		const width = Math.min(recipeList.width * 2, widest);
		return new Rectangle(recipeList.x, recipeList.y, width, recipeList.height);
	}
	/**
	* The rectangle for the window asking how many of a recipe to craft.
	*
	* Centered, and sized to its contents rather than to any of the scene's columns. It interrupts the whole scene
	* rather than belonging to one part of it, and a prompt wearing a column's geometry reads as that column having
	* failed to draw rather than as a question being asked.
	* @returns {Rectangle}
	*/
	getCraftConfirmationRectangle() {
		const width = Math.min(620, Graphics.boxWidth - 160);
		const answerRows = this.calcWindowHeight(2, true);
		const readoutLines = Window_Base.prototype.lineHeight() * 2;
		const height = answerRows + readoutLines + Window_CraftConfirmation.DividerGap;
		const x = (Graphics.boxWidth - width) / 2;
		const y = (Graphics.boxHeight - height) / 2;
		return new Rectangle(x, y, width, height);
	}
	/**
	* @returns {CraftingCreationSession}
	*/
	craftingCreationSession() {
		return this._j._crafting._create._session;
	}
	/**
	* Initialize all resources required for this scene.
	*/
	create() {
		super.create();
		this.createDisplayObjects();
	}
	/**
	* Creates the display objects for this scene.
	*/
	createDisplayObjects() {
		this.createAllWindows();
		this.categoryFilter().setPositions(this.availableCategories());
		this.applyActiveCategory();
		this.selectRecipeListWindow();
	}
	/**
	* Creates all windows in this scene.
	*/
	createAllWindows() {
		this.createCreationDescriptionWindow();
		this.createCreationCategoryBadgeWindow();
		this.createRecipeListWindow();
		this.createRecipeDetailsWindow();
		this.createRecipeIngredientListWindow();
		this.createRecipeToolListWindow();
		this.createRecipeOutputListWindow();
		this.createIngredientSelectionWindow();
		this.createCraftConfirmationWindow();
		this.createCraftLegendWindow();
	}
	/**
	* Configures all windows.
	*/
	/**
	* The categories this station deals in, which the calling event decided before opening the scene.
	*
	* An everything-tab leads, so there is always one tab holding whatever the player knows. Without it a
	* player who has learned five dishes of one kind walks a ring of empty lanes to find them, which
	* reads as a broken menu rather than as an early game.
	* @returns {Array<{key: string, name: string, iconIndex: number}>}
	*/
	availableCategories() {
		const everything = {
			key: FilterCycle.ALL,
			name: "All",
			iconIndex: J.JAFTING.EXT.CREATE.Metadata.commandIconIndex
		};
		return [everything, ...$gameParty.getUnlockedCategories()];
	}
	/**
	* The L2/R2 ring of categories this station deals in.
	* @returns {FilterCycle}
	*/
	categoryFilter() {
		return this._j._crafting._create._categoryFilter;
	}
	/**
	* Points the strip and the recipe list at whichever category is now selected.
	*/
	applyActiveCategory() {
		const categoryFilter = this.categoryFilter();
		this.getCreationCategoryBadgeWindow().setPosition(categoryFilter.activePosition());
		this.getRecipeListWindow().setCurrentCategory(categoryFilter.activeKey());
	}
	/**
	* Walks the category ring, wrapping at either end.
	*
	* Categories with nothing in them are stepped onto rather than skipped, matching the study shop: a
	* shoulder button that sometimes moves one place and sometimes three reads as broken, and an empty lane
	* says "go learn some dairy recipes" rather than that dairy does not exist.
	* @param {boolean} isForward Whether to walk forwards.
	*/
	cycleCategories(isForward) {
		const categoryFilter = this.categoryFilter();
		const listWindow = this.getRecipeListWindow();
		if (categoryFilter.canCycle() === false) {
			SoundManager.playBuzzer();
			listWindow.activate();
			return;
		}
		if (isForward) {
			categoryFilter.next();
		} else {
			categoryFilter.previous();
		}
		SoundManager.playCursor();
		this.applyActiveCategory();
		this.clampRecipeListSelection();
		this.onRecipeListIndexChange();
		listWindow.activate();
	}
	/**
	* Flips the craftable-only filter and keeps the cursor somewhere real.
	*/
	onToggleCraftableOnly() {
		const listWindow = this.getRecipeListWindow();
		listWindow.toggleActionableOnly();
		this.clampRecipeListSelection();
		this.onRecipeListIndexChange();
		listWindow.activate();
	}
	/**
	* Keeps the recipe list selection in bounds after the rows underneath it change.
	*/
	clampRecipeListSelection() {
		const listWindow = this.getRecipeListWindow();
		const commandCount = listWindow.commandList().length;
		if (commandCount === 0) {
			listWindow.deselect();
			return;
		}
		const index = listWindow.index();
		if (index < 0 || index >= commandCount) {
			listWindow.select(Math.max(0, Math.min(index, commandCount - 1)));
		}
	}
	/**
	* Overwrites {@link Scene_MenuBase.prototype.createBackground}.<br/>
	* Changes the filter to a different type from {@link PIXI.filters}.<br>
	*/
	createBackground() {
		this.setBackgroundFilter(new PIXI.filters.AlphaFilter(.1));
		this.setBackgroundSprite(new Sprite());
		this.backgroundSprite().bitmap = SceneManager.backgroundBitmap();
		this.backgroundSprite().filters = [this.backgroundFilter()];
		this.addChild(this.backgroundSprite());
	}
	/**
	* Overwrites {@link #createButtons}.<br/>
	* Disables the creation of the buttons.
	* @override
	*/
	createButtons() {}
	/**
	* Creates the CreationDescription window.
	*/
	createCreationDescriptionWindow() {
		const window = this.buildCreationDescriptionWindow();
		this.setCreationDescriptionWindow(window);
		this.addWindow(window);
	}
	buildCreationDescriptionWindow() {
		const rectangle = this.getCreationDescriptionRectangle();
		const window = new Window_CreationDescription(rectangle);
		return window;
	}
	/**
	* Overrides {@link Scene_MenuFacetBase.controlLegendEntries}.<br/>
	* Teaches the controls that have no other way of being found.
	*
	* The tab cycle and the craftable-only filter are the two that need saying: neither leaves a mark on
	* screen until it is pressed, so a player who never tries them never learns the menu has lanes at all.
	* Confirm and cancel are named by what they land on and are left out.
	* @returns {{semantic: (string|string[]), label: string}[]}
	*/
	controlLegendEntries() {
		return [{
			semantic: ["content-prev", "content-next"],
			label: "category"
		}, {
			semantic: "context",
			label: "craftable only"
		}];
	}
	/**
	* Shared height for the help band and the category badge (recipe browsing chrome).
	* @returns {number}
	*/
	creationHeaderBandHeight() {
		return this.calcWindowHeight(1, false);
	}
	/**
	* Width of the left column shared by category list, recipe list, and category badge windows.
	* @returns {number}
	*/
	getCreationListColumnWidth() {
		return this.commandColumnWidth();
	}
	/**
	* Gets the rectangle associated with this window.
	* @returns {Rectangle}
	*/
	getCreationDescriptionRectangle() {
		return new Rectangle(0, this.helpAreaTop(), Graphics.boxWidth, this.helpAreaHeight());
	}
	/**
	* Gets the CreationDescription window being tracked.
	* @returns {Window_CreationDescription}
	*/
	getCreationDescriptionWindow() {
		return this._j._crafting._create._creationDescription;
	}
	/**
	* Sets the CreationDescription window tracking.
	*/
	setCreationDescriptionWindow(someWindow) {
		this._j._crafting._create._creationDescription = someWindow;
	}
	/**
	* Creates the category badge window (recipe browsing only).
	*/
	createCreationCategoryBadgeWindow() {
		const window = this.buildCreationCategoryBadgeWindow();
		this.setCreationCategoryBadgeWindow(window);
		window.hide();
		window.deactivate();
		this.addWindow(window);
	}
	/**
	* @returns {Window_FilterStrip}
	*/
	buildCreationCategoryBadgeWindow() {
		const rectangle = this.getCreationCategoryBadgeRectangle();
		return new Window_FilterStrip(rectangle);
	}
	/**
	* Top-left slot beside the help window: same width as the list column; height matches
	* {@link #creationHeaderBandHeight}.
	* @returns {Rectangle}
	*/
	getCreationCategoryBadgeRectangle() {
		const facetArea = this.facetAreaRect();
		return new Rectangle(facetArea.x, facetArea.y, this.getCreationListColumnWidth(), this.creationHeaderBandHeight());
	}
	/**
	* @returns {Window_FilterStrip}
	*/
	getCreationCategoryBadgeWindow() {
		return this._j._crafting._create._creationCategoryBadge;
	}
	/**
	* @param {Window_FilterStrip} someWindow The some window driving this step.
	*/
	setCreationCategoryBadgeWindow(someWindow) {
		this._j._crafting._create._creationCategoryBadge = someWindow;
	}
	/**
	* Creates the RecipeList window.
	*/
	createRecipeListWindow() {
		const window = this.buildRecipeListWindow();
		this.setRecipeListWindow(window);
		this.addWindow(window);
	}
	buildRecipeListWindow() {
		const rectangle = this.getRecipeListRectangle();
		const window = new Window_RecipeList(rectangle);
		window.setHandler("cancel", this.onRecipeListCancel.bind(this));
		window.setHandler("ok", this.onRecipeListSelection.bind(this));
		window.setHandler("content-next", this.cycleCategories.bind(this, true));
		window.setHandler("content-prev", this.cycleCategories.bind(this, false));
		window.setHandler("context", this.onToggleCraftableOnly.bind(this));
		window.onIndexChange = this.onRecipeListIndexChange.bind(this);
		window.hide();
		window.deactivate();
		return window;
	}
	/**
	* Gets the rectangle associated with this window.
	* @returns {Rectangle}
	*/
	getRecipeListRectangle() {
		const facetArea = this.facetAreaRect();
		const y = facetArea.y + this.creationHeaderBandHeight();
		return new Rectangle(facetArea.x, y, this.getCreationListColumnWidth(), facetArea.y + facetArea.height - y);
	}
	/**
	* Gets the RecipeList window being tracked.
	* @returns {Window_RecipeList}
	*/
	getRecipeListWindow() {
		return this._j._crafting._create._recipeList;
	}
	/**
	* Sets the RecipeList window tracking.
	* @param recipeList {Window_RecipeList}
	*/
	setRecipeListWindow(recipeList) {
		this._j._crafting._create._recipeList = recipeList;
	}
	/**
	* Selects the window by revealing and activating it.
	*/
	selectRecipeListWindow() {
		const recipeListWindow = this.getRecipeListWindow();
		recipeListWindow.show();
		recipeListWindow.activate();
		this.getRecipeIngredientListWindow().deselect();
		this.getRecipeToolListWindow().deselect();
		this.getRecipeOutputListWindow().deselect();
		recipeListWindow.onIndexChange();
		this.getCreationCategoryBadgeWindow().show();
	}
	onRecipeListIndexChange() {
		const recipeListWindow = this.getRecipeListWindow();
		/** @type {CraftingRecipe|null} */
		const currentRecipe = recipeListWindow.currentExt();
		if (currentRecipe === null) {
			this.clearRecipeDetailWindows();
			return;
		}
		const { ingredients, tools, outputs } = currentRecipe;
		this.getCreationDescriptionWindow().setText(currentRecipe.getRecipeDescription());
		const detailsWindow = this.getRecipeDetailsWindow();
		detailsWindow.setNeedsMasking(currentRecipe.needsMasking());
		detailsWindow.setCurrentRecipe(recipeListWindow.currentExt());
		detailsWindow.refresh();
		detailsWindow.show();
		const ingredientListWindow = this.getRecipeIngredientListWindow();
		ingredientListWindow.setComponents(ingredients);
		ingredientListWindow.refresh();
		ingredientListWindow.show();
		const toolListWindow = this.getRecipeToolListWindow();
		toolListWindow.setComponents(tools);
		toolListWindow.refresh();
		toolListWindow.show();
		const outputListWindow = this.getRecipeOutputListWindow();
		outputListWindow.setNeedsMasking(currentRecipe.needsMasking());
		outputListWindow.setComponents(outputs);
		outputListWindow.refresh();
		outputListWindow.show();
	}
	/**
	* Hides every panel that describes a recipe, for when no recipe is highlighted.
	*
	* Hidden rather than blanked, because a blanked tools column still announces "No tools required." -
	* an empty component list is also how a toolless recipe looks. Paired with the reveals in
	* {@link #onRecipeListIndexChange}, which is the only other place these windows change visibility.
	*/
	clearRecipeDetailWindows() {
		this.getCreationDescriptionWindow().setText(String.empty);
		const detailsWindow = this.getRecipeDetailsWindow();
		detailsWindow.setCurrentRecipe(null);
		detailsWindow.hide();
		this.getRecipeIngredientListWindow().hide();
		this.getRecipeToolListWindow().hide();
		this.getRecipeOutputListWindow().hide();
	}
	onRecipeListCancel() {
		SceneManager.pop();
	}
	onRecipeListSelection() {
		const recipe = this.getRecipeListWindow().currentExt();
		if (recipe !== null && recipe.needsIngredientSelection() && recipe.canCraft()) {
			this.beginIngredientSelection(recipe);
			return;
		}
		if (recipe === null || !recipe.canCraft()) {
			this.executeCraft(recipe);
			return;
		}
		this.setPendingRecipe(recipe);
		this.beginCraftConfirmation(recipe);
	}
	/**
	* Opens the confirmation, asking how many of this recipe to craft.
	* @param {CraftingRecipe} recipe The recipe about to be crafted.
	*/
	beginCraftConfirmation(recipe) {
		const selections = this.craftingCreationSession().getSelections();
		const confirmationWindow = this.getCraftConfirmationWindow();
		confirmationWindow.setMaximum(recipe.maxCraftableCount(selections));
		const spendLines = RecipeSpendResolver.aggregated(recipe.ingredients, selections);
		confirmationWindow.setSpendLines(spendLines);
		confirmationWindow.select(0);
		confirmationWindow.show();
		confirmationWindow.activate();
		this.positionCraftLegendWindow();
		const legendWindow = this.getCraftLegendWindow();
		if (confirmationWindow.maximum() > 1) legendWindow.show();
		this.getRecipeIngredientListWindow().setSelections(selections);
	}
	/**
	* Crafts the pending recipe as many times as was asked for.
	*/
	onCraftConfirmed() {
		const confirmationWindow = this.getCraftConfirmationWindow();
		const count = confirmationWindow.count();
		this.closeCraftConfirmationWindow();
		this.executeCraft(this.getPendingRecipe(), count);
		this.setPendingRecipe(null);
	}
	/**
	* Abandons the craft, spending nothing.
	*/
	onCraftCancelled() {
		this.closeCraftConfirmationWindow();
		this.craftingCreationSession().cancelIngredientSelection();
		this.setPendingRecipe(null);
		const listWindow = this.getRecipeListWindow();
		listWindow.activate();
	}
	/**
	* Puts the confirmation away.
	*/
	closeCraftConfirmationWindow() {
		const confirmationWindow = this.getCraftConfirmationWindow();
		confirmationWindow.hide();
		confirmationWindow.deactivate();
		this.getCraftLegendWindow().hide();
		this.getRecipeIngredientListWindow().clearSelections();
	}
	/**
	* Executes a craft and returns the recipe column to its resting state.
	* @param {CraftingRecipe|null} recipe The recipe being crafted.
	* @param {number} count How many times to craft it.
	*/
	executeCraft(recipe, count = 1) {
		const outcome = this.craftingCreationSession().tryCraftRecipe(recipe, count);
		if (outcome.playedSuccessSound === true) {
			SoundManager.playShop();
		}
		const listWindow = this.getRecipeListWindow();
		listWindow.refresh();
		this.onRecipeListIndexChange();
		listWindow.activate();
	}
	/**
	* Begins walking the player through one choice per categorical ingredient.
	* @param {CraftingRecipe} recipe The recipe being crafted.
	*/
	beginIngredientSelection(recipe) {
		const session = this.craftingCreationSession();
		session.beginIngredientSelection();
		this.setPendingRecipe(recipe);
		this.setPendingSlotPosition(0);
		this.getRecipeListWindow().deactivate();
		this.promptNextIngredientSlot();
	}
	/**
	* Shows the choice for the next unfilled categorical slot, or crafts once they are all filled.
	*/
	promptNextIngredientSlot() {
		const recipe = this.getPendingRecipe();
		const slots = recipe.categoricalIngredientIndices();
		const position = this.getPendingSlotPosition();
		if (position >= slots.length) {
			this.finishIngredientSelection();
			return;
		}
		const ingredientIndex = slots.at(position);
		const component = recipe.ingredients.at(ingredientIndex);
		const selectionWindow = this.getIngredientSelectionWindow();
		selectionWindow.setSlot(component.eligibleEntries(), component.quantity(), this.claimedSoFar());
		selectionWindow.refresh();
		selectionWindow.select(0);
		selectionWindow.show();
		selectionWindow.activate();
	}
	/**
	* How much of each entry the picks made so far in this craft have already spoken for.
	* @returns {Map<RPG_Item|RPG_Weapon|RPG_Armor, number>}
	*/
	claimedSoFar() {
		const recipe = this.getPendingRecipe();
		const selections = this.craftingCreationSession().getSelections();
		/** @type {Map<RPG_Item|RPG_Weapon|RPG_Armor, number>} */
		const claimed = new Map();
		selections.forEach((entry, ingredientIndex) => {
			const taken = recipe.ingredients.at(ingredientIndex).quantity();
			const running = claimed.has(entry) ? claimed.get(entry) : 0;
			claimed.set(entry, running + taken);
		});
		return claimed;
	}
	/**
	* Records the chosen entry and moves to the next slot.
	*/
	onIngredientSelection() {
		const recipe = this.getPendingRecipe();
		const slots = recipe.categoricalIngredientIndices();
		const position = this.getPendingSlotPosition();
		const chosen = this.getIngredientSelectionWindow().currentExt();
		this.craftingCreationSession().recordSelection(slots.at(position), chosen);
		this.setPendingSlotPosition(position + 1);
		this.promptNextIngredientSlot();
	}
	/**
	* Abandons the craft and hands control back to the recipe column.
	*/
	onIngredientSelectionCancel() {
		this.craftingCreationSession().cancelIngredientSelection();
		this.closeIngredientSelectionWindow();
		this.getRecipeListWindow().activate();
	}
	/**
	* Asks how many to craft, now that every categorical slot has an entry against it.
	*/
	finishIngredientSelection() {
		this.closeIngredientSelectionWindow();
		this.beginCraftConfirmation(this.getPendingRecipe());
	}
	/**
	* Puts the selection window away.
	*/
	closeIngredientSelectionWindow() {
		const selectionWindow = this.getIngredientSelectionWindow();
		selectionWindow.hide();
		selectionWindow.deactivate();
	}
	/**
	* Creates the RecipeDetails window.
	*/
	createRecipeDetailsWindow() {
		const window = this.buildRecipeDetailsWindow();
		this.setRecipeDetailsWindow(window);
		this.addWindow(window);
	}
	buildRecipeDetailsWindow() {
		const rectangle = this.getRecipeDetailsRectangle();
		const window = new Window_RecipeDetails(rectangle);
		window.hide();
		return window;
	}
	/**
	* Gets the rectangle associated with this window.
	* @returns {Rectangle}
	*/
	getRecipeDetailsRectangle() {
		const facetArea = this.facetAreaRect();
		const x = facetArea.x + this.getCreationListColumnWidth();
		return new Rectangle(x, facetArea.y, facetArea.x + facetArea.width - x, facetArea.height);
	}
	/**
	* Gets the RecipeDetails window being tracked.
	* @returns {Window_RecipeDetails}
	*/
	getRecipeDetailsWindow() {
		return this._j._crafting._create._recipeDetails;
	}
	/**
	* Sets the RecipeDetails window tracking.
	*/
	setRecipeDetailsWindow(someWindow) {
		this._j._crafting._create._recipeDetails = someWindow;
	}
	/**
	* Creates the RecipeIngredientList window.
	*/
	createRecipeIngredientListWindow() {
		const window = this.buildRecipeIngredientListWindow();
		this.setRecipeIngredientListWindow(window);
		this.addWindow(window);
	}
	buildRecipeIngredientListWindow() {
		const rectangle = this.getRecipeIngredientListRectangle();
		const window = new Window_RecipeIngredientList(rectangle);
		window.hide();
		window.deactivate();
		return window;
	}
	/**
	* Positions ingredient / tool / output lists in the first three quarters of {@link #getRecipeDetailsRectangle},
	* below the header block drawn by {@link Window_RecipeDetails}.
	* @returns {{ leftX: number, y: number, colW: number, remainder: number, height: number }}
	*/
	getCreationLowerPanelLayout() {
		const detailsR = this.getRecipeDetailsRectangle();
		const detailsWindow = this.getRecipeDetailsWindow();
		const pad = detailsWindow.padding;
		const innerW = detailsR.width - pad * 2;
		const { cw, remainder } = Window_RecipeDetails.componentColumnWidths(innerW);
		const leftX = detailsR.x + pad;
		const rowInset = Window_RecipeIngredientList.recipeComponentRowTopInsetPx();
		const listInnerTop = detailsR.y + pad + detailsWindow.componentListRowsInnerStartY() - rowInset;
		const height = detailsR.y + detailsR.height - listInnerTop - pad;
		return {
			leftX,
			y: listInnerTop,
			colW: cw,
			remainder,
			height
		};
	}
	/**
	* Gets the rectangle associated with this window.
	* @returns {Rectangle}
	*/
	getRecipeIngredientListRectangle() {
		const L = this.getCreationLowerPanelLayout();
		return new Rectangle(L.leftX, L.y, L.colW, L.height);
	}
	/**
	* Gets the RecipeIngredientList window being tracked.
	*/
	getRecipeIngredientListWindow() {
		return this._j._crafting._create._recipeIngredientList;
	}
	/**
	* Sets the RecipeIngredientList window tracking.
	*/
	setRecipeIngredientListWindow(someWindow) {
		this._j._crafting._create._recipeIngredientList = someWindow;
	}
	/**
	* Creates the RecipeToolList window.
	*/
	createRecipeToolListWindow() {
		const window = this.buildRecipeToolListWindow();
		this.setRecipeToolListWindow(window);
		this.addWindow(window);
	}
	buildRecipeToolListWindow() {
		const rectangle = this.getRecipeToolListRectangle();
		const window = new Window_RecipeToolList(rectangle);
		window.hide();
		window.deactivate();
		return window;
	}
	/**
	* Gets the rectangle associated with this window.
	* @returns {Rectangle}
	*/
	getRecipeToolListRectangle() {
		const L = this.getCreationLowerPanelLayout();
		const x = L.leftX + L.colW;
		return new Rectangle(x, L.y, L.colW, L.height);
	}
	/**
	* Gets the RecipeToolList window being tracked.
	* @returns {Window_RecipeToolList}
	*/
	getRecipeToolListWindow() {
		return this._j._crafting._create._recipeToolList;
	}
	/**
	* Sets the RecipeToolList window tracking.
	*/
	setRecipeToolListWindow(someWindow) {
		this._j._crafting._create._recipeToolList = someWindow;
	}
	/**
	* Creates the RecipeOutputList window.
	*/
	createRecipeOutputListWindow() {
		const window = this.buildRecipeOutputListWindow();
		this.setRecipeOutputListWindow(window);
		this.addWindow(window);
	}
	buildRecipeOutputListWindow() {
		const rectangle = this.getRecipeOutputListRectangle();
		const window = new Window_RecipeOutputList(rectangle);
		window.hide();
		window.deactivate();
		return window;
	}
	/**
	* Gets the rectangle associated with this window.
	* @returns {Rectangle}
	*/
	getRecipeOutputListRectangle() {
		const L = this.getCreationLowerPanelLayout();
		const x = L.leftX + L.colW * 2;
		const w = L.colW + L.remainder;
		return new Rectangle(x, L.y, w, L.height);
	}
	/**
	* Gets the RecipeOutputList window being tracked.
	*/
	getRecipeOutputListWindow() {
		return this._j._crafting._create._recipeOutputList;
	}
	/**
	* Sets the RecipeOutputList window tracking.
	*/
	setRecipeOutputListWindow(someWindow) {
		this._j._crafting._create._recipeOutputList = someWindow;
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/scenes/Scene_JaftingStudy.js
/**
* A scene for buying the knowledge of a recipe from somebody who already has it.
*
* Deliberately a shorter scene than crafting's. Crafting has to ask which of several eligible entries
* to spend and how many times to run; buying asks one question, which is whether to buy the thing being
* looked at. So there is no selection flow and no quantity prompt- a recipe is bought once or not.
*
* Which categories are on offer is decided before the scene opens, exactly as the crafting stations
* decide it: the event unlocks what its vendor deals in, opens this, then locks it again. That is why
* nothing here filters by vendor- the caller already did.
*
* The panels describing a recipe are the same windows the crafting scene uses, deliberately. What a
* recipe consumes is how a player decides which one to buy- a surplus of one ingredient is the whole
* reason to prefer one dish over another- so a shop that only quotes a price is asking for a decision
* while withholding what the decision is made of.
*/
var Scene_JaftingStudy = class Scene_JaftingStudy extends Scene_MenuFacetBase {
	/**
	* The symbol representing the command for this scene from other menus.
	* @type {string}
	*/
	static KEY = "jafting-study";
	/**
	* Whether there is anything at all for sale right now.
	*
	* Note this cannot lean on {@link CraftingCategory.hasAnyRecipes}, which counts what is *unlocked*-
	* the opposite of what a shop stocks.
	* @returns {boolean}
	*/
	static isAccessible() {
		const categories = $gameParty.getUnlockedCategories();
		return categories.some((category) => $gameParty.getPurchasableRecipesByCategory(category.key).length > 0);
	}
	/**
	* Opens the scene, refusing audibly when there is nothing to sell.
	*/
	static callScene() {
		if (Scene_JaftingStudy.isAccessible() === false) {
			SoundManager.playBuzzer();
			return;
		}
		SceneManager.push(this);
	}
	/**
	* Constructor.
	*/
	constructor() {
		super();
		this.initialize();
	}
	/**
	* Extends {@link #initialize}.
	*/
	initialize() {
		super.initialize();
		this.initMembers();
	}
	/**
	* Initializes all properties for this scene.
	*/
	initMembers() {
		super.initMembers();
		/**
		* The shared root namespace for all of J's plugin data.
		*/
		this._j ||= {};
		/**
		* A grouping of all properties associated with the crafting system.
		*/
		this._j._crafting ||= {};
		/**
		* A grouping of all properties associated with studying recipes.
		*/
		this._j._crafting._study = {};
		/**
		* The window explaining whatever is currently highlighted.
		* @type {Window_CreationDescription|null}
		*/
		this._j._crafting._study._description = null;
		/**
		* The badge naming the category currently being browsed.
		* @type {Window_FilterStrip|null}
		*/
		this._j._crafting._study._categoryBadge = null;
		/**
		* The shelf of recipes for sale.
		* @type {Window_StudyRecipeList|null}
		*/
		this._j._crafting._study._recipeList = null;
		/**
		* The price of whatever is highlighted on the shelf.
		* @type {Window_StudyCostList|null}
		*/
		this._j._crafting._study._costList = null;
		/**
		* The frame describing whatever is highlighted, and the headings its columns sit under.
		* @type {Window_RecipeDetails|null}
		*/
		this._j._crafting._study._recipeDetails = null;
		/**
		* What the highlighted recipe consumes.
		* @type {Window_RecipeIngredientList|null}
		*/
		this._j._crafting._study._ingredientList = null;
		/**
		* What the highlighted recipe requires but does not consume.
		* @type {Window_RecipeToolList|null}
		*/
		this._j._crafting._study._toolList = null;
		/**
		* What the highlighted recipe produces.
		* @type {Window_RecipeOutputList|null}
		*/
		this._j._crafting._study._outputList = null;
		/**
		* The L2/R2 ring of categories this vendor is dealing in.
		* @type {FilterCycle}
		*/
		this._j._crafting._study._categoryFilter = new FilterCycle();
	}
	/**
	* Extends {@link #create}.
	*/
	create() {
		super.create();
		this.createDisplayObjects();
	}
	/**
	* Creates the display objects for this scene.
	*/
	createDisplayObjects() {
		this.createAllWindows();
		this.categoryFilter().setPositions(this.availableCategories());
		this.refreshCategory();
	}
	/**
	* Creates all windows in this scene.
	*/
	createAllWindows() {
		this.createStudyDescriptionWindow();
		this.createStudyCategoryBadgeWindow();
		this.createStudyRecipeListWindow();
		this.createStudyCostListWindow();
		this.createStudyRecipeDetailWindows();
	}
	/**
	* Overwrites {@link #createBackground}.<br/>
	* Keeps the map faintly visible behind the shop, as the crafting scene does.
	*/
	createBackground() {
		this.setBackgroundFilter(new PIXI.filters.AlphaFilter(.1));
		this.setBackgroundSprite(new Sprite());
		this.backgroundSprite().bitmap = SceneManager.backgroundBitmap();
		this.backgroundSprite().filters = [this.backgroundFilter()];
		this.addChild(this.backgroundSprite());
	}
	/**
	* Overwrites {@link #createButtons}.<br/>
	* The scene is driven entirely by the shelf, so the touch buttons have nothing to point at.
	*/
	createButtons() {}
	/**
	* Creates the description window.
	*/
	createStudyDescriptionWindow() {
		const window = this.buildStudyDescriptionWindow();
		this.setStudyDescriptionWindow(window);
		this.addWindow(window);
	}
	/**
	* Builds the description window.
	* @returns {Window_CreationDescription}
	*/
	buildStudyDescriptionWindow() {
		const rectangle = this.getStudyDescriptionRectangle();
		return new Window_CreationDescription(rectangle);
	}
	/**
	* Gets the rectangle for the description window.
	* @returns {Rectangle}
	*/
	getStudyDescriptionRectangle() {
		return new Rectangle(0, this.helpAreaTop(), Graphics.boxWidth, this.helpAreaHeight());
	}
	/**
	* Gets the description window being tracked.
	* @returns {Window_CreationDescription}
	*/
	getStudyDescriptionWindow() {
		return this._j._crafting._study._description;
	}
	/**
	* Sets the description window being tracked.
	* @param {Window_CreationDescription} window The window to track.
	*/
	setStudyDescriptionWindow(window) {
		this._j._crafting._study._description = window;
	}
	/**
	* Creates the category badge window.
	*/
	createStudyCategoryBadgeWindow() {
		const window = this.buildStudyCategoryBadgeWindow();
		this.setStudyCategoryBadgeWindow(window);
		this.addWindow(window);
	}
	/**
	* Builds the category badge window.
	* @returns {Window_FilterStrip}
	*/
	buildStudyCategoryBadgeWindow() {
		const rectangle = this.getStudyCategoryBadgeRectangle();
		return new Window_FilterStrip(rectangle);
	}
	/**
	* Gets the rectangle for the category badge.
	* @returns {Rectangle}
	*/
	getStudyCategoryBadgeRectangle() {
		const facetArea = this.facetAreaRect();
		return new Rectangle(facetArea.x, facetArea.y, this.getStudyListColumnWidth(), this.studyHeaderBandHeight());
	}
	/**
	* Gets the category badge window being tracked.
	* @returns {Window_FilterStrip}
	*/
	getStudyCategoryBadgeWindow() {
		return this._j._crafting._study._categoryBadge;
	}
	/**
	* Sets the category badge window being tracked.
	* @param {Window_FilterStrip} window The window to track.
	*/
	setStudyCategoryBadgeWindow(window) {
		this._j._crafting._study._categoryBadge = window;
	}
	/**
	* Creates the shelf of recipes for sale.
	*/
	createStudyRecipeListWindow() {
		const window = this.buildStudyRecipeListWindow();
		this.setStudyRecipeListWindow(window);
		this.addWindow(window);
	}
	/**
	* Builds the shelf of recipes for sale.
	* @returns {Window_StudyRecipeList}
	*/
	buildStudyRecipeListWindow() {
		const rectangle = this.getStudyRecipeListRectangle();
		const window = new Window_StudyRecipeList(rectangle);
		window.setHandler("cancel", this.onStudyCancel.bind(this));
		window.setHandler("ok", this.onStudySelection.bind(this));
		window.setHandler("content-prev", this.onPreviousCategory.bind(this));
		window.setHandler("content-next", this.onNextCategory.bind(this));
		window.onIndexChange = this.onStudyIndexChange.bind(this);
		window.activate();
		return window;
	}
	/**
	* Gets the rectangle for the shelf.
	* @returns {Rectangle}
	*/
	getStudyRecipeListRectangle() {
		const facetArea = this.facetAreaRect();
		const y = facetArea.y + this.studyHeaderBandHeight();
		const height = facetArea.y + facetArea.height - y - this.studyPriceBandHeight();
		return new Rectangle(facetArea.x, y, this.getStudyListColumnWidth(), height);
	}
	/**
	* Gets the shelf window being tracked.
	* @returns {Window_StudyRecipeList}
	*/
	getStudyRecipeListWindow() {
		return this._j._crafting._study._recipeList;
	}
	/**
	* Sets the shelf window being tracked.
	* @param {Window_StudyRecipeList} window The window to track.
	*/
	setStudyRecipeListWindow(window) {
		this._j._crafting._study._recipeList = window;
	}
	/**
	* Creates the price tag.
	*/
	createStudyCostListWindow() {
		const window = this.buildStudyCostListWindow();
		this.setStudyCostListWindow(window);
		this.addWindow(window);
	}
	/**
	* Builds the price tag.
	* @returns {Window_StudyCostList}
	*/
	buildStudyCostListWindow() {
		const rectangle = this.getStudyCostListRectangle();
		const window = new Window_StudyCostList(rectangle);
		window.deactivate();
		window.deselect();
		return window;
	}
	/**
	* Gets the rectangle for the price tag.
	* @returns {Rectangle}
	*/
	getStudyCostListRectangle() {
		const recipeList = this.getStudyRecipeListRectangle();
		return new Rectangle(recipeList.x, recipeList.y + recipeList.height, recipeList.width, this.studyPriceBandHeight());
	}
	/**
	* Gets the price tag window being tracked.
	* @returns {Window_StudyCostList}
	*/
	getStudyCostListWindow() {
		return this._j._crafting._study._costList;
	}
	/**
	* Sets the price tag window being tracked.
	* @param {Window_StudyCostList} window The window to track.
	*/
	setStudyCostListWindow(window) {
		this._j._crafting._study._costList = window;
	}
	/**
	* Creates the frame describing the highlighted recipe, and the three columns inside it.
	*
	* The columns are separate windows sitting within the frame's headings, so they are created together
	* and revealed together; a heading over nothing is worse than no heading.
	*/
	createStudyRecipeDetailWindows() {
		const detailsWindow = new Window_RecipeDetails(this.getStudyRecipeDetailsRectangle());
		this.setStudyRecipeDetailsWindow(detailsWindow);
		this.addWindow(detailsWindow);
		const ingredientListWindow = new Window_RecipeIngredientList(this.getStudyIngredientListRectangle());
		ingredientListWindow.deactivate();
		ingredientListWindow.deselect();
		this.setStudyIngredientListWindow(ingredientListWindow);
		this.addWindow(ingredientListWindow);
		const toolListWindow = new Window_RecipeToolList(this.getStudyToolListRectangle());
		toolListWindow.deactivate();
		toolListWindow.deselect();
		this.setStudyToolListWindow(toolListWindow);
		this.addWindow(toolListWindow);
		const outputListWindow = new Window_RecipeOutputList(this.getStudyOutputListRectangle());
		outputListWindow.deactivate();
		outputListWindow.deselect();
		this.setStudyOutputListWindow(outputListWindow);
		this.addWindow(outputListWindow);
	}
	/**
	* Gets the rectangle for the details frame, which fills the facet area beside the shelf.
	* @returns {Rectangle}
	*/
	getStudyRecipeDetailsRectangle() {
		const facetArea = this.facetAreaRect();
		const x = facetArea.x + this.getStudyListColumnWidth();
		return new Rectangle(x, facetArea.y, facetArea.x + facetArea.width - x, facetArea.height);
	}
	/**
	* Gets the rectangle for the ingredient column.
	* @returns {Rectangle}
	*/
	getStudyIngredientListRectangle() {
		const layout = this.getStudyLowerPanelLayout();
		return new Rectangle(layout.leftX, layout.y, layout.colW, layout.height);
	}
	/**
	* Gets the rectangle for the tool column.
	* @returns {Rectangle}
	*/
	getStudyToolListRectangle() {
		const layout = this.getStudyLowerPanelLayout();
		return new Rectangle(layout.leftX + layout.colW, layout.y, layout.colW, layout.height);
	}
	/**
	* Gets the rectangle for the output column.
	* @returns {Rectangle}
	*/
	getStudyOutputListRectangle() {
		const layout = this.getStudyLowerPanelLayout();
		const x = layout.leftX + layout.colW * 2;
		return new Rectangle(x, layout.y, layout.colW + layout.remainder, layout.height);
	}
	/**
	* @returns {Window_RecipeDetails}
	*/
	getStudyRecipeDetailsWindow() {
		return this._j._crafting._study._recipeDetails;
	}
	/**
	* @param {Window_RecipeDetails} window The window to track.
	*/
	setStudyRecipeDetailsWindow(window) {
		this._j._crafting._study._recipeDetails = window;
	}
	/**
	* @returns {Window_RecipeIngredientList}
	*/
	getStudyIngredientListWindow() {
		return this._j._crafting._study._ingredientList;
	}
	/**
	* @param {Window_RecipeIngredientList} window The window to track.
	*/
	setStudyIngredientListWindow(window) {
		this._j._crafting._study._ingredientList = window;
	}
	/**
	* @returns {Window_RecipeToolList}
	*/
	getStudyToolListWindow() {
		return this._j._crafting._study._toolList;
	}
	/**
	* @param {Window_RecipeToolList} window The window to track.
	*/
	setStudyToolListWindow(window) {
		this._j._crafting._study._toolList = window;
	}
	/**
	* @returns {Window_RecipeOutputList}
	*/
	getStudyOutputListWindow() {
		return this._j._crafting._study._outputList;
	}
	/**
	* @param {Window_RecipeOutputList} window The window to track.
	*/
	setStudyOutputListWindow(window) {
		this._j._crafting._study._outputList = window;
	}
	/**
	* Overrides {@link Scene_MenuFacetBase.controlLegendEntries}.<br/>
	* Teaches the one control that leaves no mark on screen until it is pressed.
	*
	* The shelf binds nothing else of its own- confirm buys what is under the cursor and cancel leaves,
	* both of which are named by what they land on. Listing a filter this scene does not bind would be
	* worse than listing nothing, so the legend stays honest and short.
	* @returns {{semantic: (string|string[]), label: string}[]}
	*/
	controlLegendEntries() {
		return [{
			semantic: ["content-prev", "content-next"],
			label: "category"
		}];
	}
	/**
	* The height of the category badge crowning the shelf.
	* @returns {number}
	*/
	studyHeaderBandHeight() {
		return this.calcWindowHeight(1, false);
	}
	/**
	* The height of the price band beneath the shelf, sized for three parts of a price.
	* @returns {number}
	*/
	studyPriceBandHeight() {
		return this.calcWindowHeight(3 * 1.5, false);
	}
	/**
	* The width of the left column the shelf, its badge and its price share.
	* @returns {number}
	*/
	getStudyListColumnWidth() {
		return this.commandColumnWidth();
	}
	/**
	* Positions the ingredient, tool and output columns inside the details frame, below the headings the
	* frame draws for them.
	* @returns {{ leftX: number, y: number, colW: number, remainder: number, height: number }}
	*/
	getStudyLowerPanelLayout() {
		const detailsR = this.getStudyRecipeDetailsRectangle();
		const detailsWindow = this.getStudyRecipeDetailsWindow();
		const pad = detailsWindow.padding;
		const innerW = detailsR.width - pad * 2;
		const { cw, remainder } = Window_RecipeDetails.componentColumnWidths(innerW);
		const leftX = detailsR.x + pad;
		const rowInset = Window_RecipeIngredientList.recipeComponentRowTopInsetPx();
		const listInnerTop = detailsR.y + pad + detailsWindow.componentListRowsInnerStartY() - rowInset;
		const height = detailsR.y + detailsR.height - listInnerTop - pad;
		return {
			leftX,
			y: listInnerTop,
			colW: cw,
			remainder,
			height
		};
	}
	/**
	* Which of the unlocked categories is currently being browsed.
	* @returns {number}
	*/
	categoryFilter() {
		return this._j._crafting._study._categoryFilter;
	}
	/**
	* The categories this vendor is dealing in, which the calling event decided before opening the scene.
	*
	* A category nothing was ever priced in is dropped rather than shown empty. That is a static fact -
	* the filter asks whether a recipe here has a cost at all, not whether the player still lacks it - so
	* a lane bought out over the course of a game keeps its tab and reports itself empty, while alchemy,
	* which prices nothing by design, never appears at all.
	* @returns {CraftingCategory[]}
	*/
	availableCategories() {
		return $gameParty.getUnlockedCategories().filter((category) => $gameParty.getPurchasableRecipesByCategory(category.key).length > 0);
	}
	/**
	* Moves to the previous category, wrapping around the end.
	*/
	onPreviousCategory() {
		this.stepCategoryBy(-1);
	}
	/**
	* Moves to the next category, wrapping around the end.
	*/
	onNextCategory() {
		this.stepCategoryBy(1);
	}
	/**
	* Walks the category selection by a given number of places.
	*
	* Categories with nothing for sale are stepped onto rather than skipped. A shoulder button that
	* sometimes moves one place and sometimes three reads as broken, and an empty shelf is information-
	* it says to come back later rather than that nothing exists.
	* @param {number} step How many places to move, which may be negative.
	*/
	stepCategoryBy(step) {
		const categoryFilter = this.categoryFilter();
		if (step > 0) {
			categoryFilter.next();
		} else {
			categoryFilter.previous();
		}
		this.refreshCategory();
		SoundManager.playCursor();
	}
	/**
	* Points every window at whichever category is now selected.
	*/
	refreshCategory() {
		const categoryFilter = this.categoryFilter();
		this.getStudyCategoryBadgeWindow().setPosition(categoryFilter.activePosition());
		const recipeListWindow = this.getStudyRecipeListWindow();
		recipeListWindow.setCurrentCategory(categoryFilter.activeKey());
		recipeListWindow.select(0);
		this.onStudyIndexChange();
	}
	/**
	* Repoints the price tag and the description at whatever is now highlighted.
	*/
	onStudyIndexChange() {
		const recipeListWindow = this.getStudyRecipeListWindow();
		/** @type {CraftingRecipe|null} */
		const currentRecipe = recipeListWindow.currentExt();
		if (currentRecipe === null || currentRecipe === undefined) {
			this.clearStudyDetailWindows();
			return;
		}
		const { ingredients, tools, outputs } = currentRecipe;
		this.getStudyDescriptionWindow().setText(currentRecipe.getRecipeDescription());
		const costListWindow = this.getStudyCostListWindow();
		costListWindow.setComponents(currentRecipe.cost);
		costListWindow.show();
		const detailsWindow = this.getStudyRecipeDetailsWindow();
		detailsWindow.setNeedsMasking(false);
		detailsWindow.setCurrentRecipe(currentRecipe);
		detailsWindow.refresh();
		detailsWindow.show();
		const ingredientListWindow = this.getStudyIngredientListWindow();
		ingredientListWindow.setComponents(ingredients);
		ingredientListWindow.refresh();
		ingredientListWindow.show();
		const toolListWindow = this.getStudyToolListWindow();
		toolListWindow.setComponents(tools);
		toolListWindow.refresh();
		toolListWindow.show();
		const outputListWindow = this.getStudyOutputListWindow();
		outputListWindow.setNeedsMasking(false);
		outputListWindow.setComponents(outputs);
		outputListWindow.refresh();
		outputListWindow.show();
	}
	/**
	* Hides every panel that describes a recipe, for when the shelf is empty.
	*
	* Hidden rather than blanked, or an empty category presents three column headings over nothing.
	* Paired with the reveals in {@link #onStudyIndexChange}, the only other place these change.
	*/
	clearStudyDetailWindows() {
		this.getStudyDescriptionWindow().setText(String.empty);
		this.getStudyCostListWindow().hide();
		this.getStudyRecipeDetailsWindow().hide();
		this.getStudyIngredientListWindow().hide();
		this.getStudyToolListWindow().hide();
		this.getStudyOutputListWindow().hide();
	}
	/**
	* Buys whatever is highlighted, if it can be bought.
	*/
	onStudySelection() {
		const recipeListWindow = this.getStudyRecipeListWindow();
		/** @type {CraftingRecipe} */
		const currentRecipe = recipeListWindow.currentExt();
		const outcome = StudyPurchaseService.tryPurchase(currentRecipe);
		if (outcome.purchased === true) {
			SoundManager.playShop();
		}
		recipeListWindow.refresh();
		this.onStudyIndexChange();
		recipeListWindow.activate();
	}
	/**
	* Leaves the shop.
	*/
	onStudyCancel() {
		SceneManager.pop();
	}
};

//#endregion
//#region src/plugins/jafting/ext/create/scenes/Scene_Jafting.js
/**
* Extends {@link #onRootJaftingSelection}.<br/>
* When Creation is chosen on the JAFTING hub, opens the Creation scene.
*/
J.JAFTING.EXT.CREATE.Aliased.Scene_Jafting.set("onRootJaftingSelection", Scene_Jafting.prototype.onRootJaftingSelection);
Scene_Jafting.prototype.onRootJaftingSelection = function() {
	const currentSelection = this.getRootJaftingKey();
	if (currentSelection === Scene_JaftingCreate.KEY) {
		this.jaftingCreationSelected();
	} else {
		J.JAFTING.EXT.CREATE.Aliased.Scene_Jafting.get("onRootJaftingSelection").call(this);
	}
};
/**
* Switch to the JAFTING Creation scene from the hub list.
*/
Scene_Jafting.prototype.jaftingCreationSelected = function() {
	this.closeRootJaftingWindows();
	Scene_JaftingCreate.callScene();
};

//#endregion
//#region src/plugins/jafting/ext/create/windows/Window_JaftingList.js
/**
* Extends {@link #buildCommands}.<br/>
* Includes the creation command as well as the rest.
*/
J.JAFTING.EXT.CREATE.Aliased.Window_JaftingList.set("buildCommands", Window_JaftingList.prototype.buildCommands);
Window_JaftingList.prototype.buildCommands = function() {
	const commands = J.JAFTING.EXT.CREATE.Aliased.Window_JaftingList.get("buildCommands").call(this);
	commands.push(this.buildCreationCommand());
	return commands;
};
/**
* Builds the jafting creation command for the main jafting types menu.
* @return {BuiltWindowCommand}
*/
Window_JaftingList.prototype.buildCreationCommand = function() {
	return new WindowCommandBuilder(J.JAFTING.EXT.CREATE.Metadata.commandName).setSymbol(Scene_JaftingCreate.KEY).setEnabled(Scene_JaftingCreate.isCreateCommandEnabled()).addTextLine("The crux of creation.").addTextLine("Create items and equips from various categories of crafting- as your heart desires.").setIconIndex(J.JAFTING.EXT.CREATE.Metadata.commandIconIndex).build();
};

//#endregion
//#region src/plugins/jafting/ext/create/_metadata/pluginCommands.js
/**
* A plugin command.<br>
* Calls the JAFTING creation menu.
*/
PluginManager.registerCommand(J.JAFTING.EXT.CREATE.Metadata.name, "call-menu", () => {
	Scene_JaftingCreate.callScene();
});
/**
* A plugin command.<br>
* Calls the menu for buying recipes from somebody who knows them.
*/
PluginManager.registerCommand(J.JAFTING.EXT.CREATE.Metadata.name, "call-study-shop", () => {
	Scene_JaftingStudy.callScene();
});
/**
* A plugin command.<br>
* Unlocks all categories matching the provided keys.
*/
PluginManager.registerCommand(J.JAFTING.EXT.CREATE.Metadata.name, "unlock-categories", (args) => {
	const { categoryKeys } = args;
	const parsedCategoryKeys = JSON.parse(categoryKeys);
	parsedCategoryKeys.forEach($gameParty.unlockCategory, $gameParty);
});
/**
* A plugin command.<br>
* Unlocks all categories matching the provided keys.
*/
PluginManager.registerCommand(J.JAFTING.EXT.CREATE.Metadata.name, "lock-categories", (args) => {
	const { categoryKeys } = args;
	const parsedCategoryKeys = JSON.parse(categoryKeys);
	parsedCategoryKeys.forEach($gameParty.lockCategory, $gameParty);
});
/**
* A plugin command.<br>
* Unlocks all recipes matching the provided keys.<br>
* If the owning categories are not unlocked, the recipes won't be accessible.
*/
PluginManager.registerCommand(J.JAFTING.EXT.CREATE.Metadata.name, "unlock-recipes", (args) => {
	const { recipeKeys } = args;
	const parsedRecipeKeys = JSON.parse(recipeKeys);
	parsedRecipeKeys.forEach($gameParty.unlockRecipe, $gameParty);
});
/**
* A plugin command.<br>
* Unlocks all categories matching the provided keys.
*/
PluginManager.registerCommand(J.JAFTING.EXT.CREATE.Metadata.name, "lock-recipes", (args) => {
	const { recipeKeys } = args;
	const parsedRecipeKeys = JSON.parse(recipeKeys);
	parsedRecipeKeys.forEach($gameParty.lockRecipe, $gameParty);
});
/**
* A plugin command.<br>
* Unlocks all categories.
*/
PluginManager.registerCommand(J.JAFTING.EXT.CREATE.Metadata.name, "unlock-all-categories", () => {
	$gameParty.unlockAllCategories();
});
/**
* A plugin command.<br>
* Unlocks all categories.
*/
PluginManager.registerCommand(J.JAFTING.EXT.CREATE.Metadata.name, "lock-all-categories", () => {
	$gameParty.lockAllCategories();
});
/**
* A plugin command.<br>
* Unlocks all recipes.
*/
PluginManager.registerCommand(J.JAFTING.EXT.CREATE.Metadata.name, "unlock-all-recipes", () => {
	$gameParty.unlockAllRecipes();
});
/**
* A plugin command.<br>
* Unlocks all recipes.
*/
PluginManager.registerCommand(J.JAFTING.EXT.CREATE.Metadata.name, "lock-all-recipes", () => {
	$gameParty.lockAllRecipes();
});

//#endregion
//#region src/plugins/jafting/ext/create/registerJaftingCreateSaveRoutes.js
/**
* Lifts this plugin's slice out of whatever host carries it and into its own section file.
*
* Without this the namespace still saves correctly - it simply rides inline on the host it was
* assigned to, which is where every plugin's state lived before the router existed. Registering
* is what gives J-JAFTING-Creation a file of its own to read.
*
* The namespace check is the one this codebase allows: J-Base-Save is genuinely optional, and
* without it the engine's own save path carries this state inline just as it always did.
*/
if (J.BASE.EXT.SAVE) {
	SaveSectionRouter.registerNamespace("_crafting", "crafting");
}

//#endregion
//# sourceMappingURL=J-JAFTING-Creation.js.map