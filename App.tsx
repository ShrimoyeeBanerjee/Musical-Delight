
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { WHITE_KEYS, BLACK_KEYS, ALL_KEYS } from './constants';
import { NoteEvent } from './types';
import { audioService } from './services/audioService';
import { generateMelody } from './services/geminiService';
import Visualizer from './components/Visualizer';

const App: React.FC = () => {
  const [volume, setVolume] = useState(0.8);
  const [showLabels, setShowLabels] = useState(true);
  const [activeNotes, setActiveNotes] = useState<Set<string>>(new Set());
  const [visualNotes, setVisualNotes] = useState<NoteEvent[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const keyboardRef = useRef<HTMLDivElement>(null);

  const MUSIC_ICONS = ['music_note', 'queue_music', 'audiotrack', 'graphic_eq'];

  useEffect(() => {
    audioService.init();
  }, []);

  useEffect(() => {
    audioService.setVolume(volume);
  }, [volume]);

  const triggerNote = useCallback((note: string, keyboardKey: string) => {
    audioService.playNote(note);
    setActiveNotes((prev) => new Set(prev).add(keyboardKey));

    // Calculate visual position
    if (keyboardRef.current) {
      const keyEl = keyboardRef.current.querySelector(`[data-key="${keyboardKey}"]`);
      if (keyEl) {
        const rect = keyEl.getBoundingClientRect();
        const parentRect = keyboardRef.current.getBoundingClientRect();
        const x = rect.left - parentRect.left + rect.width / 2;
        
        const newNote: NoteEvent = {
          note,
          id: Math.random().toString(36).substr(2, 9),
          x,
          icon: MUSIC_ICONS[Math.floor(Math.random() * MUSIC_ICONS.length)],
          rotation: Math.floor(Math.random() * 40) - 20, // -20 to 20 degrees
        };
        setVisualNotes((prev) => [...prev, newNote]);
        setTimeout(() => {
          setVisualNotes((prev) => prev.filter((n) => n.id !== newNote.id));
        }, 1500);
      }
    }

    setTimeout(() => {
      setActiveNotes((prev) => {
        const next = new Set(prev);
        next.delete(keyboardKey);
        return next;
      });
    }, 200);
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.repeat) return;
    const keyConfig = ALL_KEYS.find(k => k.keyboardKey === e.key.toLowerCase());
    if (keyConfig) {
      triggerNote(keyConfig.note, keyConfig.keyboardKey);
    }
  }, [triggerNote]);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    const keyConfig = ALL_KEYS.find(k => k.keyboardKey === e.key.toLowerCase());
    if (keyConfig) {
      setActiveNotes((prev) => {
        const next = new Set(prev);
        next.delete(keyConfig.keyboardKey);
        return next;
      });
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  const handleAiCompose = async () => {
    setIsAiLoading(true);
    try {
      const melody = await generateMelody("cheerful and fast");
      let delay = 0;
      melody.forEach((note) => {
        const keyConfig = ALL_KEYS.find(k => k.note === note);
        if (keyConfig) {
          setTimeout(() => {
            triggerNote(keyConfig.note, keyConfig.keyboardKey);
          }, delay);
          delay += 400;
        }
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 py-4 dark:border-slate-800 dark:bg-slate-900/90 dark:text-white">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <span className="material-symbols-outlined text-3xl">piano</span>
          </div>
          <div>
            <h2 className="text-lg font-bold leading-tight tracking-tight">Musical Delight</h2>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Playable Web Edition</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleAiCompose}
            disabled={isAiLoading}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium hover:bg-primary/20 transition disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-sm">{isAiLoading ? 'refresh' : 'auto_awesome'}</span>
            {isAiLoading ? 'AI Composing...' : 'AI Compose'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-5xl space-y-8">
          
          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-6 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 items-center justify-between">
            <div className="flex flex-1 items-center gap-4 w-full md:w-auto">
              <span className="material-symbols-outlined text-slate-400">volume_up</span>
              <div className="flex-1 max-w-xs space-y-1">
                <div className="flex justify-between text-xs font-medium text-slate-500">
                  <span>Master Volume</span>
                  <span>{Math.round(volume * 100)}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.01" 
                  value={volume} 
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #137fec 0%, #137fec ${volume * 100}%, #e2e8f0 ${volume * 100}%, #e2e8f0 100%)`
                  }}
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-primary border border-slate-200 dark:border-slate-700"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 border-t pt-4 w-full md:w-auto md:border-t-0 md:pt-0 md:border-l md:pl-6 border-slate-100 dark:border-slate-800">
              <span className="material-symbols-outlined text-slate-400">text_fields</span>
              <div className="flex items-center gap-3">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Note Names</p>
                <button 
                  onClick={() => setShowLabels(!showLabels)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${showLabels ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${showLabels ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Piano Area */}
          <div className="relative w-full select-none rounded-xl bg-[#1e1e1e] shadow-2xl ring-4 ring-slate-900 overflow-hidden" ref={keyboardRef}>
            <Visualizer notes={visualNotes} />
            
            <div className="relative flex h-[280px] md:h-[360px] bg-black">
              {/* Fall Lip */}
              <div className="absolute left-0 top-0 z-0 h-4 w-full bg-[#600a0a] shadow-inner opacity-90"></div>
              
              {/* White Keys */}
              <div className="flex h-full w-full px-[2px]">
                {WHITE_KEYS.map((key) => (
                  <div
                    key={key.note}
                    data-key={key.keyboardKey}
                    onMouseDown={() => triggerNote(key.note, key.keyboardKey)}
                    className={`piano-key-white group relative flex h-full flex-1 shrink-0 cursor-pointer flex-col justify-end rounded-b-[4px] border-r border-slate-300 border-l-[#fff] pb-4 text-center transition-all ${activeNotes.has(key.keyboardKey) ? 'active' : ''}`}
                  >
                    <div className={`mb-2 flex flex-col items-center transition-opacity duration-200 ${showLabels ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      <span className="text-[11px] font-bold text-slate-500 mb-0.5">{key.label}</span>
                      <span className="text-[9px] font-medium text-slate-400 uppercase">{key.keyboardKey}</span>
                    </div>
                    <div className={`absolute bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-primary transition-opacity ${activeNotes.has(key.keyboardKey) ? 'opacity-100' : 'opacity-0'}`} />
                  </div>
                ))}
              </div>

              {/* Black Keys */}
              <div className="absolute top-0 left-0 w-full h-[60%] pointer-events-none">
                {BLACK_KEYS.map((key) => (
                  <div
                    key={key.note}
                    data-key={key.keyboardKey}
                    onMouseDown={() => triggerNote(key.note, key.keyboardKey)}
                    style={{ left: `${key.position}%` }}
                    className={`piano-key-black pointer-events-auto absolute z-20 flex w-[4%] h-full cursor-pointer flex-col justify-end rounded-b-[3px] pb-4 text-center group transition-all ${activeNotes.has(key.keyboardKey) ? 'active' : ''}`}
                  >
                    <div className={`mb-2 flex flex-col items-center transition-opacity duration-200 ${showLabels ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      <span className="text-[9px] font-bold text-slate-400/80 mb-0.5">{key.label}</span>
                      <span className="text-[8px] font-medium text-slate-600 uppercase group-hover:text-white">{key.keyboardKey}</span>
                    </div>
                    <div className={`absolute bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary transition-opacity ${activeNotes.has(key.keyboardKey) ? 'opacity-100' : 'opacity-0'}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center text-slate-500 space-y-4">
            <p className="text-lg font-medium text-slate-700 dark:text-slate-300">Interact with mouse, touch, or keyboard keys as labeled.</p>
            <div className="flex justify-center gap-6 text-xs font-semibold uppercase tracking-wider">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">music_note</span> Polyphonic
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">touch_app</span> Multi-touch
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">psychology</span> Gemini AI Enabled
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
