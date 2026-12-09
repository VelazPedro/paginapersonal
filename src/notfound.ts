import '@fontsource/pixelify-sans/latin-400.css';
import '@fontsource/pixelify-sans/latin-700.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/pixel.css';

import { windowBar } from './ui/dom';
import { avatar } from './ui/sprites';
import { applyDocumentLang, t } from './i18n';

applyDocumentLang();
document.title = 'Error 404 — PEDRO//DESK';

const main = document.getElementById('main')!;
main.style.cssText = 'min-height:100vh;display:grid;place-items:center;padding:24px';
main.innerHTML = `
  <div class="window" style="--bc:var(--red);max-width:560px;width:100%">
    ${windowBar('error_404.exe')}
    <div class="window-body" style="display:flex;flex-direction:column;gap:20px;align-items:flex-start">
      <div style="display:flex;gap:16px;align-items:center">
        ${avatar(t('avatarAria'))}
        <h1 style="font-size:28px">${t('notFound')}</h1>
      </div>
      <a class="btn" href="${import.meta.env.BASE_URL}">${t('notFoundBack')}</a>
    </div>
  </div>`;
document.querySelector('.avatar')?.classList.add('is-sweating');
const bar = document.querySelector<HTMLElement>('.window-bar');
if (bar) bar.style.color = 'var(--bg)';
