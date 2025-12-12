import React from 'react';

interface PlaceholderProps {
  title: string;
  note?: string;
}

export const Placeholder: React.FC<PlaceholderProps> = ({ title, note }) => (
  <div className="space-y-2 text-[#1B3C53]">
    <h2 className="text-2xl font-bold">{title}</h2>
    <p className="text-sm text-[#456882]">This module will be expanded with detailed Malaysian SOP guidance. {note || ''}</p>
  </div>
);
