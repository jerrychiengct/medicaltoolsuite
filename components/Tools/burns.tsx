import React, { useState } from 'react';

export const BurnsTool = () => {
  const [weight, setWeight] = useState('');
  const [bsa, setBsa] = useState('');

  const totalFluid = weight && bsa ? (4 * Number(weight) * Number(bsa)) : null;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-[#1B3C53] mb-4">Parkland Formula</h2>
        <p className="text-sm text-slate-500 mb-6">Fluid resuscitation for burns (4 mL x Kg x %TBSA). Give half in first 8 hours.</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
           <div>
             <label className="block text-sm font-medium text-slate-700">Weight (kg)</label>
             <input type="number" value={weight} onChange={e => setWeight(e.target.value)} className="w-full p-2 border rounded" />
           </div>
           <div>
             <label className="block text-sm font-medium text-slate-700">Total Body Surface Area Burned (%)</label>
             <input type="number" value={bsa} onChange={e => setBsa(e.target.value)} className="w-full p-2 border rounded" />
           </div>
        </div>

        {totalFluid && (
          <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 text-center">
             <div className="text-sm text-slate-500 uppercase font-bold">Total 24h Fluid Requirement (Ringer's Lactate)</div>
             <div className="text-4xl font-black text-[#234C6A] my-2">{Math.round(totalFluid)} mL</div>

             <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-orange-200">
               <div>
                 <div className="text-xs text-slate-500 font-bold uppercase">1st 8 Hours</div>
                 <div className="text-xl font-bold text-slate-800">{Math.round(totalFluid/2)} mL</div>
                 <div className="text-xs text-slate-400">Rate: {Math.round((totalFluid/2)/8)} mL/hr</div>
               </div>
               <div>
                 <div className="text-xs text-slate-500 font-bold uppercase">Next 16 Hours</div>
                 <div className="text-xl font-bold text-slate-800">{Math.round(totalFluid/2)} mL</div>
                 <div className="text-xs text-slate-400">Rate: {Math.round((totalFluid/2)/16)} mL/hr</div>
               </div>
             </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-[#1B3C53] mb-4">Rule of Nines (Adult)</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
           <div className="space-y-2">
             <div className="flex justify-between border-b pb-1"><span>Head</span> <span className="font-bold">9%</span></div>
             <div className="flex justify-between border-b pb-1"><span>Chest (Front)</span> <span className="font-bold">9%</span></div>
             <div className="flex justify-between border-b pb-1"><span>Abdomen (Front)</span> <span className="font-bold">9%</span></div>
             <div className="flex justify-between border-b pb-1"><span>Upper Back</span> <span className="font-bold">9%</span></div>
             <div className="flex justify-between border-b pb-1"><span>Lower Back</span> <span className="font-bold">9%</span></div>
           </div>
           <div className="space-y-2">
             <div className="flex justify-between border-b pb-1"><span>Each Arm</span> <span className="font-bold">9%</span></div>
             <div className="flex justify-between border-b pb-1"><span>Each Leg (Front)</span> <span className="font-bold">9%</span></div>
             <div className="flex justify-between border-b pb-1"><span>Each Leg (Back)</span> <span className="font-bold">9%</span></div>
             <div className="flex justify-between border-b pb-1"><span>Genitals</span> <span className="font-bold">1%</span></div>
             <div className="flex justify-between border-b pb-1"><span>Palm</span> <span className="font-bold">~1%</span></div>
           </div>
        </div>
      </div>
    </div>
  );
};
