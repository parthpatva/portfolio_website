/**
 * Original boom-bap loop via Web Audio — fallback when Spotify can't audibly start.
 */

type BeatEngine = {
  prepare: () => Promise<void>;
  start: () => Promise<void>;
  stop: () => void;
  isPlaying: () => boolean;
  dispose: () => void;
};

function makeNoiseBuffer(ctx: AudioContext, seconds = 0.14) {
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
  amp.gain.exponentialRampToValueAtTime(gain, when + 0.012);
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

  const bpm = 84;
  const beat = 60 / bpm;
  const bar = beat * 4;

  const scheduleBar = (start: number) => {
    if (!ctx || !master || !noise) return;

    tone(ctx, master, {
      type: "sine",
      freq: 108,
      slideTo: 38,
      when: start,
      duration: 0.3,
      gain: 0.36,
    });
    tone(ctx, master, {
      type: "sine",
      freq: 98,
      slideTo: 36,
      when: start + beat * 2.05,
      duration: 0.28,
      gain: 0.3,
    });

    noiseHit(ctx, noise, master, start + beat, 0.15, 0.17, 1700);
    tone(ctx, master, {
      type: "triangle",
      freq: 175,
      when: start + beat,
      duration: 0.07,
      gain: 0.07,
    });
    noiseHit(ctx, noise, master, start + beat * 3, 0.15, 0.16, 1700);

    for (let i = 0; i < 8; i += 1) {
      noiseHit(
        ctx,
        noise,
        master,
        start + i * (beat / 2),
        0.035,
        i % 2 === 0 ? 0.045 : 0.025,
        7000,
      );
    }

    const chord = [130.81, 155.56, 196.0];
    for (const f of chord) {
      tone(ctx, master, {
        type: "triangle",
        freq: f,
        when: start + 0.02,
        duration: 0.55,
        gain: 0.028,
      });
      tone(ctx, master, {
        type: "triangle",
        freq: f * 0.75,
        when: start + beat * 2.02,
        duration: 0.5,
        gain: 0.024,
      });
    }

    tone(ctx, master, {
      type: "sine",
      freq: 48,
      when: start,
      duration: 0.7,
      gain: 0.12,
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
      master.gain.value = 0.58;
      master.connect(ctx.destination);
      noise = makeNoiseBuffer(ctx);
    }
    if (ctx.state === "suspended") await ctx.resume();
  };

  const tick = () => {
    if (!ctx || !playing) return;
    const lookAhead = 0.4;
    while (nextBar < ctx.currentTime + lookAhead) {
      scheduleBar(nextBar);
      nextBar += bar;
    }
    timer = window.setTimeout(tick, 70);
  };

  return {
    async prepare() {
      await ensure();
    },
    async start() {
      await ensure();
      if (!ctx || playing) return;
      playing = true;
      nextBar = ctx.currentTime + 0.04;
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
        master.gain.linearRampToValueAtTime(0.0001, now + 0.1);
        window.setTimeout(() => {
          if (master && ctx) master.gain.setValueAtTime(0.58, ctx.currentTime);
        }, 140);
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
