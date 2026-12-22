import React, { useState, useEffect } from 'react';

export const TimerTool = () => {
  const [active, setActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [mode, setMode] = useState<'CPR' | 'Rhythm'>('CPR');

  useEffect(() => {
    let interval: any = null;
    if (active) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else if (!active && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [active, seconds]);

  const toggle = () => setActive(!active);
  const reset = () => {
    setActive(false);
    setSeconds(0);
  };

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // CPR Cycle: 2 minutes
  const isCprCheck = mode === 'CPR' && seconds > 0 && seconds % 120 === 0;

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-xl shadow-lg border border-slate-200 text-center">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-6">Resuscitation Timer</h2>

      <div className="flex justify-center gap-4 mb-8">
        <button onClick={() => { setMode('CPR'); reset(); }} className={`px-4 py-1 rounded-full text-sm font-bold ${mode === 'CPR' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-500'}`}>CPR (2 min)</button>
        <button onClick={() => { setMode('Rhythm'); reset(); }} className={`px-4 py-1 rounded-full text-sm font-bold ${mode === 'Rhythm' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>General Timer</button>
      </div>

      <div className={`text-8xl font-black font-mono mb-8 tabular-nums ${isCprCheck ? 'text-red-600 animate-pulse' : 'text-[#234C6A]'}`}>
        {formatTime(seconds)}
      </div>

      {isCprCheck && <div className="mb-4 text-2xl font-bold text-red-600 animate-bounce">CHECK RHYTHM / PULSE!</div>}

      <div className="flex justify-center gap-4">
        <button
          onClick={toggle}
          className={`w-24 h-24 rounded-full flex items-center justify-center text-xl font-bold shadow-lg transition-transform hover:scale-105 active:scale-95 ${active ? 'bg-yellow-400 text-yellow-900' : 'bg-green-500 text-white'}`}
        >
          {active ? 'PAUSE' : 'START'}
        </button>
        <button
          onClick={reset}
          className="w-24 h-24 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xl font-bold shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          RESET
        </button>
      </div>

      <div className="mt-8 text-sm text-slate-400">
        Use standard cardiac arrest protocols (PALS/ACLS). <br/>
        Metronome not included (approx 100-120 bpm).
      </div>
    </div>
  );
};
