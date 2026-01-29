
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Cell } from 'recharts';
import { Activity } from 'lucide-react';

const hourlyData = [
  { time: '08:00', flow: 1200 }, { time: '09:00', flow: 1800 }, { time: '10:00', flow: 2500 },
  { time: '11:00', flow: 3200 }, { time: '12:00', flow: 3800 }, { time: '13:00', flow: 3500 },
  { time: '14:00', flow: 4100 }, { time: '15:00', flow: 4400 },
];

const parkingData = [
  { name: 'Ooty Lake', value: 95, color: '#f43f5e' },
  { name: 'Charring X', value: 82, color: '#f59e0b' },
  { name: 'Garden Lot', value: 65, color: '#10b981' },
  { name: 'Main Bazaar', value: 88, color: '#f43f5e' },
  { name: 'Bypass PK', value: 45, color: '#3b82f6' },
];

const dailyTrend = [
  { day: 'Mon', count: 12000 }, { day: 'Tue', count: 11500 }, { day: 'Wed', count: 13200 },
  { day: 'Thu', count: 14800 }, { day: 'Fri', count: 18500 }, { day: 'Sat', count: 24000 },
  { day: 'Sun', count: 22000 },
];

const AnalyticsCharts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {/* Chart 1: Hourly Flow */}
      <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col">
        <h3 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2"><Activity size={14} className="text-blue-400" /> Hourly Flow Trend</h3>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" hide />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b' }} />
              <Line type="monotone" dataKey="flow" stroke="#3b82f6" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Daily Visitors */}
      <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col">
        <h3 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2"><Activity size={14} className="text-emerald-400" /> Weekly Capacity</h3>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyTrend}>
              <XAxis dataKey="day" hide />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b' }} />
              <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 3: Parking Utilization */}
      <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col">
        <h3 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2"><Activity size={14} className="text-amber-400" /> Parking Occupancy</h3>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={parkingData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" hide />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b' }} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {parkingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 4: Congestion Indices */}
      <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col">
        <h3 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2"><Activity size={14} className="text-rose-400" /> Congestion Indices</h3>
        <div className="space-y-3 flex-grow justify-center flex flex-col">
            {[
                { label: 'Ooty-Coonoor Rd', index: 8.4, color: 'bg-rose-500' },
                { label: 'Gudalur Ghat', index: 5.2, color: 'bg-amber-500' },
                { label: 'Kotagiri Main', index: 3.1, color: 'bg-emerald-500' }
            ].map((item, i) => (
                <div key={i} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                        <span>{item.label}</span>
                        <span>{item.index}/10</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color}`} style={{ width: `${item.index * 10}%` }}></div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
