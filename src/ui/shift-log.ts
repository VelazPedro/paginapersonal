import { CV_FILENAME, cvUrl } from '../data/contact';
import { identity } from '../data/experience';
import { lEducation, lIdentity, lLanguages, localJobs, lVolunteering, t } from '../i18n';
import { esc, windowBar } from './dom';
import { icon } from './sprites';

export function renderShiftLog(root: HTMLElement): void {
  const cv = cvUrl();
  const id = lIdentity();
  const education = lEducation();
  const volunteering = lVolunteering();
  const entries = localJobs()
    .map(
      (j) => `
      <li class="shift ${j.current ? 'is-current' : ''}">
        <span class="shift-node" aria-hidden="true"></span>
        <div class="shift-card pxbox">
          <div class="shift-top">
            <span class="shift-period">${esc(j.period)}${j.note ? ` <span class="dim">(${esc(j.note)})</span>` : ''}</span>
            <span class="tag ${j.current ? 't-green' : 't-grey'}">${j.current ? t('tagOngoing') : t('tagClosed')}</span>
          </div>
          <h3 class="shift-role">${esc(j.role)}</h3>
          <p class="shift-company">${esc(j.company)}</p>
          <ul class="shift-tasks">${j.tasks.map((task) => `<li>${esc(task)}</li>`).join('')}</ul>
        </div>
      </li>`,
    )
    .join('');

  root.innerHTML = `
    <div class="wrap">
      <div class="section-head">
        ${icon('briefcase', 'magenta')}
        <h2 id="shift-title">${t('shiftTitle')}</h2>
      </div>
      <div class="window is-magenta shift-profile">
        ${windowBar(t('shiftProfileFile'))}
        <div class="window-body">
          <p class="shift-name">${esc(identity.fullName)}</p>
          <p class="shift-headline">${esc(id.headline)}</p>
          <p>${esc(id.profile)}</p>
          <p class="dim shift-loc">${esc(id.location)}</p>
          ${cv ? `<a class="btn btn-cyan shift-cv" href="${cv}" download="${CV_FILENAME}">${t('btnCv')}</a>` : ''}
        </div>
      </div>
      <ol class="shift-list" aria-label="${t('shiftList')}">${entries}</ol>
      <div class="shift-extra">
        <div class="window is-cyan">
          ${windowBar(t('eduFile'))}
          <div class="window-body">
            <h3 class="block-title">${t('education')}</h3>
            <ul class="plain-list">${education.map((e) => `<li>${esc(e)}</li>`).join('')}<li>${esc(lLanguages())}</li></ul>
          </div>
        </div>
        <div class="window is-green">
          ${windowBar(t('offFile'))}
          <div class="window-body">
            <h3 class="block-title">${t('offHours')}</h3>
            <p><strong>${esc(volunteering.title)}</strong> — ${esc(volunteering.org)} — ${esc(volunteering.period)}.</p>
            <p class="dim">${esc(volunteering.text)}</p>
          </div>
        </div>
      </div>
    </div>`;
}
