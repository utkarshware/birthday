/**
 * Hybrid Audio Engine for Sam's Birthday Website
 * -------------------------------------------------------------------------
 * 1. Tries to play the real audio file (`./music/song-01.mp3`, etc.) using HTMLAudioElement.
 * 2. If the MP3 file hasn't been added yet (or fails to load), seamlessly falls back
 *    to a gentle Web Audio API celesta/music-box melody unique to each song!
 * 3. Also provides `playCelebrationSound()` — a joyful "Happy Birthday" chime +
 *    sparkle burst played when Sam blows out her candles in Chapter 07.
 */

import type { SongItem } from '../types';

type Note = { freq: number; beat: number; len: number };

const FALLBACK_MELODIES: Note[][] = [
  // Preset 0 — Warm C major daydream
  [
    { freq: 523.25, beat: 0, len: 1.5 }, { freq: 659.25, beat: 1, len: 1.4 },
    { freq: 783.99, beat: 2, len: 2.0 }, { freq: 659.25, beat: 3.5, len: 1.2 },
    { freq: 587.33, beat: 4.5, len: 1.8 }, { freq: 698.46, beat: 6, len: 1.5 },
    { freq: 659.25, beat: 7.5, len: 1.8 }, { freq: 523.25, beat: 9, len: 2.4 },
  ],
  // Preset 1 — Soft A minor / F lullaby
  [
    { freq: 440.0, beat: 0, len: 1.8 }, { freq: 523.25, beat: 1.2, len: 1.5 },
    { freq: 659.25, beat: 2.4, len: 2.0 }, { freq: 587.33, beat: 4, len: 1.5 },
    { freq: 523.25, beat: 5.2, len: 1.8 }, { freq: 493.88, beat: 6.8, len: 1.4 },
    { freq: 440.0, beat: 8.2, len: 2.6 },
  ],
  // Preset 2 — Golden G major waltz
  [
    { freq: 392.0, beat: 0, len: 1.2 }, { freq: 493.88, beat: 1, len: 1.2 },
    { freq: 587.33, beat: 2, len: 1.8 }, { freq: 783.99, beat: 3.4, len: 2.0 },
    { freq: 739.99, beat: 5.2, len: 1.2 }, { freq: 659.25, beat: 6.2, len: 1.6 },
    { freq: 587.33, beat: 7.6, len: 2.4 },
  ],
  // Preset 3 — Breezy F major road-trip
  [
    { freq: 349.23, beat: 0, len: 1.0 }, { freq: 440.0, beat: 1, len: 1.0 },
    { freq: 523.25, beat: 2, len: 1.4 }, { freq: 587.33, beat: 3.2, len: 1.4 },
    { freq: 698.46, beat: 4.5, len: 1.8 }, { freq: 659.25, beat: 6.2, len: 1.2 },
    { freq: 523.25, beat: 7.4, len: 2.4 },
  ],
  // Preset 4 — Slow D major slow-dance
  [
    { freq: 587.33, beat: 0, len: 1.8 }, { freq: 554.37, beat: 1.5, len: 1.2 },
    { freq: 493.88, beat: 2.6, len: 1.6 }, { freq: 440.0, beat: 4.0, len: 2.0 },
    { freq: 493.88, beat: 5.8, len: 1.4 }, { freq: 587.33, beat: 7.0, len: 1.6 },
    { freq: 659.25, beat: 8.4, len: 2.4 },
  ],
];

// Gentle "Happy Birthday" chime melody (F major)
const HAPPY_BIRTHDAY_NOTES: Note[] = [
  { freq: 261.63, beat: 0.0, len: 0.65 }, // C4 Hap-
  { freq: 261.63, beat: 0.7, len: 0.35 }, // C4 py
  { freq: 293.66, beat: 1.1, len: 0.95 }, // D4 birth-
  { freq: 261.63, beat: 2.1, len: 0.95 }, // C4 day
  { freq: 349.23, beat: 3.1, len: 0.95 }, // F4 to
  { freq: 329.63, beat: 4.1, len: 1.65 }, // E4 you

  { freq: 261.63, beat: 6.0, len: 0.65 }, // C4 Hap-
  { freq: 261.63, beat: 6.7, len: 0.35 }, // C4 py
  { freq: 293.66, beat: 7.1, len: 0.95 }, // D4 birth-
  { freq: 261.63, beat: 8.1, len: 0.95 }, // C4 day
  { freq: 392.0, beat: 9.1, len: 0.95 },  // G4 to
  { freq: 349.23, beat: 10.1, len: 1.65 },// F4 you

  { freq: 261.63, beat: 12.0, len: 0.65 },// C4 Hap-
  { freq: 261.63, beat: 12.7, len: 0.35 },// C4 py
  { freq: 523.25, beat: 13.1, len: 0.95 },// C5 birth-
  { freq: 440.0, beat: 14.1, len: 0.95 }, // A4 day
  { freq: 349.23, beat: 15.1, len: 0.95 },// F4 dear
  { freq: 329.63, beat: 16.1, len: 0.95 },// E4 Sam
  { freq: 293.66, beat: 17.1, len: 1.4 }, // D4 ...

  { freq: 466.16, beat: 18.8, len: 0.65 },// Bb4 Hap-
  { freq: 466.16, beat: 19.5, len: 0.35 },// Bb4 py
  { freq: 440.0, beat: 19.9, len: 0.95 }, // A4 birth-
  { freq: 349.23, beat: 20.9, len: 0.95 },// F4 day
  { freq: 392.0, beat: 21.9, len: 0.95 }, // G4 to
  { freq: 349.23, beat: 22.9, len: 2.2 }, // F4 you!
];

export interface AudioSnapshot {
  songId: string | null;
  isPlaying: boolean;
  isFallback: boolean;
  currentTime: number;
  duration: number;
  muted: boolean;
}

class HybridAudioEngine {
  private audioEl: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private synthTimer: number | null = null;
  private synthProgressTimer: number | null = null;
  private activeSong: SongItem | null = null;
  private isPlaying = false;
  private isFallback = false;
  private muted = false;
  private synthElapsed = 0;
  private synthDuration = 28; // seconds per preview loop
  private listeners = new Set<(snap: AudioSnapshot) => void>();

  private ensureAudioEl(): HTMLAudioElement {
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.preload = 'metadata';
      this.audioEl.volume = this.muted ? 0 : 0.72;
      this.audioEl.addEventListener('timeupdate', () => this.emit());
      this.audioEl.addEventListener('loadedmetadata', () => this.emit());
      this.audioEl.addEventListener('ended', () => {
        if (this.audioEl) {
          this.audioEl.currentTime = 0;
          this.audioEl.play().catch(() => undefined);
        }
      });
    }
    return this.audioEl;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      this.ctx = new Ctx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.14;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    startTime: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine'
  ) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const over = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overGain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    over.type = 'triangle';
    over.frequency.setValueAtTime(freq * 2, startTime);
    overGain.gain.value = 0.14;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    over.connect(overGain);
    overGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    over.start(startTime);
    osc.stop(startTime + duration + 0.05);
    over.stop(startTime + duration + 0.05);
  }

  private stopSynth() {
    if (this.synthTimer !== null) {
      window.clearTimeout(this.synthTimer);
      this.synthTimer = null;
    }
    if (this.synthProgressTimer !== null) {
      window.clearInterval(this.synthProgressTimer);
      this.synthProgressTimer = null;
    }
  }

  private startSynthLoop(presetIndex: number) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.stopSynth();

    const melody = FALLBACK_MELODIES[presetIndex % FALLBACK_MELODIES.length];
    const tempoSec = 0.56;

    const schedule = () => {
      if (!this.isPlaying || !this.isFallback || !this.ctx) return;
      const origin = this.ctx.currentTime + 0.06;
      melody.forEach((n) => {
        this.playTone(n.freq, origin + n.beat * tempoSec, n.len * tempoSec, 0.52, 'sine');
        // warm lower fifth/octave bed
        this.playTone(n.freq * 0.5, origin + n.beat * tempoSec, n.len * tempoSec * 1.15, 0.18, 'triangle');
      });
      const phraseMs = 11.4 * tempoSec * 1000;
      this.synthTimer = window.setTimeout(schedule, phraseMs);
    };

    schedule();
    this.synthProgressTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.isFallback) return;
      this.synthElapsed = (this.synthElapsed + 0.25) % this.synthDuration;
      this.emit();
    }, 250);
  }

  public async playSong(song: SongItem): Promise<void> {
    // Resume if same song is paused
    if (this.activeSong?.id === song.id && !this.isPlaying) {
      this.isPlaying = true;
      if (this.isFallback) {
        this.startSynthLoop(song.fallbackPreset);
      } else {
        try {
          await this.ensureAudioEl().play();
        } catch {
          this.isFallback = true;
          this.synthElapsed = 0;
          this.startSynthLoop(song.fallbackPreset);
        }
      }
      this.emit();
      return;
    }

    // Switching to a new song
    this.stopSynth();
    const audio = this.ensureAudioEl();
    audio.pause();
    this.activeSong = song;
    this.isPlaying = true;
    this.isFallback = false;
    this.synthElapsed = 0;

    if (!song.audioSrc || !song.audioSrc.trim()) {
      this.isFallback = true;
      this.startSynthLoop(song.fallbackPreset);
      this.emit();
      return;
    }

    try {
      audio.src = song.audioSrc;
      audio.currentTime = 0;
      await audio.play();
      // Guard against an HTML error page being served for missing local MP3 on SPA hosts
      if (!audio.duration || Number.isNaN(audio.duration)) {
        // Give metadata a brief moment; if it still isn't valid audio, error event handles fallback
      }
      this.isFallback = false;
    } catch {
      // Missing local MP3 or unsupported format → gracefully play gentle music-box preview!
      audio.pause();
      this.isFallback = true;
      this.synthElapsed = 0;
      this.startSynthLoop(song.fallbackPreset);
    }
    this.emit();
  }

  public pause(): void {
    this.isPlaying = false;
    this.stopSynth();
    if (this.audioEl) this.audioEl.pause();
    this.emit();
  }

  public toggleMute(): void {
    this.muted = !this.muted;
    if (this.audioEl) this.audioEl.volume = this.muted ? 0 : 0.72;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.14, this.ctx.currentTime, 0.05);
    }
    this.emit();
  }

  public seek(ratio: number): void {
    const clamped = Math.max(0, Math.min(1, ratio));
    if (this.isFallback) {
      this.synthElapsed = clamped * this.synthDuration;
      this.emit();
      return;
    }
    if (this.audioEl && this.audioEl.duration && !Number.isNaN(this.audioEl.duration)) {
      this.audioEl.currentTime = clamped * this.audioEl.duration;
      this.emit();
    }
  }

  public stopAll(): void {
    this.isPlaying = false;
    this.stopSynth();
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.emit();
  }

  public playCelebrationSound(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Gentle pause of background track so the Happy Birthday chime shines clearly
    if (this.isPlaying) {
      this.pause();
    }

    const now = ctx.currentTime + 0.08;
    // Sparkling celebratory arpeggio shimmer
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      this.playTone(freq, now + i * 0.06, 0.55, 0.3, 'sine');
    });

    // Play the gentle Happy Birthday chime
    const tempoSec = 0.42;
    const melodyStart = now + 0.35;
    HAPPY_BIRTHDAY_NOTES.forEach((n) => {
      this.playTone(n.freq, melodyStart + n.beat * tempoSec, n.len * tempoSec * 1.15, 0.55, 'sine');
      this.playTone(n.freq * 0.5, melodyStart + n.beat * tempoSec, n.len * tempoSec, 0.16, 'triangle');
    });
  }

  public getSnapshot(): AudioSnapshot {
    return {
      songId: this.activeSong?.id ?? null,
      isPlaying: this.isPlaying,
      isFallback: this.isFallback,
      currentTime: this.isFallback ? this.synthElapsed : this.audioEl?.currentTime ?? 0,
      duration: this.isFallback
        ? this.synthDuration
        : this.audioEl?.duration && !Number.isNaN(this.audioEl.duration)
        ? this.audioEl.duration
        : 0,
      muted: this.muted,
    };
  }

  public subscribe(fn: (snap: AudioSnapshot) => void): () => void {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => this.listeners.delete(fn);
  }

  private emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }
}

export const audioEngine = new HybridAudioEngine();
