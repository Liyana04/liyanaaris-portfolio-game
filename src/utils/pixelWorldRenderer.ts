import type { Season, ThemeMode } from '../types/game';

/**
 * Low-res pixel art buffer rendered at 450 x 260 and scaled 4x to 1800 x 1040
 * with image-rendering: pixelated for authentic, crisp, cohesive indie-game pixel art.
 * Extra top sky headroom keeps upper floating shops completely clear of the top HUD.
 */
export const PX_SCALE = 4;
export const PX_W = 450; // 450 * 4 = 1800
export const PX_H = 260; // 260 * 4 = 1040
const GROUND_PY = 234; // 234 * 4 = 936
export const VIADUCT_PY = 136; // 136 * 4 = 544 (track top rail deck)

interface WorldPalette {
  skyTop: string;
  skyMid: string;
  skyLow: string;
  horizonGlow: string;
  cloudLight: string;
  cloudMid: string;
  cloudShadow: string;
  farCity: string;
  farCityLit: string;
  bldgBase: string;
  bldgDark: string;
  bldgHighlight: string;
  bldgTrim: string;
  winGlass: string;
  winSheen: string;
  winWarm: string;
  acBody: string;
  acLight: string;
  acDark: string;
  roadTop: string;
  roadMid: string;
  roadDark: string;
  curbLight: string;
  curbDark: string;
  puddle: string;
  puddleShine: string;
  foliage: [string, string, string, string];
  trunk: [string, string, string];
  willow: [string, string, string, string];
  grass: [string, string, string, string];
  rock: [string, string, string, string];
  ruin: [string, string, string];
  rail: [string, string, string];
  viaduct: [string, string, string];
  snow?: [string, string];
  petalsOnGround?: string[];
  accentFlower: string;
  sunOrMoon: string;
}

function getWorldPalette(season: Season, theme: ThemeMode): WorldPalette {
  const isDark = theme === 'dark';

  const seasonFoliage: Record<Season, [string, string, string, string]> = {
    spring: isDark
      ? ['#4c2459', '#9d4a88', '#e58ab4', '#ffd6e9']
      : ['#6c396f', '#c2619d', '#f59dc4', '#ffe3f1'],
    summer: isDark
      ? ['#0d3b32', '#17694b', '#38a86b', '#8ce093']
      : ['#114b34', '#237f4c', '#53b85e', '#a9ee84'],
    autumn: isDark
      ? ['#4a1b1f', '#9c361f', '#de7624', '#ffbe5c']
      : ['#69221d', '#bd471b', '#ee8526', '#ffd26b'],
    winter: isDark
      ? ['#1f2d47', '#3f5a80', '#96b7d9', '#e6f4ff']
      : ['#364d6e', '#6585ad', '#b8d4ed', '#f5fbff'],
  };

  const seasonWillow: Record<Season, [string, string, string, string]> = {
    spring: isDark
      ? ['#68326a', '#a6589b', '#e6a0cc', '#ffe3f2']
      : ['#8d4c8c', '#c77ab8', '#f5b8dd', '#fff0f8'],
    summer: isDark
      ? ['#184735', '#2c7849', '#67b560', '#c7eb8d']
      : ['#2b5e36', '#4a944a', '#94cf69', '#e2f59d'],
    autumn: isDark
      ? ['#5c2817', '#9e4d1c', '#d98c2e', '#ffd478']
      : ['#7d3b18', '#bd6820', '#eda63a', '#ffe399'],
    winter: isDark
      ? ['#334763', '#5c789c', '#a9c7e3', '#eef7ff']
      : ['#5b7391', '#8ca8c7', '#cfe3f5', '#ffffff'],
  };

  const seasonGrass: Record<Season, [string, string, string, string]> = {
    spring: isDark
      ? ['#134236', '#1f6e50', '#44ad76', '#8de09f']
      : ['#1f6940', '#389957', '#6ccf6d', '#bcf08e'],
    summer: isDark
      ? ['#0f3d28', '#1f6b3a', '#3ea64b', '#87de62']
      : ['#1b632d', '#319639', '#63cf4c', '#b7f56c'],
    autumn: isDark
      ? ['#3e3418', '#6e571e', '#a8832c', '#dbba56']
      : ['#5c4c1b', '#8f7224', '#c9a136', '#edd06b'],
    winter: isDark
      ? ['#475b78', '#7896b8', '#c7dcf0', '#f0f7ff']
      : ['#6f8aa8', '#a3bed9', '#dcebfa', '#ffffff'],
  };

  const sky: Record<Season, Record<ThemeMode, [string, string, string, string]>> = {
    spring: {
      dark: ['#121433', '#231e4d', '#3f2e5e', '#75486e'],
      light: ['#3b82d6', '#72b1f2', '#bddcf9', '#ffe1ec'],
    },
    summer: {
      dark: ['#071226', '#10254a', '#1b3d69', '#2b5f82'],
      light: ['#1d78d8', '#4aa7f5', '#8cd2fc', '#d4f3ff'],
    },
    autumn: {
      dark: ['#171024', '#2e1a36', '#522536', '#8c3f34'],
      light: ['#4a6fa8', '#8a8ab8', '#e3a57d', '#ffe0a6'],
    },
    winter: {
      dark: ['#080e1c', '#12203b', '#22385c', '#43648c'],
      light: ['#4e78ad', '#88b0d9', '#c4dcf2', '#f2f8ff'],
    },
  };

  const [skyTop, skyMid, skyLow, horizonGlow] = sky[season][theme];

  return {
    skyTop,
    skyMid,
    skyLow,
    horizonGlow,
    cloudLight: isDark
      ? season === 'autumn'
        ? '#693d54'
        : season === 'spring'
        ? '#5b4273'
        : '#41507d'
      : season === 'autumn'
      ? '#fff0de'
      : season === 'spring'
      ? '#fff5fa'
      : '#ffffff',
    cloudMid: isDark
      ? season === 'autumn'
        ? '#4a2b42'
        : season === 'spring'
        ? '#3f305c'
        : '#2f3a61'
      : season === 'autumn'
      ? '#f0d0c2'
      : '#d9ecfc',
    cloudShadow: isDark ? '#1e2445' : '#a9cbe8',
    farCity: isDark ? '#111530' : season === 'autumn' ? '#8c7e96' : '#85a6cc',
    farCityLit: isDark ? '#f5d27a' : '#d6e9fa',
    bldgBase: isDark ? '#272c57' : season === 'autumn' ? '#7a748a' : '#6f84ab',
    bldgDark: isDark ? '#181c3a' : '#4a5a7a',
    bldgHighlight: isDark ? '#454e8a' : '#96aacc',
    bldgTrim: isDark ? '#606db3' : '#b8c8e3',
    winGlass: isDark ? '#2b3461' : '#88b8e3',
    winSheen: isDark ? '#5c72b8' : '#d6efff',
    winWarm: isDark ? '#ffd978' : '#bce0ff',
    acBody: isDark ? '#5d6b99' : '#b8c4d4',
    acLight: isDark ? '#8e9ec7' : '#e1e8f0',
    acDark: isDark ? '#272f52' : '#58677d',
    roadTop: isDark
      ? season === 'winter'
        ? '#384666'
        : '#2f335c'
      : season === 'winter'
      ? '#a8b9cf'
      : '#7d889e',
    roadMid: isDark ? '#1e2240' : '#596378',
    roadDark: isDark ? '#101226' : '#3b4254',
    curbLight: isDark ? '#5e669c' : '#cbd5e1',
    curbDark: isDark ? '#2c3159' : '#64748b',
    puddle: isDark ? '#1a2d54' : '#6db1e8',
    puddleShine: isDark ? '#6ea6e8' : '#c9ecff',
    foliage: seasonFoliage[season],
    trunk: isDark ? ['#24111c', '#3d1c2b', '#5c2e40'] : ['#2e1b18', '#4f2f28', '#73483b'],
    willow: seasonWillow[season],
    grass: seasonGrass[season],
    rock: isDark
      ? ['#1d2240', '#31385e', '#4d5785', '#7381b0']
      : ['#414d66', '#61708c', '#8798b5', '#b3c3db'],
    ruin: isDark ? ['#3c446e', '#626d9c', '#98a6d4'] : ['#697894', '#94a4bd', '#ccd8eb'],
    rail: isDark ? ['#191c38', '#3c4373', '#737cb5'] : ['#3d4759', '#6e7c94', '#a8b6cc'],
    viaduct: isDark ? ['#191e3a', '#2b3259', '#4a558a'] : ['#5b6a82', '#7e8fa8', '#a8b9cf'],
    snow: season === 'winter' ? (isDark ? ['#b9d6f2', '#e8f5ff'] : ['#d1e6f7', '#ffffff']) : undefined,
    petalsOnGround:
      season === 'spring'
        ? ['#f59dc4', '#ffcce3']
        : season === 'autumn'
        ? ['#cc4e1b', '#f28c28', '#ffd166']
        : season === 'winter'
        ? ['#cfe6fa', '#ffffff']
        : undefined,
    accentFlower: season === 'spring' ? '#ff99cc' : season === 'summer' ? '#ffe066' : '#ff8c42',
    sunOrMoon: isDark ? '#e6ecff' : season === 'autumn' ? '#ffcf87' : '#fff8c4',
  };
}

function hash(x: number, y: number): number {
  let n = x * 374761393 + y * 668265263;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) % 1000;
}

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
}

function drawBrickWall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  base: string,
  dark: string,
  hi: string
) {
  px(ctx, x, y, w, h, base);
  for (let by = y; by < y + h; by += 4) {
    const row = Math.floor((by - y) / 4);
    px(ctx, x, by + 3, w, 1, dark);
    for (let bx = x + (row % 2 === 0 ? 0 : 4); bx < x + w; bx += 8) {
      if (hash(bx, by) % 3 !== 0) px(ctx, bx, by, 1, 3, dark);
      if (hash(bx + 2, by) % 7 === 0) px(ctx, bx + 2, by, Math.min(4, x + w - bx - 2), 1, hi);
    }
  }
}

function drawWindow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  p: WorldPalette,
  lit = false,
  isDark = true
) {
  px(ctx, x - 1, y - 1, w + 2, h + 2, p.bldgDark);
  px(ctx, x, y, w, h, lit ? p.winWarm : p.winGlass);
  for (let i = 0; i < Math.min(w, h) - 1; i++) {
    px(ctx, x + 2 + i, y + Math.max(0, h - 3 - i), 1, 1, lit ? '#fff5cc' : p.winSheen);
    if (i % 2 === 0 && x + 4 + i < x + w - 1) {
      px(ctx, x + 4 + i, y + Math.max(0, h - 3 - i), 1, 1, lit ? '#fff5cc' : p.winSheen);
    }
  }
  px(ctx, x + Math.floor(w / 2), y, 1, h, p.bldgDark);
  px(ctx, x, y + Math.floor(h * 0.6), w, 1, p.bldgDark);
  px(ctx, x - 1, y + h, w + 2, 2, p.acLight);
  px(ctx, x - 1, y + h + 2, w + 2, 1, p.bldgDark);
  if (p.snow) {
    px(ctx, x - 1, y + h - 1, w + 2, 2, p.snow[1]);
    px(ctx, x, y + h - 2, Math.max(2, w - 2), 1, p.snow[1]);
  }
  if (lit && isDark) {
    ctx.fillStyle = 'rgba(255, 224, 130, 0.14)';
    ctx.fillRect(x - 2, y - 2, w + 4, h + 5);
  }
}

function drawACUnit(ctx: CanvasRenderingContext2D, x: number, y: number, p: WorldPalette, w = 18, h = 12) {
  px(ctx, x + 1, y + 1, w, h, p.bldgDark);
  px(ctx, x, y, w, h, p.acBody);
  px(ctx, x, y, w, 1, p.acLight);
  px(ctx, x, y, 1, h, p.acLight);
  px(ctx, x, y + h - 1, w, 1, p.acDark);
  const fx = x + 5;
  const fy = y + 6;
  px(ctx, fx - 3, fy - 2, 7, 5, p.acDark);
  px(ctx, fx - 2, fy - 3, 5, 7, p.acDark);
  px(ctx, fx, fy, 1, 1, p.acLight);
  px(ctx, fx - 2, fy, 2, 1, p.acBody);
  px(ctx, fx + 1, fy, 2, 1, p.acBody);
  px(ctx, fx, fy - 2, 1, 2, p.acBody);
  px(ctx, fx, fy + 1, 1, 2, p.acBody);
  for (let ly = y + 3; ly < y + h - 2; ly += 2) {
    px(ctx, x + 11, ly, w - 13, 1, p.acDark);
  }
  px(ctx, x + 2, y + h, 2, 2, p.acDark);
  px(ctx, x + w - 4, y + h, 2, 2, p.acDark);
  px(ctx, x + w, y + h - 4, 2, 1, p.acDark);
  px(ctx, x + w + 1, y + h - 4, 1, 7, p.acDark);
  if (p.snow) {
    px(ctx, x - 1, y - 2, w + 1, 2, p.snow[1]);
    px(ctx, x, y - 1, w, 1, p.snow[0]);
  }
}

function drawPixelCloud(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, p: WorldPalette) {
  const puffs = [
    { dx: -r * 1.15, dy: r * 0.25, rad: r * 0.55 },
    { dx: -r * 0.65, dy: r * 0.05, rad: r * 0.72 },
    { dx: 0, dy: -r * 0.18, rad: r * 0.92 },
    { dx: r * 0.68, dy: r * 0.04, rad: r * 0.74 },
    { dx: r * 1.25, dy: r * 0.28, rad: r * 0.5 },
  ];
  for (const pf of puffs) {
    for (let dy = -pf.rad; dy <= pf.rad; dy++) {
      for (let dx = -pf.rad; dx <= pf.rad; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 <= pf.rad * pf.rad) {
          const py = cy + pf.dy + dy;
          if (py > cy + r * 0.52) continue;
          const color =
            dy > pf.rad * 0.35
              ? p.cloudShadow
              : dy > -pf.rad * 0.1
              ? p.cloudMid
              : p.cloudLight;
          px(ctx, cx + pf.dx + dx, py, 1, 1, color);
        }
      }
    }
  }
}

function drawPixelTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  scale: number,
  p: WorldPalette,
  seed: number,
  season: Season
) {
  const trunkH = Math.round(28 * scale);
  const tw = Math.max(4, Math.round(5 * scale));
  px(ctx, x - Math.floor(tw / 2) - 1, groundY - 3, tw + 2, 3, p.trunk[0]);
  px(ctx, x - Math.floor(tw / 2), groundY - trunkH, tw, trunkH, p.trunk[1]);
  px(ctx, x - Math.floor(tw / 2), groundY - trunkH, 1, trunkH, p.trunk[0]);
  px(ctx, x + Math.floor(tw / 2) - 1, groundY - trunkH + 3, 1, trunkH - 5, p.trunk[2]);
  px(ctx, x - Math.round(9 * scale), groundY - trunkH + 6, Math.round(9 * scale), 3, p.trunk[0]);
  px(ctx, x - Math.round(9 * scale), groundY - trunkH + 6, Math.round(8 * scale), 2, p.trunk[1]);
  px(ctx, x + 1, groundY - trunkH + 9, Math.round(9 * scale), 3, p.trunk[0]);
  px(ctx, x + 1, groundY - trunkH + 9, Math.round(8 * scale), 2, p.trunk[1]);

  const clusters = [
    { dx: -12 * scale, dy: -trunkH + 2 * scale, rad: 10 * scale },
    { dx: 12 * scale, dy: -trunkH + 4 * scale, rad: 9.5 * scale },
    { dx: -4 * scale, dy: -trunkH - 8 * scale, rad: 11.5 * scale },
    { dx: 7 * scale, dy: -trunkH - 6 * scale, rad: 10 * scale },
    { dx: 0, dy: -trunkH + 1 * scale, rad: 11 * scale },
  ];

  for (const cl of clusters) {
    const cr = Math.round(cl.rad);
    for (let dy = -cr; dy <= cr; dy++) {
      for (let dx = -cr; dx <= cr; dx++) {
        const dist = Math.sqrt(dx * dx + dy * dy);
        const edgeJitter = (hash(Math.floor(x + dx + seed), Math.floor(groundY + dy)) % 100) / 100;
        if (dist > cr - edgeJitter * (season === 'winter' ? 2.6 : 1.7)) continue;
        const shade = (-dy / cr) * 0.65 + (-dx / cr) * 0.35 + (edgeJitter - 0.5) * 0.38;
        let col = p.foliage[0];
        if (shade > 0.42) col = p.foliage[3];
        else if (shade > 0.08) col = p.foliage[2];
        else if (shade > -0.25) col = p.foliage[1];
        px(ctx, x + cl.dx + dx, groundY + cl.dy + dy, 1, 1, col);
      }
    }
  }
}

function drawWeepingWillow(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  flip: boolean,
  p: WorldPalette,
  seed: number
) {
  const dir = flip ? -1 : 1;
  for (let i = 0; i < 36; i++) {
    const t = i / 35;
    const curveX = x + dir * Math.round(Math.sin(t * 1.45) * 14);
    const ty = groundY - i;
    const thickness = Math.max(2, Math.round(6 - t * 3.5));
    px(ctx, curveX - Math.floor(thickness / 2), ty, thickness, 1, p.trunk[0]);
    px(ctx, curveX - Math.floor(thickness / 2) + 1, ty, Math.max(1, thickness - 2), 1, p.trunk[1]);
    if (i % 3 === 0) px(ctx, curveX + Math.floor(thickness / 2) - 1, ty, 1, 1, p.trunk[2]);
  }
  const crownX = x + dir * 13;
  const crownY = groundY - 36;
  const crownPuffs = [
    { dx: -16, dy: 2, rad: 12 },
    { dx: 0, dy: -6, rad: 15 },
    { dx: 16, dy: 2, rad: 12 },
    { dx: -26, dy: 8, rad: 9 },
    { dx: 26, dy: 9, rad: 9 },
  ];
  for (const pf of crownPuffs) {
    for (let dy = -pf.rad; dy <= pf.rad; dy++) {
      for (let dx = -pf.rad; dx <= pf.rad; dx++) {
        const d = Math.sqrt(dx * dx + dy * dy);
        const h = hash(Math.floor(crownX + pf.dx + dx + seed), Math.floor(crownY + pf.dy + dy)) / 1000;
        if (d > pf.rad - h * 2.2) continue;
        const shade = (-dy / pf.rad) * 0.7 + (h - 0.5) * 0.45;
        const c = shade > 0.42 ? p.willow[3] : shade > 0.08 ? p.willow[2] : shade > -0.25 ? p.willow[1] : p.willow[0];
        px(ctx, crownX + pf.dx + dx, crownY + pf.dy + dy, 1, 1, c);
      }
    }
  }
  for (let fx = -28; fx <= 28; fx += 2) {
    const h = hash(fx + seed, 19);
    const frondLen = 10 + (h % 20);
    const sway = Math.sin(fx * 0.25) * 1.5;
    for (let fy = 4; fy < frondLen; fy++) {
      const t = fy / frondLen;
      if (t > 0.72 && hash(fx, fy) % 3 === 0) continue;
      const sx = crownX + fx + Math.round(sway * t);
      const sy = crownY + fy;
      const col = t < 0.25 ? p.willow[3] : t < 0.58 ? p.willow[2] : t < 0.85 ? p.willow[1] : p.willow[0];
      px(ctx, sx, sy, 1, 1, col);
      if (h % 2 === 0 && fy < frondLen - 4) {
        px(ctx, sx + 1, sy, 1, 1, p.willow[t < 0.5 ? 2 : 0]);
      }
    }
  }
}

function drawFloatingIsland(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  depth: number,
  p: WorldPalette,
  seed: number
) {
  for (let ix = 0; ix < w; ix++) {
    const t = ix / Math.max(1, w - 1);
    const arch = Math.sin(t * Math.PI);
    const crag = ((hash(ix + seed, 11) % 7) - 3) * (arch * 0.65);
    const maxColH = Math.max(3, Math.round(arch * arch * depth + 4 + crag));
    for (let iy = 3; iy < maxColH; iy++) {
      const dt = iy / Math.max(1, maxColH);
      const n = hash(ix + seed, iy * 3);
      let col = p.rock[2];
      if (dt > 0.76 || iy > maxColH - 2) col = p.rock[0];
      else if (dt > 0.42) col = p.rock[1];
      else if (iy < 6 && n % 4 !== 0) col = p.rock[3];
      if (iy % 6 === 0 && n % 5 < 2) col = p.rock[0];
      px(ctx, x + ix, y + iy, 1, 1, col);
    }
  }

  for (let ix = -1; ix <= w; ix++) {
    const hang = 3 + (hash(ix + seed, 29) % 4);
    for (let iy = 0; iy < hang; iy++) {
      const col = iy === 0 ? p.grass[3] : iy === 1 ? p.grass[2] : iy === hang - 1 ? p.grass[0] : p.grass[1];
      px(ctx, x + ix, y + iy, 1, 1, col);
    }
    if (hash(ix + seed, 7) % 11 === 0 && ix > 2 && ix < w - 2) {
      px(ctx, x + ix, y - 1, 1, 1, p.grass[2]);
      if (hash(ix, 31) % 2 === 0) px(ctx, x + ix, y - 2, 1, 1, p.accentFlower);
    }
    if (hash(ix + seed, 43) % 17 === 0 && ix > 10 && ix < w - 10) {
      const vLen = 5 + (hash(ix, 5) % 9);
      for (let vy = hang; vy < hang + vLen; vy++) {
        px(ctx, x + ix, y + vy, 1, 1, vy % 2 === 0 ? p.grass[1] : p.grass[0]);
      }
    }
  }
}

function drawStoneMonolith(ctx: CanvasRenderingContext2D, x: number, groundY: number, h: number, ring: boolean, p: WorldPalette) {
  px(ctx, x, groundY - h, 8, h, p.ruin[0]);
  px(ctx, x + 1, groundY - h + 1, 5, h - 1, p.ruin[1]);
  px(ctx, x + 1, groundY - h + 1, 2, h - 2, p.ruin[2]);
  px(ctx, x + 3, groundY - Math.floor(h * 0.45), 3, 1, p.ruin[0]);
  px(ctx, x + 2, groundY - Math.floor(h * 0.7), 2, 1, p.ruin[0]);
  px(ctx, x, groundY - h - 1, 6, 1, p.grass[2]);
  px(ctx, x + 1, groundY - h - 2, 3, 1, p.grass[3]);
  if (ring) {
    const cx = x + 4;
    const cy = groundY - h - 5;
    px(ctx, cx - 3, cy - 3, 7, 7, p.ruin[0]);
    px(ctx, cx - 2, cy - 2, 5, 5, p.ruin[1]);
    px(ctx, cx - 2, cy - 2, 2, 3, p.ruin[2]);
    ctx.clearRect(cx - 1, cy - 1, 3, 3);
  }
}

function drawPuddle(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, p: WorldPalette, tint?: string) {
  px(ctx, x + 2, y, w - 4, 1, p.puddle);
  px(ctx, x, y + 1, w, 2, p.puddle);
  px(ctx, x + 3, y + 3, w - 6, 1, p.puddle);
  px(ctx, x + 4, y + 1, Math.floor(w * 0.4), 1, tint ?? p.puddleShine);
  px(ctx, x + Math.floor(w * 0.55), y + 2, Math.floor(w * 0.25), 1, p.puddleShine);
}

function drawLightPool(ctx: CanvasRenderingContext2D, cx: number, groundY: number, w: number, rgb: string, isDark: boolean) {
  if (!isDark) return;
  const g = ctx.createRadialGradient(cx, groundY + 4, 2, cx, groundY + 6, w);
  g.addColorStop(0, `rgba(${rgb}, 0.34)`);
  g.addColorStop(0.55, `rgba(${rgb}, 0.14)`);
  g.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(cx - w, groundY - 12, w * 2, 34);
}

function drawStreetLamp(ctx: CanvasRenderingContext2D, x: number, groundY: number, p: WorldPalette, isDark: boolean) {
  px(ctx, x - 2, groundY - 2, 5, 2, p.rail[0]);
  px(ctx, x, groundY - 52, 2, 50, p.rail[0]);
  px(ctx, x, groundY - 52, 1, 50, p.rail[2]);
  px(ctx, x, groundY - 54, 9, 2, p.rail[1]);
  px(ctx, x + 7, groundY - 52, 4, 2, p.acLight);
  px(ctx, x + 7, groundY - 50, 4, 2, isDark ? '#fff3b0' : '#dbeafe');
  if (isDark) {
    const g = ctx.createLinearGradient(x + 9, groundY - 49, x + 9, groundY + 2);
    g.addColorStop(0, 'rgba(255, 232, 138, 0.28)');
    g.addColorStop(1, 'rgba(255, 232, 138, 0.02)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x + 6, groundY - 48);
    ctx.lineTo(x + 12, groundY - 48);
    ctx.lineTo(x + 26, groundY + 2);
    ctx.lineTo(x - 8, groundY + 2);
    ctx.closePath();
    ctx.fill();
  }
}

export function renderPixelWorld(
  canvas: HTMLCanvasElement,
  season: Season,
  theme: ThemeMode
) {
  canvas.width = PX_W;
  canvas.height = PX_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.imageSmoothingEnabled = false;

  const isDark = theme === 'dark';
  const p = getWorldPalette(season, theme);

  // ── 1. TALL BANDED PIXEL SKY WITH DITHERING ──────────────────────────────
  const bands = [
    { end: 52, col: p.skyTop },
    { end: 112, col: p.skyMid },
    { end: 165, col: p.skyLow },
    { end: PX_H, col: p.horizonGlow },
  ];
  let prevY = 0;
  for (let b = 0; b < bands.length; b++) {
    px(ctx, 0, prevY, PX_W, bands[b].end - prevY, bands[b].col);
    if (b < bands.length - 1) {
      for (let x = 0; x < PX_W; x++) {
        if (x % 2 === 0) px(ctx, x, bands[b].end - 2, 1, 1, bands[b + 1].col);
        px(ctx, x, bands[b].end - 1, 1, 1, x % 3 === 0 ? bands[b].col : bands[b + 1].col);
        if (x % 2 === 1) px(ctx, x, bands[b].end, 1, 1, bands[b].col);
      }
    }
    prevY = bands[b].end;
  }

  // Stars / Moon or Bright Daytime Sun
  if (isDark) {
    for (let i = 0; i < 82; i++) {
      const sx = hash(i, 3) % PX_W;
      const sy = hash(i, 9) % 130;
      const bright = i % 6 === 0;
      px(ctx, sx, sy, 1, 1, bright ? '#ffffff' : '#b8c8f5');
      if (bright && i % 12 === 0) {
        px(ctx, sx - 1, sy, 3, 1, '#c7d2fe');
        px(ctx, sx, sy - 1, 1, 3, '#c7d2fe');
      }
    }
    const mx = 406;
    const my = 32;
    const halo = ctx.createRadialGradient(mx, my, 4, mx, my, 26);
    halo.addColorStop(0, 'rgba(200,215,255,0.45)');
    halo.addColorStop(1, 'rgba(200,215,255,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(mx - 26, my - 26, 52, 52);
    for (let dy = -9; dy <= 9; dy++) {
      for (let dx = -9; dx <= 9; dx++) {
        if (dx * dx + dy * dy <= 81 && (dx - 3) * (dx - 3) + (dy + 2) * (dy + 2) > 58) {
          px(ctx, mx + dx, my + dy, 1, 1, p.sunOrMoon);
        }
      }
    }
  } else {
    const sx = 402;
    const sy = 30;
    const halo = ctx.createRadialGradient(sx, sy, 6, sx, sy, 42);
    halo.addColorStop(0, 'rgba(255, 248, 196, 0.92)');
    halo.addColorStop(0.35, 'rgba(255, 232, 138, 0.42)');
    halo.addColorStop(1, 'rgba(255, 232, 138, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(sx - 42, sy - 42, 84, 84);
    for (let dy = -10; dy <= 10; dy++) {
      for (let dx = -10; dx <= 10; dx++) {
        if (dx * dx + dy * dy <= 100) px(ctx, sx + dx, sy + dy, 1, 1, p.sunOrMoon);
      }
    }
  }

  // ── 2. VOLUMETRIC PIXEL CUMULUS CLOUDS (high & open in taller sky) ───────
  drawPixelCloud(ctx, 50, 50, 20, p);
  drawPixelCloud(ctx, 184, 38, 25, p);
  drawPixelCloud(ctx, 304, 52, 19, p);
  drawPixelCloud(ctx, 380, 92, 22, p);
  drawPixelCloud(ctx, 226, 108, 24, p);
  drawPixelCloud(ctx, 64, 122, 20, p);

  // ── 3. DISTANT PIXEL SKYLINE SILHOUETTES ─────────────────────────────────
  const towers = [
    [6, 62, 26], [36, 48, 22], [62, 72, 28], [94, 52, 30], [130, 68, 24],
    [160, 46, 28], [194, 60, 32], [234, 48, 26], [268, 66, 30], [306, 44, 32],
    [344, 62, 26], [376, 50, 30], [412, 58, 34],
  ];
  for (const [tx, th, tw] of towers) {
    const ty = GROUND_PY - 26 - th;
    px(ctx, tx, ty, tw, th + 26, p.farCity);
    if (hash(tx, th) % 2 === 0) {
      px(ctx, tx + Math.floor(tw / 2), ty - 7, 1, 7, p.farCity);
      if (isDark) px(ctx, tx + Math.floor(tw / 2), ty - 8, 1, 1, '#fb7185');
    }
    for (let wy = ty + 5; wy < GROUND_PY - 40; wy += 6) {
      for (let wx = tx + 3; wx < tx + tw - 4; wx += 5) {
        if (hash(wx, wy) % 5 === 0) px(ctx, wx, wy, 2, 2, p.farCityLit);
      }
    }
  }

  // ── 4. ELEVATED COMMUTER TRAIN VIADUCT (open corridor behind street!) ────
  // Concrete support piers descending behind buildings
  for (let pxPos = 24; pxPos < PX_W; pxPos += 74) {
    px(ctx, pxPos, VIADUCT_PY + 6, 7, GROUND_PY - VIADUCT_PY - 6, p.viaduct[0]);
    px(ctx, pxPos + 1, VIADUCT_PY + 6, 4, GROUND_PY - VIADUCT_PY - 6, p.viaduct[1]);
    px(ctx, pxPos - 2, VIADUCT_PY + 5, 11, 2, p.viaduct[2]);
  }
  // Horizontal viaduct concrete girder & safety rail
  px(ctx, 0, VIADUCT_PY, PX_W, 1, p.viaduct[2]); // shiny steel rail top
  px(ctx, 0, VIADUCT_PY + 1, PX_W, 2, p.viaduct[1]);
  px(ctx, 0, VIADUCT_PY + 3, PX_W, 3, p.viaduct[0]);
  // Trackside sleepers / truss cutouts
  for (let tx = 4; tx < PX_W; tx += 8) {
    px(ctx, tx, VIADUCT_PY + 2, 4, 1, p.viaduct[2]);
    px(ctx, tx + 2, VIADUCT_PY + 4, 3, 1, isDark ? '#10142c' : '#4a5568');
  }
  if (p.snow) {
    px(ctx, 0, VIADUCT_PY - 1, PX_W, 1, p.snow[1]);
  }

  // ── 5. HANGING CYBERPUNK UTILITY WIRES ───────────────────────────────────
  const wireColor = isDark ? '#0e1129' : '#4a5568';
  const wireSpans = [
    [0, 159, 116, 165],
    [116, 163, 250, 161],
    [250, 161, 360, 167],
    [360, 167, 450, 160],
  ];
  for (const [x1, y1, x2, y2] of wireSpans) {
    for (let x = x1; x <= x2; x++) {
      const t = (x - x1) / (x2 - x1);
      const sag = Math.sin(t * Math.PI) * 5;
      px(ctx, x, y1 + (y2 - y1) * t + sag, 1, 1, wireColor);
    }
  }

  // ── 6. MAIN CYBERPUNK STREET BUILDINGS (roofY = 149) ─────────────────────
  const roofY = 149;
  drawBrickWall(ctx, 0, roofY + 8, 44, GROUND_PY - roofY - 8, p.bldgBase, p.bldgDark, p.bldgHighlight);
  drawWindow(ctx, 8, roofY + 20, 12, 12, p, false, isDark);
  drawWindow(ctx, 25, roofY + 20, 12, 12, p, isDark, isDark);
  drawACUnit(ctx, 9, roofY + 42, p);

  // 01 UI/UX Arcade (x: 44..118)
  drawBrickWall(ctx, 44, roofY, 74, GROUND_PY - roofY, p.bldgBase, p.bldgDark, p.bldgHighlight);
  px(ctx, 44, roofY, 74, 3, p.bldgTrim);
  drawWindow(ctx, 52, roofY + 12, 16, 12, p, isDark, isDark);
  drawWindow(ctx, 76, roofY + 12, 18, 12, p, false, isDark);
  drawWindow(ctx, 100, roofY + 12, 12, 12, p, false, isDark);
  drawACUnit(ctx, 50, roofY + 30, p, 17, 11);
  px(ctx, 40, roofY + 38, 10, 32, '#1f162b');
  px(ctx, 41, roofY + 39, 8, 30, isDark ? '#facc15' : '#ca8a04');
  px(ctx, 42, roofY + 40, 6, 28, '#2b2016');
  for (let sy = roofY + 43; sy < roofY + 66; sy += 5) {
    px(ctx, 43, sy, 4, 2, isDark ? '#fef08a' : '#facc15');
  }

  px(ctx, 48, 177, 56, GROUND_PY - 177, isDark ? '#141730' : '#f0ece1');
  px(ctx, 47, 177, 58, 10, '#ca8a04');
  px(ctx, 47, 179, 58, 5, '#facc15');
  px(ctx, 47, 184, 58, 3, '#a16207');
  px(ctx, 52, 189, 48, 43, isDark ? '#1e1b4b' : '#dce6f2');
  px(ctx, 55, 197, 13, 28, isDark ? '#3b2470' : '#94a3b8');
  px(ctx, 57, 200, 9, 8, isDark ? '#fde047' : '#bae6fd');
  px(ctx, 71, 197, 13, 28, isDark ? '#1f365c' : '#94a3b8');
  px(ctx, 73, 200, 9, 8, isDark ? '#f472b6' : '#fed7aa');
  px(ctx, 86, 195, 12, 39, p.bldgDark);
  px(ctx, 88, 197, 8, 35, isDark ? '#facc15' : '#fef3c7');
  px(ctx, 89, 199, 6, 18, isDark ? '#2e2140' : '#bae6fd');
  for (let sx = 47; sx < 105; sx += 6) px(ctx, sx, 187, 3, 2, '#fef08a');
  drawLightPool(ctx, 76, GROUND_PY, 42, '250, 204, 21', isDark);

  // Alley gap left + vending machine
  drawBrickWall(ctx, 118, roofY + 12, 46, GROUND_PY - roofY - 12, p.bldgDark, '#0f1226', p.bldgBase);
  drawWindow(ctx, 126, roofY + 24, 14, 11, p, isDark, isDark);
  drawACUnit(ctx, 136, roofY + 42, p, 18, 12);
  px(ctx, 126, 202, 18, 32, isDark ? '#38bdf8' : '#0ea5e9');
  px(ctx, 127, 203, 16, 30, isDark ? '#e0f2fe' : '#f8fafc');
  px(ctx, 129, 206, 12, 14, isDark ? '#0f172a' : '#334155');
  for (let vx = 130; vx < 140; vx += 3) {
    px(ctx, vx, 208, 2, 3, '#fb7185');
    px(ctx, vx, 214, 2, 3, '#4ade80');
  }
  px(ctx, 129, 225, 12, 5, '#334155');

  // 02 ABOUT MART (FamilyMart-inspired green/blue/white konbini!)
  drawBrickWall(ctx, 164, roofY - 6, 64, GROUND_PY - roofY + 6, p.bldgBase, p.bldgDark, p.bldgHighlight);
  px(ctx, 164, roofY - 6, 64, 3, p.bldgTrim);
  drawWindow(ctx, 172, roofY + 6, 18, 13, p, false, isDark);
  drawWindow(ctx, 198, roofY + 6, 20, 13, p, isDark, isDark);
  drawACUnit(ctx, 202, roofY + 2, p, 19, 12);
  px(ctx, 164, 169, 64, 15, '#16a34a');
  px(ctx, 164, 174, 64, 6, '#f8fafc');
  px(ctx, 164, 180, 64, 4, '#0284c7');
  px(ctx, 164, 169, 64, 2, '#4ade80');
  for (let lx = 172; lx < 220; lx += 5) px(ctx, lx, 176, 3, 2, '#0284c7');
  px(ctx, 167, 185, 58, GROUND_PY - 185, isDark ? '#1c2b4a' : '#e6f4ff');
  px(ctx, 170, 193, 14, 16, '#dbeafe');
  px(ctx, 172, 195, 10, 8, '#38bdf8');
  px(ctx, 206, 191, 15, 22, '#f8fafc');
  px(ctx, 209, 194, 9, 10, '#3b82f6');
  px(ctx, 186, 193, 19, 41, p.bldgDark);
  px(ctx, 188, 195, 7, 37, isDark ? '#3a5780' : '#bae6fd');
  px(ctx, 196, 195, 7, 37, isDark ? '#2a4163' : '#93c5fd');
  px(ctx, 167, 208, 58, 1, '#4ade80');
  px(ctx, 167, 210, 58, 1, '#38bdf8');
  drawLightPool(ctx, 196, GROUND_PY, 48, '74, 222, 128', isDark);

  // 03 EXPERIENCE HUB (7-Eleven-inspired amber/emerald/crimson konbini!)
  drawBrickWall(ctx, 228, roofY - 4, 66, GROUND_PY - roofY + 4, p.bldgBase, p.bldgDark, p.bldgHighlight);
  px(ctx, 228, roofY - 4, 66, 3, p.bldgTrim);
  drawWindow(ctx, 236, roofY + 8, 18, 12, p, isDark, isDark);
  drawACUnit(ctx, 266, roofY + 5, p, 19, 12);
  px(ctx, 228, 169, 66, 15, '#ea580c');
  px(ctx, 228, 174, 66, 6, '#fff7ed');
  px(ctx, 228, 179, 66, 3, '#047857');
  px(ctx, 228, 182, 66, 2, '#f97316');
  px(ctx, 256, 170, 10, 3, '#dc2626');
  px(ctx, 262, 173, 4, 4, '#dc2626');
  px(ctx, 259, 177, 4, 5, '#dc2626');
  px(ctx, 231, 185, 60, GROUND_PY - 185, isDark ? '#3a3447' : '#f5ead6');
  for (let sy = 201; sy <= 219; sy += 9) {
    px(ctx, 234, sy, 14, 1, '#9a3412');
    px(ctx, 274, sy, 14, 1, '#047857');
    for (let sx = 235; sx < 247; sx += 3) px(ctx, sx, sy - 3, 2, 3, sx % 2 === 0 ? '#f59e0b' : '#ef4444');
    for (let sx = 275; sx < 287; sx += 3) px(ctx, sx, sy - 3, 2, 3, sx % 2 === 0 ? '#10b981' : '#38bdf8');
  }
  px(ctx, 251, 193, 20, 41, '#1e1b2e');
  px(ctx, 253, 195, 7, 37, isDark ? '#4a3d52' : '#d6e3f0');
  px(ctx, 261, 195, 7, 37, isDark ? '#4a3d52' : '#d6e3f0');
  px(ctx, 262, 203, 5, 10, '#facc15');
  px(ctx, 294, 171, 3, 2, '#d97706');
  px(ctx, 294, 183, 3, 2, '#d97706');
  px(ctx, 297, 163, 17, 25, isDark ? '#facc15' : '#ea580c');
  px(ctx, 299, 165, 13, 21, '#fff7ed');
  px(ctx, 302, 168, 7, 3, '#ea580c');
  px(ctx, 305, 171, 3, 10, '#dc2626');
  drawLightPool(ctx, 262, GROUND_PY, 48, '249, 115, 22', isDark);

  // Alley gap right side
  drawBrickWall(ctx, 294, roofY + 14, 46, GROUND_PY - roofY - 14, p.bldgDark, '#0f1226', p.bldgBase);
  drawACUnit(ctx, 314, roofY + 34, p, 18, 12);
  drawACUnit(ctx, 314, roofY + 52, p, 18, 12);

  // 04 BUILD LAB
  drawBrickWall(ctx, 340, roofY, 72, GROUND_PY - roofY, p.bldgBase, p.bldgDark, p.bldgHighlight);
  px(ctx, 340, roofY, 72, 3, p.bldgTrim);
  drawWindow(ctx, 348, roofY + 12, 18, 12, p, false, isDark);
  drawWindow(ctx, 376, roofY + 12, 22, 12, p, isDark, isDark);
  px(ctx, 343, 177, 60, 11, '#0284c7');
  px(ctx, 343, 179, 60, 5, '#38bdf8');
  px(ctx, 343, 185, 60, 3, '#0369a1');
  px(ctx, 345, 189, 56, GROUND_PY - 189, isDark ? '#0f172a' : '#e2e8f0');
  px(ctx, 349, 197, 26, 18, isDark ? '#1e293b' : '#94a3b8');
  px(ctx, 351, 199, 22, 14, isDark ? '#0ea5e9' : '#38bdf8');
  px(ctx, 353, 202, 10, 1, '#e0f2fe');
  px(ctx, 353, 205, 15, 1, '#bae6fd');
  px(ctx, 353, 208, 7, 1, '#7dd3fc');
  px(ctx, 381, 195, 14, 39, p.bldgDark);
  px(ctx, 383, 197, 10, 35, isDark ? '#1d4ed8' : '#bfdbfe');
  px(ctx, 385, 199, 6, 16, isDark ? '#38bdf8' : '#e0f2fe');
  drawLightPool(ctx, 372, GROUND_PY, 44, '56, 189, 248', isDark);

  drawBrickWall(ctx, 412, roofY + 10, 38, GROUND_PY - roofY - 10, p.bldgBase, p.bldgDark, p.bldgHighlight);
  drawWindow(ctx, 420, roofY + 24, 16, 12, p, false, isDark);

  // Rooftop seasonal snow + icicles or blossom/leaf drifts
  if (p.snow) {
    const roofs = [
      [0, roofY + 7, 44], [44, roofY - 1, 74], [164, roofY - 7, 64],
      [228, roofY - 5, 66], [340, roofY - 1, 72], [412, roofY + 9, 38],
      [47, 176, 58], [164, 168, 64], [228, 168, 66], [343, 176, 60],
    ];
    for (const [rx, ry, rw] of roofs) {
      px(ctx, rx, ry - 1, rw, 2, p.snow[1]);
      px(ctx, rx, ry + 1, rw, 1, p.snow[0]);
      for (let ix = rx + 3; ix < rx + rw - 3; ix += 7) {
        px(ctx, ix, ry + 2, 1, 2 + (hash(ix, ry) % 4), p.snow[0]);
      }
    }
  } else if (season === 'spring' || season === 'autumn') {
    const accent = season === 'spring' ? '#ffcce3' : '#f28c28';
    const tops = [[46, roofY], [166, roofY - 6], [230, roofY - 4], [342, roofY]];
    for (const [tx, ty] of tops) {
      for (let ix = 0; ix < 60; ix += 4) {
        if (hash(tx + ix, ty) % 3 === 0) px(ctx, tx + ix, ty - 1, 3, 1, accent);
      }
    }
  }

  // ── 7. STREET LAMPS & SEASONAL TREES ─────────────────────────────────────
  drawStreetLamp(ctx, 149, GROUND_PY, p, isDark);
  drawStreetLamp(ctx, 307, GROUND_PY, p, isDark);
  drawPixelTree(ctx, 19, GROUND_PY, 1.15, p, 11, season);
  drawPixelTree(ctx, 37, GROUND_PY, 0.72, p, 47, season);
  drawPixelTree(ctx, 431, GROUND_PY, 1.12, p, 93, season);
  drawPixelTree(ctx, 412, GROUND_PY, 0.74, p, 137, season);

  // ── 8. UPPER FLOATING SKY ISLANDS (wider walkable decks in front of shops!) ─
  // Left Sky Island (px 68..188 => x 272..752, deck y = 108 => 432)
  drawFloatingIsland(ctx, 68, 108, 120, 20, p, 201);
  drawWeepingWillow(ctx, 90, 108, false, p, 33);
  // Sky Art Studio cottage (centered nicely over left terrace!)
  px(ctx, 118, 79, 40, 29, isDark ? '#27244a' : '#f5f0e8');
  px(ctx, 114, 75, 48, 6, '#4c1d95');
  px(ctx, 116, 73, 44, 4, '#6d28d9');
  px(ctx, 119, 71, 38, 3, '#a78bfa');
  if (p.snow) px(ctx, 114, 70, 48, 2, p.snow[1]);
  px(ctx, 122, 85, 15, 13, '#1e1b4b');
  px(ctx, 124, 87, 11, 9, isDark ? '#312e81' : '#e0e7ff');
  px(ctx, 126, 89, 4, 4, '#f472b6');
  px(ctx, 131, 90, 3, 4, '#38bdf8');
  px(ctx, 142, 87, 11, 21, '#3b1d2a');
  px(ctx, 144, 89, 7, 19, isDark ? '#fde68a' : '#fef3c7');
  px(ctx, 149, 98, 1, 2, '#92400e');
  drawStoneMonolith(ctx, 174, 108, 14, true, p);

  // Center Floating Sky Bridge Step Stone (px 204..248 => x 816..992, deck py 98 => 392)
  drawFloatingIsland(ctx, 204, 98, 44, 14, p, 409);
  drawStoneMonolith(ctx, 222, 98, 9, false, p);

  // Right Sky Island (px 264..386 => x 1056..1544, deck y = 106 => 424)
  drawFloatingIsland(ctx, 264, 106, 122, 20, p, 607);
  drawWeepingWillow(ctx, 360, 106, true, p, 77);
  drawStoneMonolith(ctx, 275, 106, 16, true, p);
  drawStoneMonolith(ctx, 344, 106, 11, false, p);
  // Crimson pixel torii / Hello Shrine gate
  px(ctx, 297, 72, 40, 3, '#fb7185');
  px(ctx, 299, 75, 36, 3, '#be123c');
  px(ctx, 304, 78, 4, 28, '#e11d48');
  px(ctx, 326, 78, 4, 28, '#e11d48');
  px(ctx, 303, 78, 1, 28, '#881337');
  px(ctx, 329, 78, 1, 28, '#881337');
  px(ctx, 308, 80, 18, 26, isDark ? '#4c0519' : '#ffe4e6');
  px(ctx, 312, 85, 10, 14, isDark ? '#fb7185' : '#fda4af');
  px(ctx, 313, 88, 8, 6, '#ffffff');
  px(ctx, 314, 89, 6, 1, '#f43f5e');
  px(ctx, 315, 90, 4, 1, '#f43f5e');
  px(ctx, 316, 91, 2, 1, '#f43f5e');
  if (p.snow) px(ctx, 297, 70, 40, 2, p.snow[1]);
  px(ctx, 303, 104, 28, 2, p.ruin[2]);
  px(ctx, 306, 102, 22, 2, p.ruin[1]);

  // ── 9. SIDEWALK, ASPHALT, PUDDLES & SEASONAL DRIFTS ──────────────────────
  px(ctx, 0, GROUND_PY, PX_W, 4, p.curbLight);
  px(ctx, 0, GROUND_PY + 3, PX_W, 2, p.curbDark);
  px(ctx, 0, GROUND_PY + 5, PX_W, PX_H - GROUND_PY - 5, p.roadTop);
  for (let ry = GROUND_PY + 5; ry < PX_H; ry++) {
    const dt = (ry - GROUND_PY) / (PX_H - GROUND_PY);
    for (let rx = 0; rx < PX_W; rx++) {
      const n = hash(rx, ry);
      if (dt > 0.65 && n % 4 !== 0) px(ctx, rx, ry, 1, 1, p.roadDark);
      else if (dt > 0.25 && n % 5 === 0) px(ctx, rx, ry, 1, 1, p.roadMid);
    }
  }
  for (let dx = 12; dx < PX_W; dx += 32) {
    px(ctx, dx, GROUND_PY + 15, 16, 2, season === 'winter' ? '#e2e8f0' : isDark ? '#9aa5e0' : '#f8fafc');
  }
  drawPuddle(ctx, 64, GROUND_PY + 8, 22, p, isDark ? '#facc15' : undefined);
  drawPuddle(ctx, 184, GROUND_PY + 9, 26, p, isDark ? '#4ade80' : undefined);
  drawPuddle(ctx, 250, GROUND_PY + 8, 24, p, isDark ? '#fb923c' : undefined);
  drawPuddle(ctx, 358, GROUND_PY + 9, 22, p, isDark ? '#38bdf8' : undefined);

  if (p.petalsOnGround) {
    for (let x = 2; x < PX_W - 2; x += 3) {
      const h = hash(x, 777);
      if (season === 'winter') {
        if (h % 2 === 0) px(ctx, x, GROUND_PY - 1, 3 + (h % 4), 2, p.petalsOnGround[h % 2]);
      } else if (h % 3 === 0) {
        px(ctx, x, GROUND_PY + (h % 3), 2, 1, p.petalsOnGround[h % p.petalsOnGround.length]);
      }
    }
  }
}
