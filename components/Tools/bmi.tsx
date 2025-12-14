import React, { useState } from 'react';

export const BmiTool = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState(''); // cm

  const bmi = weight && height ? (Number(weight) / Math.pow(Number(height) / 100, 2)).toFixed(1) : null;

  const getCategory = (val: number) => {
    if (val < 18.5) return "Underweight";
    if (val < 23) return "Normal (Asian)";
    if (val < 27.5) return "Overweight (Asian)";
    return "Obese (Asian)";
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-4">BMI Calculator</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Weight (kg)</label>
          <input type="number" value={weight} onChange={e => setWeight(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Height (cm)</label>
          <input type="number" value={height} onChange={e => setHeight(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        {bmi && (
          <div className="p-4 bg-green-50 rounded-lg text-center">
            <div className="text-sm text-slate-500">BMI</div>
            <div className="text-3xl font-bold text-[#234C6A]">{bmi}</div>
            <div className="font-bold text-slate-700 mt-2">{getCategory(Number(bmi))}</div>
            <div className="text-xs text-slate-400 mt-1">Asian cutoffs used (MOH Malaysia)</div>
          </div>
        )}
      </div>
    </div>
  );
};
