import React from 'react';
import { Tool } from '../../types';

interface LayoutProps {
  activeToolId: string | null;
  onNavigate: (id: string | null) => void;
  tools: Tool[];
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ activeToolId, onNavigate, tools, children }) => {
  const activeTool = tools.find(t => t.id === activeToolId);

  return (
    <div className="min-h-screen bg-[#E3E3E3] font-sans text-gray-900 flex flex-col md:flex-row">
      {/* Sidebar / Navigation for larger screens */}
      <aside className="bg-[#1B3C53] text-white w-full md:w-64 flex-shrink-0 md:h-screen sticky top-0 md:overflow-y-auto">
        <div className="p-4 border-b border-[#234C6A]">
          <h1
            className="text-xl font-bold cursor-pointer font-public"
            onClick={() => onNavigate(null)}
          >
            MediSuite Pro
          </h1>
          <p className="text-xs text-gray-400">AMO Clinical Assistant</p>
        </div>
        <nav className="p-4 space-y-2">
           <button
             onClick={() => onNavigate(null)}
             className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${!activeToolId ? 'bg-[#234C6A] text-white' : 'text-gray-300 hover:bg-[#234C6A]/50'}`}
           >
             🏠 Dashboard
           </button>
           <div className="pt-4 pb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">Quick Access</div>
           {/* Maybe list some recent or favorite tools here, or just categories */}
           {/* For now, we rely on the dashboard for main navigation, but let's show the active tool in the sidebar if selected */}
           {activeTool && (
             <div className="bg-[#234C6A] rounded-lg p-3">
               <div className="text-xs text-gray-400 mb-1">Active Tool</div>
               <div className="font-bold">{activeTool.name}</div>
             </div>
           )}
        </nav>
        <div className="p-4 mt-auto text-xs text-gray-500">
           Strictly for AMO use.<br/>
           KKM Guidelines.
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen">
        <div className="max-w-4xl mx-auto bg-white/50 min-h-full rounded-3xl p-6 md:p-10 shadow-sm backdrop-blur-sm">
          {activeToolId && (
            <div className="mb-6 flex items-center justify-between">
              <button
                onClick={() => onNavigate(null)}
                className="text-sm text-[#456882] hover:text-[#1B3C53] flex items-center gap-1 font-medium"
              >
                ← Back to Dashboard
              </button>
              <h2 className="text-2xl font-bold text-[#1B3C53]">{activeTool?.name}</h2>
            </div>
          )}
          {children}
        </div>
      </main>
    </div>
  );
};
