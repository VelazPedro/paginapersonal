import { CV_FILENAME, cvUrl } from '../data/contact';
import { identity } from '../data/experience';
import { lEducation, lIdentity, localJobs, lp, t } from '../i18n';
import { projects } from '../data/projects';
import type { Project } from '../data/projects';
import { esc, scrollToId, windowBar } from './dom';
import { openProjectModal, projectIcon } from './knowledge-base';
import { avatar } from './sprites';

function featuredCard(p: Project): string {
  return `<li>
    <button class="sol-card" type="button" data-project="${p.id}">
      <span class="sol-icon">${projectIcon(p)}</span>
      <span class="sol-text">
        <span class="sol-name">${esc(lp(p).name)}</span>
        <span class="sol-pitch">${esc(lp(p).pitch)}</span>
      </span>
      <span class="sol-open" aria-hidden="true">${t('viewArticle')}</span>
    </button>
  </li>`;
}

export function renderHero(root: HTMLElement): void {
  const jobs = localJobs();
  const current = jobs.find((j) => j.current);
  const past = jobs.filter((j) => !j.current).map((j) => j.company);
  const cv = cvUrl();
  const featured = projects.filter((p) => p.featured);
  const studies = (lEducation()[0] ?? '').split(' — ').slice(0, 2).join(' — ');

  root.innerHTML = `
    <div class="wrap">
      <div class="window hero-window" id="hero-window">
        ${windowBar(t('heroFile'))}
        <div class="window-body">
          <div class="hero-grid">
            <div class="hero-id">
              <div class="hero-agent">
                <div class="avatar-wrap" id="hero-avatar">${avatar(t('avatarAria'))}</div>
                <div>
                  <h1 id="hero-title" tabindex="-1">${esc(identity.shortName)}</h1>
                  <p class="hero-role">${t('heroRole')}</p>
                </div>
              </div>
              <p class="hero-greet">${t('heroGreet')}</p>
              <p class="hero-meta">${t('heroMeta')}</p>
            </div>

            <div class="hero-side">
              <dl class="hero-facts">
                ${
                  current
                    ? `<dt>${t('factNow')}</dt><dd>${esc(current.role)} — ${esc(current.company)} <span class="tag t-green">${t('tagOngoing')}</span></dd>`
                    : ''
                }
                <dt>${t('factBefore')}</dt><dd>${past.map(esc).join(' · ')}</dd>
                <dt>${t('factStudies')}</dt><dd>${esc(studies)}</dd>
                <dt>${t('factLanguages')}</dt><dd>${t('languagesShort')}</dd>
                <dt>${t('factBase')}</dt><dd>${esc(lIdentity().location)}</dd>
              </dl>
              <div class="hero-actions">
                <a class="btn" href="#ticket" data-scroll="ticket">${t('btnTicket')}</a>
                <a class="btn btn-cyan" href="#proyectos" data-scroll="proyectos">${t('btnProjects')}</a>
                <a class="btn btn-ghost" href="#experiencia" data-scroll="experiencia">${t('btnExperience')}</a>
                <a class="btn btn-ghost" href="#inventario" data-scroll="inventario">${t('btnSkills')}</a>
                ${cv ? `<a class="btn btn-green" href="${cv}" download="${CV_FILENAME}">${t('btnCv')}</a>` : ''}
                <a class="btn btn-magenta" href="#contacto" data-scroll="contacto">${t('btnContact')}</a>
              </div>
            </div>
          </div>

          <div class="hero-featured">
            <h2 class="hero-sub" id="featured-title">${t('featured')}</h2>
            <ul class="sol-list" aria-labelledby="featured-title">${featured.map(featuredCard).join('')}</ul>
          </div>
        </div>
      </div>
    </div>`;

  root.querySelectorAll<HTMLAnchorElement>('[data-scroll]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToId(a.dataset.scroll!);
    }),
  );
  root.querySelectorAll<HTMLButtonElement>('.sol-card').forEach((b) =>
    b.addEventListener('click', () => {
      const p = projects.find((x) => x.id === b.dataset.project);
      if (p) openProjectModal(p, b);
    }),
  );
}
