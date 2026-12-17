import { describe, expect, it } from 'vitest';
import { CATEGORIES, projects } from '../src/data/projects';
import { contact, isFilled, phoneLink } from '../src/data/contact';
import { inventory, jobs } from '../src/data/experience';
import { buildGmail, buildMailto, buildOutlook } from '../src/ui/escalate';

describe('proyectos', () => {
  // Orden por último push en github.com/VelazPedro (revisado el 17/12/2026), del más reciente al más antiguo.
  const BY_RECENCY = [
    'KB-008', // Portafolio 2026-12-14
    'KB-012', // paginapersonal 2026-12-10
    'KB-013', // nellcstudio 2026-12-05
    'KB-001', // hexagonos-de-babel 2026-11-27
    'KB-006', // BuscadorEnExcel 08-19
    'KB-004', // Botwhatsapp 08-13
    'KB-007', // DetectorManos 08-11
    'KB-003', // ITLeveling 08-09
    'KB-002', // PC_DOCTOR 08-08
    'KB-005', // StudyHUD 08-08
    'KB-009', // CalculadoraMonotributo 08-07
    'KB-010', // PredictorMundial 08-05
    'KB-011', // TrabajoPracticoENUT 05-31
  ];
  it('hay 13 proyectos, ordenados del más reciente al más antiguo', () => {
    expect(projects.map((p) => p.id)).toEqual(BY_RECENCY);
  });
  it('los destacados son exactamente los 4 más recientes', () => {
    expect(projects.filter((p) => p.featured).map((p) => p.id)).toEqual(BY_RECENCY.slice(0, 4));
  });
  it('solo KB-008, KB-012, KB-013, KB-001 y KB-009 tienen demo o descarga', () => {
    const withExtra = projects.filter((p) => p.demo || p.download).map((p) => p.id);
    expect(withExtra).toEqual(['KB-008', 'KB-012', 'KB-013', 'KB-001', 'KB-009']);
  });
  it('el portafolio en grafo apunta a su demo en GitHub Pages', () => {
    expect(projects.find((p) => p.id === 'KB-008')?.demo).toBe('https://velazpedro.github.io/Portafolio/');
  });
  it('Nellcstudio® enlaza su repo y su demo', () => {
    const n = projects.find((p) => p.id === 'KB-013');
    expect(n?.repo).toBe('https://github.com/VelazPedro/nellcstudio');
    expect(n?.demo).toBe('https://nellcstudio.vercel.app');
    expect(n?.categories).toContain('web');
  });
  it('cada categoría de filtro tiene al menos un proyecto', () => {
    for (const c of CATEGORIES) expect(projects.some((p) => p.categories.includes(c))).toBe(true);
  });
  it('hay proyectos destacados para el hero', () => {
    expect(projects.filter((p) => p.featured).length).toBeGreaterThanOrEqual(2);
  });
  it('ningún dato contiene placeholders {{', () => {
    expect(JSON.stringify(projects)).not.toContain('{{');
    expect(JSON.stringify(contact)).not.toContain('{{');
  });
});

describe('experiencia e inventario', () => {
  it('4 puestos, uno solo en curso', () => {
    expect(jobs).toHaveLength(4);
    expect(jobs.filter((j) => j.current)).toHaveLength(1);
  });
  it('Intune y Splunk están en monitoreo y gestión de dispositivos', () => {
    const g = inventory.find((x) => x.title === 'Monitoreo y gestión de dispositivos');
    expect(g?.items).toEqual(expect.arrayContaining(['Microsoft Intune', 'Splunk']));
    expect(inventory.flatMap((x) => x.items)).toContain('Cisco VPN');
  });
  it('solo nombres propios: cada competencia empieza con mayúscula', () => {
    for (const item of inventory.flatMap((g) => g.items)) expect(item[0]).toMatch(/[A-ZÁÉÍÓÚÑ]/);
  });
  it('ninguna competencia aparece dos veces', () => {
    const all = inventory.flatMap((g) => g.items);
    expect(new Set(all).size).toBe(all.length);
  });
  it('sin niveles ni porcentajes', () => {
    expect(JSON.stringify(inventory)).not.toMatch(/%|nivel/i);
  });
});

describe('validación de placeholders', () => {
  it('isFilled rechaza vacíos y placeholders', () => {
    expect(isFilled('')).toBe(false);
    expect(isFilled('   ')).toBe(false);
    expect(isFilled('{{EMAIL}}')).toBe(false);
    expect(isFilled(undefined)).toBe(false);
    expect(isFilled('p.velaz82@gmail.com')).toBe(true);
  });
  it('el teléfono no se muestra con showPhone: false', () => {
    const withPhone = { ...contact, phone: '+54 11 0000-0000', phoneWaLink: 'https://wa.me/5491100000000' };
    expect(phoneLink({ ...withPhone, showPhone: false })).toBeNull();
    expect(phoneLink({ ...withPhone, showPhone: true })).toBe('https://wa.me/5491100000000');
    expect(phoneLink({ ...withPhone, showPhone: true, phone: '' })).toBeNull();
  });
  it('si el teléfono no se muestra, tampoco viaja en el código', () => {
    if (!contact.showPhone) {
      expect(contact.phone).toBe('');
      expect(contact.phoneWaLink).toBe('');
    }
  });
});

describe('envío de correo', () => {
  it('mailto codifica tildes, ñ y saltos de línea', () => {
    const url = buildMailto('p.velaz82@gmail.com', 'Consulta · Diseño', 'Hola, ¿cómo va?\nSoy Ñandú');
    expect(url.startsWith('mailto:p.velaz82@gmail.com?subject=')).toBe(true);
    expect(url).toContain('Dise%C3%B1o');
    expect(url).toContain('%0D%0A');
    expect(decodeURIComponent(url.split('&body=')[1]!)).toBe('Hola, ¿cómo va?\r\nSoy Ñandú');
  });
  it('Gmail y Outlook llevan destinatario, asunto y cuerpo codificados', () => {
    const g = buildGmail('p.velaz82@gmail.com', 'Consulta #1', 'Hola\nÑandú');
    expect(g).toContain('mail.google.com/mail/?view=cm');
    expect(g).toContain('to=p.velaz82%40gmail.com');
    expect(g).toContain('su=Consulta%20%231');
    expect(decodeURIComponent(g.split('&body=')[1]!)).toBe('Hola\nÑandú');
    const o = buildOutlook('p.velaz82@gmail.com', 'Asunto', 'Cuerpo');
    expect(o).toContain('outlook.live.com/mail/0/deeplink/compose?to=p.velaz82%40gmail.com&subject=Asunto&body=Cuerpo');
  });
});

import { CATEGORY_TOOLS, RELATED_TASKS, ASSIGNED_LEVELS } from '../src/data/tickets';
import { newTicketNumber, ticketSolution, ticketSubject } from '../src/ui/ticket';

describe('ticket por categoría', () => {
  it.each(CATEGORIES)('"%s" se resuelve con proyectos de esa categoría', (c) => {
    const s = ticketSolution(c);
    expect(s.projects.length).toBeGreaterThanOrEqual(1);
    expect(s.projects.length).toBeLessThanOrEqual(4);
    expect(s.projects.every((p) => p.categories.includes(c))).toBe(true);
    expect(new Set(s.tools).size).toBe(s.tools.length);
  });
  it('el ticket "web" no ofrece este mismo portafolio y mantiene variedad', () => {
    expect(ticketSolution('web').projects.map((p) => p.id)).toEqual(['KB-008', 'KB-013', 'KB-007', 'KB-005']);
  });
  it('las herramientas por categoría existen en el inventario (nombres propios reales)', () => {
    const inv = inventory.flatMap((g) => g.items);
    for (const tools of Object.values(CATEGORY_TOOLS)) for (const t of tools) expect(inv).toContain(t);
  });
  it('las tareas citadas existen textuales en el CV', () => {
    for (const refs of Object.values(RELATED_TASKS))
      for (const [j, t] of refs) expect(jobs[j]?.tasks[t]).toBeTypeOf('string');
  });
  it('hay variedad de comentarios de asignación', () => {
    expect(new Set(ASSIGNED_LEVELS).size).toBeGreaterThanOrEqual(8);
  });
  it('número y asunto del ticket', () => {
    expect(newTicketNumber(() => 0.0421)).toBe('PD-0421');
    expect(newTicketNumber()).toMatch(/^PD-\d{4}$/);
    const tk = { number: 'PD-0001', category: 'datos' as const, priority: 'media' as const, createdAt: new Date() };
    _setLangForTests('es');
    expect(ticketSubject(tk)).toBe('Ticket #PD-0001 · Datos y análisis');
    _setLangForTests('en');
    expect(ticketSubject(tk)).toBe('Ticket #PD-0001 · Data & analysis');
  });
});

describe('herramientas del ticket', () => {
  it('sin paréntesis ni repetidos', () => {
    for (const c of CATEGORIES) {
      const { tools } = ticketSolution(c);
      expect(tools.some((t) => t.includes('('))).toBe(false);
      expect(new Set(tools).size).toBe(tools.length);
    }
  });
});

import { projectsEn, jobsEn, educationEn, inventoryEn } from '../src/data/en';
import { STRINGS, _setLangForTests, lInv, lp, t } from '../src/i18n';
import { education } from '../src/data/experience';

describe('versión en inglés', () => {
  it('cada proyecto tiene traducción con la misma cantidad de highlights', () => {
    for (const p of projects) {
      const e = projectsEn[p.id];
      expect(e, p.id).toBeDefined();
      expect(e!.highlights.length, p.id).toBe(p.highlights.length);
      for (const i of Object.keys(e!.stack ?? {})) expect(Number(i)).toBeLessThan(p.stack.length);
    }
  });
  it('cada puesto tiene la misma cantidad de tareas en ambos idiomas', () => {
    expect(jobsEn).toHaveLength(jobs.length);
    jobs.forEach((j, i) => expect(jobsEn[i]!.tasks.length).toBe(j.tasks.length));
    expect(educationEn).toHaveLength(education.length);
  });
  it('los grupos del inventario están traducidos', () => {
    for (const g of inventory) expect(inventoryEn[g.title], g.title).toBeDefined();
  });
  it('los dos idiomas tienen las mismas claves y los mismos marcadores', () => {
    const es = STRINGS.es;
    const en = STRINGS.en;
    expect(Object.keys(en).sort()).toEqual(Object.keys(es).sort());
    for (const k of Object.keys(es) as (keyof typeof es)[]) {
      const vars = (s: string): string[] => (s.match(/\{\w+\}/g) ?? []).sort();
      expect(vars(en[k]), k).toEqual(vars(es[k]));
    }
  });
  it('t() reemplaza marcadores y cambia con el idioma', () => {
    _setLangForTests('en');
    expect(t('kbVisible', { n: 3 })).toBe('3 articles shown.');
    expect(lp(projects.find((p) => p.id === 'KB-006')!).name).toBe('File Finder');
    expect(lInv('Español (nativo)')).toBe('Spanish (native)');
    expect(lInv('ServiceNow')).toBe('ServiceNow');
    _setLangForTests('es');
    expect(t('kbVisible', { n: 3 })).toBe('3 artículos visibles.');
    expect(lp(projects.find((p) => p.id === 'KB-006')!).name).toBe('Buscador de Archivos');
    _setLangForTests('en');
  });
  it('las herramientas del ticket no tienen paréntesis en inglés', () => {
    _setLangForTests('en');
    for (const c of CATEGORIES) expect(ticketSolution(c).tools.some((x) => x.includes('('))).toBe(false);
  });
});

describe('seguridad de los datos', () => {
  const urls = [
    ...projects.flatMap((p) => [p.repo, p.demo, p.download?.url].filter((u): u is string => Boolean(u))),
    contact.linkedin,
    contact.github,
  ];
  it('todos los links externos son https a dominios conocidos', () => {
    const allowed = /^https:\/\/((www\.)?github\.com|[a-z0-9-]+\.github\.io|[a-z0-9-]+\.vercel\.app|www\.linkedin\.com)(\/|$)/;
    for (const u of urls) expect(u, u).toMatch(allowed);
  });
  it('ningún texto de datos trae etiquetas HTML', () => {
    const blob = JSON.stringify([projects, projectsEn, jobs, jobsEn, inventory, STRINGS]);
    expect(blob).not.toMatch(/<\s*(script|iframe|img|svg|a)\b|javascript:|on\w+\s*=/i);
  });
});

import { createKonamiDetector } from '../src/konami';

describe('código Konami', () => {
  const SEQ = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  const run = (keys: { key: string; code?: string; repeat?: boolean }[]): number => {
    let hits = 0;
    const onKey = createKonamiDetector(() => hits++);
    keys.forEach(onKey);
    return hits;
  };
  const k = (key: string): { key: string } => ({ key });
  it('la secuencia exacta funciona', () => expect(run(SEQ.map(k))).toBe(1));
  it('funciona con flechas arriba de más al empezar', () => {
    expect(run(['ArrowUp', ...SEQ].map(k))).toBe(1);
    expect(run(['ArrowUp', 'ArrowUp', 'ArrowUp', ...SEQ.slice(2)].map(k))).toBe(1);
  });
  it('funciona con teclas cualquiera antes', () => expect(run(['x', 'ArrowDown', 'Enter', ...SEQ].map(k))).toBe(1));
  it('B y A en mayúscula o con otra distribución de teclado', () => {
    expect(run([...SEQ.slice(0, 8), 'B', 'A'].map(k))).toBe(1);
    expect(run([...SEQ.slice(0, 8).map(k), { key: 'и', code: 'KeyB' }, { key: 'ф', code: 'KeyA' }])).toBe(1);
  });
  it('mantener apretada una tecla no cuenta como varias', () => {
    // la segunda flecha arriba es la misma tecla mantenida: no cuenta, así que falta una
    expect(run([{ key: 'ArrowUp' }, { key: 'ArrowUp', repeat: true }, ...SEQ.slice(2).map(k)])).toBe(0);
  });
  it('una secuencia equivocada no lo activa', () => expect(run([...SEQ.slice(0, 9), 'x'].map(k))).toBe(0));
  it('se puede activar dos veces seguidas', () => expect(run([...SEQ, ...SEQ].map(k))).toBe(2));
});
