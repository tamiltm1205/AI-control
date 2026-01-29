
import React from 'react';
import { AlertCircle, Lightbulb, Check, X } from 'lucide-react';
import { MOCK_ALERTS } from '../constants';

const AlertsPanel: React.FC = () => {
  return (
    <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl flex flex-col p-5 group h-full overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertCircle size={18} className="text-rose-400" />
          <h2 className="font-semibold text-slate-200">Alerts & AI Recommendations</h2>
        </div>
        <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">
          LIVE
        </span>
      </div>

      <div className="space-y-4 overflow-y-auto flex-grow pr-1">
        {MOCK_ALERTS.map((alert) => (
          <div 
            key={alert.id} 
            className={`p-4 rounded-xl border-l-4 ${
              alert.severity === 'high' ? 'bg-rose-500/5 border-rose-500' :
              alert.severity === 'medium' ? 'bg-amber-500/5 border-amber-500' :
              'bg-blue-500/5 border-blue-500'
            } space-y-3`}
          >
            <div className="flex justify-between items-start">
              <h4 className="text-sm font-bold text-slate-200">{alert.message}</h4>
              <span className="text-[10px] text-slate-500 font-mono">{alert.timestamp}</span>
            </div>
            
            <div className="flex items-start gap-2 bg-slate-950/50 p-3 rounded-lg border border-slate-800/50">
              <Lightbulb size={16} className="text-amber-400 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-2">
                <p className="text-xs text-slate-400 italic">Recommendation: {alert.recommendation}</p>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-bold py-1 px-3 rounded-md transition-colors uppercase tracking-wider">
                    <Check size={12} /> Apply
                  </button>
                  <button className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold py-1 px-3 rounded-md transition-colors uppercase tracking-wider border border-slate-700">
                    <X size={12} /> Ignore
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertsPanel;
