import React, { useState } from 'react';

// Vital Signs Tool Implementation

type AgeUnit = 'years' | 'months' | 'days' | 'hours';

interface Age {
  value: string;
  unit: AgeUnit;
}

interface VitalsInput {
  hr: string;
  rr: string;
  sbp: string;
  dbp: string;
  temp: string;
  tempMethod: 'rectal' | 'tympanic' | 'oral' | 'axillary';
  spo2: string;
}

const InterpretationResult = ({ label, value, status, message }: { label: string, value: string, status: 'normal' | 'abnormal' | 'warning', message?: string }) => (
  <div className={`p-4 rounded-lg border flex flex-col justify-center ${status === 'normal' ? 'bg-green-50 border-green-200 text-green-900' : status === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-red-50 border-red-200 text-red-900'}`}>
    <div className="flex justify-between items-end mb-1">
      <span className="text-sm font-medium uppercase tracking-wide opacity-70">{label}</span>
      <span className="font-bold text-2xl">{value}</span>
    </div>
    <div className="text-sm font-medium">
      {status === 'normal' ? 'Normal' : status === 'warning' ? 'Check Context' : 'Abnormal'}
    </div>
    {message && <div className="text-xs mt-1 opacity-80">{message}</div>}
  </div>
);

export const VitalSignsTool = () => {
  const [age, setAge] = useState<Age>({ value: '', unit: 'years' });
  const [vitals, setVitals] = useState<VitalsInput>({
    hr: '',
    rr: '',
    sbp: '',
    dbp: '',
    temp: '',
    tempMethod: 'axillary',
    spo2: ''
  });

  const [isAwake, setIsAwake] = useState(true);

  // Helper to convert age to comparable units
  const getAgeValues = (a: Age) => {
     const val = parseFloat(a.value) || 0;
     let hours = 0;
     let months = 0;

     switch (a.unit) {
       case 'years':
         months = val * 12;
         hours = val * 365 * 24;
         break;
       case 'months':
         months = val;
         hours = val * 30 * 24;
         break;
       case 'days':
         months = val / 30.4375;
         hours = val * 24;
         break;
       case 'hours':
         months = val / (30.4375 * 24);
         hours = val;
         break;
     }

     return { months, hours };
  };

  const { months: ageInMonths, hours: ageInHours } = getAgeValues(age);
  const ageInYears = ageInMonths / 12;

  // Reference Ranges Logic based on "Vital Signs_PNG_PedsCases Notes.png"
  const getHrRange = () => {
    if (ageInHours < 28 * 24) return isAwake ? { min: 100, max: 205 } : { min: 90, max: 160 };
    if (ageInMonths <= 12) return isAwake ? { min: 100, max: 190 } : { min: 90, max: 160 };
    if (ageInMonths <= 24) return isAwake ? { min: 98, max: 140 } : { min: 80, max: 120 };
    if (ageInMonths <= 60) return isAwake ? { min: 80, max: 120 } : { min: 65, max: 100 };
    if (ageInMonths <= 132) return isAwake ? { min: 75, max: 118 } : { min: 58, max: 90 };
    return isAwake ? { min: 60, max: 100 } : { min: 50, max: 90 };
  };

  const getRrRange = () => {
    if (ageInMonths < 12) return { min: 30, max: 53 };
    if (ageInMonths <= 24) return { min: 22, max: 37 };
    if (ageInMonths <= 60) return { min: 20, max: 28 };
    if (ageInMonths <= 132) return { min: 18, max: 25 };
    return { min: 12, max: 20 };
  };

  const getBpRange = () => {
    if (ageInHours <= 12) return { sbp: { min: 60, max: 76 }, dbp: { min: 31, max: 45 }, hypotension: 50 };
    if (ageInHours <= 96) return { sbp: { min: 67, max: 84 }, dbp: { min: 35, max: 53 }, hypotension: 60 };
    if (ageInMonths <= 12) return { sbp: { min: 72, max: 104 }, dbp: { min: 37, max: 56 }, hypotension: 70 };
    if (ageInMonths <= 24) return { sbp: { min: 86, max: 106 }, dbp: { min: 42, max: 63 }, hypotension: 70 + (ageInYears * 2) };
    if (ageInMonths <= 60) return { sbp: { min: 89, max: 112 }, dbp: { min: 46, max: 72 }, hypotension: 70 + (ageInYears * 2) };
    if (ageInMonths <= 108) return { sbp: { min: 97, max: 115 }, dbp: { min: 57, max: 76 }, hypotension: 70 + (ageInYears * 2) };
    if (ageInMonths <= 132) return { sbp: { min: 102, max: 120 }, dbp: { min: 61, max: 80 }, hypotension: 90 };
    return { sbp: { min: 110, max: 131 }, dbp: { min: 64, max: 83 }, hypotension: 90 };
  };

  const getTempRange = (method: string) => {
    switch (method) {
      case 'rectal': return { min: 36.6, max: 38.0 };
      case 'tympanic': return { min: 35.8, max: 38.0 };
      case 'oral': return { min: 35.5, max: 37.5 };
      case 'axillary': return { min: 36.5, max: 37.5 };
      default: return { min: 36.5, max: 37.5 };
    }
  };

  const analyze = () => {
    const results = [];
    const hrRange = getHrRange();
    const rrRange = getRrRange();
    const bpRange = getBpRange();
    const tempRange = getTempRange(vitals.tempMethod);

    // HR
    if (vitals.hr) {
      const hr = parseInt(vitals.hr);
      if (hr < hrRange.min) results.push({ label: 'Heart Rate', value: `${hr}`, status: 'abnormal', message: `Bradycardia (<${hrRange.min})` });
      else if (hr > hrRange.max) results.push({ label: 'Heart Rate', value: `${hr}`, status: 'abnormal', message: `Tachycardia (>${hrRange.max})` });
      else results.push({ label: 'Heart Rate', value: `${hr}`, status: 'normal', message: `${hrRange.min}-${hrRange.max}` });
    }

    // RR
    if (vitals.rr) {
      const rr = parseInt(vitals.rr);
      if (rr < rrRange.min) results.push({ label: 'Resp Rate', value: `${rr}`, status: 'abnormal', message: `Bradypnea (<${rrRange.min})` });
      else if (rr > rrRange.max) results.push({ label: 'Resp Rate', value: `${rr}`, status: 'abnormal', message: `Tachypnea (>${rrRange.max})` });
      else results.push({ label: 'Resp Rate', value: `${rr}`, status: 'normal', message: `${rrRange.min}-${rrRange.max}` });
    }

    // BP
    if (vitals.sbp) {
      const sbp = parseInt(vitals.sbp);
      const hypolimit = Math.round(bpRange.hypotension);
      if (sbp < hypolimit) results.push({ label: 'Systolic BP', value: `${sbp}`, status: 'abnormal', message: `Hypotension (<${hypolimit})` });
      else if (sbp > bpRange.sbp.max) results.push({ label: 'Systolic BP', value: `${sbp}`, status: 'warning', message: `High (>${bpRange.sbp.max})` });
      else results.push({ label: 'Systolic BP', value: `${sbp}`, status: 'normal', message: `${bpRange.sbp.min}-${bpRange.sbp.max}` });
    }

    // SpO2
    if (vitals.spo2) {
      const spo2 = parseInt(vitals.spo2);
      const limit = 92;
      if (spo2 < limit) results.push({ label: 'SpO2', value: `${spo2}%`, status: 'abnormal', message: `Hypoxia (<${limit}%)` });
      else results.push({ label: 'SpO2', value: `${spo2}%`, status: 'normal' });
    }

    // Temp
    if (vitals.temp) {
      const temp = parseFloat(vitals.temp);
      if (temp < tempRange.min) results.push({ label: 'Temperature', value: `${temp}°C`, status: 'abnormal', message: `Hypothermia (<${tempRange.min})` });
      else if (temp > tempRange.max) results.push({ label: 'Temperature', value: `${temp}°C`, status: 'abnormal', message: `Fever (>${tempRange.max})` });
      else results.push({ label: 'Temperature', value: `${temp}°C`, status: 'normal' });
    }

    return results;
  };

  const results = analyze();
  const hasResults = results.length > 0;

  return (
    <div className="space-y-6">
      {/* Inputs Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">

        {/* Age Row */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Patient Age</label>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex rounded-md shadow-sm">
              <input
                type="number"
                value={age.value}
                onChange={(e) => setAge({ ...age, value: e.target.value })}
                className="flex-1 min-w-0 block w-24 px-3 py-2 rounded-l-md border border-gray-300 focus:ring-[#234C6A] focus:border-[#234C6A] sm:text-lg font-bold"
                placeholder="0"
              />
              <select
                value={age.unit}
                onChange={(e) => setAge({ ...age, unit: e.target.value as AgeUnit })}
                className="inline-flex items-center px-3 py-2 border border-l-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm rounded-r-md focus:ring-[#234C6A] focus:border-[#234C6A]"
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
                <option value="days">Days</option>
                <option value="hours">Hours</option>
              </select>
            </div>

            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setIsAwake(true)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${isAwake ? 'bg-white text-[#1B3C53] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Awake
              </button>
              <button
                onClick={() => setIsAwake(false)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${!isAwake ? 'bg-white text-[#1B3C53] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Asleep
              </button>
            </div>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Vitals Grid */}
        <div>
           <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Vital Signs</label>
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Heart Rate</label>
                <div className="relative">
                  <input
                    type="number"
                    value={vitals.hr}
                    onChange={(e) => setVitals({...vitals, hr: e.target.value})}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#234C6A] focus:border-[#234C6A]"
                    placeholder="bpm"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-gray-400 sm:text-sm">/min</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Resp Rate</label>
                <div className="relative">
                  <input
                    type="number"
                    value={vitals.rr}
                    onChange={(e) => setVitals({...vitals, rr: e.target.value})}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#234C6A] focus:border-[#234C6A]"
                    placeholder="/min"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">BP (Systolic)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={vitals.sbp}
                    onChange={(e) => setVitals({...vitals, sbp: e.target.value})}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#234C6A] focus:border-[#234C6A]"
                    placeholder="mmHg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">BP (Diastolic)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={vitals.dbp}
                    onChange={(e) => setVitals({...vitals, dbp: e.target.value})}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#234C6A] focus:border-[#234C6A]"
                    placeholder="mmHg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">SpO2</label>
                <div className="relative">
                  <input
                    type="number"
                    value={vitals.spo2}
                    onChange={(e) => setVitals({...vitals, spo2: e.target.value})}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#234C6A] focus:border-[#234C6A]"
                    placeholder="%"
                  />
                </div>
              </div>

              <div className="col-span-2">
                 <label className="block text-sm text-gray-600 mb-1">Temperature</label>
                 <div className="flex gap-2">
                    <input
                      type="number"
                      value={vitals.temp}
                      onChange={(e) => setVitals({...vitals, temp: e.target.value})}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#234C6A] focus:border-[#234C6A]"
                      placeholder="°C"
                    />
                    <select
                      value={vitals.tempMethod}
                      onChange={(e) => setVitals({...vitals, tempMethod: e.target.value as any})}
                      className="block w-full px-3 py-2 border border-gray-300 bg-white rounded-md focus:ring-[#234C6A] focus:border-[#234C6A]"
                    >
                      <option value="axillary">Axillary</option>
                      <option value="oral">Oral</option>
                      <option value="tympanic">Tympanic</option>
                      <option value="rectal">Rectal</option>
                    </select>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="space-y-4">
         <h3 className="font-bold text-[#1B3C53] flex items-center gap-2">
            Interpretation
            {!hasResults && <span className="text-xs font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Waiting for input</span>}
         </h3>

         {hasResults ? (
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
             {results.map((res, idx) => (
               // @ts-ignore
               <InterpretationResult key={idx} {...res} />
             ))}
           </div>
         ) : (
           <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
             <div className="text-4xl mb-3 opacity-20">📊</div>
             <p className="text-gray-400 font-medium">Enter patient age and vitals to see analysis</p>
           </div>
         )}

         <div className="mt-8 text-[10px] text-gray-400 uppercase tracking-widest text-center">
           KKM / PALS Guidelines 2015 Reference • AMO Use Only
         </div>
      </div>
    </div>
  );
};
