import React, { useState } from 'react';
import { Layout } from './components/ui/Layout';
import { Tool } from './types';
import * as Tools from './components/Tools';

const toolList: Tool[] = [
  { id: 'triage', name: 'MTS Triage', category: 'Critical', icon: '🚨', description: 'Malaysian Triage Scale calculator' },
  { id: 'vitals', name: 'Vital Signs Interpreter', category: 'Assessment', icon: '📊', description: 'Analyze BP, HR, SpO2 & more' },
  { id: 'timer', name: 'Rate Timer', category: 'Critical', icon: '⏱️', description: 'CPR / Respiratory rate timer' },
  { id: 'burns', name: 'Burn Assessment', category: 'Critical', icon: '🔥', description: 'Rule of 9s & Parkland Formula' },
  { id: 'pat', name: 'PAT Assessment', category: 'Paediatrics', icon: '🔺', description: 'Paediatric Assessment Triangle' },
  { id: 'shock', name: 'Shock Index', category: 'Assessment', icon: '⚡', description: 'Hemodynamic stability check' },
  { id: 'notes', name: 'Reference Lib', category: 'Assessment', icon: '📚', description: 'Clinical Guidelines & Charts' },
  { id: 'meds', name: 'Paeds Meds', category: 'Paediatrics', icon: '💊', description: 'Dose calculator for children' },
  { id: 'map', name: 'MAP Calc', category: 'Calculation', icon: '❤️', description: 'Mean Arterial Pressure' },
  { id: 'bmi', name: 'BMI Calc', category: 'Calculation', icon: '⚖️', description: 'Body Mass Index' },
  { id: 'pefr', name: 'PEFR Calc', category: 'Calculation', icon: '💨', description: 'Predicted Peak Flow (Singapore)' },
  { id: 'drip', name: 'IV Drip Rate', category: 'Calculation', icon: '💧', description: 'Infusion rate calculator' },

  { id: 'news2', name: 'NEWS2', category: 'Critical', icon: '🧭', description: 'National Early Warning Score (adult)' },
  { id: 'qsofa', name: 'qSOFA', category: 'Critical', icon: '🧫', description: 'Quick sepsis screen (RR, BP, GCS)' },
  { id: 'gcs_calc', name: 'GCS Calc', category: 'Assessment', icon: '🧠', description: 'Glasgow Coma Scale calculator' },
  { id: 'risk', name: 'Risk Scores', category: 'Assessment', icon: '🧾', description: 'HEART, Wells (PE/DVT), PERC' },
  { id: 'renal', name: 'Renal & BSA', category: 'Calculation', icon: '🧪', description: 'CrCl (Cockcroft–Gault) & BSA' },
  { id: 'dilution', name: 'Dilution', category: 'Calculation', icon: '🧴', description: 'mg ↔ mL concentration helper' },
  { id: 'catalog', name: 'Tool Catalog', category: 'General', icon: '🗂️', description: 'Full roadmap of clinical tools' },
  { id: 'about', name: 'About App', category: 'General', icon: 'ℹ️', description: 'Version history & disclaimer' },
];

const categories = [
  { id: 'Critical', label: 'Critical Care & Resuscitation' },
  { id: 'Assessment', label: 'Clinical Assessment' },
  { id: 'Paediatrics', label: 'Paediatrics' },
  { id: 'Calculation', label: 'Clinical Calculators' },
  { id: 'General', label: 'System & Information' },
];

const App = () => {
  const [activeToolId, setActiveToolId] = useState<string | null>(null);

  const renderActiveTool = () => {
    switch (activeToolId) {
      case 'map': return <Tools.MapTool />;
      case 'bmi': return <Tools.BmiTool />;
      case 'pefr': return <Tools.PefrTool />;
      case 'drip': return <Tools.DripTool />;
      case 'shock': return <Tools.ShockTool />;
      case 'meds': return <Tools.MedsTool />;
      case 'pat': return <Tools.PatTool />;
      case 'timer': return <Tools.TimerTool />;
      case 'burns': return <Tools.BurnsTool />;
      case 'triage': return <Tools.TriageTool />;
      case 'notes': return <Tools.NotesTool />;
      case 'vitals': return <Tools.VitalSignsTool />;
      case 'news2': return <Tools.News2Tool />;
      case 'qsofa': return <Tools.QsofaTool />;
      case 'gcs_calc': return <Tools.GcsTool />;
      case 'risk': return <Tools.RiskScoresTool />;
      case 'renal': return <Tools.RenalTool />;
      case 'dilution': return <Tools.DilutionTool />;
      case 'catalog': return <Tools.CatalogTool />;
      case 'about': return <Tools.AboutTool />;
      default: return null;
    }
  };

  const Dashboard = () => (
    <div className="space-y-10">
       <div className="text-center py-10 bg-white rounded-2xl shadow-sm border border-[#234C6A]/10">
         <h1 className="text-4xl font-extrabold text-[#1B3C53] tracking-tight mb-2 font-public">Medical Tool Suite</h1>
         <div className="w-16 h-1 bg-[#234C6A] mx-auto rounded-full mb-3"></div>
         <p className="text-[#456882] font-medium">Select a clinical tool to begin assessment.</p>
       </div>
       
       {categories.map((cat) => {
         const toolsInCategory = toolList.filter(t => t.category === cat.id);
         if (toolsInCategory.length === 0) return null;

         return (
           <div key={cat.id} className="space-y-4">
             <h2 className="text-xl font-bold text-[#1B3C53] flex items-center gap-3">
               <span className="w-1.5 h-8 bg-[#234C6A] rounded-full"></span>
               {cat.label}
             </h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
               {toolsInCategory.map(tool => (
                 <button
                   key={tool.id}
                   onClick={() => setActiveToolId(tool.id)}
                   className="flex flex-col items-start p-6 bg-white border border-[#456882]/20 rounded-xl shadow-sm hover:shadow-xl hover:border-[#234C6A] hover:-translate-y-1 transition-all duration-300 group text-left relative overflow-hidden"
                 >
                   <div className="absolute top-0 right-0 w-16 h-16 bg-[#234C6A]/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 group-hover:bg-[#234C6A]/10"></div>
                   
                   <span className="text-3xl mb-4 p-3 bg-[#E3E3E3] rounded-lg group-hover:bg-[#1B3C53] group-hover:text-white transition-colors">{tool.icon}</span>
                   
                   <h3 className="font-bold text-xl text-[#1B3C53] group-hover:text-[#234C6A] transition-colors">{tool.name}</h3>
                   <p className="text-sm text-[#456882] mt-2 font-medium leading-relaxed">{tool.description}</p>
                   
                   <div className="mt-4 text-xs font-bold text-[#234C6A] opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider flex items-center gap-1">
                     Open Tool <span className="text-lg">→</span>
                   </div>
                 </button>
               ))}
             </div>
           </div>
         );
       })}
    </div>
  );

  return (
    <Layout 
      activeToolId={activeToolId} 
      onNavigate={setActiveToolId}
      tools={toolList}
    >
      {activeToolId ? renderActiveTool() : <Dashboard />}
    </Layout>
  );
};

export default App;