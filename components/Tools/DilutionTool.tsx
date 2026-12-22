import React, { useState } from 'react';

// Dilution & Unit Converter Tool

export const DilutionTool = () => {
  const [mode, setMode] = useState<'dilution' | 'converter'>('dilution');

  // Dilution State
  const [mass, setMass] = useState('');
  const [volume, setVolume] = useState('');

  // Converter State
  const [convValue, setConvValue] = useState('');
  const [fromUnit, setFromUnit] = useState('mg');
  const [toUnit, setToUnit] = useState('mcg');

  const calculateConcentration = () => {
    if (!mass || !volume) return null;
    return (parseFloat(mass) / parseFloat(volume)).toFixed(2);
  };

  const convert = () => {
    if (!convValue) return null;
    const val = parseFloat(convValue);
    let inMcg = 0;

    // Convert everything to mcg first
    switch (fromUnit) {
      case 'g': inMcg = val * 1000000; break;
      case 'mg': inMcg = val * 1000; break;
      case 'mcg': inMcg = val; break;
      default: return 0;
    }

    // Convert to target
    switch (toUnit) {
      case 'g': return inMcg / 1000000;
      case 'mg': return inMcg / 1000;
      case 'mcg': return inMcg;
      default: return 0;
    }
  };

  const concentration = calculateConcentration();
  const converted = convert();

  return (
    <div className="space-y-6">
      <div className="flex bg-white p-1 rounded-lg border w-fit mx-auto mb-6">
        <button
          onClick={() => setMode('dilution')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${mode === 'dilution' ? 'bg-[#234C6A] text-white shadow-sm' : 'text-gray-500 hover:text-[#1B3C53]'}`}
        >
          Drug Dilution
        </button>
        <button
          onClick={() => setMode('converter')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${mode === 'converter' ? 'bg-[#234C6A] text-white shadow-sm' : 'text-gray-500 hover:text-[#1B3C53]'}`}
        >
          Unit Converter
        </button>
      </div>

      {mode === 'dilution' ? (
        <div className="max-w-md mx-auto space-y-4">
          <h3 className="text-xl font-bold text-[#1B3C53] text-center">Concentration Calculator</h3>
          <div className="bg-blue-50 p-6 rounded-xl space-y-4 border border-blue-100">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Drug Mass (mg)</label>
              <input
                type="number"
                value={mass}
                onChange={(e) => setMass(e.target.value)}
                className="w-full p-2 border rounded-lg"
                placeholder="e.g. 200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Volume (mL)</label>
              <input
                type="number"
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="w-full p-2 border rounded-lg"
                placeholder="e.g. 50"
              />
            </div>

            {concentration && (
              <div className="pt-4 text-center">
                <div className="text-sm text-gray-500">Final Concentration</div>
                <div className="text-3xl font-bold text-[#234C6A]">{concentration} mg/mL</div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="max-w-md mx-auto space-y-4">
          <h3 className="text-xl font-bold text-[#1B3C53] text-center">Mass Unit Converter</h3>
          <div className="bg-green-50 p-6 rounded-xl space-y-4 border border-green-100">
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
              <input
                type="number"
                value={convValue}
                onChange={(e) => setConvValue(e.target.value)}
                className="w-full p-2 border rounded-lg"
                placeholder="Enter value"
              />
             </div>
             <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                  <select
                    value={fromUnit}
                    onChange={(e) => setFromUnit(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white"
                  >
                    <option value="g">Grams (g)</option>
                    <option value="mg">Milligrams (mg)</option>
                    <option value="mcg">Micrograms (mcg)</option>
                  </select>
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                  <select
                    value={toUnit}
                    onChange={(e) => setToUnit(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white"
                  >
                    <option value="g">Grams (g)</option>
                    <option value="mg">Milligrams (mg)</option>
                    <option value="mcg">Micrograms (mcg)</option>
                  </select>
               </div>
             </div>

             {converted !== null && convValue !== '' && (
               <div className="pt-4 text-center">
                 <div className="text-sm text-gray-500">Result</div>
                 <div className="text-3xl font-bold text-[#234C6A]">
                   {converted} <span className="text-lg text-gray-600">{toUnit}</span>
                 </div>
               </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
};
