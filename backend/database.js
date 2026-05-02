const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'system_monitor.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    
    // Create activity table
    db.run(`CREATE TABLE IF NOT EXISTS activity_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      cpu_load REAL,
      ram_used REAL,
      ram_total REAL,
      disk_io_read REAL,
      disk_io_write REAL
    )`);

    // Create process log table
    db.run(`CREATE TABLE IF NOT EXISTS heavy_processes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      name TEXT,
      cpu_usage REAL,
      mem_usage REAL,
      pid INTEGER
    )`);
  }
});

module.exports = db;
