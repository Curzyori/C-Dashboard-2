import React from 'react';
import { motion } from 'framer-motion';

export const ProgressBar = ({ percent, color = '#00f0ff', label }) => {
  return (
    <div className="w-full mt-2">
      <div className="flex justify-between text-xs mb-1 text-gray-400">
        <span>{label}</span>
        <span>{percent.toFixed(1)}%</span>
      </div>
      <div className="w-full bg-gray-800/50 rounded-full h-2 overflow-hidden border border-gray-700/30">
        <motion.div 
          className="h-full rounded-full"
          style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};
