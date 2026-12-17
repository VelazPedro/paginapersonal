// Fuente: github.com/VelazPedro (repos públicos, revisados el 17/12/2026).
// No agregar datos que no estén en el documento de especificación.

export type Category = 'automatizar' | 'escritorio' | 'juego' | 'datos' | 'soporte' | 'web';

export const CATEGORY_LABELS: Record<Category, string> = {
  automatizar: 'Automatizar una tarea',
  escritorio: 'Una app de escritorio',
  juego: 'Un juego',
  datos: 'Datos y análisis',
  soporte: 'Soporte e infraestructura',
  web: 'Algo web e interactivo',
};

export const CATEGORY_SHORT: Record<Category, string> = {
  automatizar: 'Automatizar',
  escritorio: 'Escritorio',
  juego: 'Juego',
  datos: 'Datos',
  soporte: 'Soporte',
  web: 'Web',
};

export const CATEGORIES: Category[] = ['automatizar', 'escritorio', 'juego', 'datos', 'soporte', 'web'];

export interface Project {
  id: string; // KB-001…
  name: string;
  repo: string;
  demo?: string;
  download?: { url: string; label: string };
  stack: string[];
  categories: Category[];
  keywords: string[];
  pitch: string;
  description: string;
  highlights: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'KB-008',
    name: 'Portafolio en grafo',
    repo: 'https://github.com/VelazPedro/Portafolio',
    demo: 'https://velazpedro.github.io/Portafolio/',
    stack: ['TypeScript', 'React 18', 'Vite', 'Tailwind CSS', 'Zod', 'Vitest'],
    categories: ['web', 'datos'],
    keywords: ['grafo', 'portafolio', 'github', 'nodos', 'visualizacion', 'pipeline'],
    pitch: 'Los repositorios de Pedro como un grafo de nodos conectados.',
    description:
      'Un portafolio interactivo que representa los repositorios públicos como un grafo. El análisis de cada repo (metadatos, manifiestos, README) corre en un pipeline en build time, y el navegador solo lee el resultado.',
    highlights: [
      'Pipeline de 4 fases: descarga, análisis, resumen y construcción del grafo.',
      'Sitio estático, sin backend.',
      'No fabrica contenido: un repo sin resumen queda fuera del grafo.',
    ],
    featured: true,
  },
  {
    id: 'KB-012',
    name: 'PEDRO//DESK',
    repo: 'https://github.com/VelazPedro/paginapersonal',
    demo: 'https://velazpedro.github.io/paginapersonal/',
    stack: ['TypeScript', 'Vite', 'Vitest', 'GitHub Actions'],
    categories: ['web'],
    keywords: ['portafolio', 'pixel', 'tickets', 'mesa de ayuda', 'interactivo', 'web'],
    pitch: 'Este mismo portafolio: una mesa de ayuda interactiva en pixel art.',
    description:
      'Portafolio interactivo con forma de mesa de ayuda retro. Se pide un ticket por categoría y el agente lo resuelve mostrando proyectos, herramientas y experiencia reales.',
    highlights: [
      'Sprites pixel art generados por código, con contorno y sombreado automáticos.',
      'Bilingüe (inglés y español), con cambio de idioma al instante.',
      'Sin backend ni pedidos externos, con Content Security Policy.',
      'Se compila también como un único HTML que se abre sin servidor.',
      'Tests y publicación automática en GitHub Pages con GitHub Actions.',
    ],
    featured: true,
  },
  {
    id: 'KB-013',
    name: 'Nellcstudio®',
    repo: 'https://github.com/VelazPedro/nellcstudio',
    demo: 'https://nellcstudio.vercel.app',
    stack: ['HTML', 'CSS', 'JavaScript (vanilla)'],
    categories: ['web'],
    keywords: ['web', 'portfolio', 'estudio', 'terminal', 'audiovisual', 'diseño', 'interactivo', 'html'],
    pitch: 'Sitio web portfolio para Nellcstudio®, un estudio creativo independiente de Buenos Aires.',
    description:
      'Sitio web portfolio para Nellcstudio®, estudio creativo independiente de Buenos Aires dirigido por Antonella Costa. Es estático, en HTML, CSS y JavaScript vanilla, sin dependencias ni build.',
    highlights: [
      'Hero con un prompt tipo terminal: comandos help, explore, cd, open, whoami, clear y replay.',
      'Intro de bienvenida que se muestra una vez por sesión.',
      'Todos los proyectos se administran desde un único archivo de datos, con un layout por tipo: juego transmedia, newsgame, demo de app móvil o de escritorio y caso web.',
      'Sección audiovisual con grilla modular y filtros por categoría que se activan solos.',
    ],
    featured: true,
  },
  {
    id: 'KB-001',
    name: 'Hexágonos de Babel',
    repo: 'https://github.com/VelazPedro/hexagonos-de-babel',
    download: {
      url: 'https://github.com/VelazPedro/hexagonos-de-babel/raw/main/hexagonos_de_babel.exe',
      label: 'Descargar .exe (Windows)',
    },
    stack: ['Rust', 'Bevy', 'WGSL (shaders)'],
    categories: ['juego'],
    keywords: ['juego', 'rpg', 'pixel', 'rust', 'procedural', 'babel', 'borges', 'shader'],
    pitch: 'Action-RPG en pixel art 2.5D dentro de una Biblioteca de Babel infinita.',
    description:
      'Un action-RPG de exploración y recolección ambientado en galerías hexagonales infinitas. Cada hexágono tiene un libro generado proceduralmente, y las palabras reales que aparecen en él deciden el escenario, los enemigos, el botín y su rareza.',
    highlights: [
      'La progresión no depende del azar: la definen las palabras del libro.',
      'Se distribuye como un solo ejecutable, con datos, sprites y shaders embebidos.',
      'Si la placa no soporta DirectX 12 o Vulkan, pasa sola a un modo compatible que dibuja todo con el procesador.',
      '100% local y offline.',
    ],
    featured: true,
  },
  {
    id: 'KB-006',
    name: 'Buscador de Archivos',
    repo: 'https://github.com/VelazPedro/BuscadorEnExcel',
    stack: ['TypeScript', 'App de escritorio Windows (.exe portable)'],
    categories: ['escritorio', 'automatizar', 'soporte'],
    keywords: ['buscar', 'archivos', 'excel', 'carpetas', 'indexar', 'explorador', 'servidor'],
    pitch: 'Buscador instantáneo sobre miles de archivos indexados desde un Excel.',
    description:
      'Una app de escritorio para Windows que busca entre miles de archivos indexados a partir de un Excel y, con doble click, abre su carpeta en el Explorador.',
    highlights: [
      'Sirve con cualquier Excel: se eligen las columnas a mostrar y buscar, y cuál es la carpeta de destino.',
      'El índice se guarda para el próximo arranque.',
      'Atajos de teclado (Ctrl+F, flechas, Enter, Esc).',
      'Se compila a un .exe portable.',
    ],
    featured: false,
  },
  {
    id: 'KB-004',
    name: 'Asistente de WhatsApp',
    repo: 'https://github.com/VelazPedro/Botwhatsapp',
    stack: ['TypeScript', 'Node 20', 'Baileys', 'Fastify', 'SQLite + Drizzle', 'Zod', 'Vitest'],
    categories: ['automatizar'],
    keywords: ['whatsapp', 'bot', 'recordatorios', 'tareas', 'automatizar', 'mensajes', 'asistente'],
    pitch: 'Bot personal de WhatsApp para tareas, recordatorios y decisiones remotas.',
    description:
      'Un asistente de WhatsApp que corre entero en la PC, con un panel local de personalización. Gestiona tareas y recordatorios, y funciona como puente: un proceso local deja una pregunta, el bot la manda por WhatsApp y guarda la respuesta.',
    highlights: [
      'Tareas y recordatorios con aviso a la hora indicada, todo por comandos de chat.',
      'Panel local para crear comandos propios y activar o desactivar funciones.',
      'Nada escucha fuera de 127.0.0.1: sin hosting, túneles ni dominios públicos.',
      'Solo responde a números autorizados.',
    ],
    featured: false,
  },
  {
    id: 'KB-007',
    name: 'Seguimiento de manos',
    repo: 'https://github.com/VelazPedro/DetectorManos',
    stack: ['TypeScript', 'Vite', 'MediaPipe Tasks Vision', 'Canvas'],
    categories: ['web'],
    keywords: ['camara', 'manos', 'vision', 'tracking', 'mediapipe', 'webcam', 'interactivo'],
    pitch: 'Detección de manos en tiempo real con la webcam, 100% local.',
    description:
      'Abre la webcam, detecta hasta 4 manos y dibuja sobre el video el esqueleto, las articulaciones y una estela por cada punta de dedo.',
    highlights: [
      'Colorea cada mano según el lado: cian para la izquierda, rosa para la derecha.',
      'Sin backend, sin API externa y sin CDN en runtime: el modelo y el WASM se sirven desde el propio proyecto.',
      'Después de instalar, funciona sin conexión.',
    ],
    featured: false,
  },
  {
    id: 'KB-003',
    name: 'IT Leveling',
    repo: 'https://github.com/VelazPedro/ITLeveling',
    stack: ['JavaScript (vanilla)', 'IndexedDB', 'Python', 'pywebview', 'PyInstaller'],
    categories: ['soporte', 'escritorio'],
    keywords: ['tickets', 'soporte', 'gamificacion', 'nivel', 'experiencia', 'rpg', 'mesa de ayuda'],
    pitch: 'Gamificación para soporte IT: cada ticket resuelto suma experiencia.',
    description:
      'Un dashboard en el que se cargan tickets de soporte y el sistema calcula solo la experiencia, el nivel y seis estadísticas del operador.',
    highlights: [
      'Empaquetado como un .exe portable de ~14 MB que abre en su propia ventana (WebView2) y no necesita Python instalado.',
      'Los datos persisten en IndexedDB y sobreviven a cerrar la app y a recompilarla.',
      'Si el puerto interno está ocupado, avisa en vez de fallar en silencio.',
    ],
    featured: false,
  },
  {
    id: 'KB-002',
    name: 'PC Doctor',
    repo: 'https://github.com/VelazPedro/PC_DOCTOR',
    stack: ['Python', 'JavaScript', 'HTML/CSS', 'Batch'],
    categories: ['soporte', 'automatizar', 'escritorio'],
    keywords: ['pc', 'lenta', 'windows', 'diagnostico', 'optimizar', 'limpieza', 'sfc', 'dism', 'mantenimiento'],
    pitch: 'Dashboard local de diagnóstico y optimización de Windows con post-its que ejecutan comandos reales.',
    description:
      'Una herramienta local para diagnosticar y optimizar Windows. Cada post-it ejecuta un comando real en la máquina: sin simulaciones ni datos de mentira.',
    highlights: [
      '91 post-its organizados en 10 secciones.',
      'Código de colores por riesgo: verde (solo lectura), ámbar (modifica el sistema y pide confirmación) y rojo (difícil de revertir).',
      'Protecciones bloqueadas en el código, no solo en la interfaz: nunca toca carpetas de usuario, servicios críticos ni el registro fuera de una lista blanca.',
      'El servidor escucha solo en 127.0.0.1.',
    ],
    featured: false,
  },
  {
    id: 'KB-005',
    name: 'Study HUD',
    repo: 'https://github.com/VelazPedro/StudyHUD',
    stack: ['TypeScript', 'Vite'],
    categories: ['datos', 'web'],
    keywords: ['estudio', 'pdf', 'universidad', 'flashcards', 'examenes', 'resumenes', 'buscador'],
    pitch: 'Entorno de estudio 100% offline para material universitario.',
    description:
      'Un visor de estudio local que extrae el texto de PDFs de la facultad y muestra resúmenes, exámenes y flashcards generados a partir de ese material, con un buscador offline.',
    highlights: [
      'Buscador offline con BM25 sobre todo el material.',
      'Flashcards con repetición espaciada (SM-2) que conservan el progreso.',
      'Valida el esquema de los archivos generados y marca lo que falta como pendiente.',
      'No consume ninguna API paga.',
    ],
    featured: false,
  },
  {
    id: 'KB-009',
    name: 'Calculadora de Monotributo',
    repo: 'https://github.com/VelazPedro/CalculadoraMonotributo',
    demo: 'https://velazpedro.github.io/CalculadoraMonotributo/',
    stack: ['C', 'HTML/CSS/JS (versión web en un único archivo)'],
    categories: ['datos', 'web'],
    keywords: ['monotributo', 'arca', 'afip', 'impuestos', 'calculadora', 'categoria', 'argentina'],
    pitch: 'Calculadora del monotributo argentino, en consola (C) y en la web.',
    description:
      'Calcula la categoría y la cuota del monotributo con los valores de ARCA vigentes desde febrero de 2026. Tiene dos versiones, de consola en C y web, que comparten la misma tabla y la misma lógica.',
    highlights: [
      'Cálculo en vivo de la cuota con desglose (impuesto integrado, SIPA y obra social) y un medidor de uso del tope.',
      'Simulación de recategorización con los últimos 12 meses.',
      'Versión web en un solo HTML, sin dependencias ni build.',
    ],
    featured: false,
  },
  {
    id: 'KB-010',
    name: 'Predictor Mundial 2026',
    repo: 'https://github.com/VelazPedro/PredictorMundial',
    stack: ['Python', 'pandas', 'BeautifulSoup', 'lxml', 'HTML/CSS/JS'],
    categories: ['datos'],
    keywords: ['mundial', 'futbol', 'prediccion', 'scraping', 'wikipedia', 'datos', 'estadistica'],
    pitch: 'Predice cada partido del Mundial 2026 a partir de datos históricos.',
    description:
      'Obtiene de Wikipedia los resultados históricos de los mundiales y predice el ganador de cada partido del Mundial 2026 con un puntaje histórico acumulado más los resultados desde el último mundial.',
    highlights: [
      'Scraping de datos históricos con BeautifulSoup y lxml.',
      'Motor de puntajes propio.',
      'Interfaz web para ver las predicciones.',
    ],
    featured: false,
  },
  {
    id: 'KB-011',
    name: 'Análisis de datos ENUT (TP universitario)',
    repo: 'https://github.com/VelazPedro/TrabajoPracticoENUT',
    stack: ['C'],
    categories: ['datos'],
    keywords: ['c', 'datos', 'volumen', 'analisis', 'archivos', 'universidad'],
    pitch: 'Procesamiento de un alto volumen de datos en C.',
    description: 'Trabajo práctico universitario de análisis de un alto volumen de datos, escrito en C.',
    highlights: [],
    featured: false,
  },
];
