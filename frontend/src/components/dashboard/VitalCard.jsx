import React from 'react';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';
import { Activity, Cpu, HardDrive, Battery } from 'lucide-react';

const icons = {
  cpu: <Cpu className="w-6 h-6 text-[var(--color-neon-blue)]" />,
  ram: <Activity className="w-6 h-6 text-purple-400" />,
  disk: <HardDrive className="w-6 h-6 text-green-400" />,
  battery: <Battery className="w-6 h-6 text-yellow-400" />
};

export const VitalCard = ({ title, type, percent, details, color = '#00f0ff' }) => {
  return (
    <Card className="flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gray-900/50 rounded-lg border border-gray-700/50">
            {icons[type]}
          </div>
          <h3 className="text-lg font-medium tracking-wide text-gray-200">{title}</h3>
        </div>
        <div className="text-2xl font-bold" style={{ color, textShadow: `0 0 10px ${color}66` }}>
          {percent.toFixed(0)}%
        </div>
      </div>
      
      {details && (
        <div className="text-sm text-gray-400 mb-4 whitespace-pre-line">
          {details}
        </div>
      )}

      <ProgressBar percent={percent} color={color} label="Load" />
    </Card>
  );
};
