import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3001');

export const useSystemData = () => {
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));
    
    socket.on('systemData', (newData) => {
      setData(newData);
      setHistory(prev => {
        const newHistory = [...prev, {
          time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          cpu: newData.cpu.currentLoad,
          ram: (newData.mem.used / newData.mem.total) * 100
        }];
        // Keep last 30 data points for the live graph
        return newHistory.slice(-30);
      });
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('systemData');
    };
  }, []);

  const killProcess = async (pid) => {
    try {
      const res = await fetch('http://localhost:3001/api/process/kill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pid })
      });
      return await res.json();
    } catch (err) {
      console.error(err);
      return { error: 'Network error' };
    }
  };

  const toggleSafeMode = async (enabled) => {
    try {
      await fetch('http://localhost:3001/api/settings/safemode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ safeMode: enabled })
      });
    } catch (err) {
      console.error(err);
    }
  };

  return { data, history, connected, killProcess, toggleSafeMode };
};
