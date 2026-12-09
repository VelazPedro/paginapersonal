// Datos del ticket por categoría. Todo sale de los proyectos, del inventario y del CV:
// las herramientas tienen que existir en el inventario y las tareas se citan textuales por índice.

import type { Category } from './projects';

/** Herramientas del inventario que van con cada tipo de pedido (además del stack de los proyectos). */
export const CATEGORY_TOOLS: Record<Category, string[]> = {
  automatizar: ['PowerShell', 'Python', 'TypeScript'],
  escritorio: ['TypeScript', 'Python', 'Windows 10/11'],
  juego: [],
  datos: ['SQL Server', 'Excel', 'Python', 'C'],
  soporte: [
    'ServiceNow',
    'Microsoft Intune',
    'HCL BigFix',
    'Windows Autopilot',
    'Splunk',
    'Ubiquiti UniFi',
    'Cisco VPN',
    'Microsoft Entra ID',
    'TeamViewer',
  ],
  web: ['TypeScript', 'JavaScript'],
};

/** [índice de puesto en jobs, índice de tarea]: texto textual del CV. */
export const RELATED_TASKS: Record<Category, [number, number][]> = {
  soporte: [
    [0, 4],
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 1],
  ],
  automatizar: [
    [1, 2],
    [2, 1],
  ],
  datos: [
    [2, 1],
    [1, 2],
  ],
  escritorio: [[1, 2]],
  juego: [],
  web: [],
};

/** "Asignado a: Pedro (…)": rotan al azar. Chistes, sin datos falsos. */
export const ASSIGNED_LEVELS = [
  'nivel: estudiante crónico de ingeniería',
  'nivel: auriculares puestos y mate al lado',
  'nivel: reinicia antes de preguntar',
  'nivel: bilingüe en inglés, español y TypeScript',
  'nivel: amigo personal de los servidores',
  'nivel: scout, siempre listo',
  'nivel: cazador de tickets',
  'nivel: documenta lo que hace (de verdad)',
  'nivel: modo concentración activado',
  'nivel: le habla al patito de goma',
  'nivel: soporte onsite, ahora online',
];

export const LOG_JOKES = [
  '¿Probaste apagarlo y prenderlo? Yo sí.',
  'Cerrando el ticket antes del SLA.',
  'Sin escalamientos necesarios.',
  'Verificando que el cable esté enchufado… OK.',
  'Reiniciando el router, por las dudas.',
  'Consultando con el patito de goma.',
  'Ningún servidor salió herido en este ticket.',
  'Buscando tickets duplicados… ninguno.',
  'Cebando un mate mientras compila.',
  'Pidiendo permisos de administrador… concedidos.',
  'Revisando el visor de eventos. Todo en orden.',
  'Ajustando los auriculares.',
];

export const PRIORITY_LINES: Record<'baja' | 'media' | 'alta' | 'critica', string[]> = {
  baja: ['Prioridad baja: hay tiempo para otro mate.', 'Sin apuro. Trabajando prolijo.'],
  media: ['Prioridad media: ritmo de oficina.', 'Todo bajo control.'],
  alta: ['Prioridad alta: acelerando.', 'Dejando el mate a un costado.'],
  critica: ['Prioridad crítica. Respirando hondo…', 'Modo incidente: tipeando con las dos manos.'],
};
