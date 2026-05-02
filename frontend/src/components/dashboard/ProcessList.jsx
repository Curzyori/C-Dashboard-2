import React from 'react';
import { Card } from '../ui/Card';
import { XOctagon, Terminal } from 'lucide-react';

export const ProcessList = ({ processes, onKill }) => {
  return (
    <Card className="h-full flex flex-col">
      <h3 className="text-xl font-medium tracking-wide mb-4 flex items-center gap-2">
        <Terminal className="text-[var(--color-neon-blue)]" />
        Top 5 Heavy Processes
      </h3>
      <div className="flex-1 overflow-y-auto pr-2">
        <div className="space-y-3">
          {processes?.map((proc) => (
            <div key={proc.pid} className="flex items-center justify-between p-3 bg-gray-900/40 rounded-xl border border-gray-700/30 hover:border-blue-500/30 transition-colors group">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center text-xs font-mono text-gray-400 border border-gray-700">
                    {proc.name.substring(0, 2).toUpperCase()}
                  </div>
                  <h4 className="font-medium text-gray-200 truncate">{proc.name}</h4>
                  <span className="text-xs text-gray-500 font-mono">PID: {proc.pid}</span>
                </div>
                <div className="flex gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-neon-blue)]"></span>
                    CPU: {proc.cpu.toFixed(1)}%
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                    RAM: {proc.mem.toFixed(1)}%
                  </span>
                </div>
              </div>
              <button 
                onClick={() => onKill(proc.pid)}
                className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                title="Kill Process"
              >
                <XOctagon className="w-5 h-5" />
              </button>
            </div>
          ))}
          {!processes?.length && (
            <div className="text-gray-500 text-center py-8">No active processes data</div>
          )}
        </div>
      </div>
    </Card>
  );
};
