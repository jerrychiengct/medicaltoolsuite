import React from 'react';
import { Tool } from '../../types';

interface LayoutProps {
  activeToolId: string | null;
  onNavigate: (id: string | null) => void;
  tools: Tool[];
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ activeToolId, onNavigate, tools, children }) => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-[#1B3C53] text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate(null)}>
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
              <span className="text-xl">🏥</span>
            </div>
            <span className="font-bold text-lg tracking-tight">MediSuite <span className="text-[#4FB3D9] font-light">Pro</span></span>
          </div>
          {activeToolId && (
            <button
              onClick={() => onNavigate(null)}
              className="text-sm font-medium hover:text-[#4FB3D9] transition-colors"
            >
              ← Back to Dashboard
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-slate-500 text-sm">
          <p>© 2024 Ministry of Health Malaysia (Unofficial Tool)</p>
          <p className="mt-1">For Assistant Medical Officers</p>
        </div>
      </footer>
    </div>
  );
};
