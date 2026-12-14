//region Talker
/**
 * Gets through dialogue and answers choices.
 *
 * Reading is not something the bot does: it taps through text as fast as the window allows. Every line
 * still lands in the journal, so a run can be read back as the conversation it had.
 */
class Talker
{
  /**
   * How many frames between taps on an open message. A person mashing Cross is about this fast.
   * @type {number}
   */
  static TapEvery = 6;

  /**
   * The hands doing the pressing.
   * @type {Thumbs}
   */
  #thumbs;

  /**
   * Where lines go.
   * @type {Journal}
   */
  #journal;

  /**
   * Whether the bot wants to save when something offers.
   * @type {function(): boolean}
   */
  #wantsToSave;

  /**
   * Whether to take the story branch of a choice instead of skipping. Both branches ship, so a run of
   * each is how they both get walked.
   * @type {boolean}
   */
  #takesEveryOffer;

  /**
   * The last dialogue written down, so that a message is only copied out once.
   * @type {string}
   */
  #lastLines = '';

  /**
   * The last set of choices written down.
   * @type {string}
   */
  #lastChoices = '';

  /**
   * How many times each question has come up, by its choices written out. A question asked again gets the next
   * answer down, so a menu that loops back to itself is worked through to its way out instead of forever.
   * @type {Map<string, number>}
   */
  #timesAsked = new Map();

  /**
   * Whether a question was up last frame, which is how a question coming up again is told from one staying up.
   * @type {boolean}
   */
  #isChoiceUp = false;

  /**
   * A count of frames spent with a message open, which paces the tapping.
   * @type {number}
   */
  #frames = 0;

  /**
   * What listens to everything said for which way to go, and for when to turn back.
   * @type {Hints}
   */
  #hints;

  /**
   * The answers a zone script knows that the bot could never work out, like a quiz's: each names the answer to take,
   * and optionally the map, the event and the event's page asking, for a question only one place asks that way. The
   * page is what tells an orb not yet touched from one that touching again would switch back off.
   * @type {{answer: string, map: number|undefined, event: number|undefined, page: number|undefined}[]}
   */
  #knownAnswers;

  /**
   * @param {Thumbs} thumbs The hands doing the pressing.
   * @param {Journal} journal Where lines go.
   * @param {function(): boolean} wantsToSave Whether the bot wants to save when offered.
   * @param {boolean} takesEveryOffer Whether to take the story branch of a choice instead of skipping.
   * @param {Hints} hints What listens to everything said for which way to go, and for when to turn back.
   * @param {{answer: string, map: number|undefined, event: number|undefined, page: number|undefined}[]} knownAnswers
   * The answers a zone script knows.
   */
  constructor(thumbs, journal, wantsToSave, takesEveryOffer, hints, knownAnswers)
  {
    this.#thumbs = thumbs;
    this.#journal = journal;
    this.#wantsToSave = wantsToSave;
    this.#takesEveryOffer = takesEveryOffer;
    this.#hints = hints;
    this.#knownAnswers = knownAnswers;
  }

  /**
   * Finds the answer a zone script knows for the choice up now: one that is among the choices, asked on its map, by
   * its event and from its page, for whichever of those it names.
   * @param {string[]} choices The choices on offer.
   * @returns {number} The index of the known answer, or -1 if none is known here.
   */
  #knownAnswerTo(choices)
  {
    const eventId = $gameMap._interpreter.eventId();
    const pageIndex = eventId > 0 ? $gameMap.event(eventId)._pageIndex : -1;
    const plain = choices.map(choice => Talker.plainTextOf(choice));
    const known = this.#knownAnswers.find(({ answer, map, event, page }) => plain.includes(answer)
      && (map === undefined || map === $gameMap.mapId())
      && (event === undefined || event === eventId)
      && (page === undefined || page === pageIndex));

    return known === undefined ? -1 : plain.indexOf(known.answer);
  }

  /**
   * Strips the control codes out of a line of dialogue, leaving what a player reads. A name code becomes the name,
   * since stripping it would leave a gap where somebody is being spoken to.
   * @param {string} text The raw line.
   * @returns {string}
   */
  static plainTextOf(text)
  {
    return text
      .replace(/\\N\[(\d+)\]/gi, (code, actorId) => $gameActors.actor(Number(actorId))
        .name())
      .replace(/\\[A-Za-z]+\[[^\]]*\]/g, '')
      .replace(/\\[.|^!<>{}$*_]/g, '')
      .trim();
  }

  /**
   * Determines whether the message up came from the game speaking up on its own: a parallel event, a common event,
   * or an event that starts by itself, rather than something the bot walked up to and set off.
   * @returns {boolean}
   */
  #isUnprompted()
  {
    const interpreter = $gameMap._interpreter;

    // the map's own interpreter sitting idle means a parallel event is talking, and nobody sets one of those off.
    if (interpreter.isRunning() === false) return true;

    // an event that has since carried the party to another map is not one to read anything into.
    if (interpreter.isOnCurrentMap() === false) return false;

    const eventId = interpreter.eventId();

    // a common event has no page to have been set off by, and an autorun or parallel page sets itself off.
    return eventId === 0 || $gameMap.event(eventId)
      .isTriggerIn([ 3, 4 ]);
  }

  /**
   * Copies the current message into the journal, once, with who is speaking, and lets the hints hear it.
   */
  #writeDownMessage()
  {
    const lines = $gameMessage._texts
      .map(text => Talker.plainTextOf(text))
      .join(' ');

    if (lines === '' || lines === this.#lastLines) return;

    this.#lastLines = lines;
    const speaker = Talker.plainTextOf($gameMessage.speakerName());
    const said = speaker === '' ? lines : `${speaker}: ${lines}`;
    this.#journal.note(`says: ${said}`);
    this.#hints.hear($gameMessage._texts, lines, this.#isUnprompted());
  }

  /**
   * Picks which choice to take. A save prompt is answered the way the bot feels about saving right now.
   * Everything else in the tutorial offers to skip itself, and unless it was told to take every offer
   * the bot does, since a choice that can be cancelled is the game's way of saying the rest is optional.
   * @returns {number} The index of the choice, or -1 to back out with cancel instead.
   */
  #chooseAnswer()
  {
    const choices = $gameMessage.choices();

    if (choices.includes('Save'))
    {
      return this.#wantsToSave() ? choices.indexOf('Save') : -1;
    }

    // with somebody down, a bed for the night is a way to bring them back, so an inn's offer gets taken.
    const bed = choices.findIndex(choice => /^stay\b/i.test(choice));
    const isAnyoneDown = $gameParty.members()
      .some(member => member.isDead());
    if (bed >= 0 && isAnyoneDown) return bed;

    // an answer the zone script knows beats any guess, and it is taken even where backing out was allowed.
    const known = this.#knownAnswerTo(choices);
    if (known >= 0) return known;

    // a choice that can be cancelled is the game saying the rest is optional, unless every offer is being taken.
    if (this.#takesEveryOffer === false && $gameMessage.choiceCancelType() >= 0) return -1;

    // otherwise the first answer is as good as any, and asked again, the next one down gets its turn: the last
    // answer of a menu that keeps coming back is nearly always the way out of it.
    const asked = this.#timesAsked.get(choices.join(' / ')) ?? 1;

    return Math.min(asked - 1, choices.length - 1);
  }

  /**
   * Answers the open choice with real cursor movement, one press at a time.
   * @param {Window_ChoiceList} list The open choice window.
   */
  #answerChoice(list)
  {
    const choices = $gameMessage.choices();
    const written = choices.join(' / ');

    const answer = this.#chooseAnswer();

    if (written !== this.#lastChoices)
    {
      const said = answer === -1 ? 'backs out' : `takes ${choices[answer]}`;
      this.#lastChoices = written;
      this.#journal.note(`choice: ${written}, ${said}`);
    }

    if (answer === -1)
    {
      this.#thumbs.tap('cancel');
      return;
    }

    if (list.index() === answer)
    {
      this.#thumbs.tap('ok');
      return;
    }

    this.#thumbs.tap(list.index() < answer ? 'down' : 'up');
  }

  /**
   * Deals with whatever message is open for one frame.
   * @param {Scene_Map} scene The current scene.
   */
  update(scene)
  {
    const { _choiceListWindow: list } = scene;

    this.#frames += 1;
    this.#writeDownMessage();

    if ($gameMessage.isChoice())
    {
      // each time a question comes up counts as asking it again, however many frames it stays up.
      if (this.#isChoiceUp === false) this.#countAsking();
      this.#isChoiceUp = true;

      // the list opens a moment after the question finishes, and presses before then go nowhere.
      if (list.active && list.isOpen() && this.#frames % 2 === 0) this.#answerChoice(list);

      return;
    }

    this.#isChoiceUp = false;
    if (this.#frames % Talker.TapEvery === 0) this.#thumbs.tap('ok');
  }

  /**
   * Counts the question now up as asked once more.
   */
  #countAsking()
  {
    const written = $gameMessage.choices()
      .join(' / ');
    const asked = this.#timesAsked.get(written) ?? 0;
    this.#timesAsked.set(written, asked + 1);
  }

  /**
   * Forgets the last choice, so that a question asked again gets written down again, and how often each question
   * came up, so that only a menu looping within one scene gets worked through: an offer made again in a later scene,
   * after a game over say, starts again from its first answer.
   */
  clearMemory()
  {
    this.#lastChoices = '';
    this.#timesAsked.clear();
  }
}

export default Talker;
//endregion Talker
