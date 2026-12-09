import { describe, expect, it } from 'vitest';
import { CATEGORIES, projects } from '../src/data/projects';
import { hasKeyword, matchProjects, normalize } from '../src/matcher';
import { contact, isFilled, phoneLink } from '../src/data/contact';

describe('normalize', () => {
  it('pasa a minúsculas y saca tildes', () => {
    expect(normalize('Diagnóstico de PC LENTA!')).toBe('diagnostico de pc lenta');
  });
});

describe('hasKeyword', () => {
  it('no matchea letras sueltas dentro de otras palabras', () => {
    expect(hasKeyword(normalize('necesito una calculadora'), 'c')).toBe(false);
  });
  it('acepta plurales simples', () => {
    expect(hasKeyword(normalize('quiero juegos'), 'juego')).toBe(true);
  });
  it('matchea frases', () => {
    expect(hasKeyword(normalize('una mesa de ayuda gamificada'), 'mesa de ayuda')).toBe(true);
  });
});

describe('matchProjects', () => {
  it.each(CATEGORIES)('la categoría %s devuelve entre 2 y 4 proyectos', (cat) => {
    const r = matchProjects(projects, cat, '');
    expect(r.length).toBeGreaterThanOrEqual(2);
    expect(r.length).toBeLessThanOrEqual(4);
  });

  it('"pc lenta" trae PC Doctor primero', () => {
    expect(matchProjects(projects, null, 'Mi PC anda lenta')[0]?.name).toBe('PC Doctor');
  });

  it('"juego" trae Hexágonos de Babel primero', () => {
    expect(matchProjects(projects, null, 'quiero un juego')[0]?.name).toBe('Hexágonos de Babel');
  });

  it('"excel" trae Buscador de Archivos', () => {
    const r = matchProjects(projects, null, 'busco cosas en un Excel');
    expect(r[0]?.name).toBe('Buscador de Archivos');
  });

  it('sin categoría ni texto útil devuelve los destacados', () => {
    const r = matchProjects(projects, null, 'hola qué tal');
    expect(r.every((p) => p.featured)).toBe(true);
    expect(r.length).toBeGreaterThanOrEqual(2);
  });

  it('nunca devuelve duplicados', () => {
    for (const cat of CATEGORIES) {
      const r = matchProjects(projects, cat, 'pc juego excel whatsapp');
      expect(new Set(r).size).toBe(r.length);
    }
  });
});

describe('datos', () => {
  it('hay 11 proyectos, sin nellcstudio', () => {
    expect(projects).toHaveLength(11);
    expect(JSON.stringify(projects).toLowerCase()).not.toContain('nellc');
  });
  it('solo KB-001, KB-008 y KB-009 tienen demo o descarga', () => {
    const withExtra = projects.filter((p) => p.demo || p.download).map((p) => p.id);
    expect(withExtra).toEqual(['KB-001', 'KB-008', 'KB-009']);
  });
  it('ningún dato contiene placeholders {{', () => {
    expect(JSON.stringify(projects)).not.toContain('{{');
    expect(JSON.stringify(contact)).not.toContain('{{');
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
    // número de ejemplo: el real no se guarda en el código (ver src/data/contact.ts)
    const withPhone = { ...contact, phone: '+54 9 11 0000-0000', phoneWaLink: 'https://wa.me/5491100000000' };
    expect(phoneLink({ ...withPhone, showPhone: false })).toBeNull();
    expect(phoneLink({ ...withPhone, showPhone: true })).toBe('https://wa.me/5491100000000');
    expect(phoneLink({ ...withPhone, showPhone: true, phone: '' })).toBeNull();
  });
});

import { buildMailto } from '../src/ui/escalate';

describe('mailto', () => {
  it('codifica tildes, ñ y saltos de línea', () => {
    const url = buildMailto('p.velaz82@gmail.com', 'Ticket #PD-0001 · Diseño', 'Hola, ¿cómo va?\nSoy Ñandú');
    expect(url.startsWith('mailto:p.velaz82@gmail.com?subject=')).toBe(true);
    expect(url).toContain('Dise%C3%B1o');
    expect(url).toContain('%0D%0A');
    expect(url).toContain('%C3%91and%C3%BA');
    expect(decodeURIComponent(url.split('&body=')[1]!)).toBe('Hola, ¿cómo va?\r\nSoy Ñandú');
  });
});

import { inferCategory } from '../src/matcher';
import { buildGmail, buildOutlook } from '../src/ui/escalate';
import { ASSIGNED_LEVELS, PLANS, RELATED_TASKS } from '../src/data/pitch';
import { jobs } from '../src/data/experience';

describe('inferCategory', () => {
  it.each([
    ['Mi PC anda lenta', 'soporte'],
    ['necesito automatizar una tarea que hago a mano en excel', 'automatizar'],
    ['Busco contratar un técnico para mi equipo', 'contratar'],
    ['quiero un juego con pixel art', 'juego'],
    ['quiero sacar estadísticas de una base de datos SQL', 'datos'],
    ['necesito una página web interactiva', 'web'],
  ])('"%s" → %s', (text, expected) => {
    expect(inferCategory(text, projects)).toBe(expected);
  });
  it('sin señales devuelve null', () => {
    expect(inferCategory('hola qué tal', projects)).toBeNull();
    expect(inferCategory('', projects)).toBeNull();
  });
});

describe('diagnóstico', () => {
  it('cada categoría tiene un plan de 3 pasos', () => {
    for (const steps of Object.values(PLANS)) expect(steps).toHaveLength(3);
  });
  it('la experiencia relacionada apunta a tareas reales del CV', () => {
    for (const refs of Object.values(RELATED_TASKS))
      for (const [j, t] of refs) expect(jobs[j]?.tasks[t]).toBeTypeOf('string');
  });
  it('hay variedad de comentarios de asignación', () => {
    expect(new Set(ASSIGNED_LEVELS).size).toBeGreaterThanOrEqual(8);
  });
});

describe('opciones de envío', () => {
  it('Gmail y Outlook llevan destinatario, asunto y cuerpo codificados', () => {
    const g = buildGmail('p.velaz82@gmail.com', 'Ticket #PD-0001 · Diseño', 'Hola\nÑandú');
    expect(g).toContain('mail.google.com/mail/?view=cm');
    expect(g).toContain('to=p.velaz82%40gmail.com');
    expect(g).toContain('su=Ticket%20%23PD-0001');
    expect(decodeURIComponent(g.split('&body=')[1]!)).toBe('Hola\nÑandú');
    const o = buildOutlook('p.velaz82@gmail.com', 'Asunto', 'Cuerpo');
    expect(o).toContain('outlook.live.com/mail/0/deeplink/compose?to=p.velaz82%40gmail.com&subject=Asunto&body=Cuerpo');
  });
});

import { ticketResults } from '../src/matcher';

describe('ticketResults', () => {
  it('un texto que describe un proyecto lo trae primero aunque la categoría sea otra', () => {
    const r = ticketResults(projects, 'datos', 'tengo un excel con miles de archivos y no encuentro nada');
    expect(r[0]?.name).toBe('Buscador de Archivos');
    expect(r.length).toBeLessThanOrEqual(4);
    expect(new Set(r).size).toBe(r.length);
  });
  it('sin texto se comporta como matchProjects', () => {
    expect(ticketResults(projects, 'juego', '')).toEqual(matchProjects(projects, 'juego', ''));
  });
});
