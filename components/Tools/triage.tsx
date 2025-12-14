import React, { useState, useEffect } from 'react';
import * as Triage from './mts-triage';

export const TriageTool = () => {
  const [group, setGroup] = useState<'adult' | 'paeds'>('adult');

  // Primary Inputs
  const [primaryAdult, setPrimaryAdult] = useState<Triage.AdultPrimaryInput>({});
  const [primaryPaeds, setPrimaryPaeds] = useState<Triage.PaedsPrimaryInput>({});
  const [safetyFlags, setSafetyFlags] = useState<Triage.SafetyFlag[]>([]);

  // Secondary Inputs
  const [adultVitals, setAdultVitals] = useState<Triage.AdultVitals>({});
  const [paedsVitals, setPaedsVitals] = useState<Triage.PaedsVitals>({ ageMonths: 60 });
  const [complaintAdult, setComplaintAdult] = useState<Triage.ComplaintKeyAdult | null>(null);
  const [complaintPaeds, setComplaintPaeds] = useState<Triage.ComplaintKeyPaeds | null>(null);
  const [modifiers, setModifiers] = useState<Triage.ComplaintModifierSelection>({});

  const [result, setResult] = useState<Triage.TriageResult | null>(null);

  useEffect(() => {
    // Reset modifiers when complaint changes
    setModifiers({});
  }, [complaintAdult, complaintPaeds]);

  const calculate = () => {
    const input: Triage.CombinedTriageInput = group === 'adult'
      ? {
          group: 'adult',
          primary: { ...primaryAdult, safetyFlags },
          vitals: adultVitals,
          complaint: complaintAdult,
          complaintModifiers: modifiers,
        }
      : {
          group: 'paeds',
          primary: { ...primaryPaeds, safetyFlags },
          vitals: paedsVitals,
          complaint: complaintPaeds,
          complaintModifiers: modifiers,
        };

    const res = Triage.calculateTriage(input);
    setResult(res);
  };

  const toggleSafetyFlag = (flag: Triage.SafetyFlag) => {
    setSafetyFlags(prev => prev.includes(flag) ? prev.filter(f => f !== flag) : [...prev, flag]);
  };

  const getLevelColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-red-600 text-white';
      case 2: return 'bg-red-500 text-white';
      case 3: return 'bg-yellow-400 text-black';
      case 4: return 'bg-green-500 text-white';
      case 5: return 'bg-green-400 text-white';
      default: return 'bg-gray-200';
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#1B3C53]">Malaysian Triage Scale (MTS) 2022</h2>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setGroup('adult')}
            className={`px-4 py-2 rounded-md text-sm font-bold ${group === 'adult' ? 'bg-[#234C6A] text-white' : 'text-slate-500'}`}
          >
            Adult
          </button>
          <button
            onClick={() => setGroup('paeds')}
            className={`px-4 py-2 rounded-md text-sm font-bold ${group === 'paeds' ? 'bg-[#234C6A] text-white' : 'text-slate-500'}`}
          >
            Paediatric
          </button>
        </div>
      </div>

      {/* RESULT BANNER */}
      {result && (
        <div className={`p-6 rounded-xl border-4 shadow-lg flex flex-col items-center text-center ${getLevelColor(result.triageLevel)} border-white`}>
          <div className="text-sm uppercase tracking-widest font-bold opacity-80">Triage Category</div>
          <div className="text-6xl font-black mt-2">LEVEL {result.triageLevel}</div>
          <div className="text-xl font-bold mt-1">{result.disposition}</div>
          <div className="mt-4 text-sm font-medium bg-black/20 px-4 py-2 rounded-full">
            Target time: {Triage.TIME_TO_TREATMENT_MINUTES[result.triageLevel]}
          </div>
          {result.safetyActions.length > 0 && (
            <div className="mt-4 bg-white/10 p-4 rounded-lg text-left w-full">
               <div className="font-bold mb-2">Required Safety Actions:</div>
               <ul className="list-disc pl-5 space-y-1 text-sm">
                 {result.safetyActions.map(a => <li key={a}>{a.replace(/_/g, ' ')}</li>)}
               </ul>
            </div>
          )}
        </div>
      )}

      {/* INPUTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* LEFT COLUMN: PRIMARY & FLAGS */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-[#1B3C53] mb-4 flex items-center gap-2">
              <span className="bg-red-100 text-red-600 p-1 rounded">1</span> Primary Assessment (Critical)
            </h3>

            <div className="space-y-2">
              {group === 'adult' ? (
                <>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryAdult.cardiacArrest} onChange={e => setPrimaryAdult({...primaryAdult, cardiacArrest: e.target.checked})} /> Cardiac Arrest</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryAdult.notBreathing} onChange={e => setPrimaryAdult({...primaryAdult, notBreathing: e.target.checked})} /> Not Breathing / Gasping</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryAdult.severeRespDistress} onChange={e => setPrimaryAdult({...primaryAdult, severeRespDistress: e.target.checked})} /> Severe Respiratory Distress</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryAdult.majorTraumaInShock} onChange={e => setPrimaryAdult({...primaryAdult, majorTraumaInShock: e.target.checked})} /> Major Trauma + Shock</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryAdult.unresponsive} onChange={e => setPrimaryAdult({...primaryAdult, unresponsive: e.target.checked})} /> Unresponsive (GCS &lt; 9)</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryAdult.severeChestPain} onChange={e => setPrimaryAdult({...primaryAdult, severeChestPain: e.target.checked})} /> Severe Chest Pain (Cardiac)</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryAdult.activeUncontrolledBleeding} onChange={e => setPrimaryAdult({...primaryAdult, activeUncontrolledBleeding: e.target.checked})} /> Active Uncontrolled Bleeding</label>
                </>
              ) : (
                <>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryPaeds.limpOrFlaccid} onChange={e => setPrimaryPaeds({...primaryPaeds, limpOrFlaccid: e.target.checked})} /> Limp / Flaccid</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryPaeds.unresponsive} onChange={e => setPrimaryPaeds({...primaryPaeds, unresponsive: e.target.checked})} /> Unresponsive</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryPaeds.noCryVeryWeakCry} onChange={e => setPrimaryPaeds({...primaryPaeds, noCryVeryWeakCry: e.target.checked})} /> No cry / Very weak cry</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryPaeds.stridorGruntingWheeze} onChange={e => setPrimaryPaeds({...primaryPaeds, stridorGruntingWheeze: e.target.checked})} /> Stridor / Grunting / Wheeze</label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={!!primaryPaeds.crtGt5} onChange={e => setPrimaryPaeds({...primaryPaeds, crtGt5: e.target.checked})} /> CRT &gt; 5 sec</label>
                </>
              )}
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-[#1B3C53] mb-4 flex items-center gap-2">
              <span className="bg-yellow-100 text-yellow-600 p-1 rounded">!</span> Safety & Infection Risks
            </h3>
            <div className="grid grid-cols-1 gap-2 text-sm">
              <label className="flex items-center gap-2"><input type="checkbox" checked={safetyFlags.includes('COVID_PANDEMIC_INFLUENZA')} onChange={() => toggleSafetyFlag('COVID_PANDEMIC_INFLUENZA')} /> ARI / Influenza / COVID-19</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={safetyFlags.includes('AGGRESSIVE_PERSON')} onChange={() => toggleSafetyFlag('AGGRESSIVE_PERSON')} /> Aggressive / Violent</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={safetyFlags.includes('HAZMAT_CHEMICAL')} onChange={() => toggleSafetyFlag('HAZMAT_CHEMICAL')} /> Chemical Exposure</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={safetyFlags.includes('TB_ACTIVE_UNTREATED')} onChange={() => toggleSafetyFlag('TB_ACTIVE_UNTREATED')} /> Active TB (Untreated)</label>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SECONDARY */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-[#1B3C53] mb-4 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-600 p-1 rounded">2</span> Vital Signs (Secondary)
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {group === 'adult' ? (
                <>
                  <div><label className="text-xs font-bold text-slate-500">SBP</label><input type="number" className="w-full border rounded p-1" value={adultVitals.sbp || ''} onChange={e => setAdultVitals({...adultVitals, sbp: Number(e.target.value)})} /></div>
                  <div><label className="text-xs font-bold text-slate-500">DBP</label><input type="number" className="w-full border rounded p-1" value={adultVitals.dbp || ''} onChange={e => setAdultVitals({...adultVitals, dbp: Number(e.target.value)})} /></div>
                  <div><label className="text-xs font-bold text-slate-500">HR</label><input type="number" className="w-full border rounded p-1" value={adultVitals.hr || ''} onChange={e => setAdultVitals({...adultVitals, hr: Number(e.target.value)})} /></div>
                  <div><label className="text-xs font-bold text-slate-500">RR</label><input type="number" className="w-full border rounded p-1" value={adultVitals.rr || ''} onChange={e => setAdultVitals({...adultVitals, rr: Number(e.target.value)})} /></div>
                  <div><label className="text-xs font-bold text-slate-500">SpO2</label><input type="number" className="w-full border rounded p-1" value={adultVitals.spo2 || ''} onChange={e => setAdultVitals({...adultVitals, spo2: Number(e.target.value)})} /></div>
                  <div><label className="text-xs font-bold text-slate-500">GCS</label><input type="number" className="w-full border rounded p-1" value={adultVitals.gcs || ''} onChange={e => setAdultVitals({...adultVitals, gcs: Number(e.target.value)})} /></div>
                  <div><label className="text-xs font-bold text-slate-500">Pain (0-10)</label><input type="number" className="w-full border rounded p-1" value={adultVitals.painScore || ''} onChange={e => setAdultVitals({...adultVitals, painScore: Number(e.target.value)})} /></div>
                  <div><label className="text-xs font-bold text-slate-500">Temp (°C)</label><input type="number" className="w-full border rounded p-1" value={adultVitals.tempC || ''} onChange={e => setAdultVitals({...adultVitals, tempC: Number(e.target.value)})} /></div>
                </>
              ) : (
                <>
                   <div className="col-span-2"><label className="text-xs font-bold text-slate-500">Age (Months)</label><input type="number" className="w-full border rounded p-1" value={paedsVitals.ageMonths} onChange={e => setPaedsVitals({...paedsVitals, ageMonths: Number(e.target.value)})} /></div>
                   <div><label className="text-xs font-bold text-slate-500">HR</label><input type="number" className="w-full border rounded p-1" value={paedsVitals.hr || ''} onChange={e => setPaedsVitals({...paedsVitals, hr: Number(e.target.value)})} /></div>
                   <div><label className="text-xs font-bold text-slate-500">RR</label><input type="number" className="w-full border rounded p-1" value={paedsVitals.rr || ''} onChange={e => setPaedsVitals({...paedsVitals, rr: Number(e.target.value)})} /></div>
                   <div><label className="text-xs font-bold text-slate-500">SBP</label><input type="number" className="w-full border rounded p-1" value={paedsVitals.sbp || ''} onChange={e => setPaedsVitals({...paedsVitals, sbp: Number(e.target.value)})} /></div>
                   <div><label className="text-xs font-bold text-slate-500">SpO2</label><input type="number" className="w-full border rounded p-1" value={paedsVitals.spo2 || ''} onChange={e => setPaedsVitals({...paedsVitals, spo2: Number(e.target.value)})} /></div>
                   <div><label className="text-xs font-bold text-slate-500">Temp</label><input type="number" className="w-full border rounded p-1" value={paedsVitals.tempC || ''} onChange={e => setPaedsVitals({...paedsVitals, tempC: Number(e.target.value)})} /></div>
                   <div><label className="text-xs font-bold text-slate-500">Pain</label><input type="number" className="w-full border rounded p-1" value={paedsVitals.painScore || ''} onChange={e => setPaedsVitals({...paedsVitals, painScore: Number(e.target.value)})} /></div>
                </>
              )}
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-[#1B3C53] mb-4 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-600 p-1 rounded">3</span> Presenting Complaint
            </h3>

            <select
              className="w-full p-2 border border-slate-300 rounded-lg mb-4"
              value={group === 'adult' ? (complaintAdult || '') : (complaintPaeds || '')}
              onChange={e => {
                 if (group === 'adult') setComplaintAdult(e.target.value as Triage.ComplaintKeyAdult);
                 else setComplaintPaeds(e.target.value as Triage.ComplaintKeyPaeds);
              }}
            >
              <option value="">-- Select Complaint --</option>
              {group === 'adult'
                ? Object.keys(Triage.ADULT_COMPLAINTS).sort().map(k => (
                    <option key={k} value={k}>{Triage.ADULT_COMPLAINTS[k as Triage.ComplaintKeyAdult].label}</option>
                  ))
                : Object.keys(Triage.PAEDS_COMPLAINTS).sort().map(k => (
                    <option key={k} value={k}>{Triage.PAEDS_COMPLAINTS[k as Triage.ComplaintKeyPaeds].label}</option>
                  ))
              }
            </select>

            {((group === 'adult' && complaintAdult) || (group === 'paeds' && complaintPaeds)) && (
               <div className="space-y-2 max-h-60 overflow-y-auto p-2 bg-slate-50 rounded border">
                 {(group === 'adult'
                    ? Triage.ADULT_COMPLAINTS[complaintAdult!].modifiers
                    : Triage.PAEDS_COMPLAINTS[complaintPaeds!].modifiers
                 ).map(mod => (
                   <label key={mod.id} className="flex items-start gap-2 text-sm p-1 hover:bg-white rounded cursor-pointer">
                     <input
                       type="checkbox"
                       className="mt-1"
                       checked={!!modifiers[mod.id]}
                       onChange={e => setModifiers(prev => ({...prev, [mod.id]: e.target.checked}))}
                     />
                     <span>
                       <span className="font-medium text-slate-800">{mod.text}</span>
                       <span className={`ml-2 text-xs font-bold px-1.5 py-0.5 rounded ${mod.level <= 2 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                         L{mod.level}
                       </span>
                     </span>
                   </label>
                 ))}
               </div>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={calculate}
        className="w-full py-4 bg-[#234C6A] hover:bg-[#1B3C53] text-white font-bold rounded-xl text-lg shadow-lg hover:shadow-xl transition-all"
      >
        CALCULATE TRIAGE LEVEL
      </button>

      <div className="text-center text-xs text-slate-400 mt-8">
        Reference: Malaysian Triage Scale (MTS) New Revised Version 2022. Ministry of Health Malaysia.
      </div>
    </div>
  );
};
