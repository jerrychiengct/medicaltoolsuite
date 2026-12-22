import React, { useMemo, useState } from 'react';

interface AgeInput {
  value: number;
  unit: 'hours' | 'days' | 'months' | 'years';
}

interface VitalRange {
  label: string;
  min: number;
  max: number;
}

interface AgeBand {
  id: string;
  label: string;
  minHours: number;
  maxHours: number;
  heartRateAwake: VitalRange;
  heartRateSleep: VitalRange;
  respiratoryRate: VitalRange;
  systolic: VitalRange;
  diastolic: VitalRange;
  hypotensionNote: string;
  spO2: VitalRange;
  temp: VitalRange;
}

const HOURS_IN_DAY = 24;
const HOURS_IN_MONTH = 730; // approx (365/12*24)
const HOURS_IN_YEAR = 8760;

const ageBands: AgeBand[] = [
  {
    id: 'neonate',
    label: 'Neonate (1–28 days)',
    minHours: HOURS_IN_DAY,
    maxHours: 28 * HOURS_IN_DAY,
    heartRateAwake: { label: 'Awake HR', min: 100, max: 205 },
    heartRateSleep: { label: 'Asleep HR', min: 90, max: 160 },
    respiratoryRate: { label: 'Respiratory Rate', min: 30, max: 60 },
    systolic: { label: 'Systolic BP', min: 67, max: 84 },
    diastolic: { label: 'Diastolic BP', min: 35, max: 53 },
    hypotensionNote: '<60 mmHg (systolic) triggers urgent review for neonate.',
    spO2: { label: 'SpO₂', min: 95, max: 100 },
    temp: { label: 'Temperature', min: 36, max: 38 },
  },
  {
    id: 'infant',
    label: 'Infant (1–12 months)',
    minHours: 29 * HOURS_IN_DAY,
    maxHours: 12 * HOURS_IN_MONTH,
    heartRateAwake: { label: 'Awake HR', min: 100, max: 190 },
    heartRateSleep: { label: 'Asleep HR', min: 90, max: 160 },
    respiratoryRate: { label: 'Respiratory Rate', min: 30, max: 53 },
    systolic: { label: 'Systolic BP', min: 72, max: 104 },
    diastolic: { label: 'Diastolic BP', min: 37, max: 56 },
    hypotensionNote: '<70 mmHg systolic indicates hypotension.',
    spO2: { label: 'SpO₂', min: 95, max: 100 },
    temp: { label: 'Temperature', min: 36, max: 38 },
  },
  {
    id: 'toddler',
    label: 'Toddler (1–2 years)',
    minHours: HOURS_IN_YEAR,
    maxHours: 2 * HOURS_IN_YEAR,
    heartRateAwake: { label: 'Awake HR', min: 98, max: 140 },
    heartRateSleep: { label: 'Asleep HR', min: 80, max: 120 },
    respiratoryRate: { label: 'Respiratory Rate', min: 22, max: 37 },
    systolic: { label: 'Systolic BP', min: 86, max: 106 },
    diastolic: { label: 'Diastolic BP', min: 42, max: 63 },
    hypotensionNote: 'Hypotension if < 70 + (2 × age in years); recheck perfusion.',
    spO2: { label: 'SpO₂', min: 95, max: 100 },
    temp: { label: 'Temperature', min: 36, max: 38 },
  },
  {
    id: 'preschool',
    label: 'Preschool (3–5 years)',
    minHours: 3 * HOURS_IN_YEAR,
    maxHours: 5 * HOURS_IN_YEAR,
    heartRateAwake: { label: 'Awake HR', min: 80, max: 120 },
    heartRateSleep: { label: 'Asleep HR', min: 65, max: 100 },
    respiratoryRate: { label: 'Respiratory Rate', min: 20, max: 28 },
    systolic: { label: 'Systolic BP', min: 89, max: 112 },
    diastolic: { label: 'Diastolic BP', min: 46, max: 72 },
    hypotensionNote: 'Hypotension if < 70 + (2 × age in years); monitor for CRT/mental status.',
    spO2: { label: 'SpO₂', min: 95, max: 100 },
    temp: { label: 'Temperature', min: 36, max: 38 },
  },
  {
    id: 'school',
    label: 'School Age (6–11 years)',
    minHours: 6 * HOURS_IN_YEAR,
    maxHours: 11 * HOURS_IN_YEAR,
    heartRateAwake: { label: 'Awake HR', min: 75, max: 118 },
    heartRateSleep: { label: 'Asleep HR', min: 58, max: 90 },
    respiratoryRate: { label: 'Respiratory Rate', min: 18, max: 25 },
    systolic: { label: 'Systolic BP', min: 97, max: 115 },
    diastolic: { label: 'Diastolic BP', min: 57, max: 76 },
    hypotensionNote: 'Hypotension if < 70 + (2 × age in years); consider fluid bolus per KKM SOP.',
    spO2: { label: 'SpO₂', min: 95, max: 100 },
    temp: { label: 'Temperature', min: 36, max: 38 },
  },
  {
    id: 'adolescent',
    label: 'Adolescent (12–15 years)',
    minHours: 12 * HOURS_IN_YEAR,
    maxHours: 15 * HOURS_IN_YEAR,
    heartRateAwake: { label: 'Awake HR', min: 60, max: 100 },
    heartRateSleep: { label: 'Asleep HR', min: 50, max: 90 },
    respiratoryRate: { label: 'Respiratory Rate', min: 12, max: 20 },
    systolic: { label: 'Systolic BP', min: 110, max: 131 },
    diastolic: { label: 'Diastolic BP', min: 64, max: 83 },
    hypotensionNote: '<90 mmHg systolic is hypotension – escalate per BLS/PALS pathways.',
    spO2: { label: 'SpO₂', min: 95, max: 100 },
    temp: { label: 'Temperature', min: 36, max: 38 },
  },
];

const convertToHours = (age: AgeInput) => {
  if (!age.value || age.value < 0) return 0;
  switch (age.unit) {
    case 'hours':
      return age.value;
    case 'days':
      return age.value * HOURS_IN_DAY;
    case 'months':
      return age.value * HOURS_IN_MONTH;
    case 'years':
      return age.value * HOURS_IN_YEAR;
    default:
      return 0;
  }
};

const classifyValue = (value: number | '', range: VitalRange) => {
  if (value === '' || Number.isNaN(value)) return { status: '–', color: '#6B7280' };
  if (value < range.min) return { status: 'Low', color: '#F59E0B' };
  if (value > range.max) return { status: 'High', color: '#EF4444' };
  return { status: 'Normal', color: '#10B981' };
};

const vitalFields = [
  { key: 'heartRate', label: 'Heart Rate (bpm)' },
  { key: 'respiratoryRate', label: 'Respiratory Rate (breaths/min)' },
  { key: 'systolic', label: 'Systolic BP (mmHg)' },
  { key: 'diastolic', label: 'Diastolic BP (mmHg)' },
  { key: 'spo2', label: 'SpO₂ (%)' },
  { key: 'temperature', label: 'Temperature (°C)' },
] as const;

export const VitalSignsTool: React.FC = () => {
  const [age, setAge] = useState<AgeInput>({ value: 0, unit: 'months' });
  const [inputs, setInputs] = useState({
    heartRate: '',
    respiratoryRate: '',
    systolic: '',
    diastolic: '',
    spo2: '',
    temperature: '',
  });

  const [conversion, setConversion] = useState({ value: '', direction: 'mg-to-mcg' as 'mg-to-mcg' | 'mcg-to-mg' });

  const band = useMemo(() => {
    const hours = convertToHours(age);
    return ageBands.find(b => hours >= b.minHours && hours <= b.maxHours) || null;
  }, [age]);

  const convertedValue = useMemo(() => {
    const numeric = parseFloat(conversion.value);
    if (Number.isNaN(numeric)) return '';
    if (conversion.direction === 'mg-to-mcg') return (numeric * 1000).toString();
    return (numeric / 1000).toString();
  }, [conversion]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1B3C53]">Paediatric Vital Signs (KKM reference)</h2>
        <p className="text-sm text-[#456882] mt-1">Ranges aligned with KKM/Ministry of Health Malaysia paediatric vital sign guides used in ED triage and PALS-aligned pathways. Always pair with clinical judgement and local SOP.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="p-4 bg-[#F5F7FA] rounded-xl border border-[#E5E7EB]">
          <label className="block text-sm font-semibold text-[#1B3C53] mb-2">Patient age</label>
          <div className="flex gap-3">
            <input
              type="number"
              min={0}
              className="flex-1 px-3 py-2 rounded-lg border border-[#CBD5E1]"
              value={age.value}
              onChange={(e) => setAge(prev => ({ ...prev, value: Number(e.target.value) }))}
            />
            <select
              className="px-3 py-2 rounded-lg border border-[#CBD5E1]"
              value={age.unit}
              onChange={(e) => setAge(prev => ({ ...prev, unit: e.target.value as AgeInput['unit'] }))}
            >
              <option value="hours">Hours</option>
              <option value="days">Days</option>
              <option value="months">Months</option>
              <option value="years">Years</option>
            </select>
          </div>
          <p className="text-xs text-[#456882] mt-2">Input accepts hours for neonates, days/months for infants, and years for older children.</p>
        </div>

        <div className="p-4 bg-[#F5F7FA] rounded-xl border border-[#E5E7EB]">
          <label className="block text-sm font-semibold text-[#1B3C53] mb-2">mg ↔ mcg converter</label>
          <div className="flex gap-3">
            <input
              type="number"
              className="flex-1 px-3 py-2 rounded-lg border border-[#CBD5E1]"
              placeholder="Enter value"
              value={conversion.value}
              onChange={(e) => setConversion(prev => ({ ...prev, value: e.target.value }))}
            />
            <select
              className="px-3 py-2 rounded-lg border border-[#CBD5E1]"
              value={conversion.direction}
              onChange={(e) => setConversion(prev => ({ ...prev, direction: e.target.value as 'mg-to-mcg' | 'mcg-to-mg' }))}
            >
              <option value="mg-to-mcg">mg → mcg</option>
              <option value="mcg-to-mg">mcg → mg</option>
            </select>
          </div>
          <div className="mt-2 text-sm text-[#1B3C53] font-semibold">
            Result: {convertedValue ? `${convertedValue} ${conversion.direction === 'mg-to-mcg' ? 'mcg' : 'mg'}` : '–'}
          </div>
          <p className="text-xs text-[#456882] mt-1">Quick check for weight-based paediatric dosing as per KKM emergency medication charts.</p>
        </div>
      </div>

      {band ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="p-4 rounded-xl border border-[#E5E7EB]">
            <h3 className="font-semibold text-lg text-[#1B3C53] mb-3">Observation inputs</h3>
            <div className="space-y-3">
              {vitalFields.map(field => (
                <div key={field.key} className="space-y-1">
                  <label className="text-sm text-[#1B3C53] font-medium">{field.label}</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1]"
                    value={(inputs as any)[field.key]}
                    onChange={(e) => setInputs(prev => ({ ...prev, [field.key]: e.target.value }))}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-[#E5E7EB] bg-[#F5F7FA]">
            <h3 className="font-semibold text-lg text-[#1B3C53]">Age band</h3>
            <p className="text-sm text-[#234C6A] font-bold">{band.label}</p>
            <p className="text-xs text-[#456882] mb-3">Use alongside Paediatric Assessment Triangle (PAT) and local resuscitation checklist.</p>

            <div className="space-y-2">
              {[
                { label: 'Heart Rate (Awake)', range: band.heartRateAwake, value: inputs.heartRate },
                { label: 'Heart Rate (Asleep)', range: band.heartRateSleep, value: inputs.heartRate },
                { label: 'Respiratory Rate', range: band.respiratoryRate, value: inputs.respiratoryRate },
                { label: 'Systolic BP', range: band.systolic, value: inputs.systolic },
                { label: 'Diastolic BP', range: band.diastolic, value: inputs.diastolic },
                { label: 'SpO₂', range: band.spO2, value: inputs.spo2 },
                { label: 'Temperature', range: band.temp, value: inputs.temperature },
              ].map(row => {
                const status = classifyValue(parseFloat(String(row.value)), row.range);
                return (
                  <div key={row.label} className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-[#E5E7EB]">
                    <div>
                      <div className="text-sm font-semibold text-[#1B3C53]">{row.label}</div>
                      <div className="text-xs text-[#456882]">Normal: {row.range.min}–{row.range.max}</div>
                    </div>
                    <div className="text-sm font-bold" style={{ color: status.color }}>{status.status}</div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 p-3 bg-white rounded-lg border border-[#E5E7EB] text-sm text-[#1B3C53]">
              <p className="font-semibold mb-1">Low BP check</p>
              <p>{band.hypotensionNote}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl border border-[#E5E7EB] bg-[#FFF5D9] text-[#92400E]">
          Age out of paediatric range. Please enter between 1 hour and 15 years for this tool.
        </div>
      )}

      <div className="text-xs text-[#456882] border-t border-dashed border-[#E5E7EB] pt-3">
        References: KKM paediatric vital sign norms (aligned with PALS 2020 update) and KKM ED triage manual. Always escalate abnormal findings per zoned triage and resuscitation SOPs.
      </div>
    </div>
  );
};
