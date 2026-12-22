import React, { useState } from 'react';

export const MapTool = () => {
  const [sbp, setSbp] = useState('');
  const [dbp, setDbp] = useState('');

  const map = sbp && dbp ? ((Number(sbp) + (2 * Number(dbp))) / 3).toFixed(1) : null;

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-4">MAP Calculator</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Systolic BP (mmHg)</label>
          <input type="number" value={sbp} onChange={e => setSbp(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Diastolic BP (mmHg)</label>
          <input type="number" value={dbp} onChange={e => setDbp(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        {map && (
          <div className="p-4 bg-blue-50 rounded-lg text-center">
            <div className="text-sm text-slate-500">Mean Arterial Pressure</div>
            <div className="text-3xl font-bold text-[#234C6A]">{map} mmHg</div>
            <div className="text-xs text-slate-400 mt-1">Normal: 70-100 mmHg</div>
          </div>
        )}
      </div>
    </div>
  );
};
