// Detector del código Konami: ↑ ↑ ↓ ↓ ← → ← → B A
// Mira siempre las últimas 10 teclas, así no importa lo que se haya tocado antes
// (por ejemplo, una flecha arriba de más al empezar).

export const KONAMI = ['up', 'up', 'down', 'down', 'left', 'right', 'left', 'right', 'b', 'a'] as const;

export interface KeyLike {
  key: string;
  code?: string;
  repeat?: boolean;
}

/** Nombre normalizado de la tecla. Usa la tecla física para B y A, así funciona con cualquier distribución de teclado. */
export function keyName(e: KeyLike): string {
  if (e.code === 'KeyB') return 'b';
  if (e.code === 'KeyA') return 'a';
  const k = e.key.toLowerCase();
  if (k.startsWith('arrow')) return k.slice(5);
  return k;
}

export function createKonamiDetector(onMatch: () => void): (e: KeyLike) => void {
  const last: string[] = [];
  return (e) => {
    if (e.repeat) return; // mantener apretada una tecla no cuenta como varias
    last.push(keyName(e));
    if (last.length > KONAMI.length) last.shift();
    if (last.length === KONAMI.length && last.every((k, i) => k === KONAMI[i])) {
      last.length = 0;
      onMatch();
    }
  };
}
