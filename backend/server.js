const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const si = require('systeminformation');
const db = require('./database');
const { exec } = require('child_process');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // For development
    methods: ['GET', 'POST']
  }
});

let safeMode = false;
let pollingInterval = 2000;
let monitorTimer = null;

// Clean old data (older than 24 hours)
setInterval(() => {
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  db.run(`DELETE FROM activity_log WHERE timestamp < ?`, [cutoff]);
  db.run(`DELETE FROM heavy_processes WHERE timestamp < ?`, [cutoff]);
}, 60 * 60 * 1000); // Run every hour

const fetchSystemData = async () => {
  try {
    const [load, mem, disk, battery, procs] = await Promise.all([
      si.currentLoad(),
      si.mem(),
      si.disksIO(),
      si.battery(),
      si.processes()
    ]);

    const topProcesses = procs.list
      .sort((a, b) => b.cpu - a.cpu)
      .slice(0, 5)
      .map(p => ({
        pid: p.pid,
        name: p.name,
        cpu: p.cpu,
        mem: p.mem
      }));

    const systemData = {
      cpu: {
        currentLoad: load.currentLoad,
        cpus: load.cpus.map(c => c.load)
      },
      mem: {
        total: mem.total,
        used: mem.active,
        free: mem.available
      },
      disk: {
        rIO: disk.rIO,
        wIO: disk.wIO
      },
      battery: {
        hasBattery: battery.hasBattery,
        percent: battery.percent,
        isCharging: battery.isCharging
      },
      processes: topProcesses,
      timestamp: new Date().toISOString()
    };

    // Save to DB periodically (every 10 seconds for activity log)
    if (Date.now() % 10000 < pollingInterval) {
      db.run(
        `INSERT INTO activity_log (cpu_load, ram_used, ram_total, disk_io_read, disk_io_write) VALUES (?, ?, ?, ?, ?)`,
        [systemData.cpu.currentLoad, systemData.mem.used, systemData.mem.total, systemData.disk.rIO, systemData.disk.wIO]
      );
      
      // Save top processes
      const stmt = db.prepare(`INSERT INTO heavy_processes (name, cpu_usage, mem_usage, pid) VALUES (?, ?, ?, ?)`);
      topProcesses.forEach(p => {
        stmt.run(p.name, p.cpu, p.mem, p.pid);
      });
      stmt.finalize();
    }

    io.emit('systemData', systemData);
  } catch (error) {
    console.error('Error fetching system data:', error);
  }
};

const startMonitoring = () => {
  if (monitorTimer) clearInterval(monitorTimer);
  monitorTimer = setInterval(fetchSystemData, safeMode ? 5000 : 2000);
};

startMonitoring();

// REST API Routes

// Toggle Safe Mode
app.post('/api/settings/safemode', (req, res) => {
  safeMode = req.body.safeMode;
  startMonitoring();
  res.json({ success: true, safeMode });
});

// Kill Process
app.post('/api/process/kill', (req, res) => {
  const { pid } = req.body;
  if (!pid) return res.status(400).json({ error: 'PID is required' });
  
  exec(`kill -9 ${pid}`, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({ error: 'Failed to kill process', details: stderr });
    }
    res.json({ success: true, message: `Process ${pid} killed successfully` });
  });
});

// Get historical data (last 24h, grouped by hour)
app.get('/api/history', (req, res) => {
  const query = `
    SELECT 
      strftime('%Y-%m-%d %H:00:00', timestamp) as hour,
      AVG(cpu_load) as avg_cpu,
      AVG(ram_used) as avg_ram
    FROM activity_log
    WHERE timestamp >= datetime('now', '-24 hours')
    GROUP BY hour
    ORDER BY hour ASC
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/api/history/apps', (req, res) => {
  const query = `
    SELECT name, AVG(cpu_usage) as avg_cpu, AVG(mem_usage) as avg_mem, COUNT(*) as occurrences
    FROM heavy_processes
    WHERE timestamp >= datetime('now', '-24 hours')
    GROUP BY name
    ORDER BY avg_cpu DESC
    LIMIT 10
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// System Power Management
app.post('/api/system/power', (req, res) => {
  const { action } = req.body;
  
  let command = '';
  switch (action) {
    case 'shutdown':
      command = 'shutdown now';
      break;
    case 'reboot':
      command = 'reboot';
      break;
    case 'sleep':
      command = 'systemctl suspend';
      break;
    default:
      return res.status(400).json({ error: 'Invalid action' });
  }

  exec(command, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({ error: `Failed to ${action}`, details: stderr });
    }
    res.json({ success: true, message: `System ${action} initiated` });
  });
});

const PORT = 3001;
server.listen(PORT, () => {
console.log(`C Dashboard Backend listening on port ${PORT}`);
});
