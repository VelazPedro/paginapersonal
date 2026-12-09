import { inventory } from '../data/experience';
import { lInv, t } from '../i18n';
import { esc, windowBar } from './dom';
import { icon } from './sprites';
import type { Hue } from './sprites';

const HUE_LIST: Hue[] = ['cyan', 'yellow', 'magenta', 'green', 'orange'];
const COLORS = HUE_LIST.map((h) => `var(--${h})`);

export function renderInventory(root: HTMLElement): void {
  const groups = inventory
    .map(
      (g, i) => `
      <section class="inv-group" aria-labelledby="inv-g-${i}">
        <h3 class="inv-group-title" id="inv-g-${i}">${icon(g.icon, HUE_LIST[i % HUE_LIST.length] ?? 'cyan', 'sm')}${esc(lInv(g.title))}</h3>
        <ul class="inv-slots">
          ${g.items
            .map(
              (it) =>
                `<li class="inv-slot" style="--slot-c:${COLORS[i % COLORS.length]}"><span class="inv-slot-icon">${icon(g.icon, HUE_LIST[i % HUE_LIST.length] ?? 'cyan', 'sm')}</span><span>${esc(lInv(it))}</span></li>`,
            )
            .join('')}
        </ul>
      </section>`,
    )
    .join('');

  root.innerHTML = `
    <div class="wrap">
      <div class="section-head">
        ${icon('chip', 'green')}
        <h2 id="inv-title">${t('invTitle')}</h2>
      </div>
      <div class="window is-green inv-window">
        ${windowBar(t('invFile'))}
        <div class="window-body inv-grid">${groups}</div>
      </div>
    </div>`;
}
