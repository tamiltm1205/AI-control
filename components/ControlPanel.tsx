
import React, { useState } from 'react';
import { Settings, SlidersHorizontal, MapPin, ParkingCircle, ArrowRightLeft } from 'lucide-react';

const ControlPanel: React.FC = () => {
  const [entryLimit, setEntryLimit] = useState(70);
  const [gatesOpen, setGatesOpen] = useState(true);
  const [parkingOpen, setParkingOpen] = useState(true);
  const [diversionActive, setDiversionActive] = useState(false);

  return (
    <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl flex flex-col p-5 group h-full">
      <div className="flex items-center gap-2 mb-6">
        <Settings size={18} className="text-slate-400" />
        <h2 className="font-semibold text-slate-200">Traffic Controls</h2>
      </div>

      <div className="space-y-6">
        {/* Entry Limit Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-slate-400 flex items-center gap-2 uppercase tracking-tight">
              <MapPin size={14} /> Entry Limit Cap
            </label>
            <span className="text-sm font-mono text-blue-400 font-bold">{entryLimit}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={entryLimit}
            onChange={(e) => setEntryLimit(parseInt(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-[10px] text-slate-600 font-mono uppercase">
            <span>Minimum</span>
            <span>Unrestricted</span>
          </div>
        </div>

        {/* Toggles Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Main Gates Toggle */}
          <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/50 flex flex-col gap-3">
            <div className="flex justify-between items-center">
               <span className="text-xs text-slate-400 uppercase font-bold tracking-tighter">Main Gates</span>
               <div 
                 onClick={() => setGatesOpen(!gatesOpen)}
                 className={`w-10 h-5 rounded-full transition-colors cursor-pointer relative flex items-center p-1 ${gatesOpen ? 'bg-emerald-500' : 'bg-slate-700'}`}
               >
                 <div className={`w-3 h-3 bg-white rounded-full transition-transform ${gatesOpen ? 'translate-x-5' : 'translate-x-0'}`}></div>
               </div>
            </div>
            <p className={`text-[10px] font-bold ${gatesOpen ? 'text-emerald-400' : 'text-slate-500'}`}>
               STATUS: {gatesOpen ? 'OPERATIONAL' : 'LOCKED'}
            </p>
          </div>

          {/* Parking Toggle */}
          <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/50 flex flex-col gap-3">
            <div className="flex justify-between items-center">
               <span className="text-xs text-slate-400 uppercase font-bold tracking-tighter">Parking</span>
               <div 
                 onClick={() => setParkingOpen(!parkingOpen)}
                 className={`w-10 h-5 rounded-full transition-colors cursor-pointer relative flex items-center p-1 ${parkingOpen ? 'bg-emerald-500' : 'bg-slate-700'}`}
               >
                 <div className={`w-3 h-3 bg-white rounded-full transition-transform ${parkingOpen ? 'translate-x-5' : 'translate-x-0'}`}></div>
               </div>
            </div>
            <p className={`text-[10px] font-bold ${parkingOpen ? 'text-emerald-400' : 'text-slate-500'}`}>
               STATUS: {parkingOpen ? 'OPEN' : 'FULL/CLOSED'}
            </p>
          </div>

          {/* Route Diversion Toggle */}
          <div className="col-span-2 bg-slate-950/50 p-4 rounded-xl border border-slate-800/50 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <ArrowRightLeft size={18} className={`${diversionActive ? 'text-blue-400' : 'text-slate-600'}`} />
              <div>
                <span className="text-xs text-slate-300 uppercase font-bold block">Route B Diversion</span>
                <span className="text-[10px] text-slate-500">Redirecting to Gudalur bypass</span>
              </div>
            </div>
            <div 
                onClick={() => setDiversionActive(!diversionActive)}
                className={`w-10 h-5 rounded-full transition-colors cursor-pointer relative flex items-center p-1 ${diversionActive ? 'bg-blue-500' : 'bg-slate-700'}`}
            >
                <div className={`w-3 h-3 bg-white rounded-full transition-transform ${diversionActive ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </div>
          </div>
        </div>

        <button className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold py-3 rounded-xl uppercase tracking-widest transition-all mt-2 active:scale-95 shadow-lg">
           Broadcast System Overrides
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
