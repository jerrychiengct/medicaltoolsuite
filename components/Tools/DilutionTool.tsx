import React, { useState } from 'react';

export const DilutionTool: React.FC = () => {
  const [dose, setDose] = useState('');
  const [direction, setDirection] = useState<'mg-to-mcg' | 'mcg-to-mg'>('mg-to-mcg');
  const [concentration, setConcentration] = useState('');
  const [volume, setVolume] = useState('');

  const convertedDose = () => {
    const value = parseFloat(dose);
    if (Number.isNaN(value)) return '';
    return direction === 'mg-to-mcg' ? (value * 1000).toString() : (value / 1000).toString();
  };

  const drawnVolume = () => {
    const c = parseFloat(concentration);
    const d = parseFloat(dose);
    if (Number.isNaN(c) || Number.isNaN(d) || c === 0) return '';
    return (d / c).toFixed(2);
  };

  const dilutedConcentration = () => {
    const c = parseFloat(concentration);
    const v = parseFloat(volume);
    if (Number.isNaN(c) || Number.isNaN(v) || v === 0) return '';
    return (c / v).toFixed(2);
  };

  return (
    <div className="space-y-4 text-[#1B3C53]">
      <h2 className="text-2xl font-bold">Dilution & Dose Converter (KKM)</h2>
      <p className="text-sm text-[#456882]">Quick conversions used by Assistant Medical Officers for paediatric emergency meds (e.g. adrenaline, midazolam). Double-check against KKM drug monographs.</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="p-4 rounded-lg border border-[#E5E7EB] bg-[#F5F7FA]">
          <label className="block text-sm font-semibold mb-2">Dose conversion</label>
          <div className="flex gap-2 mb-2">
            <input
              type="number"
              className="flex-1 px-3 py-2 border rounded-lg"
              placeholder="Enter dose"
              value={dose}
              onChange={(e) => setDose(e.target.value)}
            />
            <select
              className="px-3 py-2 border rounded-lg"
              value={direction}
              onChange={(e) => setDirection(e.target.value as 'mg-to-mcg' | 'mcg-to-mg')}
            >
              <option value="mg-to-mcg">mg → mcg</option>
              <option value="mcg-to-mg">mcg → mg</option>
            </select>
          </div>
          <div className="text-sm font-semibold">Result: {convertedDose() ? `${convertedDose()} ${direction === 'mg-to-mcg' ? 'mcg' : 'mg'}` : '–'}</div>
        </div>

        <div className="p-4 rounded-lg border border-[#E5E7EB] bg-[#F5F7FA]">
          <label className="block text-sm font-semibold mb-2">Volume to draw (dose ÷ concentration)</label>
          <div className="grid grid-cols-2 gap-2 mb-2">
            <input
              type="number"
              className="px-3 py-2 border rounded-lg"
              placeholder="Dose (mg or mcg)"
              value={dose}
              onChange={(e) => setDose(e.target.value)}
            />
            <input
              type="number"
              className="px-3 py-2 border rounded-lg"
              placeholder="Concentration (mg/mL)"
              value={concentration}
              onChange={(e) => setConcentration(e.target.value)}
            />
          </div>
          <div className="text-sm font-semibold">Draw up: {drawnVolume() ? `${drawnVolume()} mL` : '–'} per calculated dose.</div>
        </div>
      </div>

      <div className="p-4 rounded-lg border border-[#E5E7EB]">
        <label className="block text-sm font-semibold mb-2">Diluted concentration</label>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <input
            type="number"
            className="px-3 py-2 border rounded-lg"
            placeholder="Stock concentration (mg)"
            value={concentration}
            onChange={(e) => setConcentration(e.target.value)}
          />
          <input
            type="number"
            className="px-3 py-2 border rounded-lg"
            placeholder="Total volume (mL) after dilution"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
          />
        </div>
        <div className="text-sm font-semibold">Final: {dilutedConcentration() ? `${dilutedConcentration()} mg/mL` : '–'}</div>
      </div>

      <p className="text-xs text-[#456882]">Use in conjunction with KKM medication dilution tables; independent double-check required for all paediatric doses.</p>
    </div>
  );
};
