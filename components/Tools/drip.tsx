import React, { useState } from 'react';

export const DripTool = () => {
  const [vol, setVol] = useState('');
  const [time, setTime] = useState(''); // hours
  const [dropFactor, setDropFactor] = useState('20'); // gtt/mL

  const rate = vol && time ? (Number(vol) / Number(time)).toFixed(1) : null;
  const gttMin = vol && time ? Math.round((Number(vol) * Number(dropFactor)) / (Number(time) * 60)) : null;

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-4">IV Drip Rate</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Total Volume (mL)</label>
          <input type="number" value={vol} onChange={e => setVol(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Time (Hours)</label>
          <input type="number" value={time} onChange={e => setTime(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Drop Factor (gtt/mL)</label>
          <select value={dropFactor} onChange={e => setDropFactor(e.target.value)} className="w-full p-2 border rounded bg-white">
            <option value="10">10 (Blood set)</option>
            <option value="15">15 (Standard)</option>
            <option value="20">20 (Standard)</option>
            <option value="60">60 (Microdrip/Paeds)</option>
          </select>
        </div>

        {rate && gttMin !== null && (
          <div className="grid grid-cols-2 gap-4 mt-4">
             <div className="p-4 bg-slate-100 rounded-lg text-center">
               <div className="text-xs text-slate-500">Flow Rate</div>
               <div className="text-xl font-bold text-[#234C6A]">{rate} mL/hr</div>
             </div>
             <div className="p-4 bg-blue-50 rounded-lg text-center">
               <div className="text-xs text-slate-500">Drip Rate</div>
               <div className="text-xl font-bold text-[#234C6A]">{gttMin} gtt/min</div>
               <div className="text-xs text-slate-400">({(gttMin/4).toFixed(0)} drops / 15 sec)</div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};
