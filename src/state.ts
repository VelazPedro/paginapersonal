import type { TicketCategory } from './data/pitch';

export type Priority = 'baja' | 'media' | 'alta' | 'critica';
export type { TicketCategory };
export type TicketStatus = 'draft' | 'abierto' | 'asignado' | 'en_curso' | 'resuelto';

export const STATUS_ORDER: Exclude<TicketStatus, 'draft'>[] = ['abierto', 'asignado', 'en_curso', 'resuelto'];

export const STATUS_LABEL: Record<Exclude<TicketStatus, 'draft'>, string> = {
  abierto: 'Abierto',
  asignado: 'Asignado',
  en_curso: 'En curso',
  resuelto: 'Resuelto',
};

export const PRIORITY_LABEL: Record<Priority, string> = {
  baja: 'Baja',
  media: 'Media',
  alta: 'Alta',
  critica: 'Crítica',
};

/** Duración total aproximada de la animación (ms). Es un chiste visual: no cambia los resultados. */
export const PRIORITY_DURATION: Record<Priority, number> = {
  baja: 5000,
  media: 3500,
  alta: 2700,
  critica: 2000,
};

export interface Ticket {
  number: string;
  /** null = sin clasificar */
  category: TicketCategory | null;
  /** true si la categoría se adivinó desde el texto */
  inferred: boolean;
  description: string;
  priority: Priority;
  createdAt: Date;
  status: TicketStatus;
}

type Listener = (t: Ticket) => void;

let current: Ticket | null = null;
let lastTicket: Ticket | null = null;
const listeners = new Set<Listener>();

export function newTicketNumber(rand: () => number = Math.random): string {
  return `PD-${String(Math.floor(rand() * 10000)).padStart(4, '0')}`;
}

export function createTicket(
  category: TicketCategory | null,
  description: string,
  priority: Priority,
  inferred = false,
): Ticket {
  current = {
    number: newTicketNumber(),
    category,
    inferred,
    description,
    priority,
    createdAt: new Date(),
    status: 'abierto',
  };
  lastTicket = current;
  emit();
  return current;
}

export function setStatus(status: TicketStatus): void {
  if (!current) return;
  current.status = status;
  emit();
}

export const getTicket = (): Ticket | null => current;
export const getLastTicket = (): Ticket | null => lastTicket;

export function onTicketChange(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit(): void {
  if (current) for (const fn of listeners) fn(current);
}
