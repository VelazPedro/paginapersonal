// Sprites pixel originales, generados con el mini motor de pixel.ts.
// Íconos 16×16 con contorno y sombreado; avatar del agente 48×48 con 4 frames.

import { OUTLINE, Pix, shade } from './pixel';

export const HUES = {
  cyan: '#2CE8F5',
  magenta: '#FF4FA3',
  yellow: '#FFD23F',
  green: '#3DFF8A',
  orange: '#FF7A2F',
  red: '#FF4757',
  ink: '#F4F1E8',
  violet: '#8C86B5',
} as const;

export type Hue = keyof typeof HUES;

/* ---------- Íconos ---------- */

type IconDef = { rows: string[]; pal: Record<string, string | 'hue' | 'hueL' | 'hueD'> };

const GREY = '#8C86B5';
const GREY_D = '#5B5480';
const DARK = '#2F2566';
const SCREEN = '#140F2D';
const PAPER = '#F4F1E8';

const ICONS = {
  ticket: {
    rows: [
      '',
      '',
      '.aaaaaaaaaaaaaa.',
      '.aaaacaaaaaaaaa.',
      '.aaaaaaabbbbbaa.',
      '.aaaacaaaaaaaaa.',
      '..aaaaaabbbaaa..',
      '..aaacaaaaaaaa..',
      '..aaaaaabbbbaa..',
      '..aaacaaaaaaaa..',
      '.aaaaaaaaaaaaaa.',
      '.aaaacabbbbbaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaacaaaaaaaaa.',
    ],
    pal: { a: 'hue', b: 'hueD', c: SCREEN },
  },
  bolt: {
    rows: [
      '',
      '.........aaaa...',
      '........aaaa....',
      '.......aaaa.....',
      '......aaaa......',
      '.....aaaa.......',
      '....aaaaaaaaa...',
      '....aaaaaaaa....',
      '........aaa.....',
      '.......aaa......',
      '......aaa.......',
      '.....aaa........',
      '....aa..........',
      '...a............',
    ],
    pal: { a: 'hue' },
  },
  window: {
    rows: [
      '',
      '',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaadaea.',
      '.bbbbbbbbbbbbbb.',
      '.bwwwwwwwwwwwwb.',
      '.bwccccwwwwwwwb.',
      '.bwwwwwwwwwwwwb.',
      '.bwcccccccwwwwb.',
      '.bwwwwwwwwwwwwb.',
      '.bwccccwwwwwwwb.',
      '.bwwwwwwwwwwwwb.',
      '.bbbbbbbbbbbbbb.',
    ],
    pal: { a: 'hue', b: GREY, w: SCREEN, c: 'hueL', d: HUES.yellow, e: HUES.magenta },
  },
  joystick: {
    rows: [
      '',
      '......aaaa......',
      '.....aaaaaa.....',
      '.....aaaaaa.....',
      '.....aaaaaa.....',
      '......aaaa......',
      '.......cc.......',
      '.......cc.......',
      '.......cc.......',
      '..bbbbbbbbbbbb..',
      '.bbbbbbbbbbddbb.',
      '.bbeebbbbbbddbb.',
      '.bbbbbbbbbbbbbb.',
      '..bbbbbbbbbbbb..',
    ],
    pal: { a: 'hue', b: GREY_D, c: GREY, d: HUES.yellow, e: HUES.cyan },
  },
  chart: {
    rows: [
      '',
      '',
      '.c..........dd..',
      '.c..........dd..',
      '.c......bb..dd..',
      '.c......bb..dd..',
      '.c......bb..dd..',
      '.c..aa..bb..dd..',
      '.c..aa..bb..dd..',
      '.c..aa..bb..dd..',
      '.c..aa..bb..dd..',
      '.c..aa..bb..dd..',
      '.cccccccccccccc.',
    ],
    pal: { a: HUES.magenta, b: HUES.cyan, c: GREY, d: 'hue' },
  },
  wrench: {
    rows: [
      '',
      '..........aa.a..',
      '.........aaa.aa.',
      '.........aaaaaa.',
      '........aaaaaa..',
      '.......aaaa.....',
      '......aaa.......',
      '.....aaa........',
      '....aaa.........',
      '...bbb..........',
      '..bbb...........',
      '.bbb............',
      '.bb.............',
    ],
    pal: { a: GREY, b: 'hue' },
  },
  server: {
    rows: [
      '',
      '..bbbbbbbbbbbb..',
      '..bgbdbcccccbb..',
      '..bbbbbbbbbbbb..',
      '..kkkkkkkkkkkk..',
      '..bbbbbbbbbbbb..',
      '..bgbgbcccccbb..',
      '..bbbbbbbbbbbb..',
      '..kkkkkkkkkkkk..',
      '..bbbbbbbbbbbb..',
      '..bdbgbcccccbb..',
      '..bbbbbbbbbbbb..',
      '...k........k...',
    ],
    pal: { b: GREY, g: HUES.green, d: 'hue', c: DARK, k: GREY_D },
  },
  folder: {
    rows: [
      '',
      '',
      '.bbbbb..........',
      '.bbbbbbbbbbbbbb.',
      '.bbwwwwwwwwwwbb.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
    ],
    pal: { a: 'hue', b: 'hueD', w: PAPER },
  },
  envelope: {
    rows: [
      '',
      '',
      '',
      '.wwwwwwwwwwwwww.',
      '.cwwwwwwwwwwwwc.',
      '.wcwwwwwwwwwwcw.',
      '.wwcwwwwwwwwcww.',
      '.wwwcwwwwwwcwww.',
      '.wwwwccaaccwwww.',
      '.wwwwwwaawwwwww.',
      '.wwwwwwwwwwwwww.',
      '.wwwwwwwwwwwwww.',
      '.wwwwwwwwwwwwww.',
    ],
    pal: { w: PAPER, c: GREY, a: 'hue' },
  },
  briefcase: {
    rows: [
      '',
      '',
      '.....bbbbbb.....',
      '.....b....b.....',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.cccccccddccccc.',
      '.aaaaaaaddaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
    ],
    pal: { a: 'hue', b: GREY, c: 'hueD', d: HUES.yellow },
  },
  chip: {
    rows: [
      '',
      '',
      '....b.b..b.b....',
      '...kkkkkkkkkk...',
      '.bbkkkkkkkkkkbb.',
      '...kkaaaaaakk...',
      '.bbkkaccccakkbb.',
      '...kkaccccakk...',
      '.bbkkaccccakkbb.',
      '...kkaaaaaakk...',
      '.bbkkkkkkkkkkbb.',
      '...kkkkkkkkkk...',
      '....b.b..b.b....',
    ],
    pal: { b: GREY, k: DARK, a: 'hue', c: 'hueL' },
  },
  antenna: {
    rows: [
      '',
      '...aaaaaaaaaa...',
      '..a..........a..',
      '................',
      '.....aaaaaa.....',
      '....a......a....',
      '................',
      '.......aa.......',
      '................',
      '....bbbbbbbb....',
      '..bbbbbbbbbbbb..',
      '.bbbbbbgbbbbbbb.',
      '..bbbbbbbbbbbb..',
    ],
    pal: { a: 'hue', b: PAPER, g: HUES.green },
  },
  database: {
    rows: [
      '',
      '....aaaaaaaa....',
      '..aaccccccccaa..',
      '..aaaaaaaaaaaa..',
      '..bbbbbbbbbbbb..',
      '..aaaaaaaaaaaa..',
      '..aaaaaaaaaaaa..',
      '..bbbbbbbbbbbb..',
      '..aaaaaaaaaaaa..',
      '..aaaaaaaaaaaa..',
      '..bbbbbbbbbbbb..',
      '..aaaaaaaaaaaa..',
      '...aaaaaaaaaa...',
      '.....aaaaaa.....',
    ],
    pal: { a: 'hue', b: 'hueD', c: 'hueL' },
  },
  key: {
    rows: [
      '',
      '',
      '',
      '..aaaa..........',
      '.aaaaaa.........',
      '.aa..aaaaaaaaaa.',
      '.aa..aaaaaaaaaa.',
      '.aaaaaa....a.aa.',
      '..aaaa.....a.a..',
    ],
    pal: { a: 'hue' },
  },
  bubble: {
    rows: [
      '',
      '..aaaaaaaaaaaa..',
      '.aaaaaaaaaaaaaa.',
      '.aaccccaaccccaa.',
      '.aaaaaaaaaaaaaa.',
      '.aacccaacccccaa.',
      '.aaaaaaaaaaaaaa.',
      '..aaaaaaaaaaaa..',
      '....aaa.........',
      '....aa..........',
      '....a...........',
    ],
    pal: { a: 'hue', c: SCREEN },
  },
  star: {
    rows: [
      '',
      '.......aa.......',
      '.......aa.......',
      '......aaaa......',
      '.aaaaaaaaaaaaaa.',
      '..aaaaaaaaaaaa..',
      '...aaaaaaaaaa...',
      '....aaaaaaaa....',
      '....aaaaaaaa....',
      '...aaaa..aaaa...',
      '..aaa......aaa..',
      '..a..........a..',
    ],
    pal: { a: 'hue' },
  },
  speaker: {
    rows: [
      '',
      '',
      '',
      '......a....c....',
      '.....aa..c..c...',
      '.bbbaaa...c..c..',
      '.bbbaaa...c..c..',
      '.bbbaaa...c..c..',
      '.....aa..c..c...',
      '......a....c....',
    ],
    pal: { a: 'hue', b: 'hueD', c: 'hue' },
  },
  mute: {
    rows: [
      '',
      '',
      '',
      '......a.........',
      '.....aa.........',
      '.bbbaaa..c...c..',
      '.bbbaaa...c.c...',
      '.bbbaaa....c....',
      '.bbbaaa...c.c...',
      '.....aa..c...c..',
      '......a.........',
    ],
    pal: { a: 'hue', b: 'hueD', c: HUES.red },
  },
  globe: { rows: [], pal: {} },
} satisfies Record<string, IconDef>;

export type IconName = keyof typeof ICONS;

export const CATEGORY_ICON: Record<'automatizar' | 'escritorio' | 'juego' | 'datos' | 'soporte' | 'web', IconName> = {
  automatizar: 'bolt',
  escritorio: 'window',
  juego: 'joystick',
  datos: 'chart',
  soporte: 'wrench',
  web: 'globe',
};

export const CATEGORY_HUE: Record<keyof typeof CATEGORY_ICON, Hue> = {
  automatizar: 'yellow',
  escritorio: 'cyan',
  juego: 'magenta',
  datos: 'green',
  soporte: 'orange',
  web: 'cyan',
};

function globePix(hue: string): Pix {
  const p = new Pix(16, 16);
  const land = HUES.green;
  p.ellipse(7.5, 7.5, 6.6, 6.6, hue);
  p.mask(2, 2, ['...gg', '..gggg', '.ggggg..g', '..ggg..ggg', '...g...ggg', '......gg', '...g', '..gggg', '...gg'], { g: land });
  // brillo
  p.set(5, 3, shade(hue, 0.6)).set(4, 4, shade(hue, 0.6));
  return p;
}

const iconCache = new Map<string, string>();

export function iconPix(name: IconName, hue: Hue = 'cyan'): Pix {
  const base = HUES[hue];
  let p: Pix;
  if (name === 'globe') p = globePix(base);
  else {
    const def: IconDef = ICONS[name];
    const map: Record<string, string> = {};
    for (const [k, v] of Object.entries(def.pal))
      map[k] = v === 'hue' ? base : v === 'hueL' ? shade(base, 0.55) : v === 'hueD' ? shade(base, -0.35) : v;
    p = new Pix(16, 16).mask(0, 0, def.rows, map);
  }
  return p.autoShade(0.3, -0.28).outline(OUTLINE);
}

export function icon(name: IconName, hue: Hue = 'cyan', cls = ''): string {
  const key = `${name}|${hue}|${cls}`;
  let out = iconCache.get(key);
  if (!out) {
    out = iconPix(name, hue).img(`icon ${cls}`);
    iconCache.set(key, out);
  }
  return out;
}

/* ---------- Avatar del agente 48×48 (personaje original) ---------- */

const A = {
  skin: '#F2C29B',
  skinL: '#FFDDBF',
  skinD: '#D9976B',
  skinDD: '#B4724B',
  hair: '#4A2C1A',
  hairL: '#7E4E2E',
  hairD: '#29160C',
  band: '#3D3760',
  cup: '#5B5480',
  cupL: '#8C86B5',
  cupD: '#2B2650',
  eye: '#140F2D',
  white: '#FFFFFF',
  mouth: '#8E3646',
  blush: '#F59A8C',
  shirt: '#2CE8F5',
  shirtL: '#A6F7FC',
  shirtD: '#139FB0',
  shirtDD: '#0B6676',
  mag: '#FF4FA3',
  magL: '#FFB1D4',
  yel: '#FFD23F',
  yelD: '#C99A12',
  badge: '#F4F1E8',
  badgeD: '#B9B3D6',
  gourd: '#9A6433',
  gourdL: '#C98B4E',
  gourdD: '#5A3823',
  yerba: '#6BBF3F',
  metal: '#D9D4E8',
  metalD: '#8C86B5',
  kb: '#3D3760',
  kbL: '#5B5480',
  key: '#B9B3D6',
};

export type AvatarFrame = 'idle' | 'blink' | 'typing' | 'mate';

function drawBody(p: Pix): void {
  const rows: [number, number, number][] = [
    [34, 13, 34],
    [35, 10, 37],
    [36, 8, 39],
  ];
  for (let y = 37; y <= 47; y++) rows.push([y, 7, 40]);
  for (const [y, x0, x1] of rows) {
    p.hline(x0, x1, y, A.shirt);
    p.set(x0, y, A.shirtL);
    p.set(x1, y, A.shirtD).set(x1 - 1, y, A.shirtD);
  }
  p.hline(14, 33, 34, A.shirtL);
  // costuras de las mangas
  p.vline(14, 39, 47, A.shirtD);
  p.vline(33, 39, 47, A.shirtD);
  p.vline(15, 40, 47, A.shirtL);
  // cuello en V
  p.hline(20, 27, 34, A.skinD);
  p.hline(21, 26, 35, A.skin);
  p.hline(22, 25, 36, A.skin);
  p.hline(23, 24, 37, A.skin);
  for (const [x, y] of [
    [19, 34],
    [28, 34],
    [20, 35],
    [27, 35],
    [21, 36],
    [26, 36],
    [22, 37],
    [25, 37],
    [23, 38],
    [24, 38],
  ] as const)
    p.set(x, y, A.shirtDD);
  // bolsillo con lapicera
  p.hline(10, 16, 40, A.shirtDD);
  p.vline(10, 40, 44, A.shirtDD);
  p.vline(16, 40, 44, A.shirtDD);
  p.hline(10, 16, 44, A.shirtDD);
  p.rect(11, 41, 5, 3, A.shirtD);
  p.vline(13, 37, 41, A.yel);
  p.set(13, 37, A.yelD).set(14, 38, A.metal);
  // credencial con cinta
  p.line(27, 36, 31, 40, A.mag);
  p.line(28, 36, 32, 40, A.magL);
  p.rect(29, 41, 7, 6, A.badge);
  p.hline(29, 35, 46, A.badgeD);
  p.vline(35, 41, 46, A.badgeD);
  p.rect(30, 42, 2, 2, A.shirtD);
  p.hline(33, 34, 42, A.badgeD);
  p.hline(33, 34, 44, A.badgeD);
  p.hline(30, 31, 45, A.mag);
  p.hline(31, 32, 40, A.metalD);
}

function drawHead(p: Pix): void {
  // cuello
  p.rect(20, 29, 8, 5, A.skin);
  p.hline(20, 27, 30, A.skinD);
  p.hline(20, 27, 31, A.skinD);
  p.vline(27, 29, 33, A.skinD);
  // cara
  const rows: [number, number, number][] = [
    [12, 17, 30],
    [13, 16, 31],
  ];
  for (let y = 14; y <= 26; y++) rows.push([y, 15, 32]);
  rows.push([27, 16, 31], [28, 17, 30], [29, 18, 29], [30, 20, 27]);
  for (const [y, x0, x1] of rows) {
    p.hline(x0, x1, y, A.skin);
    p.set(x1, y, A.skinD);
    if (y >= 14 && y <= 26) p.set(x1 - 1, y, A.skinD);
  }
  p.hline(18, 29, 29, A.skinD);
  p.hline(20, 27, 30, A.skinDD);
  // luz en la mejilla izquierda
  p.vline(16, 20, 24, A.skinL);
  // cejas
  p.hline(18, 21, 17, A.hairD);
  p.set(17, 18, A.hairD);
  p.hline(26, 29, 17, A.hairD);
  p.set(30, 18, A.hairD);
  // nariz
  p.set(24, 22, A.skinD).set(24, 23, A.skinDD).set(23, 23, A.skinD);
  // cachetes
  p.hline(17, 18, 24, A.blush);
  p.hline(29, 30, 24, A.blush);
}

function drawEyes(p: Pix, mode: 'open' | 'closed' | 'down' | 'happy'): void {
  for (const x0 of [19, 27]) {
    if (mode === 'open') {
      p.rect(x0, 19, 2, 3, A.eye);
      p.set(x0, 19, A.white);
      p.hline(x0 - 1, x0 + 2, 22, A.skinD);
    } else if (mode === 'closed') {
      p.hline(x0 - 1, x0 + 2, 21, A.eye);
    } else if (mode === 'down') {
      p.rect(x0, 20, 2, 2, A.eye);
      p.hline(x0 - 1, x0 + 2, 19, A.skinD);
    } else {
      p.set(x0 - 1, 21, A.eye).set(x0, 20, A.eye).set(x0 + 1, 20, A.eye).set(x0 + 2, 21, A.eye);
    }
  }
}

function drawMouth(p: Pix, mode: 'smile' | 'sip'): void {
  if (mode === 'smile') {
    p.set(21, 25, A.mouth).set(26, 25, A.mouth);
    p.hline(22, 25, 26, A.mouth);
    p.hline(23, 24, 26, A.white);
    p.hline(23, 24, 27, A.mouth);
  } else {
    p.hline(23, 24, 26, A.mouth);
  }
}

function drawHair(p: Pix): void {
  p.ellipse(23.5, 13, 10.5, 8.2, A.hair, (_x, y) => y <= 15);
  const fringe = [3, 4, 3, 2, 3, 4, 2, 1, 2, 3, 2, 1, 2, 3, 3, 2, 3, 4];
  fringe.forEach((d, i) => {
    const x = 15 + i;
    p.vline(x, 14, 15 + d, A.hair);
    p.set(x, 15 + d, A.hairD);
  });
  p.vline(15, 14, 21, A.hair).vline(16, 14, 20, A.hair);
  p.vline(31, 14, 20, A.hair).vline(32, 14, 21, A.hair);
  p.set(15, 21, A.hairD).set(32, 21, A.hairD);
  // remolino
  p.set(25, 4, A.hair).set(26, 3, A.hair).set(26, 4, A.hair).set(27, 3, A.hairL);
  // brillo
  p.hline(17, 22, 8, A.hairL);
  p.hline(16, 19, 9, A.hairL);
  p.set(24, 7, A.hairL).set(25, 7, A.hairL);
  // sombra derecha
  for (let y = 9; y <= 15; y++) p.set(31 + (y > 11 ? 1 : 0), y, A.hairD);
  // sombra de pelo sobre la frente
  for (let x = 17; x <= 30; x++) {
    for (let y = 14; y < 30; y++) {
      if (p.get(x, y) === A.skin) {
        p.set(x, y, A.skinD);
        break;
      }
    }
  }
}

function drawHeadset(p: Pix, mic: boolean): void {
  // vincha
  for (let y = 2; y <= 15; y++)
    for (let x = 10; x <= 37; x++) {
      const dx = (x + 0.5 - 24) / 12.2;
      const dy = (y + 0.5 - 15) / 11.2;
      const dxi = (x + 0.5 - 24) / 10.8;
      const dyi = (y + 0.5 - 15) / 9.9;
      const outer = dx * dx + dy * dy <= 1;
      const inner = dxi * dxi + dyi * dyi <= 1;
      if (outer && !inner) p.set(x, y, y <= 6 ? A.cupL : A.band);
    }
  // auriculares
  for (const [x0, led] of [
    [10, A.shirt],
    [32, A.mag],
  ] as const) {
    p.rect(x0 + 1, 16, 4, 10, A.cup);
    p.vline(x0, 17, 24, A.cup);
    p.vline(x0 + 5, 17, 24, A.cupD);
    p.vline(x0 + 1, 17, 24, A.cupL);
    p.rect(x0 + 2, 18, 2, 6, A.cupD);
    p.set(x0 + 2, 19, led).set(x0 + 2, 20, led);
  }
  if (mic) {
    p.line(35, 26, 30, 29, A.band);
    p.line(35, 25, 30, 28, A.cup);
    p.rect(26, 28, 3, 2, A.mag);
    p.set(26, 28, A.magL);
  }
}

function drawKeyboard(p: Pix): void {
  p.rect(3, 43, 42, 5, A.kb);
  p.hline(3, 44, 43, A.kbL);
  for (let x = 5; x <= 42; x += 2) {
    p.set(x, 44, A.key);
    p.set(x + 1, 46, A.key);
  }
  p.hline(17, 30, 46, A.key);
  // manos
  for (const x0 of [11, 31]) {
    p.rect(x0, 40, 6, 3, A.skin);
    p.hline(x0, x0 + 5, 40, A.skinL);
    p.set(x0, 43, A.skin).set(x0 + 2, 43, A.skin).set(x0 + 4, 43, A.skin);
    p.set(x0 + 5, 42, A.skinD).set(x0 + 5, 41, A.skinD);
  }
}

function drawMate(p: Pix): void {
  // bombilla
  p.line(24, 27, 27, 32, A.metal);
  p.set(25, 29, A.metalD).set(26, 31, A.metalD);
  // mate
  p.ellipse(27.5, 38, 5, 5.4, A.gourd);
  p.ellipse(26.5, 37, 2.2, 3, A.gourdL, (x) => x < 27);
  p.hline(23, 32, 33, A.gourdD);
  p.hline(24, 31, 34, A.yerba);
  p.set(27, 33, A.metal);
  p.hline(25, 30, 43, A.gourdD);
  // mano
  p.rect(20, 37, 4, 4, A.skin);
  p.hline(20, 23, 37, A.skinL);
  p.set(23, 36, A.skin).set(23, 40, A.skinD);
}

const avatarCache = new Map<AvatarFrame, Pix>();

export function avatarPix(frame: AvatarFrame): Pix {
  const cached = avatarCache.get(frame);
  if (cached) return cached.clone();
  const p = new Pix(48, 48);
  drawBody(p);
  drawHead(p);
  drawHair(p);
  drawEyes(p, frame === 'idle' ? 'open' : frame === 'blink' ? 'closed' : frame === 'typing' ? 'down' : 'happy');
  drawMouth(p, frame === 'mate' ? 'sip' : 'smile');
  drawHeadset(p, frame !== 'mate');
  if (frame === 'typing') drawKeyboard(p);
  if (frame === 'mate') drawMate(p);
  p.outline(OUTLINE);
  avatarCache.set(frame, p);
  return p.clone();
}

const sweat = (): Pix => {
  const p = new Pix(7, 8);
  p.mask(1, 1, ['..a..', '.aaa.', 'aaaaa', 'awaaa', 'aaaaa', '.aaa.'], { a: HUES.cyan, w: '#FFFFFF' });
  return p.outline(OUTLINE);
};

let avatarHtml = '';

/** Avatar con todos los frames apilados; el CSS decide cuál se ve. */
export function avatar(label = 'Avatar pixel del agente Pedro'): string {
  if (!avatarHtml) {
    avatarHtml = (['idle', 'blink', 'typing', 'mate'] as AvatarFrame[])
      .map((f) => avatarPix(f).img(`avatar-frame avatar-${f}`))
      .join('');
    avatarHtml += `<span class="avatar-sweat" aria-hidden="true">${sweat().img()}</span>`;
  }
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<div class="avatar" ${a11y}>${avatarHtml}</div>`;
}
