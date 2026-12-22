import React, { useState } from 'react';

export const GcsTool = () => {
  const [e, setE] = useState(4);
  const [v, setV] = useState(5);
  const [m, setM] = useState(6);

  const total = e + v + m;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-6">Glasgow Coma Scale (Adult)</h2>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="font-bold text-[#1B3C53]">Eye Opening (E)</label>
          <select value={e} onChange={ev => setE(Number(ev.target.value))} className="w-full p-2 border rounded">
            <option value={4}>4 - Spontaneous</option>
            <option value={3}>3 - To sound</option>
            <option value={2}>2 - To pressure</option>
            <option value={1}>1 - None</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="font-bold text-[#1B3C53]">Verbal Response (V)</label>
          <select value={v} onChange={ev => setV(Number(ev.target.value))} className="w-full p-2 border rounded">
            <option value={5}>5 - Oriented</option>
            <option value={4}>4 - Confused</option>
            <option value={3}>3 - Words</option>
            <option value={2}>2 - Sounds</option>
            <option value={1}>1 - None</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="font-bold text-[#1B3C53]">Motor Response (M)</label>
          <select value={m} onChange={ev => setM(Number(ev.target.value))} className="w-full p-2 border rounded">
            <option value={6}>6 - Obey commands</option>
            <option value={5}>5 - Localising</option>
            <option value={4}>4 - Normal flexion</option>
            <option value={3}>3 - Abnormal flexion</option>
            <option value={2}>2 - Extension</option>
            <option value={1}>1 - None</option>
          </select>
        </div>

        <div className="mt-8 p-6 bg-[#234C6A] text-white rounded-xl text-center">
           <div className="text-sm opacity-80 uppercase tracking-widest font-bold">Total GCS Score</div>
           <div className="text-6xl font-black mt-2">{total}</div>
           <div className="text-lg opacity-90 mt-2">E{e} V{v} M{m}</div>
           {total <= 8 && <div className="mt-4 bg-red-500 text-white px-3 py-1 rounded inline-block text-sm font-bold">Comatose - Protect Airway</div>}
        </div>
      </div>
    </div>
  );
};
