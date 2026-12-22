import React from 'react';

const LINKS = [
  { title: 'Ministry of Health Malaysia (KKM)', url: 'https://www.moh.gov.my' },
  { title: 'National Pharmaceutical Regulatory Agency', url: 'https://npra.gov.my' },
  { title: 'MyHealth Portal', url: 'http://www.myhealth.gov.my' },
  { title: 'Malaysian Society of Anaesthesiologists', url: 'https://www.msa.net.my' },
  { title: 'Malaysian Paediatric Association', url: 'https://mpaeds.my' },
];

export const NotesTool = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-[#1B3C53] mb-6">Reference Library</h2>

      <div className="space-y-6">
        <section>
          <h3 className="font-bold text-[#234C6A] mb-3 uppercase text-sm tracking-wider">Useful Links</h3>
          <div className="grid gap-3">
            {LINKS.map(l => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-[#234C6A] hover:shadow-md transition-all group"
              >
                <span className="font-medium text-slate-700 group-hover:text-[#234C6A]">{l.title}</span>
                <span className="text-slate-400 group-hover:text-[#234C6A]">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-bold text-[#234C6A] mb-3 uppercase text-sm tracking-wider">Common Values (Adult)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-2">Parameter</th>
                  <th className="px-4 py-2">Normal Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="px-4 py-2 font-medium">Heart Rate</td><td className="px-4 py-2">60 - 100 bpm</td></tr>
                <tr><td className="px-4 py-2 font-medium">Resp Rate</td><td className="px-4 py-2">12 - 20 bpm</td></tr>
                <tr><td className="px-4 py-2 font-medium">Systolic BP</td><td className="px-4 py-2">90 - 120 mmHg</td></tr>
                <tr><td className="px-4 py-2 font-medium">Diastolic BP</td><td className="px-4 py-2">60 - 80 mmHg</td></tr>
                <tr><td className="px-4 py-2 font-medium">SpO2</td><td className="px-4 py-2">95 - 100%</td></tr>
                <tr><td className="px-4 py-2 font-medium">Temperature</td><td className="px-4 py-2">36.5 - 37.5 °C</td></tr>
                <tr><td className="px-4 py-2 font-medium">Blood Glucose (Random)</td><td className="px-4 py-2">4.0 - 7.8 mmol/L</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
