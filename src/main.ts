import '@fontsource/pixelify-sans/latin-400.css';
import '@fontsource/pixelify-sans/latin-700.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-700.css';
import './styles/fonts-inter.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/pixel.css';
import './styles/topbar.css';
import './styles/hero.css';
import './styles/ticket.css';
import './styles/kb.css';
import './styles/shift.css';
import './styles/escalate.css';
import './styles/splash.css';

import { applyDocumentLang, t } from './i18n';
import { createKonamiDetector } from './konami';
import { $, reducedMotion } from './ui/dom';
import { renderEscalate } from './ui/escalate';
import { renderInventory } from './ui/inventory';
import { renderKnowledgeBase } from './ui/knowledge-base';
import { renderShiftLog } from './ui/shift-log';
import { showSplash } from './ui/splash';
import { sfx } from './ui/sound';
import { avatar } from './ui/sprites';
import { renderHero } from './ui/hero';
import { renderTicket } from './ui/ticket';
import { renderTopbar, setIncident } from './ui/topbar';

const topbar = $<HTMLElement>('#topbar');

function renderPage(): void {
  applyDocumentLang();
  $('.skip-link').textContent = t('skip');
  renderTopbar(topbar, { onLedFiveClicks: mateBreak });
  renderHero($('#inicio'));
  renderTicket($('#ticket'));
  renderKnowledgeBase($('#proyectos'));
  renderShiftLog($('#experiencia'));
  renderInventory($('#inventario'));
  renderEscalate($('#contacto'));
  $('#footer').innerHTML = `
    <div class="wrap footer-inner">
      <p>${t('footer')} · ${new Date().getFullYear()}</p>
      <p class="footer-egg" lang="es">"yo soy, por desgracia, el héroe de las eras."</p>
    </div>`;
}

renderPage();

/* ---------- cambio de idioma: se vuelve a dibujar todo, manteniendo la posición ---------- */
document.addEventListener('lang:change', () => {
  const y = window.scrollY;
  const langFocused = document.activeElement?.classList.contains('lang-btn') ?? false;
  renderPage();
  window.scrollTo(0, y);
  if (langFocused) document.querySelector<HTMLElement>('.lang-btn')?.focus({ preventScroll: true });
});

/* ---------- Easter egg: 5 clicks en el LED → pausa activa ---------- */
let mateTimer = 0;
function mateBreak(): void {
  const hero = $<HTMLElement>('#hero-window');
  const avatars = Array.from(hero.querySelectorAll<HTMLElement>('.avatar')).filter((a) => a.offsetParent !== null);
  hero.querySelectorAll('.bubble-mate').forEach((b) => b.remove());
  for (const a of avatars) {
    a.classList.add('is-mate');
    const bubble = document.createElement('span');
    bubble.className = 'bubble bubble-mate';
    bubble.textContent = t('mateBreak');
    bubble.setAttribute('role', 'status');
    a.parentElement?.appendChild(bubble);
  }
  sfx.step();
  clearTimeout(mateTimer);
  mateTimer = window.setTimeout(() => {
    hero.querySelectorAll('.avatar.is-mate').forEach((a) => a.classList.remove('is-mate'));
    hero.querySelectorAll('.bubble-mate').forEach((b) => b.remove());
  }, 4000);
}

/* ---------- Easter egg: código Konami → incidente mayor ---------- */
let incidentTimer = 0;
document.addEventListener('keydown', createKonamiDetector(() => majorIncident()));

function majorIncident(): void {
  setIncident(topbar, true);
  sfx.alarm();
  if (!reducedMotion()) {
    const fx = $<HTMLElement>('#fx-root');
    const runner = document.createElement('div');
    runner.className = 'runner';
    runner.innerHTML = avatar('');
    runner.querySelector('.avatar')?.classList.add('is-typing', 'is-sweating');
    fx.appendChild(runner);
    window.setTimeout(() => runner.remove(), 3000);
  }
  clearTimeout(incidentTimer);
  incidentTimer = window.setTimeout(() => setIncident(topbar, false), 6000);
}

/* ---------- Pantalla de inicio ---------- */
void showSplash().then(() => {
  const h1 = document.getElementById('hero-title');
  h1?.focus({ preventScroll: true });
});
