import React from 'react';

const CATEGORIES = [
  {
    name: 'Critical Care',
    tools: ['MTS Triage', 'Rate Timer', 'Burn Assessment', 'Shock Index', 'NEWS2', 'qSOFA']
  },
  {
    name: 'Paediatrics',
    tools: ['Paediatric Vitals', 'Paeds Meds', 'PAT Assessment', 'Burn Assessment (Rule of 9s)']
  },
  {
    name: 'Calculators',
    tools: ['MAP Calc', 'BMI Calc', 'PEFR Calc', 'IV Drip Rate', 'GCS Calc', 'Renal & BSA', 'Dilution Helper']
  },
  {
    name: 'Clinical Scores',
    tools: ['Risk Scores (Wells, etc)', 'NEWS2', 'qSOFA', 'GCS']
  },
];

export const CatalogTool = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-[#1B3C53]">Tool Catalog</h2>
        <p className="text-slate-500 mt-2">Complete list of available clinical utilities</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORIES.map(cat => (
          <div key={cat.name} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold text-[#234C6A] mb-4 flex items-center gap-2">
              <span className="w-2 h-8 bg-[#234C6A] rounded-full"></span>
              {cat.name}
            </h3>
            <ul className="space-y-2">
              {cat.tools.map(t => (
                <li key={t} className="flex items-center gap-3 text-slate-700 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
