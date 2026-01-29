
import React, { useState, useEffect } from 'react';
import { Shield, LayoutDashboard, Database, Radio, UserCircle, Settings, Menu } from 'lucide-react';
import KPICard from './components/KPICard';
import LiveMap from './components/LiveMap';
import PredictionPanel from './components/PredictionPanel';
import AlertsPanel from './components/AlertsPanel';
import AnalyticsCharts from './components/AnalyticsCharts';
import ChatbotAssistant from './components/ChatbotAssistant';
import { INITIAL_KPIS } from './constants';

const App: React.FC = () => {
  const [kpis, setKpis] = useState(INITIAL_KPIS);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      setKpis(prev => prev.map(kpi => {
        if (kpi.label === 'Current Tourists') return { ...kpi, value: (kpi.value as number) + Math.floor(Math.random() * 8) - 3 };
        if (kpi.label === 'Vehicle Count') return { ...kpi, value: (kpi.value as number) + Math.floor(Math.random() * 4) - 2 };
        return kpi;
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans">
      {/* Tactical Sidebar */}
      <aside className="w-16 flex flex-col items-center py-6 gap-8 border-r border-slate-900/50 bg-slate-950 z-50">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-900/40 cursor-pointer hover:scale-105 transition-transform">
          <Shield size={22} />
        </div>
        <nav className="flex flex-col gap-8 text-slate-600">
           <LayoutDashboard size={22} className="text-blue-400 cursor-pointer" />
           <Radio size={22} className="hover:text-slate-300 transition-colors cursor-pointer" />
           <Database size={22} className="hover:text-slate-300 transition-colors cursor-pointer" />
           <Menu size={22} className="hover:text-slate-300 transition-colors cursor-pointer" />
        </nav>
        <div className="mt-auto flex flex-col gap-6 items-center">
            <Settings size={20} className="text-slate-600 hover:text-white cursor-pointer" />
            <UserCircle size={22} className="text-slate-600 hover:text-white cursor-pointer" />
        </div>
      </aside>

      {/* Main Command Workspace */}
      <main className="flex-grow flex flex-col min-w-0 pr-80 relative">
        
        {/* Header HUD */}
        <header className="h-14 flex items-center justify-between px-6 border-b border-slate-900/50 bg-slate-950/80 backdrop-blur-md z-40">
          <div className="flex flex-col">
            <h1 className="text-sm font-black tracking-widest text-slate-100 flex items-center gap-2 uppercase">
                <span className="text-blue-500">Nilgiris</span> Intelligence Control
            </h1>
            <p className="text-[9px] text-slate-500 font-mono flex items-center gap-1.5 uppercase font-bold tracking-tighter">
               <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Node Active: Ooty District Command // carrying-cap-v2.5
            </p>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:flex flex-col">
                <span className="text-xs font-mono text-slate-300 font-bold tracking-tight">
                    {currentTime.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
                <span className="text-[9px] text-slate-600 font-mono uppercase font-bold">
                    System Time // GMT+5:30
                </span>
             </div>
             <div className="h-8 w-px bg-slate-800"></div>
             <button className="px-3 py-1.5 bg-rose-900/20 border border-rose-900/50 text-rose-500 text-[10px] font-bold uppercase tracking-widest hover:bg-rose-900/40 transition-all rounded-md">
                Alert Dispatch
             </button>
          </div>
        </header>

        {/* Tactical Content */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4">
          
          {/* Top KPI Summary */}
          <section className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {kpis.map((kpi, idx) => (
              <KPICard key={idx} data={kpi} />
            ))}
          </section>

          {/* Core Visual Grid */}
          <section className="grid grid-cols-12 gap-4 h-[calc(100vh-280px)] min-h-[500px]">
            {/* The Central tactical Map - Hub of all overlays */}
            <div className="col-span-12 lg:col-span-9 h-full relative">
              <LiveMap />
            </div>

            {/* Side Analytics Stack */}
            <div className="col-span-12 lg:col-span-3 flex flex-col gap-4 overflow-hidden">
               <div className="flex-1 overflow-hidden">
                  <PredictionPanel />
               </div>
               <div className="flex-1 overflow-hidden">
                  <AlertsPanel />
               </div>
            </div>
          </section>

          {/* Bottom Analytics Row */}
          <section className="mt-4">
            <AnalyticsCharts />
          </section>

          <div className="h-4"></div>
        </div>
      </main>

      {/* Persistent AI Intelligence */}
      <ChatbotAssistant dashboardState={{ kpis }} />
    </div>
  );
};

export default App;
