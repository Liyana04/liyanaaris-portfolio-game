// Lightweight Web Audio API chimes (zero external audio files needed)

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Ignore autoplay blocks gracefully
    });
  }
  return audioCtx;
}

function playTone(
  freqStart: number,
  freqEnd: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'triangle',
  delay = 0
) {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sfx = {
  start(enabled: boolean) {
    if (!enabled) return;
    playTone(392, 523.25, 0.14, 0.08, 'triangle', 0);
    playTone(523.25, 659.25, 0.16, 0.08, 'triangle', 0.08);
    playTone(659.25, 783.99, 0.24, 0.07, 'sine', 0.16);
  },
  jump(enabled: boolean, isDouble = false) {
    if (!enabled) return;
    if (isDouble) {
      playTone(460, 790, 0.14, 0.06, 'sine');
    } else {
      playTone(260, 510, 0.12, 0.06, 'triangle');
    }
  },
  hover(enabled: boolean) {
    if (!enabled) return;
    playTone(680, 740, 0.045, 0.025, 'sine');
  },
  openShop(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 587.33, 0.09, 0.065, 'triangle', 0);
    playTone(659.25, 783.99, 0.14, 0.065, 'sine', 0.06);
  },
  closeModal(enabled: boolean) {
    if (!enabled) return;
    playTone(480, 320, 0.08, 0.04, 'sine');
  },
  orb(enabled: boolean) {
    if (!enabled) return;
    playTone(784, 1175, 0.14, 0.065, 'sine', 0);
    playTone(1046.5, 1396.9, 0.18, 0.05, 'triangle', 0.07);
  },
  ghost(enabled: boolean) {
    if (!enabled) return;
    playTone(620, 880, 0.09, 0.06, 'sine', 0);
    playTone(880, 720, 0.11, 0.05, 'sine', 0.08);
  },
  season(enabled: boolean) {
    if (!enabled) return;
    playTone(440, 554.37, 0.09, 0.045, 'sine', 0);
    playTone(659.25, 880, 0.14, 0.04, 'sine', 0.06);
  },
  achievement(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 523.25, 0.09, 0.07, 'triangle', 0);
    playTone(659.25, 659.25, 0.09, 0.07, 'triangle', 0.08);
    playTone(783.99, 783.99, 0.1, 0.07, 'triangle', 0.16);
    playTone(1046.5, 1046.5, 0.28, 0.08, 'sine', 0.25);
  },
};
