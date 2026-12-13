/**
 * playtest — boot a frozen copy of the game on a hidden display and let the bot play it.
 *
 * The bot is a scripted state machine injected into the running game. It reads the same state the game
 * draws from, decides what a player would do next, and presses simulated buttons. There is no learning
 * anywhere in it, so what it can do is exactly what its rules say. See `agent/main.js` for the bot.
 *
 * A run never touches the live project. Other work rewrites `chef-adventure/` while a run is going, and a
 * probe injected into it by another tool would otherwise be copied along with everything else, so each
 * run plays a private copy that only changes when it is asked to. That copy lives in tmpfs, because a
 * disk has no business paying for 400 MB of throwaway files.
 *
 * The game runs without the `test` flag, which is how a player runs it: no devtools, no debug walk, and
 * nothing in any plugin that asks whether this is a playtest gets to answer yes.
 *
 * Everything a run produces lands in the gitignored `dist/playtest/<stamp>/`:
 *   journal.log   what the bot did and saw, in order, stamped in game time
 *   report.json   how the run ended, and the numbers
 *   shots/        a screenshot per map, plus every death and stuck spot
 *   film.mp4      the hidden display, recorded
 *
 * Usage:
 *   bun tools/playtest/run.js             play the frozen copy, making one if there is none yet
 *   bun tools/playtest/run.js --fresh     copy the live game again first
 *   bun tools/playtest/run.js --no-film   skip the recording
 *   bun tools/playtest/run.js --minutes 5 stop the run after this much real time, default 30
 *   bun tools/playtest/run.js --speed 8   play this many times faster than real time, default 1. Films
 *                                         are skipped above 1, since nobody wants a film of a blur.
 *   bun tools/playtest/run.js --story     take the story branch of every choice instead of skipping
 *   bun tools/playtest/run.js --reflexes sloppy  how it plays: sharp reacts in 18 frames and pokes from the tip
 *                                         of its reach, sloppy reacts in 18 to 48 and hugs its target, and a
 *                                         statue never reacts and hugs too. Default sharp.
 *   bun tools/playtest/run.js --probe a.js inject a one-off measuring script alongside the bot
 *   bun tools/playtest/run.js --patient   never call a run stuck, so it only ends when time runs out. For a
 *                                         probe that drives the story itself: long scenes and rooms left
 *                                         empty between its steps would otherwise read as nothing left to do.
 *   bun tools/playtest/run.js --build     build the duo as it goes: on every map, outside fights, spend each one's
 *                                         SDP points on their archetype's panels from archetypes.json and wear the
 *                                         gear that suits that archetype best. Every spend and equip is logged.
 *   bun tools/playtest/run.js --goal-map 20       end the run on arriving at this map instead of the Crossroads.
 *   bun tools/playtest/run.js --goal-quest train-000  end the run once this quest shows up in the log, or with
 *                                         KEY:ID once that objective of it is complete. Replaces the map goal.
 *   bun tools/playtest/run.js --checkpoint crossroads  at the goal, save through the game's own save and copy the
 *                                         slot to dist/playtest/checkpoints/crossroads/.
 *   bun tools/playtest/run.js --from crossroads  start from that checkpoint instead of a new game: its slot is
 *                                         copied into the frozen copy and loaded from the title screen.
 *   bun tools/playtest/run.js --goal-switch 64  end the run once this switch is on. Every goal given has to be met
 *                                         together; with none at all, the goal is the Crossroads.
 *   bun tools/playtest/run.js --ready earthen-layer  start a new game from a link: the common event named
 *                                         "rdy4 earthen-layer" runs before any map event does, and play starts wherever
 *                                         it leaves the party. With --checkpoint and no goal, the link finishing is the
 *                                         goal, so a link is played once and reused with --from.
 *   bun tools/playtest/run.js --zone earthen-layer  play one area from its script in zones/: its link, its finish
 *                                         line, and the know-how a player would bring to it. With --from, the link is
 *                                         the checkpoint instead.
 *   bun tools/playtest/run.js --practice 1,10,12  a debug start for practicing field tools: a new game that begins
 *                                         on map 1 at 10,12 holding every tool. Never part of a zone script.
 */
//region playtest
const { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } = require('fs');
const { join, resolve } = require('path');
const { spawn, spawnSync } = require('child_process');

/**
 * The root of the Chef Adventure repository.
 * @type {string}
 */
const CA_ROOT = resolve(import.meta.dir, '..', '..');

/**
 * The live game, which is only ever read from.
 * @type {string}
 */
const LIVE_GAME = join(CA_ROOT, 'chef-adventure');

/**
 * Where the frozen copy and everything else disposable lives. The name the game is copied under does
 * not matter to NW.js, so it stays short and obvious in a process list.
 * @type {string}
 */
const WORK_ROOT = '/tmp/ca-playtest';

/**
 * The frozen copy of the game.
 * @type {string}
 */
const FROZEN_GAME = join(WORK_ROOT, 'game');

/**
 * The name the bot is given inside the frozen copy, resolved against the package root by NW.js.
 * @type {string}
 */
const INJECTED_NAME = '_playtest-agent.js';

/**
 * The size of the hidden display. The game is authored at 1920x1080 and scales down to fit, and software
 * rendering is noticeably kinder at this size.
 * @type {{width: number, height: number}}
 */
const DISPLAY_SIZE = { width: 1280, height: 720 };

/**
 * How many frames per second the film records at. Software rendering cannot keep up with much more.
 * @type {number}
 */
const FILM_FPS = 15;

/**
 * How long the bot gets to wrap up after a run is called, in milliseconds, before it is simply stopped.
 * @type {number}
 */
const GRACE_MS = 3000;

/**
 * Reads the command line into the handful of options a run takes.
 * @returns {{fresh: boolean, film: boolean, story: boolean, minutes: number, speed: number, probe: string,
 * reflexes: string, patient: boolean, build: boolean, checkpoint: string, from: string, goalMap: number,
 * goalQuest: string, goalSwitch: number, ready: string, zone: string, practice: number[]|null}}
 */
const readOptions = () =>
{
  const args = process.argv.slice(2);
  const valueOf = (flag, fallback) => args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback;
  const speed = Number(valueOf('--speed', 1));
  const practice = valueOf('--practice', '');

  return {
    fresh: args.includes('--fresh'),
    film: speed === 1 && args.includes('--no-film') === false,
    story: args.includes('--story'),
    minutes: Number(valueOf('--minutes', 30)),
    speed,
    probe: valueOf('--probe', ''),
    reflexes: valueOf('--reflexes', 'sharp'),
    patient: args.includes('--patient'),
    build: args.includes('--build'),
    checkpoint: valueOf('--checkpoint', ''),
    from: valueOf('--from', ''),
    goalMap: Number(valueOf('--goal-map', 0)),
    goalQuest: valueOf('--goal-quest', ''),
    goalSwitch: Number(valueOf('--goal-switch', 0)),
    ready: valueOf('--ready', ''),
    zone: valueOf('--zone', ''),
    practice: practice === '' ? null : practice.split(',').map(Number),
  };
};

/**
 * Where zone scripts live: one per area, each naming the link to start from, the finish line, and the know-how a
 * player brings that the bot cannot work out for itself.
 * @type {string}
 */
const ZONES = join(import.meta.dir, 'zones');

/**
 * Folds a zone script into the options, which is all a zone is: a link to start from, a finish line, and know-how.
 * A goal given on the command line beats the script's, and so does a checkpoint to start from, which is how a link
 * played once gets reused. A zone never starts from the practice start, whatever the command line says.
 * @param {object} options The options read from the command line.
 * @returns {object} The options to run with, and the know-how to hand the bot.
 */
const applyZone = options =>
{
  if (options.zone === '') return { ...options, knowhow: null };

  const path = join(ZONES, `${options.zone}.json`);
  if (existsSync(path) === false) throw new Error(`there is no zone script at ${path}`);
  if (options.practice !== null) throw new Error('a zone never starts from the practice start');

  const zone = JSON.parse(readFileSync(path, 'utf8'));
  const { finish } = zone;
  const hasOwnGoal = options.goalMap !== 0 || options.goalQuest !== '' || options.goalSwitch !== 0;

  return {
    ...options,
    ready: options.from === '' ? zone.ready : '',
    goalMap: hasOwnGoal ? options.goalMap : finish.map ?? 0,
    goalQuest: hasOwnGoal ? options.goalQuest : finish.quest ?? '',
    goalSwitch: hasOwnGoal ? options.goalSwitch : finish.switch ?? 0,
    knowhow: { answers: zone.answers ?? [], boulders: zone.boulders ?? [], gates: zone.gates ?? [],
      locks: zone.locks ?? [], maps: zone.maps, saves: zone.saves ?? [] },
  };
};

/**
 * Refuses the combinations that would quietly play something other than what was asked: two different starts.
 * @param {object} options The options to run with.
 */
const checkStarts = options =>
{
  const starts = [ options.from !== '', options.ready !== '', options.practice !== null ].filter(Boolean);
  if (starts.length > 1) throw new Error('a run starts from one of --from, --ready or --practice, never two');
};

/**
 * Builds the name of a run's folder from the moment it started.
 * @returns {string}
 */
const stampOfNow = () =>
{
  // an iso stamp without the characters a folder name would rather not have.
  return new Date().toISOString()
    .slice(0, 19)
    .replaceAll(':', '-');
};

/**
 * Copies the live game into the frozen copy. A probe left behind by another tool stays behind, and so
 * do save slots, since a new player has none. Saves live under `save/` in the game folder, which is why
 * this copy has to be a real one rather than links back to the live game.
 */
const freezeGame = () =>
{
  mkdirSync(WORK_ROOT, { recursive: true });

  const args = [ '-a', '--delete', '--exclude=_probe.js', '--exclude=save/file*', `${LIVE_GAME}/`, FROZEN_GAME ];
  const result = spawnSync('rsync', args, { stdio: 'inherit' });

  // a half copied game would fail in ways that read like game bugs.
  if (result.status !== 0)
  {
    throw new Error(`copying the game failed with status ${result.status}`);
  }
};

/**
 * Where checkpoints are kept between runs: gitignored like everything else a run makes, and off tmpfs, so that a
 * reboot does not take them.
 * @type {string}
 */
const CHECKPOINTS = join(CA_ROOT, 'dist', 'playtest', 'checkpoints');

/**
 * Lists the save slots the frozen copy holds right now. Each slot is a folder, `file1`, `file2`.
 * @returns {string[]}
 */
const listSlots = () =>
{
  const directory = join(FROZEN_GAME, 'save');
  mkdirSync(directory, { recursive: true });

  return readdirSync(directory)
    .filter(name => /^file\d+$/.test(name));
};

/**
 * Puts a checkpoint's slot into the frozen copy, over whatever that slot held, and says which slot it is, so that
 * the run loads exactly that one rather than whichever save happens to be newest. Hands back what the leg that
 * wrote it had explored as well, which the next leg carries on from.
 * @param {string} name The checkpoint's name.
 * @returns {{slot: number, explored: object}} The slot it went into, and what had been explored by then.
 */
const placeCheckpoint = name =>
{
  const directory = join(CHECKPOINTS, name);
  const aboutPath = join(directory, 'checkpoint.json');

  if (existsSync(aboutPath) === false)
  {
    throw new Error(`there is no checkpoint named ${name} under ${CHECKPOINTS}`);
  }

  const { slot, saveName, explored } = JSON.parse(readFileSync(aboutPath, 'utf8'));

  // a checkpoint written before the bot kept its exploration would send the next leg back the way it came.
  if (explored === undefined)
  {
    throw new Error(`checkpoint ${name} holds no record of what was explored, so write it again`);
  }

  const target = join(FROZEN_GAME, 'save', saveName);
  rmSync(target, { recursive: true, force: true });
  cpSync(join(directory, saveName), target, { recursive: true });

  return { slot, explored };
};

/**
 * Takes away any slot a checkpoint run left in the frozen copy, so that a plain run afterwards still opens on a
 * title screen with nothing to continue, exactly as it always has.
 * @param {string[]} slotsBefore The slots the frozen copy held before the run.
 */
const restoreSlots = slotsBefore =>
{
  listSlots()
    .filter(slot => slotsBefore.includes(slot) === false)
    .forEach(slot => rmSync(join(FROZEN_GAME, 'save', slot), { recursive: true, force: true }));
};

/**
 * Bundles the bot into one script and points the frozen copy's manifest at it. The key is written over
 * whatever is there rather than added to it, because the manifest may have been copied while another
 * tool had its own probe named in it. Reads it back afterwards, since a run that silently plays with the
 * wrong script injected would report on the wrong thing.
 * @param {{runDirectory: string, doneMarker: string, minutes: number, speed: number, story: boolean,
 * draw: boolean, reflexes: string, patient: boolean, build: boolean, archetypes: object|null, checkpoint: string,
 * checkpointDirectory: string, from: string, fromSlot: number, goalMap: number, goalQuest: string,
 * goalSwitch: number, ready: string, zone: string, practice: number[]|null, knowhow: object|null,
 * explored: object|null}} config What the bot needs to know about this run.
 * @param {string} probe The path of a script to inject alongside the bot, or nothing.
 */
const injectAgent = async (config, probe) =>
{
  const built = await Bun.build({
    entrypoints: [ join(import.meta.dir, 'agent', 'main.js') ],
    target: 'browser',
    format: 'iife',
    define: { __PLAYTEST_CONFIG__: JSON.stringify(JSON.stringify(config)) },
  });

  if (built.success === false)
  {
    throw new Error(`bundling the bot failed: ${built.logs.join('\n')}`);
  }

  const [ bundle ] = built.outputs;
  const bot = await bundle.text();
  const extra = probe === '' ? '' : readFileSync(probe, 'utf8');
  writeFileSync(join(FROZEN_GAME, INJECTED_NAME), `${bot}\n${extra}`);

  const manifestPath = join(FROZEN_GAME, 'package.json');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  manifest.inject_js_start = INJECTED_NAME;
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

  // the one line that keeps a stray probe from quietly playing instead of the bot.
  const { inject_js_start: injected } = JSON.parse(readFileSync(manifestPath, 'utf8'));
  if (injected !== INJECTED_NAME)
  {
    throw new Error(`the frozen manifest injects ${injected} instead of the bot`);
  }
};

/**
 * Finds an X display number nothing is using. Sibling tooling runs its own display, so this one starts
 * above the numbers that tooling reaches for.
 * @returns {number}
 */
const findFreeDisplay = () =>
{
  for (let display = 78; display < 100; display += 1)
  {
    if (existsSync(`/tmp/.X11-unix/X${display}`) === false) return display;
  }

  throw new Error('no free X display between :78 and :99');
};

/**
 * Starts the private hidden display, waiting until it has actually come up.
 * @param {number} display The display number.
 * @returns {Promise<ChildProcess>}
 */
const startDisplay = async display =>
{
  const { width, height } = DISPLAY_SIZE;
  const screen = `${width}x${height}x24`;
  // -terminate has the display shut itself down once its last client, the game, lets go of it: the last line of
  // defence for a run stopped so hard that nothing in this script gets to run.
  const xvfbArgs = [ `:${display}`, '-screen', '0', screen, '-nolisten', 'tcp', '-terminate' ];
  const xvfb = spawn('Xvfb', xvfbArgs, { stdio: 'ignore' });

  // the socket appearing is the display saying it is ready.
  for (let attempt = 0; attempt < 50; attempt += 1)
  {
    if (existsSync(`/tmp/.X11-unix/X${display}`)) return xvfb;
    await Bun.sleep(100);
  }

  throw new Error(`display :${display} never came up`);
};

/**
 * Starts recording the hidden display.
 * @param {number} display The display number.
 * @param {string} runDirectory The folder the film lands in.
 * @returns {ChildProcess}
 */
const startFilm = (display, runDirectory) =>
{
  const { width, height } = DISPLAY_SIZE;
  const size = `${width}x${height}`;
  const grab = [ '-f', 'x11grab', '-draw_mouse', '0', '-framerate', `${FILM_FPS}`, '-video_size', size, '-i', `:${display}` ];
  const encode = [ '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-pix_fmt', 'yuv420p' ];
  const args = [ '-y', '-loglevel', 'error', ...grab, ...encode, join(runDirectory, 'film.mp4') ];

  return spawn('ffmpeg', args, { stdio: [ 'pipe', 'ignore', 'ignore' ] });
};

/**
 * Starts the frozen game on the hidden display. Unsetting Wayland is what keeps the window off the real
 * desktop: Chromium prefers Wayland when it can reach it, whatever DISPLAY says. The private profile
 * keeps this run from handing itself off to any other NW.js window that happens to be open, and the game
 * is muted because nobody wants a boss theme coming out of nowhere.
 *
 * The display has no graphics card behind it, so Chromium's SwiftShader renders in software. It caps a
 * texture at 8192 pixels and the icon sheet is taller than that, so sprites drawn from the sheet (loot,
 * weapon swings, popups) come out as black squares on film. That is this rig and not the game: a real
 * card allows 16384. Going through ANGLE to the system's OpenGL allows it here too, but the film comes
 * out too slow and choppy to watch, and a watchable film is worth more than the icons.
 * @param {number} display The display number.
 * @returns {ChildProcess}
 */
const startGame = display =>
{
  const env = { ...process.env, DISPLAY: `:${display}` };
  delete env.WAYLAND_DISPLAY;

  const flags = [
    `--user-data-dir=${join(WORK_ROOT, 'profile')}`,
    '--ozone-platform=x11',
    '--enable-unsafe-swiftshader',
    '--mute-audio',
  ];

  return spawn('nw', [ FROZEN_GAME, ...flags ], { cwd: WORK_ROOT, env, stdio: 'ignore' });
};

/**
 * Waits for the bot to say it is done, for the game to die, or for the clock to run out.
 * @param {ChildProcess} game The running game.
 * @param {string} doneMarker The file the bot writes once it has finished.
 * @param {number} minutes How long to wait, in real minutes.
 * @returns {Promise<string>} What ended the wait.
 */
const waitForEnd = async (game, doneMarker, minutes) =>
{
  const deadline = Date.now() + minutes * 60_000;

  while (Date.now() < deadline)
  {
    if (existsSync(doneMarker)) return 'finished';
    if (game.exitCode !== null) return 'game exited';
    await Bun.sleep(500);
  }

  return 'timed out';
};

/**
 * Stops the film the way ffmpeg likes, so that the file comes out playable.
 * @param {ChildProcess} film The running recording.
 * @returns {Promise<void>}
 */
const stopFilm = async film =>
{
  // a polite "q" lets it write the index an abruptly killed mp4 would not have.
  film.stdin.write('q');
  film.stdin.end();

  for (let attempt = 0; attempt < 100 && film.exitCode === null; attempt += 1)
  {
    await Bun.sleep(100);
  }

  if (film.exitCode === null) film.kill('SIGKILL');
};

/**
 * Prints how the run ended from the report the bot left behind.
 * @param {string} runDirectory The run's folder.
 * @param {string} ending What ended the wait.
 */
const printEnding = (runDirectory, ending) =>
{
  console.log(`run ended: ${ending}`);
  console.log(`folder: ${runDirectory}`);

  const reportPath = join(runDirectory, 'report.json');
  if (existsSync(reportPath))
  {
    const { outcome, gameTime, deaths, mapsVisited, reflexes } = JSON.parse(readFileSync(reportPath, 'utf8'));
    const { profile, dodges, hitsWhileClear } = reflexes;
    console.log(`outcome: ${outcome}, game time ${gameTime}, deaths ${deaths}, maps ${mapsVisited}`);
    console.log(`reflexes: ${profile}, stepped out of ${dodges} attacks, ${hitsWhileClear} hits while clear`);

    const { start, goal, build } = JSON.parse(readFileSync(reportPath, 'utf8'));
    console.log(`start: ${start}, goal: ${goal}`);
    if (build !== null)
    {
      build.party.forEach(({ name, level, points, panels, equips }) => console.log(`build: ${name} level ${level}, `
        + `${points} points left, panels [${panels.join(', ')}], wearing [${equips.filter(Boolean).join(', ')}]`));
    }
  }
  else
  {
    console.log('the bot left no report behind.');
  }
};

/**
 * Takes down everything a run started when the run itself is stopped from outside: `timeout`, Ctrl-C, or a parent
 * going away. A signal ends this process without running a single `finally`, so without this the hidden display,
 * the game and the recording outlive the run, and a display left behind holds its number until someone kills it by
 * hand. Only a SIGKILL gets past this, and then the display still goes once the game does, through `-terminate`.
 * @param {ChildProcess[]} children Every process this run starts, in the order it starts them; filled in as it goes.
 */
const closeOnStop = children =>
{
  // the newest goes first, so the display is the last thing to go. The signal goes straight to each pid: a
  // ChildProcess's own kill() is not delivered once this process has started exiting.
  const takeDown = () => [ ...children ].reverse()
    .forEach(child =>
    {
      try
      {
        process.kill(child.pid, 'SIGTERM');
      }
      catch
      {
        // it had already gone, which is all that was being asked of it.
      }
    });

  // any exit runs this, a crash that skipped the finally in main included.
  process.on('exit', takeDown);

  // a stopped run takes everything down first, then exits the way the signal asked.
  [ [ 'SIGINT', 130 ], [ 'SIGTERM', 143 ], [ 'SIGHUP', 129 ] ]
    .forEach(([ signal, code ]) => process.on(signal, () =>
    {
      takeDown();
      process.exit(code);
    }));
};

/**
 * Plays one run from start to finish, and always takes everything it started back down.
 */
const main = async () =>
{
  const options = applyZone(readOptions());
  checkStarts(options);
  const { fresh, film, story, minutes, speed, probe, reflexes, patient, build, checkpoint, from } = options;
  const { goalMap, goalQuest, goalSwitch, ready, zone, practice, knowhow } = options;

  if (fresh || existsSync(FROZEN_GAME) === false) freezeGame();

  const runDirectory = join(CA_ROOT, 'dist', 'playtest', stampOfNow());
  mkdirSync(join(runDirectory, 'shots'), { recursive: true });

  // a run that writes or starts from a checkpoint leaves the frozen copy's saves the way it found them.
  const touchesSaves = checkpoint !== '' || from !== '';
  const slotsBefore = listSlots();
  const { slot: fromSlot, explored } = from === '' ? { slot: 0, explored: null } : placeCheckpoint(from);

  // the plan goes in whole, so that a run's build is the plan it was given even if the file changes mid-run.
  const archetypes = build ? JSON.parse(readFileSync(join(import.meta.dir, 'archetypes.json'), 'utf8')) : null;
  const checkpointDirectory = checkpoint === '' ? '' : join(CHECKPOINTS, checkpoint);

  const doneMarker = join(runDirectory, 'done');
  const config = { runDirectory, doneMarker, minutes, speed, story, draw: film, reflexes, patient, build, archetypes,
    checkpoint, checkpointDirectory, from, fromSlot, goalMap, goalQuest, goalSwitch, ready, zone, practice, knowhow,
    explored };
  await injectAgent(config, probe);

  // the profile goes every run, so that nothing one run did leaks into the next.
  rmSync(join(WORK_ROOT, 'profile'), { recursive: true, force: true });

  // from here on, however the run is stopped, nothing it started is left running.
  const children = [];
  closeOnStop(children);

  const display = findFreeDisplay();
  const xvfb = await startDisplay(display);
  children.push(xvfb);
  const recording = film ? startFilm(display, runDirectory) : null;
  if (recording) children.push(recording);
  const game = startGame(display);
  children.push(game);

  let ending = 'unknown';
  try
  {
    ending = await waitForEnd(game, doneMarker, minutes);
    await Bun.sleep(GRACE_MS);
  }
  finally
  {
    // only ever the processes this run started: other tools have their own games open.
    game.kill('SIGTERM');
    if (recording) await stopFilm(recording);
    xvfb.kill('SIGTERM');
  }

  if (touchesSaves) restoreSlots(slotsBefore);
  printEnding(runDirectory, ending);
};

await main();
//endregion playtest
