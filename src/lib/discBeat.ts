/**
 * Lightweight boom-bap style loop via Web Audio — no external track needed.
 */

type BeatEngine = {
  start: () => Promise<void>;
  stop: () => void;
  isPlaying: () => boolean;
  dispose: () => void;
};

function makeNoiseBuffer(ctx: AudioContext, seconds = 0.12) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }
  return buffer;
}

function tone(
  ctx: AudioContext,
  destination: AudioNode,
  {
    type = "sine",
    freq,
    when,
    duration,
    gain = 0.2,
    slideTo,
  }: {
    type?: OscillatorType;
    freq: number;
    when: number;
    duration: number;
    gain?: number;
    slideTo?: number;
  },
) {
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, when);
  if (slideTo != null) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(slideTo, 0.01),
      when + duration,
    );
  }
  amp.gain.setValueAtTime(0.0001, when);
  amp.gain.exponentialRampToValueAtTime(gain, when + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(amp);
  amp.connect(destination);
  osc.start(when);
  osc.stop(when + duration + 0.02);
}

function noiseHit(
  ctx: AudioContext,
  buffer: AudioBuffer,
  destination: AudioNode,
  when: number,
  duration: number,
  gain = 0.12,
  filterFreq = 4000,
) {
  const src = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const amp = ctx.createGain();
  src.buffer = buffer;
  filter.type = "highpass";
  filter.frequency.value = filterFreq;
  amp.gain.setValueAtTime(0.0001, when);
  amp.gain.exponentialRampToValueAtTime(gain, when + 0.005);
  amp.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  src.connect(filter);
  filter.connect(amp);
  amp.connect(destination);
  src.start(when);
  src.stop(when + duration + 0.02);
}

export function createDiscBeat(): BeatEngine {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let timer: number | null = null;
  let playing = false;
  let nextBar = 0;
  let noise: AudioBuffer | null = null;

  const bpm = 88;
  const beat = 60 / bpm;
  const bar = beat * 4;

  const scheduleBar = (start: number) => {
    if (!ctx || !master || !noise) return;

    // Kick on 1 & 3
    tone(ctx, master, {
      type: "sine",
      freq: 110,
      slideTo: 42,
      when: start,
      duration: 0.28,
      gain: 0.34,
    });
    tone(ctx, master, {
      type: "sine",
      freq: 105,
      slideTo: 40,
      when: start + beat * 2,
      duration: 0.26,
      gain: 0.3,
    });

    // Snare on 2 & 4
    noiseHit(ctx, noise, master, start + beat, 0.16, 0.18, 1800);
    tone(ctx, master, {
      type: "triangle",
      freq: 180,
      when: start + beat,
      duration: 0.08,
      gain: 0.08,
    });
    noiseHit(ctx, noise, master, start + beat * 3, 0.16, 0.18, 1800);
    tone(ctx, master, {
      type: "triangle",
      freq: 180,
      when: start + beat * 3,
      duration: 0.08,
      gain: 0.08,
    });

    // Hats
    for (let i = 0; i < 8; i += 1) {
      const t = start + i * (beat / 2);
      noiseHit(
        ctx,
        noise,
        master,
        t,
        0.04,
        i % 2 === 0 ? 0.05 : 0.028,
        6500,
      );
    }

    // Soft bass stab
    tone(ctx, master, {
      type: "sawtooth",
      freq: 55,
      when: start + beat * 0.05,
      duration: 0.4,
      gain: 0.05,
    });
    tone(ctx, master, {
      type: "sawtooth",
      freq: 65,
      when: start + beat * 2.05,
      duration: 0.35,
      gain: 0.045,
    });
  };

  const ensure = async () => {
    if (!ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = 0.55;
      master.connect(ctx.destination);
      noise = makeNoiseBuffer(ctx);
    }
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
  };

  const tick = () => {
    if (!ctx || !playing) return;
    const lookAhead = 0.35;
    while (nextBar < ctx.currentTime + lookAhead) {
      scheduleBar(nextBar);
      nextBar += bar;
    }
    timer = window.setTimeout(tick, 80);
  };

  return {
    async start() {
      await ensure();
      if (!ctx || playing) return;
      playing = true;
      nextBar = ctx.currentTime + 0.05;
      tick();
    },
    stop() {
      playing = false;
      if (timer != null) {
        window.clearTimeout(timer);
        timer = null;
      }
      if (master && ctx) {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(0.0001, now + 0.08);
        window.setTimeout(() => {
          if (master && ctx) master.gain.setValueAtTime(0.55, ctx.currentTime);
        }, 120);
      }
    },
    isPlaying() {
      return playing;
    },
    dispose() {
      this.stop();
      void ctx?.close();
      ctx = null;
      master = null;
      noise = null;
    },
  };
}
