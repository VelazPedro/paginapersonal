import { CATEGORIES, CATEGORY_LABELS, projects } from '../data/projects';
import { inferCategory } from '../matcher';
import { PRIORITY_LABEL, createTicket } from '../state';
import type { Priority, TicketCategory } from '../state';
import { $, $$, esc, windowBar } from './dom';
import { CATEGORY_HUE, CATEGORY_ICON, avatar, icon } from './sprites';
import { sfx } from './sound';
import { runTicket } from './ticket-run';

const PLACEHOLDERS = [
  'Necesito dejar de buscar archivos a mano…',
  'Mi PC anda lenta y no sé por qué…',
  'Quiero un juego con pixel art…',
  'Tengo un Excel enorme y quiero sacarle datos…',
  'Busco un técnico de soporte bilingüe para mi equipo…',
  'Quiero que un bot me mande recordatorios por WhatsApp…',
];

const HINT_EMPTY = 'Contame qué necesitás o elegí un tipo. Hasta los tickets tienen requisitos.';

export function renderHero(root: HTMLElement): void {
  const chips = [
    ...CATEGORIES.map(
      (c) => `
      <label class="chip">
        <input type="radio" name="category" value="${c}" />
        <span class="chip-face">${icon(CATEGORY_ICON[c], CATEGORY_HUE[c], 'sm')}<span>${esc(CATEGORY_LABELS[c])}</span></span>
      </label>`,
    ),
    `<label class="chip chip-hire">
        <input type="radio" name="category" value="contratar" />
        <span class="chip-face">${icon('briefcase', 'magenta', 'sm')}<span>Quiero contratarte</span></span>
      </label>`,
  ].join('');

  const priorities = (Object.keys(PRIORITY_LABEL) as Priority[])
    .map(
      (p) => `
      <label class="prio prio-${p}">
        <input type="radio" name="priority" value="${p}" ${p === 'media' ? 'checked' : ''} />
        <span>${PRIORITY_LABEL[p]}</span>
      </label>`,
    )
    .join('');

  root.innerHTML = `
    <div class="wrap">
      <div class="window hero-window" id="hero-window">
        ${windowBar('nuevo_ticket.exe')}
        <div class="window-body">
          <div class="hero-view" id="hero-form-view">
            <div class="hero-grid">
              <div class="hero-id">
                <div class="hero-agent">
                  <div class="avatar-wrap" id="hero-avatar">${avatar()}</div>
                  <div>
                    <h1 id="hero-title" tabindex="-1">Pedro Velaz</h1>
                    <p class="hero-role">Técnico de Soporte IT bilingüe · Estudiante de Ingeniería en Informática</p>
                  </div>
                </div>
                <p class="hero-greet">Hola, soy Pedro. Hago soporte onsite para NYU: servidores, redes y tickets en inglés. Aparte programo mis propias herramientas, como un diagnóstico de Windows con 91 post-its o un bot de WhatsApp. Contame qué te traba.</p>
                <p class="hero-meta">Soporte IT onsite para NYU · Ing. en Informática (UNLaM) · Inglés/Español · Buenos Aires, Argentina</p>
              </div>

              <form class="ticket-form" id="ticket-form" novalidate>
                <div class="step">
                  <label class="ask-title" for="ticket-desc">¿Qué necesitás que resuelva?</label>
                  <textarea class="text-input ask-input" id="ticket-desc" name="description" rows="2" maxlength="300" autocomplete="off" placeholder="${esc(
                    PLACEHOLDERS[0]!,
                  )}"></textarea>
                  <p class="detected" id="detected" aria-live="polite"></p>
                </div>

                <fieldset class="chip-group step">
                  <legend class="step-title">…o elegí un tipo de problema</legend>
                  <div class="chips">${chips}</div>
                </fieldset>

                <fieldset class="chip-group step">
                  <legend class="step-title">Prioridad</legend>
                  <div class="prios">${priorities}</div>
                </fieldset>

                <div class="submit-row">
                  <button class="btn btn-submit" id="ticket-submit" type="submit" aria-disabled="true" aria-describedby="submit-hint">ABRIR TICKET <span class="tri" aria-hidden="true"></span></button>
                  <p class="submit-hint" id="submit-hint">${HINT_EMPTY}</p>
                </div>
                <a class="hurry-link" href="#proyectos">¿Apurado? Ver todos los proyectos</a>
              </form>
            </div>
          </div>
          <div class="hero-view" id="hero-run-view" hidden></div>
        </div>
      </div>
    </div>`;

  const form = $<HTMLFormElement>('#ticket-form', root);
  const submit = $<HTMLButtonElement>('#ticket-submit', root);
  const hint = $<HTMLElement>('#submit-hint', root);
  const desc = $<HTMLTextAreaElement>('#ticket-desc', root);
  const detected = $<HTMLElement>('#detected', root);

  const chosen = (): TicketCategory | null =>
    (form.querySelector<HTMLInputElement>('input[name="category"]:checked')?.value as TicketCategory | undefined) ??
    null;
  const hasText = (): boolean => desc.value.trim().length >= 3;
  const labelOf = (c: TicketCategory): string => (c === 'contratar' ? 'Quiero contratarte' : CATEGORY_LABELS[c]);

  let inferTimer = 0;
  const refresh = (): void => {
    const cat = chosen();
    const ready = Boolean(cat) || hasText();
    submit.setAttribute('aria-disabled', String(!ready));
    hint.textContent = ready
      ? cat === 'contratar'
        ? 'Perfecto: te preparo la ficha del agente.'
        : 'Listo para abrir. El agente está atento.'
      : HINT_EMPTY;
    hint.classList.toggle('is-ok', ready);
    window.clearTimeout(inferTimer);
    inferTimer = window.setTimeout(() => {
      const guess = !cat && hasText() ? inferCategory(desc.value, projects) : null;
      detected.textContent = guess ? `El agente detectó: ${labelOf(guess)}` : '';
    }, 250);
  };

  $$<HTMLInputElement>('input[name="category"], input[name="priority"]', form).forEach((input) =>
    input.addEventListener('change', () => {
      sfx.click();
      refresh();
    }),
  );
  desc.addEventListener('input', refresh);
  // Enter envía, Shift+Enter hace salto de línea
  desc.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let cat = chosen();
    if (!cat && !hasText()) {
      hint.classList.remove('is-shake');
      void hint.offsetWidth;
      hint.classList.add('is-shake');
      desc.focus();
      return;
    }
    let inferred = false;
    if (!cat) {
      cat = inferCategory(desc.value, projects);
      inferred = cat !== null;
    }
    const priority = (form.querySelector<HTMLInputElement>('input[name="priority"]:checked')?.value ??
      'media') as Priority;
    const ticket = createTicket(cat, desc.value.trim(), priority, inferred);
    sfx.step();
    void runTicket(ticket, {
      onReset: () => {
        form.reset();
        detected.textContent = '';
        refresh();
      },
    });
  });

  // placeholder rotativo
  let ph = 0;
  window.setInterval(() => {
    if (document.activeElement === desc || desc.value) return;
    ph = (ph + 1) % PLACEHOLDERS.length;
    desc.placeholder = PLACEHOLDERS[ph]!;
  }, 3200);

  refresh();
}
