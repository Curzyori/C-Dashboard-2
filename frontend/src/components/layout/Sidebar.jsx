import React from 'react';
import { LayoutDashboard, History, Settings, Shield, Power } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', active: true },
  { icon: History, label: 'Activity Log', active: false },
  { icon: Settings, label: 'Settings', active: false },
];

export const Sidebar = ({ safeMode, onToggleSafeMode, activeTab, setActiveTab, onPowerAction }) => {
  return (
    <div className="w-64 h-screen border-r border-[var(--color-panel-border)] bg-[var(--color-deep-blue)]/90 backdrop-blur-xl flex flex-col pt-8 pb-6 px-4">
      <div className="flex items-center gap-3 px-2 mb-12">
        <div className="relative">
          <Shield className="w-8 h-8 text-[var(--color-neon-blue)]" />
          <div className="absolute inset-0 bg-[var(--color-neon-blue)] blur-md opacity-40 rounded-full" />
        </div>
        <h1 className="text-2xl font-bold tracking-wider text-glow">C DASHBOARD</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActiveTab(item.label)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.label 
                ? 'bg-gradient-to-r from-[var(--color-neon-blue)]/20 to-transparent text-[var(--color-neon-blue)] border border-[var(--color-neon-blue)]/30' 
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-4">
        {/* Power Actions */}
        <div className="glass-panel p-3 rounded-xl space-y-2">
          <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 px-1">Power Commands</div>
          <div className="grid grid-cols-3 gap-2">
            <button 
              onClick={() => onPowerAction('shutdown')}
              className="p-2 flex flex-col items-center gap-1 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all"
              title="Shutdown"
            >
              <Power className="w-4 h-4" />
              <span className="text-[10px]">Off</span>
            </button>
            <button 
              onClick={() => onPowerAction('reboot')}
              className="p-2 flex flex-col items-center gap-1 rounded-lg bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 border border-orange-500/20 transition-all"
              title="Reboot"
            >
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>
                <History className="w-4 h-4" />
              </motion.div>
              <span className="text-[10px]">Restart</span>
            </button>
            <button 
              onClick={() => onPowerAction('sleep')}
              className="p-2 flex flex-col items-center gap-1 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20 transition-all"
              title="Sleep"
            >
              <Shield className="w-4 h-4" />
              <span className="text-[10px]">Sleep</span>
            </button>
          </div>
        </div>

        {/* Safe Mode Toggle */}
        <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
          <div className="flex flex-col text-left">
            <span className="text-sm font-medium text-gray-200">Safe Mode</span>
            <span className="text-xs text-gray-500">Reduce polling</span>
          </div>
          <button 
            onClick={() => onToggleSafeMode(!safeMode)}
            className={`w-12 h-6 rounded-full p-1 transition-colors relative ${safeMode ? 'bg-green-500/50' : 'bg-gray-700'}`}
          >
            <motion.div 
              className="w-4 h-4 rounded-full bg-white shadow-sm"
              animate={{ x: safeMode ? 24 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
