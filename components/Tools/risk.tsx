import React, { useState } from 'react';

const WELLS_DVT_CRITERIA = [
  { id: 'cancer', label: 'Active cancer (treatment within 6mo or palliative)', points: 1 },
  { id: 'paralysis', label: 'Paralysis, paresis, or plaster immobilization of legs', points: 1 },
  { id: 'bedridden', label: 'Bedridden >3d or major surgery within 12wk', points: 1 },
  { id: 'tenderness', label: 'Localized tenderness along deep venous system', points: 1 },
  { id: 'swollen', label: 'Entire leg swollen', points: 1 },
  { id: 'calf', label: 'Calf swelling >3cm vs other leg', points: 1 },
  { id: 'edema', label: 'Pitting edema (greater in symptomatic leg)', points: 1 },
  { id: 'veins', label: 'Collateral superficial veins (non-varicose)', points: 1 },
  { id: 'history', label: 'Previous documented DVT', points: 1 },
  { id: 'alternative', label: 'Alternative diagnosis at least as likely as DVT', points: -2 },
];

export const RiskScoresTool = () => {
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const score = WELLS_DVT_CRITERIA.reduce((acc, item) => acc + (selected[item.id] ? item.points : 0), 0);

  let risk = "Low Risk";
  let prob = "Probability ~5%";
  if (score >= 1 && score <= 2) { risk = "Moderate Risk"; prob = "Probability ~17%"; }
  else if (score >= 3) { risk = "High Risk"; prob = "Probability ~17-53%"; }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-[#1B3C53] mb-2">Wells' Criteria for DVT</h2>
        <p className="text-sm text-slate-500 mb-6">Calculates risk of Deep Vein Thrombosis.</p>

        <div className="space-y-2">
          {WELLS_DVT_CRITERIA.map(c => (
             <label key={c.id} className={`flex items-start p-3 rounded-lg border cursor-pointer hover:bg-slate-50 ${selected[c.id] ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200'}`}>
                <input
                  type="checkbox"
                  className="mt-1 mr-3 w-4 h-4"
                  checked={!!selected[c.id]}
                  onChange={e => setSelected(p => ({...p, [c.id]: e.target.checked}))}
                />
                <div className="flex-1">
                  <span className="font-medium text-slate-800">{c.label}</span>
                  <span className={`float-right text-xs font-bold px-2 py-0.5 rounded ${c.points > 0 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {c.points > 0 ? '+' : ''}{c.points}
                  </span>
                </div>
             </label>
          ))}
        </div>

        <div className="mt-8 p-6 bg-[#234C6A] text-white rounded-xl flex items-center justify-between">
           <div>
             <div className="text-sm uppercase font-bold opacity-70">Wells Score</div>
             <div className="text-5xl font-black">{score}</div>
           </div>
           <div className="text-right">
             <div className="text-2xl font-bold">{risk}</div>
             <div className="text-sm opacity-80">{prob}</div>
           </div>
        </div>
      </div>
    </div>
  );
};
