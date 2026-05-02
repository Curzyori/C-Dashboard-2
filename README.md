# 🖥️ C Dashboard 2
### Nexus of Curzy Cloud Local System v1.0.0

![Ubuntu 24.04](https://img.shields.io/badge/Ubuntu-24.04%20LTS-E95420?style=for-the-badge&logo=ubuntu&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

<!-- DASHBOARD PREVIEW -->
<p align="center">
  <img src="assets/dashboard.png" alt="C Dashboard UI Overview" width="100%" style="border-radius: 12px; border: 1px solid #2d3748; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.4);">
</p>



**C Dashboard** is a high-performance, real-time command center designed for "Strategic System Oversight." Optimized for Ubuntu 24.04 LTS, it bridges the gap between hardware abstraction and user interaction, providing an elite architect's view of your local environment.

---

## 🛰️ The Command Center (Core Features)

### 📊 Real-time Vitals
Monitor the heartbeat of your system with millisecond precision.
- **CPU Load:** Per-core monitoring and average utilization.
- **Memory Analytics:** Detailed Used vs. Free RAM tracking.
- **Disk I/O:** Live throughput data for read/write operations.
- **Power Intelligence:** Real-time battery status and power source detection, optimized for mobile workstations (ThinkPad series).

### ⚡ Heavy Process Tracker
Identify and neutralize resource bottlenecks.
- Tracks the **Top 5 most intensive applications**.
- Live PID, CPU%, and Memory% metrics.
- **Insta-Kill Action:** Terminate unruly processes directly from the dashboard.

### 📜 Historical Insight
Don't just watch the present—audit the past.
- **24-Hour Activity Log:** Automatically records system health into a local SQLite database.
- **Usage Heat Map:** Visualize load patterns throughout the day.
- **App Audit:** Review which applications dominated your resources over the last 24 hours.

### 🛡️ Strategic Controls
- **Power Commands:** Hardwired actions for **Shutdown**, **Reboot**, and **Sleep**.
- **Safe Mode Toggle:** Intelligence-driven polling. Reduces system overhead when running on battery to extend operational longevity.

---

## 🏗️ Technical Architecture

C Dashboard follows a decoupled, modular architecture designed for low latency and high reliability.

- **Backend (The Core):** A Node.js Express server utilizing the `systeminformation` library for high-accuracy Linux kernel metrics. Data is piped through **WebSockets (Socket.io)** to ensure the UI stays synchronized without page refreshes.
- **Frontend (The UI):** A modern React application scaffolded with **Vite** for blistering speed. Styled with a "Dark Mode Elite" aesthetic using **Tailwind CSS v4** and fluidly animated via **Framer Motion**.
- **Database (The Archive):** Lightweight **SQLite3** instance for persistent historical logging without the overhead of a full RDBMS.

---

## 🛠️ Installation & Setup

> **Note:** Optimized and tested for **Ubuntu 24.04 LTS**.

### Prerequisites
- Node.js (v18+)
- npm or yarn

### 1. Clone the Nexus
```bash
git clone https://github.com/Curzyori/C-Dashboard-2.git
cd C-Dashboard-2
```

### 2. Initialize Backend
```bash
cd backend
npm install
npm start
```

### 3. Initialize Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

### 4. Access the Dashboard
Navigate to `http://localhost:3000` in your browser.

---

## 🗺️ Future Roadmap

- [ ] **Curzy Cloud Integration:** Monitor remote VPS instances directly from the local C Dashboard.
- [ ] **Custom Alerts:** Telegram/Discord notifications for critical CPU temperatures or low disk space.
- [ ] **Network Deep-Dive:** Real-time packet monitoring and bandwidth allocation per process.
- [ ] **Theme Personalization:** Dynamic accent colors based on system load (Blue -> Red).

---

## 👨‍💻 Mentor's Note

Building a dashboard is easy. Building a **system** is where the real skill lies. C Dashboard isn't just about pretty graphs; it's about having absolute authority over your hardware. Respect the metrics, monitor the logs, and keep your system lean.

*Stay Strategic.*

---

**Developed for the Curzy Cloud Ecosystem by Curzyori.**  
*© 2026 C Dashboard Project | Version 1.0.0*
