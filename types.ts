
export interface PianoKey {
  note: string;
  keyboardKey: string;
  isBlack: boolean;
  label: string;
  position?: number; // percentage left for black keys
}

export interface NoteEvent {
  note: string;
  id: string;
  x: number;
  icon: string;
  rotation: number;
}
