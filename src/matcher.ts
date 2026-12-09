import { CATEGORY_HINTS } from './data/pitch';
import type { TicketCategory } from './data/pitch';
import type { Category, Project } from './data/projects';

/** minúsculas, sin tildes, solo letras/números separados por un espacio */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9ñ]+/g, ' ')
    .trim();
}

/** ¿aparece la keyword como palabra (o frase) en el texto normalizado? Acepta plurales simples. */
export function hasKeyword(normText: string, keyword: string): boolean {
  const kw = normalize(keyword);
  if (!kw || !normText) return false;
  if (kw.includes(' ')) return ` ${normText} `.includes(` ${kw} `);
  return normText.split(' ').some((tok) => tok === kw || (kw.length >= 4 && tok.startsWith(kw) && tok.length - kw.length <= 2));
}

export interface ScoredProject {
  project: Project;
  score: number;
  relevance: number;
}

export function scoreProject(p: Project, category: Category | null, normText: string): ScoredProject {
  let relevance = 0;
  if (category && p.categories.includes(category)) relevance += 10;
  for (const kw of p.keywords) if (hasKeyword(normText, kw)) relevance += 3;
  return { project: p, relevance, score: relevance + (p.featured ? 1 : 0) };
}

/**
 * Devuelve entre 2 y 4 proyectos para un ticket.
 * Puntaje = 10 por categoría + 3 por keyword en la descripción + 1 si es destacado.
 */
export function matchProjects(
  all: Project[],
  category: Category | null,
  description = '',
  max = 4,
  min = 2,
): Project[] {
  const text = normalize(description);
  const featured = all.filter((p) => p.featured);
  const scored = all
    .map((p, i) => ({ ...scoreProject(p, category, text), i }))
    .filter((s) => s.relevance > 0)
    .sort((a, b) => b.score - a.score || a.i - b.i);

  if (scored.length === 0) return featured.slice(0, max);

  const result = scored.slice(0, max).map((s) => s.project);
  for (const f of featured) {
    if (result.length >= min) break;
    if (!result.includes(f)) result.push(f);
  }
  return result;
}


const INFER_ORDER: TicketCategory[] = ['contratar', 'soporte', 'automatizar', 'datos', 'escritorio', 'web', 'juego'];

/**
 * Adivina la categoría a partir del texto libre del visitante.
 * Suma 2 por cada pista de la categoría y 1 por cada keyword de un proyecto de esa categoría.
 * Devuelve null si no hay ninguna señal.
 */
export function inferCategory(description: string, all: Project[]): TicketCategory | null {
  const text = normalize(description);
  if (!text) return null;
  const score = new Map<TicketCategory, number>();
  for (const cat of INFER_ORDER) {
    let s = 0;
    for (const h of CATEGORY_HINTS[cat]) if (hasKeyword(text, h)) s += 2;
    score.set(cat, s);
  }
  for (const p of all)
    for (const kw of p.keywords)
      if (hasKeyword(text, kw)) for (const c of p.categories) score.set(c, (score.get(c) ?? 0) + 1);
  let best: TicketCategory | null = null;
  let bestScore = 0;
  for (const cat of INFER_ORDER) {
    const s = score.get(cat) ?? 0;
    if (s > bestScore) {
      best = cat;
      bestScore = s;
    }
  }
  return best;
}

/**
 * Resultados del ticket: los proyectos que coinciden fuerte con el texto (2+ keywords) van primero,
 * aunque no sean de la categoría elegida; después, el orden normal de matchProjects.
 */
export function ticketResults(all: Project[], category: Category | null, description = '', max = 4): Project[] {
  const text = normalize(description);
  const strong = all
    .map((p, i) => ({ p, i, r: scoreProject(p, null, text).relevance }))
    .filter((x) => x.r >= 6)
    .sort((a, b) => b.r - a.r || a.i - b.i)
    .map((x) => x.p);
  const merged: Project[] = [];
  for (const p of [...strong, ...matchProjects(all, category, description, max)]) {
    if (!merged.includes(p)) merged.push(p);
    if (merged.length >= max) break;
  }
  return merged;
}
