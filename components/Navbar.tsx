
import React from 'react';
import { AppTab } from '../types';

interface NavbarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const items = [
    { 
      id: AppTab.CONVERTER, 
      label: 'Converter', 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M21 16v5h-5"/><path d="M3 16v5h5"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
    },
    { 
      id: AppTab.QUOTES, 
      label: 'Cotações', 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>
    },
    { 
      id: AppTab.FAVORITES, 
      label: 'Favoritas', 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
    },
  ];

  return (
    <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-100 px-6 pt-3 pb-6 flex justify-around items-center z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === item.id ? 'text-emerald-600 scale-105' : 'text-slate-400'
          }`}
        >
          <div className={`p-1 ${activeTab === item.id ? 'bg-emerald-50 rounded-lg' : ''}`}>
            {item.icon}
          </div>
          <span className="text-[10px] font-bold tracking-wide uppercase">
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
};

export default Navbar;
