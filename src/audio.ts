export type MusicTrack = {
  id: string;
  name: string;
  bpm: number;
  genre: string;
};

export const MUSIC_TRACKS: MusicTrack[] = [
  { id: "synthwave", name: "01 // NEON MAINFRAME", bpm: 112, genre: "Synthwave" },
  { id: "lofi", name: "02 // MIDNIGHT CODE", bpm: 84, genre: "Lofi Chill" },
  { id: "arcade", name: "03 // 8-BIT OVERDRIVE", bpm: 136, genre: "Chiptune" },
  { id: "space", name: "04 // ORBITAL DRIFT", bpm: 92, genre: "Ambient Synth" },
];

export type AudioState = {
  volume: number; // 0..100
  muted: boolean;
  bass: number; // -12..+12 dB
  treble: number; // -12..+12 dB
  musicPlaying: boolean;
  trackIndex: number;
  track: MusicTrack;
  activity: number; // 0..1 overall visual pulse
  bassEnergy: number; // 0..1 live low-frequency energy for 3D woofers
  trebleEnergy: number; // 0..1 live high-frequency energy for 3D EQ bars
};

export type AudioChangeDetail = {
  volume: number;
  muted: boolean;
  bass: number;
  treble: number;
  musicPlaying: boolean;
  trackIndex: number;
  track: MusicTrack;
};

const STORAGE_VOL_KEY = "ps-volume";
const STORAGE_MUTE_KEY = "ps-muted";
const STORAGE_BASS_KEY = "ps-bass";
const STORAGE_TREBLE_KEY = "ps-treble";
const AUDIO_EVENT = "ps-audio-change";

let volume = 70;
let muted = false;
let bass = 3; // Slight warm punch by default (-12..+12 dB)
let treble = 1; // Slight crisp sheen (-12..+12 dB)
let musicPlaying = false;
let trackIndex = 0;

let activity = 0;
let lastActivityAt = 0;

// Web Audio Graph: [Sources] -> bassFilter (lowshelf) -> trebleFilter (highshelf) -> masterGain -> analyser -> destination
let audioCtx: AudioContext | null = null;
let bassFilter: BiquadFilterNode | null = null;
let trebleFilter: BiquadFilterNode | null = null;
let masterGain: GainNode | null = null;
let analyser: AnalyserNode | null = null;
let fftData: Uint8Array | null = null;
let noiseBuffer: AudioBuffer | null = null;

// Restore persisted audio preferences
try {
  const savedVol = window.localStorage.getItem(STORAGE_VOL_KEY);
  if (savedVol !== null) {
    const parsed = parseInt(savedVol, 10);
    if (!Number.isNaN(parsed)) volume = Math.max(0, Math.min(100, parsed));
  }
  if (window.localStorage.getItem(STORAGE_MUTE_KEY) === "true") muted = true;

  const savedBass = window.localStorage.getItem(STORAGE_BASS_KEY);
  if (savedBass !== null) {
    const parsed = parseInt(savedBass, 10);
    if (!Number.isNaN(parsed)) bass = Math.max(-12, Math.min(12, parsed));
  }
  const savedTreble = window.localStorage.getItem(STORAGE_TREBLE_KEY);
  if (savedTreble !== null) {
    const parsed = parseInt(savedTreble, 10);
    if (!Number.isNaN(parsed)) treble = Math.max(-12, Math.min(12, parsed));
  }
} catch {
  // Ignore storage access errors
}

function getAudioGraph(): {
  ctx: AudioContext;
  input: AudioNode;
} | null {
  if (typeof window === "undefined") return null;

  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;

    audioCtx = new Ctx();

    bassFilter = audioCtx.createBiquadFilter();
    bassFilter.type = "lowshelf";
    bassFilter.frequency.value = 190;
    bassFilter.gain.value = bass;

    trebleFilter = audioCtx.createBiquadFilter();
    trebleFilter.type = "highshelf";
    trebleFilter.frequency.value = 3000;
    trebleFilter.gain.value = treble;

    masterGain = audioCtx.createGain();
    masterGain.gain.value = muted ? 0 : (volume / 100) * 0.42;

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.72;
    fftData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));

    bassFilter.connect(trebleFilter);
    trebleFilter.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);

    // Pre-generate 0.5s white noise buffer for snare & hi-hat percussion
    const sampleRate = audioCtx.sampleRate;
    noiseBuffer = audioCtx.createBuffer(1, Math.floor(sampleRate * 0.5), sampleRate);
    const channel = noiseBuffer.getChannelData(0);
    for (let i = 0; i < channel.length; i++) {
      channel[i] = Math.random() * 2 - 1;
    }
  }

  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }

  return { ctx: audioCtx, input: bassFilter! };
}

function syncAudioGraphNodes() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  if (bassFilter) {
    bassFilter.gain.setTargetAtTime(bass, now, 0.025);
  }
  if (trebleFilter) {
    trebleFilter.gain.setTargetAtTime(treble, now, 0.025);
  }
  if (masterGain) {
    const target = muted || volume <= 0 ? 0 : (volume / 100) * 0.42;
    masterGain.gain.setTargetAtTime(target, now, 0.025);
  }
}

function pulseSpeaker(strength = 0.85) {
  activity = Math.min(1, Math.max(activity, strength));
  lastActivityAt = performance.now();
}

function emitAudioChange() {
  syncAudioGraphNodes();
  try {
    window.localStorage.setItem(STORAGE_VOL_KEY, String(volume));
    window.localStorage.setItem(STORAGE_MUTE_KEY, String(muted));
    window.localStorage.setItem(STORAGE_BASS_KEY, String(bass));
    window.localStorage.setItem(STORAGE_TREBLE_KEY, String(treble));
  } catch {
    // Ignore storage errors
  }

  window.dispatchEvent(
    new CustomEvent<AudioChangeDetail>(AUDIO_EVENT, {
      detail: {
        volume,
        muted,
        bass,
        treble,
        musicPlaying,
        trackIndex,
        track: MUSIC_TRACKS[trackIndex],
      },
    })
  );
}

export type AudioFrameTelemetry = {
  volume: number;
  muted: boolean;
  activity: number;
  bassEnergy: number;
  trebleEnergy: number;
  streaming: boolean;
};

/**
 * Zero-allocation frame telemetry helper for the 60 FPS WebGL animation loop.
 */
export function fillAudioTelemetry(
  out: AudioFrameTelemetry,
  streaming: boolean
): AudioFrameTelemetry {
  const elapsed = (performance.now() - lastActivityAt) / 1000;
  const decayed = Math.max(0, activity - elapsed * 2.8);

  let bassEnergy = 0;
  let trebleEnergy = 0;

  if (!muted && volume > 0 && analyser && fftData && audioCtx?.state === "running") {
    analyser.getByteFrequencyData(fftData);
    let lowSum = 0;
    for (let i = 0; i < 6; i++) lowSum += fftData[i];
    bassEnergy = Math.min(1, (lowSum / (6 * 255)) * 1.65);

    let highSum = 0;
    for (let i = 12; i < 36; i++) highSum += fftData[i];
    trebleEnergy = Math.min(1, (highSum / (24 * 255)) * 2.2);
  }

  const silent = muted || volume === 0;
  out.volume = volume;
  out.muted = muted;
  out.activity = silent ? 0 : Math.max(decayed, bassEnergy * 0.95, trebleEnergy * 0.75);
  out.bassEnergy = silent ? 0 : Math.max(bassEnergy, decayed * 0.6);
  out.trebleEnergy = silent ? 0 : Math.max(trebleEnergy, decayed * 0.5);
  out.streaming = streaming;
  return out;
}

export function getAudioState(): AudioState {
  const elapsed = (performance.now() - lastActivityAt) / 1000;
  const decayed = Math.max(0, activity - elapsed * 2.8);

  let bassEnergy = 0;
  let trebleEnergy = 0;

  if (!muted && volume > 0 && analyser && fftData && audioCtx?.state === "running") {
    analyser.getByteFrequencyData(fftData);
    // Low bins (0..5 ≈ 0..1.8kHz) for woofer bass excursion
    let lowSum = 0;
    for (let i = 0; i < 6; i++) lowSum += fftData[i];
    bassEnergy = Math.min(1, (lowSum / (6 * 255)) * 1.65);

    // Mid-high bins (12..36) for treble sparkle
    let highSum = 0;
    for (let i = 12; i < 36; i++) highSum += fftData[i];
    trebleEnergy = Math.min(1, (highSum / (24 * 255)) * 2.2);
  }

  const combinedActivity =
    muted || volume === 0
      ? 0
      : Math.max(decayed, bassEnergy * 0.95, trebleEnergy * 0.75);

  return {
    volume,
    muted,
    bass,
    treble,
    musicPlaying,
    trackIndex,
    track: MUSIC_TRACKS[trackIndex],
    activity: combinedActivity,
    bassEnergy: muted || volume === 0 ? 0 : Math.max(bassEnergy, decayed * 0.6),
    trebleEnergy: muted || volume === 0 ? 0 : Math.max(trebleEnergy, decayed * 0.5),
  };
}

export function setVolume(nextVol: number, withBlip = true): number {
  const clamped = Math.max(0, Math.min(100, Math.round(nextVol)));
  volume = clamped;
  if (clamped > 0 && muted) muted = false;
  emitAudioChange();
  if (withBlip && !muted && clamped > 0 && !musicPlaying) {
    playVolumeBlip(clamped);
  }
  return volume;
}

export function adjustVolume(delta: number, withBlip = true): number {
  return setVolume(volume + delta, withBlip);
}

export function setMuted(nextMuted: boolean, withBlip = true): boolean {
  muted = nextMuted;
  emitAudioChange();
  if (withBlip && !muted && volume > 0 && !musicPlaying) {
    playVolumeBlip(volume);
  }
  return muted;
}

export function toggleMute(withBlip = true): boolean {
  return setMuted(!muted, withBlip);
}

export function setBass(nextDb: number): number {
  bass = Math.max(-12, Math.min(12, Math.round(nextDb)));
  emitAudioChange();
  if (!musicPlaying && !muted && volume > 0) {
    playTone(110, 0.09, "sine", 0.55);
  }
  return bass;
}

export function adjustBass(delta: number): number {
  return setBass(bass + delta);
}

export function setTreble(nextDb: number): number {
  treble = Math.max(-12, Math.min(12, Math.round(nextDb)));
  emitAudioChange();
  if (!musicPlaying && !muted && volume > 0) {
    playTone(2600, 0.055, "triangle", 0.35);
  }
  return treble;
}

export function adjustTreble(delta: number): number {
  return setTreble(treble + delta);
}

export function resetEq() {
  bass = 0;
  treble = 0;
  emitAudioChange();
}

export function onAudioChange(
  listener: (detail: AudioChangeDetail) => void
): () => void {
  const handler = (ev: Event) => {
    const detail = (ev as CustomEvent<AudioChangeDetail>).detail;
    if (detail) listener(detail);
  };
  window.addEventListener(AUDIO_EVENT, handler);
  return () => window.removeEventListener(AUDIO_EVENT, handler);
}

// ===========================================================================
// BUILT-IN PROCEDURAL RETRO SYNTH MUSIC ENGINE (4 TRACKS THROUGH BASS/TREBLE EQ)
// ===========================================================================
let musicTimer: number | undefined;
let musicStep = 0;

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function scheduleSynthNote(
  ctx: AudioContext,
  dest: AudioNode,
  midi: number,
  startTime: number,
  duration: number,
  type: OscillatorType,
  peakGain: number,
  cutoffHz = 2800,
  detune = 0
) {
  const osc = ctx.createOscillator();
  const filt = ctx.createBiquadFilter();
  const env = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(midiToFreq(midi), startTime);
  if (detune !== 0) osc.detune.setValueAtTime(detune, startTime);

  filt.type = "lowpass";
  filt.frequency.setValueAtTime(cutoffHz, startTime);
  filt.frequency.exponentialRampToValueAtTime(
    Math.max(220, cutoffHz * 0.45),
    startTime + duration
  );

  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(filt);
  filt.connect(env);
  env.connect(dest);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function scheduleKick(ctx: AudioContext, dest: AudioNode, startTime: number, punch = 0.48) {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(145, startTime);
  osc.frequency.exponentialRampToValueAtTime(42, startTime + 0.14);

  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(punch, startTime + 0.006);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.22);

  osc.connect(env);
  env.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + 0.24);
}

function scheduleSnare(ctx: AudioContext, dest: AudioNode, startTime: number, level = 0.16) {
  if (!noiseBuffer) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const filt = ctx.createBiquadFilter();
  filt.type = "bandpass";
  filt.frequency.value = 1800;
  filt.Q.value = 0.9;

  const env = ctx.createGain();
  env.gain.setValueAtTime(level, startTime);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.13);

  src.connect(filt);
  filt.connect(env);
  env.connect(dest);
  src.start(startTime);
  src.stop(startTime + 0.15);
}

function scheduleHat(ctx: AudioContext, dest: AudioNode, startTime: number, level = 0.065) {
  if (!noiseBuffer) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const filt = ctx.createBiquadFilter();
  filt.type = "highpass";
  filt.frequency.value = 6200;

  const env = ctx.createGain();
  env.gain.setValueAtTime(level, startTime);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);

  src.connect(filt);
  filt.connect(env);
  env.connect(dest);
  src.start(startTime);
  src.stop(startTime + 0.055);
}

function playMusicStep() {
  if (!musicPlaying) return;
  const graph = getAudioGraph();
  if (!graph) return;

  const { ctx, input } = graph;
  const now = ctx.currentTime + 0.015;
  const track = MUSIC_TRACKS[trackIndex];
  const stepSec = 60 / track.bpm / 4; // 16th-note step
  const s = musicStep % 64;
  const bar = Math.floor(s / 16);
  const beatStep = s % 16;

  if (track.id === "synthwave") {
    // D minor progression: Dm -> Bb -> C -> Am
    const roots = [38, 34, 36, 33];
    const chords = [
      [50, 53, 57],
      [46, 50, 53],
      [48, 52, 55],
      [45, 48, 52],
    ];
    const arp = [62, 65, 69, 74, 69, 65, 62, 69];

    // Driving 8th-note analog saw bassline
    if (beatStep % 2 === 0) {
      const oct = beatStep % 4 === 2 ? 12 : 0;
      scheduleSynthNote(ctx, input, roots[bar] + oct, now, stepSec * 1.75, "sawtooth", 0.24, 620);
    }
    // Warm pad chord at bar start
    if (beatStep === 0) {
      for (const n of chords[bar]) {
        scheduleSynthNote(ctx, input, n, now, stepSec * 14, "triangle", 0.075, 1600, 4);
      }
    }
    // Shimmering 16th arpeggio
    if (beatStep % 2 === 1) {
      const note = arp[(beatStep + bar * 2) % arp.length] + (bar === 1 ? -4 : bar === 2 ? -2 : 0);
      scheduleSynthNote(ctx, input, note, now, stepSec * 1.4, "square", 0.065, 3600);
    }
    // Four-on-the-floor kick + snare on 2 & 4 + 8th hats
    if (beatStep % 4 === 0) scheduleKick(ctx, input, now, 0.5);
    if (beatStep === 4 || beatStep === 12) scheduleSnare(ctx, input, now, 0.16);
    if (beatStep % 2 === 0) scheduleHat(ctx, input, now, beatStep % 4 === 2 ? 0.08 : 0.045);
  } else if (track.id === "lofi") {
    // Mellow jazzy Fmaj7 -> Dm9 -> Gm7 -> C9
    const roots = [41, 38, 43, 36];
    const chords = [
      [53, 57, 60, 64],
      [50, 53, 57, 64],
      [55, 58, 62, 65],
      [48, 52, 55, 62],
    ];
    const melody = [72, 0, 69, 0, 67, 65, 0, 69, 0, 64, 0, 67, 65, 0, 62, 0];

    // Electric piano warm chords
    if (beatStep === 0 || beatStep === 10) {
      for (const n of chords[bar]) {
        scheduleSynthNote(ctx, input, n, now, stepSec * 8, "triangle", 0.07, 1300, -5);
      }
    }
    // Deep mellow sub bass
    if (beatStep === 0 || beatStep === 6 || beatStep === 10) {
      scheduleSynthNote(ctx, input, roots[bar], now, stepSec * 3.5, "sine", 0.34, 420);
    }
    // Gentle bell melody
    const mNote = melody[(beatStep + bar * 4) % melody.length];
    if (mNote > 0 && beatStep % 2 === 0) {
      scheduleSynthNote(ctx, input, mNote, now, stepSec * 2.4, "sine", 0.09, 2600);
    }
    // Chill boom-bap groove
    if (beatStep === 0 || beatStep === 7 || beatStep === 10) scheduleKick(ctx, input, now, 0.42);
    if (beatStep === 4 || beatStep === 12) scheduleSnare(ctx, input, now, 0.11);
    if (beatStep % 2 === 0) scheduleHat(ctx, input, now, 0.045);
  } else if (track.id === "arcade") {
    // Upbeat 8-bit chiptune in C minor
    const roots = [48, 44, 46, 43];
    const lead = [
      72, 75, 79, 75, 84, 79, 75, 72,
      70, 74, 77, 74, 82, 77, 74, 70,
    ];
    // Bouncy octave chip bass
    if (beatStep % 2 === 0) {
      const oct = beatStep % 4 === 2 ? 12 : 0;
      scheduleSynthNote(ctx, input, roots[bar] - 12 + oct, now, stepSec * 1.4, "triangle", 0.3, 1200);
    }
    // Energetic square lead
    const lNote = lead[beatStep] + (bar === 1 ? -4 : bar === 2 ? -2 : bar === 3 ? -5 : 0);
    if (beatStep % 2 === 0 || beatStep === 15) {
      scheduleSynthNote(ctx, input, lNote, now, stepSec * 1.3, "square", 0.095, 4200);
    }
    if (beatStep % 4 === 0) scheduleKick(ctx, input, now, 0.44);
    if (beatStep === 4 || beatStep === 12) scheduleSnare(ctx, input, now, 0.14);
    scheduleHat(ctx, input, now, beatStep % 2 === 0 ? 0.06 : 0.03);
  } else {
    // Orbital Drift — deep cosmic space synth in A minor
    const roots = [33, 29, 36, 31];
    const pads = [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [60, 64, 67, 71],
      [55, 59, 62, 67],
    ];
    const bells = [76, 0, 0, 72, 0, 79, 0, 0, 74, 0, 0, 71, 0, 76, 0, 0];

    if (beatStep === 0) {
      scheduleSynthNote(ctx, input, roots[bar], now, stepSec * 14, "sine", 0.34, 380);
      for (const n of pads[bar]) {
        scheduleSynthNote(ctx, input, n, now, stepSec * 15, "sawtooth", 0.045, 950, 6);
      }
    }
    const bell = bells[beatStep];
    if (bell > 0) {
      scheduleSynthNote(ctx, input, bell, now, stepSec * 4.5, "sine", 0.085, 3800);
    }
    if (beatStep === 0 || beatStep === 8) scheduleKick(ctx, input, now, 0.32);
    if (beatStep % 4 === 2) scheduleHat(ctx, input, now, 0.035);
  }

  musicStep++;
  pulseSpeaker(0.32);
}

function restartMusicScheduler() {
  if (musicTimer !== undefined) {
    window.clearInterval(musicTimer);
    musicTimer = undefined;
  }
  if (!musicPlaying) return;
  const track = MUSIC_TRACKS[trackIndex];
  const stepMs = Math.round((60 / track.bpm / 4) * 1000);
  playMusicStep();
  musicTimer = window.setInterval(playMusicStep, stepMs);
}

export function startMusic(trackIdOrIndex?: string | number): MusicTrack {
  if (typeof trackIdOrIndex === "number") {
    trackIndex =
      ((trackIdOrIndex % MUSIC_TRACKS.length) + MUSIC_TRACKS.length) %
      MUSIC_TRACKS.length;
  } else if (typeof trackIdOrIndex === "string") {
    const idx = MUSIC_TRACKS.findIndex(
      (t) => t.id === trackIdOrIndex.toLowerCase()
    );
    if (idx !== -1) trackIndex = idx;
  }
  getAudioGraph();
  if (muted) muted = false;
  if (volume === 0) volume = 60;
  musicPlaying = true;
  musicStep = 0;
  emitAudioChange();
  restartMusicScheduler();
  return MUSIC_TRACKS[trackIndex];
}

export function stopMusic() {
  musicPlaying = false;
  if (musicTimer !== undefined) {
    window.clearInterval(musicTimer);
    musicTimer = undefined;
  }
  emitAudioChange();
}

export function toggleMusic(): boolean {
  if (musicPlaying) {
    stopMusic();
    return false;
  }
  startMusic();
  return true;
}

export function nextTrack(): MusicTrack {
  trackIndex = (trackIndex + 1) % MUSIC_TRACKS.length;
  musicStep = 0;
  if (!musicPlaying) {
    return startMusic(trackIndex);
  }
  emitAudioChange();
  restartMusicScheduler();
  return MUSIC_TRACKS[trackIndex];
}

export function prevTrack(): MusicTrack {
  trackIndex = (trackIndex - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
  musicStep = 0;
  if (!musicPlaying) {
    return startMusic(trackIndex);
  }
  emitAudioChange();
  restartMusicScheduler();
  return MUSIC_TRACKS[trackIndex];
}

// ===========================================================================
// RETRO MAINFRAME / ARCADE WEB AUDIO SYNTH SFX (ROUTED THROUGH BASS/TREBLE EQ)
// ===========================================================================

export function playTone(
  freq: number,
  duration = 0.08,
  type: OscillatorType = "square",
  gainScale = 1,
  endFreq?: number
) {
  if (muted || volume <= 0) return;
  const graph = getAudioGraph();
  if (!graph) return;

  const { ctx, input } = graph;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const peak = 0.45 * gainScale;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, endFreq),
      now + duration
    );
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peak, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(input);

  osc.start(now);
  osc.stop(now + duration + 0.02);

  pulseSpeaker(Math.min(1, 0.45 + gainScale * 0.45));
}

export function playVolumeBlip(vol: number) {
  const pitch = 280 + (vol / 100) * 520;
  playTone(pitch, 0.065, "triangle", 0.75);
}

export function playKeyClick() {
  playTone(620 + Math.random() * 110, 0.022, "square", 0.14);
}

export function playEat() {
  playTone(520, 0.06, "square", 0.65, 780);
  window.setTimeout(() => playTone(880, 0.08, "square", 0.55), 55);
}

export function playBonus() {
  playTone(587, 0.07, "square", 0.65);
  window.setTimeout(() => playTone(880, 0.07, "square", 0.65), 65);
  window.setTimeout(() => playTone(1174, 0.11, "triangle", 0.7), 130);
}

export function playPaddleHit() {
  playTone(340, 0.055, "square", 0.65, 420);
}

export function playWallHit() {
  playTone(230, 0.04, "triangle", 0.45);
}

export function playBrickHit(row = 0) {
  const freq = 420 + (5 - Math.min(5, row)) * 75;
  playTone(freq, 0.075, "square", 0.7, freq * 1.18);
}

export function playLaser() {
  playTone(920, 0.08, "sawtooth", 0.45, 240);
}

export function playExplosion() {
  playTone(170, 0.14, "sawtooth", 0.75, 48);
}

export function playGameStart() {
  playTone(392, 0.07, "square", 0.6);
  window.setTimeout(() => playTone(523, 0.07, "square", 0.6), 75);
  window.setTimeout(() => playTone(659, 0.12, "square", 0.7), 150);
}

export function playGameOver() {
  playTone(392, 0.12, "sawtooth", 0.7, 330);
  window.setTimeout(() => playTone(311, 0.12, "sawtooth", 0.7, 261), 130);
  window.setTimeout(() => playTone(233, 0.24, "sawtooth", 0.75, 130), 260);
}

export function playPowerToggle(on: boolean) {
  if (on) {
    playTone(160, 0.18, "sine", 0.55, 520);
  } else {
    playTone(460, 0.18, "sine", 0.55, 95);
  }
}
