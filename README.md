# SysMon 🖥️ - Server Status Monitor

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel)](https://your-demo-link.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/seyedamirfatemi/server-status-monitor)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![Made with](https://img.shields.io/badge/Made_with-React-61dafb?style=for-the-badge&logo=react)]()

> **Real-time Server Status Dashboard** — Monitor your services with a beautiful terminal-style interface

## 📸 Screenshots

| Normal Mode | Terminal Mode |
|-------------|---------------|
| ![Normal Mode](./Screenshot/normal-mode.png) | ![Terminal Mode](./Screenshot/terminal-mode.png) |

---

## 📖 Table of Contents

- [English Version](#english-version)
  - [Features](#features)
  - [Technologies Used](#technologies-used)
  - [Installation](#installation)
  - [Usage Guide](#usage-guide)
  - [Services Monitored](#services-monitored)
  - [Status Definitions](#status-definitions)
  - [Folder Structure](#folder-structure)
  - [Keyboard Shortcuts](#keyboard-shortcuts)
  - [Future Improvements](#future-improvements)
  - [Browser Support](#browser-support)
- [نسخه فارسی](#نسخه-فارسی)
  - [ویژگی‌ها](#ویژگی‌ها)
  - [تکنولوژی‌های استفاده شده](#تکنولوژی‌های-استفاده-شده)
  - [نصب و اجرا](#نصب-و-اجرا)
  - [راهنمای استفاده](#راهنمای-استفاده)
  - [سرویس‌های مانیتور شده](#سرویس‌های-مانیتور-شده)
  - [تعاریف وضعیت](#تعاریف-وضعیت)
  - [ساختار پوشه‌ها](#ساختار-پوشه‌ها)
  - [میانبرهای صفحه کلید](#میانبرهای-صفحه-کلید)
  - [بهبودهای آتی](#بهبودهای-آتی)
  - [مرورگرهای پشتیبانی شده](#مرورگرهای-پشتیبانی-شده)
- [Credits](#credits)

---

# English Version

## 🚀 Features

| Feature | Description |
|---------|-------------|
| 📊 **Real-time Monitoring** | Services update automatically every 8 seconds |
| 🎨 **Terminal Mode** | Toggle between modern UI and classic terminal style |
| 🔔 **Desktop Notifications** | Get alerts when services go down |
| 📈 **Latency History Chart** | Visual timeline of service response times |
| 📝 **System Logs** | Complete history of all status changes |
| ⚡ **Sparkline Graphs** | Quick visual history on each service card |
| 🔄 **Manual Refresh** | Force update service status on demand |
| 🔧 **Reset Feature** | Reset all services to operational status |
| ⏸️ **Auto Refresh Toggle** | Enable/disable automatic updates |
| 🖥️ **6 Virtual Services** | API Gateway, Database, Redis, CDN, Auth, Queue Worker |
| 📱 **Fully Responsive** | Works perfectly on all devices |
| 💾 **Theme Persistence** | Terminal mode preference saved in localStorage |

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **React 18** | Frontend framework |
| **Vite** | Build tool and dev server |
| **CSS3** | Styling, animations, terminal theme |
| **JavaScript (ES6+)** | Core logic, state management |
| **FontAwesome 6** | Icons |
| **Google Fonts (JetBrains Mono)** | Monospace font for terminal mode |
| **Web Notifications API** | Desktop alerts |
| **LocalStorage** | Theme persistence |

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Step-by-Step Installation

```bash
# Clone the repository
git clone https://github.com/seyedamirfatemi/server-status-monitor.git
cd server-status-monitor

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
