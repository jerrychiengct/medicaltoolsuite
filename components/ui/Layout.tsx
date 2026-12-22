import React from 'react';
import { Tool } from '../../types';

interface LayoutProps {
  activeToolId: string | null;
  onNavigate: (toolId: string | null) => void;
  tools: Tool[];
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ activeToolId, onNavigate, tools, children }) => {
  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1B3C53]">
      <header className="bg-white shadow-sm border-b border-[#234C6A]/10 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate(null)}>
            <div className="w-10 h-10 rounded-xl bg-[#234C6A] text-white flex items-center justify-center font-bold">MO</div>
            <div>
              <div className="font-extrabold text-lg">KKM Assistant Medical Officer</div>
              <div className="text-xs text-[#456882]">Clinical tools curated for Malaysian practice</div>
            </div>
          </div>
          <button
            onClick={() => onNavigate(null)}
            className="px-4 py-2 bg-[#234C6A] text-white rounded-lg shadow-sm hover:-translate-y-0.5 transition-transform"
          >
            Home
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeToolId && (
          <div className="mb-4 text-sm text-[#456882]">↩️ <button className="underline" onClick={() => onNavigate(null)}>Back to dashboard</button></div>
        )}
        <div className="bg-white shadow-sm border border-[#234C6A]/10 rounded-2xl p-6">
          {children}
        </div>
      </main>

      <footer className="text-center text-xs text-[#456882] pb-6">
        Built for KKM Assistant Medical Officers • Use alongside clinical judgement and local SOPs
      </footer>
    </div>
  );
};
