// Ticket por categoría: el visitante elige un tipo de pedido y una prioridad, el agente lo procesa
// (Abierto → Asignado → En curso → Resuelto) y lo cierra mostrando lo que Pedro ya hizo de ese tipo.

import { catLabel, lj, lp, lTickets, t } from '../i18n';
import type { Key } from '../i18n';
import { CATEGORIES, projects } from '../data/projects';
import type { Category, Project } from '../data/projects';
import { CATEGORY_TOOLS, RELATED_TASKS } from '../data/tickets';
import { $, $$, esc, reducedMotion, scrollToId, sleep, windowBar } from './dom';
import { openProjectModal, projectIcon } from './knowledge-base';
import { CATEGORY_HUE, CATEGORY_ICON, avatar, icon } from './sprites';
import { sfx } from './sound';

export type Priority = 'baja' | 'media' | 'alta' | 'critica';
type Status = 'abierto' | 'asignado' | 'en_curso' | 'resuelto';

const PRIORITIES: Priority[] = ['baja', 'media', 'alta', 'critica'];
const PRIORITY_KEY: Record<Priority, Key> = { baja: 'prioBaja', media: 'prioMedia', alta: 'prioAlta', critica: 'prioCritica' };
const prioLabel = (p: Priority): string => t(PRIORITY_KEY[p]);
/** Duración aproximada de la animación (ms). Es un chiste visual: no cambia el resultado. */
const PRIORITY_DURATION: Record<Priority, number> = { baja: 5000, media: 3500, alta: 2700, critica: 2000 };
const STATUS_ORDER: Status[] = ['abierto', 'asignado', 'en_curso', 'resuelto'];
const STATUS_KEY: Record<Status, Key> = {
  abierto: 'stOpen',
  asignado: 'stAssigned',
  en_curso: 'stProgress',
  resuelto: 'stResolved',
};

export interface Ticket {
  number: string;
  category: Category;
  priority: Priority;
  createdAt: Date;
}

/** Datos con los que se precarga el formulario de contacto. */
export interface EscalateDetail {
  subject: string;
  message: string;
}

export function newTicketNumber(rand: () => number = Math.random): string {
  return `PD-${String(Math.floor(rand() * 10000)).padStart(4, '0')}`;
}

export interface Solution {
  projects: Project[];
  tools: string[];
  tasks: { text: string; company: string }[];
}

const SELF_ID = 'KB-012';

/** Lo que se muestra al resolver: proyectos de la categoría, herramientas con nombre propio y tareas del CV. */
export function ticketSolution(category: Category, max = 4): Solution {
  // el propio portafolio (KB-012) no se ofrece como solución: el visitante ya está en él
  const list = projects.filter((p) => p.id !== SELF_ID && p.categories.includes(category)).slice(0, max);
  // sin aclaraciones entre paréntesis: solo el nombre de la herramienta
  const clean = (t: string): string => t.replace(/\s*\(.*\)\s*$/, '');
  const tools = [...new Set([...CATEGORY_TOOLS[category], ...list.flatMap((p) => lp(p).stack)].map(clean))].slice(0, 12);
  const tasks = RELATED_TASKS[category].flatMap(([j, k]) => {
    const job = lj(j);
    const text = job?.tasks[k];
    return job && text ? [{ text, company: job.company }] : [];
  });
  return { projects: list, tools, tasks };
}

export function ticketSubject(t: Ticket): string {
  return `Ticket #${t.number} · ${catLabel(t.category)}`;
}

const pickOne = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]!;

interface LogLine {
  text: string;
  status?: Status;
  kind?: 'joke' | 'ok';
}

function buildLines(tk: Ticket, s: Solution): LogLine[] {
  const first = s.projects[0];
  const bank = lTickets();
  const n = s.projects.length;
  const lines: LogLine[] = [
    { text: t('logReceived', { cat: catLabel(tk.category) }), status: 'abierto' },
    { text: t('logAssigned', { level: pickOne(bank.levels) }), status: 'asignado' },
    { text: pickOne(bank.priority[tk.priority]), kind: 'joke' },
    { text: n === 1 ? t('logSearching1') : t('logSearchingN', { n }), status: 'en_curso' },
    { text: pickOne(bank.jokes), kind: 'joke' },
  ];
  if (first) lines.push({ text: t('logReused', { name: lp(first).name }) });
  lines.push({ text: t('logResolved'), status: 'resuelto', kind: 'ok' });
  return lines;
}

function timeStr(base: Date, plusSec: number): string {
  return new Date(base.getTime() + plusSec * 1000).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function solutionCard(p: Project): string {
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

function resolutionHtml(s: Solution): string {
  return `
    <div class="res-grid">
      <section class="res-block res-wide">
        <h4 class="res-sub">${t('resIn')}</h4>
        <ul class="sol-list">${s.projects.map(solutionCard).join('')}</ul>
      </section>
      ${
        s.tools.length
          ? `<section class="res-block">
        <h4 class="res-sub">${t('resTools')}</h4>
        <ul class="kb-stack">${s.tools.map((tool) => `<li class="stack-chip">${esc(tool)}</li>`).join('')}</ul>
      </section>`
          : ''
      }
      ${
        s.tasks.length
          ? `<section class="res-block">
        <h4 class="res-sub">${t('resWork')}</h4>
        <ul class="plain-list">${s.tasks
          .map((task) => `<li>${esc(task.text)} <span class="dim">— ${esc(task.company)}</span></li>`)
          .join('')}</ul>
      </section>`
          : ''
      }
    </div>`;
}

function confetti(): void {
  if (reducedMotion()) return;
  const root = document.getElementById('fx-root');
  if (!root) return;
  const colors = ['var(--cyan)', 'var(--magenta)', 'var(--yellow)', 'var(--green)', 'var(--orange)'];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('span');
    s.className = 'confetti';
    const size = Math.random() < 0.5 ? 4 : 8;
    s.style.cssText = `left:${Math.random() * 100}vw;width:${size}px;height:${size}px;background:${
      colors[i % colors.length]
    };animation-delay:${Math.floor(Math.random() * 4) * 60}ms;--dx:${Math.round((Math.random() - 0.5) * 30) * 4}px`;
    frag.appendChild(s);
  }
  root.appendChild(frag);
  window.setTimeout(() => root.querySelectorAll('.confetti').forEach((c) => c.remove()), 1400);
}

let runId = 0;

export function renderTicket(root: HTMLElement): void {
  runId++; // si había un ticket en curso (p. ej. al cambiar de idioma), se corta
  const chips = CATEGORIES.map(
    (c) => `
      <label class="chip">
        <input type="radio" name="category" value="${c}" />
        <span class="chip-face">${icon(CATEGORY_ICON[c], CATEGORY_HUE[c], 'sm')}<span>${esc(catLabel(c))}</span></span>
      </label>`,
  ).join('');
  const prios = PRIORITIES
    .map(
      (p) => `
      <label class="prio prio-${p}">
        <input type="radio" name="priority" value="${p}" ${p === 'media' ? 'checked' : ''} />
        <span>${prioLabel(p)}</span>
      </label>`,
    )
    .join('');

  root.innerHTML = `
    <div class="wrap">
      <div class="section-head">
        ${icon('ticket', 'yellow')}
        <h2 id="ticket-title">${t('ticketTitle')}</h2>
      </div>
      <p class="section-intro">${t('ticketIntro')}</p>
      <div class="window ticket-window" id="ticket-window">
        ${windowBar(t('ticketFile'))}
        <div class="window-body">
          <form class="ticket-form" id="ticket-form" novalidate>
            <fieldset class="chip-group">
              <legend class="step-title">${t('ticketType')}</legend>
              <div class="chips">${chips}</div>
            </fieldset>
            <fieldset class="chip-group">
              <legend class="step-title">${t('ticketPriority')}</legend>
              <div class="prios">${prios}</div>
            </fieldset>
            <div class="submit-row">
              <button class="btn btn-submit" id="ticket-submit" type="submit" aria-disabled="true" aria-describedby="submit-hint">${t('openTicket')} <span class="tri" aria-hidden="true"></span></button>
              <p class="submit-hint" id="submit-hint">${t('hintEmpty')}</p>
            </div>
          </form>
          <div class="ticket-run" id="ticket-run" hidden></div>
        </div>
      </div>
    </div>`;

  const form = $<HTMLFormElement>('#ticket-form', root);
  const submit = $<HTMLButtonElement>('#ticket-submit', root);
  const hint = $<HTMLElement>('#submit-hint', root);
  // los valores salen del DOM: se aceptan solo si son de la lista conocida
  const chosen = (): Category | null => {
    const v = form.querySelector<HTMLInputElement>('input[name="category"]:checked')?.value;
    return (CATEGORIES as string[]).includes(v ?? '') ? (v as Category) : null;
  };

  const refresh = (): void => {
    const ok = Boolean(chosen());
    submit.setAttribute('aria-disabled', String(!ok));
    hint.textContent = ok ? t('hintReady') : t('hintEmpty');
    hint.classList.toggle('is-ok', ok);
  };
  $$<HTMLInputElement>('input', form).forEach((i) =>
    i.addEventListener('change', () => {
      sfx.click();
      refresh();
    }),
  );

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const category = chosen();
    if (!category) {
      hint.classList.remove('is-shake');
      void hint.offsetWidth;
      hint.classList.add('is-shake');
      form.querySelector<HTMLInputElement>('input[name="category"]')?.focus();
      return;
    }
    const rawPriority = form.querySelector<HTMLInputElement>('input[name="priority"]:checked')?.value ?? 'media';
    const priority: Priority = (PRIORITIES as string[]).includes(rawPriority) ? (rawPriority as Priority) : 'media';
    const ticket: Ticket = { number: newTicketNumber(), category, priority, createdAt: new Date() };
    document.dispatchEvent(new CustomEvent<Ticket>('ticket:created', { detail: ticket }));
    sfx.step();
    void run(ticket, () => {
      form.reset();
      refresh();
    });
  });

  refresh();
}

async function run(ticket: Ticket, onReset: () => void): Promise<void> {
  const id = ++runId;
  const win = $<HTMLElement>('#ticket-window');
  const form = $<HTMLElement>('#ticket-form');
  const view = $<HTMLElement>('#ticket-run');
  const solution = ticketSolution(ticket.category);
  const lines = buildLines(ticket, solution);
  const critical = ticket.priority === 'critica';
  const instant = reducedMotion();
  const date = ticket.createdAt.toLocaleString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  win.querySelector('.window-bar .title')!.textContent = `ticket_${ticket.number.toLowerCase()}.log`;
  win.classList.toggle('is-critical', critical);
  form.hidden = true;
  view.hidden = false;
  view.innerHTML = `
    <div class="run-head">
      <h3 class="run-number" tabindex="-1">TICKET #${ticket.number}</h3>
      <div class="run-meta">
        <span class="tag t-cyan">${esc(catLabel(ticket.category))}</span>
        <span class="tag ${critical ? 't-red' : ticket.priority === 'alta' ? 't-orange' : 't-grey'}">${t('priorityTag', { p: prioLabel(ticket.priority) })}</span>
        <span class="run-date">${esc(date)}</span>
      </div>
    </div>
    <ol class="statusbar" aria-label="${t('statusAria')}">${STATUS_ORDER.map(
      (s) => `<li class="st st-${s}"><span class="st-dot" aria-hidden="true"></span>${t(STATUS_KEY[s])}</li>`,
    ).join('')}</ol>
    <div class="run-main">
      <div class="run-agent">${avatar(t('avatarAria'))}</div>
      <div class="log" role="log" aria-live="polite" aria-label="${t('logAria')}"></div>
    </div>
    <div class="run-actions"><button class="btn btn-ghost btn-sm run-skip" type="button">${t('skipRun')} <span class="tri" aria-hidden="true"></span><span class="tri" aria-hidden="true"></span></button></div>
    <div class="resolution" hidden>
      <h3 class="res-title">${t('resolved')}</h3>
      ${resolutionHtml(solution)}
      <div class="res-cta">
        <p>${t('resCta')}</p>
        <div class="res-buttons">
          <button class="btn btn-magenta run-escalate" type="button">${t('resEscalate')}</button>
          <button class="btn btn-ghost run-again" type="button">${t('resAgain')}</button>
        </div>
      </div>
    </div>`;

  const log = $<HTMLElement>('.log', view);
  const agent = $<HTMLElement>('.run-agent .avatar', view);
  const skipBtn = $<HTMLButtonElement>('.run-skip', view);
  const resolution = $<HTMLElement>('.resolution', view);
  agent.classList.add('is-typing');
  agent.classList.toggle('is-sweating', critical);
  $<HTMLElement>('.run-number', view).focus({ preventScroll: true });

  let skipped = instant;
  skipBtn.addEventListener('click', () => (skipped = true));
  view.querySelector('.run-again')!.addEventListener('click', () => {
    runId++;
    view.hidden = true;
    view.innerHTML = '';
    form.hidden = false;
    win.classList.remove('is-critical');
    win.querySelector('.window-bar .title')!.textContent = t('ticketFile');
    onReset();
    form.querySelector<HTMLInputElement>('input[name="category"]')?.focus();
  });
  view.querySelector('.run-escalate')!.addEventListener('click', () => {
    const detail: EscalateDetail = {
      subject: ticketSubject(ticket),
      message: [
        t('escMsgIntro', { num: ticket.number, cat: catLabel(ticket.category) }),
        '',
        t('escMsgNeed'),
        '',
      ].join('\n'),
    };
    document.dispatchEvent(new CustomEvent<EscalateDetail>('ticket:escalate', { detail }));
    scrollToId('contacto');
    window.setTimeout(() => document.querySelector<HTMLInputElement>('#esc-name')?.focus({ preventScroll: true }), 50);
  });
  view.querySelectorAll<HTMLButtonElement>('.sol-card').forEach((b) =>
    b.addEventListener('click', () => {
      const p = projects.find((x) => x.id === b.dataset.project);
      if (p) openProjectModal(p, b);
    }),
  );

  const setStatus = (s: Status): void => {
    const idx = STATUS_ORDER.indexOf(s);
    view.querySelectorAll<HTMLElement>('.st').forEach((li, i) => {
      li.classList.toggle('is-on', i <= idx);
      li.classList.toggle('is-current', i === idx);
      if (i === idx) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
  };

  const perLine = PRIORITY_DURATION[ticket.priority] / lines.length;
  for (let i = 0; i < lines.length; i++) {
    if (id !== runId) return;
    const line = lines[i]!;
    const row = document.createElement('p');
    row.className = `log-line${line.kind ? ` is-${line.kind}` : ''}`;
    const text = `[${timeStr(ticket.createdAt, i)}] ${line.text}`;
    if (line.status) setStatus(line.status);
    if (skipped) {
      row.textContent = text;
      log.appendChild(row);
      log.scrollTop = log.scrollHeight;
      continue;
    }
    // tipeo visual; el lector de pantalla recibe la línea completa al final
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    row.append(visual, sr);
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
    const typeTime = perLine * 0.65;
    const ticks = Math.max(1, Math.floor(typeTime / 16));
    const perTick = Math.max(1, Math.ceil(text.length / ticks));
    const tickMs = typeTime / Math.ceil(text.length / perTick);
    for (let c = perTick; c < text.length + perTick; c += perTick) {
      if (skipped || id !== runId) break;
      visual.textContent = text.slice(0, c);
      sfx.key();
      await sleep(tickMs);
    }
    visual.textContent = text;
    sr.textContent = text;
    if (line.status) sfx.step();
    if (!skipped) await sleep(perLine * 0.35);
  }
  if (id !== runId) return;

  agent.classList.remove('is-typing', 'is-sweating');
  win.classList.remove('is-critical');
  const hadFocus = document.activeElement === skipBtn;
  skipBtn.hidden = true;
  resolution.hidden = false;
  sfx.resolved();
  confetti();
  if (hadFocus) resolution.querySelector<HTMLElement>('.sol-card')?.focus();
}
