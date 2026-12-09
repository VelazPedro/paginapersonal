// Fuente: CV de Pedro (dic 2026). No agregar puestos, fechas, herramientas ni logros.

export const identity = {
  fullName: 'Pedro Ezequiel Velaz',
  shortName: 'Pedro Velaz',
  headline:
    'Técnico de Soporte IT · Soporte bilingüe (inglés/español) · Infraestructura · Estudiante de Ingeniería en Informática',
  location: 'Buenos Aires, Argentina',
  profile:
    'Técnico de Soporte IT bilingüe y estudiante de Ingeniería en Informática en la UNLaM. Hoy brinda soporte onsite de infraestructura, servidores, redes y dispositivos para New York University (NYU) y se comunica a diario en inglés con equipos internacionales. Viene de la mesa de ayuda corporativa y del desarrollo de herramientas internas de automatización y SQL Server.',
};

export interface Job {
  role: string;
  company: string;
  period: string;
  note?: string;
  current: boolean;
  tasks: string[];
}

export const jobs: Job[] = [
  {
    role: 'Soporte Técnico IT Onsite (Bilingüe)',
    company: 'New York University (NYU)',
    period: 'oct 2026 – actualidad',
    current: true,
    tasks: [
      'Soporte técnico onsite bilingüe a usuarios y equipos de NYU en EE.UU. y otros países.',
      'Gestión de incidentes y solicitudes en ServiceNow: registro, priorización, seguimiento, escalamiento y cierre.',
      'Gestión de dispositivos con HCL BigFix: inventario, parches, despliegue de software y cumplimiento.',
      'Redes con Ubiquiti UniFi (access points y switches) y diagnóstico de conectividad.',
      'Diagnóstico, reparación y mantenimiento de servidores y hardware de infraestructura.',
      'Coordinación en inglés con equipos técnicos internacionales.',
    ],
  },
  {
    role: 'Soporte Técnico IT',
    company: 'Megatech S.A.',
    period: 'jun 2026 – ago 2026',
    current: false,
    tasks: [
      'Mesa de ayuda corporativa en Remedy y JARVIS: accesos, credenciales, MFA y VPN.',
      'Provisioning e imagen de equipos con Microsoft Intune y Autopilot; soporte remoto con TeamViewer.',
      'Documentación de procedimientos y desarrollo de una herramienta interna de métricas de tickets.',
    ],
  },
  {
    role: 'Soporte Técnico / Personal Administrativo IT',
    company: 'Estudio Jurídico',
    period: 'mar 2023 – jun 2026',
    current: false,
    tasks: [
      'Soporte a usuarios internos: incidencias, accesos y problemas operativos.',
      'Administración y auditoría de una base de datos SQL Server: consultas, carga y control de registros.',
      'Documentación técnica de procesos y coordinación con distintas áreas.',
    ],
  },
  {
    role: 'Recepcionista',
    company: 'Fratelli Currao',
    period: 'ene 2023 – feb 2023',
    note: 'contrato temporal',
    current: false,
    tasks: ['Atención a clientes y proveedores en un entorno de alta demanda; coordinación logística de entregas.'],
  },
];

export const education = [
  'Ingeniería en Informática (en curso) — Universidad Nacional de La Matanza (UNLaM) — 2023 – actualidad.',
  'Bachiller con orientación en Economía y Administración — Instituto María Reina — 2021.',
];

export const languages = 'Idiomas: español nativo; inglés B2 (FCE), de uso profesional diario.';

export const volunteering = {
  title: 'Scout',
  org: 'Comunidad Rover Francisco de Asís · Grupo Scout Luján de los Patriotas',
  period: '2024 – actualidad',
  text: 'Liderazgo de grupo juvenil, planificación logística y gestión de recursos de la comunidad.',
};

export type InvIcon = 'ticket' | 'key' | 'antenna' | 'server' | 'chart' | 'bolt' | 'window' | 'database' | 'chip' | 'bubble';

export interface InventoryGroup {
  title: string;
  icon: InvIcon;
  items: string[];
}

export const inventory: InventoryGroup[] = [
  { title: 'Mesa de ayuda / ITSM', icon: 'ticket', items: ['ServiceNow', 'Remedy', 'JARVIS', 'TeamViewer'] },
  {
    title: 'Monitoreo y gestión de dispositivos',
    icon: 'chart',
    items: ['Microsoft Intune', 'HCL BigFix', 'Windows Autopilot', 'Splunk'],
  },
  { title: 'Identidad', icon: 'key', items: ['Microsoft Entra ID', 'Microsoft Authenticator', 'Duo Mobile'] },
  { title: 'Redes y VPN', icon: 'antenna', items: ['Ubiquiti UniFi', 'Cisco VPN'] },
  { title: 'Sistemas operativos', icon: 'window', items: ['Windows 10/11', 'PowerShell', 'Linux'] },
  { title: 'Datos', icon: 'database', items: ['SQL Server', 'Excel'] },
  {
    title: 'Desarrollo',
    icon: 'chip',
    items: ['TypeScript', 'JavaScript', 'Python', 'C', 'C++', 'Git', 'GitHub', 'GitLab'],
  },
  { title: 'Idiomas', icon: 'bubble', items: ['Español (nativo)', 'Inglés B2 (FCE)'] },
];
