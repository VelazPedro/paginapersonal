// Pantalla de inicio: escena pixel art animada + secuencia de arranque + botón ENTRAR.
// La escena se arma en 3 capas (fondo, agente, escritorio) más una capa SVG con luces animadas.

import { OUTLINE, Pix, seeded, shade, text } from './pixel';
import { $, reducedMotion, sleep } from './dom';
import { avatar } from './sprites';
import { getLang, setLang, t } from '../i18n';
import type { Lang } from '../i18n';
import { sfx } from './sound';

const W = 192;
const H = 108;

const C = {
  wall: '#1B1440',
  wallD: '#150F33',
  frame: '#3D3760',
  frameL: '#5B5480',
  sky: ['#0B0822', '#120C30', '#1A1240', '#24174F', '#341C5E', '#4A2366'],
  star: '#F4F1E8',
  starD: '#B9B3D6',
  moon: '#F4F1E8',
  moonD: '#C9C3D9',
  bld: ['#2C2063', '#362974', '#413284'],
  win: '#FFD23F',
  winC: '#2CE8F5',
  obel: '#5B4E9E',
  obelL: '#7C6FC0',
  cork: '#9A6433',
  corkD: '#6E4423',
  rack: '#2F2566',
  rackU: '#4A4180',
  rackUL: '#6B62A3',
  bezel: '#3D3760',
  screen: '#0A2530',
  cyan: '#2CE8F5',
  green: '#3DFF8A',
  yellow: '#FFD23F',
  magenta: '#FF4FA3',
  orange: '#FF7A2F',
  desk: '#9A6433',
  deskL: '#C98B4E',
  deskD: '#5A3823',
  deskDD: '#3B2416',
  metal: '#C9C3D9',
  pot: '#C56A3A',
  potD: '#8A4424',
  leaf: '#3DFF8A',
  leafD: '#1C9E55',
  gourd: '#9A6433',
  gourdL: '#C98B4E',
  yerba: '#6BBF3F',
};

function backLayer(): { pix: Pix; lights: string } {
  const p = new Pix(W, H);
  const rnd = seeded(7);
  let lights = '';
  const light = (x: number, y: number, color: string, cls: string, delay = 0): void => {
    // las luces del cielo y la ciudad no deben quedar encima del monitor ni del agente
    const covered = (x >= 94 && x <= 153 && y >= 42 && y <= 82) || (x >= 40 && x <= 91 && y >= 30);
    if ((cls === 'tw' || cls === 'tw2') && covered) return;
    lights += `<rect x="${x}" y="${y}" width="1" height="1" fill="${color}" class="${cls}" style="animation-delay:${delay}ms"/>`;
  };

  // pared con textura de tramado
  p.rect(0, 0, W, H, C.wall);
  for (let y = 0; y < H; y += 2) for (let x = (y / 2) % 4; x < W; x += 4) p.set(x, y, C.wallD);

  // ventana: cielo en bandas con tramado entre bandas
  const wx0 = 6,
    wy0 = 6,
    wx1 = 124,
    wy1 = 72;
  const bandH = (wy1 - wy0) / C.sky.length;
  for (let y = wy0; y <= wy1; y++) {
    const bi = Math.min(C.sky.length - 1, Math.floor((y - wy0) / bandH));
    const next = C.sky[Math.min(C.sky.length - 1, bi + 1)]!;
    const inBand = (y - wy0) - bi * bandH;
    for (let x = wx0; x <= wx1; x++) {
      const dither = inBand > bandH - 3 && (x + y) % 2 === 0;
      p.set(x, y, dither ? next : C.sky[bi]!);
    }
  }
  // estrellas
  for (let i = 0; i < 40; i++) {
    const x = wx0 + 2 + Math.floor(rnd() * (wx1 - wx0 - 4));
    const y = wy0 + 2 + Math.floor(rnd() * 28);
    p.set(x, y, rnd() < 0.3 ? C.star : C.starD);
    if (i % 6 === 0) light(x, y, C.star, 'tw', Math.floor(rnd() * 3000));
  }
  // luna
  p.ellipse(26, 17, 7, 7, shade(C.sky[1]!, 0.08)); // halo
  p.ellipse(26, 17, 5, 5, C.moon);
  p.ellipse(27, 18, 4, 4, C.moonD, (x, y) => x + y > 47);
  p.rect(24, 15, 2, 2, C.moonD).set(28, 15, C.moonD).set(25, 19, C.moonD).set(23, 18, C.moonD);

  // skyline
  const base = wy1;
  let x = wx0;
  let bi = 0;
  while (x < wx1) {
    const bw = 6 + Math.floor(rnd() * 9);
    const bh = 10 + Math.floor(rnd() * 22);
    const col = C.bld[bi % C.bld.length]!;
    p.rect(x, base - bh, bw, bh + 1, col);
    p.vline(x, base - bh, base, shade(col, 0.12));
    if (rnd() < 0.35) p.rect(x + 2, base - bh - 3, 2, 3, col); // antena / tanque
    for (let wy = base - bh + 2; wy < base - 1; wy += 3)
      for (let wx = x + 2; wx < x + bw - 1; wx += 2) {
        const r = rnd();
        if (r < 0.34) {
          const c = r < 0.04 ? C.winC : C.win;
          p.set(wx, wy, shade(c, -0.1));
          if (r < 0.06) light(wx, wy, c, 'tw2', Math.floor(rnd() * 4000));
        }
      }
    x += bw + (rnd() < 0.3 ? 1 : 0);
    bi++;
  }
  // obelisco
  const ox = 92;
  for (let y = 26; y <= base; y++) {
    const half = y < 31 ? Math.floor((y - 26) / 2) : y < 50 ? 2 : 3;
    p.hline(ox - half, ox + half, y, C.obel);
    p.set(ox - half, y, C.obelL);
  }
  p.set(ox, 25, C.obelL);
  lights += `<rect x="${ox}" y="24" width="1" height="1" fill="${C.magenta}" class="beacon"/>`;
  p.vline(ox, 36, 37, '#2A1F5E'); // ventanita

  // marco de la ventana
  p.rect(wx0 - 2, wy0 - 2, wx1 - wx0 + 5, 2, C.frame);
  p.rect(wx0 - 2, wy1 + 1, wx1 - wx0 + 5, 3, C.frameL);
  p.rect(wx0 - 2, wy0, 2, wy1 - wy0 + 1, C.frame);
  p.rect(wx1 + 1, wy0, 2, wy1 - wy0 + 1, C.frame);
  p.rect(64, wy0, 2, wy1 - wy0 + 1, C.frame);
  p.rect(wx0, 38, wx1 - wx0 + 1, 2, C.frame);
  p.hline(wx0 - 2, wx1 + 2, wy0 - 2, C.frameL);

  // corcho con post-its
  p.rect(132, 10, 26, 22, C.cork);
  p.rect(131, 9, 28, 1, C.corkD).rect(131, 32, 28, 1, C.corkD).rect(131, 9, 1, 24, C.corkD).rect(158, 9, 1, 24, C.corkD);
  const notes: [number, number, string][] = [
    [134, 12, C.yellow],
    [142, 13, C.magenta],
    [150, 12, C.cyan],
    [136, 22, C.green],
    [146, 23, C.orange],
  ];
  for (const [nx, ny, nc] of notes) {
    p.rect(nx, ny, 6, 6, nc);
    p.hline(nx, nx + 5, ny + 5, shade(nc, -0.3));
    p.hline(nx + 1, nx + 4, ny + 2, shade(nc, -0.45));
    p.hline(nx + 1, nx + 3, ny + 3, shade(nc, -0.45));
    p.set(nx + 2, ny, '#FF4757');
  }

  // rack de servidores
  const rx = 164,
    ry = 30;
  p.rect(rx, ry, 22, 50, C.rack);
  p.rect(rx - 1, ry - 1, 24, 1, OUTLINE).rect(rx - 1, ry + 50, 24, 1, OUTLINE);
  p.rect(rx - 1, ry, 1, 50, OUTLINE).rect(rx + 22, ry, 1, 50, OUTLINE);
  p.hline(rx, rx + 21, ry, shade(C.rack, 0.25));
  const ledColors = [C.green, C.cyan, C.green, C.yellow, C.green, C.magenta];
  for (let u = 0; u < 7; u++) {
    const uy = ry + 3 + u * 7;
    p.rect(rx + 2, uy, 18, 5, C.rackU);
    p.hline(rx + 2, rx + 19, uy, C.rackUL);
    p.hline(rx + 2, rx + 19, uy + 4, shade(C.rackU, -0.3));
    for (let vx = rx + 10; vx <= rx + 18; vx += 2) p.vline(vx, uy + 1, uy + 3, shade(C.rackU, -0.35));
    for (let l = 0; l < 3; l++) {
      const c = ledColors[(u + l) % ledColors.length]!;
      p.set(rx + 3 + l * 2, uy + 2, shade(c, -0.5));
      light(rx + 3 + l * 2, uy + 2, c, `led led-${(u + l) % 3}`, (u * 170 + l * 90) % 900);
    }
  }
  // cables
  p.line(rx + 4, ry + 50, rx - 6, ry + 52, C.cyan);
  p.line(rx + 6, ry + 50, rx - 4, ry + 53, C.magenta);

  // monitor
  const mx = 96,
    my = 44;
  p.rect(mx - 1, my - 1, 58, 33, OUTLINE);
  p.rect(mx, my, 56, 31, C.bezel);
  p.hline(mx, mx + 55, my, shade(C.bezel, 0.3));
  p.rect(mx + 3, my + 3, 50, 24, C.screen);
  // brillo de la pantalla
  for (let sy = my + 3; sy < my + 27; sy += 2) p.hline(mx + 3, mx + 52, sy, shade(C.screen, 0.05));
  text(p, mx + 6, my + 6, 'PEDRO//DESK', C.cyan);
  p.hline(mx + 6, mx + 48, my + 13, shade(C.cyan, -0.5));
  text(p, mx + 6, my + 16, t('monitorStatus'), C.green);
  p.set(mx + 50, my + 28, C.green); // led de encendido
  // pie
  p.rect(mx + 23, my + 31, 10, 4, C.bezel);
  p.rect(mx + 17, my + 35, 22, 2, C.bezel);
  p.hline(mx + 17, mx + 38, my + 35, shade(C.bezel, 0.3));
  lights += `<rect x="${mx + 6 + t('monitorStatus').length * 4}" y="${my + 16}" width="3" height="5" fill="${C.green}" class="cursor"/>`;

  return { pix: p, lights };
}

function frontLayer(): Pix {
  const p = new Pix(W, H);
  // escritorio
  p.rect(0, 80, W, 5, C.desk);
  p.hline(0, W - 1, 80, C.deskL);
  p.hline(0, W - 1, 84, C.deskD);
  p.rect(0, 85, W, H - 85, C.deskD);
  for (let y = 88; y < H; y += 5) p.hline(0, W - 1, y, shade(C.deskD, -0.15));
  p.rect(0, 79, W, 1, OUTLINE);
  // cajones
  for (const dx of [10, 140]) {
    p.rect(dx, 90, 40, 14, shade(C.deskD, 0.08));
    p.rect(dx, 90, 40, 1, C.deskDD).rect(dx, 103, 40, 1, C.deskDD).rect(dx, 90, 1, 14, C.deskDD).rect(dx + 39, 90, 1, 14, C.deskDD);
    p.rect(dx + 16, 95, 8, 2, C.metal);
    p.hline(dx + 16, dx + 23, 96, shade(C.metal, -0.3));
  }

  // planta
  const px0 = 4;
  p.rect(px0, 70, 12, 10, C.pot);
  p.rect(px0 - 1, 68, 14, 3, shade(C.pot, 0.15));
  p.vline(px0 + 11, 70, 79, C.potD);
  p.hline(px0 - 1, px0 + 12, 70, C.potD);
  const leaves: [number, number, number, number][] = [
    [10, 68, 4, 52],
    [10, 68, 10, 54],
    [10, 68, 16, 56],
    [10, 68, 2, 60],
    [10, 68, 19, 62],
    [10, 68, 7, 50],
  ];
  for (const [x0, y0, x1, y1] of leaves) {
    p.line(x0, y0, x1, y1, C.leafD);
    p.line(x0 + 1, y0, x1 + 1, y1, C.leaf);
  }

  // mate
  const gx = 26;
  p.ellipse(gx + 4, 75, 4.5, 4.8, C.gourd);
  p.ellipse(gx + 3, 74, 1.6, 2.6, C.gourdL, (x) => x < gx + 4);
  p.hline(gx, gx + 8, 70, shade(C.gourd, -0.35));
  p.hline(gx + 1, gx + 7, 71, C.yerba);
  p.line(gx + 6, 71, gx + 9, 64, C.metal);
  p.set(gx + 9, 63, C.metal).set(gx + 10, 63, C.metal);
  // vapor
  p.set(gx + 3, 66, '#B9B3D6').set(gx + 2, 64, '#8C86B5').set(gx + 3, 62, '#5B5480');

  // patito de goma
  const dx0 = 156;
  p.ellipse(dx0 + 5, 77, 5, 3, C.yellow);
  p.ellipse(dx0 + 8, 72, 3, 3, C.yellow);
  p.rect(dx0 + 11, 72, 3, 2, C.orange);
  p.set(dx0 + 9, 71, OUTLINE);
  p.hline(dx0 + 2, dx0 + 7, 76, shade(C.yellow, -0.2));
  p.hline(dx0 + 1, dx0 + 9, 79, shade(C.yellow, -0.3));

  // mouse
  p.ellipse(100, 78, 3, 2, '#5B5480');
  p.set(100, 77, '#8C86B5');
  p.line(100, 75, 104, 73, '#3D3760');

  return p.outline(OUTLINE);
}

const bootLines = (): string[] => [t('boot1'), t('boot2'), t('boot3'), t('boot4'), t('boot5'), t('boot6')];

const sceneCache = new Map<Lang, string>();

function scene(): string {
  const cached = sceneCache.get(getLang());
  if (cached) return cached;
  const back = backLayer();
  const html = `
    <div class="scene" aria-hidden="true">
      ${back.pix.img('scene-layer')}
      <svg class="scene-layer scene-lights" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges">${back.lights}</svg>
      <div class="scene-agent">${avatar('')}</div>
      ${frontLayer().img('scene-layer')}
    </div>`;
  sceneCache.set(getLang(), html);
  return html;
}

/** Muestra la pantalla de inicio y resuelve cuando el visitante entra. */
export function showSplash(): Promise<void> {
  return new Promise((resolve) => {
    const blocked = ['#topbar', '#main', '#footer'].map((s) => $<HTMLElement>(s));
    blocked.forEach((el) => el.setAttribute('inert', ''));
    document.documentElement.classList.add('splash-open');

    const root = document.createElement('div');
    root.className = 'splash';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'splash-title');
    root.setAttribute('aria-describedby', 'splash-sub');
    document.body.appendChild(root);

    let generation = 0;
    let leaving = false;

    const paint = (focus: 'enter' | 'lang'): void => {
      const gen = ++generation;
      const other: Lang = getLang() === 'en' ? 'es' : 'en';
      root.classList.remove('is-ready');
      root.innerHTML = `
        <div class="splash-inner">
          ${scene()}
          <div class="splash-panel">
            <button class="splash-lang" type="button" lang="${other}" aria-label="${t('splashLangAria')}">${t('splashLang')}</button>
            <p class="splash-title" id="splash-title">PEDRO<span>//</span>DESK</p>
            <p class="splash-sub" id="splash-sub">${t('splashSub')}</p>
            <div class="boot" aria-hidden="true"><div class="boot-log"></div><div class="boot-bar"><span></span></div></div>
            <button class="btn btn-enter" type="button">${t('splashEnter')} <span class="tri" aria-hidden="true"></span></button>
            <p class="splash-hint">${t('splashHint')} <kbd>Enter</kbd></p>
          </div>
        </div>`;
      root.querySelector<HTMLElement>('.scene .avatar')?.classList.add('is-typing');
      const btn = $<HTMLButtonElement>('.btn-enter', root);
      const langBtn = $<HTMLButtonElement>('.splash-lang', root);
      btn.addEventListener('click', () => void enter());
      langBtn.addEventListener('click', () => {
        sfx.click();
        setLang(other);
        paint('lang');
      });
      (focus === 'lang' ? langBtn : btn).focus({ preventScroll: true });

      // secuencia de arranque (no bloquea: ENTRAR funciona desde el primer momento)
      const log = $<HTMLElement>('.boot-log', root);
      const bar = $<HTMLElement>('.boot-bar span', root);
      const lines = bootLines();
      const alive = (): boolean => gen === generation && !leaving;
      void (async () => {
        const instant = reducedMotion();
        for (let i = 0; i < lines.length && alive(); i++) {
          const line = document.createElement('p');
          log.appendChild(line);
          const text = lines[i]!;
          if (instant) line.textContent = text;
          else
            for (let c = 2; c <= text.length + 1 && alive(); c += 2) {
              line.textContent = text.slice(0, c);
              await sleep(14);
            }
          if (i === lines.length - 1) line.classList.add('is-ok');
          bar.style.width = `${Math.round(((i + 1) / lines.length) * 100)}%`;
          if (!instant) await sleep(90);
        }
        if (alive()) root.classList.add('is-ready');
      })();
    };

    const enter = async (): Promise<void> => {
      if (leaving) return;
      leaving = true;
      sfx.step();
      document.removeEventListener('keydown', onKey);
      if (!reducedMotion()) {
        root.classList.add('is-leaving');
        await sleep(520);
      }
      root.remove();
      blocked.forEach((el) => el.removeAttribute('inert'));
      document.documentElement.classList.remove('splash-open');
      resolve();
    };
    const onKey = (e: KeyboardEvent): void => {
      const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('button'));
      const onButton = buttons.includes(document.activeElement as HTMLButtonElement);
      if (e.key === 'Enter' && !onButton) {
        e.preventDefault();
        void enter();
      }
      if (e.key === 'Tab') {
        // el foco no sale de la pantalla de inicio: alterna entre sus botones
        e.preventDefault();
        const idx = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const next = buttons[(idx + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length];
        next?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    paint('enter');
  });
}
