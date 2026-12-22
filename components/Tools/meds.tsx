import React, { useState } from 'react';

const COMMON_MEDS = [
  { name: 'Adrenaline (1:1000) IM (Anaphylaxis)', dose: 0.01, unit: 'mg/kg', max: 0.5, route: 'IM' },
  { name: 'Adrenaline (1:10,000) IV (Cardiac Arrest)', dose: 0.01, unit: 'mg/kg', max: 1, route: 'IV/IO' },
  { name: 'Paracetamol (Oral)', dose: 15, unit: 'mg/kg', max: 1000, route: 'PO' },
  { name: 'Ibuprofen', dose: 10, unit: 'mg/kg', max: 400, route: 'PO' },
  { name: 'Amoxicillin', dose: 25, unit: 'mg/kg', max: 1000, route: 'PO' },
  { name: 'Augmentin (Amox/Clav)', dose: 15, unit: 'mg/kg', max: null, route: 'PO' },
  { name: 'Ceftriaxone', dose: 50, unit: 'mg/kg', max: 2000, route: 'IV' },
  { name: 'Midazolam (Buccal/IN - Seizure)', dose: 0.2, unit: 'mg/kg', max: 10, route: 'Buccal/IN' },
  { name: 'Diazepam (PR - Seizure)', dose: 0.5, unit: 'mg/kg', max: 10, route: 'PR' },
  { name: 'Salbutamol Neb', dose: 0.15, unit: 'mg/kg', max: 5, min: 2.5, route: 'Neb' },
  { name: 'Prednisolone', dose: 1, unit: 'mg/kg', max: 40, route: 'PO' },
  { name: 'Dexamethasone (Croup/Asthma)', dose: 0.6, unit: 'mg/kg', max: 16, route: 'PO/IV' },
  { name: 'Adenosine (1st Dose)', dose: 0.1, unit: 'mg/kg', max: 6, route: 'IV Rapid' },
  { name: 'Adenosine (2nd Dose)', dose: 0.2, unit: 'mg/kg', max: 12, route: 'IV Rapid' },
  { name: 'Normal Saline Bolus', dose: 20, unit: 'mL/kg', max: null, route: 'IV' },
  { name: 'Dextrose 10% (Hypoglycemia)', dose: 2, unit: 'mL/kg', max: null, route: 'IV' },
];

export const MedsTool = () => {
  const [weight, setWeight] = useState('');

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
       <h2 className="text-2xl font-bold text-[#1B3C53] mb-4">Paediatric Drug Doses</h2>
       <div className="mb-6">
         <label className="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
         <input
           type="number"
           value={weight}
           onChange={e => setWeight(e.target.value)}
           className="w-full max-w-xs p-2 border rounded-lg text-lg font-bold text-[#234C6A]"
           placeholder="Enter weight..."
         />
       </div>

       {weight ? (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {COMMON_MEDS.map((med, idx) => {
             let calc = Number(weight) * med.dose;
             if (med.max && calc > med.max) calc = med.max;
             if ((med as any).min && calc < (med as any).min) calc = (med as any).min;

             return (
               <div key={idx} className="p-4 border border-slate-100 rounded-lg hover:shadow-md transition-shadow bg-slate-50">
                 <div className="font-bold text-[#1B3C53]">{med.name}</div>
                 <div className="flex justify-between items-end mt-2">
                   <div className="text-xs text-slate-500">{med.dose} {med.unit}</div>
                   <div className="text-xl font-black text-[#234C6A]">
                     {Number.isInteger(calc) ? calc : calc.toFixed(2)} <span className="text-sm font-bold text-slate-600">{med.unit.includes('mL') ? 'mL' : 'mg'}</span>
                   </div>
                 </div>
                 {med.max && calc === med.max && <div className="text-xs text-red-500 font-bold mt-1 text-right">Max Dose Capped</div>}
               </div>
             );
           })}
         </div>
       ) : (
         <div className="text-center text-slate-400 py-10">Enter weight to see calculated doses</div>
       )}
    </div>
  );
};
