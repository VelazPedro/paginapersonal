// Mini motor de pixel art: grilla de colores → SVG nítido (crispEdges), con contorno y sombreado automáticos.

export const OUTLINE = '#07051A';

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

const toHex = (n: number): string => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');

/** amt > 0 aclara (hacia blanco), amt < 0 oscurece (hacia un violeta muy oscuro, no hacia gris) */
export function shade(hex: string, amt: number): string {
  const [r, g, b] = hexToRgb(hex);
  if (amt >= 0) return `#${toHex(r + (255 - r) * amt)}${toHex(g + (255 - g) * amt)}${toHex(b + (255 - b) * amt)}`;
  const k = -amt;
  const [tr, tg, tb] = [20, 10, 50];
  return `#${toHex(r + (tr - r) * k)}${toHex(g + (tg - g) * k)}${toHex(b + (tb - b) * k)}`;
}

export class Pix {
  readonly w: number;
  readonly h: number;
  private px: (string | null)[];

  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.px = new Array<string | null>(w * h).fill(null);
  }

  get(x: number, y: number): string | null {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return null;
    return this.px[y * this.w + x] ?? null;
  }

  set(x: number, y: number, c: string | null): this {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return this;
    this.px[y * this.w + x] = c;
    return this;
  }

  rect(x: number, y: number, w: number, h: number, c: string | null): this {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c);
    return this;
  }

  hline(x0: number, x1: number, y: number, c: string | null): this {
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) this.set(x, y, c);
    return this;
  }

  vline(x: number, y0: number, y1: number, c: string | null): this {
    for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) this.set(x, y, c);
    return this;
  }

  /** elipse rellena; centro y radios pueden ser medios pixeles */
  ellipse(cx: number, cy: number, rx: number, ry: number, c: string | null, filter?: (x: number, y: number) => boolean): this {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const dx = (x + 0.5 - (cx + 0.5)) / rx;
        const dy = (y + 0.5 - (cy + 0.5)) / ry;
        if (dx * dx + dy * dy <= 1.0 && (!filter || filter(x, y))) this.set(x, y, c);
      }
    return this;
  }

  line(x0: number, y0: number, x1: number, y1: number, c: string | null): this {
    const dx = Math.abs(x1 - x0);
    const dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      this.set(x0, y0, c);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
    }
    return this;
  }

  /** pega una máscara de texto: cada carácter se traduce con el mapa; '.' o ausente = no tocar */
  mask(x: number, y: number, rows: string[], map: Record<string, string | null>): this {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const ch = row[i]!;
        if (ch in map) this.set(x + i, y + j, map[ch] ?? null);
      }
    });
    return this;
  }

  /** contorno de 1px alrededor de todo lo pintado */
  outline(color = OUTLINE, diagonal = false): this {
    const add: [number, number][] = [];
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        if (this.get(x, y)) continue;
        const n =
          this.get(x - 1, y) || this.get(x + 1, y) || this.get(x, y - 1) || this.get(x, y + 1) ||
          (diagonal && (this.get(x - 1, y - 1) || this.get(x + 1, y - 1) || this.get(x - 1, y + 1) || this.get(x + 1, y + 1)));
        if (n) add.push([x, y]);
      }
    for (const [x, y] of add) this.set(x, y, color);
    return this;
  }

  /**
   * sombreado por regiones de color: el borde superior/izquierdo de cada región se aclara
   * y el inferior/derecho se oscurece. Respeta los colores listados en `skip`.
   */
  autoShade(light = 0.28, dark = -0.3, skip: string[] = [OUTLINE]): this {
    const src = this.px.slice();
    const at = (x: number, y: number): string | null =>
      x < 0 || y < 0 || x >= this.w || y >= this.h ? null : (src[y * this.w + x] ?? null);
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        const c = at(x, y);
        if (!c || skip.includes(c)) continue;
        // solo cuentan los bordes contra el vacío: los detalles internos no generan sombreado
        const top = !at(x, y - 1);
        const bottom = !at(x, y + 1);
        const left = !at(x - 1, y);
        const right = !at(x + 1, y);
        if ((top && bottom) || (left && right && (top || bottom))) continue;
        if (bottom || (right && !top)) this.set(x, y, shade(c, dark));
        else if (top || left) this.set(x, y, shade(c, light));
      }
    return this;
  }

  /** dibuja otro Pix encima (los null no tapan) */
  draw(other: Pix, ox: number, oy: number): this {
    for (let y = 0; y < other.h; y++)
      for (let x = 0; x < other.w; x++) {
        const c = other.get(x, y);
        if (c) this.set(ox + x, oy + y, c);
      }
    return this;
  }

  clone(): Pix {
    const p = new Pix(this.w, this.h);
    p.px = this.px.slice();
    return p;
  }

  /** rects SVG agrupando tramos horizontales del mismo color */
  rects(): string {
    let out = '';
    for (let y = 0; y < this.h; y++) {
      let x = 0;
      while (x < this.w) {
        const c = this.get(x, y);
        if (!c) {
          x++;
          continue;
        }
        let len = 1;
        while (x + len < this.w && this.get(x + len, y) === c) len++;
        out += `<rect x="${x}" y="${y}" width="${len}" height="1" fill="${c}"/>`;
        x += len;
      }
    }
    return out;
  }

  /** <img> con el SVG como data URI: un solo nodo en el DOM, escalado nítido */
  img(cls = '', alt = ''): string {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.w} ${this.h}" width="${this.w}" height="${this.h}" shape-rendering="crispEdges">${this.rects()}</svg>`;
    return `<img class="px ${cls}" src="data:image/svg+xml,${encodeURIComponent(svg)}" alt="${alt}" width="${this.w}" height="${this.h}" draggable="false"${alt ? '' : ' aria-hidden="true"'} />`;
  }

  svg(cls = '', label = '', extra = ''): string {
    const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
    return `<svg class="px ${cls}" viewBox="0 0 ${this.w} ${this.h}" shape-rendering="crispEdges" ${a11y}>${this.rects()}${extra}</svg>`;
  }
}

/** generador pseudoaleatorio con semilla (para que la escena salga siempre igual) */
export function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ---------- fuente pixel 3×5 para textos chicos dentro de los sprites ---------- */

const FONT: Record<string, string[]> = {
  A: ['###', '#.#', '###', '#.#', '#.#'],
  B: ['##.', '#.#', '##.', '#.#', '##.'],
  C: ['###', '#..', '#..', '#..', '###'],
  D: ['##.', '#.#', '#.#', '#.#', '##.'],
  E: ['###', '#..', '##.', '#..', '###'],
  G: ['###', '#..', '#.#', '#.#', '###'],
  I: ['###', '.#.', '.#.', '.#.', '###'],
  K: ['#.#', '#.#', '##.', '#.#', '#.#'],
  L: ['#..', '#..', '#..', '#..', '###'],
  N: ['##.', '#.#', '#.#', '#.#', '#.#'],
  O: ['###', '#.#', '#.#', '#.#', '###'],
  P: ['###', '#.#', '###', '#..', '#..'],
  R: ['##.', '#.#', '##.', '#.#', '#.#'],
  S: ['###', '#..', '###', '..#', '###'],
  T: ['###', '.#.', '.#.', '.#.', '.#.'],
  U: ['#.#', '#.#', '#.#', '#.#', '###'],
  V: ['#.#', '#.#', '#.#', '#.#', '.#.'],
  '/': ['..#', '..#', '.#.', '#..', '#..'],
  '>': ['#..', '.#.', '..#', '.#.', '#..'],
  _: ['...', '...', '...', '...', '###'],
  ':': ['...', '.#.', '...', '.#.', '...'],
  '.': ['...', '...', '...', '...', '.#.'],
  ' ': ['...', '...', '...', '...', '...'],
};

export function text(p: Pix, x: number, y: number, str: string, color: string): number {
  let cx = x;
  for (const ch of str.toUpperCase()) {
    const g = FONT[ch];
    if (g) p.mask(cx, y, g, { '#': color });
    cx += 4;
  }
  return cx;
}
