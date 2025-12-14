import React, { useState } from 'react';

export const RenalTool = () => {
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [scr, setScr] = useState(''); // micromol/L

  const calculate = () => {
    if (!age || !weight || !scr) return null;
    // Cockcroft-Gault
    // (140 - age) * weight (kg) * (0.85 if female) / (72 * Cr (mg/dL))
    // Conversion: umol/L / 88.4 = mg/dL

    const crMg = Number(scr) / 88.4;
    let cl = ((140 - Number(age)) * Number(weight)) / (72 * crMg);
    if (sex === 'female') cl *= 0.85;

    // BSA (DuBois)
    // 0.007184 * W^0.425 * H^0.725
    let bsa = 0;
    if (height) {
      bsa = 0.007184 * Math.pow(Number(weight), 0.425) * Math.pow(Number(height), 0.725);
    }

    return { cl: cl.toFixed(1), bsa: bsa ? bsa.toFixed(2) : null };
  };

  const res = calculate();

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-4">Renal (CrCl) & BSA</h2>
      <div className="space-y-4">
        <div className="flex gap-4">
           <label className="flex items-center"><input type="radio" checked={sex==='male'} onChange={() => setSex('male')} className="mr-2"/> Male</label>
           <label className="flex items-center"><input type="radio" checked={sex==='female'} onChange={() => setSex('female')} className="mr-2"/> Female</label>
        </div>
        <div>
           <label className="block text-sm font-medium text-slate-700">Age (years)</label>
           <input type="number" value={age} onChange={e => setAge(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
           <label className="block text-sm font-medium text-slate-700">Weight (kg)</label>
           <input type="number" value={weight} onChange={e => setWeight(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
           <label className="block text-sm font-medium text-slate-700">Serum Creatinine (µmol/L)</label>
           <input type="number" value={scr} onChange={e => setScr(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
           <label className="block text-sm font-medium text-slate-700">Height (cm) <span className="text-slate-400 font-normal">(optional for BSA)</span></label>
           <input type="number" value={height} onChange={e => setHeight(e.target.value)} className="w-full p-2 border rounded" />
        </div>

        {res && (
          <div className="space-y-3 mt-4">
            <div className="p-4 bg-yellow-50 rounded-lg text-center border border-yellow-100">
              <div className="text-sm text-slate-500">Creatinine Clearance (Cockcroft-Gault)</div>
              <div className="text-3xl font-bold text-[#234C6A]">{res.cl} mL/min</div>
            </div>
            {res.bsa && (
              <div className="p-4 bg-green-50 rounded-lg text-center border border-green-100">
                <div className="text-sm text-slate-500">Body Surface Area (BSA)</div>
                <div className="text-2xl font-bold text-[#234C6A]">{res.bsa} m²</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
