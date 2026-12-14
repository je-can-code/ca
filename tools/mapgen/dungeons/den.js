//region den
/**
 * Bera's den (`yelena-004`, The Matriarch): the bearcat den at the top of the canyon road that runs north out of
 * Northeastern Valley (`Map234`), drafted to the spec in `docs/maps/den.md`.
 *
 * Jeremy's shape, 2026-12-06: "Probably would be a linear cave right? Probably three wide linear caves, with each
 * getting bigger and wider as you go deeper, and then maybe the second one has an offshoot map that will later have
 * some treasure." So the road ends on an entrance in the open air, where a maw opens in the cliff; behind it three
 * caves run one after another, each larger than the last and its lane wider, with a side cave off the second; and
 * the third ends in the den's biggest room, which is Bera's: "Bera absolutely waits in the deepest of the den." Five
 * maps, under one folder.
 *
 * Floors, walls and doorways, a roster stamp along the top of every map, and a save platform by the maw, with each
 * cave darker than the one before it. Placing the creatures is Jeremy's, from the stamps ("I'll take care of
 * placement during polishing"), and so are the treasure and the gore, which is the part the Room of Sacrifice's
 * tileset was picked for.
 *
 * The caves are carved the way the cut Windward Tunnels were: `lanes` are polylines swept wide with a wobble along
 * their length, and `chambers` open organic rooms on them. The entrance adds two straight-edged tools a canyon needs:
 * `boxes` carve exact rectangles, and `rocks` fill them back in, so a cliff can run straight where a blob would
 * wander.
 *
 * Usage: bun tools/mapgen/dungeons/den.js [--plan]
 *        bun tools/mapgen/snapshot.js 558 --staged --out entrance.png
 *        bun tools/mapgen/install.js
 *        bun tools/map-atlas.js links 557
 */
import { DATA, IMG } from '../paths.js';
import { blob, serialise, OUT } from '../terrain.js';
import { CELL, renderCave, tidyCarving } from '../cave.js';
import { doorEvent, doorsFor, landingOf } from '../doors.js';
import { copyEvent } from '../oasis.js';

/**
 * The den's name, which is still Jeremy's lean rather than his decision (2026-12-05: "Den of Gore" first, then
 * "I'm leaning towards carnage"). It names the folder and is what every map shows on arrival, so a rename is this
 * one line plus the tree name of the installed folder.
 * @type {string}
 */
const DEN_NAME = 'Den of Carnage';

/**
 * The folder the den's maps hang under: a 0x0 map that is nothing but a branch, under Map125, "FIELD: Deluge
 * Valley", beside the Deluge Caverns' own folder.
 * @type {{id: number, tree: string, parent: number}}
 */
const FOLDER = { id: 557, tree: `DUNGEON: ${DEN_NAME}`, parent: 125 };

/**
 * The canyon road's own look, read off `Map234`: grass ("A2 ground 1") with the dirt road ("A2 ground 2") down the
 * middle, and the valley's orange cliffs, the grass-topped rock ("A4 ceiling 33") over its face ("A4 wall 41"). The
 * faces hang six rows, the taller of the two heights his tileset-12 cliffs stand at (150 of the 474 face runs
 * measured; 253 stand four), because the cliff the maw opens in should loom.
 * @type {{tileset: number, floor: number, road: number, ceiling: number, face: number, faceRows: number}}
 */
const CANYON = { tileset: 12, floor: 16, road: 17, ceiling: 112, face: 120, faceRows: 6 };

/**
 * The Room of Sacrifice's cave (`Map322`, tileset 18, "EX Dungeon Normal"), read off the map: the teal-mossed grey
 * rock ("A4 ceiling 2" over "A4 wall 10") above the purple-grey cobble ("A2 ground 9"). Its walls stand four rows
 * tall, as all of Map322's and Map318's do.
 * @type {{tileset: number, floor: number, ceiling: number, face: number, faceRows: number}}
 */
const DEN = { tileset: 18, floor: 24, ceiling: 81, face: 89, faceRows: 4 };

/**
 * The air outside: `Map234`'s rain and its theme, so the music carries on unbroken from the road to the maw.
 * @type {{bgm: Object, note: string}}
 */
const VALLEY = { bgm: { name: '_dothack_PrairieRain', pan: 0, pitch: 100, volume: 90 }, note: '<weather:rain>' };

/**
 * The air inside: the Room of Sacrifice's quiet theme, a placeholder until Jeremy picks the den's own, and no day or
 * night underground. How dark it is belongs to each cave, as its spec's `dark`.
 * @type {{bgm: Object, note: string}}
 */
const DEPTHS = { bgm: { name: '_RSM_Sewers', pan: 0, pitch: 100, volume: 30 }, note: '<noToneChange>' };

/**
 * How a lane narrows where it meets a door: about three squares across, the width of the door's neck. Every lane
 * here starts and ends at this radius, whatever its width in between, so the floor beside a three-wide door never
 * spills onto the map's edge rows.
 * @type {number}
 */
const PINCH = 1.5;

/**
 * How far a lane's edge wanders from its radius, in squares.
 * @type {number}
 */
const WOBBLE = 0.55;

/**
 * The den's creatures, by their rows in `Enemies.json`: the bearcat line from T1 to T5, and beside it the two
 * heavies Jeremy asked for, "a couple WALKER and TITAN types" (2026-12-05): the Walker line's Jotun and the Golem
 * line's Titan, the T4s that already roam the valley at 85.
 * @type {Object<string, number>}
 */
const ROWS = { bearcat: 351, stonefur: 352, grimfang: 353, doomclaw: 354, deathmane: 355, jotun: 484, titan: 504 };

/**
 * What every map's roster stamp holds: one of each, every copy exactly its own row with no pool to roll, so Jeremy
 * picks which tiers stand where as he places them: "do you mind just slapping one of each tier up there on the row of
 * stamps? I'll place them accordingly" (2026-12-06).
 * @type {number[]}
 */
const ROSTER = Object.values(ROWS);

/**
 * The level every bearcat in the den stands at, whatever its rung: the valley's own, the level `Map234`'s Doomclaws
 * are placed at, so even the T1 rabble arrives as strong as the valley. The heavies carry no level, since the
 * Jotun's and the Titan's own rows already stand at 85 and the valley places them untagged.
 * @type {number}
 */
const DEN_LEVEL = 85;

/**
 * Where every roster stamp starts: the row it stands on and the column of its first copy. The row is
 * `tools/burndown.js`'s `STAMP_ROW`, the deepest row the burndown reads as a stamp rather than as creatures placed
 * in the cave, so a den map only counts as populated once Jeremy has placed its creatures.
 * @type {{row: number, left: number}}
 */
const STAMP = { row: 1, left: 2 };

/**
 * How many pixels across one map square is, for measuring sprites in squares.
 * @type {number}
 */
const TILE = 48;

// every link names both doorways, in Jeremy's door format (see `doors.js`). Map234 is Jeremy's map, so the recipe
// never writes its half of the first door; that half was added to it by hand on 2026-12-06, in the shape of his own
// doors on that map: event 32, "teleport up- den", on the top row at (9,0) with <areaEvent:[12, 1]>, spanning the
// whole canyon floor between its two cliff lines. The maw is `inset`: it stands in the entrance's cliff face rather
// than at the map's edge, the way his valley's three cave mouths do (Map229, Map232, Map233), so its notch is carved
// by the entrance's own boxes and not by the edge-door carving below.
const LINKS = [
  // up the canyon road, off the top of Northeastern Valley and onto the entrance.
  {
    a: { map: 234, at: [ 9, 0 ], span: [ 12, 1 ], dir: 2, silent: true },
    b: { map: 558, at: [ 9, 34 ], span: [ 12, 1 ], dir: 8 },
  },

  // through the maw, and down the den, one cave after another.
  {
    a: { map: 558, at: [ 15, 8 ], span: [ 3, 1 ], dir: 2, inset: true },
    b: { map: 559, at: [ 19, 58 ], span: [ 3, 1 ], dir: 8 },
  },
  {
    a: { map: 559, at: [ 19, 1 ], span: [ 3, 1 ], dir: 2 },
    b: { map: 560, at: [ 24, 68 ], span: [ 3, 1 ], dir: 8 },
  },
  {
    a: { map: 560, at: [ 24, 1 ], span: [ 3, 1 ], dir: 2 },
    b: { map: 561, at: [ 29, 78 ], span: [ 3, 1 ], dir: 8 },
  },

  // the offshoot, out of the second cave's east wall.
  {
    a: { map: 560, at: [ 48, 33 ], span: [ 1, 3 ], dir: 4 },
    b: { map: 562, at: [ 1, 13 ], span: [ 1, 3 ], dir: 6 },
  },
];

// each map is carved from solid rock. `lane` is the radius its lanes sweep at, which grows cave by cave as the den
// gets deeper; a lane's corner may name its own radius as a third number, and every lane's two ends are pinched to
// its door's neck. The entrance is the one map with a `road`, the dirt path painted over its grass, swept with no
// wobble so it meets Map234's road column for column.
//
// under the ground, `dark` is how much of the light is gone, and it deepens with the den, as Jeremy set it on
// 2026-12-06: "The caves should start darkish but get darker as you go deeper, like 90/70/50 light for the three
// deepening layers." The ambient tag counts the darkness rather than the light, so that is 10, 30 and 50, and the
// offshoot keeps the dark of the cave it opens off.
const SPECS = [
  {
    id: 558, tree: 'Entrance from Canyon', w: 38, h: 36, palette: CANYON, air: VALLEY,
    // the save platform, on the grass at the cliff's foot just right of the maw, clear of the road into it.
    save: [ 22, 10 ],
    // the basin at the road's end, where the canyon opens out under the cliff.
    chambers: [ { at: [ 17, 17 ], r: [ 13, 8 ], seed: 5581, wobble: 0.15 } ],
    // the cliff: nothing above row 9 but rock, so its foot runs straight past the maw, and no face starts above row
    // 3, so the notch cut into its foot leaves the cliff's top level over it instead of raising it.
    rocks: [ [ 0, 0, 37, 8 ] ],
    faceCap: 3,
    boxes: [
      // the canyon, carrying on straight from Map234's top edge between the same two cliff lines.
      [ 9, 24, 20, 35 ],
      // the ground before the maw, so the cliff's foot stays flat for a few squares either side of it.
      [ 11, 9, 21, 12 ],
      // the maw: a notch two squares deep in the cliff face, its door on the lower row, as his valley mouths are.
      [ 15, 7, 17, 8 ],
    ],
    // the road up the canyon, spreading into ground trampled bare before the maw, and on into it.
    road: [ [ 14, 35, 4.5 ], [ 14, 26, 4.5 ], [ 16, 16, 3.5 ], [ 16, 12, 5 ], [ 16, 7, 1.5 ] ],
  },
  {
    id: 559, tree: 'Depths 1', w: 40, h: 60, palette: DEN, air: DEPTHS, lane: 3, dark: 10,
    lanes: [
      { points: [ [ 20, 59 ], [ 20, 52 ], [ 12, 44 ], [ 14, 34 ], [ 26, 26 ], [ 27, 16 ], [ 20, 8 ], [ 20, 0 ] ] },
    ],
    chambers: [ { at: [ 13, 40 ], r: [ 8, 6 ], seed: 5591 }, { at: [ 26, 21 ], r: [ 7, 5 ], seed: 5592 } ],
  },
  {
    id: 560, tree: 'Depths 2', w: 50, h: 70, palette: DEN, air: DEPTHS, lane: 4, dark: 30,
    lanes: [
      { points: [ [ 25, 69 ], [ 25, 62 ], [ 14, 52 ], [ 15, 40 ], [ 30, 32 ], [ 33, 20 ], [ 25, 9 ], [ 25, 0 ] ] },
      // the way into the offshoot, narrower than the den's own lane.
      { points: [ [ 30, 33 ], [ 40, 34, 2.6 ], [ 49, 34 ] ] },
    ],
    chambers: [ { at: [ 15, 46 ], r: [ 10, 7 ], seed: 5601 }, { at: [ 31, 26 ], r: [ 10, 6 ], seed: 5602 } ],
  },
  {
    id: 561, tree: 'Depths 3', w: 60, h: 80, palette: DEN, air: DEPTHS, lane: 5, dark: 50,
    lanes: [
      { points: [ [ 30, 79 ], [ 30, 71 ], [ 18, 61 ], [ 19, 48 ], [ 36, 40 ], [ 38, 30 ] ] },
    ],
    chambers: [
      { at: [ 19, 55 ], r: [ 11, 7 ], seed: 5611 },
      // the biggest room in the den, at the very end: Bera's, since she waits in the deepest of the den.
      { at: [ 30, 17 ], r: [ 18, 11 ], seed: 5612 },
    ],
  },
  {
    id: 562, tree: 'The Hoard', w: 36, h: 30, palette: DEN, air: DEPTHS, lane: 2.6, dark: 30, parent: 560,
    lanes: [
      { points: [ [ 0, 14 ], [ 8, 14 ], [ 16, 15 ] ] },
    ],
    chambers: [ { at: [ 23, 15 ], r: [ 8, 6 ], seed: 5621 } ],
  },
];

const mapInfos = JSON.parse(await Bun.file(`${DATA}/MapInfos.json`).text());

// every creature's palette copy lives on `_FullEnemyMap` (Map361), as the event whose id is its row, so a sprite, a
// motion or a move speed only ever lives in one place; the stamps are copied from there.
const fullEnemyMap = JSON.parse(await Bun.file(`${DATA}/Map361.json`).text());

// the save platform, taken whole from the Subterranean's entrance (`Map331`): the version eighteen of the game's
// maps carry, at dungeon entrances and in rest rooms alike. Touched, it calls the Save Prompt (common event 4), and
// a player within two squares sees "Save Point" over it.
const SAVE_PLATFORM = JSON.parse(await Bun.file(`${DATA}/Map331.json`).text()).events[1];

/**
 * How many squares across a creature's sprite stands, read off its sheet. Every palette creature wears a `$` sheet,
 * one creature three frames across, and a PNG states its width sixteen bytes in.
 * @param {number} row The creature's row in `Enemies.json`, which is also its event's id on the palette map.
 * @returns {Promise<number>}
 */
const spriteWidthOf = async row =>
{
  const { characterName } = fullEnemyMap.events[row].pages[0].image;
  const sheet = await Bun.file(`${IMG}/characters/${characterName}.png`).arrayBuffer();
  return new DataView(sheet).getUint32(16) / 3 / TILE;
};

// every den creature's width, read once, for spacing the stamps.
const widths = await Promise.all(Object.values(ROWS).map(async row => [ row, await spriteWidthOf(row) ]));
const spriteWidths = new Map(widths);

/**
 * The tree name of any map, drafted here or already shipped, for naming the doors that lead to it.
 * @param {number} id The map id.
 * @returns {string}
 */
const treeName = id =>
{
  const drafted = SPECS.find(spec => spec.id === id);
  if (drafted)
  {
    return drafted.tree;
  }

  return mapInfos[id].name;
};

// the door helpers, bound to this recipe's links. No drafted map here has been handed over yet.
const { proveLinksKeepHeading, exitsFor, doorSquaresOf } = doorsFor(LINKS, treeName, new Set());

/**
 * A smooth, seeded wobble along a lane's length: value noise between knots six squares apart, eased between
 * them so the edge undulates rather than jitters. The same seed and distance always give the same wobble.
 * @param {number} seed The lane's seed.
 * @returns {function(number): number} The wobble, between -1 and 1, at a distance along the lane.
 */
const wobbleOf = seed =>
{
  const knots = [];
  let state = seed >>> 0;
  const next = () =>
  {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };

  return distance =>
  {
    const position = distance / 6;
    const index = Math.floor(position);
    while (knots.length <= index + 1)
    {
      knots.push(next() * 2 - 1);
    }

    const along = position - index;
    const eased = (1 - Math.cos(along * Math.PI)) / 2;
    return knots[index] * (1 - eased) + knots[index + 1] * eased;
  };
};

/**
 * Sweeps a disc along a polyline, its radius easing between corners and wobbling along the way, and hands every
 * square it covers to a callback.
 * @param {number[][]} points The corners, each [x, y] or [x, y, radius].
 * @param {number} defaultRadius The radius of a corner that names none.
 * @param {function(number): number} wobble The wobble along the line, or none at all for a line that keeps its width.
 * @param {function(number, number): void} cover What to do with each square the disc covers.
 */
const sweep = (points, defaultRadius, wobble, cover) =>
{
  let travelled = 0;
  for (let index = 0; index + 1 < points.length; index++)
  {
    const [ x1, y1, r1 = defaultRadius ] = points[index];
    const [ x2, y2, r2 = defaultRadius ] = points[index + 1];
    const length = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.ceil(length * 4));
    for (let step = 0; step <= steps; step++)
    {
      const along = step / steps;
      const cx = x1 + (x2 - x1) * along;
      const cy = y1 + (y2 - y1) * along;
      const radius = r1 + (r2 - r1) * along + wobble(travelled + length * along) * WOBBLE;
      const reach = Math.ceil(radius) + 1;
      for (let y = Math.floor(cy) - reach; y <= Math.ceil(cy) + reach; y++)
      {
        for (let x = Math.floor(cx) - reach; x <= Math.ceil(cx) + reach; x++)
        {
          if ((x - cx) ** 2 + (y - cy) ** 2 <= (radius + 0.35) ** 2)
          {
            cover(x, y);
          }
        }
      }
    }

    travelled += length;
  }
};

/**
 * Whether a doorway stands on the map's edge, where the edge-door carving opens its neck, rather than inset in a
 * wall the way the maw is.
 * @param {{inset: (boolean|undefined)}} side One side of a link.
 * @returns {boolean}
 */
const isEdgeDoor = side => side.inset !== true;

/**
 * Carves one map: rock everywhere, then its lanes and chambers, then any rock filled back in and any boxes cut
 * straight, then the edge doors' necks, then a tidy.
 * @param {Object} spec The map's spec.
 * @returns {number[][]} What every square holds, as a `CELL`, by row then column.
 */
const carveMap = spec =>
{
  const carved = Array.from({ length: spec.h }, () => new Array(spec.w).fill(CELL.rock));

  /**
   * Sets one square, ignoring any beyond the map.
   * @param {number} x The column.
   * @param {number} y The row.
   * @param {number} cell What the square holds, as a `CELL`.
   */
  const set = (x, y, cell) =>
  {
    if (x < 0 || y < 0 || x >= spec.w || y >= spec.h)
    {
      return;
    }

    carved[y][x] = cell;
  };

  /**
   * Pulls a lane's end in from the map's edge by four squares and pinches it to a door's neck, so the lane narrows
   * into its doorway's three-wide opening rather than meeting the edge at its full width beside the door.
   * @param {number[]} point The corner, [x, y] or [x, y, radius].
   * @returns {number[]}
   */
  const inward = point =>
  {
    const [ x, y, radius ] = point;
    const onEdge = x === 0 || y === 0 || x === spec.w - 1 || y === spec.h - 1;
    const nx = x === 0 ? 4 : (x === spec.w - 1 ? spec.w - 5 : x);
    const ny = y === 0 ? 4 : (y === spec.h - 1 ? spec.h - 5 : y);
    if (onEdge)
    {
      return [ nx, ny, PINCH ];
    }

    return radius === undefined ? [ nx, ny ] : [ nx, ny, radius ];
  };

  // the way on first, then the rooms on it.
  (spec.lanes ?? []).forEach((lane, index) =>
  {
    const points = lane.points.map(inward);
    sweep(points, spec.lane, wobbleOf(spec.id * 10 + index), (x, y) => set(x, y, CELL.floor));
  });
  (spec.chambers ?? []).forEach(chamber =>
  {
    const shape = Array.from({ length: spec.h }, () => new Array(spec.w).fill(false));
    blob(shape, spec.w, spec.h, true, chamber.at[0], chamber.at[1], chamber.r[0], chamber.r[1], chamber.seed,
      chamber.wobble ?? 0.28);
    shape.forEach((row, y) => row.forEach((inside, x) =>
    {
      if (inside)
      {
        set(x, y, CELL.floor);
      }
    }));
  });

  // rock filled back in, then straight cuts; in that order, so a cut can open a notch in rock just filled.
  (spec.rocks ?? []).forEach(([ x1, y1, x2, y2 ]) =>
  {
    for (let y = y1; y <= y2; y++)
    {
      for (let x = x1; x <= x2; x++)
      {
        set(x, y, CELL.rock);
      }
    }
  });
  (spec.boxes ?? []).forEach(([ x1, y1, x2, y2 ]) =>
  {
    for (let y = y1; y <= y2; y++)
    {
      for (let x = x1; x <= x2; x++)
      {
        set(x, y, CELL.floor);
      }
    }
  });

  // every doorway on an edge opens four squares deep from the map's edge, so its area event spans a clean neck. An
  // inset doorway has none: the spec's own boxes cut it.
  const doors = doorSquaresOf(spec.id);
  LINKS.flatMap(link => [ link.a, link.b ]).filter(side => side.map === spec.id && isEdgeDoor(side)).forEach(side =>
  {
    const [ x, y ] = side.at;
    const [ w, h ] = side.span;
    const isVertical = w === 1;
    for (let depth = 0; depth < 4; depth++)
    {
      for (let along = 0; along < (isVertical ? h : w); along++)
      {
        const dx = isVertical ? (x === 1 ? depth : x + 1 - depth) : x + along;
        const dy = isVertical ? y + along : (y <= 1 ? depth : spec.h - 1 - depth);
        set(dx, dy, CELL.floor);
      }
    }
  });

  // where two openings come within a wall's height of each other, the rock between them is too thin to draw, so
  // it gives way, the way a real cave does where two passages nearly meet.
  const faceRows = spec.palette.faceRows;
  const isOpen = (x, y) => carved[y][x] === CELL.floor;
  const healThinRock = () =>
  {
    let healed = 0;
    for (let x = 1; x < spec.w - 1; x++)
    {
      let lastOpen = -1;
      for (let y = 0; y < spec.h; y++)
      {
        if (isOpen(x, y) === false)
        {
          continue;
        }

        const band = y - lastOpen - 1;
        if (lastOpen >= 0 && band > 0 && band <= faceRows)
        {
          for (let row = lastOpen + 1; row < y; row++)
          {
            set(x, row, CELL.floor);
          }

          healed++;
        }

        lastOpen = y;
      }
    }

    for (let y = 1; y < spec.h - 1; y++)
    {
      let lastOpen = -1;
      for (let x = 0; x < spec.w; x++)
      {
        if (isOpen(x, y) === false)
        {
          continue;
        }

        if (lastOpen >= 0 && x - lastOpen - 1 === 1)
        {
          set(x - 1, y, CELL.floor);
          healed++;
        }

        lastOpen = x;
      }
    }

    return healed;
  };

  // sand the blobs' noise off, never touching a doorway or its landing, then let thin rock give way, and go
  // round again until neither changes anything.
  for (let pass = 0; ; pass++)
  {
    tidyCarving(carved, spec.w, spec.h, doors, `Map${spec.id}`);
    if (healThinRock() === 0)
    {
      break;
    }

    if (pass === 8)
    {
      throw new Error(`Map${spec.id}: thin rock never settled`);
    }
  }

  return carved;
};

/**
 * How many steps it takes to walk from one square to every square of floor reachable from it.
 * @param {Object} spec The map's spec.
 * @param {number[][]} carved What every square holds, as a `CELL`.
 * @param {number[]} start The square to walk from, [x, y].
 * @returns {Map<string, number>} Each reachable square, as "x,y", to the steps it takes.
 */
const stepsFrom = (spec, carved, start) =>
{
  const steps = new Map([ [ start.join(','), 0 ] ]);
  const queue = [ start ];
  for (let head = 0; head < queue.length; head++)
  {
    const [ x, y ] = queue[head];
    const here = steps.get(`${x},${y}`);
    [ [ x, y + 1 ], [ x, y - 1 ], [ x + 1, y ], [ x - 1, y ] ].forEach(([ nx, ny ]) =>
    {
      const key = `${nx},${ny}`;
      if (nx < 0 || ny < 0 || nx >= spec.w || ny >= spec.h || steps.has(key) || carved[ny][nx] !== CELL.floor)
      {
        return;
      }

      steps.set(key, here + 1);
      queue.push([ nx, ny ]);
    });
  }

  return steps;
};

/**
 * Proves a carved map's floor is one connected cave that every one of its door squares stands on. A failure
 * here is a recipe mistake, so it stops the run rather than being patched over.
 * @param {Object} spec The map's spec.
 * @param {number[][]} carved What every square holds, as a `CELL`.
 */
const proveConnected = (spec, carved) =>
{
  const squares = doorSquaresOf(spec.id);
  squares.forEach(([ x, y ]) =>
  {
    if (carved[y][x] !== CELL.floor)
    {
      throw new Error(`Map${spec.id}: door square ${x},${y} is not floor`);
    }
  });

  const reached = stepsFrom(spec, carved, squares[0]);
  const floorCount = carved.flat().filter(cell => cell === CELL.floor).length;
  if (reached.size !== floorCount)
  {
    throw new Error(`Map${spec.id}: ${floorCount - reached.size} floor squares cannot be reached`);
  }
};

/**
 * Proves the floor meets the map's edge only through its doors: every square of floor on the edge, or on an edge
 * door's own line one in from it, lies inside a door's opening. Floor beside a three-wide door would let the player
 * walk past its area event, and floor on an edge with no door at all leads nowhere.
 * @param {Object} spec The map's spec.
 * @param {number[][]} carved What every square holds, as a `CELL`.
 * @returns {string[]} One line naming every square that spills, or nothing when none do.
 */
const proveEdgesHold = (spec, carved) =>
{
  const sides = LINKS.flatMap(link => [ link.a, link.b ]).filter(side => side.map === spec.id && isEdgeDoor(side));
  const allowed = new Set();
  const watched = [];

  // each edge door may open its own squares on the edge and on its line, and every square of that line is watched.
  sides.forEach(side =>
  {
    const [ x, y ] = side.at;
    const [ w, h ] = side.span;
    const isVertical = w === 1;
    for (let along = 0; along < (isVertical ? h : w); along++)
    {
      const edge = isVertical ? [ x === 1 ? 0 : spec.w - 1, y + along ] : [ x + along, y <= 1 ? 0 : spec.h - 1 ];
      allowed.add(edge.join(','));
      allowed.add(isVertical ? `${x},${y + along}` : `${x + along},${y}`);
    }

    for (let along = 0; along < (isVertical ? spec.h : spec.w); along++)
    {
      watched.push(isVertical ? [ x, along ] : [ along, y ]);
    }
  });

  // and every square of the map's four edges is watched too.
  for (let x = 0; x < spec.w; x++)
  {
    watched.push([ x, 0 ], [ x, spec.h - 1 ]);
  }

  for (let y = 0; y < spec.h; y++)
  {
    watched.push([ 0, y ], [ spec.w - 1, y ]);
  }

  const spilled = new Set(watched
    .filter(([ x, y ]) => carved[y][x] === CELL.floor && allowed.has(`${x},${y}`) === false)
    .map(square => square.join(',')));
  const squares = [ ...spilled ].join('; ');
  return spilled.size === 0 ? [] : [ `Map${spec.id}: floor meets the edge outside a door at ${squares}` ];
};

/**
 * Finds every band of rock between two floors too thin to draw: a wall needs its face rows and a row of
 * ceiling above them, or it reads as a slit; and rock a single column wide between two floors reads as a seam.
 * @param {Object} spec The map's spec.
 * @param {number[][]} carved What every square holds, as a `CELL`.
 * @returns {string[]} One line naming every thin band on the map, or nothing when there are none.
 */
const proveRockHolds = (spec, carved) =>
{
  const faceRows = spec.palette.faceRows;
  const thin = [];
  for (let x = 0; x < spec.w; x++)
  {
    let lastFloor = -1;
    for (let y = 0; y < spec.h; y++)
    {
      if (carved[y][x] !== CELL.floor)
      {
        continue;
      }

      const band = y - lastFloor - 1;
      if (lastFloor >= 0 && band > 0 && band <= faceRows)
      {
        thin.push(`column ${x}, rows ${lastFloor + 1}-${y - 1}`);
      }

      lastFloor = y;
    }
  }

  for (let y = 0; y < spec.h; y++)
  {
    let lastFloor = -1;
    for (let x = 0; x < spec.w; x++)
    {
      if (carved[y][x] !== CELL.floor)
      {
        continue;
      }

      if (lastFloor >= 0 && x - lastFloor - 1 === 1)
      {
        thin.push(`row ${y}, column ${x - 1}`);
      }

      lastFloor = x;
    }
  }

  return thin.length === 0 ? [] : [ `Map${spec.id}: rock too thin to draw at ${thin.join('; ')}` ];
};

/**
 * Whether a copy standing on a column of the stamp's row would hang over open floor, or come within a square of it.
 * The only floor that high is a doorway's neck, cut down from the map's top edge, and a stamp crowding a way in or
 * out reads as part of the door. A sprite stands centred on its square, as wide as its sheet makes it.
 * @param {Object} spec The map's spec.
 * @param {number[][]} carved What every square holds, as a `CELL`.
 * @param {number} row The creature's row in `Enemies.json`.
 * @param {number} x The column.
 * @returns {boolean}
 */
const isNearFloor = (spec, carved, row, x) =>
{
  const half = spriteWidths.get(row) / 2;
  const left = Math.max(0, Math.floor(x + 0.5 - half) - 1);
  const right = Math.min(spec.w - 1, Math.ceil(x + 0.5 + half));
  for (let column = left; column <= right; column++)
  {
    if (carved[STAMP.row][column] === CELL.floor)
    {
      return true;
    }
  }

  return false;
};

/**
 * Where a map's roster stamp stands: one copy of each creature in the roster, along the stamp's row from its first
 * column rightwards, each far enough from the last that a square of rock shows between their sprites, so every copy
 * can be picked out to paste from, and any copy that would crowd a doorway moved on past it.
 * @param {Object} spec The map's spec.
 * @param {number[][]} carved What every square holds, as a `CELL`.
 * @returns {Array<{row: number, x: number}>} Each creature's row in `Enemies.json` and the column it stands on.
 */
const stampLayoutOf = (spec, carved) =>
{
  const layout = [];
  ROSTER.forEach(row =>
  {
    // a sprite stands centred on its square, so two neighbours need half of each one's width between them, and the
    // square of rock besides.
    const previous = layout.at(-1);
    let x = STAMP.left;
    if (previous !== undefined)
    {
      x = previous.x + Math.ceil((spriteWidths.get(previous.row) + spriteWidths.get(row)) / 2 + 1);
    }

    // past a doorway rather than over it; the proof below catches a stamp pushed off the map's far side.
    while (isNearFloor(spec, carved, row, x))
    {
      x++;
    }

    layout.push({ row, x });
  });

  return layout;
};

/**
 * Proves a map's events stand where they should: every copy in its roster stamp on rock, with its sprite inside
 * the map, and its save platform on open floor that is not a doorway or a door's landing.
 * @param {Object} spec The map's spec.
 * @param {number[][]} carved What every square holds, as a `CELL`.
 * @returns {string[]} One line naming every event out of place, or nothing when none are.
 */
const proveEventsStand = (spec, carved) =>
{
  const misplaced = [];
  stampLayoutOf(spec, carved).forEach(({ row, x }) =>
  {
    // the stamp is a note to the mapper rather than creatures in the cave, so it stands in the rock above it.
    const half = spriteWidths.get(row) / 2;
    const isInside = x + 0.5 - half >= 0 && x + 0.5 + half <= spec.w;
    if (carved[STAMP.row][x] === CELL.floor || isInside === false)
    {
      misplaced.push(`the stamp's ${fullEnemyMap.events[row].name} at ${x},${STAMP.row}`);
    }
  });

  if (spec.save !== undefined)
  {
    // the platform has to be somewhere the player can stand, and never on a square a door claims.
    const [ x, y ] = spec.save;
    const isDoor = doorSquaresOf(spec.id).some(([ dx, dy ]) => dx === x && dy === y);
    if (carved[y][x] !== CELL.floor || isDoor)
    {
      misplaced.push(`the save platform at ${x},${y}`);
    }
  }

  return misplaced.length === 0 ? [] : [ `Map${spec.id}: out of place: ${misplaced.join('; ')}` ];
};

/**
 * The palette a map is drawn with. A map with a road paints it over the grass, square by square: the road is swept
 * along its corners with no wobble at all, so its edges land exactly where the spec puts them. A map with a
 * `faceCap` keeps every wall face at or below that row and leaves the rock above it as rock, so a cliff cut into at
 * its foot stays the same height all along.
 * @param {Object} spec The map's spec.
 * @returns {Object}
 */
const paletteOf = spec =>
{
  const palette = { ...spec.palette };
  if (spec.faceCap !== undefined)
  {
    palette.faceAt = (x, y) => (y < spec.faceCap ? spec.palette.ceiling : spec.palette.face);
  }

  if (spec.road === undefined)
  {
    return palette;
  }

  const road = Array.from({ length: spec.h }, () => new Array(spec.w).fill(false));
  sweep(spec.road, 1, () => 0, (x, y) =>
  {
    if (x >= 0 && y >= 0 && x < spec.w && y < spec.h)
    {
      road[y][x] = true;
    }
  });

  palette.floorAt = (x, y) => (road[y][x] ? spec.palette.road : spec.palette.floor);
  return palette;
};

/**
 * Whether a creature is one of the bearcat line, the creatures that stand at the den's level.
 * @param {number} row The creature's row in `Enemies.json`.
 * @returns {boolean}
 */
const isBearcat = row => row >= ROWS.bearcat && row <= ROWS.deathmane;

/**
 * One copy in a roster stamp: the creature exactly as `_FullEnemyMap` holds it, and for a bearcat the den's level
 * carried on after its own tags, the way `Map234`'s Doomclaws end on `<level:85>`. No copy carries a pool
 * (`<enemyIds:[...]>`): each one is exactly its own tier, to be placed where that tier belongs.
 * @param {number} row The creature's row in `Enemies.json`.
 * @param {number} id The event id.
 * @param {number} x The column.
 * @returns {Object}
 */
const stampEvent = (row, id, x) =>
{
  const event = copyEvent(fullEnemyMap.events[row], id, x, STAMP.row);

  // the heavies already stand at their own rows' 85, so they are copied untouched.
  if (isBearcat(row) === false)
  {
    return event;
  }

  // every bearcat stands at the den's level whatever its tier. The palette page is nothing but its tags, so the
  // level carries on its comment block, just before the command that closes the page.
  const { list } = event.pages[0];
  const level = { code: 408, indent: 0, parameters: [ `<level:${DEN_LEVEL}>` ] };
  list.splice(list.length - 1, 0, level);
  return event;
};

/**
 * A map's note: its air's own tags, and underground, how much of the light is gone there.
 * @param {Object} spec The map's spec.
 * @returns {string}
 */
const noteOf = spec => (spec.dark === undefined ? spec.air.note : `${spec.air.note}\n<ambient:[${spec.dark}]>`);

/**
 * Builds one map's file contents: the rendered cave, its doors, its save platform if it has one, and its roster
 * stamp.
 * @param {Object} spec The map's spec.
 * @param {number[][]} carved What every square holds, as a `CELL`.
 * @returns {Object}
 */
const buildMap = (spec, carved) =>
{
  const events = [ null ];
  exitsFor(spec.id).forEach((exit, index) =>
  {
    events.push(doorEvent(index + 1, exit));
  });

  // the doors keep the first ids, so adding anything after them never renumbers a door.
  if (spec.save !== undefined)
  {
    const [ x, y ] = spec.save;
    events.push(copyEvent(SAVE_PLATFORM, events.length, x, y));
  }

  stampLayoutOf(spec, carved).forEach(({ row, x }) =>
  {
    events.push(stampEvent(row, events.length, x));
  });

  return {
    autoplayBgm: true,
    autoplayBgs: false,
    battleback1Name: '',
    battleback2Name: '',
    bgm: { ...spec.air.bgm },
    bgs: { name: '', pan: 0, pitch: 100, volume: 90 },
    disableDashing: false,
    displayName: DEN_NAME,
    encounterList: [],
    encounterStep: 30,
    height: spec.h,
    note: noteOf(spec),
    parallaxLoopX: false,
    parallaxLoopY: false,
    parallaxName: '',
    parallaxShow: true,
    parallaxSx: 0,
    parallaxSy: 0,
    scrollType: 0,
    specifyBattleback: false,
    tilesetId: spec.palette.tileset,
    width: spec.w,
    data: renderCave(carved, spec.w, spec.h, paletteOf(spec)),
    events,
  };
};

/**
 * Builds the den's folder: a 0x0 map that holds nothing, laid out exactly as MZ saves the Deluge Caverns' own
 * folder (Map328), so the editors treat it like any folder they made themselves.
 * @returns {Object}
 */
const buildFolder = () =>
{
  return {
    autoplayBgm: false,
    autoplayBgs: false,
    battleback1Name: '',
    battleback2Name: '',
    bgm: { name: '', pan: 0, pitch: 100, volume: 90 },
    bgs: { name: '', pan: 0, pitch: 100, volume: 90 },
    disableDashing: false,
    displayName: '',
    encounterList: [],
    encounterStep: 30,
    height: 0,
    note: '',
    parallaxLoopX: false,
    parallaxLoopY: false,
    parallaxName: '',
    parallaxShow: true,
    parallaxSx: 0,
    parallaxSy: 0,
    scrollType: 0,
    specifyBattleback: false,
    tilesetId: 1,
    width: 0,
    data: [],
    events: [],
  };
};

/**
 * Prints a carving as text: `#` rock, `.` floor, and `D` a door square or its landing.
 * @param {Object} spec The map's spec.
 * @param {number[][]} carved What every square holds, as a `CELL`.
 */
const printPlan = (spec, carved) =>
{
  const doors = new Set(doorSquaresOf(spec.id).map(square => square.join(',')));
  console.log(`\n=== Map${spec.id} ${spec.tree} ${spec.w}x${spec.h} ===`);
  carved.forEach((row, y) =>
  {
    const line = row.map((cell, x) =>
    {
      if (doors.has(`${x},${y}`))
      {
        return 'D';
      }

      return cell === CELL.floor ? '.' : '#';
    }).join('');
    console.log(`${String(y).padStart(3)} ${line}`);
  });
};

// prove every link and every map before writing any of them, so a bad recipe never leaves a half-written
// staging run.
proveLinksKeepHeading();
const carvings = SPECS.map(spec =>
{
  const carved = carveMap(spec);
  proveConnected(spec, carved);
  return { spec, carved };
});

// every thin band, spilled edge and misplaced event on every map is reported at once, so one run shows everything
// to fix.
const problems = carvings.flatMap(({ spec, carved }) =>
{
  return [ ...proveRockHolds(spec, carved), ...proveEdgesHold(spec, carved), ...proveEventsStand(spec, carved) ];
});
if (problems.length > 0)
{
  if (Bun.argv.includes('--plan'))
  {
    carvings.forEach(({ spec, carved }) => printPlan(spec, carved));
  }

  throw new Error(problems.join('\n'));
}

await Bun.$`mkdir -p ${OUT}`.quiet();

// the folder goes first, so the tree has its branch before any map is hung on it.
const folder = { spec: { id: FOLDER.id, tree: FOLDER.tree, w: 0, h: 0, parent: FOLDER.parent }, map: buildFolder() };
const maps = carvings.map(({ spec, carved }) => ({ spec, carved, map: buildMap(spec, carved) }));
const built = [ folder, ...maps ];
for (const { spec, map } of built)
{
  await Bun.write(`${OUT}/Map${spec.id}.json`, serialise(map));
}

// the manifest is what `install.js` reads. Every map hangs under the den's folder except the offshoot, which hangs
// under the cave it branches from; the map tree is never meant to be a flat list.
const manifest = built.map(({ spec, map }) => ({
  id: spec.id,
  tree: spec.tree,
  parentId: spec.parent ?? FOLDER.id,
  order: spec.id,
  w: spec.w,
  h: spec.h,
  events: map.events.filter(Boolean).length,
}));
await Bun.write(`${OUT}/_built.json`, JSON.stringify(manifest));

// how far each map makes the player walk: from where they arrive through each door to every other door.
console.log(`wrote 1 folder and ${maps.length} maps to staging`);
maps.forEach(({ spec, carved, map }) =>
{
  const sides = LINKS.flatMap(link => [ link.a, link.b ]).filter(side => side.map === spec.id);
  const walks = sides.map(side =>
  {
    const steps = stepsFrom(spec, carved, landingOf(side));
    const to = sides.filter(other => other !== side).map(other => `${steps.get(other.at.join(',')) ?? '?'}`);
    return to.join('/');
  });
  const floorCount = carved.flat().filter(cell => cell === CELL.floor).length;
  const eventCount = map.events.filter(Boolean).length;
  const size = `${spec.w}x${spec.h} ts${spec.palette.tileset}`;
  const walked = walks.join(' | ') || '-';
  const counts = `events=${eventCount}  floor=${floorCount}  walks=${walked}`;
  console.log(`  Map${spec.id} ${spec.tree.padEnd(20)} ${size}  ${counts}`);
});

if (Bun.argv.includes('--plan'))
{
  maps.forEach(({ spec, carved }) => printPlan(spec, carved));
}
//endregion den