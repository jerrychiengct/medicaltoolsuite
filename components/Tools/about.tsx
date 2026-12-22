import React from 'react';

export const AboutTool = () => {
  return (
    <div className="max-w-3xl mx-auto p-8 bg-white rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-[#234C6A] rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg">
          🩺
        </div>
        <div>
          <h1 className="text-3xl font-bold text-[#1B3C53]">Medical Tool Suite</h1>
          <p className="text-slate-500 font-medium">Assistant Medical Officer Utility</p>
        </div>
      </div>

      <div className="space-y-8">
        <section>
          <h3 className="text-lg font-bold text-[#234C6A] mb-2 uppercase tracking-wide border-b border-slate-100 pb-2">About This App</h3>
          <p className="text-slate-700 leading-relaxed">
            This application is designed to assist Assistant Medical Officers (AMOs) and medical personnel in Malaysia with rapid clinical calculations, assessments, and triage decisions. It aggregates standard medical formulas and Ministry of Health (KKM) compliant guidelines into a single, offline-capable interface.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-bold text-[#234C6A] mb-2 uppercase tracking-wide border-b border-slate-100 pb-2">Key Features</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-700">
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Malaysian Triage Scale (MTS 2022)</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Paediatric Vitals Interpretation</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Drug Dosing & Dilution</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Critical Care Scores (NEWS2, qSOFA)</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Resuscitation Tools (Timer, Shock Index)</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Burn & Trauma Assessment</li>
          </ul>
        </section>

        <section className="bg-red-50 p-6 rounded-lg border border-red-100">
          <h3 className="text-lg font-bold text-red-800 mb-2 uppercase tracking-wide">Disclaimer</h3>
          <p className="text-red-900/80 text-sm leading-relaxed text-justify">
            This application is a support tool and <strong>does not replace professional clinical judgment</strong>. While every effort has been made to ensure accuracy based on standard medical literature and Ministry of Health Malaysia guidelines, the developers are not liable for any errors, omissions, or clinical decisions made using this software. Always verify calculations with standard protocols and consult senior medical officers or specialists when in doubt.
          </p>
          <p className="text-red-900/80 text-sm mt-4 font-bold">
            For use by trained medical professionals only.
          </p>
        </section>

        <div className="text-center pt-8 text-slate-400 text-xs">
          <div>Version 1.0.0 (Release)</div>
          <div className="mt-1">© 2024 Clinical Tools Development Team</div>
        </div>
      </div>
    </div>
  );
};
