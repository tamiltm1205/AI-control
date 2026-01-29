
import React from 'react';
import { History, CheckCircle2, Clock } from 'lucide-react';
import { MOCK_LOGS } from '../constants';

const ActivityLogs: React.FC = () => {
  return (
    <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <History size={18} className="text-slate-400" />
        <h2 className="font-semibold text-slate-200">System Activity Logs</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] text-slate-500 border-b border-slate-800 uppercase tracking-widest font-bold">
              <th className="pb-3 px-2">Timestamp</th>
              <th className="pb-3 px-2">Action / Event</th>
              <th className="pb-3 px-2">Operator</th>
              <th className="pb-3 px-2 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {MOCK_LOGS.map((log) => (
              <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="py-3 px-2 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <Clock size={12} className="text-slate-600" />
                    {log.timestamp}
                  </div>
                </td>
                <td className="py-3 px-2 text-xs font-medium text-slate-300">
                  {log.action}
                </td>
                <td className="py-3 px-2 text-[10px] font-bold text-slate-500">
                  {log.user}
                </td>
                <td className="py-3 px-2 text-right">
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    log.status === 'Success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {log.status === 'Success' && <CheckCircle2 size={10} />}
                    {log.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLogs;
