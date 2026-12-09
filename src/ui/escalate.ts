import { CV_FILENAME, contact, cvUrl, isFilled, phoneLink } from '../data/contact';
import { $, esc, windowBar } from './dom';
import { t } from '../i18n';
import { icon } from './sprites';
import { ticketSubject } from './ticket';
import type { EscalateDetail, Ticket } from './ticket';
import { sfx } from './sound';

const crlf = (t: string): string => t.replace(/\r?\n/g, '\r\n');

export function buildMailto(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(crlf(body))}`;
}

export function buildGmail(to: string, subject: string, body: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

export function buildOutlook(to: string, subject: string, body: string): string {
  return `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(to)}&subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

let docBound = false;

/** Listeners globales (eventos del ticket): una sola vez, buscan el formulario vigente al momento del evento. */
function bindDocument(): void {
  if (docBound) return;
  docBound = true;
  document.addEventListener('ticket:created', (e) => {
    const subjectIn = document.querySelector<HTMLInputElement>('#esc-subject');
    if (subjectIn && !subjectIn.dataset.touched) subjectIn.value = ticketSubject((e as CustomEvent<Ticket>).detail);
  });
  document.addEventListener('ticket:escalate', (e) => {
    const d = (e as CustomEvent<EscalateDetail>).detail;
    const subjectIn = document.querySelector<HTMLInputElement>('#esc-subject');
    const msgIn = document.querySelector<HTMLTextAreaElement>('#esc-msg');
    if (subjectIn) subjectIn.value = d.subject;
    if (msgIn && !msgIn.value.trim()) msgIn.value = d.message;
    const options = document.querySelector<HTMLElement>('#send-options');
    if (options) options.hidden = true;
  });
}

export function renderEscalate(root: HTMLElement): void {
  bindDocument();
  // si se vuelve a renderizar (cambio de idioma), se conserva lo que el visitante ya escribió
  const prev = {
    name: root.querySelector<HTMLInputElement>('#esc-name')?.value ?? '',
    subject: root.querySelector<HTMLInputElement>('#esc-subject')?.value ?? '',
    touched: root.querySelector<HTMLInputElement>('#esc-subject')?.dataset.touched ?? '',
    msg: root.querySelector<HTMLTextAreaElement>('#esc-msg')?.value ?? '',
  };
  const email = isFilled(contact.email) ? contact.email : null;
  const linkedin = isFilled(contact.linkedin) ? contact.linkedin : null;
  const github = isFilled(contact.github) ? contact.github : null;
  const phone = phoneLink();
  const cv = cvUrl();

  const direct = [
    email
      ? `<div class="direct-email pxbox">
          ${icon('envelope', 'yellow', 'sm')}
          <a href="mailto:${email}" class="direct-email-link">${esc(email)}</a>
          <button class="btn btn-sm copy-btn" type="button">${t('copy')}</button>
        </div>`
      : '',
    linkedin ? `<a class="btn btn-cyan" href="${linkedin}" target="_blank" rel="noopener">LinkedIn</a>` : '',
    github ? `<a class="btn btn-ghost" href="${github}" target="_blank" rel="noopener">GitHub</a>` : '',
    cv ? `<a class="btn btn-green" href="${cv}" download="${CV_FILENAME}">${t('btnCv')}</a>` : '',
    phone ? `<a class="btn btn-ghost" href="${phone}" target="_blank" rel="noopener">WhatsApp ${esc(contact.phone)}</a>` : '',
  ].join('');

  root.innerHTML = `
    <div class="wrap">
      <div class="section-head">
        ${icon('envelope', 'magenta')}
        <h2 id="esc-title">${t('escTitle')}</h2>
      </div>
      <div class="window is-magenta esc-window">
        ${windowBar(t('escFile'))}
        <div class="window-body esc-grid">
          <div>
            <p class="esc-lead">${t('escLead')}</p>
            ${
              email
                ? `<form class="esc-form" id="esc-form" novalidate>
              <label for="esc-name">${t('escName')}</label>
              <input class="text-input" id="esc-name" name="name" type="text" autocomplete="name" required />
              <label for="esc-subject">${t('escSubject')}</label>
              <input class="text-input" id="esc-subject" name="subject" type="text" />
              <label for="esc-msg">${t('escMessage')}</label>
              <textarea class="text-input" id="esc-msg" name="message" rows="6" required></textarea>
              <p class="esc-error" id="esc-error" role="alert" hidden></p>
              <button class="btn btn-magenta" type="submit">${t('escPrepare')} <span class="tri" aria-hidden="true"></span></button>
              <div class="send-options" id="send-options" hidden>
                <p class="send-title" tabindex="-1">${t('escReady')}</p>
                <div class="send-buttons">
                  <a class="btn btn-cyan send-gmail" target="_blank" rel="noopener">Gmail</a>
                  <a class="btn btn-cyan send-outlook" target="_blank" rel="noopener">Outlook</a>
                  <a class="btn btn-ghost send-mailto">${t('escMailApp')}</a>
                  <button class="btn btn-ghost send-copy" type="button">${t('escCopyMsg')}</button>
                </div>
                <p class="dim esc-note">${esc(t('escNote'))}</p>
              </div>
            </form>`
                : ''
            }
          </div>
          <div class="esc-direct">
            <h3 class="block-title">${t('escDirect')}</h3>
            <div class="direct-list">${direct}</div>
            <p class="copy-feedback" role="status" aria-live="polite"></p>
          </div>
        </div>
      </div>
    </div>`;

  const feedback = $<HTMLElement>('.copy-feedback', root);
  const say = (msg: string): void => {
    feedback.textContent = msg;
    window.setTimeout(() => {
      if (feedback.textContent === msg) feedback.textContent = '';
    }, 3500);
  };

  const form = root.querySelector<HTMLFormElement>('#esc-form');
  if (form && email) {
    const nameIn = $<HTMLInputElement>('#esc-name', form);
    const subjectIn = $<HTMLInputElement>('#esc-subject', form);
    const msgIn = $<HTMLTextAreaElement>('#esc-msg', form);
    const err = $<HTMLElement>('#esc-error', form);
    const options = $<HTMLElement>('#send-options', form);
    const gmail = $<HTMLAnchorElement>('.send-gmail', form);
    const outlook = $<HTMLAnchorElement>('.send-outlook', form);
    const mailto = $<HTMLAnchorElement>('.send-mailto', form);
    let lastBody = '';
    let lastSubject = '';

    nameIn.value = prev.name;
    subjectIn.value = prev.subject;
    if (prev.touched) subjectIn.dataset.touched = prev.touched;
    msgIn.value = prev.msg;
    // el asunto se precarga con el último ticket mientras el visitante no lo haya escrito
    subjectIn.addEventListener('input', () => (subjectIn.dataset.touched = '1'));

    // si el visitante edita después de preparar, hay que volver a preparar
    form.addEventListener('input', () => {
      options.hidden = true;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = nameIn.value.trim();
      const msg = msgIn.value.trim();
      if (!name || !msg) {
        err.hidden = false;
        err.textContent = !name ? t('errName') : t('errMsg');
        (!name ? nameIn : msgIn).focus();
        return;
      }
      err.hidden = true;
      lastSubject = subjectIn.value.trim() || t('defaultSubject');
      lastBody = `${msg}\n\n— ${name}`;
      gmail.href = buildGmail(email, lastSubject, lastBody);
      outlook.href = buildOutlook(email, lastSubject, lastBody);
      mailto.href = buildMailto(email, lastSubject, lastBody);
      options.hidden = false;
      sfx.step();
      options.querySelector<HTMLElement>('.send-title')?.focus();
    });

    $<HTMLButtonElement>('.send-copy', form).addEventListener('click', async () => {
      const ok = await copyText(`${t('copyTo')}: ${email}\n${t('copySubject')}: ${lastSubject}\n\n${lastBody}`);
      sfx.click();
      say(ok ? t('copiedMsg', { email }) : t('copyFail'));
    });
  }

  const copyBtn = root.querySelector<HTMLButtonElement>('.copy-btn');
  copyBtn?.addEventListener('click', async () => {
    if (!email) return;
    const ok = await copyText(email);
    sfx.click();
    copyBtn.textContent = ok ? t('copied') : t('copy');
    say(ok ? t('copiedEmail') : t('copyFail'));
    window.setTimeout(() => (copyBtn.textContent = t('copy')), 3000);
  });
}
