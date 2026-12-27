import type { StepId } from '../data/types';

let context: AudioContext | null = null;

type Note = [frequency: number, startsAt: number, length: number];

function play(notes: readonly Note[], volume = 0.08): void {
  if (typeof AudioContext === 'undefined') return;
  context ??= new AudioContext();
  const ctx = context;
  if (ctx.state === 'suspended') void ctx.resume();
  for (const [frequency, startsAt, length] of notes) {
    const start = ctx.currentTime + startsAt;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + length + 0.05);
  }
}

const STEP_NOTES: Record<StepId, number> = { left: 392, right: 440, jump: 587.33, clap: 783.99 };

export const chimes = {
  clue: () => play([[659.25, 0, 0.35], [987.77, 0.12, 0.6]]),
  solved: () => play([[523.25, 0, 0.3], [659.25, 0.1, 0.3], [783.99, 0.2, 0.3], [1046.5, 0.3, 0.8]]),
  retry: () => play([[329.63, 0, 0.25], [293.66, 0.14, 0.4]], 0.06),
  step: (id: StepId) => play([[STEP_NOTES[id], 0, 0.3]]),
};
