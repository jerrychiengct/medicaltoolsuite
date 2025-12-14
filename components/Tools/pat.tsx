import React from 'react';

export const PatTool = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-6">Paediatric Assessment Triangle (PAT)</h2>

      <div className="relative w-full max-w-lg mx-auto aspect-[1.15] mb-8">
         {/* Triangle CSS illustration */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[160px] border-r-[160px] border-b-[280px] border-l-transparent border-r-transparent border-b-[#E3F2FD]"></div>

         {/* Appearance */}
         <div className="absolute top-[20%] left-1/2 -translate-x-1/2 text-center w-48">
           <div className="font-black text-[#1B3C53] text-lg uppercase mb-1">Appearance</div>
           <div className="text-xs text-slate-600 leading-tight">Tone • Interactiveness • Consolability • Look/Gaze • Speech/Cry</div>
         </div>

         {/* Breathing */}
         <div className="absolute bottom-[10%] left-[10%] text-center w-40">
           <div className="font-black text-[#1B3C53] text-lg uppercase mb-1">Breathing</div>
           <div className="text-xs text-slate-600 leading-tight">Abnormal Sounds • Abnormal Position • Retractions • Flaring</div>
         </div>

         {/* Circulation */}
         <div className="absolute bottom-[10%] right-[10%] text-center w-40">
           <div className="font-black text-[#1B3C53] text-lg uppercase mb-1">Circulation</div>
           <div className="text-xs text-slate-600 leading-tight">Pallor • Mottling • Cyanosis</div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         <div className="p-4 border rounded-lg hover:bg-slate-50 transition-colors">
            <h3 className="font-bold text-[#234C6A]">Stable</h3>
            <p className="text-sm text-slate-600">All sides normal.</p>
         </div>
         <div className="p-4 border rounded-lg bg-yellow-50 border-yellow-200">
            <h3 className="font-bold text-yellow-800">Respiratory Distress</h3>
            <p className="text-sm text-yellow-900">Normal Appearance, <span className="font-bold">Abnormal Breathing</span>, Normal Circulation.</p>
         </div>
         <div className="p-4 border rounded-lg bg-orange-50 border-orange-200">
            <h3 className="font-bold text-orange-800">Respiratory Failure</h3>
            <p className="text-sm text-orange-900"><span className="font-bold">Abnormal Appearance</span>, <span className="font-bold">Abnormal Breathing</span>, Normal/Abnormal Circulation.</p>
         </div>
         <div className="p-4 border rounded-lg bg-pink-50 border-pink-200">
            <h3 className="font-bold text-pink-800">Shock</h3>
            <p className="text-sm text-pink-900">Normal Appearance, Normal Breathing, <span className="font-bold">Abnormal Circulation</span>.</p>
         </div>
         <div className="p-4 border rounded-lg bg-red-50 border-red-200">
            <h3 className="font-bold text-red-800">Decompensated Shock</h3>
            <p className="text-sm text-red-900"><span className="font-bold">Abnormal Appearance</span>, Normal/Abnormal Breathing, <span className="font-bold">Abnormal Circulation</span>.</p>
         </div>
         <div className="p-4 border rounded-lg bg-purple-50 border-purple-200">
            <h3 className="font-bold text-purple-800">CNS / Metabolic</h3>
            <p className="text-sm text-purple-900"><span className="font-bold">Abnormal Appearance</span>, Normal Breathing, Normal Circulation.</p>
         </div>
      </div>
    </div>
  );
};
