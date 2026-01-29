
import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { KPIData } from '../types';
import { ICON_MAP } from '../constants';

interface KPICardProps {
  data: KPIData;
}

const KPICard: React.FC<KPICardProps> = ({ data }) => {
  const Icon = ICON_MAP[data.icon];
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    if (typeof data.value === 'number') {
      const duration = 1000;
      const steps = 60;
      const increment = data.value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= (data.value as number)) {
          setAnimatedValue(data.value as number);
          clearInterval(timer);
        } else {
          setAnimatedValue(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [data.value]);

  const displayValue = typeof data.value === 'number' ? animatedValue.toLocaleString() : data.value;

  return (
    <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 p-4 rounded-2xl shadow-xl hover:border-slate-700 transition-all duration-300 group">
      <div className="flex items-center justify-between mb-2">
        <div className={`p-2 rounded-lg bg-slate-800/50 ${data.color} group-hover:scale-110 transition-transform`}>
          <Icon size={20} />
        </div>
        <div className={`flex items-center text-xs font-semibold px-2 py-1 rounded-full ${
          data.trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' :
          data.trend === 'down' ? 'bg-rose-500/10 text-rose-400' :
          'bg-slate-500/10 text-slate-400'
        }`}>
          {data.trend === 'up' ? <TrendingUp size={12} className="mr-1" /> :
           data.trend === 'down' ? <TrendingDown size={12} className="mr-1" /> :
           <Minus size={12} className="mr-1" />}
          {data.change}
        </div>
      </div>
      <div>
        <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider">{data.label}</h3>
        <p className="text-2xl font-bold font-mono tracking-tight mt-1">{displayValue}</p>
      </div>
    </div>
  );
};

export default KPICard;
