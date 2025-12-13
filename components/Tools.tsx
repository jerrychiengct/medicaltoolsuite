import React from 'react';
import { VitalSignsTool } from './VitalSignsTool';
import { DilutionTool } from './DilutionTool';

// Export the real implementations
export { VitalSignsTool, DilutionTool };

// Create and export simple placeholders for the rest
const Placeholder = ({ name }: { name: string }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
    <div className="text-4xl">🚧</div>
    <h2 className="text-xl font-bold text-gray-700">{name}</h2>
    <p className="text-gray-500 max-w-sm">
      This tool is currently under development. <br/>
      Please check back later or use the dashboard.
    </p>
  </div>
);

export const MapTool = () => <Placeholder name="Mean Arterial Pressure Calculator" />;
export const BmiTool = () => <Placeholder name="BMI Calculator" />;
export const PefrTool = () => <Placeholder name="PEFR Calculator" />;
export const DripTool = () => <Placeholder name="IV Drip Rate Calculator" />;
export const ShockTool = () => <Placeholder name="Shock Index Calculator" />;
export const MedsTool = () => <Placeholder name="Paediatric Meds Calculator" />;
export const PatTool = () => <Placeholder name="Paediatric Assessment Triangle" />;
export const TimerTool = () => <Placeholder name="Rate Timer" />;
export const BurnsTool = () => <Placeholder name="Burn Assessment" />;
export const TriageTool = () => <Placeholder name="MTS Triage" />;
export const NotesTool = () => <Placeholder name="Reference Library" />;
export const News2Tool = () => <Placeholder name="NEWS2 Score" />;
export const QsofaTool = () => <Placeholder name="qSOFA Screen" />;
export const GcsTool = () => <Placeholder name="GCS Calculator" />;
export const RiskScoresTool = () => <Placeholder name="Risk Scores" />;
export const RenalTool = () => <Placeholder name="Renal & BSA Calculator" />;
export const CatalogTool = () => <Placeholder name="Tool Catalog" />;
export const AboutTool = () => <Placeholder name="About MediSuite Pro" />;
