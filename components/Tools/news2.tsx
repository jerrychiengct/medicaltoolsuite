import React, { useState } from 'react';

const NEWS2_OPTS = {
  rr: [
    { label: '≤ 8', score: 3 },
    { label: '9-11', score: 1 },
    { label: '12-20', score: 0 },
    { label: '21-24', score: 2 },
    { label: '≥ 25', score: 3 },
  ],
  spo2_1: [ // Scale 1
    { label: '≤ 91', score: 3 },
    { label: '92-93', score: 2 },
    { label: '94-95', score: 1 },
    { label: '≥ 96', score: 0 },
  ],
  spo2_2: [ // Scale 2 (COPD)
    { label: '≤ 83', score: 3 },
    { label: '84-85', score: 2 },
    { label: '86-87', score: 1 },
    { label: '88-92 (Target)', score: 0 },
    { label: '93-94', score: 1 },
    { label: '95-96', score: 2 },
    { label: '≥ 97', score: 3 },
  ],
  air: [
    { label: 'Air', score: 0 },
    { label: 'Oxygen', score: 2 },
  ],
  sbp: [
    { label: '≤ 90', score: 3 },
    { label: '91-100', score: 2 },
    { label: '101-110', score: 1 },
    { label: '111-219', score: 0 },
    { label: '≥ 220', score: 3 },
  ],
  hr: [
    { label: '≤ 40', score: 3 },
    { label: '41-50', score: 1 },
    { label: '51-90', score: 0 },
    { label: '91-110', score: 1 },
    { label: '111-130', score: 2 },
    { label: '≥ 131', score: 3 },
  ],
  con: [
    { label: 'Alert', score: 0 },
    { label: 'CVPU (Confusion, Voice, Pain, Unresp)', score: 3 },
  ],
  temp: [
    { label: '≤ 35.0', score: 3 },
    { label: '35.1-36.0', score: 1 },
    { label: '36.1-38.0', score: 0 },
    { label: '38.1-39.0', score: 1 },
    { label: '≥ 39.1', score: 2 },
  ],
};

export const News2Tool = () => {
  const [scale2, setScale2] = useState(false);
  const [scores, setScores] = useState<{
    rr: number; spo2: number; air: number; sbp: number; hr: number; con: number; temp: number
  }>({
    rr: 0, spo2: 0, air: 0, sbp: 0, hr: 0, con: 0, temp: 0
  });

  const total = Object.values(scores).reduce((a, b) => (a as number) + (b as number), 0);

  const getRisk = (s: number, redFlag: boolean) => {
    if (s >= 7 || redFlag) return { risk: "High", action: "Urgent assessment by clinical team / Rapid Response. Continuous monitoring.", color: "bg-red-100 text-red-800" };
    if (s >= 5) return { risk: "Medium", action: "Urgent review by ward-based doctor. Hourly obs.", color: "bg-orange-100 text-orange-800" };
    if (s >= 1) return { risk: "Low", action: "Registered Nurse assessment. 4-6h obs.", color: "bg-yellow-100 text-yellow-800" };
    return { risk: "Low", action: "Frequency of monitoring per routine.", color: "bg-green-100 text-green-800" };
  };

  // Red flag logic: A score of 3 in any single parameter
  const redFlag = Object.values(scores).some(v => (v as number) === 3);
  const { risk, action, color } = getRisk(total as number, redFlag);

  const renderSelect = (key: keyof typeof scores, options: {label: string, score: number}[]) => (
    <div className="space-y-2">
      <div className="flex gap-2 flex-wrap">
        {options.map((opt, idx) => (
           <button
             key={idx}
             onClick={() => setScores(p => ({...p, [key]: opt.score}))}
             className={`px-3 py-2 text-sm rounded-lg border transition-all ${scores[key] === opt.score ? 'bg-[#234C6A] text-white border-[#234C6A]' : 'bg-white border-slate-200 hover:border-slate-400'}`}
           >
             {opt.label} <span className="opacity-50 text-xs ml-1">({opt.score})</span>
           </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200 space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-[#1B3C53]">NEWS2 Score</h2>
        <label className="flex items-center gap-2 cursor-pointer bg-slate-100 px-3 py-1 rounded">
          <input type="checkbox" checked={scale2} onChange={e => setScale2(e.target.checked)} />
          <span className="text-sm font-semibold">Use SpO₂ Scale 2 (COPD/Hypercapnic)</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div><h4 className="font-bold text-slate-700 mb-2">Respirations (breaths/min)</h4>{renderSelect('rr', NEWS2_OPTS.rr)}</div>
        <div><h4 className="font-bold text-slate-700 mb-2">SpO₂ (%)</h4>{renderSelect('spo2', scale2 ? NEWS2_OPTS.spo2_2 : NEWS2_OPTS.spo2_1)}</div>
        <div><h4 className="font-bold text-slate-700 mb-2">Air / Oxygen</h4>{renderSelect('air', NEWS2_OPTS.air)}</div>
        <div><h4 className="font-bold text-slate-700 mb-2">Systolic BP (mmHg)</h4>{renderSelect('sbp', NEWS2_OPTS.sbp)}</div>
        <div><h4 className="font-bold text-slate-700 mb-2">Pulse (bpm)</h4>{renderSelect('hr', NEWS2_OPTS.hr)}</div>
        <div><h4 className="font-bold text-slate-700 mb-2">Consciousness</h4>{renderSelect('con', NEWS2_OPTS.con)}</div>
        <div className="md:col-span-2"><h4 className="font-bold text-slate-700 mb-2">Temperature (°C)</h4>{renderSelect('temp', NEWS2_OPTS.temp)}</div>
      </div>

      <div className={`p-6 rounded-xl border-2 ${color.replace('bg-', 'border-').replace('100', '200')} ${color}`}>
        <div className="flex justify-between items-center mb-4">
           <div>
             <div className="text-sm uppercase font-bold opacity-70">Clinical Risk</div>
             <div className="text-4xl font-black">{risk}</div>
           </div>
           <div className="text-right">
             <div className="text-sm uppercase font-bold opacity-70">Total Score</div>
             <div className="text-5xl font-black">{total}</div>
           </div>
        </div>
        <div className="font-medium border-t border-black/10 pt-4">
          {action}
        </div>
      </div>
    </div>
  );
};
