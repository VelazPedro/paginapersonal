// Textos del diagnóstico del ticket. Los planes describen CÓMO encararía Pedro cada tipo de problema
// (método de trabajo), sin inventar logros, clientes, plazos ni cifras.
// La experiencia relacionada se toma textual del CV (src/data/experience.ts) por índice.

import type { Category } from './projects';

export type TicketCategory = Category | 'contratar';

/** Palabras que ayudan a adivinar la categoría desde el texto libre (normalizadas: minúsculas, sin tildes). */
export const CATEGORY_HINTS: Record<TicketCategory, string[]> = {
  automatizar: ['automatizar', 'automatico', 'automatica', 'repetitivo', 'repetitiva', 'tarea', 'bot', 'script', 'recordatorio', 'whatsapp', 'mano', 'manual', 'ahorrar tiempo', 'todos los dias'],
  escritorio: ['app', 'aplicacion', 'programa', 'escritorio', 'exe', 'ventana', 'instalable', 'portable'],
  juego: ['juego', 'jugar', 'videojuego', 'gamificar', 'gamificacion', 'pixel', 'rpg', 'niveles'],
  datos: ['datos', 'analisis', 'analizar', 'estadistica', 'reporte', 'informe', 'sql', 'base de datos', 'prediccion', 'calcular', 'calculadora', 'impuestos', 'monotributo', 'planilla', 'excel'],
  soporte: ['pc', 'compu', 'computadora', 'notebook', 'lenta', 'lento', 'red', 'wifi', 'internet', 'servidor', 'impresora', 'soporte', 'falla', 'anda mal', 'no anda', 'no funciona', 'virus', 'hardware', 'windows', 'mesa de ayuda', 'ticket', 'tickets', 'usuarios'],
  web: ['web', 'pagina', 'sitio', 'landing', 'interactivo', 'navegador', 'camara', 'online'],
  contratar: ['contratar', 'contratarte', 'contrato', 'trabajo', 'empleo', 'puesto', 'vacante', 'cv', 'curriculum', 'entrevista', 'reclutador', 'reclutadora', 'recruiter', 'rrhh', 'busqueda laboral', 'postulacion', 'sumarte', 'equipo', 'hire'],
};

export const PLANS: Record<Category | 'general', string[]> = {
  automatizar: [
    'Me mostrás la tarea mientras la hacés: qué se repite, con qué archivos y cada cuánto.',
    'La paso a un programa que la hace solo y pide confirmación antes de tocar algo que no se puede deshacer, como los post-its ámbar de PC Doctor.',
    'Te queda un ejecutable con instrucciones, para que no dependas de mí.',
  ],
  escritorio: [
    'Arrancamos por cómo la usarías: qué buscás, qué apretás y qué tiene que pasar.',
    'La empaqueto como .exe portable, como IT Leveling y el Buscador de Archivos.',
    'La pruebo con tus datos reales y ajusto los atajos de teclado.',
  ],
  juego: [
    'Me contás la idea y a qué juego te gustaría que se pareciera.',
    'Hago un prototipo jugable chico antes de dibujar nada.',
    'Recién ahí sumo pixel art, sonido y contenido.',
  ],
  datos: [
    'Me pasás los datos como estén: un Excel, una base SQL o una página web.',
    'Los limpio y armo el cálculo con la lógica a la vista, para que la puedas revisar.',
    'Te entrego algo que se usa: una tabla, una calculadora o un buscador.',
  ],
  soporte: [
    'Primero pregunto qué cambió y desde cuándo.',
    'Pruebo de lo menos invasivo a lo más invasivo, y hago respaldo antes de tocar.',
    'Te dejo anotado qué pasó y qué hice, como en un ticket de ServiceNow.',
  ],
  web: [
    'Definimos qué tiene que mostrar y quién la va a abrir.',
    'La hago estática, para que abra rápido en el celular.',
    'Te la dejo publicada en Vercel o GitHub Pages, como el portafolio en grafo y la calculadora de monotributo.',
  ],
  general: [
    'Leo el ticket y te pregunto lo que falte.',
    'Te digo cómo lo haría y qué necesito de tu lado.',
    'Si no es algo que sepa hacer, te lo digo.',
  ],
};

/** [índice de puesto en jobs, índice de tarea] — texto textual del CV */
export const RELATED_TASKS: Record<Category | 'general', [number, number][]> = {
  soporte: [
    [0, 4],
    [0, 1],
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
  general: [
    [0, 0],
    [1, 0],
  ],
};

/** "Asignado a: Pedro (…)" — rotan al azar. Chistes, sin datos falsos. */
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
  'Limpiando la caché mental.',
  'Reiniciando el router, por las dudas.',
  'Consultando con el patito de goma.',
  'Nivel de pánico: bajo control.',
  'Ningún servidor salió herido en este ticket.',
  'Buscando tickets duplicados… ninguno.',
  'Cebando un mate mientras compila.',
  'Documentando el procedimiento (sí, de verdad).',
  'Pidiendo permisos de administrador… concedidos.',
  'Revisando el visor de eventos. Todo en orden.',
  'Ajustando los auriculares.',
  'Leyendo el ticket dos veces, por las dudas.',
];

export const PRIORITY_LINES: Record<'baja' | 'media' | 'alta' | 'critica', string[]> = {
  baja: ['Prioridad baja: hay tiempo para otro mate.', 'Sin apuro. Trabajando prolijo.'],
  media: ['Prioridad media: ritmo de oficina.', 'Todo bajo control.'],
  alta: ['Prioridad alta: acelerando.', 'Dejando el mate a un costado.'],
  critica: ['¡PRIORIDAD CRÍTICA! Respirando hondo…', 'Modo incidente: tipeando con las dos manos.'],
};
