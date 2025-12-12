export interface Tool {
  id: string;
  name: string;
  category: 'Critical' | 'Assessment' | 'Calculation' | 'Paediatrics' | 'General';
  icon: string;
  description: string;
}

export interface TriageVitals {
  sbp: number | '';
  dbp: number | '';
  hr: number | '';
  rr: number | '';
  spo2: number | '';
  temp: number | '';
  gcs: number | '';
  pain: number | '';
}

export interface TriageResult {
  level: number;
  reasons: string[];
  color: string;
  title: string;
}