import React from 'react';
import { Map, AlertTriangle, LayoutDashboard } from 'lucide-react';

export default function Sidebar({ currentScreen, setCurrentScreen }) {
  const menuItems = [
    { id: 'map', label: 'Live Map', icon: Map },
    { id: 'alerts', label: 'Alerts Panel', icon: AlertTriangle },
  ];

  return (
    <div className="w-64 bg-slate-900 h-full text-slate-300 flex flex-col border-r border-slate-800 shrink-0">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <LayoutDashboard className="text-blue-500 w-8 h-8" />
        <h1 className="text-xl font-bold text-white tracking-tight">Smart Supply</h1>
      </div>
      
      <nav className="flex-1 py-6 px-3 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-600/10 text-blue-400 font-medium' 
                  : 'hover:bg-slate-800/50 hover:text-slate-100'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-500' : 'text-slate-400'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
            JD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">John Doe</span>
            <span className="text-xs text-slate-500">Logistics Manager</span>
          </div>
        </div>
      </div>
    </div>
  );
}
