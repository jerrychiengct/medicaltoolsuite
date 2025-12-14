import React, { useState } from 'react';

export const ShockTool = () => {
  const [hr, setHr] = useState('');
  const [sbp, setSbp] = useState('');

  const si = hr && sbp ? (Number(hr) / Number(sbp)).toFixed(2) : null;
  const val = Number(si);

  let interp = "Normal";
  let color = "text-green-600";
  if (val >= 0.5 && val < 0.7) { interp = "Normal"; color = "text-green-600"; }
  else if (val >= 0.7 && val < 1.0) { interp = "Mild Shock (Occult)"; color = "text-yellow-600"; }
  else if (val >= 1.0) { interp = "Severe Shock"; color = "text-red-600"; }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-4">Shock Index (SI)</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Heart Rate (bpm)</label>
          <input type="number" value={hr} onChange={e => setHr(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Systolic BP (mmHg)</label>
          <input type="number" value={sbp} onChange={e => setSbp(e.target.value)} className="w-full p-2 border rounded" />
        </div>

        {si && (
           <div className="p-4 bg-slate-50 rounded-lg text-center border">
             <div className="text-sm text-slate-500">Shock Index</div>
             <div className="text-3xl font-bold text-[#234C6A]">{si}</div>
             <div className={`font-bold mt-2 ${color}`}>{interp}</div>
             <div className="text-xs text-slate-400 mt-2">Normal range: 0.5 – 0.7</div>
           </div>
        )}
      </div>
    </div>
  );
};
