import { CV_FILENAME, contact, cvUrl, isFilled } from '../data/contact';
import { education, identity, inventory, jobs, languages } from '../data/experience';
import { ASSIGNED_LEVELS, LOG_JOKES, PLANS, PRIORITY_LINES, RELATED_TASKS } from '../data/pitch';
import { CATEGORY_LABELS, projects } from '../data/projects';
import type { Category, Project } from '../data/projects';
import { normalize, scoreProject, ticketResults } from '../matcher';
import { PRIORITY_DURATION, PRIORITY_LABEL, STATUS_LABEL, STATUS_ORDER, setStatus } from '../state';
import type { Ticket, TicketStatus } from '../state';
import { $, esc, reducedMotion, scrollToId, sleep } from './dom';
import { openProjectModal, projectIcon } from './knowledge-base';
import { avatar } from './sprites';
import { sfx } from './sound';

const pickOne = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]!;
const pickN = <T>(arr: T[], n: number): T[] => [...arr].sort(() => Math.random() - 0.5).slice(0, n);

interface LogLine {
  text: string;
  status?: Exclude<TicketStatus, 'draft'>;
  kind?: 'joke' | 'warn' | 'ok';
}

interface RunHooks {
  onReset: () => void;
}

/** Datos que el formulario de contacto usa para precargarse. */
export interface EscalateDetail {
  subject: string;
  message: string;
}

let runId = 0;

export function categoryLabel(t: Ticket): string {
  if (t.category === 'contratar') return 'Quiero contratarte';
  if (t.category) return CATEGORY_LABELS[t.category];
  return 'Sin clasificar';
}

function timeStr(base: Date, plusSec: number): string {
  const d = new Date(base.getTime() + plusSec * 1000);
  return d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
}

function buildLines(ticket: Ticket, results: Project[], relevant: boolean): LogLine[] {
  const [j1, j2] = pickN(LOG_JOKES, 2);
  const label = categoryLabel(ticket);
  const lines: LogLine[] = [
    {
      text: `Ticket recibido. Categoría: ${label}${ticket.inferred ? ' (detectada en tu texto)' : ''}.`,
      status: 'abierto',
    },
    { text: `Asignado a: Pedro (${pickOne(ASSIGNED_LEVELS)}).`, status: 'asignado' },
  ];
  if (/(^| )sudo( |$)/.test(normalize(ticket.description))) {
    lines.push({ text: 'Pedro no está en el archivo sudoers. Este incidente será reportado.', kind: 'warn' });
  }
  lines.push({ text: pickOne(PRIORITY_LINES[ticket.priority]), kind: 'joke' });

  if (ticket.category === 'contratar') {
    lines.push({ text: 'Solicitud de contratación detectada.', status: 'en_curso' });
    lines.push({ text: j1!, kind: 'joke' });
    lines.push({ text: 'Adjuntando la ficha del agente: experiencia, formación e idiomas.' });
  } else {
    lines.push({ text: `Revisando la base de conocimiento… ${projects.length} artículos.`, status: 'en_curso' });
    lines.push({ text: j1!, kind: 'joke' });
    lines.push({
      text: relevant
        ? `Coincidencias encontradas: ${results.length}. Armando el diagnóstico.`
        : `Sin coincidencias exactas. Adjunto ${results.length} artículos destacados.`,
    });
    if (ticket.priority === 'baja') lines.push({ text: j2!, kind: 'joke' });
  }
  lines.push({ text: 'Estado: RESUELTO.', status: 'resuelto', kind: 'ok' });
  return lines;
}

function statusBar(): string {
  return `<ol class="statusbar" aria-label="Estado del ticket">${STATUS_ORDER.map(
    (s) => `<li class="st st-${s}" data-status="${s}"><span class="st-dot" aria-hidden="true"></span>${STATUS_LABEL[s]}</li>`,
  ).join('')}</ol>`;
}

function setStatusUI(view: HTMLElement, status: Exclude<TicketStatus, 'draft'>): void {
  const idx = STATUS_ORDER.indexOf(status);
  view.querySelectorAll<HTMLElement>('.st').forEach((li, i) => {
    li.classList.toggle('is-on', i <= idx);
    li.classList.toggle('is-current', i === idx);
    if (i === idx) li.setAttribute('aria-current', 'step');
    else li.removeAttribute('aria-current');
  });
  setStatus(status);
}

function solutionCard(p: Project): string {
  return `<li>
    <button class="sol-card" type="button" data-project="${p.id}">
      <span class="sol-icon">${projectIcon(p)}</span>
      <span class="sol-text">
        <span class="sol-name">${esc(p.name)}</span>
        <span class="sol-pitch">${esc(p.pitch)}</span>
      </span>
      <span class="sol-open" aria-hidden="true">Ver artículo</span>
    </button>
  </li>`;
}

/* ---------- resolución: diagnóstico (problemas) o ficha (reclutadores) ---------- */

function diagnosis(ticket: Ticket, results: Project[]): string {
  const key: Category | 'general' = ticket.category && ticket.category !== 'contratar' ? ticket.category : 'general';
  const tasks = RELATED_TASKS[key]
    .map(([j, t]) => {
      const job = jobs[j];
      const task = job?.tasks[t];
      return job && task ? `<li>${esc(task)} <span class="dim">— ${esc(job.company)}</span></li>` : '';
    })
    .join('');
  const stack = [...new Set(results.flatMap((p) => p.stack))].slice(0, 8);
  const understood = ticket.description
    ? `<blockquote class="diag-quote">«${esc(ticket.description)}»</blockquote>`
    : `<p>Buscás ayuda con: <strong>${esc(categoryLabel(ticket))}</strong>.</p>`;

  return `
    <div class="diag">
      <section class="diag-block">
        <h3 class="diag-title">Lo que entendí</h3>
        ${understood}
        ${ticket.category ? `<p class="dim diag-cat">Categoría: ${esc(categoryLabel(ticket))}${ticket.inferred ? ' (detectada en tu texto)' : ''}</p>` : ''}
      </section>
      <section class="diag-block">
        <h3 class="diag-title">Cómo lo encararía</h3>
        <ol class="plan">${PLANS[key].map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      </section>
      <section class="diag-block diag-wide">
        <h3 class="diag-title">Lo que ya construí parecido</h3>
        <ul class="sol-list">${results.map(solutionCard).join('')}</ul>
        ${stack.length ? `<ul class="kb-stack diag-stack" aria-label="Herramientas usadas en estas soluciones">${stack.map((s) => `<li class="stack-chip">${esc(s)}</li>`).join('')}</ul>` : ''}
      </section>
      ${
        tasks
          ? `<section class="diag-block diag-wide">
        <h3 class="diag-title">Dónde lo hice en el trabajo</h3>
        <ul class="plain-list">${tasks}</ul>
      </section>`
          : ''
      }
    </div>`;
}

function hireCard(): string {
  const current = jobs.find((j) => j.current);
  const past = jobs.filter((j) => !j.current);
  const cv = cvUrl();
  return `
    <div class="diag">
      <section class="diag-block diag-wide hire-card">
        <p class="hire-name">${esc(identity.fullName)}</p>
        <p class="hire-headline">${esc(identity.headline)}</p>
        <dl class="hire-dl">
          ${
            current
              ? `<dt>Hoy</dt><dd>${esc(current.role)} — ${esc(current.company)} <span class="tag t-green">EN CURSO</span></dd>`
              : ''
          }
          <dt>Antes</dt><dd><ul class="plain-list">${past
            .map((j) => `<li>${esc(j.role)} — ${esc(j.company)} <span class="dim">(${esc(j.period)})</span></li>`)
            .join('')}</ul></dd>
          <dt>Formación</dt><dd>${esc(education[0] ?? '')}</dd>
          <dt>Idiomas</dt><dd>${esc(languages.replace(/^Idiomas:\s*/, ''))}</dd>
          <dt>Zona</dt><dd>${esc(identity.location)}</dd>
        </dl>
        <p class="hire-sub">Especialidades</p>
        <ul class="kb-stack">${inventory.map((g) => `<li class="stack-chip">${esc(g.title)}</li>`).join('')}</ul>
        <div class="hire-actions">
          <a class="btn btn-cyan" href="#experiencia" data-scroll="experiencia">Ver historial completo</a>
          ${cv ? `<a class="btn btn-green" href="${cv}" download="${CV_FILENAME}">Descargar CV</a>` : ''}
          ${isFilled(contact.linkedin) ? `<a class="btn btn-ghost" href="${contact.linkedin}" target="_blank" rel="noopener">LinkedIn</a>` : ''}
        </div>
      </section>
    </div>`;
}

function escalateDetail(t: Ticket): EscalateDetail {
  const hire = t.category === 'contratar';
  const subject = hire
    ? `Propuesta laboral · Ticket #${t.number}`
    : `Ticket #${t.number} · ${categoryLabel(t)}`;
  const lines = hire
    ? ['Hola Pedro, vi tu portafolio y me gustaría hablar con vos sobre una propuesta laboral.', '', 'Detalle:', t.description || '(contame más acá)']
    : [
        `Hola Pedro, abrí el ticket #${t.number} en tu mesa de ayuda.`,
        '',
        `Categoría: ${categoryLabel(t)}`,
        `Prioridad: ${PRIORITY_LABEL[t.priority]}`,
        '',
        'Lo que necesito:',
        t.description || '(contame más acá)',
      ];
  return { subject, message: lines.join('\n') };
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

export async function runTicket(ticket: Ticket, hooks: RunHooks): Promise<void> {
  const id = ++runId;
  const win = $<HTMLElement>('#hero-window');
  const formView = $<HTMLElement>('#hero-form-view');
  const view = $<HTMLElement>('#hero-run-view');
  const hire = ticket.category === 'contratar';
  const cat: Category | null = ticket.category && ticket.category !== 'contratar' ? ticket.category : null;
  const results = hire ? [] : ticketResults(projects, cat, ticket.description);
  const norm = normalize(ticket.description);
  const relevant = projects.some((p) => scoreProject(p, cat, norm).relevance > 0);
  const lines = buildLines(ticket, results, relevant);
  const critical = ticket.priority === 'critica';
  const instant = reducedMotion();

  const dateStr = ticket.createdAt.toLocaleString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  win.querySelector('.window-bar .title')!.textContent = `ticket_${ticket.number}.log`;
  win.classList.toggle('is-critical', critical);
  formView.hidden = true;
  view.hidden = false;
  view.innerHTML = `
    <div class="run">
      <div class="run-head">
        <h2 class="run-number" tabindex="-1">TICKET #${ticket.number}</h2>
        <div class="run-meta">
          <span class="tag ${hire ? 't-magenta' : 't-cyan'}">${esc(categoryLabel(ticket))}</span>
          <span class="tag ${critical ? 't-red' : ticket.priority === 'alta' ? 't-orange' : 't-grey'}">Prioridad: ${
            PRIORITY_LABEL[ticket.priority]
          }</span>
          <span class="run-date">${esc(dateStr)}</span>
        </div>
      </div>
      ${statusBar()}
      <div class="run-main">
        <div class="run-agent">${avatar()}</div>
        <div class="log" role="log" aria-live="polite" aria-label="Log del agente"></div>
      </div>
      <div class="run-actions">
        <button class="btn btn-ghost btn-sm run-skip" type="button">Saltar <span class="tri" aria-hidden="true"></span><span class="tri" aria-hidden="true"></span></button>
      </div>
      <div class="resolution" hidden>
        <h3 class="res-title">${hire ? 'Ficha del agente' : 'Diagnóstico'}</h3>
        ${hire ? hireCard() : diagnosis(ticket, results)}
        <div class="res-cta">
          <p>${hire ? '¿Hablamos? Escalá el ticket a Pedro.' : '¿Lo resolvemos? Mandale este ticket a Pedro.'}</p>
          <div class="res-buttons">
            <button class="btn btn-magenta run-escalate" type="button">Enviar este ticket a Pedro</button>
            <button class="btn btn-ghost run-again" type="button">Abrir otro ticket</button>
          </div>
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
  win.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });

  let skipped = instant;
  skipBtn.addEventListener('click', () => {
    skipped = true;
  });

  view.querySelector('.run-again')!.addEventListener('click', () => {
    runId++;
    view.hidden = true;
    view.innerHTML = '';
    formView.hidden = false;
    win.classList.remove('is-critical');
    win.querySelector('.window-bar .title')!.textContent = 'nuevo_ticket.exe';
    hooks.onReset();
    formView.querySelector<HTMLTextAreaElement>('#ticket-desc')?.focus();
  });
  view.querySelector('.run-escalate')!.addEventListener('click', () => {
    document.dispatchEvent(new CustomEvent<EscalateDetail>('ticket:escalate', { detail: escalateDetail(ticket) }));
    scrollToId('contacto');
    window.setTimeout(() => document.querySelector<HTMLInputElement>('#esc-name')?.focus({ preventScroll: true }), 50);
  });
  view.querySelectorAll<HTMLAnchorElement>('[data-scroll]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToId(a.dataset.scroll!);
    }),
  );
  view.querySelectorAll<HTMLButtonElement>('.sol-card').forEach((b) =>
    b.addEventListener('click', () => {
      const p = projects.find((x) => x.id === b.dataset.project);
      if (p) openProjectModal(p, b);
    }),
  );

  const perLine = PRIORITY_DURATION[ticket.priority] / lines.length;

  for (let i = 0; i < lines.length; i++) {
    if (id !== runId) return;
    const line = lines[i]!;
    const row = document.createElement('p');
    row.className = `log-line${line.kind ? ` is-${line.kind}` : ''}`;
    const stamp = `[${timeStr(ticket.createdAt, i)}] `;
    if (line.status) setStatusUI(view, line.status);
    if (skipped) {
      row.textContent = stamp + line.text;
      log.appendChild(row);
      continue;
    }
    // efecto de tipeo: el lector de pantalla recibe la línea completa (el tipeo es aria-hidden)
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    row.append(visual, sr);
    log.appendChild(row);
    const text = stamp + line.text;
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
  log.scrollTop = log.scrollHeight;

  // resolución
  agent.classList.remove('is-typing', 'is-sweating');
  win.classList.remove('is-critical');
  const hadFocus = document.activeElement === skipBtn;
  skipBtn.hidden = true;
  resolution.hidden = false;
  sfx.resolved();
  confetti();
  if (hadFocus) resolution.querySelector<HTMLElement>('.sol-card, .hire-actions a, .run-escalate')?.focus();
}
