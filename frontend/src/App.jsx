import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { VitalCard } from './components/dashboard/VitalCard';
import { ProcessList } from './components/dashboard/ProcessList';
import { ResourceGraph } from './components/dashboard/ResourceGraph';
import { HistoryView } from './components/dashboard/HistoryView';
import { useSystemData } from './hooks/useSystemData';
import { Server, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const { data, history, connected, killProcess, toggleSafeMode } = useSystemData();
  const [safeMode, setSafeMode] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');

  const handleToggleSafeMode = (enabled) => {
    setSafeMode(enabled);
    toggleSafeMode(enabled);
  };

  const handlePowerAction = async (action) => {
    const confirmMsg = {
      shutdown: 'Are you sure you want to SHUTDOWN the system?',
      reboot: 'Are you sure you want to REBOOT the system?',
      sleep: 'Put system to SLEEP?'
    };

    if (window.confirm(confirmMsg[action])) {
      try {
        const res = await fetch('http://localhost:3001/api/system/power', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action })
        });
        const result = await res.json();
        if (result.success) {
          alert(`System ${action} initiated successfully.`);
        } else {
          alert(`Error: ${result.error}`);
        }
      } catch (err) {
        alert('Failed to connect to backend for power command.');
      }
    }
  };

  const formatBytes = (bytes) => {
    if (!bytes) return '0 GB';
    return (bytes / 1024 / 1024 / 1024).toFixed(1) + ' GB';
  };

  const formatIO = (io) => {
    if (!io) return '0 MB/s';
    return (io / 1024 / 1024).toFixed(1) + ' MB/s';
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Activity Log':
        return <HistoryView />;
      case 'Settings':
        return (
          <div className="p-12 text-center text-gray-500 border-2 border-dashed border-gray-800 rounded-3xl">
            <h3 className="text-xl font-bold text-gray-400 mb-2">C Dashboard Settings</h3>
            <p>Advanced system settings are currently locked to hardware defaults.</p>
          </div>
        );
      case 'Overview':
      default:
        return (
          <>
            <AnimatePresence mode="wait">
              {!data ? (
                <motion.div 
                  key="skeleton"
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                >
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-40 glass-panel animate-pulse bg-gray-800/30" />
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  key="vitals"
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                >
                  <VitalCard 
                    title="CPU Load" 
                    type="cpu" 
                    percent={data.cpu.currentLoad} 
                    details={`Cores: ${data.cpu.cpus.length}\nAvg Load: ${data.cpu.currentLoad.toFixed(1)}%`}
                  />
                  <VitalCard 
                    title="Memory" 
                    type="ram" 
                    percent={(data.mem.used / data.mem.total) * 100} 
                    color="#c084fc"
                    details={`Used: ${formatBytes(data.mem.used)}\nFree: ${formatBytes(data.mem.free)}`}
                  />
                  <VitalCard 
                    title="Disk I/O" 
                    type="disk" 
                    percent={0} // Abstracted for IO
                    color="#4ade80"
                    details={`Read: ${formatIO(data.disk.rIO)}\nWrite: ${formatIO(data.disk.wIO)}`}
                  />
                  <VitalCard 
                    title="Power" 
                    type="battery" 
                    percent={data.battery.hasBattery ? data.battery.percent : 100} 
                    color={data.battery.isCharging ? "#4ade80" : "#fbbf24"}
                    details={data.battery.hasBattery 
                      ? `Status: ${data.battery.isCharging ? 'Charging' : 'Discharging'}` 
                      : 'Status: AC Power'}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ResourceGraph data={history} />
              </div>
              <div className="lg:col-span-1">
                <ProcessList processes={data?.processes} onKill={killProcess} />
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--color-deep-blue)] text-gray-200">
      <Sidebar 
        safeMode={safeMode} 
        onToggleSafeMode={handleToggleSafeMode} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onPowerAction={handlePowerAction}
      />
      
      <main className="flex-1 overflow-y-auto p-8 relative">
        {/* Background ambient light */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-neon-blue)] rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none" />
        
        <header className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-1">C Dashboard</h2>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <Server className="w-4 h-4" /> Localhost (Ubuntu 24.04 LTS)
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-900/50 rounded-full border border-gray-700/50">
              <div className={`w-2.5 h-2.5 rounded-full ${connected ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-red-500 shadow-[0_0_8px_#ef4444]'}`} />
              <span className="text-sm font-medium text-gray-300">
                {connected ? 'NEXUS LINK ACTIVE' : 'DISCONNECTED'}
              </span>
            </div>
            {safeMode && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 text-green-400 rounded-full border border-green-500/20 text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5" /> Eco
              </div>
            )}
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}

export default App;
