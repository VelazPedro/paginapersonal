import { CATEGORIES, projects } from '../data/projects';
import { catShort, lp, t } from '../i18n';
import type { Category, Project } from '../data/projects';
import { $, $$, esc, reducedMotion, scrollToId, trapFocus, windowBar } from './dom';
import { CATEGORY_HUE, CATEGORY_ICON, icon } from './sprites';
import { sfx } from './sound';

const CHIP_COLORS = ['var(--cyan)', 'var(--magenta)', 'var(--yellow)', 'var(--green)', 'var(--orange)'];
const CAT_COLOR: Record<Category, string> = {
  automatizar: 't-yellow',
  escritorio: 't-cyan',
  juego: 't-magenta',
  datos: 't-green',
  soporte: 't-orange',
  web: 't-cyan',
};

export function projectIcon(p: Project): string {
  const c = p.categories[0] ?? 'web';
  return icon(CATEGORY_ICON[c], CATEGORY_HUE[c]);
}

const stackChips = (p: Project): string =>
  lp(p).stack
    .map((s, i) => `<li class="stack-chip" style="--chip-c:${CHIP_COLORS[i % CHIP_COLORS.length]}">${esc(s)}</li>`)
    .join('');

const catTags = (p: Project): string =>
  p.categories.map((c) => `<li class="tag ${CAT_COLOR[c]}">${catShort(c)}</li>`).join('');

function card(p: Project): string {
  return `<li class="kb-item" data-cats="${p.categories.join(' ')}">
    <article class="kb-card window ${p.featured ? 'is-featured' : ''}" aria-labelledby="kb-name-${p.id}">
      ${windowBar(`${p.id.toLowerCase()}.txt`, p.featured ? `<span class="tag t-yellow kb-star">${t('kbFeatured')}</span>` : '')}
      <div class="kb-body">
        <div class="kb-top">
          ${projectIcon(p)}
          <h3 class="kb-name" id="kb-name-${p.id}"><button type="button" class="kb-open" data-project="${p.id}">${esc(
            lp(p).name,
          )}</button></h3>
        </div>
        <p class="kb-pitch">${esc(lp(p).pitch)}</p>
        <ul class="kb-stack" aria-label="${t('kbStack')}">${stackChips(p)}</ul>
        <ul class="kb-cats" aria-label="${t('kbCats')}">${catTags(p)}</ul>
        <span class="kb-more" aria-hidden="true">${t('kbOpen')}</span>
      </div>
    </article>
  </li>`;
}

export function renderKnowledgeBase(root: HTMLElement): void {
  const grafo = projects.find((p) => p.id === 'KB-008')?.demo;
  const filters = [
    `<label class="chip filter-chip"><input type="radio" name="kb-filter" value="todos" checked /><span class="chip-face">${t('kbAll')}</span></label>`,
    ...CATEGORIES.map(
      (c) =>
        `<label class="chip filter-chip"><input type="radio" name="kb-filter" value="${c}" /><span class="chip-face">${icon(CATEGORY_ICON[c], CATEGORY_HUE[c], 'sm')}${catShort(c)}</span></label>`,
    ),
  ].join('');

  // contenedor nuevo en cada render: así los listeners no se duplican al cambiar de idioma
  const host = document.createElement('div');
  host.className = 'wrap';
  root.replaceChildren(host);
  host.innerHTML = `
      <div class="section-head">
        ${icon('folder', 'yellow')}
        <h2 id="kb-title">${t('kbTitle')}</h2>
      </div>
      <p class="section-intro">${t('kbIntro', { n: projects.length })}</p>
      ${
        grafo
          ? `<p class="kb-grafo"><a href="${grafo}" target="_blank" rel="noopener">${t('kbGraph')}</a></p>`
          : ''
      }
      <fieldset class="chip-group kb-filters">
        <legend class="sr-only">${t('kbFilter')}</legend>
        <div class="filter-row">${filters}</div>
      </fieldset>
      <p class="sr-only" id="kb-status" aria-live="polite"></p>
      <ul class="kb-grid">${projects.map(card).join('')}</ul>
      <div class="kb-empty" hidden>
        <p>${t('kbEmpty')} <a href="#contacto" class="kb-empty-link">${t('kbEmptyLink')}</a></p>
      </div>`;

  const items = $$<HTMLElement>('.kb-item', host);
  const status = $<HTMLElement>('#kb-status', host);
  const empty = $<HTMLElement>('.kb-empty', host);

  host.addEventListener('change', (e) => {
    const input = e.target as HTMLInputElement;
    if (input.name !== 'kb-filter') return;
    sfx.click();
    applyFilter(input.value);
  });

  function applyFilter(value: string): void {
    let visible = 0;
    const glitch = !reducedMotion();
    for (const it of items) {
      const show = value === 'todos' || (it.dataset.cats ?? '').split(' ').includes(value);
      if (show) visible++;
      if (!show && !it.hidden) {
        if (glitch) {
          it.classList.add('is-glitch');
          window.setTimeout(() => {
            it.classList.remove('is-glitch');
            if (it.dataset.pending === 'hide') it.hidden = true;
          }, 150);
          it.dataset.pending = 'hide';
        } else {
          it.hidden = true;
        }
      } else if (show) {
        it.dataset.pending = '';
        it.classList.remove('is-glitch');
        it.hidden = false;
      }
    }
    empty.hidden = visible > 0;
    status.textContent = t('kbVisible', { n: visible });
  }

  host.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const btn = target.closest<HTMLButtonElement>('.kb-open');
    if (btn) {
      const p = projects.find((x) => x.id === btn.dataset.project);
      if (p) openProjectModal(p, btn);
      return;
    }
    // click en cualquier parte de la tarjeta (menos links)
    const cardEl = target.closest<HTMLElement>('.kb-card');
    if (cardEl && !target.closest('a')) cardEl.querySelector<HTMLButtonElement>('.kb-open')?.click();
    if (target.closest('.kb-empty-link')) {
      e.preventDefault();
      scrollToId('contacto');
    }
  });
}

/* ---------- modal ---------- */

export function openProjectModal(p: Project, returnFocus?: HTMLElement): void {
  const root = $<HTMLElement>('#modal-root');
  const l = lp(p);
  const links = [
    `<a class="btn btn-cyan" href="${p.repo}" target="_blank" rel="noopener">${t('viewCode')}</a>`,
    p.demo ? `<a class="btn btn-green" href="${p.demo}" target="_blank" rel="noopener">${t('viewDemo')}</a>` : '',
    p.download ? `<a class="btn" href="${p.download.url}" rel="noopener">${esc(l.downloadLabel ?? '')}</a>` : '',
  ].join('');

  root.innerHTML = `
    <div class="modal-backdrop">
      <div class="window modal is-cyan" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        ${windowBar(`${p.id.toLowerCase()}.txt`, `<button class="icon-btn modal-close" type="button" aria-label="${t('close')}"><span class="px-x" aria-hidden="true"></span></button>`)}
        <div class="window-body modal-body">
          <div class="modal-head">
            ${projectIcon(p)}
            <div>
              ${p.featured ? `<span class="tag t-yellow">${t('kbFeatured')}</span>` : ''}
              <h2 id="modal-title">${esc(l.name)}</h2>
            </div>
          </div>
          <p class="modal-desc">${esc(l.description)}</p>
          ${
            l.highlights.length
              ? `<h3 class="modal-sub">${t('highlights')}</h3><ul class="modal-hl">${l.highlights
                  .map((h) => `<li>${esc(h)}</li>`)
                  .join('')}</ul>`
              : ''
          }
          <h3 class="modal-sub">${t('kbStack')}</h3>
          <ul class="kb-stack">${stackChips(p)}</ul>
          <div class="modal-actions">${links}</div>
        </div>
      </div>
    </div>`;

  const backdrop = $<HTMLElement>('.modal-backdrop', root);
  const dialog = $<HTMLElement>('.modal', root);
  document.body.style.overflow = 'hidden';
  sfx.click();

  const close = (): void => {
    release();
    root.innerHTML = '';
    document.body.style.overflow = '';
    returnFocus?.focus();
  };
  const release = trapFocus(dialog, close);
  $<HTMLButtonElement>('.modal-close', root).addEventListener('click', close);
  backdrop.addEventListener('mousedown', (e) => {
    if (e.target === backdrop) close();
  });
  $<HTMLButtonElement>('.modal-close', root).focus();
}
