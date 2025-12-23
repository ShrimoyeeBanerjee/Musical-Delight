
import React from 'react';
import { NoteEvent } from '../types';

interface VisualizerProps {
  notes: NoteEvent[];
}

const Visualizer: React.FC<VisualizerProps> = ({ notes }) => {
  return (
    <div className="relative h-32 w-full overflow-hidden rounded-t-xl bg-gradient-to-b from-transparent to-primary/5 border-b border-white/5">
      <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      </div>
      {notes.map((note) => (
        <div
          key={note.id}
          className="visualizer-note absolute bottom-0 flex items-center justify-center pointer-events-none text-primary"
          style={{
            left: `calc(${note.x}px - 0.75rem)`,
            transform: `rotate(${note.rotation}deg)`,
            textShadow: '0 0 10px rgba(19, 127, 236, 0.8)',
          }}
        >
          <span className="material-symbols-outlined text-3xl font-bold">
            {note.icon}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Visualizer;
