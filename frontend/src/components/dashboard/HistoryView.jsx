import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Clock, Briefcase, Activity } from 'lucide-react';

export const HistoryView = () => {
  const [historyData, setHistoryData] = useState([]);
  const [appAudit, setAppAudit] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const [hRes, aRes] = await Promise.all([
          fetch('http://localhost:3001/api/history'),
          fetch('http://localhost:3001/api/history/apps')
        ]);
        const hData = await hRes.json();
        const aData = await aRes.json();
        
        setHistoryData(hData.map(item => ({
          ...item,
          time: new Date(item.hour).toLocaleTimeString('en-US', { hour: '2-digit', hour12: false }) + ':00'
        })));
        setAppAudit(aData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) return <div className="p-8 text-center text-gray-500 animate-pulse">Scanning historical archives...</div>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6">
        <Card className="h-[400px]">
          <h3 className="text-xl font-medium tracking-wide mb-6 flex items-center gap-2">
            <Activity className="text-[var(--color-neon-blue)]" />
            24-Hour System Load Map
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historyData}>
                <defs>
                  <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="time" stroke="#4b5563" fontSize={12} />
                <YAxis stroke="#4b5563" fontSize={12} tickFormatter={(v) => `${v.toFixed(0)}%`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(0,240,255,0.2)', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="avg_cpu" name="Avg CPU" stroke="#00f0ff" fillOpacity={1} fill="url(#colorCpu)" />
                <Area type="monotone" dataKey="avg_ram" name="Avg RAM" stroke="#c084fc" fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-xl font-medium tracking-wide mb-6 flex items-center gap-2">
            <Briefcase className="text-purple-400" />
            Application Resource Audit
          </h3>
          <div className="space-y-4">
            {appAudit.map((app, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-900/40 rounded-xl border border-gray-700/30">
                <div>
                  <div className="font-medium text-gray-200">{app.name}</div>
                  <div className="text-xs text-gray-500">{app.occurrences} samples in last 24h</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono text-[var(--color-neon-blue)]">CPU: {app.avg_cpu.toFixed(1)}%</div>
                  <div className="text-sm font-mono text-purple-400">RAM: {app.avg_mem.toFixed(1)}%</div>
                </div>
              </div>
            ))}
            {appAudit.length === 0 && <div className="text-gray-500 text-center py-4">No historical audit data available yet.</div>}
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-medium tracking-wide mb-6 flex items-center gap-2">
            <Clock className="text-green-400" />
            Usage Statistics
          </h3>
          <div className="space-y-6">
            <div className="p-6 bg-blue-500/5 rounded-2xl border border-blue-500/10">
              <div className="text-3xl font-bold text-[var(--color-neon-blue)] mb-1">
                {historyData.length > 0 
                  ? (historyData.reduce((acc, curr) => acc + curr.avg_cpu, 0) / historyData.length).toFixed(1)
                  : '0.0'}%
              </div>
              <div className="text-sm text-gray-400">Average CPU Utilization (24h)</div>
            </div>
            
            <div className="p-6 bg-purple-500/5 rounded-2xl border border-purple-500/10">
              <div className="text-3xl font-bold text-purple-400 mb-1">
                {historyData.length > 0 
                  ? (historyData.reduce((acc, curr) => acc + curr.avg_ram, 0) / historyData.length).toFixed(1)
                  : '0.0'}%
              </div>
              <div className="text-sm text-gray-400">Average RAM Utilization (24h)</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
