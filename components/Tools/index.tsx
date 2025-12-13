import React, { useState } from 'react';

// Placeholder components for tools
const ToolPlaceholder = ({ name }: { name: string }) => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <h2 className="text-2xl font-bold text-[#1B3C53] mb-4">{name}</h2>
    <p className="text-slate-500">This tool is currently under development.</p>
  </div>
);

export const MapTool = () => <ToolPlaceholder name="MAP Calculator" />;
export const BmiTool = () => <ToolPlaceholder name="BMI Calculator" />;
export const PefrTool = () => <ToolPlaceholder name="PEFR Calculator" />;
export const DripTool = () => <ToolPlaceholder name="IV Drip Rate" />;
export const ShockTool = () => <ToolPlaceholder name="Shock Index" />;
export const MedsTool = () => <ToolPlaceholder name="Paediatric Medications" />;
export const PatTool = () => <ToolPlaceholder name="PAT Assessment" />;
export const TimerTool = () => <ToolPlaceholder name="Rate Timer" />;
export const BurnsTool = () => <ToolPlaceholder name="Burn Assessment" />;
export const TriageTool = () => <ToolPlaceholder name="MTS Triage" />;
export const NotesTool = () => <ToolPlaceholder name="Reference Library" />;
export const News2Tool = () => <ToolPlaceholder name="NEWS2" />;
export const QsofaTool = () => <ToolPlaceholder name="qSOFA" />;
export const GcsTool = () => <ToolPlaceholder name="GCS Calculator" />;
export const RiskScoresTool = () => <ToolPlaceholder name="Risk Scores" />;
export const RenalTool = () => <ToolPlaceholder name="Renal & BSA" />;
export const DilutionTool = () => <ToolPlaceholder name="Dilution Calculator" />;
export const CatalogTool = () => <ToolPlaceholder name="Tool Catalog" />;
export const AboutTool = () => <ToolPlaceholder name="About App" />;

// Implementation of VitalSignsTool with Granular Age Input
export const VitalSignsTool = () => {
  const [ageType, setAgeType] = useState<'years' | 'months' | 'days' | 'hours'>('years');
  const [ageValue, setAgeValue] = useState<number | ''>('');

  const [sbp, setSbp] = useState<number | ''>('');
  const [hr, setHr] = useState<number | ''>('');
  const [rr, setRr] = useState<number | ''>('');

  const calculateInterpretation = () => {
    // Basic placeholder logic for interpretation
    return "Enter vitals to see interpretation based on age.";
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-6 flex items-center gap-2">
        <span>📊</span> Paediatric Vitals Interpretation
      </h2>

      <div className="space-y-6">
        {/* Granular Age Input */}
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
          <label className="block text-sm font-semibold text-slate-700 mb-2">Patient Age</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={ageValue}
              onChange={(e) => setAgeValue(e.target.value === '' ? '' : Number(e.target.value))}
              placeholder="Value"
              className="flex-1 p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-[#234C6A] focus:border-transparent"
            />
            <select
              value={ageType}
              onChange={(e) => setAgeType(e.target.value as any)}
              className="p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-[#234C6A] focus:border-transparent bg-white"
            >
              <option value="years">Years</option>
              <option value="months">Months</option>
              <option value="days">Days</option>
              <option value="hours">Hours</option>
            </select>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Select the most appropriate unit for the child's age (e.g., Hours for newborns).
          </p>
        </div>

        {/* Vitals Input */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Heart Rate (bpm)</label>
            <input
              type="number"
              value={hr}
              onChange={(e) => setHr(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-[#234C6A]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Resp Rate (bpm)</label>
            <input
              type="number"
              value={rr}
              onChange={(e) => setRr(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-[#234C6A]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Systolic BP (mmHg)</label>
            <input
              type="number"
              value={sbp}
              onChange={(e) => setSbp(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-[#234C6A]"
            />
          </div>
        </div>

        {/* Results */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-lg">
          <h3 className="font-bold text-[#1B3C53] mb-2">Interpretation</h3>
          <p className="text-slate-700">{calculateInterpretation()}</p>
        </div>
      </div>
    </div>
  );
};
