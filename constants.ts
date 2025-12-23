
import { PianoKey } from './types';

export const REPO_URL = 'https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/';
export const NOTE_EXT = '.mp3';

export const WHITE_KEYS: PianoKey[] = [
  { note: 'C3', keyboardKey: 'z', isBlack: false, label: 'C3' },
  { note: 'D3', keyboardKey: 'x', isBlack: false, label: 'D3' },
  { note: 'E3', keyboardKey: 'c', isBlack: false, label: 'E3' },
  { note: 'F3', keyboardKey: 'v', isBlack: false, label: 'F3' },
  { note: 'G3', keyboardKey: 'b', isBlack: false, label: 'G3' },
  { note: 'A3', keyboardKey: 'n', isBlack: false, label: 'A3' },
  { note: 'B3', keyboardKey: 'm', isBlack: false, label: 'B3' },
  { note: 'C4', keyboardKey: ',', isBlack: false, label: 'C4' },
  { note: 'D4', keyboardKey: '.', isBlack: false, label: 'D4' },
  { note: 'E4', keyboardKey: '/', isBlack: false, label: 'E4' },
  { note: 'F4', keyboardKey: 'q', isBlack: false, label: 'F4' },
  { note: 'G4', keyboardKey: 'w', isBlack: false, label: 'G4' },
  { note: 'A4', keyboardKey: 'e', isBlack: false, label: 'A4' },
  { note: 'B4', keyboardKey: 'r', isBlack: false, label: 'B4' },
];

export const BLACK_KEYS: PianoKey[] = [
  { note: 'Db3', keyboardKey: 's', isBlack: true, label: 'C#3', position: 5 },
  { note: 'Eb3', keyboardKey: 'd', isBlack: true, label: 'D#3', position: 12.14 },
  { note: 'Gb3', keyboardKey: 'g', isBlack: true, label: 'F#3', position: 26.42 },
  { note: 'Ab3', keyboardKey: 'h', isBlack: true, label: 'G#3', position: 33.57 },
  { note: 'Bb3', keyboardKey: 'j', isBlack: true, label: 'A#3', position: 40.71 },
  { note: 'Db4', keyboardKey: 'l', isBlack: true, label: 'C#4', position: 55 },
  { note: 'Eb4', keyboardKey: ';', isBlack: true, label: 'D#4', position: 62.14 },
  { note: 'Gb4', keyboardKey: '2', isBlack: true, label: 'F#4', position: 76.42 },
  { note: 'Ab4', keyboardKey: '3', isBlack: true, label: 'G#4', position: 83.57 },
  { note: 'Bb4', keyboardKey: '4', isBlack: true, label: 'A#4', position: 90.71 },
];

export const ALL_KEYS = [...WHITE_KEYS, ...BLACK_KEYS];
