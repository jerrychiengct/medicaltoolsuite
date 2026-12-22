import React, { useState } from 'react';

export const QsofaTool = () => {
  const [rr, setRr] = useState(false); // >= 22
  const [ams, setAms] = useState(false); // GCS < 15
  const [sbp, setSbp] = useState(false); // <= 100

  const score = (rr ? 1 : 0) + (ams ? 1 : 0) + (sbp ? 1 : 0);
  const positive = score >= 2;

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-4">qSOFA Score</h2>
      <p className="text-sm text-slate-500 mb-6">Quick Sepsis Related Organ Failure Assessment. Use to identify patients with suspected infection who are at high risk for poor outcomes.</p>

      <div className="space-y-4">
        <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-all ${rr ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200'}`}>
          <input type="checkbox" checked={rr} onChange={e => setRr(e.target.checked)} className="w-5 h-5 mr-3 accent-[#234C6A]" />
          <span className="font-semibold text-slate-800">Respiratory Rate ≥ 22 /min</span>
        </label>

        <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-all ${ams ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200'}`}>
          <input type="checkbox" checked={ams} onChange={e => setAms(e.target.checked)} className="w-5 h-5 mr-3 accent-[#234C6A]" />
          <span className="font-semibold text-slate-800">Altered Mental Status (GCS &lt; 15)</span>
        </label>

        <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-all ${sbp ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200'}`}>
          <input type="checkbox" checked={sbp} onChange={e => setSbp(e.target.checked)} className="w-5 h-5 mr-3 accent-[#234C6A]" />
          <span className="font-semibold text-slate-800">Systolic BP ≤ 100 mmHg</span>
        </label>
      </div>

      <div className={`mt-8 p-6 rounded-xl text-center border-2 ${positive ? 'bg-red-100 border-red-200 text-red-900' : 'bg-green-50 border-green-100 text-green-900'}`}>
         <div className="text-sm uppercase font-bold opacity-70">qSOFA Score</div>
         <div className="text-5xl font-black mt-1 mb-2">{score}</div>
         <div className="font-bold text-lg">{positive ? "High Risk (Positive)" : "Not High Risk (Negative)"}</div>
         <div className="text-sm mt-2 opacity-80">
           {positive ? "Consider sepsis workup, lactate measurement, and escalation." : "Monitor; score < 2 does not rule out sepsis but indicates lower risk."}
         </div>
      </div>
    </div>
  );
};
