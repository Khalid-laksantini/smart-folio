let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let ambientGain: GainNode | null = null;
let ambientSource: AudioBufferSourceNode | null = null;
let enabled = false;
let loadPromise: Promise<void> | null = null;

const buffers = new Map<string, AudioBuffer>();

const FILES: Record<string, string> = {
  click: '/audio/click.wav',
  hover: '/audio/hover.wav',
  whoosh: '/audio/whoosh.wav',
  send: '/audio/send.wav',
  receive: '/audio/receive.wav',
  chime: '/audio/chime.wav',
  toggleOn: '/audio/toggle-on.wav',
  toggleOff: '/audio/toggle-off.wav',
  ambient: '/audio/ambient-loop.wav',
};

const GAINS: Record<string, number> = {
  click: 0.9,
  hover: 0.28,
  whoosh: 0.5,
  send: 0.9,
  receive: 0.85,
  chime: 0.9,
  toggleOn: 0.65,
  toggleOff: 0.65,
};

const AMBIENT_LEVEL = 0.45;

function ensureCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    ctx = new AudioContextClass();
    master = ctx.createGain();
    master.gain.value = 1;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') {
    void ctx.resume();
  }
  return ctx;
}

function loadAll(): Promise<void> {
  if (loadPromise) return loadPromise;
  const audio = ensureCtx();
  if (!audio) return Promise.resolve();
  loadPromise = Promise.all(
    Object.entries(FILES).map(async ([name, url]) => {
      try {
        const res = await fetch(url);
        const raw = await res.arrayBuffer();
        buffers.set(name, await audio.decodeAudioData(raw));
      } catch {
        // missing file: sound simply stays silent
      }
    })
  ).then(() => undefined);
  return loadPromise;
}

function playNow(name: string) {
  const audio = ensureCtx();
  const buf = buffers.get(name);
  if (!audio || !master || !buf) return;
  const src = audio.createBufferSource();
  src.buffer = buf;
  const g = audio.createGain();
  g.gain.value = GAINS[name] ?? 0.8;
  src.connect(g).connect(master);
  src.start();
}

function play(name: string) {
  if (!enabled) return;
  ensureCtx();
  if (buffers.has(name)) {
    playNow(name);
  } else {
    void loadAll().then(() => {
      if (enabled) playNow(name);
    });
  }
}

function startAmbient() {
  const audio = ensureCtx();
  const buf = buffers.get('ambient');
  if (!audio || !master || !buf || ambientSource) return;
  ambientSource = audio.createBufferSource();
  ambientSource.buffer = buf;
  ambientSource.loop = true;
  ambientGain = audio.createGain();
  ambientGain.gain.setValueAtTime(0, audio.currentTime);
  ambientGain.gain.linearRampToValueAtTime(AMBIENT_LEVEL, audio.currentTime + 2);
  ambientSource.connect(ambientGain).connect(master);
  ambientSource.start();
}

function stopAmbient() {
  if (!ctx || !ambientGain || !ambientSource) return;
  const now = ctx.currentTime;
  const gain = ambientGain;
  const src = ambientSource;
  ambientSource = null;
  ambientGain = null;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(gain.gain.value, now);
  gain.gain.linearRampToValueAtTime(0, now + 0.6);
  window.setTimeout(() => {
    try {
      src.stop();
    } catch {
      // already stopped
    }
  }, 700);
}

export function setSoundEnabled(value: boolean) {
  enabled = value;
  if (value) {
    ensureCtx();
    void loadAll().then(() => {
      if (enabled) startAmbient();
    });
  } else {
    stopAmbient();
  }
}

export function isSoundEnabled() {
  return enabled;
}

export const sounds = {
  click: () => play('click'),
  hover: () => play('hover'),
  nav: () => play('click'),
  whoosh: () => play('whoosh'),
  send: () => play('send'),
  receive: () => play('receive'),
  chime: () => play('chime'),
  toggleOn: () => play('toggleOn'),
  toggleOff: () => play('toggleOff'),
};
