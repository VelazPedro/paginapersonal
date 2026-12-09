// Bips sintetizados con Web Audio API. Apagado por defecto.

let enabled = false;
let ctx: AudioContext | null = null;

export const isSoundOn = (): boolean => enabled;

export function setSound(on: boolean): void {
  enabled = on;
  if (on && !ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (on) void ctx?.resume();
}

function tone(freq: number, dur = 0.06, type: OscillatorType = 'square', gain = 0.04, delay = 0): void {
  if (!enabled || !ctx) return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export const sfx = {
  click: (): void => tone(660, 0.04),
  key: (): void => tone(1200 + Math.random() * 300, 0.015, 'square', 0.015),
  step: (): void => tone(520, 0.08, 'triangle', 0.05),
  resolved: (): void => {
    tone(523, 0.09, 'square', 0.04, 0);
    tone(659, 0.09, 'square', 0.04, 0.09);
    tone(784, 0.16, 'square', 0.04, 0.18);
  },
  alarm: (): void => {
    for (let i = 0; i < 4; i++) tone(i % 2 ? 440 : 880, 0.12, 'sawtooth', 0.03, i * 0.14);
  },
};
