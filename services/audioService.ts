
import { REPO_URL, NOTE_EXT, ALL_KEYS } from '../constants';

class AudioService {
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private buffers: Record<string, AudioBuffer> = {};
  private isLoading = false;

  async init() {
    if (this.audioCtx) return;
    this.audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.masterGain = this.audioCtx.createGain();
    this.masterGain.gain.value = 0.8;
    this.masterGain.connect(this.audioCtx.destination);
    await this.loadSamples();
  }

  setVolume(volume: number) {
    if (this.masterGain) {
      this.masterGain.gain.value = volume;
    }
  }

  private async loadSamples() {
    if (this.isLoading) return;
    this.isLoading = true;

    const promises = ALL_KEYS.map(async (key) => {
      try {
        const response = await fetch(`${REPO_URL}${key.note}${NOTE_EXT}`);
        const arrayBuffer = await response.arrayBuffer();
        if (this.audioCtx) {
          const audioBuffer = await this.audioCtx.decodeAudioData(arrayBuffer);
          this.buffers[key.note] = audioBuffer;
        }
      } catch (e) {
        console.error(`Failed to load note ${key.note}`, e);
      }
    });

    await Promise.all(promises);
    this.isLoading = false;
  }

  playNote(note: string) {
    if (!this.audioCtx || !this.buffers[note] || !this.masterGain) return;

    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    const source = this.audioCtx.createBufferSource();
    source.buffer = this.buffers[note];
    
    const noteGain = this.audioCtx.createGain();
    noteGain.gain.setValueAtTime(1, this.audioCtx.currentTime);
    
    source.connect(noteGain);
    noteGain.connect(this.masterGain);
    source.start(0);
  }
}

export const audioService = new AudioService();
