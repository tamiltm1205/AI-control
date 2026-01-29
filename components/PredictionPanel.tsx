
import React from 'react';
import { TrendingUp, Clock, Percent } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_PREDICTIONS } from '../constants';

const PredictionPanel: React.FC = () => {
  const chartData = MOCK_PREDICTIONS.map(p => ({
    time: p.time,
    count: p.predictedCount
  }));

  return (
    <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl flex flex-col p-5 group h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp size={18} className="text-emerald-400" />
          <h2 className="font-semibold text-slate-200">AI Forecast (Next 3 Hours)</h2>
        </div>
        <div className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-full border border-emerald-500/20">
          92.4% Accuracy
        </div>
      </div>

      <div className="h-32 w-full mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
              itemStyle={{ color: '#f8fafc' }}
            />
            <Area type="monotone" dataKey="count" stroke="#10b981" fillOpacity={1} fill="url(#colorCount)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3 overflow-y-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-slate-500 border-b border-slate-800 uppercase">
              <th className="pb-2 font-medium">Time</th>
              <th className="pb-2 font-medium">Predicted</th>
              <th className="pb-2 font-medium">Confidence</th>
              <th className="pb-2 font-medium">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {MOCK_PREDICTIONS.map((pred, idx) => (
              <tr key={idx} className="group/row">
                <td className="py-2.5 text-sm flex items-center gap-1.5 text-slate-300">
                  <Clock size={14} className="text-slate-500" /> {pred.time}
                </td>
                <td className="py-2.5 text-sm font-mono text-slate-100">
                  {pred.predictedCount.toLocaleString()}
                </td>
                <td className="py-2.5 text-sm">
                  <span className="flex items-center gap-1 text-slate-400">
                    {pred.confidence}<Percent size={10} />
                  </span>
                </td>
                <td className="py-2.5 text-sm text-right">
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                    pred.status === 'low' ? 'bg-emerald-500/10 text-emerald-400' :
                    pred.status === 'moderate' ? 'bg-amber-500/10 text-amber-400' :
                    'bg-rose-500/10 text-rose-400'
                  }`}>
                    {pred.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
        <span>Capacity Threshold: 18,000</span>
        <span className="text-rose-400 font-bold">Limit Warning: 17:30</span>
      </div>
    </div>
  );
};

export default PredictionPanel;
