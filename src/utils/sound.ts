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
  rainToggle(enabled: boolean, on: boolean) {
    if (!enabled) return;
    if (on) {
      playTone(520, 690, 0.09, 0.045, 'sine', 0);
      playTone(390, 560, 0.11, 0.035, 'triangle', 0.06);
    } else {
      playTone(620, 410, 0.09, 0.04, 'sine', 0);
    }
  },
};

let rainSource: AudioBufferSourceNode | null = null;
let rainGain: GainNode | null = null;

export function setRainAmbience(active: boolean) {
  if (typeof window === 'undefined') return;
  if (!active) {
    if (rainSource) {
      try {
        rainSource.stop();
        rainSource.disconnect();
      } catch {
        // Ignore already-stopped node
      }
      rainSource = null;
    }
    if (rainGain) {
      rainGain.disconnect();
      rainGain = null;
    }
    return;
  }

  const ctx = getContext();
  if (!ctx || rainSource) return;

  const sampleRate = ctx.sampleRate;
  const bufferSize = sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
  const data = buffer.getChannelData(0);
  // Soft pink-ish filtered rain noise
  let b0 = 0;
  let b1 = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.92 * b0 + white * 0.08;
    b1 = 0.85 * b1 + b0 * 0.25;
    data[i] = b1 * 0.65;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1150;
  filter.Q.value = 0.55;

  const gain = ctx.createGain();
  gain.gain.value = 0.035;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start();

  rainSource = source;
  rainGain = gain;
}

