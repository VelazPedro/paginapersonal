// Idioma de la página: inglés por defecto, se cambia desde la barra y se recuerda en el navegador.

import {
  categoryLabelsEn,
  categoryShortEn,
  educationEn,
  identityEn,
  inventoryEn,
  jobsEn,
  languagesEn,
  projectsEn,
  ticketsEn,
  volunteeringEn,
} from './data/en';
import { education, identity, jobs, languages, volunteering } from './data/experience';
import type { Job } from './data/experience';
import { CATEGORY_LABELS, CATEGORY_SHORT } from './data/projects';
import type { Category, Project } from './data/projects';
import { ASSIGNED_LEVELS, LOG_JOKES, PRIORITY_LINES } from './data/tickets';

export type Lang = 'en' | 'es';
const STORAGE_KEY = 'pd-lang';

/* ---------- textos de la interfaz ---------- */

const es = {
  htmlLang: 'es-AR',
  docTitle: 'Pedro Ezequiel Velaz — Soporte IT & Desarrollo',
  docDescription:
    'Pedro Ezequiel Velaz — Técnico de Soporte IT bilingüe y estudiante de Ingeniería en Informática (UNLaM). Proyectos, experiencia y competencias en una mesa de ayuda pixel art.',
  skip: 'Saltar al contenido',
  langButton: 'EN',
  langButtonAria: 'View in English',
  // barra
  logoAria: 'PEDRO//DESK, ir al inicio',
  ledOnline: 'AGENTE EN LÍNEA',
  ledIncident: 'INCIDENTE MAYOR',
  ledAria: 'Estado del agente: en línea',
  ledAriaIncident: 'Estado: incidente mayor',
  navLabel: 'Accesos directos',
  navTicket: 'Ticket',
  navProjects: 'Proyectos',
  navExperience: 'Experiencia',
  navInventory: 'Inventario',
  navContact: 'Contacto',
  navCv: 'CV',
  menuMore: 'Más accesos',
  menuTicket: 'Abrir un ticket',
  soundOff: 'Sonido apagado. Activar sonido',
  soundOn: 'Sonido activado. Apagar sonido',
  // hero
  heroFile: 'agente_pedro.exe',
  ticketFile: 'nuevo_ticket.exe',
  avatarAria: 'Avatar pixel del agente Pedro',
  heroRole: 'Técnico de Soporte IT bilingüe · Estudiante de Ingeniería en Informática',
  heroGreet:
    'Hola, soy Pedro. Hago soporte onsite para NYU: servidores, redes y tickets en inglés. Aparte programo mis propias herramientas, como un diagnóstico de Windows con 91 post-its o un bot de WhatsApp.',
  heroMeta: 'Soporte IT onsite para NYU · Ing. en Informática (UNLaM) · Inglés/Español · Buenos Aires, Argentina',
  factNow: 'Hoy',
  factBefore: 'Antes',
  factStudies: 'Estudia',
  factLanguages: 'Idiomas',
  factBase: 'Base',
  languagesShort: 'Español nativo · Inglés B2 (FCE)',
  btnTicket: 'Abrir un ticket',
  btnProjects: 'Ver proyectos',
  btnExperience: 'Experiencia',
  btnSkills: 'Competencias',
  btnCv: 'Descargar CV',
  btnContact: 'Contacto',
  featured: 'Proyectos destacados',
  viewArticle: 'Ver artículo',
  tagOngoing: 'EN CURSO',
  tagClosed: 'CERRADO',
  // ticket
  ticketTitle: 'MESA DE AYUDA',
  ticketIntro: 'Pedí un ticket de cualquier tipo. Ya resolví alguno parecido: el agente lo busca y te muestra cómo.',
  ticketType: 'Tipo de pedido',
  ticketPriority: 'Prioridad',
  prioBaja: 'Baja',
  prioMedia: 'Media',
  prioAlta: 'Alta',
  prioCritica: 'Crítica',
  openTicket: 'ABRIR TICKET',
  hintEmpty: 'Elegí un tipo de pedido. Hasta los tickets tienen requisitos.',
  hintReady: 'Listo para abrir.',
  priorityTag: 'Prioridad: {p}',
  stOpen: 'Abierto',
  stAssigned: 'Asignado',
  stProgress: 'En curso',
  stResolved: 'Resuelto',
  statusAria: 'Estado del ticket',
  logAria: 'Log del agente',
  skipRun: 'Saltar',
  resolved: 'Ticket resuelto',
  resIn: 'Ya lo resolví en',
  resTools: 'Con estas herramientas',
  resWork: 'Y en el trabajo',
  resCta: '¿Necesitás algo así? Escalá el ticket a Pedro.',
  resEscalate: 'Enviar este ticket a Pedro',
  resAgain: 'Abrir otro ticket',
  logReceived: 'Ticket recibido. Categoría: {cat}.',
  logAssigned: 'Asignado a: Pedro ({level}).',
  logSearching1: 'Buscando tickets resueltos de este tipo… 1 encontrado.',
  logSearchingN: 'Buscando tickets resueltos de este tipo… {n} encontrados.',
  logReused: 'Solución reutilizada: {name}.',
  logResolved: 'Estado: RESUELTO.',
  escMsgIntro: 'Hola Pedro, abrí el ticket #{num} ({cat}) en tu portafolio.',
  escMsgNeed: 'Necesito algo parecido:',
  // base de conocimiento
  kbTitle: 'BASE DE CONOCIMIENTO',
  kbIntro:
    'Los {n} repositorios públicos de mi GitHub, archivados como artículos de soporte. Filtrá por tipo de problema o abrí uno para ver cómo está hecho.',
  kbGraph: '¿Querés explorarlo todo? Abrí el grafo',
  kbFilter: 'Filtrar por categoría',
  kbAll: 'Todos',
  kbFeatured: 'Destacado',
  kbStack: 'Stack',
  kbCats: 'Categorías',
  kbOpen: 'Abrir artículo',
  kbVisible: '{n} artículos visibles.',
  kbEmpty: 'Sin resultados. Pero el agente toma pedidos.',
  kbEmptyLink: 'Ir a Contacto',
  close: 'Cerrar',
  highlights: 'Highlights',
  viewCode: 'Ver código',
  viewDemo: 'Ver demo',
  // historial
  shiftTitle: 'HISTORIAL DEL AGENTE',
  shiftList: 'Experiencia laboral, más reciente primero',
  shiftProfileFile: 'perfil_agente.txt',
  eduFile: 'formacion.txt',
  offFile: 'fuera_del_horario.txt',
  education: 'FORMACIÓN',
  offHours: 'FUERA DEL HORARIO',
  // inventario
  invTitle: 'INVENTARIO DEL AGENTE',
  invFile: 'inventario.exe',
  // contacto
  escTitle: 'ESCALAR A HUMANO',
  escFile: 'escalamiento.exe',
  escLead: 'Escribime directo: lo leo yo, no un bot.',
  escName: 'Nombre',
  escSubject: 'Asunto',
  escMessage: 'Mensaje',
  escPrepare: 'PREPARAR ENVÍO',
  escReady: 'Tu mensaje está listo. ¿Con qué lo mandás?',
  escMailApp: 'App de correo',
  escCopyMsg: 'Copiar mensaje',
  escNote:
    'Se abre tu correo con todo completo: nada se envía a un servidor. Si "App de correo" no abre nada, tu compu no tiene un programa de correo configurado: usá Gmail, Outlook o copiá el mensaje.',
  escDirect: 'Canales directos',
  copy: 'Copiar',
  copied: '¡Copiado!',
  copiedEmail: '¡Copiado al portapapeles! (sin ctrl+c manual, de nada)',
  copyFail: 'No se pudo copiar. Seleccionalo a mano.',
  copiedMsg: '¡Mensaje copiado! Pegalo en tu correo y mandalo a {email}',
  errName: 'Falta tu nombre.',
  errMsg: 'Falta el mensaje.',
  defaultSubject: 'Contacto desde PEDRO//DESK',
  copyTo: 'Para',
  copySubject: 'Asunto',
  // varios
  footer: 'PEDRO//DESK v1.0 · Hecho a mano en Buenos Aires · Uptime: estable',
  mateBreak: 'pausa activa',
  splashSub: 'Pedro Velaz · Técnico de Soporte IT bilingüe · Estudiante de Ingeniería en Informática',
  splashEnter: 'ENTRAR',
  splashHint: 'o presioná',
  splashLang: 'English',
  splashLangAria: 'View in English',
  monitorStatus: '> EN LINEA',
  boot1: 'PEDRO//DESK BIOS v1.0',
  boot2: 'Chequeando memoria ......... OK',
  boot3: 'Auriculares ................ OK',
  boot4: 'Mate ................... CEBADO',
  boot5: 'Cargando agente: Pedro Velaz  OK',
  boot6: 'Mesa de ayuda ......... EN LÍNEA',
  notFound: 'Error 404: este ticket se perdió en la cola.',
  notFoundBack: 'Volver a la mesa de ayuda',
};

export type Key = keyof typeof es;

const en: Record<Key, string> = {
  htmlLang: 'en',
  docTitle: 'Pedro Ezequiel Velaz — IT Support & Development',
  docDescription:
    'Pedro Ezequiel Velaz — Bilingual IT Support Technician and Computer Engineering student (UNLaM). Projects, experience and skills in a pixel art help desk.',
  skip: 'Skip to content',
  langButton: 'ES',
  langButtonAria: 'Ver en español',
  logoAria: 'PEDRO//DESK, go to top',
  ledOnline: 'AGENT ONLINE',
  ledIncident: 'MAJOR INCIDENT',
  ledAria: 'Agent status: online',
  ledAriaIncident: 'Status: major incident',
  navLabel: 'Shortcuts',
  navTicket: 'Ticket',
  navProjects: 'Projects',
  navExperience: 'Experience',
  navInventory: 'Inventory',
  navContact: 'Contact',
  navCv: 'CV',
  menuMore: 'More links',
  menuTicket: 'Open a ticket',
  soundOff: 'Sound off. Turn sound on',
  soundOn: 'Sound on. Turn sound off',
  heroFile: 'agent_pedro.exe',
  ticketFile: 'new_ticket.exe',
  avatarAria: 'Pixel avatar of agent Pedro',
  heroRole: 'Bilingual IT Support Technician · Computer Engineering student',
  heroGreet:
    "Hi, I'm Pedro. I do onsite support for NYU: servers, networks and tickets in English. On the side I build my own tools, like a Windows diagnostics dashboard with 91 sticky notes or a WhatsApp bot.",
  heroMeta: 'Onsite IT support for NYU · Computer Engineering (UNLaM) · English/Spanish · Buenos Aires, Argentina',
  factNow: 'Now',
  factBefore: 'Before',
  factStudies: 'Studying',
  factLanguages: 'Languages',
  factBase: 'Based in',
  languagesShort: 'Spanish (native) · English B2 (FCE)',
  btnTicket: 'Open a ticket',
  btnProjects: 'See projects',
  btnExperience: 'Experience',
  btnSkills: 'Skills',
  btnCv: 'Download CV',
  btnContact: 'Contact',
  featured: 'Featured projects',
  viewArticle: 'View article',
  tagOngoing: 'ONGOING',
  tagClosed: 'CLOSED',
  ticketTitle: 'HELP DESK',
  ticketIntro: "Request a ticket of any kind. I've already solved something similar: the agent finds it and shows you how.",
  ticketType: 'Request type',
  ticketPriority: 'Priority',
  prioBaja: 'Low',
  prioMedia: 'Medium',
  prioAlta: 'High',
  prioCritica: 'Critical',
  openTicket: 'OPEN TICKET',
  hintEmpty: 'Pick a request type. Even tickets have requirements.',
  hintReady: 'Ready to open.',
  priorityTag: 'Priority: {p}',
  stOpen: 'Open',
  stAssigned: 'Assigned',
  stProgress: 'In progress',
  stResolved: 'Resolved',
  statusAria: 'Ticket status',
  logAria: 'Agent log',
  skipRun: 'Skip',
  resolved: 'Ticket resolved',
  resIn: 'Already solved in',
  resTools: 'With these tools',
  resWork: 'And at work',
  resCta: 'Need something like this? Escalate the ticket to Pedro.',
  resEscalate: 'Send this ticket to Pedro',
  resAgain: 'Open another ticket',
  logReceived: 'Ticket received. Category: {cat}.',
  logAssigned: 'Assigned to: Pedro ({level}).',
  logSearching1: 'Searching resolved tickets of this type… 1 found.',
  logSearchingN: 'Searching resolved tickets of this type… {n} found.',
  logReused: 'Reused solution: {name}.',
  logResolved: 'Status: RESOLVED.',
  escMsgIntro: 'Hi Pedro, I opened ticket #{num} ({cat}) on your portfolio.',
  escMsgNeed: 'I need something similar:',
  kbTitle: 'KNOWLEDGE BASE',
  kbIntro:
    "The {n} public repositories on my GitHub, filed as support articles. Filter by type of problem or open one to see how it's built.",
  kbGraph: 'Want to explore everything? Open the graph',
  kbFilter: 'Filter by category',
  kbAll: 'All',
  kbFeatured: 'Featured',
  kbStack: 'Stack',
  kbCats: 'Categories',
  kbOpen: 'Open article',
  kbVisible: '{n} articles shown.',
  kbEmpty: 'No results. But the agent takes requests.',
  kbEmptyLink: 'Go to Contact',
  close: 'Close',
  highlights: 'Highlights',
  viewCode: 'View code',
  viewDemo: 'View demo',
  shiftTitle: 'AGENT HISTORY',
  shiftList: 'Work experience, most recent first',
  shiftProfileFile: 'agent_profile.txt',
  eduFile: 'education.txt',
  offFile: 'off_the_clock.txt',
  education: 'EDUCATION',
  offHours: 'OFF THE CLOCK',
  invTitle: 'AGENT INVENTORY',
  invFile: 'inventory.exe',
  escTitle: 'ESCALATE TO A HUMAN',
  escFile: 'escalation.exe',
  escLead: 'Write to me directly: I read it myself, not a bot.',
  escName: 'Name',
  escSubject: 'Subject',
  escMessage: 'Message',
  escPrepare: 'PREPARE EMAIL',
  escReady: 'Your message is ready. How do you want to send it?',
  escMailApp: 'Mail app',
  escCopyMsg: 'Copy message',
  escNote:
    "Your email opens with everything filled in: nothing is sent to a server. If \"Mail app\" doesn't open anything, your computer has no email program set up: use Gmail, Outlook or copy the message.",
  escDirect: 'Direct channels',
  copy: 'Copy',
  copied: 'Copied!',
  copiedEmail: "Copied to clipboard! (no manual Ctrl+C, you're welcome)",
  copyFail: "Couldn't copy. Select it by hand.",
  copiedMsg: 'Message copied! Paste it into your email and send it to {email}',
  errName: 'Your name is missing.',
  errMsg: 'The message is missing.',
  defaultSubject: 'Contact from PEDRO//DESK',
  copyTo: 'To',
  copySubject: 'Subject',
  footer: 'PEDRO//DESK v1.0 · Handmade in Buenos Aires · Uptime: stable',
  mateBreak: 'mate break',
  splashSub: 'Pedro Velaz · Bilingual IT Support Technician · Computer Engineering student',
  splashEnter: 'ENTER',
  splashHint: 'or press',
  splashLang: 'Español',
  splashLangAria: 'Ver en español',
  monitorStatus: '> ONLINE',
  boot1: 'PEDRO//DESK BIOS v1.0',
  boot2: 'Checking memory ........... OK',
  boot3: 'Headset ................... OK',
  boot4: 'Mate ................... BREWED',
  boot5: 'Loading agent: Pedro Velaz  OK',
  boot6: 'Help desk ............. ONLINE',
  notFound: 'Error 404: this ticket got lost in the queue.',
  notFoundBack: 'Back to the help desk',
};

export const STRINGS: Record<Lang, Record<Key, string>> = { es, en };

/* ---------- estado ---------- */

function initialLang(): Lang {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'es' || v === 'en') return v;
  } catch {
    /* sin almacenamiento disponible: usar el default */
  }
  return 'en';
}

let lang: Lang = typeof window === 'undefined' ? 'en' : initialLang();

export const getLang = (): Lang => lang;

export function setLang(next: Lang): void {
  if (next === lang) return;
  lang = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* no se pudo guardar: igual cambia en esta visita */
  }
  applyDocumentLang();
  document.dispatchEvent(new CustomEvent<Lang>('lang:change', { detail: next }));
}

/** solo para tests */
export function _setLangForTests(next: Lang): void {
  lang = next;
}

export function applyDocumentLang(): void {
  document.documentElement.lang = t('htmlLang');
  document.title = t('docTitle');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('docDescription'));
}

export function t(key: Key, vars: Record<string, string | number> = {}): string {
  return STRINGS[lang][key].replace(/\{(\w+)\}/g, (_m, k: string) => String(vars[k] ?? `{${k}}`));
}

/* ---------- datos localizados ---------- */

export interface LocalProject {
  name: string;
  pitch: string;
  description: string;
  highlights: string[];
  stack: string[];
  downloadLabel?: string;
}

export function lp(p: Project): LocalProject {
  if (lang === 'es')
    return {
      name: p.name,
      pitch: p.pitch,
      description: p.description,
      highlights: p.highlights,
      stack: p.stack,
      downloadLabel: p.download?.label,
    };
  const e = projectsEn[p.id];
  if (!e) throw new Error(`Falta la traducción de ${p.id}`);
  return {
    name: e.name ?? p.name,
    pitch: e.pitch,
    description: e.description,
    highlights: e.highlights,
    stack: p.stack.map((s, i) => e.stack?.[i] ?? s),
    downloadLabel: e.downloadLabel ?? p.download?.label,
  };
}

export const catLabel = (c: Category): string => (lang === 'es' ? CATEGORY_LABELS[c] : categoryLabelsEn[c]);
export const catShort = (c: Category): string => (lang === 'es' ? CATEGORY_SHORT[c] : categoryShortEn[c]);

export function lj(index: number): Job {
  const j = jobs[index]!;
  if (lang === 'es') return j;
  const e = jobsEn[index]!;
  return { ...j, role: e.role, company: e.company ?? j.company, period: e.period, note: e.note, tasks: e.tasks };
}

export const localJobs = (): Job[] => jobs.map((_j, i) => lj(i));

export const lIdentity = (): { headline: string; location: string; profile: string } =>
  lang === 'es' ? identity : identityEn;
export const lEducation = (): string[] => (lang === 'es' ? education : educationEn);
export const lLanguages = (): string => (lang === 'es' ? languages : languagesEn);
export const lVolunteering = (): { title: string; org: string; period: string; text: string } =>
  lang === 'es' ? volunteering : { ...volunteering, ...volunteeringEn };
/** grupos e ítems del inventario: los nombres propios quedan igual */
export const lInv = (s: string): string => (lang === 'es' ? s : (inventoryEn[s] ?? s));

export const lTickets = (): {
  levels: string[];
  jokes: string[];
  priority: Record<'baja' | 'media' | 'alta' | 'critica', string[]>;
} => (lang === 'es' ? { levels: ASSIGNED_LEVELS, jokes: LOG_JOKES, priority: PRIORITY_LINES } : ticketsEn);
