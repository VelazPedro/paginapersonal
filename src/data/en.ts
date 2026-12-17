// Versión en inglés de los datos. Es traducción fiel del contenido en español: no agrega datos.
// Los nombres propios (empresas, herramientas, títulos de proyectos con nombre propio) quedan igual.

import type { Category } from './projects';

export interface ProjectEn {
  name?: string;
  pitch: string;
  description: string;
  highlights: string[];
  /** reemplaza entradas del stack que tienen texto en español (mismo índice) */
  stack?: Record<number, string>;
  downloadLabel?: string;
}

export const projectsEn: Record<string, ProjectEn> = {
  'KB-001': {
    pitch: 'Pixel art 2.5D action-RPG set inside an infinite Library of Babel.',
    description:
      'An exploration and collection action-RPG set in endless hexagonal galleries. Each hexagon holds a procedurally generated book, and the real words that appear in it decide the setting, the enemies, the loot and its rarity.',
    highlights: [
      "Progression isn't random: it's defined by the words in the book.",
      'Ships as a single executable, with data, sprites and shaders embedded.',
      "If the graphics card doesn't support DirectX 12 or Vulkan, it switches on its own to a compatible mode that draws everything on the CPU.",
      '100% local and offline.',
    ],
    downloadLabel: 'Download .exe (Windows)',
  },
  'KB-002': {
    pitch: 'Local Windows diagnostics and optimization dashboard with sticky notes that run real commands.',
    description:
      'A local tool to diagnose and optimize Windows. Each sticky note runs a real command on the machine: no simulations, no fake data.',
    highlights: [
      '91 sticky notes organized in 10 sections.',
      'Color-coded by risk: green (read-only), amber (changes the system and asks for confirmation) and red (hard to undo).',
      'Safeguards locked in the code, not just the UI: it never touches user folders, critical services or the registry outside an allowlist.',
      'The server only listens on 127.0.0.1.',
    ],
  },
  'KB-003': {
    pitch: 'Gamification for IT support: every resolved ticket earns experience.',
    description:
      "A dashboard where support tickets are logged and the system works out the operator's experience, level and six stats on its own.",
    highlights: [
      "Packaged as a ~14 MB portable .exe that opens in its own window (WebView2) and doesn't need Python installed.",
      'Data persists in IndexedDB and survives closing and rebuilding the app.',
      'If the internal port is busy, it warns you instead of failing silently.',
    ],
  },
  'KB-004': {
    name: 'WhatsApp Assistant',
    pitch: 'Personal WhatsApp bot for tasks, reminders and remote decisions.',
    description:
      'A WhatsApp assistant that runs entirely on the PC, with a local customization panel. It manages tasks and reminders, and works as a bridge: a local process leaves a question, the bot sends it over WhatsApp and stores the answer.',
    highlights: [
      'Tasks and reminders that alert you at the set time, all through chat commands.',
      'Local panel to create custom commands and turn features on or off.',
      'Nothing listens outside 127.0.0.1: no hosting, tunnels or public domains.',
      'Only replies to authorized numbers.',
    ],
  },
  'KB-005': {
    pitch: '100% offline study environment for university material.',
    description:
      'A local study viewer that extracts the text from course PDFs and shows summaries, exams and flashcards generated from that material, with an offline search engine.',
    highlights: [
      'Offline BM25 search across all the material.',
      'Spaced-repetition flashcards (SM-2) that keep your progress.',
      'Validates the schema of the generated files and flags anything missing as pending.',
      "Doesn't use any paid API.",
    ],
  },
  'KB-006': {
    name: 'File Finder',
    pitch: 'Instant search across thousands of files indexed from an Excel sheet.',
    description:
      'A Windows desktop app that searches thousands of files indexed from an Excel sheet and, with a double click, opens their folder in File Explorer.',
    highlights: [
      'Works with any Excel file: you pick which columns to show and search, and which one holds the target folder.',
      'The index is saved for the next launch.',
      'Keyboard shortcuts (Ctrl+F, arrows, Enter, Esc).',
      'Builds into a portable .exe.',
    ],
    stack: { 1: 'Windows desktop app (portable .exe)' },
  },
  'KB-007': {
    name: 'Hand tracking',
    pitch: 'Real-time hand detection with the webcam, 100% local.',
    description:
      'Opens the webcam, detects up to 4 hands and draws the skeleton, the joints and a trail for each fingertip over the video.',
    highlights: [
      'Colors each hand by side: cyan for the left, pink for the right.',
      'No backend, no external API and no CDN at runtime: the model and the WASM are served from the project itself.',
      'After installing, it works offline.',
    ],
  },
  'KB-008': {
    name: 'Graph portfolio',
    pitch: "Pedro's repositories as a graph of connected nodes.",
    description:
      "An interactive portfolio that shows the public repositories as a graph. Each repo's analysis (metadata, manifests, README) runs in a pipeline at build time, and the browser only reads the result.",
    highlights: [
      '4-stage pipeline: download, analysis, summary and graph building.',
      'Static site, no backend.',
      "It doesn't make up content: a repo without a summary stays out of the graph.",
    ],
  },
  'KB-009': {
    name: 'Monotributo Calculator',
    pitch: "Calculator for Argentina's monotributo tax regime, as a console app (C) and on the web.",
    description:
      'Works out the monotributo category and monthly payment using the ARCA values in force since February 2026. It comes in two versions, a C console app and a web page, that share the same table and the same logic.',
    highlights: [
      'Live calculation of the payment with a breakdown (integrated tax, SIPA and health insurance) and a gauge of how close you are to the cap.',
      'Recategorization simulation using the last 12 months.',
      'Web version in a single HTML file, with no dependencies or build step.',
    ],
    stack: { 1: 'HTML/CSS/JS (single-file web version)' },
  },
  'KB-010': {
    name: 'World Cup 2026 Predictor',
    pitch: 'Predicts every 2026 World Cup match from historical data.',
    description:
      'Pulls historical World Cup results from Wikipedia and predicts the winner of each 2026 World Cup match using an accumulated historical score plus results since the last World Cup.',
    highlights: [
      'Scraping of historical data with BeautifulSoup and lxml.',
      'Custom scoring engine.',
      'Web interface to browse the predictions.',
    ],
  },
  'KB-011': {
    name: 'ENUT data analysis (university assignment)',
    pitch: 'Processing a large volume of data in C.',
    description: 'University assignment analyzing a large volume of data, written in C.',
    highlights: [],
  },
  'KB-012': {
    pitch: 'This very portfolio: an interactive pixel art help desk.',
    description:
      'An interactive portfolio shaped like a retro help desk. You request a ticket by category and the agent resolves it by showing real projects, tools and experience.',
    highlights: [
      'Pixel art sprites generated in code, with automatic outlines and shading.',
      'Bilingual (English and Spanish), with instant language switching.',
      'No backend and no external requests, with a Content Security Policy.',
      'Also builds as a single HTML file that opens without a server.',
      'Tests and automatic deployment to GitHub Pages with GitHub Actions.',
    ],
  },
  'KB-013': {
    pitch: 'Portfolio website for Nellcstudio®, an independent creative studio based in Buenos Aires.',
    description:
      'Portfolio website for Nellcstudio®, an independent creative studio in Buenos Aires led by Antonella Costa. It is static, built with HTML, CSS and vanilla JavaScript, with no dependencies and no build step.',
    highlights: [
      'Hero with a terminal-style prompt: help, explore, cd, open, whoami, clear and replay commands.',
      'Welcome intro shown once per session.',
      'All projects are managed from a single data file, with a layout per type: transmedia game, newsgame, mobile or desktop app demo and web case study.',
      'Audiovisual section with a modular grid and category filters that turn on by themselves.',
    ],
  },
};

export const categoryLabelsEn: Record<Category, string> = {
  automatizar: 'Automate a task',
  escritorio: 'A desktop app',
  juego: 'A game',
  datos: 'Data & analysis',
  soporte: 'Support & infrastructure',
  web: 'Something web & interactive',
};

export const categoryShortEn: Record<Category, string> = {
  automatizar: 'Automation',
  escritorio: 'Desktop',
  juego: 'Game',
  datos: 'Data',
  soporte: 'Support',
  web: 'Web',
};

export const identityEn = {
  headline:
    'IT Support Technician · Bilingual support (English/Spanish) · Infrastructure · Computer Engineering student',
  location: 'Buenos Aires, Argentina',
  profile:
    'Bilingual IT Support Technician and Computer Engineering student at UNLaM. He currently provides onsite infrastructure, server, network and device support for New York University (NYU) and works in English every day with international teams. Before that, he worked on a corporate help desk, built internal automation tools and worked with SQL Server.',
};

/** mismo orden que jobs en experience.ts */
export const jobsEn: { role: string; company?: string; period: string; note?: string; tasks: string[] }[] = [
  {
    role: 'Onsite IT Support Technician (Bilingual)',
    period: 'Oct 2026 – present',
    tasks: [
      'Bilingual onsite technical support for NYU users and teams in the US and other countries.',
      'Incident and request management in ServiceNow: logging, prioritization, follow-up, escalation and closure.',
      'Device management with HCL BigFix: inventory, patching, software deployment and compliance.',
      'Networking with Ubiquiti UniFi (access points and switches) and connectivity troubleshooting.',
      'Diagnosis, repair and maintenance of servers and infrastructure hardware.',
      'Coordination in English with international technical teams.',
    ],
  },
  {
    role: 'IT Support Technician',
    period: 'Jun 2026 – Aug 2026',
    tasks: [
      'Corporate help desk on Remedy and JARVIS: access, credentials, MFA and VPN.',
      'Device provisioning and imaging with Microsoft Intune and Autopilot; remote support with TeamViewer.',
      'Procedure documentation and development of an internal ticket-metrics tool.',
    ],
  },
  {
    role: 'IT Support / IT Administrative Staff',
    company: 'Law firm',
    period: 'Mar 2023 – Jun 2026',
    tasks: [
      'Support for internal users: incidents, access and operational issues.',
      'Administration and auditing of a SQL Server database: queries, data entry and record control.',
      'Technical documentation of processes and coordination across departments.',
    ],
  },
  {
    role: 'Receptionist',
    period: 'Jan 2023 – Feb 2023',
    note: 'temporary contract',
    tasks: ['Customer and supplier service in a high-demand environment; delivery logistics coordination.'],
  },
];

export const educationEn = [
  'Computer Engineering (in progress) — Universidad Nacional de La Matanza (UNLaM) — 2023 – present.',
  'High school diploma, Economics and Business track — Instituto María Reina — 2021.',
];

export const languagesEn = 'Languages: Spanish (native); English B2 (FCE), used professionally every day.';

export const volunteeringEn = {
  title: 'Scout',
  period: '2024 – present',
  text: "Youth group leadership, logistics planning and management of the community's resources.",
};

/** títulos de grupo e ítems del inventario que no son nombres propios */
export const inventoryEn: Record<string, string> = {
  'Mesa de ayuda / ITSM': 'Help desk / ITSM',
  'Monitoreo y gestión de dispositivos': 'Device monitoring & management',
  Identidad: 'Identity',
  'Redes y VPN': 'Networking & VPN',
  'Sistemas operativos': 'Operating systems',
  Datos: 'Data',
  Desarrollo: 'Development',
  Idiomas: 'Languages',
  'Español (nativo)': 'Spanish (native)',
  'Inglés B2 (FCE)': 'English B2 (FCE)',
};

export const ticketsEn = {
  levels: [
    'level: chronic engineering student',
    'level: headset on, mate on the side',
    'level: reboots before asking',
    'level: bilingual in English, Spanish and TypeScript',
    'level: personal friend of the servers',
    'level: scout, always prepared',
    'level: ticket hunter',
    'level: documents what he does (really)',
    'level: focus mode on',
    'level: talks to the rubber duck',
    'level: onsite support, now online',
  ],
  jokes: [
    'Have you tried turning it off and on again? I did.',
    'Closing the ticket before the SLA.',
    'No escalation needed.',
    'Checking the cable is plugged in… OK.',
    'Restarting the router, just in case.',
    'Asking the rubber duck.',
    'No servers were harmed in this ticket.',
    'Looking for duplicate tickets… none.',
    'Brewing a mate while it compiles.',
    'Requesting admin rights… granted.',
    'Checking Event Viewer. All good.',
    'Adjusting the headset.',
  ],
  priority: {
    baja: ['Low priority: time for another mate.', 'No rush. Doing it right.'],
    media: ['Medium priority: office pace.', 'All under control.'],
    alta: ['High priority: speeding up.', 'Putting the mate aside.'],
    critica: ['Critical priority. Deep breaths…', 'Incident mode: typing with both hands.'],
  },
};
