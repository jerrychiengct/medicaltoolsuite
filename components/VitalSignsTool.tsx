import React, { useState } from 'react';

// Vital Signs Tool Implementation

type AgeUnit = 'years' | 'months' | 'days' | 'hours';

interface Age {
  value: number;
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
  <div className={`p-4 rounded-lg border ${status === 'normal' ? 'bg-green-50 border-green-200 text-green-800' : status === 'warning' ? 'bg-yellow-50 border-yellow-200 text-yellow-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
    <div className="flex justify-between items-center mb-1">
      <span className="font-semibold">{label}</span>
      <span className="font-bold text-lg">{value}</span>
    </div>
    <div className="text-sm">
      {status === 'normal' ? 'Normal range' : status === 'warning' ? 'Check clinical context' : 'Abnormal'}
    </div>
    {message && <div className="text-xs mt-1 font-medium">{message}</div>}
  </div>
);

export const VitalSignsTool = () => {
  const [age, setAge] = useState<Age>({ value: 0, unit: 'years' });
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
     let hours = 0;
     let months = 0;

     switch (a.unit) {
       case 'years':
         months = a.value * 12;
         hours = a.value * 365 * 24;
         break;
       case 'months':
         months = a.value;
         hours = a.value * 30 * 24; // Approximation for hours, but months is exact
         break;
       case 'days':
         months = a.value / 30.4375; // Average days per month
         hours = a.value * 24;
         break;
       case 'hours':
         months = a.value / (30.4375 * 24);
         hours = a.value;
         break;
     }

     return { months, hours };
  };

  const { months: ageInMonths, hours: ageInHours } = getAgeValues(age);

  // Derived helper for years
  const ageInYears = ageInMonths / 12;

  // Reference Ranges Logic based on "Vital Signs_PNG_PedsCases Notes.png"

  const getHrRange = () => {
    // Neonate (<28 d = < ~0.92 months)
    // Using 1 month as approx cutoff if weeks not specified, but 28 days is precise.
    if (ageInHours < 28 * 24) return isAwake ? { min: 100, max: 205 } : { min: 90, max: 160 };

    // Infant (1-12 mos)
    // Note: Chart says "Infant (1-12 mos)", "Toddler (1-2 y)"
    // 12 months is included in Infant.
    if (ageInMonths <= 12) return isAwake ? { min: 100, max: 190 } : { min: 90, max: 160 };

    // Toddler (1-2 y) -> 12.01 months to 24 months
    if (ageInMonths <= 24) return isAwake ? { min: 98, max: 140 } : { min: 80, max: 120 };

    // Preschool (3-5 y) -> 24.01 months to 60 months
    if (ageInMonths <= 60) return isAwake ? { min: 80, max: 120 } : { min: 65, max: 100 };

    // School-age (6-11 y) -> 60.01 months to 132 months
    if (ageInMonths <= 132) return isAwake ? { min: 75, max: 118 } : { min: 58, max: 90 };

    // Adolescent (12-15 y) -> > 132 months
    return isAwake ? { min: 60, max: 100 } : { min: 50, max: 90 };
  };

  const getRrRange = () => {
    // Infant (<1 y) -> < 12 months
    if (ageInMonths < 12) return { min: 30, max: 53 };

    // Toddler (1-2 y) -> 12 to 24 months
    if (ageInMonths <= 24) return { min: 22, max: 37 };

    // Preschool (3-5 y) -> 24 to 60 months
    if (ageInMonths <= 60) return { min: 20, max: 28 };

    // School-age (6-11 y) -> 60 to 132 months
    if (ageInMonths <= 132) return { min: 18, max: 25 };

    // Adolescent (12-15 y)
    return { min: 12, max: 20 };
  };

  const getBpRange = () => {
    // Time-based ranges for neonates/infants

    if (ageInHours <= 12) {
       // Using 3kg range as default for term
       return { sbp: { min: 60, max: 76 }, dbp: { min: 31, max: 45 }, hypotension: 50 };
    }
    if (ageInHours <= 96) { // Neonate 96h
       return { sbp: { min: 67, max: 84 }, dbp: { min: 35, max: 53 }, hypotension: 60 };
    }

    // Infant (1-12 mos)
    if (ageInMonths <= 12) {
       return { sbp: { min: 72, max: 104 }, dbp: { min: 37, max: 56 }, hypotension: 70 };
    }

    // Toddler (1-2 y)
    if (ageInMonths <= 24) {
       return { sbp: { min: 86, max: 106 }, dbp: { min: 42, max: 63 }, hypotension: 70 + (ageInYears * 2) };
    }

    // Preschool (3-5 y)
    if (ageInMonths <= 60) {
       return { sbp: { min: 89, max: 112 }, dbp: { min: 46, max: 72 }, hypotension: 70 + (ageInYears * 2) };
    }

    // School age (6-9 y) -> up to 108 months
    if (ageInMonths <= 108) {
       return { sbp: { min: 97, max: 115 }, dbp: { min: 57, max: 76 }, hypotension: 70 + (ageInYears * 2) };
    }

    // Preadolescent (10-11 y) -> up to 132 months
    if (ageInMonths <= 132) {
       return { sbp: { min: 102, max: 120 }, dbp: { min: 61, max: 80 }, hypotension: 90 };
    }

    // Adolescent (12-15 y)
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
      if (hr < hrRange.min) results.push({ label: 'Heart Rate', value: `${hr} bpm`, status: 'abnormal', message: `Bradycardia (Normal: ${hrRange.min}-${hrRange.max})` });
      else if (hr > hrRange.max) results.push({ label: 'Heart Rate', value: `${hr} bpm`, status: 'abnormal', message: `Tachycardia (Normal: ${hrRange.min}-${hrRange.max})` });
      else results.push({ label: 'Heart Rate', value: `${hr} bpm`, status: 'normal', message: `Normal (${hrRange.min}-${hrRange.max})` });
    }

    // RR
    if (vitals.rr) {
      const rr = parseInt(vitals.rr);
      if (rr < rrRange.min) results.push({ label: 'Resp Rate', value: `${rr} /min`, status: 'abnormal', message: `Bradypnea (Normal: ${rrRange.min}-${rrRange.max})` });
      else if (rr > rrRange.max) results.push({ label: 'Resp Rate', value: `${rr} /min`, status: 'abnormal', message: `Tachypnea (Normal: ${rrRange.min}-${rrRange.max})` });
      else results.push({ label: 'Resp Rate', value: `${rr} /min`, status: 'normal', message: `Normal (${rrRange.min}-${rrRange.max})` });
    }

    // BP
    if (vitals.sbp) {
      const sbp = parseInt(vitals.sbp);
      const hypolimit = Math.round(bpRange.hypotension);
      if (sbp < hypolimit) results.push({ label: 'Systolic BP', value: `${sbp} mmHg`, status: 'abnormal', message: `Hypotension (<${hypolimit})` });
      else if (sbp > bpRange.sbp.max) results.push({ label: 'Systolic BP', value: `${sbp} mmHg`, status: 'warning', message: `High (Normal: ${bpRange.sbp.min}-${bpRange.sbp.max})` });
      else results.push({ label: 'Systolic BP', value: `${sbp} mmHg`, status: 'normal', message: `Normal (${bpRange.sbp.min}-${bpRange.sbp.max})` });
    }

    // SpO2
    if (vitals.spo2) {
      const spo2 = parseInt(vitals.spo2);
      // "SpO2 is lower in immediate newborn period. Beyond this, <90-92% may suggest respiratory condition"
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

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
        <h3 className="font-bold text-[#1B3C53] mb-4">Patient Age</h3>
        <div className="flex gap-4 items-center">
          <input
            type="number"
            value={age.value}
            onChange={(e) => setAge({ ...age, value: parseFloat(e.target.value) || 0 })}
            className="border p-2 rounded-lg w-24 text-center font-bold text-lg"
          />
          <select
            value={age.unit}
            onChange={(e) => setAge({ ...age, unit: e.target.value as AgeUnit })}
            className="border p-2 rounded-lg bg-white"
          >
            <option value="years">Years</option>
            <option value="months">Months</option>
            <option value="days">Days</option>
            <option value="hours">Hours</option>
          </select>
          <div className="ml-auto flex items-center gap-2">
            <label className="text-sm font-medium">State:</label>
            <div className="flex bg-white rounded-lg p-1 border">
              <button
                onClick={() => setIsAwake(true)}
                className={`px-3 py-1 rounded-md text-sm transition-colors ${isAwake ? 'bg-[#234C6A] text-white' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                Awake
              </button>
              <button
                onClick={() => setIsAwake(false)}
                className={`px-3 py-1 rounded-md text-sm transition-colors ${!isAwake ? 'bg-[#234C6A] text-white' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                Asleep
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="font-bold text-[#1B3C53] border-b pb-2">Vital Signs Input</h3>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Heart Rate (bpm)</label>
            <input
              type="number"
              value={vitals.hr}
              onChange={(e) => setVitals({...vitals, hr: e.target.value})}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-[#234C6A] outline-none"
              placeholder="e.g. 110"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Respiratory Rate (/min)</label>
            <input
              type="number"
              value={vitals.rr}
              onChange={(e) => setVitals({...vitals, rr: e.target.value})}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-[#234C6A] outline-none"
              placeholder="e.g. 24"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Systolic BP</label>
              <input
                type="number"
                value={vitals.sbp}
                onChange={(e) => setVitals({...vitals, sbp: e.target.value})}
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-[#234C6A] outline-none"
                placeholder="mmHg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Diastolic BP</label>
              <input
                type="number"
                value={vitals.dbp}
                onChange={(e) => setVitals({...vitals, dbp: e.target.value})}
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-[#234C6A] outline-none"
                placeholder="mmHg"
              />
            </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">SpO2 (%)</label>
             <input
               type="number"
               value={vitals.spo2}
               onChange={(e) => setVitals({...vitals, spo2: e.target.value})}
               className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-[#234C6A] outline-none"
               placeholder="%"
             />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Temp (°C)</label>
                <input
                  type="number"
                  value={vitals.temp}
                  onChange={(e) => setVitals({...vitals, temp: e.target.value})}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-[#234C6A] outline-none"
                  placeholder="37.0"
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Method</label>
                <select
                  value={vitals.tempMethod}
                  onChange={(e) => setVitals({...vitals, tempMethod: e.target.value as any})}
                  className="w-full p-2 border rounded-lg bg-white"
                >
                  <option value="axillary">Axillary</option>
                  <option value="oral">Oral</option>
                  <option value="tympanic">Tympanic</option>
                  <option value="rectal">Rectal</option>
                </select>
             </div>
          </div>
        </div>

        <div className="space-y-4">
           <h3 className="font-bold text-[#1B3C53] border-b pb-2">Interpretation</h3>
           <div className="space-y-3">
             {results.length === 0 ? (
               <div className="text-gray-400 text-center py-10 italic">Enter vitals to see interpretation</div>
             ) : (
               results.map((res, idx) => (
                 // @ts-ignore
                 <InterpretationResult key={idx} {...res} />
               ))
             )}
           </div>

           <div className="mt-8 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg border">
             <strong>Reference:</strong> PALS Guidelines 2015, CPS Position Statement 2015.<br/>
             Diagnosis of hypertension requires reference to AAP guidelines 2017. <br/>
             SpO2 is lower in immediate newborn period. <br/>
             Strictly for Assistant Medical Officer (AMO) reference in Malaysia context.
           </div>
        </div>
      </div>
    </div>
  );
};
