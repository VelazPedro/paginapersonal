import { CV_FILENAME, cvUrl } from '../data/contact';
import { getLang, setLang, t } from '../i18n';
import { $, scrollToId } from './dom';
import { icon } from './sprites';
import { isSoundOn, setSound, sfx } from './sound';

interface TopbarHooks {
  onLedFiveClicks: () => void;
}

let incident = false;
let bound = false;

/** Se puede llamar varias veces (al cambiar de idioma): los listeners del contenedor se registran una sola vez. */
export function renderTopbar(root: HTMLElement, hooks: TopbarHooks): void {
  const cv = cvUrl();
  const cvLink = cv ? `<a class="nav-link nav-cv" href="${cv}" download="${CV_FILENAME}">${t('navCv')}</a>` : '';
  const soundOn = isSoundOn();

  root.innerHTML = `
    <div class="topbar-inner wrap">
      <div class="brand">
        <a class="logo" href="#inicio" aria-label="${t('logoAria')}">PEDRO<span>//</span>DESK</a>
        <button class="led" type="button" aria-label="${t('ledAria')}">
          <span class="led-dot" aria-hidden="true"></span><span class="led-text">${t('ledOnline')}</span>
        </button>
      </div>
      <nav class="nav" aria-label="${t('navLabel')}">
        <a class="nav-link nav-extra" href="#ticket">${t('navTicket')}</a>
        <a class="nav-link" href="#proyectos">${t('navProjects')}</a>
        <a class="nav-link" href="#experiencia">${t('navExperience')}</a>
        <a class="nav-link nav-extra" href="#inventario">${t('navInventory')}</a>
        <a class="nav-link nav-contact" href="#contacto">${t('navContact')}</a>
        <span class="nav-extra">${cvLink}</span>
      </nav>
      <div class="topbar-tools">
        <button class="tool-btn menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu">
          <span class="burger" aria-hidden="true"><span></span><span></span><span></span></span><span class="sr-only">${t('menuMore')}</span>
        </button>
        <button class="tool-btn lang-btn" type="button" aria-label="${t('langButtonAria')}" lang="${getLang() === 'en' ? 'es' : 'en'}">${t('langButton')}</button>
        <button class="tool-btn sound-btn" type="button" aria-pressed="${soundOn}" aria-label="${soundOn ? t('soundOn') : t('soundOff')}">${
          soundOn ? icon('speaker', 'green') : icon('mute', 'violet')
        }</button>
      </div>
    </div>
    <div id="mobile-menu" class="mobile-menu" hidden>
      <a class="nav-link" href="#ticket">${t('menuTicket')}</a>
      <a class="nav-link" href="#inventario">${t('navInventory')}</a>
      ${cvLink}
    </div>`;

  setIncident(root, incident);

  const menuBtn = $<HTMLButtonElement>('.menu-btn', root);
  const menu = $<HTMLElement>('#mobile-menu', root);
  menuBtn.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open) menu.querySelector<HTMLElement>('a')?.focus();
  });
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu(root);
      menuBtn.focus();
    }
  });

  $<HTMLButtonElement>('.lang-btn', root).addEventListener('click', () => {
    sfx.click();
    setLang(getLang() === 'en' ? 'es' : 'en');
  });

  const soundBtn = $<HTMLButtonElement>('.sound-btn', root);
  soundBtn.addEventListener('click', () => {
    const on = !isSoundOn();
    setSound(on);
    soundBtn.innerHTML = on ? icon('speaker', 'green') : icon('mute', 'violet');
    soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.setAttribute('aria-label', on ? t('soundOn') : t('soundOff'));
    sfx.click();
  });

  // 5 clicks en el LED → pausa activa
  const led = $<HTMLButtonElement>('.led', root);
  let clicks = 0;
  let timer = 0;
  led.addEventListener('click', () => {
    clicks++;
    clearTimeout(timer);
    timer = window.setTimeout(() => (clicks = 0), 1500);
    if (clicks >= 5) {
      clicks = 0;
      hooks.onLedFiveClicks();
    }
  });

  if (bound) return;
  bound = true;
  // navegación interna con foco en el título de la sección
  root.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href')!.slice(1);
    e.preventDefault();
    closeMenu(root);
    sfx.click();
    scrollToId(id);
    history.replaceState(null, '', `#${id}`);
  });
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target as Node)) closeMenu(root);
  });
}

function closeMenu(root: HTMLElement): void {
  const menu = root.querySelector<HTMLElement>('#mobile-menu');
  if (menu) menu.hidden = true;
  root.querySelector('.menu-btn')?.setAttribute('aria-expanded', 'false');
}

export function setIncident(root: HTMLElement, on: boolean): void {
  incident = on;
  root.classList.toggle('is-incident', on);
  const text = root.querySelector('.led-text');
  if (text) text.textContent = on ? t('ledIncident') : t('ledOnline');
  root.querySelector('.led')?.setAttribute('aria-label', on ? t('ledAriaIncident') : t('ledAria'));
}
