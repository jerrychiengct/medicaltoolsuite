import React, { useState } from 'react';

export const PefrTool = () => {
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const calculatePefr = () => {
    if (!age || !height) return null;
    const h = Number(height) / 100;
    const a = Number(age);

    let pefr = 0;
    if (gender === 'male') {
        pefr = ((h * 5.48) + 1.58 - (a * 0.041)) * 60;
    } else {
        pefr = ((h * 3.72) + 2.24 - (a * 0.03)) * 60;
    }
    return Math.round(pefr);
  };

  const result = calculatePefr();

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-4">Predicted PEFR</h2>
      <div className="space-y-4">
        <div className="flex gap-4">
          <label className="flex items-center"><input type="radio" name="g" checked={gender === 'male'} onChange={() => setGender('male')} className="mr-2"/> Male</label>
          <label className="flex items-center"><input type="radio" name="g" checked={gender === 'female'} onChange={() => setGender('female')} className="mr-2"/> Female</label>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Age (years)</label>
          <input type="number" value={age} onChange={e => setAge(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Height (cm)</label>
          <input type="number" value={height} onChange={e => setHeight(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        {result && (
          <div className="p-4 bg-purple-50 rounded-lg text-center">
            <div className="text-sm text-slate-500">Predicted Peak Flow</div>
            <div className="text-3xl font-bold text-[#234C6A]">{result} L/min</div>
            <div className="text-xs text-slate-400 mt-1">Approximation based on standard formulas.</div>
          </div>
        )}
      </div>
    </div>
  );
};
